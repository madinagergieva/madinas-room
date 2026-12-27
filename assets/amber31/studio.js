(()=>{var zm=["x","y","z","yaw","a","w","h"],ll=s=>s*s*s*(10+s*(6*s-15));function Vm(s,e,t,n,i){let r={...s},o={...s,...e},a=0,c=i;function l(u,h,f,d){if(u===1){for(let y of zm)d[y]=o[y];d.zoom=o.zoom;return}let _=ll(u),g=y=>Math.min(h/y.w,f/y.h),m=g(r)*r.zoom,p=g(o)*o.zoom,M=Math.log(p/m),w=Math.abs(M)<1e-6?_:Math.expm1(-M*_)/Math.expm1(-M);for(let y of zm){let b=y==="x"||y==="y"||y==="z"?w:_;d[y]=r[y]+(o[y]-r[y])*b}d.zoom=m*Math.exp(M*_-n*16*_*_*(1-_)*(1-_))/g(d)}return{sample:l,resume:u=>{c=u},step(u,h,f,d){let _=Math.max(0,u-c);c=u;let g=_/(1e3*t),m=ll(a),p=_>500?.34:_>160?.26:.18,M=Math.min(1,a+g);if(ll(M)-m>p){let w=a,y=M;for(let b=0;b<15;b++){let S=.5*(w+y);ll(S)-m>p?y=S:w=S}M=w}return a=M,(a>.978||_>160&&m>.66&&ll(a)>.978)&&(a=1),l(a,h,f,d),a}}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ag=0,jf=1,Eg=2;var Zf=1,Rg=2,Ms=3,vi=0,Vn=1,Vt=2,Ys=0,Qr=1,Wl=2,Kf=3,Jf=4,Cg=5,vr=100,Ig=101,Pg=102,Lg=103,Dg=104,Ug=200,Ng=201,kg=202,Fg=203,ou=204,au=205,Og=206,Bg=207,zg=208,Vg=209,Hg=210,Gg=211,Wg=212,Xg=213,qg=214,Au=0,_a=1,Eu=2,eo=3,Ru=4,Cu=5,Iu=6,Pu=7,$f=0,Yg=1,jg=2,js=0,Zg=1,Kg=2,Jg=3,$g=4,Qg=5,e0=6,Xl=7,Bf="attached",t0="detached",Qf=300,co=301,uo=302,Lu=303,Du=304,ql=306,yr=1e3,ds=1001,sa=1002,Mn=1003,Uu=1004;var ho=1005;var gn=1006,va=1007;var is=1008;var ss=1009,ed=1010,td=1011,ya=1012,Nu=1013,Ui=1014,Ni=1015,xa=1016,ku=1017,Fu=1018,ba=1020,nd=35902,id=1021,sd=1022,Hn=1023,ra=1026,Ma=1027,Ou=1028,Bu=1029,Yl=1030,zu=1031;var Vu=1033,jl=33776,Zl=33777,Kl=33778,Jl=33779,Hu=35840,Gu=35841,Wu=35842,Xu=35843,qu=36196,Yu=37492,ju=37496,Zu=37808,Ku=37809,Ju=37810,$u=37811,Qu=37812,eh=37813,th=37814,nh=37815,ih=37816,sh=37817,rh=37818,oh=37819,ah=37820,lh=37821,$l=36492,ch=36494,uh=36495,rd=36283,hh=36284,fh=36285,dh=36286,n0=2200,i0=2201,s0=2202,to=2300,no=2301,ru=2302,Jr=2400,$r=2401,yl=2402,ph=2500,r0=2501,od=0,Ql=1,Sa=2,o0=3200,a0=3201;var ad=0,l0=1,Zs="",ln="srgb",Sn="srgb-linear",xl="linear",_t="srgb";var Kr=7680;var zf=519,c0=512,u0=513,h0=514,ld=515,f0=516,d0=517,p0=518,m0=519,lu=35044,ec=35048;var cd="300 es",es=2e3,bl=2001;var ms=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hm=1234567,_l=Math.PI/180,io=180/Math.PI;function ns(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[s&255]+Cn[s>>8&255]+Cn[s>>16&255]+Cn[s>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function nt(s,e,t){return Math.max(e,Math.min(t,s))}function ud(s,e){return(s%e+e)%e}function ky(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Fy(s,e,t){return s!==e?(t-s)/(e-s):0}function vl(s,e,t){return(1-t)*s+t*e}function Oy(s,e,t,n){return vl(s,e,1-Math.exp(-t*n))}function By(s,e=1){return e-Math.abs(ud(s,e*2)-e)}function zy(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Vy(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Hy(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Gy(s,e){return s+Math.random()*(e-s)}function Wy(s){return s*(.5-Math.random())}function Xy(s){s!==void 0&&(Hm=s);let e=Hm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qy(s){return s*_l}function Yy(s){return s*io}function jy(s){return(s&s-1)===0&&s!==0}function Zy(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Ky(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Jy(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),_=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*h,c*f,a*l);break;case"YZY":s.set(c*f,a*u,c*h,a*l);break;case"ZXZ":s.set(c*h,c*f,a*u,a*l);break;case"XZX":s.set(a*u,c*_,c*d,a*l);break;case"YXY":s.set(c*d,a*u,c*_,a*l);break;case"ZYZ":s.set(c*_,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Qi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function gt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var fo={DEG2RAD:_l,RAD2DEG:io,generateUUID:ns,clamp:nt,euclideanModulo:ud,mapLinear:ky,inverseLerp:Fy,lerp:vl,damp:Oy,pingpong:By,smoothstep:zy,smootherstep:Vy,randInt:Hy,randFloat:Gy,randFloatSpread:Wy,seededRandom:Xy,degToRad:qy,radToDeg:Yy,isPowerOfTwo:jy,ceilPowerOfTwo:Zy,floorPowerOfTwo:Ky,setQuaternionFromProperEuler:Jy,normalize:gt,denormalize:Qi},Je=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3],f=r[o+0],d=r[o+1],_=r[o+2],g=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=_,e[t+3]=g;return}if(h!==g||c!==f||l!==d||u!==_){let m=1-a,p=c*f+l*d+u*_+h*g,M=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let b=Math.sqrt(w),S=Math.atan2(b,p*M);m=Math.sin(m*S)/b,a=Math.sin(a*S)/b}let y=a*M;if(c=c*m+f*y,l=l*m+d*y,u=u*m+_*y,h=h*m+g*y,m===1-a){let b=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=b,l*=b,u*=b,h*=b}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[o],f=r[o+1],d=r[o+2],_=r[o+3];return e[t]=a*_+u*h+c*d-l*f,e[t+1]=c*_+u*f+l*h-a*d,e[t+2]=l*_+u*d+a*f-c*h,e[t+3]=u*_-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),h=a(r/2),f=c(n/2),d=c(i/2),_=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*_,this._y=l*d*h-f*u*_,this._z=l*u*_+f*d*h,this._w=l*u*h-f*d*_;break;case"YXZ":this._x=f*u*h+l*d*_,this._y=l*d*h-f*u*_,this._z=l*u*_-f*d*h,this._w=l*u*h+f*d*_;break;case"ZXY":this._x=f*u*h-l*d*_,this._y=l*d*h+f*u*_,this._z=l*u*_+f*d*h,this._w=l*u*h-f*d*_;break;case"ZYX":this._x=f*u*h-l*d*_,this._y=l*d*h+f*u*_,this._z=l*u*_-f*d*h,this._w=l*u*h+f*d*_;break;case"YZX":this._x=f*u*h+l*d*_,this._y=l*d*h+f*u*_,this._z=l*u*_-f*d*h,this._w=l*u*h-f*d*_;break;case"XZY":this._x=f*u*h-l*d*_,this._y=l*d*h-f*u*_,this._z=l*u*_+f*d*h,this._w=l*u*h+f*d*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=i+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ff.copy(this).projectOnVector(e),this.sub(ff)}reflect(e){return this.sub(ff.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ff=new U,Gm=new vt,$e=class s{constructor(e,t,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],_=n[8],g=i[0],m=i[3],p=i[6],M=i[1],w=i[4],y=i[7],b=i[2],S=i[5],T=i[8];return r[0]=o*g+a*M+c*b,r[3]=o*m+a*w+c*S,r[6]=o*p+a*y+c*T,r[1]=l*g+u*M+h*b,r[4]=l*m+u*w+h*S,r[7]=l*p+u*y+h*T,r[2]=f*g+d*M+_*b,r[5]=f*m+d*w+_*S,r[8]=f*p+d*y+_*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,_=t*h+n*f+i*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/_;return e[0]=h*g,e[1]=(i*l-u*n)*g,e[2]=(a*n-i*o)*g,e[3]=f*g,e[4]=(u*t-i*c)*g,e[5]=(i*r-a*t)*g,e[6]=d*g,e[7]=(n*c-l*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(df.makeScale(e,t)),this}rotate(e){return this.premultiply(df.makeRotation(-e)),this}translate(e,t){return this.premultiply(df.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},df=new $e;function hd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function oa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function g0(){let s=oa("canvas");return s.style.display="block",s}var Wm={};function so(s){s in Wm||(Wm[s]=!0,console.warn(s))}function _0(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Xm=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qm=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $y(){let s={enabled:!0,workingColorSpace:Sn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_t&&(i.r=Vs(i.r),i.g=Vs(i.g),i.b=Vs(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(i.r=ia(i.r),i.g=ia(i.g),i.b=ia(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Zs?xl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return so("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return so("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Sn]:{primaries:e,whitePoint:n,transfer:xl,toXYZ:Xm,fromXYZ:qm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:Xm,fromXYZ:qm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),s}var rt=$y();function Vs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ia(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Go,cu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Go===void 0&&(Go=oa("canvas")),Go.width=e.width,Go.height=e.height;let i=Go.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Go}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=oa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Vs(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vs(t[n]/255)*255):t[n]=Vs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Qy=0,aa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qy++}),this.uuid=ns(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(pf(i[o].image)):r.push(pf(i[o]))}else r=pf(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function pf(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?cu.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ex=0,mf=new U,cn=class s extends ms{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=ds,i=ds,r=gn,o=is,a=Hn,c=ss,l=s.DEFAULT_ANISOTROPY,u=Zs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=ns(),this.name="",this.source=new aa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(mf).x}get height(){return this.source.getSize(mf).y}get depth(){return this.source.getSize(mf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yr:e.x=e.x-Math.floor(e.x);break;case ds:e.x=e.x<0?0:1;break;case sa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yr:e.y=e.y-Math.floor(e.y);break;case ds:e.y=e.y<0?0:1;break;case sa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Qf;cn.DEFAULT_ANISOTROPY=1;var ot=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],_=c[9],g=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+g)<.1&&Math.abs(_+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,y=(d+1)/2,b=(p+1)/2,S=(u+f)/4,T=(h+g)/4,A=(_+m)/4;return w>y&&w>b?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=S/n,r=T/n):y>b?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=S/i,r=A/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=T/r,i=A/r),this.set(n,i,r,t),this}let M=Math.sqrt((m-_)*(m-_)+(h-g)*(h-g)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(m-_)/M,this.y=(h-g)/M,this.z=(f-u)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},uu=class extends ms{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new cn(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new aa(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends uu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ml=class extends cn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var hu=class extends cn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ki.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ki.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ki.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ki):Ki.fromBufferAttribute(r,o),Ki.applyMatrix4(e.matrixWorld),this.expandByPoint(Ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nc.copy(n.boundingBox)),Nc.applyMatrix4(e.matrixWorld),this.union(Nc)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ki),Ki.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cl),kc.subVectors(this.max,cl),Wo.subVectors(e.a,cl),Xo.subVectors(e.b,cl),qo.subVectors(e.c,cl),hr.subVectors(Xo,Wo),fr.subVectors(qo,Xo),qr.subVectors(Wo,qo);let t=[0,-hr.z,hr.y,0,-fr.z,fr.y,0,-qr.z,qr.y,hr.z,0,-hr.x,fr.z,0,-fr.x,qr.z,0,-qr.x,-hr.y,hr.x,0,-fr.y,fr.x,0,-qr.y,qr.x,0];return!gf(t,Wo,Xo,qo,kc)||(t=[1,0,0,0,1,0,0,0,1],!gf(t,Wo,Xo,qo,kc))?!1:(Fc.crossVectors(hr,fr),t=[Fc.x,Fc.y,Fc.z],gf(t,Wo,Xo,qo,kc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ns),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ns=[new U,new U,new U,new U,new U,new U,new U,new U],Ki=new U,Nc=new wn,Wo=new U,Xo=new U,qo=new U,hr=new U,fr=new U,qr=new U,cl=new U,kc=new U,Fc=new U,Yr=new U;function gf(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Yr.fromArray(s,r);let a=i.x*Math.abs(Yr.x)+i.y*Math.abs(Yr.y)+i.z*Math.abs(Yr.z),c=e.dot(Yr),l=t.dot(Yr),u=n.dot(Yr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var tx=new wn,ul=new U,_f=new U,Jn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):tx.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ul.subVectors(e,this.center);let t=ul.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ul,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_f.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ul.copy(e.center).add(_f)),this.expandByPoint(ul.copy(e.center).sub(_f))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ks=new U,vf=new U,Oc=new U,dr=new U,yf=new U,Bc=new U,xf=new U,gs=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ks)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ks.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ks.copy(this.origin).addScaledVector(this.direction,t),ks.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){vf.copy(e).add(t).multiplyScalar(.5),Oc.copy(t).sub(e).normalize(),dr.copy(this.origin).sub(vf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Oc),a=dr.dot(this.direction),c=-dr.dot(Oc),l=dr.lengthSq(),u=Math.abs(1-o*o),h,f,d,_;if(u>0)if(h=o*c-a,f=o*a-c,_=r*u,h>=0)if(f>=-_)if(f<=_){let g=1/u;h*=g,f*=g,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-_?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=_?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(vf).addScaledVector(Oc,f),d}intersectSphere(e,t){ks.subVectors(e.center,this.origin);let n=ks.dot(this.direction),i=ks.dot(ks)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ks)!==null}intersectTriangle(e,t,n,i,r){yf.subVectors(t,e),Bc.subVectors(n,e),xf.crossVectors(yf,Bc);let o=this.direction.dot(xf),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;dr.subVectors(this.origin,e);let c=a*this.direction.dot(Bc.crossVectors(dr,Bc));if(c<0)return null;let l=a*this.direction.dot(yf.cross(dr));if(l<0||c+l>o)return null;let u=-a*dr.dot(xf);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class s{constructor(e,t,n,i,r,o,a,c,l,u,h,f,d,_,g,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,h,f,d,_,g,m)}set(e,t,n,i,r,o,a,c,l,u,h,f,d,_,g,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=_,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Yo.setFromMatrixColumn(e,0).length(),r=1/Yo.setFromMatrixColumn(e,1).length(),o=1/Yo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,_=a*u,g=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+_*l,t[5]=f-g*l,t[9]=-a*c,t[2]=g-f*l,t[6]=_+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,_=l*u,g=l*h;t[0]=f+g*a,t[4]=_*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-_,t[6]=g+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,_=l*u,g=l*h;t[0]=f-g*a,t[4]=-o*h,t[8]=_+d*a,t[1]=d+_*a,t[5]=o*u,t[9]=g-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,_=a*u,g=a*h;t[0]=c*u,t[4]=_*l-d,t[8]=f*l+g,t[1]=c*h,t[5]=g*l+f,t[9]=d*l-_,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,_=a*c,g=a*l;t[0]=c*u,t[4]=g-f*h,t[8]=_*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+_,t[10]=f-g*h}else if(e.order==="XZY"){let f=o*c,d=o*l,_=a*c,g=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+g,t[5]=o*u,t[9]=d*h-_,t[2]=_*h-d,t[6]=a*u,t[10]=g*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nx,e,ix)}lookAt(e,t,n){let i=this.elements;return gi.subVectors(e,t),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),pr.crossVectors(n,gi),pr.lengthSq()===0&&(Math.abs(n.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),pr.crossVectors(n,gi)),pr.normalize(),zc.crossVectors(gi,pr),i[0]=pr.x,i[4]=zc.x,i[8]=gi.x,i[1]=pr.y,i[5]=zc.y,i[9]=gi.y,i[2]=pr.z,i[6]=zc.z,i[10]=gi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],_=n[2],g=n[6],m=n[10],p=n[14],M=n[3],w=n[7],y=n[11],b=n[15],S=i[0],T=i[4],A=i[8],v=i[12],x=i[1],R=i[5],L=i[9],D=i[13],k=i[2],z=i[6],N=i[10],H=i[14],F=i[3],$=i[7],ne=i[11],q=i[15];return r[0]=o*S+a*x+c*k+l*F,r[4]=o*T+a*R+c*z+l*$,r[8]=o*A+a*L+c*N+l*ne,r[12]=o*v+a*D+c*H+l*q,r[1]=u*S+h*x+f*k+d*F,r[5]=u*T+h*R+f*z+d*$,r[9]=u*A+h*L+f*N+d*ne,r[13]=u*v+h*D+f*H+d*q,r[2]=_*S+g*x+m*k+p*F,r[6]=_*T+g*R+m*z+p*$,r[10]=_*A+g*L+m*N+p*ne,r[14]=_*v+g*D+m*H+p*q,r[3]=M*S+w*x+y*k+b*F,r[7]=M*T+w*R+y*z+b*$,r[11]=M*A+w*L+y*N+b*ne,r[15]=M*v+w*D+y*H+b*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],_=e[3],g=e[7],m=e[11],p=e[15];return _*(+r*c*h-i*l*h-r*a*f+n*l*f+i*a*d-n*c*d)+g*(+t*c*d-t*l*f+r*o*f-i*o*d+i*l*u-r*c*u)+m*(+t*l*h-t*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+p*(-i*a*u-t*c*h+t*a*f+i*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],_=e[12],g=e[13],m=e[14],p=e[15],M=h*m*l-g*f*l+g*c*d-a*m*d-h*c*p+a*f*p,w=_*f*l-u*m*l-_*c*d+o*m*d+u*c*p-o*f*p,y=u*g*l-_*h*l+_*a*d-o*g*d-u*a*p+o*h*p,b=_*h*c-u*g*c-_*a*f+o*g*f+u*a*m-o*h*m,S=t*M+n*w+i*y+r*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return e[0]=M*T,e[1]=(g*f*r-h*m*r-g*i*d+n*m*d+h*i*p-n*f*p)*T,e[2]=(a*m*r-g*c*r+g*i*l-n*m*l-a*i*p+n*c*p)*T,e[3]=(h*c*r-a*f*r-h*i*l+n*f*l+a*i*d-n*c*d)*T,e[4]=w*T,e[5]=(u*m*r-_*f*r+_*i*d-t*m*d-u*i*p+t*f*p)*T,e[6]=(_*c*r-o*m*r-_*i*l+t*m*l+o*i*p-t*c*p)*T,e[7]=(o*f*r-u*c*r+u*i*l-t*f*l-o*i*d+t*c*d)*T,e[8]=y*T,e[9]=(_*h*r-u*g*r-_*n*d+t*g*d+u*n*p-t*h*p)*T,e[10]=(o*g*r-_*a*r+_*n*l-t*g*l-o*n*p+t*a*p)*T,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*d-t*a*d)*T,e[12]=b*T,e[13]=(u*g*i-_*h*i+_*n*f-t*g*f-u*n*m+t*h*m)*T,e[14]=(_*a*i-o*g*i-_*n*c+t*g*c+o*n*m-t*a*m)*T,e[15]=(o*h*i-u*a*i+u*n*c-t*h*c-o*n*f+t*a*f)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,_=r*h,g=o*u,m=o*h,p=a*h,M=c*l,w=c*u,y=c*h,b=n.x,S=n.y,T=n.z;return i[0]=(1-(g+p))*b,i[1]=(d+y)*b,i[2]=(_-w)*b,i[3]=0,i[4]=(d-y)*S,i[5]=(1-(f+p))*S,i[6]=(m+M)*S,i[7]=0,i[8]=(_+w)*T,i[9]=(m-M)*T,i[10]=(1-(f+g))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Yo.set(i[0],i[1],i[2]).length(),o=Yo.set(i[4],i[5],i[6]).length(),a=Yo.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Ji.copy(this);let l=1/r,u=1/o,h=1/a;return Ji.elements[0]*=l,Ji.elements[1]*=l,Ji.elements[2]*=l,Ji.elements[4]*=u,Ji.elements[5]*=u,Ji.elements[6]*=u,Ji.elements[8]*=h,Ji.elements[9]*=h,Ji.elements[10]*=h,t.setFromRotationMatrix(Ji),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=es,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),_,g;if(c)_=r/(o-r),g=o*r/(o-r);else if(a===es)_=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===bl)_=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=es,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),_,g;if(c)_=1/(o-r),g=o/(o-r);else if(a===es)_=-2/(o-r),g=-(o+r)/(o-r);else if(a===bl)_=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=_,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Yo=new U,Ji=new Fe,nx=new U(0,0,0),ix=new U(1,1,1),pr=new U,zc=new U,gi=new U,Ym=new Fe,jm=new vt,Bn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ym.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ym,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jm.setFromEuler(this),this.setFromQuaternion(jm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var la=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sx=0,Zm=new U,jo=new vt,Fs=new Fe,Vc=new U,hl=new U,rx=new U,ox=new vt,Km=new U(1,0,0),Jm=new U(0,1,0),$m=new U(0,0,1),Qm={type:"added"},ax={type:"removed"},Zo={type:"childadded",child:null},bf={type:"childremoved",child:null},zt=class s extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new U,t=new Bn,n=new vt,i=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Fe},normalMatrix:{value:new $e}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return jo.setFromAxisAngle(e,t),this.quaternion.multiply(jo),this}rotateOnWorldAxis(e,t){return jo.setFromAxisAngle(e,t),this.quaternion.premultiply(jo),this}rotateX(e){return this.rotateOnAxis(Km,e)}rotateY(e){return this.rotateOnAxis(Jm,e)}rotateZ(e){return this.rotateOnAxis($m,e)}translateOnAxis(e,t){return Zm.copy(e).applyQuaternion(this.quaternion),this.position.add(Zm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Km,e)}translateY(e){return this.translateOnAxis(Jm,e)}translateZ(e){return this.translateOnAxis($m,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vc.copy(e):Vc.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),hl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fs.lookAt(hl,Vc,this.up):Fs.lookAt(Vc,hl,this.up),this.quaternion.setFromRotationMatrix(Fs),i&&(Fs.extractRotation(i.matrixWorld),jo.setFromRotationMatrix(Fs),this.quaternion.premultiply(jo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qm),Zo.child=e,this.dispatchEvent(Zo),Zo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ax),bf.child=e,this.dispatchEvent(bf),bf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qm),Zo.child=e,this.dispatchEvent(Zo),Zo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hl,e,rx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hl,ox,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=i,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};zt.DEFAULT_UP=new U(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $i=new U,Os=new U,Mf=new U,Bs=new U,Ko=new U,Jo=new U,eg=new U,Sf=new U,wf=new U,Tf=new U,Af=new ot,Ef=new ot,Rf=new ot,_r=class s{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),$i.subVectors(e,t),i.cross($i);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){$i.subVectors(i,t),Os.subVectors(n,t),Mf.subVectors(e,t);let o=$i.dot($i),a=$i.dot(Os),c=$i.dot(Mf),l=Os.dot(Os),u=Os.dot(Mf),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,_=(o*u-a*c)*f;return r.set(1-d-_,_,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Bs)===null?!1:Bs.x>=0&&Bs.y>=0&&Bs.x+Bs.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Bs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bs.x),c.addScaledVector(o,Bs.y),c.addScaledVector(a,Bs.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Af.setScalar(0),Ef.setScalar(0),Rf.setScalar(0),Af.fromBufferAttribute(e,t),Ef.fromBufferAttribute(e,n),Rf.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Af,r.x),o.addScaledVector(Ef,r.y),o.addScaledVector(Rf,r.z),o}static isFrontFacing(e,t,n,i){return $i.subVectors(n,t),Os.subVectors(e,t),$i.cross(Os).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $i.subVectors(this.c,this.b),Os.subVectors(this.a,this.b),$i.cross(Os).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Ko.subVectors(i,n),Jo.subVectors(r,n),Sf.subVectors(e,n);let c=Ko.dot(Sf),l=Jo.dot(Sf);if(c<=0&&l<=0)return t.copy(n);wf.subVectors(e,i);let u=Ko.dot(wf),h=Jo.dot(wf);if(u>=0&&h<=u)return t.copy(i);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Ko,o);Tf.subVectors(e,r);let d=Ko.dot(Tf),_=Jo.dot(Tf);if(_>=0&&d<=_)return t.copy(r);let g=d*l-c*_;if(g<=0&&l>=0&&_<=0)return a=l/(l-_),t.copy(n).addScaledVector(Jo,a);let m=u*_-d*h;if(m<=0&&h-u>=0&&d-_>=0)return eg.subVectors(r,i),a=(h-u)/(h-u+(d-_)),t.copy(i).addScaledVector(eg,a);let p=1/(m+g+f);return o=g*p,a=f*p,t.copy(n).addScaledVector(Ko,o).addScaledVector(Jo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},v0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mr={h:0,s:0,l:0},Hc={h:0,s:0,l:0};function Cf(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=rt.workingColorSpace){if(e=ud(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Cf(o,r,e+1/3),this.g=Cf(o,r,e),this.b=Cf(o,r,e-1/3)}return rt.colorSpaceToWorking(this,i),this}setStyle(e,t=ln){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){let n=v0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vs(e.r),this.g=Vs(e.g),this.b=Vs(e.b),this}copyLinearToSRGB(e){return this.r=ia(e.r),this.g=ia(e.g),this.b=ia(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return rt.workingToColorSpace(In.copy(this),e),Math.round(nt(In.r*255,0,255))*65536+Math.round(nt(In.g*255,0,255))*256+Math.round(nt(In.b*255,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(In.copy(this),t);let n=In.r,i=In.g,r=In.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=ln){rt.workingToColorSpace(In.copy(this),e);let t=In.r,n=In.g,i=In.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(mr),this.setHSL(mr.h+e,mr.s+t,mr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mr),e.getHSL(Hc);let n=vl(mr.h,Hc.h,t),i=vl(mr.s,Hc.s,t),r=vl(mr.l,Hc.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new Be;Be.NAMES=v0;var lx=0,$n=class extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lx++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=Qr,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ou,this.blendDst=au,this.blendEquation=vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=eo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kr,this.stencilZFail=Kr,this.stencilZPass=Kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qr&&(n.blending=this.blending),this.side!==vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ou&&(n.blendSrc=this.blendSrc),this.blendDst!==au&&(n.blendDst=this.blendDst),this.blendEquation!==vr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==eo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Kr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Kr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Kr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},yi=class extends $n{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=$f,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var nn=new U,Gc=new Je,cx=0,ft=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=lu,this.updateRanges=[],this.gpuType=Ni,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Gc.fromBufferAttribute(this,t),Gc.applyMatrix3(e),this.setXY(t,Gc.x,Gc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qi(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qi(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qi(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array),r=gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==lu&&(e.usage=this.usage),e}};var Sl=class extends ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var wl=class extends ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var On=class extends ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},ux=0,Di=new Fe,If=new zt,$o=new U,_i=new wn,fl=new wn,mn=new U,zn=class s extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hd(e)?wl:Sl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Di.makeRotationFromQuaternion(e),this.applyMatrix4(Di),this}rotateX(e){return Di.makeRotationX(e),this.applyMatrix4(Di),this}rotateY(e){return Di.makeRotationY(e),this.applyMatrix4(Di),this}rotateZ(e){return Di.makeRotationZ(e),this.applyMatrix4(Di),this}translate(e,t,n){return Di.makeTranslation(e,t,n),this.applyMatrix4(Di),this}scale(e,t,n){return Di.makeScale(e,t,n),this.applyMatrix4(Di),this}lookAt(e){return If.lookAt(e),If.updateMatrix(),this.applyMatrix4(If.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($o).negate(),this.translate($o.x,$o.y,$o.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new On(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];_i.setFromBufferAttribute(r),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,_i.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(_i.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];fl.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(_i.min,fl.min),_i.expandByPoint(mn),mn.addVectors(_i.max,fl.max),_i.expandByPoint(mn)):(_i.expandByPoint(fl.min),_i.expandByPoint(fl.max))}_i.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)mn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(mn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)mn.fromBufferAttribute(a,l),c&&($o.fromBufferAttribute(e,l),mn.add($o)),i=Math.max(i,n.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ft(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new U,c[A]=new U;let l=new U,u=new U,h=new U,f=new Je,d=new Je,_=new Je,g=new U,m=new U;function p(A,v,x){l.fromBufferAttribute(n,A),u.fromBufferAttribute(n,v),h.fromBufferAttribute(n,x),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,v),_.fromBufferAttribute(r,x),u.sub(l),h.sub(l),d.sub(f),_.sub(f);let R=1/(d.x*_.y-_.x*d.y);isFinite(R)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(h,-d.y).multiplyScalar(R),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-_.x).multiplyScalar(R),a[A].add(g),a[v].add(g),a[x].add(g),c[A].add(m),c[v].add(m),c[x].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let A=0,v=M.length;A<v;++A){let x=M[A],R=x.start,L=x.count;for(let D=R,k=R+L;D<k;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let w=new U,y=new U,b=new U,S=new U;function T(A){b.fromBufferAttribute(i,A),S.copy(b);let v=a[A];w.copy(v),w.sub(b.multiplyScalar(b.dot(v))).normalize(),y.crossVectors(S,v);let R=y.dot(c[A])<0?-1:1;o.setXYZW(A,w.x,w.y,w.z,R)}for(let A=0,v=M.length;A<v;++A){let x=M[A],R=x.start,L=x.count;for(let D=R,k=R+L;D<k;D+=3)T(e.getX(D+0)),T(e.getX(D+1)),T(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new U,r=new U,o=new U,a=new U,c=new U,l=new U,u=new U,h=new U;if(e)for(let f=0,d=e.count;f<d;f+=3){let _=e.getX(f+0),g=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,_),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mn.fromBufferAttribute(e,t),mn.normalize(),e.setXYZ(t,mn.x,mn.y,mn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,_=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*u;for(let p=0;p<u;p++)f[_++]=l[d++]}return new ft(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},tg=new Fe,jr=new gs,Wc=new Jn,ng=new U,Xc=new U,qc=new U,Yc=new U,Pf=new U,jc=new U,ig=new U,Zc=new U,Mt=class extends zt{constructor(e=new zn,t=new yi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){jc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Pf.fromBufferAttribute(h,e),o?jc.addScaledVector(Pf,u):jc.addScaledVector(Pf.sub(t),u))}t.add(jc)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wc.copy(n.boundingSphere),Wc.applyMatrix4(r),jr.copy(e.ray).recast(e.near),!(Wc.containsPoint(jr.origin)===!1&&(jr.intersectSphere(Wc,ng)===null||jr.origin.distanceToSquared(ng)>(e.far-e.near)**2))&&(tg.copy(r).invert(),jr.copy(e.ray).applyMatrix4(tg),!(n.boundingBox!==null&&jr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,jr)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=f.length;_<g;_++){let m=f[_],p=o[m.materialIndex],M=Math.max(m.start,d.start),w=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,b=w;y<b;y+=3){let S=a.getX(y),T=a.getX(y+1),A=a.getX(y+2);i=Kc(this,p,e,n,l,u,h,S,T,A),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let _=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let m=_,p=g;m<p;m+=3){let M=a.getX(m),w=a.getX(m+1),y=a.getX(m+2);i=Kc(this,o,e,n,l,u,h,M,w,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,g=f.length;_<g;_++){let m=f[_],p=o[m.materialIndex],M=Math.max(m.start,d.start),w=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=M,b=w;y<b;y+=3){let S=y,T=y+1,A=y+2;i=Kc(this,p,e,n,l,u,h,S,T,A),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let _=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let m=_,p=g;m<p;m+=3){let M=m,w=m+1,y=m+2;i=Kc(this,o,e,n,l,u,h,M,w,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function hx(s,e,t,n,i,r,o,a){let c;if(e.side===Vn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===vi,a),c===null)return null;Zc.copy(a),Zc.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Zc);return l<t.near||l>t.far?null:{distance:l,point:Zc.clone(),object:s}}function Kc(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Xc),s.getVertexPosition(c,qc),s.getVertexPosition(l,Yc);let u=hx(s,e,t,n,Xc,qc,Yc,ig);if(u){let h=new U;_r.getBarycoord(ig,Xc,qc,Yc,h),i&&(u.uv=_r.getInterpolatedAttribute(i,a,c,l,h,new Je)),r&&(u.uv1=_r.getInterpolatedAttribute(r,a,c,l,h,new Je)),o&&(u.normal=_r.getInterpolatedAttribute(o,a,c,l,h,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new U,materialIndex:0};_r.getNormal(Xc,qc,Yc,f.normal),u.face=f,u.barycoord=h}return u}var xr=class s extends zn{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,i,o,2),_("x","z","y",1,-1,e,n,-t,i,o,3),_("x","y","z",1,-1,e,t,n,i,r,4),_("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new On(l,3)),this.setAttribute("normal",new On(u,3)),this.setAttribute("uv",new On(h,2));function _(g,m,p,M,w,y,b,S,T,A,v){let x=y/T,R=b/A,L=y/2,D=b/2,k=S/2,z=T+1,N=A+1,H=0,F=0,$=new U;for(let ne=0;ne<N;ne++){let q=ne*R-D;for(let J=0;J<z;J++){let re=J*x-L;$[g]=re*M,$[m]=q*w,$[p]=k,l.push($.x,$.y,$.z),$[g]=0,$[m]=0,$[p]=S>0?1:-1,u.push($.x,$.y,$.z),h.push(J/T),h.push(1-ne/A),H+=1}}for(let ne=0;ne<A;ne++)for(let q=0;q<T;q++){let J=f+q+z*ne,re=f+q+z*(ne+1),te=f+(q+1)+z*(ne+1),W=f+(q+1)+z*ne;c.push(J,re,W),c.push(re,te,W),F+=6}a.addGroup(d,F,v),d+=F,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function po(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ln(s){let e={};for(let t=0;t<s.length;t++){let n=po(s[t]);for(let i in n)e[i]=n[i]}return e}function fx(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function fd(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var y0={clone:po,merge:Ln},dx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,px=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,It=class extends $n{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dx,this.fragmentShader=px,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=po(e.uniforms),this.uniformsGroups=fx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Tl=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=es,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gr=new U,sg=new Je,rg=new Je,sn=class extends Tl{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=io*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_l*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return io*2*Math.atan(Math.tan(_l*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gr.x,gr.y).multiplyScalar(-e/gr.z),gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gr.x,gr.y).multiplyScalar(-e/gr.z)}getViewSize(e,t){return this.getViewBounds(e,sg,rg),t.subVectors(rg,sg)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_l*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qo=-90,ea=1,fu=class extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new sn(Qo,ea,e,t);i.layers=this.layers,this.add(i);let r=new sn(Qo,ea,e,t);r.layers=this.layers,this.add(r);let o=new sn(Qo,ea,e,t);o.layers=this.layers,this.add(o);let a=new sn(Qo,ea,e,t);a.layers=this.layers,this.add(a);let c=new sn(Qo,ea,e,t);c.layers=this.layers,this.add(c);let l=new sn(Qo,ea,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===es)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===bl)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Al=class extends cn{constructor(e=[],t=co,n,i,r,o,a,c,l,u){super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},du=class extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Al(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new xr(5,5,5),r=new It({name:"CubemapFromEquirect",uniforms:po(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vn,blending:Ys});r.uniforms.tEquirect.value=t;let o=new Mt(i,r),a=t.minFilter;return t.minFilter===is&&(t.minFilter=gn),new fu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},ts=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},mx={type:"move"},ca=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ts,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ts,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ts,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),p=this._getHandJoint(l,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,_=.005;l.inputState.pinching&&f>d+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mx)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ts;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var El=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ua=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=lu,this.updateRanges=[],this.version=0,this.uuid=ns()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ns()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ns()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Fn=new U,ha=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Qi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Qi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Qi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Qi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Qi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array),r=gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var og=new U,ag=new ot,lg=new ot,gx=new U,cg=new Fe,Jc=new U,Lf=new Jn,ug=new Fe,Df=new gs,Rl=class extends Mt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Bf,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new wn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Jc),this.boundingBox.expandByPoint(Jc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Jc),this.boundingSphere.expandByPoint(Jc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lf.copy(this.boundingSphere),Lf.applyMatrix4(i),e.ray.intersectsSphere(Lf)!==!1&&(ug.copy(i).invert(),Df.copy(e.ray).applyMatrix4(ug),!(this.boundingBox!==null&&Df.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Df)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ot,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Bf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===t0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;ag.fromBufferAttribute(i.attributes.skinIndex,e),lg.fromBufferAttribute(i.attributes.skinWeight,e),og.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=lg.getComponent(r);if(o!==0){let a=ag.getComponent(r);cg.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(gx.copy(og).applyMatrix4(cg),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},fa=class extends zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},br=class extends cn{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Mn,u=Mn,h,f){super(null,o,a,c,l,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hg=new Fe,_x=new Fe,Cl=class s{constructor(e=[],t=[]){this.uuid=ns(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Fe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:_x;hg.multiplyMatrices(a,t[r]),hg.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new br(t,e,e,Hn,Ni);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new fa),this.bones.push(o),this.boneInverses.push(new Fe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Mr=class extends ft{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ta=new Fe,fg=new Fe,$c=[],dg=new wn,vx=new Fe,dl=new Mt,pl=new Jn,ro=class extends Mt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Mr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,vx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ta),dg.copy(e.boundingBox).applyMatrix4(ta),this.boundingBox.union(dg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ta),pl.copy(e.boundingSphere).applyMatrix4(ta),this.boundingSphere.union(pl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(dl.geometry=this.geometry,dl.material=this.material,dl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pl.copy(this.boundingSphere),pl.applyMatrix4(n),e.ray.intersectsSphere(pl)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ta),fg.multiplyMatrices(n,ta),dl.matrixWorld=fg,dl.raycast(e,$c);for(let o=0,a=$c.length;o<a;o++){let c=$c[o];c.instanceId=r,c.object=this,t.push(c)}$c.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new br(new Float32Array(i*this.count),i,this.count,Ou,Ni));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Uf=new U,yx=new U,xx=new $e,fs=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Uf.subVectors(n,t).cross(yx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Uf),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xx.getNormalMatrix(e),i=this.coplanarPoint(Uf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zr=new Jn,bx=new Je(.5,.5),Qc=new U,Sr=class{constructor(e=new fs,t=new fs,n=new fs,i=new fs,r=new fs,o=new fs){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=es,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],_=r[8],g=r[9],m=r[10],p=r[11],M=r[12],w=r[13],y=r[14],b=r[15];if(i[0].setComponents(l-o,d-u,p-_,b-M).normalize(),i[1].setComponents(l+o,d+u,p+_,b+M).normalize(),i[2].setComponents(l+a,d+h,p+g,b+w).normalize(),i[3].setComponents(l-a,d-h,p-g,b-w).normalize(),n)i[4].setComponents(c,f,m,y).normalize(),i[5].setComponents(l-c,d-f,p-m,b-y).normalize();else if(i[4].setComponents(l-c,d-f,p-m,b-y).normalize(),t===es)i[5].setComponents(l+c,d+f,p+m,b+y).normalize();else if(t===bl)i[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zr)}intersectsSprite(e){Zr.center.set(0,0,0);let t=bx.distanceTo(e.center);return Zr.radius=.7071067811865476+t,Zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Qc.x=i.normal.x>0?e.max.x:e.min.x,Qc.y=i.normal.y>0?e.max.y:e.min.y,Qc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Qc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var da=class extends $n{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},pu=new U,mu=new U,pg=new Fe,ml=new gs,eu=new Jn,Nf=new U,mg=new U,oo=class extends zt{constructor(e=new zn,t=new da){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)pu.fromBufferAttribute(t,i-1),mu.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=pu.distanceTo(mu);e.setAttribute("lineDistance",new On(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eu.copy(n.boundingSphere),eu.applyMatrix4(i),eu.radius+=r,e.ray.intersectsSphere(eu)===!1)return;pg.copy(i).invert(),ml.copy(e.ray).applyMatrix4(pg);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let g=d,m=_-1;g<m;g+=l){let p=u.getX(g),M=u.getX(g+1),w=tu(this,e,ml,c,p,M,g);w&&t.push(w)}if(this.isLineLoop){let g=u.getX(_-1),m=u.getX(d),p=tu(this,e,ml,c,g,m,_-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),_=Math.min(f.count,o.start+o.count);for(let g=d,m=_-1;g<m;g+=l){let p=tu(this,e,ml,c,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){let g=tu(this,e,ml,c,_-1,d,_-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function tu(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(pu.fromBufferAttribute(a,i),mu.fromBufferAttribute(a,r),t.distanceSqToSegment(pu,mu,Nf,mg)>n)return;Nf.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Nf);if(!(l<e.near||l>e.far))return{distance:l,point:mg.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var gg=new U,_g=new U,Il=class extends oo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)gg.fromBufferAttribute(t,i),_g.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+gg.distanceTo(_g);e.setAttribute("lineDistance",new On(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Pl=class extends oo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},pa=class extends $n{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vg=new Fe,Vf=new gs,nu=new Jn,iu=new U,Ll=class extends zt{constructor(e=new zn,t=new pa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nu.copy(n.boundingSphere),nu.applyMatrix4(i),nu.radius+=r,e.ray.intersectsSphere(nu)===!1)return;vg.copy(i).invert(),Vf.copy(e.ray).applyMatrix4(vg);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let _=f,g=d;_<g;_++){let m=l.getX(_);iu.fromBufferAttribute(h,m),yg(iu,m,c,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let _=f,g=d;_<g;_++)iu.fromBufferAttribute(h,_),yg(iu,_,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function yg(s,e,t,n,i,r,o){let a=Vf.distanceSqToPoint(s);if(a<t){let c=new U;Vf.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Dl=class extends cn{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hs=class extends cn{constructor(e,t,n=Ui,i,r,o,a=Mn,c=Mn,l,u=ra,h=1){if(u!==ra&&u!==Ma)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new aa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var xi=class s extends zn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,h=e/a,f=t/c,d=[],_=[],g=[],m=[];for(let p=0;p<u;p++){let M=p*f-o;for(let w=0;w<l;w++){let y=w*h-r;_.push(y,-M,0),g.push(0,0,1),m.push(w/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let w=M+l*p,y=M+l*(p+1),b=M+1+l*(p+1),S=M+1+l*p;d.push(w,y,S),d.push(y,b,S)}this.setIndex(d),this.setAttribute("position",new On(_,3)),this.setAttribute("normal",new On(g,3)),this.setAttribute("uv",new On(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var ao=class extends $n{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ad,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Qn=class extends ao{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Je(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var gu=class extends $n{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=o0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_u=class extends $n{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function su(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Mx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Sx(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function xg(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function x0(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Gs=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vu=class extends Gs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jr,endingEnd:Jr}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case $r:r=e,a=2*t-n;break;case yl:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case $r:o=e,c=2*n-t;break;case yl:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,_=(n-t)/(i-t),g=_*_,m=g*_,p=-f*m+2*f*g-f*_,M=(1+f)*m+(-1.5-2*f)*g+(-.5+f)*_+1,w=(-1-d)*m+(1.5+d)*g+.5*_,y=d*m-d*g;for(let b=0;b!==a;++b)r[b]=p*o[u+b]+M*o[l+b]+w*o[c+b]+y*o[h+b];return r}},Ul=class extends Gs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},yu=class extends Gs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ei=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=su(t,this.TimeBufferType),this.values=su(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:su(e.times,Array),values:su(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case to:t=this.InterpolantFactoryMethodDiscrete;break;case no:t=this.InterpolantFactoryMethodLinear;break;case ru:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return to;case this.InterpolantFactoryMethodLinear:return no;case this.InterpolantFactoryMethodSmooth:return ru}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Mx(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ru,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let _=0;_!==n;++_){let g=t[h+_];if(g!==t[f+_]||g!==t[d+_]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=no;var Ws=class extends ei{constructor(e,t,n){super(e,t,n)}};Ws.prototype.ValueTypeName="bool";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=to;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Nl=class extends ei{constructor(e,t,n,i){super(e,t,n,i)}};Nl.prototype.ValueTypeName="color";var _s=class extends ei{constructor(e,t,n,i){super(e,t,n,i)}};_s.prototype.ValueTypeName="number";var xu=class extends Gs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let u=l+a;l!==u;l+=4)vt.slerpFlat(r,0,o,l-a,o,l,c);return r}},vs=class extends ei{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new xu(this.times,this.values,this.getValueSize(),e)}};vs.prototype.ValueTypeName="quaternion";vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Xs=class extends ei{constructor(e,t,n){super(e,t,n)}};Xs.prototype.ValueTypeName="string";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=to;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends ei{constructor(e,t,n,i){super(e,t,n,i)}};ys.prototype.ValueTypeName="vector";var lo=class{constructor(e="",t=-1,n=[],i=ph){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ns(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Tx(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(ei.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=Sx(c);c=xg(c,1,u),l=xg(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new _s(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,_,g){if(d.length!==0){let m=[],p=[];x0(d,m,p,_),m.length!==0&&g.push(new h(f,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},_;for(_=0;_<f.length;_++)if(f[_].morphTargets)for(let g=0;g<f[_].morphTargets.length;g++)d[f[_].morphTargets[g]]=-1;for(let g in d){let m=[],p=[];for(let M=0;M!==f[_].morphTargets.length;++M){let w=f[_];m.push(w.time),p.push(w.morphTarget===g?1:0)}i.push(new _s(".morphTargetInfluence["+g+"]",m,p))}c=d.length*o}else{let d=".bones["+t[h].name+"]";n(ys,d+".position",f,"pos",i),n(vs,d+".quaternion",f,"rot",i),n(ys,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function wx(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return _s;case"vector":case"vector2":case"vector3":case"vector4":return ys;case"color":return Nl;case"quaternion":return vs;case"bool":case"boolean":return Ws;case"string":return Xs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Tx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=wx(s.type);if(s.times===void 0){let t=[],n=[];x0(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var ps={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},bu=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],_=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},b0=new bu,xs=class{constructor(e){this.manager=e!==void 0?e:b0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};xs.DEFAULT_MATERIAL_NAME="__DEFAULT";var zs={},Hf=class extends Error{constructor(e,t){super(e),this.response=t}},ma=class extends xs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ps.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(zs[e]!==void 0){zs[e].push({onLoad:t,onProgress:n,onError:i});return}zs[e]=[],zs[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=zs[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,_=d!==0,g=0,m=new ReadableStream({start(p){M();function M(){h.read().then(({done:w,value:y})=>{if(w)p.close();else{g+=y.byteLength;let b=new ProgressEvent("progress",{lengthComputable:_,loaded:g,total:d});for(let S=0,T=u.length;S<T;S++){let A=u[S];A.onProgress&&A.onProgress(b)}p.enqueue(y),M()}},w=>{p.error(w)})}}});return new Response(m)}else throw new Hf(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(_=>d.decode(_))}}}).then(l=>{ps.add(`file:${e}`,l);let u=zs[e];delete zs[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=zs[e];if(u===void 0)throw this.manager.itemError(e),l;delete zs[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var na=new WeakMap,Mu=class extends xs{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ps.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=na.get(o);h===void 0&&(h=[],na.set(o,h)),h.push({onLoad:t,onError:i})}return o}let a=oa("img");function c(){u(),t&&t(this);let h=na.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}na.delete(this),r.manager.itemEnd(e)}function l(h){u(),i&&i(h),ps.remove(`image:${e}`);let f=na.get(this)||[];for(let d=0;d<f.length;d++){let _=f[d];_.onError&&_.onError(h)}na.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ps.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var kl=class extends xs{constructor(e){super(e)}load(e,t,n,i){let r=new cn,o=new Mu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},ga=class extends zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var kf=new Fe,bg=new U,Mg=new U,Fl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.mapType=ss,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;bg.setFromMatrixPosition(e.matrixWorld),t.position.copy(bg),Mg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mg),t.updateMatrixWorld(),kf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(kf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Gf=class extends Fl{constructor(){super(new sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=io*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ol=class extends ga{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Gf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Sg=new Fe,gl=new U,Ff=new U,Wf=class extends Fl{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Je(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),gl.setFromMatrixPosition(e.matrixWorld),n.position.copy(gl),Ff.copy(n.position),Ff.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ff),n.updateMatrixWorld(),i.makeTranslation(-gl.x,-gl.y,-gl.z),Sg.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sg,n.coordinateSystem,n.reversedDepth)}},Bl=class extends ga{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Wf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},bs=class extends Tl{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xf=class extends Fl{constructor(){super(new bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zl=class extends ga{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new Xf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var qs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Of=new WeakMap,Vl=class extends xs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ps.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Of.has(o)===!0)i&&i(Of.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ps.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Of.set(c,l),ps.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ps.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Su=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var wu=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){vt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;vt.multiplyQuaternionsFlat(e,o,e,t,e,n),vt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},dd="\\[\\]\\.:\\/",Ax=new RegExp("["+dd+"]","g"),pd="[^"+dd+"]",Ex="[^"+dd.replace("\\.","")+"]",Rx=/((?:WC+[\/:])*)/.source.replace("WC",pd),Cx=/(WCOD+)?/.source.replace("WCOD",Ex),Ix=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pd),Px=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pd),Lx=new RegExp("^"+Rx+Cx+Ix+Px+"$"),Dx=["material","materials","bones","map"],qf=class{constructor(e,t,n){let i=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ax,"")}static parseTrackName(e){let t=Lx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Dx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=qf;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tu=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),c={endingStart:Jr,endingEnd:Jr};for(let l=0;l!==o;++l){let u=r[l].createInterpolant(null);a[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=i0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case r0:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulateAdditive(a);break;case ph:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===s0;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===n0){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=$r,i.endingEnd=$r):(e?i.endingStart=this.zeroSlopeAtStart?$r:Jr:i.endingStart=yl,t?i.endingEnd=this.zeroSlopeAtEnd?$r:Jr:i.endingEnd=yl)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}},Ux=new Float32Array(1),Hl=class extends ms{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==r;++h){let f=i[h],d=f.name,_=u[d];if(_!==void 0)++_.referenceCount,o[h]=_;else{if(_=o[h],_!==void 0){_._cacheIndex===null&&(++_.referenceCount,this._addInactiveBinding(_,c,d));continue}let g=t&&t._propertyBindings[h].binding.parsedPath;_=new wu(bt.create(n,d,g),f.ValueTypeName,f.getValueSize()),++_.referenceCount,this._addInactiveBinding(_,c,d),o[h]=_}a[h].resultBuffer=_.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Ul(new Float32Array(2),new Float32Array(2),1,Ux),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?lo.findByName(i,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=ph),c!==void 0){let h=c.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let u=new Tu(this,o,t,n);return this._bindAction(u,l),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?lo.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let u=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var wg=new Fe,Gl=class{constructor(e,t,n=0,i=1/0){this.ray=new gs(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new la,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return wg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wg),this}intersectObject(e,t=!0,n=[]){return Yf(e,this,n,t),n.sort(Tg),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Yf(e[i],this,n,t);return n.sort(Tg),n}};function Tg(s,e){return s.distance-e.distance}function Yf(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Yf(r[o],e,t,!0)}}function md(s,e,t,n){let i=Nx(n);switch(t){case id:return s*e;case Ou:return s*e/i.components*i.byteLength;case Bu:return s*e/i.components*i.byteLength;case Yl:return s*e*2/i.components*i.byteLength;case zu:return s*e*2/i.components*i.byteLength;case sd:return s*e*3/i.components*i.byteLength;case Hn:return s*e*4/i.components*i.byteLength;case Vu:return s*e*4/i.components*i.byteLength;case jl:case Zl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Kl:case Jl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Gu:case Xu:return Math.max(s,16)*Math.max(e,8)/4;case Hu:case Wu:return Math.max(s,8)*Math.max(e,8)/2;case qu:case Yu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ju:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Zu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ku:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ju:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case $u:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Qu:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case eh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case th:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case nh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ih:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case sh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case rh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case oh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case ah:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case lh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case $l:case ch:case uh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case rd:case hh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case fh:case dh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Nx(s){switch(s){case ss:case ed:return{byteLength:1,components:1};case ya:case td:case xa:return{byteLength:2,components:1};case ku:case Fu:return{byteLength:2,components:4};case Ui:case Nu:case Ni:return{byteLength:4,components:1};case nd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"179"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="179");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function X0(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Fx(s){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(s.bindBuffer(l,a),h.length===0)s.bufferSubData(l,0,u);else{h.sort((d,_)=>d.start-_.start);let f=0;for(let d=1;d<h.length;d++){let _=h[f],g=h[d];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,h[f]=g)}h.length=f+1;for(let d=0,_=h.length;d<_;d++){let g=h[d];s.bufferSubData(l,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Ox=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bx=`#ifdef USE_ALPHAHASH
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
#endif`,zx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wx=`#ifdef USE_AOMAP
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
#endif`,Xx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qx=`#ifdef USE_BATCHING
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
#endif`,Yx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jx=`#ifdef USE_IRIDESCENCE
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
#endif`,$x=`#ifdef USE_BUMPMAP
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
#endif`,Qx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,e1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,t1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,s1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,r1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,o1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,a1=`#define PI 3.141592653589793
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
} // validated`,l1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,c1=`vec3 transformedNormal = objectNormal;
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
#endif`,u1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,h1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,d1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,p1="gl_FragColor = linearToOutputTexel( gl_FragColor );",m1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,g1=`#ifdef USE_ENVMAP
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
#endif`,_1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,v1=`#ifdef USE_ENVMAP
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
#endif`,y1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,x1=`#ifdef USE_ENVMAP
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
#endif`,b1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,M1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,w1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,T1=`#ifdef USE_GRADIENTMAP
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
}`,A1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,E1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,R1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,C1=`uniform bool receiveShadow;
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
#endif`,I1=`#ifdef USE_ENVMAP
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
#endif`,P1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,L1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,U1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N1=`PhysicalMaterial material;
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
#endif`,k1=`struct PhysicalMaterial {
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
}`,F1=`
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
#endif`,O1=`#if defined( RE_IndirectDiffuse )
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
#endif`,B1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,z1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,V1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,W1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Y1=`#if defined( USE_POINTS_UV )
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
#endif`,j1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Z1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,J1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q1=`#ifdef USE_MORPHTARGETS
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
#endif`,eb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ib=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ob=`#ifdef USE_NORMALMAP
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
#endif`,ab=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ub=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,db=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_b=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mb=`float getShadowMask() {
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
}`,Sb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wb=`#ifdef USE_SKINNING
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
#endif`,Tb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ab=`#ifdef USE_SKINNING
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
#endif`,Eb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ib=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pb=`#ifdef USE_TRANSMISSION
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
#endif`,Lb=`#ifdef USE_TRANSMISSION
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
#endif`,Db=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ub=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ob=`uniform sampler2D t2D;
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
}`,Bb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gb=`#include <common>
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
}`,Wb=`#if DEPTH_PACKING == 3200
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
}`,Xb=`#define DISTANCE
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
}`,qb=`#define DISTANCE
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
}`,Yb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zb=`uniform float scale;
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
}`,Kb=`uniform vec3 diffuse;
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
}`,Jb=`#include <common>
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
}`,$b=`uniform vec3 diffuse;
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
}`,Qb=`#define LAMBERT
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
}`,eM=`#define LAMBERT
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
}`,tM=`#define MATCAP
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
}`,nM=`#define MATCAP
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
}`,iM=`#define NORMAL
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
}`,sM=`#define NORMAL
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
}`,rM=`#define PHONG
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
}`,oM=`#define PHONG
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
}`,aM=`#define STANDARD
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
}`,lM=`#define STANDARD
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
}`,cM=`#define TOON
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
}`,uM=`#define TOON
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
}`,hM=`uniform float size;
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
}`,fM=`uniform vec3 diffuse;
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
}`,dM=`#include <common>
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
}`,pM=`uniform vec3 color;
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
}`,mM=`uniform float rotation;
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
}`,gM=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Ox,alphahash_pars_fragment:Bx,alphamap_fragment:zx,alphamap_pars_fragment:Vx,alphatest_fragment:Hx,alphatest_pars_fragment:Gx,aomap_fragment:Wx,aomap_pars_fragment:Xx,batching_pars_vertex:qx,batching_vertex:Yx,begin_vertex:jx,beginnormal_vertex:Zx,bsdfs:Kx,iridescence_fragment:Jx,bumpmap_pars_fragment:$x,clipping_planes_fragment:Qx,clipping_planes_pars_fragment:e1,clipping_planes_pars_vertex:t1,clipping_planes_vertex:n1,color_fragment:i1,color_pars_fragment:s1,color_pars_vertex:r1,color_vertex:o1,common:a1,cube_uv_reflection_fragment:l1,defaultnormal_vertex:c1,displacementmap_pars_vertex:u1,displacementmap_vertex:h1,emissivemap_fragment:f1,emissivemap_pars_fragment:d1,colorspace_fragment:p1,colorspace_pars_fragment:m1,envmap_fragment:g1,envmap_common_pars_fragment:_1,envmap_pars_fragment:v1,envmap_pars_vertex:y1,envmap_physical_pars_fragment:I1,envmap_vertex:x1,fog_vertex:b1,fog_pars_vertex:M1,fog_fragment:S1,fog_pars_fragment:w1,gradientmap_pars_fragment:T1,lightmap_pars_fragment:A1,lights_lambert_fragment:E1,lights_lambert_pars_fragment:R1,lights_pars_begin:C1,lights_toon_fragment:P1,lights_toon_pars_fragment:L1,lights_phong_fragment:D1,lights_phong_pars_fragment:U1,lights_physical_fragment:N1,lights_physical_pars_fragment:k1,lights_fragment_begin:F1,lights_fragment_maps:O1,lights_fragment_end:B1,logdepthbuf_fragment:z1,logdepthbuf_pars_fragment:V1,logdepthbuf_pars_vertex:H1,logdepthbuf_vertex:G1,map_fragment:W1,map_pars_fragment:X1,map_particle_fragment:q1,map_particle_pars_fragment:Y1,metalnessmap_fragment:j1,metalnessmap_pars_fragment:Z1,morphinstance_vertex:K1,morphcolor_vertex:J1,morphnormal_vertex:$1,morphtarget_pars_vertex:Q1,morphtarget_vertex:eb,normal_fragment_begin:tb,normal_fragment_maps:nb,normal_pars_fragment:ib,normal_pars_vertex:sb,normal_vertex:rb,normalmap_pars_fragment:ob,clearcoat_normal_fragment_begin:ab,clearcoat_normal_fragment_maps:lb,clearcoat_pars_fragment:cb,iridescence_pars_fragment:ub,opaque_fragment:hb,packing:fb,premultiplied_alpha_fragment:db,project_vertex:pb,dithering_fragment:mb,dithering_pars_fragment:gb,roughnessmap_fragment:_b,roughnessmap_pars_fragment:vb,shadowmap_pars_fragment:yb,shadowmap_pars_vertex:xb,shadowmap_vertex:bb,shadowmask_pars_fragment:Mb,skinbase_vertex:Sb,skinning_pars_vertex:wb,skinning_vertex:Tb,skinnormal_vertex:Ab,specularmap_fragment:Eb,specularmap_pars_fragment:Rb,tonemapping_fragment:Cb,tonemapping_pars_fragment:Ib,transmission_fragment:Pb,transmission_pars_fragment:Lb,uv_pars_fragment:Db,uv_pars_vertex:Ub,uv_vertex:Nb,worldpos_vertex:kb,background_vert:Fb,background_frag:Ob,backgroundCube_vert:Bb,backgroundCube_frag:zb,cube_vert:Vb,cube_frag:Hb,depth_vert:Gb,depth_frag:Wb,distanceRGBA_vert:Xb,distanceRGBA_frag:qb,equirect_vert:Yb,equirect_frag:jb,linedashed_vert:Zb,linedashed_frag:Kb,meshbasic_vert:Jb,meshbasic_frag:$b,meshlambert_vert:Qb,meshlambert_frag:eM,meshmatcap_vert:tM,meshmatcap_frag:nM,meshnormal_vert:iM,meshnormal_frag:sM,meshphong_vert:rM,meshphong_frag:oM,meshphysical_vert:aM,meshphysical_frag:lM,meshtoon_vert:cM,meshtoon_frag:uM,points_vert:hM,points_frag:fM,shadow_vert:dM,shadow_frag:pM,sprite_vert:mM,sprite_frag:gM},be={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Ss={basic:{uniforms:Ln([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:Ln([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Be(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:Ln([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:Ln([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:Ln([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Be(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:Ln([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:Ln([be.points,be.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:Ln([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:Ln([be.common,be.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:Ln([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:Ln([be.sprite,be.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:Ln([be.common,be.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:Ln([be.lights,be.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Ss.physical={uniforms:Ln([Ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var mh={r:0,b:0,g:0},mo=new Bn,_M=new Fe;function vM(s,e,t,n,i,r,o){let a=new Be(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function _(w){let y=w.isScene===!0?w.background:null;return y&&y.isTexture&&(y=(w.backgroundBlurriness>0?t:e).get(y)),y}function g(w){let y=!1,b=_(w);b===null?p(a,c):b&&b.isColor&&(p(b,1),y=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(w,y){let b=_(y);b&&(b.isCubeTexture||b.mapping===ql)?(u===void 0&&(u=new Mt(new xr(1,1,1),new It({name:"BackgroundCubeMaterial",uniforms:po(Ss.backgroundCube.uniforms),vertexShader:Ss.backgroundCube.vertexShader,fragmentShader:Ss.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),mo.copy(y.backgroundRotation),mo.x*=-1,mo.y*=-1,mo.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(mo.y*=-1,mo.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(_M.makeRotationFromEuler(mo)),u.material.toneMapped=rt.getTransfer(b.colorSpace)!==_t,(h!==b||f!==b.version||d!==s.toneMapping)&&(u.material.needsUpdate=!0,h=b,f=b.version,d=s.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Mt(new xi(2,2),new It({name:"BackgroundMaterial",uniforms:po(Ss.background.uniforms),vertexShader:Ss.background.vertexShader,fragmentShader:Ss.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=rt.getTransfer(b.colorSpace)!==_t,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,d=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function p(w,y){w.getRGB(mh,fd(s)),n.buffers.color.setClear(mh.r,mh.g,mh.b,y,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,y=1){a.set(w),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,p(a,c)},render:g,addToRenderList:m,dispose:M}}function yM(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(x,R,L,D,k){let z=!1,N=h(D,L,R);r!==N&&(r=N,l(r.object)),z=d(x,D,L,k),z&&_(x,D,L,k),k!==null&&e.update(k,s.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,y(x,R,L,D),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return s.createVertexArray()}function l(x){return s.bindVertexArray(x)}function u(x){return s.deleteVertexArray(x)}function h(x,R,L){let D=L.wireframe===!0,k=n[x.id];k===void 0&&(k={},n[x.id]=k);let z=k[R.id];z===void 0&&(z={},k[R.id]=z);let N=z[D];return N===void 0&&(N=f(c()),z[D]=N),N}function f(x){let R=[],L=[],D=[];for(let k=0;k<t;k++)R[k]=0,L[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:D,object:x,attributes:{},index:null}}function d(x,R,L,D){let k=r.attributes,z=R.attributes,N=0,H=L.getAttributes();for(let F in H)if(H[F].location>=0){let ne=k[F],q=z[F];if(q===void 0&&(F==="instanceMatrix"&&x.instanceMatrix&&(q=x.instanceMatrix),F==="instanceColor"&&x.instanceColor&&(q=x.instanceColor)),ne===void 0||ne.attribute!==q||q&&ne.data!==q.data)return!0;N++}return r.attributesNum!==N||r.index!==D}function _(x,R,L,D){let k={},z=R.attributes,N=0,H=L.getAttributes();for(let F in H)if(H[F].location>=0){let ne=z[F];ne===void 0&&(F==="instanceMatrix"&&x.instanceMatrix&&(ne=x.instanceMatrix),F==="instanceColor"&&x.instanceColor&&(ne=x.instanceColor));let q={};q.attribute=ne,ne&&ne.data&&(q.data=ne.data),k[F]=q,N++}r.attributes=k,r.attributesNum=N,r.index=D}function g(){let x=r.newAttributes;for(let R=0,L=x.length;R<L;R++)x[R]=0}function m(x){p(x,0)}function p(x,R){let L=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;L[x]=1,D[x]===0&&(s.enableVertexAttribArray(x),D[x]=1),k[x]!==R&&(s.vertexAttribDivisor(x,R),k[x]=R)}function M(){let x=r.newAttributes,R=r.enabledAttributes;for(let L=0,D=R.length;L<D;L++)R[L]!==x[L]&&(s.disableVertexAttribArray(L),R[L]=0)}function w(x,R,L,D,k,z,N){N===!0?s.vertexAttribIPointer(x,R,L,k,z):s.vertexAttribPointer(x,R,L,D,k,z)}function y(x,R,L,D){g();let k=D.attributes,z=L.getAttributes(),N=R.defaultAttributeValues;for(let H in z){let F=z[H];if(F.location>=0){let $=k[H];if($===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&($=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&($=x.instanceColor)),$!==void 0){let ne=$.normalized,q=$.itemSize,J=e.get($);if(J===void 0)continue;let re=J.buffer,te=J.type,W=J.bytesPerElement,se=te===s.INT||te===s.UNSIGNED_INT||$.gpuType===Nu;if($.isInterleavedBufferAttribute){let Z=$.data,ge=Z.stride,de=$.offset;if(Z.isInstancedInterleavedBuffer){for(let Ee=0;Ee<F.locationSize;Ee++)p(F.location+Ee,Z.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Ee=0;Ee<F.locationSize;Ee++)m(F.location+Ee);s.bindBuffer(s.ARRAY_BUFFER,re);for(let Ee=0;Ee<F.locationSize;Ee++)w(F.location+Ee,q/F.locationSize,te,ne,ge*W,(de+q/F.locationSize*Ee)*W,se)}else{if($.isInstancedBufferAttribute){for(let Z=0;Z<F.locationSize;Z++)p(F.location+Z,$.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Z=0;Z<F.locationSize;Z++)m(F.location+Z);s.bindBuffer(s.ARRAY_BUFFER,re);for(let Z=0;Z<F.locationSize;Z++)w(F.location+Z,q/F.locationSize,te,ne,q*W,q/F.locationSize*Z*W,se)}}else if(N!==void 0){let ne=N[H];if(ne!==void 0)switch(ne.length){case 2:s.vertexAttrib2fv(F.location,ne);break;case 3:s.vertexAttrib3fv(F.location,ne);break;case 4:s.vertexAttrib4fv(F.location,ne);break;default:s.vertexAttrib1fv(F.location,ne)}}}}M()}function b(){A();for(let x in n){let R=n[x];for(let L in R){let D=R[L];for(let k in D)u(D[k].object),delete D[k];delete R[L]}delete n[x]}}function S(x){if(n[x.id]===void 0)return;let R=n[x.id];for(let L in R){let D=R[L];for(let k in D)u(D[k].object),delete D[k];delete R[L]}delete n[x.id]}function T(x){for(let R in n){let L=n[R];if(L[x.id]===void 0)continue;let D=L[x.id];for(let k in D)u(D[k].object),delete D[k];delete L[x.id]}}function A(){v(),o=!0,r!==i&&(r=i,l(r.object))}function v(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:v,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:m,disableUnusedAttributes:M}}function xM(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(s.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let _=0;_<h;_++)d+=u[_];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let _=0;_<l.length;_++)o(l[_],u[_],f[_]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let _=0;for(let g=0;g<h;g++)_+=u[g]*f[g];t.update(_,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function bM(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==Hn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let A=T===xa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==ss&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Ni&&!A)}function c(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=_>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:y,vertexTextures:b,maxSamples:S}}function MM(s){let e=this,t=null,n=0,i=!1,r=!1,o=new fs,a=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let _=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,p=s.get(h);if(!i||_===null||_.length===0||r&&!m)r?u(null):l();else{let M=r?0:n,w=M*4,y=p.clippingState||null;c.value=y,y=u(_,f,w,d);for(let b=0;b!==w;++b)y[b]=t[b];p.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,_){let g=h!==null?h.length:0,m=null;if(g!==0){if(m=c.value,_!==!0||m===null){let p=d+g*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,y=d;w!==g;++w,y+=4)o.copy(h[w]).applyMatrix4(M,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function SM(s){let e=new WeakMap;function t(o,a){return a===Lu?o.mapping=co:a===Du&&(o.mapping=uo),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Lu||a===Du)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new du(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ta=4,M0=[.125,.215,.35,.446,.526,.582],vo=20,gd=new bs,S0=new Be,_d=null,vd=0,yd=0,xd=!1,_o=(1+Math.sqrt(5))/2,wa=1/_o,w0=[new U(-_o,wa,0),new U(_o,wa,0),new U(-wa,0,_o),new U(wa,0,_o),new U(0,_o,-wa),new U(0,_o,wa),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],wM=new U,vh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=wM}=r;_d=this._renderer.getRenderTarget(),vd=this._renderer.getActiveCubeFace(),yd=this._renderer.getActiveMipmapLevel(),xd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=E0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=A0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_d,vd,yd),this._renderer.xr.enabled=xd,e.scissorTest=!1,gh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===co||e.mapping===uo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_d=this._renderer.getRenderTarget(),vd=this._renderer.getActiveCubeFace(),yd=this._renderer.getActiveMipmapLevel(),xd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:xa,format:Hn,colorSpace:Sn,depthBuffer:!1},i=T0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=T0(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=TM(r)),this._blurMaterial=AM(r,e,t)}return i}_compileMaterial(e){let t=new Mt(this._lodPlanes[0],e);this._renderer.compile(t,gd)}_sceneToCubeUV(e,t,n,i,r){let c=new sn(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(S0),h.toneMapping=js,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));let g=new yi({name:"PMREM.Background",side:Vn,depthWrite:!1,depthTest:!1}),m=new Mt(new xr,g),p=!1,M=e.background;M?M.isColor&&(g.color.copy(M),e.background=null,p=!0):(g.color.copy(S0),p=!0);for(let w=0;w<6;w++){let y=w%3;y===0?(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[w],r.y,r.z)):y===1?(c.up.set(0,0,l[w]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[w],r.z)):(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[w]));let b=this._cubeSize;gh(i,y*b,w>2?b:0,b,b),h.setRenderTarget(i),p&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===co||e.mapping===uo;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=E0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=A0());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Mt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;gh(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,gd)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=w0[(i-r-1)%w0.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Mt(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*vo-1),g=r/_,m=isFinite(r)?1+Math.floor(u*g):vo;m>vo&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vo}`);let p=[],M=0;for(let T=0;T<vo;++T){let A=T/g,v=Math.exp(-A*A/2);p.push(v),T===0?M+=v:T<m&&(M+=2*v)}for(let T=0;T<p.length;T++)p[T]=p[T]/M;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:w}=this;f.dTheta.value=_,f.mipInt.value=w-n;let y=this._sizeLods[i],b=3*y*(i>w-Ta?i-w+Ta:0),S=4*(this._cubeSize-y);gh(t,b,S,3*y,2*y),c.setRenderTarget(t),c.render(h,gd)}};function TM(s){let e=[],t=[],n=[],i=s,r=s-Ta+1+M0.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Ta?c=M0[o-s+Ta-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,_=6,g=3,m=2,p=1,M=new Float32Array(g*_*d),w=new Float32Array(m*_*d),y=new Float32Array(p*_*d);for(let S=0;S<d;S++){let T=S%3*2/3-1,A=S>2?0:-1,v=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];M.set(v,g*_*S),w.set(f,m*_*S);let x=[S,S,S,S,S,S];y.set(x,p*_*S)}let b=new zn;b.setAttribute("position",new ft(M,g)),b.setAttribute("uv",new ft(w,m)),b.setAttribute("faceIndex",new ft(y,p)),e.push(b),i>Ta&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function T0(s,e,t){let n=new Pn(s,e,t);return n.texture.mapping=ql,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gh(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function AM(s,e,t){let n=new Float32Array(vo),i=new U(0,1,0);return new It({name:"SphericalGaussianBlur",defines:{n:vo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Id(),fragmentShader:`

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
		`,blending:Ys,depthTest:!1,depthWrite:!1})}function A0(){return new It({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Id(),fragmentShader:`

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
		`,blending:Ys,depthTest:!1,depthWrite:!1})}function E0(){return new It({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Id(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ys,depthTest:!1,depthWrite:!1})}function Id(){return`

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
	`}function EM(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Lu||c===Du,u=c===co||c===uo;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new vh(s)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&i(d)?(t===null&&(t=new vh(s)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function RM(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&so("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function CM(s,e,t,n){let i={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let _ in f.attributes)e.remove(f.attributes[_]);f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)e.update(f[d],s.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,_=h.attributes.position,g=0;if(d!==null){let M=d.array;g=d.version;for(let w=0,y=M.length;w<y;w+=3){let b=M[w+0],S=M[w+1],T=M[w+2];f.push(b,S,S,T,T,b)}}else if(_!==void 0){let M=_.array;g=_.version;for(let w=0,y=M.length/3-1;w<y;w+=3){let b=w+0,S=w+1,T=w+2;f.push(b,S,S,T,T,b)}}else return;let m=new(hd(f)?wl:Sl)(f,1);m.version=g;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function IM(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,_){_!==0&&(s.drawElementsInstanced(n,d,r,f*o,_),t.update(d,n,_))}function u(f,d,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,_);let m=0;for(let p=0;p<_;p++)m+=d[p];t.update(m,n,1)}function h(f,d,_,g){if(_===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,g,0,_);let p=0;for(let M=0;M<_;M++)p+=d[M]*g[M];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function PM(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function LM(s,e,t){let n=new WeakMap,i=new ot;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let v=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],w=0;d===!0&&(w=1),_===!0&&(w=2),g===!0&&(w=3);let y=a.attributes.position.count*w,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*b*4*h),T=new Ml(S,y,b,h);T.type=Ni,T.needsUpdate=!0;let A=w*4;for(let x=0;x<h;x++){let R=m[x],L=p[x],D=M[x],k=y*b*4*x;for(let z=0;z<R.count;z++){let N=z*A;d===!0&&(i.fromBufferAttribute(R,z),S[k+N+0]=i.x,S[k+N+1]=i.y,S[k+N+2]=i.z,S[k+N+3]=0),_===!0&&(i.fromBufferAttribute(L,z),S[k+N+4]=i.x,S[k+N+5]=i.y,S[k+N+6]=i.z,S[k+N+7]=0),g===!0&&(i.fromBufferAttribute(D,z),S[k+N+8]=i.x,S[k+N+9]=i.y,S[k+N+10]=i.z,S[k+N+11]=D.itemSize===4?i.w:1)}}f={count:h,texture:T,size:new Je(y,b)},n.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let _=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",_),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function DM(s,e,t,n){let i=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(i.get(h)!==l&&(e.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return h}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var q0=new cn,R0=new Hs(1,1),Y0=new Ml,j0=new hu,Z0=new Al,C0=[],I0=[],P0=new Float32Array(16),L0=new Float32Array(9),D0=new Float32Array(4);function Ea(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=C0[i];if(r===void 0&&(r=new Float32Array(i),C0[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function un(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function hn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function bh(s,e){let t=I0[e];t===void 0&&(t=new Int32Array(e),I0[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function UM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function NM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;s.uniform2fv(this.addr,e),hn(t,e)}}function kM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;s.uniform3fv(this.addr,e),hn(t,e)}}function FM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;s.uniform4fv(this.addr,e),hn(t,e)}}function OM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(un(t,n))return;D0.set(n),s.uniformMatrix2fv(this.addr,!1,D0),hn(t,n)}}function BM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(un(t,n))return;L0.set(n),s.uniformMatrix3fv(this.addr,!1,L0),hn(t,n)}}function zM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(un(t,n))return;P0.set(n),s.uniformMatrix4fv(this.addr,!1,P0),hn(t,n)}}function VM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function HM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;s.uniform2iv(this.addr,e),hn(t,e)}}function GM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;s.uniform3iv(this.addr,e),hn(t,e)}}function WM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;s.uniform4iv(this.addr,e),hn(t,e)}}function XM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function qM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;s.uniform2uiv(this.addr,e),hn(t,e)}}function YM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;s.uniform3uiv(this.addr,e),hn(t,e)}}function jM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;s.uniform4uiv(this.addr,e),hn(t,e)}}function ZM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(R0.compareFunction=ld,r=R0):r=q0,t.setTexture2D(e||r,i)}function KM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||j0,i)}function JM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Z0,i)}function $M(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Y0,i)}function QM(s){switch(s){case 5126:return UM;case 35664:return NM;case 35665:return kM;case 35666:return FM;case 35674:return OM;case 35675:return BM;case 35676:return zM;case 5124:case 35670:return VM;case 35667:case 35671:return HM;case 35668:case 35672:return GM;case 35669:case 35673:return WM;case 5125:return XM;case 36294:return qM;case 36295:return YM;case 36296:return jM;case 35678:case 36198:case 36298:case 36306:case 35682:return ZM;case 35679:case 36299:case 36307:return KM;case 35680:case 36300:case 36308:case 36293:return JM;case 36289:case 36303:case 36311:case 36292:return $M}}function eS(s,e){s.uniform1fv(this.addr,e)}function tS(s,e){let t=Ea(e,this.size,2);s.uniform2fv(this.addr,t)}function nS(s,e){let t=Ea(e,this.size,3);s.uniform3fv(this.addr,t)}function iS(s,e){let t=Ea(e,this.size,4);s.uniform4fv(this.addr,t)}function sS(s,e){let t=Ea(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function rS(s,e){let t=Ea(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function oS(s,e){let t=Ea(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function aS(s,e){s.uniform1iv(this.addr,e)}function lS(s,e){s.uniform2iv(this.addr,e)}function cS(s,e){s.uniform3iv(this.addr,e)}function uS(s,e){s.uniform4iv(this.addr,e)}function hS(s,e){s.uniform1uiv(this.addr,e)}function fS(s,e){s.uniform2uiv(this.addr,e)}function dS(s,e){s.uniform3uiv(this.addr,e)}function pS(s,e){s.uniform4uiv(this.addr,e)}function mS(s,e,t){let n=this.cache,i=e.length,r=bh(t,i);un(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||q0,r[o])}function gS(s,e,t){let n=this.cache,i=e.length,r=bh(t,i);un(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||j0,r[o])}function _S(s,e,t){let n=this.cache,i=e.length,r=bh(t,i);un(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Z0,r[o])}function vS(s,e,t){let n=this.cache,i=e.length,r=bh(t,i);un(n,r)||(s.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Y0,r[o])}function yS(s){switch(s){case 5126:return eS;case 35664:return tS;case 35665:return nS;case 35666:return iS;case 35674:return sS;case 35675:return rS;case 35676:return oS;case 5124:case 35670:return aS;case 35667:case 35671:return lS;case 35668:case 35672:return cS;case 35669:case 35673:return uS;case 5125:return hS;case 36294:return fS;case 36295:return dS;case 36296:return pS;case 35678:case 36198:case 36298:case 36306:case 35682:return mS;case 35679:case 36299:case 36307:return gS;case 35680:case 36300:case 36308:case 36293:return _S;case 36289:case 36303:case 36311:case 36292:return vS}}var Md=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=QM(t.type)}},Sd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yS(t.type)}},wd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},bd=/(\w+)(\])?(\[|\.)?/g;function U0(s,e){s.seq.push(e),s.map[e.id]=e}function xS(s,e,t){let n=s.name,i=n.length;for(bd.lastIndex=0;;){let r=bd.exec(n),o=bd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){U0(t,l===void 0?new Md(a,s,e):new Sd(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new wd(a),U0(t,h)),t=h}}}var Aa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);xS(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function N0(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var bS=37297,MS=0;function SS(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var k0=new $e;function wS(s){rt._getMatrix(k0,rt.workingColorSpace,s);let e=`mat3( ${k0.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(s)){case xl:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function F0(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+SS(s.getShaderSource(e),a)}else return r}function TS(s,e){let t=wS(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function AS(s,e){let t;switch(e){case Zg:t="Linear";break;case Kg:t="Reinhard";break;case Jg:t="Cineon";break;case $g:t="ACESFilmic";break;case e0:t="AgX";break;case Xl:t="Neutral";break;case Qg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _h=new U;function ES(){rt.getLuminanceCoefficients(_h);let s=_h.x.toFixed(4),e=_h.y.toFixed(4),t=_h.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function RS(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tc).join(`
`)}function CS(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function IS(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function tc(s){return s!==""}function O0(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function B0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var PS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Td(s){return s.replace(PS,DS)}var LS=new Map;function DS(s,e){let t=tt[e];if(t===void 0){let n=LS.get(e);if(n!==void 0)t=tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Td(t)}var US=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function z0(s){return s.replace(US,NS)}function NS(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function V0(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function kS(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Zf?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Rg?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ms&&(e="SHADOWMAP_TYPE_VSM"),e}function FS(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case co:case uo:e="ENVMAP_TYPE_CUBE";break;case ql:e="ENVMAP_TYPE_CUBE_UV";break}return e}function OS(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case uo:e="ENVMAP_MODE_REFRACTION";break}return e}function BS(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case $f:e="ENVMAP_BLENDING_MULTIPLY";break;case Yg:e="ENVMAP_BLENDING_MIX";break;case jg:e="ENVMAP_BLENDING_ADD";break}return e}function zS(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function VS(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=kS(t),l=FS(t),u=OS(t),h=BS(t),f=zS(t),d=RS(t),_=CS(r),g=i.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(tc).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(tc).join(`
`),p.length>0&&(p+=`
`)):(m=[V0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tc).join(`
`),p=[V0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==js?"#define TONE_MAPPING":"",t.toneMapping!==js?tt.tonemapping_pars_fragment:"",t.toneMapping!==js?AS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,TS("linearToOutputTexel",t.outputColorSpace),ES(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(tc).join(`
`)),o=Td(o),o=O0(o,t),o=B0(o,t),a=Td(a),a=O0(a,t),a=B0(a,t),o=z0(o),a=z0(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===cd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=M+m+o,y=M+p+a,b=N0(i,i.VERTEX_SHADER,w),S=N0(i,i.FRAGMENT_SHADER,y);i.attachShader(g,b),i.attachShader(g,S),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function T(R){if(s.debug.checkShaderErrors){let L=i.getProgramInfoLog(g)||"",D=i.getShaderInfoLog(b)||"",k=i.getShaderInfoLog(S)||"",z=L.trim(),N=D.trim(),H=k.trim(),F=!0,$=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,b,S);else{let ne=F0(i,b,"vertex"),q=F0(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+ne+`
`+q)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(N===""||H==="")&&($=!1);$&&(R.diagnostics={runnable:F,programLog:z,vertexShader:{log:N,prefix:m},fragmentShader:{log:H,prefix:p}})}i.deleteShader(b),i.deleteShader(S),A=new Aa(i,g),v=IS(i,g)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let v;this.getAttributes=function(){return v===void 0&&T(this),v};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(g,bS)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=MS++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=S,this}var HS=0,Ad=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ed(e),t.set(e,n)),n}},Ed=class{constructor(e){this.id=HS++,this.code=e,this.usedTimes=0}};function GS(s,e,t,n,i,r,o){let a=new la,c=new Ad,l=new Set,u=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,x,R,L,D){let k=L.fog,z=D.geometry,N=v.isMeshStandardMaterial?L.environment:null,H=(v.isMeshStandardMaterial?t:e).get(v.envMap||N),F=H&&H.mapping===ql?H.image.height:null,$=_[v.type];v.precision!==null&&(d=i.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let ne=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,q=ne!==void 0?ne.length:0,J=0;z.morphAttributes.position!==void 0&&(J=1),z.morphAttributes.normal!==void 0&&(J=2),z.morphAttributes.color!==void 0&&(J=3);let re,te,W,se;if($){let dt=Ss[$];re=dt.vertexShader,te=dt.fragmentShader}else re=v.vertexShader,te=v.fragmentShader,c.update(v),W=c.getVertexShaderID(v),se=c.getFragmentShaderID(v);let Z=s.getRenderTarget(),ge=s.state.buffers.depth.getReversed(),de=D.isInstancedMesh===!0,Ee=D.isBatchedMesh===!0,je=!!v.map,De=!!v.matcap,I=!!H,_e=!!v.aoMap,ce=!!v.lightMap,Re=!!v.bumpMap,le=!!v.normalMap,Ue=!!v.displacementMap,ye=!!v.emissiveMap,He=!!v.metalnessMap,mt=!!v.roughnessMap,Rt=v.anisotropy>0,P=v.clearcoat>0,E=v.dispersion>0,X=v.iridescence>0,ee=v.sheen>0,oe=v.transmission>0,Q=Rt&&!!v.anisotropyMap,Oe=P&&!!v.clearcoatMap,ve=P&&!!v.clearcoatNormalMap,Le=P&&!!v.clearcoatRoughnessMap,Ne=X&&!!v.iridescenceMap,pe=X&&!!v.iridescenceThicknessMap,we=ee&&!!v.sheenColorMap,qe=ee&&!!v.sheenRoughnessMap,ke=!!v.specularMap,Me=!!v.specularColorMap,Qe=!!v.specularIntensityMap,O=oe&&!!v.transmissionMap,me=oe&&!!v.thicknessMap,xe=!!v.gradientMap,Ce=!!v.alphaMap,he=v.alphaTest>0,ie=!!v.alphaHash,Pe=!!v.extensions,Ze=js;v.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ze=s.toneMapping);let Et={shaderID:$,shaderType:v.type,shaderName:v.name,vertexShader:re,fragmentShader:te,defines:v.defines,customVertexShaderID:W,customFragmentShaderID:se,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Ee,batchingColor:Ee&&D._colorsTexture!==null,instancing:de,instancingColor:de&&D.instanceColor!==null,instancingMorph:de&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Z===null?s.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Sn,alphaToCoverage:!!v.alphaToCoverage,map:je,matcap:De,envMap:I,envMapMode:I&&H.mapping,envMapCubeUVHeight:F,aoMap:_e,lightMap:ce,bumpMap:Re,normalMap:le,displacementMap:f&&Ue,emissiveMap:ye,normalMapObjectSpace:le&&v.normalMapType===l0,normalMapTangentSpace:le&&v.normalMapType===ad,metalnessMap:He,roughnessMap:mt,anisotropy:Rt,anisotropyMap:Q,clearcoat:P,clearcoatMap:Oe,clearcoatNormalMap:ve,clearcoatRoughnessMap:Le,dispersion:E,iridescence:X,iridescenceMap:Ne,iridescenceThicknessMap:pe,sheen:ee,sheenColorMap:we,sheenRoughnessMap:qe,specularMap:ke,specularColorMap:Me,specularIntensityMap:Qe,transmission:oe,transmissionMap:O,thicknessMap:me,gradientMap:xe,opaque:v.transparent===!1&&v.blending===Qr&&v.alphaToCoverage===!1,alphaMap:Ce,alphaTest:he,alphaHash:ie,combine:v.combine,mapUv:je&&g(v.map.channel),aoMapUv:_e&&g(v.aoMap.channel),lightMapUv:ce&&g(v.lightMap.channel),bumpMapUv:Re&&g(v.bumpMap.channel),normalMapUv:le&&g(v.normalMap.channel),displacementMapUv:Ue&&g(v.displacementMap.channel),emissiveMapUv:ye&&g(v.emissiveMap.channel),metalnessMapUv:He&&g(v.metalnessMap.channel),roughnessMapUv:mt&&g(v.roughnessMap.channel),anisotropyMapUv:Q&&g(v.anisotropyMap.channel),clearcoatMapUv:Oe&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:ve&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Le&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:we&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:qe&&g(v.sheenRoughnessMap.channel),specularMapUv:ke&&g(v.specularMap.channel),specularColorMapUv:Me&&g(v.specularColorMap.channel),specularIntensityMapUv:Qe&&g(v.specularIntensityMap.channel),transmissionMapUv:O&&g(v.transmissionMap.channel),thicknessMapUv:me&&g(v.thicknessMap.channel),alphaMapUv:Ce&&g(v.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(le||Rt),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!z.attributes.uv&&(je||Ce),fog:!!k,useFog:v.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ge,skinning:D.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:J,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ze,decodeVideoTexture:je&&v.map.isVideoTexture===!0&&rt.getTransfer(v.map.colorSpace)===_t,decodeVideoTextureEmissive:ye&&v.emissiveMap.isVideoTexture===!0&&rt.getTransfer(v.emissiveMap.colorSpace)===_t,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Vt,flipSided:v.side===Vn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Pe&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&v.extensions.multiDraw===!0||Ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function p(v){let x=[];if(v.shaderID?x.push(v.shaderID):(x.push(v.customVertexShaderID),x.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)x.push(R),x.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(M(x,v),w(x,v),x.push(s.outputColorSpace)),x.push(v.customProgramCacheKey),x.join()}function M(v,x){v.push(x.precision),v.push(x.outputColorSpace),v.push(x.envMapMode),v.push(x.envMapCubeUVHeight),v.push(x.mapUv),v.push(x.alphaMapUv),v.push(x.lightMapUv),v.push(x.aoMapUv),v.push(x.bumpMapUv),v.push(x.normalMapUv),v.push(x.displacementMapUv),v.push(x.emissiveMapUv),v.push(x.metalnessMapUv),v.push(x.roughnessMapUv),v.push(x.anisotropyMapUv),v.push(x.clearcoatMapUv),v.push(x.clearcoatNormalMapUv),v.push(x.clearcoatRoughnessMapUv),v.push(x.iridescenceMapUv),v.push(x.iridescenceThicknessMapUv),v.push(x.sheenColorMapUv),v.push(x.sheenRoughnessMapUv),v.push(x.specularMapUv),v.push(x.specularColorMapUv),v.push(x.specularIntensityMapUv),v.push(x.transmissionMapUv),v.push(x.thicknessMapUv),v.push(x.combine),v.push(x.fogExp2),v.push(x.sizeAttenuation),v.push(x.morphTargetsCount),v.push(x.morphAttributeCount),v.push(x.numDirLights),v.push(x.numPointLights),v.push(x.numSpotLights),v.push(x.numSpotLightMaps),v.push(x.numHemiLights),v.push(x.numRectAreaLights),v.push(x.numDirLightShadows),v.push(x.numPointLightShadows),v.push(x.numSpotLightShadows),v.push(x.numSpotLightShadowsWithMaps),v.push(x.numLightProbes),v.push(x.shadowMapType),v.push(x.toneMapping),v.push(x.numClippingPlanes),v.push(x.numClipIntersection),v.push(x.depthPacking)}function w(v,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),x.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),v.push(a.mask)}function y(v){let x=_[v.type],R;if(x){let L=Ss[x];R=y0.clone(L.uniforms)}else R=v.uniforms;return R}function b(v,x){let R;for(let L=0,D=u.length;L<D;L++){let k=u[L];if(k.cacheKey===x){R=k,++R.usedTimes;break}}return R===void 0&&(R=new VS(s,x,v,r),u.push(R)),R}function S(v){if(--v.usedTimes===0){let x=u.indexOf(v);u[x]=u[u.length-1],u.pop(),v.destroy()}}function T(v){c.remove(v)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:b,releaseProgram:S,releaseShaderCache:T,programs:u,dispose:A}}function WS(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function XS(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function H0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function G0(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,f,d,_,g,m){let p=s[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:_,renderOrder:h.renderOrder,z:g,group:m},s[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=_,p.renderOrder=h.renderOrder,p.z=g,p.group=m),e++,p}function a(h,f,d,_,g,m){let p=o(h,f,d,_,g,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function c(h,f,d,_,g,m){let p=o(h,f,d,_,g,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||XS),n.length>1&&n.sort(f||H0),i.length>1&&i.sort(f||H0)}function u(){for(let h=e,f=s.length;h<f;h++){let d=s[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function qS(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new G0,s.set(n,[o])):i>=r.length?(o=new G0,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function YS(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Be};break;case"SpotLight":t={position:new U,direction:new U,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new U,halfWidth:new U,halfHeight:new U};break}return s[e.id]=t,t}}}function jS(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var ZS=0;function KS(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function JS(s){let e=new YS,t=jS(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let i=new U,r=new Fe,o=new Fe;function a(l){let u=0,h=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let d=0,_=0,g=0,m=0,p=0,M=0,w=0,y=0,b=0,S=0,T=0;l.sort(KS);for(let v=0,x=l.length;v<x;v++){let R=l[v],L=R.color,D=R.intensity,k=R.distance,z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=L.r*D,h+=L.g*D,f+=L.b*D;else if(R.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(R.sh.coefficients[N],D);T++}else if(R.isDirectionalLight){let N=e.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let H=R.shadow,F=t.get(R);F.shadowIntensity=H.intensity,F.shadowBias=H.bias,F.shadowNormalBias=H.normalBias,F.shadowRadius=H.radius,F.shadowMapSize=H.mapSize,n.directionalShadow[d]=F,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=R.shadow.matrix,M++}n.directional[d]=N,d++}else if(R.isSpotLight){let N=e.get(R);N.position.setFromMatrixPosition(R.matrixWorld),N.color.copy(L).multiplyScalar(D),N.distance=k,N.coneCos=Math.cos(R.angle),N.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),N.decay=R.decay,n.spot[g]=N;let H=R.shadow;if(R.map&&(n.spotLightMap[b]=R.map,b++,H.updateMatrices(R),R.castShadow&&S++),n.spotLightMatrix[g]=H.matrix,R.castShadow){let F=t.get(R);F.shadowIntensity=H.intensity,F.shadowBias=H.bias,F.shadowNormalBias=H.normalBias,F.shadowRadius=H.radius,F.shadowMapSize=H.mapSize,n.spotShadow[g]=F,n.spotShadowMap[g]=z,y++}g++}else if(R.isRectAreaLight){let N=e.get(R);N.color.copy(L).multiplyScalar(D),N.halfWidth.set(R.width*.5,0,0),N.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=N,m++}else if(R.isPointLight){let N=e.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),N.distance=R.distance,N.decay=R.decay,R.castShadow){let H=R.shadow,F=t.get(R);F.shadowIntensity=H.intensity,F.shadowBias=H.bias,F.shadowNormalBias=H.normalBias,F.shadowRadius=H.radius,F.shadowMapSize=H.mapSize,F.shadowCameraNear=H.camera.near,F.shadowCameraFar=H.camera.far,n.pointShadow[_]=F,n.pointShadowMap[_]=z,n.pointShadowMatrix[_]=R.shadow.matrix,w++}n.point[_]=N,_++}else if(R.isHemisphereLight){let N=e.get(R);N.skyColor.copy(R.color).multiplyScalar(D),N.groundColor.copy(R.groundColor).multiplyScalar(D),n.hemi[p]=N,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==d||A.pointLength!==_||A.spotLength!==g||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==M||A.numPointShadows!==w||A.numSpotShadows!==y||A.numSpotMaps!==b||A.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=m,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=y+b-S,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,A.directionalLength=d,A.pointLength=_,A.spotLength=g,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=M,A.numPointShadows=w,A.numSpotShadows=y,A.numSpotMaps=b,A.numLightProbes=T,n.version=ZS++)}function c(l,u){let h=0,f=0,d=0,_=0,g=0,m=u.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let w=l[p];if(w.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),h++}else if(w.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),d++}else if(w.isRectAreaLight){let y=n.rectArea[_];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(w.width*.5,0,0),y.halfHeight.set(0,w.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),_++}else if(w.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){let y=n.hemi[g];y.direction.setFromMatrixPosition(w.matrixWorld),y.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function W0(s){let e=new JS(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function $S(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new W0(s),e.set(i,[a])):r>=o.length?(a=new W0(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var QS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ew=`uniform sampler2D shadow_pass;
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
}`;function tw(s,e,t){let n=new Sr,i=new Je,r=new Je,o=new ot,a=new gu({depthPacking:a0}),c=new _u,l={},u=t.maxTextureSize,h={[vi]:Vn,[Vn]:vi,[Vt]:Vt},f=new It({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:QS,fragmentShader:ew}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let _=new zn;_.setAttribute("position",new ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Mt(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zf;let p=this.type;this.render=function(S,T,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let v=s.getRenderTarget(),x=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Ys),L.buffers.depth.getReversed()?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=p!==Ms&&this.type===Ms,k=p===Ms&&this.type!==Ms;for(let z=0,N=S.length;z<N;z++){let H=S[z],F=H.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;i.copy(F.mapSize);let $=F.getFrameExtents();if(i.multiply($),r.copy(F.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/$.x),i.x=r.x*$.x,F.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/$.y),i.y=r.y*$.y,F.mapSize.y=r.y)),F.map===null||D===!0||k===!0){let q=this.type!==Ms?{minFilter:Mn,magFilter:Mn}:{};F.map!==null&&F.map.dispose(),F.map=new Pn(i.x,i.y,q),F.map.texture.name=H.name+".shadowMap",F.camera.updateProjectionMatrix()}s.setRenderTarget(F.map),s.clear();let ne=F.getViewportCount();for(let q=0;q<ne;q++){let J=F.getViewport(q);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),L.viewport(o),F.updateMatrices(H,q),n=F.getFrustum(),y(T,A,F.camera,H,this.type)}F.isPointLightShadow!==!0&&this.type===Ms&&M(F,A),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(v,x,R)};function M(S,T){let A=e.update(g);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Pn(i.x,i.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(T,null,A,f,g,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(T,null,A,d,g,null)}function w(S,T,A,v){let x=null,R=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)x=R;else if(x=A.isPointLight===!0?c:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let L=x.uuid,D=T.uuid,k=l[L];k===void 0&&(k={},l[L]=k);let z=k[D];z===void 0&&(z=x.clone(),k[D]=z,T.addEventListener("dispose",b)),x=z}if(x.visible=T.visible,x.wireframe=T.wireframe,v===Ms?x.side=T.shadowSide!==null?T.shadowSide:T.side:x.side=T.shadowSide!==null?T.shadowSide:h[T.side],x.alphaMap=T.alphaMap,x.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,x.map=T.map,x.clipShadows=T.clipShadows,x.clippingPlanes=T.clippingPlanes,x.clipIntersection=T.clipIntersection,x.displacementMap=T.displacementMap,x.displacementScale=T.displacementScale,x.displacementBias=T.displacementBias,x.wireframeLinewidth=T.wireframeLinewidth,x.linewidth=T.linewidth,A.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let L=s.properties.get(x);L.light=A}return x}function y(S,T,A,v,x){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&x===Ms)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let D=e.update(S),k=S.material;if(Array.isArray(k)){let z=D.groups;for(let N=0,H=z.length;N<H;N++){let F=z[N],$=k[F.materialIndex];if($&&$.visible){let ne=w(S,$,v,x);S.onBeforeShadow(s,S,T,A,D,ne,F),s.renderBufferDirect(A,null,D,ne,S,F),S.onAfterShadow(s,S,T,A,D,ne,F)}}}else if(k.visible){let z=w(S,k,v,x);S.onBeforeShadow(s,S,T,A,D,z,null),s.renderBufferDirect(A,null,D,z,S,null),S.onAfterShadow(s,S,T,A,D,z,null)}}let L=S.children;for(let D=0,k=L.length;D<k;D++)y(L[D],T,A,v,x)}function b(S){S.target.removeEventListener("dispose",b);for(let A in l){let v=l[A],x=S.target.uuid;x in v&&(v[x].dispose(),delete v[x])}}}var nw={[Au]:_a,[Eu]:Iu,[Ru]:Pu,[eo]:Cu,[_a]:Au,[Iu]:Eu,[Pu]:Ru,[Cu]:eo};function iw(s,e){function t(){let O=!1,me=new ot,xe=null,Ce=new ot(0,0,0,0);return{setMask:function(he){xe!==he&&!O&&(s.colorMask(he,he,he,he),xe=he)},setLocked:function(he){O=he},setClear:function(he,ie,Pe,Ze,Et){Et===!0&&(he*=Ze,ie*=Ze,Pe*=Ze),me.set(he,ie,Pe,Ze),Ce.equals(me)===!1&&(s.clearColor(he,ie,Pe,Ze),Ce.copy(me))},reset:function(){O=!1,xe=null,Ce.set(-1,0,0,0)}}}function n(){let O=!1,me=!1,xe=null,Ce=null,he=null;return{setReversed:function(ie){if(me!==ie){let Pe=e.get("EXT_clip_control");ie?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),me=ie;let Ze=he;he=null,this.setClear(Ze)}},getReversed:function(){return me},setTest:function(ie){ie?Z(s.DEPTH_TEST):ge(s.DEPTH_TEST)},setMask:function(ie){xe!==ie&&!O&&(s.depthMask(ie),xe=ie)},setFunc:function(ie){if(me&&(ie=nw[ie]),Ce!==ie){switch(ie){case Au:s.depthFunc(s.NEVER);break;case _a:s.depthFunc(s.ALWAYS);break;case Eu:s.depthFunc(s.LESS);break;case eo:s.depthFunc(s.LEQUAL);break;case Ru:s.depthFunc(s.EQUAL);break;case Cu:s.depthFunc(s.GEQUAL);break;case Iu:s.depthFunc(s.GREATER);break;case Pu:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ce=ie}},setLocked:function(ie){O=ie},setClear:function(ie){he!==ie&&(me&&(ie=1-ie),s.clearDepth(ie),he=ie)},reset:function(){O=!1,xe=null,Ce=null,he=null,me=!1}}}function i(){let O=!1,me=null,xe=null,Ce=null,he=null,ie=null,Pe=null,Ze=null,Et=null;return{setTest:function(dt){O||(dt?Z(s.STENCIL_TEST):ge(s.STENCIL_TEST))},setMask:function(dt){me!==dt&&!O&&(s.stencilMask(dt),me=dt)},setFunc:function(dt,Us,hs){(xe!==dt||Ce!==Us||he!==hs)&&(s.stencilFunc(dt,Us,hs),xe=dt,Ce=Us,he=hs)},setOp:function(dt,Us,hs){(ie!==dt||Pe!==Us||Ze!==hs)&&(s.stencilOp(dt,Us,hs),ie=dt,Pe=Us,Ze=hs)},setLocked:function(dt){O=dt},setClear:function(dt){Et!==dt&&(s.clearStencil(dt),Et=dt)},reset:function(){O=!1,me=null,xe=null,Ce=null,he=null,ie=null,Pe=null,Ze=null,Et=null}}}let r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],_=null,g=!1,m=null,p=null,M=null,w=null,y=null,b=null,S=null,T=new Be(0,0,0),A=0,v=!1,x=null,R=null,L=null,D=null,k=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,H=0,F=s.getParameter(s.VERSION);F.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=H>=1):F.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=H>=2);let $=null,ne={},q=s.getParameter(s.SCISSOR_BOX),J=s.getParameter(s.VIEWPORT),re=new ot().fromArray(q),te=new ot().fromArray(J);function W(O,me,xe,Ce){let he=new Uint8Array(4),ie=s.createTexture();s.bindTexture(O,ie),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Pe=0;Pe<xe;Pe++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(me,0,s.RGBA,1,1,Ce,0,s.RGBA,s.UNSIGNED_BYTE,he):s.texImage2D(me+Pe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,he);return ie}let se={};se[s.TEXTURE_2D]=W(s.TEXTURE_2D,s.TEXTURE_2D,1),se[s.TEXTURE_CUBE_MAP]=W(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[s.TEXTURE_2D_ARRAY]=W(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),se[s.TEXTURE_3D]=W(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(s.DEPTH_TEST),o.setFunc(eo),Re(!1),le(jf),Z(s.CULL_FACE),_e(Ys);function Z(O){u[O]!==!0&&(s.enable(O),u[O]=!0)}function ge(O){u[O]!==!1&&(s.disable(O),u[O]=!1)}function de(O,me){return h[O]!==me?(s.bindFramebuffer(O,me),h[O]=me,O===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=me),O===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=me),!0):!1}function Ee(O,me){let xe=d,Ce=!1;if(O){xe=f.get(me),xe===void 0&&(xe=[],f.set(me,xe));let he=O.textures;if(xe.length!==he.length||xe[0]!==s.COLOR_ATTACHMENT0){for(let ie=0,Pe=he.length;ie<Pe;ie++)xe[ie]=s.COLOR_ATTACHMENT0+ie;xe.length=he.length,Ce=!0}}else xe[0]!==s.BACK&&(xe[0]=s.BACK,Ce=!0);Ce&&s.drawBuffers(xe)}function je(O){return _!==O?(s.useProgram(O),_=O,!0):!1}let De={[vr]:s.FUNC_ADD,[Ig]:s.FUNC_SUBTRACT,[Pg]:s.FUNC_REVERSE_SUBTRACT};De[Lg]=s.MIN,De[Dg]=s.MAX;let I={[Ug]:s.ZERO,[Ng]:s.ONE,[kg]:s.SRC_COLOR,[ou]:s.SRC_ALPHA,[Hg]:s.SRC_ALPHA_SATURATE,[zg]:s.DST_COLOR,[Og]:s.DST_ALPHA,[Fg]:s.ONE_MINUS_SRC_COLOR,[au]:s.ONE_MINUS_SRC_ALPHA,[Vg]:s.ONE_MINUS_DST_COLOR,[Bg]:s.ONE_MINUS_DST_ALPHA,[Gg]:s.CONSTANT_COLOR,[Wg]:s.ONE_MINUS_CONSTANT_COLOR,[Xg]:s.CONSTANT_ALPHA,[qg]:s.ONE_MINUS_CONSTANT_ALPHA};function _e(O,me,xe,Ce,he,ie,Pe,Ze,Et,dt){if(O===Ys){g===!0&&(ge(s.BLEND),g=!1);return}if(g===!1&&(Z(s.BLEND),g=!0),O!==Cg){if(O!==m||dt!==v){if((p!==vr||y!==vr)&&(s.blendEquation(s.FUNC_ADD),p=vr,y=vr),dt)switch(O){case Qr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wl:s.blendFunc(s.ONE,s.ONE);break;case Kf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Jf:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Qr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wl:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Kf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}M=null,w=null,b=null,S=null,T.set(0,0,0),A=0,m=O,v=dt}return}he=he||me,ie=ie||xe,Pe=Pe||Ce,(me!==p||he!==y)&&(s.blendEquationSeparate(De[me],De[he]),p=me,y=he),(xe!==M||Ce!==w||ie!==b||Pe!==S)&&(s.blendFuncSeparate(I[xe],I[Ce],I[ie],I[Pe]),M=xe,w=Ce,b=ie,S=Pe),(Ze.equals(T)===!1||Et!==A)&&(s.blendColor(Ze.r,Ze.g,Ze.b,Et),T.copy(Ze),A=Et),m=O,v=!1}function ce(O,me){O.side===Vt?ge(s.CULL_FACE):Z(s.CULL_FACE);let xe=O.side===Vn;me&&(xe=!xe),Re(xe),O.blending===Qr&&O.transparent===!1?_e(Ys):_e(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Ce=O.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ye(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Z(s.SAMPLE_ALPHA_TO_COVERAGE):ge(s.SAMPLE_ALPHA_TO_COVERAGE)}function Re(O){x!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),x=O)}function le(O){O!==Ag?(Z(s.CULL_FACE),O!==R&&(O===jf?s.cullFace(s.BACK):O===Eg?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ge(s.CULL_FACE),R=O}function Ue(O){O!==L&&(N&&s.lineWidth(O),L=O)}function ye(O,me,xe){O?(Z(s.POLYGON_OFFSET_FILL),(D!==me||k!==xe)&&(s.polygonOffset(me,xe),D=me,k=xe)):ge(s.POLYGON_OFFSET_FILL)}function He(O){O?Z(s.SCISSOR_TEST):ge(s.SCISSOR_TEST)}function mt(O){O===void 0&&(O=s.TEXTURE0+z-1),$!==O&&(s.activeTexture(O),$=O)}function Rt(O,me,xe){xe===void 0&&($===null?xe=s.TEXTURE0+z-1:xe=$);let Ce=ne[xe];Ce===void 0&&(Ce={type:void 0,texture:void 0},ne[xe]=Ce),(Ce.type!==O||Ce.texture!==me)&&($!==xe&&(s.activeTexture(xe),$=xe),s.bindTexture(O,me||se[O]),Ce.type=O,Ce.texture=me)}function P(){let O=ne[$];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function E(){try{s.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function X(){try{s.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ee(){try{s.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function oe(){try{s.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{s.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Oe(){try{s.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ve(){try{s.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Le(){try{s.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ne(){try{s.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function pe(){try{s.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function we(O){re.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),re.copy(O))}function qe(O){te.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),te.copy(O))}function ke(O,me){let xe=l.get(me);xe===void 0&&(xe=new WeakMap,l.set(me,xe));let Ce=xe.get(O);Ce===void 0&&(Ce=s.getUniformBlockIndex(me,O.name),xe.set(O,Ce))}function Me(O,me){let Ce=l.get(me).get(O);c.get(me)!==Ce&&(s.uniformBlockBinding(me,Ce,O.__bindingPointIndex),c.set(me,Ce))}function Qe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},$=null,ne={},h={},f=new WeakMap,d=[],_=null,g=!1,m=null,p=null,M=null,w=null,y=null,b=null,S=null,T=new Be(0,0,0),A=0,v=!1,x=null,R=null,L=null,D=null,k=null,re.set(0,0,s.canvas.width,s.canvas.height),te.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:ge,bindFramebuffer:de,drawBuffers:Ee,useProgram:je,setBlending:_e,setMaterial:ce,setFlipSided:Re,setCullFace:le,setLineWidth:Ue,setPolygonOffset:ye,setScissorTest:He,activeTexture:mt,bindTexture:Rt,unbindTexture:P,compressedTexImage2D:E,compressedTexImage3D:X,texImage2D:Ne,texImage3D:pe,updateUBOMapping:ke,uniformBlockBinding:Me,texStorage2D:ve,texStorage3D:Le,texSubImage2D:ee,texSubImage3D:oe,compressedTexSubImage2D:Q,compressedTexSubImage3D:Oe,scissor:we,viewport:qe,reset:Qe}}function sw(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Je,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,E){return d?new OffscreenCanvas(P,E):oa("canvas")}function g(P,E,X){let ee=1,oe=Rt(P);if((oe.width>X||oe.height>X)&&(ee=X/Math.max(oe.width,oe.height)),ee<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Q=Math.floor(ee*oe.width),Oe=Math.floor(ee*oe.height);h===void 0&&(h=_(Q,Oe));let ve=E?_(Q,Oe):h;return ve.width=Q,ve.height=Oe,ve.getContext("2d").drawImage(P,0,0,Q,Oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+Q+"x"+Oe+")."),ve}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){s.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(P,E,X,ee,oe=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Q=E;if(E===s.RED&&(X===s.FLOAT&&(Q=s.R32F),X===s.HALF_FLOAT&&(Q=s.R16F),X===s.UNSIGNED_BYTE&&(Q=s.R8)),E===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(Q=s.R8UI),X===s.UNSIGNED_SHORT&&(Q=s.R16UI),X===s.UNSIGNED_INT&&(Q=s.R32UI),X===s.BYTE&&(Q=s.R8I),X===s.SHORT&&(Q=s.R16I),X===s.INT&&(Q=s.R32I)),E===s.RG&&(X===s.FLOAT&&(Q=s.RG32F),X===s.HALF_FLOAT&&(Q=s.RG16F),X===s.UNSIGNED_BYTE&&(Q=s.RG8)),E===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(Q=s.RG8UI),X===s.UNSIGNED_SHORT&&(Q=s.RG16UI),X===s.UNSIGNED_INT&&(Q=s.RG32UI),X===s.BYTE&&(Q=s.RG8I),X===s.SHORT&&(Q=s.RG16I),X===s.INT&&(Q=s.RG32I)),E===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),X===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),X===s.UNSIGNED_INT&&(Q=s.RGB32UI),X===s.BYTE&&(Q=s.RGB8I),X===s.SHORT&&(Q=s.RGB16I),X===s.INT&&(Q=s.RGB32I)),E===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),X===s.UNSIGNED_INT&&(Q=s.RGBA32UI),X===s.BYTE&&(Q=s.RGBA8I),X===s.SHORT&&(Q=s.RGBA16I),X===s.INT&&(Q=s.RGBA32I)),E===s.RGB&&X===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),E===s.RGBA){let Oe=oe?xl:rt.getTransfer(ee);X===s.FLOAT&&(Q=s.RGBA32F),X===s.HALF_FLOAT&&(Q=s.RGBA16F),X===s.UNSIGNED_BYTE&&(Q=Oe===_t?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function y(P,E){let X;return P?E===null||E===Ui||E===ba?X=s.DEPTH24_STENCIL8:E===Ni?X=s.DEPTH32F_STENCIL8:E===ya&&(X=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ui||E===ba?X=s.DEPTH_COMPONENT24:E===Ni?X=s.DEPTH_COMPONENT32F:E===ya&&(X=s.DEPTH_COMPONENT16),X}function b(P,E){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Mn&&P.minFilter!==gn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function S(P){let E=P.target;E.removeEventListener("dispose",S),A(E),E.isVideoTexture&&u.delete(E)}function T(P){let E=P.target;E.removeEventListener("dispose",T),x(E)}function A(P){let E=n.get(P);if(E.__webglInit===void 0)return;let X=P.source,ee=f.get(X);if(ee){let oe=ee[E.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&v(P),Object.keys(ee).length===0&&f.delete(X)}n.remove(P)}function v(P){let E=n.get(P);s.deleteTexture(E.__webglTexture);let X=P.source,ee=f.get(X);delete ee[E.__cacheKey],o.memory.textures--}function x(P){let E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(E.__webglFramebuffer[ee]))for(let oe=0;oe<E.__webglFramebuffer[ee].length;oe++)s.deleteFramebuffer(E.__webglFramebuffer[ee][oe]);else s.deleteFramebuffer(E.__webglFramebuffer[ee]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[ee])}else{if(Array.isArray(E.__webglFramebuffer))for(let ee=0;ee<E.__webglFramebuffer.length;ee++)s.deleteFramebuffer(E.__webglFramebuffer[ee]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ee=0;ee<E.__webglColorRenderbuffer.length;ee++)E.__webglColorRenderbuffer[ee]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[ee]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let X=P.textures;for(let ee=0,oe=X.length;ee<oe;ee++){let Q=n.get(X[ee]);Q.__webglTexture&&(s.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(X[ee])}n.remove(P)}let R=0;function L(){R=0}function D(){let P=R;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),R+=1,P}function k(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function z(P,E){let X=n.get(P);if(P.isVideoTexture&&He(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&X.__version!==P.version){let ee=P.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(X,P,E);return}}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+E)}function N(P,E){let X=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){se(X,P,E);return}t.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+E)}function H(P,E){let X=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){se(X,P,E);return}t.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+E)}function F(P,E){let X=n.get(P);if(P.version>0&&X.__version!==P.version){Z(X,P,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+E)}let $={[yr]:s.REPEAT,[ds]:s.CLAMP_TO_EDGE,[sa]:s.MIRRORED_REPEAT},ne={[Mn]:s.NEAREST,[Uu]:s.NEAREST_MIPMAP_NEAREST,[ho]:s.NEAREST_MIPMAP_LINEAR,[gn]:s.LINEAR,[va]:s.LINEAR_MIPMAP_NEAREST,[is]:s.LINEAR_MIPMAP_LINEAR},q={[c0]:s.NEVER,[m0]:s.ALWAYS,[u0]:s.LESS,[ld]:s.LEQUAL,[h0]:s.EQUAL,[p0]:s.GEQUAL,[f0]:s.GREATER,[d0]:s.NOTEQUAL};function J(P,E){if(E.type===Ni&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===gn||E.magFilter===va||E.magFilter===ho||E.magFilter===is||E.minFilter===gn||E.minFilter===va||E.minFilter===ho||E.minFilter===is)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,$[E.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,$[E.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,$[E.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,ne[E.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,ne[E.minFilter]),E.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,q[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Mn||E.minFilter!==ho&&E.minFilter!==is||E.type===Ni&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function re(P,E){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",S));let ee=E.source,oe=f.get(ee);oe===void 0&&(oe={},f.set(ee,oe));let Q=k(E);if(Q!==P.__cacheKey){oe[Q]===void 0&&(oe[Q]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,X=!0),oe[Q].usedTimes++;let Oe=oe[P.__cacheKey];Oe!==void 0&&(oe[P.__cacheKey].usedTimes--,Oe.usedTimes===0&&v(E)),P.__cacheKey=Q,P.__webglTexture=oe[Q].texture}return X}function te(P,E,X){return Math.floor(Math.floor(P/X)/E)}function W(P,E,X,ee){let Q=P.updateRanges;if(Q.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,X,ee,E.data);else{Q.sort((pe,we)=>pe.start-we.start);let Oe=0;for(let pe=1;pe<Q.length;pe++){let we=Q[Oe],qe=Q[pe],ke=we.start+we.count,Me=te(qe.start,E.width,4),Qe=te(we.start,E.width,4);qe.start<=ke+1&&Me===Qe&&te(qe.start+qe.count-1,E.width,4)===Me?we.count=Math.max(we.count,qe.start+qe.count-we.start):(++Oe,Q[Oe]=qe)}Q.length=Oe+1;let ve=s.getParameter(s.UNPACK_ROW_LENGTH),Le=s.getParameter(s.UNPACK_SKIP_PIXELS),Ne=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let pe=0,we=Q.length;pe<we;pe++){let qe=Q[pe],ke=Math.floor(qe.start/4),Me=Math.ceil(qe.count/4),Qe=ke%E.width,O=Math.floor(ke/E.width),me=Me,xe=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Qe),s.pixelStorei(s.UNPACK_SKIP_ROWS,O),t.texSubImage2D(s.TEXTURE_2D,0,Qe,O,me,xe,X,ee,E.data)}P.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ve),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Le),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ne)}}function se(P,E,X){let ee=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ee=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ee=s.TEXTURE_3D);let oe=re(P,E),Q=E.source;t.bindTexture(ee,P.__webglTexture,s.TEXTURE0+X);let Oe=n.get(Q);if(Q.version!==Oe.__version||oe===!0){t.activeTexture(s.TEXTURE0+X);let ve=rt.getPrimaries(rt.workingColorSpace),Le=E.colorSpace===Zs?null:rt.getPrimaries(E.colorSpace),Ne=E.colorSpace===Zs||ve===Le?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let pe=g(E.image,!1,i.maxTextureSize);pe=mt(E,pe);let we=r.convert(E.format,E.colorSpace),qe=r.convert(E.type),ke=w(E.internalFormat,we,qe,E.colorSpace,E.isVideoTexture);J(ee,E);let Me,Qe=E.mipmaps,O=E.isVideoTexture!==!0,me=Oe.__version===void 0||oe===!0,xe=Q.dataReady,Ce=b(E,pe);if(E.isDepthTexture)ke=y(E.format===Ma,E.type),me&&(O?t.texStorage2D(s.TEXTURE_2D,1,ke,pe.width,pe.height):t.texImage2D(s.TEXTURE_2D,0,ke,pe.width,pe.height,0,we,qe,null));else if(E.isDataTexture)if(Qe.length>0){O&&me&&t.texStorage2D(s.TEXTURE_2D,Ce,ke,Qe[0].width,Qe[0].height);for(let he=0,ie=Qe.length;he<ie;he++)Me=Qe[he],O?xe&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,Me.width,Me.height,we,qe,Me.data):t.texImage2D(s.TEXTURE_2D,he,ke,Me.width,Me.height,0,we,qe,Me.data);E.generateMipmaps=!1}else O?(me&&t.texStorage2D(s.TEXTURE_2D,Ce,ke,pe.width,pe.height),xe&&W(E,pe,we,qe)):t.texImage2D(s.TEXTURE_2D,0,ke,pe.width,pe.height,0,we,qe,pe.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){O&&me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ce,ke,Qe[0].width,Qe[0].height,pe.depth);for(let he=0,ie=Qe.length;he<ie;he++)if(Me=Qe[he],E.format!==Hn)if(we!==null)if(O){if(xe)if(E.layerUpdates.size>0){let Pe=md(Me.width,Me.height,E.format,E.type);for(let Ze of E.layerUpdates){let Et=Me.data.subarray(Ze*Pe/Me.data.BYTES_PER_ELEMENT,(Ze+1)*Pe/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,Ze,Me.width,Me.height,1,we,Et)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,Me.width,Me.height,pe.depth,we,Me.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,he,ke,Me.width,Me.height,pe.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?xe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,Me.width,Me.height,pe.depth,we,qe,Me.data):t.texImage3D(s.TEXTURE_2D_ARRAY,he,ke,Me.width,Me.height,pe.depth,0,we,qe,Me.data)}else{O&&me&&t.texStorage2D(s.TEXTURE_2D,Ce,ke,Qe[0].width,Qe[0].height);for(let he=0,ie=Qe.length;he<ie;he++)Me=Qe[he],E.format!==Hn?we!==null?O?xe&&t.compressedTexSubImage2D(s.TEXTURE_2D,he,0,0,Me.width,Me.height,we,Me.data):t.compressedTexImage2D(s.TEXTURE_2D,he,ke,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?xe&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,Me.width,Me.height,we,qe,Me.data):t.texImage2D(s.TEXTURE_2D,he,ke,Me.width,Me.height,0,we,qe,Me.data)}else if(E.isDataArrayTexture)if(O){if(me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ce,ke,pe.width,pe.height,pe.depth),xe)if(E.layerUpdates.size>0){let he=md(pe.width,pe.height,E.format,E.type);for(let ie of E.layerUpdates){let Pe=pe.data.subarray(ie*he/pe.data.BYTES_PER_ELEMENT,(ie+1)*he/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ie,pe.width,pe.height,1,we,qe,Pe)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,we,qe,pe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ke,pe.width,pe.height,pe.depth,0,we,qe,pe.data);else if(E.isData3DTexture)O?(me&&t.texStorage3D(s.TEXTURE_3D,Ce,ke,pe.width,pe.height,pe.depth),xe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,we,qe,pe.data)):t.texImage3D(s.TEXTURE_3D,0,ke,pe.width,pe.height,pe.depth,0,we,qe,pe.data);else if(E.isFramebufferTexture){if(me)if(O)t.texStorage2D(s.TEXTURE_2D,Ce,ke,pe.width,pe.height);else{let he=pe.width,ie=pe.height;for(let Pe=0;Pe<Ce;Pe++)t.texImage2D(s.TEXTURE_2D,Pe,ke,he,ie,0,we,qe,null),he>>=1,ie>>=1}}else if(Qe.length>0){if(O&&me){let he=Rt(Qe[0]);t.texStorage2D(s.TEXTURE_2D,Ce,ke,he.width,he.height)}for(let he=0,ie=Qe.length;he<ie;he++)Me=Qe[he],O?xe&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,we,qe,Me):t.texImage2D(s.TEXTURE_2D,he,ke,we,qe,Me);E.generateMipmaps=!1}else if(O){if(me){let he=Rt(pe);t.texStorage2D(s.TEXTURE_2D,Ce,ke,he.width,he.height)}xe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,we,qe,pe)}else t.texImage2D(s.TEXTURE_2D,0,ke,we,qe,pe);m(E)&&p(ee),Oe.__version=Q.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Z(P,E,X){if(E.image.length!==6)return;let ee=re(P,E),oe=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+X);let Q=n.get(oe);if(oe.version!==Q.__version||ee===!0){t.activeTexture(s.TEXTURE0+X);let Oe=rt.getPrimaries(rt.workingColorSpace),ve=E.colorSpace===Zs?null:rt.getPrimaries(E.colorSpace),Le=E.colorSpace===Zs||Oe===ve?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let Ne=E.isCompressedTexture||E.image[0].isCompressedTexture,pe=E.image[0]&&E.image[0].isDataTexture,we=[];for(let ie=0;ie<6;ie++)!Ne&&!pe?we[ie]=g(E.image[ie],!0,i.maxCubemapSize):we[ie]=pe?E.image[ie].image:E.image[ie],we[ie]=mt(E,we[ie]);let qe=we[0],ke=r.convert(E.format,E.colorSpace),Me=r.convert(E.type),Qe=w(E.internalFormat,ke,Me,E.colorSpace),O=E.isVideoTexture!==!0,me=Q.__version===void 0||ee===!0,xe=oe.dataReady,Ce=b(E,qe);J(s.TEXTURE_CUBE_MAP,E);let he;if(Ne){O&&me&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ce,Qe,qe.width,qe.height);for(let ie=0;ie<6;ie++){he=we[ie].mipmaps;for(let Pe=0;Pe<he.length;Pe++){let Ze=he[Pe];E.format!==Hn?ke!==null?O?xe&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe,0,0,Ze.width,Ze.height,ke,Ze.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe,Qe,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe,0,0,Ze.width,Ze.height,ke,Me,Ze.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe,Qe,Ze.width,Ze.height,0,ke,Me,Ze.data)}}}else{if(he=E.mipmaps,O&&me){he.length>0&&Ce++;let ie=Rt(we[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ce,Qe,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(pe){O?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,we[ie].width,we[ie].height,ke,Me,we[ie].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Qe,we[ie].width,we[ie].height,0,ke,Me,we[ie].data);for(let Pe=0;Pe<he.length;Pe++){let Et=he[Pe].image[ie].image;O?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe+1,0,0,Et.width,Et.height,ke,Me,Et.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe+1,Qe,Et.width,Et.height,0,ke,Me,Et.data)}}else{O?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ke,Me,we[ie]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Qe,ke,Me,we[ie]);for(let Pe=0;Pe<he.length;Pe++){let Ze=he[Pe];O?xe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe+1,0,0,ke,Me,Ze.image[ie]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe+1,Qe,ke,Me,Ze.image[ie])}}}m(E)&&p(s.TEXTURE_CUBE_MAP),Q.__version=oe.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function ge(P,E,X,ee,oe,Q){let Oe=r.convert(X.format,X.colorSpace),ve=r.convert(X.type),Le=w(X.internalFormat,Oe,ve,X.colorSpace),Ne=n.get(E),pe=n.get(X);if(pe.__renderTarget=E,!Ne.__hasExternalTextures){let we=Math.max(1,E.width>>Q),qe=Math.max(1,E.height>>Q);oe===s.TEXTURE_3D||oe===s.TEXTURE_2D_ARRAY?t.texImage3D(oe,Q,Le,we,qe,E.depth,0,Oe,ve,null):t.texImage2D(oe,Q,Le,we,qe,0,Oe,ve,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),ye(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ee,oe,pe.__webglTexture,0,Ue(E)):(oe===s.TEXTURE_2D||oe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ee,oe,pe.__webglTexture,Q),t.bindFramebuffer(s.FRAMEBUFFER,null)}function de(P,E,X){if(s.bindRenderbuffer(s.RENDERBUFFER,P),E.depthBuffer){let ee=E.depthTexture,oe=ee&&ee.isDepthTexture?ee.type:null,Q=y(E.stencilBuffer,oe),Oe=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=Ue(E);ye(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ve,Q,E.width,E.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,ve,Q,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Q,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Oe,s.RENDERBUFFER,P)}else{let ee=E.textures;for(let oe=0;oe<ee.length;oe++){let Q=ee[oe],Oe=r.convert(Q.format,Q.colorSpace),ve=r.convert(Q.type),Le=w(Q.internalFormat,Oe,ve,Q.colorSpace),Ne=Ue(E);X&&ye(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ne,Le,E.width,E.height):ye(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ne,Le,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Le,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ee(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(E.depthTexture);ee.__renderTarget=E,(!ee.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),z(E.depthTexture,0);let oe=ee.__webglTexture,Q=Ue(E);if(E.depthTexture.format===ra)ye(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,oe,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,oe,0);else if(E.depthTexture.format===Ma)ye(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,oe,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function je(P){let E=n.get(P),X=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let ee=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ee){let oe=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ee.removeEventListener("dispose",oe)};ee.addEventListener("dispose",oe),E.__depthDisposeCallback=oe}E.__boundDepthTexture=ee}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let ee=P.texture.mipmaps;ee&&ee.length>0?Ee(E.__webglFramebuffer[0],P):Ee(E.__webglFramebuffer,P)}else if(X){E.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[ee]),E.__webglDepthbuffer[ee]===void 0)E.__webglDepthbuffer[ee]=s.createRenderbuffer(),de(E.__webglDepthbuffer[ee],P,!1);else{let oe=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer[ee];s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,oe,s.RENDERBUFFER,Q)}}else{let ee=P.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),de(E.__webglDepthbuffer,P,!1);else{let oe=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,oe,s.RENDERBUFFER,Q)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function De(P,E,X){let ee=n.get(P);E!==void 0&&ge(ee.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&je(P)}function I(P){let E=P.texture,X=n.get(P),ee=n.get(E);P.addEventListener("dispose",T);let oe=P.textures,Q=P.isWebGLCubeRenderTarget===!0,Oe=oe.length>1;if(Oe||(ee.__webglTexture===void 0&&(ee.__webglTexture=s.createTexture()),ee.__version=E.version,o.memory.textures++),Q){X.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(E.mipmaps&&E.mipmaps.length>0){X.__webglFramebuffer[ve]=[];for(let Le=0;Le<E.mipmaps.length;Le++)X.__webglFramebuffer[ve][Le]=s.createFramebuffer()}else X.__webglFramebuffer[ve]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){X.__webglFramebuffer=[];for(let ve=0;ve<E.mipmaps.length;ve++)X.__webglFramebuffer[ve]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(Oe)for(let ve=0,Le=oe.length;ve<Le;ve++){let Ne=n.get(oe[ve]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&ye(P)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ve=0;ve<oe.length;ve++){let Le=oe[ve];X.__webglColorRenderbuffer[ve]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[ve]);let Ne=r.convert(Le.format,Le.colorSpace),pe=r.convert(Le.type),we=w(Le.internalFormat,Ne,pe,Le.colorSpace,P.isXRRenderTarget===!0),qe=Ue(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,qe,we,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.RENDERBUFFER,X.__webglColorRenderbuffer[ve])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),de(X.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Q){t.bindTexture(s.TEXTURE_CUBE_MAP,ee.__webglTexture),J(s.TEXTURE_CUBE_MAP,E);for(let ve=0;ve<6;ve++)if(E.mipmaps&&E.mipmaps.length>0)for(let Le=0;Le<E.mipmaps.length;Le++)ge(X.__webglFramebuffer[ve][Le],P,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Le);else ge(X.__webglFramebuffer[ve],P,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);m(E)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let ve=0,Le=oe.length;ve<Le;ve++){let Ne=oe[ve],pe=n.get(Ne),we=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(we=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(we,pe.__webglTexture),J(we,Ne),ge(X.__webglFramebuffer,P,Ne,s.COLOR_ATTACHMENT0+ve,we,0),m(Ne)&&p(we)}t.unbindTexture()}else{let ve=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ve=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ve,ee.__webglTexture),J(ve,E),E.mipmaps&&E.mipmaps.length>0)for(let Le=0;Le<E.mipmaps.length;Le++)ge(X.__webglFramebuffer[Le],P,E,s.COLOR_ATTACHMENT0,ve,Le);else ge(X.__webglFramebuffer,P,E,s.COLOR_ATTACHMENT0,ve,0);m(E)&&p(ve),t.unbindTexture()}P.depthBuffer&&je(P)}function _e(P){let E=P.textures;for(let X=0,ee=E.length;X<ee;X++){let oe=E[X];if(m(oe)){let Q=M(P),Oe=n.get(oe).__webglTexture;t.bindTexture(Q,Oe),p(Q),t.unbindTexture()}}}let ce=[],Re=[];function le(P){if(P.samples>0){if(ye(P)===!1){let E=P.textures,X=P.width,ee=P.height,oe=s.COLOR_BUFFER_BIT,Q=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Oe=n.get(P),ve=E.length>1;if(ve)for(let Ne=0;Ne<E.length;Ne++)t.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer);let Le=P.texture.mipmaps;Le&&Le.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Ne=0;Ne<E.length;Ne++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(oe|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(oe|=s.STENCIL_BUFFER_BIT)),ve){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ne]);let pe=n.get(E[Ne]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,pe,0)}s.blitFramebuffer(0,0,X,ee,0,0,X,ee,oe,s.NEAREST),c===!0&&(ce.length=0,Re.length=0,ce.push(s.COLOR_ATTACHMENT0+Ne),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ce.push(Q),Re.push(Q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Re)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ve)for(let Ne=0;Ne<E.length;Ne++){t.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ne]);let pe=n.get(E[Ne]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,pe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let E=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function Ue(P){return Math.min(i.maxSamples,P.samples)}function ye(P){let E=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function He(P){let E=o.render.frame;u.get(P)!==E&&(u.set(P,E),P.update())}function mt(P,E){let X=P.colorSpace,ee=P.format,oe=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==Sn&&X!==Zs&&(rt.getTransfer(X)===_t?(ee!==Hn||oe!==ss)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),E}function Rt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=L,this.setTexture2D=z,this.setTexture2DArray=N,this.setTexture3D=H,this.setTextureCube=F,this.rebindTextures=De,this.setupRenderTarget=I,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=ye}function rw(s,e){function t(n,i=Zs){let r,o=rt.getTransfer(i);if(n===ss)return s.UNSIGNED_BYTE;if(n===ku)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Fu)return s.UNSIGNED_SHORT_5_5_5_1;if(n===nd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ed)return s.BYTE;if(n===td)return s.SHORT;if(n===ya)return s.UNSIGNED_SHORT;if(n===Nu)return s.INT;if(n===Ui)return s.UNSIGNED_INT;if(n===Ni)return s.FLOAT;if(n===xa)return s.HALF_FLOAT;if(n===id)return s.ALPHA;if(n===sd)return s.RGB;if(n===Hn)return s.RGBA;if(n===ra)return s.DEPTH_COMPONENT;if(n===Ma)return s.DEPTH_STENCIL;if(n===Ou)return s.RED;if(n===Bu)return s.RED_INTEGER;if(n===Yl)return s.RG;if(n===zu)return s.RG_INTEGER;if(n===Vu)return s.RGBA_INTEGER;if(n===jl||n===Zl||n===Kl||n===Jl)if(o===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Kl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Kl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hu||n===Gu||n===Wu||n===Xu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qu||n===Yu||n===ju)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qu||n===Yu)return o===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ju)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Zu||n===Ku||n===Ju||n===$u||n===Qu||n===eh||n===th||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah||n===lh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zu)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ku)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ju)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$u)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qu)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===eh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===th)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ih)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ah)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$l||n===ch||n===uh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$l)return o===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ch)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rd||n===hh||n===fh||n===dh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ba?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var yh=class extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}},ow=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,aw=`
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

}`,Rd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new yh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new It({vertexShader:ow,fragmentShader:aw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cd=class extends ms{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,_=null,g=new Rd,m={},p=t.getContextAttributes(),M=null,w=null,y=[],b=[],S=new Je,T=null,A=new sn;A.viewport=new ot;let v=new sn;v.viewport=new ot;let x=[A,v],R=new Su,L=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let se=y[W];return se===void 0&&(se=new ca,y[W]=se),se.getTargetRaySpace()},this.getControllerGrip=function(W){let se=y[W];return se===void 0&&(se=new ca,y[W]=se),se.getGripSpace()},this.getHand=function(W){let se=y[W];return se===void 0&&(se=new ca,y[W]=se),se.getHandSpace()};function k(W){let se=b.indexOf(W.inputSource);if(se===-1)return;let Z=y[se];Z!==void 0&&(Z.update(W.inputSource,W.frame,l||o),Z.dispatchEvent({type:W.type,data:W.inputSource}))}function z(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",N);for(let W=0;W<y.length;W++){let se=b[W];se!==null&&(b[W]=null,y[W].disconnect(se))}L=null,D=null,g.reset();for(let W in m)delete m[W];e.setRenderTarget(M),d=null,f=null,h=null,i=null,w=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",z),i.addEventListener("inputsourceschange",N),p.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(S),typeof XRWebGLBinding<"u"&&(h=new XRWebGLBinding(i,t)),h!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,ge=null,de=null;p.depth&&(de=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=p.stencil?Ma:ra,ge=p.stencil?ba:Ui);let Ee={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};f=h.createProjectionLayer(Ee),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new Pn(f.textureWidth,f.textureHeight,{format:Hn,type:ss,depthTexture:new Hs(f.textureWidth,f.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Z={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,Z),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Pn(d.framebufferWidth,d.framebufferHeight,{format:Hn,type:ss,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),te.setContext(i),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function N(W){for(let se=0;se<W.removed.length;se++){let Z=W.removed[se],ge=b.indexOf(Z);ge>=0&&(b[ge]=null,y[ge].disconnect(Z))}for(let se=0;se<W.added.length;se++){let Z=W.added[se],ge=b.indexOf(Z);if(ge===-1){for(let Ee=0;Ee<y.length;Ee++)if(Ee>=b.length){b.push(Z),ge=Ee;break}else if(b[Ee]===null){b[Ee]=Z,ge=Ee;break}if(ge===-1)break}let de=y[ge];de&&de.connect(Z)}}let H=new U,F=new U;function $(W,se,Z){H.setFromMatrixPosition(se.matrixWorld),F.setFromMatrixPosition(Z.matrixWorld);let ge=H.distanceTo(F),de=se.projectionMatrix.elements,Ee=Z.projectionMatrix.elements,je=de[14]/(de[10]-1),De=de[14]/(de[10]+1),I=(de[9]+1)/de[5],_e=(de[9]-1)/de[5],ce=(de[8]-1)/de[0],Re=(Ee[8]+1)/Ee[0],le=je*ce,Ue=je*Re,ye=ge/(-ce+Re),He=ye*-ce;if(se.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(He),W.translateZ(ye),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),de[10]===-1)W.projectionMatrix.copy(se.projectionMatrix),W.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let mt=je+ye,Rt=De+ye,P=le-He,E=Ue+(ge-He),X=I*De/Rt*mt,ee=_e*De/Rt*mt;W.projectionMatrix.makePerspective(P,E,X,ee,mt,Rt),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function ne(W,se){se===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(se.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let se=W.near,Z=W.far;g.texture!==null&&(g.depthNear>0&&(se=g.depthNear),g.depthFar>0&&(Z=g.depthFar)),R.near=v.near=A.near=se,R.far=v.far=A.far=Z,(L!==R.near||D!==R.far)&&(i.updateRenderState({depthNear:R.near,depthFar:R.far}),L=R.near,D=R.far),R.layers.mask=W.layers.mask|6,A.layers.mask=R.layers.mask&3,v.layers.mask=R.layers.mask&5;let ge=W.parent,de=R.cameras;ne(R,ge);for(let Ee=0;Ee<de.length;Ee++)ne(de[Ee],ge);de.length===2?$(R,A,v):R.projectionMatrix.copy(A.projectionMatrix),q(W,R,ge)};function q(W,se,Z){Z===null?W.matrix.copy(se.matrixWorld):(W.matrix.copy(Z.matrixWorld),W.matrix.invert(),W.matrix.multiply(se.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(se.projectionMatrix),W.projectionMatrixInverse.copy(se.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=io*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(W){c=W,f!==null&&(f.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(W){return m[W]};let J=null;function re(W,se){if(u=se.getViewerPose(l||o),_=se,u!==null){let Z=u.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let ge=!1;Z.length!==R.cameras.length&&(R.cameras.length=0,ge=!0);for(let De=0;De<Z.length;De++){let I=Z[De],_e=null;if(d!==null)_e=d.getViewport(I);else{let Re=h.getViewSubImage(f,I);_e=Re.viewport,De===0&&(e.setRenderTargetTextures(w,Re.colorTexture,Re.depthStencilTexture),e.setRenderTarget(w))}let ce=x[De];ce===void 0&&(ce=new sn,ce.layers.enable(De),ce.viewport=new ot,x[De]=ce),ce.matrix.fromArray(I.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(I.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(_e.x,_e.y,_e.width,_e.height),De===0&&(R.matrix.copy(ce.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ge===!0&&R.cameras.push(ce)}let de=i.enabledFeatures;if(de&&de.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&h){let De=h.getDepthInformation(Z[0]);De&&De.isValid&&De.texture&&g.init(De,i.renderState)}if(de&&de.includes("camera-access")&&(e.state.unbindTexture(),h))for(let De=0;De<Z.length;De++){let I=Z[De].camera;if(I){let _e=m[I];_e||(_e=new yh,m[I]=_e);let ce=h.getCameraImage(I);_e.sourceTexture=ce}}}for(let Z=0;Z<y.length;Z++){let ge=b[Z],de=y[Z];ge!==null&&de!==void 0&&de.update(ge,se,l||o)}J&&J(W,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),_=null}let te=new X0;te.setAnimationLoop(re),this.setAnimationLoop=function(W){J=W},this.dispose=function(){}}},go=new Bn,lw=new Fe;function cw(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,fd(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,M,w,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,w):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Vn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Vn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),w=M.envMap,y=M.envMapRotation;w&&(m.envMap.value=w,go.copy(y),go.x*=-1,go.y*=-1,go.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(go.y*=-1,go.z*=-1),m.envMapRotation.value.setFromMatrix4(lw.makeRotationFromEuler(go)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=w*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Vn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function uw(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,w){let y=w.program;n.uniformBlockBinding(M,y)}function l(M,w){let y=i[M.id];y===void 0&&(_(M),y=u(M),i[M.id]=y,M.addEventListener("dispose",m));let b=w.program;n.updateUBOMapping(M,b);let S=e.render.frame;r[M.id]!==S&&(f(M),r[M.id]=S)}function u(M){let w=h();M.__bindingPointIndex=w;let y=s.createBuffer(),b=M.__size,S=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,b,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,w,y),y}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let w=i[M.id],y=M.uniforms,b=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let S=0,T=y.length;S<T;S++){let A=Array.isArray(y[S])?y[S]:[y[S]];for(let v=0,x=A.length;v<x;v++){let R=A[v];if(d(R,S,v,b)===!0){let L=R.__offset,D=Array.isArray(R.value)?R.value:[R.value],k=0;for(let z=0;z<D.length;z++){let N=D[z],H=g(N);typeof N=="number"||typeof N=="boolean"?(R.__data[0]=N,s.bufferSubData(s.UNIFORM_BUFFER,L+k,R.__data)):N.isMatrix3?(R.__data[0]=N.elements[0],R.__data[1]=N.elements[1],R.__data[2]=N.elements[2],R.__data[3]=0,R.__data[4]=N.elements[3],R.__data[5]=N.elements[4],R.__data[6]=N.elements[5],R.__data[7]=0,R.__data[8]=N.elements[6],R.__data[9]=N.elements[7],R.__data[10]=N.elements[8],R.__data[11]=0):(N.toArray(R.__data,k),k+=H.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,L,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(M,w,y,b){let S=M.value,T=w+"_"+y;if(b[T]===void 0)return typeof S=="number"||typeof S=="boolean"?b[T]=S:b[T]=S.clone(),!0;{let A=b[T];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return b[T]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function _(M){let w=M.uniforms,y=0,b=16;for(let T=0,A=w.length;T<A;T++){let v=Array.isArray(w[T])?w[T]:[w[T]];for(let x=0,R=v.length;x<R;x++){let L=v[x],D=Array.isArray(L.value)?L.value:[L.value];for(let k=0,z=D.length;k<z;k++){let N=D[k],H=g(N),F=y%b,$=F%H.boundary,ne=F+$;y+=$,ne!==0&&b-ne<H.storage&&(y+=b-ne),L.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=H.storage}}}let S=y%b;return S>0&&(y+=b-S),M.__size=y,M.__cache={},this}function g(M){let w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=48,w.storage=48):M.isMatrix4?(w.boundary=64,w.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),w}function m(M){let w=M.target;w.removeEventListener("dispose",m);let y=o.indexOf(w.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function p(){for(let M in i)s.deleteBuffer(i[M]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var xh=class{constructor(e={}){let{canvas:t=g0(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let _=new Uint32Array(4),g=new Int32Array(4),m=null,p=null,M=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=js,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=ln;let S=0,T=0,A=null,v=-1,x=null,R=new ot,L=new ot,D=null,k=new Be(0),z=0,N=t.width,H=t.height,F=1,$=null,ne=null,q=new ot(0,0,N,H),J=new ot(0,0,N,H),re=!1,te=new Sr,W=!1,se=!1,Z=new Fe,ge=new U,de=new ot,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function De(){return A===null?F:1}let I=n;function _e(C,V){return t.getContext(C,V)}try{let C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"179"}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",he,!1),I===null){let V="webgl2";if(I=_e(V,C),I===null)throw _e(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ce,Re,le,Ue,ye,He,mt,Rt,P,E,X,ee,oe,Q,Oe,ve,Le,Ne,pe,we,qe,ke,Me,Qe;function O(){ce=new RM(I),ce.init(),ke=new rw(I,ce),Re=new bM(I,ce,e,ke),le=new iw(I,ce),Re.reversedDepthBuffer&&f&&le.buffers.depth.setReversed(!0),Ue=new PM(I),ye=new WS,He=new sw(I,ce,le,ye,Re,ke,Ue),mt=new SM(y),Rt=new EM(y),P=new Fx(I),Me=new yM(I,P),E=new CM(I,P,Ue,Me),X=new DM(I,E,P,Ue),pe=new LM(I,Re,He),ve=new MM(ye),ee=new GS(y,mt,Rt,ce,Re,Me,ve),oe=new cw(y,ye),Q=new qS,Oe=new $S(ce),Ne=new vM(y,mt,Rt,le,X,d,c),Le=new tw(y,X,Re),Qe=new uw(I,Ue,Re,le),we=new xM(I,ce,Ue),qe=new IM(I,ce,Ue),Ue.programs=ee.programs,y.capabilities=Re,y.extensions=ce,y.properties=ye,y.renderLists=Q,y.shadowMap=Le,y.state=le,y.info=Ue}O();let me=new Cd(y,I);this.xr=me,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let C=ce.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ce.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(C){C!==void 0&&(F=C,this.setSize(N,H,!1))},this.getSize=function(C){return C.set(N,H)},this.setSize=function(C,V,j=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=C,H=V,t.width=Math.floor(C*F),t.height=Math.floor(V*F),j===!0&&(t.style.width=C+"px",t.style.height=V+"px"),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(N*F,H*F).floor()},this.setDrawingBufferSize=function(C,V,j){N=C,H=V,F=j,t.width=Math.floor(C*j),t.height=Math.floor(V*j),this.setViewport(0,0,C,V)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(q)},this.setViewport=function(C,V,j,K){C.isVector4?q.set(C.x,C.y,C.z,C.w):q.set(C,V,j,K),le.viewport(R.copy(q).multiplyScalar(F).round())},this.getScissor=function(C){return C.copy(J)},this.setScissor=function(C,V,j,K){C.isVector4?J.set(C.x,C.y,C.z,C.w):J.set(C,V,j,K),le.scissor(L.copy(J).multiplyScalar(F).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(C){le.setScissorTest(re=C)},this.setOpaqueSort=function(C){$=C},this.setTransparentSort=function(C){ne=C},this.getClearColor=function(C){return C.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(C=!0,V=!0,j=!0){let K=0;if(C){let G=!1;if(A!==null){let fe=A.texture.format;G=fe===Vu||fe===zu||fe===Bu}if(G){let fe=A.texture.type,Se=fe===ss||fe===Ui||fe===ya||fe===ba||fe===ku||fe===Fu,Ie=Ne.getClearColor(),Te=Ne.getClearAlpha(),Ge=Ie.r,Ye=Ie.g,ze=Ie.b;Se?(_[0]=Ge,_[1]=Ye,_[2]=ze,_[3]=Te,I.clearBufferuiv(I.COLOR,0,_)):(g[0]=Ge,g[1]=Ye,g[2]=ze,g[3]=Te,I.clearBufferiv(I.COLOR,0,g))}else K|=I.COLOR_BUFFER_BIT}V&&(K|=I.DEPTH_BUFFER_BIT),j&&(K|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",he,!1),Ne.dispose(),Q.dispose(),Oe.dispose(),ye.dispose(),mt.dispose(),Rt.dispose(),X.dispose(),Me.dispose(),Qe.dispose(),ee.dispose(),me.dispose(),me.removeEventListener("sessionstart",hs),me.removeEventListener("sessionend",Um),Wr.stop()};function xe(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let C=Ue.autoReset,V=Le.enabled,j=Le.autoUpdate,K=Le.needsUpdate,G=Le.type;O(),Ue.autoReset=C,Le.enabled=V,Le.autoUpdate=j,Le.needsUpdate=K,Le.type=G}function he(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ie(C){let V=C.target;V.removeEventListener("dispose",ie),Pe(V)}function Pe(C){Ze(C),ye.remove(C)}function Ze(C){let V=ye.get(C).programs;V!==void 0&&(V.forEach(function(j){ee.releaseProgram(j)}),C.isShaderMaterial&&ee.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,j,K,G,fe){V===null&&(V=Ee);let Se=G.isMesh&&G.matrixWorld.determinant()<0,Ie=Iy(C,V,j,K,G);le.setMaterial(K,Se);let Te=j.index,Ge=1;if(K.wireframe===!0){if(Te=E.getWireframeAttribute(j),Te===void 0)return;Ge=2}let Ye=j.drawRange,ze=j.attributes.position,st=Ye.start*Ge,xt=(Ye.start+Ye.count)*Ge;fe!==null&&(st=Math.max(st,fe.start*Ge),xt=Math.min(xt,(fe.start+fe.count)*Ge)),Te!==null?(st=Math.max(st,0),xt=Math.min(xt,Te.count)):ze!=null&&(st=Math.max(st,0),xt=Math.min(xt,ze.count));let qt=xt-st;if(qt<0||qt===1/0)return;Me.setup(G,K,Ie,j,Te);let Ct,wt=we;if(Te!==null&&(Ct=P.get(Te),wt=qe,wt.setIndex(Ct)),G.isMesh)K.wireframe===!0?(le.setLineWidth(K.wireframeLinewidth*De()),wt.setMode(I.LINES)):wt.setMode(I.TRIANGLES);else if(G.isLine){let Ve=K.linewidth;Ve===void 0&&(Ve=1),le.setLineWidth(Ve*De()),G.isLineSegments?wt.setMode(I.LINES):G.isLineLoop?wt.setMode(I.LINE_LOOP):wt.setMode(I.LINE_STRIP)}else G.isPoints?wt.setMode(I.POINTS):G.isSprite&&wt.setMode(I.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)so("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),wt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))wt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ve=G._multiDrawStarts,Ot=G._multiDrawCounts,ut=G._multiDrawCount,pi=Te?P.get(Te).bytesPerElement:1,Ho=ye.get(K).currentProgram.getUniforms();for(let mi=0;mi<ut;mi++)Ho.setValue(I,"_gl_DrawID",mi),wt.render(Ve[mi]/pi,Ot[mi])}else if(G.isInstancedMesh)wt.renderInstances(st,qt,G.count);else if(j.isInstancedBufferGeometry){let Ve=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ot=Math.min(j.instanceCount,Ve);wt.renderInstances(st,qt,Ot)}else wt.render(st,qt)};function Et(C,V,j){C.transparent===!0&&C.side===Vt&&C.forceSinglePass===!1?(C.side=Vn,C.needsUpdate=!0,Uc(C,V,j),C.side=vi,C.needsUpdate=!0,Uc(C,V,j),C.side=Vt):Uc(C,V,j)}this.compile=function(C,V,j=null){j===null&&(j=C),p=Oe.get(j),p.init(V),w.push(p),j.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),C!==j&&C.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();let K=new Set;return C.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let fe=G.material;if(fe)if(Array.isArray(fe))for(let Se=0;Se<fe.length;Se++){let Ie=fe[Se];Et(Ie,j,G),K.add(Ie)}else Et(fe,j,G),K.add(fe)}),p=w.pop(),K},this.compileAsync=function(C,V,j=null){let K=this.compile(C,V,j);return new Promise(G=>{function fe(){if(K.forEach(function(Se){ye.get(Se).currentProgram.isReady()&&K.delete(Se)}),K.size===0){G(C);return}setTimeout(fe,10)}ce.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let dt=null;function Us(C){dt&&dt(C)}function hs(){Wr.stop()}function Um(){Wr.start()}let Wr=new X0;Wr.setAnimationLoop(Us),typeof self<"u"&&Wr.setContext(self),this.setAnimationLoop=function(C){dt=C,me.setAnimationLoop(C),C===null?Wr.stop():Wr.start()},me.addEventListener("sessionstart",hs),me.addEventListener("sessionend",Um),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(V),V=me.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,V,A),p=Oe.get(C,w.length),p.init(V),w.push(p),Z.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),te.setFromProjectionMatrix(Z,es,V.reversedDepth),se=this.localClippingEnabled,W=ve.init(this.clippingPlanes,se),m=Q.get(C,M.length),m.init(),M.push(m),me.enabled===!0&&me.isPresenting===!0){let fe=y.xr.getDepthSensingMesh();fe!==null&&uf(fe,V,-1/0,y.sortObjects)}uf(C,V,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort($,ne),je=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,je&&Ne.addToRenderList(m,C),this.info.render.frame++,W===!0&&ve.beginShadows();let j=p.state.shadowsArray;Le.render(j,C,V),W===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=m.opaque,G=m.transmissive;if(p.setupLights(),V.isArrayCamera){let fe=V.cameras;if(G.length>0)for(let Se=0,Ie=fe.length;Se<Ie;Se++){let Te=fe[Se];km(K,G,C,Te)}je&&Ne.render(C);for(let Se=0,Ie=fe.length;Se<Ie;Se++){let Te=fe[Se];Nm(m,C,Te,Te.viewport)}}else G.length>0&&km(K,G,C,V),je&&Ne.render(C),Nm(m,C,V);A!==null&&T===0&&(He.updateMultisampleRenderTarget(A),He.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(y,C,V),Me.resetDefaultState(),v=-1,x=null,w.pop(),w.length>0?(p=w[w.length-1],W===!0&&ve.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function uf(C,V,j,K){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)j=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||te.intersectsSprite(C)){K&&de.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Z);let Se=X.update(C),Ie=C.material;Ie.visible&&m.push(C,Se,Ie,j,de.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||te.intersectsObject(C))){let Se=X.update(C),Ie=C.material;if(K&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),de.copy(C.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),de.copy(Se.boundingSphere.center)),de.applyMatrix4(C.matrixWorld).applyMatrix4(Z)),Array.isArray(Ie)){let Te=Se.groups;for(let Ge=0,Ye=Te.length;Ge<Ye;Ge++){let ze=Te[Ge],st=Ie[ze.materialIndex];st&&st.visible&&m.push(C,Se,st,j,de.z,ze)}}else Ie.visible&&m.push(C,Se,Ie,j,de.z,null)}}let fe=C.children;for(let Se=0,Ie=fe.length;Se<Ie;Se++)uf(fe[Se],V,j,K)}function Nm(C,V,j,K){let G=C.opaque,fe=C.transmissive,Se=C.transparent;p.setupLightsView(j),W===!0&&ve.setGlobalState(y.clippingPlanes,j),K&&le.viewport(R.copy(K)),G.length>0&&Dc(G,V,j),fe.length>0&&Dc(fe,V,j),Se.length>0&&Dc(Se,V,j),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function km(C,V,j,K){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new Pn(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?xa:ss,minFilter:is,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));let fe=p.state.transmissionRenderTarget[K.id],Se=K.viewport||R;fe.setSize(Se.z*y.transmissionResolutionScale,Se.w*y.transmissionResolutionScale);let Ie=y.getRenderTarget(),Te=y.getActiveCubeFace(),Ge=y.getActiveMipmapLevel();y.setRenderTarget(fe),y.getClearColor(k),z=y.getClearAlpha(),z<1&&y.setClearColor(16777215,.5),y.clear(),je&&Ne.render(j);let Ye=y.toneMapping;y.toneMapping=js;let ze=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),W===!0&&ve.setGlobalState(y.clippingPlanes,K),Dc(C,j,K),He.updateMultisampleRenderTarget(fe),He.updateRenderTargetMipmap(fe),ce.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let xt=0,qt=V.length;xt<qt;xt++){let Ct=V[xt],wt=Ct.object,Ve=Ct.geometry,Ot=Ct.material,ut=Ct.group;if(Ot.side===Vt&&wt.layers.test(K.layers)){let pi=Ot.side;Ot.side=Vn,Ot.needsUpdate=!0,Fm(wt,j,K,Ve,Ot,ut),Ot.side=pi,Ot.needsUpdate=!0,st=!0}}st===!0&&(He.updateMultisampleRenderTarget(fe),He.updateRenderTargetMipmap(fe))}y.setRenderTarget(Ie,Te,Ge),y.setClearColor(k,z),ze!==void 0&&(K.viewport=ze),y.toneMapping=Ye}function Dc(C,V,j){let K=V.isScene===!0?V.overrideMaterial:null;for(let G=0,fe=C.length;G<fe;G++){let Se=C[G],Ie=Se.object,Te=Se.geometry,Ge=Se.group,Ye=Se.material;Ye.allowOverride===!0&&K!==null&&(Ye=K),Ie.layers.test(j.layers)&&Fm(Ie,V,j,Te,Ye,Ge)}}function Fm(C,V,j,K,G,fe){C.onBeforeRender(y,V,j,K,G,fe),C.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),G.onBeforeRender(y,V,j,K,C,fe),G.transparent===!0&&G.side===Vt&&G.forceSinglePass===!1?(G.side=Vn,G.needsUpdate=!0,y.renderBufferDirect(j,V,K,G,C,fe),G.side=vi,G.needsUpdate=!0,y.renderBufferDirect(j,V,K,G,C,fe),G.side=Vt):y.renderBufferDirect(j,V,K,G,C,fe),C.onAfterRender(y,V,j,K,G,fe)}function Uc(C,V,j){V.isScene!==!0&&(V=Ee);let K=ye.get(C),G=p.state.lights,fe=p.state.shadowsArray,Se=G.state.version,Ie=ee.getParameters(C,G.state,fe,V,j),Te=ee.getProgramCacheKey(Ie),Ge=K.programs;K.environment=C.isMeshStandardMaterial?V.environment:null,K.fog=V.fog,K.envMap=(C.isMeshStandardMaterial?Rt:mt).get(C.envMap||K.environment),K.envMapRotation=K.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,Ge===void 0&&(C.addEventListener("dispose",ie),Ge=new Map,K.programs=Ge);let Ye=Ge.get(Te);if(Ye!==void 0){if(K.currentProgram===Ye&&K.lightsStateVersion===Se)return Bm(C,Ie),Ye}else Ie.uniforms=ee.getUniforms(C),C.onBeforeCompile(Ie,y),Ye=ee.acquireProgram(Ie,Te),Ge.set(Te,Ye),K.uniforms=Ie.uniforms;let ze=K.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ze.clippingPlanes=ve.uniform),Bm(C,Ie),K.needsLights=Ly(C),K.lightsStateVersion=Se,K.needsLights&&(ze.ambientLightColor.value=G.state.ambient,ze.lightProbe.value=G.state.probe,ze.directionalLights.value=G.state.directional,ze.directionalLightShadows.value=G.state.directionalShadow,ze.spotLights.value=G.state.spot,ze.spotLightShadows.value=G.state.spotShadow,ze.rectAreaLights.value=G.state.rectArea,ze.ltc_1.value=G.state.rectAreaLTC1,ze.ltc_2.value=G.state.rectAreaLTC2,ze.pointLights.value=G.state.point,ze.pointLightShadows.value=G.state.pointShadow,ze.hemisphereLights.value=G.state.hemi,ze.directionalShadowMap.value=G.state.directionalShadowMap,ze.directionalShadowMatrix.value=G.state.directionalShadowMatrix,ze.spotShadowMap.value=G.state.spotShadowMap,ze.spotLightMatrix.value=G.state.spotLightMatrix,ze.spotLightMap.value=G.state.spotLightMap,ze.pointShadowMap.value=G.state.pointShadowMap,ze.pointShadowMatrix.value=G.state.pointShadowMatrix),K.currentProgram=Ye,K.uniformsList=null,Ye}function Om(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=Aa.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function Bm(C,V){let j=ye.get(C);j.outputColorSpace=V.outputColorSpace,j.batching=V.batching,j.batchingColor=V.batchingColor,j.instancing=V.instancing,j.instancingColor=V.instancingColor,j.instancingMorph=V.instancingMorph,j.skinning=V.skinning,j.morphTargets=V.morphTargets,j.morphNormals=V.morphNormals,j.morphColors=V.morphColors,j.morphTargetsCount=V.morphTargetsCount,j.numClippingPlanes=V.numClippingPlanes,j.numIntersection=V.numClipIntersection,j.vertexAlphas=V.vertexAlphas,j.vertexTangents=V.vertexTangents,j.toneMapping=V.toneMapping}function Iy(C,V,j,K,G){V.isScene!==!0&&(V=Ee),He.resetTextureUnits();let fe=V.fog,Se=K.isMeshStandardMaterial?V.environment:null,Ie=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Sn,Te=(K.isMeshStandardMaterial?Rt:mt).get(K.envMap||Se),Ge=K.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Ye=!!j.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),ze=!!j.morphAttributes.position,st=!!j.morphAttributes.normal,xt=!!j.morphAttributes.color,qt=js;K.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(qt=y.toneMapping);let Ct=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,wt=Ct!==void 0?Ct.length:0,Ve=ye.get(K),Ot=p.state.lights;if(W===!0&&(se===!0||C!==x)){let kn=C===x&&K.id===v;ve.setState(K,C,kn)}let ut=!1;K.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==Ot.state.version||Ve.outputColorSpace!==Ie||G.isBatchedMesh&&Ve.batching===!1||!G.isBatchedMesh&&Ve.batching===!0||G.isBatchedMesh&&Ve.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ve.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ve.instancing===!1||!G.isInstancedMesh&&Ve.instancing===!0||G.isSkinnedMesh&&Ve.skinning===!1||!G.isSkinnedMesh&&Ve.skinning===!0||G.isInstancedMesh&&Ve.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ve.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ve.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ve.instancingMorph===!1&&G.morphTexture!==null||Ve.envMap!==Te||K.fog===!0&&Ve.fog!==fe||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ve.numPlanes||Ve.numIntersection!==ve.numIntersection)||Ve.vertexAlphas!==Ge||Ve.vertexTangents!==Ye||Ve.morphTargets!==ze||Ve.morphNormals!==st||Ve.morphColors!==xt||Ve.toneMapping!==qt||Ve.morphTargetsCount!==wt)&&(ut=!0):(ut=!0,Ve.__version=K.version);let pi=Ve.currentProgram;ut===!0&&(pi=Uc(K,V,G));let Ho=!1,mi=!1,al=!1,Bt=pi.getUniforms(),Pi=Ve.uniforms;if(le.useProgram(pi.program)&&(Ho=!0,mi=!0,al=!0),K.id!==v&&(v=K.id,mi=!0),Ho||x!==C){le.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Bt.setValue(I,"projectionMatrix",C.projectionMatrix),Bt.setValue(I,"viewMatrix",C.matrixWorldInverse);let Kn=Bt.map.cameraPosition;Kn!==void 0&&Kn.setValue(I,ge.setFromMatrixPosition(C.matrixWorld)),Re.logarithmicDepthBuffer&&Bt.setValue(I,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Bt.setValue(I,"isOrthographic",C.isOrthographicCamera===!0),x!==C&&(x=C,mi=!0,al=!0)}if(G.isSkinnedMesh){Bt.setOptional(I,G,"bindMatrix"),Bt.setOptional(I,G,"bindMatrixInverse");let kn=G.skeleton;kn&&(kn.boneTexture===null&&kn.computeBoneTexture(),Bt.setValue(I,"boneTexture",kn.boneTexture,He))}G.isBatchedMesh&&(Bt.setOptional(I,G,"batchingTexture"),Bt.setValue(I,"batchingTexture",G._matricesTexture,He),Bt.setOptional(I,G,"batchingIdTexture"),Bt.setValue(I,"batchingIdTexture",G._indirectTexture,He),Bt.setOptional(I,G,"batchingColorTexture"),G._colorsTexture!==null&&Bt.setValue(I,"batchingColorTexture",G._colorsTexture,He));let Li=j.morphAttributes;if((Li.position!==void 0||Li.normal!==void 0||Li.color!==void 0)&&pe.update(G,j,pi),(mi||Ve.receiveShadow!==G.receiveShadow)&&(Ve.receiveShadow=G.receiveShadow,Bt.setValue(I,"receiveShadow",G.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Pi.envMap.value=Te,Pi.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&V.environment!==null&&(Pi.envMapIntensity.value=V.environmentIntensity),mi&&(Bt.setValue(I,"toneMappingExposure",y.toneMappingExposure),Ve.needsLights&&Py(Pi,al),fe&&K.fog===!0&&oe.refreshFogUniforms(Pi,fe),oe.refreshMaterialUniforms(Pi,K,F,H,p.state.transmissionRenderTarget[C.id]),Aa.upload(I,Om(Ve),Pi,He)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Aa.upload(I,Om(Ve),Pi,He),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Bt.setValue(I,"center",G.center),Bt.setValue(I,"modelViewMatrix",G.modelViewMatrix),Bt.setValue(I,"normalMatrix",G.normalMatrix),Bt.setValue(I,"modelMatrix",G.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let kn=K.uniformsGroups;for(let Kn=0,hf=kn.length;Kn<hf;Kn++){let Xr=kn[Kn];Qe.update(Xr,pi),Qe.bind(Xr,pi)}}return pi}function Py(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function Ly(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,V,j){let K=ye.get(C);K.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),ye.get(C.texture).__webglTexture=V,ye.get(C.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:j,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,V){let j=ye.get(C);j.__webglFramebuffer=V,j.__useDefaultFramebuffer=V===void 0};let Dy=I.createFramebuffer();this.setRenderTarget=function(C,V=0,j=0){A=C,S=V,T=j;let K=!0,G=null,fe=!1,Se=!1;if(C){let Te=ye.get(C);if(Te.__useDefaultFramebuffer!==void 0)le.bindFramebuffer(I.FRAMEBUFFER,null),K=!1;else if(Te.__webglFramebuffer===void 0)He.setupRenderTarget(C);else if(Te.__hasExternalTextures)He.rebindTextures(C,ye.get(C.texture).__webglTexture,ye.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ze=C.depthTexture;if(Te.__boundDepthTexture!==ze){if(ze!==null&&ye.has(ze)&&(C.width!==ze.image.width||C.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(C)}}let Ge=C.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Se=!0);let Ye=ye.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ye[V])?G=Ye[V][j]:G=Ye[V],fe=!0):C.samples>0&&He.useMultisampledRTT(C)===!1?G=ye.get(C).__webglMultisampledFramebuffer:Array.isArray(Ye)?G=Ye[j]:G=Ye,R.copy(C.viewport),L.copy(C.scissor),D=C.scissorTest}else R.copy(q).multiplyScalar(F).floor(),L.copy(J).multiplyScalar(F).floor(),D=re;if(j!==0&&(G=Dy),le.bindFramebuffer(I.FRAMEBUFFER,G)&&K&&le.drawBuffers(C,G),le.viewport(R),le.scissor(L),le.setScissorTest(D),fe){let Te=ye.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+V,Te.__webglTexture,j)}else if(Se){let Te=V;for(let Ge=0;Ge<C.textures.length;Ge++){let Ye=ye.get(C.textures[Ge]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ge,Ye.__webglTexture,j,Te)}}else if(C!==null&&j!==0){let Te=ye.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Te.__webglTexture,j)}v=-1},this.readRenderTargetPixels=function(C,V,j,K,G,fe,Se,Ie=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=ye.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Se!==void 0&&(Te=Te[Se]),Te){le.bindFramebuffer(I.FRAMEBUFFER,Te);try{let Ge=C.textures[Ie],Ye=Ge.format,ze=Ge.type;if(!Re.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Re.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-K&&j>=0&&j<=C.height-G&&(C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ie),I.readPixels(V,j,K,G,ke.convert(Ye),ke.convert(ze),fe))}finally{let Ge=A!==null?ye.get(A).__webglFramebuffer:null;le.bindFramebuffer(I.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(C,V,j,K,G,fe,Se,Ie=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=ye.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Se!==void 0&&(Te=Te[Se]),Te)if(V>=0&&V<=C.width-K&&j>=0&&j<=C.height-G){le.bindFramebuffer(I.FRAMEBUFFER,Te);let Ge=C.textures[Ie],Ye=Ge.format,ze=Ge.type;if(!Re.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Re.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,st),I.bufferData(I.PIXEL_PACK_BUFFER,fe.byteLength,I.STREAM_READ),C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ie),I.readPixels(V,j,K,G,ke.convert(Ye),ke.convert(ze),0);let xt=A!==null?ye.get(A).__webglFramebuffer:null;le.bindFramebuffer(I.FRAMEBUFFER,xt);let qt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await _0(I,qt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,st),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,fe),I.deleteBuffer(st),I.deleteSync(qt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,V=null,j=0){let K=Math.pow(2,-j),G=Math.floor(C.image.width*K),fe=Math.floor(C.image.height*K),Se=V!==null?V.x:0,Ie=V!==null?V.y:0;He.setTexture2D(C,0),I.copyTexSubImage2D(I.TEXTURE_2D,j,0,0,Se,Ie,G,fe),le.unbindTexture()};let Uy=I.createFramebuffer(),Ny=I.createFramebuffer();this.copyTextureToTexture=function(C,V,j=null,K=null,G=0,fe=null){fe===null&&(G!==0?(so("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),fe=G,G=0):fe=0);let Se,Ie,Te,Ge,Ye,ze,st,xt,qt,Ct=C.isCompressedTexture?C.mipmaps[fe]:C.image;if(j!==null)Se=j.max.x-j.min.x,Ie=j.max.y-j.min.y,Te=j.isBox3?j.max.z-j.min.z:1,Ge=j.min.x,Ye=j.min.y,ze=j.isBox3?j.min.z:0;else{let Li=Math.pow(2,-G);Se=Math.floor(Ct.width*Li),Ie=Math.floor(Ct.height*Li),C.isDataArrayTexture?Te=Ct.depth:C.isData3DTexture?Te=Math.floor(Ct.depth*Li):Te=1,Ge=0,Ye=0,ze=0}K!==null?(st=K.x,xt=K.y,qt=K.z):(st=0,xt=0,qt=0);let wt=ke.convert(V.format),Ve=ke.convert(V.type),Ot;V.isData3DTexture?(He.setTexture3D(V,0),Ot=I.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(He.setTexture2DArray(V,0),Ot=I.TEXTURE_2D_ARRAY):(He.setTexture2D(V,0),Ot=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,V.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,V.unpackAlignment);let ut=I.getParameter(I.UNPACK_ROW_LENGTH),pi=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ho=I.getParameter(I.UNPACK_SKIP_PIXELS),mi=I.getParameter(I.UNPACK_SKIP_ROWS),al=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ct.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ct.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ge),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ye),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ze);let Bt=C.isDataArrayTexture||C.isData3DTexture,Pi=V.isDataArrayTexture||V.isData3DTexture;if(C.isDepthTexture){let Li=ye.get(C),kn=ye.get(V),Kn=ye.get(Li.__renderTarget),hf=ye.get(kn.__renderTarget);le.bindFramebuffer(I.READ_FRAMEBUFFER,Kn.__webglFramebuffer),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,hf.__webglFramebuffer);for(let Xr=0;Xr<Te;Xr++)Bt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ye.get(C).__webglTexture,G,ze+Xr),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ye.get(V).__webglTexture,fe,qt+Xr)),I.blitFramebuffer(Ge,Ye,Se,Ie,st,xt,Se,Ie,I.DEPTH_BUFFER_BIT,I.NEAREST);le.bindFramebuffer(I.READ_FRAMEBUFFER,null),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(G!==0||C.isRenderTargetTexture||ye.has(C)){let Li=ye.get(C),kn=ye.get(V);le.bindFramebuffer(I.READ_FRAMEBUFFER,Uy),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ny);for(let Kn=0;Kn<Te;Kn++)Bt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Li.__webglTexture,G,ze+Kn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Li.__webglTexture,G),Pi?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,kn.__webglTexture,fe,qt+Kn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,kn.__webglTexture,fe),G!==0?I.blitFramebuffer(Ge,Ye,Se,Ie,st,xt,Se,Ie,I.COLOR_BUFFER_BIT,I.NEAREST):Pi?I.copyTexSubImage3D(Ot,fe,st,xt,qt+Kn,Ge,Ye,Se,Ie):I.copyTexSubImage2D(Ot,fe,st,xt,Ge,Ye,Se,Ie);le.bindFramebuffer(I.READ_FRAMEBUFFER,null),le.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Pi?C.isDataTexture||C.isData3DTexture?I.texSubImage3D(Ot,fe,st,xt,qt,Se,Ie,Te,wt,Ve,Ct.data):V.isCompressedArrayTexture?I.compressedTexSubImage3D(Ot,fe,st,xt,qt,Se,Ie,Te,wt,Ct.data):I.texSubImage3D(Ot,fe,st,xt,qt,Se,Ie,Te,wt,Ve,Ct):C.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,fe,st,xt,Se,Ie,wt,Ve,Ct.data):C.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,fe,st,xt,Ct.width,Ct.height,wt,Ct.data):I.texSubImage2D(I.TEXTURE_2D,fe,st,xt,Se,Ie,wt,Ve,Ct);I.pixelStorei(I.UNPACK_ROW_LENGTH,ut),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,pi),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ho),I.pixelStorei(I.UNPACK_SKIP_ROWS,mi),I.pixelStorei(I.UNPACK_SKIP_IMAGES,al),fe===0&&V.generateMipmaps&&I.generateMipmap(Ot),le.unbindTexture()},this.copyTextureToTexture3D=function(C,V,j=null,K=null,G=0){return so('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,V,j,K,G)},this.initRenderTarget=function(C){ye.get(C).__webglFramebuffer===void 0&&He.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?He.setTextureCube(C,0):C.isData3DTexture?He.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?He.setTexture2DArray(C,0):He.setTexture2D(C,0),le.unbindTexture()},this.resetState=function(){S=0,T=0,A=null,le.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return es}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};function hw(s){let e=s.geometry,{position:t,skinIndex:n,skinWeight:i}=e.attributes,r=e.morphAttributes.position||[];if(!n||!i||!e.index||r.length&&!e.morphTargetsRelative)return null;let o=new Map,a=[],c=new Uint32Array(t.count),l=new Float64Array(3),u=new Float64Array(3);for(let h=0;h<t.count;h++){let f=t.getX(h),d=t.getY(h),_=t.getZ(h),g=Math.floor(f*32)+Math.floor(d*32)*256+Math.floor(_*32)*65536,m=o.get(g);m||(m={id:a.length,bounds:[],bones:new Map},a.push(m),o.set(g,m)),c[h]=m.id,l[0]=u[0]=f,l[1]=u[1]=d,l[2]=u[2]=_;for(let M of r)for(let w=0;w<3;w++){let y=M.getComponent(h,w);l[w]-=Math.abs(y)*1.25,u[w]+=Math.abs(y)*1.25}let p=0;for(let M=0;M<4;M++){let w=i.getComponent(h,M);if(w<0)return null;if(!w)continue;p+=w;let y=n.getComponent(h,M),b=m.bones.get(y);b||(b=[y,1/0,1/0,1/0,-1/0,-1/0,-1/0],m.bones.set(y,b),m.bounds.push(b));for(let S=0;S<3;S++)b[S+1]=Math.min(b[S+1],l[S]),b[S+4]=Math.max(b[S+4],u[S])}if(Math.abs(p-1)>1e-5)return null}for(let h of a){h.bones=null;for(let f of h.bounds)for(let d=1;d<=3;d++){let _=.5*(f[d]+f[d+3]);f[d+3]-=_,f[d]=_}}return{cells:a,address:c,flags:new Uint8Array(a.length),indices:new WeakMap,generation:0,matrices:s.skeleton.bones.map(()=>new Fe)}}function fw(s,e,t,n){let i=s[0]*e[1]+s[4]*e[2]+s[8]*e[3]+s[12],r=s[1]*e[1]+s[5]*e[2]+s[9]*e[3]+s[13],o=Math.abs(s[0])*e[4]+Math.abs(s[4])*e[5]+Math.abs(s[8])*e[6],a=Math.abs(s[1])*e[4]+Math.abs(s[5])*e[5]+Math.abs(s[9])*e[6];return(i-o>t?1:i+o<-t?2:0)|(r-a>n?4:r+a<-n?8:0)}function K0(s){let e=new WeakMap,t=[],n=new Fe,i=new Fe;function r(a,c,l){if(a.right-a.left>=5.8&&a.top-a.bottom>=5.3)return 0;i.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse);let u=1.0001+4/c,h=1.0001+4/l,f=0;for(let d of s){if(!d.visible||d.morphTargetInfluences?.some(L=>L<-1.25||L>1.25))continue;let _=d.geometry,g=_.index;e.has(d)||e.set(d,hw(d));let m=e.get(d);if(!m)continue;let{cells:p,flags:M,matrices:w,address:y,indices:b}=m,S=d.skeleton;n.multiplyMatrices(i,d.matrixWorld).multiply(d.bindMatrixInverse);for(let L=0;L<w.length;L++)w[L].multiplyMatrices(n,S.bones[L].matrixWorld).multiply(S.boneInverses[L]).multiply(d.bindMatrix);let T=!1,A=15,v=0;for(let L=0;L<p.length;L++){let D=15;for(let k of p[L].bounds)if(D&=fw(w[k[0]].elements,k,u,h),!D)break;M[L]!==D&&(M[L]=D,T=!0),A&=D,v|=D}if(T&&m.generation++,!v)continue;let x=0,R=g;if(!A){b.has(g)||b.set(g,{buffer:new ft(new g.array.constructor(g.count),1).setUsage(ec),generation:-1});let L=b.get(g);if(R=L.buffer,L.generation!==m.generation){let D=g.array,k=R.array;for(let z=0;z<D.length;z+=3){let N=D[z],H=D[z+1],F=D[z+2];M[y[N]]&M[y[H]]&M[y[F]]||(k[x++]=N,k[x++]=H,k[x++]=F)}L.count=x,L.generation=m.generation,R.clearUpdateRanges(),x&&R.addUpdateRange(0,x),R.needsUpdate=!0}else x=L.count}x!==g.count&&(f+=(g.count-x)/3,t.push([_,g,_.drawRange.start,_.drawRange.count]),_.setIndex(R),_.setDrawRange(0,x))}return f}function o(){for(let[a,c,l,u]of t)a.setIndex(c),a.setDrawRange(l,u);t.length=0}return{apply:r,restore:o}}function J0({t:s,icon:e,enter:t,leave:n,audible:i}){let r=A=>document.getElementById(A),o=r("verticalPoster"),a=r("verticalSrc"),c=r("vertical"),l=r("verticalPlayer"),u=r("backToRoom"),h=r("verticalFail"),f=r("verticalPlay"),d=r("verticalRetry"),_=null,g=!1,m=0,p=()=>s("\u0412\u0438\u0434\u0435\u043E \u0434\u043B\u044F \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430","Portrait film"),M=(Number(a.dataset.bytes)/1e6).toFixed(1),w=()=>s("\u041C\u0438\u043D\u0443\u0442\u0430 \u0432 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439","A minute in the studio");function y(){if(a.dataset.src)return a.dataset.src;if(_)return _;let A=a.textContent,v=[];for(let x=0;x<A.length;x+=65536){let R=A.slice(x,x+65536);v.push(Uint8Array.fromBase64?Uint8Array.fromBase64(R):Uint8Array.from(atob(R),L=>L.charCodeAt(0)))}return _=URL.createObjectURL(new Blob(v,{type:"video/mp4"})),a.textContent="",_}function b(){c.open&&(h.hidden=!1,f.hidden=!0,l.hidden=!0)}function S(){let A=++m;f.hidden=!0,o.hidden=!0,h.hidden=!0,l.hidden=!1;try{l.src=y(),l.play().catch(v=>{if(!(!c.open||m!==A)){if(v.name==="NotAllowedError"){l.controls=!0;return}v.name!=="AbortError"&&b()}})}catch{b()}}function T(A){if(c.open)return;g=A;let v=g||i();t(g),u.innerHTML=e("cross")+s("\u0412 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0443\u044E","Open studio"),r("verticalTitle").textContent=w(),r("verticalMessage").textContent=s("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0444\u0438\u043B\u044C\u043C.","The film could not be loaded."),d.textContent=s("\u041F\u043E\u043F\u0440\u043E\u0431\u043E\u0432\u0430\u0442\u044C \u0435\u0449\u0451 \u0440\u0430\u0437","Try again"),l.setAttribute("aria-label",w()),l.muted=!v,f.innerHTML=e("play")+s("\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0441\u043E \u0437\u0432\u0443\u043A\u043E\u043C","Play with sound"),o.hidden=!g,g&&(o.src=a.dataset.poster),h.hidden=!0,f.hidden=!g,l.hidden=g,c.showModal(),g?f.focus():S()}return l.onerror=b,d.onclick=f.onclick=S,u.onclick=()=>c.close(),c.addEventListener("close",()=>{m++,o.hidden=!0,l.pause(),l.removeAttribute("src"),l.load(),n(g)}),document.addEventListener("visibilitychange",()=>{document.hidden&&c.open&&l.pause()}),{get open(){return c.open},route:()=>T(!0),button(A){let v=document.createElement("button");return v.id="playVertical",v.innerHTML=e("phone")+"<span>"+p()+"</span><small>"+s("1 \u043C\u0438\u043D \xB7 "+M.replace(".",",")+" \u041C\u0411","1 min \xB7 "+M+" MB")+"</small>",v.onclick=x=>{x.stopPropagation(),A.close(),T(!1)},v}}}var $0={wide:[1670,768,255.54333,654.72],mark:[155,529,265,524],smile:[305,592,371,610],leap:[236,316,338,568],hills:[395,1075,358,363],desk:[638,451,316,536],nightfall:[1670,768,255.54333,654.72]};var ki={labels:["birds","garden","town","rain","snow","cricket","glide","clock","score"],levels:[.82,.81,.62],scenes:[[.27945,.05625,.06825,0,0,0,.3016,.0408,.6438],[.04554,.2295,.2093,0,0,0,.3744,.051,.6327],[.06831,.09,.19019,0,0,.0725,.3328,.0918,.7548],[0,.04125,.1365,0,0,.1735,.2496,.1054,.666],[0,0,.07189,0,.06889,.1185,.1664,.1734,.43068],[0,0,.04095,.31891,.04731,0,.25168,.07684,.43068],[0,0,.0364,0,.27307,0,.22152,.1496,.45177]],keyFrames:[151,180,302,420,536,757,861,892,1037,1117,1288,1386],mouse:[[40,47],[89,110],[145,150],[207,235],[272,277],[307,341],[352,357],[384,389],[563,587],[747,785],[820,825],[931,971],[1006,1011],[1054,1082],[1191,1229],[1266,1271]]};function Q0(s,e=()=>{}){let t,n,i,r,o=[],a=[],c={},l,u=!1,h=!1,f=!1,d=!0,_=!1,g=ki.levels.slice(),m=-1,p=0,M=ki.scenes[2],w=0,y=-10,b=0,S=0,T=!1,A=!1,v=!1,x=[],R=null,L=0,D=[...ki.labels,"key","cat"],k=new Set,z=I=>document.getElementById(I),N=(I,_e,ce=.033)=>{Math.abs((I.targetValue??-1)-_e)<15e-5||(I.targetValue=_e,I.gain.setTargetAtTime(_e,t.currentTime,ce))};function H(I,_e=0){let ce=t.createGain();return ce.gain.value=_e,ce.connect(I),ce}function F(){if(n){N(n,f&&h&&!T&&!v?1.44:0,.024),o.forEach((I,_e)=>N(I,g[_e]*(_e!==2||d?1:0),.046));for(let I=0;I<a.length;I++){let _e=M[I];I===6&&(_e*=p),I===8&&(_e*=1-w*.28),I<6&&(_e*=1+w*.36),N(a[I],_e,I===6?.026:.086)}}}async function $(){let I=z("samples").textContent.trim(),_e=I?JSON.parse(I):null;async function ce(Ue){let ye;if(_e){let mt=_e[Ue];ye=Uint8Array.fromBase64?Uint8Array.fromBase64(mt):Uint8Array.from(atob(mt),Rt=>Rt.charCodeAt(0))}else{let mt=await fetch("./assets/amber31/"+Ue+".mp3");if(!mt.ok)throw Error("Missing audio "+Ue);ye=new Uint8Array(await mt.arrayBuffer())}let He=await t.decodeAudioData(ye.buffer);if(!He.length||He.numberOfChannels<1)throw Error("Invalid recording "+Ue);return[Ue,He]}let Re=[await ce("score")],le=D.filter(Ue=>Ue!=="score");for(let Ue=0;Ue<le.length;Ue+=2){let ye=await Promise.all(le.slice(Ue,Ue+2).map(ce));Re.push(...ye)}c=Object.fromEntries(Re),a=ki.labels.map((Ue,ye)=>H(o[ye<6?0:ye<8?1:2])),ne(e()??0),z("samples").textContent="",h=!0}function ne(I){for(let ce of x)ce.stop(),ce.disconnect();let _e=t.currentTime+.018;L=_e-I,x=ki.labels.map((ce,Re)=>{let le=t.createBufferSource();return le.buffer=c[ce],le.loop=!0,le.connect(a[Re]),le.start(_e,I%le.buffer.duration),le})}function q(I,_e){if(v=_e,I!==null&&(m=y=-10),!!h){for(let ce of k)ce.stop();I!==null?(R===null&&(R=Math.max(0,t.currentTime-L)),_e||ne(I)):R!==null&&(ne(R),R=null),F()}}function J(){t=new(window.AudioContext||window.webkitAudioContext),i=t.createDynamicsCompressor(),i.threshold.value=-5,i.knee.value=4,i.ratio.value=8,i.attack.value=.003,i.release.value=.15,r=t.createAnalyser(),r.fftSize=2048,i.connect(r),r.connect(t.destination),n=H(i),o=[H(n),H(n),H(n)]}let re;function te(){clearTimeout(re),t&&(re=setTimeout(()=>{(!f||T)&&t.suspend().catch(()=>{})},190))}async function W(I){if(f=I,u=!1,clearTimeout(re),!f){F(),te(),s();return}try{t||J(),h&&e()!==void 0&&!v&&ne(e());let _e=t.resume();l||(l=$().catch(ce=>{throw l=null,ce})),s(),await Promise.all([_e,l]),F()}catch(_e){u=!0,f=!1,te(),console.warn("Sound unavailable",_e.message)}s()}function se(I,_e,ce=0,Re=1){if(!h||!f||T||v||!g[1])return;let le=t.createBufferSource(),Ue=H(o[1],_e);le.buffer=c[I],le.playbackRate.value=Re,le.connect(Ue),k.add(le),le.onended=()=>{k.delete(le),le.disconnect(),Ue.disconnect()},le.start(t.currentTime+ce),I==="key"?b++:S++}function Z(I,_e,ce){if(p=ce?_e*_e:0,ce&&m>=0&&I>m&&I-m<48){let Re=le=>le>m&&le<=I;ki.keyFrames.some(Re)&&se("key",.21);for(let[le,Ue]of ki.mouse)Re(le)&&se("key",.145,0,1.66),Re(Ue)&&se("key",.096,Re(le)?.075:0,1.93)}m=I,F()}function ge(I){let[_e,ce,Re,le,Ue,,,ye]=I,He=Math.min(1,Math.max(0,Ue-.94*_e-ce-.28*ye-.14*le)),mt=Math.max(0,1-He-_e-ce-Re-le-ye),Rt=[_e,ce,He,mt,Re,ye,le];M=ki.labels.map((P,E)=>Rt.reduce((X,ee,oe)=>X+ee*ki.scenes[oe][E],0)),F()}function de(){let I=0;if(r){let _e=new Float32Array(r.fftSize);r.getFloatTimeDomainData(_e);for(let ce of _e)I=Math.max(I,Math.abs(ce))}return{...Ee(),tracks:a.length,buffers:Object.keys(c).length,peak:I,scene:M,glide:p,keys:b,cats:S,hidden:T,clock:t?.currentTime||0,context:t?.state||"off"}}function Ee(){return{on:f,ready:h,radio:d,levels:g.slice(),failed:u,busy:f&&!h}}async function je(){!f||!g[2]?(d=!0,g[2]||(g[2]=ki.levels[2]),await W(!0)):(d=!d,F(),s())}function De(){T=A||document.hidden,t&&(F(),T?te():f&&(clearTimeout(re),t.resume().catch(()=>{f=!1,s()})))}return document.addEventListener("visibilitychange",De),{external:I=>{A=I,De()},sample:de,pose:Z,status:Ee,switchAir:ge,toggleRadio:je,enable:W,movie:q,volume:(I,_e)=>{g[I]=Math.min(1,Math.max(0,_e)),I===2&&(d=_e>0),F(),s()},focus:I=>{w=+I,F()},cat:()=>{h&&f&&t.currentTime-y>4.8&&(y=t.currentTime,se("cat",.58,.44))},reset:()=>{g=ki.levels.slice(),d=!0,F(),s()}}}var ti=[{name:"Morning",ru:"\u0423\u0442\u0440\u043E",en:"Morning",v:[1,0,0,0,.94,1,1,0,.51,.42,.45,.24,.17,.24]},{name:"Day",ru:"\u0414\u0435\u043D\u044C",en:"Day",v:[0,1,0,0,1,1,1,0,.37,.54,.57,.119,.23,.3]},{name:"Sunset",ru:"\u0417\u0430\u043A\u0430\u0442",en:"Sunset",v:[0,0,0,0,1,1,1,0,.243,.138,.182,.108,.058,.103]},{name:"Evening",ru:"\u0412\u0435\u0447\u0435\u0440",en:"Evening",v:[0,0,0,0,0,1,1,0,.131,.091,.205,.037,.038,.09]},{name:"Night",ru:"\u041D\u043E\u0447\u044C",en:"Night",v:[0,0,1,0,0,1,1,0,.061,.092,.199,.012,.019,.061]},{name:"Rain",ru:"\u0414\u043E\u0436\u0434\u044C",en:"Rain",v:[0,0,0,0,.28,1,1,1,.188,.273,.317,.049,.089,.13]},{name:"Snow",ru:"\u0421\u043D\u0435\u0433",en:"Snow",v:[0,0,0,1,.14,1,1,0,.31,.355,.5,.102,.126,.244]}];var gw=`
varying vec2 pane;
void main(){
 pane=position.xy;
 vec3 p=vec3(1074.884,391.,315.37)+vec3(pane.x*.70710678,pane.y,pane.x*.70710678);
 gl_Position=projectionMatrix*viewMatrix*vec4(p/270.,1.);
}`,_w=`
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
}`;function e_(s,e){let t=new It({vertexShader:gw,fragmentShader:_w+`
void main(){gl_FragColor=atmosphere();}`,uniforms:{seconds:s.clock,switches:s.switches,climate:s.climate},depthWrite:!1,transparent:!0,side:Vt,forceSinglePass:!0}),n=new Mt(new xi(550,316),t);return n.name="Rain and snow behind the window",n.userData.airFX=!0,n.frustumCulled=!1,n.renderOrder=3,e.add(n),n}var wr=(s,e,t)=>Math.max(e,Math.min(s,t));function t_(s,e,t){let n=wr((s-e)/(t-e),0,1);return n*n*n*(n*(n*6-15)+10)}var Fi=(s,e,t,n,i)=>t_(s,e,t)-t_(s,n,i),ic=Math.PI/180,nc=(s=0,e=0,t=0)=>new vt().setFromEuler(new Bn(-e*ic,s*ic,t*ic,"YXZ")),vw=[[53,63],[92,101],[122,135],[148,193],[233,244],[272,281],[299,308],[326,345],[359,367],[378,388],[413,566],[597,730],[766,776],[810,821],[839,847],[861,912],[953,966],[999,1009],[1031,1041],[1062,1073],[1088,1096],[1108,1160],[1192,1204],[1235,1248],[1274,1444]];function n_(s){for(let[e,t]of vw){let n=t-(t-e>30?3:2);if(s>n)continue;if(e===597&&s>599)return s<615?Math.min(s+3,615):Math.max(724,Math.min(s+2,726));let i={148:162,413:432,597:600,861:869,1108:1129,1274:1296}[e]??Math.round(.5*(e+t));return s<=i?i:Math.min(s+3,n)}return 1498}var yw=[[32,36],[152,156],[187,191],[267,271],[338,341],[421,425],[490,494],[534,537],[615,618],[685,689],[717,721],[803,807],[878,881],[959,963],[1035,1039],[1119,1123],[1189,1193],[1287,1290],[1356,1359],[1414,1418]];function xw(s){let e=n_(s);for(let[t,n]of yw)e>t-1&&e<n+1&&(e=n_(n+1));return e}var yo=class{constructor(){this.visits=0,this.seek(0)}seek(e){this.frame=this.air=e,this.response=this.next=null,this.cat=-1,this.mark=null}get active(){return!!(this.response||this.next||this.cat>=0)}get state(){return{frame:this.frame,air:this.air,cat:this.cat,look:this.response,mark:this.mark}}tap(e,t,n=0,i=30){let r=t.slice();if(this.mark={id:e,pos:r,age:0},e==="E"){if(this.cat>=0)return;this.cat=0}let o=["E","F","A","D"].includes(e);if(!o&&e!=="I"&&!/^0[1-9]$|^1[0-5]$/.test(e))return;let a={id:e,pos:r,yaw:n,pitch:i,age:0,start:this.frame,goal:xw(this.frame),hello:e==="I"};if(a.wait=Math.max(.1,Math.min(2.55,(a.goal-a.start)/24+.045)),a.glance=o,a.repeat=a.hello&&this.visits%2===1,a.duration=a.glance?2.16:a.hello?a.repeat?2.95:3.52:2.66,a.end=a.wait+a.duration,this.response){let c=this.response;if(c.id===e&&c.age<c.wait+.72)return;if(c.age<=c.wait)this.response=null,this.next=null;else{this.next=a;return}}a.hello&&this.visits++,this.response=a}leave(){this.next=null,this.response&&this.response.age<=this.response.wait&&(this.response=null)}step(e,t){this.mark&&(this.mark.age+=e)>.74&&(this.mark=null),this.cat>=0&&(this.cat+=e)>4.95&&(this.cat=-1),(t||this.active)&&(this.air=(this.air+e*24)%1440);let n=this.response;if(!n){t&&(this.frame=(this.frame+e*24)%1440);return}n.age+=e;let i=Math.min(n.wait,.09),r=Math.min(n.age,n.wait),o=Math.max(0,r-n.wait+i),a=Math.min(1,(r-.5*o*o/i)/(n.wait-.5*i)),c=n.goal-n.start,l=Math.max(0,c-24*(n.wait-.5*i));if(this.frame=(n.start+c*a+(l>1e-6?l*(a*a*(3-2*a)-a):0))%1440,n.age>=n.end)if(this.response=null,this.next){let u=this.next;this.next=null,this.tap(u.id,u.pos,u.yaw,u.pitch)}else t&&(this.frame=(this.frame+24*(n.age-n.end))%1440)}},sc=["Spine","Chest","Neck","Head","Jaw","BrowL","BrowR","EyeL","EyeR",...["L","R"].flatMap(s=>["Clavicle","UpperArm","Forearm","Hand"].map(e=>e+s))],bw=new vt(0,Math.SQRT1_2,Math.SQRT1_2,0);function Mh(s){return[Math.atan2(s.x,s.z)/ic,Math.atan2(s.y,Math.hypot(s.x,s.z))/ic]}function Pd(s,e,t,n=e){s.p.sub(e).applyQuaternion(t).add(n),s.q.premultiply(t)}function i_(s,e,t){s.q.premultiply(new vt().setFromUnitVectors(e.normalize(),t.normalize()))}function Mw(s,e,t,n){let i=s["Clavicle"+e],r=s["UpperArm"+e],o=s["Forearm"+e],a=s["Hand"+e],c=r.p.clone(),l=o.p.clone(),u=l.clone().sub(c),h=a.p.clone().sub(l),f=u.length(),d=h.length();Pd(i,n,t),Pd(r,n,t),r.q.copy(s["orig"+e]);let _=a.p.clone().sub(r.p),g=_.length();_.normalize();let m=(f*f-d*d+g*g)/(2*g),p=Math.sqrt(Math.max(0,f*f-m*m)),M=l.clone().sub(r.p);M.addScaledVector(_,-M.dot(_)).normalize(),o.p.copy(r.p).addScaledVector(_,m).addScaledVector(M,p),i_(r,u,o.p.clone().sub(r.p)),i_(o,h,a.p.clone().sub(o.p))}function s_(s,e,t,n){if(!n)return;let i=n.age-n.wait,r=n.hello,o=n.duration??(r?3.52:2.66);if(i<=0||i>=o)return;let a=n.glance,c=n.repeat,l=n.id==="E",u=Fi(i,.012,.16,o-.81,o-.53),h=Fi(i,a?.13:.105,a?.77:.95,o-.66,o-.035),f=Fi(i,.215,a?.9:1.13,o-.63,o),d=Fi(i,a?.32:.56,a?.91:1.34,o-(a?.78:1.04),o-.2),_=r?Fi(i,c?1.02:1.38,c?1.29:1.73,c?1.36:1.81,c?1.78:2.25):l?.38*Fi(i,.77,1.05,1.08,1.45):0,g=Math.sin(i*2.15+.6),m=s.Head,p=s.Neck,M=s.Chest,w=m.q.clone(),y=new U(...n.pos),[b,S]=r?[n.yaw,n.pitch]:Mh(y.clone().sub(m.p).add(new U(0,-29,0))),[T,A]=Mh(new U(0,0,1).applyQuaternion(w)),v=n.id==="01"||n.id==="02",x=wr(b,v?-157:-118,82),R=wr(S,-42,32),L=a?l?.71:.55:1,D=T+wr((wr(x-(r?3.2:Math.sign(x-T)*7),v?-130:-108,65)-T)*L,-60,115),k=A+(R-A-(r?5.3:Math.sign(R-A)*4))*L-(r?c?3.5:5.1:2.3)*_,z=wr((D-T)*.32+Math.max(0,D)*.26,-14,a?24:48);s.Spine.q.premultiply(nc(z*.42*f));let H=nc(z*f,f*((r?2.6:1.15)+.43*g),f*(c?-.85:1.16)),F=M.p.clone(),$=p.p.clone(),ne=m.p.clone();M.q.premultiply(H);for(let de of["L","R"])s["orig"+de]=s["UpperArm"+de].q.clone(),Mw(s,de,H,F);p.p.sub(F).applyQuaternion(H).add(F);let q=r?c?-3.2:4.15:l?-4.5:-1.55,J=Fi(i,.44,1.18,o-.52,o-.03),re=nc((D-T)*.63*h,(k-A)*.46*h,J*q*.35);p.q.premultiply(re),m.p.sub($).applyQuaternion(re).add(p.p),m.q.slerp(nc(D+.69*g,k+.55*Math.sin(i*2.7),q*J-(c?-1:1)*1.9*_),h);let te=m.q.clone().multiply(w.clone().invert());for(let de of["Jaw","BrowL","BrowR","EyeL","EyeR"])Pd(s[de],ne,te,m.p);let[W,se]=Mh(new U(0,0,1).applyQuaternion(m.q));for(let de of[1,-1]){let Ee=s[de>0?"EyeL":"EyeR"],[je,De]=r?[b,R]:Mh(y.clone().sub(Ee.p)),I=Fi(i,1.02,1.1,1.42,1.53),_e=wr(je-W,v?-21:-15,15)+de*(v?0:r?4.3:5.15)+(c?-.87:.82)*I,ce=wr(De-se,-8,8)+.22*Math.sin(6.7*i);Ee.q.slerp(m.q.clone().multiply(nc(_e,ce)).multiply(bw),u),s[de>0?"BrowL":"BrowR"].p.add(new U(0,(1.27+.32*de)*Fi(i,.17,.69,1.01,1.83),0).applyQuaternion(m.q))}let Z=(c||a?0:Fi(i,.045,.128,.156,.294))+Fi(i,o-.816,o-.727,o-.691,o-.55),ge=Fi(i,.02,.42,o-.54,o-.056);for(let de=0;de<2;de++){let Ee=(.078+.093*d+(de?.012:0))*ge,je=Ee+(1-Ee)*Z,De=Math.max(ge,Z);t[de*2]+=(Math.min(2*je,2-2*je)-t[de*2])*De,t[de*2+1]+=(Math.max(0,2*je-1)-t[de*2+1])*De,e[de]+=((r?c?de?.72:.87:de?.87:.99:l?.54:a?.19:.36)-e[de])*d}e[4]+=(.27*Math.sin(6*i)+.18*Math.sin(i*3))*h,e[5]=.5+.5*Math.sin(i*3.7)*f+(e[5]-.5)*(1-f)}var ni=60,Ld=[[0,"wide",30,0,1650,1480,768,255.54333,654.72,1,1.065,"\u0417\u0430\u043A\u0430\u0442","Sunset"],[8,"mark",25,-34,238,151,523,266,541,1,1.092,"\u041F\u0440\u0430\u0432\u043A\u0430 \u043F\u043E\u0437\u044B","Adjusting a pose"],[16,"smile",14,-21,490,306,550,353,610,1,1.095,"\u0412\u0437\u0433\u043B\u044F\u0434","A glance"],[30,"leap",14,54,306,191,316,338,568,1,1.05,"\u041F\u0440\u044B\u0436\u043E\u043A \u043B\u0438\u0441\u044B","Fox leap"],[37,"hills",14,-29,736,460,1057,398,326,1,1.088,"\u0417\u0430 \u043E\u043A\u043D\u043E\u043C","The window"],[46.5,"desk",27,23,735,460,443,323,552,1,1.036,"\u0417\u0430 \u0440\u0430\u0431\u043E\u0442\u043E\u0439","At work"],[54.5,"nightfall",30,0,1650,1480,768,255.54333,654.72,1.052,1,"\u0412\u0435\u0447\u0435\u0440","Evening"]],r_=s=>{let e=Math.min(1,Math.max(0,s));return e*e*e*(10+e*(6*e-15))};function Dd(s,e=!1){let t=Ld.findLastIndex(y=>y[0]<=s),[n,i,r,o,a,c,l,u,h,f,d,_,g]=Ld[t],m=Ld[t+1]?.[0]??ni,p=r_((s-n)/(m-n)),M=e?1:f+(d-f)*p,w=u-62/.96;return{index:t,key:i,ru:_,en:g,zoom:M,weight:r_((s-33.5)/11.5),pan:!e&&p>0&&p<1,camera:{x:l,y:512-w*.96+h*.28,z:w*.28+h*.96,w:a,h:c,a:r,yaw:o,zoom:M}}}function o_(){let s=new yo,e=[];for(let t=0;t<=ni*24;t++)t&&s.step(1/24,!0),t===411&&s.tap("I",[598,354,622],-21,14),e.push({frame:s.frame,air:s.air,cat:s.cat,response:s.response?{...s.response}:null});return t=>{let n=Math.max(0,Math.min(ni,t))*24,i=Math.floor(n),r=e[i],o=new yo;return Object.assign(o,r),r.response&&(o.response={...r.response}),n!==i&&o.step((n-i)/24,!0),o}}var a_=[20,32,38,43,63,68,93,94],l_=`
uniform float seconds,catAge,drawingSeconds;
uniform vec4 pointer;
float phrase(float t,float a,float b,float c,float d){
 return smoothstep(a,b,t)-smoothstep(c,d,t);
}
float tickAt(float t,float a){
 float u=t-a;
 return phrase(u,0.,.12,.16,.46)-.31*phrase(u,.21,.45,.48,.78)+.12*phrase(u,.49,.79,.81,1.08);
}
mat2 swing(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
vec2 pivot(vec2 p,vec2 o,float a){return o+swing(a)*(p-o);}
vec3 nap(vec3 p,float part,int k,float t,float u){
 bool right=part==94.;
 if(right){p.xy=swing(-.41887902)*p.xy;p+=vec3(64.,48.,15.);}
 // At rest catAge is -1. Root and paws stay grounded when the head lifts.
 float a=catAge,awake=phrase(a,.26,1.19,3.05,4.52);
 float flick=phrase(a,.12,.43,.48,1.12);
 float opening=phrase(a,.46,1.08,2.77,3.85)*(1.-.88*phrase(a,1.97,2.12,2.19,2.45));
 float roll=phrase(a,1.07,1.81,2.32,3.39);
 float settle=phrase(t,7.6,9.1,13.2,15.8)+phrase(t,37.2,39.6,49.5,53.8);
 float yawn=phrase(t,9.4,10.45,10.89,12.85)+.68*phrase(t,39.,40.1,41.1,43.8);
 float chin=phrase(t,8.48,9.87,10.55,12.42)+.74*phrase(t,37.68,39.5,40.5,42.85);
 settle*=1.-awake;chin*=1.-awake;
 float inhale=.5+.5*sin(u*19.+.38*sin(u*5.)+.16*sin(2.*u)-.7);
 bool tail=!right&&((k>=476&&k<1220)||(k>=1783&&k<2093));
 if(tail){
   float arc=atan((p.z+1.)*.95,-p.x-12.);
   float w=smoothstep(-.05,1.62,arc);
   float delay=t-.32*w;
   float sweep=phrase(delay,3.8,4.52,4.59,6.1)+.72*phrase(delay,12.6,13.15,13.23,14.4)+.94*phrase(delay,28.,28.72,29.,30.6)+phrase(delay,40.06,40.84,41.8,43.63)+.65*phrase(delay,54.1,54.87,55.14,56.66);
   sweep+=.68*phrase(a,.12+w*.25,.74+w*.36,1.02+w*.27,2.04+w*.38)+.57*phrase(a,3.09+w*.28,3.53+w*.35,3.64+w*.33,4.45+w*.36);
   float floatTip=sin(5.*u-arc*1.6)+.52*sin(9.*u-arc);
   p.y+=w*w*(2.5+1.6*floatTip+14.2*sweep+3.*settle);
   p.z+=w*(1.9*floatTip+7.7*sweep+3.*settle);
   p.x-=w*(4.*sweep+2.*settle);
   return p;
 }
 if(!right&&k>=1220&&k<1515){
   float chest=smoothstep(-14.,48.,p.y);
   p.y+=chest*(4.4*inhale+2.2*chin+4.4*awake-2.8*settle);
   p.x+=chest*(p.x+16.)*(.032*inhale+.03*settle);
   p.z+=chest*((p.z+8.)*.057*inhale+4.1*settle);
   return p;
 }
 if(!right&&k>=2185&&k<2455){
   yawn+=.55*awake;
   float reach=smoothstep(-25.,26.,p.x);
   p.x+=reach*(10.3*yawn+2.5*settle);
   p.z+=reach*(5.8*yawn+1.45*settle);
   p.y+=reach*(1.+.38*inhale)*yawn;
   return p;
 }
 if(right||k<36){
   float ear=right?tickAt(t,4.34)+.75*tickAt(t,9.1)+tickAt(t,21.88)+.7*tickAt(t,22.58)+tickAt(t,38.14)+tickAt(t,49.26)
                  :tickAt(t,4.11)+tickAt(t,16.56)+.65*tickAt(t,22.07)+tickAt(t,33.3)+tickAt(t,38.31)+tickAt(t,56.02);
   ear+=right?tickAt(a,.21)+.53*tickAt(a,2.35):.87*tickAt(a,.034)+.55*tickAt(a,1.51)+.38*tickAt(a,3.2);
   vec2 root=right?vec2(64.,48.):vec2(24.,48.);
   p.xy=pivot(p.xy,root,(right?-1.:1.)*(.43*ear+.12*chin+.025*sin(9.*u)));
   p.z+=smoothstep(48.,70.,p.y)*(4.1*ear-1.6*chin);
 }
 if(!right&&k>=36&&k<388){
   // Slide the sleeping line into the face as the eyelids open.
   p.z-=opening*11.;
   p.y+=opening*2.9;
 }
 p.xy=pivot(p.xy,vec2(44.,32.),-.18*roll+.06*flick);
 p.yz=pivot(p.yz,vec2(32.,10.),-.27*awake+.04*flick);
 p.xz=pivot(p.xz,vec2(44.,8.),.29*awake-.1*roll);
 p+=vec3(-5.3*awake,14.4*awake-2.0*flick+1.6*roll,2.0*awake);
 p.xy=pivot(p.xy,vec2(32.,26.),-.117*settle+.121*chin-.03*inhale);
 p.yz=pivot(p.yz,vec2(29.,5.),-.147*chin+.057*settle);
 p.xz=pivot(p.xz,vec2(31.,-4.),.108*settle-.198*chin);
 p+=vec3(3.9*settle+.44*inhale,8.9*chin+1.64*inhale+.38*settle,1.9*settle);
 if(right){p-=vec3(64.,48.,15.);p.xy=swing(.41887902)*p.xy;}
 return p;
}
vec3 perform(vec3 p,float part,int k){
 float t=seconds,u=t*.10471975512;
 if(part==93.||part==94.)return nap(p,part,k,t,u);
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
}`,rc=`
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
`,c_=`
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
}`,u_=`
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
}`;function h_(s,e){let t=[];for(let o=0;o<166;o++)for(let[a,c]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])t.push(a,c,o);let n=new zn;n.setAttribute("position",new On(t,3));let i=new It({vertexShader:c_,fragmentShader:u_+`
void main(){gl_FragColor=mist(switches.x);}`,uniforms:{seconds:s.clock,switches:s.switches,teacup:{value:1}},transparent:!0,depthWrite:!1,side:Vt,forceSinglePass:!0}),r=new Mt(n,i);return r.name="Dust in the light and tea steam",r.userData.airFX=!0,r.frustumCulled=!1,r.renderOrder=10,e.add(r),r}function f_(s,e,t,n,i,r,o,a){let c=i.filter(g=>g.material?.uniforms?.tablet?.value===1),l=new Pn(r,o,{samples:4,depthTexture:new Hs(r,o,Ui)}),u=new Pn(r,o),h=new Mt(new xi(2,2),new It({uniforms:{z:{value:l.depthTexture}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform highp sampler2D z; void main(){float v=texelFetch(z,ivec2(gl_FragCoord.xy),0).r;uint n=uint(v*16777215.);gl_FragColor=vec4(float(n&255u),float((n>>8)&255u),float((n>>16)&255u),255.)/255.;}"}));h.frustumCulled=!1;let f=new Uint8Array(r*o*4),d=g=>{s.readRenderTargetPixels(g,0,0,r,o,f);let m="";for(let p=0;p<f.length;p+=32768)m+=String.fromCharCode(...f.subarray(p,p+32768));return btoa(m)},_=[];e.traverse(g=>{g.visible&&(g.userData.airFX||[20,32,38,43,63,68,93,94].includes(g.material?.uniforms?.part?.value))&&_.push(g)});for(let g of _)g.visible=!1;c[0].material.uniforms.baking.value=1,n.hero.visible=!1;for(let g of c)g.material.uniforms.tablet.value=-1;e.background=new Be(a?2103343:4400952);try{return s.setRenderTarget(l),s.render(e,t),s.setRenderTarget(u),s.render(h,t),s.setRenderTarget(null),{w:r,h:o,color:d(l),depth:a?"":d(u),view:t.matrixWorldInverse.toArray(),projection:t.projectionMatrix.toArray(),display:c[0].matrixWorld.clone().invert().toArray(),switches:c[0].material.uniforms.switches.value.toArray()}}finally{s.setRenderTarget(null),c[0].material.uniforms.baking.value=0,e.background=null,n.hero.visible=!0;for(let g of _)g.visible=!0;for(let g of c)g.material.uniforms.tablet.value=1;l.dispose(),u.dispose(),h.geometry.dispose(),h.material.dispose()}}function d_(s){let e=new Fe,t=new WeakMap,n=[];function i(o,a,c){let l=0;for(let u of s){let h=u.geometry,f=h.index;if(!u.visible||f.count<1500)continue;let d=t.get(h),_=h.attributes.position;if(!d){let T=Math.max(f.count,u.userData.ranges.reduce((v,x)=>v+x[1],0));d={dst:new ft(new Uint16Array(T),1).setUsage(ec),x:new Float32Array(_.count),y:new Float32Array(_.count)},t.set(h,d)}let{dst:g,x:m,y:p}=d,M=f.array,w=g.array,y=_.array,b=e.multiplyMatrices(o,u.matrixWorld).elements;for(let T=0,A=0;T<_.count;T++,A+=3){let v=y[A],x=y[A+1],R=y[A+2];m[T]=(b[0]*v+b[4]*x+b[8]*R+b[12])*a,p[T]=(b[1]*v+b[5]*x+b[9]*R+b[13])*c}let S=0;for(let T=0;T<M.length;T+=3){let A=M[T],v=M[T+1],x=M[T+2],R=m[A],L=p[A],D=m[v],k=p[v],z=m[x],N=p[x];Math.min(R,D,z)>a+2||Math.max(R,D,z)<-a-2||Math.min(L,k,N)>c+2||Math.max(L,k,N)<-c-2||(w[S++]=A,w[S++]=v,w[S++]=x)}S!==f.count&&(l+=(f.count-S)/3,g.clearUpdateRanges(),S&&g.addUpdateRange(0,S),g.needsUpdate=!0,n.push([h,f]),h.setIndex(g),h.setDrawRange(0,S))}return l}function r(){for(let[o,a]of n)o.setIndex(a),o.setDrawRange(0,1/0);n.length=0}return{apply:i,restore:r}}function p_(s,e,t=!1,n=()=>0,i=()=>!1){let r=[],o=0,a=!1,c=0,l=0,u=!1,h=!1,f=0,d=!1,_=0,g=0,m=0,p=0,M=0,w=!1,y=0,b=!1,S=0,T=!1,A=()=>performance.now();function v(){!o&&!document.hidden&&!h&&(a||r.length)&&(o=requestAnimationFrame(D))}function x(){a&&c++,a=!0,v()}function R(){_=p=M=g=0,w=d=b=T=!1,y=S=0}function L(){for(let z of r)s.deleteSync(z.sync);r.length=0,R()}function D(){if(o=0,document.hidden||h)return;for(;r.length;){let N=r[0],H=s.clientWaitSync(N.sync,0,0);if(H===s.TIMEOUT_EXPIRED)break;if(H===s.WAIT_FAILED){u=!0,L(),a=!0;break}s.deleteSync(N.sync),r.shift();let F=A(),$=F-N.end;if(N.done?.(F),N.visible&&N.reused&&(y=F-N.begin>85?y+1:0,y>=2&&(b=!0,S=0),S=b&&F-N.begin<25?S+1:0,S>=45&&(S=0,b=!1,T=!0)),N.visible&&!N.reused){let ne=F-N.begin;ne>80&&(d=!0),ne<42&&(d=!1),_=ne<21?_+1:0,g=F,p=ne<27?p+1:0,M=ne>44?M+1:0,p>=8&&(w=!0,b=!1),M>=2&&(w=!1)}}let z=t&&r.length===1&&_>=8&&A()-g<50&&r[0].visible&&!r[0].reused&&r[0].epoch===n()&&A()-r[0].begin<19;if(a&&!i()&&(!r.length||z)){z&&(_=0,m++),a=!1;let N=A(),H=n(),F=e({id:++f,begin:N,combined:c,blocked:l,depth:r.length+1,high:w,costly:d,slow:b,admitted:m,recovered:T});if(T=!1,c=l=0,!u){let $=s.fenceSync(s.SYNC_GPU_COMMANDS_COMPLETE,0);$?(s.flush(),r.push({...F,begin:N,epoch:H,sync:$,end:A(),visible:!0})):u=!0}}else a&&l++;v()}function k(){R(),o&&cancelAnimationFrame(o),o=0;for(let z of r)z.visible=!1}return document.addEventListener("visibilitychange",()=>document.hidden?k():x()),s.canvas.addEventListener("webglcontextlost",()=>{h=!0,k(),r.length=0}),s.canvas.addEventListener("webglcontextrestored",()=>{h=u=!1,R(),x()}),{request:x,info:()=>({busy:!!(a||r.length),limit:t?2:1,adaptive:t,admitted:m,costly:d,depth:r.length,seq:f,high:w,failed:u,blocked:l,combined:c})}}var{sin:ii,cos:rs,PI:oc,max:Sh,min:Sw,abs:ww,sqrt:m_}=Math,g_=2*oc,wh=(s,e,t)=>s.map((n,i)=>n+(e[i]-n)*t),Th=(s,e)=>s.map((t,n)=>t+e[n]),Ah=[1,4,7,10,13,16,19,22,25];function xo(s,e,t,n){let r=e===0?[.27,.05,.22,.71,t,.72,.3,.095,.27]:e===1?[.45,.64,.52,.24,n,.38,.72,.64,.45]:[.34,.42,.7,.6,.34,.18,.36,.53,.34],o=((s-1)%24+24)%24/3,a=Math.floor(o),c=o-a,l=h=>r[(h+8)%8],u=h=>(l(h+1)-l(h))*(l(h)-l(h-1))>0?(l(h+1)-l(h-1))*.5:0;return l(a)+(l(a+1)-l(a))*c*c*(3-2*c)+c*(1-c)*((1-c)*u(a)-c*u(a+1))}function __(s=13,e=.89,t=.21,n=0){let i=[],r=[],o=[],a={},c=[],l="";function u(q,J,re,te){r.push([q,J,re]),o.push(te),c.push(l)}let h=16218674,f=16750913,d=16773073,_=11814436,g=4663354,m=2365747,p=8861736;function M(q,J,re=10){let te=i.length;for(let W=0;W<q.length;W++){let[se,Z,ge,de,Ee]=q[W],je=q[Sh(0,W-1)],De=q[Sw(q.length-1,W+1)],I=De[0]-je[0],_e=De[1]-je[1],ce=Math.hypot(I,_e)||1;for(let Re=0;Re<re;Re++){let le=Re*g_/re,Ue=rs(le)*de;if(i.push([se-Ue*_e/ce,Z+Ue*I/ce,ge+Ee*ii(le)]),W>0){let ye=te+re*(W-1)+Re,He=te+re*(W-1)+(Re+1)%re,mt=typeof J=="number"?J:J(W-1,rs(le+oc/re),ii(le+oc/re));u(ye,He,He+re,mt),u(ye,He+re,ye+re,mt)}}}for(let[W,se]of[[te,0],[te+re*(q.length-1),q.length-2]])for(let Z=1;Z<re-1;Z++)u(W,W+Z,W+Z+1,typeof J=="number"?J:J(se,0,0))}function w(q,J,re,te,W,se=10){M([-.99,-.75,-.38,0,.38,.75,.99].map(Z=>[q[0]+Z*J,q[1],q[2],m_(1-Z*Z)*re,m_(1-Z*Z)*te]),W,se)}let y=q=>xo(s,q,e,t),b=y(0),S=y(1),T=y(2),A=g_*(s-1)/24,v=42+b*40,x=(T-.43)*.67,R=(q,J,re=0)=>[q*rs(x)-J*ii(x),v+q*ii(x)+J*rs(x),re],L=(q,J,re,te)=>[...R(q,J),re,te],D=R(-24,0),k=R(23,1);a.root=R(0,0),a.hip=D,a.chest=k,l="Spine",M([L(-45,2,2,3),L(-40,1,11,11),L(-29,.2,16,15),L(-14,-.4,15,13),L(5,1,14,12),L(23,2,19,16),L(34,5,16,13),L(40,8,7,5)],(q,J)=>J<-.65?d:J>.54?f:h,12),l="Brush";let z=[];for(let q=0;q<=12;q++){let J=q/12,re=xo(s-J*4.4,1,e,t),te=[D[0]-10-92*J,D[1]+4+(re-.39)*J*55+14*ii(J*oc)+8*J*ii(oc*2*J-A+.5)+13*J*J,6*J*rs(A-2*J)],W=[6,9,12,15,17,18,18.3,17,15,12,9,5,.3][q];z.push([...te,W,.81*W]),(q===5||q===11)&&(a[q===5?"brush":"tip"]=te)}M(z,(q,J,re)=>q>=(ww(re)>.8?8:9)?d:J<-.46?f:J>.6?14308649:h,12);for(let q of[-1,1]){let J=q<0;for(let re of[!1,!0]){l=(re?"Fore":"Hind")+(J?".R":".L");let W=A+(re?-.34:.41)+(J?.43:-.43),se=R(re?24:-25,0,q*9),Z=-rs(W),ge=Sh(0,(b-.24)/.76),Ee=(re?1:-1)*Z*(re?26:23)+(re?6:-4)+(re?n*ge:0),je=4+Sh(0,v+(re?22:-22)*ii(x)-48)+11*Sh(0,ii(W*(re?1:-1)))*ge+ge*(re?8:4),De=[se[0]+Ee,je,q*11],I=re?-1:1,_e=Th(wh(se,De,.43),[I*(re?8:14)*(1-.47*ge),3,0]),ce=Th(wh(_e,De,.63),[re?-3:-9,1,0]),Re=(le,Ue)=>[...le,Ue,Ue*.87];M([Re(se,re?8.7:11.5),Re(wh(se,_e,.55),re?7.4:10),Re(_e,re?6:7),Re(wh(_e,ce,.54),5),Re(ce,4),Re(De,3.8)],(le,Ue)=>le>=3?g:le===2?p:J?_:h,9),w(Th(De,[2.8,.4,0]),7,4.35,4.6,g,8),J||(a[re?"wrist":"hock"]=_e,a[re?"fore":"hind"]=De)}}l="Ruff",M([L(22,0,15,14),L(32,9,18,17),L(39,20,16,14),L(43,26,10,9)],(q,J)=>J<.3?d:f,12),l="Head";let N=.12+.115*ii(A-.55),H=.015+x*.33+.051*rs(A),F=R(46,23);function $(q,J,re=0){let te=q*rs(H)-J*ii(H);return Th(F,[te*rs(N)-re*ii(N),q*ii(H)+J*rs(H),te*ii(N)+re*rs(N)])}a.head=R(35,14);function ne(q,J,re,te){return[...$(q,J),re,te]}M([ne(-21,2,4,3),ne(-17,2,13,13),ne(-8,2,19,19),ne(2,2,20,21),ne(11,1,16,18),ne(17,-1,11,11),ne(19,-3,6,6)],(q,J)=>J<-.45?d:J>.64?f:h,14);for(let q of[-1,1]){l="Ear"+(q<0?".R":".L");let J=2.3*ii(A+.7*q),re=$(-16,9,12*q),te=$(5,13,12*q),W=$(-3,12,20*q),se=$(-9+J,37,18*q);M([[...re,3,3],[...$(-6,13,11*q),10,8],[...$(-6+J*.45,24,15*q),7.3,5],[...$(-8+J*.86,33,17*q),3,2],[...se,.55,.55]],(ge,de)=>ge>=2?g:h,9);let Z=i.length;i.push($(5,15,9*q),$(3,16,20*q),$(-5+J*.85,32,17*q),$(2,21,15*q)),u(Z,Z+1,Z+3,16759701),u(Z+1,Z+2,Z+3,13456965),u(Z+2,Z,Z+3,16750978),l="Cheeks",M([[...$(-20,-2,21*q),.4,.4],[...$(-8,-7,15*q),6,5],[...$(3,-9,14*q),6.2,6],[...$(14,-7,9*q),4,4]],d,9),l="Eyes",w($(12.5,4,15.3*q),4.1,5.4,4.2,m,10),w($(14.5,5.5,18.3*q),1.45,1.6,1.45,16776437,7),M([[...$(7,11,15*q),.55,.55],[...$(11,10.5,14*q),1.15,1.4],[...$(14,9,12*q),.4,.45]],p,6)}return l="Muzzle",M([ne(7,-7,9,14),ne(15,-7,8,12),ne(24,-6,5.2,8),ne(28,-5,3.6,5.7)],(q,J)=>J>.64?h:d,12),w($(28.3,-3),4.3,3.9,5.8,m),w($(30.6,-1.4,2.1),1.35,.86,1.6,11908816,7),{vertices:i,faces:r,names:c,colors:o,controls:a,height:b,arc:S}}var v_=s=>Math.max(0,Math.min(1,s)),Tw=s=>s*s*(3-2*s),Tr=(s,e,t)=>Tw(v_((s-e)/(t-e))),bo=(s,e,t,n,i)=>Tr(s,e,t)-Tr(s,n,i),y_=[["root",0],["lift",0],["select",0],["height",1],["key",1],["scrub",1],["key",1],["jump",1],["orbit",0],["tail",0],["key",1],["tangent",1],["root",0],["reach",0],["scrub",0],["jump",0]],Aw=[[151,180,13],[420,536,7],[861,892,13],[1117,1191,13],[1288,1386,13]];function x_(s,e){s=(s%1440+1440)%1440;let{clicks:t,keys:n,samples:i}=e,r=i[Math.round(s)];function o(y){let[b,S]=t[y];if(s<=b)return 0;if(s>=S)return 1;let T=i[b],A=i[S],v=A[0]-T[0],x=A[1]-T[1];return v_(((r[0]-T[0])*v+(r[1]-T[1])*x)/(v*v+x*x))}let a=t.findLastIndex(([y])=>y<=s),c=bo(s,181,189,390,400)+bo(s,797,807,827,838)+bo(s,902,913,974,984),l=bo(s,184,199,393,411)+bo(s,800,819,831,851)+bo(s,906,926,977,997),u=n.reduce((y,b)=>y+([302,757,1037].includes(b)?bo(s,b-13,b-4,b+1,b+10):0),0),h=Aw.find(([y,b])=>s>=y&&s<b),f=13;s>=180&&(f=18-Math.round(5*Tr(s,190,207))),s>=302&&(f=Math.round(13-6*o(5))),s>=536&&(f=3),s>=562&&(f=3+Math.round(10*o(8))),s>=892&&(f=20),s>=902&&(f=20-Math.round(7*Tr(s,902,931))),s>=1191&&(f=15-Math.round(2*o(14))),s>=1386&&(f=15-Math.round(2*Tr(s,1395,1426))),h&&(f=(h[2]-1+Math.floor(s-h[0]))%24+1);let d=Tr(s,1398,1440),_=.76+(.095*o(1)+.105*o(3)-.075*o(11))*(1-d),g=.235+.12*(o(9)-d),m=8*(o(13)-d),p=.38+.25*(o(8)-d)+.036*Math.sin(Math.PI*2*s/1440),M=n.findLast(y=>s>=y&&s<y+10);return{f:s,frame:f,index:a,rise:_,tail:g,reach:m,orbit:p,play:!!h,focus:c,turn:l,glance:u,mouse:r,shortcut:M===void 0?"":M===302?"I":M===757?"R":M===1037?"G":"Space",pressed:r[3]>.3,bone:s>=734&&s<1006?"Tail":s>=1006&&s<1257?"Foot.L":"Root",axis:s>=733&&s<902?1:0}}var{cos:b_,sin:M_,PI:Ew,floor:S_,ceil:w_,min:Ra,max:Ca,round:xR}=Math,T_=2*Ew,Js="#1b1c2a",Eh="#252638",Ia="#333448",Rh="#4b4d63",fn="#eaeaf6",$t="#b7bed6",os="#6fc5ff",Oi="#ffb555",Ar="#ffd979",Pa="#ff7188",bi="#55edd2",Rw="#b795ff",ac=[bi,Pa,os],ws=720,A_=496;function E_(s,e){let t=document.createElement("canvas");return t.width=s,t.height=e,t}function Cw(){let s=E_(560,320),e=s.getContext("2d"),t=e.createImageData(560,320),n=t.data,i=new Float32Array(560*320),r="",o;return function(c){let l=[c.frame,c.rise,c.tail,c.reach,Math.round(c.orbit*100)].join();if(l===r)return[s,o];r=l;let u=__(c.frame,c.rise,c.tail,c.reach),h=c.orbit,f=b_(h),d=M_(h),_=-.135,g=b_(_),m=M_(_),p=1.9;function M([y,b,S]){let T=f*y-d*S,A=d*y+f*S;return[313+T*p,286-(b*g+A*m)*p,(A*g-b*m)*p]}o=Object.fromEntries(Object.entries(u.controls).map(([y,b])=>[y,M(b)])),i.fill(-1e8),n.fill(0);let w=u.vertices.map(M);for(let y=0;y<u.faces.length;y++){let b=u.faces[y],S=w[b[0]],T=w[b[1]],A=w[b[2]],v=u.colors[y],x=T[0]-S[0],R=T[1]-S[1],L=T[2]-S[2],D=A[0]-S[0],k=A[1]-S[1],z=A[2]-S[2],N=x*k-R*D;if(Math.abs(N)<.01)continue;let H=Ca(0,w_(Ra(S[0],T[0],A[0]))),F=Ra(559,S_(Ca(S[0],T[0],A[0]))),$=Ca(0,w_(Ra(S[1],T[1],A[1]))),ne=Ra(319,S_(Ca(S[1],T[1],A[1]))),q=(R*z-L*k)/N,J=(L*D-x*z)/N,re=1/Math.sqrt(1+q*q+J*J);q*=re,J*=re;let te=Ra(1,Ca(0,.35-.79*J+.34*re+.35*q)),W=Ca(0,(-J-q)*.58)*(1-re),se=(S[2]+T[2]+A[2])/3<-20&&u.names[y].endsWith(".R")?.72:1,Z=(v>>16)*(.77+.3*te)*se+34*W,ge=(v>>8&255)*(.61+.45*te)*se+29*W,de=(v&255)*(.8+.24*te)+9*(1-te)+24*W;for(let Ee=$;Ee<=ne;Ee++){let je=560*Ee+H,De=Ee-S[1];for(let I=H;I<=F;I++,je++){let _e=I-S[0],ce=(_e*k-De*D)/N,Re=(De*x-_e*R)/N;if(ce<-1e-5||Re<-1e-5||ce+Re>1.00001)continue;let le=S[2]+ce*L+Re*z;if(le<=i[je])continue;i[je]=le;let Ue=je*4;n[Ue]=Z,n[Ue+1]=ge,n[Ue+2]=de,n[Ue+3]=255}}}for(let y=1;y<319;y++)for(let b=1,S=560*y+1;b<559;b++,S++){if(i[S]<-1e7)continue;Ra(i[S-1],i[S+1],i[S-560],i[S+560])<-1e7&&(n[S*4]*=.83,n[S*4+1]*=.79,n[S*4+2]*=.84)}return e.putImageData(t,0,0),[s,o]}}function R_(s=1){let e=E_(2*ws*s,A_*s),t=e.getContext("2d",{alpha:!1}),n=Cw();t.scale(s,s);let i=(m,p,M,w,y,b=0)=>{if(t.fillStyle=y,!b){t.fillRect(m,p,M,w);return}t.beginPath(),t.roundRect(m,p,M,w,b),t.fill()},r=(m,p,M,w)=>{t.fillStyle=w,t.beginPath(),t.arc(m,p,M,0,T_),t.fill()},o=(m,p,M,w,y,b=2,S=!1,T=0)=>{t.beginPath(),t.ellipse(m,p,M,w,T,0,T_),S?(t.fillStyle=y,t.fill()):(t.strokeStyle=y,t.lineWidth=b,t.stroke())};function a(m,p,M=1.5,w=!1){t.beginPath(),t.moveTo(m[0],m[1]);for(let y=2;y<m.length;y+=2)t.lineTo(m[y],m[y+1]);t.lineJoin="round",t.lineCap="round",w?(t.closePath(),t.fillStyle=p,t.fill()):(t.strokeStyle=p,t.lineWidth=M,t.stroke())}let c=(m,p,M,w)=>a([m,p-M,m+M,p,m,p+M,m-M,p],w,1,!0),l=(m,p,M,w=fn,y=14,b=!1)=>{t.font=(b?"bold ":"")+y+"px Arial, sans-serif",t.fillStyle=w,t.fillText(M,m,p)};function u(m,p){i(0,0,ws,A_,Js),r(18,14,9,"#ff9348"),r(19,14,5,Js),r(19,14,3,os),a([5,12,16,6,11,3],Oi,3),l(35,19,"Blender",fn,15,!0),l(106,19,"Fox  /  Leap.blend",$t),l(310,19,"Layout",$t,13),i(372,3,93,26,Ia,5),l(383,20,"Animation",fn,14,!0),i(379,26,78,2,Oi),l(478,19,"Rendering",$t,13),l(567,19,"Compositing",$t,13);for(let M=0;M<3;M++)r(674+15*M,14,4,[bi,Ar,Pa][M]);if(i(0,29,ws,27,Ia),i(9,34,17,17,Rh,3),a([12,48,16,41,20,45,24,37],p?bi:Oi,2),l(34,48,m,fn,14,!0),l(165,48,"View     Select     "+(p?"Marker     Channel     Key":"Pose"),$t),p)l(565,48,"F-Curve     Keyframes",$t,13);else for(let M=0;M<4;M++){let w=460+M*23;r(w,42,8,M===2?os:Rh),o(w,42,5,5,M===2?Js:fn,1.3)}}function h(m,p,M,w=!1){let y=p,b=706-y,S=A=>y+(A-1)*b/24;i(0,M,ws,469-M,Eh),i(0,M,ws,24,Ia),l(12,M+17,w?"Timeline":"Dope Sheet",fn,14,!0),w||l(182,M+17,"Summary",$t,13);for(let A of Ah)if(i(S(A),M+25,1,443-M,Rh),l(S(A)-3,M+40,String(A),$t,12),w)c(S(A),M+52,4,A===13?Oi:fn);else for(let v=0;v<2;v++)c(S(A),M+54+v*20,A===13?5.8:4.2,A===13?Oi:v===0?fn:Rw);w||(l(15,M+58,"Armature",Oi,13),l(24,M+78,m.bone,bi,13));let T=S(m.frame);i(T-1.3,M+23,2.6,466-M,os),i(T-12,M+23,24,21,"#397abd",4),l(T-(m.frame<10?4:8),M+38,m.frame,"#fff",14,!0),i(0,470,ws,26,Ia),l(13,488,"24 fps",fn,14,!0),l(83,488,"Start   1     End   24",$t,14),m.play?(i(342,476,5,14,bi),i(351,476,5,14,bi)):a([343,476,343,490,356,483],fn,1,!0);for(let A of[-1,1]){let v=350+A*27;a([v-A*6,477,v-A*6,489,v+A*3,483],$t,1,!0),i(v+A*5,477,2,12,$t)}l(474,488,m.play?"Playback":"Frame  "+String(m.frame).padStart(2,"0"),m.play?bi:os,14,!0),l(613,488,"Fox  \xB7  Leap",$t,14)}function f(m){u("Pose Mode",!1);let p=t.createLinearGradient(0,56,0,380);p.addColorStop(0,"#38394e"),p.addColorStop(.7,"#525572"),p.addColorStop(1,"#474961"),i(0,56,558,322,p),t.save(),t.beginPath(),t.rect(0,56,558,322),t.clip();for(let S=-21;S<22;S++){let T=314+S*34,A=340+S*10;a([T-420,256,T+420,424],S===0?"#b95f72":"#676983",S===0?1.8:1),a([50,A+58,570,A-56],S===0?"#6da597":"#676983",S===0?1.8:1)}let[M,w]=n(m);if(o(298,341,132-xo(m.frame,0,m.rise,m.tail)*44,10,"#19152e63",1,!0,-.036),t.drawImage(M,0,56),!m.play){let S=(T,A)=>{let v=w[T],x=w[A];a([v[0],56+v[1],x[0],56+x[1]],"#e4fff5ae",1.55)};S("tip","brush"),S("brush","hip"),S("hip","root"),S("root","chest"),S("chest","head"),S("chest","wrist"),S("wrist","fore"),S("hip","hock"),S("hock","hind");for(let[T,[A,v]]of Object.entries(w)){let x=T==="root"||T==="tip"||T==="fore",R=T==={Root:"root",Tail:"tip","Foot.L":"fore"}[m.bone],L=R?Ar:bi;o(A,v+56,x?15:6,x?9:6,"#162b41ba",4),o(A,v+56,x?15:6,x?9:6,L,2.25),R&&(a([A,v+60,A,v+19],os,3),a([A-5,v+22,A+5,v+22,A,v+12],os,1,!0),a([A,v+56,A+36,v+56],Pa,3),a([A+31,v+51,A+31,v+61,A+41,v+56],Pa,1,!0))}o(308,341,86,17,bi,2)}t.restore(),l(46,78,"User Perspective","#f5effd",13,!0),l(46,96,"("+m.frame+")  Fox Rig   /   "+m.bone,m.play?$t:Ar,13);for(let S=0;S<6;S++){let T=66+S*32;i(5,T,30,30,S===1?"#4874b5":Eh,4),S===0?a([13,T+6,25,T+18,18,T+18,15,T+24,13,T+6],fn):S===1||S===4?(a([20,T+6,20,T+24],os,2),a([11,T+15,28,T+15],Pa,2),c(20,T+15,4,fn)):(o(20,T+15,8,8,S===2?bi:fn,1.7),r(20,T+15,2,fn))}a([518,94,518,72],os,2),a([495,104,518,94,538,101],bi,2);for(let[S,T,A,v]of[[518,72,os,"Z"],[495,104,bi,"Y"],[538,101,Pa,"X"]])r(S,T,8,A),l(S-4,T+4,v,Js,11,!0);i(560,29,160,349,Eh),i(560,29,160,27,Ia),l(572,48,"Outliner",fn,14,!0),["Collection","Fox Rig","Body","Tail","Controls","Camera"].forEach((S,T)=>{let A=T<2?566:578,v=74+T*22;T===1&&i(561,v-16,158,22,"#425f90"),c(A+6,v-4,5,T<2?Oi:bi),l(A+18,v,S,T===1?Ar:fn,13),o(704,v-5,6,3,$t,1),r(704,v-5,1.7,$t)}),i(561,203,159,27,Ia),l(571,222,"Transform",fn,14,!0),l(571,251,m.bone,Oi,14,!0);let b=[m.reach*.018,.01,xo(m.frame,0,m.rise,m.tail)];for(let S=0;S<3;S++){let T=261+26*S;i(569,T,140,23,Rh,4),l(579,T+16,"XYZ"[S],ac[[1,0,2][S]],14,!0),l(616,T+16,b[S].toFixed(3)+" m",fn,13)}return l(574,362,"Local    /    XYZ",$t,13),h(m,118,378),w}function d(m){u("Graph Editor",!0),i(0,56,152,353,Eh),i(152,56,568,353,"#303245");let p=b=>169+(b-1)*22,M=b=>382-284*b;for(let b=0;b<=24;b++)i(p(b+1),56,1,350,b%3===0?"#555770":"#393b51");for(let b=0;b<17;b++)i(152,78+b*19,568,1,b%4===0?"#54566d":"#3e4056");i(152,382,568,1,"#a55d71");for(let b of Ah)l(p(b)-5,73,b,$t,12);["Fox Rig","Action","Root  /  Z","Tail  /  X","Chest  /  Y"].forEach((b,S)=>{let T=83+29*S,A=S-2===m.axis;A&&i(0,T-20,152,28,"#405276"),S<2?c(S===0?11:21,T-5,5,Oi):r(23,T-5,5,ac[S-2]),l(S===0?22:34,T,b,S<2?Ar:A?"#fff":$t,14,A),o(136,T-5,5,3,$t,1.2)}),l(14,290,"Selected key",$t,13),l(14,318,"Frame   13",fn,15,!0),l(14,344,(m.axis?m.tail:m.rise).toFixed(3),ac[m.axis],18,!0),l(14,379,"B\xE9zier",$t,14);for(let b of[2,1,0]){let S=ac[b],T=x=>xo(x,b,m.rise,m.tail),A=b===m.axis,v=[];for(let x=0;x<=240;x++){let R=x/10+1;v.push(p(R),M(T(R)))}a(v,Js,A?6:4),a(v,S,A?3.9:2.9);for(let x of Ah){let R=p(x),L=M(T(x));if(A&&x===13&&!m.play){a([R-42,L,R+42,L],Oi,2);for(let D of[-42,42])r(R+D,L,5,Js),r(R+D,L,3.8,Oi)}c(R,L,A?7:5,Js),c(R,L,A?5.4:3.6,x===13&&A?Ar:S)}}let y=p(m.frame);i(y-1.6,56,3.2,351,os),i(y-13,56,26,22,"#367bc0",4),l(y-(m.frame<10?4:8),72,m.frame,"#fff",15,!0);for(let b=0;b<3;b++){let S=M(xo(m.frame,b,m.rise,m.tail));r(y,S,6,Js),r(y,S,4.2,ac[b])}h(m,169,407,!0)}function _(m,p,M){let w=N=>{let[H,F]=y_[N],[$,ne]=M[H==="tail"?"tip":H==="reach"?"fore":"root"],q=$,J=ne+56;return F&&(q=ws+433,J=382-284*(m.axis?m.tail:m.rise)),H==="scrub"&&(q=F?ws+169+22*(m.frame-1):118+24.5*(m.frame-1),J=F?437:410),H==="jump"&&(q=F?ws+301:412,J=F?438:410),H==="orbit"&&(q=320+180*(m.orbit-.38),J=228),[q,J]},y=m.index,b=(y+1)%16,S=w(y<0?15:y),T=w(b),A=y<0?p.clicks[15][1]-1440:p.clicks[y][1],v=b===0?y===15?1440+p.clicks[0][0]:p.clicks[0][0]:p.clicks[b][0],x=p.samples[v%1440],R=p.samples[(A+1440)%1440],L=Tr(m.f,A,v),D=m.mouse,k=N=>m.f<=A?0:(D[N]-(R[N]+(x[N]-R[N])*L))*1.2;return S.map((N,H)=>N+(T[H]-N)*L+k(H))}function g(m,p){let M=x_(m,p),w=f(M);t.save(),t.translate(ws,0),d(M),t.restore();let[y,b]=_(M,p,w);M.shortcut&&(i(46,325,86,35,"#17192ae8",7),l(58,349,M.shortcut,Ar,19,!0)),M.pressed&&o(y,b,15,15,Oi,3);let S=[y,b,y+2,b+24,y+8,b+18,y+14,b+28,y+19,b+25,y+13,b+15,y+22,b+14,y,b];return a(S,Js,4),a(S,M.pressed?Ar:"#fff",1,!0),M}return{canvas:e,paint:g}}var La,Ch,C_=s=>s*s*(3-2*s),Ud=new Float32Array(4);function I_(s){La=JSON.parse(new TextDecoder().decode(s)),Ch=La.samples.length-1}function Iw(s){let e=Math.min(Ch,Math.max(0,s*Ch)),t=Math.min(Ch-1,Math.floor(e)),n=La.samples[t],i=La.samples[t+1],r=e-t,[o,a,c,l,u,h]=n.map((f,d)=>f+(i[d]-f)*r);return{x:o,z:a,yaw:c,click:l,key:u,left:h,speed:Math.min(1,Math.hypot(i[0]-n[0],i[1]-n[1])*1.15)}}function Mo(s,e,t,n){let i=n===0?Math.floor(t*120)/120:n===1?C_(t):n===2?t*.9+.1*C_(t):t,r=Iw(i);s.userData.seconds=i*60,s.userData.pointer=r,s.userData.stroke=r.speed,s.userData.left=1-r.left,s.userData.flex(i)}var Pw=["Props","Floor","Desk","Wool","Wall","Wood","Cloth","Skin","Hair","Outside"],Lw=`
 uniform float part;
 varying vec2 displayUV;
 void main(){
  vec3 p=position*270.;
  float a=part==68.?0.198967535:0.174532925;
  displayUV=vec2(p.x/191.+.5,((p.y-86.)*cos(a)-p.z*sin(a)+64.)/132.);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,Dw=`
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
 }`,Uw=`
 uniform float part;
 ${l_}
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
 }`,Ih=`uniform float restHand;
 vec3 tabletPass(vec3 p,vec3 vLocal,vec3 lit){
    vec3 loc=(nibSpace*vec4(p/270.,1.)).xyz*270.;
    vec2 r=loc.xz;
    float mouse=.26*bell(r,vec2(2.,0.),vec2(19.,11.))+.56*(1.-smoothstep(.77,1.14,length(r/vec2(21.,11.))));
    float wrist=.28*bell(r,vec2(26.,0.),vec2(23.,15.));
    float l=restHand*(.34*bell(p.xz,vec2(526.,610.),vec2(27.,22.))+.31*bell(p.xz,vec2(510.,607.),vec2(11.,13.)));
    return lit*(1.-min(.78,mouse+wrist+l));
 }`,Nw=`
 uniform float baking,catAge;
 uniform vec4 climate;
 ${rc}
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
 ${Ih}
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
    float disc=1.-smoothstep(19.2,21.,d-3.*dawn+2.*midnight);
    tint+=mix(vec3(.18,.193,.31),vec3(.28,.225,.04),day)*halo(delta/61.)*(1.-cloud);
    vec2 q=pane/vec2(34.,22.);vec2 xy=fract(q)-.5;
    float star=smoothstep(.70,1.,grain(floor(q)))*(1.-smoothstep(.005,.047,length(xy)));
    tint+=vec3(.93,.80,.52)*star*(1.-day);
    vec2 st=pane/vec2(24.,17.);
    vec2 uv=fract(st)-vec2(.23+.53*grain(floor(st)),.22+.56*grain(floor(st)+15.));
    float size=grain(floor(st)+3.);
    float sparkle=1.-smoothstep(.012,.036+.05*size,length(uv*vec2(1.09,1.)));
    sparkle+=.56*max(0.,1.-length(uv*vec2(6.,43.)))+.76*max(0.,1.-length(uv*vec2(37.,5.)));
    tint+=midnight*vec3(.87,.86,1.)*sparkle*smoothstep(.35,.8,size);
    tint=mix(tint,mix(vec3(1.,.95,.71),vec3(.899,.946,1.),midnight),disc*(1.-cloud));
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
   return tint*(1.-dawn-clear-midnight-cloud)+dawn*dawnTint+clear*dayTint+midnight*nightTint+wet*storm+snow*frost;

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
  gl_FragColor=vec4(clamp(sky,0.,1.),1.);
  #else
  vec2 field=vB;
  vec3 base=vColor;
  bool floorboard=kind==1.,desk=kind==2.&&p.y>249.,rug=kind==3.,wall=kind==4.;
  bool wood=kind==5.||kind==2.||floorboard;
  bool hair=kind==8.,skin=kind==7.,fabric=kind==6.;
  bool plant=part==38.||part==43.;
  bool cat=part==93.||part==94.;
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
  if(cat){
   occl=.87+.13*field.x;strength=.83+.18*key;direct=.13*top;
   if(part==93.&&abs(vLocal.x+15.)<51.&&base.g<.51&&base.r>.74&&vLocal.y>12.){
     float u=vLocal.x-.007*(vLocal.y-56.)*(vLocal.y-56.);
     float marks=1.-smoothstep(3.2,4.4,abs(mod(u+9.,19.)-9.5));
     base=mix(base,vec3(.52,.245,.173),marks*smoothstep(22.,45.,vLocal.y)*step(u,-4.));
   }
  }
  if(part==85.||part==86.){
   occl=(.79+.18*field.x)*(1.-.34*pool(st,vec2(280.,1122.),vec2(100.,77.))*(1.-smoothstep(146.,190.,p.y)));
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
  if(part==93.){
   if(base.r>.67&&vLocal.x>17.&&base.g<.6&&vLocal.y>42.){
    vec2 loc=vLocal.xy-vec2(44.,57.);
    float brow=(1.-smoothstep(1.7,3.8,abs(loc.x-.26*loc.y)))*(1.-smoothstep(10.,15.,-loc.y));
    brow+=.85*(1.-smoothstep(1.4,3.8,abs(abs(loc.x-.2*loc.y)-10.)))*(1.-smoothstep(7.,12.,-loc.y));
    lit*=1.-.225*brow*smoothstep(18.,28.,vLocal.z);
   }
   if(catAge>=0.&&vLocal.z>21.&&base.r>.61&&base.g<.69&&vLocal.y>30.){
    float a=catAge;
    float open=(smoothstep(.46,1.08,a)-smoothstep(2.77,3.85,a))*(1.-.88*(smoothstep(1.97,2.12,a)-smoothstep(2.19,2.45,a)));
    vec2 pEye=vec2(vLocal.x-44.,vLocal.y-35.85);
    pEye.x-=sign(pEye.x)*12.;
    float d=length(vec2(pEye.x,pEye.y/(.1+open*.95)));
    float rim=(1.-smoothstep(4.82,5.51,d))*smoothstep(.09,.4,open);
    vec3 iris=mix(vec3(.151,.057,.076),vec3(.85,.54,.22),(.44-.084*pEye.y)*(1.-smoothstep(3.2,4.99,d)));
    iris=mix(iris,vec3(.112,.047,.079),1.-smoothstep(2.3,2.91,length((pEye-vec2(-.37,.35))*vec2(1.35,.67))));
    iris=mix(iris,vec3(1.,.945,.755),1.-smoothstep(.83,1.27,length(pEye-vec2(-1.43,1.93))));
    iris+=.36*(1.-smoothstep(.42,.81,length(pEye-vec2(1.32,-1.27))));
    lit=mix(lit,iris*mix(.79,1.,day),rim);
   }
   float glowNose=smoothstep(33.,42.,vLocal.z)*(1.-smoothstep(2.,11.,abs(vLocal.y-27.)));
   lit+=vec3(.047,.016,.009)*glowNose;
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
    float contact=smoothstep(.015,.63,vis.r);
    float darkness=vis.r*(wall?.28:.19)+contact*(desk?.28:.16);
    lit=mix(lit,lit*vec3(.50,.40,.65)+vec3(.019,.011,.036),darkness);
    // Warm direct light and cool reflected skylight share the same casement shadow.
    float litPane=vis.g*.86+vis.a*.14;
    if(floorboard||rug||cushion||desk||shelfTop){
     float occluded=(1.-litPane)*twilight;
     lit*=1.-occluded*mix(vec3(.095,.052,.045),vec3(.14,.12,.064),day);
     vec3 toSun=vec3(.39,.212,.068)+.12*base;
     vec3 toSky=vec3(.061,.108,.216)+vec3(.019,.057,.086)*base;
     float received=litPane*(.56+.44*top)*(1.-vis.r*.83);
     lit+=received*(toSun*lastSun+toSky*indigo)*(rug?.79:cushion?1.12:.9);
     lit+=(vis.a-vis.g)*vec3(.041,.015,.006)*lastSun;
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
    if((desk||part==87.||part==71.)&&facing<.58)lit+=vec3(.058,.024,.009)*top;
  }
  if(rug||fabric||cushion||part==85.||part==32.){
    vec2 cloth=(top>.5?vLocal.xz:vec2(vLocal.x+.22*vLocal.z,vLocal.y));
    float allow=1.-smoothstep(.8,2.1,max(fwidth(cloth.x),fwidth(cloth.y)));
    float yarn=.5*sin(2.5*cloth.x+.21*cloth.y)+.5*sin(2.9*cloth.y-.21*cloth.x);
    lit+=vec3(.021,.017,.023)*allow*yarn;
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
  if(cat){
    float ruffle=.82+.18*cos(.21*vLocal.x+.43*vLocal.y);
    lit+=ruffle*edge*vec3(.183,.088,.051)*(.62*day+.38*lamp);
    lit*=1.-.20*(1.-smoothstep(132.,166.,p.y));
    lit+=vec3(.087,.043,.012)*lamp*sat(sk);
  }
  if(part==50.){
    vec3 upLamp=normalize(vec3(180.,434.,739.)-p);
    float gleam=pow(sat(dot(normalize(view+upLamp),n)),32.);
    lit+=lamp*vec3(.365,.225,.124)*gleam;
    float y=vLocal.y,r=length(vLocal.xz);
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

  if(baking<.5)lit=windowLight(lit,p,day,lamp,wet);
  lit+=hovered*vec3(.16,.119,.052);
  lit+=(grain(floor(p.xy*.91+vec2(.37,.99)*p.z))-.5)*.008;
  gl_FragColor=vec4(clamp(lit,0.,1.),tablet<0.?.5:1.);
  #endif
 }`;function P_(s,e,t){let n=0;function i(x){let R=new br(new Uint8Array(s,n,x*x*2),x,x,Yl);return n+=x*x*2,R.minFilter=R.magFilter=gn,R.needsUpdate=!0,{value:R}}let r={value:new ot(1,1,1,0)},o={value:0},a={climate:{value:new ot(0,0,0,0)},switches:r,mode:o,floorAO:i(768),deskAO:i(512),rugAO:i(448)},c=new br(new Uint8Array(s,n,1024*1024*4),1024,1024,Hn);c.magFilter=c.minFilter=gn,c.needsUpdate=!0,a.illum={value:c},Object.assign(a,{pointer:{value:new ot},catAge:{value:-1},drawingSeconds:{value:0},seconds:{value:0},baking:{value:0},paths:{value:Ud},advance:{value:new Float32Array(Ud.length)},restHand:{value:1},nibSpace:{value:new Fe},lift:{value:0},stroke:{value:0}});let l=new Map;a.monitors={value:null};function u(x,R=!1){a.seconds.value=x.userData.ambient??x.userData.seconds??0,a.drawingSeconds.value=x.userData.seconds||0;let L=Math.round(a.drawingSeconds.value*24)%1440;if(R&&(L-=L%2),!l.has(R)){let z=R_(R?.5:1),N=new Dl(z.canvas);l.set(R,{desk:z,texture:N,frame:-1})}let D=l.get(R);D.frame!==L&&(D.desk.paint(L,La),D.texture.needsUpdate=!0,D.frame=L),a.monitors.value=D.texture,a.catAge.value=x.userData.catAge??-1;let k=x.userData.pointer;a.pointer.value.set(k.x-525,k.z-520,k.click,k.key),a.stroke.value=k.click,a.restHand.value=x.userData.left,a.nibSpace.value.makeRotationY(k.yaw*Math.PI/180).setPosition(k.x/270,252/270,k.z/270).invert(),a.lift.value=k.key}function h(x){return x.userData.hit="16",x.material=new It({side:Vt,uniforms:{...a,hovered:{value:0},tablet:{value:1}},vertexShader:`attribute vec3 color;varying vec3 rgb,P,N;
    void main(){rgb=1.055*pow(max(color,vec3(.00001)),vec3(1./2.4))-.055;P=position*270.;N=normal;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float tablet,baking,hovered;uniform vec4 switches,climate;uniform mat4 nibSpace;
    varying vec3 rgb,P,N;
    float sat(float a){return clamp(a,0.,1.);}
    float bell(vec2 p,vec2 c,vec2 w){vec2 d=(p-c)/w;return exp(-dot(d,d));}
    ${rc}
    ${Ih}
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
    }`}),x}let f=[],d=[],_=Uint8Array.from({length:256},(x,R)=>Math.round(255*(1.055*Math.pow(Math.max(R/255,.001),1/2.4)-.055)));function g(){for(let{arr:x}of f)x.needsUpdate=!0}function m(x,R){let L=x.material,D=L.emissive.clone().multiplyScalar(L.emissiveIntensity),k=R==="A"?1:R==="G"?2:0,z=Pw.indexOf(x.userData.surface),N=Number(x.name.split("_")[1]);x.userData.living=a_.includes(N),x.userData.living&&(x.frustumCulled=!1);let H=x.geometry.attributes.color.array;for(let J=0;J<H.length;J+=4)H[J]=_[H[J]],H[J+1]=_[H[J+1]],H[J+2]=_[H[J+2]];x.material=new It({vertexShader:Uw,fragmentShader:Nw,defines:z===9?{LANDSCAPE:1}:{},vertexColors:!0,side:Vt,uniforms:{...a,part:{value:N},tablet:{value:0},emission:{value:D},channel:{value:k},kind:{value:z},hovered:{value:0}}}),(N===63||N===68)&&(x.material.vertexShader=Lw,x.material.fragmentShader=Dw);let F=x.geometry,[$,ne]=x.userData.coarse||[],q=ne?new ft(new Uint16Array(e,$*2,ne),1):null;if(f.push({o:x,geo:F,kind:z,hi:F.index,coarse:q,arr:x.material,cache:[]}),R==="G"&&L.name==="Glow"){let J=F.attributes.position,re=new Map;for(let te=0;te<J.count;te++){let W=new U().fromBufferAttribute(J,te).applyMatrix4(x.matrixWorld).multiplyScalar(270),se=Math.round((W.x-110)/32);re.has(se)||re.set(se,new wn),re.get(se).expandByPoint(W)}M(x,[...re.values()].map(te=>te.getCenter(new U)),.383,k)}R==="A"&&L.name==="Lamp"&&M(x,[new U(185,426,765)],1.06,k)}let p=new xi(1,1);function M(x,R,L,D){let k=new It({blending:Wl,depthWrite:!1,transparent:!0,vertexShader:`varying vec2 vUV;
    void main(){vUV=2.*uv-1.;vec4 p=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy*${L};p.z+=.044;gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec2 vUV;
    void main(){float a=pow(max(1.-length(vUV),0.),3.1);gl_FragColor=vec4(1.,.421,.11,a*.52);}`}),z=new ro(p,k,R.length);R.forEach((N,H)=>z.setMatrixAt(H,new Fe().setPosition(x.worldToLocal(N.divideScalar(270))))),z.frustumCulled=!1,d.push({spr:z,channel:D}),x.add(z)}let w=new Uint8Array(t),y=-1,b=!1,S=0;function T(x){if(x===y)return;if(!S&&(f.sort((L,D)=>+L.o.name.split("_")[1]-D.o.name.split("_")[1]),S=Math.ceil(f.reduce((L,D)=>L+D.hi.count/3,0)/8),S*6!==w.length))throw Error("visibility size");y=x;let R=(x===7?5:x)*S*8;for(let L of f){let D=x===6&&L.coarse||L.hi,k=D;if(x>=0&&x<5||x===7){if(!L.cache[x]){let H=D.array,F=new Uint16Array(H.length),$=0;for(let ne=0,q=R;ne<H.length;ne+=3,q++)w[q>>3]&1<<(q&7)&&(F[$++]=H[ne],F[$++]=H[ne+1],F[$++]=H[ne+2]);L.cache[x]=$===H.length?D:new ft(F.slice(0,$),1)}R+=D.count/3,k=L.cache[x]}let z=Number(L.o.name.split("_")[1]),N=z<=4||z===9||z===36||z===38||z===43||z===48||z===49||z>=61&&z<=69;L.geo.setIndex(L.o.userData.living||N?L.hi:k)}}function A(x,R,L,D){r.value.set(+x,+R,+L,+D);for(let{spr:k,channel:z}of d)k.visible=z===1?R:L}function v(x,R=!1){o.value=x;for(let{o:L,geo:D,arr:k}of f)if(D.clearGroups(),L.material=k,R){for(let[z,N]of L.userData.ranges)D.addGroup(z,N,0);L.material=[k]}b=R}return{workstation:h,climate:a.climate,switches:r,set:m,update:A,trace:u,clock:a.seconds,choose:T,debug:v,resetPrograms:g,info:()=>({lift:a.lift.value,active:y,coarseOn:y===6,split:b,switches:r.value.toArray(),glows:d.reduce((x,R)=>x+(R.spr.visible?R.spr.count:0),0)})}}function L_(s,e,t,n){let i=s.getContext(),r=new Je,o=n.filter(S=>S.material?.uniforms?.tablet?.value===1),a=o[0].material.uniforms,c=new Fe,l=new Fe,u=new Mt(new xi(2,2),new It({uniforms:{evening:{value:null},blend:{value:0},zoom:{value:1},climate:a.climate,seconds:a.seconds,switches:a.switches,rgb:{value:null},z:{value:null},screenInv:{value:c},displayInv:{value:l},nibSpace:a.nibSpace,lift:a.lift,stroke:a.stroke,paths:a.paths,advance:a.advance,restHand:a.restHand,repaint:{value:!1}},depthFunc:_a,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D rgb,z,evening; uniform float zoom,blend;
  uniform mat4 screenInv,displayInv,nibSpace;
  uniform float lift,stroke;
  uniform bool repaint;
  float sat(float a){return clamp(a,0.,1.);}
  float bell(vec2 p,vec2 c,vec2 w){vec2 d=(p-c)/w;return exp(-dot(d,d));}
  uniform vec4 switches,climate;
  ${rc}
  ${Ih}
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
  }`}));u.frustumCulled=!1,u.renderOrder=-9999,u.layers.set(2),e.add(u);let h,f,d="",_="",g=[],m=!1,p=!1,M=0,w=n.map(S=>{if(S.userData.living)return[S,"life"];let T=[];for(let A=S;A;A=A.parent)T.push(A.userData.name||A.name);return[S,S.userData.performer?"actor":T.includes("HeadTurn")?"face":(T.includes("Pen display")||T.includes("DrawingHand")||T.includes("Sleeve.R"))&&!T.includes("RestingHand")?"pen":T.includes("EarR")?"ear":""]});function y(){_="",d="",m=!1,t.layers.set(0);for(let S of g)S.layers.set(0);g=[],f&&(f.dispose(),f=null,u.material.uniforms.evening.value=null),h&&(h.dispose(),h=null,u.material.uniforms.rgb.value=u.material.uniforms.z.value=null)}function b(S,T,A,v=t,x=1,R=null){m=!1,s.getDrawingBufferSize(r);let L=r.x,D=r.y;if(!S||p||L*D>26e5||!L||!D){h&&y(),s.render(e,t);return}u.material.uniforms.zoom.value=x;let k=a.switches.value.x,z=[S,R!==null,L,D,...v.matrixWorld.elements,...v.projectionMatrix.elements,...T].join("/");if(_!==z){h&&y(),_=z,d=S;let N=S==="pen"||S==="stroke";u.material.uniforms.repaint.value=N;for(let[H,F]of w)!o.includes(H)&&F&&(F==="life"||F==="actor"&&S!=="fx"||S===F||S==="stroke"&&F==="pen"||S==="pen"&&F==="face")&&g.push(H);for(let H of A)H&&g.push(H);for(let H of g)H.layers.set(2);h=new Pn(L,D,{samples:Math.min(4,i.getParameter(i.MAX_SAMPLES)),depthTexture:new Hs(L,D,Ui)});try{if(s.setRenderTarget(h),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE)throw Error("MSAA");if(a.baking.value=1,c.multiplyMatrices(v.matrixWorld,v.projectionMatrixInverse),N){l.copy(o[0].matrixWorld).invert();for(let H of o)H.material.uniforms.tablet.value=-1}R!==null&&(a.switches.value.x=1),s.render(e,v),u.material.uniforms.rgb.value=h.texture,u.material.uniforms.z.value=h.depthTexture}catch{p=!0}finally{a.switches.value.x=k,a.baking.value=0,s.setRenderTarget(null);for(let H of o)H.material.uniforms.tablet.value=1}if(p){y(),s.render(e,t);return}}else(!R||f)&&(m=!0,M++);if(R>0&&!f){f=new Pn(L,D,{samples:h.samples});try{if(s.setRenderTarget(f),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE)throw Error("dusk");a.baking.value=1,a.switches.value.x=0;for(let N of o)N.material.uniforms.tablet.value=-1;s.render(e,v),u.material.uniforms.evening.value=f.texture}catch{p=!0}finally{a.baking.value=0,a.switches.value.x=k,s.setRenderTarget(null);for(let N of o)N.material.uniforms.tablet.value=1}if(p){y(),s.render(e,t);return}}u.material.uniforms.blend.value=R||0,t.layers.set(2),s.render(e,t),t.layers.set(0)}return{render:b,reset:y,info:()=>({hit:m,reuse:M,failed:p,dual:!!f,cache:!!h,live:g.length,mode:d})}}function D_(){let s=[],e=[],t,n,i=null,r=[],o,a,c,l=[],u=[],h=[],f=()=>performance.now(),d=b=>Math.round(b*100)/100,_=b=>d(b-o);function g(b){if(!i||r.length>=48e3||b.target.closest?.("#meterStop")||b.type==="pointermove"&&!b.buttons)return;let S=f(),T=b.timeStamp,A={type:b.type,trusted:b.isTrusted,input:T<=S&&T>=0?_(T):null,handler:_(S)};r.push(A),l.push(A)}for(let b of["click","pointerdown","pointermove","pointerup","wheel","keydown"])window.addEventListener(b,g,!0);document.addEventListener("visibilitychange",b=>{i&&u.push({t:_(f()),trusted:b?.isTrusted,hidden:document.hidden})});function m(b){let S=f();if(a??(a=d(S)),!i)return;let T=JSON.stringify([b.pose,b.face,b.hand,b.ear,b.light,b.fairy,b.night,b.hover,b.buffer,b.rain,b.steam]),A=n===void 0?null:T!==n||b.rain||b.steam;n=T;let v={...b,changed:A,commands:_(b.commands),begin:_(b.begin),t:_(S),signal:null,display:null};for(let x of l)x.frame=b.id,x.commandsMs=d(v.commands-x.handler),x.submitMs=d(v.t-x.handler);return l=[],i.push(v),i.length>=24e3&&y(),x=>{v.signal=_(x)}}let p=document.createElement("button");p.id="meterStop",p.hidden=!0,document.body.append(p),p.onclick=y;function M(b){s=[],e=[],n=void 0,r=[],i=[],l=[],u=[],h=[],o=f(),p.hidden=!1,window.PerformanceObserver?.supportedEntryTypes?.includes("event")&&(t=new PerformanceObserver(S=>{for(let T of S.getEntries())i&&T.startTime>=o&&e.length<12e3&&e.push({name:T.name,input:_(T.startTime),handler:_(T.processingStart),end:_(T.processingEnd),duration:T.duration,interaction:T.interactionId})}),t.observe({type:"event",durationThreshold:16})),p.textContent=b?"\u25CF \u0421\u0442\u043E\u043F \xB7 \u0421\u043A\u0430\u0447\u0430\u0442\u044C JSON":"\u25CF Stop \xB7 Save JSON"}function w(b){return b=b.filter(Number.isFinite).map(d).sort((S,T)=>S-T),{n:b.length,medianMs:b.length?d((b[b.length-1>>1]+b[b.length>>1])/2):null,p95Ms:b[Math.ceil(.95*b.length)-1]??null,maxMs:b.at(-1)??null}}function y(){if(!i)return;p.hidden=!0;let b=i.slice(1).flatMap((v,x)=>v.motion&&i[x].motion&&!u.some(R=>R.t>=i[x].t&&R.t<=v.t)?[v.t-i[x].t]:[]);for(let v of h){let x=i.find(R=>R.begin>=v.goal&&R.full);x&&x.flight===v.flight&&(v.frame=x.id,v.fullSubmit=d(x.t-v.goal),v.fullSignal=x.signal==null?null:d(x.signal-v.goal))}t?.disconnect();let S=new Map(i.map(v=>[v.id,v]));for(let v of r){let x=S.get(v.frame);x?.changed&&x.signal!=null&&!u.some(R=>R.t>=v.handler&&R.t<=x.signal)&&(v.changedSignal=d(x.signal-v.handler))}for(let v of h){let x=i.findIndex(R=>R.flight===v.flight&&R.begin>=v.goal);if(!(x<0))for(let R of["lodFull","dprFull"]){let L=i.slice(x).find(D=>D[R]);L?.flight===v.flight&&L.signal!=null&&(v[R]=d(L.signal-v.goal))}}let T={version:"Amber-030",life:s,paint:e,combined:i.reduce((v,x)=>v+x.combined,0),changedSignal:w(r.map(v=>v.changedSignal)),inputToCommands:w(r.map(v=>v.commandsMs)),stateAgeAtFence:w(i.filter(v=>v.signal!==null).map(v=>v.signal-v.begin)),viewport:[innerWidth,innerHeight],dpr:devicePixelRatio,readyMs:c,firstSubmitMs:a,durationMs:_(f()),motion:w(b),inputToNextSubmit:w(r.map(v=>v.submitMs)),dispatch:w(r.filter(v=>v.input!==null).map(v=>v.handler-v.input)),prepare:w(i.map(v=>v.prep)),selectIndices:w(i.map(v=>v.prepareLOD)),resize:w(i.map(v=>v.prepareSize)),commandsToSubmit:w(i.map(v=>v.t-v.commands)),submission:w(i.map(v=>v.t-v.begin)),gpuObserved:w(i.filter(v=>v.signal!=null).map(v=>v.signal-v.t)),fullRecovery:w(h.map(v=>v.fullSignal)),estimatedMissed60Hz:b.reduce((v,x)=>v+Math.max(0,Math.round(x*.06)-1),0),note:"ms. DOM timestamp, capture, CPU start/end, first fence observation. changed = render state, not pixel proof. paint = Event Timing, not canvas display. Physical input and display unknown. Null = unavailable or pending at stop.",frames:i,events:r,hidden:u,rest:h};i=null,l=[];let A=document.createElement("a");A.download="Madinas-Room-v0.31-"+Date.now()+".json",A.href=URL.createObjectURL(new Blob([JSON.stringify(T,null,2)],{type:"application/json"})),A.click(),setTimeout(()=>URL.revokeObjectURL(A.href),3e4)}return{lifecycle:b=>{i&&s.push({type:b,t:_(f())})},submit:m,begin:M,loaded:()=>c=d(f()),active:()=>!!i,settle:b=>{i&&h.push({flight:b,goal:_(f())})}}}var kw=`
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
 #include <skinbase_vertex>
 #include <skinnormal_vertex>
 #include <begin_vertex>
 #ifdef LOCAL_SHAPES
  transformed+=change0.xyz*morphTargetInfluences[int(change0.w)];
  transformed+=change1.xyz*morphTargetInfluences[int(change1.w)];
  transformed+=change2.xyz*morphTargetInfluences[int(change2.w)];
 #else
  #include <morphtarget_vertex>
 #endif
 #include <skinning_vertex>
 N=normalize(mat3(modelMatrix)*objectNormal);
 P=(modelMatrix*vec4(transformed,1.)).xyz*270.;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(transformed,1.);
}`,Fw=`
#ifdef OCULAR
varying vec3 tint;
#endif

varying vec3 N,P,original;
varying vec2 V;
uniform sampler2D skin;
uniform vec3 tool,penBase,penAxis;
uniform vec3 pads[5];
uniform vec4 switches,climate;
uniform float hovered,detail;
float sat(float v){return clamp(v,0.,1.);}
vec3 srgb(vec3 x){return 1.055*pow(max(x,vec3(.00001)),vec3(1./2.4))-.055;}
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
 // The eyebrow-to-lid fold follows the authored head, independently of
 // the mobile lids. Soften the small leftover highlights from the old lashes.
 if(detail==1.&&original.y>861.&&original.y<881.&&original.z>40.){
  float x=original.x<0.?-original.x+4.5:original.x;
  vec2 spot=(vec2(x,original.y)-vec2(33.,873.7))/vec2(7.5,4.35);
  float mask=(1.-smoothstep(.42,1.3,length(spot)))*smoothstep(42.,48.,original.z)*(1.-smoothstep(61.,65.,original.z));
  vec3 skinAtFold=mix(vec3(.79,.43,.48),vec3(.93,.489,.342),day);
  rgb=mix(rgb,skinAtFold,.91*mask);
 }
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
 if(detail==1.){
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
 gl_FragColor=vec4(clamp(rgb,0.,1.),1.);
}`;function U_(s,e){let t=s.array,n=new Uint32Array(e+1),i=new t.constructor(t.length);for(let r=0;r<t.length;r+=3)n[1+Math.min(t[r],t[r+1],t[r+2])]+=3;for(let r=1;r<=e;r++)n[r]+=n[r-1];for(let r=0;r<t.length;r+=3){let o=t[r],a=t[r+1],c=t[r+2],l=Math.min(o,a,c),u=n[l];i[u]=o,i[u+1]=a,i[u+2]=c,n[l]+=3}return new ft(i,1)}function Ow(s){let e=s.morphAttributes.position;if(!s.morphTargetsRelative||!e?.length||e.length>8||s.morphAttributes.normal)return!1;let t=s.attributes.position.count,n=Array.from({length:3},()=>new Float32Array(4*t));for(let i=0;i<t;i++){let r=0;for(let o=0;o<e.length;o++){let a=e[o],c=a.getX(i),l=a.getY(i),u=a.getZ(i);if(c===0&&l===0&&u===0)continue;if(r===3)return!1;let h=n[r++],f=i*4;h[f]=c,h[f+1]=l,h[f+2]=u,h[f+3]=o}}return n.forEach((i,r)=>s.setAttribute("change"+r,new ft(i,4))),!0}function N_(s,e,t,n,i=0){let r=s.scene;r.position.set(632/270,0,623/270),e.add(r);let o=new Hl(r),a=s.animations[0],c=o.clipAction(a);if(!a||a.duration<59.99)throw Error("Missing animation take");c.play(),o.update(0);let l=new U,u=new U,h=Array.from({length:5},()=>new U),f=[];r.traverse(te=>{if(!te.isSkinnedMesh)return;let W=te.material.map;W&&(W.anisotropy=4),te.frustumCulled=!1,te.userData.hit="I",te.userData.performer=!0;let se=new U(.22,.2,.34),Z=te.name==="Eyes",ge=te.name==="Lids",de=te.name==="Mouse",Ee=Z||ge||de;te.material=new It({defines:Ee?{OCULAR:1}:{},side:Ee?Vt:vi,vertexShader:kw,fragmentShader:Fw,uniforms:{penBase:{value:l},penAxis:{value:u},pads:{value:h},skin:{value:W},detail:{value:de?3:Z?2:ge?1.25:+!!W},switches:t.switches,climate:t.climate,hovered:{value:0},tool:{value:se}}}),Ow(te.geometry)&&(te.material.defines.LOCAL_SHAPES=1);let je=te.skeleton,De=je.bones.length;De*4+64<=i&&(je.boneTexture||je.computeBoneTexture(),te.material.defines.PALETTE_SIZE=De,te.material.uniforms.palette={value:je.boneMatrices.subarray(0,De*16)}),f.push(te)});let d=f.find(te=>te.morphTargetInfluences?.length===6),_=d.geometry.index,g=new ft(new Uint16Array(n),1),m=d.geometry.attributes.position.count,p=U_(_,m),M=U_(g,m),w=!0;function y(te){d.geometry.setIndex(w?te?M:p:te?g:_)}let b=te=>{w=te},S=r.getObjectByName("Head"),T=S.quaternion.clone(),A=new vt,v=new U,x=r.getObjectByName("MouseRoot"),R=["Thumb","Index","Middle","Ring","Little"].map(te=>r.getObjectByName(te+"03R")),L=sc.map(te=>r.getObjectByName(te)),D=f.find(te=>te.morphTargetInfluences?.length===6).morphTargetInfluences,k=f.find(te=>te.name==="Lids").morphTargetInfluences,z=new U,N=new vt,H=new vt,F=L.map(te=>({p:te.position.clone(),q:te.quaternion.clone()})),$=Object.fromEntries(sc.map(te=>[te,{p:new U,q:new vt}])),ne=!1,q=[],J=[];function re(te,W=0,se){ne&&(L.forEach((Z,ge)=>{Z.position.copy(F[ge].p),Z.quaternion.copy(F[ge].q)}),q.forEach((Z,ge)=>D[ge]=Z),J.forEach((Z,ge)=>k[ge]=Z),ne=!1),S.quaternion.copy(T),o.setTime(te*a.duration),T.copy(S.quaternion),W&&S.quaternion.multiply(A.setFromEuler(new Bn(0,W*.42,-W*.23))),r.updateMatrixWorld(!0),se&&se.age>se.wait&&(ne=!0,q=D.slice(),J=k.slice(),L.forEach((Z,ge)=>{F[ge].p.copy(Z.position),F[ge].q.copy(Z.quaternion);let de=$[sc[ge]];de.p.setFromMatrixPosition(Z.matrixWorld).multiplyScalar(270),de.q.setFromRotationMatrix(Z.matrixWorld).normalize()}),s_($,D,k,se),L.forEach((Z,ge)=>{let de=$[sc[ge]];Z.position.copy(Z.parent.worldToLocal(z.copy(de.p).divideScalar(270))),Z.quaternion.copy(Z.parent.getWorldQuaternion(H).invert().multiply(de.q)),Z.updateWorldMatrix(!1,!1)}),r.updateMatrixWorld(!0)),l.setFromMatrixPosition(x.matrixWorld).multiplyScalar(270),u.set(1,0,0).transformDirection(x.matrixWorld);for(let Z=0;Z<5;Z++){let ge=R[Z];h[Z].set(0,(Z<3?3.63:2.72)/270,0).applyMatrix4(ge.matrixWorld).multiplyScalar(270)}}return re(0),{sort:b,local:!!d.material.defines.LOCAL_SHAPES,uniformRig:!!d.material.uniforms.palette,overview:y,update:re,parts:f,hero:r,tip:x,clip:a,check:()=>({face:D.slice(),lid:k.slice(),bones:L.map(te=>te.getWorldPosition(z).multiplyScalar(270).toArray().concat(te.getWorldQuaternion(N).toArray()))}),spot:()=>x.getWorldPosition(v).multiplyScalar(270).toArray()}}function k_(s,e,t){let n=0,i=0;e.userData.flex=r=>{n=r,s.update(r,i,e.userData.reaction)},t.userData.greet=()=>{let r=t.rotation.y-t.userData.r0.y;Math.abs(r-i)>1e-5&&(i=r,s.update(n,i,e.userData.reaction))}}function F_(s){let e=new DataView(s),t=e.getUint32(0,!0),n=4+12*t,i=new Uint8Array(s,n),r=i.slice();for(let o=0;o<t;o++){let a=4+o*12,c=e.getUint32(a,!0),l=e.getUint32(a+4,!0),u=e.getUint32(a+8,!0),h=u&255;if(!h||c+l>r.length||l%h)throw Error("Asset format");let f=c;for(let d=0;d<h;d++){let _=0;for(let g=c+d;g<c+l;g+=h){let m=i[f++];_=u&512?_^m:u&256?_+m&255:m,r[g]=_}}}return r.buffer}function Nd(s,e){if(e===od)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Sa||e===Ql){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Sa)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var cc=class extends xs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Hd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new ep(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new tp(t)}),this.register(function(t){return new np(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=qs.extractUrlBase(e);o=qs.resolveURL(l,this.path)}else o=qs.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new ma(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===H_){try{o[it.KHR_BINARY_GLTF]=new ip(e)}catch(h){i&&i(h);return}r=JSON.parse(o[it.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new up(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case it.KHR_MATERIALS_UNLIT:o[h]=new zd;break;case it.KHR_DRACO_MESH_COMPRESSION:o[h]=new sp(r,this.dracoLoader);break;case it.KHR_TEXTURE_TRANSFORM:o[h]=new rp;break;case it.KHR_MESH_QUANTIZATION:o[h]=new op;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function Bw(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var it={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Bd=class{constructor(e){this.parser=e,this.name=it.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Be(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Sn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new zl(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Bl(u),l.distance=h;break;case"spot":l=new Ol(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),$s(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},zd=class{constructor(){this.name=it.KHR_MATERIALS_UNLIT}getMaterialType(){return yi}extendParams(e,t,n){let i=[];e.color=new Be(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Sn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,ln))}return Promise.all(i)}},Vd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Hd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Je(a,a)}return Promise.all(r)}},Gd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Wd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Xd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Be(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Sn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,ln)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},qd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Yd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Be().setRGB(a[0],a[1],a[2],Sn),Promise.all(r)}},jd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Zd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Be().setRGB(a[0],a[1],a[2],Sn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,ln)),Promise.all(r)}},Kd=class{constructor(e){this.parser=e,this.name=it.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Jd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},$d=class{constructor(e){this.parser=e,this.name=it.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Qd=class{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},ep=class{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},tp=class{constructor(e){this.name=it.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}},np=class{constructor(e){this.name=it.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Bi.TRIANGLES&&l.mode!==Bi.TRIANGLE_STRIP&&l.mode!==Bi.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let _ of h){let g=new Fe,m=new U,p=new vt,M=new U(1,1,1),w=new ro(_.geometry,_.material,f);for(let y=0;y<f;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&M.fromBufferAttribute(c.SCALE,y),w.setMatrixAt(y,g.compose(m,p,M));for(let y in c)if(y==="_COLOR_0"){let b=c[y];w.instanceColor=new Mr(b.array,b.itemSize,b.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&_.geometry.setAttribute(y,c[y]);zt.prototype.copy.call(w,_),this.parser.assignFinalMaterial(w),d.push(w)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},H_="glTF",lc=12,O_={JSON:1313821514,BIN:5130562},ip=class{constructor(e){this.name=it.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,lc),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==H_)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-lc,r=new DataView(e,lc),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===O_.JSON){let l=new Uint8Array(e,lc+o,a);this.content=n.decode(l)}else if(c===O_.BIN){let l=lc+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},sp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=it.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=lp[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=lp[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=Da[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(let _ in d.attributes){let g=d.attributes[_],m=c[_];m!==void 0&&(g.normalized=m)}h(d)},a,l,Sn,f)})})}},rp=class{constructor(){this.name=it.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},op=class{constructor(){this.name=it.KHR_MESH_QUANTIZATION}},Ph=class extends Gs{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,h=(n-t)/u,f=h*h,d=f*h,_=e*l,g=_-l,m=-2*d+3*f,p=d-f,M=1-m,w=p-f+h;for(let y=0;y!==a;y++){let b=o[g+y+a],S=o[g+y+c]*u,T=o[_+y+a],A=o[_+y]*u;r[y]=M*b+w*S+m*T+p*A}return r}},zw=new vt,ap=class extends Ph{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return zw.fromArray(r).normalize().toArray(r),r}},Bi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Da={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},B_={9728:Mn,9729:gn,9984:Uu,9985:va,9986:ho,9987:is},z_={33071:ds,33648:sa,10497:yr},kd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},lp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Er={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Vw={CUBICSPLINE:void 0,LINEAR:no,STEP:to},Fd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Hw(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new ao({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:vi})),s.DefaultMaterial}function So(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function $s(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Gw(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function Ww(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Xw(s){let e,t=s.extensions&&s.extensions[it.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Od(t.attributes):e=s.indices+":"+Od(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Od(s.targets[n]);return e}function Od(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function cp(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function qw(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Yw=new Fe,up=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Bw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new kl(this.options.manager):this.textureLoader=new Vl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ma(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return So(r,a,i),$s(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[it.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(qs.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=kd[i.type],a=Da[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new ft(l,o,c))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=kd[i.type],l=Da[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,_=i.normalized===!0,g,m;if(d&&d!==h){let p=Math.floor(f/d),M="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,w=t.cache.get(M);w||(g=new l(a,p*d,i.count*d/u),w=new ua(g,d/u),t.cache.add(M,w)),m=new ha(w,c,f%d/u,_)}else a===null?g=new l(i.count*c):g=new l(a,f,i.count*c),m=new ft(g,c,_);if(i.sparse!==void 0){let p=kd.SCALAR,M=Da[i.sparse.indices.componentType],w=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,b=new M(o[1],w,i.sparse.count*p),S=new l(o[2],y,i.sparse.count*c);a!==null&&(m=new ft(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,A=b.length;T<A;T++){let v=b[T];if(m.setX(v,S[T*c]),c>=2&&m.setY(v,S[T*c+1]),c>=3&&m.setZ(v,S[T*c+2]),c>=4&&m.setW(v,S[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=_}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=B_[f.magFilter]||gn,u.minFilter=B_[f.minFilter]||is,u.wrapS=z_[f.wrapS]||yr,u.wrapT=z_[f.wrapT]||yr,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Mn&&u.minFilter!==gn,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let _=f;t.isImageBitmapLoader===!0&&(_=function(g){let m=new cn(g);m.needsUpdate=!0,f(m)}),t.load(qs.resolveURL(h,r.path),_,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),$s(h,o),h.userData.mimeType=o.mimeType||qw(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[it.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[it.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[it.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new pa,$n.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new da,$n.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return ao}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[it.KHR_MATERIALS_UNLIT]){let h=i[it.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Be(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Sn),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,ln)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Vt);let u=r.alphaMode||Fd.OPAQUE;if(u===Fd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Fd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==yi&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Je(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==yi&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==yi){let h=r.emissiveFactor;a.emissive=new Be().setRGB(h[0],h[1],h[2],Sn)}return r.emissiveTexture!==void 0&&o!==yi&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,ln)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),$s(h,r),t.associations.set(h,{materials:e}),r.extensions&&So(i,h,r),h})}createUniqueName(e){let t=bt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[it.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return V_(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=Xw(l),h=i[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[it.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=V_(new zn,l,t),i[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?Hw(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,_=u.length;d<_;d++){let g=u[d],m=o[d],p,M=l[d];if(m.mode===Bi.TRIANGLES||m.mode===Bi.TRIANGLE_STRIP||m.mode===Bi.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Rl(g,M):new Mt(g,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Bi.TRIANGLE_STRIP?p.geometry=Nd(p.geometry,Ql):m.mode===Bi.TRIANGLE_FAN&&(p.geometry=Nd(p.geometry,Sa));else if(m.mode===Bi.LINES)p=new Il(g,M);else if(m.mode===Bi.LINE_STRIP)p=new oo(g,M);else if(m.mode===Bi.LINE_LOOP)p=new Pl(g,M);else if(m.mode===Bi.POINTS)p=new Ll(g,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Ww(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),$s(p,r),m.extensions&&So(i,p,m),t.assignFinalMaterial(p),h.push(p)}for(let d=0,_=h.length;d<_;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&So(i,h[0],r),h[0];let f=new ts;r.extensions&&So(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,_=h.length;d<_;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new sn(fo.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new bs(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),$s(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let f=new Fe;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Cl(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let d=i.channels[h],_=i.samplers[d.sampler],g=d.target,m=g.node,p=i.parameters!==void 0?i.parameters[_.input]:_.input,M=i.parameters!==void 0?i.parameters[_.output]:_.output;g.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",M)),l.push(_),u.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],_=h[2],g=h[3],m=h[4],p=[];for(let M=0,w=f.length;M<w;M++){let y=f[M],b=d[M],S=_[M],T=g[M],A=m[M];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let v=n._createAnimationTracks(y,b,S,T,A);if(v)for(let x=0;x<v.length;x++)p.push(v[x])}return new lo(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Yw)});for(let d=0,_=h.length;d<_;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new fa:l.length>1?u=new ts:l.length===1?u=l[0]:u=new zt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),$s(u,r),r.extensions&&So(n,u,r),r.matrix!==void 0){let h=new Fe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new ts;n.name&&(r.name=i.createUniqueName(n.name)),$s(r,n),n.extensions&&So(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[f,d]of i.associations)(f instanceof $n||f instanceof cn)&&h.set(f,d);return u.traverse(f=>{let d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,c=[];Er[r.path]===Er.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Er[r.path]){case Er.weights:l=_s;break;case Er.rotation:l=vs;break;case Er.translation:case Er.scale:l=ys;break;default:switch(n.itemSize){case 1:l=_s;break;case 2:case 3:default:l=ys;break}break}let u=i.interpolation!==void 0?Vw[i.interpolation]:no,h=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let _=new l(c[f]+"."+Er[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=cp(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof vs?ap:Ph;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function jw(s,e,t){let n=e.attributes,i=new wn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new U(c[0],c[1],c[2]),new U(l[0],l[1],l[2])),a.normalized){let u=cp(Da[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new U,c=new U;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,_=f.max;if(d!==void 0&&_!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(_[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(_[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(_[2]))),f.normalized){let g=cp(Da[f.componentType]);c.multiplyScalar(g)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Jn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function V_(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in n){let a=lp[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return rt.workingColorSpace!==Sn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),$s(s,e),jw(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Gw(s,e.targets,t):s})}function Qs(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function K_(s,e){s.prototype=Object.create(e.prototype),s.prototype.constructor=s,s.__proto__=e}/*!
 * GSAP 3.13.0
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var ai={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Na={duration:.5,overwrite:!1,delay:0},Cp,An,Ut,Vi=1e8,At=1/Vi,vp=Math.PI*2,Zw=vp/4,Kw=0,J_=Math.sqrt,Jw=Math.cos,$w=Math.sin,dn=function(e){return typeof e=="string"},Yt=function(e){return typeof e=="function"},tr=function(e){return typeof e=="number"},Vh=function(e){return typeof e>"u"},Es=function(e){return typeof e=="object"},oi=function(e){return e!==!1},Ip=function(){return typeof window<"u"},Lh=function(e){return Yt(e)||dn(e)},$_=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Dn=Array.isArray,yp=/(?:-?\.?\d|\.)+/gi,Pp=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Eo=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,hp=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Lp=/[+-]=-?[.\d]+/,Q_=/[^,'"\[\]\s]+/gi,Qw=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ht,Ts,xp,Dp,Si={},kh={},ev,tv=function(e){return(kh=ka(e,Si))&&Un},Hh=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},mc=function(e,t){return!t&&console.warn(e)},nv=function(e,t){return e&&(Si[e]=t)&&kh&&(kh[e]=t)||Si},gc=function(){return 0},eT={suppressEvents:!0,isStart:!0,kill:!1},Dh={suppressEvents:!0,kill:!1},tT={suppressEvents:!0},Up={},Cr=[],bp={},iv,si={},fp={},G_=30,Uh=[],Np="",kp=function(e){var t=e[0],n,i;if(Es(t)||Yt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=Uh.length;i--&&!Uh[i].targetTest(t););n=Uh[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new zp(e[i],n)))||e.splice(i,1);return e},Ir=function(e){return e._gsap||kp(Hi(e))[0]._gsap},Fp=function(e,t,n){return(n=e[t])&&Yt(n)?e[t]():Vh(n)&&e.getAttribute&&e.getAttribute(t)||n},Gn=function(e,t){return(e=e.split(",")).forEach(t)||e},jt=function(e){return Math.round(e*1e5)/1e5||0},rn=function(e){return Math.round(e*1e7)/1e7||0},Ro=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},nT=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},Fh=function(){var e=Cr.length,t=Cr.slice(0),n,i;for(bp={},Cr.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Op=function(e){return!!(e._initted||e._startAt||e.add)},sv=function(e,t,n,i){Cr.length&&!An&&Fh(),e.render(t,n,i||!!(An&&t<0&&Op(e))),Cr.length&&!An&&Fh()},rv=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(Q_).length<2?t:dn(e)?e.trim():e},ov=function(e){return e},wi=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},iT=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},ka=function(e,t){for(var n in t)e[n]=t[n];return e},W_=function s(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Es(t[n])?s(e[n]||(e[n]={}),t[n]):t[n]);return e},Oh=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},fc=function(e){var t=e.parent||Ht,n=e.keyframes?iT(Dn(e.keyframes)):wi;if(oi(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},sT=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},av=function(e,t,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=e[i],a;if(r)for(a=t[r];o&&o[r]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=o,t.parent=t._dp=e,t},Gh=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=t._prev,o=t._next;r?r._next=o:e[n]===t&&(e[n]=o),o?o._prev=r:e[i]===t&&(e[i]=r),t._next=t._prev=t.parent=null},Pr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},wo=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},rT=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Mp=function(e,t,n,i){return e._startAt&&(An?e._startAt.revert(Dh):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},oT=function s(e){return!e||e._ts&&s(e.parent)},X_=function(e){return e._repeat?Fa(e._tTime,e=e.duration()+e._rDelay)*e:0},Fa=function(e,t){var n=Math.floor(e=rn(e/t));return e&&n===e?n-1:n},Bh=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Wh=function(e){return e._end=rn(e._start+(e._tDur/Math.abs(e._ts||e._rts||At)||0))},Xh=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=rn(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Wh(e),n._dirty||wo(n,e)),e},lv=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Bh(e.rawTime(),t),(!t._dur||yc(0,t.totalDuration(),n)-t._tTime>At)&&t.render(n,!0)),wo(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-At}},As=function(e,t,n,i){return t.parent&&Pr(t),t._start=rn((tr(n)?n:n||e!==Ht?zi(e,n,t):e._time)+t._delay),t._end=rn(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),av(e,t,"_first","_last",e._sort?"_start":0),Sp(t)||(e._recent=t),i||lv(e,t),e._ts<0&&Xh(e,e._tTime),e},cv=function(e,t){return(Si.ScrollTrigger||Hh("scrollTrigger",t))&&Si.ScrollTrigger.create(t,e)},uv=function(e,t,n,i,r){if(Gp(e,t,r),!e._initted)return 1;if(!n&&e._pt&&!An&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&iv!==ri.frame)return Cr.push(e),e._lazy=[r,i],1},aT=function s(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||s(t))},Sp=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},lT=function(e,t,n,i){var r=e.ratio,o=t<0||!t&&(!e._start&&aT(e)&&!(!e._initted&&Sp(e))||(e._ts<0||e._dp._ts<0)&&!Sp(e))?0:1,a=e._rDelay,c=0,l,u,h;if(a&&e._repeat&&(c=yc(0,e._tDur,t),u=Fa(c,a),e._yoyo&&u&1&&(o=1-o),u!==Fa(e._tTime,a)&&(r=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==r||An||i||e._zTime===At||!t&&e._zTime){if(!e._initted&&uv(e,t,i,n,c))return;for(h=e._zTime,e._zTime=t||(n?At:0),n||(n=t&&!h),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=c,l=e._pt;l;)l.r(o,l.d),l=l._next;t<0&&Mp(e,t,n,!0),e._onUpdate&&!n&&Mi(e,"onUpdate"),c&&e._repeat&&!n&&e.parent&&Mi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&Pr(e,1),!n&&!An&&(Mi(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},cT=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},Oa=function(e,t,n,i){var r=e._repeat,o=rn(t)||0,a=e._tTime/e._tDur;return a&&!i&&(e._time*=o/e._dur),e._dur=o,e._tDur=r?r<0?1e10:rn(o*(r+1)+e._rDelay*r):o,a>0&&!i&&Xh(e,e._tTime=e._tDur*a),e.parent&&Wh(e),n||wo(e.parent,e),e},q_=function(e){return e instanceof Tn?wo(e):Oa(e,e._dur)},uT={_start:0,endTime:gc,totalDuration:gc},zi=function s(e,t,n){var i=e.labels,r=e._recent||uT,o=e.duration()>=Vi?r.endTime(!1):e._dur,a,c,l;return dn(t)&&(isNaN(t)||t in i)?(c=t.charAt(0),l=t.substr(-1)==="%",a=t.indexOf("="),c==="<"||c===">"?(a>=0&&(t=t.replace(/=/,"")),(c==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(t.substr(1))||0)*(l?(a<0?r:n).totalDuration()/100:1)):a<0?(t in i||(i[t]=o),i[t]):(c=parseFloat(t.charAt(a-1)+t.substr(a+1)),l&&n&&(c=c/100*(Dn(n)?n[0]:n).totalDuration()),a>1?s(e,t.substr(0,a-1),n)+c:o+c)):t==null?o:+t},dc=function(e,t,n){var i=tr(t[1]),r=(i?2:1)+(e<2?0:1),o=t[r],a,c;if(i&&(o.duration=t[1]),o.parent=n,e){for(a=o,c=n;c&&!("immediateRender"in a);)a=c.vars.defaults||{},c=oi(c.vars.inherit)&&c.parent;o.immediateRender=oi(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[r-1]}return new Qt(t[0],o,t[r+1])},Lr=function(e,t){return e||e===0?t(e):t},yc=function(e,t,n){return n<e?e:n>t?t:n},En=function(e,t){return!dn(e)||!(t=Qw.exec(e))?"":t[1]},hT=function(e,t,n){return Lr(n,function(i){return yc(e,t,i)})},wp=[].slice,hv=function(e,t){return e&&Es(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Es(e[0]))&&!e.nodeType&&e!==Ts},fT=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var r;return dn(i)&&!t||hv(i,1)?(r=n).push.apply(r,Hi(i)):n.push(i)})||n},Hi=function(e,t,n){return Ut&&!t&&Ut.selector?Ut.selector(e):dn(e)&&!n&&(xp||!Ba())?wp.call((t||Dp).querySelectorAll(e),0):Dn(e)?fT(e,n):hv(e)?wp.call(e,0):e?[e]:[]},Tp=function(e){return e=Hi(e)[0]||mc("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Hi(t,n.querySelectorAll?n:n===e?mc("Invalid scope")||Dp.createElement("div"):e)}},fv=function(e){return e.sort(function(){return .5-Math.random()})},dv=function(e){if(Yt(e))return e;var t=Es(e)?e:{each:e},n=To(t.ease),i=t.from||0,r=parseFloat(t.base)||0,o={},a=i>0&&i<1,c=isNaN(i)||a,l=t.axis,u=i,h=i;return dn(i)?u=h={center:.5,edges:.5,end:1}[i]||0:!a&&c&&(u=i[0],h=i[1]),function(f,d,_){var g=(_||t).length,m=o[g],p,M,w,y,b,S,T,A,v;if(!m){if(v=t.grid==="auto"?0:(t.grid||[1,Vi])[1],!v){for(T=-Vi;T<(T=_[v++].getBoundingClientRect().left)&&v<g;);v<g&&v--}for(m=o[g]=[],p=c?Math.min(v,g)*u-.5:i%v,M=v===Vi?0:c?g*h/v-.5:i/v|0,T=0,A=Vi,S=0;S<g;S++)w=S%v-p,y=M-(S/v|0),m[S]=b=l?Math.abs(l==="y"?y:w):J_(w*w+y*y),b>T&&(T=b),b<A&&(A=b);i==="random"&&fv(m),m.max=T-A,m.min=A,m.v=g=(parseFloat(t.amount)||parseFloat(t.each)*(v>g?g-1:l?l==="y"?g/v:v:Math.max(v,g/v))||0)*(i==="edges"?-1:1),m.b=g<0?r-g:r,m.u=En(t.amount||t.each)||0,n=n&&g<0?Mv(n):n}return g=(m[f]-m.min)/m.max||0,rn(m.b+(n?n(g):g)*m.v)+m.u}},Ap=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=rn(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(tr(n)?0:En(n))}},pv=function(e,t){var n=Dn(e),i,r;return!n&&Es(e)&&(i=n=e.radius||Vi,e.values?(e=Hi(e.values),(r=!tr(e[0]))&&(i*=i)):e=Ap(e.increment)),Lr(t,n?Yt(e)?function(o){return r=e(o),Math.abs(r-o)<=i?r:o}:function(o){for(var a=parseFloat(r?o.x:o),c=parseFloat(r?o.y:0),l=Vi,u=0,h=e.length,f,d;h--;)r?(f=e[h].x-a,d=e[h].y-c,f=f*f+d*d):f=Math.abs(e[h]-a),f<l&&(l=f,u=h);return u=!i||l<=i?e[u]:o,r||u===o||tr(o)?u:u+En(o)}:Ap(e))},mv=function(e,t,n,i){return Lr(Dn(e)?!t:n===!0?!!(n=0):!i,function(){return Dn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},dT=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(r,o){return o(r)},i)}},pT=function(e,t){return function(n){return e(parseFloat(n))+(t||En(n))}},mT=function(e,t,n){return _v(e,t,0,1,n)},gv=function(e,t,n){return Lr(n,function(i){return e[~~t(i)]})},gT=function s(e,t,n){var i=t-e;return Dn(e)?gv(e,s(0,e.length),t):Lr(n,function(r){return(i+(r-e)%i)%i+e})},_T=function s(e,t,n){var i=t-e,r=i*2;return Dn(e)?gv(e,s(0,e.length-1),t):Lr(n,function(o){return o=(r+(o-e)%r)%r||0,e+(o>i?r-o:o)})},za=function(e){for(var t=0,n="",i,r,o,a;~(i=e.indexOf("random(",t));)o=e.indexOf(")",i),a=e.charAt(i+7)==="[",r=e.substr(i+7,o-i-7).match(a?Q_:yp),n+=e.substr(t,i-t)+mv(a?r:+r[0],a?0:+r[1],+r[2]||1e-5),t=o+1;return n+e.substr(t,e.length-t)},_v=function(e,t,n,i,r){var o=t-e,a=i-n;return Lr(r,function(c){return n+((c-e)/o*a||0)})},vT=function s(e,t,n,i){var r=isNaN(e+t)?0:function(d){return(1-d)*e+d*t};if(!r){var o=dn(e),a={},c,l,u,h,f;if(n===!0&&(i=1)&&(n=null),o)e={p:e},t={p:t};else if(Dn(e)&&!Dn(t)){for(u=[],h=e.length,f=h-2,l=1;l<h;l++)u.push(s(e[l-1],e[l]));h--,r=function(_){_*=h;var g=Math.min(f,~~_);return u[g](_-g)},n=t}else i||(e=ka(Dn(e)?[]:{},e));if(!u){for(c in t)Vp.call(a,e,c,"get",t[c]);r=function(_){return qp(_,a)||(o?e.p:e)}}}return Lr(n,r)},Y_=function(e,t,n){var i=e.labels,r=Vi,o,a,c;for(o in i)a=i[o]-t,a<0==!!n&&a&&r>(a=Math.abs(a))&&(c=o,r=a);return c},Mi=function(e,t,n){var i=e.vars,r=i[t],o=Ut,a=e._ctx,c,l,u;if(r)return c=i[t+"Params"],l=i.callbackScope||e,n&&Cr.length&&Fh(),a&&(Ut=a),u=c?r.apply(l,c):r.call(l),Ut=o,u},uc=function(e){return Pr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!An),e.progress()<1&&Mi(e,"onInterrupt"),e},Ua,vv=[],yv=function(e){if(e)if(e=!e.name&&e.default||e,Ip()||e.headless){var t=e.name,n=Yt(e),i=t&&!n&&e.init?function(){this._props=[]}:e,r={init:gc,render:qp,add:Vp,kill:UT,modifier:DT,rawVars:0},o={targetTest:0,get:0,getSetter:qh,aliases:{},register:0};if(Ba(),e!==i){if(si[t])return;wi(i,wi(Oh(e,r),o)),ka(i.prototype,ka(r,Oh(e,o))),si[i.prop=t]=i,e.targetTest&&(Uh.push(i),Up[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}nv(t,i),e.register&&e.register(Un,i,Wn)}else vv.push(e)},Tt=255,hc={aqua:[0,Tt,Tt],lime:[0,Tt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Tt],navy:[0,0,128],white:[Tt,Tt,Tt],olive:[128,128,0],yellow:[Tt,Tt,0],orange:[Tt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Tt,0,0],pink:[Tt,192,203],cyan:[0,Tt,Tt],transparent:[Tt,Tt,Tt,0]},dp=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Tt+.5|0},xv=function(e,t,n){var i=e?tr(e)?[e>>16,e>>8&Tt,e&Tt]:0:hc.black,r,o,a,c,l,u,h,f,d,_;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),hc[e])i=hc[e];else if(e.charAt(0)==="#"){if(e.length<6&&(r=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+r+r+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&Tt,i&Tt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&Tt,e&Tt]}else if(e.substr(0,3)==="hsl"){if(i=_=e.match(yp),!t)c=+i[0]%360/360,l=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(l+1):u+l-u*l,r=u*2-o,i.length>3&&(i[3]*=1),i[0]=dp(c+1/3,r,o),i[1]=dp(c,r,o),i[2]=dp(c-1/3,r,o);else if(~e.indexOf("="))return i=e.match(Pp),n&&i.length<4&&(i[3]=1),i}else i=e.match(yp)||hc.transparent;i=i.map(Number)}return t&&!_&&(r=i[0]/Tt,o=i[1]/Tt,a=i[2]/Tt,h=Math.max(r,o,a),f=Math.min(r,o,a),u=(h+f)/2,h===f?c=l=0:(d=h-f,l=u>.5?d/(2-h-f):d/(h+f),c=h===r?(o-a)/d+(o<a?6:0):h===o?(a-r)/d+2:(r-o)/d+4,c*=60),i[0]=~~(c+.5),i[1]=~~(l*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},bv=function(e){var t=[],n=[],i=-1;return e.split(er).forEach(function(r){var o=r.match(Eo)||[];t.push.apply(t,o),n.push(i+=o.length+1)}),t.c=n,t},j_=function(e,t,n){var i="",r=(e+i).match(er),o=t?"hsla(":"rgba(",a=0,c,l,u,h;if(!r)return e;if(r=r.map(function(f){return(f=xv(f,t,1))&&o+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(u=bv(e),c=n.c,c.join(i)!==u.c.join(i)))for(l=e.replace(er,"1").split(Eo),h=l.length-1;a<h;a++)i+=l[a]+(~c.indexOf(a)?r.shift()||o+"0,0,0,0)":(u.length?u:r.length?r:n).shift());if(!l)for(l=e.split(er),h=l.length-1;a<h;a++)i+=l[a]+r[a];return i+l[h]},er=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in hc)s+="|"+e+"\\b";return new RegExp(s+")","gi")})(),yT=/hsl[a]?\(/,Bp=function(e){var t=e.join(" "),n;if(er.lastIndex=0,er.test(t))return n=yT.test(t),e[1]=j_(e[1],n),e[0]=j_(e[0],n,bv(e[1])),!0},_c,ri=(function(){var s=Date.now,e=500,t=33,n=s(),i=n,r=1e3/240,o=r,a=[],c,l,u,h,f,d,_=function g(m){var p=s()-i,M=m===!0,w,y,b,S;if((p>e||p<0)&&(n+=p-t),i+=p,b=i-n,w=b-o,(w>0||M)&&(S=++h.frame,f=b-h.time*1e3,h.time=b=b/1e3,o+=w+(w>=r?4:r-w),y=1),M||(c=l(g)),y)for(d=0;d<a.length;d++)a[d](b,f,S,m)};return h={time:0,frame:0,tick:function(){_(!0)},deltaRatio:function(m){return f/(1e3/(m||60))},wake:function(){ev&&(!xp&&Ip()&&(Ts=xp=window,Dp=Ts.document||{},Si.gsap=Un,(Ts.gsapVersions||(Ts.gsapVersions=[])).push(Un.version),tv(kh||Ts.GreenSockGlobals||!Ts.gsap&&Ts||{}),vv.forEach(yv)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,c&&h.sleep(),l=u||function(m){return setTimeout(m,o-h.time*1e3+1|0)},_c=1,_(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(c),_c=0,l=gc},lagSmoothing:function(m,p){e=m||1/0,t=Math.min(p||33,e)},fps:function(m){r=1e3/(m||240),o=h.time*1e3+r},add:function(m,p,M){var w=p?function(y,b,S,T){m(y,b,S,T),h.remove(w)}:m;return h.remove(m),a[M?"unshift":"push"](w),Ba(),w},remove:function(m,p){~(p=a.indexOf(m))&&a.splice(p,1)&&d>=p&&d--},_listeners:a},h})(),Ba=function(){return!_c&&ri.wake()},at={},xT=/^[\d.\-M][\d.\-,\s]/,bT=/["']/g,MT=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],r=1,o=n.length,a,c,l;r<o;r++)c=n[r],a=r!==o-1?c.lastIndexOf(","):c.length,l=c.substr(0,a),t[i]=isNaN(l)?l.replace(bT,"").trim():+l,i=c.substr(a+1).trim();return t},ST=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},wT=function(e){var t=(e+"").split("("),n=at[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[MT(t[1])]:ST(e).split(",").map(rv)):at._CE&&xT.test(e)?at._CE("",e):n},Mv=function(e){return function(t){return 1-e(1-t)}},Sv=function s(e,t){for(var n=e._first,i;n;)n instanceof Tn?s(n,t):n.vars.yoyoEase&&(!n._yoyo||!n._repeat)&&n._yoyo!==t&&(n.timeline?s(n.timeline,t):(i=n._ease,n._ease=n._yEase,n._yEase=i,n._yoyo=t)),n=n._next},To=function(e,t){return e&&(Yt(e)?e:at[e]||wT(e))||t},Co=function(e,t,n,i){n===void 0&&(n=function(c){return 1-t(1-c)}),i===void 0&&(i=function(c){return c<.5?t(c*2)/2:1-t((1-c)*2)/2});var r={easeIn:t,easeOut:n,easeInOut:i},o;return Gn(e,function(a){at[a]=Si[a]=r,at[o=a.toLowerCase()]=n;for(var c in r)at[o+(c==="easeIn"?".in":c==="easeOut"?".out":".inOut")]=at[a+"."+c]=r[c]}),r},wv=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},pp=function s(e,t,n){var i=t>=1?t:1,r=(n||(e?.3:.45))/(t<1?t:1),o=r/vp*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*$w((u-o)*r)+1},c=e==="out"?a:e==="in"?function(l){return 1-a(1-l)}:wv(a);return r=vp/r,c.config=function(l,u){return s(e,l,u)},c},mp=function s(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},i=e==="out"?n:e==="in"?function(r){return 1-n(1-r)}:wv(n);return i.config=function(r){return s(e,r)},i};Gn("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,e){var t=e<5?e+1:e;Co(s+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});at.Linear.easeNone=at.none=at.Linear.easeIn;Co("Elastic",pp("in"),pp("out"),pp());(function(s,e){var t=1/e,n=2*t,i=2.5*t,r=function(a){return a<t?s*a*a:a<n?s*Math.pow(a-1.5/e,2)+.75:a<i?s*(a-=2.25/e)*a+.9375:s*Math.pow(a-2.625/e,2)+.984375};Co("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);Co("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});Co("Circ",function(s){return-(J_(1-s*s)-1)});Co("Sine",function(s){return s===1?1:-Jw(s*Zw)+1});Co("Back",mp("in"),mp("out"),mp());at.SteppedEase=at.steps=Si.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),r=t?1:0,o=1-At;return function(a){return((i*yc(0,o,a)|0)+r)*n}}};Na.ease=at["quad.out"];Gn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return Np+=s+","+s+"Params,"});var zp=function(e,t){this.id=Kw++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Fp,this.set=t?t.getSetter:qh},vc=(function(){function s(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Oa(this,+t.duration,1,1),this.data=t.data,Ut&&(this._ctx=Ut,Ut.data.push(this)),_c||ri.wake()}var e=s.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,Oa(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(Ba(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Xh(this,n),!r._dp||r.parent||lv(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&As(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===At||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),sv(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+X_(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+X_(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?Fa(this._tTime,r)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-At?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?Bh(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-At?0:this._rts,this.totalTime(yc(-Math.abs(this._delay),this.totalDuration(),r),i!==!1),Wh(this),rT(this)},e.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(Ba(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==At&&(this._tTime-=At)))),this):this._ps},e.startTime=function(n){if(arguments.length){this._start=n;var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&As(i,this,n-this._delay),this}return this._start},e.endTime=function(n){return this._start+(oi(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Bh(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=tT);var i=An;return An=n,Op(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),An=i,this},e.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,q_(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,q_(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(zi(this,n),oi(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,oi(i)),this._dur||(this._zTime=-At),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-At:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-At,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-At)},e.eventCallback=function(n,i,r){var o=this.vars;return arguments.length>1?(i?(o[n]=i,r&&(o[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},e.then=function(n){var i=this;return new Promise(function(r){var o=Yt(n)?n:ov,a=function(){var l=i.then;i.then=null,Yt(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=l),r(o),i.then=l};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?a():i._prom=a})},e.kill=function(){uc(this)},s})();wi(vc.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-At,_prom:0,_ps:!1,_rts:1});var Tn=(function(s){K_(e,s);function e(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=oi(n.sortChildren),Ht&&As(n.parent||Ht,Qs(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&cv(Qs(r),n.scrollTrigger),r}var t=e.prototype;return t.to=function(i,r,o){return dc(0,arguments,this),this},t.from=function(i,r,o){return dc(1,arguments,this),this},t.fromTo=function(i,r,o,a){return dc(2,arguments,this),this},t.set=function(i,r,o){return r.duration=0,r.parent=this,fc(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new Qt(i,r,zi(this,o),1),this},t.call=function(i,r,o){return As(this,Qt.delayedCall(0,i,r),o)},t.staggerTo=function(i,r,o,a,c,l,u){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=l,o.onCompleteParams=u,o.parent=this,new Qt(i,o,zi(this,c)),this},t.staggerFrom=function(i,r,o,a,c,l,u){return o.runBackwards=1,fc(o).immediateRender=oi(o.immediateRender),this.staggerTo(i,r,o,a,c,l,u)},t.staggerFromTo=function(i,r,o,a,c,l,u,h){return a.startAt=o,fc(a).immediateRender=oi(a.immediateRender),this.staggerTo(i,r,a,c,l,u,h)},t.render=function(i,r,o){var a=this._time,c=this._dirty?this.totalDuration():this._tDur,l=this._dur,u=i<=0?0:rn(i),h=this._zTime<0!=i<0&&(this._initted||!l),f,d,_,g,m,p,M,w,y,b,S,T;if(this!==Ht&&u>c&&i>=0&&(u=c),u!==this._tTime||o||h){if(a!==this._time&&l&&(u+=this._time-a,i+=this._time-a),f=u,y=this._start,w=this._ts,p=!w,h&&(l||(a=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(S=this._yoyo,m=l+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,r,o);if(f=rn(u%m),u===c?(g=this._repeat,f=l):(b=rn(u/m),g=~~b,g&&g===b&&(f=l,g--),f>l&&(f=l)),b=Fa(this._tTime,m),!a&&this._tTime&&b!==g&&this._tTime-b*m-this._dur<=0&&(b=g),S&&g&1&&(f=l-f,T=1),g!==b&&!this._lock){var A=S&&b&1,v=A===(S&&g&1);if(g<b&&(A=!A),a=A?0:u%l?l:u,this._lock=1,this.render(a||(T?0:rn(g*m)),r,!l)._lock=0,this._tTime=u,!r&&this.parent&&Mi(this,"onRepeat"),this.vars.repeatRefresh&&!T&&(this.invalidate()._lock=1),a&&a!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(l=this._dur,c=this._tDur,v&&(this._lock=2,a=A?l:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!T&&this.invalidate()),this._lock=0,!this._ts&&!p)return this;Sv(this,T)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(M=cT(this,rn(a),rn(f)),M&&(u-=f-(f=M._start))),this._tTime=u,this._time=f,this._act=!w,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&u&&!r&&!b&&(Mi(this,"onStart"),this._tTime!==u))return this;if(f>=a&&i>=0)for(d=this._first;d;){if(_=d._next,(d._act||f>=d._start)&&d._ts&&M!==d){if(d.parent!==this)return this.render(i,r,o);if(d.render(d._ts>0?(f-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(f-d._start)*d._ts,r,o),f!==this._time||!this._ts&&!p){M=0,_&&(u+=this._zTime=-At);break}}d=_}else{d=this._last;for(var x=i<0?i:f;d;){if(_=d._prev,(d._act||x<=d._end)&&d._ts&&M!==d){if(d.parent!==this)return this.render(i,r,o);if(d.render(d._ts>0?(x-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(x-d._start)*d._ts,r,o||An&&Op(d)),f!==this._time||!this._ts&&!p){M=0,_&&(u+=this._zTime=x?-At:At);break}}d=_}}if(M&&!r&&(this.pause(),M.render(f>=a?0:-At)._zTime=f>=a?1:-1,this._ts))return this._start=y,Wh(this),this.render(i,r,o);this._onUpdate&&!r&&Mi(this,"onUpdate",!0),(u===c&&this._tTime>=this.totalDuration()||!u&&a)&&(y===this._start||Math.abs(w)!==Math.abs(this._ts))&&(this._lock||((i||!l)&&(u===c&&this._ts>0||!u&&this._ts<0)&&Pr(this,1),!r&&!(i<0&&!a)&&(u||a||!c)&&(Mi(this,u===c&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<c&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,r){var o=this;if(tr(r)||(r=zi(this,r,i)),!(i instanceof vc)){if(Dn(i))return i.forEach(function(a){return o.add(a,r)}),this;if(dn(i))return this.addLabel(i,r);if(Yt(i))i=Qt.delayedCall(0,i);else return this}return this!==i?As(this,i,r):this},t.getChildren=function(i,r,o,a){i===void 0&&(i=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-Vi);for(var c=[],l=this._first;l;)l._start>=a&&(l instanceof Qt?r&&c.push(l):(o&&c.push(l),i&&c.push.apply(c,l.getChildren(!0,r,o)))),l=l._next;return c},t.getById=function(i){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===i)return r[o]},t.remove=function(i){return dn(i)?this.removeLabel(i):Yt(i)?this.killTweensOf(i):(i.parent===this&&Gh(this,i),i===this._recent&&(this._recent=this._last),wo(this))},t.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=rn(ri.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},t.addLabel=function(i,r){return this.labels[i]=zi(this,r),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,r,o){var a=Qt.delayedCall(0,r||gc,o);return a.data="isPause",this._hasPause=1,As(this,a,zi(this,i))},t.removePause=function(i){var r=this._first;for(i=zi(this,i);r;)r._start===i&&r.data==="isPause"&&Pr(r),r=r._next},t.killTweensOf=function(i,r,o){for(var a=this.getTweensOf(i,o),c=a.length;c--;)Rr!==a[c]&&a[c].kill(i,r);return this},t.getTweensOf=function(i,r){for(var o=[],a=Hi(i),c=this._first,l=tr(r),u;c;)c instanceof Qt?nT(c._targets,a)&&(l?(!Rr||c._initted&&c._ts)&&c.globalTime(0)<=r&&c.globalTime(c.totalDuration())>r:!r||c.isActive())&&o.push(c):(u=c.getTweensOf(a,r)).length&&o.push.apply(o,u),c=c._next;return o},t.tweenTo=function(i,r){r=r||{};var o=this,a=zi(o,i),c=r,l=c.startAt,u=c.onStart,h=c.onStartParams,f=c.immediateRender,d,_=Qt.to(o,wi({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(l&&"time"in l?l.time:o._time))/o.timeScale())||At,onStart:function(){if(o.pause(),!d){var m=r.duration||Math.abs((a-(l&&"time"in l?l.time:o._time))/o.timeScale());_._dur!==m&&Oa(_,m,0,1).render(_._time,!0,!0),d=1}u&&u.apply(_,h||[])}},r));return f?_.render(0):_},t.tweenFromTo=function(i,r,o){return this.tweenTo(r,wi({startAt:{time:zi(this,i)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),Y_(this,zi(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),Y_(this,zi(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+At)},t.shiftChildren=function(i,r,o){o===void 0&&(o=0);for(var a=this._first,c=this.labels,l;a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(r)for(l in c)c[l]>=o&&(c[l]+=i);return wo(this)},t.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),wo(this)},t.totalDuration=function(i){var r=0,o=this,a=o._last,c=Vi,l,u,h;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(h=o.parent;a;)l=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>c&&o._sort&&a._ts&&!o._lock?(o._lock=1,As(o,a,u-a._delay,1)._lock=0):c=u,u<0&&a._ts&&(r-=u,(!h&&!o._dp||h&&h.smoothChildTiming)&&(o._start+=u/o._ts,o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),c=0),a._end>r&&a._ts&&(r=a._end),a=l;Oa(o,o===Ht&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(i){if(Ht._ts&&(sv(Ht,Bh(i,Ht)),iv=ri.frame),ri.frame>=G_){G_+=ai.autoSleep||120;var r=Ht._first;if((!r||!r._ts)&&ai.autoSleep&&ri._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||ri.sleep()}}},e})(vc);wi(Tn.prototype,{_lock:0,_hasPause:0,_forcing:0});var TT=function(e,t,n,i,r,o,a){var c=new Wn(this._pt,e,t,0,1,Xp,null,r),l=0,u=0,h,f,d,_,g,m,p,M;for(c.b=n,c.e=i,n+="",i+="",(p=~i.indexOf("random("))&&(i=za(i)),o&&(M=[n,i],o(M,e,t),n=M[0],i=M[1]),f=n.match(hp)||[];h=hp.exec(i);)_=h[0],g=i.substring(l,h.index),d?d=(d+1)%5:g.substr(-5)==="rgba("&&(d=1),_!==f[u++]&&(m=parseFloat(f[u-1])||0,c._pt={_next:c._pt,p:g||u===1?g:",",s:m,c:_.charAt(1)==="="?Ro(m,_)-m:parseFloat(_)-m,m:d&&d<4?Math.round:0},l=hp.lastIndex);return c.c=l<i.length?i.substring(l,i.length):"",c.fp=a,(Lp.test(i)||p)&&(c.e=0),this._pt=c,c},Vp=function(e,t,n,i,r,o,a,c,l,u){Yt(i)&&(i=i(r||0,e,o));var h=e[t],f=n!=="get"?n:Yt(h)?l?e[t.indexOf("set")||!Yt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](l):e[t]():h,d=Yt(h)?l?IT:Ev:Wp,_;if(dn(i)&&(~i.indexOf("random(")&&(i=za(i)),i.charAt(1)==="="&&(_=Ro(f,i)+(En(f)||0),(_||_===0)&&(i=_))),!u||f!==i||Ep)return!isNaN(f*i)&&i!==""?(_=new Wn(this._pt,e,t,+f||0,i-(f||0),typeof h=="boolean"?LT:Rv,0,d),l&&(_.fp=l),a&&_.modifier(a,this,e),this._pt=_):(!h&&!(t in e)&&Hh(t,i),TT.call(this,e,t,f,i,d,c||ai.stringFilter,l))},AT=function(e,t,n,i,r){if(Yt(e)&&(e=pc(e,r,t,n,i)),!Es(e)||e.style&&e.nodeType||Dn(e)||$_(e))return dn(e)?pc(e,r,t,n,i):e;var o={},a;for(a in e)o[a]=pc(e[a],r,t,n,i);return o},Hp=function(e,t,n,i,r,o){var a,c,l,u;if(si[e]&&(a=new si[e]).init(r,a.rawVars?t[e]:AT(t[e],i,r,o,n),n,i,o)!==!1&&(n._pt=c=new Wn(n._pt,r,e,0,1,a.render,a,0,a.priority),n!==Ua))for(l=n._ptLookup[n._targets.indexOf(r)],u=a._props.length;u--;)l[a._props[u]]=c;return a},Rr,Ep,Gp=function s(e,t,n){var i=e.vars,r=i.ease,o=i.startAt,a=i.immediateRender,c=i.lazy,l=i.onUpdate,u=i.runBackwards,h=i.yoyoEase,f=i.keyframes,d=i.autoRevert,_=e._dur,g=e._startAt,m=e._targets,p=e.parent,M=p&&p.data==="nested"?p.vars.targets:m,w=e._overwrite==="auto"&&!Cp,y=e.timeline,b,S,T,A,v,x,R,L,D,k,z,N,H;if(y&&(!f||!r)&&(r="none"),e._ease=To(r,Na.ease),e._yEase=h?Mv(To(h===!0?r:h,Na.ease)):0,h&&e._yoyo&&!e._repeat&&(h=e._yEase,e._yEase=e._ease,e._ease=h),e._from=!y&&!!i.runBackwards,!y||f&&!i.stagger){if(L=m[0]?Ir(m[0]).harness:0,N=L&&i[L.prop],b=Oh(i,Up),g&&(g._zTime<0&&g.progress(1),t<0&&u&&a&&!d?g.render(-1,!0):g.revert(u&&_?Dh:eT),g._lazy=0),o){if(Pr(e._startAt=Qt.set(m,wi({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!g&&oi(c),startAt:null,delay:0,onUpdate:l&&function(){return Mi(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(An||!a&&!d)&&e._startAt.revert(Dh),a&&_&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&_&&!g){if(t&&(a=!1),T=wi({overwrite:!1,data:"isFromStart",lazy:a&&!g&&oi(c),immediateRender:a,stagger:0,parent:p},b),N&&(T[L.prop]=N),Pr(e._startAt=Qt.set(m,T)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(An?e._startAt.revert(Dh):e._startAt.render(-1,!0)),e._zTime=t,!a)s(e._startAt,At,At);else if(!t)return}for(e._pt=e._ptCache=0,c=_&&oi(c)||c&&!_,S=0;S<m.length;S++){if(v=m[S],R=v._gsap||kp(m)[S]._gsap,e._ptLookup[S]=k={},bp[R.id]&&Cr.length&&Fh(),z=M===m?S:M.indexOf(v),L&&(D=new L).init(v,N||b,e,z,M)!==!1&&(e._pt=A=new Wn(e._pt,v,D.name,0,1,D.render,D,0,D.priority),D._props.forEach(function(F){k[F]=A}),D.priority&&(x=1)),!L||N)for(T in b)si[T]&&(D=Hp(T,b,e,z,v,M))?D.priority&&(x=1):k[T]=A=Vp.call(e,v,T,"get",b[T],z,M,0,i.stringFilter);e._op&&e._op[S]&&e.kill(v,e._op[S]),w&&e._pt&&(Rr=e,Ht.killTweensOf(v,k,e.globalTime(t)),H=!e.parent,Rr=0),e._pt&&c&&(bp[R.id]=1)}x&&Yp(e),e._onInit&&e._onInit(e)}e._onUpdate=l,e._initted=(!e._op||e._pt)&&!H,f&&t<=0&&y.render(Vi,!0,!0)},ET=function(e,t,n,i,r,o,a,c){var l=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,h,f,d;if(!l)for(l=e._ptCache[t]=[],f=e._ptLookup,d=e._targets.length;d--;){if(u=f[d][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Ep=1,e.vars[t]="+=0",Gp(e,a),Ep=0,c?mc(t+" not eligible for reset"):1;l.push(u)}for(d=l.length;d--;)h=l[d],u=h._pt||h,u.s=(i||i===0)&&!r?i:u.s+(i||0)+o*u.c,u.c=n-u.s,h.e&&(h.e=jt(n)+En(h.e)),h.b&&(h.b=u.s+En(h.b))},RT=function(e,t){var n=e[0]?Ir(e[0]).harness:0,i=n&&n.aliases,r,o,a,c;if(!i)return t;r=ka({},t);for(o in i)if(o in r)for(c=i[o].split(","),a=c.length;a--;)r[c[a]]=r[o];return r},CT=function(e,t,n,i){var r=t.ease||i||"power1.inOut",o,a;if(Dn(t))a=n[e]||(n[e]=[]),t.forEach(function(c,l){return a.push({t:l/(t.length-1)*100,v:c,e:r})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:r})},pc=function(e,t,n,i,r){return Yt(e)?e.call(t,n,i,r):dn(e)&&~e.indexOf("random(")?za(e):e},Tv=Np+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",Av={};Gn(Tv+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return Av[s]=1});var Qt=(function(s){K_(e,s);function e(n,i,r,o){var a;typeof i=="number"&&(r.duration=i,i=r,r=null),a=s.call(this,o?i:fc(i))||this;var c=a.vars,l=c.duration,u=c.delay,h=c.immediateRender,f=c.stagger,d=c.overwrite,_=c.keyframes,g=c.defaults,m=c.scrollTrigger,p=c.yoyoEase,M=i.parent||Ht,w=(Dn(n)||$_(n)?tr(n[0]):"length"in i)?[n]:Hi(n),y,b,S,T,A,v,x,R;if(a._targets=w.length?kp(w):mc("GSAP target "+n+" not found. https://gsap.com",!ai.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,_||f||Lh(l)||Lh(u)){if(i=a.vars,y=a.timeline=new Tn({data:"nested",defaults:g||{},targets:M&&M.data==="nested"?M.vars.targets:w}),y.kill(),y.parent=y._dp=Qs(a),y._start=0,f||Lh(l)||Lh(u)){if(T=w.length,x=f&&dv(f),Es(f))for(A in f)~Tv.indexOf(A)&&(R||(R={}),R[A]=f[A]);for(b=0;b<T;b++)S=Oh(i,Av),S.stagger=0,p&&(S.yoyoEase=p),R&&ka(S,R),v=w[b],S.duration=+pc(l,Qs(a),b,v,w),S.delay=(+pc(u,Qs(a),b,v,w)||0)-a._delay,!f&&T===1&&S.delay&&(a._delay=u=S.delay,a._start+=u,S.delay=0),y.to(v,S,x?x(b,v,w):0),y._ease=at.none;y.duration()?l=u=0:a.timeline=0}else if(_){fc(wi(y.vars.defaults,{ease:"none"})),y._ease=To(_.ease||i.ease||"none");var L=0,D,k,z;if(Dn(_))_.forEach(function(N){return y.to(w,N,">")}),y.duration();else{S={};for(A in _)A==="ease"||A==="easeEach"||CT(A,_[A],S,_.easeEach);for(A in S)for(D=S[A].sort(function(N,H){return N.t-H.t}),L=0,b=0;b<D.length;b++)k=D[b],z={ease:k.e,duration:(k.t-(b?D[b-1].t:0))/100*l},z[A]=k.v,y.to(w,z,L),L+=z.duration;y.duration()<l&&y.to({},{duration:l-y.duration()})}}l||a.duration(l=y.duration())}else a.timeline=0;return d===!0&&!Cp&&(Rr=Qs(a),Ht.killTweensOf(w),Rr=0),As(M,Qs(a),r),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(h||!l&&!_&&a._start===rn(M._time)&&oi(h)&&oT(Qs(a))&&M.data!=="nested")&&(a._tTime=-At,a.render(Math.max(0,-u)||0)),m&&cv(Qs(a),m),a}var t=e.prototype;return t.render=function(i,r,o){var a=this._time,c=this._tDur,l=this._dur,u=i<0,h=i>c-At&&!u?c:i<At?0:i,f,d,_,g,m,p,M,w,y;if(!l)lT(this,i,r,o);else if(h!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(f=h,w=this.timeline,this._repeat){if(g=l+this._rDelay,this._repeat<-1&&u)return this.totalTime(g*100+i,r,o);if(f=rn(h%g),h===c?(_=this._repeat,f=l):(m=rn(h/g),_=~~m,_&&_===m?(f=l,_--):f>l&&(f=l)),p=this._yoyo&&_&1,p&&(y=this._yEase,f=l-f),m=Fa(this._tTime,g),f===a&&!o&&this._initted&&_===m)return this._tTime=h,this;_!==m&&(w&&this._yEase&&Sv(w,p),this.vars.repeatRefresh&&!p&&!this._lock&&f!==g&&this._initted&&(this._lock=o=1,this.render(rn(g*_),!0).invalidate()._lock=0))}if(!this._initted){if(uv(this,u?i:f,o,r,h))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&_!==m))return this;if(l!==this._dur)return this.render(i,r,o)}if(this._tTime=h,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=M=(y||this._ease)(f/l),this._from&&(this.ratio=M=1-M),!a&&h&&!r&&!m&&(Mi(this,"onStart"),this._tTime!==h))return this;for(d=this._pt;d;)d.r(M,d.d),d=d._next;w&&w.render(i<0?i:w._dur*w._ease(f/this._dur),r,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(u&&Mp(this,i,r,o),Mi(this,"onUpdate")),this._repeat&&_!==m&&this.vars.onRepeat&&!r&&this.parent&&Mi(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&Mp(this,i,!0,!0),(i||!l)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&Pr(this,1),!r&&!(u&&!a)&&(h||a||p)&&(Mi(this,h===c?"onComplete":"onReverseComplete",!0),this._prom&&!(h<c&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},t.resetTo=function(i,r,o,a,c){_c||ri.wake(),this._ts||this.play();var l=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Gp(this,l),u=this._ease(l/this._dur),ET(this,i,r,o,a,u,l,c)?this.resetTo(i,r,o,a,1):(Xh(this,0),this.parent||av(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?uc(this):this.scrollTrigger&&this.scrollTrigger.kill(!!An),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,Rr&&Rr.vars.overwrite!==!0)._first||uc(this),this.parent&&o!==this.timeline.totalDuration()&&Oa(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,c=i?Hi(i):a,l=this._ptLookup,u=this._pt,h,f,d,_,g,m,p;if((!r||r==="all")&&sT(a,c))return r==="all"&&(this._pt=0),uc(this);for(h=this._op=this._op||[],r!=="all"&&(dn(r)&&(g={},Gn(r,function(M){return g[M]=1}),r=g),r=RT(a,r)),p=a.length;p--;)if(~c.indexOf(a[p])){f=l[p],r==="all"?(h[p]=r,_=f,d={}):(d=h[p]=h[p]||{},_=r);for(g in _)m=f&&f[g],m&&((!("kill"in m.d)||m.d.kill(g)===!0)&&Gh(this,m,"_pt"),delete f[g]),d!=="all"&&(d[g]=1)}return this._initted&&!this._pt&&u&&uc(this),this},e.to=function(i,r){return new e(i,r,arguments[2])},e.from=function(i,r){return dc(1,arguments)},e.delayedCall=function(i,r,o,a){return new e(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(i,r,o){return dc(2,arguments)},e.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new e(i,r)},e.killTweensOf=function(i,r,o){return Ht.killTweensOf(i,r,o)},e})(vc);wi(Qt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Gn("staggerTo,staggerFrom,staggerFromTo",function(s){Qt[s]=function(){var e=new Tn,t=wp.call(arguments,0);return t.splice(s==="staggerFromTo"?5:4,0,0),e[s].apply(e,t)}});var Wp=function(e,t,n){return e[t]=n},Ev=function(e,t,n){return e[t](n)},IT=function(e,t,n,i){return e[t](i.fp,n)},PT=function(e,t,n){return e.setAttribute(t,n)},qh=function(e,t){return Yt(e[t])?Ev:Vh(e[t])&&e.setAttribute?PT:Wp},Rv=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},LT=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Xp=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},qp=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},DT=function(e,t,n,i){for(var r=this._pt,o;r;)o=r._next,r.p===i&&r.modifier(e,t,n),r=o},UT=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?Gh(this,t,"_pt"):t.dep||(n=1),t=i;return!n},NT=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},Yp=function(e){for(var t=e._pt,n,i,r,o;t;){for(n=t._next,i=r;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:o)?t._prev._next=t:r=t,(t._next=i)?i._prev=t:o=t,t=n}e._pt=r},Wn=(function(){function s(t,n,i,r,o,a,c,l,u){this.t=n,this.s=r,this.c=o,this.p=i,this.r=a||Rv,this.d=c||this,this.set=l||Wp,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=s.prototype;return e.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=NT,this.m=n,this.mt=r,this.tween=i},s})();Gn(Np+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(s){return Up[s]=1});Si.TweenMax=Si.TweenLite=Qt;Si.TimelineLite=Si.TimelineMax=Tn;Ht=new Tn({sortChildren:!1,defaults:Na,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});ai.stringFilter=Bp;var Ao=[],Nh={},kT=[],Z_=0,FT=0,gp=function(e){return(Nh[e]||kT).map(function(t){return t()})},Rp=function(){var e=Date.now(),t=[];e-Z_>2&&(gp("matchMediaInit"),Ao.forEach(function(n){var i=n.queries,r=n.conditions,o,a,c,l;for(a in i)o=Ts.matchMedia(i[a]).matches,o&&(c=1),o!==r[a]&&(r[a]=o,l=1);l&&(n.revert(),c&&t.push(n))}),gp("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Z_=e,gp("matchMedia"))},Cv=(function(){function s(t,n){this.selector=n&&Tp(n),this.data=[],this._r=[],this.isReverted=!1,this.id=FT++,t&&this.add(t)}var e=s.prototype;return e.add=function(n,i,r){Yt(n)&&(r=i,i=n,n=Yt);var o=this,a=function(){var l=Ut,u=o.selector,h;return l&&l!==o&&l.data.push(o),r&&(o.selector=Tp(r)),Ut=o,h=i.apply(o,arguments),Yt(h)&&o._r.push(h),Ut=l,o.selector=u,o.isReverted=!1,h};return o.last=a,n===Yt?a(o,function(c){return o.add(null,c)}):n?o[n]=a:a},e.ignore=function(n){var i=Ut;Ut=null,n(this),Ut=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof Qt&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var r=this;if(n?(function(){for(var a=r.getTweens(),c=r.data.length,l;c--;)l=r.data[c],l.data==="isFlip"&&(l.revert(),l.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),c=r.data.length;c--;)l=r.data[c],l instanceof Tn?l.data!=="nested"&&(l.scrollTrigger&&l.scrollTrigger.revert(),l.kill()):!(l instanceof Qt)&&l.revert&&l.revert(n);r._r.forEach(function(u){return u(n,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i)for(var o=Ao.length;o--;)Ao[o].id===this.id&&Ao.splice(o,1)},e.revert=function(n){this.kill(n||{})},s})(),OT=(function(){function s(t){this.contexts=[],this.scope=t,Ut&&Ut.data.push(this)}var e=s.prototype;return e.add=function(n,i,r){Es(n)||(n={matches:n});var o=new Cv(0,r||this.scope),a=o.conditions={},c,l,u;Ut&&!o.selector&&(o.selector=Ut.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(l in n)l==="all"?u=1:(c=Ts.matchMedia(n[l]),c&&(Ao.indexOf(o)<0&&Ao.push(o),(a[l]=c.matches)&&(u=1),c.addListener?c.addListener(Rp):c.addEventListener("change",Rp)));return u&&i(o,function(h){return o.add(null,h)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),zh={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return yv(i)})},timeline:function(e){return new Tn(e)},getTweensOf:function(e,t){return Ht.getTweensOf(e,t)},getProperty:function(e,t,n,i){dn(e)&&(e=Hi(e)[0]);var r=Ir(e||{}).get,o=n?ov:rv;return n==="native"&&(n=""),e&&(t?o((si[t]&&si[t].get||r)(e,t,n,i)):function(a,c,l){return o((si[a]&&si[a].get||r)(e,a,c,l))})},quickSetter:function(e,t,n){if(e=Hi(e),e.length>1){var i=e.map(function(u){return Un.quickSetter(u,t,n)}),r=i.length;return function(u){for(var h=r;h--;)i[h](u)}}e=e[0]||{};var o=si[t],a=Ir(e),c=a.harness&&(a.harness.aliases||{})[t]||t,l=o?function(u){var h=new o;Ua._pt=0,h.init(e,n?u+n:u,Ua,0,[e]),h.render(1,h),Ua._pt&&qp(1,Ua)}:a.set(e,c);return o?l:function(u){return l(e,c,n?u+n:u,a,1)}},quickTo:function(e,t,n){var i,r=Un.to(e,wi((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(c,l,u){return r.resetTo(t,c,l,u)};return o.tween=r,o},isTweening:function(e){return Ht.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=To(e.ease,Na.ease)),W_(Na,e||{})},config:function(e){return W_(ai,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,r=e.defaults,o=e.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!si[a]&&!Si[a]&&mc(t+" effect requires "+a+" plugin.")}),fp[t]=function(a,c,l){return n(Hi(a),wi(c||{},r),l)},o&&(Tn.prototype[t]=function(a,c,l){return this.add(fp[t](a,Es(c)?c:(l=c)&&{},this),l)})},registerEase:function(e,t){at[e]=To(t)},parseEase:function(e,t){return arguments.length?To(e,t):at},getById:function(e){return Ht.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Tn(e),i,r;for(n.smoothChildTiming=oi(e.smoothChildTiming),Ht.remove(n),n._dp=0,n._time=n._tTime=Ht._time,i=Ht._first;i;)r=i._next,(t||!(!i._dur&&i instanceof Qt&&i.vars.onComplete===i._targets[0]))&&As(n,i,i._start-i._delay),i=r;return As(Ht,n,0),n},context:function(e,t){return e?new Cv(e,t):Ut},matchMedia:function(e){return new OT(e)},matchMediaRefresh:function(){return Ao.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||Rp()},addEventListener:function(e,t){var n=Nh[e]||(Nh[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Nh[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:gT,wrapYoyo:_T,distribute:dv,random:mv,snap:pv,normalize:mT,getUnit:En,clamp:hT,splitColor:xv,toArray:Hi,selector:Tp,mapRange:_v,pipe:dT,unitize:pT,interpolate:vT,shuffle:fv},install:tv,effects:fp,ticker:ri,updateRoot:Tn.updateRoot,plugins:si,globalTimeline:Ht,core:{PropTween:Wn,globals:nv,Tween:Qt,Timeline:Tn,Animation:vc,getCache:Ir,_removeLinkedListItem:Gh,reverting:function(){return An},context:function(e){return e&&Ut&&(Ut.data.push(e),e._ctx=Ut),Ut},suppressOverwrites:function(e){return Cp=e}}};Gn("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return zh[s]=Qt[s]});ri.add(Tn.updateRoot);Ua=zh.to({},{duration:0});var BT=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},zT=function(e,t){var n=e._targets,i,r,o;for(i in t)for(r=n.length;r--;)o=e._ptLookup[r][i],o&&(o=o.d)&&(o._pt&&(o=BT(o,i)),o&&o.modifier&&o.modifier(t[i],e,n[r],i))},_p=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,r,o){o._onInit=function(a){var c,l;if(dn(r)&&(c={},Gn(r,function(u){return c[u]=1}),r=c),t){c={};for(l in r)c[l]=t(r[l]);r=c}zT(a,r)}}}},Un=zh.registerPlugin({name:"attr",init:function(e,t,n,i,r){var o,a,c;this.tween=n;for(o in t)c=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(c||0)+"",t[o],i,r,0,0,o),a.op=o,a.b=c,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)An?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},_p("roundProps",Ap),_p("modifiers"),_p("snap",pv))||zh;Qt.version=Tn.version=Un.version="3.13.0";ev=1;Ip()&&Ba();var VT=at.Power0,HT=at.Power1,GT=at.Power2,WT=at.Power3,XT=at.Power4,qT=at.Linear,YT=at.Quad,jT=at.Cubic,ZT=at.Quart,KT=at.Quint,JT=at.Strong,$T=at.Elastic,QT=at.Back,e2=at.SteppedEase,t2=at.Bounce,n2=at.Sine,i2=at.Expo,s2=at.Circ;/*!
 * CSSPlugin 3.13.0
 * https://gsap.com
 *
 * Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Iv,Dr,Ha,Qp,Do,r2,Pv,em,o2=function(){return typeof window<"u"},ir={},Lo=180/Math.PI,Ga=Math.PI/180,Va=Math.atan2,Lv=1e8,tm=/([A-Z])/g,a2=/(left|right|width|margin|padding|x)/i,l2=/[\s,\(]\S/,Rs={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Zp=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},c2=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},u2=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},h2=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},zv=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Vv=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},f2=function(e,t,n){return e.style[t]=n},d2=function(e,t,n){return e.style.setProperty(t,n)},p2=function(e,t,n){return e._gsap[t]=n},m2=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},g2=function(e,t,n,i,r){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(r,o)},_2=function(e,t,n,i,r){var o=e._gsap;o[t]=n,o.renderTransform(r,o)},Gt="transform",li=Gt+"Origin",v2=function s(e,t){var n=this,i=this.target,r=i.style,o=i._gsap;if(e in ir&&r){if(this.tfm=this.tfm||{},e!=="transform")e=Rs[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=nr(i,a)}):this.tfm[e]=o.x?o[e]:nr(i,e),e===li&&(this.tfm.zOrigin=o.zOrigin);else return Rs.transform.split(",").forEach(function(a){return s.call(n,a,t)});if(this.props.indexOf(Gt)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(li,t,"")),e=Gt}(r||t)&&this.props.push(e,t,r[e])},Hv=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},y2=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,r,o;for(r=0;r<e.length;r+=3)e[r+1]?e[r+1]===2?t[e[r]](e[r+2]):t[e[r]]=e[r+2]:e[r+2]?n[e[r]]=e[r+2]:n.removeProperty(e[r].substr(0,2)==="--"?e[r]:e[r].replace(tm,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),r=em(),(!r||!r.isStart)&&!n[Gt]&&(Hv(n),i.zOrigin&&n[li]&&(n[li]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Gv=function(e,t){var n={target:e,props:[],revert:y2,save:v2};return e._gsap||Un.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},Wv,Kp=function(e,t){var n=Dr.createElementNS?Dr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Dr.createElement(e);return n&&n.style?n:Dr.createElement(e)},Gi=function s(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(tm,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&s(e,Wa(t)||t,1)||""},Dv="O,Moz,ms,Ms,Webkit".split(","),Wa=function(e,t,n){var i=t||Do,r=i.style,o=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(Dv[o]+e in r););return o<0?null:(o===3?"ms":o>=0?Dv[o]:"")+e},Jp=function(){o2()&&window.document&&(Iv=window,Dr=Iv.document,Ha=Dr.documentElement,Do=Kp("div")||{style:{}},r2=Kp("div"),Gt=Wa(Gt),li=Gt+"Origin",Do.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Wv=!!Wa("perspective"),em=Un.core.reverting,Qp=1)},Uv=function(e){var t=e.ownerSVGElement,n=Kp("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),r;i.style.display="block",n.appendChild(i),Ha.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),Ha.removeChild(n),r},Nv=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},Xv=function(e){var t,n;try{t=e.getBBox()}catch{t=Uv(e),n=1}return t&&(t.width||t.height)||n||(t=Uv(e)),t&&!t.width&&!t.x&&!t.y?{x:+Nv(e,["x","cx","x1"])||0,y:+Nv(e,["y","cy","y1"])||0,width:0,height:0}:t},qv=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Xv(e))},Uo=function(e,t){if(t){var n=e.style,i;t in ir&&t!==li&&(t=Gt),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(tm,"-$1").toLowerCase())):n.removeAttribute(t)}},Ur=function(e,t,n,i,r,o){var a=new Wn(e._pt,t,n,0,1,o?Vv:zv);return e._pt=a,a.b=i,a.e=r,e._props.push(n),a},kv={deg:1,rad:1,turn:1},x2={grid:1,flex:1},Nr=function s(e,t,n,i){var r=parseFloat(n)||0,o=(n+"").trim().substr((r+"").length)||"px",a=Do.style,c=a2.test(t),l=e.tagName.toLowerCase()==="svg",u=(l?"client":"offset")+(c?"Width":"Height"),h=100,f=i==="px",d=i==="%",_,g,m,p;if(i===o||!r||kv[i]||kv[o])return r;if(o!=="px"&&!f&&(r=s(e,t,n,"px")),p=e.getCTM&&qv(e),(d||o==="%")&&(ir[t]||~t.indexOf("adius")))return _=p?e.getBBox()[c?"width":"height"]:e[u],jt(d?r/_*h:r/100*_);if(a[c?"width":"height"]=h+(f?o:i),g=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!l?e:e.parentNode,p&&(g=(e.ownerSVGElement||{}).parentNode),(!g||g===Dr||!g.appendChild)&&(g=Dr.body),m=g._gsap,m&&d&&m.width&&c&&m.time===ri.time&&!m.uncache)return jt(r/m.width*h);if(d&&(t==="height"||t==="width")){var M=e.style[t];e.style[t]=h+i,_=e[u],M?e.style[t]=M:Uo(e,t)}else(d||o==="%")&&!x2[Gi(g,"display")]&&(a.position=Gi(e,"position")),g===e&&(a.position="static"),g.appendChild(Do),_=Do[u],g.removeChild(Do),a.position="absolute";return c&&d&&(m=Ir(g),m.time=ri.time,m.width=g[u]),jt(f?_*r/h:_&&r?h/_*r:0)},nr=function(e,t,n,i){var r;return Qp||Jp(),t in Rs&&t!=="transform"&&(t=Rs[t],~t.indexOf(",")&&(t=t.split(",")[0])),ir[t]&&t!=="transform"?(r=Mc(e,i),r=t!=="transformOrigin"?r[t]:r.svg?r.origin:jh(Gi(e,li))+" "+r.zOrigin+"px"):(r=e.style[t],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=Yh[t]&&Yh[t](e,t,n)||Gi(e,t)||Fp(e,t)||(t==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?Nr(e,t,r,n)+n:r},b2=function(e,t,n,i){if(!n||n==="none"){var r=Wa(t,e,1),o=r&&Gi(e,r,1);o&&o!==n?(t=r,n=o):t==="borderColor"&&(n=Gi(e,"borderTopColor"))}var a=new Wn(this._pt,e.style,t,0,1,Xp),c=0,l=0,u,h,f,d,_,g,m,p,M,w,y,b;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Gi(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(g=e.style[t],e.style[t]=i,i=Gi(e,t)||i,g?e.style[t]=g:Uo(e,t)),u=[n,i],Bp(u),n=u[0],i=u[1],f=n.match(Eo)||[],b=i.match(Eo)||[],b.length){for(;h=Eo.exec(i);)m=h[0],M=i.substring(c,h.index),_?_=(_+1)%5:(M.substr(-5)==="rgba("||M.substr(-5)==="hsla(")&&(_=1),m!==(g=f[l++]||"")&&(d=parseFloat(g)||0,y=g.substr((d+"").length),m.charAt(1)==="="&&(m=Ro(d,m)+y),p=parseFloat(m),w=m.substr((p+"").length),c=Eo.lastIndex-w.length,w||(w=w||ai.units[t]||y,c===i.length&&(i+=w,a.e+=w)),y!==w&&(d=Nr(e,t,g,w)||0),a._pt={_next:a._pt,p:M||l===1?M:",",s:d,c:p-d,m:_&&_<4||t==="zIndex"?Math.round:0});a.c=c<i.length?i.substring(c,i.length):""}else a.r=t==="display"&&i==="none"?Vv:zv;return Lp.test(i)&&(a.e=0),this._pt=a,a},Fv={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},M2=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=Fv[n]||n,t[1]=Fv[i]||i,t.join(" ")},S2=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,r=t.u,o=n._gsap,a,c,l;if(r==="all"||r===!0)i.cssText="",c=1;else for(r=r.split(","),l=r.length;--l>-1;)a=r[l],ir[a]&&(c=1,a=a==="transformOrigin"?li:Gt),Uo(n,a);c&&(Uo(n,Gt),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Mc(n,1),o.uncache=1,Hv(i)))}},Yh={clearProps:function(e,t,n,i,r){if(r.data!=="isFromStart"){var o=e._pt=new Wn(e._pt,t,n,0,0,S2);return o.u=i,o.pr=-10,o.tween=r,e._props.push(n),1}}},bc=[1,0,0,1,0,0],Yv={},jv=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Ov=function(e){var t=Gi(e,Gt);return jv(t)?bc:t.substr(7).match(Pp).map(jt)},nm=function(e,t){var n=e._gsap||Ir(e),i=e.style,r=Ov(e),o,a,c,l;return n.svg&&e.getAttribute("transform")?(c=e.transform.baseVal.consolidate().matrix,r=[c.a,c.b,c.c,c.d,c.e,c.f],r.join(",")==="1,0,0,1,0,0"?bc:r):(r===bc&&!e.offsetParent&&e!==Ha&&!n.svg&&(c=i.display,i.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(l=1,a=e.nextElementSibling,Ha.appendChild(e)),r=Ov(e),c?i.display=c:Uo(e,"display"),l&&(a?o.insertBefore(e,a):o?o.appendChild(e):Ha.removeChild(e))),t&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},$p=function(e,t,n,i,r,o){var a=e._gsap,c=r||nm(e,!0),l=a.xOrigin||0,u=a.yOrigin||0,h=a.xOffset||0,f=a.yOffset||0,d=c[0],_=c[1],g=c[2],m=c[3],p=c[4],M=c[5],w=t.split(" "),y=parseFloat(w[0])||0,b=parseFloat(w[1])||0,S,T,A,v;n?c!==bc&&(T=d*m-_*g)&&(A=y*(m/T)+b*(-g/T)+(g*M-m*p)/T,v=y*(-_/T)+b*(d/T)-(d*M-_*p)/T,y=A,b=v):(S=Xv(e),y=S.x+(~w[0].indexOf("%")?y/100*S.width:y),b=S.y+(~(w[1]||w[0]).indexOf("%")?b/100*S.height:b)),i||i!==!1&&a.smooth?(p=y-l,M=b-u,a.xOffset=h+(p*d+M*g)-p,a.yOffset=f+(p*_+M*m)-M):a.xOffset=a.yOffset=0,a.xOrigin=y,a.yOrigin=b,a.smooth=!!i,a.origin=t,a.originIsAbsolute=!!n,e.style[li]="0px 0px",o&&(Ur(o,a,"xOrigin",l,y),Ur(o,a,"yOrigin",u,b),Ur(o,a,"xOffset",h,a.xOffset),Ur(o,a,"yOffset",f,a.yOffset)),e.setAttribute("data-svg-origin",y+" "+b)},Mc=function(e,t){var n=e._gsap||new zp(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,r=n.scaleX<0,o="px",a="deg",c=getComputedStyle(e),l=Gi(e,li)||"0",u,h,f,d,_,g,m,p,M,w,y,b,S,T,A,v,x,R,L,D,k,z,N,H,F,$,ne,q,J,re,te,W;return u=h=f=g=m=p=M=w=y=0,d=_=1,n.svg=!!(e.getCTM&&qv(e)),c.translate&&((c.translate!=="none"||c.scale!=="none"||c.rotate!=="none")&&(i[Gt]=(c.translate!=="none"?"translate3d("+(c.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(c.rotate!=="none"?"rotate("+c.rotate+") ":"")+(c.scale!=="none"?"scale("+c.scale.split(" ").join(",")+") ":"")+(c[Gt]!=="none"?c[Gt]:"")),i.scale=i.rotate=i.translate="none"),T=nm(e,n.svg),n.svg&&(n.uncache?(F=e.getBBox(),l=n.xOrigin-F.x+"px "+(n.yOrigin-F.y)+"px",H=""):H=!t&&e.getAttribute("data-svg-origin"),$p(e,H||l,!!H||n.originIsAbsolute,n.smooth!==!1,T)),b=n.xOrigin||0,S=n.yOrigin||0,T!==bc&&(R=T[0],L=T[1],D=T[2],k=T[3],u=z=T[4],h=N=T[5],T.length===6?(d=Math.sqrt(R*R+L*L),_=Math.sqrt(k*k+D*D),g=R||L?Va(L,R)*Lo:0,M=D||k?Va(D,k)*Lo+g:0,M&&(_*=Math.abs(Math.cos(M*Ga))),n.svg&&(u-=b-(b*R+S*D),h-=S-(b*L+S*k))):(W=T[6],re=T[7],ne=T[8],q=T[9],J=T[10],te=T[11],u=T[12],h=T[13],f=T[14],A=Va(W,J),m=A*Lo,A&&(v=Math.cos(-A),x=Math.sin(-A),H=z*v+ne*x,F=N*v+q*x,$=W*v+J*x,ne=z*-x+ne*v,q=N*-x+q*v,J=W*-x+J*v,te=re*-x+te*v,z=H,N=F,W=$),A=Va(-D,J),p=A*Lo,A&&(v=Math.cos(-A),x=Math.sin(-A),H=R*v-ne*x,F=L*v-q*x,$=D*v-J*x,te=k*x+te*v,R=H,L=F,D=$),A=Va(L,R),g=A*Lo,A&&(v=Math.cos(A),x=Math.sin(A),H=R*v+L*x,F=z*v+N*x,L=L*v-R*x,N=N*v-z*x,R=H,z=F),m&&Math.abs(m)+Math.abs(g)>359.9&&(m=g=0,p=180-p),d=jt(Math.sqrt(R*R+L*L+D*D)),_=jt(Math.sqrt(N*N+W*W)),A=Va(z,N),M=Math.abs(A)>2e-4?A*Lo:0,y=te?1/(te<0?-te:te):0),n.svg&&(H=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!jv(Gi(e,Gt)),H&&e.setAttribute("transform",H))),Math.abs(M)>90&&Math.abs(M)<270&&(r?(d*=-1,M+=g<=0?180:-180,g+=g<=0?180:-180):(_*=-1,M+=M<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=h-((n.yPercent=h&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=f+o,n.scaleX=jt(d),n.scaleY=jt(_),n.rotation=jt(g)+a,n.rotationX=jt(m)+a,n.rotationY=jt(p)+a,n.skewX=M+a,n.skewY=w+a,n.transformPerspective=y+o,(n.zOrigin=parseFloat(l.split(" ")[2])||!t&&n.zOrigin||0)&&(i[li]=jh(l)),n.xOffset=n.yOffset=0,n.force3D=ai.force3D,n.renderTransform=n.svg?T2:Wv?Zv:w2,n.uncache=0,n},jh=function(e){return(e=e.split(" "))[0]+" "+e[1]},jp=function(e,t,n){var i=En(t);return jt(parseFloat(t)+parseFloat(Nr(e,"x",n+"px",i)))+i},w2=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Zv(e,t)},Io="0deg",xc="0px",Po=") ",Zv=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,c=n.z,l=n.rotation,u=n.rotationY,h=n.rotationX,f=n.skewX,d=n.skewY,_=n.scaleX,g=n.scaleY,m=n.transformPerspective,p=n.force3D,M=n.target,w=n.zOrigin,y="",b=p==="auto"&&e&&e!==1||p===!0;if(w&&(h!==Io||u!==Io)){var S=parseFloat(u)*Ga,T=Math.sin(S),A=Math.cos(S),v;S=parseFloat(h)*Ga,v=Math.cos(S),o=jp(M,o,T*v*-w),a=jp(M,a,-Math.sin(S)*-w),c=jp(M,c,A*v*-w+w)}m!==xc&&(y+="perspective("+m+Po),(i||r)&&(y+="translate("+i+"%, "+r+"%) "),(b||o!==xc||a!==xc||c!==xc)&&(y+=c!==xc||b?"translate3d("+o+", "+a+", "+c+") ":"translate("+o+", "+a+Po),l!==Io&&(y+="rotate("+l+Po),u!==Io&&(y+="rotateY("+u+Po),h!==Io&&(y+="rotateX("+h+Po),(f!==Io||d!==Io)&&(y+="skew("+f+", "+d+Po),(_!==1||g!==1)&&(y+="scale("+_+", "+g+Po),M.style[Gt]=y||"translate(0, 0)"},T2=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,c=n.rotation,l=n.skewX,u=n.skewY,h=n.scaleX,f=n.scaleY,d=n.target,_=n.xOrigin,g=n.yOrigin,m=n.xOffset,p=n.yOffset,M=n.forceCSS,w=parseFloat(o),y=parseFloat(a),b,S,T,A,v;c=parseFloat(c),l=parseFloat(l),u=parseFloat(u),u&&(u=parseFloat(u),l+=u,c+=u),c||l?(c*=Ga,l*=Ga,b=Math.cos(c)*h,S=Math.sin(c)*h,T=Math.sin(c-l)*-f,A=Math.cos(c-l)*f,l&&(u*=Ga,v=Math.tan(l-u),v=Math.sqrt(1+v*v),T*=v,A*=v,u&&(v=Math.tan(u),v=Math.sqrt(1+v*v),b*=v,S*=v)),b=jt(b),S=jt(S),T=jt(T),A=jt(A)):(b=h,A=f,S=T=0),(w&&!~(o+"").indexOf("px")||y&&!~(a+"").indexOf("px"))&&(w=Nr(d,"x",o,"px"),y=Nr(d,"y",a,"px")),(_||g||m||p)&&(w=jt(w+_-(_*b+g*T)+m),y=jt(y+g-(_*S+g*A)+p)),(i||r)&&(v=d.getBBox(),w=jt(w+i/100*v.width),y=jt(y+r/100*v.height)),v="matrix("+b+","+S+","+T+","+A+","+w+","+y+")",d.setAttribute("transform",v),M&&(d.style[Gt]=v)},A2=function(e,t,n,i,r){var o=360,a=dn(r),c=parseFloat(r)*(a&&~r.indexOf("rad")?Lo:1),l=c-i,u=i+l+"deg",h,f;return a&&(h=r.split("_")[1],h==="short"&&(l%=o,l!==l%(o/2)&&(l+=l<0?o:-o)),h==="cw"&&l<0?l=(l+o*Lv)%o-~~(l/o)*o:h==="ccw"&&l>0&&(l=(l-o*Lv)%o-~~(l/o)*o)),e._pt=f=new Wn(e._pt,t,n,i,l,c2),f.e=u,f.u="deg",e._props.push(n),f},Bv=function(e,t){for(var n in t)e[n]=t[n];return e},E2=function(e,t,n){var i=Bv({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,c,l,u,h,f,d,_;i.svg?(l=n.getAttribute("transform"),n.setAttribute("transform",""),o[Gt]=t,a=Mc(n,1),Uo(n,Gt),n.setAttribute("transform",l)):(l=getComputedStyle(n)[Gt],o[Gt]=t,a=Mc(n,1),o[Gt]=l);for(c in ir)l=i[c],u=a[c],l!==u&&r.indexOf(c)<0&&(d=En(l),_=En(u),h=d!==_?Nr(n,c,l,_):parseFloat(l),f=parseFloat(u),e._pt=new Wn(e._pt,a,c,h,f-h,Zp),e._pt.u=_||0,e._props.push(c));Bv(a,i)};Gn("padding,margin,Width,Radius",function(s,e){var t="Top",n="Right",i="Bottom",r="Left",o=(e<3?[t,n,i,r]:[t+r,t+n,i+n,i+r]).map(function(a){return e<2?s+a:"border"+a+s});Yh[e>1?"border"+s:s]=function(a,c,l,u,h){var f,d;if(arguments.length<4)return f=o.map(function(_){return nr(a,_,l)}),d=f.join(" "),d.split(f[0]).length===5?f[0]:d;f=(u+"").split(" "),d={},o.forEach(function(_,g){return d[_]=f[g]=f[g]||f[(g-1)/2|0]}),a.init(c,d,h)}});var im={name:"css",register:Jp,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,r){var o=this._props,a=e.style,c=n.vars.startAt,l,u,h,f,d,_,g,m,p,M,w,y,b,S,T,A;Qp||Jp(),this.styles=this.styles||Gv(e),A=this.styles.props,this.tween=n;for(g in t)if(g!=="autoRound"&&(u=t[g],!(si[g]&&Hp(g,t,n,i,e,r)))){if(d=typeof u,_=Yh[g],d==="function"&&(u=u.call(n,i,e,r),d=typeof u),d==="string"&&~u.indexOf("random(")&&(u=za(u)),_)_(this,e,g,u,n)&&(T=1);else if(g.substr(0,2)==="--")l=(getComputedStyle(e).getPropertyValue(g)+"").trim(),u+="",er.lastIndex=0,er.test(l)||(m=En(l),p=En(u)),p?m!==p&&(l=Nr(e,g,l,p)+p):m&&(u+=m),this.add(a,"setProperty",l,u,i,r,0,0,g),o.push(g),A.push(g,0,a[g]);else if(d!=="undefined"){if(c&&g in c?(l=typeof c[g]=="function"?c[g].call(n,i,e,r):c[g],dn(l)&&~l.indexOf("random(")&&(l=za(l)),En(l+"")||l==="auto"||(l+=ai.units[g]||En(nr(e,g))||""),(l+"").charAt(1)==="="&&(l=nr(e,g))):l=nr(e,g),f=parseFloat(l),M=d==="string"&&u.charAt(1)==="="&&u.substr(0,2),M&&(u=u.substr(2)),h=parseFloat(u),g in Rs&&(g==="autoAlpha"&&(f===1&&nr(e,"visibility")==="hidden"&&h&&(f=0),A.push("visibility",0,a.visibility),Ur(this,a,"visibility",f?"inherit":"hidden",h?"inherit":"hidden",!h)),g!=="scale"&&g!=="transform"&&(g=Rs[g],~g.indexOf(",")&&(g=g.split(",")[0]))),w=g in ir,w){if(this.styles.save(g),d==="string"&&u.substring(0,6)==="var(--"&&(u=Gi(e,u.substring(4,u.indexOf(")"))),h=parseFloat(u)),y||(b=e._gsap,b.renderTransform&&!t.parseTransform||Mc(e,t.parseTransform),S=t.smoothOrigin!==!1&&b.smooth,y=this._pt=new Wn(this._pt,a,Gt,0,1,b.renderTransform,b,0,-1),y.dep=1),g==="scale")this._pt=new Wn(this._pt,b,"scaleY",b.scaleY,(M?Ro(b.scaleY,M+h):h)-b.scaleY||0,Zp),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){A.push(li,0,a[li]),u=M2(u),b.svg?$p(e,u,0,S,0,this):(p=parseFloat(u.split(" ")[2])||0,p!==b.zOrigin&&Ur(this,b,"zOrigin",b.zOrigin,p),Ur(this,a,g,jh(l),jh(u)));continue}else if(g==="svgOrigin"){$p(e,u,1,S,0,this);continue}else if(g in Yv){A2(this,b,g,f,M?Ro(f,M+u):u);continue}else if(g==="smoothOrigin"){Ur(this,b,"smooth",b.smooth,u);continue}else if(g==="force3D"){b[g]=u;continue}else if(g==="transform"){E2(this,u,e);continue}}else g in a||(g=Wa(g)||g);if(w||(h||h===0)&&(f||f===0)&&!l2.test(u)&&g in a)m=(l+"").substr((f+"").length),h||(h=0),p=En(u)||(g in ai.units?ai.units[g]:m),m!==p&&(f=Nr(e,g,l,p)),this._pt=new Wn(this._pt,w?b:a,g,f,(M?Ro(f,M+h):h)-f,!w&&(p==="px"||g==="zIndex")&&t.autoRound!==!1?h2:Zp),this._pt.u=p||0,m!==p&&p!=="%"&&(this._pt.b=l,this._pt.r=u2);else if(g in a)b2.call(this,e,g,l,M?M+u:u);else if(g in e)this.add(e,g,l||e[g],M?M+u:u,i,r);else if(g!=="parseTransform"){Hh(g,u);continue}w||(g in a?A.push(g,0,a[g]):typeof e[g]=="function"?A.push(g,2,e[g]()):A.push(g,1,l||e[g])),o.push(g)}}T&&Yp(this)},render:function(e,t){if(t.tween._time||!em())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:nr,aliases:Rs,getSetter:function(e,t,n){var i=Rs[t];return i&&i.indexOf(",")<0&&(t=i),t in ir&&t!==li&&(e._gsap.x||nr(e,"x"))?n&&Pv===n?t==="scale"?m2:p2:(Pv=n||{})&&(t==="scale"?g2:_2):e.style&&!Vh(e.style[t])?f2:~t.indexOf("-")?d2:qh(e,t)},core:{_removeProperty:Uo,_getMatrix:nm}};Un.utils.checkPrefix=Wa;Un.core.getStyleSaver=Gv;(function(s,e,t,n){var i=Gn(s+","+e+","+t,function(r){ir[r]=1});Gn(e,function(r){ai.units[r]="deg",Yv[r]=1}),Rs[i[13]]=s+","+e,Gn(n,function(r){var o=r.split(":");Rs[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Gn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){ai.units[s]="px"});Un.registerPlugin(im);var Ti=Un.registerPlugin(im)||Un,qR=Ti.core.Tween;var sm={"10":[1281.1807,441.6121],"11":[423.2194,931.2166],"12":[498,905.6342],"13":[1028.9223,464.939],"14":[202,571.9144],"15":[404,548.1105],"16":[573,683.1],"01":[312.884,398.597],"02":[454.965,318.347],"03":[160,459.7567],"04":[1414.8543,461.1362],"05":[1230.7363,559.3787],"06":[1270.6878,680.1384],"07":[1300.9459,581.3514],"08":[1395.3518,597.3648],"09":[1387.8239,706.8597],A:[168,364.6112],B:[1115.8964,216.0772],C:[1395.9108,281.4312],D:[1074.1771,352.627],E:[279,822.6868],F:[300,564.924],G:[395.3547,117.7985],H:[319,984.89],I:[605,389.2234]};var No=[{id:"01",key:"screen_reel",type:"portfolio",node:"HIT_screen_reel",anchor:[313,410],marker:[313,292],elbows:[],polygon:[[282,368],[319,313],[344,452],[307,508]],ru:{object:"\u041E\u0441\u043D\u043E\u0432\u043D\u043E\u0439 \u043C\u043E\u043D\u0438\u0442\u043E\u0440",title:"\u0428\u043E\u0443\u0440\u0438\u043B",body:"\u0417\u0434\u0435\u0441\u044C \u043C\u043E\u0436\u043D\u043E \u0431\u0443\u0434\u0435\u0442 \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043F\u043E\u0434\u0431\u043E\u0440\u043A\u0443 \u043C\u043E\u0438\u0445 \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0445 \u0448\u043E\u0442\u043E\u0432. \u0414\u043B\u044F \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0444\u0440\u0430\u0433\u043C\u0435\u043D\u0442\u0430 \u044F \u0443\u043A\u0430\u0436\u0443 \u043F\u0440\u043E\u0435\u043A\u0442 \u0438 \u0441\u0432\u043E\u044E \u0440\u043E\u043B\u044C.",note:"\u0412\u0438\u0434\u0435\u043E \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u043E."},en:{object:"Main monitor",title:"Showreel",body:"This is where you\u2019ll be able to watch my reel. Each shot will have a production credit and a note about my role.",note:"Video pending."},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u044D\u043A\u0440\u0430\u043D \u0441\u043B\u0435\u0432\u0430",action:"\u041F\u043B\u0435\u0435\u0440 \u0438 \u0441\u043F\u0438\u0441\u043E\u043A \u043B\u0438\u0447\u043D\u044B\u0445 \u0448\u043E\u0442\u043E\u0432 \u0441 \u0440\u043E\u043B\u044F\u043C\u0438 \u0438 \u0442\u0430\u0439\u043C\u043A\u043E\u0434\u0430\u043C\u0438. \u041F\u043E \u043E\u043A\u043E\u043D\u0447\u0430\u043D\u0438\u0438 \u2014 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043A \u0440\u0430\u0437\u0431\u043E\u0440\u0430\u043C.",related:["02"]},{id:"02",key:"screen_shots",type:"portfolio",node:"HIT_screen_shots",anchor:[455,365],marker:[455,247],elbows:[],polygon:[[364,309],[530,277],[546,421],[380,453]],ru:{object:"\u0412\u0442\u043E\u0440\u043E\u0439 \u043C\u043E\u043D\u0438\u0442\u043E\u0440",title:"\u0420\u0430\u0437\u0431\u043E\u0440\u044B \u0448\u043E\u0442\u043E\u0432",body:"\u041A\u0430\u043A \u043C\u0435\u043D\u044F\u0435\u0442\u0441\u044F \u0438\u0433\u0440\u0430 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436\u0430 \u043E\u0442 \u043F\u0435\u0440\u0432\u043E\u0439 \u043F\u043E\u0437\u044B \u0434\u043E \u0444\u0438\u043D\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F? \u0417\u0434\u0435\u0441\u044C \u043C\u043E\u0436\u043D\u043E \u0431\u0443\u0434\u0435\u0442 \u0441\u0440\u0430\u0432\u043D\u0438\u0442\u044C \u044D\u0442\u0430\u043F\u044B \u0440\u0430\u0431\u043E\u0442\u044B \u043D\u0430\u0434 \u043E\u0434\u043D\u0438\u043C \u0448\u043E\u0442\u043E\u043C.",note:"\u041F\u0440\u0438\u043C\u0435\u0440 \u0448\u043E\u0442\u0430 \u043F\u043E\u043A\u0430 \u043D\u0435 \u0432\u044B\u0431\u0440\u0430\u043D."},en:{object:"Second monitor",title:"Shot breakdowns",body:"How does a performance change from the first pose to the finished movement? This space will show different passes of the same shot.",note:"No sample shot selected yet."},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u044D\u043A\u0440\u0430\u043D \u0441\u043F\u0440\u0430\u0432\u0430",action:"\u041E\u0434\u043D\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0439 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u0440\u0430\u0437\u0440\u0435\u0448\u0451\u043D\u043D\u044B\u0445 \u0432\u0435\u0440\u0441\u0438\u0439 \u043E\u0434\u043D\u043E\u0433\u043E \u0448\u043E\u0442\u0430 \u0441 \u043E\u0431\u0449\u0438\u043C \u0442\u0430\u0439\u043C\u043A\u043E\u0434\u043E\u043C \u0438 \u043F\u043E\u044F\u0441\u043D\u0435\u043D\u0438\u0435\u043C \u0437\u0430\u0434\u0430\u0447\u0438.",related:["01","16"]},{id:"03",key:"neuron",type:"portfolio",node:"HIT_neuron",anchor:[158,425],marker:[71,407],elbows:[],polygon:[[94,394],[131,369],[183,365],[213,396],[219,462],[197,485],[198,515],[129,521],[122,475],[95,458]],ru:{object:"\u0424\u0438\u0433\u0443\u0440\u043A\u0430 \u043D\u0435\u0439\u0440\u043E\u043D\u0430",title:"\xAB\u041D\u0435\u0439\u0440\u043E\u043D\u044B\xBB",body:"\u0412 \xAB\u041D\u0435\u0439\u0440\u043E\u043D\u0430\u0445\xBB \u044F \u0440\u0430\u0431\u043E\u0442\u0430\u043B\u0430 \u0432\u0435\u0434\u0443\u0449\u0438\u043C \u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440\u043E\u043C. \u0412 \u0440\u0430\u0437\u0431\u043E\u0440\u0435 \u0445\u043E\u0447\u0443 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E \u043F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0441\u0432\u043E\u0438 \u0448\u043E\u0442\u044B \u0438 \u0440\u0430\u0441\u0441\u043A\u0430\u0437\u0430\u0442\u044C \u043E \u0440\u0430\u0431\u043E\u0442\u0435 \u0441 \u043A\u043E\u043C\u0430\u043D\u0434\u043E\u0439.",note:"\u041F\u0440\u0438\u043C\u0435\u0440\u044B \u0438 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u0434\u043B\u044F \u043F\u043E\u043A\u0430\u0437\u0430 \u0435\u0449\u0451 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B."},en:{object:"Neuron figurine",title:"\u041D\u0435\u0439\u0440\u043E\u043D\u044B \xB7 Lead Animator",body:"I was the lead animator on \xAB\u041D\u0435\u0439\u0440\u043E\u043D\u044B\xBB. I\u2019ll separate my own shots from examples of how I worked with the team.",note:"Examples and production material are pending."},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u043F\u043E\u0434 \u043B\u0430\u043C\u043F\u043E\u0439",action:"\u0414\u0432\u0435 \u0447\u0430\u0441\u0442\u0438 \u043A\u0435\u0439\u0441\u0430. \u041B\u0438\u0447\u043D\u044B\u0435 \u0448\u043E\u0442\u044B \u0438 \u0440\u0430\u0431\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0449\u0438\u043C \u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440\u043E\u043C. \u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u043A\u043E\u043C\u0430\u043D\u0434\u044B \u043F\u043E\u0434\u043F\u0438\u0441\u0430\u0442\u044C \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E.",related:["02","12"]},{id:"04",key:"snow_globe",type:"portfolio",node:"HIT_snow_globe",anchor:[1434,416],marker:[1473,332],elbows:[],polygon:[[1380,405],[1395,376],[1423,362],[1455,367],[1481,391],[1483,430],[1466,453],[1479,495],[1387,486],[1393,451]],ru:{object:"\u0421\u043D\u0435\u0436\u043D\u044B\u0439 \u0448\u0430\u0440",title:"\xAB\u0413\u0435\u0440\u043E\u0438 \u0410\u0440\u043A\u0442\u0438\u043A\u0438\xBB",body:"\u042F \u0443\u0447\u0430\u0441\u0442\u0432\u043E\u0432\u0430\u043B\u0430 \u0432 \u0440\u0430\u0431\u043E\u0442\u0435 \u043D\u0430\u0434 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u043C \xAB\u0413\u0435\u0440\u043E\u0438 \u0410\u0440\u043A\u0442\u0438\u043A\u0438\xBB.",note:"\u0428\u043E\u0442\u044B \u0438 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u043C\u043E\u0435\u0433\u043E \u0432\u043A\u043B\u0430\u0434\u0430 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u044F \u043F\u043E\u043A\u0430\u0437\u0430."},en:{object:"Snow globe",title:"\u0413\u0435\u0440\u043E\u0438 \u0410\u0440\u043A\u0442\u0438\u043A\u0438",body:"I worked on the production of \xAB\u0413\u0435\u0440\u043E\u0438 \u0410\u0440\u043A\u0442\u0438\u043A\u0438\xBB.",note:"Selected shots and a breakdown of my contribution are pending clearance."},assets:[],position:"\u0421\u0442\u0435\u043B\u043B\u0430\u0436 \xB7 \u0441\u0432\u0435\u0440\u0445\u0443 \u0441\u043F\u0440\u0430\u0432\u0430",action:"\u0421\u043D\u0435\u0433 \u043E\u0441\u0435\u0434\u0430\u0435\u0442 \u0432\u043D\u0443\u0442\u0440\u0438 \u0448\u0430\u0440\u0430, \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u043F\u0440\u043E\u0435\u043A\u0442\u0430 \u0441 \u0434\u043E\u043F\u0443\u0449\u0435\u043D\u043D\u044B\u043C\u0438 \u043A \u043F\u043E\u043A\u0430\u0437\u0443 \u0448\u043E\u0442\u0430\u043C\u0438.",related:[]},{id:"05",key:"comic",type:"portfolio",node:"HIT_comic",anchor:[1232,532],marker:[1143,546],elbows:[],polygon:[[1206,487],[1269,492],[1265,583],[1202,577]],ru:{object:"\u041A\u043E\u043C\u0438\u043A\u0441",title:"\xAB\u0421\u0443\u043F\u0435\u0440\u0433\u0435\u0440\u043E\u0438.\u0440\u0443\xBB",body:"\u042F \u0443\u0447\u0430\u0441\u0442\u0432\u043E\u0432\u0430\u043B\u0430 \u0432 \u0440\u0430\u0431\u043E\u0442\u0435 \u043D\u0430\u0434 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u043C \xAB\u0421\u0443\u043F\u0435\u0440\u0433\u0435\u0440\u043E\u0438.\u0440\u0443\xBB.",note:"\u0428\u043E\u0442\u044B \u0438 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u043C\u043E\u0435\u0433\u043E \u0432\u043A\u043B\u0430\u0434\u0430 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u044F \u043F\u043E\u043A\u0430\u0437\u0430."},en:{object:"Comic book",title:"\u0421\u0443\u043F\u0435\u0440\u0433\u0435\u0440\u043E\u0438.\u0440\u0443",body:"I worked on \xAB\u0421\u0443\u043F\u0435\u0440\u0433\u0435\u0440\u043E\u0438.\u0440\u0443\xBB.",note:"Selected shots and a breakdown of my contribution are pending clearance."},assets:[],position:"\u0421\u0442\u0435\u043B\u043B\u0430\u0436 \xB7 \u0441\u043B\u0435\u0432\u0430 \u0432 \u0441\u0440\u0435\u0434\u043D\u0435\u043C \u0440\u044F\u0434\u0443",action:"\u0420\u0430\u0441\u043A\u0440\u044B\u0442\u044C \u043E\u0431\u043B\u043E\u0436\u043A\u0443 \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u0443 \u043A\u0430\u043C\u0435\u0440\u044B. \u0412\u043D\u0443\u0442\u0440\u0438 \u2014 \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u0445 \u0448\u043E\u0442\u043E\u0432.",related:[]},{id:"06",key:"yellow_road",type:"portfolio",node:"HIT_yellow_road",anchor:[1260,669],marker:[1205,771],elbows:[],polygon:[[1196,706],[1206,653],[1244,632],[1274,602],[1301,623],[1315,663],[1315,719]],ru:{object:"\u0414\u043E\u0440\u043E\u0433\u0430 \u0438\u0437 \u0436\u0451\u043B\u0442\u043E\u0433\u043E \u043A\u0438\u0440\u043F\u0438\u0447\u0430",title:"\xAB\u0412\u043E\u043B\u0448\u0435\u0431\u043D\u0438\u043A \u0418\u0437\u0443\u043C\u0440\u0443\u0434\u043D\u043E\u0433\u043E \u0433\u043E\u0440\u043E\u0434\u0430. \u0414\u043E\u0440\u043E\u0433\u0430 \u0438\u0437 \u0436\u0451\u043B\u0442\u043E\u0433\u043E \u043A\u0438\u0440\u043F\u0438\u0447\u0430\xBB",body:"\u042F \u0443\u0447\u0430\u0441\u0442\u0432\u043E\u0432\u0430\u043B\u0430 \u0432 \u0440\u0430\u0431\u043E\u0442\u0435 \u043D\u0430\u0434 \u044D\u0442\u0438\u043C \u0444\u0438\u043B\u044C\u043C\u043E\u043C. \u041C\u0438\u043D\u0438\u0430\u0442\u044E\u0440\u043D\u0430\u044F \u0434\u043E\u0440\u043E\u0433\u0430 \u043D\u0430 \u043F\u043E\u043B\u043A\u0435 \u043F\u043E\u043C\u043E\u0433\u0430\u0435\u0442 \u043D\u0430\u0439\u0442\u0438 \u0435\u0433\u043E \u0432 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439.",note:"\u0428\u043E\u0442\u044B \u0438 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u043C\u043E\u0435\u0433\u043E \u0432\u043A\u043B\u0430\u0434\u0430 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u044F \u043F\u043E\u043A\u0430\u0437\u0430."},en:{object:"Yellow brick road",title:"\u0412\u043E\u043B\u0448\u0435\u0431\u043D\u0438\u043A \u0418\u0437\u0443\u043C\u0440\u0443\u0434\u043D\u043E\u0433\u043E \u0433\u043E\u0440\u043E\u0434\u0430. \u0414\u043E\u0440\u043E\u0433\u0430 \u0438\u0437 \u0436\u0451\u043B\u0442\u043E\u0433\u043E \u043A\u0438\u0440\u043F\u0438\u0447\u0430",body:"I worked on this film. The little road on the bottom shelf marks its place in my studio.",note:"Selected shots and a breakdown of my contribution are pending clearance."},assets:[],position:"\u0421\u0442\u0435\u043B\u043B\u0430\u0436 \xB7 \u0432\u043D\u0438\u0437\u0443 \u0441\u043B\u0435\u0432\u0430",action:"\u041E\u0442\u0431\u043B\u0435\u0441\u043A \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u043F\u043E \u0438\u0437\u0433\u0438\u0431\u0443 \u0434\u043E\u0440\u043E\u0436\u043A\u0438. \u041E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u0444\u0438\u043B\u044C\u043C\u0430 \u0441 \u0443\u043A\u0430\u0437\u0430\u043D\u0438\u0435\u043C \u043B\u0438\u0447\u043D\u043E\u0433\u043E \u0432\u043A\u043B\u0430\u0434\u0430.",related:[]},{id:"07",key:"storybook",type:"portfolio",node:"HIT_storybook",anchor:[1301,545],marker:[1312,614],elbows:[],polygon:[[1270,496],[1335,504],[1334,594],[1265,584]],ru:{object:"\u0418\u043B\u043B\u044E\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u0430\u044F \u043A\u043D\u0438\u0433\u0430",title:"\xAB\u041C\u0430\u043B\u0443\u0448\u0430\xBB",body:"\u042F \u0443\u0447\u0430\u0441\u0442\u0432\u043E\u0432\u0430\u043B\u0430 \u0432 \u0440\u0430\u0431\u043E\u0442\u0435 \u043D\u0430\u0434 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u043C \xAB\u041C\u0430\u043B\u0443\u0448\u0430\xBB.",note:"\u0428\u043E\u0442\u044B \u0438 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u043C\u043E\u0435\u0433\u043E \u0432\u043A\u043B\u0430\u0434\u0430 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u044F \u043F\u043E\u043A\u0430\u0437\u0430."},en:{object:"Illustrated book",title:"\u041C\u0430\u043B\u0443\u0448\u0430",body:"I worked on \xAB\u041C\u0430\u043B\u0443\u0448\u0430\xBB.",note:"Selected shots and a breakdown of my contribution are pending clearance."},assets:[],position:"\u0421\u0442\u0435\u043B\u043B\u0430\u0436 \xB7 \u0446\u0435\u043D\u0442\u0440 \u0441\u0440\u0435\u0434\u043D\u0435\u0433\u043E \u0440\u044F\u0434\u0430",action:"\u0417\u0435\u043B\u0451\u043D\u0430\u044F \u043A\u043D\u0438\u0433\u0430 \u043F\u0440\u0438\u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F. \u041B\u0438\u0441\u0442\u0430\u043D\u0438\u0435 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u043D\u044B\u0445 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u043E\u0432 \u043F\u0440\u043E\u0435\u043A\u0442\u0430 \u0432 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0435.",related:[]},{id:"08",key:"saturn",type:"portfolio",node:"HIT_saturn",anchor:[1387,545],marker:[1461,571],elbows:[],polygon:[[1339,548],[1361,521],[1396,518],[1430,531],[1423,562],[1403,576],[1410,605],[1363,605],[1370,574],[1339,562]],ru:{object:"\u041C\u043E\u0434\u0435\u043B\u044C \u043F\u043B\u0430\u043D\u0435\u0442\u044B",title:"\xAB\u0421\u0431\u0435\u0436\u0430\u0432\u0448\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430\xBB",body:"\u042F \u0443\u0447\u0430\u0441\u0442\u0432\u043E\u0432\u0430\u043B\u0430 \u0432 \u0440\u0430\u0431\u043E\u0442\u0435 \u043D\u0430\u0434 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u043C \xAB\u0421\u0431\u0435\u0436\u0430\u0432\u0448\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430\xBB.",note:"\u0428\u043E\u0442\u044B \u0438 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u043C\u043E\u0435\u0433\u043E \u0432\u043A\u043B\u0430\u0434\u0430 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u044F \u043F\u043E\u043A\u0430\u0437\u0430."},en:{object:"Planet model",title:"\u0421\u0431\u0435\u0436\u0430\u0432\u0448\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430",body:"I worked on \xAB\u0421\u0431\u0435\u0436\u0430\u0432\u0448\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430\xBB.",note:"Selected shots and a breakdown of my contribution are pending clearance."},assets:[],position:"\u0421\u0442\u0435\u043B\u043B\u0430\u0436 \xB7 \u0441\u043F\u0440\u0430\u0432\u0430 \u0432 \u0441\u0440\u0435\u0434\u043D\u0435\u043C \u0440\u044F\u0434\u0443",action:"\u041A\u043E\u043B\u044C\u0446\u043E \u0441\u043B\u0435\u0433\u043A\u0430 \u043F\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044F. \u041A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u043F\u0440\u043E\u0435\u043A\u0442\u0430 \u0441 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u043C\u0438 \u0448\u043E\u0442\u0430\u043C\u0438.",related:[]},{id:"09",key:"chest",type:"portfolio",node:"HIT_chest",anchor:[1364,681],marker:[1403,789],elbows:[],polygon:[[1319,649],[1335,631],[1372,627],[1423,639],[1436,653],[1436,729],[1403,738],[1318,719]],ru:{object:"\u0421\u0442\u0430\u0440\u0438\u043D\u043D\u044B\u0439 \u0441\u0443\u043D\u0434\u0443\u043A",title:"\xAB\u0411\u043E\u043B\u0430\u0442\xBB",body:"\u042F \u0440\u0430\u0437\u0432\u0438\u0432\u0430\u044E \u043F\u0440\u043E\u0435\u043A\u0442 \u0434\u0435\u0442\u0441\u043A\u043E\u0433\u043E \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u043E\u043D\u043D\u043E\u0433\u043E \u0441\u0435\u0440\u0438\u0430\u043B\u0430 \u043D\u0430 \u043E\u0441\u0435\u0442\u0438\u043D\u0441\u043A\u043E\u043C \u044F\u0437\u044B\u043A\u0435. \u0412 \u0438\u0441\u0442\u043E\u0440\u0438\u0438 \u0411\u043E\u043B\u0430\u0442 \u043D\u0430\u0445\u043E\u0434\u0438\u0442 \u0443 \u0431\u0430\u0431\u0443\u0448\u043A\u0438 \u0438 \u0434\u0435\u0434\u0443\u0448\u043A\u0438 \u0441\u0443\u043D\u0434\u0443\u043A \u0441 \u043A\u043E\u0434\u043E\u0432\u044B\u043C \u0437\u0430\u043C\u043A\u043E\u043C.",note:"\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u043F\u0440\u043E\u0435\u043A\u0442\u0430 \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B."},en:{object:"Antique chest",title:"\u0411\u043E\u043B\u0430\u0442 \xB7 Bolat",body:"I\u2019m developing a children\u2019s animated series in Ossetian. Bolat finds a chest with a combination lock at his grandparents\u2019 house.",note:"Project artwork is pending."},assets:[],position:"\u0421\u0442\u0435\u043B\u043B\u0430\u0436 \xB7 \u0432\u043D\u0438\u0437\u0443 \u0441\u043F\u0440\u0430\u0432\u0430",action:"\u0429\u0435\u043B\u0447\u043E\u043A \u0437\u0430\u043C\u043A\u0430 \u0438 \u043F\u043E\u0434\u044A\u0451\u043C \u043A\u0440\u044B\u0448\u043A\u0438. \u041E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u0430\u0432\u0442\u043E\u0440\u0441\u043A\u043E\u0433\u043E \u043F\u0440\u043E\u0435\u043A\u0442\u0430 \u0441 \u0442\u0435\u043A\u0443\u0449\u0438\u043C \u0441\u0442\u0430\u0442\u0443\u0441\u043E\u043C.",related:["11"]},{id:"10",key:"tram",type:"portfolio",node:"HIT_tram",anchor:[1313,425],marker:[1200,356],elbows:[],polygon:[[1251,390],[1273,377],[1312,378],[1362,349],[1368,359],[1334,381],[1378,397],[1384,464],[1352,478],[1248,457]],ru:{object:"\u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u0442\u0440\u0430\u043C\u0432\u0430\u0439",title:"\xAB\u041F\u0440\u043E\u0433\u0443\u043B\u043A\u0430 \u043F\u043E \u043F\u0440\u043E\u0441\u043F\u0435\u043A\u0442\u0443 \u041C\u0438\u0440\u0430\xBB",body:"\u041C\u043E\u0439 \u043F\u0440\u043E\u0435\u043A\u0442 \u043E \u0412\u043B\u0430\u0434\u0438\u043A\u0430\u0432\u043A\u0430\u0437\u0435. \u0412 \u043D\u0451\u043C \u043C\u043E\u0436\u043D\u043E \u043F\u0440\u043E\u0439\u0442\u0438 \u043F\u043E \u043F\u0440\u043E\u0441\u043F\u0435\u043A\u0442\u0443 \u041C\u0438\u0440\u0430 \u0438 \u0440\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0437\u043D\u0430\u043A\u043E\u043C\u044B\u0435 \u0437\u0434\u0430\u043D\u0438\u044F \u0432 3D.",note:"\u0412 \u044D\u0442\u043E\u0439 \u0432\u0435\u0440\u0441\u0438\u0438 \u043D\u0435\u0442 \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430 \u0432 \u0438\u0433\u0440\u0443."},en:{object:"Red tram",title:"\u041F\u0440\u043E\u0433\u0443\u043B\u043A\u0430 \u043F\u043E \u043F\u0440\u043E\u0441\u043F\u0435\u043A\u0442\u0443 \u041C\u0438\u0440\u0430",body:"My project about Vladikavkaz lets visitors walk down Prospekt Mira and explore the buildings in 3D.",note:"This preview does not open the game."},assets:[],position:"\u0421\u0442\u0435\u043B\u043B\u0430\u0436 \xB7 \u0441\u0432\u0435\u0440\u0445\u0443 \u0441\u043B\u0435\u0432\u0430",action:"\u0412\u0430\u0433\u043E\u043D \u0442\u0438\u0445\u043E \u0437\u0432\u0435\u043D\u0438\u0442. \u0412 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0435 \u2014 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0430 \u043F\u043E \u0412\u043B\u0430\u0434\u0438\u043A\u0430\u0432\u043A\u0430\u0437\u0443. \u0417\u0430\u043F\u0443\u0441\u043A \u0438\u0433\u0440\u044B \u0442\u043E\u043B\u044C\u043A\u043E \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u043C \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435\u043C.",related:[]},{id:"11",key:"slate",type:"portfolio",node:"HIT_slate",anchor:[413,822],marker:[422,931],elbows:[],polygon:[[361,800],[440,773],[449,786],[428,797],[447,794],[463,849],[390,864]],ru:{object:"\u041A\u0438\u043D\u043E\u0445\u043B\u043E\u043F\u0443\u0448\u043A\u0430",title:"\u0421\u0442\u0443\u0434\u0438\u044F Alanima",body:"\u042F \u0441\u043E\u043E\u0441\u043D\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u0438\u0446\u0430 \u0441\u0442\u0443\u0434\u0438\u0438 Alanima. \u0417\u0434\u0435\u0441\u044C \u044F \u0440\u0430\u0441\u0441\u043A\u0430\u0436\u0443 \u043E \u0441\u0442\u0443\u0434\u0438\u0438 \u0438 \u043D\u0430\u0448\u0438\u0445 \u043F\u0440\u043E\u0435\u043A\u0442\u0430\u0445.",note:"\u041F\u0440\u0435\u0437\u0435\u043D\u0442\u0430\u0446\u0438\u044F \u0441\u0442\u0443\u0434\u0438\u0438 \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u0430."},en:{object:"Clapperboard",title:"Alanima studio",body:"I co-founded Alanima. This space is for the studio and our projects.",note:"Studio presentation pending."},assets:[],position:"\u0421\u0442\u043E\u043B\u0438\u043A \xB7 \u043F\u043E \u0446\u0435\u043D\u0442\u0440\u0443",action:"\u0425\u043B\u043E\u043F\u043E\u043A \u0438 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043A \u0441\u0442\u0443\u0434\u0438\u0438, \u0440\u043E\u043B\u0438 \u0441\u043E\u043E\u0441\u043D\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u0438\u0446\u044B \u0438 \u0441\u0442\u0443\u0434\u0438\u0439\u043D\u044B\u043C \u043F\u0440\u043E\u0435\u043A\u0442\u0430\u043C.",related:["09","15"]},{id:"12",key:"microphone",type:"portfolio",node:"HIT_microphone",anchor:[488,768],marker:[578,759],elbows:[],polygon:[[457,739],[492,729],[512,742],[515,786],[498,809],[497,828],[519,838],[518,863],[462,864],[464,838],[476,828],[477,808],[455,794]],ru:{object:"\u041C\u0438\u043A\u0440\u043E\u0444\u043E\u043D",title:"\u041B\u0435\u043A\u0446\u0438\u0438 \u0438 \u0432\u044B\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u044F",body:"\u042F \u0432\u044B\u0441\u0442\u0443\u043F\u0430\u044E \u043D\u0430 \u043A\u043E\u043D\u0444\u0435\u0440\u0435\u043D\u0446\u0438\u044F\u0445 \u0438 \u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0445 \u043C\u0435\u0440\u043E\u043F\u0440\u0438\u044F\u0442\u0438\u044F\u0445. \u0421\u0440\u0435\u0434\u0438 \u043C\u043E\u0438\u0445 \u0442\u0435\u043C \u2014 \u0440\u0430\u0431\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0449\u0435\u0433\u043E \u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440\u0430 \u0438 \u043E\u0446\u0435\u043D\u043A\u0430 \u043A\u0430\u0447\u0435\u0441\u0442\u0432\u0430 \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u0438.",note:"\u0417\u0430\u043F\u0438\u0441\u0438 \u0438 \u0441\u043B\u0430\u0439\u0434\u044B \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B."},en:{object:"Microphone",title:"Talks and teaching",body:"I speak at conferences and educational events about the work of a lead animator and how to assess animation quality.",note:"Recordings and slides are pending."},assets:[],position:"\u0421\u0442\u043E\u043B\u0438\u043A \xB7 \u0441\u043F\u0440\u0430\u0432\u0430",action:"\u041A\u043E\u0440\u043E\u0442\u043A\u043E \u0437\u0430\u0433\u043E\u0440\u0430\u0435\u0442\u0441\u044F \u0438\u043D\u0434\u0438\u043A\u0430\u0442\u043E\u0440. \u0421\u043F\u0438\u0441\u043E\u043A \u0432\u044B\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u0439 \u0441 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u043C\u0438 \u0437\u0430\u043F\u0438\u0441\u044F\u043C\u0438 \u0438 \u0441\u043B\u0430\u0439\u0434\u0430\u043C\u0438.",related:["03"]},{id:"13",key:"journal",type:"portfolio",node:"HIT_journal",anchor:[1045,486],marker:[935,559],elbows:[],polygon:[[995,488],[1037,462],[1099,470],[1102,495],[1064,518],[1027,514],[1016,527],[1005,521],[1009,510],[992,502]],ru:{object:"\u0415\u0436\u0435\u0434\u043D\u0435\u0432\u043D\u0438\u043A",title:"\u041E\u0431\u043E \u043C\u043D\u0435",body:"\u042F \u041C\u0430\u0434\u0438\u043D\u0430 \u0413\u0435\u0440\u0433\u0438\u0435\u0432\u0430, 3D-\u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440 \u0438 \u0432\u0435\u0434\u0443\u0449\u0438\u0439 \u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440. \u0412 \u043F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u0438 \u043E\u043A\u043E\u043B\u043E \u043F\u044F\u0442\u0438 \u043B\u0435\u0442. \u0412 \u043E\u0441\u043D\u043E\u0432\u043D\u043E\u043C \u044F \u0440\u0430\u0431\u043E\u0442\u0430\u044E \u0432 Blender, \u0442\u0430\u043A\u0436\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u044E Maya, Substance Painter \u0438 Marmoset.",note:"\u041F\u043E\u043B\u043D\u0443\u044E \u0438\u0441\u0442\u043E\u0440\u0438\u044E \u043C\u043E\u0435\u0433\u043E \u043F\u0443\u0442\u0438 \u0434\u043E\u0431\u0430\u0432\u043B\u044E \u043F\u043E\u0437\u0436\u0435."},en:{object:"Journal",title:"About me",body:"I\u2019m Madina Gergieva, a 3D animator and lead animator with about five years of experience. I work mainly in Blender and also use Maya, Substance Painter and Marmoset.",note:"A fuller career timeline will follow."},assets:[],position:"\u0421\u043A\u0430\u043C\u044C\u044F \xB7 \u0443 \u043F\u043B\u0435\u0434\u0430",action:"\u0415\u0436\u0435\u0434\u043D\u0435\u0432\u043D\u0438\u043A \u0440\u0430\u0441\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F. \u041A\u0440\u0430\u0442\u043A\u0430\u044F \u0431\u0438\u043E\u0433\u0440\u0430\u0444\u0438\u044F \u0441 \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430\u043C\u0438 \u043A \u043E\u043F\u044B\u0442\u0443, \u0440\u0435\u0437\u044E\u043C\u0435 \u0438 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u0430\u043C.",related:["03","14","15"]},{id:"14",key:"folder",type:"portfolio",node:"HIT_folder",anchor:[197,546],marker:[137,621],elbows:[],polygon:[[125,531],[219,512],[268,549],[270,565],[185,583],[127,551]],ru:{object:"\u0421\u0438\u043D\u044F\u044F \u043F\u0430\u043F\u043A\u0430",title:"\u0420\u0435\u0437\u044E\u043C\u0435",body:"\u0417\u0434\u0435\u0441\u044C \u0431\u0443\u0434\u0443\u0442 \u0434\u0432\u0435 \u0432\u0435\u0440\u0441\u0438\u0438 \u043C\u043E\u0435\u0433\u043E \u0440\u0435\u0437\u044E\u043C\u0435 \u0434\u043B\u044F \u0441\u0442\u0443\u0434\u0438\u0439 \u0438 \u0440\u0435\u043A\u0440\u0443\u0442\u0435\u0440\u043E\u0432.",note:"\u0424\u0430\u0439\u043B\u044B PDF \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B."},en:{object:"Blue document folder",title:"R\xE9sum\xE9",body:"My r\xE9sum\xE9 will be available here in Russian and English.",note:"No PDFs are attached yet."},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u0443 \u043B\u0435\u0432\u043E\u0433\u043E \u043A\u0440\u0430\u044F",action:"\u0412\u044B\u0431\u043E\u0440 \u044F\u0437\u044B\u043A\u0430 \u0438 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 PDF. \u0421\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u0435 \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u0440\u0438 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u044E\u0449\u0435\u0433\u043E \u0444\u0430\u0439\u043B\u0430.",related:["13","15"]},{id:"15",key:"phone",type:"portfolio",node:"HIT_phone",anchor:[402,544],marker:[366,632],elbows:[],polygon:[[361,545],[415,532],[443,538],[444,546],[386,564],[363,554]],ru:{object:"\u0421\u043C\u0430\u0440\u0442\u0444\u043E\u043D",title:"\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u044B",body:"\u0417\u0434\u0435\u0441\u044C \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043C\u043E\u0438 \u0440\u0430\u0431\u043E\u0447\u0438\u0435 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u044B \u0438 \u0441\u0441\u044B\u043B\u043A\u0438 \u043D\u0430 \u043F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0435 \u043F\u0440\u043E\u0444\u0438\u043B\u0438.",note:"\u0410\u0434\u0440\u0435\u0441\u0430 \u0438 \u0441\u0441\u044B\u043B\u043A\u0438 \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B."},en:{object:"Phone",title:"Contact",body:"This is where you\u2019ll find my work contact details and professional profiles.",note:"Contact details and links are pending."},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u043F\u0435\u0440\u0435\u0434 \u043F\u0443\u043B\u044C\u0442\u043E\u043C",action:"\u042D\u043A\u0440\u0430\u043D \u043F\u0440\u043E\u0441\u044B\u043F\u0430\u0435\u0442\u0441\u044F. \u0421\u043F\u0438\u0441\u043E\u043A \u043F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u044B\u0445 \u0441\u043F\u043E\u0441\u043E\u0431\u043E\u0432 \u0441\u0432\u044F\u0437\u0438 \u0441 \u044F\u0432\u043D\u043E\u0439 \u043A\u043D\u043E\u043F\u043A\u043E\u0439 \u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F \u0430\u0434\u0440\u0435\u0441\u0430.",related:["14"]},{id:"16",key:"controller",type:"portfolio",node:"HIT_controller",anchor:[396,502],marker:[484,596],elbows:[[446,523]],polygon:[[341,484],[426,467],[463,510],[456,522],[370,538],[341,523],[336,501]],ru:{object:"\u041C\u044B\u0448\u044C \u0438 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u0430",title:"\u041A\u0430\u043A \u044F \u0430\u043D\u0438\u043C\u0438\u0440\u0443\u044E",body:"\u0412 Maya \u0438 Blender \u044F \u0432\u044B\u0441\u0442\u0430\u0432\u043B\u044F\u044E \u043F\u043E\u0437\u044B \u043C\u044B\u0448\u044C\u044E, \u043F\u0440\u0430\u0432\u043B\u044E \u043A\u043B\u044E\u0447\u0435\u0432\u044B\u0435 \u043A\u0430\u0434\u0440\u044B \u0438 \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u044E \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u0441 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B. \u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0438, \u043A\u0430\u043A \u043C\u0435\u043D\u044F\u0435\u0442\u0441\u044F \u0440\u0438\u0442\u043C \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F \u043D\u0430 \u0447\u0435\u0442\u044B\u0440\u0451\u0445 \u044D\u0442\u0430\u043F\u0430\u0445.",note:"\u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0439 \u044D\u0442\u0430\u043F\u044B \u043D\u0430 \u043F\u0430\u0443\u0437\u0435, \u0447\u0442\u043E\u0431\u044B \u0441\u0440\u0430\u0432\u043D\u0438\u0442\u044C \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435."},en:{object:"Mouse and keyboard",title:"How I animate",body:"In Maya and Blender I pose the character and edit keys with my mouse, then start playback from the keyboard. Compare four stages of animation.",note:"Switch stages on pause to compare the motion."},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u043F\u043E\u0434 \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u0430\u043C\u0438",action:"\u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u044C \u0447\u0435\u0442\u044B\u0440\u0435 \u0432\u0435\u0440\u0441\u0438\u0438 \u043E\u0434\u043D\u043E\u0433\u043E \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0431\u0435\u0437 \u0441\u043C\u0435\u043D\u044B \u043A\u0430\u043C\u0435\u0440\u044B. \u0421\u043E\u0445\u0440\u0430\u043D\u044F\u0442\u044C \u0442\u0435\u043A\u0443\u0449\u0443\u044E \u0444\u0430\u0437\u0443 \u043F\u0440\u0438 \u0441\u043C\u0435\u043D\u0435 \u044D\u0442\u0430\u043F\u0430.",related:["02"]},{id:"A",key:"desk_lamp",type:"atmosphere",node:"HIT_desk_lamp",anchor:[177,313],marker:[89,273],elbows:[],polygon:[[77,345],[91,291],[121,261],[171,252],[193,280],[219,294],[243,323],[212,342],[130,366],[123,332],[147,286],[106,313],[93,365],[92,501],[124,512],[122,537],[55,540],[54,508],[74,500]],ru:{object:"\u041D\u0430\u0441\u0442\u043E\u043B\u044C\u043D\u0430\u044F \u043B\u0430\u043C\u043F\u0430",title:"\u0421\u0432\u0435\u0442 \u043D\u0430 \u0441\u0442\u043E\u043B\u0435",body:"\u0421\u0440\u0430\u0432\u043D\u0438 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u0435 \u0432\u043E\u0437\u043B\u0435 \u0444\u0438\u0433\u0443\u0440\u043A\u0438 \u043D\u0435\u0439\u0440\u043E\u043D\u0430 \u0438 \u0441\u0438\u043D\u0435\u0439 \u043F\u0430\u043F\u043A\u0438.",note:""},en:{object:"Desk lamp",title:"Desk light",body:"Compare the light around the neuron and the blue folder.",note:""},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u043B\u0435\u0432\u044B\u0439 \u043A\u0440\u0430\u0439",action:"\u0421\u0432\u0435\u0442\u0438\u043B\u044C\u043D\u0438\u043A \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0435\u0442\u0441\u044F \u043D\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043C\u043E \u043E\u0442 \u0441\u043E\u043B\u043D\u0446\u0430. \u041C\u0435\u043D\u044F\u0435\u0442\u0441\u044F \u0441\u0432\u0435\u0442 \u043D\u0430 \u0441\u0442\u043E\u043B\u0435, \u043D\u0435 \u044D\u043A\u0441\u043F\u043E\u0437\u0438\u0446\u0438\u044F \u0432\u0441\u0435\u0439 \u043A\u043E\u043C\u043D\u0430\u0442\u044B.",related:[]},{id:"B",key:"window",type:"atmosphere",node:"HIT_window",anchor:[1112,281],marker:[1158,175],elbows:[],polygon:[[997,113],[1188,140],[1206,220],[1256,340],[1246,431],[1189,425],[1171,380],[1133,377],[1020,372],[1014,413],[917,405],[919,259]],ru:{object:"\u041E\u043A\u043D\u043E",title:"\u041F\u043E\u0433\u043E\u0434\u0430 \u0437\u0430 \u043E\u043A\u043D\u043E\u043C",body:"\u0412\u044B\u0431\u0435\u0440\u0438 \u043F\u043E\u0433\u043E\u0434\u0443 \u0438 \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0438 \u043D\u0430 \u0421\u0442\u043E\u043B\u043E\u0432\u0443\u044E \u0433\u043E\u0440\u0443 \u0447\u0435\u0440\u0435\u0437 \u0441\u0442\u0435\u043A\u043B\u043E.",note:""},en:{object:"Window",title:"Weather",body:"Change the weather over Table Mountain.",note:""},assets:[],position:"\u041E\u043A\u043D\u043E \xB7 \u0441\u0442\u0435\u043A\u043B\u043E \u043D\u0430\u0434 \u0440\u0430\u0434\u0438\u043E",action:"\u042F\u0441\u043D\u043E, \u0434\u043E\u0436\u0434\u044C \u0438\u043B\u0438 \u0441\u043D\u0435\u0433 \u0437\u0430 \u0441\u0442\u0435\u043A\u043B\u043E\u043C. \u0420\u0430\u043C\u0430, \u0448\u0442\u043E\u0440\u044B \u0438 \u0440\u0430\u0434\u0438\u043E \u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F \u043F\u0435\u0440\u0435\u0434 \u043E\u0441\u0430\u0434\u043A\u0430\u043C\u0438.",related:[]},{id:"C",key:"wall_clock",type:"atmosphere",node:"HIT_wall_clock",anchor:[1407,253],marker:[1344,183],elbows:[],polygon:[[1348,228],[1376,197],[1402,170],[1427,175],[1428,201],[1458,222],[1466,269],[1444,308],[1393,319],[1351,287]],ru:{object:"\u041D\u0430\u0441\u0442\u0435\u043D\u043D\u044B\u0435 \u0447\u0430\u0441\u044B",title:"\u0412\u0440\u0435\u043C\u044F \u0441\u0443\u0442\u043E\u043A",body:"\u0412\u044B\u0431\u0435\u0440\u0438 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u0435 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439. \u0421\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u043B\u0430\u043C\u043F\u044B \u0438 \u0433\u0438\u0440\u043B\u044F\u043D\u0434\u044B \u043C\u043E\u0436\u043D\u043E \u043C\u0435\u043D\u044F\u0442\u044C \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E.",note:""},en:{object:"Wall clock",title:"Time of day",body:"Choose the light in the room. The lamp and string lights have separate controls.",note:""},assets:[],position:"\u041F\u0440\u0430\u0432\u0430\u044F \u0441\u0442\u0435\u043D\u0430 \xB7 \u043D\u0430\u0434 \u0448\u0430\u0440\u043E\u043C",action:"\u0414\u0435\u043D\u044C, \u0437\u0430\u043A\u0430\u0442, \u043D\u043E\u0447\u044C. \u041C\u0435\u043D\u044F\u044E\u0442\u0441\u044F \u043D\u0435\u0431\u043E \u0438 \u043A\u043B\u044E\u0447\u0435\u0432\u043E\u0439 \u0441\u0432\u0435\u0442, \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u0435\u043B\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u044E\u0442\u0441\u044F.",related:[]},{id:"D",key:"radio",type:"atmosphere",node:"HIT_radio",anchor:[1070,409],marker:[974,368],elbows:[],polygon:[[1021,384],[1051,376],[1125,384],[1136,400],[1136,452],[1018,438]],ru:{object:"\u0420\u0430\u0434\u0438\u043E\u043F\u0440\u0438\u0451\u043C\u043D\u0438\u043A",title:"\u0420\u0430\u0434\u0438\u043E \xB7 Amber Lines",body:"\u0412 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439 \u0437\u0432\u0443\u0447\u0438\u0442 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u0430\u043B\u044C\u043D\u0430\u044F \u0442\u0435\u043C\u0430 Amber Lines. \u041C\u043E\u0436\u043D\u043E \u0432\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443 \u0438 \u0441\u043B\u0443\u0448\u0430\u0442\u044C \u0442\u043E\u043B\u044C\u043A\u043E \u043A\u043E\u043C\u043D\u0430\u0442\u0443 \u0438 \u0443\u043B\u0438\u0446\u0443.",note:"\u0422\u0440\u0438 \u0440\u0435\u0433\u0443\u043B\u044F\u0442\u043E\u0440\u0430 \u0433\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u0438 \u043D\u0430\u0445\u043E\u0434\u044F\u0442\u0441\u044F \u0440\u044F\u0434\u043E\u043C \u0441 \u043A\u043D\u043E\u043F\u043A\u043E\u0439 \u0437\u0432\u0443\u043A\u0430."},en:{object:"Radio",title:"Radio \xB7 Amber Lines",body:"Amber Lines is the instrumental theme of my workshop. Turn off the music to hear just the room and the street outside.",note:"Adjust the three levels using the sliders beside the sound button."},assets:[],position:"\u041F\u043E\u0434\u043E\u043A\u043E\u043D\u043D\u0438\u043A \xB7 \u043B\u0435\u0432\u0435\u0435 \u0431\u0430\u0448\u043D\u0438",action:"\u041C\u0443\u0437\u044B\u043A\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E \u044F\u0432\u043D\u043E\u0439 \u043A\u043E\u043C\u0430\u043D\u0434\u0435. \u0414\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u043F\u043E\u0441\u0442\u043E\u044F\u043D\u043D\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438. \u041D\u0435 \u0437\u0432\u0443\u0447\u0438\u0442 \u0432 \u0441\u043A\u0440\u044B\u0442\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0435.",related:[]},{id:"E",key:"cat",type:"atmosphere",node:"HIT_cat",anchor:[307,744],marker:[144,672],elbows:[],polygon:[[201,733],[244,707],[299,698],[311,706],[363,712],[354,758],[334,781],[233,787],[199,762]],ru:{object:"\u0421\u043F\u044F\u0449\u0438\u0439 \u043A\u043E\u0442",title:"\u041F\u043E\u0433\u043B\u0430\u0434\u0438\u0442\u044C \u043A\u043E\u0442\u0430",body:"\u041A\u043E\u0442 \u0441\u0432\u0435\u0440\u043D\u0443\u043B\u0441\u044F \u0432 \u043A\u0440\u0435\u0441\u043B\u0435. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0433\u043E \u043F\u043E\u0433\u043B\u0430\u0434\u0438\u0442\u044C. \u0412 3D \u043E\u043D \u0447\u0443\u0442\u044C \u0448\u0435\u0432\u0435\u043B\u044C\u043D\u0451\u0442 \u0443\u0445\u043E\u043C \u0438 \u0441\u043D\u043E\u0432\u0430 \u0437\u0430\u0441\u043D\u0451\u0442.",note:""},en:{object:"Sleeping cat",title:"Pet the cat",body:"The cat is curled up in the armchair. Try a gentle pat. In 3D, one ear will twitch before the cat dozes off again.",note:""},assets:[],position:"\u041A\u0440\u0435\u0441\u043B\u043E \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u043B\u0435\u0432\u044B\u0439 \u0443\u0433\u043E\u043B",action:"\u041A\u043E\u0442 \u0448\u0435\u0432\u0435\u043B\u0438\u0442 \u0443\u0445\u043E\u043C \u0438 \u0437\u0430\u0442\u0438\u0445\u0430\u0435\u0442. \u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0430\u044F \u0440\u0435\u0430\u043A\u0446\u0438\u044F \u043F\u043E\u0441\u043B\u0435 \u043F\u0430\u0443\u0437\u044B.",related:[]},{id:"F",key:"cup",type:"atmosphere",node:"HIT_cup",anchor:[308,531],marker:[308,613],elbows:[],polygon:[[271,512],[292,500],[334,504],[334,540],[349,547],[345,563],[286,567],[271,546]],ru:{object:"\u0427\u0430\u0448\u043A\u0430",title:"\u041F\u0435\u0440\u0435\u0440\u044B\u0432 \u043D\u0430 \u0447\u0430\u0439",body:"\u041F\u043E\u043A\u0430 \u044F \u0440\u0430\u0431\u043E\u0442\u0430\u044E, \u0447\u0430\u0439 \u043F\u043E\u043D\u0435\u043C\u043D\u043E\u0433\u0443 \u043E\u0441\u0442\u044B\u0432\u0430\u0435\u0442.",note:""},en:{object:"Teacup",title:"Tea break",body:"My tea cools as I animate.",note:""},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u0441\u043B\u0435\u0432\u0430 \u043E\u0442 \u043F\u0443\u043B\u044C\u0442\u0430",action:"\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u044D\u0442\u0430\u043F \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u0438. \u041F\u0430\u0443\u0437\u0430 \u043C\u0435\u0436\u0434\u0443 \u043F\u0440\u0430\u0432\u043A\u0430\u043C\u0438, \u0432\u0437\u0433\u043B\u044F\u0434 \u043D\u0430 \u0447\u0430\u0448\u043A\u0443 \u0438 \u043E\u0431\u0440\u0430\u0442\u043D\u043E \u043D\u0430 \u044D\u043A\u0440\u0430\u043D.",related:[]},{id:"G",key:"fairy_lights",type:"atmosphere",node:"HIT_fairy_lights",anchor:[385,121],marker:[324,62],elbows:[],polygon:[[55,217],[115,184],[137,148],[201,152],[274,122],[358,109],[444,95],[524,62],[587,71],[659,35],[669,63],[610,103],[560,116],[517,107],[448,137],[381,144],[313,160],[264,168],[193,196],[146,187],[126,226],[68,248]],ru:{object:"\u0413\u0438\u0440\u043B\u044F\u043D\u0434\u0430",title:"\u041E\u0433\u043E\u043D\u044C\u043A\u0438 \u043D\u0430\u0434 \u0441\u0442\u043E\u043B\u043E\u043C",body:"\u0412\u043A\u043B\u044E\u0447\u0438 \u0438\u043B\u0438 \u043F\u0440\u0438\u0433\u043B\u0443\u0448\u0438 \u043E\u0433\u043E\u043D\u044C\u043A\u0438 \u043D\u0430\u0434 \u0434\u043E\u0441\u043A\u043E\u0439 \u0441 \u0440\u0438\u0441\u0443\u043D\u043A\u0430\u043C\u0438.",note:""},en:{object:"String lights",title:"Fairy lights",body:"Light up or dim the bulbs above the sketches.",note:""},assets:[],position:"\u041B\u0435\u0432\u0430\u044F \u0441\u0442\u0435\u043D\u0430 \xB7 \u043D\u0430\u0434 \u0440\u0438\u0441\u0443\u043D\u043A\u0430\u043C\u0438",action:"\u041D\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043C\u044B\u0439 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u0435\u043B\u044C \u0433\u0438\u0440\u043B\u044F\u043D\u0434\u044B. \u0411\u0435\u0437 \u043C\u0435\u0440\u0446\u0430\u043D\u0438\u044F \u0438 \u0441\u0442\u0440\u043E\u0431\u043E\u0441\u043A\u043E\u043F\u0430.",related:[]},{id:"H",key:"sketchbook",type:"atmosphere",node:"HIT_sketchbook",anchor:[328,850],marker:[277,936],elbows:[],polygon:[[266,835],[297,814],[339,808],[360,812],[391,868],[447,857],[468,877],[409,881],[383,879],[309,890]],ru:{object:"\u0421\u043A\u0435\u0442\u0447\u0431\u0443\u043A",title:"\u0420\u0438\u0441\u0443\u043D\u043A\u0438",body:"\u041B\u0438\u0441\u0442\u0430\u0439 \u0444\u0440\u0430\u0433\u043C\u0435\u043D\u0442\u044B \u043A\u043E\u043D\u0446\u0435\u043F\u0442\u0430 \u043A\u043E\u043C\u043D\u0430\u0442\u044B. \u041D\u0430 \u0441\u0442\u043E\u043B\u0438\u043A\u0435 \u0432\u0438\u0434\u0435\u043D \u0441\u043A\u0435\u0442\u0447\u0431\u0443\u043A, \u0430 \u043D\u0430\u0434 \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u0430\u043C\u0438 \u0437\u0430\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u044B \u0444\u0430\u0437\u044B \u043F\u0440\u044B\u0436\u043A\u0430.",note:"\u042D\u0442\u043E \u0434\u0435\u0442\u0430\u043B\u0438 \u043A\u043E\u043D\u0446\u0435\u043F\u0442\u0430. \u041F\u043E\u0434\u0431\u043E\u0440\u043A\u0430 \u043C\u043E\u0438\u0445 \u0440\u0438\u0441\u0443\u043D\u043A\u043E\u0432 \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u0430."},en:{object:"Sketchbook",title:"Sketches",body:"Browse details of the room concept. The sketchbook sits on the low table. A sequence of poses is pinned above the screens.",note:"These are concept details. My own drawings have not been added yet."},assets:[],position:"\u0421\u0442\u043E\u043B\u0438\u043A \xB7 \u0441\u043B\u0435\u0432\u0430",action:"\u041B\u0438\u0441\u0442\u0430\u0442\u044C \u0440\u0438\u0441\u0443\u043D\u043A\u0438 \u0432 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E\u043C \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0449\u0438\u043A\u0435 \u0441 \u0432\u043E\u0437\u0432\u0440\u0430\u0442\u043E\u043C \u043A \u0442\u043E\u043C\u0443 \u0436\u0435 \u043C\u0430\u0441\u0448\u0442\u0430\u0431\u0443 \u043A\u043E\u043C\u043D\u0430\u0442\u044B.",related:[]},{id:"I",key:"madina",type:"atmosphere",node:"HIT_madina",anchor:[599,380],marker:[720,313],elbows:[],polygon:[[521,344],[530,309],[566,291],[594,264],[641,258],[681,310],[680,363],[637,399],[684,445],[661,524],[652,570],[607,591],[538,588],[482,667],[512,683],[505,712],[415,728],[408,707],[436,678],[486,553],[532,536],[481,504],[490,480],[523,484],[499,461],[533,430],[542,447],[573,452],[577,411],[539,395]],ru:{object:"\u041C\u0430\u0434\u0438\u043D\u0430",title:"\u041F\u043E\u0437\u0434\u043E\u0440\u043E\u0432\u0430\u0442\u044C\u0441\u044F",body:"\u0412 3D \u044F \u043E\u0442\u043E\u0440\u0432\u0443\u0441\u044C \u043E\u0442 \u0440\u0430\u0431\u043E\u0442\u044B, \u043E\u0431\u0435\u0440\u043D\u0443\u0441\u044C \u043A \u0442\u0435\u0431\u0435 \u0438 \u0443\u043B\u044B\u0431\u043D\u0443\u0441\u044C. \u0417\u0434\u0435\u0441\u044C \u043C\u043E\u0436\u043D\u043E \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0434\u0432\u0435 \u0443\u0442\u0432\u0435\u0440\u0436\u0434\u0451\u043D\u043D\u044B\u0435 \u043F\u043E\u0437\u044B.",note:"\u041A\u0430\u0434\u0440\u044B \u0438\u0437 \u043A\u043E\u043D\u0446\u0435\u043F\u0442\u043E\u0432 v0.2. \u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u043D\u0430 \u043E\u0431\u0449\u0435\u043C \u043F\u043B\u0430\u043D\u0435 \u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F \u043F\u0440\u0435\u0436\u043D\u0435\u0439."},en:{object:"Madina",title:"Say hello",body:"In 3D I\u2019ll pause, turn to you and smile. Here you can compare the two approved poses.",note:"Still frames from v0.2. The main room stays unchanged."},assets:[],position:"\u041A\u0440\u0435\u0441\u043B\u043E \u0443 \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u043E\u0432",action:"\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0432\u0437\u0433\u043B\u044F\u0434, \u0437\u0430\u0442\u0435\u043C \u043F\u043B\u0435\u0447\u0438 \u0438 \u043A\u043E\u0440\u043F\u0443\u0441. \u0423\u043B\u044B\u0431\u043A\u0430 \u0438 \u043C\u044F\u0433\u043A\u0438\u0439 \u0432\u043E\u0437\u0432\u0440\u0430\u0442. \u041D\u0435 \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u0442\u044C \u043E\u0434\u043D\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u043E \u0441 \u0447\u0430\u0435\u043F\u0438\u0442\u0438\u0435\u043C.",related:[]}];var cm,bm=!0,um=0,Kt=ti[2].v.slice(),Nn=2,sf=Kt,fi=0,$a=0,kt=-1;function Zh(s){Nn=s,Zn=s===3||s===4||s===6,Ei=s===5,fi=0,kt=-1,Kt=ti[s].v.slice(),il()}var We=new yo,ae=null,Yi=!1,Or=!1,hm=!1,Yn="",rm=0,Wt=null,Qa=()=>ae?ae.play:Wt?Wt.play:Ae==="16"||ht===5?yt:Yi,Wi=()=>!Or&&(ae?ae.play:Qa()||Ae!=="16"&&We.active),tn,ty=!1,Kv=!1,rr=D_(),Zt,B=s=>document.getElementById(s),Ri=B("viewport"),lt=B("scene"),an=B("card"),ci=B("directory"),Fo=s=>No.find(e=>e.id===s),Dt=s=>'<svg aria-hidden="true"><use href="#'+s+'"/></svg>',_n=0,xn="ru",Ae="",jn="",ht=0,Za="",Xt=!1,Ke=!1,Mm=!1,Ps=!0,Ls=!0,Zn=!1,Ei=!1,ls=!0,pt=0,yt=!1,Rn=3,Y=(s,e)=>xn==="ru"?s:e,zo=matchMedia("(prefers-reduced-motion:reduce)").matches,I2=["Blocking","Spline","Polish","Final"],vn=fo.clamp,P2={},cs={},Br=[],Sc={},ny=[],Sm={},wm={},Xe=new Je,L2=new Je,D2=new U,Xa=new Gl,pn=new El,St=new bs(-1,1,1,-1,.1,80),et,ui,Pt,Jt,wc,ct,el,Oo,sr=new bs(-1,1,1,-1,.1,80),U2=matchMedia("(pointer:coarse)"),Jv=()=>Math.min(innerWidth,innerHeight)<555||U2.matches&&Math.min(innerWidth,innerHeight)<880;function N2(){let s=Math.min(Xe.x/ue.w,Xe.y/ue.h)*540;return sr.left=-(sr.right=Xe.x/s),sr.bottom=-(sr.top=Xe.y/s),sr.position.copy(St.position),sr.quaternion.copy(St.quaternion),sr.updateProjectionMatrix(),sr.updateMatrixWorld(),sr}var kr=!1,Kh=!1,iy=!1,en="auto",om=!1,Jh=["auto","eco","detail"];try{let s=localStorage.getItem("madina.render");Jh.includes(s)&&(en=s)}catch{}function k2(s){if(Jh.includes(s)){en=s;try{localStorage.setItem("madina.render",en)}catch{}tn?.reset(),yn()}}Xa.layers.enable(2);var Ya=fo.degToRad,$v=new Sr,sy=new Fe,F2=new wn;function O2(s=St){s.updateMatrixWorld(),$v.setFromProjectionMatrix(sy.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)),ui.updateMatrixWorld();for(let e of Br){let t=e.material?.uniforms?.part?.value,n=e.userData.living?(t===20?114:t===32?42:t===38||t===43?32:180)/270:1e-4;e.visible=e.children.length>0||!bm&&e.userData.living||$v.intersectsBox(F2.copy(e.geometry.boundingBox).expandByScalar(n).applyMatrix4(e.matrixWorld))}}function qa(){for(let s of Br)s.visible=!0}var ry=[[768,512,1650,1480,0,30],[420,410,820,564,-4,21],[1320,542,575,586,-21,14],[1045,330,786,600,-4,16],[314,779,661,414,7,23]],ue={x:768,y:512,z:682,w:1650,h:1480,yaw:0,a:30,zoom:1},Tm=()=>new U(768,62/.96,0).divideScalar(270);function B2(s,e,t=0){return Tm().add(new U(s-768,(512-e)*.96+t*.28,(e-512)*.28+t*.96).divideScalar(270))}function oy(s){if(Ke){let[t,n]=sm[s.id]||s.anchor;return[Xe.x/2+(t-ue.x)*qn,Xe.y/2+(n-ue.y)*qn]}let e=cs[s.id].getWorldPosition(D2).project(St);return[(1+e.x)*Xe.x/2,(1-e.y)*Xe.y/2]}var qn=1;function as(s=!0){if(!(!Xt||!Xe.x||!Xe.y)){if(qn=Math.min(Xe.x/ue.w,Xe.y/ue.h)*ue.zoom,Ke)B("flat").style.cssText="width:"+1650*qn+"px;height:"+1480*qn+"px;left:"+(Xe.x/2-(ue.x+57)*qn)+"px;top:"+(Xe.y/2-(ue.y+228)*qn)+"px";else{let e=Xe.x/qn/540,t=Xe.y/qn/540;Object.assign(St,{left:-e,right:e,top:t,bottom:-t}),St.rotation.set(-Ya(ue.a),Ya(ue.yaw),0,"YXZ"),St.position.copy(B2(ue.x,ue.y,ue.z)).add(new U(0,0,14).applyQuaternion(St.quaternion)),St.updateProjectionMatrix(),St.updateMatrixWorld(),s&&yn()}ae||sl()}}var ko=!1,fm=0,dm=0,pm=0,nl,or=0,zr=null,Xn=Math.min(1.7,devicePixelRatio),am,mm,gm=0,ay=location.hash==="#qa"&&new URLSearchParams(location.search).get("clip")==="0"?!1:null;function $h(){am?.removeEventListener("change",$h),am=matchMedia("(resolution: "+devicePixelRatio+"dppx)"),am.addEventListener("change",$h),Xn=Math.min(1.7,devicePixelRatio),Ka=!1,Xt&&(tn?.reset(),ji())}$h();window.addEventListener("resize",()=>{Xn!==Math.min(1.7,devicePixelRatio)&&$h()});var Ka=!1,Xi=!1,Tc,Ai=!1;function Ja(){clearTimeout(Tc),Xi=!1,rr.settle(or),yn()}function Qh(){!et||Ke||!ct||(Xi||(Ka=nl.info().high),Xi=!0,clearTimeout(Tc),Tc=setTimeout(()=>{rf()||Ja()},150))}function yn(){!Ke&&Xt&&!Vo.open&&nl.request()}function ef(s={}){if(Vo.open)return{reused:!1};if(s.id&&us&&z2(s.begin),ae?s.id&&!Or&&Ey(s.begin):s.id&&!Or&&uy(s.begin),!ae&&s.id&&Wi()){let p=Lt?Math.max(0,(s.begin-Lt)*.001):0;if(Lt=s.begin,Wt){let M=Math.min(Wt.end,We.frame+p*24);We.step((M-We.frame)/24,!0),pt=We.frame/1440,M>=Wt.end&&(Wt.play=!1,Lt=0,Sy())}else if(Ae==="16")pt+=p/60,pt>=1&&(pt=1,yt=!1,Lt=0,ur());else{let M=p;for(;We.active&&M>.1;)We.step(.1,Qa()),M-=.1;We.step(M,Qa()),pt=We.frame/1440;let w=We.response;Yn&&Ae===Yn&&(!w||w.id===Ae&&w.age>w.wait+1.49)&&(Yn="",Ii(Ic(Ae)))}di(!1)}else Wi()||(Lt=0);if(!Ai){let p=ae?en==="detail":ht===5&&_n||Ae==="I"||Ae==="16"||ue.zoom>1.3,M=!p&&Wi()&&!Ae&&ue.zoom<=1.3,w=Math.max(1,Xe.x*Xe.y);s.slow&&(om=!0),(s.high||s.recovered)&&(om=!1),kr=en==="eco"||en==="auto"&&om;let y=Jv(),b=en==="eco"?y?245e3:277e3:kr&&y?278e3:kr?415e3:y?457e3:246e4,S=kr&&en!=="detail"&&!ae,T=Wi()&&!Ae&&ue.zoom<=1.3&&(ht===0||ht===5&&_n===4),A=Wi()&&(ht===5&&[1,2,3].includes(_n)||Ae==="I"||Ae==="16"),v=en==="eco"?21e4:y?238e3:26e4,x=M&&en!=="detail"?Math.min(Xn,Math.sqrt(b/w)):Xn;S&&T&&(x=Math.min(Xn,Math.sqrt(v/w))),S&&A&&(x=Math.min(Xn,Math.sqrt((y?351e3:34e4)/w)));let L=us&&en!=="detail"&&(kr||s.costly)&&!Ka?Math.min(Xn,Math.sqrt((en==="eco"?92500:112e3)/w)):!Xi||p||Ka||en==="detail"?x:Math.min(x,Math.max(.85,Math.min(1,864/Xe.x))),D=et.getSize(L2);(L!==et.getPixelRatio()||D.x!==Xe.x||D.y!==Xe.y)&&et.setDrawingBufferSize(Xe.x,Xe.y,L)}et.setRenderTarget(null);let e=performance.now();if(pm=e-(s.begin??e),!Ai){let p=ry.findIndex(S=>Math.abs(S[4]-ue.yaw)<1e-5&&Math.abs(S[5]-ue.a)<1e-5),M=Wi()||Ti.isTweening(Jt.rotation)||Ti.isTweening(wc.rotation)||Ae==="I"||Ae==="16"||Ae==="E",w=en!=="detail"&&Xi&&!Ka&&Ae!=="I"&&Ae!=="16"&&ue.zoom<=1.3&&!Ti.isTweening(Jt.rotation),y=ue.yaw>=-43&&ue.yaw<=16&&ue.a>=10&&ue.a<=32,b=zr!==null&&p>=0&&!M;ct.choose(b||p>=0&&!M?p:w&&y?6:-1)}dm=performance.now()-e;let t=lt.width*lt.height,n=ae?.play&&[3,4].includes(ae.index)&&t<=7e5,i=ae?.play&&en!=="detail"&&!Ai&&t<=26e5&&(n||ae.weight===0||ae.weight===1)&&ue.zoom>=1&&ue.zoom<=1.1,r=i&&n,o=i?N2():St;Ai&&ct.info().active!==6?qa():O2(o),Kh=!Ai&&!Ae&&(ht===0||ht===5&&_n===4||!!us)&&Wi()&&qn*et.getPixelRatio()<=.65&&(kr||Jv()&&en==="auto"),!Ai&&!ae&&en!=="detail"&&kr&&Wi()&&(Ae==="I"||Ae==="16"||ht===5&&[1,2,3].includes(_n))&&(Kh=!0),Zt.overview(Kh),Jt.userData.greet(),ct.trace(Pt,!Ai&&!Ae&&ue.w/ue.zoom>900);let a=ae?ae.motion&&!i:rf()||Ci.size>0,c=Ti.isTweening(Jt.rotation),l=Ti.isTweening(wc.rotation),u=c&&s.costly&&!tn.info().cache&&!Ei&&!yt&&!Ai&&Kv;c&&(Kv=!1);let h=ae?.play||Wi()||We.active||ht===5&&!Ae&&!!_n||Ae==="16"&&pt>0&&pt<1,f=ae&&!ae.play||fi||Ai||ty||a||l||u?"":c?"face":h?"stroke":Ei?"fx":"",d=!i&&(ay??(!Ai&&s.costly&&(!f||f!==tn.info().mode)&&(ue.w<1260||ue.zoom>1.15||Ae==="I"||Ae==="16")));gm=d?mm.apply(sy,lt.width,lt.height):0,um=bm&&!Ai?cm.apply(St,lt.width,lt.height):0;let _=performance.now();fm=_-(s.begin??_);try{tn.render(f,[r?"dusk":Nn,Za,r?!1:Zn,Ei,ls,Ps,Ls,ct.info().active,Ae,f==="fx"?pt:0],[el,Oo],o,i?ue.zoom:1,r?ae.weight:null)}finally{cm.restore(),d&&mm.restore()}let g=tn.info().hit,m;if(s.id&&(rr.active()||!ef.done)&&(m=rr.submit({...s,commands:_,prep:fm,prepareLOD:dm,prepareSize:pm,flight:or,culled:gm,dpr:Xn,deviceDpr:devicePixelRatio,lodFull:![5,6].includes(ct.info().active),dprFull:et.getPixelRatio()===Xn,full:!Xi&&![5,6].includes(ct.info().active)&&et.getPixelRatio()===Xn,light:Ps,night:Zn,fairy:Ls,hover:Za,face:Jt.rotation.y,hand:Pt.position.toArray(),ear:wc.rotation.y,motion:!!(a||Wi()||Ei||c||l),view:ht,opened:Ae,phase:pt,stage:Rn,rain:Ei,steam:ls,skipped:um,dual:tn.info().dual,buffer:[lt.width,lt.height],slot:ct.info().active,tri:et.info.render.triangles,reused:g,layer:tn.info().mode,pose:[ue.x,ue.y,ue.w,ue.yaw,ue.a,ue.zoom,ue.z,ue.h]}),ef.done=!0),s.id&&B("flat").classList.contains("opening")){let p=m,M=()=>{Lt=0,B("flat").hidden=!0,B("flat").classList.remove("opening"),B("loading").hidden=!0};m=w=>{p?.(w),M()},nl.info().failed&&requestAnimationFrame(M)}return{done:m,reused:g}}function ji(){Xe.set(Ri.clientWidth,Ri.clientHeight),ae&&Object.assign(ue,Ay(Dd(ae.time,zo))),as()}new ResizeObserver(()=>{(Xe.x!==Ri.clientWidth||Xe.y!==Ri.clientHeight)&&ji()}).observe(Ri);function ly(s){let e=Ri.getBoundingClientRect(),t=Math.min(s.width/ue.w,s.height/ue.h)*ue.zoom;if(!Ke&&!zo&&t>0&&e.width&&e.height){let n=new U((e.left+e.width/2-s.left-s.width/2)/t,(s.top+s.height/2-e.top-e.height/2)/t,0).applyQuaternion(St.quaternion);ue.x+=n.x,ue.y+=-.96*n.y+.28*n.z,ue.z+=.28*n.y+.96*n.z,ue.zoom=t/Math.min(e.width/ue.w,e.height/ue.h)}Xe.set(Ri.clientWidth,Ri.clientHeight)}var us=null;function rf(){return!!us||Ti.isTweening(ue)}function of(){us=null,Ti.killTweensOf(ue)}function z2(s){if(!us||!Xe.x||!Xe.y)return;us.step(s,Xe.x,Xe.y,ue)>=1?(us=null,zr=null,clearTimeout(Tc),Xi=!1,rr.settle(or)):nl.request(),as(!1)}function tf(s){return s*s*(3-2*s)}function Ii(s,e=!1){of(),ko=!1,or++,Ds("");let t=Object.keys(s).length===1;zr=t?s.zoom??null:null;let n={...ue,...s};if(zo){Object.assign(ue,s),zr=null,as(),Ja();return}let i=f=>Math.min(Xe.x/f.w,Xe.y/f.h),r=i(ue)*ue.zoom,o=i(n)*n.zoom,a=Math.hypot(n.x-ue.x,n.y-ue.y,n.z-ue.z),c=a/(ue.w+n.w),l=Math.abs(n.yaw-ue.yaw)+Math.abs(n.a-ue.a),u=e?.24:vn(.39+.23*Math.abs(Math.log(o/r))+.46*c+.003*l,.41,1.08),h=vn((c-.19)*.9,0,.68);if(!Ke&&!t&&Xe.x&&Xe.y){if(a+l+Math.abs(Math.log(o/r))<1e-5){Object.assign(ue,s),as(),Ja();return}Qh(),us=Vm(ue,s,u,h,performance.now()),yn();return}ko=!0,Qh(),Ti.to(ue,{...s,duration:u,ease:e?"power2.out":tf,onUpdate:function(){let f=e?1-(1-this.progress())**3:tf(this.progress());ue.zoom=r*Math.pow(o/r,f)*Math.exp(-h*16*f*f*(1-f)*(1-f))/i(ue),ko=this.time()<.012,as()},onComplete:()=>{Object.assign(ue,s),ue.zoom=n.zoom,ko=!1,zr=null,as(),Ja()}})}var cy={5:[265,165,1114,18,-9,284,180],6:[1046,397,335,13,-34,790,495],7:[278,327,779,11,-18,298,186],8:[375,323,607,15,12,373,233],9:[728,532,308,15,-25,462,289],10:[261,156,1111,27,16,408,255]};function hi(s){if(s===5&&_n===4)return hi(0);if(s===5&&_n){let[c,l,u,h,f,d,_]=cy[_n]||(_n===1?[600,386,638,10,-30,176,174]:_n===3?[576,356,606,14,-24,350,291]:[532,265,527,25,-35,153,119]),g=l-62/.96;return{x:c,y:512-g*.96+u*.28,z:g*.28+u*.96,w:d,h:_,a:h,yaw:f,zoom:1}}if(s===5)return{x:537,y:512-(297-62/.96)*.96+614*.28,z:(297-62/.96)*.28+614*.96,w:495,h:413,yaw:0,a:30,zoom:1};if(!s&&Ke)return{x:768,y:512,z:0,w:1650,h:1480,yaw:0,a:30,zoom:1};if(!s)return{x:768,y:512,z:682,w:1650,h:1480,yaw:0,a:30,zoom:1};let[e,t,n,i,r,o]=ry[s],a=[0,604,724,506,1142][s];if(!Ke){let c=ui.getObjectByName(["Overview","Desk","Shelf","WindowView","LoungeView"][s]),l=c.getWorldPosition(new U).add(new U(0,0,-14).applyQuaternion(c.getWorldQuaternion(new vt))).sub(Tm()).multiplyScalar(270);e=768+l.x,t=512-l.y*.96+l.z*.28,a=l.y*.28+l.z*.96}return{x:e,y:t,z:a,w:n,h:i,yaw:r,a:o,zoom:1}}function Ac(s){Xt&&(lr(),ol(!1),ht=s,yt=!1,Lt=0,!Ke&&Zt&&(pt=We.frame/1440,Rn=3,di(!1)),cr(),ji(),Ii(hi(s)),bn())}function Ec(s,e=!1){Xt&&(lr(),Yn="",of(),Ii({zoom:vn((zr??ue.zoom)*s,.72,4.7)},e))}function V2(s){for(;s;){if(s.userData.zone)return s.userData.zone;s=s.parent}return""}var H2=["#ffce98,#8dd0d9","#a2e8ef,#1e95c6","#ffc467,#d95667","#ff9c79,#625897","#667bd0,#212859","#92b6c8,#395362","#edf8ff,#899cce"],Qv=s=>'<span class="sample" style="background:linear-gradient(28deg,'+H2[s]+')"></span>',Cs=0,af=2;function Am(){let s=B("look").getBoundingClientRect(),e=B("skies");e.style.right=Math.max(9,Math.min(innerWidth-e.offsetWidth-10,innerWidth-s.right))+"px",e.style.top=Math.max(8,Math.min(innerHeight-e.offsetHeight-9,s.bottom+7))+"px"}function ar(s=!1){B("skies").hidden=!0,B("look").setAttribute("aria-expanded","false"),s&&B("look").focus()}function lf(){let s=B("sky");s.hidden=Ke,s.innerHTML=Dt(Zn?"sun":"moon"),s.title=Zn?Y("\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0437\u0430\u043A\u0430\u0442","Sunset"):Y("\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0432\u0435\u0447\u0435\u0440\u043D\u0438\u0439 \u0441\u0432\u0435\u0442","Evening light"),s.setAttribute("aria-label",s.title),B("look").innerHTML=Qv(Nn)+ti[Nn][xn]+"<i></i>";let e=Y("\u0421\u0432\u0435\u0442 \u0438 \u043F\u043E\u0433\u043E\u0434\u0430","Light and weather");B("look").title=e,B("look").setAttribute("aria-label",e+" \xB7 "+ti[Nn][xn]),B("skies").setAttribute("aria-label",e),B("skies").innerHTML='<div class="cardtop"><b>'+e+'</b><button id="hideSkies" aria-label="'+Y("\u0417\u0430\u043A\u0440\u044B\u0442\u044C","Close")+'">'+Dt("cross")+'</button></div><div class="slist">'+ti.map((t,n)=>'<button data-preset="'+n+'" aria-pressed="'+(n===Nn)+'">'+Qv(n)+t[xn]+"</button>").join("")+'</div><button id="cycle" aria-pressed="'+(kt>=0)+'">'+(kt>=0?"\u2161 "+Y("\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043F\u043E\u043A\u0430\u0437","Stop tour"):Dt("play")+Y("\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0432\u0441\u0435","Play all")+"<small>70 "+Y("\u0441","s")+"</small>")+"</button>",B("skies").hidden||Am()}function Em(){Ft.switchAir(Kt),ct.climate.value.fromArray(Kt),ct.update(Kt[4],Ps,Ls,Kt[7]),el&&(el.visible=Kt[3]+Kt[7]>1e-4);let s=Kt[0],e=Kt[1],t=Kt[2],n=Kt[3],i=Kt[7],r=Math.max(0,1-Kt[4]-.06*s-t-.86*n-.72*i),o=Math.max(0,1-s-e-t-n-r-i),a=(h,f,d,_,g,m,p)=>Math.round(o*h+r*f+s*d+e*_+t*g+i*m+n*p),c=(h,f,d)=>"rgb("+h+" "+f+" "+d+")",l=c(a(153,83,194,95,34,101,132),a(83,65,136,137,45,129,140),a(106,108,133,147,86,143,181)),u=c(a(86,32,104,37,8,24,44),a(37,28,66,63,12,39,48),a(62,58,87,81,35,57,84));document.body.style.background="radial-gradient(ellipse at 50% 46%,"+l+","+u+")"}function il(){lf(),document.body.classList.toggle("twilight",Zn),Em(),et.toneMappingExposure=Zn?.65:.76}function Vr(s,e=1.85,t=!1){!Xt||Ke||!ti[s]||(t||(kt=-1),s<5&&(af=s),Nn=s,Zn=s===3||s===4||s===6,Ei=s===5,fi=zo&&!t?0:e,$a=0,sf=Kt.slice(),Cs=0,fi||(Kt=ti[s].v.slice()),il(),(Ae==="B"||Ae==="C")&&ur(),yn(),bn())}function uy(s){if(!fi&&kt<0)return;let e=Cs?Math.max(0,(s-Cs)/1e3):0;for(Cs=s;e>1e-8&&(fi||kt>=0);){let t=e;kt>=0&&(t=Math.min(t,(Math.floor((kt+3)/10)+1)*10-3-kt,70-kt)),e-=t,G2(t,s)}}function G2(s,e){if(fi){$a+=s;let t=Math.min(1,$a/fi),n=t*t*t*(10+t*(-15+6*t));Kt=sf.map((i,r)=>i+(ti[Nn].v[r]-i)*n),t>=1&&(fi=0,Kt=ti[Nn].v.slice()),Em()}if(kt>=0){let t=Math.floor((kt+3)/10);kt+=s;let n=Math.floor((kt+3)/10);kt>=70?(kt=-1,lf()):n>t&&(Vr(n%7,3,!0),Cs=e)}}B("sky").onclick=()=>Vr(Zn?2:3);B("look").onclick=()=>{if(!B("skies").hidden){ar();return}B("skies").hidden=!1,B("look").setAttribute("aria-expanded","true"),Am(),B("skies").querySelector("[data-preset][aria-pressed=true]")?.focus()};B("skies").onclick=s=>{let e=s.target.closest("button");e&&(ar(!0),e.dataset.preset&&Vr(+e.dataset.preset),e.id==="cycle"&&(kt>=0?(kt=-1,lf()):(kt=0,Vr(0,1.35,!0))))};window.addEventListener("resize",()=>{B("skies").hidden||Am()});document.addEventListener("pointerdown",s=>{!B("skies").hidden&&!s.target.closest("#look,#skies")&&ar()});var W2=new Fe,X2=new gs;function Rm(s,e,t=!1){if(!Xt)return"";if(Ke){let o=32,a="";for(let c of No){let[l,u]=oy(c),h=Math.hypot(l-s,u-e);h<o&&(o=h,a=c.id)}return a}Xa.setFromCamera({x:s/Xe.x*2-1,y:1-e/Xe.y*2},St);let n=[Fr];for(let o of Br){if(o.parent.userData.name==="Pen display")continue;let a=W2.copy(o.matrixWorld).invert();X2.copy(Xa.ray).applyMatrix4(a).intersectsBox(o.geometry.boundingBox)&&n.push(o)}let i=Xa.intersectObjects(n,!1)[0],r=Xa.intersectObject(cs.I.children[0],!1)[0];if(i?.object===Fr)return"16";if(r&&(!i||r.distance<i.distance+.02))return"I";if(i&&i.object.userData.hit)return i.object.userData.hit;if(t)return"";for(let o of Xa.intersectObjects(ny,!1))if((!i||o.distance<i.distance+.02)&&o.object.userData.id!=="G")return o.object.userData.id;return""}var Nt=-1,tl=!0,hy=["I","16","E","B"],fy="madina.visit.24";try{tl=localStorage.getItem(fy)!=="seen"}catch{}var Cm=s=>({I:Y("\u041F\u043E\u0437\u0434\u043E\u0440\u043E\u0432\u0430\u0442\u044C\u0441\u044F \u0441 \u041C\u0430\u0434\u0438\u043D\u043E\u0439","Say hello to Madina"),E:Y("\u041F\u043E\u0433\u043B\u0430\u0434\u0438\u0442\u044C \u043A\u043E\u0442\u0430","Pet the cat"),B:Y("\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u043F\u043E\u0433\u043E\u0434\u0443","Change the weather"),A:Y("\u041D\u0430\u0441\u0442\u043E\u043B\u044C\u043D\u0430\u044F \u043B\u0430\u043C\u043F\u0430","Desk lamp"),D:Y("\u0420\u0430\u0434\u0438\u043E \xB7 Amber Lines","Radio \xB7 Amber Lines"),F:Y("\u041F\u0435\u0440\u0435\u0440\u044B\u0432 \u043D\u0430 \u0447\u0430\u0439","Take a tea break"),16:Y("\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u044D\u0442\u0430\u043F\u044B \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u0438","See the animation stages")})[s]||Fo(s)[xn].title;function dy(s,e){s.onfocus=s.onmouseenter=()=>Ds(e,s.offsetLeft,s.offsetTop-13),s.onblur=s.onmouseleave=()=>Ds("")}function py(){let s=tl&&Xt&&!Ke;document.body.classList.toggle("invited",s),B("invite").hidden=B("hintPins").hidden=!s,s&&(B("helloTitle").innerHTML=Y("\u041F\u0440\u0438\u0432\u0435\u0442, <span>\u044F \u041C\u0430\u0434\u0438\u043D\u0430</span>","Hi, <span>I\u2019m Madina</span>"),B("helloBody").textContent=Y("\u042F 3D-\u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440. \u0425\u043E\u0447\u0435\u0448\u044C \u0443\u0432\u0438\u0434\u0435\u0442\u044C, \u043A\u0430\u043A \u044F \u0440\u0430\u0431\u043E\u0442\u0430\u044E?","I bring characters to life in 3D. Want to see what\u2019s on my desk?"),B("begin").innerHTML=Y("\u041D\u0430\u0447\u0430\u0442\u044C \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0443","Take a tour")+Dt("ahead"),B("skip").textContent=Y("\u041F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C","Skip"),B("hintPins").replaceChildren(...["I","E","B"].map(e=>{let t=document.createElement("button");return t.dataset.pin=e,t.innerHTML=Dt("sun"),t.setAttribute("aria-label",Cm(e)),dy(t,e),t.onclick=()=>Zi(e),t})),sl())}function q2(){if(B("hintPins").hidden)return;let s=Math.min(1,qn*2.35);for(let e of B("hintPins").children){let t=e.dataset.pin,n=wm[t];if(!n)continue;let[i,r]=t==="I"?[31,-58]:t==="E"?[-40,-25]:[14,-16];e.style.left=vn(n[0]+i*s,23,Xe.x-23)+"px",e.style.top=vn(n[1]+r*s,23,Xe.y-23)+"px"}}function lr(){if(!(!tl||!Xt||Ke)){tl=!1,Ds(""),py();try{localStorage.setItem(fy,"seen")}catch{}ji()}}B("skip").onclick=()=>{lr(),B("meet").focus({preventScroll:!0})};B("begin").onclick=()=>my();function my(){!Xt||Ke||(Ae&&ol(!1),ar(),jn="",ht=0,yt=!1,Rn=3,Zi("I",0),Pm=hi(0),ja=B("menu"))}function Y2(){let s=Y(["\u0417\u0430 \u043C\u043E\u0438\u043C \u0441\u0442\u043E\u043B\u043E\u043C","\u041A\u043B\u044E\u0447\u0435\u0432\u0430\u044F \u043F\u043E\u0437\u0430","\u0422\u0438\u0445\u0438\u0439 \u0441\u043E\u0441\u0435\u0434","\u0417\u0430 \u043E\u043A\u043D\u043E\u043C"],["At my desk","A key pose","My quiet neighbour","Outside the window"]),e=Y(["\u042F \u041C\u0430\u0434\u0438\u043D\u0430, 3D-\u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440. \u041C\u043D\u0435 \u043D\u0440\u0430\u0432\u0438\u0442\u0441\u044F \u043B\u043E\u0432\u0438\u0442\u044C \u043C\u043E\u043C\u0435\u043D\u0442, \u043A\u043E\u0433\u0434\u0430 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436 \u0435\u0449\u0451 \u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u0441\u043A\u0430\u0437\u0430\u043B, \u0430 \u043F\u043E \u0432\u0437\u0433\u043B\u044F\u0434\u0443 \u0443\u0436\u0435 \u0432\u0441\u0451 \u043F\u043E\u043D\u044F\u0442\u043D\u043E.","\u042F \u0430\u043D\u0438\u043C\u0438\u0440\u0443\u044E \u0432 Maya \u0438 Blender. \u041C\u044B\u0448\u044C\u044E \u043C\u0435\u043D\u044F\u044E \u043F\u043E\u0437\u0443 \u043B\u0438\u0441\u044B \u0438 \u0434\u0432\u0438\u0433\u0430\u044E \u043A\u043B\u044E\u0447\u0438 \u043D\u0430 \u0448\u043A\u0430\u043B\u0435 \u0432\u0440\u0435\u043C\u0435\u043D\u0438. \u041B\u0435\u0432\u043E\u0439 \u0440\u0443\u043A\u043E\u0439 \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u044E \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u0441 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B.","\u0421\u0442\u043E\u0438\u0442 \u0435\u043C\u0443 \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0433\u043B\u0430\u0437\u0430, \u0438 \u044F \u0442\u043E\u0436\u0435 \u043E\u0442\u0432\u043B\u0435\u043A\u0430\u044E\u0441\u044C \u043E\u0442 \u0440\u0430\u0431\u043E\u0442\u044B. \u041F\u043E\u0433\u043B\u0430\u0434\u044C \u0435\u0433\u043E \u0435\u0449\u0451 \u0440\u0430\u0437, \u043A\u043E\u0433\u0434\u0430 \u043E\u043D \u0443\u0441\u043D\u0451\u0442.","\u0417\u0434\u0435\u0441\u044C \u043C\u043E\u0436\u043D\u043E \u0437\u0430\u0434\u0435\u0440\u0436\u0430\u0442\u044C\u0441\u044F. \u0412\u044B\u0431\u0435\u0440\u0438 \u0434\u043E\u0436\u0434\u044C \u0438\u043B\u0438 \u0441\u043D\u0435\u0433, \u0430 \u0435\u0441\u043B\u0438 \u0445\u043E\u0447\u0435\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0443\u0448\u0430\u0442\u044C \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0443\u044E, \u0432\u043A\u043B\u044E\u0447\u0438 \u0437\u0432\u0443\u043A \u0432\u0432\u0435\u0440\u0445\u0443."],["I\u2019m Madina, a 3D animator. I love the moment when a character hasn\u2019t said a word yet, but one look tells you everything.","I animate in Maya and Blender. I use the mouse to pose the fox and move keys on the timeline. My left hand starts playback from the keyboard.","Whenever he opens his eyes, I glance up from the shot. Give him another scratch when he falls asleep.","Stay a little longer. Try rain or snow and turn on the sound at the top to hear the room."]),t=Y(["\u041A \u043C\u044B\u0448\u0438","\u041A \u043A\u043E\u0442\u0443","\u041A \u043E\u043A\u043D\u0443","\u0412 \u043A\u043E\u043C\u043D\u0430\u0442\u0443"],["See the mouse","Meet the cat","To the window","Back to the room"]),n=Y("\u0417\u0430\u043A\u043E\u043D\u0447\u0438\u0442\u044C \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0443","End tour"),i=hy.map((o,a)=>'<i class="'+(a<=Nt?"lit":"")+'"></i>').join(""),r=Nt===0?on("action",Y("\u041F\u043E\u0437\u0434\u043E\u0440\u043E\u0432\u0430\u0442\u044C\u0441\u044F \u0435\u0449\u0451 \u0440\u0430\u0437","Say hello again")):Nt===1?on("play",yt?Y("\u041F\u0430\u0443\u0437\u0430","Pause"):Y("\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C","Play"))+on("replay",Y("\u0421\u043D\u0430\u0447\u0430\u043B\u0430","Replay")):Nt===2?on("action",Y("\u041F\u043E\u0433\u043B\u0430\u0434\u0438\u0442\u044C \u043A\u043E\u0442\u0430","Pet the cat")):[af,5,6].map((o,a)=>on("sky"+o,a?ti[o][xn]:Y("\u042F\u0441\u043D\u043E","Clear"),Nn===o)).join("");an.dataset.id=Ae,an.dataset.walk=String(Nt),an.setAttribute("aria-labelledby","stopTitle"),an.innerHTML='<div class="cardtop"><span class="eyebrow">'+Y("\u041F\u0440\u043E\u0433\u0443\u043B\u043A\u0430","Studio tour")+" &nbsp; 0"+(Nt+1)+' / 04</span><button class="close" data-do="close" aria-label="'+n+'">'+Dt("cross")+'</button></div><div class="pathLine" aria-hidden="true">'+i+'</div><h2 id="stopTitle">'+s[Nt]+"</h2><p>"+e[Nt]+'</p><div class="links">'+r+'</div><div class="walkNav">'+(Nt?on("prevStop",Dt("ahead")+Y("\u041D\u0430\u0437\u0430\u0434","Back")):on("close",Y("\u041F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C","Skip")))+'<button class="gold" data-do="'+(Nt===3?"close":"nextStop")+'">'+t[Nt]+Dt("ahead")+"</button></div>",an.scrollTop=0}function sl(){if(!Xt)return;let s="",e=[];for(let t of No){let n=Sm[t.id];if(!n)continue;let[i,r]=oy(t);wm[t.id]=[i,r];let o=jn===t.type&&i>0&&i<Xe.x&&r>0&&r<Xe.y&&!Ae;if(n.hidden=!o,!o)continue;let a=Xe.x<800?42:38,c=1/0,l;for(let f=0;f<100;f++){let d=f*2.39996,_=8*Math.sqrt(f),g=vn(i+Math.cos(d)*_,22,Xe.x-22),m=vn(r+Math.sin(d)*_,22,Xe.y-22),p=Math.hypot(i-g,r-m)+e.reduce((M,[w,y])=>M+Math.max(0,a-Math.hypot(w-g,y-m))*35,0);if(p<c&&(l=[g,m],c=p),c===0)break}let[u,h]=l;e.push(l),n.style.left=u+"px",n.style.top=h+"px",Math.hypot(u-i,h-r)>15&&(s+='<path d="M'+i+" "+r+" L"+u+" "+h+'" stroke="#ffe0a2" stroke-width="2"/><circle cx="'+i+'" cy="'+r+'" r="3" fill="#ffe0a2"/>')}B("threads").innerHTML=s,q2()}function Ds(s,e,t){if(s!==Za){if(!Ke&&Xt){for(let i of[Za,s])if(i)for(let r of Sc[i])r.material.uniforms.hovered.value=+(i===s);yn()}Za=s}lt.style.cursor=s?"pointer":"grab";let n=B("tip");n.hidden=!s||!Number.isFinite(e),n.hidden||(n.textContent=Cm(s),n.style.left=vn(e+15,2,Xe.x-n.offsetWidth-5)+"px",n.style.top=vn(t-n.offsetHeight-10,2,Xe.y-n.offsetHeight-3)+"px")}var Fr;function j2(s,e){Fr=ct.workstation(s.scene.getObjectByName("Station")),Fr.position.set(0,0,0),pn.add(Fr),ui.updateMatrixWorld(!0);for(let i of No){let r=cs[i.id]=ui.getObjectByName(i.node),o=P2[i.id]=ui.getObjectByName("VIS_"+i.key);if(!r||r.userData.id!==i.id||o.userData.zone!==i.id)throw Error(i.node);let a=new Mt(new xr(1,1,1),new yi({side:Vt}));a.visible=!1,a.userData.id=i.id,r.add(a),ny.push(a),Sc[i.id]=[]}ui.traverse(i=>{if(!i.isMesh||!i.visible||i.isInstancedMesh)return;Br.push(i);let r=i.parent.userData.name==="Pen display"?null:V2(i);if(i.userData.hit=r,r&&Sc[r].push(i),i.parent.userData.name==="Pen display"&&(i.parent.visible=!1),+i.name.split("_")[1]==36){let a=i.geometry,c=a.attributes.position,l=new U,u=a.index.array,h=Array.from({length:c.count},(f,d)=>l.fromBufferAttribute(c,d).applyMatrix4(i.matrixWorld).x*270>410);for(let f=0;f<u.length;f+=3)h[u[f]]&&(u[f+2]=u[f+1]=u[f])}ct.set(i,r),i.geometry.computeBoundingBox();let o=i.geometry.index;i.raycast=function(a,c){let l=this.geometry.index;this.geometry.index=o;try{Mt.prototype.raycast.call(this,a,c)}finally{this.geometry.index=l}}}),[Pt,Jt,wc]=["DrawingHand","HeadTurn","EarR"].map(i=>ui.getObjectByName(i));for(let i of[Pt,Jt,wc])i.userData.p0=i.position.clone(),i.userData.r0=i.rotation.clone();for(let i of Br)i.updateMatrix(),i.matrixAutoUpdate=!1;el=e_(ct,pn),Oo=h_(ct,pn),Zt=N_(s,pn,ct,e,et.capabilities.maxVertexUniforms),cm=K0(Zt.parts),k_(Zt,Pt,Jt),Sc[16].push(Fr),Sc.I.push(...Zt.parts),Mo(Pt,Jt,0,3);let t=cs[16];t.position.copy(t.parent.worldToLocal(new U(516,262,552).divideScalar(270))),cs.I.position.set(598/270,354/270,622/270),pn.add(ui),mm=d_(Br.filter(i=>!i.userData.living)),tn=L_(et,pn,St,[...Br,Fr,...Zt.parts]),pn.updateMatrixWorld(!0),il()}var Z2={"10":[1281,433],"11":[423,798],"12":[498,765],"13":[1029,510],"14":[202,543],"15":[404,532],"16":[389,492],"G":[395,140],"D":[1074,415],"C":[1396,257],"B":[1116,266],"F":[300,532],"A":[168,330],"03":[160,449],"01":[313,410],"02":[455,365],"09":[1388,705],"05":[1231,560],"08":[1395,579],"04":[1415,432],"07":[1301,572],"06":[1271,694],"H":[319,842],"E":[279,729],"I":[605,385]};async function K2(){let s=B("data"),e=s.textContent.split("|"),t=s.dataset.weights.split(",").map(Number),n=t.reduce((a,c)=>a+c),i=t.map(()=>0),r=(a,c)=>{i[a]=Math.min(c,t[a]),B("loading").style.setProperty("--loaded",.035+.83*i.reduce((l,u)=>l+u)/n)},o=async(a,c)=>{let l;if(a.startsWith("assets/")){let h=await fetch(a);if(!h.ok||!h.body)throw Error("Missing asset");let f=0;l=h.body.pipeThrough(new TransformStream({transform(d,_){f+=d.length,r(c,f),_.enqueue(d)}}))}else{let h=Uint8Array.fromBase64?Uint8Array.fromBase64(a):J2(a);l=new Blob([h]).stream()}let u=await new Response(l.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return r(c,t[c]),c===0||c===4?F_(u):u};return Promise.all(e.map(o))}function gy(s){for(let e of document.querySelectorAll("footer,#brand,#reel,#menu,#shortcuts,#sky"))e.inert=s;document.body.classList.add("booted")}function ey(s=!1){iy=s,Ke=!0,B("scene").style.opacity=0,document.querySelector("header").after(B("warning")),B("flat").classList.remove("opening"),B("flat").hidden=!1,jn="portfolio",vy()}function J2(s){let e=atob(s),t=new Uint8Array(e.length);for(let n=0;n<e.length;++n)t[n]=e.charCodeAt(n);return t}async function _y(){for(let s of No){let e=Sm[s.id]=document.createElement("button");e.hidden=!0,e.textContent=s.id,e.className=s.type==="atmosphere"?"air":"",e.onclick=()=>Zi(s.id),dy(e,s.id),B("markers").append(e)}Im(),gy(!0);try{let s=lt.getContext("webgl2",{alpha:!0,antialias:!0});if(!s||!window.DecompressionStream||!window.TransformStream){ey();return}et=new xh({canvas:lt,context:s,antialias:!0,alpha:!0}),nl=p_(s,ef,location.hash==="#qa"&&new URLSearchParams(location.search).get("adaptive")==="1",()=>or,()=>ko),lt.addEventListener("webglcontextlost",u=>{u.preventDefault(),rr.lifecycle("lost"),yt=!1,rl(),Ae==="16"&&ur()}),lt.addEventListener("webglcontextrestored",()=>{rr.lifecycle("restored"),ct?.resetPrograms(),tn?.reset(),Ka=!1,et.toneMapping=Xl,ct&&il(),ji(),yn()}),Ti.ticker.lagSmoothing(0),et.setPixelRatio(Xn),et.toneMapping=Xl;let[e,t,n,i,r,o,a]=await K2();I_(o),B("loading").style.setProperty("--loaded",".89"),ct=P_(t,n,i);let[c,l]=await Promise.all([new cc().parseAsync(e,""),new cc().parseAsync(r,"")]);ui=c.scene,j2(l,a),B("loading").style.setProperty("--loaded",".96"),vy()}catch(s){console.warn("3D unavailable",s.message),Xt||ey(!0)}}function vy(){Ke&&Object.assign(ue,hi(0)),rr.loaded(),Xt=!0,Ke&&(B("loading").hidden=!0),B("data").remove(),ji(),Im(),gy(!1),document.body.dataset.ready=Ke?"2d":"3d",Yi=!Ke&&!zo,rl(),Yi&&bn()}function cr(){rl(),document.body.classList.toggle("overview",!Ae&&!ht);for(let s of B("views").children)s.setAttribute("aria-pressed",String(+s.dataset.view===ht&&!Ae));for(let s of["portfolio","atmosphere"])B(s).setAttribute("aria-pressed",String(jn===s));Ft.focus(Ae==="B"||!Ae&&ht===3)}function yy(){let s=Math.min(1440,1+Math.round(pt*1440));B("scrub").value=String(s),B("timecode").textContent=String(s).padStart(4,"0")+" / 1440";let e=(s-1)/24;B("scrub").setAttribute("aria-valuetext",e.toFixed(2)+" "+Y("\u0441","s")),B("cue").value=String([1,194,416,605,731,913,1161,1289].filter(t=>t<=s).pop()||1)}function Cc(s){!Zt||ht!==5||Ae||jn||(yt=!1,Lt=0,Rn=3,We.seek((s-1+1440)%1440),pt=We.frame/1440,di(),rl())}B("cue").onchange=s=>Cc(+s.target.value);B("scrub").oninput=s=>Cc(+s.target.value);B("prevF").onclick=()=>Cc(+B("scrub").value-1);B("nextF").onclick=()=>Cc(+B("scrub").value+1);B("details").onchange=s=>{!s.target.value||Ae||ht!==5||(_n=+s.target.value,Lt=0,Ii(hi(5)),cr())};B("angles").onclick=s=>{let e=s.target.closest("button");!e||Ae||ht!==5||(_n=+e.dataset.lens,Lt=0,Ii(hi(5)),cr())};function rl(){let s=B("take");s.hidden=Ke||!Xt||!!Ae||!!jn;let e=s.hidden||ht!==5;if(B("look").hidden=Ke||!Xt||!!Ae||ht===5||!!jn,B("look").hidden&&ar(),B("greetings").hidden=s.hidden||ht===5,B("idle").innerHTML=Dt(Yi?"hold":"play"),B("idle").title=Yi?Y("\u041F\u0440\u0438\u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0443\u044E","Pause studio"):Y("\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C","Resume studio"),B("idle").setAttribute("aria-label",B("idle").title),B("watch").innerHTML=Dt("movie")+Y("\u041A\u0438\u043D\u043E \xB7 1 \u043C\u0438\u043D","Film \xB7 1 min"),B("watch").title=nf(),B("meet").textContent=Y("\u041C\u0430\u0434\u0438\u043D\u0430","Madina"),B("kitty").textContent=Y("\u041A\u043E\u0442","Cat"),B("angles").hidden=B("line").hidden=e,!e){for(let t of B("angles").querySelectorAll("button"))t.setAttribute("aria-pressed",String(+t.dataset.lens===_n));B("details").value=_n>=5?String(_n):"",yy()}s.innerHTML=Dt(yt?"hold":"play")+Y(yt?"\u041F\u0430\u0443\u0437\u0430":ht===5?"\u041F\u0443\u0441\u043A":"\u0420\u0430\u043A\u0443\u0440\u0441\u044B",yt?"Pause":ht===5?"Play":"Cameras"),s.setAttribute("aria-pressed",String(yt))}B("take").onclick=()=>{Zt&&(lr(),ht!==5&&(ht=5,_n=4,Rn=3,pt=We.frame/1440,Ii(hi(5))),yt=!yt,Lt=0,di(),cr(),bn())};B("idle").onclick=()=>{Yi=!Yi,Lt=0,rl(),bn(),yn()};B("meet").onclick=()=>Zi("I");B("kitty").onclick=()=>Zi("E");function Im(){let s=Y("\u042D\u043F\u0438\u0437\u043E\u0434","Beat");B("cue").setAttribute("aria-label",s);let e=Y(["\u041F\u043E\u0437\u0430","\u041A\u043B\u044E\u0447\u0438","\u041E\u0446\u0435\u043D\u043A\u0430","\u041F\u0440\u044F\u0434\u044C","\u0414\u0435\u0442\u0430\u043B\u0438","\u0424\u0430\u0437\u0430","\u041F\u0440\u0430\u0432\u043A\u0430","\u041F\u0440\u043E\u0431\u0435\u0433"],["Posing","Keyframes","Review","Hair","Detail","Pose","Edit","Run"]);B("cue").innerHTML=[1,194,416,605,731,913,1161,1289].map((i,r)=>'<option value="'+i+'">'+e[r]+"</option>").join("");let t=Y(["\u0414\u0435\u0442\u0430\u043B\u0438","\u041A\u043E\u0442","\u041E\u043A\u043D\u043E","\u0427\u0430\u0448\u043A\u0430","\u041B\u0438\u0441\u0430","\u041B\u0438\u0441\u0442\u044C\u044F","\u041A\u0440\u0435\u0441\u043B\u043E"],["Details","Cat","Window","Tea","Fox","Leaves","Armchair"]);B("details").setAttribute("aria-label",t[0]),B("details").replaceChildren(...t.map((i,r)=>{let o=new Option(i,r?String(r+4):"");return r||(o.disabled=!0),o}));let n=Y(["\u0421\u0442\u043E\u043B","\u0412\u0437\u0433\u043B\u044F\u0434","\u0420\u0443\u043A\u0430","\u041F\u043E\u0440\u0442\u0440\u0435\u0442","\u041A\u043E\u043C\u043D\u0430\u0442\u0430"],["Desk","Gaze","Hand","Portrait","Room"]);for(let i of B("angles").querySelectorAll("button"))i.textContent=n[+i.dataset.lens];for(let[i,r]of[["angles",Y("\u041A\u0440\u0443\u043F\u043D\u044B\u0435 \u043F\u043B\u0430\u043D\u044B","Camera views")],["prevF",Y("\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u043A\u0430\u0434\u0440","Previous frame")],["nextF",Y("\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u043A\u0430\u0434\u0440","Next frame")],["scrub",Y("\u041A\u0430\u0434\u0440","Frame")]])B(i).setAttribute("aria-label",r),B(i).title=r;lf(),document.documentElement.lang=xn,B("intro").innerHTML='<div class="eyebrow">Madina\u2019s Room</div><h1>'+Y("\u041C\u043E\u044F \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0430\u044F","My workshop")+"</h1><span>"+Y("\u041A\u043E\u0441\u043D\u0438\u0441\u044C \u043F\u0440\u0435\u0434\u043C\u0435\u0442\u0430 \u0438\u043B\u0438 \u0432\u044B\u0431\u0435\u0440\u0438 \u043A\u0440\u0443\u043F\u043D\u044B\u0439 \u043F\u043B\u0430\u043D.","Tap an object or choose a close-up.")+"</span>",B("shortcuts").innerHTML=["13","14","15"].map(i=>'<button data-short="'+i+'">'+Fo(i)[xn].title+"</button>").join(""),B("shortcuts").onclick=i=>{let r=i.target.closest("button");r&&Zi(r.dataset.short)},(!Xt||!B("loading").hidden)&&(B("loading").textContent=Y("\u041E\u0442\u043A\u0440\u044B\u0432\u0430\u044E \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0443\u044E\u2026","Opening the studio\u2026")),B("name").textContent=Y("\u041C\u0430\u0434\u0438\u043D\u0430 \u0413\u0435\u0440\u0433\u0438\u0435\u0432\u0430","Madina Gergieva"),B("reel").innerHTML=Dt("play")+Y("\u0428\u043E\u0443\u0440\u0438\u043B","Showreel"),B("lang").textContent=Y("EN","RU"),B("menu").innerHTML=Dt("hamb")+"<span>"+Y("\u041C\u0435\u043D\u044E","Menu")+"</span>",B("portfolio").innerHTML=Dt("pin")+Y("\u041F\u043E\u0440\u0442\u0444\u043E\u043B\u0438\u043E","Portfolio")+"<em>16</em>",B("atmosphere").innerHTML=Dt("sun")+Y("\u0410\u0442\u043C\u043E\u0441\u0444\u0435\u0440\u0430","Atmosphere")+"<em>9</em>",B("views").innerHTML=Y(["\u041A\u043E\u043C\u043D\u0430\u0442\u0430","\u0421\u0442\u043E\u043B","\u041F\u043E\u043B\u043A\u0430","\u041E\u043A\u043D\u043E","\u041E\u0442\u0434\u044B\u0445"],["Room","Desk","Shelf","Window","Lounge"]).map((i,r)=>'<button data-view="'+r+'">'+i+"</button>").join("");for(let[i,r]of Object.entries({fit:Y("\u041E\u0431\u0449\u0438\u0439 \u0432\u0438\u0434","Reset view"),plus:Y("\u041F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u044C","Zoom in"),minus:Y("\u041E\u0442\u0434\u0430\u043B\u0438\u0442\u044C","Zoom out"),menu:Y("\u041C\u0435\u043D\u044E","Menu"),sound:Y("\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0440\u0430\u0434\u0438\u043E","Stop music"),scene:Y("3D-\u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0430\u044F \u041C\u0430\u0434\u0438\u043D\u044B","Madina\u2019s 3D workshop")}))B(i).setAttribute("aria-label",r),i!=="scene"&&(B(i).title=r);for(let i of No)Sm[i.id].setAttribute("aria-label",i[xn].object+" \xB7 "+Cm(i.id));Ke&&(B("warning").hidden=!1,B("warning").textContent=iy?Y("\u041F\u043E\u043A\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 2D-\u0432\u0435\u0440\u0441\u0438\u044F \u0441\u043E \u0437\u0432\u0443\u043A\u043E\u043C. \u0427\u0442\u043E\u0431\u044B \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0443 3D, \u043E\u0431\u043D\u043E\u0432\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443.","3D unavailable. Use markers, menu and sound, or reload to retry."):Y("\u041E\u0442\u043A\u0440\u044B\u0442\u0430 2D-\u0432\u0435\u0440\u0441\u0438\u044F \u0441\u043E \u0437\u0432\u0443\u043A\u043E\u043C. \u0412\u044B\u0431\u0438\u0440\u0430\u0439 \u043F\u0440\u0435\u0434\u043C\u0435\u0442\u044B \u043F\u043E \u043C\u0435\u0442\u043A\u0430\u043C \u0438\u043B\u0438 \u0447\u0435\u0440\u0435\u0437 \u043C\u0435\u043D\u044E.","2D \xB7 WebGL 2 and gzip support required. Use labels or menu.")),t3(),Ae&&ur(),cr(),py(),Xt&&ji()}function $2(){let s=[["01","02","03","04","05","06","07","08","16"],["13","14","15","11","12","09","10"],[..."ABCDEFGHI"]];if(ci.innerHTML='<div class="cardtop"><span class="eyebrow">Madina\u2019s Room &nbsp; / &nbsp; Amber \xB7 0.31</span><button class="close" aria-label="'+Y("\u0417\u0430\u043A\u0440\u044B\u0442\u044C","Close")+'">'+Dt("cross")+"</button></div><h1>"+Y("\u041C\u0435\u043D\u044E","Menu")+'</h1><div class="columns">'+s.map((t,n)=>"<section><h3>"+Y(["\u0420\u0430\u0431\u043E\u0442\u044B \u0438 \u043F\u0440\u043E\u0435\u043A\u0442\u044B","\u041E\u0431\u043E \u043C\u043D\u0435 \u0438 \u0441\u0432\u044F\u0437\u044C","\u0410\u0442\u043C\u043E\u0441\u0444\u0435\u0440\u0430 \u043A\u043E\u043C\u043D\u0430\u0442\u044B"],["Work & projects","About & contact","Room atmosphere"])[n]+"</h3>"+t.map(i=>'<button data-id="'+i+'"><i>'+i+"</i>"+Fo(i)[xn].title+"</button>").join("")+"</section>").join("")+"</div>",!Ke){let t=document.createElement("div");t.id="qualityBar",t.innerHTML="<b>"+Y("\u041A\u0430\u0447\u0435\u0441\u0442\u0432\u043E 3D","3D quality")+'</b><div role="group" aria-label="'+Y("\u041A\u0430\u0447\u0435\u0441\u0442\u0432\u043E 3D","3D quality")+'">'+Jh.map((i,r)=>'<button data-quality="'+i+'" aria-pressed="'+(i===en)+'">'+Y(["\u0410\u0432\u0442\u043E","\u042D\u043A\u043E\u043D\u043E\u043C\u043D\u043E","\u0414\u0435\u0442\u0430\u043B\u044C\u043D\u043E"],["Auto","Eco","Detail"])[r]+"</button>").join("")+'</div><p aria-live="polite"></p>';let n=()=>{t.querySelector("p").textContent=Y(["\u041C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0430\u044F \u043F\u043E\u0434\u0441\u0442\u0440\u0430\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u043F\u043E\u0434 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430.","\u041D\u0430 \u043E\u0431\u0449\u0435\u043C \u043F\u043B\u0430\u043D\u0435 \u043C\u0435\u043D\u044C\u0448\u0435 \u0434\u0435\u0442\u0430\u043B\u0435\u0439. \u041F\u0440\u0438 \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0435\u043D\u0438\u0438 \u0432\u0438\u0434\u043D\u0430 \u043F\u043E\u043B\u043D\u0430\u044F \u043C\u043E\u0434\u0435\u043B\u044C.","\u041F\u043E\u043B\u043D\u0430\u044F \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F \u0438 \u0447\u0451\u0442\u043A\u043E\u0441\u0442\u044C. \u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u043C\u043E\u0436\u0435\u0442 \u0441\u0442\u0430\u0442\u044C \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u0435\u0435."],["The room adapts to your device.","A lighter wide shot with full detail in close-ups.","Full geometry and sharpness. Motion may be less smooth."])[Jh.indexOf(en)]};t.onclick=i=>{let r=i.target.closest("[data-quality]");if(r){i.stopPropagation(),r.dataset.quality!==en&&k2(r.dataset.quality);for(let o of t.querySelectorAll("button"))o.setAttribute("aria-pressed",String(o===r));n()}},n(),ci.querySelector(".columns").before(t)}if(!Ke){let t=document.createElement("button");t.id="walkAgain",t.className="gold",t.innerHTML=Y("\u041F\u0440\u043E\u0433\u0443\u043B\u043A\u0430 \u043F\u043E \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439","Tour the studio")+Dt("ahead"),t.onclick=i=>{i.stopPropagation(),ci.close(),my()};let n=document.createElement("button");n.id="playFilm",n.innerHTML=Dt("movie")+nf(),n.onclick=i=>{i.stopPropagation(),ci.close(),Ry(B("menu"))},ci.querySelector(".columns").before(t,n)}let e=document.createElement("div");e.id="filmChoices";for(let t of["walkAgain","playFilm"])B(t)&&e.append(B(t));if(e.append(Vo.button(ci)),ci.querySelector(".columns").before(e),!Ke&&!rr.active()){let t=document.createElement("button");t.id="meterStart",t.textContent=Y("\u0418\u0437\u043C\u0435\u0440\u0438\u0442\u044C \u043F\u043B\u0430\u0432\u043D\u043E\u0441\u0442\u044C \xB7 JSON","Record frame times \xB7 JSON"),t.onclick=()=>{ci.close(),rr.begin(xn==="ru"),yn()},ci.append(t)}ci.showModal(),ci.scrollTop=0}ci.onclick=s=>{let e=s.target.closest("button");e&&(ci.close(),e.dataset.id&&Zi(e.dataset.id))};function Ic(s){let e=Fo(s),t=Ke?null:cs[s].getWorldPosition(new U).sub(Tm()).multiplyScalar(270),[n,i]=Z2[s]||e.anchor,r=t?t.y*.28+t.z*.96:0;if(Ke){let[a,c]=sm[s];return{...hi(0),x:a,y:c,w:610,h:490}}if(s==="I"||s==="E"||Nt>=0&&["16","B"].includes(s)){let[a,c,l,u,h,f,d]=s==="I"?[550,353,610,14,-21,480,300]:s==="16"?[523,266,541,25,-35,228,156]:s==="B"?[1057,398,326,14,-29,736,460]:cy[5],_=c-62/.96;return{x:a,y:512-_*.96+l*.28,z:_*.28+l*.96,w:f,h:d,a:u,yaw:h,zoom:1}}if(!Ke&&s==="16")return{...hi(1),w:442,h:337,x:523,y:466,z:624,yaw:-18,a:24.5};if(s==="16"||s==="I"||s==="F")return{...hi(1),w:625,h:451,x:488,y:443,yaw:-2,a:19};if(s==="G")return{...hi(1),x:380,y:206,h:428,w:773,a:16,yaw:0};if(s==="B")return hi(3);if(s==="01"||s==="02")return{x:n,y:i,z:r,w:345,h:263,a:14,yaw:s==="01"?52:1.5,zoom:1};let o=["04","05","06","07","08","09","10"].includes(s)?2:["E","H","11","12"].includes(s)?4:["C","D","13"].includes(s)?3:1;return{x:n,y:i,z:r,w:o===2?365:o===4?455:o===3?470:s==="01"?480:360,h:o===2?306:337,yaw:[0,-4,-27,-7,4][o],a:["13","14","15","H"].includes(s)?32:o===2?11:20,zoom:1}}var Pm,ja;function _m(s){if(Ke)return;let e=cs[s].getWorldPosition(new U).multiplyScalar(270).toArray(),t=Wi();s==="E"&&We.cat<0&&Ft.cat(),We.tap(s,e,-21,14),t||(Lt=0),bn()}function Zi(s,e=-1){if(!Xt||!Fo(s))return;Wt=null;let t=Ri.getBoundingClientRect(),n=tl&&!Ke;if(Ae&&Ae!==s&&We.leave(),Yn="",Nt=e,lr(),!Ae){let{_gsap:r,...o}=ue;Pm=o,ja=n?B("meet"):document.activeElement,hm=ht===5&&yt}if(Ae==="16"&&(yt=!1,pt=rm),Ds(""),Ae=s,Ke||(s==="16"?(rm=We.frame/1440,pt=Nt>=0?0:rm,yt=Nt>=0&&Yi&&!zo,Lt=0,Nt>=0&&(Rn=3,We.seek(We.frame))):(Rn=3,yt=hm,(["A","D","F","I","E"].includes(s)||Number(s)>0)&&_m(s),Number(s)>0&&(Yn=s)),di(!1)),an.hidden=!1,ur(),cr(),ly(t),an.focus({preventScroll:!0}),Yn){let r=cs[s].getWorldPosition(new U).multiplyScalar(270),o=(r.x+590)/2,a=(r.y+355)/2-62/.96,c=(r.z+619)/2,l=Math.max(566,Math.abs(r.x-590)+351),u=Math.max(406,Math.abs(r.y-355)+Math.abs(r.z-619)*.35+263);Ii({x:o,y:512-a*.96+c*.28,z:a*.28+c*.96,w:l,h:u,a:19,yaw:r.x>905?12:0,zoom:1})}else Ii(Ic(s));sl(),bn()}function ol(s=!0){if(!Ae)return;let e=Ri.getBoundingClientRect();Wt=null,Nt=-1,We.leave(),Yn="",Ae="",yt=hm,Lt=0,Rn=3,an.hidden=!0,Ds(""),Ke||(pt=We.frame/1440,di()),cr(),ly(e),s&&Ii(Pm),sl(),s&&(ja?.isConnected&&ja.offsetWidth&&ja.tagName==="BUTTON"?ja:B("menu")).focus({preventScroll:!0}),bn()}var Q2=()=>Y(["\u041A\u043B\u044E\u0447\u0435\u0432\u044B\u0435 \u043F\u043E\u0437\u044B \u0441 \u0432\u044B\u0434\u0435\u0440\u0436\u043A\u0430\u043C\u0438.","\u041F\u043B\u0430\u0432\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0442\u0435\u043C\u0438 \u0436\u0435 \u043F\u043E\u0437\u0430\u043C\u0438.","\u0422\u043E\u0440\u043C\u043E\u0436\u0435\u043D\u0438\u0435 \u043A\u0438\u0441\u0442\u0438 \u0438 \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u043E\u0435 \u043E\u043F\u0435\u0440\u0435\u0436\u0435\u043D\u0438\u0435 \u0432\u0437\u0433\u043B\u044F\u0434\u043E\u043C.","\u0423\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u043F\u0430\u043B\u0435\u0446 \u043D\u0430\u0436\u0438\u043C\u0430\u0435\u0442 \u043A\u043D\u043E\u043F\u043A\u0443 \u043C\u044B\u0448\u0438. \u041F\u0435\u0440\u0435\u043C\u0435\u0449\u0430\u044E \u043A\u043B\u044E\u0447 \u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u044E \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u043B\u0438\u0441\u044B."],["Held key poses.","A continuous path between the same poses.","A softer stop with a slight gaze lead.","My index finger presses the mouse button. I move a key and check the fox in motion."])[Rn];function on(s,e,t=!1){return'<button data-do="'+s+'" class="'+(t?"on":"")+'">'+e+"</button>"}function ur(){if(Nt>=0)return Y2();delete an.dataset.walk,an.removeAttribute("aria-labelledby");let s=Ae,e=Fo(s),t=e[xn],n="",i=t.body,r=t.note;if(!Ke&&(s==="01"||s==="02")){let o=s==="01";i=o?Y("\u0412 Blender \u044F \u0441\u0442\u0430\u0432\u043B\u044E \u043B\u0438\u0441\u0443 \u0432 \u043A\u043B\u044E\u0447\u0435\u0432\u044B\u0435 \u043F\u043E\u0437\u044B. \u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043C\u0435\u043D\u044F\u044E \u0432\u044B\u0441\u043E\u0442\u0443 \u043F\u0440\u044B\u0436\u043A\u0430, \u0437\u0430\u0442\u0435\u043C \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u044E, \u043A\u0430\u043A \u043E\u043D\u0430 \u043E\u0442\u0442\u0430\u043B\u043A\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u0438 \u043F\u0440\u0438\u0437\u0435\u043C\u043B\u044F\u0435\u0442\u0441\u044F.","In Blender I pose the fox, adjust the height of her leap and check how she pushes off and lands."):Y("\u041D\u0430 \u0437\u0435\u043B\u0451\u043D\u043E\u0439 \u043A\u0440\u0438\u0432\u043E\u0439 \u044F \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u044E \u043A\u043B\u044E\u0447 \u0432 \u043A\u0430\u0434\u0440\u0435 13. \u0417\u0430\u0442\u0435\u043C \u043F\u0440\u043E\u043A\u0440\u0443\u0447\u0438\u0432\u0430\u044E \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u043D\u0430\u0437\u0430\u0434 \u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u044E, \u043A\u0430\u043A \u043B\u0438\u0441\u0430 \u043E\u0442\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043E\u0442 \u0437\u0435\u043C\u043B\u0438.","I raise the green curve at frame 13, then scrub back to check the fox\u2019s takeoff."),r=Y("\u0423\u0447\u0435\u0431\u043D\u0430\u044F \u0441\u0446\u0435\u043D\u0430 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439","Studio animation study"),n='<div class="links">'+(o?on("cue-lift",Y("\u041F\u043E\u0437\u0430","Pose"))+on("cue-play",Y("\u041F\u0440\u044B\u0436\u043E\u043A","Leap")):on("cue-curve",Y("\u0412\u044B\u0441\u043E\u0442\u0430","Height"))+on("cue-scrub",Y("\u041F\u0435\u0440\u0435\u043C\u043E\u0442\u043A\u0430","Scrub")))+on("cue-toggle",My())+"</div>"}else s==="16"?(r=Y("\u0421\u0440\u0430\u0432\u043D\u0438 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u0432 \u043E\u0434\u043D\u043E\u0439 \u0438 \u0442\u043E\u0439 \u0436\u0435 \u043F\u043E\u0437\u0435, \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u044F \u044D\u0442\u0430\u043F\u044B \u043D\u0430 \u043F\u0430\u0443\u0437\u0435.","Pause and switch stages to compare poses at the same instant."),n='<div class="links">'+I2.map((o,a)=>on(a,o,Rn===a)).join("")+'</div><progress id="progress" value="'+pt+'" max="1"></progress><p id="desc">'+Q2()+'</p><div class="links">'+on("play",yt?Y("\u041F\u0430\u0443\u0437\u0430","Pause"):Y("\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C","Play"))+on("replay",Y("\u0421\u043D\u0430\u0447\u0430\u043B\u0430","Replay"))+"</div>"):s==="H"?(i=Y("\u0412 \u0441\u043A\u0435\u0442\u0447\u0431\u0443\u043A\u0435 \u0438 \u043D\u0430 \u0434\u043E\u0441\u043A\u0435 \u0437\u0430 \u0441\u0442\u043E\u043B\u043E\u043C \u0441\u043F\u0440\u044F\u0442\u0430\u043D\u044B \u043F\u043E\u0437\u044B \u043B\u0438\u0441\u044B. \u0421\u0440\u0430\u0432\u043D\u0438 \u0438\u0445 \u0441 \u0441\u0438\u043B\u0443\u044D\u0442\u043E\u043C \u043D\u0430 \u044D\u043A\u0440\u0430\u043D\u0435.","Find the fox poses in the sketchbook and on the board behind the desk. Compare them with the silhouette on screen."),r=Y("\u0413\u0440\u0430\u0444\u0438\u043A\u0430 \u0434\u043B\u044F \u043C\u0430\u043A\u0435\u0442\u0430. \u041C\u043E\u0438 \u0440\u0438\u0441\u0443\u043D\u043A\u0438 \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B.","Prototype artwork. My own sketches are pending."),n='<div class="links">'+on("page",Y("\u0421\u043A\u0435\u0442\u0447\u0431\u0443\u043A","Sketchbook"))+on("board",Y("\u0414\u043E\u0441\u043A\u0430","Board"))+"</div>"):e.type==="atmosphere"&&(s==="I"&&(i=Y("\u041F\u0440\u0438\u0432\u0435\u0442! \u042F \u041C\u0430\u0434\u0438\u043D\u0430 \u0413\u0435\u0440\u0433\u0438\u0435\u0432\u0430, 3D-\u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440. \u041B\u044E\u0431\u043B\u044E \u043F\u0440\u0438\u0434\u0443\u043C\u044B\u0432\u0430\u0442\u044C, \u043A\u0430\u043A \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436 \u0432\u044B\u0434\u0430\u0451\u0442 \u0441\u0432\u043E\u0438 \u043C\u044B\u0441\u043B\u0438 \u043E\u0434\u043D\u0438\u043C \u0432\u0437\u0433\u043B\u044F\u0434\u043E\u043C.","Hi, I\u2019m Madina Gergieva, a 3D animator. I love finding ways for characters to give away their thoughts with a glance."),r=Y("\u0412 \u043C\u0435\u043D\u044E \u043C\u043E\u0436\u043D\u043E \u043D\u0430\u0447\u0430\u0442\u044C \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0443 \u043F\u043E \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439.","Open the menu for a tour of the studio.")),s==="F"&&(i=Y("\u041F\u043E\u043A\u0430 \u044F \u0440\u0430\u0431\u043E\u0442\u0430\u044E, \u0447\u0430\u0439 \u043F\u043E\u043D\u0435\u043C\u043D\u043E\u0433\u0443 \u043E\u0441\u0442\u044B\u0432\u0430\u0435\u0442.","My tea slowly cools as I animate."),r=""),s==="E"&&(i=Y("\u041F\u043E\u0433\u043B\u0430\u0434\u044C \u043A\u043E\u0442\u0430, \u0447\u0442\u043E\u0431\u044B \u0443\u0432\u0438\u0434\u0435\u0442\u044C \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u044E \u043F\u0440\u043E\u0431\u0443\u0436\u0434\u0435\u043D\u0438\u044F.","Pet the cat to see the wake-up animation."),r=""),n='<div class="links">'+on("action",{A:Ps?Y("\u041F\u043E\u0433\u0430\u0441\u0438\u0442\u044C \u043B\u0430\u043C\u043F\u0443","Lamp off"):Y("\u0417\u0430\u0436\u0435\u0447\u044C \u043B\u0430\u043C\u043F\u0443","Lamp on"),B:Ei?Y("\u042F\u0441\u043D\u043E","Clear"):Y("\u0414\u043E\u0436\u0434\u044C","Rain"),C:Zn?Y("\u0417\u0430\u043A\u0430\u0442","Sunset"):Y("\u0412\u0435\u0447\u0435\u0440","Evening"),D:Mm?Y("\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0440\u0430\u0434\u0438\u043E","Stop music"):Y("\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0440\u0430\u0434\u0438\u043E","Play music"),E:Y("\u041F\u043E\u0433\u043B\u0430\u0434\u0438\u0442\u044C \u0435\u0449\u0451 \u0440\u0430\u0437","Pet again"),F:ls?Y("\u0423\u0431\u0440\u0430\u0442\u044C \u043F\u0430\u0440","Hide steam"):Y("\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043F\u0430\u0440","Show steam"),G:Ls?Y("\u041F\u0440\u0438\u0433\u043B\u0443\u0448\u0438\u0442\u044C","Dim lights"):Y("\u0417\u0430\u0436\u0435\u0447\u044C","Turn on"),I:Y("\u0415\u0449\u0451 \u0440\u0430\u0437","Say hello again")}[s])+"</div>");(s==="B"||s==="C")&&(i=s==="C"?Y("\u0412\u044B\u0431\u0435\u0440\u0438 \u0432\u0440\u0435\u043C\u044F \u0441\u0443\u0442\u043E\u043A. \u0421\u0432\u0435\u0442 \u0432 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439 \u0438\u0437\u043C\u0435\u043D\u0438\u0442\u0441\u044F \u043F\u043B\u0430\u0432\u043D\u043E.","Select a time of day to change the studio lighting."):Y("\u0412 \u0434\u043E\u0436\u0434\u044C \u043D\u0430 \u0441\u0442\u0435\u043A\u043B\u0435 \u0441\u043E\u0431\u0438\u0440\u0430\u044E\u0442\u0441\u044F \u043A\u0430\u043F\u043B\u0438. \u0412\u043E \u0432\u0440\u0435\u043C\u044F \u0441\u043D\u0435\u0433\u043E\u043F\u0430\u0434\u0430 \u0431\u0435\u043B\u0435\u044E\u0442 \u043A\u0440\u044B\u0448\u0438.","Raindrops gather on the glass. Snow settles on the rooftops."),r="",n='<div class="links">'+(s==="C"?[0,1,2,3,4]:[af,5,6]).map((a,c)=>on("sky"+a,s==="B"&&!c?Y("\u042F\u0441\u043D\u043E","Clear"):ti[a][xn],Nn===a)).join("")+"</div>"),Ke&&n&&s!=="D"&&(n="",r=Y("\u0414\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u043D\u0443\u0436\u0435\u043D WebGL 2.","This interaction requires WebGL 2.")),an.dataset.id=s,an.innerHTML='<div class="cardtop"><span class="eyebrow">'+s+" &nbsp; / &nbsp; "+t.object+'</span><button class="close" data-do="close" aria-label="'+Y("\u0417\u0430\u043A\u0440\u044B\u0442\u044C","Close")+'">'+Dt("cross")+"</button></div><h2>"+t.title+"</h2><p>"+i+"</p>"+n+(r?'<p class="note">'+r+"</p>":"")+'<div class="links">'+e.related.map(o=>on("link"+o,Fo(o)[xn].title)).join("")+'</div><button id="back" class="gold" data-do="close">'+Y("\u0412 \u043A\u043E\u043C\u043D\u0430\u0442\u0443","Back to room")+"</button>",an.scrollTop=0}var Ft=Q0(xy,()=>ae?.time),Bo=(s,e)=>{s.title=e,s.setAttribute("aria-label",e)};function e3(){return Ft.toggleRadio()}function t3(){B("mixTitle").textContent=Y("\u0417\u0432\u0443\u043A \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439","Studio sound"),Bo(B("mixButton"),Y("\u041D\u0430\u0441\u0442\u0440\u043E\u0438\u0442\u044C \u0433\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C","Mix levels")),Bo(B("mixClose"),Y("\u0417\u0430\u043A\u0440\u044B\u0442\u044C","Close")),B("mixReset").textContent=Y("\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C","Reset"),B("faders").innerHTML=Y(["\u0417\u0430 \u043E\u043A\u043D\u043E\u043C","\u0412 \u043A\u043E\u043C\u043D\u0430\u0442\u0435","\u041C\u0443\u0437\u044B\u043A\u0430"],["Outdoors","Room","Music"]).map((s,e)=>'<label for="vol'+e+'">'+s+'<output id="g'+e+'"></output></label><input id="vol'+e+'" type="range" min="0" max="100" step="1" data-level="'+e+'">').join(""),xy()}function xy(){ae&&Ty();let s=Ft.status();Mm=s.on&&s.radio&&s.levels[2]>0;let e=s.busy?Y("\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430\u2026","Loading\u2026"):s.on?Y("\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A","Mute sound"):Y("\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A","Enable sound"),t=B("sound");t.innerHTML=Dt(s.on?"volume":"quiet")+"<span>"+Y("\u0417\u0432\u0443\u043A","Sound")+"</span>",Bo(t,e),t.setAttribute("aria-pressed",String(s.on)),B("mixPower").textContent=e,B("mixMessage").hidden=!s.failed,B("mixMessage").textContent=s.failed?Y("\u0417\u0432\u0443\u043A \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0441\u044F. \u041D\u0430\u0436\u043C\u0438 \u0435\u0449\u0451 \u0440\u0430\u0437.","Audio could not load. Tap again."):"",s.levels.forEach((n,i)=>{let r=Math.round(n*100);B("vol"+i).value=r,B("g"+i).textContent=i===2&&!s.radio?Y("\u0412\u044B\u043A\u043B.","Off"):r+"%",B("vol"+i).setAttribute("aria-valuetext",r+"%")}),Ae==="D"&&ur()}function Pc(s){B("mixer").hidden=!s,B("mixButton").setAttribute("aria-expanded",String(s)),s&&(ar(),B("mixClose").focus())}B("sound").onclick=B("mixPower").onclick=()=>Ft.enable(!Ft.status().on);B("mixButton").onclick=()=>Pc(B("mixer").hidden);B("mixClose").onclick=()=>{Pc(!1),B("mixButton").focus()};B("mixReset").onclick=Ft.reset;B("faders").oninput=s=>Ft.volume(+s.target.dataset.level,+s.target.value/100);document.addEventListener("pointerdown",s=>{!B("mixer").hidden&&!s.target.closest("#mixer,#listen")&&Pc(!1)});document.addEventListener("visibilitychange",()=>{if(Lt=0,Cs=0,us?.resume(performance.now()),!Vo.open){if(ae){ae.mark=0,document.hidden||(ji(),Gr(),bn());return}document.hidden?(Ci.clear(),Hr=!1,yt=!1,rl(),Ae==="16"&&ur()):(ji(),yn(),bn())}});function by(){let s=Ae;if(["D","A","F"].includes(s)&&_m(s),s==="D")return e3();if(!Ke){if(s==="A"&&(Ps=!Ps),s==="G"&&(Ls=!Ls),s==="C")return Vr(Zn?2:3);if(s==="F"&&(ls=!ls,Oo.material.uniforms.teacup.value=Number(ls)),s==="B")return Vr(Ei?af:5);if(s==="I"||s==="E"){_m(s);return}il(),yn(),ur()}}function di(s=!0){if(Ke)return;let e=Ae==="16";Pt.userData.reaction=e?null:We.response,Pt.userData.ambient=e?pt*60:We.air/24,Pt.userData.catAge=e?-1:We.cat,Mo(Pt,Jt,pt,Rn),Ft.pose(Pt.userData.seconds*24,Pt.userData.stroke,!!(Qa()&&!We.response)),B("progress")&&(B("progress").value=pt),ht===5&&!Ae&&yy(),s&&yn()}var lm=!1,Lt=0;function bn(){if(Qa()||Ft.pose(-1,0,!1),lm||Ke||document.hidden)return;lm=!0;function s(e){if(document.hidden||Or||Vo.open||!(fi||kt>=0||Wi())){lm=!1;return}yn(),requestAnimationFrame(s)}requestAnimationFrame(s)}var n3={lift:[73,120],play:[411,535],curve:[193,253],scrub:[297,351]};function My(){return Wt?Wt.play?Y("\u041F\u0430\u0443\u0437\u0430","Pause"):We.frame>=Wt.end?Y("\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C","Replay"):Y("\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C","Resume"):Y("\u0421\u0442\u043E\u043F-\u043A\u0430\u0434\u0440","Freeze")}function Sy(){let s=an.querySelector('[data-do="cue-toggle"]');s&&(s.textContent=My());for(let e of an.querySelectorAll('button[data-do^="cue-"]'))e.dataset.do!=="cue-toggle"&&e.classList.toggle("on",e.dataset.do==="cue-"+Wt?.key)}function i3(s){if(!["01","02"].includes(Ae)||Ke)return;Yn&&(Yn="",Ii(Ic(Ae)));let e=We.air;if(s==="toggle"&&Wt&&We.frame>=Wt.end&&(s=Wt.key),s==="toggle")Wt?Wt.play=!Wt.play:Wt={key:"all",start:0,end:1439,play:!1},We.seek(We.frame);else{let[t,n]=n3[s]||[0,1439];Wt={key:s,start:t,end:n,play:!0},We.seek(t)}We.air=e,pt=We.frame/1440,Lt=0,Sy(),di(),bn()}an.onclick=s=>{let e=s.target.closest("button");if(!e)return;let t=e.dataset.do;if(t==="close")return ol();if(Nt>=0&&["prevStop","nextStop"].includes(t)){let i=Nt+(t==="nextStop"?1:-1);return Zi(hy[i],i)}if(t.startsWith("link"))return Zi(t.slice(4));if(t==="action"||t.startsWith("sky")){t==="action"?by():Vr(+t.slice(3)),an.querySelector('[data-do="'+t+'"]')?.focus({preventScroll:!0});return}if(t.startsWith("cue-"))return i3(t.slice(4));if(t==="page")return Ii(Ic("H"));if(t==="board")return Ii({...hi(1),x:385,y:215,yaw:3,a:16,w:554,h:325});t==="play"||t==="replay"?((t==="replay"||pt>=1)&&(pt=0),yt=t==="replay"||!yt,Lt=0,di(),bn()):/^[0-3]$/.test(t)&&(Rn=+t,di());let n=an.scrollTop;ur(),an.scrollTop=n,an.querySelector('[data-do="'+t+'"]')?.focus({preventScroll:!0})};B("brand").onclick=B("fit").onclick=()=>Ac(0);B("reel").onclick=()=>Zi("01");B("menu").onclick=$2;B("lang").onclick=()=>{xn=Y("en","ru"),Im()};for(let s of["portfolio","atmosphere"])B(s).onclick=()=>{lr(),ol(),jn=jn===s?"":s,sl(),cr()};B("views").onclick=s=>{let e=s.target.closest("button");e&&Ac(+e.dataset.view)};B("plus").onclick=()=>Ec(1.35);B("minus").onclick=()=>Ec(.74);lt.onwheel=s=>{s.preventDefault(),Ec(s.deltaY>0?.83:1.19,!0)};var Ci=new Map,Hr=!1,vm=0;function Lm(s){let e=Ri.getBoundingClientRect();return[s.clientX-e.left,s.clientY-e.top]}function wy(){let[[s,e],[t,n]]=[...Ci.values()];return Math.hypot(s-t,e-n)}lt.onpointerdown=s=>{Xt&&(Ci.set(s.pointerId,Lm(s)),lt.setPointerCapture(s.pointerId),Hr=Ci.size>1,Hr&&(vm=wy()),of(),ko=!1,zr=null,or++,Xi&&Qh())};lt.onpointermove=s=>{let[e,t]=Lm(s),n=Ci.get(s.pointerId);if(!n){s.pointerType==="mouse"&&!rf()&&Ds(Rm(e,t),e,t);return}let i=e-n[0],r=t-n[1];if(!(!Hr&&Math.hypot(i,r)<5)){if(Hr=!0,Yn="",Qh(),Ds(""),Ci.set(s.pointerId,[e,t]),Ci.size>1){let o=wy();ue.zoom=vn(ue.zoom*o/Math.max(1,vm),.72,4.7),vm=o}else s.shiftKey&&!Ke?(ue.yaw=vn(ue.yaw+i*.1,-32,23),ue.a=vn(ue.a+r*.1,9,38)):(ue.x=vn(ue.x-i/qn,0,1536),ue.y=vn(ue.y-r/qn,0,1024));as()}};lt.onpointerleave=()=>Ds("");lt.onpointercancel=lt.onlostpointercapture=s=>{Ci.delete(s.pointerId)&&(Hr=!0,Ci.size||(lr(),Xi&&Ja()))};lt.onpointerup=s=>{if(Ci.has(s.pointerId)&&(Ci.delete(s.pointerId),Hr&&!Ci.size&&(lr(),Xi&&Ja()),!Hr)){let e=Rm(...Lm(s));e&&Zi(e)}};window.onkeydown=s=>{if(!(!Xt||ci.open||Vo.open)){if(ae){r3(s);return}if(!B("mixer").hidden){s.key==="Escape"&&B("mixClose").click();return}if(!B("skies").hidden){s.key==="Escape"&&ar(!0);return}if(!(s.target===B("details")||s.target===B("cue")||s.target===B("scrub")&&s.key.startsWith("Arrow"))){if(ht===5&&!Ae&&!jn&&["ArrowLeft","ArrowRight"].includes(s.key)){s.preventDefault(),Cc(+B("scrub").value+(s.key==="ArrowRight"?1:-1));return}if(s.key==="Escape"&&(Ae?ol():(jn="",Ac(0),sl())),s.key==="0"&&Ac(0),(s.key==="+"||s.key==="=")&&Ec(1.3),s.key==="-"&&Ec(.77),s.key.startsWith("Arrow")&&!Ae){lr(),s.preventDefault();let e=(s.key==="ArrowRight")-(s.key==="ArrowLeft"),t=(s.key==="ArrowDown")-(s.key==="ArrowUp");Ii({x:vn(ue.x+e*55/qn,0,1536),y:vn(ue.y+t*55/qn,0,1024)})}}}};var qi=B("cinema"),Is=B("movieSeek"),nf=()=>Y("\u041C\u0438\u043D\u0443\u0442\u0430 \u0432 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439","A minute in the studio"),ym,xm;function Ty(){if(!ae)return;let s=Ft.status(),e=B("movieVolume"),t=s.busy?Y("\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0437\u0432\u0443\u043A\u0430","Loading sound"):s.on?Y("\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A","Mute sound"):Y("\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A","Turn on sound");Bo(e,t),e.setAttribute("aria-pressed",String(s.on)),e.innerHTML=Dt(s.on?"volume":"quiet"),B("movieAlert").hidden=!s.failed,B("movieAlert").textContent=Y("\u0417\u0432\u0443\u043A \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0435\u0433\u043E \u0441\u043D\u043E\u0432\u0430.","Sound unavailable. Tap to retry.")}function Gr(){ae&&(clearTimeout(xm),qi.classList.remove("quiet"),ae.play&&!ae.drag&&(xm=setTimeout(()=>{!ae?.play||ae.drag||qi.querySelector("button:focus-visible,input:focus-visible")||qi.classList.add("quiet")},2800)))}var s3=s=>Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0");function cf(){let s=B("moviePlay"),e=ae.time>=ni,t=e?Y("\u0421\u043D\u0430\u0447\u0430\u043B\u0430","Replay"):ae.play?Y("\u041F\u0430\u0443\u0437\u0430","Pause"):Y("\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C","Resume");Bo(s,t),s.innerHTML=Dt(e?"again":ae.play?"hold":"play"),B("movieEnd").hidden=!e,B("movieAgain").innerHTML=Dt("again")+Y("\u0415\u0449\u0451 \u0440\u0430\u0437","Replay"),B("movieBack").textContent=Y("\u0412 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0443\u044E","Return to studio"),Gr()}function Ay(s){let e={...s.camera},t=tf(vn((1.16-Xe.x/Math.max(1,Xe.y))/.53,0,1));if(t){let[n,i,r,o]=$0[s.key],a=r-62/.96,c={x:i,y:512-a*.96+o*.28,z:a*.28+o*.96,w:n};for(let l in c)e[l]+=t*(c[l]-e[l])}return e}function Rc(s,e=!0,t=!1){let n=ae.time;s=vn(s,0,ni),ae.time=s;let i=Dd(s,zo),r=i.weight,o=ae.index!==i.index;o&&(or++,ae.index=i.index,B("movieChapter").textContent=i[xn],Ft.focus(i.key==="hills")),r!==ae.weight&&(ae.weight=r,Kt=ti[2].v.map((c,l)=>c+(ti[3].v[l]-c)*r),Nn=r<.5?2:3,Zn=Nn===3,et.toneMappingExposure=.76-.11*r,Em()),s>=ni&&ae.play&&(ae.play=!1,ae.mark=0,Ft.movie(s,!0),cf()),We=ym(s),pt=We.frame/1440,Object.assign(ue,Ay(i)),ae.motion=ae.play&&(i.pan||r>0&&r<1),di(!1),as(e),ae.drag||(Is.value=String(s));let a=s3(s);(a!==ae.display||o)&&(ae.display=a,B("movieClock").textContent=a+" / 1:00",Is.setAttribute("aria-valuetext",i[xn]+" \xB7 "+a)),Is.style.setProperty("--pos",s/ni*100+"%")}function Ey(s){if(!ae.play)return;let e=ae.mark?Math.max(0,s-ae.mark)/1e3:0;ae.mark=s,e&&Rc(ae.time+e,!1)}function Ry(s){if(ae||!Xt||Ke)return;ar(),Pc(!1),Ds("");let{_gsap:e,...t}=ue;of(),ko=!1,zr=null,clearTimeout(Tc),Xi=!1,ym||(ym=o_()),ae={saved:{camera0:t,excerpt:Wt,live:We,phase:pt,playing:yt,stage:Rn,opened:Ae,view:ht,mode:jn,walk:Nt,autoRun:Yi,pendingFocus:Yn,preset:Nn,night:Zn,rain:Ei,fromSky:sf,palette:Kt,change:fi,blendTime:$a,tour:kt,light:Ps,fairy:Ls,steam:ls},origin:s,time:0,mark:0,play:!0,index:-1,weight:-1,drag:!1},Wt=null,ht=0,jn=Ae=Yn="",Nt=-1,Rn=3,Yi=yt=!1,Ei=!1,Ps=Ls=ls=!0,Oo.material.uniforms.teacup.value=1,fi=$a=Cs=Lt=0,kt=-1,document.body.classList.add("showFilm"),document.querySelector("main").inert=!0,qi.hidden=!1,qi.setAttribute("aria-label",nf()),B("movieTitle").textContent=nf(),B("movieClose").innerHTML=Dt("cross")+"<span>"+Y("\u0412 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0443\u044E","Return")+"</span>",Bo(B("movieClose"),Y("\u0412 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0443\u044E","Return to studio")),Bo(Is,Y("\u041F\u043E\u0437\u0438\u0446\u0438\u044F \u0432 \u0444\u0438\u043B\u044C\u043C\u0435","Movie position")),qi.focus({preventScroll:!0}),Xe.set(Ri.clientWidth,Ri.clientHeight),Ft.movie(0,!1),Ty(),Rc(0,!0,!0),cf(),bn()}function Cy(){if(!ae)return;let{saved:s,origin:e}=ae;clearTimeout(xm),qi.hidden=!0,ae=null,or++,document.body.classList.remove("showFilm"),document.querySelector("main").inert=!1,{excerpt:Wt,live:We,phase:pt,playing:yt,stage:Rn,opened:Ae,view:ht,mode:jn,walk:Nt,autoRun:Yi,pendingFocus:Yn,preset:Nn,night:Zn,rain:Ei,fromSky:sf,palette:Kt,change:fi,blendTime:$a,tour:kt,light:Ps,fairy:Ls,steam:ls}=s,Object.assign(ue,s.camera0),Oo.material.uniforms.teacup.value=+ls,Lt=Cs=0,Ft.movie(null,!1),il(),cr(),di(!1),ji(),bn(),(e?.offsetWidth?e:B("menu")).focus({preventScroll:!0})}function Lc(s){ae&&(s&&ae.time>=ni&&Rc(0,!1,!0),ae.play=s&&ae.time<ni,ae.mark=0,Ft.movie(ae.time,!ae.play),cf(),Rc(ae.time,!0,!0),bn())}function Dm(s){if(!ae)return;let e=ae.time>=ni;ae.mark=0,Rc(s,!0,!0),ae.drag||Ft.movie(ae.time,!ae.play),e!==ae.time>=ni&&cf(),Gr(),bn()}B("watch").onclick=()=>Ry(B("watch"));B("moviePlay").onclick=()=>Lc(!ae.play);B("movieAgain").onclick=()=>Lc(!0);B("movieClose").onclick=B("movieBack").onclick=Cy;B("movieVolume").onclick=()=>{Ft.enable(!Ft.status().on),Gr()};Is.onpointerdown=s=>{!ae||ae.drag||(ae.resume=ae.play,ae.drag=!0,Is.setPointerCapture(s.pointerId),Lc(!1))};Is.oninput=()=>Dm(+Is.value);Is.onlostpointercapture=Is.onpointercancel=()=>{!ae||!ae.drag||(ae.drag=!1,Lc(ae.resume&&ae.time<ni))};qi.onpointermove=s=>{s.pointerType==="mouse"&&Gr()};qi.onfocusin=Gr;qi.onclick=s=>{!ae||s.target.closest("button,input")||(qi.classList.contains("quiet")||!ae.play?Gr():qi.classList.add("quiet"))};function r3(s){if(Gr(),s.key==="Escape"){s.preventDefault(),Cy();return}if(s.key===" "&&s.target.tagName!=="BUTTON"){s.preventDefault(),Lc(!ae.play);return}if(["ArrowRight","ArrowLeft","Home","End"].includes(s.key)){s.preventDefault(),Dm(s.key==="Home"?0:s.key==="End"?ni:ae.time+(s.key==="ArrowRight"?5:-5));return}s.key.toLowerCase()==="m"&&!s.metaKey&&!s.ctrlKey&&B("movieVolume").click()}location.hash==="#qa"&&(window.roomQA={order:s=>Zt.sort(s),culling:s=>{bm=s},cinema:()=>ae?{time:ae.time,play:ae.play,index:ae.index,weight:ae.weight,mark:ae.mark}:null,seekMovie:Dm,stepMovie:Ey,sound:()=>Ft.sample(),weather:s=>{Zh(s),yn()},weatherTick:uy,chooseSky:Vr,freeze:()=>(Or=!0,Lt=0,We.state),unfreeze:()=>{Or=!1,Lt=0,bn()},advance:(s,e=!0)=>(Or=!0,We.step(s,e),pt=We.frame/1440,di(),We.state),simulate:(s,e,t,n=!0)=>(Or=!0,We.seek(e),s&&We.tap(s,cs[s].getWorldPosition(new U).multiplyScalar(270).toArray(),n?-21:0,n?14:30),We.step(t,!0),pt=We.frame/1440,di(!1),{...We.state,...Zt.check(),tip:Zt.spot()}),actor:()=>({...Zt.check(),tip:Zt.spot()}),plate:(s=0,e=30,t=0,n=900,i=600,r=524,o=531,a=280,c=600,l=!1,u=!1,h=!1,f=!1,d=!1)=>{h||tn.reset(),Zt.overview(d),qa(),ct.choose(-1),Zh(typeof l=="number"?l:l?3:2),et.getPixelRatio()!==1&&et.setPixelRatio(1),(lt.width!==n||lt.height!==i)&&et.setSize(n,i,!1);let _=r/540;return Object.assign(St,{left:-_,right:_,top:_*i/n,bottom:-_*i/n}),St.rotation.set(-Ya(e),Ya(t),0,"YXZ"),St.position.set(o/270,a/270,c/270).add(new U(0,0,14).applyQuaternion(St.quaternion)),St.updateProjectionMatrix(),St.updateMatrixWorld(),f_(et,pn,St,Zt,[...Br,Fr],n,i,!1)},seated:(s=!1,e=0)=>{let t=new sn(62,1.6,.295,14);t.position.set(602.89,389.62,637.19).divideScalar(270),t.lookAt(new U(386,337,489).divideScalar(270)),t.updateProjectionMatrix(),t.updateMatrixWorld(),tn.reset(),Zt.overview(!1),qa(),ct.choose(-1),Zh(s?3:2),et.setPixelRatio(1),et.setSize(1344,840,!1),Mo(Pt,Jt,e/1440,3),ct.trace(Pt);let n=pn.background;pn.background=new Be(s?2103343:4400952),et.render(pn,t);let i=lt.toDataURL("image/webp",.97);return pn.background=n,i},overviewShot:s=>window.roomQA.take(...s,!1,!1,!1,!0),take:(s=0,e=30,t=0,n=900,i=600,r=524,o=531,a=280,c=600,l=!1,u=!1,h=!1,f=!1,d=!1)=>{h||tn.reset(),Zt.overview(d),qa(),ct.choose(-1),Zh(typeof l=="number"?l:l?3:2),et.getPixelRatio()!==1&&et.setPixelRatio(1),(lt.width!==n||lt.height!==i)&&et.setSize(n,i,!1);let _=r/540;Object.assign(St,{left:-_,right:_,top:_*i/n,bottom:-_*i/n}),St.rotation.set(-Ya(e),Ya(t),0,"YXZ"),St.position.set(o/270,a/270,c/270).add(new U(0,0,14).applyQuaternion(St.quaternion)),St.updateProjectionMatrix(),St.updateMatrixWorld(),Mo(Pt,Jt,s,3),ct.trace(Pt),pn.background=f?null:new Be(l?2103343:4400952),tn.render(h?"pen":"",[l],[el,Oo]);let g=lt.toDataURL(f?"image/webp":u?"image/jpeg":"image/png",.965);return pn.background=null,[g,Zt.spot(),et.info.render.triangles,tn.info().hit]},turn:s=>{Jt.rotation.copy(Jt.userData.r0),Jt.rotation.y+=.676*s,Jt.rotation.z-=.13*s},filter:s=>{ay=s,tn.reset()},checkLayer:s=>(ct.trace(Pt),tn.render(s,[s,ct.info().active],[el,Oo]),lt.toDataURL()),cacheMode:s=>{ty=!s,tn.reset(),yn()},frame:hi,refresh:as,focus:Ic,seek:s=>{Object.assign(ue,s),as()},route:(s,e,t)=>{let n=tf(t);for(let i in s)typeof s[i]=="number"&&(ue[i]=s[i]+(e[i]-s[i])*n);as()},film:(s,e,t,n=960,i=-1,r=0)=>{tn.reset(),qa(),ct.choose(-1),et.getPixelRatio()!==1&&et.setPixelRatio(1),lt.width!==n&&et.setSize(n,n*2/3,!1);let o=ui.getObjectByName(s),a=ui.getObjectByName(e),c=o.clone(),l=u=>u.getWorldPosition(new U).add(new U(0,0,-14).applyQuaternion(u.getWorldQuaternion(new vt)));c.position.copy(l(o)).lerp(l(a),t),c.quaternion.copy(o.getWorldQuaternion(new vt)).slerp(a.getWorldQuaternion(new vt),t),c.position.add(new U(0,0,14).applyQuaternion(c.quaternion));for(let u of["left","right","top","bottom"])c[u]=fo.lerp(o[u],a[u],t);return c.updateProjectionMatrix(),Mo(Pt,Jt,r,Math.max(0,i)),i===-2&&(Mo(Pt,Jt,0,3),Jt.rotation.y+=.676*r,Jt.rotation.z-=.13*r),ct.trace(Pt),pn.background=new Be(984349),et.render(pn,c),lt.toDataURL("image/jpeg",.965)},debug:(s=0,e=!1,t=!1,n=Xn,i=null)=>{if(Ai=!0,e&&t)throw Error("ranges");ct.debug(s,e),ct.choose(i??(t?6:-1)),et.getPixelRatio()!==n&&et.setPixelRatio(n),yn()},auto:()=>{Ai=!1,ct.debug(0),et.setPixelRatio(Xn),yn()},repaint:yn,select:Ac,open:Zi,close:ol,action:by,renderCamera:(s,e=1536)=>{let t=ui.getObjectByName(s);if(ui.updateMatrixWorld(!0),!t?.isOrthographicCamera)throw Error(s);tn.reset(),qa(),ct.trace(Pt),ct.choose(-1),et.setPixelRatio(1),et.setSize(e,e*2/3,!1),pn.background=new Be(984349),et.render(pn,t);let n=lt.toDataURL();return pn.background=null,et.setPixelRatio(Xn),ji(),n},record:()=>(ef(),lt.toDataURL()),pick:Rm,anchors:wm,state:ue,sample:(s,e)=>{Rn=s,pt=e,yt=!1,di(),ui.updateMatrixWorld(!0);let t=Zt.tip.getWorldPosition(new U);return[...Pt.parent.worldToLocal(t).multiplyScalar(270).toArray(),...Jt.rotation.toArray().slice(0,3)]},inspect:()=>({localShapes:Zt?.local,skipped:um,uniformRig:Zt?.uniformRig,walk:Nt,welcome:tl,quality:en,smallActor:Kh,lightMode:kr,palette:Kt,preset:Nn,change:fi,tour:kt,live:We.state,autoRun:Yi,running:Qa(),pendingFocus:Yn,prep:fm,prepareLOD:dm,prepareSize:pm,culled:gm,dpr:Xn,queue:nl?.info(),flight:or,reducedQuality:Xi,cuff:Pt?.userData.cuff,stroke:Pt?.userData.stroke,cache:tn?.info(),tween:rf(),lighting:ct?.info(),buffer:[lt.width,lt.height],ready:Xt,flat:Ke,lang:xn,opened:Ae,mode:jn,view:ht,lens:_n,phase:pt,playing:yt,stage:Rn,light:Ps,fairy:Ls,night:Zn,steam:ls,rain:Ei,music:Mm,hover:Za,calls:et?.info.render.calls,tri:et?.info.render.triangles,hand:Pt?.position.toArray(),face:Jt?.rotation.toArray(),hits:Object.keys(cs),names:Object.values(cs).map(s=>s.name)})});var Vo=J0({t:Y,icon:Dt,audible:()=>Ft.status().on,enter(s){if(!s){Lt=Cs=0,Pc(!1),ar(),Ft.external(!0);for(let e of Ti.getTweensOf(ue))e.pause()}},leave(s){if(s){try{history.replaceState(null,"",location.pathname+location.search)}catch{}_y();return}Lt=Cs=0,Ft.external(!1),us?.resume(performance.now());for(let e of Ti.getTweensOf(ue))e.resume();ji(),bn(),B("menu").focus({preventScroll:!0})}});location.hash==="#portrait"?Vo.route():_y();})();
