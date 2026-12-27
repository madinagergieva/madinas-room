(()=>{var dm=["x","y","z","yaw","a","w","h"],Zv=s=>s*s*s*(10+s*(6*s-15));function pm(s,e,t,n,i){let r={...s},o={...s,...e},a=0,l=i;function c(u,h,f,d){if(u===1){for(let y of dm)d[y]=o[y];d.zoom=o.zoom;return}let _=Zv(u),g=y=>Math.min(h/y.w,f/y.h),m=g(r)*r.zoom,p=g(o)*o.zoom,w=Math.log(p/m),b=Math.abs(w)<1e-6?_:Math.expm1(-w*_)/Math.expm1(-w);for(let y of dm){let M=y==="x"||y==="y"||y==="z"?b:_;d[y]=r[y]+(o[y]-r[y])*M}d.zoom=m*Math.exp(w*_-n*16*_*_*(1-_)*(1-_))/g(d)}return{sample:c,resume:u=>{l=u},step(u,h,f,d){let _=Math.max(0,u-l);l=u;let g=_/(1e3*t),m=a===0?.235:_>500?.5:.265;return a=Math.min(1,a+Math.min(m,g)),a>.978&&(a=1),c(a,h,f,d),a}}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Qm=0,vf=1,eg=2;var yf=1,tg=2,ds=3,di=0,Fn=1,Wt=2,ks=0,Br=1,Sl=2,xf=3,bf=4,ng=5,cr=100,ig=101,sg=102,rg=103,og=104,ag=200,lg=201,cg=202,ug=203,kc=204,Bc=205,hg=206,fg=207,dg=208,pg=209,mg=210,gg=211,_g=212,vg=213,yg=214,su=0,ta=1,ru=2,zr=3,ou=4,au=5,lu=6,cu=7,Mf=0,xg=1,bg=2,Bs=0,Mg=1,Sg=2,wg=3,Tg=4,Ag=5,Eg=6,wl=7,cf="attached",Rg="detached",Sf=300,Kr=301,Jr=302,uu=303,hu=304,Tl=306,ur=1e3,ss=1001,Ho=1002,pn=1003,fu=1004;var $r=1005;var mn=1006,na=1007;var Zi=1008;var ji=1009,wf=1010,Tf=1011,ia=1012,du=1013,Ei=1014,Ri=1015,sa=1016,pu=1017,mu=1018,ra=1020,Af=35902,Ef=1021,Rf=1022,gi=1023,Go=1026,oa=1027,gu=1028,_u=1029,Al=1030,vu=1031;var yu=1033,El=33776,Rl=33777,Cl=33778,Il=33779,xu=35840,bu=35841,Mu=35842,Su=35843,wu=36196,Tu=37492,Au=37496,Eu=37808,Ru=37809,Cu=37810,Iu=37811,Pu=37812,Lu=37813,Du=37814,Nu=37815,Uu=37816,Fu=37817,Ou=37818,ku=37819,Bu=37820,zu=37821,Pl=36492,Vu=36494,Hu=36495,Cf=36283,Gu=36284,Wu=36285,Xu=36286,Cg=2200,Ig=2201,Pg=2202,Vr=2300,Hr=2301,Oc=2302,Or=2400,kr=2401,Qa=2402,qu=2500,Lg=2501,If=0,Ll=1,aa=2,Dg=3200,Ng=3201;var Pf=0,Ug=1,zs="",nn="srgb",gn="srgb-linear",el="linear",mt="srgb";var Fr=7680;var uf=519,Fg=512,Og=513,kg=514,Lf=515,Bg=516,zg=517,Vg=518,Hg=519,zc=35044,Dl=35048;var Df="300 es",Xi=2e3,tl=2001;var os=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mm=1234567,Ja=Math.PI/180,Gr=180/Math.PI;function Yi(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[s&255]+wn[s>>8&255]+wn[s>>16&255]+wn[s>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function et(s,e,t){return Math.max(e,Math.min(t,s))}function Nf(s,e){return(s%e+e)%e}function jv(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Kv(s,e,t){return s!==e?(t-s)/(e-s):0}function $a(s,e,t){return(1-t)*s+t*e}function Jv(s,e,t,n){return $a(s,e,1-Math.exp(-t*n))}function $v(s,e=1){return e-Math.abs(Nf(s,e*2)-e)}function Qv(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function ey(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function ty(s,e){return s+Math.floor(Math.random()*(e-s+1))}function ny(s,e){return s+Math.random()*(e-s)}function iy(s){return s*(.5-Math.random())}function sy(s){s!==void 0&&(mm=s);let e=mm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ry(s){return s*Ja}function oy(s){return s*Gr}function ay(s){return(s&s-1)===0&&s!==0}function ly(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function cy(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function uy(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),_=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*h,l*f,a*c);break;case"YZY":s.set(l*f,a*u,l*h,a*c);break;case"ZXZ":s.set(l*h,l*f,a*u,a*c);break;case"XZX":s.set(a*u,l*_,l*d,a*c);break;case"YXY":s.set(l*d,a*u,l*_,a*c);break;case"ZYZ":s.set(l*_,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Wi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function pt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Vs={DEG2RAD:Ja,RAD2DEG:Gr,generateUUID:Yi,clamp:et,euclideanModulo:Nf,mapLinear:jv,inverseLerp:Kv,lerp:$a,damp:Jv,pingpong:$v,smoothstep:Qv,smootherstep:ey,randInt:ty,randFloat:ny,randFloatSpread:iy,seededRandom:sy,degToRad:ry,radToDeg:oy,isPowerOfTwo:ay,ceilPowerOfTwo:ly,floorPowerOfTwo:cy,setQuaternionFromProperEuler:uy,normalize:pt,denormalize:Wi},Xe=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],f=r[o+0],d=r[o+1],_=r[o+2],g=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=_,e[t+3]=g;return}if(h!==g||l!==f||c!==d||u!==_){let m=1-a,p=l*f+c*d+u*_+h*g,w=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let M=Math.sqrt(b),A=Math.atan2(M,p*w);m=Math.sin(m*A)/M,a=Math.sin(a*A)/M}let y=a*w;if(l=l*m+f*y,c=c*m+d*y,u=u*m+_*y,h=h*m+g*y,m===1-a){let M=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=M,c*=M,u*=M,h*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o],f=r[o+1],d=r[o+2],_=r[o+3];return e[t]=a*_+u*h+l*d-c*f,e[t+1]=l*_+u*f+c*h-a*d,e[t+2]=c*_+u*d+a*f-l*h,e[t+3]=u*_-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(r/2),f=l(n/2),d=l(i/2),_=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*_,this._y=c*d*h-f*u*_,this._z=c*u*_+f*d*h,this._w=c*u*h-f*d*_;break;case"YXZ":this._x=f*u*h+c*d*_,this._y=c*d*h-f*u*_,this._z=c*u*_-f*d*h,this._w=c*u*h+f*d*_;break;case"ZXY":this._x=f*u*h-c*d*_,this._y=c*d*h+f*u*_,this._z=c*u*_+f*d*h,this._w=c*u*h-f*d*_;break;case"ZYX":this._x=f*u*h-c*d*_,this._y=c*d*h+f*u*_,this._z=c*u*_-f*d*h,this._w=c*u*h+f*d*_;break;case"YZX":this._x=f*u*h+c*d*_,this._y=c*d*h+f*u*_,this._z=c*u*_-f*d*h,this._w=c*u*h-f*d*_;break;case"XZY":this._x=f*u*h-c*d*_,this._y=c*d*h-f*u*_,this._z=c*u*_+f*d*h,this._w=c*u*h+f*d*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=i+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Uh.copy(this).projectOnVector(e),this.sub(Uh)}reflect(e){return this.sub(Uh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Uh=new L,gm=new gt,qe=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],_=n[8],g=i[0],m=i[3],p=i[6],w=i[1],b=i[4],y=i[7],M=i[2],A=i[5],S=i[8];return r[0]=o*g+a*w+l*M,r[3]=o*m+a*b+l*A,r[6]=o*p+a*y+l*S,r[1]=c*g+u*w+h*M,r[4]=c*m+u*b+h*A,r[7]=c*p+u*y+h*S,r[2]=f*g+d*w+_*M,r[5]=f*m+d*b+_*A,r[8]=f*p+d*y+_*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,_=t*h+n*f+i*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/_;return e[0]=h*g,e[1]=(i*c-u*n)*g,e[2]=(a*n-i*o)*g,e[3]=f*g,e[4]=(u*t-i*l)*g,e[5]=(i*r-a*t)*g,e[6]=d*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Fh.makeScale(e,t)),this}rotate(e){return this.premultiply(Fh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Fh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fh=new qe;function Uf(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Wo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Gg(){let s=Wo("canvas");return s.style.display="block",s}var _m={};function Wr(s){s in _m||(_m[s]=!0,console.warn(s))}function Wg(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var vm=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ym=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hy(){let s={enabled:!0,workingColorSpace:gn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===mt&&(i.r=Ls(i.r),i.g=Ls(i.g),i.b=Ls(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(i.r=Vo(i.r),i.g=Vo(i.g),i.b=Vo(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===zs?el:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Wr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Wr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[gn]:{primaries:e,whitePoint:n,transfer:el,toXYZ:vm,fromXYZ:ym,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:vm,fromXYZ:ym,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),s}var st=hy();function Ls(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Vo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Eo,Vc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Eo===void 0&&(Eo=Wo("canvas")),Eo.width=e.width,Eo.height=e.height;let i=Eo.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Eo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Wo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ls(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ls(t[n]/255)*255):t[n]=Ls(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},fy=0,Xo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fy++}),this.uuid=Yi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Oh(i[o].image)):r.push(Oh(i[o]))}else r=Oh(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Oh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Vc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var dy=0,kh=new L,cn=class s extends os{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=ss,i=ss,r=mn,o=Zi,a=gi,l=ji,c=s.DEFAULT_ANISOTROPY,u=zs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dy++}),this.uuid=Yi(),this.name="",this.source=new Xo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(kh).x}get height(){return this.source.getSize(kh).y}get depth(){return this.source.getSize(kh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ur:e.x=e.x-Math.floor(e.x);break;case ss:e.x=e.x<0?0:1;break;case Ho:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ur:e.y=e.y-Math.floor(e.y);break;case ss:e.y=e.y<0?0:1;break;case Ho:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Sf;cn.DEFAULT_ANISOTROPY=1;var rt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],_=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+g)<.1&&Math.abs(_+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,y=(d+1)/2,M=(p+1)/2,A=(u+f)/4,S=(h+g)/4,R=(_+m)/4;return b>y&&b>M?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=A/n,r=S/n):y>M?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=A/i,r=R/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=S/r,i=R/r),this.set(n,i,r,t),this}let w=Math.sqrt((m-_)*(m-_)+(h-g)*(h-g)+(f-u)*(f-u));return Math.abs(w)<.001&&(w=1),this.x=(m-_)/w,this.y=(h-g)/w,this.z=(f-u)/w,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Hc=class extends os{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new cn(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Xo(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends Hc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},nl=class extends cn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=pn,this.minFilter=pn,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gc=class extends cn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=pn,this.minFilter=pn,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _n=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Vi):Vi.fromBufferAttribute(r,o),Vi.applyMatrix4(e.matrixWorld),this.expandByPoint(Vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dc.copy(n.boundingBox)),dc.applyMatrix4(e.matrixWorld),this.union(dc)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vi),Vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ga),pc.subVectors(this.max,Ga),Ro.subVectors(e.a,Ga),Co.subVectors(e.b,Ga),Io.subVectors(e.c,Ga),nr.subVectors(Co,Ro),ir.subVectors(Io,Co),Lr.subVectors(Ro,Io);let t=[0,-nr.z,nr.y,0,-ir.z,ir.y,0,-Lr.z,Lr.y,nr.z,0,-nr.x,ir.z,0,-ir.x,Lr.z,0,-Lr.x,-nr.y,nr.x,0,-ir.y,ir.x,0,-Lr.y,Lr.x,0];return!Bh(t,Ro,Co,Io,pc)||(t=[1,0,0,0,1,0,0,0,1],!Bh(t,Ro,Co,Io,pc))?!1:(mc.crossVectors(nr,ir),t=[mc.x,mc.y,mc.z],Bh(t,Ro,Co,Io,pc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(As[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),As[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),As[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),As[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),As[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),As[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),As[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),As[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(As),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},As=[new L,new L,new L,new L,new L,new L,new L,new L],Vi=new L,dc=new _n,Ro=new L,Co=new L,Io=new L,nr=new L,ir=new L,Lr=new L,Ga=new L,pc=new L,mc=new L,Dr=new L;function Bh(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Dr.fromArray(s,r);let a=i.x*Math.abs(Dr.x)+i.y*Math.abs(Dr.y)+i.z*Math.abs(Dr.z),l=e.dot(Dr),c=t.dot(Dr),u=n.dot(Dr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var py=new _n,Wa=new L,zh=new L,Xn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):py.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wa.subVectors(e,this.center);let t=Wa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Wa,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wa.copy(e.center).add(zh)),this.expandByPoint(Wa.copy(e.center).sub(zh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Es=new L,Vh=new L,gc=new L,sr=new L,Hh=new L,_c=new L,Gh=new L,as=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Es)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Es.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Es.copy(this.origin).addScaledVector(this.direction,t),Es.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Vh.copy(e).add(t).multiplyScalar(.5),gc.copy(t).sub(e).normalize(),sr.copy(this.origin).sub(Vh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(gc),a=sr.dot(this.direction),l=-sr.dot(gc),c=sr.lengthSq(),u=Math.abs(1-o*o),h,f,d,_;if(u>0)if(h=o*l-a,f=o*a-l,_=r*u,h>=0)if(f>=-_)if(f<=_){let g=1/u;h*=g,f*=g,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-_?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=_?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Vh).addScaledVector(gc,f),d}intersectSphere(e,t){Es.subVectors(e.center,this.origin);let n=Es.dot(this.direction),i=Es.dot(Es)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Es)!==null}intersectTriangle(e,t,n,i,r){Hh.subVectors(t,e),_c.subVectors(n,e),Gh.crossVectors(Hh,_c);let o=this.direction.dot(Gh),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;sr.subVectors(this.origin,e);let l=a*this.direction.dot(_c.crossVectors(sr,_c));if(l<0)return null;let c=a*this.direction.dot(Hh.cross(sr));if(c<0||l+c>o)return null;let u=-a*sr.dot(Gh);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class s{constructor(e,t,n,i,r,o,a,l,c,u,h,f,d,_,g,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,h,f,d,_,g,m)}set(e,t,n,i,r,o,a,l,c,u,h,f,d,_,g,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=_,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Po.setFromMatrixColumn(e,0).length(),r=1/Po.setFromMatrixColumn(e,1).length(),o=1/Po.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,_=a*u,g=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+_*c,t[5]=f-g*c,t[9]=-a*l,t[2]=g-f*c,t[6]=_+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,_=c*u,g=c*h;t[0]=f+g*a,t[4]=_*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-_,t[6]=g+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,_=c*u,g=c*h;t[0]=f-g*a,t[4]=-o*h,t[8]=_+d*a,t[1]=d+_*a,t[5]=o*u,t[9]=g-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,_=a*u,g=a*h;t[0]=l*u,t[4]=_*c-d,t[8]=f*c+g,t[1]=l*h,t[5]=g*c+f,t[9]=d*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,_=a*l,g=a*c;t[0]=l*u,t[4]=g-f*h,t[8]=_*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+_,t[10]=f-g*h}else if(e.order==="XZY"){let f=o*l,d=o*c,_=a*l,g=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+g,t[5]=o*u,t[9]=d*h-_,t[2]=_*h-d,t[6]=a*u,t[10]=g*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(my,e,gy)}lookAt(e,t,n){let i=this.elements;return hi.subVectors(e,t),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),rr.crossVectors(n,hi),rr.lengthSq()===0&&(Math.abs(n.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),rr.crossVectors(n,hi)),rr.normalize(),vc.crossVectors(hi,rr),i[0]=rr.x,i[4]=vc.x,i[8]=hi.x,i[1]=rr.y,i[5]=vc.y,i[9]=hi.y,i[2]=rr.z,i[6]=vc.z,i[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],_=n[2],g=n[6],m=n[10],p=n[14],w=n[3],b=n[7],y=n[11],M=n[15],A=i[0],S=i[4],R=i[8],v=i[12],x=i[1],C=i[5],D=i[9],N=i[13],O=i[2],G=i[6],k=i[10],X=i[14],B=i[3],Q=i[7],te=i[11],ge=i[15];return r[0]=o*A+a*x+l*O+c*B,r[4]=o*S+a*C+l*G+c*Q,r[8]=o*R+a*D+l*k+c*te,r[12]=o*v+a*N+l*X+c*ge,r[1]=u*A+h*x+f*O+d*B,r[5]=u*S+h*C+f*G+d*Q,r[9]=u*R+h*D+f*k+d*te,r[13]=u*v+h*N+f*X+d*ge,r[2]=_*A+g*x+m*O+p*B,r[6]=_*S+g*C+m*G+p*Q,r[10]=_*R+g*D+m*k+p*te,r[14]=_*v+g*N+m*X+p*ge,r[3]=w*A+b*x+y*O+M*B,r[7]=w*S+b*C+y*G+M*Q,r[11]=w*R+b*D+y*k+M*te,r[15]=w*v+b*N+y*X+M*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],_=e[3],g=e[7],m=e[11],p=e[15];return _*(+r*l*h-i*c*h-r*a*f+n*c*f+i*a*d-n*l*d)+g*(+t*l*d-t*c*f+r*o*f-i*o*d+i*c*u-r*l*u)+m*(+t*c*h-t*a*d-r*o*h+n*o*d+r*a*u-n*c*u)+p*(-i*a*u-t*l*h+t*a*f+i*o*h-n*o*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],_=e[12],g=e[13],m=e[14],p=e[15],w=h*m*c-g*f*c+g*l*d-a*m*d-h*l*p+a*f*p,b=_*f*c-u*m*c-_*l*d+o*m*d+u*l*p-o*f*p,y=u*g*c-_*h*c+_*a*d-o*g*d-u*a*p+o*h*p,M=_*h*l-u*g*l-_*a*f+o*g*f+u*a*m-o*h*m,A=t*w+n*b+i*y+r*M;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/A;return e[0]=w*S,e[1]=(g*f*r-h*m*r-g*i*d+n*m*d+h*i*p-n*f*p)*S,e[2]=(a*m*r-g*l*r+g*i*c-n*m*c-a*i*p+n*l*p)*S,e[3]=(h*l*r-a*f*r-h*i*c+n*f*c+a*i*d-n*l*d)*S,e[4]=b*S,e[5]=(u*m*r-_*f*r+_*i*d-t*m*d-u*i*p+t*f*p)*S,e[6]=(_*l*r-o*m*r-_*i*c+t*m*c+o*i*p-t*l*p)*S,e[7]=(o*f*r-u*l*r+u*i*c-t*f*c-o*i*d+t*l*d)*S,e[8]=y*S,e[9]=(_*h*r-u*g*r-_*n*d+t*g*d+u*n*p-t*h*p)*S,e[10]=(o*g*r-_*a*r+_*n*c-t*g*c-o*n*p+t*a*p)*S,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*d-t*a*d)*S,e[12]=M*S,e[13]=(u*g*i-_*h*i+_*n*f-t*g*f-u*n*m+t*h*m)*S,e[14]=(_*a*i-o*g*i-_*n*l+t*g*l+o*n*m-t*a*m)*S,e[15]=(o*h*i-u*a*i+u*n*l-t*h*l-o*n*f+t*a*f)*S,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,_=r*h,g=o*u,m=o*h,p=a*h,w=l*c,b=l*u,y=l*h,M=n.x,A=n.y,S=n.z;return i[0]=(1-(g+p))*M,i[1]=(d+y)*M,i[2]=(_-b)*M,i[3]=0,i[4]=(d-y)*A,i[5]=(1-(f+p))*A,i[6]=(m+w)*A,i[7]=0,i[8]=(_+b)*S,i[9]=(m-w)*S,i[10]=(1-(f+g))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Po.set(i[0],i[1],i[2]).length(),o=Po.set(i[4],i[5],i[6]).length(),a=Po.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Hi.copy(this);let c=1/r,u=1/o,h=1/a;return Hi.elements[0]*=c,Hi.elements[1]*=c,Hi.elements[2]*=c,Hi.elements[4]*=u,Hi.elements[5]*=u,Hi.elements[6]*=u,Hi.elements[8]*=h,Hi.elements[9]*=h,Hi.elements[10]*=h,t.setFromRotationMatrix(Hi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Xi,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),_,g;if(l)_=r/(o-r),g=o*r/(o-r);else if(a===Xi)_=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===tl)_=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Xi,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),_,g;if(l)_=1/(o-r),g=o/(o-r);else if(a===Xi)_=-2/(o-r),g=-(o+r)/(o-r);else if(a===tl)_=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Po=new L,Hi=new De,my=new L(0,0,0),gy=new L(1,1,1),rr=new L,vc=new L,hi=new L,xm=new De,bm=new gt,Nn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bm.setFromEuler(this),this.setFromQuaternion(bm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var qo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_y=0,Mm=new L,Lo=new gt,Rs=new De,yc=new L,Xa=new L,vy=new L,yy=new gt,Sm=new L(1,0,0),wm=new L(0,1,0),Tm=new L(0,0,1),Am={type:"added"},xy={type:"removed"},Do={type:"childadded",child:null},Wh={type:"childremoved",child:null},kt=class s extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_y++}),this.uuid=Yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new L,t=new Nn,n=new gt,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new De},normalMatrix:{value:new qe}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Lo.setFromAxisAngle(e,t),this.quaternion.multiply(Lo),this}rotateOnWorldAxis(e,t){return Lo.setFromAxisAngle(e,t),this.quaternion.premultiply(Lo),this}rotateX(e){return this.rotateOnAxis(Sm,e)}rotateY(e){return this.rotateOnAxis(wm,e)}rotateZ(e){return this.rotateOnAxis(Tm,e)}translateOnAxis(e,t){return Mm.copy(e).applyQuaternion(this.quaternion),this.position.add(Mm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sm,e)}translateY(e){return this.translateOnAxis(wm,e)}translateZ(e){return this.translateOnAxis(Tm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Rs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yc.copy(e):yc.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rs.lookAt(Xa,yc,this.up):Rs.lookAt(yc,Xa,this.up),this.quaternion.setFromRotationMatrix(Rs),i&&(Rs.extractRotation(i.matrixWorld),Lo.setFromRotationMatrix(Rs),this.quaternion.premultiply(Lo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Am),Do.child=e,this.dispatchEvent(Do),Do.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xy),Wh.child=e,this.dispatchEvent(Wh),Wh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Rs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Am),Do.child=e,this.dispatchEvent(Do),Do.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,e,vy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,yy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};kt.DEFAULT_UP=new L(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gi=new L,Cs=new L,Xh=new L,Is=new L,No=new L,Uo=new L,Em=new L,qh=new L,Yh=new L,Zh=new L,jh=new rt,Kh=new rt,Jh=new rt,lr=class s{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Gi.subVectors(e,t),i.cross(Gi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Gi.subVectors(i,t),Cs.subVectors(n,t),Xh.subVectors(e,t);let o=Gi.dot(Gi),a=Gi.dot(Cs),l=Gi.dot(Xh),c=Cs.dot(Cs),u=Cs.dot(Xh),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,_=(o*u-a*l)*f;return r.set(1-d-_,_,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Is)===null?!1:Is.x>=0&&Is.y>=0&&Is.x+Is.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Is)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Is.x),l.addScaledVector(o,Is.y),l.addScaledVector(a,Is.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return jh.setScalar(0),Kh.setScalar(0),Jh.setScalar(0),jh.fromBufferAttribute(e,t),Kh.fromBufferAttribute(e,n),Jh.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(jh,r.x),o.addScaledVector(Kh,r.y),o.addScaledVector(Jh,r.z),o}static isFrontFacing(e,t,n,i){return Gi.subVectors(n,t),Cs.subVectors(e,t),Gi.cross(Cs).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gi.subVectors(this.c,this.b),Cs.subVectors(this.a,this.b),Gi.cross(Cs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;No.subVectors(i,n),Uo.subVectors(r,n),qh.subVectors(e,n);let l=No.dot(qh),c=Uo.dot(qh);if(l<=0&&c<=0)return t.copy(n);Yh.subVectors(e,i);let u=No.dot(Yh),h=Uo.dot(Yh);if(u>=0&&h<=u)return t.copy(i);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(No,o);Zh.subVectors(e,r);let d=No.dot(Zh),_=Uo.dot(Zh);if(_>=0&&d<=_)return t.copy(r);let g=d*c-l*_;if(g<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(n).addScaledVector(Uo,a);let m=u*_-d*h;if(m<=0&&h-u>=0&&d-_>=0)return Em.subVectors(r,i),a=(h-u)/(h-u+(d-_)),t.copy(i).addScaledVector(Em,a);let p=1/(m+g+f);return o=g*p,a=f*p,t.copy(n).addScaledVector(No,o).addScaledVector(Uo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},or={h:0,s:0,l:0},xc={h:0,s:0,l:0};function $h(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=st.workingColorSpace){if(e=Nf(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=$h(o,r,e+1/3),this.g=$h(o,r,e),this.b=$h(o,r,e-1/3)}return st.colorSpaceToWorking(this,i),this}setStyle(e,t=nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let n=Xg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}copyLinearToSRGB(e){return this.r=Vo(e.r),this.g=Vo(e.g),this.b=Vo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return st.workingToColorSpace(Tn.copy(this),e),Math.round(et(Tn.r*255,0,255))*65536+Math.round(et(Tn.g*255,0,255))*256+Math.round(et(Tn.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Tn.copy(this),t);let n=Tn.r,i=Tn.g,r=Tn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=nn){st.workingToColorSpace(Tn.copy(this),e);let t=Tn.r,n=Tn.g,i=Tn.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(or),this.setHSL(or.h+e,or.s+t,or.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(or),e.getHSL(xc);let n=$a(or.h,xc.h,t),i=$a(or.s,xc.s,t),r=$a(or.l,xc.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new Fe;Fe.NAMES=Xg;var by=0,qn=class extends os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:by++}),this.uuid=Yi(),this.name="",this.type="Material",this.blending=Br,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kc,this.blendDst=Bc,this.blendEquation=cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fr,this.stencilZFail=Fr,this.stencilZPass=Fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Br&&(n.blending=this.blending),this.side!==di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==kc&&(n.blendSrc=this.blendSrc),this.blendDst!==Bc&&(n.blendDst=this.blendDst),this.blendEquation!==cr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},pi=class extends qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Mf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var $t=new L,bc=new Xe,My=0,ut=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:My++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zc,this.updateRanges=[],this.gpuType=Ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)bc.fromBufferAttribute(this,t),bc.applyMatrix3(e),this.setXY(t,bc.x,bc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Wi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wi(t,this.array)),t}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wi(t,this.array)),t}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wi(t,this.array)),t}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),i=pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),i=pt(i,this.array),r=pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zc&&(e.usage=this.usage),e}};var il=class extends ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var sl=class extends ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Dn=class extends ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},Sy=0,Ai=new De,Qh=new kt,Fo=new L,fi=new _n,qa=new _n,an=new L,Un=class s extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sy++}),this.uuid=Yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uf(e)?sl:il)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ai.makeRotationFromQuaternion(e),this.applyMatrix4(Ai),this}rotateX(e){return Ai.makeRotationX(e),this.applyMatrix4(Ai),this}rotateY(e){return Ai.makeRotationY(e),this.applyMatrix4(Ai),this}rotateZ(e){return Ai.makeRotationZ(e),this.applyMatrix4(Ai),this}translate(e,t,n){return Ai.makeTranslation(e,t,n),this.applyMatrix4(Ai),this}scale(e,t,n){return Ai.makeScale(e,t,n),this.applyMatrix4(Ai),this}lookAt(e){return Qh.lookAt(e),Qh.updateMatrix(),this.applyMatrix4(Qh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fo).negate(),this.translate(Fo.x,Fo.y,Fo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Dn(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];qa.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(fi.min,qa.min),fi.expandByPoint(an),an.addVectors(fi.max,qa.max),fi.expandByPoint(an)):(fi.expandByPoint(qa.min),fi.expandByPoint(qa.max))}fi.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)an.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(an));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)an.fromBufferAttribute(a,c),l&&(Fo.fromBufferAttribute(e,c),an.add(Fo)),i=Math.max(i,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ut(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new L,l[R]=new L;let c=new L,u=new L,h=new L,f=new Xe,d=new Xe,_=new Xe,g=new L,m=new L;function p(R,v,x){c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,v),h.fromBufferAttribute(n,x),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,v),_.fromBufferAttribute(r,x),u.sub(c),h.sub(c),d.sub(f),_.sub(f);let C=1/(d.x*_.y-_.x*d.y);isFinite(C)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(h,-d.y).multiplyScalar(C),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-_.x).multiplyScalar(C),a[R].add(g),a[v].add(g),a[x].add(g),l[R].add(m),l[v].add(m),l[x].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let R=0,v=w.length;R<v;++R){let x=w[R],C=x.start,D=x.count;for(let N=C,O=C+D;N<O;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let b=new L,y=new L,M=new L,A=new L;function S(R){M.fromBufferAttribute(i,R),A.copy(M);let v=a[R];b.copy(v),b.sub(M.multiplyScalar(M.dot(v))).normalize(),y.crossVectors(A,v);let C=y.dot(l[R])<0?-1:1;o.setXYZW(R,b.x,b.y,b.z,C)}for(let R=0,v=w.length;R<v;++R){let x=w[R],C=x.start,D=x.count;for(let N=C,O=C+D;N<O;N+=3)S(e.getX(N+0)),S(e.getX(N+1)),S(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new L,r=new L,o=new L,a=new L,l=new L,c=new L,u=new L,h=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){let _=e.getX(f+0),g=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,_),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,_=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*u;for(let p=0;p<u;p++)f[_++]=c[d++]}return new ut(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rm=new De,Nr=new as,Mc=new Xn,Cm=new L,Sc=new L,wc=new L,Tc=new L,ef=new L,Ac=new L,Im=new L,Ec=new L,bt=class extends kt{constructor(e=new Un,t=new pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Ac.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(ef.fromBufferAttribute(h,e),o?Ac.addScaledVector(ef,u):Ac.addScaledVector(ef.sub(t),u))}t.add(Ac)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mc.copy(n.boundingSphere),Mc.applyMatrix4(r),Nr.copy(e.ray).recast(e.near),!(Mc.containsPoint(Nr.origin)===!1&&(Nr.intersectSphere(Mc,Cm)===null||Nr.origin.distanceToSquared(Cm)>(e.far-e.near)**2))&&(Rm.copy(r).invert(),Nr.copy(e.ray).applyMatrix4(Rm),!(n.boundingBox!==null&&Nr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Nr)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=f.length;_<g;_++){let m=f[_],p=o[m.materialIndex],w=Math.max(m.start,d.start),b=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=w,M=b;y<M;y+=3){let A=a.getX(y),S=a.getX(y+1),R=a.getX(y+2);i=Rc(this,p,e,n,c,u,h,A,S,R),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let _=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let m=_,p=g;m<p;m+=3){let w=a.getX(m),b=a.getX(m+1),y=a.getX(m+2);i=Rc(this,o,e,n,c,u,h,w,b,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,g=f.length;_<g;_++){let m=f[_],p=o[m.materialIndex],w=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=w,M=b;y<M;y+=3){let A=y,S=y+1,R=y+2;i=Rc(this,p,e,n,c,u,h,A,S,R),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let _=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let m=_,p=g;m<p;m+=3){let w=m,b=m+1,y=m+2;i=Rc(this,o,e,n,c,u,h,w,b,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function wy(s,e,t,n,i,r,o,a){let l;if(e.side===Fn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===di,a),l===null)return null;Ec.copy(a),Ec.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Ec);return c<t.near||c>t.far?null:{distance:c,point:Ec.clone(),object:s}}function Rc(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Sc),s.getVertexPosition(l,wc),s.getVertexPosition(c,Tc);let u=wy(s,e,t,n,Sc,wc,Tc,Im);if(u){let h=new L;lr.getBarycoord(Im,Sc,wc,Tc,h),i&&(u.uv=lr.getInterpolatedAttribute(i,a,l,c,h,new Xe)),r&&(u.uv1=lr.getInterpolatedAttribute(r,a,l,c,h,new Xe)),o&&(u.normal=lr.getInterpolatedAttribute(o,a,l,c,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new L,materialIndex:0};lr.getNormal(Sc,wc,Tc,f.normal),u.face=f,u.barycoord=h}return u}var hr=class s extends Un{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,i,o,2),_("x","z","y",1,-1,e,n,-t,i,o,3),_("x","y","z",1,-1,e,t,n,i,r,4),_("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Dn(c,3)),this.setAttribute("normal",new Dn(u,3)),this.setAttribute("uv",new Dn(h,2));function _(g,m,p,w,b,y,M,A,S,R,v){let x=y/S,C=M/R,D=y/2,N=M/2,O=A/2,G=S+1,k=R+1,X=0,B=0,Q=new L;for(let te=0;te<k;te++){let ge=te*C-N;for(let Re=0;Re<G;Re++){let Ye=Re*x-D;Q[g]=Ye*w,Q[m]=ge*b,Q[p]=O,c.push(Q.x,Q.y,Q.z),Q[g]=0,Q[m]=0,Q[p]=A>0?1:-1,u.push(Q.x,Q.y,Q.z),h.push(Re/S),h.push(1-te/R),X+=1}}for(let te=0;te<R;te++)for(let ge=0;ge<S;ge++){let Re=f+ge+G*te,Ye=f+ge+G*(te+1),ue=f+(ge+1)+G*(te+1),Y=f+(ge+1)+G*te;l.push(Re,Ye,Y),l.push(Ye,ue,Y),B+=6}a.addGroup(d,B,v),d+=B,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Qr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function En(s){let e={};for(let t=0;t<s.length;t++){let n=Qr(s[t]);for(let i in n)e[i]=n[i]}return e}function Ty(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ff(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var qg={clone:Qr,merge:En},Ay=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ey=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Lt=class extends qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ay,this.fragmentShader=Ey,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qr(e.uniforms),this.uniformsGroups=Ty(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},rl=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ar=new L,Pm=new Xe,Lm=new Xe,ln=class extends rl{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ja*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gr*2*Math.atan(Math.tan(Ja*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ar.x,ar.y).multiplyScalar(-e/ar.z),ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ar.x,ar.y).multiplyScalar(-e/ar.z)}getViewSize(e,t){return this.getViewBounds(e,Pm,Lm),t.subVectors(Lm,Pm)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ja*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Oo=-90,ko=1,Wc=class extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ln(Oo,ko,e,t);i.layers=this.layers,this.add(i);let r=new ln(Oo,ko,e,t);r.layers=this.layers,this.add(r);let o=new ln(Oo,ko,e,t);o.layers=this.layers,this.add(o);let a=new ln(Oo,ko,e,t);a.layers=this.layers,this.add(a);let l=new ln(Oo,ko,e,t);l.layers=this.layers,this.add(l);let c=new ln(Oo,ko,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Xi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===tl)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},ol=class extends cn{constructor(e=[],t=Kr,n,i,r,o,a,l,c,u){super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xc=class extends An{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ol(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new hr(5,5,5),r=new Lt({name:"CubemapFromEquirect",uniforms:Qr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fn,blending:ks});r.uniforms.tEquirect.value=t;let o=new bt(i,r),a=t.minFilter;return t.minFilter===Zi&&(t.minFilter=mn),new Wc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},qi=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ry={type:"move"},Yo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,_=.005;c.inputState.pinching&&f>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ry)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new qi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var al=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=zc,this.updateRanges=[],this.version=0,this.uuid=Yi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ln=new L,jo=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Wi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Wi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Wi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Wi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Wi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),i=pt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),i=pt(i,this.array),r=pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Dm=new L,Nm=new rt,Um=new rt,Cy=new L,Fm=new De,Cc=new L,tf=new Xn,Om=new De,nf=new as,ll=class extends bt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=cf,this.bindMatrix=new De,this.bindMatrixInverse=new De,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new _n),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Cc),this.boundingBox.expandByPoint(Cc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Xn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Cc),this.boundingSphere.expandByPoint(Cc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tf.copy(this.boundingSphere),tf.applyMatrix4(i),e.ray.intersectsSphere(tf)!==!1&&(Om.copy(i).invert(),nf.copy(e.ray).applyMatrix4(Om),!(this.boundingBox!==null&&nf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,nf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new rt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===cf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Rg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Nm.fromBufferAttribute(i.attributes.skinIndex,e),Um.fromBufferAttribute(i.attributes.skinWeight,e),Dm.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Um.getComponent(r);if(o!==0){let a=Nm.getComponent(r);Fm.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Cy.copy(Dm).applyMatrix4(Fm),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ko=class extends kt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Xr=class extends cn{constructor(e=null,t=1,n=1,i,r,o,a,l,c=pn,u=pn,h,f){super(null,o,a,l,c,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},km=new De,Iy=new De,cl=class s{constructor(e=[],t=[]){this.uuid=Yi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new De)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new De;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Iy;km.multiplyMatrices(a,t[r]),km.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Xr(t,e,e,gi,Ri);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ko),this.bones.push(o),this.boneInverses.push(new De().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},fr=class extends ut{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Bo=new De,Bm=new De,Ic=[],zm=new _n,Py=new De,Ya=new bt,Za=new Xn,qr=class extends bt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Py)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _n),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bo),zm.copy(e.boundingBox).applyMatrix4(Bo),this.boundingBox.union(zm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Bo),Za.copy(e.boundingSphere).applyMatrix4(Bo),this.boundingSphere.union(Za)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ya.geometry=this.geometry,Ya.material=this.material,Ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Za.copy(this.boundingSphere),Za.applyMatrix4(n),e.ray.intersectsSphere(Za)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Bo),Bm.multiplyMatrices(n,Bo),Ya.matrixWorld=Bm,Ya.raycast(e,Ic);for(let o=0,a=Ic.length;o<a;o++){let l=Ic[o];l.instanceId=r,l.object=this,t.push(l)}Ic.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xr(new Float32Array(i*this.count),i,this.count,gu,Ri));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},sf=new L,Ly=new L,Dy=new qe,is=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=sf.subVectors(n,t).cross(Ly.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(sf),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Dy.getNormalMatrix(e),i=this.coplanarPoint(sf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ur=new Xn,Ny=new Xe(.5,.5),Pc=new L,dr=class{constructor(e=new is,t=new is,n=new is,i=new is,r=new is,o=new is){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xi,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],_=r[8],g=r[9],m=r[10],p=r[11],w=r[12],b=r[13],y=r[14],M=r[15];if(i[0].setComponents(c-o,d-u,p-_,M-w).normalize(),i[1].setComponents(c+o,d+u,p+_,M+w).normalize(),i[2].setComponents(c+a,d+h,p+g,M+b).normalize(),i[3].setComponents(c-a,d-h,p-g,M-b).normalize(),n)i[4].setComponents(l,f,m,y).normalize(),i[5].setComponents(c-l,d-f,p-m,M-y).normalize();else if(i[4].setComponents(c-l,d-f,p-m,M-y).normalize(),t===Xi)i[5].setComponents(c+l,d+f,p+m,M+y).normalize();else if(t===tl)i[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ur)}intersectsSprite(e){Ur.center.set(0,0,0);let t=Ny.distanceTo(e.center);return Ur.radius=.7071067811865476+t,Ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ur)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Pc.x=i.normal.x>0?e.max.x:e.min.x,Pc.y=i.normal.y>0?e.max.y:e.min.y,Pc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Pc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Jo=class extends qn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},qc=new L,Yc=new L,Vm=new De,ja=new as,Lc=new Xn,rf=new L,Hm=new L,Yr=class extends kt{constructor(e=new Un,t=new Jo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)qc.fromBufferAttribute(t,i-1),Yc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=qc.distanceTo(Yc);e.setAttribute("lineDistance",new Dn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lc.copy(n.boundingSphere),Lc.applyMatrix4(i),Lc.radius+=r,e.ray.intersectsSphere(Lc)===!1)return;Vm.copy(i).invert(),ja.copy(e.ray).applyMatrix4(Vm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let g=d,m=_-1;g<m;g+=c){let p=u.getX(g),w=u.getX(g+1),b=Dc(this,e,ja,l,p,w,g);b&&t.push(b)}if(this.isLineLoop){let g=u.getX(_-1),m=u.getX(d),p=Dc(this,e,ja,l,g,m,_-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),_=Math.min(f.count,o.start+o.count);for(let g=d,m=_-1;g<m;g+=c){let p=Dc(this,e,ja,l,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){let g=Dc(this,e,ja,l,_-1,d,_-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Dc(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(qc.fromBufferAttribute(a,i),Yc.fromBufferAttribute(a,r),t.distanceSqToSegment(qc,Yc,rf,Hm)>n)return;rf.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(rf);if(!(c<e.near||c>e.far))return{distance:c,point:Hm.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Gm=new L,Wm=new L,ul=class extends Yr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Gm.fromBufferAttribute(t,i),Wm.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Gm.distanceTo(Wm);e.setAttribute("lineDistance",new Dn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},hl=class extends Yr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},$o=class extends qn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xm=new De,hf=new as,Nc=new Xn,Uc=new L,fl=class extends kt{constructor(e=new Un,t=new $o){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nc.copy(n.boundingSphere),Nc.applyMatrix4(i),Nc.radius+=r,e.ray.intersectsSphere(Nc)===!1)return;Xm.copy(i).invert(),hf.copy(e.ray).applyMatrix4(Xm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let _=f,g=d;_<g;_++){let m=c.getX(_);Uc.fromBufferAttribute(h,m),qm(Uc,m,l,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let _=f,g=d;_<g;_++)Uc.fromBufferAttribute(h,_),qm(Uc,_,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function qm(s,e,t,n,i,r,o){let a=hf.distanceSqToPoint(s);if(a<t){let l=new L;hf.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ds=class extends cn{constructor(e,t,n=Ei,i,r,o,a=pn,l=pn,c,u=Go,h=1){if(u!==Go&&u!==oa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var mi=class s extends Un{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,f=t/l,d=[],_=[],g=[],m=[];for(let p=0;p<u;p++){let w=p*f-o;for(let b=0;b<c;b++){let y=b*h-r;_.push(y,-w,0),g.push(0,0,1),m.push(b/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){let b=w+c*p,y=w+c*(p+1),M=w+1+c*(p+1),A=w+1+c*p;d.push(b,y,A),d.push(y,M,A)}this.setIndex(d),this.setAttribute("position",new Dn(_,3)),this.setAttribute("normal",new Dn(g,3)),this.setAttribute("uv",new Dn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Zr=class extends qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pf,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yn=class extends Zr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Xe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Zc=class extends qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jc=class extends qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Fc(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Uy(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Fy(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Ym(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function Yg(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Ns=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Kc=class extends Ns{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Or,endingEnd:Or}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case kr:r=e,a=2*t-n;break;case Qa:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case kr:o=e,l=2*n-t;break;case Qa:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,_=(n-t)/(i-t),g=_*_,m=g*_,p=-f*m+2*f*g-f*_,w=(1+f)*m+(-1.5-2*f)*g+(-.5+f)*_+1,b=(-1-d)*m+(1.5+d)*g+.5*_,y=d*m-d*g;for(let M=0;M!==a;++M)r[M]=p*o[u+M]+w*o[c+M]+b*o[l+M]+y*o[h+M];return r}},dl=class extends Ns{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},Jc=class extends Ns{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Zn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fc(t,this.TimeBufferType),this.values=Fc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Fc(e.times,Array),values:Fc(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Kc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Vr:t=this.InterpolantFactoryMethodDiscrete;break;case Hr:t=this.InterpolantFactoryMethodLinear;break;case Oc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return Hr;case this.InterpolantFactoryMethodSmooth:return Oc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Uy(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Oc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let _=0;_!==n;++_){let g=t[h+_];if(g!==t[f+_]||g!==t[d+_]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=Hr;var Us=class extends Zn{constructor(e,t,n){super(e,t,n)}};Us.prototype.ValueTypeName="bool";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=Vr;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends Zn{constructor(e,t,n,i){super(e,t,n,i)}};pl.prototype.ValueTypeName="color";var ls=class extends Zn{constructor(e,t,n,i){super(e,t,n,i)}};ls.prototype.ValueTypeName="number";var $c=class extends Ns{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)gt.slerpFlat(r,0,o,c-a,o,c,l);return r}},cs=class extends Zn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new $c(this.times,this.values,this.getValueSize(),e)}};cs.prototype.ValueTypeName="quaternion";cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Fs=class extends Zn{constructor(e,t,n){super(e,t,n)}};Fs.prototype.ValueTypeName="string";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=Vr;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends Zn{constructor(e,t,n,i){super(e,t,n,i)}};us.prototype.ValueTypeName="vector";var jr=class{constructor(e="",t=-1,n=[],i=qu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Yi(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(ky(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Zn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=Fy(l);l=Ym(l,1,u),c=Ym(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ls(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,_,g){if(d.length!==0){let m=[],p=[];Yg(d,m,p,_),m.length!==0&&g.push(new h(f,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},_;for(_=0;_<f.length;_++)if(f[_].morphTargets)for(let g=0;g<f[_].morphTargets.length;g++)d[f[_].morphTargets[g]]=-1;for(let g in d){let m=[],p=[];for(let w=0;w!==f[_].morphTargets.length;++w){let b=f[_];m.push(b.time),p.push(b.morphTarget===g?1:0)}i.push(new ls(".morphTargetInfluence["+g+"]",m,p))}l=d.length*o}else{let d=".bones["+t[h].name+"]";n(us,d+".position",f,"pos",i),n(cs,d+".quaternion",f,"rot",i),n(us,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Oy(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ls;case"vector":case"vector2":case"vector3":case"vector4":return us;case"color":return pl;case"quaternion":return cs;case"bool":case"boolean":return Us;case"string":return Fs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function ky(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Oy(s.type);if(s.times===void 0){let t=[],n=[];Yg(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var rs={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Qc=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],_=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Zg=new Qc,hs=class{constructor(e){this.manager=e!==void 0?e:Zg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};hs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ps={},ff=class extends Error{constructor(e,t){super(e),this.response=t}},Qo=class extends hs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=rs.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ps[e]!==void 0){Ps[e].push({onLoad:t,onProgress:n,onError:i});return}Ps[e]=[],Ps[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Ps[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,_=d!==0,g=0,m=new ReadableStream({start(p){w();function w(){h.read().then(({done:b,value:y})=>{if(b)p.close();else{g+=y.byteLength;let M=new ProgressEvent("progress",{lengthComputable:_,loaded:g,total:d});for(let A=0,S=u.length;A<S;A++){let R=u[A];R.onProgress&&R.onProgress(M)}p.enqueue(y),w()}},b=>{p.error(b)})}}});return new Response(m)}else throw new ff(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(_=>d.decode(_))}}}).then(c=>{rs.add(`file:${e}`,c);let u=Ps[e];delete Ps[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=Ps[e];if(u===void 0)throw this.manager.itemError(e),c;delete Ps[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var zo=new WeakMap,eu=class extends hs{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=rs.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=zo.get(o);h===void 0&&(h=[],zo.set(o,h)),h.push({onLoad:t,onError:i})}return o}let a=Wo("img");function l(){u(),t&&t(this);let h=zo.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}zo.delete(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),rs.remove(`image:${e}`);let f=zo.get(this)||[];for(let d=0;d<f.length;d++){let _=f[d];_.onError&&_.onError(h)}zo.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),rs.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var ml=class extends hs{constructor(e){super(e)}load(e,t,n,i){let r=new cn,o=new eu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},ea=class extends kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var of=new De,Zm=new L,jm=new L,gl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.mapType=ji,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Zm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zm),jm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jm),t.updateMatrixWorld(),of.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(of,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(of)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},df=class extends gl{constructor(){super(new ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Gr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},_l=class extends ea{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new df}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Km=new De,Ka=new L,af=new L,pf=class extends gl{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Xe(4,2),this._viewportCount=6,this._viewports=[new rt(2,1,1,1),new rt(0,1,1,1),new rt(3,1,1,1),new rt(1,1,1,1),new rt(3,0,1,1),new rt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ka.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ka),af.copy(n.position),af.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(af),n.updateMatrixWorld(),i.makeTranslation(-Ka.x,-Ka.y,-Ka.z),Km.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Km,n.coordinateSystem,n.reversedDepth)}},vl=class extends ea{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new pf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},fs=class extends rl{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mf=class extends gl{constructor(){super(new fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yl=class extends ea{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new mf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Os=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var lf=new WeakMap,xl=class extends hs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=rs.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(lf.has(o)===!0)i&&i(lf.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return rs.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),lf.set(l,c),rs.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});rs.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var tu=class extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var nu=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){gt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;gt.multiplyQuaternionsFlat(e,o,e,t,e,n),gt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},Of="\\[\\]\\.:\\/",By=new RegExp("["+Of+"]","g"),kf="[^"+Of+"]",zy="[^"+Of.replace("\\.","")+"]",Vy=/((?:WC+[\/:])*)/.source.replace("WC",kf),Hy=/(WCOD+)?/.source.replace("WCOD",zy),Gy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kf),Wy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kf),Xy=new RegExp("^"+Vy+Hy+Gy+Wy+"$"),qy=["material","materials","bones","map"],gf=class{constructor(e,t,n){let i=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(By,"")}static parseTrackName(e){let t=Xy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);qy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=gf;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iu=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:Or,endingEnd:Or};for(let c=0;c!==o;++c){let u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Ig,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Lg:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case qu:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===Pg;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===Cg){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=kr,i.endingEnd=kr):(e?i.endingStart=this.zeroSlopeAtStart?kr:Or:i.endingStart=Qa,t?i.endingEnd=this.zeroSlopeAtEnd?kr:Or:i.endingEnd=Qa)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},Yy=new Float32Array(1),bl=class extends os{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){let f=i[h],d=f.name,_=u[d];if(_!==void 0)++_.referenceCount,o[h]=_;else{if(_=o[h],_!==void 0){_._cacheIndex===null&&(++_.referenceCount,this._addInactiveBinding(_,l,d));continue}let g=t&&t._propertyBindings[h].binding.parsedPath;_=new nu(xt.create(n,d,g),f.ValueTypeName,f.getValueSize()),++_.referenceCount,this._addInactiveBinding(_,l,d),o[h]=_}a[h].resultBuffer=_.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new dl(new Float32Array(2),new Float32Array(2),1,Yy),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?jr.findByName(i,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=qu),l!==void 0){let h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new iu(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?jr.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Jm=new De,Ml=class{constructor(e,t,n=0,i=1/0){this.ray=new as(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new qo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Jm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jm),this}intersectObject(e,t=!0,n=[]){return _f(e,this,n,t),n.sort($m),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)_f(e[i],this,n,t);return n.sort($m),n}};function $m(s,e){return s.distance-e.distance}function _f(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)_f(r[o],e,t,!0)}}function Bf(s,e,t,n){let i=Zy(n);switch(t){case Ef:return s*e;case gu:return s*e/i.components*i.byteLength;case _u:return s*e/i.components*i.byteLength;case Al:return s*e*2/i.components*i.byteLength;case vu:return s*e*2/i.components*i.byteLength;case Rf:return s*e*3/i.components*i.byteLength;case gi:return s*e*4/i.components*i.byteLength;case yu:return s*e*4/i.components*i.byteLength;case El:case Rl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Cl:case Il:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case bu:case Su:return Math.max(s,16)*Math.max(e,8)/4;case xu:case Mu:return Math.max(s,8)*Math.max(e,8)/2;case wu:case Tu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Au:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Eu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ru:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Cu:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Iu:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Pu:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Lu:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Du:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Nu:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Uu:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Fu:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ou:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ku:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Bu:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case zu:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Pl:case Vu:case Hu:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Cf:case Gu:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Wu:case Xu:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zy(s){switch(s){case ji:case wf:return{byteLength:1,components:1};case ia:case Tf:case sa:return{byteLength:2,components:1};case pu:case mu:return{byteLength:2,components:4};case Ei:case du:case Ri:return{byteLength:4,components:1};case Af:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"179"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="179");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function v0(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Ky(s){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(s.bindBuffer(c,a),h.length===0)s.bufferSubData(c,0,u);else{h.sort((d,_)=>d.start-_.start);let f=0;for(let d=1;d<h.length;d++){let _=h[f],g=h[d];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,h[f]=g)}h.length=f+1;for(let d=0,_=h.length;d<_;d++){let g=h[d];s.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Jy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$y=`#ifdef USE_ALPHAHASH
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
#endif`,Qy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ex=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ix=`#ifdef USE_AOMAP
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
#endif`,sx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rx=`#ifdef USE_BATCHING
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
#endif`,ox=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ax=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ux=`#ifdef USE_IRIDESCENCE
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
#endif`,hx=`#ifdef USE_BUMPMAP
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
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_x=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xx=`#define PI 3.141592653589793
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
} // validated`,bx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mx=`vec3 transformedNormal = objectNormal;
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
#endif`,Sx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ax=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ex="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cx=`#ifdef USE_ENVMAP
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
#endif`,Ix=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Px=`#ifdef USE_ENVMAP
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
#endif`,Lx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Nx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ux=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ox=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kx=`#ifdef USE_GRADIENTMAP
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
}`,Bx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hx=`uniform bool receiveShadow;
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
#endif`,Gx=`#ifdef USE_ENVMAP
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
#endif`,Wx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zx=`PhysicalMaterial material;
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
#endif`,jx=`struct PhysicalMaterial {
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
}`,Kx=`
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
#endif`,Jx=`#if defined( RE_IndirectDiffuse )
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
#endif`,$x=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,e1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,s1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,o1=`#if defined( USE_POINTS_UV )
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
#endif`,a1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,h1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f1=`#ifdef USE_MORPHTARGETS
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
#endif`,d1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,m1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,g1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,y1=`#ifdef USE_NORMALMAP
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
#endif`,x1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,b1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,S1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,A1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,R1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U1=`float getShadowMask() {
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
}`,F1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O1=`#ifdef USE_SKINNING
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
#endif`,k1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B1=`#ifdef USE_SKINNING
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
#endif`,z1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,V1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,W1=`#ifdef USE_TRANSMISSION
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
#endif`,X1=`#ifdef USE_TRANSMISSION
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
#endif`,q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,K1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J1=`uniform sampler2D t2D;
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
}`,$1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,eb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nb=`#include <common>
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
}`,ib=`#if DEPTH_PACKING == 3200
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
}`,sb=`#define DISTANCE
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
}`,rb=`#define DISTANCE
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
}`,ob=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ab=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lb=`uniform float scale;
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
}`,cb=`uniform vec3 diffuse;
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
}`,ub=`#include <common>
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
}`,hb=`uniform vec3 diffuse;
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
}`,fb=`#define LAMBERT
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
}`,db=`#define LAMBERT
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
}`,pb=`#define MATCAP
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
}`,mb=`#define MATCAP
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
}`,gb=`#define NORMAL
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
}`,_b=`#define NORMAL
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
}`,vb=`#define PHONG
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
}`,yb=`#define PHONG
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
}`,xb=`#define STANDARD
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
}`,bb=`#define STANDARD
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
}`,Mb=`#define TOON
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
}`,Sb=`#define TOON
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
}`,wb=`uniform float size;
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
}`,Tb=`uniform vec3 diffuse;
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
}`,Ab=`#include <common>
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
}`,Eb=`uniform vec3 color;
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
}`,Rb=`uniform float rotation;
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
}`,Cb=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Jy,alphahash_pars_fragment:$y,alphamap_fragment:Qy,alphamap_pars_fragment:ex,alphatest_fragment:tx,alphatest_pars_fragment:nx,aomap_fragment:ix,aomap_pars_fragment:sx,batching_pars_vertex:rx,batching_vertex:ox,begin_vertex:ax,beginnormal_vertex:lx,bsdfs:cx,iridescence_fragment:ux,bumpmap_pars_fragment:hx,clipping_planes_fragment:fx,clipping_planes_pars_fragment:dx,clipping_planes_pars_vertex:px,clipping_planes_vertex:mx,color_fragment:gx,color_pars_fragment:_x,color_pars_vertex:vx,color_vertex:yx,common:xx,cube_uv_reflection_fragment:bx,defaultnormal_vertex:Mx,displacementmap_pars_vertex:Sx,displacementmap_vertex:wx,emissivemap_fragment:Tx,emissivemap_pars_fragment:Ax,colorspace_fragment:Ex,colorspace_pars_fragment:Rx,envmap_fragment:Cx,envmap_common_pars_fragment:Ix,envmap_pars_fragment:Px,envmap_pars_vertex:Lx,envmap_physical_pars_fragment:Gx,envmap_vertex:Dx,fog_vertex:Nx,fog_pars_vertex:Ux,fog_fragment:Fx,fog_pars_fragment:Ox,gradientmap_pars_fragment:kx,lightmap_pars_fragment:Bx,lights_lambert_fragment:zx,lights_lambert_pars_fragment:Vx,lights_pars_begin:Hx,lights_toon_fragment:Wx,lights_toon_pars_fragment:Xx,lights_phong_fragment:qx,lights_phong_pars_fragment:Yx,lights_physical_fragment:Zx,lights_physical_pars_fragment:jx,lights_fragment_begin:Kx,lights_fragment_maps:Jx,lights_fragment_end:$x,logdepthbuf_fragment:Qx,logdepthbuf_pars_fragment:e1,logdepthbuf_pars_vertex:t1,logdepthbuf_vertex:n1,map_fragment:i1,map_pars_fragment:s1,map_particle_fragment:r1,map_particle_pars_fragment:o1,metalnessmap_fragment:a1,metalnessmap_pars_fragment:l1,morphinstance_vertex:c1,morphcolor_vertex:u1,morphnormal_vertex:h1,morphtarget_pars_vertex:f1,morphtarget_vertex:d1,normal_fragment_begin:p1,normal_fragment_maps:m1,normal_pars_fragment:g1,normal_pars_vertex:_1,normal_vertex:v1,normalmap_pars_fragment:y1,clearcoat_normal_fragment_begin:x1,clearcoat_normal_fragment_maps:b1,clearcoat_pars_fragment:M1,iridescence_pars_fragment:S1,opaque_fragment:w1,packing:T1,premultiplied_alpha_fragment:A1,project_vertex:E1,dithering_fragment:R1,dithering_pars_fragment:C1,roughnessmap_fragment:I1,roughnessmap_pars_fragment:P1,shadowmap_pars_fragment:L1,shadowmap_pars_vertex:D1,shadowmap_vertex:N1,shadowmask_pars_fragment:U1,skinbase_vertex:F1,skinning_pars_vertex:O1,skinning_vertex:k1,skinnormal_vertex:B1,specularmap_fragment:z1,specularmap_pars_fragment:V1,tonemapping_fragment:H1,tonemapping_pars_fragment:G1,transmission_fragment:W1,transmission_pars_fragment:X1,uv_pars_fragment:q1,uv_pars_vertex:Y1,uv_vertex:Z1,worldpos_vertex:j1,background_vert:K1,background_frag:J1,backgroundCube_vert:$1,backgroundCube_frag:Q1,cube_vert:eb,cube_frag:tb,depth_vert:nb,depth_frag:ib,distanceRGBA_vert:sb,distanceRGBA_frag:rb,equirect_vert:ob,equirect_frag:ab,linedashed_vert:lb,linedashed_frag:cb,meshbasic_vert:ub,meshbasic_frag:hb,meshlambert_vert:fb,meshlambert_frag:db,meshmatcap_vert:pb,meshmatcap_frag:mb,meshnormal_vert:gb,meshnormal_frag:_b,meshphong_vert:vb,meshphong_frag:yb,meshphysical_vert:xb,meshphysical_frag:bb,meshtoon_vert:Mb,meshtoon_frag:Sb,points_vert:wb,points_frag:Tb,shadow_vert:Ab,shadow_frag:Eb,sprite_vert:Rb,sprite_frag:Cb},me={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},ps={basic:{uniforms:En([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:En([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:En([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:En([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:En([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:En([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:En([me.points,me.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:En([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:En([me.common,me.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:En([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:En([me.sprite,me.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:En([me.common,me.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:En([me.lights,me.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};ps.physical={uniforms:En([ps.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Yu={r:0,b:0,g:0},eo=new Nn,Ib=new De;function Pb(s,e,t,n,i,r,o){let a=new Fe(0),l=r===!0?0:1,c,u,h=null,f=0,d=null;function _(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function g(b){let y=!1,M=_(b);M===null?p(a,l):M&&M.isColor&&(p(M,1),y=!0);let A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(b,y){let M=_(y);M&&(M.isCubeTexture||M.mapping===Tl)?(u===void 0&&(u=new bt(new hr(1,1,1),new Lt({name:"BackgroundCubeMaterial",uniforms:Qr(ps.backgroundCube.uniforms),vertexShader:ps.backgroundCube.vertexShader,fragmentShader:ps.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,S,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),eo.copy(y.backgroundRotation),eo.x*=-1,eo.y*=-1,eo.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(eo.y*=-1,eo.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ib.makeRotationFromEuler(eo)),u.material.toneMapped=st.getTransfer(M.colorSpace)!==mt,(h!==M||f!==M.version||d!==s.toneMapping)&&(u.material.needsUpdate=!0,h=M,f=M.version,d=s.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new bt(new mi(2,2),new Lt({name:"BackgroundMaterial",uniforms:Qr(ps.background.uniforms),vertexShader:ps.background.vertexShader,fragmentShader:ps.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=st.getTransfer(M.colorSpace)!==mt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,d=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,y){b.getRGB(Yu,Ff(s)),n.buffers.color.setClear(Yu.r,Yu.g,Yu.b,y,o)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:g,addToRenderList:m,dispose:w}}function Lb(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(x,C,D,N,O){let G=!1,k=h(N,D,C);r!==k&&(r=k,c(r.object)),G=d(x,N,D,O),G&&_(x,N,D,O),O!==null&&e.update(O,s.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,y(x,C,D,N),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return s.createVertexArray()}function c(x){return s.bindVertexArray(x)}function u(x){return s.deleteVertexArray(x)}function h(x,C,D){let N=D.wireframe===!0,O=n[x.id];O===void 0&&(O={},n[x.id]=O);let G=O[C.id];G===void 0&&(G={},O[C.id]=G);let k=G[N];return k===void 0&&(k=f(l()),G[N]=k),k}function f(x){let C=[],D=[],N=[];for(let O=0;O<t;O++)C[O]=0,D[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:N,object:x,attributes:{},index:null}}function d(x,C,D,N){let O=r.attributes,G=C.attributes,k=0,X=D.getAttributes();for(let B in X)if(X[B].location>=0){let te=O[B],ge=G[B];if(ge===void 0&&(B==="instanceMatrix"&&x.instanceMatrix&&(ge=x.instanceMatrix),B==="instanceColor"&&x.instanceColor&&(ge=x.instanceColor)),te===void 0||te.attribute!==ge||ge&&te.data!==ge.data)return!0;k++}return r.attributesNum!==k||r.index!==N}function _(x,C,D,N){let O={},G=C.attributes,k=0,X=D.getAttributes();for(let B in X)if(X[B].location>=0){let te=G[B];te===void 0&&(B==="instanceMatrix"&&x.instanceMatrix&&(te=x.instanceMatrix),B==="instanceColor"&&x.instanceColor&&(te=x.instanceColor));let ge={};ge.attribute=te,te&&te.data&&(ge.data=te.data),O[B]=ge,k++}r.attributes=O,r.attributesNum=k,r.index=N}function g(){let x=r.newAttributes;for(let C=0,D=x.length;C<D;C++)x[C]=0}function m(x){p(x,0)}function p(x,C){let D=r.newAttributes,N=r.enabledAttributes,O=r.attributeDivisors;D[x]=1,N[x]===0&&(s.enableVertexAttribArray(x),N[x]=1),O[x]!==C&&(s.vertexAttribDivisor(x,C),O[x]=C)}function w(){let x=r.newAttributes,C=r.enabledAttributes;for(let D=0,N=C.length;D<N;D++)C[D]!==x[D]&&(s.disableVertexAttribArray(D),C[D]=0)}function b(x,C,D,N,O,G,k){k===!0?s.vertexAttribIPointer(x,C,D,O,G):s.vertexAttribPointer(x,C,D,N,O,G)}function y(x,C,D,N){g();let O=N.attributes,G=D.getAttributes(),k=C.defaultAttributeValues;for(let X in G){let B=G[X];if(B.location>=0){let Q=O[X];if(Q===void 0&&(X==="instanceMatrix"&&x.instanceMatrix&&(Q=x.instanceMatrix),X==="instanceColor"&&x.instanceColor&&(Q=x.instanceColor)),Q!==void 0){let te=Q.normalized,ge=Q.itemSize,Re=e.get(Q);if(Re===void 0)continue;let Ye=Re.buffer,ue=Re.type,Y=Re.bytesPerElement,ce=ue===s.INT||ue===s.UNSIGNED_INT||Q.gpuType===du;if(Q.isInterleavedBufferAttribute){let J=Q.data,ie=J.stride,Me=Q.offset;if(J.isInstancedInterleavedBuffer){for(let Ie=0;Ie<B.locationSize;Ie++)p(B.location+Ie,J.meshPerAttribute);x.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Ie=0;Ie<B.locationSize;Ie++)m(B.location+Ie);s.bindBuffer(s.ARRAY_BUFFER,Ye);for(let Ie=0;Ie<B.locationSize;Ie++)b(B.location+Ie,ge/B.locationSize,ue,te,ie*Y,(Me+ge/B.locationSize*Ie)*Y,ce)}else{if(Q.isInstancedBufferAttribute){for(let J=0;J<B.locationSize;J++)p(B.location+J,Q.meshPerAttribute);x.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let J=0;J<B.locationSize;J++)m(B.location+J);s.bindBuffer(s.ARRAY_BUFFER,Ye);for(let J=0;J<B.locationSize;J++)b(B.location+J,ge/B.locationSize,ue,te,ge*Y,ge/B.locationSize*J*Y,ce)}}else if(k!==void 0){let te=k[X];if(te!==void 0)switch(te.length){case 2:s.vertexAttrib2fv(B.location,te);break;case 3:s.vertexAttrib3fv(B.location,te);break;case 4:s.vertexAttrib4fv(B.location,te);break;default:s.vertexAttrib1fv(B.location,te)}}}}w()}function M(){R();for(let x in n){let C=n[x];for(let D in C){let N=C[D];for(let O in N)u(N[O].object),delete N[O];delete C[D]}delete n[x]}}function A(x){if(n[x.id]===void 0)return;let C=n[x.id];for(let D in C){let N=C[D];for(let O in N)u(N[O].object),delete N[O];delete C[D]}delete n[x.id]}function S(x){for(let C in n){let D=n[C];if(D[x.id]===void 0)continue;let N=D[x.id];for(let O in N)u(N[O].object),delete N[O];delete D[x.id]}}function R(){v(),o=!0,r!==i&&(r=i,c(r.object))}function v(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:v,dispose:M,releaseStatesOfGeometry:A,releaseStatesOfProgram:S,initAttributes:g,enableAttribute:m,disableUnusedAttributes:w}}function Db(s,e,t){let n;function i(c){n=c}function r(c,u){s.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(s.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let _=0;_<h;_++)d+=u[_];t.update(d,n,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let _=0;_<c.length;_++)o(c[_],u[_],f[_]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let _=0;for(let g=0;g<h;g++)_+=u[g]*f[g];t.update(_,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Nb(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(S){return!(S!==gi&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let R=S===sa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==ji&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Ri&&!R)}function l(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),w=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=_>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:M,maxSamples:A}}function Ub(s){let e=this,t=null,n=0,i=!1,r=!1,o=new is,a=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let _=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,p=s.get(h);if(!i||_===null||_.length===0||r&&!m)r?u(null):c();else{let w=r?0:n,b=w*4,y=p.clippingState||null;l.value=y,y=u(_,f,b,d);for(let M=0;M!==b;++M)y[M]=t[M];p.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,_){let g=h!==null?h.length:0,m=null;if(g!==0){if(m=l.value,_!==!0||m===null){let p=d+g*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,y=d;b!==g;++b,y+=4)o.copy(h[b]).applyMatrix4(w,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Fb(s){let e=new WeakMap;function t(o,a){return a===uu?o.mapping=Kr:a===hu&&(o.mapping=Jr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===uu||a===hu)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Xc(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ca=4,jg=[.125,.215,.35,.446,.526,.582],io=20,zf=new fs,Kg=new Fe,Vf=null,Hf=0,Gf=0,Wf=!1,no=(1+Math.sqrt(5))/2,la=1/no,Jg=[new L(-no,la,0),new L(no,la,0),new L(-la,0,no),new L(la,0,no),new L(0,no,-la),new L(0,no,la),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Ob=new L,Ku=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=Ob}=r;Vf=this._renderer.getRenderTarget(),Hf=this._renderer.getActiveCubeFace(),Gf=this._renderer.getActiveMipmapLevel(),Wf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=e0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Vf,Hf,Gf),this._renderer.xr.enabled=Wf,e.scissorTest=!1,Zu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Kr||e.mapping===Jr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Vf=this._renderer.getRenderTarget(),Hf=this._renderer.getActiveCubeFace(),Gf=this._renderer.getActiveMipmapLevel(),Wf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:sa,format:gi,colorSpace:gn,depthBuffer:!1},i=$g(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$g(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=kb(r)),this._blurMaterial=Bb(r,e,t)}return i}_compileMaterial(e){let t=new bt(this._lodPlanes[0],e);this._renderer.compile(t,zf)}_sceneToCubeUV(e,t,n,i,r){let l=new ln(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Kg),h.toneMapping=Bs,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));let g=new pi({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1}),m=new bt(new hr,g),p=!1,w=e.background;w?w.isColor&&(g.color.copy(w),e.background=null,p=!0):(g.color.copy(Kg),p=!0);for(let b=0;b<6;b++){let y=b%3;y===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[b],r.y,r.z)):y===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[b]));let M=this._cubeSize;Zu(i,y*M,b>2?M:0,M,M),h.setRenderTarget(i),p&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=w}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Kr||e.mapping===Jr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=e0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qg());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new bt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Zu(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,zf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Jg[(i-r-1)%Jg.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new bt(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*io-1),g=r/_,m=isFinite(r)?1+Math.floor(u*g):io;m>io&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${io}`);let p=[],w=0;for(let S=0;S<io;++S){let R=S/g,v=Math.exp(-R*R/2);p.push(v),S===0?w+=v:S<m&&(w+=2*v)}for(let S=0;S<p.length;S++)p[S]=p[S]/w;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=_,f.mipInt.value=b-n;let y=this._sizeLods[i],M=3*y*(i>b-ca?i-b+ca:0),A=4*(this._cubeSize-y);Zu(t,M,A,3*y,2*y),l.setRenderTarget(t),l.render(h,zf)}};function kb(s){let e=[],t=[],n=[],i=s,r=s-ca+1+jg.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-ca?l=jg[o-s+ca-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,_=6,g=3,m=2,p=1,w=new Float32Array(g*_*d),b=new Float32Array(m*_*d),y=new Float32Array(p*_*d);for(let A=0;A<d;A++){let S=A%3*2/3-1,R=A>2?0:-1,v=[S,R,0,S+2/3,R,0,S+2/3,R+1,0,S,R,0,S+2/3,R+1,0,S,R+1,0];w.set(v,g*_*A),b.set(f,m*_*A);let x=[A,A,A,A,A,A];y.set(x,p*_*A)}let M=new Un;M.setAttribute("position",new ut(w,g)),M.setAttribute("uv",new ut(b,m)),M.setAttribute("faceIndex",new ut(y,p)),e.push(M),i>ca&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function $g(s,e,t){let n=new An(s,e,t);return n.texture.mapping=Tl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zu(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Bb(s,e,t){let n=new Float32Array(io),i=new L(0,1,0);return new Lt({name:"SphericalGaussianBlur",defines:{n:io,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ed(),fragmentShader:`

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
		`,blending:ks,depthTest:!1,depthWrite:!1})}function Qg(){return new Lt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ed(),fragmentShader:`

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
		`,blending:ks,depthTest:!1,depthWrite:!1})}function e0(){return new Lt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ed(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ks,depthTest:!1,depthWrite:!1})}function ed(){return`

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
	`}function zb(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===uu||l===hu,u=l===Kr||l===Jr;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Ku(s)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&i(d)?(t===null&&(t=new Ku(s)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Vb(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Wr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Hb(s,e,t,n){let i={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let _ in f.attributes)e.remove(f.attributes[_]);f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)e.update(f[d],s.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,_=h.attributes.position,g=0;if(d!==null){let w=d.array;g=d.version;for(let b=0,y=w.length;b<y;b+=3){let M=w[b+0],A=w[b+1],S=w[b+2];f.push(M,A,A,S,S,M)}}else if(_!==void 0){let w=_.array;g=_.version;for(let b=0,y=w.length/3-1;b<y;b+=3){let M=b+0,A=b+1,S=b+2;f.push(M,A,A,S,S,M)}}else return;let m=new(Uf(f)?sl:il)(f,1);m.version=g;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Gb(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,_){_!==0&&(s.drawElementsInstanced(n,d,r,f*o,_),t.update(d,n,_))}function u(f,d,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,_);let m=0;for(let p=0;p<_;p++)m+=d[p];t.update(m,n,1)}function h(f,d,_,g){if(_===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,g,0,_);let p=0;for(let w=0;w<_;w++)p+=d[w]*g[w];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Wb(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Xb(s,e,t){let n=new WeakMap,i=new rt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let v=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],b=0;d===!0&&(b=1),_===!0&&(b=2),g===!0&&(b=3);let y=a.attributes.position.count*b,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*M*4*h),S=new nl(A,y,M,h);S.type=Ri,S.needsUpdate=!0;let R=b*4;for(let x=0;x<h;x++){let C=m[x],D=p[x],N=w[x],O=y*M*4*x;for(let G=0;G<C.count;G++){let k=G*R;d===!0&&(i.fromBufferAttribute(C,G),A[O+k+0]=i.x,A[O+k+1]=i.y,A[O+k+2]=i.z,A[O+k+3]=0),_===!0&&(i.fromBufferAttribute(D,G),A[O+k+4]=i.x,A[O+k+5]=i.y,A[O+k+6]=i.z,A[O+k+7]=0),g===!0&&(i.fromBufferAttribute(N,G),A[O+k+8]=i.x,A[O+k+9]=i.y,A[O+k+10]=i.z,A[O+k+11]=N.itemSize===4?i.w:1)}}f={count:h,texture:S,size:new Xe(y,M)},n.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let _=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function qb(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return h}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var y0=new cn,t0=new Ds(1,1),x0=new nl,b0=new Gc,M0=new ol,n0=[],i0=[],s0=new Float32Array(16),r0=new Float32Array(9),o0=new Float32Array(4);function ha(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=n0[i];if(r===void 0&&(r=new Float32Array(i),n0[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function sn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function rn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Qu(s,e){let t=i0[e];t===void 0&&(t=new Int32Array(e),i0[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Yb(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Zb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2fv(this.addr,e),rn(t,e)}}function jb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;s.uniform3fv(this.addr,e),rn(t,e)}}function Kb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4fv(this.addr,e),rn(t,e)}}function Jb(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;o0.set(n),s.uniformMatrix2fv(this.addr,!1,o0),rn(t,n)}}function $b(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;r0.set(n),s.uniformMatrix3fv(this.addr,!1,r0),rn(t,n)}}function Qb(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;s0.set(n),s.uniformMatrix4fv(this.addr,!1,s0),rn(t,n)}}function eM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function tM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2iv(this.addr,e),rn(t,e)}}function nM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;s.uniform3iv(this.addr,e),rn(t,e)}}function iM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4iv(this.addr,e),rn(t,e)}}function sM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function rM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;s.uniform2uiv(this.addr,e),rn(t,e)}}function oM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;s.uniform3uiv(this.addr,e),rn(t,e)}}function aM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;s.uniform4uiv(this.addr,e),rn(t,e)}}function lM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(t0.compareFunction=Lf,r=t0):r=y0,t.setTexture2D(e||r,i)}function cM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||b0,i)}function uM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||M0,i)}function hM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||x0,i)}function fM(s){switch(s){case 5126:return Yb;case 35664:return Zb;case 35665:return jb;case 35666:return Kb;case 35674:return Jb;case 35675:return $b;case 35676:return Qb;case 5124:case 35670:return eM;case 35667:case 35671:return tM;case 35668:case 35672:return nM;case 35669:case 35673:return iM;case 5125:return sM;case 36294:return rM;case 36295:return oM;case 36296:return aM;case 35678:case 36198:case 36298:case 36306:case 35682:return lM;case 35679:case 36299:case 36307:return cM;case 35680:case 36300:case 36308:case 36293:return uM;case 36289:case 36303:case 36311:case 36292:return hM}}function dM(s,e){s.uniform1fv(this.addr,e)}function pM(s,e){let t=ha(e,this.size,2);s.uniform2fv(this.addr,t)}function mM(s,e){let t=ha(e,this.size,3);s.uniform3fv(this.addr,t)}function gM(s,e){let t=ha(e,this.size,4);s.uniform4fv(this.addr,t)}function _M(s,e){let t=ha(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function vM(s,e){let t=ha(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function yM(s,e){let t=ha(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function xM(s,e){s.uniform1iv(this.addr,e)}function bM(s,e){s.uniform2iv(this.addr,e)}function MM(s,e){s.uniform3iv(this.addr,e)}function SM(s,e){s.uniform4iv(this.addr,e)}function wM(s,e){s.uniform1uiv(this.addr,e)}function TM(s,e){s.uniform2uiv(this.addr,e)}function AM(s,e){s.uniform3uiv(this.addr,e)}function EM(s,e){s.uniform4uiv(this.addr,e)}function RM(s,e,t){let n=this.cache,i=e.length,r=Qu(t,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||y0,r[o])}function CM(s,e,t){let n=this.cache,i=e.length,r=Qu(t,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||b0,r[o])}function IM(s,e,t){let n=this.cache,i=e.length,r=Qu(t,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||M0,r[o])}function PM(s,e,t){let n=this.cache,i=e.length,r=Qu(t,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||x0,r[o])}function LM(s){switch(s){case 5126:return dM;case 35664:return pM;case 35665:return mM;case 35666:return gM;case 35674:return _M;case 35675:return vM;case 35676:return yM;case 5124:case 35670:return xM;case 35667:case 35671:return bM;case 35668:case 35672:return MM;case 35669:case 35673:return SM;case 5125:return wM;case 36294:return TM;case 36295:return AM;case 36296:return EM;case 35678:case 36198:case 36298:case 36306:case 35682:return RM;case 35679:case 36299:case 36307:return CM;case 35680:case 36300:case 36308:case 36293:return IM;case 36289:case 36303:case 36311:case 36292:return PM}}var qf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=fM(t.type)}},Yf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=LM(t.type)}},Zf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Xf=/(\w+)(\])?(\[|\.)?/g;function a0(s,e){s.seq.push(e),s.map[e.id]=e}function DM(s,e,t){let n=s.name,i=n.length;for(Xf.lastIndex=0;;){let r=Xf.exec(n),o=Xf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){a0(t,c===void 0?new qf(a,s,e):new Yf(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new Zf(a),a0(t,h)),t=h}}}var ua=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);DM(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function l0(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var NM=37297,UM=0;function FM(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var c0=new qe;function OM(s){st._getMatrix(c0,st.workingColorSpace,s);let e=`mat3( ${c0.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(s)){case el:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function u0(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+FM(s.getShaderSource(e),a)}else return r}function kM(s,e){let t=OM(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function BM(s,e){let t;switch(e){case Mg:t="Linear";break;case Sg:t="Reinhard";break;case wg:t="Cineon";break;case Tg:t="ACESFilmic";break;case Eg:t="AgX";break;case wl:t="Neutral";break;case Ag:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ju=new L;function zM(){st.getLuminanceCoefficients(ju);let s=ju.x.toFixed(4),e=ju.y.toFixed(4),t=ju.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function VM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nl).join(`
`)}function HM(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function GM(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Nl(s){return s!==""}function h0(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function f0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var WM=/^[ \t]*#include +<([\w\d./]+)>/gm;function jf(s){return s.replace(WM,qM)}var XM=new Map;function qM(s,e){let t=Je[e];if(t===void 0){let n=XM.get(e);if(n!==void 0)t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return jf(t)}var YM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function d0(s){return s.replace(YM,ZM)}function ZM(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function p0(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function jM(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===yf?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===tg?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ds&&(e="SHADOWMAP_TYPE_VSM"),e}function KM(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Kr:case Jr:e="ENVMAP_TYPE_CUBE";break;case Tl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function JM(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Jr:e="ENVMAP_MODE_REFRACTION";break}return e}function $M(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Mf:e="ENVMAP_BLENDING_MULTIPLY";break;case xg:e="ENVMAP_BLENDING_MIX";break;case bg:e="ENVMAP_BLENDING_ADD";break}return e}function QM(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function eS(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=jM(t),c=KM(t),u=JM(t),h=$M(t),f=QM(t),d=VM(t),_=HM(r),g=i.createProgram(),m,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Nl).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Nl).join(`
`),p.length>0&&(p+=`
`)):(m=[p0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nl).join(`
`),p=[p0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bs?"#define TONE_MAPPING":"",t.toneMapping!==Bs?Je.tonemapping_pars_fragment:"",t.toneMapping!==Bs?BM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,kM("linearToOutputTexel",t.outputColorSpace),zM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Nl).join(`
`)),o=jf(o),o=h0(o,t),o=f0(o,t),a=jf(a),a=h0(a,t),a=f0(a,t),o=d0(o),a=d0(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Df?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Df?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=w+m+o,y=w+p+a,M=l0(i,i.VERTEX_SHADER,b),A=l0(i,i.FRAGMENT_SHADER,y);i.attachShader(g,M),i.attachShader(g,A),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function S(C){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(g)||"",N=i.getShaderInfoLog(M)||"",O=i.getShaderInfoLog(A)||"",G=D.trim(),k=N.trim(),X=O.trim(),B=!0,Q=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,M,A);else{let te=u0(i,M,"vertex"),ge=u0(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+G+`
`+te+`
`+ge)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(k===""||X==="")&&(Q=!1);Q&&(C.diagnostics={runnable:B,programLog:G,vertexShader:{log:k,prefix:m},fragmentShader:{log:X,prefix:p}})}i.deleteShader(M),i.deleteShader(A),R=new ua(i,g),v=GM(i,g)}let R;this.getUniforms=function(){return R===void 0&&S(this),R};let v;this.getAttributes=function(){return v===void 0&&S(this),v};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(g,NM)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=UM++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=A,this}var tS=0,Kf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Jf(e),t.set(e,n)),n}},Jf=class{constructor(e){this.id=tS++,this.code=e,this.usedTimes=0}};function nS(s,e,t,n,i,r,o){let a=new qo,l=new Kf,c=new Set,u=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,x,C,D,N){let O=D.fog,G=N.geometry,k=v.isMeshStandardMaterial?D.environment:null,X=(v.isMeshStandardMaterial?t:e).get(v.envMap||k),B=X&&X.mapping===Tl?X.image.height:null,Q=_[v.type];v.precision!==null&&(d=i.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let te=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ge=te!==void 0?te.length:0,Re=0;G.morphAttributes.position!==void 0&&(Re=1),G.morphAttributes.normal!==void 0&&(Re=2),G.morphAttributes.color!==void 0&&(Re=3);let Ye,ue,Y,ce;if(Q){let ft=ps[Q];Ye=ft.vertexShader,ue=ft.fragmentShader}else Ye=v.vertexShader,ue=v.fragmentShader,l.update(v),Y=l.getVertexShaderID(v),ce=l.getFragmentShaderID(v);let J=s.getRenderTarget(),ie=s.state.buffers.depth.getReversed(),Me=N.isInstancedMesh===!0,Ie=N.isBatchedMesh===!0,lt=!!v.map,$e=!!v.matcap,I=!!X,be=!!v.aoMap,fe=!!v.lightMap,ke=!!v.bumpMap,ye=!!v.normalMap,Ke=!!v.displacementMap,pe=!!v.emissiveMap,Ge=!!v.metalnessMap,At=!!v.roughnessMap,Rt=v.anisotropy>0,P=v.clearcoat>0,T=v.dispersion>0,H=v.iridescence>0,K=v.sheen>0,ee=v.transmission>0,j=Rt&&!!v.anisotropyMap,Ne=P&&!!v.clearcoatMap,he=P&&!!v.clearcoatNormalMap,Ce=P&&!!v.clearcoatRoughnessMap,Pe=H&&!!v.iridescenceMap,ae=H&&!!v.iridescenceThicknessMap,xe=K&&!!v.sheenColorMap,Ve=K&&!!v.sheenRoughnessMap,Le=!!v.specularMap,_e=!!v.specularColorMap,Ze=!!v.specularIntensityMap,U=ee&&!!v.transmissionMap,le=ee&&!!v.thicknessMap,de=!!v.gradientMap,we=!!v.alphaMap,re=v.alphaTest>0,$=!!v.alphaHash,Ee=!!v.extensions,We=Bs;v.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(We=s.toneMapping);let Et={shaderID:Q,shaderType:v.type,shaderName:v.name,vertexShader:Ye,fragmentShader:ue,defines:v.defines,customVertexShaderID:Y,customFragmentShaderID:ce,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Ie,batchingColor:Ie&&N._colorsTexture!==null,instancing:Me,instancingColor:Me&&N.instanceColor!==null,instancingMorph:Me&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?s.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:gn,alphaToCoverage:!!v.alphaToCoverage,map:lt,matcap:$e,envMap:I,envMapMode:I&&X.mapping,envMapCubeUVHeight:B,aoMap:be,lightMap:fe,bumpMap:ke,normalMap:ye,displacementMap:f&&Ke,emissiveMap:pe,normalMapObjectSpace:ye&&v.normalMapType===Ug,normalMapTangentSpace:ye&&v.normalMapType===Pf,metalnessMap:Ge,roughnessMap:At,anisotropy:Rt,anisotropyMap:j,clearcoat:P,clearcoatMap:Ne,clearcoatNormalMap:he,clearcoatRoughnessMap:Ce,dispersion:T,iridescence:H,iridescenceMap:Pe,iridescenceThicknessMap:ae,sheen:K,sheenColorMap:xe,sheenRoughnessMap:Ve,specularMap:Le,specularColorMap:_e,specularIntensityMap:Ze,transmission:ee,transmissionMap:U,thicknessMap:le,gradientMap:de,opaque:v.transparent===!1&&v.blending===Br&&v.alphaToCoverage===!1,alphaMap:we,alphaTest:re,alphaHash:$,combine:v.combine,mapUv:lt&&g(v.map.channel),aoMapUv:be&&g(v.aoMap.channel),lightMapUv:fe&&g(v.lightMap.channel),bumpMapUv:ke&&g(v.bumpMap.channel),normalMapUv:ye&&g(v.normalMap.channel),displacementMapUv:Ke&&g(v.displacementMap.channel),emissiveMapUv:pe&&g(v.emissiveMap.channel),metalnessMapUv:Ge&&g(v.metalnessMap.channel),roughnessMapUv:At&&g(v.roughnessMap.channel),anisotropyMapUv:j&&g(v.anisotropyMap.channel),clearcoatMapUv:Ne&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:he&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&g(v.sheenRoughnessMap.channel),specularMapUv:Le&&g(v.specularMap.channel),specularColorMapUv:_e&&g(v.specularColorMap.channel),specularIntensityMapUv:Ze&&g(v.specularIntensityMap.channel),transmissionMapUv:U&&g(v.transmissionMap.channel),thicknessMapUv:le&&g(v.thicknessMap.channel),alphaMapUv:we&&g(v.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ye||Rt),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!G.attributes.uv&&(lt||we),fog:!!O,useFog:v.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ie,skinning:N.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:Re,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:We,decodeVideoTexture:lt&&v.map.isVideoTexture===!0&&st.getTransfer(v.map.colorSpace)===mt,decodeVideoTextureEmissive:pe&&v.emissiveMap.isVideoTexture===!0&&st.getTransfer(v.emissiveMap.colorSpace)===mt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Wt,flipSided:v.side===Fn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ee&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&v.extensions.multiDraw===!0||Ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Et.vertexUv1s=c.has(1),Et.vertexUv2s=c.has(2),Et.vertexUv3s=c.has(3),c.clear(),Et}function p(v){let x=[];if(v.shaderID?x.push(v.shaderID):(x.push(v.customVertexShaderID),x.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)x.push(C),x.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(w(x,v),b(x,v),x.push(s.outputColorSpace)),x.push(v.customProgramCacheKey),x.join()}function w(v,x){v.push(x.precision),v.push(x.outputColorSpace),v.push(x.envMapMode),v.push(x.envMapCubeUVHeight),v.push(x.mapUv),v.push(x.alphaMapUv),v.push(x.lightMapUv),v.push(x.aoMapUv),v.push(x.bumpMapUv),v.push(x.normalMapUv),v.push(x.displacementMapUv),v.push(x.emissiveMapUv),v.push(x.metalnessMapUv),v.push(x.roughnessMapUv),v.push(x.anisotropyMapUv),v.push(x.clearcoatMapUv),v.push(x.clearcoatNormalMapUv),v.push(x.clearcoatRoughnessMapUv),v.push(x.iridescenceMapUv),v.push(x.iridescenceThicknessMapUv),v.push(x.sheenColorMapUv),v.push(x.sheenRoughnessMapUv),v.push(x.specularMapUv),v.push(x.specularColorMapUv),v.push(x.specularIntensityMapUv),v.push(x.transmissionMapUv),v.push(x.thicknessMapUv),v.push(x.combine),v.push(x.fogExp2),v.push(x.sizeAttenuation),v.push(x.morphTargetsCount),v.push(x.morphAttributeCount),v.push(x.numDirLights),v.push(x.numPointLights),v.push(x.numSpotLights),v.push(x.numSpotLightMaps),v.push(x.numHemiLights),v.push(x.numRectAreaLights),v.push(x.numDirLightShadows),v.push(x.numPointLightShadows),v.push(x.numSpotLightShadows),v.push(x.numSpotLightShadowsWithMaps),v.push(x.numLightProbes),v.push(x.shadowMapType),v.push(x.toneMapping),v.push(x.numClippingPlanes),v.push(x.numClipIntersection),v.push(x.depthPacking)}function b(v,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),x.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),v.push(a.mask)}function y(v){let x=_[v.type],C;if(x){let D=ps[x];C=qg.clone(D.uniforms)}else C=v.uniforms;return C}function M(v,x){let C;for(let D=0,N=u.length;D<N;D++){let O=u[D];if(O.cacheKey===x){C=O,++C.usedTimes;break}}return C===void 0&&(C=new eS(s,x,v,r),u.push(C)),C}function A(v){if(--v.usedTimes===0){let x=u.indexOf(v);u[x]=u[u.length-1],u.pop(),v.destroy()}}function S(v){l.remove(v)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:M,releaseProgram:A,releaseShaderCache:S,programs:u,dispose:R}}function iS(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function sS(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function m0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function g0(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,f,d,_,g,m){let p=s[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:_,renderOrder:h.renderOrder,z:g,group:m},s[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=_,p.renderOrder=h.renderOrder,p.z=g,p.group=m),e++,p}function a(h,f,d,_,g,m){let p=o(h,f,d,_,g,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function l(h,f,d,_,g,m){let p=o(h,f,d,_,g,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function c(h,f){t.length>1&&t.sort(h||sS),n.length>1&&n.sort(f||m0),i.length>1&&i.sort(f||m0)}function u(){for(let h=e,f=s.length;h<f;h++){let d=s[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:u,sort:c}}function rS(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new g0,s.set(n,[o])):i>=r.length?(o=new g0,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function oS(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Fe};break;case"SpotLight":t={position:new L,direction:new L,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function aS(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var lS=0;function cS(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function uS(s){let e=new oS,t=aS(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let i=new L,r=new De,o=new De;function a(c){let u=0,h=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let d=0,_=0,g=0,m=0,p=0,w=0,b=0,y=0,M=0,A=0,S=0;c.sort(cS);for(let v=0,x=c.length;v<x;v++){let C=c[v],D=C.color,N=C.intensity,O=C.distance,G=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=D.r*N,h+=D.g*N,f+=D.b*N;else if(C.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(C.sh.coefficients[k],N);S++}else if(C.isDirectionalLight){let k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let X=C.shadow,B=t.get(C);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,n.directionalShadow[d]=B,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=C.shadow.matrix,w++}n.directional[d]=k,d++}else if(C.isSpotLight){let k=e.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(D).multiplyScalar(N),k.distance=O,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,n.spot[g]=k;let X=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,X.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[g]=X.matrix,C.castShadow){let B=t.get(C);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,n.spotShadow[g]=B,n.spotShadowMap[g]=G,y++}g++}else if(C.isRectAreaLight){let k=e.get(C);k.color.copy(D).multiplyScalar(N),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=k,m++}else if(C.isPointLight){let k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){let X=C.shadow,B=t.get(C);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,B.shadowCameraNear=X.camera.near,B.shadowCameraFar=X.camera.far,n.pointShadow[_]=B,n.pointShadowMap[_]=G,n.pointShadowMatrix[_]=C.shadow.matrix,b++}n.point[_]=k,_++}else if(C.isHemisphereLight){let k=e.get(C);k.skyColor.copy(C.color).multiplyScalar(N),k.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[p]=k,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==d||R.pointLength!==_||R.spotLength!==g||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==w||R.numPointShadows!==b||R.numSpotShadows!==y||R.numSpotMaps!==M||R.numLightProbes!==S)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=m,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+M-A,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=S,R.directionalLength=d,R.pointLength=_,R.spotLength=g,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=w,R.numPointShadows=b,R.numSpotShadows=y,R.numSpotMaps=M,R.numLightProbes=S,n.version=lS++)}function l(c,u){let h=0,f=0,d=0,_=0,g=0,m=u.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){let b=c[p];if(b.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),h++}else if(b.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),d++}else if(b.isRectAreaLight){let y=n.rectArea[_];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let y=n.hemi[g];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function _0(s){let e=new uS(s),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function hS(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new _0(s),e.set(i,[a])):r>=o.length?(a=new _0(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var fS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dS=`uniform sampler2D shadow_pass;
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
}`;function pS(s,e,t){let n=new dr,i=new Xe,r=new Xe,o=new rt,a=new Zc({depthPacking:Ng}),l=new jc,c={},u=t.maxTextureSize,h={[di]:Fn,[Fn]:di,[Wt]:Wt},f=new Lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:fS,fragmentShader:dS}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let _=new Un;_.setAttribute("position",new ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new bt(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yf;let p=this.type;this.render=function(A,S,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let v=s.getRenderTarget(),x=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),D=s.state;D.setBlending(ks),D.buffers.depth.getReversed()?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=p!==ds&&this.type===ds,O=p===ds&&this.type!==ds;for(let G=0,k=A.length;G<k;G++){let X=A[G],B=X.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);let Q=B.getFrameExtents();if(i.multiply(Q),r.copy(B.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/Q.x),i.x=r.x*Q.x,B.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/Q.y),i.y=r.y*Q.y,B.mapSize.y=r.y)),B.map===null||N===!0||O===!0){let ge=this.type!==ds?{minFilter:pn,magFilter:pn}:{};B.map!==null&&B.map.dispose(),B.map=new An(i.x,i.y,ge),B.map.texture.name=X.name+".shadowMap",B.camera.updateProjectionMatrix()}s.setRenderTarget(B.map),s.clear();let te=B.getViewportCount();for(let ge=0;ge<te;ge++){let Re=B.getViewport(ge);o.set(r.x*Re.x,r.y*Re.y,r.x*Re.z,r.y*Re.w),D.viewport(o),B.updateMatrices(X,ge),n=B.getFrustum(),y(S,R,B.camera,X,this.type)}B.isPointLightShadow!==!0&&this.type===ds&&w(B,R),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(v,x,C)};function w(A,S){let R=e.update(g);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new An(i.x,i.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(S,null,R,f,g,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(S,null,R,d,g,null)}function b(A,S,R,v){let x=null,C=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)x=C;else if(x=R.isPointLight===!0?l:a,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let D=x.uuid,N=S.uuid,O=c[D];O===void 0&&(O={},c[D]=O);let G=O[N];G===void 0&&(G=x.clone(),O[N]=G,S.addEventListener("dispose",M)),x=G}if(x.visible=S.visible,x.wireframe=S.wireframe,v===ds?x.side=S.shadowSide!==null?S.shadowSide:S.side:x.side=S.shadowSide!==null?S.shadowSide:h[S.side],x.alphaMap=S.alphaMap,x.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,x.map=S.map,x.clipShadows=S.clipShadows,x.clippingPlanes=S.clippingPlanes,x.clipIntersection=S.clipIntersection,x.displacementMap=S.displacementMap,x.displacementScale=S.displacementScale,x.displacementBias=S.displacementBias,x.wireframeLinewidth=S.wireframeLinewidth,x.linewidth=S.linewidth,R.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let D=s.properties.get(x);D.light=R}return x}function y(A,S,R,v,x){if(A.visible===!1)return;if(A.layers.test(S.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&x===ds)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);let N=e.update(A),O=A.material;if(Array.isArray(O)){let G=N.groups;for(let k=0,X=G.length;k<X;k++){let B=G[k],Q=O[B.materialIndex];if(Q&&Q.visible){let te=b(A,Q,v,x);A.onBeforeShadow(s,A,S,R,N,te,B),s.renderBufferDirect(R,null,N,te,A,B),A.onAfterShadow(s,A,S,R,N,te,B)}}}else if(O.visible){let G=b(A,O,v,x);A.onBeforeShadow(s,A,S,R,N,G,null),s.renderBufferDirect(R,null,N,G,A,null),A.onAfterShadow(s,A,S,R,N,G,null)}}let D=A.children;for(let N=0,O=D.length;N<O;N++)y(D[N],S,R,v,x)}function M(A){A.target.removeEventListener("dispose",M);for(let R in c){let v=c[R],x=A.target.uuid;x in v&&(v[x].dispose(),delete v[x])}}}var mS={[su]:ta,[ru]:lu,[ou]:cu,[zr]:au,[ta]:su,[lu]:ru,[cu]:ou,[au]:zr};function gS(s,e){function t(){let U=!1,le=new rt,de=null,we=new rt(0,0,0,0);return{setMask:function(re){de!==re&&!U&&(s.colorMask(re,re,re,re),de=re)},setLocked:function(re){U=re},setClear:function(re,$,Ee,We,Et){Et===!0&&(re*=We,$*=We,Ee*=We),le.set(re,$,Ee,We),we.equals(le)===!1&&(s.clearColor(re,$,Ee,We),we.copy(le))},reset:function(){U=!1,de=null,we.set(-1,0,0,0)}}}function n(){let U=!1,le=!1,de=null,we=null,re=null;return{setReversed:function($){if(le!==$){let Ee=e.get("EXT_clip_control");$?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),le=$;let We=re;re=null,this.setClear(We)}},getReversed:function(){return le},setTest:function($){$?J(s.DEPTH_TEST):ie(s.DEPTH_TEST)},setMask:function($){de!==$&&!U&&(s.depthMask($),de=$)},setFunc:function($){if(le&&($=mS[$]),we!==$){switch($){case su:s.depthFunc(s.NEVER);break;case ta:s.depthFunc(s.ALWAYS);break;case ru:s.depthFunc(s.LESS);break;case zr:s.depthFunc(s.LEQUAL);break;case ou:s.depthFunc(s.EQUAL);break;case au:s.depthFunc(s.GEQUAL);break;case lu:s.depthFunc(s.GREATER);break;case cu:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}we=$}},setLocked:function($){U=$},setClear:function($){re!==$&&(le&&($=1-$),s.clearDepth($),re=$)},reset:function(){U=!1,de=null,we=null,re=null,le=!1}}}function i(){let U=!1,le=null,de=null,we=null,re=null,$=null,Ee=null,We=null,Et=null;return{setTest:function(ft){U||(ft?J(s.STENCIL_TEST):ie(s.STENCIL_TEST))},setMask:function(ft){le!==ft&&!U&&(s.stencilMask(ft),le=ft)},setFunc:function(ft,Ts,ns){(de!==ft||we!==Ts||re!==ns)&&(s.stencilFunc(ft,Ts,ns),de=ft,we=Ts,re=ns)},setOp:function(ft,Ts,ns){($!==ft||Ee!==Ts||We!==ns)&&(s.stencilOp(ft,Ts,ns),$=ft,Ee=Ts,We=ns)},setLocked:function(ft){U=ft},setClear:function(ft){Et!==ft&&(s.clearStencil(ft),Et=ft)},reset:function(){U=!1,le=null,de=null,we=null,re=null,$=null,Ee=null,We=null,Et=null}}}let r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],_=null,g=!1,m=null,p=null,w=null,b=null,y=null,M=null,A=null,S=new Fe(0,0,0),R=0,v=!1,x=null,C=null,D=null,N=null,O=null,G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,X=0,B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=X>=1):B.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=X>=2);let Q=null,te={},ge=s.getParameter(s.SCISSOR_BOX),Re=s.getParameter(s.VIEWPORT),Ye=new rt().fromArray(ge),ue=new rt().fromArray(Re);function Y(U,le,de,we){let re=new Uint8Array(4),$=s.createTexture();s.bindTexture(U,$),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ee=0;Ee<de;Ee++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(le,0,s.RGBA,1,1,we,0,s.RGBA,s.UNSIGNED_BYTE,re):s.texImage2D(le+Ee,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,re);return $}let ce={};ce[s.TEXTURE_2D]=Y(s.TEXTURE_2D,s.TEXTURE_2D,1),ce[s.TEXTURE_CUBE_MAP]=Y(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[s.TEXTURE_2D_ARRAY]=Y(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ce[s.TEXTURE_3D]=Y(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(s.DEPTH_TEST),o.setFunc(zr),ke(!1),ye(vf),J(s.CULL_FACE),be(ks);function J(U){u[U]!==!0&&(s.enable(U),u[U]=!0)}function ie(U){u[U]!==!1&&(s.disable(U),u[U]=!1)}function Me(U,le){return h[U]!==le?(s.bindFramebuffer(U,le),h[U]=le,U===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=le),U===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=le),!0):!1}function Ie(U,le){let de=d,we=!1;if(U){de=f.get(le),de===void 0&&(de=[],f.set(le,de));let re=U.textures;if(de.length!==re.length||de[0]!==s.COLOR_ATTACHMENT0){for(let $=0,Ee=re.length;$<Ee;$++)de[$]=s.COLOR_ATTACHMENT0+$;de.length=re.length,we=!0}}else de[0]!==s.BACK&&(de[0]=s.BACK,we=!0);we&&s.drawBuffers(de)}function lt(U){return _!==U?(s.useProgram(U),_=U,!0):!1}let $e={[cr]:s.FUNC_ADD,[ig]:s.FUNC_SUBTRACT,[sg]:s.FUNC_REVERSE_SUBTRACT};$e[rg]=s.MIN,$e[og]=s.MAX;let I={[ag]:s.ZERO,[lg]:s.ONE,[cg]:s.SRC_COLOR,[kc]:s.SRC_ALPHA,[mg]:s.SRC_ALPHA_SATURATE,[dg]:s.DST_COLOR,[hg]:s.DST_ALPHA,[ug]:s.ONE_MINUS_SRC_COLOR,[Bc]:s.ONE_MINUS_SRC_ALPHA,[pg]:s.ONE_MINUS_DST_COLOR,[fg]:s.ONE_MINUS_DST_ALPHA,[gg]:s.CONSTANT_COLOR,[_g]:s.ONE_MINUS_CONSTANT_COLOR,[vg]:s.CONSTANT_ALPHA,[yg]:s.ONE_MINUS_CONSTANT_ALPHA};function be(U,le,de,we,re,$,Ee,We,Et,ft){if(U===ks){g===!0&&(ie(s.BLEND),g=!1);return}if(g===!1&&(J(s.BLEND),g=!0),U!==ng){if(U!==m||ft!==v){if((p!==cr||y!==cr)&&(s.blendEquation(s.FUNC_ADD),p=cr,y=cr),ft)switch(U){case Br:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Sl:s.blendFunc(s.ONE,s.ONE);break;case xf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case bf:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Br:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Sl:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case xf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}w=null,b=null,M=null,A=null,S.set(0,0,0),R=0,m=U,v=ft}return}re=re||le,$=$||de,Ee=Ee||we,(le!==p||re!==y)&&(s.blendEquationSeparate($e[le],$e[re]),p=le,y=re),(de!==w||we!==b||$!==M||Ee!==A)&&(s.blendFuncSeparate(I[de],I[we],I[$],I[Ee]),w=de,b=we,M=$,A=Ee),(We.equals(S)===!1||Et!==R)&&(s.blendColor(We.r,We.g,We.b,Et),S.copy(We),R=Et),m=U,v=!1}function fe(U,le){U.side===Wt?ie(s.CULL_FACE):J(s.CULL_FACE);let de=U.side===Fn;le&&(de=!de),ke(de),U.blending===Br&&U.transparent===!1?be(ks):be(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let we=U.stencilWrite;a.setTest(we),we&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),pe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?J(s.SAMPLE_ALPHA_TO_COVERAGE):ie(s.SAMPLE_ALPHA_TO_COVERAGE)}function ke(U){x!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),x=U)}function ye(U){U!==Qm?(J(s.CULL_FACE),U!==C&&(U===vf?s.cullFace(s.BACK):U===eg?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ie(s.CULL_FACE),C=U}function Ke(U){U!==D&&(k&&s.lineWidth(U),D=U)}function pe(U,le,de){U?(J(s.POLYGON_OFFSET_FILL),(N!==le||O!==de)&&(s.polygonOffset(le,de),N=le,O=de)):ie(s.POLYGON_OFFSET_FILL)}function Ge(U){U?J(s.SCISSOR_TEST):ie(s.SCISSOR_TEST)}function At(U){U===void 0&&(U=s.TEXTURE0+G-1),Q!==U&&(s.activeTexture(U),Q=U)}function Rt(U,le,de){de===void 0&&(Q===null?de=s.TEXTURE0+G-1:de=Q);let we=te[de];we===void 0&&(we={type:void 0,texture:void 0},te[de]=we),(we.type!==U||we.texture!==le)&&(Q!==de&&(s.activeTexture(de),Q=de),s.bindTexture(U,le||ce[U]),we.type=U,we.texture=le)}function P(){let U=te[Q];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function T(){try{s.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function H(){try{s.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{s.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{s.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{s.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ne(){try{s.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function he(){try{s.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{s.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(){try{s.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ae(){try{s.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xe(U){Ye.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),Ye.copy(U))}function Ve(U){ue.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),ue.copy(U))}function Le(U,le){let de=c.get(le);de===void 0&&(de=new WeakMap,c.set(le,de));let we=de.get(U);we===void 0&&(we=s.getUniformBlockIndex(le,U.name),de.set(U,we))}function _e(U,le){let we=c.get(le).get(U);l.get(le)!==we&&(s.uniformBlockBinding(le,we,U.__bindingPointIndex),l.set(le,we))}function Ze(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},Q=null,te={},h={},f=new WeakMap,d=[],_=null,g=!1,m=null,p=null,w=null,b=null,y=null,M=null,A=null,S=new Fe(0,0,0),R=0,v=!1,x=null,C=null,D=null,N=null,O=null,Ye.set(0,0,s.canvas.width,s.canvas.height),ue.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:ie,bindFramebuffer:Me,drawBuffers:Ie,useProgram:lt,setBlending:be,setMaterial:fe,setFlipSided:ke,setCullFace:ye,setLineWidth:Ke,setPolygonOffset:pe,setScissorTest:Ge,activeTexture:At,bindTexture:Rt,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:H,texImage2D:Pe,texImage3D:ae,updateUBOMapping:Le,uniformBlockBinding:_e,texStorage2D:he,texStorage3D:Ce,texSubImage2D:K,texSubImage3D:ee,compressedTexSubImage2D:j,compressedTexSubImage3D:Ne,scissor:xe,viewport:Ve,reset:Ze}}function _S(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xe,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,T){return d?new OffscreenCanvas(P,T):Wo("canvas")}function g(P,T,H){let K=1,ee=Rt(P);if((ee.width>H||ee.height>H)&&(K=H/Math.max(ee.width,ee.height)),K<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let j=Math.floor(K*ee.width),Ne=Math.floor(K*ee.height);h===void 0&&(h=_(j,Ne));let he=T?_(j,Ne):h;return he.width=j,he.height=Ne,he.getContext("2d").drawImage(P,0,0,j,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+j+"x"+Ne+")."),he}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){s.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(P,T,H,K,ee=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let j=T;if(T===s.RED&&(H===s.FLOAT&&(j=s.R32F),H===s.HALF_FLOAT&&(j=s.R16F),H===s.UNSIGNED_BYTE&&(j=s.R8)),T===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(j=s.R8UI),H===s.UNSIGNED_SHORT&&(j=s.R16UI),H===s.UNSIGNED_INT&&(j=s.R32UI),H===s.BYTE&&(j=s.R8I),H===s.SHORT&&(j=s.R16I),H===s.INT&&(j=s.R32I)),T===s.RG&&(H===s.FLOAT&&(j=s.RG32F),H===s.HALF_FLOAT&&(j=s.RG16F),H===s.UNSIGNED_BYTE&&(j=s.RG8)),T===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(j=s.RG8UI),H===s.UNSIGNED_SHORT&&(j=s.RG16UI),H===s.UNSIGNED_INT&&(j=s.RG32UI),H===s.BYTE&&(j=s.RG8I),H===s.SHORT&&(j=s.RG16I),H===s.INT&&(j=s.RG32I)),T===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(j=s.RGB8UI),H===s.UNSIGNED_SHORT&&(j=s.RGB16UI),H===s.UNSIGNED_INT&&(j=s.RGB32UI),H===s.BYTE&&(j=s.RGB8I),H===s.SHORT&&(j=s.RGB16I),H===s.INT&&(j=s.RGB32I)),T===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),H===s.UNSIGNED_INT&&(j=s.RGBA32UI),H===s.BYTE&&(j=s.RGBA8I),H===s.SHORT&&(j=s.RGBA16I),H===s.INT&&(j=s.RGBA32I)),T===s.RGB&&H===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),T===s.RGBA){let Ne=ee?el:st.getTransfer(K);H===s.FLOAT&&(j=s.RGBA32F),H===s.HALF_FLOAT&&(j=s.RGBA16F),H===s.UNSIGNED_BYTE&&(j=Ne===mt?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function y(P,T){let H;return P?T===null||T===Ei||T===ra?H=s.DEPTH24_STENCIL8:T===Ri?H=s.DEPTH32F_STENCIL8:T===ia&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ei||T===ra?H=s.DEPTH_COMPONENT24:T===Ri?H=s.DEPTH_COMPONENT32F:T===ia&&(H=s.DEPTH_COMPONENT16),H}function M(P,T){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==pn&&P.minFilter!==mn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function A(P){let T=P.target;T.removeEventListener("dispose",A),R(T),T.isVideoTexture&&u.delete(T)}function S(P){let T=P.target;T.removeEventListener("dispose",S),x(T)}function R(P){let T=n.get(P);if(T.__webglInit===void 0)return;let H=P.source,K=f.get(H);if(K){let ee=K[T.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&v(P),Object.keys(K).length===0&&f.delete(H)}n.remove(P)}function v(P){let T=n.get(P);s.deleteTexture(T.__webglTexture);let H=P.source,K=f.get(H);delete K[T.__cacheKey],o.memory.textures--}function x(P){let T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(T.__webglFramebuffer[K]))for(let ee=0;ee<T.__webglFramebuffer[K].length;ee++)s.deleteFramebuffer(T.__webglFramebuffer[K][ee]);else s.deleteFramebuffer(T.__webglFramebuffer[K]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[K])}else{if(Array.isArray(T.__webglFramebuffer))for(let K=0;K<T.__webglFramebuffer.length;K++)s.deleteFramebuffer(T.__webglFramebuffer[K]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let K=0;K<T.__webglColorRenderbuffer.length;K++)T.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[K]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let H=P.textures;for(let K=0,ee=H.length;K<ee;K++){let j=n.get(H[K]);j.__webglTexture&&(s.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(H[K])}n.remove(P)}let C=0;function D(){C=0}function N(){let P=C;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),C+=1,P}function O(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function G(P,T){let H=n.get(P);if(P.isVideoTexture&&Ge(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&H.__version!==P.version){let K=P.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ce(H,P,T);return}}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+T)}function k(P,T){let H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){ce(H,P,T);return}t.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+T)}function X(P,T){let H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){ce(H,P,T);return}t.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+T)}function B(P,T){let H=n.get(P);if(P.version>0&&H.__version!==P.version){J(H,P,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+T)}let Q={[ur]:s.REPEAT,[ss]:s.CLAMP_TO_EDGE,[Ho]:s.MIRRORED_REPEAT},te={[pn]:s.NEAREST,[fu]:s.NEAREST_MIPMAP_NEAREST,[$r]:s.NEAREST_MIPMAP_LINEAR,[mn]:s.LINEAR,[na]:s.LINEAR_MIPMAP_NEAREST,[Zi]:s.LINEAR_MIPMAP_LINEAR},ge={[Fg]:s.NEVER,[Hg]:s.ALWAYS,[Og]:s.LESS,[Lf]:s.LEQUAL,[kg]:s.EQUAL,[Vg]:s.GEQUAL,[Bg]:s.GREATER,[zg]:s.NOTEQUAL};function Re(P,T){if(T.type===Ri&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===mn||T.magFilter===na||T.magFilter===$r||T.magFilter===Zi||T.minFilter===mn||T.minFilter===na||T.minFilter===$r||T.minFilter===Zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,Q[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,Q[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,Q[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,te[T.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,te[T.minFilter]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,ge[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===pn||T.minFilter!==$r&&T.minFilter!==Zi||T.type===Ri&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ye(P,T){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",A));let K=T.source,ee=f.get(K);ee===void 0&&(ee={},f.set(K,ee));let j=O(T);if(j!==P.__cacheKey){ee[j]===void 0&&(ee[j]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ee[j].usedTimes++;let Ne=ee[P.__cacheKey];Ne!==void 0&&(ee[P.__cacheKey].usedTimes--,Ne.usedTimes===0&&v(T)),P.__cacheKey=j,P.__webglTexture=ee[j].texture}return H}function ue(P,T,H){return Math.floor(Math.floor(P/H)/T)}function Y(P,T,H,K){let j=P.updateRanges;if(j.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,H,K,T.data);else{j.sort((ae,xe)=>ae.start-xe.start);let Ne=0;for(let ae=1;ae<j.length;ae++){let xe=j[Ne],Ve=j[ae],Le=xe.start+xe.count,_e=ue(Ve.start,T.width,4),Ze=ue(xe.start,T.width,4);Ve.start<=Le+1&&_e===Ze&&ue(Ve.start+Ve.count-1,T.width,4)===_e?xe.count=Math.max(xe.count,Ve.start+Ve.count-xe.start):(++Ne,j[Ne]=Ve)}j.length=Ne+1;let he=s.getParameter(s.UNPACK_ROW_LENGTH),Ce=s.getParameter(s.UNPACK_SKIP_PIXELS),Pe=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let ae=0,xe=j.length;ae<xe;ae++){let Ve=j[ae],Le=Math.floor(Ve.start/4),_e=Math.ceil(Ve.count/4),Ze=Le%T.width,U=Math.floor(Le/T.width),le=_e,de=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ze),s.pixelStorei(s.UNPACK_SKIP_ROWS,U),t.texSubImage2D(s.TEXTURE_2D,0,Ze,U,le,de,H,K,T.data)}P.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,he),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ce),s.pixelStorei(s.UNPACK_SKIP_ROWS,Pe)}}function ce(P,T,H){let K=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(K=s.TEXTURE_3D);let ee=Ye(P,T),j=T.source;t.bindTexture(K,P.__webglTexture,s.TEXTURE0+H);let Ne=n.get(j);if(j.version!==Ne.__version||ee===!0){t.activeTexture(s.TEXTURE0+H);let he=st.getPrimaries(st.workingColorSpace),Ce=T.colorSpace===zs?null:st.getPrimaries(T.colorSpace),Pe=T.colorSpace===zs||he===Ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let ae=g(T.image,!1,i.maxTextureSize);ae=At(T,ae);let xe=r.convert(T.format,T.colorSpace),Ve=r.convert(T.type),Le=b(T.internalFormat,xe,Ve,T.colorSpace,T.isVideoTexture);Re(K,T);let _e,Ze=T.mipmaps,U=T.isVideoTexture!==!0,le=Ne.__version===void 0||ee===!0,de=j.dataReady,we=M(T,ae);if(T.isDepthTexture)Le=y(T.format===oa,T.type),le&&(U?t.texStorage2D(s.TEXTURE_2D,1,Le,ae.width,ae.height):t.texImage2D(s.TEXTURE_2D,0,Le,ae.width,ae.height,0,xe,Ve,null));else if(T.isDataTexture)if(Ze.length>0){U&&le&&t.texStorage2D(s.TEXTURE_2D,we,Le,Ze[0].width,Ze[0].height);for(let re=0,$=Ze.length;re<$;re++)_e=Ze[re],U?de&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,_e.width,_e.height,xe,Ve,_e.data):t.texImage2D(s.TEXTURE_2D,re,Le,_e.width,_e.height,0,xe,Ve,_e.data);T.generateMipmaps=!1}else U?(le&&t.texStorage2D(s.TEXTURE_2D,we,Le,ae.width,ae.height),de&&Y(T,ae,xe,Ve)):t.texImage2D(s.TEXTURE_2D,0,Le,ae.width,ae.height,0,xe,Ve,ae.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){U&&le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,we,Le,Ze[0].width,Ze[0].height,ae.depth);for(let re=0,$=Ze.length;re<$;re++)if(_e=Ze[re],T.format!==gi)if(xe!==null)if(U){if(de)if(T.layerUpdates.size>0){let Ee=Bf(_e.width,_e.height,T.format,T.type);for(let We of T.layerUpdates){let Et=_e.data.subarray(We*Ee/_e.data.BYTES_PER_ELEMENT,(We+1)*Ee/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,We,_e.width,_e.height,1,xe,Et)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,0,_e.width,_e.height,ae.depth,xe,_e.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,re,Le,_e.width,_e.height,ae.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?de&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,re,0,0,0,_e.width,_e.height,ae.depth,xe,Ve,_e.data):t.texImage3D(s.TEXTURE_2D_ARRAY,re,Le,_e.width,_e.height,ae.depth,0,xe,Ve,_e.data)}else{U&&le&&t.texStorage2D(s.TEXTURE_2D,we,Le,Ze[0].width,Ze[0].height);for(let re=0,$=Ze.length;re<$;re++)_e=Ze[re],T.format!==gi?xe!==null?U?de&&t.compressedTexSubImage2D(s.TEXTURE_2D,re,0,0,_e.width,_e.height,xe,_e.data):t.compressedTexImage2D(s.TEXTURE_2D,re,Le,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?de&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,_e.width,_e.height,xe,Ve,_e.data):t.texImage2D(s.TEXTURE_2D,re,Le,_e.width,_e.height,0,xe,Ve,_e.data)}else if(T.isDataArrayTexture)if(U){if(le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,we,Le,ae.width,ae.height,ae.depth),de)if(T.layerUpdates.size>0){let re=Bf(ae.width,ae.height,T.format,T.type);for(let $ of T.layerUpdates){let Ee=ae.data.subarray($*re/ae.data.BYTES_PER_ELEMENT,($+1)*re/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,$,ae.width,ae.height,1,xe,Ve,Ee)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,xe,Ve,ae.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Le,ae.width,ae.height,ae.depth,0,xe,Ve,ae.data);else if(T.isData3DTexture)U?(le&&t.texStorage3D(s.TEXTURE_3D,we,Le,ae.width,ae.height,ae.depth),de&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,xe,Ve,ae.data)):t.texImage3D(s.TEXTURE_3D,0,Le,ae.width,ae.height,ae.depth,0,xe,Ve,ae.data);else if(T.isFramebufferTexture){if(le)if(U)t.texStorage2D(s.TEXTURE_2D,we,Le,ae.width,ae.height);else{let re=ae.width,$=ae.height;for(let Ee=0;Ee<we;Ee++)t.texImage2D(s.TEXTURE_2D,Ee,Le,re,$,0,xe,Ve,null),re>>=1,$>>=1}}else if(Ze.length>0){if(U&&le){let re=Rt(Ze[0]);t.texStorage2D(s.TEXTURE_2D,we,Le,re.width,re.height)}for(let re=0,$=Ze.length;re<$;re++)_e=Ze[re],U?de&&t.texSubImage2D(s.TEXTURE_2D,re,0,0,xe,Ve,_e):t.texImage2D(s.TEXTURE_2D,re,Le,xe,Ve,_e);T.generateMipmaps=!1}else if(U){if(le){let re=Rt(ae);t.texStorage2D(s.TEXTURE_2D,we,Le,re.width,re.height)}de&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,xe,Ve,ae)}else t.texImage2D(s.TEXTURE_2D,0,Le,xe,Ve,ae);m(T)&&p(K),Ne.__version=j.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function J(P,T,H){if(T.image.length!==6)return;let K=Ye(P,T),ee=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+H);let j=n.get(ee);if(ee.version!==j.__version||K===!0){t.activeTexture(s.TEXTURE0+H);let Ne=st.getPrimaries(st.workingColorSpace),he=T.colorSpace===zs?null:st.getPrimaries(T.colorSpace),Ce=T.colorSpace===zs||Ne===he?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let Pe=T.isCompressedTexture||T.image[0].isCompressedTexture,ae=T.image[0]&&T.image[0].isDataTexture,xe=[];for(let $=0;$<6;$++)!Pe&&!ae?xe[$]=g(T.image[$],!0,i.maxCubemapSize):xe[$]=ae?T.image[$].image:T.image[$],xe[$]=At(T,xe[$]);let Ve=xe[0],Le=r.convert(T.format,T.colorSpace),_e=r.convert(T.type),Ze=b(T.internalFormat,Le,_e,T.colorSpace),U=T.isVideoTexture!==!0,le=j.__version===void 0||K===!0,de=ee.dataReady,we=M(T,Ve);Re(s.TEXTURE_CUBE_MAP,T);let re;if(Pe){U&&le&&t.texStorage2D(s.TEXTURE_CUBE_MAP,we,Ze,Ve.width,Ve.height);for(let $=0;$<6;$++){re=xe[$].mipmaps;for(let Ee=0;Ee<re.length;Ee++){let We=re[Ee];T.format!==gi?Le!==null?U?de&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ee,0,0,We.width,We.height,Le,We.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ee,Ze,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ee,0,0,We.width,We.height,Le,_e,We.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ee,Ze,We.width,We.height,0,Le,_e,We.data)}}}else{if(re=T.mipmaps,U&&le){re.length>0&&we++;let $=Rt(xe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,we,Ze,$.width,$.height)}for(let $=0;$<6;$++)if(ae){U?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,xe[$].width,xe[$].height,Le,_e,xe[$].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ze,xe[$].width,xe[$].height,0,Le,_e,xe[$].data);for(let Ee=0;Ee<re.length;Ee++){let Et=re[Ee].image[$].image;U?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ee+1,0,0,Et.width,Et.height,Le,_e,Et.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ee+1,Ze,Et.width,Et.height,0,Le,_e,Et.data)}}else{U?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Le,_e,xe[$]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ze,Le,_e,xe[$]);for(let Ee=0;Ee<re.length;Ee++){let We=re[Ee];U?de&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ee+1,0,0,Le,_e,We.image[$]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ee+1,Ze,Le,_e,We.image[$])}}}m(T)&&p(s.TEXTURE_CUBE_MAP),j.__version=ee.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ie(P,T,H,K,ee,j){let Ne=r.convert(H.format,H.colorSpace),he=r.convert(H.type),Ce=b(H.internalFormat,Ne,he,H.colorSpace),Pe=n.get(T),ae=n.get(H);if(ae.__renderTarget=T,!Pe.__hasExternalTextures){let xe=Math.max(1,T.width>>j),Ve=Math.max(1,T.height>>j);ee===s.TEXTURE_3D||ee===s.TEXTURE_2D_ARRAY?t.texImage3D(ee,j,Ce,xe,Ve,T.depth,0,Ne,he,null):t.texImage2D(ee,j,Ce,xe,Ve,0,Ne,he,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),pe(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,ee,ae.__webglTexture,0,Ke(T)):(ee===s.TEXTURE_2D||ee>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,ee,ae.__webglTexture,j),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Me(P,T,H){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){let K=T.depthTexture,ee=K&&K.isDepthTexture?K.type:null,j=y(T.stencilBuffer,ee),Ne=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=Ke(T);pe(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,he,j,T.width,T.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,he,j,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,j,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ne,s.RENDERBUFFER,P)}else{let K=T.textures;for(let ee=0;ee<K.length;ee++){let j=K[ee],Ne=r.convert(j.format,j.colorSpace),he=r.convert(j.type),Ce=b(j.internalFormat,Ne,he,j.colorSpace),Pe=Ke(T);H&&pe(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe,Ce,T.width,T.height):pe(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pe,Ce,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Ce,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ie(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(T.depthTexture);K.__renderTarget=T,(!K.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),G(T.depthTexture,0);let ee=K.__webglTexture,j=Ke(T);if(T.depthTexture.format===Go)pe(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ee,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ee,0);else if(T.depthTexture.format===oa)pe(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ee,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function lt(P){let T=n.get(P),H=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let K=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),K){let ee=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,K.removeEventListener("dispose",ee)};K.addEventListener("dispose",ee),T.__depthDisposeCallback=ee}T.__boundDepthTexture=K}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let K=P.texture.mipmaps;K&&K.length>0?Ie(T.__webglFramebuffer[0],P):Ie(T.__webglFramebuffer,P)}else if(H){T.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[K]),T.__webglDepthbuffer[K]===void 0)T.__webglDepthbuffer[K]=s.createRenderbuffer(),Me(T.__webglDepthbuffer[K],P,!1);else{let ee=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=T.__webglDepthbuffer[K];s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,j)}}else{let K=P.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Me(T.__webglDepthbuffer,P,!1);else{let ee=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,j)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function $e(P,T,H){let K=n.get(P);T!==void 0&&ie(K.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&lt(P)}function I(P){let T=P.texture,H=n.get(P),K=n.get(T);P.addEventListener("dispose",S);let ee=P.textures,j=P.isWebGLCubeRenderTarget===!0,Ne=ee.length>1;if(Ne||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=T.version,o.memory.textures++),j){H.__webglFramebuffer=[];for(let he=0;he<6;he++)if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer[he]=[];for(let Ce=0;Ce<T.mipmaps.length;Ce++)H.__webglFramebuffer[he][Ce]=s.createFramebuffer()}else H.__webglFramebuffer[he]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer=[];for(let he=0;he<T.mipmaps.length;he++)H.__webglFramebuffer[he]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(Ne)for(let he=0,Ce=ee.length;he<Ce;he++){let Pe=n.get(ee[he]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&pe(P)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let he=0;he<ee.length;he++){let Ce=ee[he];H.__webglColorRenderbuffer[he]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[he]);let Pe=r.convert(Ce.format,Ce.colorSpace),ae=r.convert(Ce.type),xe=b(Ce.internalFormat,Pe,ae,Ce.colorSpace,P.isXRRenderTarget===!0),Ve=Ke(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ve,xe,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.RENDERBUFFER,H.__webglColorRenderbuffer[he])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),Me(H.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(j){t.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),Re(s.TEXTURE_CUBE_MAP,T);for(let he=0;he<6;he++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ce=0;Ce<T.mipmaps.length;Ce++)ie(H.__webglFramebuffer[he][Ce],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ce);else ie(H.__webglFramebuffer[he],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);m(T)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let he=0,Ce=ee.length;he<Ce;he++){let Pe=ee[he],ae=n.get(Pe),xe=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(xe=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(xe,ae.__webglTexture),Re(xe,Pe),ie(H.__webglFramebuffer,P,Pe,s.COLOR_ATTACHMENT0+he,xe,0),m(Pe)&&p(xe)}t.unbindTexture()}else{let he=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(he=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(he,K.__webglTexture),Re(he,T),T.mipmaps&&T.mipmaps.length>0)for(let Ce=0;Ce<T.mipmaps.length;Ce++)ie(H.__webglFramebuffer[Ce],P,T,s.COLOR_ATTACHMENT0,he,Ce);else ie(H.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,he,0);m(T)&&p(he),t.unbindTexture()}P.depthBuffer&&lt(P)}function be(P){let T=P.textures;for(let H=0,K=T.length;H<K;H++){let ee=T[H];if(m(ee)){let j=w(P),Ne=n.get(ee).__webglTexture;t.bindTexture(j,Ne),p(j),t.unbindTexture()}}}let fe=[],ke=[];function ye(P){if(P.samples>0){if(pe(P)===!1){let T=P.textures,H=P.width,K=P.height,ee=s.COLOR_BUFFER_BIT,j=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ne=n.get(P),he=T.length>1;if(he)for(let Pe=0;Pe<T.length;Pe++)t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer);let Ce=P.texture.mipmaps;Ce&&Ce.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Pe=0;Pe<T.length;Pe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ee|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ee|=s.STENCIL_BUFFER_BIT)),he){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ne.__webglColorRenderbuffer[Pe]);let ae=n.get(T[Pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ae,0)}s.blitFramebuffer(0,0,H,K,0,0,H,K,ee,s.NEAREST),l===!0&&(fe.length=0,ke.length=0,fe.push(s.COLOR_ATTACHMENT0+Pe),P.depthBuffer&&P.resolveDepthBuffer===!1&&(fe.push(j),ke.push(j),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ke)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,fe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),he)for(let Pe=0;Pe<T.length;Pe++){t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,Ne.__webglColorRenderbuffer[Pe]);let ae=n.get(T[Pe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,ae,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Ke(P){return Math.min(i.maxSamples,P.samples)}function pe(P){let T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ge(P){let T=o.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function At(P,T){let H=P.colorSpace,K=P.format,ee=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==gn&&H!==zs&&(st.getTransfer(H)===mt?(K!==gi||ee!==ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),T}function Rt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=D,this.setTexture2D=G,this.setTexture2DArray=k,this.setTexture3D=X,this.setTextureCube=B,this.rebindTextures=$e,this.setupRenderTarget=I,this.updateRenderTargetMipmap=be,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=pe}function vS(s,e){function t(n,i=zs){let r,o=st.getTransfer(i);if(n===ji)return s.UNSIGNED_BYTE;if(n===pu)return s.UNSIGNED_SHORT_4_4_4_4;if(n===mu)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Af)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===wf)return s.BYTE;if(n===Tf)return s.SHORT;if(n===ia)return s.UNSIGNED_SHORT;if(n===du)return s.INT;if(n===Ei)return s.UNSIGNED_INT;if(n===Ri)return s.FLOAT;if(n===sa)return s.HALF_FLOAT;if(n===Ef)return s.ALPHA;if(n===Rf)return s.RGB;if(n===gi)return s.RGBA;if(n===Go)return s.DEPTH_COMPONENT;if(n===oa)return s.DEPTH_STENCIL;if(n===gu)return s.RED;if(n===_u)return s.RED_INTEGER;if(n===Al)return s.RG;if(n===vu)return s.RG_INTEGER;if(n===yu)return s.RGBA_INTEGER;if(n===El||n===Rl||n===Cl||n===Il)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===El)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===El)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Cl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Il)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xu||n===bu||n===Mu||n===Su)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Su)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wu||n===Tu||n===Au)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wu||n===Tu)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Au)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Eu||n===Ru||n===Cu||n===Iu||n===Pu||n===Lu||n===Du||n===Nu||n===Uu||n===Fu||n===Ou||n===ku||n===Bu||n===zu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Eu)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ru)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cu)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Iu)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pu)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lu)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Du)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nu)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uu)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fu)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ou)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ku)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bu)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zu)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pl||n===Vu||n===Hu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Pl)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cf||n===Gu||n===Wu||n===Xu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ra?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var Ju=class extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}},yS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xS=`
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

}`,$f=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ju(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Lt({vertexShader:yS,fragmentShader:xS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bt(new mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qf=class extends os{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,_=null,g=new $f,m={},p=t.getContextAttributes(),w=null,b=null,y=[],M=[],A=new Xe,S=null,R=new ln;R.viewport=new rt;let v=new ln;v.viewport=new rt;let x=[R,v],C=new tu,D=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ce=y[Y];return ce===void 0&&(ce=new Yo,y[Y]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(Y){let ce=y[Y];return ce===void 0&&(ce=new Yo,y[Y]=ce),ce.getGripSpace()},this.getHand=function(Y){let ce=y[Y];return ce===void 0&&(ce=new Yo,y[Y]=ce),ce.getHandSpace()};function O(Y){let ce=M.indexOf(Y.inputSource);if(ce===-1)return;let J=y[ce];J!==void 0&&(J.update(Y.inputSource,Y.frame,c||o),J.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",k);for(let Y=0;Y<y.length;Y++){let ce=M[Y];ce!==null&&(M[Y]=null,y[Y].disconnect(ce))}D=null,N=null,g.reset();for(let Y in m)delete m[Y];e.setRenderTarget(w),d=null,f=null,h=null,i=null,b=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(w=e.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",G),i.addEventListener("inputsourceschange",k),p.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(A),typeof XRWebGLBinding<"u"&&(h=new XRWebGLBinding(i,t)),h!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,ie=null,Me=null;p.depth&&(Me=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=p.stencil?oa:Go,ie=p.stencil?ra:Ei);let Ie={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};f=h.createProjectionLayer(Ie),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new An(f.textureWidth,f.textureHeight,{format:gi,type:ji,depthTexture:new Ds(f.textureWidth,f.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let J={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,J),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new An(d.framebufferWidth,d.framebufferHeight,{format:gi,type:ji,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ue.setContext(i),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function k(Y){for(let ce=0;ce<Y.removed.length;ce++){let J=Y.removed[ce],ie=M.indexOf(J);ie>=0&&(M[ie]=null,y[ie].disconnect(J))}for(let ce=0;ce<Y.added.length;ce++){let J=Y.added[ce],ie=M.indexOf(J);if(ie===-1){for(let Ie=0;Ie<y.length;Ie++)if(Ie>=M.length){M.push(J),ie=Ie;break}else if(M[Ie]===null){M[Ie]=J,ie=Ie;break}if(ie===-1)break}let Me=y[ie];Me&&Me.connect(J)}}let X=new L,B=new L;function Q(Y,ce,J){X.setFromMatrixPosition(ce.matrixWorld),B.setFromMatrixPosition(J.matrixWorld);let ie=X.distanceTo(B),Me=ce.projectionMatrix.elements,Ie=J.projectionMatrix.elements,lt=Me[14]/(Me[10]-1),$e=Me[14]/(Me[10]+1),I=(Me[9]+1)/Me[5],be=(Me[9]-1)/Me[5],fe=(Me[8]-1)/Me[0],ke=(Ie[8]+1)/Ie[0],ye=lt*fe,Ke=lt*ke,pe=ie/(-fe+ke),Ge=pe*-fe;if(ce.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ge),Y.translateZ(pe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Me[10]===-1)Y.projectionMatrix.copy(ce.projectionMatrix),Y.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{let At=lt+pe,Rt=$e+pe,P=ye-Ge,T=Ke+(ie-Ge),H=I*$e/Rt*At,K=be*$e/Rt*At;Y.projectionMatrix.makePerspective(P,T,H,K,At,Rt),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function te(Y,ce){ce===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ce.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let ce=Y.near,J=Y.far;g.texture!==null&&(g.depthNear>0&&(ce=g.depthNear),g.depthFar>0&&(J=g.depthFar)),C.near=v.near=R.near=ce,C.far=v.far=R.far=J,(D!==C.near||N!==C.far)&&(i.updateRenderState({depthNear:C.near,depthFar:C.far}),D=C.near,N=C.far),C.layers.mask=Y.layers.mask|6,R.layers.mask=C.layers.mask&3,v.layers.mask=C.layers.mask&5;let ie=Y.parent,Me=C.cameras;te(C,ie);for(let Ie=0;Ie<Me.length;Ie++)te(Me[Ie],ie);Me.length===2?Q(C,R,v):C.projectionMatrix.copy(R.projectionMatrix),ge(Y,C,ie)};function ge(Y,ce,J){J===null?Y.matrix.copy(ce.matrixWorld):(Y.matrix.copy(J.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ce.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ce.projectionMatrix),Y.projectionMatrixInverse.copy(ce.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Gr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(Y){return m[Y]};let Re=null;function Ye(Y,ce){if(u=ce.getViewerPose(c||o),_=ce,u!==null){let J=u.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let ie=!1;J.length!==C.cameras.length&&(C.cameras.length=0,ie=!0);for(let $e=0;$e<J.length;$e++){let I=J[$e],be=null;if(d!==null)be=d.getViewport(I);else{let ke=h.getViewSubImage(f,I);be=ke.viewport,$e===0&&(e.setRenderTargetTextures(b,ke.colorTexture,ke.depthStencilTexture),e.setRenderTarget(b))}let fe=x[$e];fe===void 0&&(fe=new ln,fe.layers.enable($e),fe.viewport=new rt,x[$e]=fe),fe.matrix.fromArray(I.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(I.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(be.x,be.y,be.width,be.height),$e===0&&(C.matrix.copy(fe.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ie===!0&&C.cameras.push(fe)}let Me=i.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&h){let $e=h.getDepthInformation(J[0]);$e&&$e.isValid&&$e.texture&&g.init($e,i.renderState)}if(Me&&Me.includes("camera-access")&&(e.state.unbindTexture(),h))for(let $e=0;$e<J.length;$e++){let I=J[$e].camera;if(I){let be=m[I];be||(be=new Ju,m[I]=be);let fe=h.getCameraImage(I);be.sourceTexture=fe}}}for(let J=0;J<y.length;J++){let ie=M[J],Me=y[J];ie!==null&&Me!==void 0&&Me.update(ie,ce,c||o)}Re&&Re(Y,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),_=null}let ue=new v0;ue.setAnimationLoop(Ye),this.setAnimationLoop=function(Y){Re=Y},this.dispose=function(){}}},to=new Nn,bS=new De;function MS(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ff(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,w,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,w,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Fn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Fn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=e.get(p),b=w.envMap,y=w.envMapRotation;b&&(m.envMap.value=b,to.copy(y),to.x*=-1,to.y*=-1,to.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(to.y*=-1,to.z*=-1),m.envMapRotation.value.setFromMatrix4(bS.makeRotationFromEuler(to)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Fn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let w=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function SS(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,b){let y=b.program;n.uniformBlockBinding(w,y)}function c(w,b){let y=i[w.id];y===void 0&&(_(w),y=u(w),i[w.id]=y,w.addEventListener("dispose",m));let M=b.program;n.updateUBOMapping(w,M);let A=e.render.frame;r[w.id]!==A&&(f(w),r[w.id]=A)}function u(w){let b=h();w.__bindingPointIndex=b;let y=s.createBuffer(),M=w.__size,A=w.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,M,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,y),y}function h(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let b=i[w.id],y=w.uniforms,M=w.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let A=0,S=y.length;A<S;A++){let R=Array.isArray(y[A])?y[A]:[y[A]];for(let v=0,x=R.length;v<x;v++){let C=R[v];if(d(C,A,v,M)===!0){let D=C.__offset,N=Array.isArray(C.value)?C.value:[C.value],O=0;for(let G=0;G<N.length;G++){let k=N[G],X=g(k);typeof k=="number"||typeof k=="boolean"?(C.__data[0]=k,s.bufferSubData(s.UNIFORM_BUFFER,D+O,C.__data)):k.isMatrix3?(C.__data[0]=k.elements[0],C.__data[1]=k.elements[1],C.__data[2]=k.elements[2],C.__data[3]=0,C.__data[4]=k.elements[3],C.__data[5]=k.elements[4],C.__data[6]=k.elements[5],C.__data[7]=0,C.__data[8]=k.elements[6],C.__data[9]=k.elements[7],C.__data[10]=k.elements[8],C.__data[11]=0):(k.toArray(C.__data,O),O+=X.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(w,b,y,M){let A=w.value,S=b+"_"+y;if(M[S]===void 0)return typeof A=="number"||typeof A=="boolean"?M[S]=A:M[S]=A.clone(),!0;{let R=M[S];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return M[S]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function _(w){let b=w.uniforms,y=0,M=16;for(let S=0,R=b.length;S<R;S++){let v=Array.isArray(b[S])?b[S]:[b[S]];for(let x=0,C=v.length;x<C;x++){let D=v[x],N=Array.isArray(D.value)?D.value:[D.value];for(let O=0,G=N.length;O<G;O++){let k=N[O],X=g(k),B=y%M,Q=B%X.boundary,te=B+Q;y+=Q,te!==0&&M-te<X.storage&&(y+=M-te),D.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=X.storage}}}let A=y%M;return A>0&&(y+=M-A),w.__size=y,w.__cache={},this}function g(w){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function m(w){let b=w.target;b.removeEventListener("dispose",m);let y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function p(){for(let w in i)s.deleteBuffer(i[w]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}var $u=class{constructor(e={}){let{canvas:t=Gg(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let _=new Uint32Array(4),g=new Int32Array(4),m=null,p=null,w=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,M=!1;this._outputColorSpace=nn;let A=0,S=0,R=null,v=-1,x=null,C=new rt,D=new rt,N=null,O=new Fe(0),G=0,k=t.width,X=t.height,B=1,Q=null,te=null,ge=new rt(0,0,k,X),Re=new rt(0,0,k,X),Ye=!1,ue=new dr,Y=!1,ce=!1,J=new De,ie=new L,Me=new rt,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function $e(){return R===null?B:1}let I=n;function be(E,z){return t.getContext(E,z)}try{let E={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"179"}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",re,!1),I===null){let z="webgl2";if(I=be(z,E),I===null)throw be(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let fe,ke,ye,Ke,pe,Ge,At,Rt,P,T,H,K,ee,j,Ne,he,Ce,Pe,ae,xe,Ve,Le,_e,Ze;function U(){fe=new Vb(I),fe.init(),Le=new vS(I,fe),ke=new Nb(I,fe,e,Le),ye=new gS(I,fe),ke.reversedDepthBuffer&&f&&ye.buffers.depth.setReversed(!0),Ke=new Wb(I),pe=new iS,Ge=new _S(I,fe,ye,pe,ke,Le,Ke),At=new Fb(y),Rt=new zb(y),P=new Ky(I),_e=new Lb(I,P),T=new Hb(I,P,Ke,_e),H=new qb(I,T,P,Ke),ae=new Xb(I,ke,Ge),he=new Ub(pe),K=new nS(y,At,Rt,fe,ke,_e,he),ee=new MS(y,pe),j=new rS,Ne=new hS(fe),Pe=new Pb(y,At,Rt,ye,H,d,l),Ce=new pS(y,H,ke),Ze=new SS(I,Ke,ke,ye),xe=new Db(I,fe,Ke),Ve=new Gb(I,fe,Ke),Ke.programs=K.programs,y.capabilities=ke,y.extensions=fe,y.properties=pe,y.renderLists=j,y.shadowMap=Ce,y.state=ye,y.info=Ke}U();let le=new Qf(y,I);this.xr=le,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=fe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=fe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(E){E!==void 0&&(B=E,this.setSize(k,X,!1))},this.getSize=function(E){return E.set(k,X)},this.setSize=function(E,z,W=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=E,X=z,t.width=Math.floor(E*B),t.height=Math.floor(z*B),W===!0&&(t.style.width=E+"px",t.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(k*B,X*B).floor()},this.setDrawingBufferSize=function(E,z,W){k=E,X=z,B=W,t.width=Math.floor(E*W),t.height=Math.floor(z*W),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(ge)},this.setViewport=function(E,z,W,q){E.isVector4?ge.set(E.x,E.y,E.z,E.w):ge.set(E,z,W,q),ye.viewport(C.copy(ge).multiplyScalar(B).round())},this.getScissor=function(E){return E.copy(Re)},this.setScissor=function(E,z,W,q){E.isVector4?Re.set(E.x,E.y,E.z,E.w):Re.set(E,z,W,q),ye.scissor(D.copy(Re).multiplyScalar(B).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(E){ye.setScissorTest(Ye=E)},this.setOpaqueSort=function(E){Q=E},this.setTransparentSort=function(E){te=E},this.getClearColor=function(E){return E.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,W=!0){let q=0;if(E){let V=!1;if(R!==null){let oe=R.texture.format;V=oe===yu||oe===vu||oe===_u}if(V){let oe=R.texture.type,ve=oe===ji||oe===Ei||oe===ia||oe===ra||oe===pu||oe===mu,Te=Pe.getClearColor(),Se=Pe.getClearAlpha(),Be=Te.r,He=Te.g,Ue=Te.b;ve?(_[0]=Be,_[1]=He,_[2]=Ue,_[3]=Se,I.clearBufferuiv(I.COLOR,0,_)):(g[0]=Be,g[1]=He,g[2]=Ue,g[3]=Se,I.clearBufferiv(I.COLOR,0,g))}else q|=I.COLOR_BUFFER_BIT}z&&(q|=I.DEPTH_BUFFER_BIT),W&&(q|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",re,!1),Pe.dispose(),j.dispose(),Ne.dispose(),pe.dispose(),At.dispose(),Rt.dispose(),H.dispose(),_e.dispose(),Ze.dispose(),K.dispose(),le.dispose(),le.removeEventListener("sessionstart",ns),le.removeEventListener("sessionend",am),Ir.stop()};function de(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let E=Ke.autoReset,z=Ce.enabled,W=Ce.autoUpdate,q=Ce.needsUpdate,V=Ce.type;U(),Ke.autoReset=E,Ce.enabled=z,Ce.autoUpdate=W,Ce.needsUpdate=q,Ce.type=V}function re(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function $(E){let z=E.target;z.removeEventListener("dispose",$),Ee(z)}function Ee(E){We(E),pe.remove(E)}function We(E){let z=pe.get(E).programs;z!==void 0&&(z.forEach(function(W){K.releaseProgram(W)}),E.isShaderMaterial&&K.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,W,q,V,oe){z===null&&(z=Ie);let ve=V.isMesh&&V.matrixWorld.determinant()<0,Te=Hv(E,z,W,q,V);ye.setMaterial(q,ve);let Se=W.index,Be=1;if(q.wireframe===!0){if(Se=T.getWireframeAttribute(W),Se===void 0)return;Be=2}let He=W.drawRange,Ue=W.attributes.position,it=He.start*Be,yt=(He.start+He.count)*Be;oe!==null&&(it=Math.max(it,oe.start*Be),yt=Math.min(yt,(oe.start+oe.count)*Be)),Se!==null?(it=Math.max(it,0),yt=Math.min(yt,Se.count)):Ue!=null&&(it=Math.max(it,0),yt=Math.min(yt,Ue.count));let Gt=yt-it;if(Gt<0||Gt===1/0)return;_e.setup(V,q,Te,W,Se);let Ct,St=xe;if(Se!==null&&(Ct=P.get(Se),St=Ve,St.setIndex(Ct)),V.isMesh)q.wireframe===!0?(ye.setLineWidth(q.wireframeLinewidth*$e()),St.setMode(I.LINES)):St.setMode(I.TRIANGLES);else if(V.isLine){let Oe=q.linewidth;Oe===void 0&&(Oe=1),ye.setLineWidth(Oe*$e()),V.isLineSegments?St.setMode(I.LINES):V.isLineLoop?St.setMode(I.LINE_LOOP):St.setMode(I.LINE_STRIP)}else V.isPoints?St.setMode(I.POINTS):V.isSprite&&St.setMode(I.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Wr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(fe.get("WEBGL_multi_draw"))St.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Oe=V._multiDrawStarts,Ft=V._multiDrawCounts,ct=V._multiDrawCount,ci=Se?P.get(Se).bytesPerElement:1,Ao=pe.get(q).currentProgram.getUniforms();for(let ui=0;ui<ct;ui++)Ao.setValue(I,"_gl_DrawID",ui),St.render(Oe[ui]/ci,Ft[ui])}else if(V.isInstancedMesh)St.renderInstances(it,Gt,V.count);else if(W.isInstancedBufferGeometry){let Oe=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ft=Math.min(W.instanceCount,Oe);St.renderInstances(it,Gt,Ft)}else St.render(it,Gt)};function Et(E,z,W){E.transparent===!0&&E.side===Wt&&E.forceSinglePass===!1?(E.side=Fn,E.needsUpdate=!0,fc(E,z,W),E.side=di,E.needsUpdate=!0,fc(E,z,W),E.side=Wt):fc(E,z,W)}this.compile=function(E,z,W=null){W===null&&(W=E),p=Ne.get(W),p.init(z),b.push(p),W.traverseVisible(function(V){V.isLight&&V.layers.test(z.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),E!==W&&E.traverseVisible(function(V){V.isLight&&V.layers.test(z.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();let q=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let oe=V.material;if(oe)if(Array.isArray(oe))for(let ve=0;ve<oe.length;ve++){let Te=oe[ve];Et(Te,W,V),q.add(Te)}else Et(oe,W,V),q.add(oe)}),p=b.pop(),q},this.compileAsync=function(E,z,W=null){let q=this.compile(E,z,W);return new Promise(V=>{function oe(){if(q.forEach(function(ve){pe.get(ve).currentProgram.isReady()&&q.delete(ve)}),q.size===0){V(E);return}setTimeout(oe,10)}fe.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let ft=null;function Ts(E){ft&&ft(E)}function ns(){Ir.stop()}function am(){Ir.start()}let Ir=new v0;Ir.setAnimationLoop(Ts),typeof self<"u"&&Ir.setContext(self),this.setAnimationLoop=function(E){ft=E,le.setAnimationLoop(E),E===null?Ir.stop():Ir.start()},le.addEventListener("sessionstart",ns),le.addEventListener("sessionend",am),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(z),z=le.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,z,R),p=Ne.get(E,b.length),p.init(z),b.push(p),J.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),ue.setFromProjectionMatrix(J,Xi,z.reversedDepth),ce=this.localClippingEnabled,Y=he.init(this.clippingPlanes,ce),m=j.get(E,w.length),m.init(),w.push(m),le.enabled===!0&&le.isPresenting===!0){let oe=y.xr.getDepthSensingMesh();oe!==null&&Dh(oe,z,-1/0,y.sortObjects)}Dh(E,z,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(Q,te),lt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,lt&&Pe.addToRenderList(m,E),this.info.render.frame++,Y===!0&&he.beginShadows();let W=p.state.shadowsArray;Ce.render(W,E,z),Y===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,V=m.transmissive;if(p.setupLights(),z.isArrayCamera){let oe=z.cameras;if(V.length>0)for(let ve=0,Te=oe.length;ve<Te;ve++){let Se=oe[ve];cm(q,V,E,Se)}lt&&Pe.render(E);for(let ve=0,Te=oe.length;ve<Te;ve++){let Se=oe[ve];lm(m,E,Se,Se.viewport)}}else V.length>0&&cm(q,V,E,z),lt&&Pe.render(E),lm(m,E,z);R!==null&&S===0&&(Ge.updateMultisampleRenderTarget(R),Ge.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(y,E,z),_e.resetDefaultState(),v=-1,x=null,b.pop(),b.length>0?(p=b[b.length-1],Y===!0&&he.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Dh(E,z,W,q){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ue.intersectsSprite(E)){q&&Me.setFromMatrixPosition(E.matrixWorld).applyMatrix4(J);let ve=H.update(E),Te=E.material;Te.visible&&m.push(E,ve,Te,W,Me.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ue.intersectsObject(E))){let ve=H.update(E),Te=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Me.copy(E.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Me.copy(ve.boundingSphere.center)),Me.applyMatrix4(E.matrixWorld).applyMatrix4(J)),Array.isArray(Te)){let Se=ve.groups;for(let Be=0,He=Se.length;Be<He;Be++){let Ue=Se[Be],it=Te[Ue.materialIndex];it&&it.visible&&m.push(E,ve,it,W,Me.z,Ue)}}else Te.visible&&m.push(E,ve,Te,W,Me.z,null)}}let oe=E.children;for(let ve=0,Te=oe.length;ve<Te;ve++)Dh(oe[ve],z,W,q)}function lm(E,z,W,q){let V=E.opaque,oe=E.transmissive,ve=E.transparent;p.setupLightsView(W),Y===!0&&he.setGlobalState(y.clippingPlanes,W),q&&ye.viewport(C.copy(q)),V.length>0&&hc(V,z,W),oe.length>0&&hc(oe,z,W),ve.length>0&&hc(ve,z,W),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function cm(E,z,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new An(1,1,{generateMipmaps:!0,type:fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float")?sa:ji,minFilter:Zi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let oe=p.state.transmissionRenderTarget[q.id],ve=q.viewport||C;oe.setSize(ve.z*y.transmissionResolutionScale,ve.w*y.transmissionResolutionScale);let Te=y.getRenderTarget(),Se=y.getActiveCubeFace(),Be=y.getActiveMipmapLevel();y.setRenderTarget(oe),y.getClearColor(O),G=y.getClearAlpha(),G<1&&y.setClearColor(16777215,.5),y.clear(),lt&&Pe.render(W);let He=y.toneMapping;y.toneMapping=Bs;let Ue=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),Y===!0&&he.setGlobalState(y.clippingPlanes,q),hc(E,W,q),Ge.updateMultisampleRenderTarget(oe),Ge.updateRenderTargetMipmap(oe),fe.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let yt=0,Gt=z.length;yt<Gt;yt++){let Ct=z[yt],St=Ct.object,Oe=Ct.geometry,Ft=Ct.material,ct=Ct.group;if(Ft.side===Wt&&St.layers.test(q.layers)){let ci=Ft.side;Ft.side=Fn,Ft.needsUpdate=!0,um(St,W,q,Oe,Ft,ct),Ft.side=ci,Ft.needsUpdate=!0,it=!0}}it===!0&&(Ge.updateMultisampleRenderTarget(oe),Ge.updateRenderTargetMipmap(oe))}y.setRenderTarget(Te,Se,Be),y.setClearColor(O,G),Ue!==void 0&&(q.viewport=Ue),y.toneMapping=He}function hc(E,z,W){let q=z.isScene===!0?z.overrideMaterial:null;for(let V=0,oe=E.length;V<oe;V++){let ve=E[V],Te=ve.object,Se=ve.geometry,Be=ve.group,He=ve.material;He.allowOverride===!0&&q!==null&&(He=q),Te.layers.test(W.layers)&&um(Te,z,W,Se,He,Be)}}function um(E,z,W,q,V,oe){E.onBeforeRender(y,z,W,q,V,oe),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(y,z,W,q,E,oe),V.transparent===!0&&V.side===Wt&&V.forceSinglePass===!1?(V.side=Fn,V.needsUpdate=!0,y.renderBufferDirect(W,z,q,V,E,oe),V.side=di,V.needsUpdate=!0,y.renderBufferDirect(W,z,q,V,E,oe),V.side=Wt):y.renderBufferDirect(W,z,q,V,E,oe),E.onAfterRender(y,z,W,q,V,oe)}function fc(E,z,W){z.isScene!==!0&&(z=Ie);let q=pe.get(E),V=p.state.lights,oe=p.state.shadowsArray,ve=V.state.version,Te=K.getParameters(E,V.state,oe,z,W),Se=K.getProgramCacheKey(Te),Be=q.programs;q.environment=E.isMeshStandardMaterial?z.environment:null,q.fog=z.fog,q.envMap=(E.isMeshStandardMaterial?Rt:At).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Be===void 0&&(E.addEventListener("dispose",$),Be=new Map,q.programs=Be);let He=Be.get(Se);if(He!==void 0){if(q.currentProgram===He&&q.lightsStateVersion===ve)return fm(E,Te),He}else Te.uniforms=K.getUniforms(E),E.onBeforeCompile(Te,y),He=K.acquireProgram(Te,Se),Be.set(Se,He),q.uniforms=Te.uniforms;let Ue=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ue.clippingPlanes=he.uniform),fm(E,Te),q.needsLights=Wv(E),q.lightsStateVersion=ve,q.needsLights&&(Ue.ambientLightColor.value=V.state.ambient,Ue.lightProbe.value=V.state.probe,Ue.directionalLights.value=V.state.directional,Ue.directionalLightShadows.value=V.state.directionalShadow,Ue.spotLights.value=V.state.spot,Ue.spotLightShadows.value=V.state.spotShadow,Ue.rectAreaLights.value=V.state.rectArea,Ue.ltc_1.value=V.state.rectAreaLTC1,Ue.ltc_2.value=V.state.rectAreaLTC2,Ue.pointLights.value=V.state.point,Ue.pointLightShadows.value=V.state.pointShadow,Ue.hemisphereLights.value=V.state.hemi,Ue.directionalShadowMap.value=V.state.directionalShadowMap,Ue.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ue.spotShadowMap.value=V.state.spotShadowMap,Ue.spotLightMatrix.value=V.state.spotLightMatrix,Ue.spotLightMap.value=V.state.spotLightMap,Ue.pointShadowMap.value=V.state.pointShadowMap,Ue.pointShadowMatrix.value=V.state.pointShadowMatrix),q.currentProgram=He,q.uniformsList=null,He}function hm(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=ua.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function fm(E,z){let W=pe.get(E);W.outputColorSpace=z.outputColorSpace,W.batching=z.batching,W.batchingColor=z.batchingColor,W.instancing=z.instancing,W.instancingColor=z.instancingColor,W.instancingMorph=z.instancingMorph,W.skinning=z.skinning,W.morphTargets=z.morphTargets,W.morphNormals=z.morphNormals,W.morphColors=z.morphColors,W.morphTargetsCount=z.morphTargetsCount,W.numClippingPlanes=z.numClippingPlanes,W.numIntersection=z.numClipIntersection,W.vertexAlphas=z.vertexAlphas,W.vertexTangents=z.vertexTangents,W.toneMapping=z.toneMapping}function Hv(E,z,W,q,V){z.isScene!==!0&&(z=Ie),Ge.resetTextureUnits();let oe=z.fog,ve=q.isMeshStandardMaterial?z.environment:null,Te=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:gn,Se=(q.isMeshStandardMaterial?Rt:At).get(q.envMap||ve),Be=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,He=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ue=!!W.morphAttributes.position,it=!!W.morphAttributes.normal,yt=!!W.morphAttributes.color,Gt=Bs;q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Gt=y.toneMapping);let Ct=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,St=Ct!==void 0?Ct.length:0,Oe=pe.get(q),Ft=p.state.lights;if(Y===!0&&(ce===!0||E!==x)){let Pn=E===x&&q.id===v;he.setState(q,E,Pn)}let ct=!1;q.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==Ft.state.version||Oe.outputColorSpace!==Te||V.isBatchedMesh&&Oe.batching===!1||!V.isBatchedMesh&&Oe.batching===!0||V.isBatchedMesh&&Oe.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Oe.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Oe.instancing===!1||!V.isInstancedMesh&&Oe.instancing===!0||V.isSkinnedMesh&&Oe.skinning===!1||!V.isSkinnedMesh&&Oe.skinning===!0||V.isInstancedMesh&&Oe.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Oe.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Oe.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Oe.instancingMorph===!1&&V.morphTexture!==null||Oe.envMap!==Se||q.fog===!0&&Oe.fog!==oe||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==he.numPlanes||Oe.numIntersection!==he.numIntersection)||Oe.vertexAlphas!==Be||Oe.vertexTangents!==He||Oe.morphTargets!==Ue||Oe.morphNormals!==it||Oe.morphColors!==yt||Oe.toneMapping!==Gt||Oe.morphTargetsCount!==St)&&(ct=!0):(ct=!0,Oe.__version=q.version);let ci=Oe.currentProgram;ct===!0&&(ci=fc(q,z,V));let Ao=!1,ui=!1,Ha=!1,Ot=ci.getUniforms(),wi=Oe.uniforms;if(ye.useProgram(ci.program)&&(Ao=!0,ui=!0,Ha=!0),q.id!==v&&(v=q.id,ui=!0),Ao||x!==E){ye.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ot.setValue(I,"projectionMatrix",E.projectionMatrix),Ot.setValue(I,"viewMatrix",E.matrixWorldInverse);let Wn=Ot.map.cameraPosition;Wn!==void 0&&Wn.setValue(I,ie.setFromMatrixPosition(E.matrixWorld)),ke.logarithmicDepthBuffer&&Ot.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ot.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),x!==E&&(x=E,ui=!0,Ha=!0)}if(V.isSkinnedMesh){Ot.setOptional(I,V,"bindMatrix"),Ot.setOptional(I,V,"bindMatrixInverse");let Pn=V.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),Ot.setValue(I,"boneTexture",Pn.boneTexture,Ge))}V.isBatchedMesh&&(Ot.setOptional(I,V,"batchingTexture"),Ot.setValue(I,"batchingTexture",V._matricesTexture,Ge),Ot.setOptional(I,V,"batchingIdTexture"),Ot.setValue(I,"batchingIdTexture",V._indirectTexture,Ge),Ot.setOptional(I,V,"batchingColorTexture"),V._colorsTexture!==null&&Ot.setValue(I,"batchingColorTexture",V._colorsTexture,Ge));let Ti=W.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&ae.update(V,W,ci),(ui||Oe.receiveShadow!==V.receiveShadow)&&(Oe.receiveShadow=V.receiveShadow,Ot.setValue(I,"receiveShadow",V.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(wi.envMap.value=Se,wi.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&z.environment!==null&&(wi.envMapIntensity.value=z.environmentIntensity),ui&&(Ot.setValue(I,"toneMappingExposure",y.toneMappingExposure),Oe.needsLights&&Gv(wi,Ha),oe&&q.fog===!0&&ee.refreshFogUniforms(wi,oe),ee.refreshMaterialUniforms(wi,q,B,X,p.state.transmissionRenderTarget[E.id]),ua.upload(I,hm(Oe),wi,Ge)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ua.upload(I,hm(Oe),wi,Ge),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ot.setValue(I,"center",V.center),Ot.setValue(I,"modelViewMatrix",V.modelViewMatrix),Ot.setValue(I,"normalMatrix",V.normalMatrix),Ot.setValue(I,"modelMatrix",V.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Pn=q.uniformsGroups;for(let Wn=0,Nh=Pn.length;Wn<Nh;Wn++){let Pr=Pn[Wn];Ze.update(Pr,ci),Ze.bind(Pr,ci)}}return ci}function Gv(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function Wv(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,z,W){let q=pe.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),pe.get(E.texture).__webglTexture=z,pe.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:W,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let W=pe.get(E);W.__webglFramebuffer=z,W.__useDefaultFramebuffer=z===void 0};let Xv=I.createFramebuffer();this.setRenderTarget=function(E,z=0,W=0){R=E,A=z,S=W;let q=!0,V=null,oe=!1,ve=!1;if(E){let Se=pe.get(E);if(Se.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(I.FRAMEBUFFER,null),q=!1;else if(Se.__webglFramebuffer===void 0)Ge.setupRenderTarget(E);else if(Se.__hasExternalTextures)Ge.rebindTextures(E,pe.get(E.texture).__webglTexture,pe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ue=E.depthTexture;if(Se.__boundDepthTexture!==Ue){if(Ue!==null&&pe.has(Ue)&&(E.width!==Ue.image.width||E.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(E)}}let Be=E.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(ve=!0);let He=pe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(He[z])?V=He[z][W]:V=He[z],oe=!0):E.samples>0&&Ge.useMultisampledRTT(E)===!1?V=pe.get(E).__webglMultisampledFramebuffer:Array.isArray(He)?V=He[W]:V=He,C.copy(E.viewport),D.copy(E.scissor),N=E.scissorTest}else C.copy(ge).multiplyScalar(B).floor(),D.copy(Re).multiplyScalar(B).floor(),N=Ye;if(W!==0&&(V=Xv),ye.bindFramebuffer(I.FRAMEBUFFER,V)&&q&&ye.drawBuffers(E,V),ye.viewport(C),ye.scissor(D),ye.setScissorTest(N),oe){let Se=pe.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+z,Se.__webglTexture,W)}else if(ve){let Se=z;for(let Be=0;Be<E.textures.length;Be++){let He=pe.get(E.textures[Be]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Be,He.__webglTexture,W,Se)}}else if(E!==null&&W!==0){let Se=pe.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Se.__webglTexture,W)}v=-1},this.readRenderTargetPixels=function(E,z,W,q,V,oe,ve,Te=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=pe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ve!==void 0&&(Se=Se[ve]),Se){ye.bindFramebuffer(I.FRAMEBUFFER,Se);try{let Be=E.textures[Te],He=Be.format,Ue=Be.type;if(!ke.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ke.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-q&&W>=0&&W<=E.height-V&&(E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Te),I.readPixels(z,W,q,V,Le.convert(He),Le.convert(Ue),oe))}finally{let Be=R!==null?pe.get(R).__webglFramebuffer:null;ye.bindFramebuffer(I.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(E,z,W,q,V,oe,ve,Te=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=pe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ve!==void 0&&(Se=Se[ve]),Se)if(z>=0&&z<=E.width-q&&W>=0&&W<=E.height-V){ye.bindFramebuffer(I.FRAMEBUFFER,Se);let Be=E.textures[Te],He=Be.format,Ue=Be.type;if(!ke.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ke.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,it),I.bufferData(I.PIXEL_PACK_BUFFER,oe.byteLength,I.STREAM_READ),E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Te),I.readPixels(z,W,q,V,Le.convert(He),Le.convert(Ue),0);let yt=R!==null?pe.get(R).__webglFramebuffer:null;ye.bindFramebuffer(I.FRAMEBUFFER,yt);let Gt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Wg(I,Gt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,it),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,oe),I.deleteBuffer(it),I.deleteSync(Gt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,W=0){let q=Math.pow(2,-W),V=Math.floor(E.image.width*q),oe=Math.floor(E.image.height*q),ve=z!==null?z.x:0,Te=z!==null?z.y:0;Ge.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,ve,Te,V,oe),ye.unbindTexture()};let qv=I.createFramebuffer(),Yv=I.createFramebuffer();this.copyTextureToTexture=function(E,z,W=null,q=null,V=0,oe=null){oe===null&&(V!==0?(Wr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=V,V=0):oe=0);let ve,Te,Se,Be,He,Ue,it,yt,Gt,Ct=E.isCompressedTexture?E.mipmaps[oe]:E.image;if(W!==null)ve=W.max.x-W.min.x,Te=W.max.y-W.min.y,Se=W.isBox3?W.max.z-W.min.z:1,Be=W.min.x,He=W.min.y,Ue=W.isBox3?W.min.z:0;else{let Ti=Math.pow(2,-V);ve=Math.floor(Ct.width*Ti),Te=Math.floor(Ct.height*Ti),E.isDataArrayTexture?Se=Ct.depth:E.isData3DTexture?Se=Math.floor(Ct.depth*Ti):Se=1,Be=0,He=0,Ue=0}q!==null?(it=q.x,yt=q.y,Gt=q.z):(it=0,yt=0,Gt=0);let St=Le.convert(z.format),Oe=Le.convert(z.type),Ft;z.isData3DTexture?(Ge.setTexture3D(z,0),Ft=I.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Ge.setTexture2DArray(z,0),Ft=I.TEXTURE_2D_ARRAY):(Ge.setTexture2D(z,0),Ft=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,z.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,z.unpackAlignment);let ct=I.getParameter(I.UNPACK_ROW_LENGTH),ci=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ao=I.getParameter(I.UNPACK_SKIP_PIXELS),ui=I.getParameter(I.UNPACK_SKIP_ROWS),Ha=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ct.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ct.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Be),I.pixelStorei(I.UNPACK_SKIP_ROWS,He),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ue);let Ot=E.isDataArrayTexture||E.isData3DTexture,wi=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let Ti=pe.get(E),Pn=pe.get(z),Wn=pe.get(Ti.__renderTarget),Nh=pe.get(Pn.__renderTarget);ye.bindFramebuffer(I.READ_FRAMEBUFFER,Wn.__webglFramebuffer),ye.bindFramebuffer(I.DRAW_FRAMEBUFFER,Nh.__webglFramebuffer);for(let Pr=0;Pr<Se;Pr++)Ot&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,pe.get(E).__webglTexture,V,Ue+Pr),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,pe.get(z).__webglTexture,oe,Gt+Pr)),I.blitFramebuffer(Be,He,ve,Te,it,yt,ve,Te,I.DEPTH_BUFFER_BIT,I.NEAREST);ye.bindFramebuffer(I.READ_FRAMEBUFFER,null),ye.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||pe.has(E)){let Ti=pe.get(E),Pn=pe.get(z);ye.bindFramebuffer(I.READ_FRAMEBUFFER,qv),ye.bindFramebuffer(I.DRAW_FRAMEBUFFER,Yv);for(let Wn=0;Wn<Se;Wn++)Ot?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ti.__webglTexture,V,Ue+Wn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ti.__webglTexture,V),wi?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Pn.__webglTexture,oe,Gt+Wn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Pn.__webglTexture,oe),V!==0?I.blitFramebuffer(Be,He,ve,Te,it,yt,ve,Te,I.COLOR_BUFFER_BIT,I.NEAREST):wi?I.copyTexSubImage3D(Ft,oe,it,yt,Gt+Wn,Be,He,ve,Te):I.copyTexSubImage2D(Ft,oe,it,yt,Be,He,ve,Te);ye.bindFramebuffer(I.READ_FRAMEBUFFER,null),ye.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else wi?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(Ft,oe,it,yt,Gt,ve,Te,Se,St,Oe,Ct.data):z.isCompressedArrayTexture?I.compressedTexSubImage3D(Ft,oe,it,yt,Gt,ve,Te,Se,St,Ct.data):I.texSubImage3D(Ft,oe,it,yt,Gt,ve,Te,Se,St,Oe,Ct):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,oe,it,yt,ve,Te,St,Oe,Ct.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,oe,it,yt,Ct.width,Ct.height,St,Ct.data):I.texSubImage2D(I.TEXTURE_2D,oe,it,yt,ve,Te,St,Oe,Ct);I.pixelStorei(I.UNPACK_ROW_LENGTH,ct),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ci),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ao),I.pixelStorei(I.UNPACK_SKIP_ROWS,ui),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ha),oe===0&&z.generateMipmaps&&I.generateMipmap(Ft),ye.unbindTexture()},this.copyTextureToTexture3D=function(E,z,W=null,q=null,V=0){return Wr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,z,W,q,V)},this.initRenderTarget=function(E){pe.get(E).__webglFramebuffer===void 0&&Ge.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ge.setTextureCube(E,0):E.isData3DTexture?Ge.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ge.setTexture2DArray(E,0):Ge.setTexture2D(E,0),ye.unbindTexture()},this.resetState=function(){A=0,S=0,R=null,ye.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};function wS(s){let e=s.geometry,{position:t,skinIndex:n,skinWeight:i}=e.attributes,r=e.morphAttributes.position||[];if(!n||!i||!e.index||r.length&&!e.morphTargetsRelative)return null;let o=new Map,a=[],l=new Uint32Array(t.count),c=new Float64Array(3),u=new Float64Array(3);for(let h=0;h<t.count;h++){let f=t.getX(h),d=t.getY(h),_=t.getZ(h),g=Math.floor(f*32)+Math.floor(d*32)*256+Math.floor(_*32)*65536,m=o.get(g);m||(m={id:a.length,bounds:[],bones:new Map},a.push(m),o.set(g,m)),l[h]=m.id,c[0]=u[0]=f,c[1]=u[1]=d,c[2]=u[2]=_;for(let w of r)for(let b=0;b<3;b++){let y=w.getComponent(h,b);y<0?c[b]+=y:u[b]+=y}let p=0;for(let w=0;w<4;w++){let b=i.getComponent(h,w);if(b<0)return null;if(!b)continue;p+=b;let y=n.getComponent(h,w),M=m.bones.get(y);M||(M=[y,1/0,1/0,1/0,-1/0,-1/0,-1/0],m.bones.set(y,M),m.bounds.push(M));for(let A=0;A<3;A++)M[A+1]=Math.min(M[A+1],c[A]),M[A+4]=Math.max(M[A+4],u[A])}if(Math.abs(p-1)>1e-5)return null}for(let h of a){h.bones=null;for(let f of h.bounds)for(let d=1;d<=3;d++){let _=.5*(f[d]+f[d+3]);f[d+3]-=_,f[d]=_}}return{cells:a,address:l,flags:new Uint8Array(a.length),indices:new WeakMap,generation:0,matrices:s.skeleton.bones.map(()=>new De)}}function TS(s,e,t,n){let i=s[0]*e[1]+s[4]*e[2]+s[8]*e[3]+s[12],r=s[1]*e[1]+s[5]*e[2]+s[9]*e[3]+s[13],o=Math.abs(s[0])*e[4]+Math.abs(s[4])*e[5]+Math.abs(s[8])*e[6],a=Math.abs(s[1])*e[4]+Math.abs(s[5])*e[5]+Math.abs(s[9])*e[6];return(i-o>t?1:i+o<-t?2:0)|(r-a>n?4:r+a<-n?8:0)}function S0(s){let e=new WeakMap,t=[],n=new De,i=new De;function r(a,l,c){if(a.right-a.left>=5.8&&a.top-a.bottom>=5.3)return 0;i.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse);let u=1.0001+4/l,h=1.0001+4/c,f=0;for(let d of s){if(!d.visible||d.morphTargetInfluences?.some(D=>D<0||D>1))continue;let _=d.geometry,g=_.index;e.has(d)||e.set(d,wS(d));let m=e.get(d);if(!m)continue;let{cells:p,flags:w,matrices:b,address:y,indices:M}=m,A=d.skeleton;n.multiplyMatrices(i,d.matrixWorld).multiply(d.bindMatrixInverse);for(let D=0;D<b.length;D++)b[D].multiplyMatrices(n,A.bones[D].matrixWorld).multiply(A.boneInverses[D]).multiply(d.bindMatrix);let S=!1,R=15,v=0;for(let D=0;D<p.length;D++){let N=15;for(let O of p[D].bounds)if(N&=TS(b[O[0]].elements,O,u,h),!N)break;w[D]!==N&&(w[D]=N,S=!0),R&=N,v|=N}if(S&&m.generation++,!v)continue;let x=0,C=g;if(!R){M.has(g)||M.set(g,{buffer:new ut(new g.array.constructor(g.count),1).setUsage(Dl),generation:-1});let D=M.get(g);if(C=D.buffer,D.generation!==m.generation){let N=g.array,O=C.array;for(let G=0;G<N.length;G+=3){let k=N[G],X=N[G+1],B=N[G+2];w[y[k]]&w[y[X]]&w[y[B]]||(O[x++]=k,O[x++]=X,O[x++]=B)}D.count=x,D.generation=m.generation,C.clearUpdateRanges(),x&&C.addUpdateRange(0,x),C.needsUpdate=!0}else x=D.count}x!==g.count&&(f+=(g.count-x)/3,t.push([_,g,_.drawRange.start,_.drawRange.count]),_.setIndex(C),_.setDrawRange(0,x))}return f}function o(){for(let[a,l,c,u]of t)a.setIndex(l),a.setDrawRange(c,u);t.length=0}return{apply:r,restore:o}}function w0({t:s,icon:e,enter:t,leave:n,audible:i}){let r=R=>document.getElementById(R),o=r("verticalPoster"),a=r("verticalSrc"),l=r("vertical"),c=r("verticalPlayer"),u=r("backToRoom"),h=r("verticalFail"),f=r("verticalPlay"),d=r("verticalRetry"),_=null,g=!1,m=0,p=()=>s("\u0412\u0438\u0434\u0435\u043E \u0434\u043B\u044F \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430","Portrait film"),w=(Number(a.dataset.bytes)/1e6).toFixed(1),b=()=>s("\u041C\u0438\u043D\u0443\u0442\u0430 \u0432 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439","A minute in the studio");function y(){if(a.dataset.src)return a.dataset.src;if(_)return _;let R=a.textContent,v=[];for(let x=0;x<R.length;x+=65536){let C=R.slice(x,x+65536);v.push(Uint8Array.fromBase64?Uint8Array.fromBase64(C):Uint8Array.from(atob(C),D=>D.charCodeAt(0)))}return _=URL.createObjectURL(new Blob(v,{type:"video/mp4"})),a.textContent="",_}function M(){l.open&&(h.hidden=!1,f.hidden=!0,c.hidden=!0)}function A(){let R=++m;f.hidden=!0,o.hidden=!0,h.hidden=!0,c.hidden=!1;try{c.src=y(),c.play().catch(v=>{if(!(!l.open||m!==R)){if(v.name==="NotAllowedError"){c.controls=!0;return}v.name!=="AbortError"&&M()}})}catch{M()}}function S(R){if(l.open)return;g=R;let v=g||i();t(g),u.innerHTML=e("cross")+s("\u0412 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0443\u044E","Open studio"),r("verticalTitle").textContent=b(),r("verticalMessage").textContent=s("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0444\u0438\u043B\u044C\u043C.","The film could not be loaded."),d.textContent=s("\u041F\u043E\u043F\u0440\u043E\u0431\u043E\u0432\u0430\u0442\u044C \u0435\u0449\u0451 \u0440\u0430\u0437","Try again"),c.setAttribute("aria-label",b()),c.muted=!v,f.innerHTML=e("play")+s("\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0441\u043E \u0437\u0432\u0443\u043A\u043E\u043C","Play with sound"),o.hidden=!g,g&&(o.src=a.dataset.poster),h.hidden=!0,f.hidden=!g,c.hidden=g,l.showModal(),g?f.focus():A()}return c.onerror=M,d.onclick=f.onclick=A,u.onclick=()=>l.close(),l.addEventListener("close",()=>{m++,o.hidden=!0,c.pause(),c.removeAttribute("src"),c.load(),n(g)}),document.addEventListener("visibilitychange",()=>{document.hidden&&l.open&&c.pause()}),{get open(){return l.open},route:()=>S(!0),button(R){let v=document.createElement("button");return v.id="playVertical",v.innerHTML=e("phone")+"<span>"+p()+"</span><small>"+s("1 \u043C\u0438\u043D \xB7 "+w.replace(".",",")+" \u041C\u0411","1 min \xB7 "+w+" MB")+"</small>",v.onclick=x=>{x.stopPropagation(),R.close(),S(!1)},v}}}var T0={wide:[1670,768,255.54333,654.72],mark:[182,498,293,555],smile:[305,592,371,610],velvet:[230,265,157,1114],hills:[395,1075,358,363],desk:[503,465,327,651],nightfall:[1670,768,255.54333,654.72]};var Ki={labels:["birds","garden","town","rain","snow","cricket","stylus","clock","score"],levels:[.82,.81,.62],scenes:[[.27945,.05625,.06825,0,0,0,.3016,.0408,.6438],[.04554,.2295,.2093,0,0,0,.3744,.051,.6327],[.06831,.09,.19019,0,0,.0725,.3328,.0918,.7548],[0,.04125,.1365,0,0,.1735,.2496,.1054,.666],[0,0,.07189,0,.06889,.1185,.1664,.1734,.43068],[0,0,.04095,.31891,.04731,0,.25168,.07684,.43068],[0,0,.0364,0,.27307,0,.22152,.1496,.45177]],keyFrames:[402,562,859,1106,1276]};function A0(s,e=()=>{}){let t,n,i,r,o=[],a=[],l={},c,u=!1,h=!1,f=!1,d=!0,_=!1,g=Ki.levels.slice(),m=-1,p=0,w=Ki.scenes[2],b=0,y=-10,M=0,A=0,S=!1,R=!1,v=!1,x=[],C=null,D=0,N=[...Ki.labels,"key","cat"],O=new Set,G=I=>document.getElementById(I),k=(I,be,fe=.033)=>{Math.abs((I.targetValue??-1)-be)<15e-5||(I.targetValue=be,I.gain.setTargetAtTime(be,t.currentTime,fe))};function X(I,be=0){let fe=t.createGain();return fe.gain.value=be,fe.connect(I),fe}function B(){if(n){k(n,f&&h&&!S&&!v?1.44:0,.024),o.forEach((I,be)=>k(I,g[be]*(be!==2||d?1:0),.046));for(let I=0;I<a.length;I++){let be=w[I];I===6&&(be*=p),I===8&&(be*=1-b*.28),I<6&&(be*=1+b*.36),k(a[I],be,I===6?.026:.086)}}}async function Q(){let I=G("samples").textContent.trim(),be=I?JSON.parse(I):null;async function fe(Ke){let pe;if(be){let At=be[Ke];pe=Uint8Array.fromBase64?Uint8Array.fromBase64(At):Uint8Array.from(atob(At),Rt=>Rt.charCodeAt(0))}else{let At=await fetch("./assets/amber28/"+Ke+".mp3");if(!At.ok)throw Error("Missing audio "+Ke);pe=new Uint8Array(await At.arrayBuffer())}let Ge=await t.decodeAudioData(pe.buffer);if(!Ge.length||Ge.numberOfChannels<1)throw Error("Invalid recording "+Ke);return[Ke,Ge]}let ke=[await fe("score")],ye=N.filter(Ke=>Ke!=="score");for(let Ke=0;Ke<ye.length;Ke+=2){let pe=await Promise.all(ye.slice(Ke,Ke+2).map(fe));ke.push(...pe)}l=Object.fromEntries(ke),a=Ki.labels.map((Ke,pe)=>X(o[pe<6?0:pe<8?1:2])),te(e()??0),G("samples").textContent="",h=!0}function te(I){for(let fe of x)fe.stop(),fe.disconnect();let be=t.currentTime+.018;D=be-I,x=Ki.labels.map((fe,ke)=>{let ye=t.createBufferSource();return ye.buffer=l[fe],ye.loop=!0,ye.connect(a[ke]),ye.start(be,I%ye.buffer.duration),ye})}function ge(I,be){if(v=be,I!==null&&(m=y=-10),!!h){for(let fe of O)fe.stop();I!==null?(C===null&&(C=Math.max(0,t.currentTime-D)),be||te(I)):C!==null&&(te(C),C=null),B()}}function Re(){t=new(window.AudioContext||window.webkitAudioContext),i=t.createDynamicsCompressor(),i.threshold.value=-5,i.knee.value=4,i.ratio.value=8,i.attack.value=.003,i.release.value=.15,r=t.createAnalyser(),r.fftSize=2048,i.connect(r),r.connect(t.destination),n=X(i),o=[X(n),X(n),X(n)]}let Ye;function ue(){clearTimeout(Ye),t&&(Ye=setTimeout(()=>{(!f||S)&&t.suspend().catch(()=>{})},190))}async function Y(I){if(f=I,u=!1,clearTimeout(Ye),!f){B(),ue(),s();return}try{t||Re(),h&&e()!==void 0&&!v&&te(e());let be=t.resume();c||(c=Q().catch(fe=>{throw c=null,fe})),s(),await Promise.all([be,c]),B()}catch(be){u=!0,f=!1,ue(),console.warn("Sound unavailable",be.message)}s()}function ce(I,be,fe=0){if(!h||!f||S||v||!g[1])return;let ke=t.createBufferSource(),ye=X(o[1],be);ke.buffer=l[I],ke.connect(ye),O.add(ke),ke.onended=()=>{O.delete(ke),ke.disconnect(),ye.disconnect()},ke.start(t.currentTime+fe),I==="key"?M++:A++}function J(I,be,fe){p=fe?be*be:0,fe&&m>=0&&I>m&&I-m<6&&Ki.keyFrames.some(ke=>ke>m&&ke<=I)&&ce("key",.21),m=I,B()}function ie(I){let[be,fe,ke,ye,Ke,,,pe]=I,Ge=Math.min(1,Math.max(0,Ke-.94*be-fe-.28*pe-.14*ye)),At=Math.max(0,1-Ge-be-fe-ke-ye-pe),Rt=[be,fe,Ge,At,ke,pe,ye];w=Ki.labels.map((P,T)=>Rt.reduce((H,K,ee)=>H+K*Ki.scenes[ee][T],0)),B()}function Me(){let I=0;if(r){let be=new Float32Array(r.fftSize);r.getFloatTimeDomainData(be);for(let fe of be)I=Math.max(I,Math.abs(fe))}return{...Ie(),tracks:a.length,buffers:Object.keys(l).length,peak:I,scene:w,pen:p,keys:M,cats:A,hidden:S,clock:t?.currentTime||0,context:t?.state||"off"}}function Ie(){return{on:f,ready:h,radio:d,levels:g.slice(),failed:u,busy:f&&!h}}async function lt(){!f||!g[2]?(d=!0,g[2]||(g[2]=Ki.levels[2]),await Y(!0)):(d=!d,B(),s())}function $e(){S=R||document.hidden,t&&(B(),S?ue():f&&(clearTimeout(Ye),t.resume().catch(()=>{f=!1,s()})))}return document.addEventListener("visibilitychange",$e),{external:I=>{R=I,$e()},sample:Me,pose:J,status:Ie,switchAir:ie,toggleRadio:lt,enable:Y,movie:ge,volume:(I,be)=>{g[I]=Math.min(1,Math.max(0,be)),I===2&&(d=be>0),B(),s()},focus:I=>{b=+I,B()},cat:()=>{h&&f&&t.currentTime-y>4.8&&(y=t.currentTime,ce("cat",.58,.44))},reset:()=>{g=Ki.levels.slice(),d=!0,B(),s()}}}var jn=[{name:"Morning",ru:"\u0423\u0442\u0440\u043E",en:"Morning",v:[1,0,0,0,.94,1,1,0,.51,.42,.45,.24,.17,.24]},{name:"Day",ru:"\u0414\u0435\u043D\u044C",en:"Day",v:[0,1,0,0,1,1,1,0,.37,.54,.57,.119,.23,.3]},{name:"Sunset",ru:"\u0417\u0430\u043A\u0430\u0442",en:"Sunset",v:[0,0,0,0,1,1,1,0,.243,.138,.182,.108,.058,.103]},{name:"Evening",ru:"\u0412\u0435\u0447\u0435\u0440",en:"Evening",v:[0,0,0,0,0,1,1,0,.131,.091,.205,.037,.038,.09]},{name:"Night",ru:"\u041D\u043E\u0447\u044C",en:"Night",v:[0,0,1,0,0,1,1,0,.061,.092,.199,.012,.019,.061]},{name:"Rain",ru:"\u0414\u043E\u0436\u0434\u044C",en:"Rain",v:[0,0,0,0,.28,1,1,1,.188,.273,.317,.049,.089,.13]},{name:"Snow",ru:"\u0421\u043D\u0435\u0433",en:"Snow",v:[0,0,0,1,.14,1,1,0,.31,.355,.5,.102,.126,.244]}];var CS=`
varying vec2 pane;
void main(){
 pane=position.xy;
 vec3 p=vec3(1074.884,391.,315.37)+vec3(pane.x*.70710678,pane.y,pane.x*.70710678);
 gl_Position=projectionMatrix*viewMatrix*vec4(p/270.,1.);
}`,IS=`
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
}`;function E0(s,e){let t=new Lt({vertexShader:CS,fragmentShader:IS+`
void main(){gl_FragColor=atmosphere();}`,uniforms:{seconds:s.clock,switches:s.switches,climate:s.climate},depthWrite:!1,transparent:!0,side:Wt,forceSinglePass:!0}),n=new bt(new mi(550,316),t);return n.name="Rain and snow behind the window",n.userData.airFX=!0,n.frustumCulled=!1,n.renderOrder=3,e.add(n),n}var pr=(s,e,t)=>Math.max(e,Math.min(s,t));function R0(s,e,t){let n=pr((s-e)/(t-e),0,1);return n*n*n*(n*(n*6-15)+10)}var Ci=(s,e,t,n,i)=>R0(s,e,t)-R0(s,n,i),Fl=Math.PI/180,Ul=(s=0,e=0,t=0)=>new gt().setFromEuler(new Nn(-e*Fl,s*Fl,t*Fl,"YXZ")),PS=[[53,63],[92,101],[122,135],[148,193],[233,244],[272,281],[299,308],[326,345],[359,367],[378,388],[413,566],[597,730],[766,776],[810,821],[839,847],[861,912],[953,966],[999,1009],[1031,1041],[1062,1073],[1088,1096],[1108,1160],[1192,1204],[1235,1248],[1274,1444]];function C0(s){for(let[e,t]of PS){let n=t-(t-e>30?3:2);if(s>n)continue;if(e===597&&s>599)return s<615?Math.min(s+3,615):Math.max(724,Math.min(s+2,726));let i={148:162,413:432,597:600,861:869,1108:1129,1274:1296}[e]??Math.round(.5*(e+t));return s<=i?i:Math.min(s+3,n)}return 1498}var LS=[[32,36],[152,156],[187,191],[267,271],[338,341],[421,425],[490,494],[534,537],[615,618],[685,689],[717,721],[803,807],[878,881],[959,963],[1035,1039],[1119,1123],[1189,1193],[1287,1290],[1356,1359],[1414,1418]];function DS(s){let e=C0(s);for(let[t,n]of LS)e>t-1&&e<n+1&&(e=C0(n+1));return e}var so=class{constructor(){this.visits=0,this.seek(0)}seek(e){this.frame=this.air=e,this.response=this.next=null,this.cat=-1,this.mark=null}get active(){return!!(this.response||this.next||this.cat>=0)}get state(){return{frame:this.frame,air:this.air,cat:this.cat,look:this.response,mark:this.mark}}tap(e,t,n=0,i=30){let r=t.slice();if(this.mark={id:e,pos:r,age:0},e==="E"){if(this.cat>=0)return;this.cat=0}let o=["E","F","A","D"].includes(e);if(!o&&e!=="I"&&!/^0[1-9]$|^1[0-5]$/.test(e))return;let a={id:e,pos:r,yaw:n,pitch:i,age:0,start:this.frame,goal:DS(this.frame),hello:e==="I"};if(a.wait=Math.max(.1,Math.min(2.55,(a.goal-a.start)/24+.045)),a.glance=o,a.repeat=a.hello&&this.visits%2===1,a.duration=a.glance?2.16:a.hello?a.repeat?2.95:3.52:2.66,a.end=a.wait+a.duration,this.response){let l=this.response;if(l.id===e&&l.age<l.wait+.72)return;if(l.age<=l.wait)this.response=null,this.next=null;else{this.next=a;return}}a.hello&&this.visits++,this.response=a}leave(){this.next=null,this.response&&this.response.age<=this.response.wait&&(this.response=null)}step(e,t){this.mark&&(this.mark.age+=e)>.74&&(this.mark=null),this.cat>=0&&(this.cat+=e)>4.95&&(this.cat=-1),(t||this.active)&&(this.air=(this.air+e*24)%1440);let n=this.response;if(!n){t&&(this.frame=(this.frame+e*24)%1440);return}n.age+=e;let i=Math.min(n.wait,.09),r=Math.min(n.age,n.wait),o=Math.max(0,r-n.wait+i),a=Math.min(1,(r-.5*o*o/i)/(n.wait-.5*i)),l=n.goal-n.start,c=Math.max(0,l-24*(n.wait-.5*i));if(this.frame=(n.start+l*a+(c>1e-6?c*(a*a*(3-2*a)-a):0))%1440,n.age>=n.end)if(this.response=null,this.next){let u=this.next;this.next=null,this.tap(u.id,u.pos,u.yaw,u.pitch)}else t&&(this.frame=(this.frame+24*(n.age-n.end))%1440)}},Ol=["Spine","Chest","Neck","Head","Jaw","BrowL","BrowR","EyeL","EyeR",...["L","R"].flatMap(s=>["Clavicle","UpperArm","Forearm","Hand"].map(e=>e+s))],NS=new gt(0,Math.SQRT1_2,Math.SQRT1_2,0);function eh(s){return[Math.atan2(s.x,s.z)/Fl,Math.atan2(s.y,Math.hypot(s.x,s.z))/Fl]}function td(s,e,t,n=e){s.p.sub(e).applyQuaternion(t).add(n),s.q.premultiply(t)}function I0(s,e,t){s.q.premultiply(new gt().setFromUnitVectors(e.normalize(),t.normalize()))}function US(s,e,t,n){let i=s["Clavicle"+e],r=s["UpperArm"+e],o=s["Forearm"+e],a=s["Hand"+e],l=r.p.clone(),c=o.p.clone(),u=c.clone().sub(l),h=a.p.clone().sub(c),f=u.length(),d=h.length();td(i,n,t),td(r,n,t),r.q.copy(s["orig"+e]);let _=a.p.clone().sub(r.p),g=_.length();_.normalize();let m=(f*f-d*d+g*g)/(2*g),p=Math.sqrt(Math.max(0,f*f-m*m)),w=c.clone().sub(r.p);w.addScaledVector(_,-w.dot(_)).normalize(),o.p.copy(r.p).addScaledVector(_,m).addScaledVector(w,p),I0(r,u,o.p.clone().sub(r.p)),I0(o,h,a.p.clone().sub(o.p))}function P0(s,e,t,n){if(!n)return;let i=n.age-n.wait,r=n.hello,o=n.duration??(r?3.52:2.66);if(i<=0||i>=o)return;let a=n.glance,l=n.repeat,c=n.id==="E",u=Ci(i,.012,.16,o-.81,o-.53),h=Ci(i,a?.13:.105,a?.77:.95,o-.66,o-.035),f=Ci(i,.215,a?.9:1.13,o-.63,o),d=Ci(i,a?.32:.56,a?.91:1.34,o-(a?.78:1.04),o-.2),_=r?Ci(i,l?1.02:1.38,l?1.29:1.73,l?1.36:1.81,l?1.78:2.25):c?.38*Ci(i,.77,1.05,1.08,1.45):0,g=Math.sin(i*2.15+.6),m=s.Head,p=s.Neck,w=s.Chest,b=m.q.clone(),y=new L(...n.pos),[M,A]=r?[n.yaw,n.pitch]:eh(y.clone().sub(m.p).add(new L(0,-29,0))),[S,R]=eh(new L(0,0,1).applyQuaternion(b)),v=pr(M,-118,82),x=pr(A,-42,32),C=a?c?.71:.55:1,D=S+pr((pr(v-(r?3.2:Math.sign(v-S)*7),-108,65)-S)*C,-60,115),N=R+(x-R-(r?5.3:Math.sign(x-R)*4))*C-(r?l?3.5:5.1:2.3)*_,O=pr((D-S)*.32+Math.max(0,D)*.26,-14,a?24:48);s.Spine.q.premultiply(Ul(O*.42*f));let k=Ul(O*f,f*((r?2.6:1.15)+.43*g),f*(l?-.85:1.16)),X=w.p.clone(),B=p.p.clone(),Q=m.p.clone();w.q.premultiply(k);for(let ie of["L","R"])s["orig"+ie]=s["UpperArm"+ie].q.clone(),US(s,ie,k,X);p.p.sub(X).applyQuaternion(k).add(X);let te=r?l?-3.2:4.15:c?-4.5:-1.55,ge=Ci(i,.44,1.18,o-.52,o-.03),Re=Ul((D-S)*.63*h,(N-R)*.46*h,ge*te*.35);p.q.premultiply(Re),m.p.sub(B).applyQuaternion(Re).add(p.p),m.q.slerp(Ul(D+.69*g,N+.55*Math.sin(i*2.7),te*ge-(l?-1:1)*1.9*_),h);let Ye=m.q.clone().multiply(b.clone().invert());for(let ie of["Jaw","BrowL","BrowR","EyeL","EyeR"])td(s[ie],Q,Ye,m.p);let[ue,Y]=eh(new L(0,0,1).applyQuaternion(m.q));for(let ie of[1,-1]){let Me=s[ie>0?"EyeL":"EyeR"],[Ie,lt]=r?[M,x]:eh(y.clone().sub(Me.p)),$e=Ci(i,1.02,1.1,1.42,1.53),I=pr(Ie-ue,-15,15)+ie*(r?4.3:5.15)+(l?-.87:.82)*$e,be=pr(lt-Y,-8,8)+.22*Math.sin(6.7*i);Me.q.slerp(m.q.clone().multiply(Ul(I,be)).multiply(NS),u),s[ie>0?"BrowL":"BrowR"].p.add(new L(0,(1.27+.32*ie)*Ci(i,.17,.69,1.01,1.83),0).applyQuaternion(m.q))}let ce=(l||a?0:Ci(i,.045,.128,.156,.294))+Ci(i,o-.816,o-.727,o-.691,o-.55),J=Ci(i,.02,.42,o-.54,o-.056);for(let ie=0;ie<2;ie++){let Me=(.078+.093*d+(ie?.012:0))*J,Ie=Me+(1-Me)*ce,lt=Math.max(J,ce);t[ie*2]+=(Math.min(2*Ie,2-2*Ie)-t[ie*2])*lt,t[ie*2+1]+=(Math.max(0,2*Ie-1)-t[ie*2+1])*lt,e[ie]+=((r?l?ie?.72:.87:ie?.87:.99:c?.54:a?.19:.36)-e[ie])*d}e[4]+=(.27*Math.sin(6*i)+.18*Math.sin(i*3))*h,e[5]=.5+.5*Math.sin(i*3.7)*f+(e[5]-.5)*(1-f)}var Kn=60,kl=30.625,nd=[[0,"wide",30,0,1650,1480,768,255.54333,654.72,1,1.065,"\u0417\u0430\u043A\u0430\u0442","Sunset"],[8,"mark",26,-38,262,167,508,293,562,1,1.092,"\u041F\u0435\u0440\u0432\u044B\u0435 \u0448\u0442\u0440\u0438\u0445\u0438","First strokes"],[16,"smile",14,-21,490,306,550,353,610,1,1.095,"\u0412\u0437\u0433\u043B\u044F\u0434","A glance"],[30,"velvet",18,-9,317,195,265,165,1114,1.083,1,"\u0412 \u043A\u0440\u0435\u0441\u043B\u0435","In the armchair"],[37,"hills",14,-29,736,460,1057,398,326,1,1.088,"\u0417\u0430 \u043E\u043A\u043D\u043E\u043C","The window"],[46.5,"desk",17,-14,646,404,468,309,651,1,1.036,"\u0417\u0430 \u0440\u0430\u0431\u043E\u0442\u043E\u0439","At work"],[54.5,"nightfall",30,0,1650,1480,768,255.54333,654.72,1.052,1,"\u0412\u0435\u0447\u0435\u0440","Evening"]],L0=s=>{let e=Math.min(1,Math.max(0,s));return e*e*e*(10+e*(6*e-15))};function id(s,e=!1){let t=nd.findLastIndex(y=>y[0]<=s),[n,i,r,o,a,l,c,u,h,f,d,_,g]=nd[t],m=nd[t+1]?.[0]??Kn,p=L0((s-n)/(m-n)),w=e?1:f+(d-f)*p,b=u-62/.96;return{index:t,key:i,ru:_,en:g,zoom:w,weight:L0((s-33.5)/11.5),pan:!e&&p>0&&p<1,camera:{x:c,y:512-b*.96+h*.28,z:b*.28+h*.96,w:a,h:l,a:r,yaw:o,zoom:w}}}function D0(){let s=new so,e=[];for(let t=0;t<=Kn*24;t++)t&&s.step(1/24,!0),t===411&&s.tap("I",[598,354,622],-21,14),t===kl*24&&s.tap("E",[299,175,1140],-21,14),e.push({frame:s.frame,air:s.air,cat:s.cat,response:s.response?{...s.response}:null});return t=>{let n=Math.max(0,Math.min(Kn,t))*24,i=Math.floor(n),r=e[i],o=new so;return Object.assign(o,r),r.response&&(o.response={...r.response}),n!==i&&o.step((n-i)/24,!0),o}}var N0=[20,32,38,43,61,64,65,93,94],U0=`
uniform float seconds,catAge,drawingSeconds;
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
// The four cutout legs use separate shoulder/hip pivots. A brief exposure on
// twos makes the replay on the monitor distinct from the 24 fps animator.
vec3 preview(vec3 p,float part,int k,float t){
 bool animal=(part==61.&&k>=3740&&k<4209)||(part==64.&&k>=864)||part==65.;
 bool playhead=part==61.&&k>=1367&&k<1394;
 if(!animal&&!playhead)return p;
 float watch=phrase(t,6.4,6.57,7.42,7.65)+phrase(t,17.64,17.97,21.9,22.28)+phrase(t,25.9,26.24,29.03,29.47)+phrase(t,36.47,36.69,37.27,37.54)+phrase(t,46.6,46.84,47.08,47.36)+phrase(t,53.74,54.18,58.,58.5);
 float local=t<10.?t-6.46:t<24.?t-17.84:t<32.?t-26.11:t<41.?t-36.56:t<51.?t-46.69:t-53.92;
 float frame=floor(local*12.+.0002);
 float a=frame*.62831853;
 float progress=fract(frame/10.);
 float work=sin(3.14159265*clamp((t-.18)/2.,0.,1.))+phrase(t,8.08,9.62,11.31,13.57)+.83*phrase(t,23.61,24.8,25.6,26.12)+phrase(t,30.41,31.9,33.5,35.88)+.79*phrase(t,38.23,40.,43.1,44.88)+phrase(t,48.5,49.7,51.25,53.2);
 if(playhead){
  p.x=mix(p.x-28.*work,-79.2+158.4*progress,watch);
  return p;
 }
 vec2 q=p.xy;
 float farH=.5+.49*sin(a-1.6);
 float nearH=.5+.49*sin(a-.61);
 float farF=.5+.49*sin(a-2.32);
 float nearF=.5+.49*sin(a-1.1);
 if(part==61.){
   if(k<3776)q=pivot(q,vec2(-17.,93.),1.21*farH*watch+.17*work);
   else if(k<3812)q=pivot(q,vec2(28.,97.),-1.51*farF*watch-.23*work);
   else if((k>=3830&&k<3902)||(k>=4004&&k<4088)){
    float end=smoothstep(18.,74.,-q.x);
    q.y+=end*(10.2*sin(a+.9+end*.96)*watch-6.6*work);
    q.x+=end*watch*(4.-3.*cos(a+.56));
   }else if(k>=3902&&k<3950)q=pivot(q,vec2(31.,96.),-1.84*nearF*watch-.18*work);
   else if(k>=3950&&k<4004)q=pivot(q,vec2(-11.,95.),1.55*nearH*watch+.23*work);
 }
 bool face=part==65.||(part==64.&&k>=922)||(part==61.&&((k>=3812&&k<3830)||k>=4088));
 if(face)q=pivot(q,vec2(28.,104.),watch*.108*sin(a+1.3)-.033*work);
 float compress=.5-.5*cos(a);
 q.x*=(1.-.078*watch*compress);
 q=pivot(q,vec2(0.,100.),-.054*sin(a)*watch);
 q=vec2(0.,103.)+(q-vec2(0.,103.))*(.973-.107*watch);
 q+=vec2(4.7*sin(a+.24),3.7*cos(a)+2.)*watch+vec2(-1.,1.)*work;
 p.z-=.176327*(q.y-p.y);p.xy=q;
 return p;
}
vec3 perform(vec3 p,float part,int k){
 float t=seconds,u=t*.10471975512;
 if(part==93.||part==94.)return nap(p,part,k,t,u);
 if(part==61.||part==64.||part==65.)return preview(p,part,k,drawingSeconds);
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
}`,th=`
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
 rgb+=veil*glint*(vec3(.113,.066,.029)*sky-.045*(1.-sky)*vec3(.73,.67,.91));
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
`,F0=`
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
}`,O0=`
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
}`;function k0(s,e){let t=[];for(let o=0;o<166;o++)for(let[a,l]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])t.push(a,l,o);let n=new Un;n.setAttribute("position",new Dn(t,3));let i=new Lt({vertexShader:F0,fragmentShader:O0+`
void main(){gl_FragColor=mist(switches.x);}`,uniforms:{seconds:s.clock,switches:s.switches,teacup:{value:1}},transparent:!0,depthWrite:!1,side:Wt,forceSinglePass:!0}),r=new bt(n,i);return r.name="Dust in the light and tea steam",r.userData.airFX=!0,r.frustumCulled=!1,r.renderOrder=10,e.add(r),r}function B0(s,e,t,n,i,r,o,a){let l=i.filter(g=>g.material?.uniforms?.tablet?.value===1),c=new An(r,o,{samples:4,depthTexture:new Ds(r,o,Ei)}),u=new An(r,o),h=new bt(new mi(2,2),new Lt({uniforms:{z:{value:c.depthTexture}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform highp sampler2D z; void main(){float v=texelFetch(z,ivec2(gl_FragCoord.xy),0).r;uint n=uint(v*16777215.);gl_FragColor=vec4(float(n&255u),float((n>>8)&255u),float((n>>16)&255u),255.)/255.;}"}));h.frustumCulled=!1;let f=new Uint8Array(r*o*4),d=g=>{s.readRenderTargetPixels(g,0,0,r,o,f);let m="";for(let p=0;p<f.length;p+=32768)m+=String.fromCharCode(...f.subarray(p,p+32768));return btoa(m)},_=[];e.traverse(g=>{g.visible&&(g.userData.airFX||[20,32,38,43,61,64,65,93,94].includes(g.material?.uniforms?.part?.value))&&_.push(g)});for(let g of _)g.visible=!1;l[0].material.uniforms.baking.value=1,n.hero.visible=!1;for(let g of l)g.material.uniforms.tablet.value=-1;e.background=new Fe(a?2103343:4400952);try{return s.setRenderTarget(c),s.render(e,t),s.setRenderTarget(u),s.render(h,t),s.setRenderTarget(null),{w:r,h:o,color:d(c),depth:a?"":d(u),view:t.matrixWorldInverse.toArray(),projection:t.projectionMatrix.toArray(),display:l[0].matrixWorld.clone().invert().toArray(),switches:l[0].material.uniforms.switches.value.toArray()}}finally{s.setRenderTarget(null),l[0].material.uniforms.baking.value=0,e.background=null,n.hero.visible=!0;for(let g of _)g.visible=!0;for(let g of l)g.material.uniforms.tablet.value=1;c.dispose(),u.dispose(),h.geometry.dispose(),h.material.dispose()}}function z0(s){let e=new De,t=new WeakMap,n=[];function i(o,a,l){let c=0;for(let u of s){let h=u.geometry,f=h.index;if(!u.visible||f.count<1500)continue;let d=t.get(h),_=h.attributes.position;if(!d){let S=Math.max(f.count,u.userData.ranges.reduce((v,x)=>v+x[1],0));d={dst:new ut(new Uint16Array(S),1).setUsage(Dl),x:new Float32Array(_.count),y:new Float32Array(_.count)},t.set(h,d)}let{dst:g,x:m,y:p}=d,w=f.array,b=g.array,y=_.array,M=e.multiplyMatrices(o,u.matrixWorld).elements;for(let S=0,R=0;S<_.count;S++,R+=3){let v=y[R],x=y[R+1],C=y[R+2];m[S]=(M[0]*v+M[4]*x+M[8]*C+M[12])*a,p[S]=(M[1]*v+M[5]*x+M[9]*C+M[13])*l}let A=0;for(let S=0;S<w.length;S+=3){let R=w[S],v=w[S+1],x=w[S+2],C=m[R],D=p[R],N=m[v],O=p[v],G=m[x],k=p[x];Math.min(C,N,G)>a+2||Math.max(C,N,G)<-a-2||Math.min(D,O,k)>l+2||Math.max(D,O,k)<-l-2||(b[A++]=R,b[A++]=v,b[A++]=x)}A!==f.count&&(c+=(f.count-A)/3,g.clearUpdateRanges(),A&&g.addUpdateRange(0,A),g.needsUpdate=!0,n.push([h,f]),h.setIndex(g),h.setDrawRange(0,A))}return c}function r(){for(let[o,a]of n)o.setIndex(a),o.setDrawRange(0,1/0);n.length=0}return{apply:i,restore:r}}function V0(s,e,t=!1,n=()=>0,i=()=>!1){let r=[],o=0,a=!1,l=0,c=0,u=!1,h=!1,f=0,d=!1,_=0,g=0,m=0,p=0,w=0,b=!1,y=0,M=!1,A=0,S=!1,R=()=>performance.now();function v(){!o&&!document.hidden&&!h&&(a||r.length)&&(o=requestAnimationFrame(N))}function x(){a&&l++,a=!0,v()}function C(){_=p=w=g=0,b=d=M=S=!1,y=A=0}function D(){for(let G of r)s.deleteSync(G.sync);r.length=0,C()}function N(){if(o=0,document.hidden||h)return;for(;r.length;){let k=r[0],X=s.clientWaitSync(k.sync,0,0);if(X===s.TIMEOUT_EXPIRED)break;if(X===s.WAIT_FAILED){u=!0,D(),a=!0;break}s.deleteSync(k.sync),r.shift();let B=R(),Q=B-k.end;if(k.done?.(B),k.visible&&k.reused&&(y=B-k.begin>85?y+1:0,y>=2&&(M=!0,A=0),A=M&&B-k.begin<25?A+1:0,A>=45&&(A=0,M=!1,S=!0)),k.visible&&!k.reused){let te=B-k.begin;te>80&&(d=!0),te<42&&(d=!1),_=te<21?_+1:0,g=B,p=te<27?p+1:0,w=te>44?w+1:0,p>=8&&(b=!0,M=!1),w>=2&&(b=!1)}}let G=t&&r.length===1&&_>=8&&R()-g<50&&r[0].visible&&!r[0].reused&&r[0].epoch===n()&&R()-r[0].begin<19;if(a&&!i()&&(!r.length||G)){G&&(_=0,m++),a=!1;let k=R(),X=n(),B=e({id:++f,begin:k,combined:l,blocked:c,depth:r.length+1,high:b,costly:d,slow:M,admitted:m,recovered:S});if(S=!1,l=c=0,!u){let Q=s.fenceSync(s.SYNC_GPU_COMMANDS_COMPLETE,0);Q?(s.flush(),r.push({...B,begin:k,epoch:X,sync:Q,end:R(),visible:!0})):u=!0}}else a&&c++;v()}function O(){C(),o&&cancelAnimationFrame(o),o=0;for(let G of r)G.visible=!1}return document.addEventListener("visibilitychange",()=>document.hidden?O():x()),s.canvas.addEventListener("webglcontextlost",()=>{h=!0,O(),r.length=0}),s.canvas.addEventListener("webglcontextrestored",()=>{h=u=!1,C(),x()}),{request:x,info:()=>({busy:!!(a||r.length),limit:t?2:1,adaptive:t,admitted:m,costly:d,depth:r.length,seq:f,high:b,failed:u,blocked:c,combined:l})}}var Bl,fa,sd,FS=[0,24,71,158,198,233,269,346,390,416,461,505,547,595,623,648,673,694,728,766,818,870,910,966,1010,1042,1092,1130,1160,1191,1232,1274,1305,1342,1380,1417,1440],H0=s=>s*s*(3-2*s),zl;function W0(s){Bl=JSON.parse(new TextDecoder().decode(s)),fa=Bl.samples.length-1,zl=new Float32Array(Bl.lines.flat()),sd=new Float32Array(zl.length)}function G0(s,e,t,n){let i=s[e],r=s[e+1];for(let o=0;o<i.length;o++)n[o]=i[o]+(r[o]-i[o])*t;return n}function OS(s){let e=Math.min(fa,Math.max(0,s*fa)),t=Math.min(fa-1,Math.floor(e)),[n,i,r,o,a,l]=G0(Bl.samples,t,e-t,[]);return G0(Bl.state,t,e-t,sd),{x:n/270,y:i/270,z:r/270,turn:o,roll:a,left:l,attrs:sd,stroke:1-Math.min(1,i/3.3)}}function da(s,e,t,n){let i=n===0?(FS.findLast(o=>o<=t*fa)??0)/fa:n===1?H0(t):n===2?t*.9+.1*H0(t):t,r=OS(i);s.userData.seconds=i*60,s.position.copy(s.userData.p0),s.position.x+=r.x,s.position.y+=r.y,s.position.z+=r.z,s.rotation.copy(s.userData.r0),s.rotation.y+=r.turn,s.rotation.z+=r.roll,s.userData.stroke=r.stroke,s.userData.penState=r.attrs,s.userData.left=r.left,s.userData.flex(i)}var kS=["Props","Floor","Desk","Wool","Wall","Wood","Cloth","Skin","Hair","Outside"],BS=`
 uniform float part;
 ${U0}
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
 }`,rd=`uniform vec4 paths[25],advance[25];
 uniform float restHand;
 vec3 tabletPass(vec3 p,vec3 vLocal,vec3 lit){
    vec3 loc=(nibSpace*vec4(p/270.,1.)).xyz*270.;
    // Finger pad positions measured on the posed mesh in stylus and tablet space.
    vec2 r=loc.xz, l=vLocal.xz-vec2(0.,11.);
    float softRight=.22*exp(-dot((r-vec2(20.,-16.))/vec2(22.,18.),(r-vec2(20.,-16.))/vec2(22.,18.)));
    float fingerRight=.29*bell(r,vec2(12.5,-20.3),vec2(5.,4.))+.23*bell(r,vec2(10.75,-13.1),vec2(5.4,4.9))+.16*bell(r,vec2(10.25,-6.8),vec2(5.9,5.));
    float fingerLeft=.26*bell(l,vec2(20.3,25.6),vec2(6.,4.))+.34*bell(l,vec2(19.,32.3),vec2(5.,4.))+.23*bell(l,vec2(19.,43.),vec2(5.,4.));
    float softLeft=.28*bell(l,vec2(32.,39.),vec2(19.,19.))+.14*bell(l,vec2(28.,24.),vec2(7.,6.));
    float penShadow=bell(vec2(r.x,r.y+.155*r.x),vec2(7.,0.),vec2(10.,2.8));
    float aoPen=restHand*(softLeft+fingerLeft)+mix(1.,.41,lift)*(.22*penShadow+fingerRight+softRight);
    float contact=exp(-dot(loc.xz,loc.xz)/2.85)*(1.-lift);
    if(abs(vLocal.x-5.)<14.&&abs(vLocal.z-10.)<13.&&vLocal.y>5.8){
     float coverage=0.;
     for(int i=0;i<25;i++){
      vec4 a=advance[i];
      if(a.z<=0.)continue;
      vec2 d=paths[i].zw-paths[i].xy;
      vec2 uv=vLocal.xz-paths[i].xy;
      float u=clamp(dot(uv,d)/dot(d,d),0.,a.y);
      vec2 q=d*u+normalize(vec2(-d.y,d.x))*(4.*a.x*u*(1.-u));
      float dist=length(uv-q);
      coverage=max(coverage,(1.-smoothstep(a.w*.51,a.w*1.35,dist))*a.z);
     }
     lit=mix(lit,vec3(.983,.863,.672),coverage);
    }
    lit*=1.-min(.82,.83*aoPen+.54*contact);
    return lit;
 }`,zS=`
 uniform float baking,catAge;
 uniform vec4 climate;
 ${th}
 varying vec3 vP,vN,vColor,vLocal;
 varying vec2 vB;
 uniform mat4 nibSpace;

 uniform float lift,tablet,stroke;
 uniform vec4 switches;
 uniform float kind,hovered,mode,channel,part;
 uniform vec3 emission;
 uniform sampler2D floorAO,deskAO,rugAO;
 float sat(float a){return clamp(a,0.,1.);}
 float glow(vec3 a,float r){a/=r;return 1./(1.+dot(a,a));}
 float halo(vec2 v){return 1./(1.+dot(v,v));}
 float grain(vec2 x){vec3 p=fract(vec3(x.xyx)*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
 float bell(vec2 p,vec2 c,vec2 w){vec2 d=(p-c)/w;return exp(-dot(d,d));}
 ${rd}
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
   if(rug){direct*=.62;occl=.61+.34*field.x;base*=vec3(.93,.975,.98);}
   if(floorboard){
    occl*=1.-.18*pool(st,vec2(602.,624.),vec2(176.,142.))-.24*pool(st,vec2(408.,1329.),vec2(149.,150.));
    occl*=1.-.17*pool(st,vec2(204.,1035.),vec2(223.,179.))-.14*pool(st,vec2(464.,651.),vec2(106.,72.));
   }
   if(desk)occl=.45+.55*pow(field.x,.68);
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
  float keyboard=glow(p-vec3(418.,339.,566.),228.);
  float laptop=glow(p-vec3(506.,300.,550.),112.);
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
  if(baking<.5)lit=windowLight(lit,p,day,lamp,wet);
  lit+=hovered*vec3(.16,.119,.052);
  lit+=(grain(floor(p.xy*.91+vec2(.37,.99)*p.z))-.5)*.008;
  gl_FragColor=vec4(clamp(lit,0.,1.),tablet<0.?.5:1.);
  #endif
 }`;function X0(s,e,t){let n=0;function i(S){let R=new Xr(new Uint8Array(s,n,S*S*2),S,S,Al);return n+=S*S*2,R.minFilter=R.magFilter=mn,R.needsUpdate=!0,{value:R}}let r={value:new rt(1,1,1,0)},o={value:0},a={climate:{value:new rt(0,0,0,0)},switches:r,mode:o,floorAO:i(768),deskAO:i(512),rugAO:i(448)};Object.assign(a,{catAge:{value:-1},drawingSeconds:{value:0},seconds:{value:0},baking:{value:0},paths:{value:zl},advance:{value:new Float32Array(zl.length)},restHand:{value:1},nibSpace:{value:new De},lift:{value:0},stroke:{value:0}});function l(S){a.seconds.value=S.userData.ambient??S.userData.seconds??0,a.drawingSeconds.value=S.userData.seconds||0,a.catAge.value=S.userData.catAge??-1,a.stroke.value=S.userData.stroke||0,a.advance.value=S.userData.penState,a.restHand.value=S.userData.left,S.updateWorldMatrix(!0,!1),a.nibSpace.value.copy(S.matrixWorld).invert(),a.lift.value=Vs.clamp((S.position.y-S.userData.p0.y)*270/3.3,0,1)}let c=[],u=[],h=Uint8Array.from({length:256},(S,R)=>Math.round(255*(1.055*Math.pow(Math.max(R/255,.001),1/2.4)-.055)));function f(){for(let{arr:S}of c)S.needsUpdate=!0}function d(S,R){let v=S.material,x=v.emissive.clone().multiplyScalar(v.emissiveIntensity),C=R==="A"?1:R==="G"?2:0,D=kS.indexOf(S.userData.surface),N=Number(S.name.split("_")[1]);S.userData.living=N0.includes(N),S.userData.living&&(S.frustumCulled=!1);let O=S.geometry.attributes.color.array;for(let Q=0;Q<O.length;Q+=4)O[Q]=h[O[Q]],O[Q+1]=h[O[Q+1]],O[Q+2]=h[O[Q+2]];S.material=new Lt({vertexShader:BS,fragmentShader:zS,defines:D===9?{LANDSCAPE:1}:{},vertexColors:!0,side:Wt,uniforms:{...a,part:{value:N},tablet:{value:+(S.parent.userData.name==="Pen display")},emission:{value:x},channel:{value:C},kind:{value:D},hovered:{value:0}}});let G=S.geometry,[k,X]=S.userData.coarse||[],B=X?new ut(new Uint16Array(e,k*2,X),1):null;if(c.push({o:S,geo:G,kind:D,hi:G.index,coarse:B,arr:S.material,cache:[]}),R==="G"&&v.name==="Glow"){let Q=G.attributes.position,te=new Map;for(let ge=0;ge<Q.count;ge++){let Re=new L().fromBufferAttribute(Q,ge).applyMatrix4(S.matrixWorld).multiplyScalar(270),Ye=Math.round((Re.x-110)/32);te.has(Ye)||te.set(Ye,new _n),te.get(Ye).expandByPoint(Re)}g(S,[...te.values()].map(ge=>ge.getCenter(new L)),.383,C)}R==="A"&&v.name==="Lamp"&&g(S,[new L(185,426,765)],1.06,C)}let _=new mi(1,1);function g(S,R,v,x){let C=new Lt({blending:Sl,depthWrite:!1,transparent:!0,vertexShader:`varying vec2 vUV;
    void main(){vUV=2.*uv-1.;vec4 p=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy*${v};p.z+=.044;gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec2 vUV;
    void main(){float a=pow(max(1.-length(vUV),0.),3.1);gl_FragColor=vec4(1.,.421,.11,a*.52);}`}),D=new qr(_,C,R.length);R.forEach((N,O)=>D.setMatrixAt(O,new De().setPosition(S.worldToLocal(N.divideScalar(270))))),D.frustumCulled=!1,u.push({spr:D,channel:x}),S.add(D)}let m=new Uint8Array(t),p=-1,w=!1,b=0;function y(S){if(S===p)return;if(!b&&(c.sort((v,x)=>+v.o.name.split("_")[1]-x.o.name.split("_")[1]),b=Math.ceil(c.reduce((v,x)=>v+x.hi.count/3,0)/8),b*6!==m.length))throw Error("visibility size");p=S;let R=(S===7?5:S)*b*8;for(let v of c){let x=S===6&&v.coarse||v.hi,C=x;if(S>=0&&S<5||S===7){if(!v.cache[S]){let D=x.array,N=new Uint16Array(D.length),O=0;for(let G=0,k=R;G<D.length;G+=3,k++)m[k>>3]&1<<(k&7)&&(N[O++]=D[G],N[O++]=D[G+1],N[O++]=D[G+2]);v.cache[S]=O===D.length?x:new ut(N.slice(0,O),1)}R+=x.count/3,C=v.cache[S]}v.geo.setIndex(v.o.userData.living?v.hi:C)}}function M(S,R,v,x){r.value.set(+S,+R,+v,+x);for(let{spr:C,channel:D}of u)C.visible=D===1?R:v}function A(S,R=!1){o.value=S;for(let{o:v,geo:x,arr:C}of c)if(x.clearGroups(),v.material=C,R){for(let[D,N]of v.userData.ranges)x.addGroup(D,N,0);v.material=[C]}w=R}return{climate:a.climate,switches:r,set:d,update:M,trace:l,clock:a.seconds,choose:y,debug:A,resetPrograms:f,info:()=>({lift:a.lift.value,active:p,coarseOn:p===6,split:w,switches:r.value.toArray(),glows:u.reduce((S,R)=>S+(R.spr.visible?R.spr.count:0),0)})}}function q0(s,e,t,n){let i=s.getContext(),r=new Xe,o=n.filter(A=>A.material?.uniforms?.tablet?.value===1),a=o[0].material.uniforms,l=new De,c=new De,u=new bt(new mi(2,2),new Lt({uniforms:{evening:{value:null},blend:{value:0},zoom:{value:1},climate:a.climate,seconds:a.seconds,switches:a.switches,rgb:{value:null},z:{value:null},screenInv:{value:l},displayInv:{value:c},nibSpace:a.nibSpace,lift:a.lift,stroke:a.stroke,paths:a.paths,advance:a.advance,restHand:a.restHand,repaint:{value:!1}},depthFunc:ta,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D rgb,z,evening; uniform float zoom,blend;
  uniform mat4 screenInv,displayInv,nibSpace;
  uniform float lift,stroke;
  uniform bool repaint;
  float sat(float a){return clamp(a,0.,1.);}
  float bell(vec2 p,vec2 c,vec2 w){vec2 d=(p-c)/w;return exp(-dot(d,d));}
  uniform vec4 switches,climate;
  ${th}
  ${rd}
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
    if(abs(local.x)<112.&&abs(local.z)<86.&&abs(local.y)<18.)
     state.rgb=tabletPass(world.xyz*270.,local,state.rgb);
    state.a=1.;
   }
   if(depth<.99999)state.rgb=windowLight(state.rgb,world.xyz*270.,switches.x,switches.y,switches.w);
   gl_FragColor=state;gl_FragDepth=depth;
  }`}));u.frustumCulled=!1,u.renderOrder=-9999,u.layers.set(2),e.add(u);let h,f,d="",_="",g=[],m=!1,p=!1,w=0,b=n.map(A=>{if(A.userData.living)return[A,"life"];let S=[];for(let R=A;R;R=R.parent)S.push(R.userData.name||R.name);return[A,A.userData.performer?"actor":S.includes("HeadTurn")?"face":(S.includes("Pen display")||S.includes("DrawingHand")||S.includes("Sleeve.R"))&&!S.includes("RestingHand")?"pen":S.includes("EarR")?"ear":""]});function y(){_="",d="",m=!1,t.layers.set(0);for(let A of g)A.layers.set(0);g=[],f&&(f.dispose(),f=null,u.material.uniforms.evening.value=null),h&&(h.dispose(),h=null,u.material.uniforms.rgb.value=u.material.uniforms.z.value=null)}function M(A,S,R,v=t,x=1,C=null){m=!1,s.getDrawingBufferSize(r);let D=r.x,N=r.y;if(!A||p||D*N>26e5||!D||!N){h&&y(),s.render(e,t);return}u.material.uniforms.zoom.value=x;let O=a.switches.value.x,G=[A,C!==null,D,N,...v.matrixWorld.elements,...v.projectionMatrix.elements,...S].join("/");if(_!==G){h&&y(),_=G,d=A;let k=A==="pen"||A==="stroke";u.material.uniforms.repaint.value=k;for(let[X,B]of b)!o.includes(X)&&B&&(B==="life"||B==="actor"&&A!=="fx"||A===B||A==="stroke"&&B==="pen"||A==="pen"&&B==="face")&&g.push(X);for(let X of R)X&&g.push(X);for(let X of g)X.layers.set(2);h=new An(D,N,{samples:Math.min(4,i.getParameter(i.MAX_SAMPLES)),depthTexture:new Ds(D,N,Ei)});try{if(s.setRenderTarget(h),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE)throw Error("MSAA");if(a.baking.value=1,l.multiplyMatrices(v.matrixWorld,v.projectionMatrixInverse),k){c.copy(o[0].matrixWorld).invert();for(let X of o)X.material.uniforms.tablet.value=-1}C!==null&&(a.switches.value.x=1),s.render(e,v),u.material.uniforms.rgb.value=h.texture,u.material.uniforms.z.value=h.depthTexture}catch{p=!0}finally{a.switches.value.x=O,a.baking.value=0,s.setRenderTarget(null);for(let X of o)X.material.uniforms.tablet.value=1}if(p){y(),s.render(e,t);return}}else(!C||f)&&(m=!0,w++);if(C>0&&!f){f=new An(D,N,{samples:h.samples});try{if(s.setRenderTarget(f),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE)throw Error("dusk");a.baking.value=1,a.switches.value.x=0;for(let k of o)k.material.uniforms.tablet.value=-1;s.render(e,v),u.material.uniforms.evening.value=f.texture}catch{p=!0}finally{a.baking.value=0,a.switches.value.x=O,s.setRenderTarget(null);for(let k of o)k.material.uniforms.tablet.value=1}if(p){y(),s.render(e,t);return}}u.material.uniforms.blend.value=C||0,t.layers.set(2),s.render(e,t),t.layers.set(0)}return{render:M,reset:y,info:()=>({hit:m,reuse:w,failed:p,dual:!!f,cache:!!h,live:g.length,mode:d})}}function Y0(){let s=[],e=[],t,n,i=null,r=[],o,a,l,c=[],u=[],h=[],f=()=>performance.now(),d=M=>Math.round(M*100)/100,_=M=>d(M-o);function g(M){if(!i||r.length>=48e3||M.target.closest?.("#meterStop")||M.type==="pointermove"&&!M.buttons)return;let A=f(),S=M.timeStamp,R={type:M.type,trusted:M.isTrusted,input:S<=A&&S>=0?_(S):null,handler:_(A)};r.push(R),c.push(R)}for(let M of["click","pointerdown","pointermove","pointerup","wheel","keydown"])window.addEventListener(M,g,!0);document.addEventListener("visibilitychange",M=>{i&&u.push({t:_(f()),trusted:M?.isTrusted,hidden:document.hidden})});function m(M){let A=f();if(a??(a=d(A)),!i)return;let S=JSON.stringify([M.pose,M.face,M.hand,M.ear,M.light,M.fairy,M.night,M.hover,M.buffer,M.rain,M.steam]),R=n===void 0?null:S!==n||M.rain||M.steam;n=S;let v={...M,changed:R,commands:_(M.commands),begin:_(M.begin),t:_(A),signal:null,display:null};for(let x of c)x.frame=M.id,x.commandsMs=d(v.commands-x.handler),x.submitMs=d(v.t-x.handler);return c=[],i.push(v),i.length>=24e3&&y(),x=>{v.signal=_(x)}}let p=document.createElement("button");p.id="meterStop",p.hidden=!0,document.body.append(p),p.onclick=y;function w(M){s=[],e=[],n=void 0,r=[],i=[],c=[],u=[],h=[],o=f(),p.hidden=!1,window.PerformanceObserver?.supportedEntryTypes?.includes("event")&&(t=new PerformanceObserver(A=>{for(let S of A.getEntries())i&&S.startTime>=o&&e.length<12e3&&e.push({name:S.name,input:_(S.startTime),handler:_(S.processingStart),end:_(S.processingEnd),duration:S.duration,interaction:S.interactionId})}),t.observe({type:"event",durationThreshold:16})),p.textContent=M?"\u25CF \u0421\u0442\u043E\u043F \xB7 \u0421\u043A\u0430\u0447\u0430\u0442\u044C JSON":"\u25CF Stop \xB7 Save JSON"}function b(M){return M=M.filter(Number.isFinite).map(d).sort((A,S)=>A-S),{n:M.length,medianMs:M.length?d((M[M.length-1>>1]+M[M.length>>1])/2):null,p95Ms:M[Math.ceil(.95*M.length)-1]??null,maxMs:M.at(-1)??null}}function y(){if(!i)return;p.hidden=!0;let M=i.slice(1).flatMap((v,x)=>v.motion&&i[x].motion&&!u.some(C=>C.t>=i[x].t&&C.t<=v.t)?[v.t-i[x].t]:[]);for(let v of h){let x=i.find(C=>C.begin>=v.goal&&C.full);x&&x.flight===v.flight&&(v.frame=x.id,v.fullSubmit=d(x.t-v.goal),v.fullSignal=x.signal==null?null:d(x.signal-v.goal))}t?.disconnect();let A=new Map(i.map(v=>[v.id,v]));for(let v of r){let x=A.get(v.frame);x?.changed&&x.signal!=null&&!u.some(C=>C.t>=v.handler&&C.t<=x.signal)&&(v.changedSignal=d(x.signal-v.handler))}for(let v of h){let x=i.findIndex(C=>C.flight===v.flight&&C.begin>=v.goal);if(!(x<0))for(let C of["lodFull","dprFull"]){let D=i.slice(x).find(N=>N[C]);D?.flight===v.flight&&D.signal!=null&&(v[C]=d(D.signal-v.goal))}}let S={version:"Amber-028",life:s,paint:e,combined:i.reduce((v,x)=>v+x.combined,0),changedSignal:b(r.map(v=>v.changedSignal)),inputToCommands:b(r.map(v=>v.commandsMs)),stateAgeAtFence:b(i.filter(v=>v.signal!==null).map(v=>v.signal-v.begin)),viewport:[innerWidth,innerHeight],dpr:devicePixelRatio,readyMs:l,firstSubmitMs:a,durationMs:_(f()),motion:b(M),inputToNextSubmit:b(r.map(v=>v.submitMs)),dispatch:b(r.filter(v=>v.input!==null).map(v=>v.handler-v.input)),prepare:b(i.map(v=>v.prep)),selectIndices:b(i.map(v=>v.prepareLOD)),resize:b(i.map(v=>v.prepareSize)),commandsToSubmit:b(i.map(v=>v.t-v.commands)),submission:b(i.map(v=>v.t-v.begin)),gpuObserved:b(i.filter(v=>v.signal!=null).map(v=>v.signal-v.t)),fullRecovery:b(h.map(v=>v.fullSignal)),estimatedMissed60Hz:M.reduce((v,x)=>v+Math.max(0,Math.round(x*.06)-1),0),note:"ms. DOM timestamp, capture, CPU start/end, first fence observation. changed = render state, not pixel proof. paint = Event Timing, not canvas display. Physical input and display unknown. Null = unavailable or pending at stop.",frames:i,events:r,hidden:u,rest:h};i=null,c=[];let R=document.createElement("a");R.download="Madinas-Room-v0.28-"+Date.now()+".json",R.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,2)],{type:"application/json"})),R.click(),setTimeout(()=>URL.revokeObjectURL(R.href),3e4)}return{lifecycle:M=>{i&&s.push({type:M,t:_(f())})},submit:m,begin:w,loaded:()=>l=d(f()),active:()=>!!i,settle:M=>{i&&h.push({flight:M,goal:_(f())})}}}var VS=`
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
}`,HS=`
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
 vec3 window=normalize(vec3(.33,.51,-.82)),screen=normalize(vec3(-.84,.23,.38));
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
 if(detail>1.5){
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
 // Contact falloff in pen coordinates follows the actual FK pose. All
 // units below match the tablet space, 270 units per metre.
 if(detail<.5){
   float h=dot(P-penBase,penAxis);
   float spec=pow(sat(dot(n,normalize(v+screen))),9.);
   float occlusion=0.;
   for(int j=0;j<3;j++){
    vec3 dp=P-pads[j];
    occlusion+=exp(-dot(dp,dp)/34.);
   }
   rgb=c*(.735+.33*soft)+vec3(.056,.026,.067)+edge*rim*.144+spec*vec3(.14,.099,.098);
   rgb*=1.-min(.47,occlusion*.51);
   rgb*=.73+.27*smoothstep(0.,3.4,h);
 }else if(detail==1.&&abs(original.x)>128.&&original.y<505.&&original.y>380.){
   vec3 rel=P-penBase;
   float h=clamp(dot(rel,penAxis),0.,59.);
   float dist=max(0.,length(rel-h*penAxis)-2.5);
   float press=exp(-dist*dist*.078);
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
 float am=climate.x,noonWeight=climate.y,late=climate.z,ice=climate.w;
 vec3 keyTint=vec3(.92,.983,1.054)*am+vec3(.834,1.014,1.129)*noonWeight+vec3(.742,.836,.998)*late+vec3(.88,.993,1.064)*wet+vec3(.987,1.064,1.123)*ice;
 rgb*=vec3(1.-am-noonWeight-late-wet-ice)+keyTint;
 rgb+=am*vec3(.059,.057,.056)+noonWeight*vec3(.047,.054,.041);
 rgb+=sun*(am*vec3(.12,.098,.047)+noonWeight*vec3(.059,.089,.092));
 rgb+=late*(soft*vec3(.07,.058,.099)+sun*vec3(.049,.084,.23));
 rgb+=ice*(.29+sun)*vec3(.102,.125,.184)+wet*vec3(.033,.058,.073)*sun;
 gl_FragColor=vec4(clamp(rgb,0.,1.),1.);
}`;function Z0(s,e){let t=s.array,n=new Uint32Array(e+1),i=new t.constructor(t.length);for(let r=0;r<t.length;r+=3)n[1+Math.min(t[r],t[r+1],t[r+2])]+=3;for(let r=1;r<=e;r++)n[r]+=n[r-1];for(let r=0;r<t.length;r+=3){let o=t[r],a=t[r+1],l=t[r+2],c=Math.min(o,a,l),u=n[c];i[u]=o,i[u+1]=a,i[u+2]=l,n[c]+=3}return new ut(i,1)}function GS(s){let e=s.morphAttributes.position;if(!s.morphTargetsRelative||!e?.length||e.length>8||s.morphAttributes.normal)return!1;let t=s.attributes.position.count,n=Array.from({length:3},()=>new Float32Array(4*t));for(let i=0;i<t;i++){let r=0;for(let o=0;o<e.length;o++){let a=e[o],l=a.getX(i),c=a.getY(i),u=a.getZ(i);if(l===0&&c===0&&u===0)continue;if(r===3)return!1;let h=n[r++],f=i*4;h[f]=l,h[f+1]=c,h[f+2]=u,h[f+3]=o}}return n.forEach((i,r)=>s.setAttribute("change"+r,new ut(i,4))),!0}function j0(s,e,t,n,i=0){let r=s.scene;r.position.set(632/270,0,623/270),e.add(r);let o=new bl(r),a=s.animations[0],l=o.clipAction(a);if(!a||a.duration<59.99)throw Error("Missing drawing take");l.play(),o.update(0);let c=new L,u=new L,h=Array.from({length:5},()=>new L),f=[];r.traverse(ue=>{if(!ue.isSkinnedMesh)return;let Y=ue.material.map;Y&&(Y.anisotropy=4),ue.frustumCulled=!1,ue.userData.hit="I",ue.userData.performer=!0;let ce=ue.name==="Stylus_Band"?new L(.935,.555,.244):new L(.107,.103,.222),J=ue.name==="Eyes",ie=ue.name==="Lids",Me=J||ie;ue.material=new Lt({defines:Me?{OCULAR:1}:{},side:Me?Wt:di,vertexShader:VS,fragmentShader:HS,uniforms:{penBase:{value:c},penAxis:{value:u},pads:{value:h},skin:{value:Y},detail:{value:J?2:ie?1.25:+!!Y},switches:t.switches,climate:t.climate,hovered:{value:0},tool:{value:ce}}}),GS(ue.geometry)&&(ue.material.defines.LOCAL_SHAPES=1);let Ie=ue.skeleton,lt=Ie.bones.length;lt*4+64<=i&&(Ie.boneTexture||Ie.computeBoneTexture(),ue.material.defines.PALETTE_SIZE=lt,ue.material.uniforms.palette={value:Ie.boneMatrices.subarray(0,lt*16)}),f.push(ue)});let d=f.find(ue=>ue.morphTargetInfluences?.length===6),_=d.geometry.index,g=new ut(new Uint16Array(n),1),m=d.geometry.attributes.position.count,p=Z0(_,m),w=Z0(g,m),b=!0;function y(ue){d.geometry.setIndex(b?ue?w:p:ue?g:_)}let M=ue=>{b=ue},A=r.getObjectByName("Head"),S=A.quaternion.clone(),R=new gt,v=new L,x=r.getObjectByName("PenTip"),C=["Thumb","Index","Middle","Ring","Little"].map(ue=>r.getObjectByName(ue+"03R")),D=Ol.map(ue=>r.getObjectByName(ue)),N=f.find(ue=>ue.morphTargetInfluences?.length===6).morphTargetInfluences,O=f.find(ue=>ue.name==="Lids").morphTargetInfluences,G=new L,k=new gt,X=new gt,B=D.map(ue=>({p:ue.position.clone(),q:ue.quaternion.clone()})),Q=Object.fromEntries(Ol.map(ue=>[ue,{p:new L,q:new gt}])),te=!1,ge=[],Re=[];function Ye(ue,Y=0,ce){te&&(D.forEach((J,ie)=>{J.position.copy(B[ie].p),J.quaternion.copy(B[ie].q)}),ge.forEach((J,ie)=>N[ie]=J),Re.forEach((J,ie)=>O[ie]=J),te=!1),A.quaternion.copy(S),o.setTime(ue*a.duration),S.copy(A.quaternion),Y&&A.quaternion.multiply(R.setFromEuler(new Nn(0,Y*.42,-Y*.23))),r.updateMatrixWorld(!0),ce&&ce.age>ce.wait&&(te=!0,ge=N.slice(),Re=O.slice(),D.forEach((J,ie)=>{B[ie].p.copy(J.position),B[ie].q.copy(J.quaternion);let Me=Q[Ol[ie]];Me.p.setFromMatrixPosition(J.matrixWorld).multiplyScalar(270),Me.q.setFromRotationMatrix(J.matrixWorld).normalize()}),P0(Q,N,O,ce),D.forEach((J,ie)=>{let Me=Q[Ol[ie]];J.position.copy(J.parent.worldToLocal(G.copy(Me.p).divideScalar(270))),J.quaternion.copy(J.parent.getWorldQuaternion(X).invert().multiply(Me.q)),J.updateWorldMatrix(!1,!1)}),r.updateMatrixWorld(!0)),c.setFromMatrixPosition(x.matrixWorld).multiplyScalar(270),u.set(38,-7,-50).transformDirection(x.matrixWorld);for(let J=0;J<5;J++){let ie=C[J];h[J].set(0,(J<3?3.63:2.72)/270,0).applyMatrix4(ie.matrixWorld).multiplyScalar(270)}}return Ye(0),{sort:M,local:!!d.material.defines.LOCAL_SHAPES,uniformRig:!!d.material.uniforms.palette,overview:y,update:Ye,parts:f,hero:r,tip:x,clip:a,check:()=>({face:N.slice(),lid:O.slice(),bones:D.map(ue=>ue.getWorldPosition(G).multiplyScalar(270).toArray().concat(ue.getWorldQuaternion(k).toArray()))}),spot:()=>x.getWorldPosition(v).multiplyScalar(270).toArray()}}function K0(s,e,t){let n=0,i=0;e.userData.flex=r=>{n=r,s.update(r,i,e.userData.reaction)},t.userData.greet=()=>{let r=t.rotation.y-t.userData.r0.y;Math.abs(r-i)>1e-5&&(i=r,s.update(n,i,e.userData.reaction))}}function J0(s){let e=new DataView(s),t=e.getUint32(0,!0),n=4+12*t,i=new Uint8Array(s,n),r=i.slice();for(let o=0;o<t;o++){let a=4+o*12,l=e.getUint32(a,!0),c=e.getUint32(a+4,!0),u=e.getUint32(a+8,!0),h=u&255;if(!h||l+c>r.length||c%h)throw Error("Asset format");let f=l;for(let d=0;d<h;d++){let _=0;for(let g=l+d;g<l+c;g+=h){let m=i[f++];_=u&512?_^m:u&256?_+m&255:m,r[g]=_}}}return r.buffer}function od(s,e){if(e===If)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===aa||e===Ll){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===aa)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Hl=class extends hs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new dd(t)}),this.register(function(t){return new pd(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new gd(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new fd(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new ud(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Ed(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Os.extractUrlBase(e);o=Os.resolveURL(c,this.path)}else o=Os.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Qo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===n_){try{o[tt.KHR_BINARY_GLTF]=new Rd(e)}catch(h){i&&i(h);return}r=JSON.parse(o[tt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Ud(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case tt.KHR_MATERIALS_UNLIT:o[h]=new hd;break;case tt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Cd(r,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:o[h]=new Id;break;case tt.KHR_MESH_QUANTIZATION:o[h]=new Pd;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function WS(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ud=class{constructor(e){this.parser=e,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Fe(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],gn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new yl(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new vl(u),c.distance=h;break;case"spot":c=new _l(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Gs(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},hd=class{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return pi}extendParams(e,t,n){let i=[];e.color=new Fe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],gn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,nn))}return Promise.all(i)}},fd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},dd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Xe(a,a)}return Promise.all(r)}},pd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},md=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},gd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Fe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],gn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,nn)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},_d=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},vd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Fe().setRGB(a[0],a[1],a[2],gn),Promise.all(r)}},yd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},xd=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Fe().setRGB(a[0],a[1],a[2],gn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,nn)),Promise.all(r)}},bd=class{constructor(e){this.parser=e,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Md=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Sd=class{constructor(e){this.parser=e,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},wd=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Td=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Ad=class{constructor(e){this.name=tt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}},Ed=class{constructor(e){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Ii.TRIANGLES&&c.mode!==Ii.TRIANGLE_STRIP&&c.mode!==Ii.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let _ of h){let g=new De,m=new L,p=new gt,w=new L(1,1,1),b=new qr(_.geometry,_.material,f);for(let y=0;y<f;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&w.fromBufferAttribute(l.SCALE,y),b.setMatrixAt(y,g.compose(m,p,w));for(let y in l)if(y==="_COLOR_0"){let M=l[y];b.instanceColor=new fr(M.array,M.itemSize,M.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&_.geometry.setAttribute(y,l[y]);kt.prototype.copy.call(b,_),this.parser.assignFinalMaterial(b),d.push(b)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},n_="glTF",Vl=12,$0={JSON:1313821514,BIN:5130562},Rd=class{constructor(e){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Vl),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==n_)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Vl,r=new DataView(e,Vl),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===$0.JSON){let c=new Uint8Array(e,Vl+o,a);this.content=n.decode(c)}else if(l===$0.BIN){let c=Vl+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Cd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=Dd[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Dd[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=pa[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(let _ in d.attributes){let g=d.attributes[_],m=l[_];m!==void 0&&(g.normalized=m)}h(d)},a,c,gn,f)})})}},Id=class{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Pd=class{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}},nh=class extends Ns{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,h=(n-t)/u,f=h*h,d=f*h,_=e*c,g=_-c,m=-2*d+3*f,p=d-f,w=1-m,b=p-f+h;for(let y=0;y!==a;y++){let M=o[g+y+a],A=o[g+y+l]*u,S=o[_+y+a],R=o[_+y]*u;r[y]=w*M+b*A+m*S+p*R}return r}},XS=new gt,Ld=class extends nh{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return XS.fromArray(r).normalize().toArray(r),r}},Ii={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},pa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Q0={9728:pn,9729:mn,9984:fu,9985:na,9986:$r,9987:Zi},e_={33071:ss,33648:Ho,10497:ur},ad={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Dd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},mr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},qS={CUBICSPLINE:void 0,LINEAR:Hr,STEP:Vr},ld={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function YS(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Zr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:di})),s.DefaultMaterial}function ro(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Gs(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ZS(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function jS(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function KS(s){let e,t=s.extensions&&s.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+cd(t.attributes):e=s.indices+":"+cd(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+cd(s.targets[n]);return e}function cd(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Nd(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function JS(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var $S=new De,Ud=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new WS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new ml(this.options.manager):this.textureLoader=new xl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Qo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ro(r,a,i),Gs(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Os.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=ad[i.type],a=pa[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new ut(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=ad[i.type],c=pa[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,_=i.normalized===!0,g,m;if(d&&d!==h){let p=Math.floor(f/d),w="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,b=t.cache.get(w);b||(g=new c(a,p*d,i.count*d/u),b=new Zo(g,d/u),t.cache.add(w,b)),m=new jo(b,l,f%d/u,_)}else a===null?g=new c(i.count*l):g=new c(a,f,i.count*l),m=new ut(g,l,_);if(i.sparse!==void 0){let p=ad.SCALAR,w=pa[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,M=new w(o[1],b,i.sparse.count*p),A=new c(o[2],y,i.sparse.count*l);a!==null&&(m=new ut(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let S=0,R=M.length;S<R;S++){let v=M[S];if(m.setX(v,A[S*l]),l>=2&&m.setY(v,A[S*l+1]),l>=3&&m.setZ(v,A[S*l+2]),l>=4&&m.setW(v,A[S*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=_}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=Q0[f.magFilter]||mn,u.minFilter=Q0[f.minFilter]||Zi,u.wrapS=e_[f.wrapS]||ur,u.wrapT=e_[f.wrapT]||ur,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==pn&&u.minFilter!==mn,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(f,d){let _=f;t.isImageBitmapLoader===!0&&(_=function(g){let m=new cn(g);m.needsUpdate=!0,f(m)}),t.load(Os.resolveURL(h,r.path),_,void 0,d)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),Gs(h,o),h.userData.mimeType=o.mimeType||JS(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[tt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new $o,qn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Jo,qn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Zr}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[tt.KHR_MATERIALS_UNLIT]){let h=i[tt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Fe(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],gn),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,nn)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Wt);let u=r.alphaMode||ld.OPAQUE;if(u===ld.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===ld.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==pi&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Xe(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==pi&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==pi){let h=r.emissiveFactor;a.emissive=new Fe().setRGB(h[0],h[1],h[2],gn)}return r.emissiveTexture!==void 0&&o!==pi&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,nn)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Gs(h,r),t.associations.set(h,{materials:e}),r.extensions&&ro(i,h,r),h})}createUniqueName(e){let t=xt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return t_(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=KS(c),h=i[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=t_(new Un,c,t),i[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?YS(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,_=u.length;d<_;d++){let g=u[d],m=o[d],p,w=c[d];if(m.mode===Ii.TRIANGLES||m.mode===Ii.TRIANGLE_STRIP||m.mode===Ii.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new ll(g,w):new bt(g,w),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Ii.TRIANGLE_STRIP?p.geometry=od(p.geometry,Ll):m.mode===Ii.TRIANGLE_FAN&&(p.geometry=od(p.geometry,aa));else if(m.mode===Ii.LINES)p=new ul(g,w);else if(m.mode===Ii.LINE_STRIP)p=new Yr(g,w);else if(m.mode===Ii.LINE_LOOP)p=new hl(g,w);else if(m.mode===Ii.POINTS)p=new fl(g,w);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&jS(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Gs(p,r),m.extensions&&ro(i,p,m),t.assignFinalMaterial(p),h.push(p)}for(let d=0,_=h.length;d<_;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&ro(i,h[0],r),h[0];let f=new qi;r.extensions&&ro(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,_=h.length;d<_;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new ln(Vs.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new fs(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Gs(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new De;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new cl(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let d=i.channels[h],_=i.samplers[d.sampler],g=d.target,m=g.node,p=i.parameters!==void 0?i.parameters[_.input]:_.input,w=i.parameters!==void 0?i.parameters[_.output]:_.output;g.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",w)),c.push(_),u.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],_=h[2],g=h[3],m=h[4],p=[];for(let w=0,b=f.length;w<b;w++){let y=f[w],M=d[w],A=_[w],S=g[w],R=m[w];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let v=n._createAnimationTracks(y,M,A,S,R);if(v)for(let x=0;x<v.length;x++)p.push(v[x])}return new jr(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,$S)});for(let d=0,_=h.length;d<_;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Ko:c.length>1?u=new qi:c.length===1?u=c[0]:u=new kt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Gs(u,r),r.extensions&&ro(n,u,r),r.matrix!==void 0){let h=new De;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new qi;n.name&&(r.name=i.createUniqueName(n.name)),Gs(r,n),n.extensions&&ro(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[f,d]of i.associations)(f instanceof qn||f instanceof cn)&&h.set(f,d);return u.traverse(f=>{let d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];mr[r.path]===mr.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(mr[r.path]){case mr.weights:c=ls;break;case mr.rotation:c=cs;break;case mr.translation:case mr.scale:c=us;break;default:switch(n.itemSize){case 1:c=ls;break;case 2:case 3:default:c=us;break}break}let u=i.interpolation!==void 0?qS[i.interpolation]:Hr,h=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let _=new c(l[f]+"."+mr[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Nd(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof cs?Ld:nh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function QS(s,e,t){let n=e.attributes,i=new _n;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),a.normalized){let u=Nd(pa[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,l=new L;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,_=f.max;if(d!==void 0&&_!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(_[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(_[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(_[2]))),f.normalized){let g=Nd(pa[f.componentType]);l.multiplyScalar(g)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Xn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function t_(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=Dd[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return st.workingColorSpace!==gn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),Gs(s,e),QS(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?ZS(s,e.targets,t):s})}function Ws(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function u_(s,e){s.prototype=Object.create(e.prototype),s.prototype.constructor=s,s.__proto__=e}/*!
 * GSAP 3.13.0
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var ei={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},ga={duration:.5,overwrite:!1,delay:0},ep,yn,Dt,Li=1e8,Tt=1/Li,Gd=Math.PI*2,ew=Gd/4,tw=0,h_=Math.sqrt,nw=Math.cos,iw=Math.sin,on=function(e){return typeof e=="string"},Xt=function(e){return typeof e=="function"},qs=function(e){return typeof e=="number"},fh=function(e){return typeof e>"u"},_s=function(e){return typeof e=="object"},Qn=function(e){return e!==!1},tp=function(){return typeof window<"u"},ih=function(e){return Xt(e)||on(e)},f_=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Rn=Array.isArray,Wd=/(?:-?\.?\d|\.)+/gi,np=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,co=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Fd=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,ip=/[+-]=-?[.\d]+/,d_=/[^,'"\[\]\s]+/gi,sw=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Bt,ms,Xd,sp,vi={},ah={},p_,m_=function(e){return(ah=_a(e,vi))&&Cn},dh=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Zl=function(e,t){return!t&&console.warn(e)},g_=function(e,t){return e&&(vi[e]=t)&&ah&&(ah[e]=t)||vi},jl=function(){return 0},rw={suppressEvents:!0,isStart:!0,kill:!1},sh={suppressEvents:!0,kill:!1},ow={suppressEvents:!0},rp={},_r=[],qd={},__,Jn={},Od={},i_=30,rh=[],op="",ap=function(e){var t=e[0],n,i;if(_s(t)||Xt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=rh.length;i--&&!rh[i].targetTest(t););n=rh[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new hp(e[i],n)))||e.splice(i,1);return e},vr=function(e){return e._gsap||ap(Di(e))[0]._gsap},lp=function(e,t,n){return(n=e[t])&&Xt(n)?e[t]():fh(n)&&e.getAttribute&&e.getAttribute(t)||n},On=function(e,t){return(e=e.split(",")).forEach(t)||e},qt=function(e){return Math.round(e*1e5)/1e5||0},Qt=function(e){return Math.round(e*1e7)/1e7||0},uo=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},aw=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},lh=function(){var e=_r.length,t=_r.slice(0),n,i;for(qd={},_r.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},cp=function(e){return!!(e._initted||e._startAt||e.add)},v_=function(e,t,n,i){_r.length&&!yn&&lh(),e.render(t,n,i||!!(yn&&t<0&&cp(e))),_r.length&&!yn&&lh()},y_=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(d_).length<2?t:on(e)?e.trim():e},x_=function(e){return e},yi=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},lw=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},_a=function(e,t){for(var n in t)e[n]=t[n];return e},s_=function s(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=_s(t[n])?s(e[n]||(e[n]={}),t[n]):t[n]);return e},ch=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},Xl=function(e){var t=e.parent||Bt,n=e.keyframes?lw(Rn(e.keyframes)):yi;if(Qn(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},cw=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},b_=function(e,t,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=e[i],a;if(r)for(a=t[r];o&&o[r]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=o,t.parent=t._dp=e,t},ph=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=t._prev,o=t._next;r?r._next=o:e[n]===t&&(e[n]=o),o?o._prev=r:e[i]===t&&(e[i]=r),t._next=t._prev=t.parent=null},yr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},oo=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},uw=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Yd=function(e,t,n,i){return e._startAt&&(yn?e._startAt.revert(sh):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},hw=function s(e){return!e||e._ts&&s(e.parent)},r_=function(e){return e._repeat?va(e._tTime,e=e.duration()+e._rDelay)*e:0},va=function(e,t){var n=Math.floor(e=Qt(e/t));return e&&n===e?n-1:n},uh=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},mh=function(e){return e._end=Qt(e._start+(e._tDur/Math.abs(e._ts||e._rts||Tt)||0))},gh=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Qt(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),mh(e),n._dirty||oo(n,e)),e},M_=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=uh(e.rawTime(),t),(!t._dur||$l(0,t.totalDuration(),n)-t._tTime>Tt)&&t.render(n,!0)),oo(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Tt}},gs=function(e,t,n,i){return t.parent&&yr(t),t._start=Qt((qs(n)?n:n||e!==Bt?Pi(e,n,t):e._time)+t._delay),t._end=Qt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),b_(e,t,"_first","_last",e._sort?"_start":0),Zd(t)||(e._recent=t),i||M_(e,t),e._ts<0&&gh(e,e._tTime),e},S_=function(e,t){return(vi.ScrollTrigger||dh("scrollTrigger",t))&&vi.ScrollTrigger.create(t,e)},w_=function(e,t,n,i,r){if(pp(e,t,r),!e._initted)return 1;if(!n&&e._pt&&!yn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&__!==$n.frame)return _r.push(e),e._lazy=[r,i],1},fw=function s(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||s(t))},Zd=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},dw=function(e,t,n,i){var r=e.ratio,o=t<0||!t&&(!e._start&&fw(e)&&!(!e._initted&&Zd(e))||(e._ts<0||e._dp._ts<0)&&!Zd(e))?0:1,a=e._rDelay,l=0,c,u,h;if(a&&e._repeat&&(l=$l(0,e._tDur,t),u=va(l,a),e._yoyo&&u&1&&(o=1-o),u!==va(e._tTime,a)&&(r=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==r||yn||i||e._zTime===Tt||!t&&e._zTime){if(!e._initted&&w_(e,t,i,n,l))return;for(h=e._zTime,e._zTime=t||(n?Tt:0),n||(n=t&&!h),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&Yd(e,t,n,!0),e._onUpdate&&!n&&_i(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&_i(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&yr(e,1),!n&&!yn&&(_i(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},pw=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},ya=function(e,t,n,i){var r=e._repeat,o=Qt(t)||0,a=e._tTime/e._tDur;return a&&!i&&(e._time*=o/e._dur),e._dur=o,e._tDur=r?r<0?1e10:Qt(o*(r+1)+e._rDelay*r):o,a>0&&!i&&gh(e,e._tTime=e._tDur*a),e.parent&&mh(e),n||oo(e.parent,e),e},o_=function(e){return e instanceof vn?oo(e):ya(e,e._dur)},mw={_start:0,endTime:jl,totalDuration:jl},Pi=function s(e,t,n){var i=e.labels,r=e._recent||mw,o=e.duration()>=Li?r.endTime(!1):e._dur,a,l,c;return on(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?r:n).totalDuration()/100:1)):a<0?(t in i||(i[t]=o),i[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&n&&(l=l/100*(Rn(n)?n[0]:n).totalDuration()),a>1?s(e,t.substr(0,a-1),n)+l:o+l)):t==null?o:+t},ql=function(e,t,n){var i=qs(t[1]),r=(i?2:1)+(e<2?0:1),o=t[r],a,l;if(i&&(o.duration=t[1]),o.parent=n,e){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Qn(l.vars.inherit)&&l.parent;o.immediateRender=Qn(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[r-1]}return new jt(t[0],o,t[r+1])},xr=function(e,t){return e||e===0?t(e):t},$l=function(e,t,n){return n<e?e:n>t?t:n},xn=function(e,t){return!on(e)||!(t=sw.exec(e))?"":t[1]},gw=function(e,t,n){return xr(n,function(i){return $l(e,t,i)})},jd=[].slice,T_=function(e,t){return e&&_s(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&_s(e[0]))&&!e.nodeType&&e!==ms},_w=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var r;return on(i)&&!t||T_(i,1)?(r=n).push.apply(r,Di(i)):n.push(i)})||n},Di=function(e,t,n){return Dt&&!t&&Dt.selector?Dt.selector(e):on(e)&&!n&&(Xd||!xa())?jd.call((t||sp).querySelectorAll(e),0):Rn(e)?_w(e,n):T_(e)?jd.call(e,0):e?[e]:[]},Kd=function(e){return e=Di(e)[0]||Zl("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Di(t,n.querySelectorAll?n:n===e?Zl("Invalid scope")||sp.createElement("div"):e)}},A_=function(e){return e.sort(function(){return .5-Math.random()})},E_=function(e){if(Xt(e))return e;var t=_s(e)?e:{each:e},n=ao(t.ease),i=t.from||0,r=parseFloat(t.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=t.axis,u=i,h=i;return on(i)?u=h={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],h=i[1]),function(f,d,_){var g=(_||t).length,m=o[g],p,w,b,y,M,A,S,R,v;if(!m){if(v=t.grid==="auto"?0:(t.grid||[1,Li])[1],!v){for(S=-Li;S<(S=_[v++].getBoundingClientRect().left)&&v<g;);v<g&&v--}for(m=o[g]=[],p=l?Math.min(v,g)*u-.5:i%v,w=v===Li?0:l?g*h/v-.5:i/v|0,S=0,R=Li,A=0;A<g;A++)b=A%v-p,y=w-(A/v|0),m[A]=M=c?Math.abs(c==="y"?y:b):h_(b*b+y*y),M>S&&(S=M),M<R&&(R=M);i==="random"&&A_(m),m.max=S-R,m.min=R,m.v=g=(parseFloat(t.amount)||parseFloat(t.each)*(v>g?g-1:c?c==="y"?g/v:v:Math.max(v,g/v))||0)*(i==="edges"?-1:1),m.b=g<0?r-g:r,m.u=xn(t.amount||t.each)||0,n=n&&g<0?F_(n):n}return g=(m[f]-m.min)/m.max||0,Qt(m.b+(n?n(g):g)*m.v)+m.u}},Jd=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=Qt(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(qs(n)?0:xn(n))}},R_=function(e,t){var n=Rn(e),i,r;return!n&&_s(e)&&(i=n=e.radius||Li,e.values?(e=Di(e.values),(r=!qs(e[0]))&&(i*=i)):e=Jd(e.increment)),xr(t,n?Xt(e)?function(o){return r=e(o),Math.abs(r-o)<=i?r:o}:function(o){for(var a=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),c=Li,u=0,h=e.length,f,d;h--;)r?(f=e[h].x-a,d=e[h].y-l,f=f*f+d*d):f=Math.abs(e[h]-a),f<c&&(c=f,u=h);return u=!i||c<=i?e[u]:o,r||u===o||qs(o)?u:u+xn(o)}:Jd(e))},C_=function(e,t,n,i){return xr(Rn(e)?!t:n===!0?!!(n=0):!i,function(){return Rn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},vw=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(r,o){return o(r)},i)}},yw=function(e,t){return function(n){return e(parseFloat(n))+(t||xn(n))}},xw=function(e,t,n){return P_(e,t,0,1,n)},I_=function(e,t,n){return xr(n,function(i){return e[~~t(i)]})},bw=function s(e,t,n){var i=t-e;return Rn(e)?I_(e,s(0,e.length),t):xr(n,function(r){return(i+(r-e)%i)%i+e})},Mw=function s(e,t,n){var i=t-e,r=i*2;return Rn(e)?I_(e,s(0,e.length-1),t):xr(n,function(o){return o=(r+(o-e)%r)%r||0,e+(o>i?r-o:o)})},ba=function(e){for(var t=0,n="",i,r,o,a;~(i=e.indexOf("random(",t));)o=e.indexOf(")",i),a=e.charAt(i+7)==="[",r=e.substr(i+7,o-i-7).match(a?d_:Wd),n+=e.substr(t,i-t)+C_(a?r:+r[0],a?0:+r[1],+r[2]||1e-5),t=o+1;return n+e.substr(t,e.length-t)},P_=function(e,t,n,i,r){var o=t-e,a=i-n;return xr(r,function(l){return n+((l-e)/o*a||0)})},Sw=function s(e,t,n,i){var r=isNaN(e+t)?0:function(d){return(1-d)*e+d*t};if(!r){var o=on(e),a={},l,c,u,h,f;if(n===!0&&(i=1)&&(n=null),o)e={p:e},t={p:t};else if(Rn(e)&&!Rn(t)){for(u=[],h=e.length,f=h-2,c=1;c<h;c++)u.push(s(e[c-1],e[c]));h--,r=function(_){_*=h;var g=Math.min(f,~~_);return u[g](_-g)},n=t}else i||(e=_a(Rn(e)?[]:{},e));if(!u){for(l in t)fp.call(a,e,l,"get",t[l]);r=function(_){return _p(_,a)||(o?e.p:e)}}}return xr(n,r)},a_=function(e,t,n){var i=e.labels,r=Li,o,a,l;for(o in i)a=i[o]-t,a<0==!!n&&a&&r>(a=Math.abs(a))&&(l=o,r=a);return l},_i=function(e,t,n){var i=e.vars,r=i[t],o=Dt,a=e._ctx,l,c,u;if(r)return l=i[t+"Params"],c=i.callbackScope||e,n&&_r.length&&lh(),a&&(Dt=a),u=l?r.apply(c,l):r.call(c),Dt=o,u},Gl=function(e){return yr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!yn),e.progress()<1&&_i(e,"onInterrupt"),e},ma,L_=[],D_=function(e){if(e)if(e=!e.name&&e.default||e,tp()||e.headless){var t=e.name,n=Xt(e),i=t&&!n&&e.init?function(){this._props=[]}:e,r={init:jl,render:_p,add:fp,kill:Bw,modifier:kw,rawVars:0},o={targetTest:0,get:0,getSetter:_h,aliases:{},register:0};if(xa(),e!==i){if(Jn[t])return;yi(i,yi(ch(e,r),o)),_a(i.prototype,_a(r,ch(e,o))),Jn[i.prop=t]=i,e.targetTest&&(rh.push(i),rp[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}g_(t,i),e.register&&e.register(Cn,i,kn)}else L_.push(e)},wt=255,Wl={aqua:[0,wt,wt],lime:[0,wt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,wt],navy:[0,0,128],white:[wt,wt,wt],olive:[128,128,0],yellow:[wt,wt,0],orange:[wt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[wt,0,0],pink:[wt,192,203],cyan:[0,wt,wt],transparent:[wt,wt,wt,0]},kd=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*wt+.5|0},N_=function(e,t,n){var i=e?qs(e)?[e>>16,e>>8&wt,e&wt]:0:Wl.black,r,o,a,l,c,u,h,f,d,_;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Wl[e])i=Wl[e];else if(e.charAt(0)==="#"){if(e.length<6&&(r=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+r+r+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&wt,i&wt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&wt,e&wt]}else if(e.substr(0,3)==="hsl"){if(i=_=e.match(Wd),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,r=u*2-o,i.length>3&&(i[3]*=1),i[0]=kd(l+1/3,r,o),i[1]=kd(l,r,o),i[2]=kd(l-1/3,r,o);else if(~e.indexOf("="))return i=e.match(np),n&&i.length<4&&(i[3]=1),i}else i=e.match(Wd)||Wl.transparent;i=i.map(Number)}return t&&!_&&(r=i[0]/wt,o=i[1]/wt,a=i[2]/wt,h=Math.max(r,o,a),f=Math.min(r,o,a),u=(h+f)/2,h===f?l=c=0:(d=h-f,c=u>.5?d/(2-h-f):d/(h+f),l=h===r?(o-a)/d+(o<a?6:0):h===o?(a-r)/d+2:(r-o)/d+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},U_=function(e){var t=[],n=[],i=-1;return e.split(Xs).forEach(function(r){var o=r.match(co)||[];t.push.apply(t,o),n.push(i+=o.length+1)}),t.c=n,t},l_=function(e,t,n){var i="",r=(e+i).match(Xs),o=t?"hsla(":"rgba(",a=0,l,c,u,h;if(!r)return e;if(r=r.map(function(f){return(f=N_(f,t,1))&&o+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(u=U_(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(Xs,"1").split(co),h=c.length-1;a<h;a++)i+=c[a]+(~l.indexOf(a)?r.shift()||o+"0,0,0,0)":(u.length?u:r.length?r:n).shift());if(!c)for(c=e.split(Xs),h=c.length-1;a<h;a++)i+=c[a]+r[a];return i+c[h]},Xs=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Wl)s+="|"+e+"\\b";return new RegExp(s+")","gi")})(),ww=/hsl[a]?\(/,up=function(e){var t=e.join(" "),n;if(Xs.lastIndex=0,Xs.test(t))return n=ww.test(t),e[1]=l_(e[1],n),e[0]=l_(e[0],n,U_(e[1])),!0},Kl,$n=(function(){var s=Date.now,e=500,t=33,n=s(),i=n,r=1e3/240,o=r,a=[],l,c,u,h,f,d,_=function g(m){var p=s()-i,w=m===!0,b,y,M,A;if((p>e||p<0)&&(n+=p-t),i+=p,M=i-n,b=M-o,(b>0||w)&&(A=++h.frame,f=M-h.time*1e3,h.time=M=M/1e3,o+=b+(b>=r?4:r-b),y=1),w||(l=c(g)),y)for(d=0;d<a.length;d++)a[d](M,f,A,m)};return h={time:0,frame:0,tick:function(){_(!0)},deltaRatio:function(m){return f/(1e3/(m||60))},wake:function(){p_&&(!Xd&&tp()&&(ms=Xd=window,sp=ms.document||{},vi.gsap=Cn,(ms.gsapVersions||(ms.gsapVersions=[])).push(Cn.version),m_(ah||ms.GreenSockGlobals||!ms.gsap&&ms||{}),L_.forEach(D_)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),c=u||function(m){return setTimeout(m,o-h.time*1e3+1|0)},Kl=1,_(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Kl=0,c=jl},lagSmoothing:function(m,p){e=m||1/0,t=Math.min(p||33,e)},fps:function(m){r=1e3/(m||240),o=h.time*1e3+r},add:function(m,p,w){var b=p?function(y,M,A,S){m(y,M,A,S),h.remove(b)}:m;return h.remove(m),a[w?"unshift":"push"](b),xa(),b},remove:function(m,p){~(p=a.indexOf(m))&&a.splice(p,1)&&d>=p&&d--},_listeners:a},h})(),xa=function(){return!Kl&&$n.wake()},ot={},Tw=/^[\d.\-M][\d.\-,\s]/,Aw=/["']/g,Ew=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],r=1,o=n.length,a,l,c;r<o;r++)l=n[r],a=r!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[i]=isNaN(c)?c.replace(Aw,"").trim():+c,i=l.substr(a+1).trim();return t},Rw=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},Cw=function(e){var t=(e+"").split("("),n=ot[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[Ew(t[1])]:Rw(e).split(",").map(y_)):ot._CE&&Tw.test(e)?ot._CE("",e):n},F_=function(e){return function(t){return 1-e(1-t)}},O_=function s(e,t){for(var n=e._first,i;n;)n instanceof vn?s(n,t):n.vars.yoyoEase&&(!n._yoyo||!n._repeat)&&n._yoyo!==t&&(n.timeline?s(n.timeline,t):(i=n._ease,n._ease=n._yEase,n._yEase=i,n._yoyo=t)),n=n._next},ao=function(e,t){return e&&(Xt(e)?e:ot[e]||Cw(e))||t},ho=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var r={easeIn:t,easeOut:n,easeInOut:i},o;return On(e,function(a){ot[a]=vi[a]=r,ot[o=a.toLowerCase()]=n;for(var l in r)ot[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=ot[a+"."+l]=r[l]}),r},k_=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Bd=function s(e,t,n){var i=t>=1?t:1,r=(n||(e?.3:.45))/(t<1?t:1),o=r/Gd*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*iw((u-o)*r)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:k_(a);return r=Gd/r,l.config=function(c,u){return s(e,c,u)},l},zd=function s(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},i=e==="out"?n:e==="in"?function(r){return 1-n(1-r)}:k_(n);return i.config=function(r){return s(e,r)},i};On("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,e){var t=e<5?e+1:e;ho(s+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});ot.Linear.easeNone=ot.none=ot.Linear.easeIn;ho("Elastic",Bd("in"),Bd("out"),Bd());(function(s,e){var t=1/e,n=2*t,i=2.5*t,r=function(a){return a<t?s*a*a:a<n?s*Math.pow(a-1.5/e,2)+.75:a<i?s*(a-=2.25/e)*a+.9375:s*Math.pow(a-2.625/e,2)+.984375};ho("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);ho("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});ho("Circ",function(s){return-(h_(1-s*s)-1)});ho("Sine",function(s){return s===1?1:-nw(s*ew)+1});ho("Back",zd("in"),zd("out"),zd());ot.SteppedEase=ot.steps=vi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),r=t?1:0,o=1-Tt;return function(a){return((i*$l(0,o,a)|0)+r)*n}}};ga.ease=ot["quad.out"];On("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return op+=s+","+s+"Params,"});var hp=function(e,t){this.id=tw++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:lp,this.set=t?t.getSetter:_h},Jl=(function(){function s(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,ya(this,+t.duration,1,1),this.data=t.data,Dt&&(this._ctx=Dt,Dt.data.push(this)),Kl||$n.wake()}var e=s.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,ya(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(xa(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(gh(this,n),!r._dp||r.parent||M_(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&gs(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Tt||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),v_(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+r_(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+r_(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?va(this._tTime,r)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-Tt?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?uh(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-Tt?0:this._rts,this.totalTime($l(-Math.abs(this._delay),this.totalDuration(),r),i!==!1),mh(this),uw(this)},e.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(xa(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==Tt&&(this._tTime-=Tt)))),this):this._ps},e.startTime=function(n){if(arguments.length){this._start=n;var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&gs(i,this,n-this._delay),this}return this._start},e.endTime=function(n){return this._start+(Qn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?uh(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=ow);var i=yn;return yn=n,cp(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),yn=i,this},e.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,o_(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,o_(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(Pi(this,n),Qn(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Qn(i)),this._dur||(this._zTime=-Tt),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Tt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Tt,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-Tt)},e.eventCallback=function(n,i,r){var o=this.vars;return arguments.length>1?(i?(o[n]=i,r&&(o[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},e.then=function(n){var i=this;return new Promise(function(r){var o=Xt(n)?n:x_,a=function(){var c=i.then;i.then=null,Xt(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=c),r(o),i.then=c};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?a():i._prom=a})},e.kill=function(){Gl(this)},s})();yi(Jl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Tt,_prom:0,_ps:!1,_rts:1});var vn=(function(s){u_(e,s);function e(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=Qn(n.sortChildren),Bt&&gs(n.parent||Bt,Ws(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&S_(Ws(r),n.scrollTrigger),r}var t=e.prototype;return t.to=function(i,r,o){return ql(0,arguments,this),this},t.from=function(i,r,o){return ql(1,arguments,this),this},t.fromTo=function(i,r,o,a){return ql(2,arguments,this),this},t.set=function(i,r,o){return r.duration=0,r.parent=this,Xl(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new jt(i,r,Pi(this,o),1),this},t.call=function(i,r,o){return gs(this,jt.delayedCall(0,i,r),o)},t.staggerTo=function(i,r,o,a,l,c,u){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new jt(i,o,Pi(this,l)),this},t.staggerFrom=function(i,r,o,a,l,c,u){return o.runBackwards=1,Xl(o).immediateRender=Qn(o.immediateRender),this.staggerTo(i,r,o,a,l,c,u)},t.staggerFromTo=function(i,r,o,a,l,c,u,h){return a.startAt=o,Xl(a).immediateRender=Qn(a.immediateRender),this.staggerTo(i,r,a,l,c,u,h)},t.render=function(i,r,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:Qt(i),h=this._zTime<0!=i<0&&(this._initted||!c),f,d,_,g,m,p,w,b,y,M,A,S;if(this!==Bt&&u>l&&i>=0&&(u=l),u!==this._tTime||o||h){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),f=u,y=this._start,b=this._ts,p=!b,h&&(c||(a=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(A=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,r,o);if(f=Qt(u%m),u===l?(g=this._repeat,f=c):(M=Qt(u/m),g=~~M,g&&g===M&&(f=c,g--),f>c&&(f=c)),M=va(this._tTime,m),!a&&this._tTime&&M!==g&&this._tTime-M*m-this._dur<=0&&(M=g),A&&g&1&&(f=c-f,S=1),g!==M&&!this._lock){var R=A&&M&1,v=R===(A&&g&1);if(g<M&&(R=!R),a=R?0:u%c?c:u,this._lock=1,this.render(a||(S?0:Qt(g*m)),r,!c)._lock=0,this._tTime=u,!r&&this.parent&&_i(this,"onRepeat"),this.vars.repeatRefresh&&!S&&(this.invalidate()._lock=1),a&&a!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,v&&(this._lock=2,a=R?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!S&&this.invalidate()),this._lock=0,!this._ts&&!p)return this;O_(this,S)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(w=pw(this,Qt(a),Qt(f)),w&&(u-=f-(f=w._start))),this._tTime=u,this._time=f,this._act=!b,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&u&&!r&&!M&&(_i(this,"onStart"),this._tTime!==u))return this;if(f>=a&&i>=0)for(d=this._first;d;){if(_=d._next,(d._act||f>=d._start)&&d._ts&&w!==d){if(d.parent!==this)return this.render(i,r,o);if(d.render(d._ts>0?(f-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(f-d._start)*d._ts,r,o),f!==this._time||!this._ts&&!p){w=0,_&&(u+=this._zTime=-Tt);break}}d=_}else{d=this._last;for(var x=i<0?i:f;d;){if(_=d._prev,(d._act||x<=d._end)&&d._ts&&w!==d){if(d.parent!==this)return this.render(i,r,o);if(d.render(d._ts>0?(x-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(x-d._start)*d._ts,r,o||yn&&cp(d)),f!==this._time||!this._ts&&!p){w=0,_&&(u+=this._zTime=x?-Tt:Tt);break}}d=_}}if(w&&!r&&(this.pause(),w.render(f>=a?0:-Tt)._zTime=f>=a?1:-1,this._ts))return this._start=y,mh(this),this.render(i,r,o);this._onUpdate&&!r&&_i(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(y===this._start||Math.abs(b)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&yr(this,1),!r&&!(i<0&&!a)&&(u||a||!l)&&(_i(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,r){var o=this;if(qs(r)||(r=Pi(this,r,i)),!(i instanceof Jl)){if(Rn(i))return i.forEach(function(a){return o.add(a,r)}),this;if(on(i))return this.addLabel(i,r);if(Xt(i))i=jt.delayedCall(0,i);else return this}return this!==i?gs(this,i,r):this},t.getChildren=function(i,r,o,a){i===void 0&&(i=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-Li);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof jt?r&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,o)))),c=c._next;return l},t.getById=function(i){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===i)return r[o]},t.remove=function(i){return on(i)?this.removeLabel(i):Xt(i)?this.killTweensOf(i):(i.parent===this&&ph(this,i),i===this._recent&&(this._recent=this._last),oo(this))},t.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Qt($n.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},t.addLabel=function(i,r){return this.labels[i]=Pi(this,r),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,r,o){var a=jt.delayedCall(0,r||jl,o);return a.data="isPause",this._hasPause=1,gs(this,a,Pi(this,i))},t.removePause=function(i){var r=this._first;for(i=Pi(this,i);r;)r._start===i&&r.data==="isPause"&&yr(r),r=r._next},t.killTweensOf=function(i,r,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)gr!==a[l]&&a[l].kill(i,r);return this},t.getTweensOf=function(i,r){for(var o=[],a=Di(i),l=this._first,c=qs(r),u;l;)l instanceof jt?aw(l._targets,a)&&(c?(!gr||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&o.push(l):(u=l.getTweensOf(a,r)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(i,r){r=r||{};var o=this,a=Pi(o,i),l=r,c=l.startAt,u=l.onStart,h=l.onStartParams,f=l.immediateRender,d,_=jt.to(o,yi({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Tt,onStart:function(){if(o.pause(),!d){var m=r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());_._dur!==m&&ya(_,m,0,1).render(_._time,!0,!0),d=1}u&&u.apply(_,h||[])}},r));return f?_.render(0):_},t.tweenFromTo=function(i,r,o){return this.tweenTo(r,yi({startAt:{time:Pi(this,i)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),a_(this,Pi(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),a_(this,Pi(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Tt)},t.shiftChildren=function(i,r,o){o===void 0&&(o=0);for(var a=this._first,l=this.labels,c;a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(r)for(c in l)l[c]>=o&&(l[c]+=i);return oo(this)},t.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),oo(this)},t.totalDuration=function(i){var r=0,o=this,a=o._last,l=Li,c,u,h;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(h=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,gs(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(r-=u,(!h&&!o._dp||h&&h.smoothChildTiming)&&(o._start+=u/o._ts,o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>r&&a._ts&&(r=a._end),a=c;ya(o,o===Bt&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(i){if(Bt._ts&&(v_(Bt,uh(i,Bt)),__=$n.frame),$n.frame>=i_){i_+=ei.autoSleep||120;var r=Bt._first;if((!r||!r._ts)&&ei.autoSleep&&$n._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||$n.sleep()}}},e})(Jl);yi(vn.prototype,{_lock:0,_hasPause:0,_forcing:0});var Iw=function(e,t,n,i,r,o,a){var l=new kn(this._pt,e,t,0,1,gp,null,r),c=0,u=0,h,f,d,_,g,m,p,w;for(l.b=n,l.e=i,n+="",i+="",(p=~i.indexOf("random("))&&(i=ba(i)),o&&(w=[n,i],o(w,e,t),n=w[0],i=w[1]),f=n.match(Fd)||[];h=Fd.exec(i);)_=h[0],g=i.substring(c,h.index),d?d=(d+1)%5:g.substr(-5)==="rgba("&&(d=1),_!==f[u++]&&(m=parseFloat(f[u-1])||0,l._pt={_next:l._pt,p:g||u===1?g:",",s:m,c:_.charAt(1)==="="?uo(m,_)-m:parseFloat(_)-m,m:d&&d<4?Math.round:0},c=Fd.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(ip.test(i)||p)&&(l.e=0),this._pt=l,l},fp=function(e,t,n,i,r,o,a,l,c,u){Xt(i)&&(i=i(r||0,e,o));var h=e[t],f=n!=="get"?n:Xt(h)?c?e[t.indexOf("set")||!Xt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():h,d=Xt(h)?c?Uw:V_:mp,_;if(on(i)&&(~i.indexOf("random(")&&(i=ba(i)),i.charAt(1)==="="&&(_=uo(f,i)+(xn(f)||0),(_||_===0)&&(i=_))),!u||f!==i||$d)return!isNaN(f*i)&&i!==""?(_=new kn(this._pt,e,t,+f||0,i-(f||0),typeof h=="boolean"?Ow:H_,0,d),c&&(_.fp=c),a&&_.modifier(a,this,e),this._pt=_):(!h&&!(t in e)&&dh(t,i),Iw.call(this,e,t,f,i,d,l||ei.stringFilter,c))},Pw=function(e,t,n,i,r){if(Xt(e)&&(e=Yl(e,r,t,n,i)),!_s(e)||e.style&&e.nodeType||Rn(e)||f_(e))return on(e)?Yl(e,r,t,n,i):e;var o={},a;for(a in e)o[a]=Yl(e[a],r,t,n,i);return o},dp=function(e,t,n,i,r,o){var a,l,c,u;if(Jn[e]&&(a=new Jn[e]).init(r,a.rawVars?t[e]:Pw(t[e],i,r,o,n),n,i,o)!==!1&&(n._pt=l=new kn(n._pt,r,e,0,1,a.render,a,0,a.priority),n!==ma))for(c=n._ptLookup[n._targets.indexOf(r)],u=a._props.length;u--;)c[a._props[u]]=l;return a},gr,$d,pp=function s(e,t,n){var i=e.vars,r=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,h=i.yoyoEase,f=i.keyframes,d=i.autoRevert,_=e._dur,g=e._startAt,m=e._targets,p=e.parent,w=p&&p.data==="nested"?p.vars.targets:m,b=e._overwrite==="auto"&&!ep,y=e.timeline,M,A,S,R,v,x,C,D,N,O,G,k,X;if(y&&(!f||!r)&&(r="none"),e._ease=ao(r,ga.ease),e._yEase=h?F_(ao(h===!0?r:h,ga.ease)):0,h&&e._yoyo&&!e._repeat&&(h=e._yEase,e._yEase=e._ease,e._ease=h),e._from=!y&&!!i.runBackwards,!y||f&&!i.stagger){if(D=m[0]?vr(m[0]).harness:0,k=D&&i[D.prop],M=ch(i,rp),g&&(g._zTime<0&&g.progress(1),t<0&&u&&a&&!d?g.render(-1,!0):g.revert(u&&_?sh:rw),g._lazy=0),o){if(yr(e._startAt=jt.set(m,yi({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!g&&Qn(l),startAt:null,delay:0,onUpdate:c&&function(){return _i(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(yn||!a&&!d)&&e._startAt.revert(sh),a&&_&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&_&&!g){if(t&&(a=!1),S=yi({overwrite:!1,data:"isFromStart",lazy:a&&!g&&Qn(l),immediateRender:a,stagger:0,parent:p},M),k&&(S[D.prop]=k),yr(e._startAt=jt.set(m,S)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(yn?e._startAt.revert(sh):e._startAt.render(-1,!0)),e._zTime=t,!a)s(e._startAt,Tt,Tt);else if(!t)return}for(e._pt=e._ptCache=0,l=_&&Qn(l)||l&&!_,A=0;A<m.length;A++){if(v=m[A],C=v._gsap||ap(m)[A]._gsap,e._ptLookup[A]=O={},qd[C.id]&&_r.length&&lh(),G=w===m?A:w.indexOf(v),D&&(N=new D).init(v,k||M,e,G,w)!==!1&&(e._pt=R=new kn(e._pt,v,N.name,0,1,N.render,N,0,N.priority),N._props.forEach(function(B){O[B]=R}),N.priority&&(x=1)),!D||k)for(S in M)Jn[S]&&(N=dp(S,M,e,G,v,w))?N.priority&&(x=1):O[S]=R=fp.call(e,v,S,"get",M[S],G,w,0,i.stringFilter);e._op&&e._op[A]&&e.kill(v,e._op[A]),b&&e._pt&&(gr=e,Bt.killTweensOf(v,O,e.globalTime(t)),X=!e.parent,gr=0),e._pt&&l&&(qd[C.id]=1)}x&&vp(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!X,f&&t<=0&&y.render(Li,!0,!0)},Lw=function(e,t,n,i,r,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,h,f,d;if(!c)for(c=e._ptCache[t]=[],f=e._ptLookup,d=e._targets.length;d--;){if(u=f[d][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return $d=1,e.vars[t]="+=0",pp(e,a),$d=0,l?Zl(t+" not eligible for reset"):1;c.push(u)}for(d=c.length;d--;)h=c[d],u=h._pt||h,u.s=(i||i===0)&&!r?i:u.s+(i||0)+o*u.c,u.c=n-u.s,h.e&&(h.e=qt(n)+xn(h.e)),h.b&&(h.b=u.s+xn(h.b))},Dw=function(e,t){var n=e[0]?vr(e[0]).harness:0,i=n&&n.aliases,r,o,a,l;if(!i)return t;r=_a({},t);for(o in i)if(o in r)for(l=i[o].split(","),a=l.length;a--;)r[l[a]]=r[o];return r},Nw=function(e,t,n,i){var r=t.ease||i||"power1.inOut",o,a;if(Rn(t))a=n[e]||(n[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:r})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:r})},Yl=function(e,t,n,i,r){return Xt(e)?e.call(t,n,i,r):on(e)&&~e.indexOf("random(")?ba(e):e},B_=op+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",z_={};On(B_+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return z_[s]=1});var jt=(function(s){u_(e,s);function e(n,i,r,o){var a;typeof i=="number"&&(r.duration=i,i=r,r=null),a=s.call(this,o?i:Xl(i))||this;var l=a.vars,c=l.duration,u=l.delay,h=l.immediateRender,f=l.stagger,d=l.overwrite,_=l.keyframes,g=l.defaults,m=l.scrollTrigger,p=l.yoyoEase,w=i.parent||Bt,b=(Rn(n)||f_(n)?qs(n[0]):"length"in i)?[n]:Di(n),y,M,A,S,R,v,x,C;if(a._targets=b.length?ap(b):Zl("GSAP target "+n+" not found. https://gsap.com",!ei.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,_||f||ih(c)||ih(u)){if(i=a.vars,y=a.timeline=new vn({data:"nested",defaults:g||{},targets:w&&w.data==="nested"?w.vars.targets:b}),y.kill(),y.parent=y._dp=Ws(a),y._start=0,f||ih(c)||ih(u)){if(S=b.length,x=f&&E_(f),_s(f))for(R in f)~B_.indexOf(R)&&(C||(C={}),C[R]=f[R]);for(M=0;M<S;M++)A=ch(i,z_),A.stagger=0,p&&(A.yoyoEase=p),C&&_a(A,C),v=b[M],A.duration=+Yl(c,Ws(a),M,v,b),A.delay=(+Yl(u,Ws(a),M,v,b)||0)-a._delay,!f&&S===1&&A.delay&&(a._delay=u=A.delay,a._start+=u,A.delay=0),y.to(v,A,x?x(M,v,b):0),y._ease=ot.none;y.duration()?c=u=0:a.timeline=0}else if(_){Xl(yi(y.vars.defaults,{ease:"none"})),y._ease=ao(_.ease||i.ease||"none");var D=0,N,O,G;if(Rn(_))_.forEach(function(k){return y.to(b,k,">")}),y.duration();else{A={};for(R in _)R==="ease"||R==="easeEach"||Nw(R,_[R],A,_.easeEach);for(R in A)for(N=A[R].sort(function(k,X){return k.t-X.t}),D=0,M=0;M<N.length;M++)O=N[M],G={ease:O.e,duration:(O.t-(M?N[M-1].t:0))/100*c},G[R]=O.v,y.to(b,G,D),D+=G.duration;y.duration()<c&&y.to({},{duration:c-y.duration()})}}c||a.duration(c=y.duration())}else a.timeline=0;return d===!0&&!ep&&(gr=Ws(a),Bt.killTweensOf(b),gr=0),gs(w,Ws(a),r),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(h||!c&&!_&&a._start===Qt(w._time)&&Qn(h)&&hw(Ws(a))&&w.data!=="nested")&&(a._tTime=-Tt,a.render(Math.max(0,-u)||0)),m&&S_(Ws(a),m),a}var t=e.prototype;return t.render=function(i,r,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,h=i>l-Tt&&!u?l:i<Tt?0:i,f,d,_,g,m,p,w,b,y;if(!c)dw(this,i,r,o);else if(h!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(f=h,b=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(g*100+i,r,o);if(f=Qt(h%g),h===l?(_=this._repeat,f=c):(m=Qt(h/g),_=~~m,_&&_===m?(f=c,_--):f>c&&(f=c)),p=this._yoyo&&_&1,p&&(y=this._yEase,f=c-f),m=va(this._tTime,g),f===a&&!o&&this._initted&&_===m)return this._tTime=h,this;_!==m&&(b&&this._yEase&&O_(b,p),this.vars.repeatRefresh&&!p&&!this._lock&&f!==g&&this._initted&&(this._lock=o=1,this.render(Qt(g*_),!0).invalidate()._lock=0))}if(!this._initted){if(w_(this,u?i:f,o,r,h))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&_!==m))return this;if(c!==this._dur)return this.render(i,r,o)}if(this._tTime=h,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=w=(y||this._ease)(f/c),this._from&&(this.ratio=w=1-w),!a&&h&&!r&&!m&&(_i(this,"onStart"),this._tTime!==h))return this;for(d=this._pt;d;)d.r(w,d.d),d=d._next;b&&b.render(i<0?i:b._dur*b._ease(f/this._dur),r,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(u&&Yd(this,i,r,o),_i(this,"onUpdate")),this._repeat&&_!==m&&this.vars.onRepeat&&!r&&this.parent&&_i(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&Yd(this,i,!0,!0),(i||!c)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&yr(this,1),!r&&!(u&&!a)&&(h||a||p)&&(_i(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},t.resetTo=function(i,r,o,a,l){Kl||$n.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||pp(this,c),u=this._ease(c/this._dur),Lw(this,i,r,o,a,u,c,l)?this.resetTo(i,r,o,a,1):(gh(this,0),this.parent||b_(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Gl(this):this.scrollTrigger&&this.scrollTrigger.kill(!!yn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,gr&&gr.vars.overwrite!==!0)._first||Gl(this),this.parent&&o!==this.timeline.totalDuration()&&ya(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?Di(i):a,c=this._ptLookup,u=this._pt,h,f,d,_,g,m,p;if((!r||r==="all")&&cw(a,l))return r==="all"&&(this._pt=0),Gl(this);for(h=this._op=this._op||[],r!=="all"&&(on(r)&&(g={},On(r,function(w){return g[w]=1}),r=g),r=Dw(a,r)),p=a.length;p--;)if(~l.indexOf(a[p])){f=c[p],r==="all"?(h[p]=r,_=f,d={}):(d=h[p]=h[p]||{},_=r);for(g in _)m=f&&f[g],m&&((!("kill"in m.d)||m.d.kill(g)===!0)&&ph(this,m,"_pt"),delete f[g]),d!=="all"&&(d[g]=1)}return this._initted&&!this._pt&&u&&Gl(this),this},e.to=function(i,r){return new e(i,r,arguments[2])},e.from=function(i,r){return ql(1,arguments)},e.delayedCall=function(i,r,o,a){return new e(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(i,r,o){return ql(2,arguments)},e.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new e(i,r)},e.killTweensOf=function(i,r,o){return Bt.killTweensOf(i,r,o)},e})(Jl);yi(jt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});On("staggerTo,staggerFrom,staggerFromTo",function(s){jt[s]=function(){var e=new vn,t=jd.call(arguments,0);return t.splice(s==="staggerFromTo"?5:4,0,0),e[s].apply(e,t)}});var mp=function(e,t,n){return e[t]=n},V_=function(e,t,n){return e[t](n)},Uw=function(e,t,n,i){return e[t](i.fp,n)},Fw=function(e,t,n){return e.setAttribute(t,n)},_h=function(e,t){return Xt(e[t])?V_:fh(e[t])&&e.setAttribute?Fw:mp},H_=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Ow=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},gp=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},_p=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},kw=function(e,t,n,i){for(var r=this._pt,o;r;)o=r._next,r.p===i&&r.modifier(e,t,n),r=o},Bw=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?ph(this,t,"_pt"):t.dep||(n=1),t=i;return!n},zw=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},vp=function(e){for(var t=e._pt,n,i,r,o;t;){for(n=t._next,i=r;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:o)?t._prev._next=t:r=t,(t._next=i)?i._prev=t:o=t,t=n}e._pt=r},kn=(function(){function s(t,n,i,r,o,a,l,c,u){this.t=n,this.s=r,this.c=o,this.p=i,this.r=a||H_,this.d=l||this,this.set=c||mp,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=s.prototype;return e.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=zw,this.m=n,this.mt=r,this.tween=i},s})();On(op+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(s){return rp[s]=1});vi.TweenMax=vi.TweenLite=jt;vi.TimelineLite=vi.TimelineMax=vn;Bt=new vn({sortChildren:!1,defaults:ga,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});ei.stringFilter=up;var lo=[],oh={},Vw=[],c_=0,Hw=0,Vd=function(e){return(oh[e]||Vw).map(function(t){return t()})},Qd=function(){var e=Date.now(),t=[];e-c_>2&&(Vd("matchMediaInit"),lo.forEach(function(n){var i=n.queries,r=n.conditions,o,a,l,c;for(a in i)o=ms.matchMedia(i[a]).matches,o&&(l=1),o!==r[a]&&(r[a]=o,c=1);c&&(n.revert(),l&&t.push(n))}),Vd("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),c_=e,Vd("matchMedia"))},G_=(function(){function s(t,n){this.selector=n&&Kd(n),this.data=[],this._r=[],this.isReverted=!1,this.id=Hw++,t&&this.add(t)}var e=s.prototype;return e.add=function(n,i,r){Xt(n)&&(r=i,i=n,n=Xt);var o=this,a=function(){var c=Dt,u=o.selector,h;return c&&c!==o&&c.data.push(o),r&&(o.selector=Kd(r)),Dt=o,h=i.apply(o,arguments),Xt(h)&&o._r.push(h),Dt=c,o.selector=u,o.isReverted=!1,h};return o.last=a,n===Xt?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},e.ignore=function(n){var i=Dt;Dt=null,n(this),Dt=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof jt&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var r=this;if(n?(function(){for(var a=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof vn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof jt)&&c.revert&&c.revert(n);r._r.forEach(function(u){return u(n,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i)for(var o=lo.length;o--;)lo[o].id===this.id&&lo.splice(o,1)},e.revert=function(n){this.kill(n||{})},s})(),Gw=(function(){function s(t){this.contexts=[],this.scope=t,Dt&&Dt.data.push(this)}var e=s.prototype;return e.add=function(n,i,r){_s(n)||(n={matches:n});var o=new G_(0,r||this.scope),a=o.conditions={},l,c,u;Dt&&!o.selector&&(o.selector=Dt.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=ms.matchMedia(n[c]),l&&(lo.indexOf(o)<0&&lo.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(Qd):l.addEventListener("change",Qd)));return u&&i(o,function(h){return o.add(null,h)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),hh={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return D_(i)})},timeline:function(e){return new vn(e)},getTweensOf:function(e,t){return Bt.getTweensOf(e,t)},getProperty:function(e,t,n,i){on(e)&&(e=Di(e)[0]);var r=vr(e||{}).get,o=n?x_:y_;return n==="native"&&(n=""),e&&(t?o((Jn[t]&&Jn[t].get||r)(e,t,n,i)):function(a,l,c){return o((Jn[a]&&Jn[a].get||r)(e,a,l,c))})},quickSetter:function(e,t,n){if(e=Di(e),e.length>1){var i=e.map(function(u){return Cn.quickSetter(u,t,n)}),r=i.length;return function(u){for(var h=r;h--;)i[h](u)}}e=e[0]||{};var o=Jn[t],a=vr(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var h=new o;ma._pt=0,h.init(e,n?u+n:u,ma,0,[e]),h.render(1,h),ma._pt&&_p(1,ma)}:a.set(e,l);return o?c:function(u){return c(e,l,n?u+n:u,a,1)}},quickTo:function(e,t,n){var i,r=Cn.to(e,yi((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,u){return r.resetTo(t,l,c,u)};return o.tween=r,o},isTweening:function(e){return Bt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=ao(e.ease,ga.ease)),s_(ga,e||{})},config:function(e){return s_(ei,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,r=e.defaults,o=e.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!Jn[a]&&!vi[a]&&Zl(t+" effect requires "+a+" plugin.")}),Od[t]=function(a,l,c){return n(Di(a),yi(l||{},r),c)},o&&(vn.prototype[t]=function(a,l,c){return this.add(Od[t](a,_s(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){ot[e]=ao(t)},parseEase:function(e,t){return arguments.length?ao(e,t):ot},getById:function(e){return Bt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new vn(e),i,r;for(n.smoothChildTiming=Qn(e.smoothChildTiming),Bt.remove(n),n._dp=0,n._time=n._tTime=Bt._time,i=Bt._first;i;)r=i._next,(t||!(!i._dur&&i instanceof jt&&i.vars.onComplete===i._targets[0]))&&gs(n,i,i._start-i._delay),i=r;return gs(Bt,n,0),n},context:function(e,t){return e?new G_(e,t):Dt},matchMedia:function(e){return new Gw(e)},matchMediaRefresh:function(){return lo.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||Qd()},addEventListener:function(e,t){var n=oh[e]||(oh[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=oh[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:bw,wrapYoyo:Mw,distribute:E_,random:C_,snap:R_,normalize:xw,getUnit:xn,clamp:gw,splitColor:N_,toArray:Di,selector:Kd,mapRange:P_,pipe:vw,unitize:yw,interpolate:Sw,shuffle:A_},install:m_,effects:Od,ticker:$n,updateRoot:vn.updateRoot,plugins:Jn,globalTimeline:Bt,core:{PropTween:kn,globals:g_,Tween:jt,Timeline:vn,Animation:Jl,getCache:vr,_removeLinkedListItem:ph,reverting:function(){return yn},context:function(e){return e&&Dt&&(Dt.data.push(e),e._ctx=Dt),Dt},suppressOverwrites:function(e){return ep=e}}};On("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return hh[s]=jt[s]});$n.add(vn.updateRoot);ma=hh.to({},{duration:0});var Ww=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},Xw=function(e,t){var n=e._targets,i,r,o;for(i in t)for(r=n.length;r--;)o=e._ptLookup[r][i],o&&(o=o.d)&&(o._pt&&(o=Ww(o,i)),o&&o.modifier&&o.modifier(t[i],e,n[r],i))},Hd=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,r,o){o._onInit=function(a){var l,c;if(on(r)&&(l={},On(r,function(u){return l[u]=1}),r=l),t){l={};for(c in r)l[c]=t(r[c]);r=l}Xw(a,r)}}}},Cn=hh.registerPlugin({name:"attr",init:function(e,t,n,i,r){var o,a,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],i,r,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)yn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Hd("roundProps",Jd),Hd("modifiers"),Hd("snap",R_))||hh;jt.version=vn.version=Cn.version="3.13.0";p_=1;tp()&&xa();var qw=ot.Power0,Yw=ot.Power1,Zw=ot.Power2,jw=ot.Power3,Kw=ot.Power4,Jw=ot.Linear,$w=ot.Quad,Qw=ot.Cubic,eT=ot.Quart,tT=ot.Quint,nT=ot.Strong,iT=ot.Elastic,sT=ot.Back,rT=ot.SteppedEase,oT=ot.Bounce,aT=ot.Sine,lT=ot.Expo,cT=ot.Circ;/*!
 * CSSPlugin 3.13.0
 * https://gsap.com
 *
 * Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var W_,br,Sa,wp,go,uT,X_,Tp,hT=function(){return typeof window<"u"},Zs={},mo=180/Math.PI,wa=Math.PI/180,Ma=Math.atan2,q_=1e8,Ap=/([A-Z])/g,fT=/(left|right|width|margin|padding|x)/i,dT=/[\s,\(]\S/,vs={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},xp=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},pT=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},mT=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},gT=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},ev=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},tv=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},_T=function(e,t,n){return e.style[t]=n},vT=function(e,t,n){return e.style.setProperty(t,n)},yT=function(e,t,n){return e._gsap[t]=n},xT=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},bT=function(e,t,n,i,r){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(r,o)},MT=function(e,t,n,i,r){var o=e._gsap;o[t]=n,o.renderTransform(r,o)},zt="transform",ti=zt+"Origin",ST=function s(e,t){var n=this,i=this.target,r=i.style,o=i._gsap;if(e in Zs&&r){if(this.tfm=this.tfm||{},e!=="transform")e=vs[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=Ys(i,a)}):this.tfm[e]=o.x?o[e]:Ys(i,e),e===ti&&(this.tfm.zOrigin=o.zOrigin);else return vs.transform.split(",").forEach(function(a){return s.call(n,a,t)});if(this.props.indexOf(zt)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(ti,t,"")),e=zt}(r||t)&&this.props.push(e,t,r[e])},nv=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},wT=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,r,o;for(r=0;r<e.length;r+=3)e[r+1]?e[r+1]===2?t[e[r]](e[r+2]):t[e[r]]=e[r+2]:e[r+2]?n[e[r]]=e[r+2]:n.removeProperty(e[r].substr(0,2)==="--"?e[r]:e[r].replace(Ap,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),r=Tp(),(!r||!r.isStart)&&!n[zt]&&(nv(n),i.zOrigin&&n[ti]&&(n[ti]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},iv=function(e,t){var n={target:e,props:[],revert:wT,save:ST};return e._gsap||Cn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},sv,bp=function(e,t){var n=br.createElementNS?br.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):br.createElement(e);return n&&n.style?n:br.createElement(e)},Ni=function s(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(Ap,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&s(e,Ta(t)||t,1)||""},Y_="O,Moz,ms,Ms,Webkit".split(","),Ta=function(e,t,n){var i=t||go,r=i.style,o=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(Y_[o]+e in r););return o<0?null:(o===3?"ms":o>=0?Y_[o]:"")+e},Mp=function(){hT()&&window.document&&(W_=window,br=W_.document,Sa=br.documentElement,go=bp("div")||{style:{}},uT=bp("div"),zt=Ta(zt),ti=zt+"Origin",go.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",sv=!!Ta("perspective"),Tp=Cn.core.reverting,wp=1)},Z_=function(e){var t=e.ownerSVGElement,n=bp("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),r;i.style.display="block",n.appendChild(i),Sa.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),Sa.removeChild(n),r},j_=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},rv=function(e){var t,n;try{t=e.getBBox()}catch{t=Z_(e),n=1}return t&&(t.width||t.height)||n||(t=Z_(e)),t&&!t.width&&!t.x&&!t.y?{x:+j_(e,["x","cx","x1"])||0,y:+j_(e,["y","cy","y1"])||0,width:0,height:0}:t},ov=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&rv(e))},_o=function(e,t){if(t){var n=e.style,i;t in Zs&&t!==ti&&(t=zt),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(Ap,"-$1").toLowerCase())):n.removeAttribute(t)}},Mr=function(e,t,n,i,r,o){var a=new kn(e._pt,t,n,0,1,o?tv:ev);return e._pt=a,a.b=i,a.e=r,e._props.push(n),a},K_={deg:1,rad:1,turn:1},TT={grid:1,flex:1},Sr=function s(e,t,n,i){var r=parseFloat(n)||0,o=(n+"").trim().substr((r+"").length)||"px",a=go.style,l=fT.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),h=100,f=i==="px",d=i==="%",_,g,m,p;if(i===o||!r||K_[i]||K_[o])return r;if(o!=="px"&&!f&&(r=s(e,t,n,"px")),p=e.getCTM&&ov(e),(d||o==="%")&&(Zs[t]||~t.indexOf("adius")))return _=p?e.getBBox()[l?"width":"height"]:e[u],qt(d?r/_*h:r/100*_);if(a[l?"width":"height"]=h+(f?o:i),g=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,p&&(g=(e.ownerSVGElement||{}).parentNode),(!g||g===br||!g.appendChild)&&(g=br.body),m=g._gsap,m&&d&&m.width&&l&&m.time===$n.time&&!m.uncache)return qt(r/m.width*h);if(d&&(t==="height"||t==="width")){var w=e.style[t];e.style[t]=h+i,_=e[u],w?e.style[t]=w:_o(e,t)}else(d||o==="%")&&!TT[Ni(g,"display")]&&(a.position=Ni(e,"position")),g===e&&(a.position="static"),g.appendChild(go),_=go[u],g.removeChild(go),a.position="absolute";return l&&d&&(m=vr(g),m.time=$n.time,m.width=g[u]),qt(f?_*r/h:_&&r?h/_*r:0)},Ys=function(e,t,n,i){var r;return wp||Mp(),t in vs&&t!=="transform"&&(t=vs[t],~t.indexOf(",")&&(t=t.split(",")[0])),Zs[t]&&t!=="transform"?(r=tc(e,i),r=t!=="transformOrigin"?r[t]:r.svg?r.origin:yh(Ni(e,ti))+" "+r.zOrigin+"px"):(r=e.style[t],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=vh[t]&&vh[t](e,t,n)||Ni(e,t)||lp(e,t)||(t==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?Sr(e,t,r,n)+n:r},AT=function(e,t,n,i){if(!n||n==="none"){var r=Ta(t,e,1),o=r&&Ni(e,r,1);o&&o!==n?(t=r,n=o):t==="borderColor"&&(n=Ni(e,"borderTopColor"))}var a=new kn(this._pt,e.style,t,0,1,gp),l=0,c=0,u,h,f,d,_,g,m,p,w,b,y,M;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Ni(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(g=e.style[t],e.style[t]=i,i=Ni(e,t)||i,g?e.style[t]=g:_o(e,t)),u=[n,i],up(u),n=u[0],i=u[1],f=n.match(co)||[],M=i.match(co)||[],M.length){for(;h=co.exec(i);)m=h[0],w=i.substring(l,h.index),_?_=(_+1)%5:(w.substr(-5)==="rgba("||w.substr(-5)==="hsla(")&&(_=1),m!==(g=f[c++]||"")&&(d=parseFloat(g)||0,y=g.substr((d+"").length),m.charAt(1)==="="&&(m=uo(d,m)+y),p=parseFloat(m),b=m.substr((p+"").length),l=co.lastIndex-b.length,b||(b=b||ei.units[t]||y,l===i.length&&(i+=b,a.e+=b)),y!==b&&(d=Sr(e,t,g,b)||0),a._pt={_next:a._pt,p:w||c===1?w:",",s:d,c:p-d,m:_&&_<4||t==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=t==="display"&&i==="none"?tv:ev;return ip.test(i)&&(a.e=0),this._pt=a,a},J_={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},ET=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=J_[n]||n,t[1]=J_[i]||i,t.join(" ")},RT=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,r=t.u,o=n._gsap,a,l,c;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)a=r[c],Zs[a]&&(l=1,a=a==="transformOrigin"?ti:zt),_o(n,a);l&&(_o(n,zt),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",tc(n,1),o.uncache=1,nv(i)))}},vh={clearProps:function(e,t,n,i,r){if(r.data!=="isFromStart"){var o=e._pt=new kn(e._pt,t,n,0,0,RT);return o.u=i,o.pr=-10,o.tween=r,e._props.push(n),1}}},ec=[1,0,0,1,0,0],av={},lv=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},$_=function(e){var t=Ni(e,zt);return lv(t)?ec:t.substr(7).match(np).map(qt)},Ep=function(e,t){var n=e._gsap||vr(e),i=e.style,r=$_(e),o,a,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?ec:r):(r===ec&&!e.offsetParent&&e!==Sa&&!n.svg&&(l=i.display,i.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,Sa.appendChild(e)),r=$_(e),l?i.display=l:_o(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):Sa.removeChild(e))),t&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Sp=function(e,t,n,i,r,o){var a=e._gsap,l=r||Ep(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,h=a.xOffset||0,f=a.yOffset||0,d=l[0],_=l[1],g=l[2],m=l[3],p=l[4],w=l[5],b=t.split(" "),y=parseFloat(b[0])||0,M=parseFloat(b[1])||0,A,S,R,v;n?l!==ec&&(S=d*m-_*g)&&(R=y*(m/S)+M*(-g/S)+(g*w-m*p)/S,v=y*(-_/S)+M*(d/S)-(d*w-_*p)/S,y=R,M=v):(A=rv(e),y=A.x+(~b[0].indexOf("%")?y/100*A.width:y),M=A.y+(~(b[1]||b[0]).indexOf("%")?M/100*A.height:M)),i||i!==!1&&a.smooth?(p=y-c,w=M-u,a.xOffset=h+(p*d+w*g)-p,a.yOffset=f+(p*_+w*m)-w):a.xOffset=a.yOffset=0,a.xOrigin=y,a.yOrigin=M,a.smooth=!!i,a.origin=t,a.originIsAbsolute=!!n,e.style[ti]="0px 0px",o&&(Mr(o,a,"xOrigin",c,y),Mr(o,a,"yOrigin",u,M),Mr(o,a,"xOffset",h,a.xOffset),Mr(o,a,"yOffset",f,a.yOffset)),e.setAttribute("data-svg-origin",y+" "+M)},tc=function(e,t){var n=e._gsap||new hp(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,r=n.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=Ni(e,ti)||"0",u,h,f,d,_,g,m,p,w,b,y,M,A,S,R,v,x,C,D,N,O,G,k,X,B,Q,te,ge,Re,Ye,ue,Y;return u=h=f=g=m=p=w=b=y=0,d=_=1,n.svg=!!(e.getCTM&&ov(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[zt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[zt]!=="none"?l[zt]:"")),i.scale=i.rotate=i.translate="none"),S=Ep(e,n.svg),n.svg&&(n.uncache?(B=e.getBBox(),c=n.xOrigin-B.x+"px "+(n.yOrigin-B.y)+"px",X=""):X=!t&&e.getAttribute("data-svg-origin"),Sp(e,X||c,!!X||n.originIsAbsolute,n.smooth!==!1,S)),M=n.xOrigin||0,A=n.yOrigin||0,S!==ec&&(C=S[0],D=S[1],N=S[2],O=S[3],u=G=S[4],h=k=S[5],S.length===6?(d=Math.sqrt(C*C+D*D),_=Math.sqrt(O*O+N*N),g=C||D?Ma(D,C)*mo:0,w=N||O?Ma(N,O)*mo+g:0,w&&(_*=Math.abs(Math.cos(w*wa))),n.svg&&(u-=M-(M*C+A*N),h-=A-(M*D+A*O))):(Y=S[6],Ye=S[7],te=S[8],ge=S[9],Re=S[10],ue=S[11],u=S[12],h=S[13],f=S[14],R=Ma(Y,Re),m=R*mo,R&&(v=Math.cos(-R),x=Math.sin(-R),X=G*v+te*x,B=k*v+ge*x,Q=Y*v+Re*x,te=G*-x+te*v,ge=k*-x+ge*v,Re=Y*-x+Re*v,ue=Ye*-x+ue*v,G=X,k=B,Y=Q),R=Ma(-N,Re),p=R*mo,R&&(v=Math.cos(-R),x=Math.sin(-R),X=C*v-te*x,B=D*v-ge*x,Q=N*v-Re*x,ue=O*x+ue*v,C=X,D=B,N=Q),R=Ma(D,C),g=R*mo,R&&(v=Math.cos(R),x=Math.sin(R),X=C*v+D*x,B=G*v+k*x,D=D*v-C*x,k=k*v-G*x,C=X,G=B),m&&Math.abs(m)+Math.abs(g)>359.9&&(m=g=0,p=180-p),d=qt(Math.sqrt(C*C+D*D+N*N)),_=qt(Math.sqrt(k*k+Y*Y)),R=Ma(G,k),w=Math.abs(R)>2e-4?R*mo:0,y=ue?1/(ue<0?-ue:ue):0),n.svg&&(X=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!lv(Ni(e,zt)),X&&e.setAttribute("transform",X))),Math.abs(w)>90&&Math.abs(w)<270&&(r?(d*=-1,w+=g<=0?180:-180,g+=g<=0?180:-180):(_*=-1,w+=w<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=h-((n.yPercent=h&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=f+o,n.scaleX=qt(d),n.scaleY=qt(_),n.rotation=qt(g)+a,n.rotationX=qt(m)+a,n.rotationY=qt(p)+a,n.skewX=w+a,n.skewY=b+a,n.transformPerspective=y+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[ti]=yh(c)),n.xOffset=n.yOffset=0,n.force3D=ei.force3D,n.renderTransform=n.svg?IT:sv?cv:CT,n.uncache=0,n},yh=function(e){return(e=e.split(" "))[0]+" "+e[1]},yp=function(e,t,n){var i=xn(t);return qt(parseFloat(t)+parseFloat(Sr(e,"x",n+"px",i)))+i},CT=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,cv(e,t)},fo="0deg",Ql="0px",po=") ",cv=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,h=n.rotationX,f=n.skewX,d=n.skewY,_=n.scaleX,g=n.scaleY,m=n.transformPerspective,p=n.force3D,w=n.target,b=n.zOrigin,y="",M=p==="auto"&&e&&e!==1||p===!0;if(b&&(h!==fo||u!==fo)){var A=parseFloat(u)*wa,S=Math.sin(A),R=Math.cos(A),v;A=parseFloat(h)*wa,v=Math.cos(A),o=yp(w,o,S*v*-b),a=yp(w,a,-Math.sin(A)*-b),l=yp(w,l,R*v*-b+b)}m!==Ql&&(y+="perspective("+m+po),(i||r)&&(y+="translate("+i+"%, "+r+"%) "),(M||o!==Ql||a!==Ql||l!==Ql)&&(y+=l!==Ql||M?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+po),c!==fo&&(y+="rotate("+c+po),u!==fo&&(y+="rotateY("+u+po),h!==fo&&(y+="rotateX("+h+po),(f!==fo||d!==fo)&&(y+="skew("+f+", "+d+po),(_!==1||g!==1)&&(y+="scale("+_+", "+g+po),w.style[zt]=y||"translate(0, 0)"},IT=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,h=n.scaleX,f=n.scaleY,d=n.target,_=n.xOrigin,g=n.yOrigin,m=n.xOffset,p=n.yOffset,w=n.forceCSS,b=parseFloat(o),y=parseFloat(a),M,A,S,R,v;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=wa,c*=wa,M=Math.cos(l)*h,A=Math.sin(l)*h,S=Math.sin(l-c)*-f,R=Math.cos(l-c)*f,c&&(u*=wa,v=Math.tan(c-u),v=Math.sqrt(1+v*v),S*=v,R*=v,u&&(v=Math.tan(u),v=Math.sqrt(1+v*v),M*=v,A*=v)),M=qt(M),A=qt(A),S=qt(S),R=qt(R)):(M=h,R=f,A=S=0),(b&&!~(o+"").indexOf("px")||y&&!~(a+"").indexOf("px"))&&(b=Sr(d,"x",o,"px"),y=Sr(d,"y",a,"px")),(_||g||m||p)&&(b=qt(b+_-(_*M+g*S)+m),y=qt(y+g-(_*A+g*R)+p)),(i||r)&&(v=d.getBBox(),b=qt(b+i/100*v.width),y=qt(y+r/100*v.height)),v="matrix("+M+","+A+","+S+","+R+","+b+","+y+")",d.setAttribute("transform",v),w&&(d.style[zt]=v)},PT=function(e,t,n,i,r){var o=360,a=on(r),l=parseFloat(r)*(a&&~r.indexOf("rad")?mo:1),c=l-i,u=i+c+"deg",h,f;return a&&(h=r.split("_")[1],h==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),h==="cw"&&c<0?c=(c+o*q_)%o-~~(c/o)*o:h==="ccw"&&c>0&&(c=(c-o*q_)%o-~~(c/o)*o)),e._pt=f=new kn(e._pt,t,n,i,c,pT),f.e=u,f.u="deg",e._props.push(n),f},Q_=function(e,t){for(var n in t)e[n]=t[n];return e},LT=function(e,t,n){var i=Q_({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,h,f,d,_;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[zt]=t,a=tc(n,1),_o(n,zt),n.setAttribute("transform",c)):(c=getComputedStyle(n)[zt],o[zt]=t,a=tc(n,1),o[zt]=c);for(l in Zs)c=i[l],u=a[l],c!==u&&r.indexOf(l)<0&&(d=xn(c),_=xn(u),h=d!==_?Sr(n,l,c,_):parseFloat(c),f=parseFloat(u),e._pt=new kn(e._pt,a,l,h,f-h,xp),e._pt.u=_||0,e._props.push(l));Q_(a,i)};On("padding,margin,Width,Radius",function(s,e){var t="Top",n="Right",i="Bottom",r="Left",o=(e<3?[t,n,i,r]:[t+r,t+n,i+n,i+r]).map(function(a){return e<2?s+a:"border"+a+s});vh[e>1?"border"+s:s]=function(a,l,c,u,h){var f,d;if(arguments.length<4)return f=o.map(function(_){return Ys(a,_,c)}),d=f.join(" "),d.split(f[0]).length===5?f[0]:d;f=(u+"").split(" "),d={},o.forEach(function(_,g){return d[_]=f[g]=f[g]||f[(g-1)/2|0]}),a.init(l,d,h)}});var Rp={name:"css",register:Mp,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,r){var o=this._props,a=e.style,l=n.vars.startAt,c,u,h,f,d,_,g,m,p,w,b,y,M,A,S,R;wp||Mp(),this.styles=this.styles||iv(e),R=this.styles.props,this.tween=n;for(g in t)if(g!=="autoRound"&&(u=t[g],!(Jn[g]&&dp(g,t,n,i,e,r)))){if(d=typeof u,_=vh[g],d==="function"&&(u=u.call(n,i,e,r),d=typeof u),d==="string"&&~u.indexOf("random(")&&(u=ba(u)),_)_(this,e,g,u,n)&&(S=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(g)+"").trim(),u+="",Xs.lastIndex=0,Xs.test(c)||(m=xn(c),p=xn(u)),p?m!==p&&(c=Sr(e,g,c,p)+p):m&&(u+=m),this.add(a,"setProperty",c,u,i,r,0,0,g),o.push(g),R.push(g,0,a[g]);else if(d!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(n,i,e,r):l[g],on(c)&&~c.indexOf("random(")&&(c=ba(c)),xn(c+"")||c==="auto"||(c+=ei.units[g]||xn(Ys(e,g))||""),(c+"").charAt(1)==="="&&(c=Ys(e,g))):c=Ys(e,g),f=parseFloat(c),w=d==="string"&&u.charAt(1)==="="&&u.substr(0,2),w&&(u=u.substr(2)),h=parseFloat(u),g in vs&&(g==="autoAlpha"&&(f===1&&Ys(e,"visibility")==="hidden"&&h&&(f=0),R.push("visibility",0,a.visibility),Mr(this,a,"visibility",f?"inherit":"hidden",h?"inherit":"hidden",!h)),g!=="scale"&&g!=="transform"&&(g=vs[g],~g.indexOf(",")&&(g=g.split(",")[0]))),b=g in Zs,b){if(this.styles.save(g),d==="string"&&u.substring(0,6)==="var(--"&&(u=Ni(e,u.substring(4,u.indexOf(")"))),h=parseFloat(u)),y||(M=e._gsap,M.renderTransform&&!t.parseTransform||tc(e,t.parseTransform),A=t.smoothOrigin!==!1&&M.smooth,y=this._pt=new kn(this._pt,a,zt,0,1,M.renderTransform,M,0,-1),y.dep=1),g==="scale")this._pt=new kn(this._pt,M,"scaleY",M.scaleY,(w?uo(M.scaleY,w+h):h)-M.scaleY||0,xp),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){R.push(ti,0,a[ti]),u=ET(u),M.svg?Sp(e,u,0,A,0,this):(p=parseFloat(u.split(" ")[2])||0,p!==M.zOrigin&&Mr(this,M,"zOrigin",M.zOrigin,p),Mr(this,a,g,yh(c),yh(u)));continue}else if(g==="svgOrigin"){Sp(e,u,1,A,0,this);continue}else if(g in av){PT(this,M,g,f,w?uo(f,w+u):u);continue}else if(g==="smoothOrigin"){Mr(this,M,"smooth",M.smooth,u);continue}else if(g==="force3D"){M[g]=u;continue}else if(g==="transform"){LT(this,u,e);continue}}else g in a||(g=Ta(g)||g);if(b||(h||h===0)&&(f||f===0)&&!dT.test(u)&&g in a)m=(c+"").substr((f+"").length),h||(h=0),p=xn(u)||(g in ei.units?ei.units[g]:m),m!==p&&(f=Sr(e,g,c,p)),this._pt=new kn(this._pt,b?M:a,g,f,(w?uo(f,w+h):h)-f,!b&&(p==="px"||g==="zIndex")&&t.autoRound!==!1?gT:xp),this._pt.u=p||0,m!==p&&p!=="%"&&(this._pt.b=c,this._pt.r=mT);else if(g in a)AT.call(this,e,g,c,w?w+u:u);else if(g in e)this.add(e,g,c||e[g],w?w+u:u,i,r);else if(g!=="parseTransform"){dh(g,u);continue}b||(g in a?R.push(g,0,a[g]):typeof e[g]=="function"?R.push(g,2,e[g]()):R.push(g,1,c||e[g])),o.push(g)}}S&&vp(this)},render:function(e,t){if(t.tween._time||!Tp())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:Ys,aliases:vs,getSetter:function(e,t,n){var i=vs[t];return i&&i.indexOf(",")<0&&(t=i),t in Zs&&t!==ti&&(e._gsap.x||Ys(e,"x"))?n&&X_===n?t==="scale"?xT:yT:(X_=n||{})&&(t==="scale"?bT:MT):e.style&&!fh(e.style[t])?_T:~t.indexOf("-")?vT:_h(e,t)},core:{_removeProperty:_o,_getMatrix:Ep}};Cn.utils.checkPrefix=Ta;Cn.core.getStyleSaver=iv;(function(s,e,t,n){var i=On(s+","+e+","+t,function(r){Zs[r]=1});On(e,function(r){ei.units[r]="deg",av[r]=1}),vs[i[13]]=s+","+e,On(n,function(r){var o=r.split(":");vs[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");On("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){ei.units[s]="px"});Cn.registerPlugin(Rp);var ni=Cn.registerPlugin(Rp)||Cn,G3=ni.core.Tween;var Cp={"10":[1281.1807,441.6121],"11":[423.2194,931.2166],"12":[498,905.6342],"13":[1028.9223,464.939],"14":[202,571.9144],"15":[404,548.1105],"16":[383,480.7541],"01":[306.6278,407.8263],"02":[459.424,316.4529],"03":[160,459.7567],"04":[1414.8543,461.1362],"05":[1230.7363,559.3787],"06":[1270.6878,680.1384],"07":[1300.9459,581.3514],"08":[1395.3518,597.3648],"09":[1387.8239,706.8597],A:[168,364.6112],B:[1115.8964,216.0772],C:[1395.9108,281.4312],D:[1074.1771,352.627],E:[279,822.6868],F:[300,564.924],G:[395.3547,117.7985],H:[319,984.89],I:[605,389.2234]};var vo=[{id:"01",key:"screen_reel",type:"portfolio",node:"HIT_screen_reel",anchor:[301,386],marker:[304,285],elbows:[],polygon:[[208,350],[395,318],[424,465],[232,505]],ru:{object:"\u041E\u0441\u043D\u043E\u0432\u043D\u043E\u0439 \u043C\u043E\u043D\u0438\u0442\u043E\u0440",title:"\u0428\u043E\u0443\u0440\u0438\u043B",body:"\u0417\u0434\u0435\u0441\u044C \u043C\u043E\u0436\u043D\u043E \u0431\u0443\u0434\u0435\u0442 \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043F\u043E\u0434\u0431\u043E\u0440\u043A\u0443 \u043C\u043E\u0438\u0445 \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0445 \u0448\u043E\u0442\u043E\u0432. \u0414\u043B\u044F \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0444\u0440\u0430\u0433\u043C\u0435\u043D\u0442\u0430 \u044F \u0443\u043A\u0430\u0436\u0443 \u043F\u0440\u043E\u0435\u043A\u0442 \u0438 \u0441\u0432\u043E\u044E \u0440\u043E\u043B\u044C.",note:"\u0412\u0438\u0434\u0435\u043E \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u043E."},en:{object:"Main monitor",title:"Showreel",body:"This is where you\u2019ll be able to watch my reel. Each shot will have a production credit and a note about my role.",note:"Video pending."},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u044D\u043A\u0440\u0430\u043D \u0441\u043B\u0435\u0432\u0430",action:"\u041F\u043B\u0435\u0435\u0440 \u0438 \u0441\u043F\u0438\u0441\u043E\u043A \u043B\u0438\u0447\u043D\u044B\u0445 \u0448\u043E\u0442\u043E\u0432 \u0441 \u0440\u043E\u043B\u044F\u043C\u0438 \u0438 \u0442\u0430\u0439\u043C\u043A\u043E\u0434\u0430\u043C\u0438. \u041F\u043E \u043E\u043A\u043E\u043D\u0447\u0430\u043D\u0438\u0438 \u2014 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043A \u0440\u0430\u0437\u0431\u043E\u0440\u0430\u043C.",related:["02"]},{id:"02",key:"screen_shots",type:"portfolio",node:"HIT_screen_shots",anchor:[461,379],marker:[456,285],elbows:[],polygon:[[400,335],[514,319],[531,426],[424,452]],ru:{object:"\u0412\u0442\u043E\u0440\u043E\u0439 \u043C\u043E\u043D\u0438\u0442\u043E\u0440",title:"\u0420\u0430\u0437\u0431\u043E\u0440\u044B \u0448\u043E\u0442\u043E\u0432",body:"\u041A\u0430\u043A \u043C\u0435\u043D\u044F\u0435\u0442\u0441\u044F \u0438\u0433\u0440\u0430 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436\u0430 \u043E\u0442 \u043F\u0435\u0440\u0432\u043E\u0439 \u043F\u043E\u0437\u044B \u0434\u043E \u0444\u0438\u043D\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F? \u0417\u0434\u0435\u0441\u044C \u043C\u043E\u0436\u043D\u043E \u0431\u0443\u0434\u0435\u0442 \u0441\u0440\u0430\u0432\u043D\u0438\u0442\u044C \u044D\u0442\u0430\u043F\u044B \u0440\u0430\u0431\u043E\u0442\u044B \u043D\u0430\u0434 \u043E\u0434\u043D\u0438\u043C \u0448\u043E\u0442\u043E\u043C.",note:"\u041F\u0440\u0438\u043C\u0435\u0440 \u0448\u043E\u0442\u0430 \u043F\u043E\u043A\u0430 \u043D\u0435 \u0432\u044B\u0431\u0440\u0430\u043D."},en:{object:"Second monitor",title:"Shot breakdowns",body:"How does a performance change from the first pose to the finished movement? This space will show different passes of the same shot.",note:"No sample shot selected yet."},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u044D\u043A\u0440\u0430\u043D \u0441\u043F\u0440\u0430\u0432\u0430",action:"\u041E\u0434\u043D\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0439 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u0440\u0430\u0437\u0440\u0435\u0448\u0451\u043D\u043D\u044B\u0445 \u0432\u0435\u0440\u0441\u0438\u0439 \u043E\u0434\u043D\u043E\u0433\u043E \u0448\u043E\u0442\u0430 \u0441 \u043E\u0431\u0449\u0438\u043C \u0442\u0430\u0439\u043C\u043A\u043E\u0434\u043E\u043C \u0438 \u043F\u043E\u044F\u0441\u043D\u0435\u043D\u0438\u0435\u043C \u0437\u0430\u0434\u0430\u0447\u0438.",related:["01","16"]},{id:"03",key:"neuron",type:"portfolio",node:"HIT_neuron",anchor:[158,425],marker:[71,407],elbows:[],polygon:[[94,394],[131,369],[183,365],[213,396],[219,462],[197,485],[198,515],[129,521],[122,475],[95,458]],ru:{object:"\u0424\u0438\u0433\u0443\u0440\u043A\u0430 \u043D\u0435\u0439\u0440\u043E\u043D\u0430",title:"\xAB\u041D\u0435\u0439\u0440\u043E\u043D\u044B\xBB",body:"\u0412 \xAB\u041D\u0435\u0439\u0440\u043E\u043D\u0430\u0445\xBB \u044F \u0440\u0430\u0431\u043E\u0442\u0430\u043B\u0430 \u0432\u0435\u0434\u0443\u0449\u0438\u043C \u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440\u043E\u043C. \u0412 \u0440\u0430\u0437\u0431\u043E\u0440\u0435 \u0445\u043E\u0447\u0443 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E \u043F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0441\u0432\u043E\u0438 \u0448\u043E\u0442\u044B \u0438 \u0440\u0430\u0441\u0441\u043A\u0430\u0437\u0430\u0442\u044C \u043E \u0440\u0430\u0431\u043E\u0442\u0435 \u0441 \u043A\u043E\u043C\u0430\u043D\u0434\u043E\u0439.",note:"\u041F\u0440\u0438\u043C\u0435\u0440\u044B \u0438 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u0434\u043B\u044F \u043F\u043E\u043A\u0430\u0437\u0430 \u0435\u0449\u0451 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B."},en:{object:"Neuron figurine",title:"\u041D\u0435\u0439\u0440\u043E\u043D\u044B \xB7 Lead Animator",body:"I was the lead animator on \xAB\u041D\u0435\u0439\u0440\u043E\u043D\u044B\xBB. I\u2019ll separate my own shots from examples of how I worked with the team.",note:"Examples and production material are pending."},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u043F\u043E\u0434 \u043B\u0430\u043C\u043F\u043E\u0439",action:"\u0414\u0432\u0435 \u0447\u0430\u0441\u0442\u0438 \u043A\u0435\u0439\u0441\u0430. \u041B\u0438\u0447\u043D\u044B\u0435 \u0448\u043E\u0442\u044B \u0438 \u0440\u0430\u0431\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0449\u0438\u043C \u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440\u043E\u043C. \u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u043A\u043E\u043C\u0430\u043D\u0434\u044B \u043F\u043E\u0434\u043F\u0438\u0441\u0430\u0442\u044C \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E.",related:["02","12"]},{id:"04",key:"snow_globe",type:"portfolio",node:"HIT_snow_globe",anchor:[1434,416],marker:[1473,332],elbows:[],polygon:[[1380,405],[1395,376],[1423,362],[1455,367],[1481,391],[1483,430],[1466,453],[1479,495],[1387,486],[1393,451]],ru:{object:"\u0421\u043D\u0435\u0436\u043D\u044B\u0439 \u0448\u0430\u0440",title:"\xAB\u0413\u0435\u0440\u043E\u0438 \u0410\u0440\u043A\u0442\u0438\u043A\u0438\xBB",body:"\u042F \u0443\u0447\u0430\u0441\u0442\u0432\u043E\u0432\u0430\u043B\u0430 \u0432 \u0440\u0430\u0431\u043E\u0442\u0435 \u043D\u0430\u0434 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u043C \xAB\u0413\u0435\u0440\u043E\u0438 \u0410\u0440\u043A\u0442\u0438\u043A\u0438\xBB.",note:"\u0428\u043E\u0442\u044B \u0438 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u043C\u043E\u0435\u0433\u043E \u0432\u043A\u043B\u0430\u0434\u0430 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u044F \u043F\u043E\u043A\u0430\u0437\u0430."},en:{object:"Snow globe",title:"\u0413\u0435\u0440\u043E\u0438 \u0410\u0440\u043A\u0442\u0438\u043A\u0438",body:"I worked on the production of \xAB\u0413\u0435\u0440\u043E\u0438 \u0410\u0440\u043A\u0442\u0438\u043A\u0438\xBB.",note:"Selected shots and a breakdown of my contribution are pending clearance."},assets:[],position:"\u0421\u0442\u0435\u043B\u043B\u0430\u0436 \xB7 \u0441\u0432\u0435\u0440\u0445\u0443 \u0441\u043F\u0440\u0430\u0432\u0430",action:"\u0421\u043D\u0435\u0433 \u043E\u0441\u0435\u0434\u0430\u0435\u0442 \u0432\u043D\u0443\u0442\u0440\u0438 \u0448\u0430\u0440\u0430, \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u043F\u0440\u043E\u0435\u043A\u0442\u0430 \u0441 \u0434\u043E\u043F\u0443\u0449\u0435\u043D\u043D\u044B\u043C\u0438 \u043A \u043F\u043E\u043A\u0430\u0437\u0443 \u0448\u043E\u0442\u0430\u043C\u0438.",related:[]},{id:"05",key:"comic",type:"portfolio",node:"HIT_comic",anchor:[1232,532],marker:[1143,546],elbows:[],polygon:[[1206,487],[1269,492],[1265,583],[1202,577]],ru:{object:"\u041A\u043E\u043C\u0438\u043A\u0441",title:"\xAB\u0421\u0443\u043F\u0435\u0440\u0433\u0435\u0440\u043E\u0438.\u0440\u0443\xBB",body:"\u042F \u0443\u0447\u0430\u0441\u0442\u0432\u043E\u0432\u0430\u043B\u0430 \u0432 \u0440\u0430\u0431\u043E\u0442\u0435 \u043D\u0430\u0434 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u043C \xAB\u0421\u0443\u043F\u0435\u0440\u0433\u0435\u0440\u043E\u0438.\u0440\u0443\xBB.",note:"\u0428\u043E\u0442\u044B \u0438 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u043C\u043E\u0435\u0433\u043E \u0432\u043A\u043B\u0430\u0434\u0430 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u044F \u043F\u043E\u043A\u0430\u0437\u0430."},en:{object:"Comic book",title:"\u0421\u0443\u043F\u0435\u0440\u0433\u0435\u0440\u043E\u0438.\u0440\u0443",body:"I worked on \xAB\u0421\u0443\u043F\u0435\u0440\u0433\u0435\u0440\u043E\u0438.\u0440\u0443\xBB.",note:"Selected shots and a breakdown of my contribution are pending clearance."},assets:[],position:"\u0421\u0442\u0435\u043B\u043B\u0430\u0436 \xB7 \u0441\u043B\u0435\u0432\u0430 \u0432 \u0441\u0440\u0435\u0434\u043D\u0435\u043C \u0440\u044F\u0434\u0443",action:"\u0420\u0430\u0441\u043A\u0440\u044B\u0442\u044C \u043E\u0431\u043B\u043E\u0436\u043A\u0443 \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u0443 \u043A\u0430\u043C\u0435\u0440\u044B. \u0412\u043D\u0443\u0442\u0440\u0438 \u2014 \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u0445 \u0448\u043E\u0442\u043E\u0432.",related:[]},{id:"06",key:"yellow_road",type:"portfolio",node:"HIT_yellow_road",anchor:[1260,669],marker:[1205,771],elbows:[],polygon:[[1196,706],[1206,653],[1244,632],[1274,602],[1301,623],[1315,663],[1315,719]],ru:{object:"\u0414\u043E\u0440\u043E\u0433\u0430 \u0438\u0437 \u0436\u0451\u043B\u0442\u043E\u0433\u043E \u043A\u0438\u0440\u043F\u0438\u0447\u0430",title:"\xAB\u0412\u043E\u043B\u0448\u0435\u0431\u043D\u0438\u043A \u0418\u0437\u0443\u043C\u0440\u0443\u0434\u043D\u043E\u0433\u043E \u0433\u043E\u0440\u043E\u0434\u0430. \u0414\u043E\u0440\u043E\u0433\u0430 \u0438\u0437 \u0436\u0451\u043B\u0442\u043E\u0433\u043E \u043A\u0438\u0440\u043F\u0438\u0447\u0430\xBB",body:"\u042F \u0443\u0447\u0430\u0441\u0442\u0432\u043E\u0432\u0430\u043B\u0430 \u0432 \u0440\u0430\u0431\u043E\u0442\u0435 \u043D\u0430\u0434 \u044D\u0442\u0438\u043C \u0444\u0438\u043B\u044C\u043C\u043E\u043C. \u041C\u0438\u043D\u0438\u0430\u0442\u044E\u0440\u043D\u0430\u044F \u0434\u043E\u0440\u043E\u0433\u0430 \u043D\u0430 \u043F\u043E\u043B\u043A\u0435 \u043F\u043E\u043C\u043E\u0433\u0430\u0435\u0442 \u043D\u0430\u0439\u0442\u0438 \u0435\u0433\u043E \u0432 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439.",note:"\u0428\u043E\u0442\u044B \u0438 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u043C\u043E\u0435\u0433\u043E \u0432\u043A\u043B\u0430\u0434\u0430 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u044F \u043F\u043E\u043A\u0430\u0437\u0430."},en:{object:"Yellow brick road",title:"\u0412\u043E\u043B\u0448\u0435\u0431\u043D\u0438\u043A \u0418\u0437\u0443\u043C\u0440\u0443\u0434\u043D\u043E\u0433\u043E \u0433\u043E\u0440\u043E\u0434\u0430. \u0414\u043E\u0440\u043E\u0433\u0430 \u0438\u0437 \u0436\u0451\u043B\u0442\u043E\u0433\u043E \u043A\u0438\u0440\u043F\u0438\u0447\u0430",body:"I worked on this film. The little road on the bottom shelf marks its place in my studio.",note:"Selected shots and a breakdown of my contribution are pending clearance."},assets:[],position:"\u0421\u0442\u0435\u043B\u043B\u0430\u0436 \xB7 \u0432\u043D\u0438\u0437\u0443 \u0441\u043B\u0435\u0432\u0430",action:"\u041E\u0442\u0431\u043B\u0435\u0441\u043A \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u043F\u043E \u0438\u0437\u0433\u0438\u0431\u0443 \u0434\u043E\u0440\u043E\u0436\u043A\u0438. \u041E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u0444\u0438\u043B\u044C\u043C\u0430 \u0441 \u0443\u043A\u0430\u0437\u0430\u043D\u0438\u0435\u043C \u043B\u0438\u0447\u043D\u043E\u0433\u043E \u0432\u043A\u043B\u0430\u0434\u0430.",related:[]},{id:"07",key:"storybook",type:"portfolio",node:"HIT_storybook",anchor:[1301,545],marker:[1312,614],elbows:[],polygon:[[1270,496],[1335,504],[1334,594],[1265,584]],ru:{object:"\u0418\u043B\u043B\u044E\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u0430\u044F \u043A\u043D\u0438\u0433\u0430",title:"\xAB\u041C\u0430\u043B\u0443\u0448\u0430\xBB",body:"\u042F \u0443\u0447\u0430\u0441\u0442\u0432\u043E\u0432\u0430\u043B\u0430 \u0432 \u0440\u0430\u0431\u043E\u0442\u0435 \u043D\u0430\u0434 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u043C \xAB\u041C\u0430\u043B\u0443\u0448\u0430\xBB.",note:"\u0428\u043E\u0442\u044B \u0438 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u043C\u043E\u0435\u0433\u043E \u0432\u043A\u043B\u0430\u0434\u0430 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u044F \u043F\u043E\u043A\u0430\u0437\u0430."},en:{object:"Illustrated book",title:"\u041C\u0430\u043B\u0443\u0448\u0430",body:"I worked on \xAB\u041C\u0430\u043B\u0443\u0448\u0430\xBB.",note:"Selected shots and a breakdown of my contribution are pending clearance."},assets:[],position:"\u0421\u0442\u0435\u043B\u043B\u0430\u0436 \xB7 \u0446\u0435\u043D\u0442\u0440 \u0441\u0440\u0435\u0434\u043D\u0435\u0433\u043E \u0440\u044F\u0434\u0430",action:"\u0417\u0435\u043B\u0451\u043D\u0430\u044F \u043A\u043D\u0438\u0433\u0430 \u043F\u0440\u0438\u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F. \u041B\u0438\u0441\u0442\u0430\u043D\u0438\u0435 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u043D\u044B\u0445 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u043E\u0432 \u043F\u0440\u043E\u0435\u043A\u0442\u0430 \u0432 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0435.",related:[]},{id:"08",key:"saturn",type:"portfolio",node:"HIT_saturn",anchor:[1387,545],marker:[1461,571],elbows:[],polygon:[[1339,548],[1361,521],[1396,518],[1430,531],[1423,562],[1403,576],[1410,605],[1363,605],[1370,574],[1339,562]],ru:{object:"\u041C\u043E\u0434\u0435\u043B\u044C \u043F\u043B\u0430\u043D\u0435\u0442\u044B",title:"\xAB\u0421\u0431\u0435\u0436\u0430\u0432\u0448\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430\xBB",body:"\u042F \u0443\u0447\u0430\u0441\u0442\u0432\u043E\u0432\u0430\u043B\u0430 \u0432 \u0440\u0430\u0431\u043E\u0442\u0435 \u043D\u0430\u0434 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u043C \xAB\u0421\u0431\u0435\u0436\u0430\u0432\u0448\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430\xBB.",note:"\u0428\u043E\u0442\u044B \u0438 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u043C\u043E\u0435\u0433\u043E \u0432\u043A\u043B\u0430\u0434\u0430 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u044F \u043F\u043E\u043A\u0430\u0437\u0430."},en:{object:"Planet model",title:"\u0421\u0431\u0435\u0436\u0430\u0432\u0448\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430",body:"I worked on \xAB\u0421\u0431\u0435\u0436\u0430\u0432\u0448\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430\xBB.",note:"Selected shots and a breakdown of my contribution are pending clearance."},assets:[],position:"\u0421\u0442\u0435\u043B\u043B\u0430\u0436 \xB7 \u0441\u043F\u0440\u0430\u0432\u0430 \u0432 \u0441\u0440\u0435\u0434\u043D\u0435\u043C \u0440\u044F\u0434\u0443",action:"\u041A\u043E\u043B\u044C\u0446\u043E \u0441\u043B\u0435\u0433\u043A\u0430 \u043F\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044F. \u041A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u043F\u0440\u043E\u0435\u043A\u0442\u0430 \u0441 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u043C\u0438 \u0448\u043E\u0442\u0430\u043C\u0438.",related:[]},{id:"09",key:"chest",type:"portfolio",node:"HIT_chest",anchor:[1364,681],marker:[1403,789],elbows:[],polygon:[[1319,649],[1335,631],[1372,627],[1423,639],[1436,653],[1436,729],[1403,738],[1318,719]],ru:{object:"\u0421\u0442\u0430\u0440\u0438\u043D\u043D\u044B\u0439 \u0441\u0443\u043D\u0434\u0443\u043A",title:"\xAB\u0411\u043E\u043B\u0430\u0442\xBB",body:"\u042F \u0440\u0430\u0437\u0432\u0438\u0432\u0430\u044E \u043F\u0440\u043E\u0435\u043A\u0442 \u0434\u0435\u0442\u0441\u043A\u043E\u0433\u043E \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u043E\u043D\u043D\u043E\u0433\u043E \u0441\u0435\u0440\u0438\u0430\u043B\u0430 \u043D\u0430 \u043E\u0441\u0435\u0442\u0438\u043D\u0441\u043A\u043E\u043C \u044F\u0437\u044B\u043A\u0435. \u0412 \u0438\u0441\u0442\u043E\u0440\u0438\u0438 \u0411\u043E\u043B\u0430\u0442 \u043D\u0430\u0445\u043E\u0434\u0438\u0442 \u0443 \u0431\u0430\u0431\u0443\u0448\u043A\u0438 \u0438 \u0434\u0435\u0434\u0443\u0448\u043A\u0438 \u0441\u0443\u043D\u0434\u0443\u043A \u0441 \u043A\u043E\u0434\u043E\u0432\u044B\u043C \u0437\u0430\u043C\u043A\u043E\u043C.",note:"\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u043F\u0440\u043E\u0435\u043A\u0442\u0430 \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B."},en:{object:"Antique chest",title:"\u0411\u043E\u043B\u0430\u0442 \xB7 Bolat",body:"I\u2019m developing a children\u2019s animated series in Ossetian. Bolat finds a chest with a combination lock at his grandparents\u2019 house.",note:"Project artwork is pending."},assets:[],position:"\u0421\u0442\u0435\u043B\u043B\u0430\u0436 \xB7 \u0432\u043D\u0438\u0437\u0443 \u0441\u043F\u0440\u0430\u0432\u0430",action:"\u0429\u0435\u043B\u0447\u043E\u043A \u0437\u0430\u043C\u043A\u0430 \u0438 \u043F\u043E\u0434\u044A\u0451\u043C \u043A\u0440\u044B\u0448\u043A\u0438. \u041E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u0430\u0432\u0442\u043E\u0440\u0441\u043A\u043E\u0433\u043E \u043F\u0440\u043E\u0435\u043A\u0442\u0430 \u0441 \u0442\u0435\u043A\u0443\u0449\u0438\u043C \u0441\u0442\u0430\u0442\u0443\u0441\u043E\u043C.",related:["11"]},{id:"10",key:"tram",type:"portfolio",node:"HIT_tram",anchor:[1313,425],marker:[1200,356],elbows:[],polygon:[[1251,390],[1273,377],[1312,378],[1362,349],[1368,359],[1334,381],[1378,397],[1384,464],[1352,478],[1248,457]],ru:{object:"\u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u0442\u0440\u0430\u043C\u0432\u0430\u0439",title:"\xAB\u041F\u0440\u043E\u0433\u0443\u043B\u043A\u0430 \u043F\u043E \u043F\u0440\u043E\u0441\u043F\u0435\u043A\u0442\u0443 \u041C\u0438\u0440\u0430\xBB",body:"\u041C\u043E\u0439 \u043F\u0440\u043E\u0435\u043A\u0442 \u043E \u0412\u043B\u0430\u0434\u0438\u043A\u0430\u0432\u043A\u0430\u0437\u0435. \u0412 \u043D\u0451\u043C \u043C\u043E\u0436\u043D\u043E \u043F\u0440\u043E\u0439\u0442\u0438 \u043F\u043E \u043F\u0440\u043E\u0441\u043F\u0435\u043A\u0442\u0443 \u041C\u0438\u0440\u0430 \u0438 \u0440\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0437\u043D\u0430\u043A\u043E\u043C\u044B\u0435 \u0437\u0434\u0430\u043D\u0438\u044F \u0432 3D.",note:"\u0412 \u044D\u0442\u043E\u0439 \u0432\u0435\u0440\u0441\u0438\u0438 \u043D\u0435\u0442 \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430 \u0432 \u0438\u0433\u0440\u0443."},en:{object:"Red tram",title:"\u041F\u0440\u043E\u0433\u0443\u043B\u043A\u0430 \u043F\u043E \u043F\u0440\u043E\u0441\u043F\u0435\u043A\u0442\u0443 \u041C\u0438\u0440\u0430",body:"My project about Vladikavkaz lets visitors walk down Prospekt Mira and explore the buildings in 3D.",note:"This preview does not open the game."},assets:[],position:"\u0421\u0442\u0435\u043B\u043B\u0430\u0436 \xB7 \u0441\u0432\u0435\u0440\u0445\u0443 \u0441\u043B\u0435\u0432\u0430",action:"\u0412\u0430\u0433\u043E\u043D \u0442\u0438\u0445\u043E \u0437\u0432\u0435\u043D\u0438\u0442. \u0412 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0435 \u2014 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0430 \u043F\u043E \u0412\u043B\u0430\u0434\u0438\u043A\u0430\u0432\u043A\u0430\u0437\u0443. \u0417\u0430\u043F\u0443\u0441\u043A \u0438\u0433\u0440\u044B \u0442\u043E\u043B\u044C\u043A\u043E \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u043C \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435\u043C.",related:[]},{id:"11",key:"slate",type:"portfolio",node:"HIT_slate",anchor:[413,822],marker:[422,931],elbows:[],polygon:[[361,800],[440,773],[449,786],[428,797],[447,794],[463,849],[390,864]],ru:{object:"\u041A\u0438\u043D\u043E\u0445\u043B\u043E\u043F\u0443\u0448\u043A\u0430",title:"\u0421\u0442\u0443\u0434\u0438\u044F Alanima",body:"\u042F \u0441\u043E\u043E\u0441\u043D\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u0438\u0446\u0430 \u0441\u0442\u0443\u0434\u0438\u0438 Alanima. \u0417\u0434\u0435\u0441\u044C \u044F \u0440\u0430\u0441\u0441\u043A\u0430\u0436\u0443 \u043E \u0441\u0442\u0443\u0434\u0438\u0438 \u0438 \u043D\u0430\u0448\u0438\u0445 \u043F\u0440\u043E\u0435\u043A\u0442\u0430\u0445.",note:"\u041F\u0440\u0435\u0437\u0435\u043D\u0442\u0430\u0446\u0438\u044F \u0441\u0442\u0443\u0434\u0438\u0438 \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u0430."},en:{object:"Clapperboard",title:"Alanima studio",body:"I co-founded Alanima. This space is for the studio and our projects.",note:"Studio presentation pending."},assets:[],position:"\u0421\u0442\u043E\u043B\u0438\u043A \xB7 \u043F\u043E \u0446\u0435\u043D\u0442\u0440\u0443",action:"\u0425\u043B\u043E\u043F\u043E\u043A \u0438 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043A \u0441\u0442\u0443\u0434\u0438\u0438, \u0440\u043E\u043B\u0438 \u0441\u043E\u043E\u0441\u043D\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u0438\u0446\u044B \u0438 \u0441\u0442\u0443\u0434\u0438\u0439\u043D\u044B\u043C \u043F\u0440\u043E\u0435\u043A\u0442\u0430\u043C.",related:["09","15"]},{id:"12",key:"microphone",type:"portfolio",node:"HIT_microphone",anchor:[488,768],marker:[578,759],elbows:[],polygon:[[457,739],[492,729],[512,742],[515,786],[498,809],[497,828],[519,838],[518,863],[462,864],[464,838],[476,828],[477,808],[455,794]],ru:{object:"\u041C\u0438\u043A\u0440\u043E\u0444\u043E\u043D",title:"\u041B\u0435\u043A\u0446\u0438\u0438 \u0438 \u0432\u044B\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u044F",body:"\u042F \u0432\u044B\u0441\u0442\u0443\u043F\u0430\u044E \u043D\u0430 \u043A\u043E\u043D\u0444\u0435\u0440\u0435\u043D\u0446\u0438\u044F\u0445 \u0438 \u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0445 \u043C\u0435\u0440\u043E\u043F\u0440\u0438\u044F\u0442\u0438\u044F\u0445. \u0421\u0440\u0435\u0434\u0438 \u043C\u043E\u0438\u0445 \u0442\u0435\u043C \u2014 \u0440\u0430\u0431\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0449\u0435\u0433\u043E \u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440\u0430 \u0438 \u043E\u0446\u0435\u043D\u043A\u0430 \u043A\u0430\u0447\u0435\u0441\u0442\u0432\u0430 \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u0438.",note:"\u0417\u0430\u043F\u0438\u0441\u0438 \u0438 \u0441\u043B\u0430\u0439\u0434\u044B \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B."},en:{object:"Microphone",title:"Talks and teaching",body:"I speak at conferences and educational events about the work of a lead animator and how to assess animation quality.",note:"Recordings and slides are pending."},assets:[],position:"\u0421\u0442\u043E\u043B\u0438\u043A \xB7 \u0441\u043F\u0440\u0430\u0432\u0430",action:"\u041A\u043E\u0440\u043E\u0442\u043A\u043E \u0437\u0430\u0433\u043E\u0440\u0430\u0435\u0442\u0441\u044F \u0438\u043D\u0434\u0438\u043A\u0430\u0442\u043E\u0440. \u0421\u043F\u0438\u0441\u043E\u043A \u0432\u044B\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u0439 \u0441 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u043C\u0438 \u0437\u0430\u043F\u0438\u0441\u044F\u043C\u0438 \u0438 \u0441\u043B\u0430\u0439\u0434\u0430\u043C\u0438.",related:["03"]},{id:"13",key:"journal",type:"portfolio",node:"HIT_journal",anchor:[1045,486],marker:[935,559],elbows:[],polygon:[[995,488],[1037,462],[1099,470],[1102,495],[1064,518],[1027,514],[1016,527],[1005,521],[1009,510],[992,502]],ru:{object:"\u0415\u0436\u0435\u0434\u043D\u0435\u0432\u043D\u0438\u043A",title:"\u041E\u0431\u043E \u043C\u043D\u0435",body:"\u042F \u041C\u0430\u0434\u0438\u043D\u0430 \u0413\u0435\u0440\u0433\u0438\u0435\u0432\u0430, 3D-\u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440 \u0438 \u0432\u0435\u0434\u0443\u0449\u0438\u0439 \u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440. \u0412 \u043F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u0438 \u043E\u043A\u043E\u043B\u043E \u043F\u044F\u0442\u0438 \u043B\u0435\u0442. \u0412 \u043E\u0441\u043D\u043E\u0432\u043D\u043E\u043C \u044F \u0440\u0430\u0431\u043E\u0442\u0430\u044E \u0432 Blender, \u0442\u0430\u043A\u0436\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u044E Maya, Substance Painter \u0438 Marmoset.",note:"\u041F\u043E\u043B\u043D\u0443\u044E \u0438\u0441\u0442\u043E\u0440\u0438\u044E \u043C\u043E\u0435\u0433\u043E \u043F\u0443\u0442\u0438 \u0434\u043E\u0431\u0430\u0432\u043B\u044E \u043F\u043E\u0437\u0436\u0435."},en:{object:"Journal",title:"About me",body:"I\u2019m Madina Gergieva, a 3D animator and lead animator with about five years of experience. I work mainly in Blender and also use Maya, Substance Painter and Marmoset.",note:"A fuller career timeline will follow."},assets:[],position:"\u0421\u043A\u0430\u043C\u044C\u044F \xB7 \u0443 \u043F\u043B\u0435\u0434\u0430",action:"\u0415\u0436\u0435\u0434\u043D\u0435\u0432\u043D\u0438\u043A \u0440\u0430\u0441\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F. \u041A\u0440\u0430\u0442\u043A\u0430\u044F \u0431\u0438\u043E\u0433\u0440\u0430\u0444\u0438\u044F \u0441 \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430\u043C\u0438 \u043A \u043E\u043F\u044B\u0442\u0443, \u0440\u0435\u0437\u044E\u043C\u0435 \u0438 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u0430\u043C.",related:["03","14","15"]},{id:"14",key:"folder",type:"portfolio",node:"HIT_folder",anchor:[197,546],marker:[137,621],elbows:[],polygon:[[125,531],[219,512],[268,549],[270,565],[185,583],[127,551]],ru:{object:"\u0421\u0438\u043D\u044F\u044F \u043F\u0430\u043F\u043A\u0430",title:"\u0420\u0435\u0437\u044E\u043C\u0435",body:"\u0417\u0434\u0435\u0441\u044C \u0431\u0443\u0434\u0443\u0442 \u0434\u0432\u0435 \u0432\u0435\u0440\u0441\u0438\u0438 \u043C\u043E\u0435\u0433\u043E \u0440\u0435\u0437\u044E\u043C\u0435 \u0434\u043B\u044F \u0441\u0442\u0443\u0434\u0438\u0439 \u0438 \u0440\u0435\u043A\u0440\u0443\u0442\u0435\u0440\u043E\u0432.",note:"\u0424\u0430\u0439\u043B\u044B PDF \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B."},en:{object:"Blue document folder",title:"R\xE9sum\xE9",body:"My r\xE9sum\xE9 will be available here in Russian and English.",note:"No PDFs are attached yet."},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u0443 \u043B\u0435\u0432\u043E\u0433\u043E \u043A\u0440\u0430\u044F",action:"\u0412\u044B\u0431\u043E\u0440 \u044F\u0437\u044B\u043A\u0430 \u0438 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 PDF. \u0421\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u0435 \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u0440\u0438 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u044E\u0449\u0435\u0433\u043E \u0444\u0430\u0439\u043B\u0430.",related:["13","15"]},{id:"15",key:"phone",type:"portfolio",node:"HIT_phone",anchor:[402,544],marker:[366,632],elbows:[],polygon:[[361,545],[415,532],[443,538],[444,546],[386,564],[363,554]],ru:{object:"\u0421\u043C\u0430\u0440\u0442\u0444\u043E\u043D",title:"\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u044B",body:"\u0417\u0434\u0435\u0441\u044C \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043C\u043E\u0438 \u0440\u0430\u0431\u043E\u0447\u0438\u0435 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u044B \u0438 \u0441\u0441\u044B\u043B\u043A\u0438 \u043D\u0430 \u043F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0435 \u043F\u0440\u043E\u0444\u0438\u043B\u0438.",note:"\u0410\u0434\u0440\u0435\u0441\u0430 \u0438 \u0441\u0441\u044B\u043B\u043A\u0438 \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B."},en:{object:"Phone",title:"Contact",body:"This is where you\u2019ll find my work contact details and professional profiles.",note:"Contact details and links are pending."},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u043F\u0435\u0440\u0435\u0434 \u043F\u0443\u043B\u044C\u0442\u043E\u043C",action:"\u042D\u043A\u0440\u0430\u043D \u043F\u0440\u043E\u0441\u044B\u043F\u0430\u0435\u0442\u0441\u044F. \u0421\u043F\u0438\u0441\u043E\u043A \u043F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u044B\u0445 \u0441\u043F\u043E\u0441\u043E\u0431\u043E\u0432 \u0441\u0432\u044F\u0437\u0438 \u0441 \u044F\u0432\u043D\u043E\u0439 \u043A\u043D\u043E\u043F\u043A\u043E\u0439 \u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F \u0430\u0434\u0440\u0435\u0441\u0430.",related:["14"]},{id:"16",key:"controller",type:"portfolio",node:"HIT_controller",anchor:[396,502],marker:[484,596],elbows:[[446,523]],polygon:[[341,484],[426,467],[463,510],[456,522],[370,538],[341,523],[336,501]],ru:{object:"\u041F\u0443\u043B\u044C\u0442 \u043D\u0430 \u0441\u0442\u043E\u043B\u0435",title:"\u042D\u0442\u0430\u043F\u044B \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u0438 \u041C\u0430\u0434\u0438\u043D\u044B",body:"\u041E\u0434\u043D\u043E \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435 \u043D\u0430 \u0447\u0435\u0442\u044B\u0440\u0451\u0445 \u044D\u0442\u0430\u043F\u0430\u0445. \u041C\u0430\u0434\u0438\u043D\u0430 \u0432\u0435\u0434\u0451\u0442 \u0441\u0442\u0438\u043B\u0443\u0441, \u043E\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u0438 \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u0435\u0442 \u0432\u0437\u0433\u043B\u044F\u0434 \u043A \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u0443. \u0412\u044B\u0431\u0435\u0440\u0438 \u044D\u0442\u0430\u043F, \u0447\u0442\u043E\u0431\u044B \u0441\u0440\u0430\u0432\u043D\u0438\u0442\u044C \u0440\u0438\u0442\u043C \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F.",note:"\u041B\u0438\u043D\u0438\u044F \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u0440\u0443\u043A\u0438 \u0443\u0441\u043B\u043E\u0432\u043D\u043E. \u041F\u0435\u0440\u0441\u043E\u043D\u0430\u0436 \u043D\u0430 \u043E\u0431\u0449\u0435\u043C \u043F\u043B\u0430\u043D\u0435 \u043F\u043E\u043A\u0430 \u0441\u0442\u0430\u0442\u0438\u0447\u0435\u043D."},en:{object:"Animation console",title:"Animating Madina",body:"One action in four passes. Madina moves the stylus, pauses, then looks up at the monitor. Select a pass to compare the timing.",note:"The curve illustrates hand motion. The in-room character is a still image."},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u043F\u043E\u0434 \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u0430\u043C\u0438",action:"\u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u044C \u0447\u0435\u0442\u044B\u0440\u0435 \u0432\u0435\u0440\u0441\u0438\u0438 \u043E\u0434\u043D\u043E\u0433\u043E \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0431\u0435\u0437 \u0441\u043C\u0435\u043D\u044B \u043A\u0430\u043C\u0435\u0440\u044B. \u0421\u043E\u0445\u0440\u0430\u043D\u044F\u0442\u044C \u0442\u0435\u043A\u0443\u0449\u0443\u044E \u0444\u0430\u0437\u0443 \u043F\u0440\u0438 \u0441\u043C\u0435\u043D\u0435 \u044D\u0442\u0430\u043F\u0430.",related:["02"]},{id:"A",key:"desk_lamp",type:"atmosphere",node:"HIT_desk_lamp",anchor:[177,313],marker:[89,273],elbows:[],polygon:[[77,345],[91,291],[121,261],[171,252],[193,280],[219,294],[243,323],[212,342],[130,366],[123,332],[147,286],[106,313],[93,365],[92,501],[124,512],[122,537],[55,540],[54,508],[74,500]],ru:{object:"\u041D\u0430\u0441\u0442\u043E\u043B\u044C\u043D\u0430\u044F \u043B\u0430\u043C\u043F\u0430",title:"\u0421\u0432\u0435\u0442 \u043D\u0430 \u0441\u0442\u043E\u043B\u0435",body:"\u0421\u0440\u0430\u0432\u043D\u0438 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u0435 \u0432\u043E\u0437\u043B\u0435 \u0444\u0438\u0433\u0443\u0440\u043A\u0438 \u043D\u0435\u0439\u0440\u043E\u043D\u0430 \u0438 \u0441\u0438\u043D\u0435\u0439 \u043F\u0430\u043F\u043A\u0438.",note:""},en:{object:"Desk lamp",title:"Desk light",body:"Compare the light around the neuron and the blue folder.",note:""},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u043B\u0435\u0432\u044B\u0439 \u043A\u0440\u0430\u0439",action:"\u0421\u0432\u0435\u0442\u0438\u043B\u044C\u043D\u0438\u043A \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0435\u0442\u0441\u044F \u043D\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043C\u043E \u043E\u0442 \u0441\u043E\u043B\u043D\u0446\u0430. \u041C\u0435\u043D\u044F\u0435\u0442\u0441\u044F \u0441\u0432\u0435\u0442 \u043D\u0430 \u0441\u0442\u043E\u043B\u0435, \u043D\u0435 \u044D\u043A\u0441\u043F\u043E\u0437\u0438\u0446\u0438\u044F \u0432\u0441\u0435\u0439 \u043A\u043E\u043C\u043D\u0430\u0442\u044B.",related:[]},{id:"B",key:"window",type:"atmosphere",node:"HIT_window",anchor:[1112,281],marker:[1158,175],elbows:[],polygon:[[997,113],[1188,140],[1206,220],[1256,340],[1246,431],[1189,425],[1171,380],[1133,377],[1020,372],[1014,413],[917,405],[919,259]],ru:{object:"\u041E\u043A\u043D\u043E",title:"\u041F\u043E\u0433\u043E\u0434\u0430 \u0437\u0430 \u043E\u043A\u043D\u043E\u043C",body:"\u0412\u044B\u0431\u0435\u0440\u0438 \u043F\u043E\u0433\u043E\u0434\u0443 \u0438 \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0438 \u043D\u0430 \u0421\u0442\u043E\u043B\u043E\u0432\u0443\u044E \u0433\u043E\u0440\u0443 \u0447\u0435\u0440\u0435\u0437 \u0441\u0442\u0435\u043A\u043B\u043E.",note:""},en:{object:"Window",title:"Weather",body:"Change the weather over Table Mountain.",note:""},assets:[],position:"\u041E\u043A\u043D\u043E \xB7 \u0441\u0442\u0435\u043A\u043B\u043E \u043D\u0430\u0434 \u0440\u0430\u0434\u0438\u043E",action:"\u042F\u0441\u043D\u043E, \u0434\u043E\u0436\u0434\u044C \u0438\u043B\u0438 \u0441\u043D\u0435\u0433 \u0437\u0430 \u0441\u0442\u0435\u043A\u043B\u043E\u043C. \u0420\u0430\u043C\u0430, \u0448\u0442\u043E\u0440\u044B \u0438 \u0440\u0430\u0434\u0438\u043E \u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F \u043F\u0435\u0440\u0435\u0434 \u043E\u0441\u0430\u0434\u043A\u0430\u043C\u0438.",related:[]},{id:"C",key:"wall_clock",type:"atmosphere",node:"HIT_wall_clock",anchor:[1407,253],marker:[1344,183],elbows:[],polygon:[[1348,228],[1376,197],[1402,170],[1427,175],[1428,201],[1458,222],[1466,269],[1444,308],[1393,319],[1351,287]],ru:{object:"\u041D\u0430\u0441\u0442\u0435\u043D\u043D\u044B\u0435 \u0447\u0430\u0441\u044B",title:"\u0412\u0440\u0435\u043C\u044F \u0441\u0443\u0442\u043E\u043A",body:"\u0412\u044B\u0431\u0435\u0440\u0438 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u0435 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439. \u0421\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u043B\u0430\u043C\u043F\u044B \u0438 \u0433\u0438\u0440\u043B\u044F\u043D\u0434\u044B \u043C\u043E\u0436\u043D\u043E \u043C\u0435\u043D\u044F\u0442\u044C \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E.",note:""},en:{object:"Wall clock",title:"Time of day",body:"Choose the light in the room. The lamp and string lights have separate controls.",note:""},assets:[],position:"\u041F\u0440\u0430\u0432\u0430\u044F \u0441\u0442\u0435\u043D\u0430 \xB7 \u043D\u0430\u0434 \u0448\u0430\u0440\u043E\u043C",action:"\u0414\u0435\u043D\u044C, \u0437\u0430\u043A\u0430\u0442, \u043D\u043E\u0447\u044C. \u041C\u0435\u043D\u044F\u044E\u0442\u0441\u044F \u043D\u0435\u0431\u043E \u0438 \u043A\u043B\u044E\u0447\u0435\u0432\u043E\u0439 \u0441\u0432\u0435\u0442, \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u0435\u043B\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u044E\u0442\u0441\u044F.",related:[]},{id:"D",key:"radio",type:"atmosphere",node:"HIT_radio",anchor:[1070,409],marker:[974,368],elbows:[],polygon:[[1021,384],[1051,376],[1125,384],[1136,400],[1136,452],[1018,438]],ru:{object:"\u0420\u0430\u0434\u0438\u043E\u043F\u0440\u0438\u0451\u043C\u043D\u0438\u043A",title:"\u0420\u0430\u0434\u0438\u043E \xB7 Amber Lines",body:"\u0412 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439 \u0437\u0432\u0443\u0447\u0438\u0442 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u0430\u043B\u044C\u043D\u0430\u044F \u0442\u0435\u043C\u0430 Amber Lines. \u041C\u043E\u0436\u043D\u043E \u0432\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443 \u0438 \u0441\u043B\u0443\u0448\u0430\u0442\u044C \u0442\u043E\u043B\u044C\u043A\u043E \u043A\u043E\u043C\u043D\u0430\u0442\u0443 \u0438 \u0443\u043B\u0438\u0446\u0443.",note:"\u0422\u0440\u0438 \u0440\u0435\u0433\u0443\u043B\u044F\u0442\u043E\u0440\u0430 \u0433\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u0438 \u043D\u0430\u0445\u043E\u0434\u044F\u0442\u0441\u044F \u0440\u044F\u0434\u043E\u043C \u0441 \u043A\u043D\u043E\u043F\u043A\u043E\u0439 \u0437\u0432\u0443\u043A\u0430."},en:{object:"Radio",title:"Radio \xB7 Amber Lines",body:"Amber Lines is the instrumental theme of my workshop. Turn off the music to hear just the room and the street outside.",note:"Adjust the three levels using the sliders beside the sound button."},assets:[],position:"\u041F\u043E\u0434\u043E\u043A\u043E\u043D\u043D\u0438\u043A \xB7 \u043B\u0435\u0432\u0435\u0435 \u0431\u0430\u0448\u043D\u0438",action:"\u041C\u0443\u0437\u044B\u043A\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E \u044F\u0432\u043D\u043E\u0439 \u043A\u043E\u043C\u0430\u043D\u0434\u0435. \u0414\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u043F\u043E\u0441\u0442\u043E\u044F\u043D\u043D\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438. \u041D\u0435 \u0437\u0432\u0443\u0447\u0438\u0442 \u0432 \u0441\u043A\u0440\u044B\u0442\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0435.",related:[]},{id:"E",key:"cat",type:"atmosphere",node:"HIT_cat",anchor:[307,744],marker:[144,672],elbows:[],polygon:[[201,733],[244,707],[299,698],[311,706],[363,712],[354,758],[334,781],[233,787],[199,762]],ru:{object:"\u0421\u043F\u044F\u0449\u0438\u0439 \u043A\u043E\u0442",title:"\u041F\u043E\u0433\u043B\u0430\u0434\u0438\u0442\u044C \u043A\u043E\u0442\u0430",body:"\u041A\u043E\u0442 \u0441\u0432\u0435\u0440\u043D\u0443\u043B\u0441\u044F \u0432 \u043A\u0440\u0435\u0441\u043B\u0435. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0433\u043E \u043F\u043E\u0433\u043B\u0430\u0434\u0438\u0442\u044C. \u0412 3D \u043E\u043D \u0447\u0443\u0442\u044C \u0448\u0435\u0432\u0435\u043B\u044C\u043D\u0451\u0442 \u0443\u0445\u043E\u043C \u0438 \u0441\u043D\u043E\u0432\u0430 \u0437\u0430\u0441\u043D\u0451\u0442.",note:""},en:{object:"Sleeping cat",title:"Pet the cat",body:"The cat is curled up in the armchair. Try a gentle pat. In 3D, one ear will twitch before the cat dozes off again.",note:""},assets:[],position:"\u041A\u0440\u0435\u0441\u043B\u043E \xB7 \u043F\u0435\u0440\u0435\u0434\u043D\u0438\u0439 \u043B\u0435\u0432\u044B\u0439 \u0443\u0433\u043E\u043B",action:"\u041A\u043E\u0442 \u0448\u0435\u0432\u0435\u043B\u0438\u0442 \u0443\u0445\u043E\u043C \u0438 \u0437\u0430\u0442\u0438\u0445\u0430\u0435\u0442. \u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0430\u044F \u0440\u0435\u0430\u043A\u0446\u0438\u044F \u043F\u043E\u0441\u043B\u0435 \u043F\u0430\u0443\u0437\u044B.",related:[]},{id:"F",key:"cup",type:"atmosphere",node:"HIT_cup",anchor:[308,531],marker:[308,613],elbows:[],polygon:[[271,512],[292,500],[334,504],[334,540],[349,547],[345,563],[286,567],[271,546]],ru:{object:"\u0427\u0430\u0448\u043A\u0430",title:"\u041F\u0435\u0440\u0435\u0440\u044B\u0432 \u043D\u0430 \u0447\u0430\u0439",body:"\u041D\u0430\u0434 \u0447\u0430\u0448\u043A\u043E\u0439 \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u0435\u0442\u0441\u044F \u043F\u0430\u0440. \u0412 3D \u041C\u0430\u0434\u0438\u043D\u0430 \u043F\u043E\u043B\u043E\u0436\u0438\u0442 \u0441\u0442\u0438\u043B\u0443\u0441, \u0441\u0434\u0435\u043B\u0430\u0435\u0442 \u0433\u043B\u043E\u0442\u043E\u043A \u0438 \u0432\u0435\u0440\u043D\u0451\u0442\u0441\u044F \u043A \u0440\u0430\u0431\u043E\u0442\u0435.",note:""},en:{object:"Teacup",title:"Tea break",body:"Watch the steam rise. In 3D, Madina will set the stylus down, take a sip and return to work.",note:""},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u0441\u043B\u0435\u0432\u0430 \u043E\u0442 \u043F\u0443\u043B\u044C\u0442\u0430",action:"\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u044D\u0442\u0430\u043F \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u0438. \u0421\u0442\u0438\u043B\u0443\u0441 \u043D\u0430 \u0441\u0442\u043E\u043B, \u0433\u043B\u043E\u0442\u043E\u043A, \u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0447\u0430\u0448\u043A\u0443 \u043D\u0430 \u043F\u043E\u0434\u0441\u0442\u0430\u0432\u043A\u0443, \u0432\u0437\u044F\u0442\u044C \u0441\u0442\u0438\u043B\u0443\u0441.",related:[]},{id:"G",key:"fairy_lights",type:"atmosphere",node:"HIT_fairy_lights",anchor:[385,121],marker:[324,62],elbows:[],polygon:[[55,217],[115,184],[137,148],[201,152],[274,122],[358,109],[444,95],[524,62],[587,71],[659,35],[669,63],[610,103],[560,116],[517,107],[448,137],[381,144],[313,160],[264,168],[193,196],[146,187],[126,226],[68,248]],ru:{object:"\u0413\u0438\u0440\u043B\u044F\u043D\u0434\u0430",title:"\u041E\u0433\u043E\u043D\u044C\u043A\u0438 \u043D\u0430\u0434 \u0441\u0442\u043E\u043B\u043E\u043C",body:"\u0412\u043A\u043B\u044E\u0447\u0438 \u0438\u043B\u0438 \u043F\u0440\u0438\u0433\u043B\u0443\u0448\u0438 \u043E\u0433\u043E\u043D\u044C\u043A\u0438 \u043D\u0430\u0434 \u0434\u043E\u0441\u043A\u043E\u0439 \u0441 \u0440\u0438\u0441\u0443\u043D\u043A\u0430\u043C\u0438.",note:""},en:{object:"String lights",title:"Fairy lights",body:"Light up or dim the bulbs above the sketches.",note:""},assets:[],position:"\u041B\u0435\u0432\u0430\u044F \u0441\u0442\u0435\u043D\u0430 \xB7 \u043D\u0430\u0434 \u0440\u0438\u0441\u0443\u043D\u043A\u0430\u043C\u0438",action:"\u041D\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043C\u044B\u0439 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u0435\u043B\u044C \u0433\u0438\u0440\u043B\u044F\u043D\u0434\u044B. \u0411\u0435\u0437 \u043C\u0435\u0440\u0446\u0430\u043D\u0438\u044F \u0438 \u0441\u0442\u0440\u043E\u0431\u043E\u0441\u043A\u043E\u043F\u0430.",related:[]},{id:"H",key:"sketchbook",type:"atmosphere",node:"HIT_sketchbook",anchor:[328,850],marker:[277,936],elbows:[],polygon:[[266,835],[297,814],[339,808],[360,812],[391,868],[447,857],[468,877],[409,881],[383,879],[309,890]],ru:{object:"\u0421\u043A\u0435\u0442\u0447\u0431\u0443\u043A",title:"\u0420\u0438\u0441\u0443\u043D\u043A\u0438",body:"\u041B\u0438\u0441\u0442\u0430\u0439 \u0444\u0440\u0430\u0433\u043C\u0435\u043D\u0442\u044B \u043A\u043E\u043D\u0446\u0435\u043F\u0442\u0430 \u043A\u043E\u043C\u043D\u0430\u0442\u044B. \u041D\u0430 \u0441\u0442\u043E\u043B\u0438\u043A\u0435 \u0432\u0438\u0434\u0435\u043D \u0441\u043A\u0435\u0442\u0447\u0431\u0443\u043A, \u0430 \u043D\u0430\u0434 \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u0430\u043C\u0438 \u0437\u0430\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u044B \u0444\u0430\u0437\u044B \u043F\u0440\u044B\u0436\u043A\u0430.",note:"\u042D\u0442\u043E \u0434\u0435\u0442\u0430\u043B\u0438 \u043A\u043E\u043D\u0446\u0435\u043F\u0442\u0430. \u041F\u043E\u0434\u0431\u043E\u0440\u043A\u0430 \u043C\u043E\u0438\u0445 \u0440\u0438\u0441\u0443\u043D\u043A\u043E\u0432 \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u0430."},en:{object:"Sketchbook",title:"Sketches",body:"Browse details of the room concept. The sketchbook sits on the low table. A sequence of poses is pinned above the screens.",note:"These are concept details. My own drawings have not been added yet."},assets:[],position:"\u0421\u0442\u043E\u043B\u0438\u043A \xB7 \u0441\u043B\u0435\u0432\u0430",action:"\u041B\u0438\u0441\u0442\u0430\u0442\u044C \u0440\u0438\u0441\u0443\u043D\u043A\u0438 \u0432 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E\u043C \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0449\u0438\u043A\u0435 \u0441 \u0432\u043E\u0437\u0432\u0440\u0430\u0442\u043E\u043C \u043A \u0442\u043E\u043C\u0443 \u0436\u0435 \u043C\u0430\u0441\u0448\u0442\u0430\u0431\u0443 \u043A\u043E\u043C\u043D\u0430\u0442\u044B.",related:[]},{id:"I",key:"madina",type:"atmosphere",node:"HIT_madina",anchor:[599,380],marker:[720,313],elbows:[],polygon:[[521,344],[530,309],[566,291],[594,264],[641,258],[681,310],[680,363],[637,399],[684,445],[661,524],[652,570],[607,591],[538,588],[482,667],[512,683],[505,712],[415,728],[408,707],[436,678],[486,553],[532,536],[481,504],[490,480],[523,484],[499,461],[533,430],[542,447],[573,452],[577,411],[539,395]],ru:{object:"\u041C\u0430\u0434\u0438\u043D\u0430",title:"\u041F\u043E\u0437\u0434\u043E\u0440\u043E\u0432\u0430\u0442\u044C\u0441\u044F",body:"\u0412 3D \u044F \u043E\u0442\u043E\u0440\u0432\u0443\u0441\u044C \u043E\u0442 \u0440\u0430\u0431\u043E\u0442\u044B, \u043E\u0431\u0435\u0440\u043D\u0443\u0441\u044C \u043A \u0442\u0435\u0431\u0435 \u0438 \u0443\u043B\u044B\u0431\u043D\u0443\u0441\u044C. \u0417\u0434\u0435\u0441\u044C \u043C\u043E\u0436\u043D\u043E \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0434\u0432\u0435 \u0443\u0442\u0432\u0435\u0440\u0436\u0434\u0451\u043D\u043D\u044B\u0435 \u043F\u043E\u0437\u044B.",note:"\u041A\u0430\u0434\u0440\u044B \u0438\u0437 \u043A\u043E\u043D\u0446\u0435\u043F\u0442\u043E\u0432 v0.2. \u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u043D\u0430 \u043E\u0431\u0449\u0435\u043C \u043F\u043B\u0430\u043D\u0435 \u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F \u043F\u0440\u0435\u0436\u043D\u0435\u0439."},en:{object:"Madina",title:"Say hello",body:"In 3D I\u2019ll pause, turn to you and smile. Here you can compare the two approved poses.",note:"Still frames from v0.2. The main room stays unchanged."},assets:[],position:"\u041A\u0440\u0435\u0441\u043B\u043E \u0443 \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u043E\u0432",action:"\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0432\u0437\u0433\u043B\u044F\u0434, \u0437\u0430\u0442\u0435\u043C \u043F\u043B\u0435\u0447\u0438 \u0438 \u043A\u043E\u0440\u043F\u0443\u0441. \u0423\u043B\u044B\u0431\u043A\u0430 \u0438 \u043C\u044F\u0433\u043A\u0438\u0439 \u0432\u043E\u0437\u0432\u0440\u0430\u0442. \u041D\u0435 \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u0442\u044C \u043E\u0434\u043D\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u043E \u0441 \u0447\u0430\u0435\u043F\u0438\u0442\u0438\u0435\u043C.",related:[]}];var Up,Zp=!0,Fp=0,Yt=jn[2].v.slice(),In=2,Eh=Yt,ai=0,Da=0,Ut=-1;function Ip(s){In=s,Gn=s===3||s===4||s===6,xi=s===5,ai=0,Ut=-1,Yt=jn[s].v.slice(),ka()}var nt=new so,ne=null,Oi=!1,wr=!1,Op=!1,bi="",Pp=0,Na=()=>ne?ne.play:Ae==="16"||ht===5?vt:Oi,Ji=()=>!wr&&(ne?ne.play:Na()||Ae!=="16"&&nt.active),tn,mv=!1,uv=!1,Ks=Y0(),Kt,F=s=>document.getElementById(s),Mi=F("viewport"),at=F("scene"),un=F("card"),ii=F("directory"),bo=s=>vo.find(e=>e.id===s),It=s=>'<svg aria-hidden="true"><use href="#'+s+'"/></svg>',bn=0,dn="ru",Ae="",Hn="",ht=0,Ia="",Ht=!1,je=!1,jp=!1,Ms=!0,Ss=!0,Gn=!1,xi=!1,es=!0,_t=0,vt=!1,Mn=3,Z=(s,e)=>dn==="ru"?s:e,wo=matchMedia("(prefers-reduced-motion:reduce)").matches,UT=["Blocking","Spline","Polish","Final"],hn=Vs.clamp,FT={},ys={},Tr=[],xh={},gv=[],Kp={},Jp={},ze=new Xe,OT=new Xe,kT=new L,Aa=new Ml,si=new al,Mt=new fs(-1,1,1,-1,.1,80),Qe,ri,Zt,Jt,Ea,dt,Ua,Mo,js=new fs(-1,1,1,-1,.1,80),BT=matchMedia("(pointer:coarse)"),hv=()=>Math.min(innerWidth,innerHeight)<555||BT.matches&&Math.min(innerWidth,innerHeight)<880;function zT(){let s=Math.min(ze.x/se.w,ze.y/se.h)*540;return js.left=-(js.right=ze.x/s),js.bottom=-(js.top=ze.y/s),js.position.copy(Mt.position),js.quaternion.copy(Mt.quaternion),js.updateProjectionMatrix(),js.updateMatrixWorld(),js}var yo=!1,kp=!1,_v=!1,en="auto",Lp=!1,bh=["auto","eco","detail"];try{let s=localStorage.getItem("madina.render");bh.includes(s)&&(en=s)}catch{}function VT(s){if(bh.includes(s)){en=s;try{localStorage.setItem("madina.render",en)}catch{}tn?.reset(),fn()}}Aa.layers.enable(2);var Ra=Vs.degToRad,fv=new dr,vv=new De,HT=new _n;function GT(s=Mt){s.updateMatrixWorld(),fv.setFromProjectionMatrix(vv.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)),ri.updateMatrixWorld();for(let e of Tr){let t=e.material?.uniforms?.part?.value,n=e.userData.living?(t===20?114:t===32?42:t===38||t===43?32:180)/270:1e-4;e.visible=e.children.length>0||!Zp&&e.userData.living||fv.intersectsBox(HT.copy(e.geometry.boundingBox).expandByScalar(n).applyMatrix4(e.matrixWorld))}}function nc(){for(let s of Tr)s.visible=!0}var yv=[[768,512,1650,1480,0,30],[420,410,820,564,-4,21],[1320,542,575,586,-21,14],[1045,330,786,600,-4,16],[314,779,661,414,7,23]],se={x:768,y:512,z:682,w:1650,h:1480,yaw:0,a:30,zoom:1},$p=()=>new L(768,62/.96,0).divideScalar(270);function WT(s,e,t=0){return $p().add(new L(s-768,(512-e)*.96+t*.28,(e-512)*.28+t*.96).divideScalar(270))}function xv(s){if(je){let[t,n]=Cp[s.id]||s.anchor;return[ze.x/2+(t-se.x)*Vn,ze.y/2+(n-se.y)*Vn]}let e=ys[s.id].getWorldPosition(kT).project(Mt);return[(1+e.x)*ze.x/2,(1-e.y)*ze.y/2]}var Vn=1;function Qi(s=!0){if(!(!Ht||!ze.x||!ze.y)){if(Vn=Math.min(ze.x/se.w,ze.y/se.h)*se.zoom,je)F("flat").style.cssText="width:"+1650*Vn+"px;height:"+1480*Vn+"px;left:"+(ze.x/2-(se.x+57)*Vn)+"px;top:"+(ze.y/2-(se.y+228)*Vn)+"px";else{let e=ze.x/Vn/540,t=ze.y/Vn/540;Object.assign(Mt,{left:-e,right:e,top:t,bottom:-t}),Mt.rotation.set(-Ra(se.a),Ra(se.yaw),0,"YXZ"),Mt.position.copy(WT(se.x,se.y,se.z)).add(new L(0,0,14).applyQuaternion(Mt.quaternion)),Mt.updateProjectionMatrix(),Mt.updateMatrixWorld(),s&&fn()}ne||Ba()}}var xo=!1,Bp=0,zp=0,Vp=0,Oa,Js=0,Ar=null,Bn=Math.min(1.7,devicePixelRatio),Dp,Hp,Gp=0,bv=location.hash==="#qa"&&new URLSearchParams(location.search).get("clip")==="0"?!1:null;function Mh(){Dp?.removeEventListener("change",Mh),Dp=matchMedia("(resolution: "+devicePixelRatio+"dppx)"),Dp.addEventListener("change",Mh),Bn=Math.min(1.7,devicePixelRatio),Pa=!1,Ht&&(tn?.reset(),ki())}Mh();window.addEventListener("resize",()=>{Bn!==Math.min(1.7,devicePixelRatio)&&Mh()});var Pa=!1,Ui=!1,ic,$i=!1;function La(){clearTimeout(ic),Ui=!1,Ks.settle(Js),fn()}function Sh(){!Qe||je||!dt||(Ui||(Pa=Oa.info().high),Ui=!0,clearTimeout(ic),ic=setTimeout(()=>{sc()||La()},150))}function fn(){!je&&Ht&&!To.open&&Oa.request()}function wh(s={}){if(To.open)return{reused:!1};if(s.id&&ts&&XT(s.begin),ne?s.id&&!wr&&Bv(s.begin):s.id&&!wr&&wv(s.begin),!ne&&s.id&&Ji()){let p=Vt?Math.max(0,(s.begin-Vt)*.001):0;if(Vt=s.begin,Ae==="16")_t+=p/60,_t>=1&&(_t=1,vt=!1,Vt=0,tr());else{let w=p;for(;nt.active&&w>.1;)nt.step(.1,Na()),w-=.1;nt.step(w,Na()),_t=nt.frame/1440;let b=nt.response;bi&&Ae===bi&&(!b||b.id===Ae&&b.age>b.wait+1.49)&&(bi="",Bi(Ph(Ae)))}Si(!1)}else Ji()||(Vt=0);if(!$i){let p=ne?en==="detail":ht===5&&bn||Ae==="I"||Ae==="16"||se.zoom>1.3,w=!p&&Ji()&&!Ae&&se.zoom<=1.3,b=Math.max(1,ze.x*ze.y);s.slow&&(Lp=!0),(s.high||s.recovered)&&(Lp=!1),yo=en==="eco"||en==="auto"&&Lp;let y=hv(),M=en==="eco"?y?245e3:277e3:yo&&y?278e3:yo?415e3:y?457e3:246e4,A=yo&&en!=="detail"&&!ne,S=Ji()&&!Ae&&se.zoom<=1.3&&(ht===0||ht===5&&bn===4),R=Ji()&&(ht===5&&[1,2,3].includes(bn)||Ae==="I"||Ae==="16"),v=en==="eco"?21e4:y?238e3:26e4,x=w&&en!=="detail"?Math.min(Bn,Math.sqrt(M/b)):Bn;A&&S&&(x=Math.min(Bn,Math.sqrt(v/b))),A&&R&&(x=Math.min(Bn,Math.sqrt((y?351e3:34e4)/b)));let D=ts&&en!=="detail"&&(yo||s.costly)&&!Pa?Math.min(Bn,Math.sqrt((en==="eco"?92500:112e3)/b)):!Ui||p||Pa||en==="detail"?x:Math.min(x,Math.max(.85,Math.min(1,864/ze.x))),N=Qe.getSize(OT);(D!==Qe.getPixelRatio()||N.x!==ze.x||N.y!==ze.y)&&Qe.setDrawingBufferSize(ze.x,ze.y,D)}Qe.setRenderTarget(null);let e=performance.now();if(Vp=e-(s.begin??e),!$i){let p=yv.findIndex(S=>Math.abs(S[4]-se.yaw)<1e-5&&Math.abs(S[5]-se.a)<1e-5),w=Ji()||ni.isTweening(Jt.rotation)||ni.isTweening(Ea.rotation)||Ae==="I"||Ae==="16"||Ae==="E",b=en!=="detail"&&Ui&&!Pa&&Ae!=="I"&&Ae!=="16"&&se.zoom<=1.3&&!ni.isTweening(Jt.rotation),y=se.yaw>=-43&&se.yaw<=16&&se.a>=10&&se.a<=32,M=Ae==="16"&&Math.abs(se.a-16.26)<1e-5&&Math.abs(se.yaw)<1e-5&&!sc()&&!li.size&&!ni.isTweening(Ea.rotation),A=Ar!==null&&p>=0&&!w;dt.choose(M?7:A||p>=0&&!w?p:b&&y?6:-1)}zp=performance.now()-e;let t=at.width*at.height,n=ne?.play&&[3,4].includes(ne.index)&&t<=7e5,i=ne?.play&&en!=="detail"&&!$i&&t<=26e5&&(n||ne.weight===0||ne.weight===1)&&se.zoom>=1&&se.zoom<=1.1,r=i&&n,o=i?zT():Mt;$i&&dt.info().active!==6?nc():GT(o),kp=!$i&&!Ae&&(ht===0||ht===5&&bn===4||!!ts)&&Ji()&&Vn*Qe.getPixelRatio()<=.65&&(yo||hv()&&en==="auto"),Kt.overview(kp),Jt.userData.greet(),dt.trace(Zt);let a=ne?ne.motion&&!i:sc()||li.size>0,l=ni.isTweening(Jt.rotation),c=ni.isTweening(Ea.rotation),u=l&&s.costly&&!tn.info().cache&&!xi&&!vt&&!$i&&uv;l&&(uv=!1);let h=ne?.play||Ji()||nt.active||ht===5&&!Ae&&!!bn||Ae==="16"&&_t>0&&_t<1,f=ne&&!ne.play||ai||$i||mv||a||c||u?"":l?"face":h?"stroke":xi?"fx":"",d=!i&&(bv??(!$i&&s.costly&&(!f||f!==tn.info().mode)&&(se.w<1260||se.zoom>1.15||Ae==="I"||Ae==="16")));Gp=d?Hp.apply(vv,at.width,at.height):0,Fp=Zp&&!$i?Up.apply(Mt,at.width,at.height):0;let _=performance.now();Bp=_-(s.begin??_);try{tn.render(f,[r?"dusk":In,Ia,r?!1:Gn,xi,es,Ms,Ss,dt.info().active,Ae,f==="fx"?_t:0],[Ua,Mo],o,i?se.zoom:1,r?ne.weight:null)}finally{Up.restore(),d&&Hp.restore()}let g=tn.info().hit,m;if(s.id&&(Ks.active()||!wh.done)&&(m=Ks.submit({...s,commands:_,prep:Bp,prepareLOD:zp,prepareSize:Vp,flight:Js,culled:Gp,dpr:Bn,deviceDpr:devicePixelRatio,lodFull:![5,6].includes(dt.info().active),dprFull:Qe.getPixelRatio()===Bn,full:!Ui&&![5,6].includes(dt.info().active)&&Qe.getPixelRatio()===Bn,light:Ms,night:Gn,fairy:Ss,hover:Ia,face:Jt.rotation.y,hand:Zt.position.toArray(),ear:Ea.rotation.y,motion:!!(a||Ji()||xi||l||c),view:ht,opened:Ae,phase:_t,stage:Mn,rain:xi,steam:es,skipped:Fp,dual:tn.info().dual,buffer:[at.width,at.height],slot:dt.info().active,tri:Qe.info.render.triangles,reused:g,layer:tn.info().mode,pose:[se.x,se.y,se.w,se.yaw,se.a,se.zoom,se.z,se.h]}),wh.done=!0),s.id&&F("flat").classList.contains("opening")){let p=m,w=()=>{Vt=0,F("flat").hidden=!0,F("flat").classList.remove("opening"),F("loading").hidden=!0};m=b=>{p?.(b),w()},Oa.info().failed&&requestAnimationFrame(w)}return{done:m,reused:g}}function ki(){ze.set(Mi.clientWidth,Mi.clientHeight),ne&&Object.assign(se,kv(id(ne.time,wo))),Qi()}new ResizeObserver(()=>{(ze.x!==Mi.clientWidth||ze.y!==Mi.clientHeight)&&ki()}).observe(Mi);function Mv(s){let e=Mi.getBoundingClientRect(),t=Math.min(s.width/se.w,s.height/se.h)*se.zoom;if(!je&&!wo&&t>0&&e.width&&e.height){let n=new L((e.left+e.width/2-s.left-s.width/2)/t,(s.top+s.height/2-e.top-e.height/2)/t,0).applyQuaternion(Mt.quaternion);se.x+=n.x,se.y+=-.96*n.y+.28*n.z,se.z+=.28*n.y+.96*n.z,se.zoom=t/Math.min(e.width/se.w,e.height/se.h)}ze.set(Mi.clientWidth,Mi.clientHeight)}var ts=null;function sc(){return!!ts||ni.isTweening(se)}function Rh(){ts=null,ni.killTweensOf(se)}function XT(s){if(!ts||!ze.x||!ze.y)return;ts.step(s,ze.x,ze.y,se)>=1?(ts=null,Ar=null,clearTimeout(ic),Ui=!1,Ks.settle(Js)):Oa.request(),Qi(!1)}function Th(s){return s*s*(3-2*s)}function Bi(s,e=!1){Rh(),xo=!1,Js++,ws("");let t=Object.keys(s).length===1;Ar=t?s.zoom??null:null;let n={...se,...s};if(wo){Object.assign(se,s),Ar=null,Qi(),La();return}let i=f=>Math.min(ze.x/f.w,ze.y/f.h),r=i(se)*se.zoom,o=i(n)*n.zoom,a=Math.hypot(n.x-se.x,n.y-se.y,n.z-se.z),l=a/(se.w+n.w),c=Math.abs(n.yaw-se.yaw)+Math.abs(n.a-se.a),u=e?.24:hn(.39+.23*Math.abs(Math.log(o/r))+.46*l+.003*c,.41,1.08),h=hn((l-.19)*.9,0,.68);if(!je&&!t&&ze.x&&ze.y){if(a+c+Math.abs(Math.log(o/r))<1e-5){Object.assign(se,s),Qi(),La();return}Sh(),ts=pm(se,s,u,h,performance.now()),fn();return}xo=!0,Sh(),ni.to(se,{...s,duration:u,ease:e?"power2.out":Th,onUpdate:function(){let f=e?1-(1-this.progress())**3:Th(this.progress());se.zoom=r*Math.pow(o/r,f)*Math.exp(-h*16*f*f*(1-f)*(1-f))/i(se),xo=this.time()<.012,Qi()},onComplete:()=>{Object.assign(se,s),se.zoom=n.zoom,xo=!1,Ar=null,Qi(),La()}})}var Sv={5:[265,165,1114,18,-9,284,180],6:[1046,397,335,13,-34,790,495],7:[278,327,779,11,-18,298,186],8:[375,323,607,15,12,373,233],9:[728,532,308,15,-25,462,289],10:[261,156,1111,27,16,408,255]};function oi(s){if(s===5&&bn===4)return oi(0);if(s===5&&bn){let[l,c,u,h,f,d,_]=Sv[bn]||(bn===1?[600,386,638,10,-30,176,174]:bn===3?[576,356,606,14,-24,350,291]:[535,294,555,28,-42,135,118]),g=c-62/.96;return{x:l,y:512-g*.96+u*.28,z:g*.28+u*.96,w:d,h:_,a:h,yaw:f,zoom:1}}if(s===5)return{x:537,y:512-(297-62/.96)*.96+614*.28,z:(297-62/.96)*.28+614*.96,w:495,h:413,yaw:0,a:30,zoom:1};if(!s&&je)return{x:768,y:512,z:0,w:1650,h:1480,yaw:0,a:30,zoom:1};if(!s)return{x:768,y:512,z:682,w:1650,h:1480,yaw:0,a:30,zoom:1};let[e,t,n,i,r,o]=yv[s],a=[0,604,724,506,1142][s];if(!je){let l=ri.getObjectByName(["Overview","Desk","Shelf","WindowView","LoungeView"][s]),c=l.getWorldPosition(new L).add(new L(0,0,-14).applyQuaternion(l.getWorldQuaternion(new gt))).sub($p()).multiplyScalar(270);e=768+c.x,t=512-c.y*.96+c.z*.28,a=c.y*.28+c.z*.96}return{x:e,y:t,z:a,w:n,h:i,yaw:r,a:o,zoom:1}}function rc(s){Ht&&(Qs(),Va(!1),ht=s,vt=!1,Vt=0,!je&&Kt&&(_t=nt.frame/1440,Mn=3,Si(!1)),er(),ki(),Bi(oi(s)),Sn())}function oc(s,e=!1){Ht&&(Qs(),bi="",Rh(),Bi({zoom:hn((Ar??se.zoom)*s,.72,4.7)},e))}function qT(s){for(;s;){if(s.userData.zone)return s.userData.zone;s=s.parent}return""}var YT=["#ffce98,#8dd0d9","#a2e8ef,#1e95c6","#ffc467,#d95667","#ff9c79,#625897","#667bd0,#212859","#92b6c8,#395362","#edf8ff,#899cce"],dv=s=>'<span class="sample" style="background:linear-gradient(28deg,'+YT[s]+')"></span>',xs=0,Ch=2;function Qp(){let s=F("look").getBoundingClientRect(),e=F("skies");e.style.right=Math.max(9,Math.min(innerWidth-e.offsetWidth-10,innerWidth-s.right))+"px",e.style.top=Math.max(8,Math.min(innerHeight-e.offsetHeight-9,s.bottom+7))+"px"}function $s(s=!1){F("skies").hidden=!0,F("look").setAttribute("aria-expanded","false"),s&&F("look").focus()}function Ih(){let s=F("sky");s.hidden=je,s.innerHTML=It(Gn?"sun":"moon"),s.title=Gn?Z("\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0437\u0430\u043A\u0430\u0442","Sunset"):Z("\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0432\u0435\u0447\u0435\u0440\u043D\u0438\u0439 \u0441\u0432\u0435\u0442","Evening light"),s.setAttribute("aria-label",s.title),F("look").innerHTML=dv(In)+jn[In][dn]+"<i></i>";let e=Z("\u0421\u0432\u0435\u0442 \u0438 \u043F\u043E\u0433\u043E\u0434\u0430","Light and weather");F("look").title=e,F("look").setAttribute("aria-label",e+" \xB7 "+jn[In][dn]),F("skies").setAttribute("aria-label",e),F("skies").innerHTML='<div class="cardtop"><b>'+e+'</b><button id="hideSkies" aria-label="'+Z("\u0417\u0430\u043A\u0440\u044B\u0442\u044C","Close")+'">'+It("cross")+'</button></div><div class="slist">'+jn.map((t,n)=>'<button data-preset="'+n+'" aria-pressed="'+(n===In)+'">'+dv(n)+t[dn]+"</button>").join("")+'</div><button id="cycle" aria-pressed="'+(Ut>=0)+'">'+(Ut>=0?"\u2161 "+Z("\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043F\u043E\u043A\u0430\u0437","Stop tour"):It("play")+Z("\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0432\u0441\u0435","Play all")+"<small>70 "+Z("\u0441","s")+"</small>")+"</button>",F("skies").hidden||Qp()}function em(){Pt.switchAir(Yt),dt.climate.value.fromArray(Yt),dt.update(Yt[4],Ms,Ss,Yt[7]),Ua&&(Ua.visible=Yt[3]+Yt[7]>1e-4);let s=Yt[0],e=Yt[1],t=Yt[2],n=Yt[3],i=Yt[7],r=Math.max(0,1-Yt[4]-.06*s-t-.86*n-.72*i),o=Math.max(0,1-s-e-t-n-r-i),a=(h,f,d,_,g,m,p)=>Math.round(o*h+r*f+s*d+e*_+t*g+i*m+n*p),l=(h,f,d)=>"rgb("+h+" "+f+" "+d+")",c=l(a(153,83,194,95,34,101,132),a(83,65,136,137,45,129,140),a(106,108,133,147,86,143,181)),u=l(a(86,32,104,37,8,24,44),a(37,28,66,63,12,39,48),a(62,58,87,81,35,57,84));document.body.style.background="radial-gradient(ellipse at 50% 46%,"+c+","+u+")"}function ka(){Ih(),document.body.classList.toggle("twilight",Gn),em(),Qe.toneMappingExposure=Gn?.65:.76}function Er(s,e=1.85,t=!1){!Ht||je||!jn[s]||(t||(Ut=-1),s<5&&(Ch=s),In=s,Gn=s===3||s===4||s===6,xi=s===5,ai=wo&&!t?0:e,Da=0,Eh=Yt.slice(),xs=0,ai||(Yt=jn[s].v.slice()),ka(),(Ae==="B"||Ae==="C")&&tr(),fn(),Sn())}function wv(s){if(!ai&&Ut<0)return;let e=xs?Math.max(0,(s-xs)/1e3):0;for(xs=s;e>1e-8&&(ai||Ut>=0);){let t=e;Ut>=0&&(t=Math.min(t,(Math.floor((Ut+3)/10)+1)*10-3-Ut,70-Ut)),e-=t,ZT(t,s)}}function ZT(s,e){if(ai){Da+=s;let t=Math.min(1,Da/ai),n=t*t*t*(10+t*(-15+6*t));Yt=Eh.map((i,r)=>i+(jn[In].v[r]-i)*n),t>=1&&(ai=0,Yt=jn[In].v.slice()),em()}if(Ut>=0){let t=Math.floor((Ut+3)/10);Ut+=s;let n=Math.floor((Ut+3)/10);Ut>=70?(Ut=-1,Ih()):n>t&&(Er(n%7,3,!0),xs=e)}}F("sky").onclick=()=>Er(Gn?2:3);F("look").onclick=()=>{if(!F("skies").hidden){$s();return}F("skies").hidden=!1,F("look").setAttribute("aria-expanded","true"),Qp(),F("skies").querySelector("[data-preset][aria-pressed=true]")?.focus()};F("skies").onclick=s=>{let e=s.target.closest("button");e&&($s(!0),e.dataset.preset&&Er(+e.dataset.preset),e.id==="cycle"&&(Ut>=0?(Ut=-1,Ih()):(Ut=0,Er(0,1.35,!0))))};window.addEventListener("resize",()=>{F("skies").hidden||Qp()});document.addEventListener("pointerdown",s=>{!F("skies").hidden&&!s.target.closest("#look,#skies")&&$s()});var jT=new De,KT=new as;function tm(s,e,t=!1){if(!Ht)return"";if(je){let o=32,a="";for(let l of vo){let[c,u]=xv(l),h=Math.hypot(c-s,u-e);h<o&&(o=h,a=l.id)}return a}Aa.setFromCamera({x:s/ze.x*2-1,y:1-e/ze.y*2},Mt);let n=[];for(let o of Tr){let a=jT.copy(o.matrixWorld).invert();KT.copy(Aa.ray).applyMatrix4(a).intersectsBox(o.geometry.boundingBox)&&n.push(o)}let i=Aa.intersectObjects(n,!1)[0],r=Aa.intersectObject(ys.I.children[0],!1)[0];if(r&&(!i||r.distance<i.distance+.02))return"I";if(i&&i.object.userData.hit)return i.object.userData.hit;if(t)return"";for(let o of Aa.intersectObjects(gv,!1))if((!i||o.distance<i.distance+.02)&&o.object.userData.id!=="G")return o.object.userData.id;return""}var Nt=-1,Fa=!0,Tv=["I","16","E","B"],Av="madina.visit.24";try{Fa=localStorage.getItem(Av)!=="seen"}catch{}var nm=s=>({I:Z("\u041F\u043E\u0437\u0434\u043E\u0440\u043E\u0432\u0430\u0442\u044C\u0441\u044F \u0441 \u041C\u0430\u0434\u0438\u043D\u043E\u0439","Say hello to Madina"),E:Z("\u041F\u043E\u0433\u043B\u0430\u0434\u0438\u0442\u044C \u043A\u043E\u0442\u0430","Pet the cat"),B:Z("\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u043F\u043E\u0433\u043E\u0434\u0443","Change the weather"),A:Z("\u041D\u0430\u0441\u0442\u043E\u043B\u044C\u043D\u0430\u044F \u043B\u0430\u043C\u043F\u0430","Desk lamp"),D:Z("\u0420\u0430\u0434\u0438\u043E \xB7 Amber Lines","Radio \xB7 Amber Lines"),F:Z("\u041F\u0435\u0440\u0435\u0440\u044B\u0432 \u043D\u0430 \u0447\u0430\u0439","Take a tea break"),16:Z("\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u044D\u0442\u0430\u043F\u044B \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u0438","See the animation stages")})[s]||bo(s)[dn].title;function Ev(s,e){s.onfocus=s.onmouseenter=()=>ws(e,s.offsetLeft,s.offsetTop-13),s.onblur=s.onmouseleave=()=>ws("")}function Rv(){let s=Fa&&Ht&&!je;document.body.classList.toggle("invited",s),F("invite").hidden=F("hintPins").hidden=!s,s&&(F("helloTitle").innerHTML=Z("\u041F\u0440\u0438\u0432\u0435\u0442, <span>\u044F \u041C\u0430\u0434\u0438\u043D\u0430</span>","Hi, <span>I\u2019m Madina</span>"),F("helloBody").textContent=Z("\u042F 3D-\u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440. \u0425\u043E\u0447\u0435\u0448\u044C \u0443\u0432\u0438\u0434\u0435\u0442\u044C, \u043A\u0430\u043A \u044F \u0440\u0430\u0431\u043E\u0442\u0430\u044E?","I bring characters to life in 3D. Want to see what\u2019s on my desk?"),F("begin").innerHTML=Z("\u041D\u0430\u0447\u0430\u0442\u044C \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0443","Take a tour")+It("ahead"),F("skip").textContent=Z("\u041F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C","Skip"),F("hintPins").replaceChildren(...["I","E","B"].map(e=>{let t=document.createElement("button");return t.dataset.pin=e,t.innerHTML=It("sun"),t.setAttribute("aria-label",nm(e)),Ev(t,e),t.onclick=()=>zi(e),t})),Ba())}function JT(){if(F("hintPins").hidden)return;let s=Math.min(1,Vn*2.35);for(let e of F("hintPins").children){let t=e.dataset.pin,n=Jp[t];if(!n)continue;let[i,r]=t==="I"?[31,-58]:t==="E"?[-40,-25]:[14,-16];e.style.left=hn(n[0]+i*s,23,ze.x-23)+"px",e.style.top=hn(n[1]+r*s,23,ze.y-23)+"px"}}function Qs(){if(!(!Fa||!Ht||je)){Fa=!1,ws(""),Rv();try{localStorage.setItem(Av,"seen")}catch{}ki()}}F("skip").onclick=()=>{Qs(),F("meet").focus({preventScroll:!0})};F("begin").onclick=()=>Cv();function Cv(){!Ht||je||(Ae&&Va(!1),$s(),Hn="",ht=0,vt=!1,Mn=3,zi("I",0),sm=oi(0),Ca=F("menu"))}function $T(){let s=Z(["\u0417\u0430 \u043C\u043E\u0438\u043C \u0441\u0442\u043E\u043B\u043E\u043C","\u041E\u0434\u0438\u043D \u0448\u0442\u0440\u0438\u0445","\u0422\u0438\u0445\u0438\u0439 \u0441\u043E\u0441\u0435\u0434","\u0417\u0430 \u043E\u043A\u043D\u043E\u043C"],["At my desk","A single stroke","My quiet neighbour","Outside the window"]),e=Z(["\u042F \u041C\u0430\u0434\u0438\u043D\u0430, 3D-\u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440. \u041C\u043D\u0435 \u043D\u0440\u0430\u0432\u0438\u0442\u0441\u044F \u043B\u043E\u0432\u0438\u0442\u044C \u043C\u043E\u043C\u0435\u043D\u0442, \u043A\u043E\u0433\u0434\u0430 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436 \u0435\u0449\u0451 \u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u0441\u043A\u0430\u0437\u0430\u043B, \u0430 \u043F\u043E \u0432\u0437\u0433\u043B\u044F\u0434\u0443 \u0443\u0436\u0435 \u0432\u0441\u0451 \u043F\u043E\u043D\u044F\u0442\u043D\u043E.","\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0438, \u043A\u0430\u043A \u043A\u0438\u0441\u0442\u044C \u0437\u0430\u043C\u0435\u0434\u043B\u044F\u0435\u0442\u0441\u044F \u043A \u043A\u043E\u043D\u0446\u0443 \u043B\u0438\u043D\u0438\u0438. \u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043E\u0442 \u043F\u043B\u0430\u043D\u0448\u0435\u0442\u0430 \u043E\u0442\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043F\u0435\u0440\u043E, \u0430 \u043F\u043E\u0442\u043E\u043C \u044F \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u044E \u0432\u0437\u0433\u043B\u044F\u0434.","\u0421\u0442\u043E\u0438\u0442 \u0435\u043C\u0443 \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0433\u043B\u0430\u0437\u0430, \u0438 \u044F \u0442\u043E\u0436\u0435 \u043E\u0442\u0432\u043B\u0435\u043A\u0430\u044E\u0441\u044C \u043E\u0442 \u0440\u0438\u0441\u0443\u043D\u043A\u0430. \u041F\u043E\u0433\u043B\u0430\u0434\u044C \u0435\u0433\u043E \u0435\u0449\u0451 \u0440\u0430\u0437, \u043A\u043E\u0433\u0434\u0430 \u043E\u043D \u0443\u0441\u043D\u0451\u0442.","\u0417\u0434\u0435\u0441\u044C \u043C\u043E\u0436\u043D\u043E \u0437\u0430\u0434\u0435\u0440\u0436\u0430\u0442\u044C\u0441\u044F. \u0412\u044B\u0431\u0435\u0440\u0438 \u0434\u043E\u0436\u0434\u044C \u0438\u043B\u0438 \u0441\u043D\u0435\u0433, \u0430 \u0435\u0441\u043B\u0438 \u0445\u043E\u0447\u0435\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0443\u0448\u0430\u0442\u044C \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0443\u044E, \u0432\u043A\u043B\u044E\u0447\u0438 \u0437\u0432\u0443\u043A \u0432\u0432\u0435\u0440\u0445\u0443."],["I\u2019m Madina, a 3D animator. I love the moment when a character hasn\u2019t said a word yet, but one look tells you everything.","Watch my wrist slow down at the end of a line. The pen lifts off the tablet just before I look up.","Whenever he opens his eyes, I glance up from my drawing. Give him another scratch when he falls asleep.","Stay a little longer. Try rain or snow and turn on the sound at the top to hear the room."]),t=Z(["\u041A \u043F\u043B\u0430\u043D\u0448\u0435\u0442\u0443","\u041A \u043A\u043E\u0442\u0443","\u041A \u043E\u043A\u043D\u0443","\u0412 \u043A\u043E\u043C\u043D\u0430\u0442\u0443"],["To the tablet","Meet the cat","To the window","Back to the room"]),n=Z("\u0417\u0430\u043A\u043E\u043D\u0447\u0438\u0442\u044C \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0443","End tour"),i=Tv.map((o,a)=>'<i class="'+(a<=Nt?"lit":"")+'"></i>').join(""),r=Nt===0?zn("action",Z("\u041F\u043E\u0437\u0434\u043E\u0440\u043E\u0432\u0430\u0442\u044C\u0441\u044F \u0435\u0449\u0451 \u0440\u0430\u0437","Say hello again")):Nt===1?zn("play",vt?Z("\u041F\u0430\u0443\u0437\u0430","Pause"):Z("\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C","Play"))+zn("replay",Z("\u0421\u043D\u0430\u0447\u0430\u043B\u0430","Replay")):Nt===2?zn("action",Z("\u041F\u043E\u0433\u043B\u0430\u0434\u0438\u0442\u044C \u043A\u043E\u0442\u0430","Pet the cat")):[Ch,5,6].map((o,a)=>zn("sky"+o,a?jn[o][dn]:Z("\u042F\u0441\u043D\u043E","Clear"),In===o)).join("");un.dataset.id=Ae,un.dataset.walk=String(Nt),un.setAttribute("aria-labelledby","stopTitle"),un.innerHTML='<div class="cardtop"><span class="eyebrow">'+Z("\u041F\u0440\u043E\u0433\u0443\u043B\u043A\u0430","Studio tour")+" &nbsp; 0"+(Nt+1)+' / 04</span><button class="close" data-do="close" aria-label="'+n+'">'+It("cross")+'</button></div><div class="pathLine" aria-hidden="true">'+i+'</div><h2 id="stopTitle">'+s[Nt]+"</h2><p>"+e[Nt]+'</p><div class="links">'+r+'</div><div class="walkNav">'+(Nt?zn("prevStop",It("ahead")+Z("\u041D\u0430\u0437\u0430\u0434","Back")):zn("close",Z("\u041F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C","Skip")))+'<button class="gold" data-do="'+(Nt===3?"close":"nextStop")+'">'+t[Nt]+It("ahead")+"</button></div>",un.scrollTop=0}function Ba(){if(!Ht)return;let s="",e=[];for(let t of vo){let n=Kp[t.id];if(!n)continue;let[i,r]=xv(t);Jp[t.id]=[i,r];let o=Hn===t.type&&i>0&&i<ze.x&&r>0&&r<ze.y&&!Ae;if(n.hidden=!o,!o)continue;let a=ze.x<800?42:38,l=1/0,c;for(let f=0;f<100;f++){let d=f*2.39996,_=8*Math.sqrt(f),g=hn(i+Math.cos(d)*_,22,ze.x-22),m=hn(r+Math.sin(d)*_,22,ze.y-22),p=Math.hypot(i-g,r-m)+e.reduce((w,[b,y])=>w+Math.max(0,a-Math.hypot(b-g,y-m))*35,0);if(p<l&&(c=[g,m],l=p),l===0)break}let[u,h]=c;e.push(c),n.style.left=u+"px",n.style.top=h+"px",Math.hypot(u-i,h-r)>15&&(s+='<path d="M'+i+" "+r+" L"+u+" "+h+'" stroke="#ffe0a2" stroke-width="2"/><circle cx="'+i+'" cy="'+r+'" r="3" fill="#ffe0a2"/>')}F("threads").innerHTML=s,JT()}function ws(s,e,t){if(s!==Ia){if(!je&&Ht){for(let i of[Ia,s])if(i)for(let r of xh[i])r.material.uniforms.hovered.value=+(i===s);fn()}Ia=s}at.style.cursor=s?"pointer":"grab";let n=F("tip");n.hidden=!s||!Number.isFinite(e),n.hidden||(n.textContent=nm(s),n.style.left=hn(e+15,2,ze.x-n.offsetWidth-5)+"px",n.style.top=hn(t-n.offsetHeight-10,2,ze.y-n.offsetHeight-3)+"px")}function QT(s,e){ri.updateMatrixWorld(!0);for(let n of vo){let i=ys[n.id]=ri.getObjectByName(n.node),r=FT[n.id]=ri.getObjectByName("VIS_"+n.key);if(!i||i.userData.id!==n.id||r.userData.zone!==n.id)throw Error(n.node);let o=new bt(new hr(1,1,1),new pi({side:Wt}));o.visible=!1,o.userData.id=n.id,i.add(o),gv.push(o),xh[n.id]=[]}ri.traverse(n=>{if(!n.isMesh||!n.visible||n.isInstancedMesh)return;Tr.push(n);let i=qT(n);n.userData.hit=i,i&&xh[i].push(n),dt.set(n,i),n.geometry.computeBoundingBox();let r=n.geometry.index;n.raycast=function(o,a){let l=this.geometry.index;this.geometry.index=r;try{bt.prototype.raycast.call(this,o,a)}finally{this.geometry.index=l}}}),[Zt,Jt,Ea]=["DrawingHand","HeadTurn","EarR"].map(n=>ri.getObjectByName(n));for(let n of[Zt,Jt,Ea])n.userData.p0=n.position.clone(),n.userData.r0=n.rotation.clone();for(let n of Tr)n.updateMatrix(),n.matrixAutoUpdate=!1;Ua=E0(dt,si),Mo=k0(dt,si),Kt=j0(s,si,dt,e,Qe.capabilities.maxVertexUniforms),Up=S0(Kt.parts),K0(Kt,Zt,Jt),xh.I.push(...Kt.parts),da(Zt,Jt,0,3),ys.I.position.set(598/270,354/270,622/270),si.add(ri),Hp=z0(Tr.filter(n=>!n.userData.living)),tn=q0(Qe,si,Mt,[...Tr,...Kt.parts]),si.updateMatrixWorld(!0),ka()}var eA={"10":[1281,433],"11":[423,798],"12":[498,765],"13":[1029,510],"14":[202,543],"15":[404,532],"16":[383,487],"G":[395,140],"D":[1074,415],"C":[1396,257],"B":[1116,266],"F":[300,532],"A":[168,330],"03":[160,449],"01":[307,415],"02":[459,361],"09":[1388,705],"05":[1231,560],"08":[1395,579],"04":[1415,432],"07":[1301,572],"06":[1271,694],"H":[319,842],"E":[279,729],"I":[605,385]};async function tA(){let s=F("data"),e=s.textContent.split("|"),t=s.dataset.weights.split(",").map(Number),n=t.reduce((a,l)=>a+l),i=t.map(()=>0),r=(a,l)=>{i[a]=Math.min(l,t[a]),F("loading").style.setProperty("--loaded",.035+.83*i.reduce((c,u)=>c+u)/n)},o=async(a,l)=>{let c;if(a.startsWith("assets/")){let h=await fetch(a);if(!h.ok||!h.body)throw Error("Missing asset");let f=0;c=h.body.pipeThrough(new TransformStream({transform(d,_){f+=d.length,r(l,f),_.enqueue(d)}}))}else{let h=Uint8Array.fromBase64?Uint8Array.fromBase64(a):nA(a);c=new Blob([h]).stream()}let u=await new Response(c.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return r(l,t[l]),l===0||l===4?J0(u):u};return Promise.all(e.map(o))}function Iv(s){for(let e of document.querySelectorAll("footer,#brand,#reel,#menu,#shortcuts,#sky"))e.inert=s;document.body.classList.add("booted")}function pv(s=!1){_v=s,je=!0,F("scene").style.opacity=0,document.querySelector("header").after(F("warning")),F("flat").classList.remove("opening"),F("flat").hidden=!1,Hn="portfolio",Lv()}function nA(s){let e=atob(s),t=new Uint8Array(e.length);for(let n=0;n<e.length;++n)t[n]=e.charCodeAt(n);return t}async function Pv(){for(let s of vo){let e=Kp[s.id]=document.createElement("button");e.hidden=!0,e.textContent=s.id,e.className=s.type==="atmosphere"?"air":"",e.onclick=()=>zi(s.id),Ev(e,s.id),F("markers").append(e)}im(),Iv(!0);try{let s=at.getContext("webgl2",{alpha:!0,antialias:!0});if(!s||!window.DecompressionStream||!window.TransformStream){pv();return}Qe=new $u({canvas:at,context:s,antialias:!0,alpha:!0}),Oa=V0(s,wh,location.hash==="#qa"&&new URLSearchParams(location.search).get("adaptive")==="1",()=>Js,()=>xo),at.addEventListener("webglcontextlost",u=>{u.preventDefault(),Ks.lifecycle("lost"),vt=!1,za(),Ae==="16"&&tr()}),at.addEventListener("webglcontextrestored",()=>{Ks.lifecycle("restored"),dt?.resetPrograms(),tn?.reset(),Pa=!1,Qe.toneMapping=wl,dt&&ka(),ki(),fn()}),ni.ticker.lagSmoothing(0),Qe.setPixelRatio(Bn),Qe.toneMapping=wl;let[e,t,n,i,r,o,a]=await tA();W0(o),F("loading").style.setProperty("--loaded",".89"),dt=X0(t,n,i);let[l,c]=await Promise.all([new Hl().parseAsync(e,""),new Hl().parseAsync(r,"")]);ri=l.scene,QT(c,a),F("loading").style.setProperty("--loaded",".96"),Lv()}catch(s){console.warn("3D unavailable",s.message),Ht||pv(!0)}}function Lv(){je&&Object.assign(se,oi(0)),Ks.loaded(),Ht=!0,je&&(F("loading").hidden=!0),F("data").remove(),ki(),im(),Iv(!1),document.body.dataset.ready=je?"2d":"3d",Oi=!je&&!wo,za(),Oi&&Sn()}function er(){za(),document.body.classList.toggle("overview",!Ae&&!ht);for(let s of F("views").children)s.setAttribute("aria-pressed",String(+s.dataset.view===ht&&!Ae));for(let s of["portfolio","atmosphere"])F(s).setAttribute("aria-pressed",String(Hn===s));Pt.focus(Ae==="B"||!Ae&&ht===3)}function Dv(){let s=Math.min(1440,1+Math.round(_t*1440));F("scrub").value=String(s),F("timecode").textContent=String(s).padStart(4,"0")+" / 1440";let e=(s-1)/24;F("scrub").setAttribute("aria-valuetext",e.toFixed(2)+" "+Z("\u0441","s")),F("cue").value=String([1,194,416,605,731,913,1161,1289].filter(t=>t<=s).pop()||1)}function lc(s){!Kt||ht!==5||Ae||Hn||(vt=!1,Vt=0,Mn=3,nt.seek((s-1+1440)%1440),_t=nt.frame/1440,Si(),za())}F("cue").onchange=s=>lc(+s.target.value);F("scrub").oninput=s=>lc(+s.target.value);F("prevF").onclick=()=>lc(+F("scrub").value-1);F("nextF").onclick=()=>lc(+F("scrub").value+1);F("details").onchange=s=>{!s.target.value||Ae||ht!==5||(bn=+s.target.value,Vt=0,Bi(oi(5)),er())};F("angles").onclick=s=>{let e=s.target.closest("button");!e||Ae||ht!==5||(bn=+e.dataset.lens,Vt=0,Bi(oi(5)),er())};function za(){let s=F("take");s.hidden=je||!Ht||!!Ae||!!Hn;let e=s.hidden||ht!==5;if(F("look").hidden=je||!Ht||!!Ae||ht===5||!!Hn,F("look").hidden&&$s(),F("greetings").hidden=s.hidden||ht===5,F("idle").innerHTML=It(Oi?"hold":"play"),F("idle").title=Oi?Z("\u041F\u0440\u0438\u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0443\u044E","Pause studio"):Z("\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C","Resume studio"),F("idle").setAttribute("aria-label",F("idle").title),F("watch").innerHTML=It("movie")+Z("\u041A\u0438\u043D\u043E \xB7 1 \u043C\u0438\u043D","Film \xB7 1 min"),F("watch").title=Ah(),F("meet").textContent=Z("\u041C\u0430\u0434\u0438\u043D\u0430","Madina"),F("kitty").textContent=Z("\u041A\u043E\u0442","Cat"),F("angles").hidden=F("line").hidden=e,!e){for(let t of F("angles").querySelectorAll("button"))t.setAttribute("aria-pressed",String(+t.dataset.lens===bn));F("details").value=bn>=5?String(bn):"",Dv()}s.innerHTML=It(vt?"hold":"play")+Z(vt?"\u041F\u0430\u0443\u0437\u0430":ht===5?"\u041F\u0443\u0441\u043A":"\u0420\u0430\u043A\u0443\u0440\u0441\u044B",vt?"Pause":ht===5?"Play":"Cameras"),s.setAttribute("aria-pressed",String(vt))}F("take").onclick=()=>{Kt&&(Qs(),ht!==5&&(ht=5,bn=4,Mn=3,_t=nt.frame/1440,Bi(oi(5))),vt=!vt,Vt=0,Si(),er(),Sn())};F("idle").onclick=()=>{Oi=!Oi,Vt=0,za(),Sn(),fn()};F("meet").onclick=()=>zi("I");F("kitty").onclick=()=>zi("E");function im(){let s=Z("\u042D\u043F\u0438\u0437\u043E\u0434","Beat");F("cue").setAttribute("aria-label",s);let e=Z(["\u041A\u043E\u043D\u0442\u0443\u0440","\u0428\u0442\u0440\u0438\u0445\u0438","\u041E\u0446\u0435\u043D\u043A\u0430","\u041F\u0440\u044F\u0434\u044C","\u0414\u0435\u0442\u0430\u043B\u0438","\u0424\u0430\u0437\u0430","\u041F\u0440\u0430\u0432\u043A\u0430","\u041F\u0440\u043E\u0431\u0435\u0433"],["Outline","Strokes","Review","Hair","Detail","Pose","Edit","Run"]);F("cue").innerHTML=[1,194,416,605,731,913,1161,1289].map((i,r)=>'<option value="'+i+'">'+e[r]+"</option>").join("");let t=Z(["\u0414\u0435\u0442\u0430\u043B\u0438","\u041A\u043E\u0442","\u041E\u043A\u043D\u043E","\u0427\u0430\u0448\u043A\u0430","\u041B\u0438\u0441\u0430","\u041B\u0438\u0441\u0442\u044C\u044F","\u041A\u0440\u0435\u0441\u043B\u043E"],["Details","Cat","Window","Tea","Fox","Leaves","Armchair"]);F("details").setAttribute("aria-label",t[0]),F("details").replaceChildren(...t.map((i,r)=>{let o=new Option(i,r?String(r+4):"");return r||(o.disabled=!0),o}));let n=Z(["\u0421\u0442\u043E\u043B","\u0412\u0437\u0433\u043B\u044F\u0434","\u0420\u0443\u043A\u0430","\u041F\u043E\u0440\u0442\u0440\u0435\u0442","\u041A\u043E\u043C\u043D\u0430\u0442\u0430"],["Desk","Gaze","Hand","Portrait","Room"]);for(let i of F("angles").querySelectorAll("button"))i.textContent=n[+i.dataset.lens];for(let[i,r]of[["angles",Z("\u041A\u0440\u0443\u043F\u043D\u044B\u0435 \u043F\u043B\u0430\u043D\u044B","Camera views")],["prevF",Z("\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u043A\u0430\u0434\u0440","Previous frame")],["nextF",Z("\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u043A\u0430\u0434\u0440","Next frame")],["scrub",Z("\u041A\u0430\u0434\u0440","Frame")]])F(i).setAttribute("aria-label",r),F(i).title=r;Ih(),document.documentElement.lang=dn,F("intro").innerHTML='<div class="eyebrow">Madina\u2019s Room</div><h1>'+Z("\u041C\u043E\u044F \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0430\u044F","My workshop")+"</h1><span>"+Z("\u041A\u043E\u0441\u043D\u0438\u0441\u044C \u043F\u0440\u0435\u0434\u043C\u0435\u0442\u0430 \u0438\u043B\u0438 \u0432\u044B\u0431\u0435\u0440\u0438 \u043A\u0440\u0443\u043F\u043D\u044B\u0439 \u043F\u043B\u0430\u043D.","Tap an object or choose a close-up.")+"</span>",F("shortcuts").innerHTML=["13","14","15"].map(i=>'<button data-short="'+i+'">'+bo(i)[dn].title+"</button>").join(""),F("shortcuts").onclick=i=>{let r=i.target.closest("button");r&&zi(r.dataset.short)},(!Ht||!F("loading").hidden)&&(F("loading").textContent=Z("\u041E\u0442\u043A\u0440\u044B\u0432\u0430\u044E \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0443\u044E\u2026","Opening the studio\u2026")),F("name").textContent=Z("\u041C\u0430\u0434\u0438\u043D\u0430 \u0413\u0435\u0440\u0433\u0438\u0435\u0432\u0430","Madina Gergieva"),F("reel").innerHTML=It("play")+Z("\u0428\u043E\u0443\u0440\u0438\u043B","Showreel"),F("lang").textContent=Z("EN","RU"),F("menu").innerHTML=It("hamb")+"<span>"+Z("\u041C\u0435\u043D\u044E","Menu")+"</span>",F("portfolio").innerHTML=It("pin")+Z("\u041F\u043E\u0440\u0442\u0444\u043E\u043B\u0438\u043E","Portfolio")+"<em>16</em>",F("atmosphere").innerHTML=It("sun")+Z("\u0410\u0442\u043C\u043E\u0441\u0444\u0435\u0440\u0430","Atmosphere")+"<em>9</em>",F("views").innerHTML=Z(["\u041A\u043E\u043C\u043D\u0430\u0442\u0430","\u0421\u0442\u043E\u043B","\u041F\u043E\u043B\u043A\u0430","\u041E\u043A\u043D\u043E","\u041E\u0442\u0434\u044B\u0445"],["Room","Desk","Shelf","Window","Lounge"]).map((i,r)=>'<button data-view="'+r+'">'+i+"</button>").join("");for(let[i,r]of Object.entries({fit:Z("\u041E\u0431\u0449\u0438\u0439 \u0432\u0438\u0434","Reset view"),plus:Z("\u041F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u044C","Zoom in"),minus:Z("\u041E\u0442\u0434\u0430\u043B\u0438\u0442\u044C","Zoom out"),menu:Z("\u041C\u0435\u043D\u044E","Menu"),sound:Z("\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0440\u0430\u0434\u0438\u043E","Stop music"),scene:Z("3D-\u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0430\u044F \u041C\u0430\u0434\u0438\u043D\u044B","Madina\u2019s 3D workshop")}))F(i).setAttribute("aria-label",r),i!=="scene"&&(F(i).title=r);for(let i of vo)Kp[i.id].setAttribute("aria-label",i[dn].object+" \xB7 "+nm(i.id));je&&(F("warning").hidden=!1,F("warning").textContent=_v?Z("\u041F\u043E\u043A\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 2D-\u0432\u0435\u0440\u0441\u0438\u044F \u0441\u043E \u0437\u0432\u0443\u043A\u043E\u043C. \u0427\u0442\u043E\u0431\u044B \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0443 3D, \u043E\u0431\u043D\u043E\u0432\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443.","3D unavailable. Use markers, menu and sound, or reload to retry."):Z("\u041E\u0442\u043A\u0440\u044B\u0442\u0430 2D-\u0432\u0435\u0440\u0441\u0438\u044F \u0441\u043E \u0437\u0432\u0443\u043A\u043E\u043C. \u0412\u044B\u0431\u0438\u0440\u0430\u0439 \u043F\u0440\u0435\u0434\u043C\u0435\u0442\u044B \u043F\u043E \u043C\u0435\u0442\u043A\u0430\u043C \u0438\u043B\u0438 \u0447\u0435\u0440\u0435\u0437 \u043C\u0435\u043D\u044E.","2D \xB7 WebGL 2 and gzip support required. Use labels or menu.")),oA(),Ae&&tr(),er(),Rv(),Ht&&ki()}function iA(){let s=[["01","02","03","04","05","06","07","08","16"],["13","14","15","11","12","09","10"],[..."ABCDEFGHI"]];if(ii.innerHTML='<div class="cardtop"><span class="eyebrow">Madina\u2019s Room &nbsp; / &nbsp; Amber \xB7 0.28</span><button class="close" aria-label="'+Z("\u0417\u0430\u043A\u0440\u044B\u0442\u044C","Close")+'">'+It("cross")+"</button></div><h1>"+Z("\u041C\u0435\u043D\u044E","Menu")+'</h1><div class="columns">'+s.map((t,n)=>"<section><h3>"+Z(["\u0420\u0430\u0431\u043E\u0442\u044B \u0438 \u043F\u0440\u043E\u0435\u043A\u0442\u044B","\u041E\u0431\u043E \u043C\u043D\u0435 \u0438 \u0441\u0432\u044F\u0437\u044C","\u0410\u0442\u043C\u043E\u0441\u0444\u0435\u0440\u0430 \u043A\u043E\u043C\u043D\u0430\u0442\u044B"],["Work & projects","About & contact","Room atmosphere"])[n]+"</h3>"+t.map(i=>'<button data-id="'+i+'"><i>'+i+"</i>"+bo(i)[dn].title+"</button>").join("")+"</section>").join("")+"</div>",!je){let t=document.createElement("div");t.id="qualityBar",t.innerHTML="<b>"+Z("\u041A\u0430\u0447\u0435\u0441\u0442\u0432\u043E 3D","3D quality")+'</b><div role="group" aria-label="'+Z("\u041A\u0430\u0447\u0435\u0441\u0442\u0432\u043E 3D","3D quality")+'">'+bh.map((i,r)=>'<button data-quality="'+i+'" aria-pressed="'+(i===en)+'">'+Z(["\u0410\u0432\u0442\u043E","\u042D\u043A\u043E\u043D\u043E\u043C\u043D\u043E","\u0414\u0435\u0442\u0430\u043B\u044C\u043D\u043E"],["Auto","Eco","Detail"])[r]+"</button>").join("")+'</div><p aria-live="polite"></p>';let n=()=>{t.querySelector("p").textContent=Z(["\u041C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0430\u044F \u043F\u043E\u0434\u0441\u0442\u0440\u0430\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u043F\u043E\u0434 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430.","\u041D\u0430 \u043E\u0431\u0449\u0435\u043C \u043F\u043B\u0430\u043D\u0435 \u043C\u0435\u043D\u044C\u0448\u0435 \u0434\u0435\u0442\u0430\u043B\u0435\u0439. \u041F\u0440\u0438 \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0435\u043D\u0438\u0438 \u0432\u0438\u0434\u043D\u0430 \u043F\u043E\u043B\u043D\u0430\u044F \u043C\u043E\u0434\u0435\u043B\u044C.","\u041F\u043E\u043B\u043D\u0430\u044F \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F \u0438 \u0447\u0451\u0442\u043A\u043E\u0441\u0442\u044C. \u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u043C\u043E\u0436\u0435\u0442 \u0441\u0442\u0430\u0442\u044C \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u0435\u0435."],["The room adapts to your device.","A lighter wide shot with full detail in close-ups.","Full geometry and sharpness. Motion may be less smooth."])[bh.indexOf(en)]};t.onclick=i=>{let r=i.target.closest("[data-quality]");if(r){i.stopPropagation(),r.dataset.quality!==en&&VT(r.dataset.quality);for(let o of t.querySelectorAll("button"))o.setAttribute("aria-pressed",String(o===r));n()}},n(),ii.querySelector(".columns").before(t)}if(!je){let t=document.createElement("button");t.id="walkAgain",t.className="gold",t.innerHTML=Z("\u041F\u0440\u043E\u0433\u0443\u043B\u043A\u0430 \u043F\u043E \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439","Tour the studio")+It("ahead"),t.onclick=i=>{i.stopPropagation(),ii.close(),Cv()};let n=document.createElement("button");n.id="playFilm",n.innerHTML=It("movie")+Ah(),n.onclick=i=>{i.stopPropagation(),ii.close(),zv(F("menu"))},ii.querySelector(".columns").before(t,n)}let e=document.createElement("div");e.id="filmChoices";for(let t of["walkAgain","playFilm"])F(t)&&e.append(F(t));if(e.append(To.button(ii)),ii.querySelector(".columns").before(e),!je&&!Ks.active()){let t=document.createElement("button");t.id="meterStart",t.textContent=Z("\u0418\u0437\u043C\u0435\u0440\u0438\u0442\u044C \u043F\u043B\u0430\u0432\u043D\u043E\u0441\u0442\u044C \xB7 JSON","Record frame times \xB7 JSON"),t.onclick=()=>{ii.close(),Ks.begin(dn==="ru"),fn()},ii.append(t)}ii.showModal(),ii.scrollTop=0}ii.onclick=s=>{let e=s.target.closest("button");e&&(ii.close(),e.dataset.id&&zi(e.dataset.id))};function Ph(s){let e=bo(s),t=je?null:ys[s].getWorldPosition(new L).sub($p()).multiplyScalar(270),[n,i]=eA[s]||e.anchor,r=t?t.y*.28+t.z*.96:0;if(je){let[a,l]=Cp[s];return{...oi(0),x:a,y:l,w:610,h:490}}if(s==="I"||s==="E"||Nt>=0&&["16","B"].includes(s)){let[a,l,c,u,h,f,d]=s==="I"?[550,353,610,14,-21,480,300]:s==="16"?[508,293,562,26,-38,246,160]:s==="B"?[1057,398,326,14,-29,736,460]:Sv[5],_=l-62/.96;return{x:a,y:512-_*.96+c*.28,z:_*.28+c*.96,w:f,h:d,a:u,yaw:h,zoom:1}}if(!je&&s==="16")return{...oi(1),w:472,h:360,x:526,y:447,z:650,yaw:0,a:16.26};if(s==="16"||s==="I"||s==="F")return{...oi(1),w:625,h:451,x:488,y:443,yaw:-2,a:19};if(s==="G")return{...oi(1),x:380,y:206,h:428,w:773,a:16,yaw:0};if(s==="B")return oi(3);let o=["04","05","06","07","08","09","10"].includes(s)?2:["E","H","11","12"].includes(s)?4:["C","D","13"].includes(s)?3:1;return{x:n,y:i,z:r,w:o===2?365:o===4?455:o===3?470:s==="01"?480:360,h:o===2?306:337,yaw:[0,-4,-27,-7,4][o],a:["13","14","15","H"].includes(s)?32:o===2?11:20,zoom:1}}var sm,Ca;function Wp(s){if(je)return;let e=ys[s].getWorldPosition(new L).multiplyScalar(270).toArray(),t=Ji();s==="E"&&nt.cat<0&&Pt.cat(),nt.tap(s,e,-21,14),t||(Vt=0),Sn()}function zi(s,e=-1){if(!Ht||!bo(s))return;let t=Mi.getBoundingClientRect(),n=Fa&&!je;if(Ae&&Ae!==s&&nt.leave(),bi="",Nt=e,Qs(),!Ae){let{_gsap:r,...o}=se;sm=o,Ca=n?F("meet"):document.activeElement,Op=ht===5&&vt}if(Ae==="16"&&(vt=!1,_t=Pp),ws(""),Ae=s,je||(s==="16"?(Pp=nt.frame/1440,_t=Nt>=0?0:Pp,vt=Nt>=0&&Oi&&!wo,Vt=0,Nt>=0&&(Mn=3,nt.seek(nt.frame))):(Mn=3,vt=Op,(["A","D","F","I","E"].includes(s)||Number(s)>0)&&Wp(s),Number(s)>0&&(bi=s)),Si(!1)),un.hidden=!1,tr(),er(),Mv(t),un.focus({preventScroll:!0}),bi){let r=ys[s].getWorldPosition(new L).multiplyScalar(270),o=(r.x+590)/2,a=(r.y+355)/2-62/.96,l=(r.z+619)/2,c=Math.max(566,Math.abs(r.x-590)+351),u=Math.max(406,Math.abs(r.y-355)+Math.abs(r.z-619)*.35+263);Bi({x:o,y:512-a*.96+l*.28,z:a*.28+l*.96,w:c,h:u,a:19,yaw:r.x>905?12:0,zoom:1})}else Bi(Ph(s));Ba(),Sn()}function Va(s=!0){if(!Ae)return;let e=Mi.getBoundingClientRect();Nt=-1,nt.leave(),bi="",Ae="",vt=Op,Vt=0,Mn=3,un.hidden=!0,ws(""),je||(_t=nt.frame/1440,Si()),er(),Mv(e),s&&Bi(sm),Ba(),s&&(Ca?.isConnected&&Ca.offsetWidth&&Ca.tagName==="BUTTON"?Ca:F("menu")).focus({preventScroll:!0}),Sn()}var sA=()=>Z(["\u041A\u043B\u044E\u0447\u0435\u0432\u044B\u0435 \u043F\u043E\u0437\u044B \u0441 \u0432\u044B\u0434\u0435\u0440\u0436\u043A\u0430\u043C\u0438.","\u041F\u043B\u0430\u0432\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0442\u0435\u043C\u0438 \u0436\u0435 \u043F\u043E\u0437\u0430\u043C\u0438.","\u0422\u043E\u0440\u043C\u043E\u0436\u0435\u043D\u0438\u0435 \u043A\u0438\u0441\u0442\u0438 \u0438 \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u043E\u0435 \u043E\u043F\u0435\u0440\u0435\u0436\u0435\u043D\u0438\u0435 \u0432\u0437\u0433\u043B\u044F\u0434\u043E\u043C.","\u041F\u0435\u0440\u043E \u0437\u0430\u0432\u0435\u0440\u0448\u0430\u0435\u0442 \u043B\u0438\u043D\u0438\u044E. \u041A\u0438\u0441\u0442\u044C \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u0435\u0442\u0441\u044F, \u0432\u0437\u0433\u043B\u044F\u0434 \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0438\u0442 \u043D\u0430 \u043C\u043E\u043D\u0438\u0442\u043E\u0440."],["Held key poses.","A continuous path between the same poses.","A softer stop with a slight gaze lead.","The wrist lifts off the last mark as I look back at the monitor."])[Mn];function zn(s,e,t=!1){return'<button data-do="'+s+'" class="'+(t?"on":"")+'">'+e+"</button>"}function tr(){if(Nt>=0)return $T();delete un.dataset.walk,un.removeAttribute("aria-labelledby");let s=Ae,e=bo(s),t=e[dn],n="",i=t.body,r=t.note;s==="16"?(r=Z("\u0421\u0440\u0430\u0432\u043D\u0438 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u0432 \u043E\u0434\u043D\u043E\u0439 \u0438 \u0442\u043E\u0439 \u0436\u0435 \u043F\u043E\u0437\u0435, \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u044F \u044D\u0442\u0430\u043F\u044B \u043D\u0430 \u043F\u0430\u0443\u0437\u0435.","Pause and switch stages to compare poses at the same instant."),n='<div class="links">'+UT.map((o,a)=>zn(a,o,Mn===a)).join("")+'</div><progress id="progress" value="'+_t+'" max="1"></progress><p id="desc">'+sA()+'</p><div class="links">'+zn("play",vt?Z("\u041F\u0430\u0443\u0437\u0430","Pause"):Z("\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C","Play"))+zn("replay",Z("\u0421\u043D\u0430\u0447\u0430\u043B\u0430","Replay"))+"</div>"):s==="H"?(i=Z("\u0412 \u0441\u043A\u0435\u0442\u0447\u0431\u0443\u043A\u0435 \u0438 \u043D\u0430 \u0434\u043E\u0441\u043A\u0435 \u0437\u0430 \u0441\u0442\u043E\u043B\u043E\u043C \u0441\u043F\u0440\u044F\u0442\u0430\u043D\u044B \u043F\u043E\u0437\u044B \u043B\u0438\u0441\u044B. \u0421\u0440\u0430\u0432\u043D\u0438 \u0438\u0445 \u0441 \u0441\u0438\u043B\u0443\u044D\u0442\u043E\u043C \u043D\u0430 \u044D\u043A\u0440\u0430\u043D\u0435.","Find the fox poses in the sketchbook and on the board behind the desk. Compare them with the silhouette on screen."),r=Z("\u0413\u0440\u0430\u0444\u0438\u043A\u0430 \u0434\u043B\u044F \u043C\u0430\u043A\u0435\u0442\u0430. \u041C\u043E\u0438 \u0440\u0438\u0441\u0443\u043D\u043A\u0438 \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B.","Prototype artwork. My own sketches are pending."),n='<div class="links">'+zn("page",Z("\u0421\u043A\u0435\u0442\u0447\u0431\u0443\u043A","Sketchbook"))+zn("board",Z("\u0414\u043E\u0441\u043A\u0430","Board"))+"</div>"):e.type==="atmosphere"&&(s==="I"&&(i=Z("\u041F\u0440\u0438\u0432\u0435\u0442! \u042F \u041C\u0430\u0434\u0438\u043D\u0430 \u0413\u0435\u0440\u0433\u0438\u0435\u0432\u0430, 3D-\u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440. \u041B\u044E\u0431\u043B\u044E \u043F\u0440\u0438\u0434\u0443\u043C\u044B\u0432\u0430\u0442\u044C, \u043A\u0430\u043A \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436 \u0432\u044B\u0434\u0430\u0451\u0442 \u0441\u0432\u043E\u0438 \u043C\u044B\u0441\u043B\u0438 \u043E\u0434\u043D\u0438\u043C \u0432\u0437\u0433\u043B\u044F\u0434\u043E\u043C.","Hi, I\u2019m Madina Gergieva, a 3D animator. I love finding ways for characters to give away their thoughts with a glance."),r=Z("\u0412 \u043C\u0435\u043D\u044E \u043C\u043E\u0436\u043D\u043E \u043D\u0430\u0447\u0430\u0442\u044C \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0443 \u043F\u043E \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439.","Open the menu for a tour of the studio.")),s==="F"&&(i=Z("\u041F\u043E\u043A\u0430 \u044F \u0440\u0438\u0441\u0443\u044E, \u0447\u0430\u0439 \u043F\u043E\u043D\u0435\u043C\u043D\u043E\u0433\u0443 \u043E\u0441\u0442\u044B\u0432\u0430\u0435\u0442.","My tea slowly cools as I draw."),r=""),s==="E"&&(i=Z("\u041E\u043D \u043B\u044E\u0431\u0438\u0442 \u0434\u0440\u0435\u043C\u0430\u0442\u044C \u0432 \u043A\u0440\u0435\u0441\u043B\u0435 \u0440\u044F\u0434\u043E\u043C \u0441\u043E \u043C\u043D\u043E\u0439. \u0415\u0441\u043B\u0438 \u043F\u043E\u0433\u043B\u0430\u0434\u0438\u0442\u044C \u0435\u0433\u043E, \u043E\u043D \u043D\u0435\u043D\u0430\u0434\u043E\u043B\u0433\u043E \u043E\u0442\u043A\u0440\u043E\u0435\u0442 \u0433\u043B\u0430\u0437\u0430.","He likes to nap in the chair next to me. Give him a scratch and he\u2019ll open his eyes for a moment."),r=""),n='<div class="links">'+zn("action",{A:Ms?Z("\u041F\u043E\u0433\u0430\u0441\u0438\u0442\u044C \u043B\u0430\u043C\u043F\u0443","Lamp off"):Z("\u0417\u0430\u0436\u0435\u0447\u044C \u043B\u0430\u043C\u043F\u0443","Lamp on"),B:xi?Z("\u042F\u0441\u043D\u043E","Clear"):Z("\u0414\u043E\u0436\u0434\u044C","Rain"),C:Gn?Z("\u0417\u0430\u043A\u0430\u0442","Sunset"):Z("\u0412\u0435\u0447\u0435\u0440","Evening"),D:jp?Z("\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0440\u0430\u0434\u0438\u043E","Stop music"):Z("\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0440\u0430\u0434\u0438\u043E","Play music"),E:Z("\u041F\u043E\u0433\u043B\u0430\u0434\u0438\u0442\u044C \u0435\u0449\u0451 \u0440\u0430\u0437","Pet again"),F:es?Z("\u0423\u0431\u0440\u0430\u0442\u044C \u043F\u0430\u0440","Hide steam"):Z("\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043F\u0430\u0440","Show steam"),G:Ss?Z("\u041F\u0440\u0438\u0433\u043B\u0443\u0448\u0438\u0442\u044C","Dim lights"):Z("\u0417\u0430\u0436\u0435\u0447\u044C","Turn on"),I:Z("\u0415\u0449\u0451 \u0440\u0430\u0437","Say hello again")}[s])+"</div>"),(s==="B"||s==="C")&&(i=s==="C"?Z("\u0412\u044B\u0431\u0435\u0440\u0438 \u0432\u0440\u0435\u043C\u044F \u0441\u0443\u0442\u043E\u043A. \u0421\u0432\u0435\u0442 \u0432 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439 \u0438\u0437\u043C\u0435\u043D\u0438\u0442\u0441\u044F \u043F\u043B\u0430\u0432\u043D\u043E.","Select a time of day to change the studio lighting."):Z("\u0412 \u0434\u043E\u0436\u0434\u044C \u043D\u0430 \u0441\u0442\u0435\u043A\u043B\u0435 \u0441\u043E\u0431\u0438\u0440\u0430\u044E\u0442\u0441\u044F \u043A\u0430\u043F\u043B\u0438. \u0412\u043E \u0432\u0440\u0435\u043C\u044F \u0441\u043D\u0435\u0433\u043E\u043F\u0430\u0434\u0430 \u0431\u0435\u043B\u0435\u044E\u0442 \u043A\u0440\u044B\u0448\u0438.","Raindrops gather on the glass. Snow settles on the rooftops."),r="",n='<div class="links">'+(s==="C"?[0,1,2,3,4]:[Ch,5,6]).map((a,l)=>zn("sky"+a,s==="B"&&!l?Z("\u042F\u0441\u043D\u043E","Clear"):jn[a][dn],In===a)).join("")+"</div>"),je&&n&&s!=="D"&&(n="",r=Z("\u0414\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u043D\u0443\u0436\u0435\u043D WebGL 2.","This interaction requires WebGL 2.")),un.dataset.id=s,un.innerHTML='<div class="cardtop"><span class="eyebrow">'+s+" &nbsp; / &nbsp; "+t.object+'</span><button class="close" data-do="close" aria-label="'+Z("\u0417\u0430\u043A\u0440\u044B\u0442\u044C","Close")+'">'+It("cross")+"</button></div><h2>"+t.title+"</h2><p>"+i+"</p>"+n+(r?'<p class="note">'+r+"</p>":"")+'<div class="links">'+e.related.map(o=>zn("link"+o,bo(o)[dn].title)).join("")+'</div><button id="back" class="gold" data-do="close">'+Z("\u0412 \u043A\u043E\u043C\u043D\u0430\u0442\u0443","Back to room")+"</button>",un.scrollTop=0}var Pt=A0(Nv,()=>ne?.time),So=(s,e)=>{s.title=e,s.setAttribute("aria-label",e)};function rA(){return Pt.toggleRadio()}function oA(){F("mixTitle").textContent=Z("\u0417\u0432\u0443\u043A \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439","Studio sound"),So(F("mixButton"),Z("\u041D\u0430\u0441\u0442\u0440\u043E\u0438\u0442\u044C \u0433\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C","Mix levels")),So(F("mixClose"),Z("\u0417\u0430\u043A\u0440\u044B\u0442\u044C","Close")),F("mixReset").textContent=Z("\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C","Reset"),F("faders").innerHTML=Z(["\u0417\u0430 \u043E\u043A\u043D\u043E\u043C","\u0412 \u043A\u043E\u043C\u043D\u0430\u0442\u0435","\u041C\u0443\u0437\u044B\u043A\u0430"],["Outdoors","Room","Music"]).map((s,e)=>'<label for="vol'+e+'">'+s+'<output id="g'+e+'"></output></label><input id="vol'+e+'" type="range" min="0" max="100" step="1" data-level="'+e+'">').join(""),Nv()}function Nv(){ne&&Ov();let s=Pt.status();jp=s.on&&s.radio&&s.levels[2]>0;let e=s.busy?Z("\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430\u2026","Loading\u2026"):s.on?Z("\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A","Mute sound"):Z("\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A","Enable sound"),t=F("sound");t.innerHTML=It(s.on?"volume":"quiet")+"<span>"+Z("\u0417\u0432\u0443\u043A","Sound")+"</span>",So(t,e),t.setAttribute("aria-pressed",String(s.on)),F("mixPower").textContent=e,F("mixMessage").hidden=!s.failed,F("mixMessage").textContent=s.failed?Z("\u0417\u0432\u0443\u043A \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0441\u044F. \u041D\u0430\u0436\u043C\u0438 \u0435\u0449\u0451 \u0440\u0430\u0437.","Audio could not load. Tap again."):"",s.levels.forEach((n,i)=>{let r=Math.round(n*100);F("vol"+i).value=r,F("g"+i).textContent=i===2&&!s.radio?Z("\u0412\u044B\u043A\u043B.","Off"):r+"%",F("vol"+i).setAttribute("aria-valuetext",r+"%")}),Ae==="D"&&tr()}function cc(s){F("mixer").hidden=!s,F("mixButton").setAttribute("aria-expanded",String(s)),s&&($s(),F("mixClose").focus())}F("sound").onclick=F("mixPower").onclick=()=>Pt.enable(!Pt.status().on);F("mixButton").onclick=()=>cc(F("mixer").hidden);F("mixClose").onclick=()=>{cc(!1),F("mixButton").focus()};F("mixReset").onclick=Pt.reset;F("faders").oninput=s=>Pt.volume(+s.target.dataset.level,+s.target.value/100);document.addEventListener("pointerdown",s=>{!F("mixer").hidden&&!s.target.closest("#mixer,#listen")&&cc(!1)});document.addEventListener("visibilitychange",()=>{if(Vt=0,xs=0,ts?.resume(performance.now()),!To.open){if(ne){ne.mark=0,document.hidden||(ki(),Cr(),Sn());return}document.hidden?(li.clear(),Rr=!1,vt=!1,za(),Ae==="16"&&tr()):(ki(),fn(),Sn())}});function Uv(){let s=Ae;if(["D","A","F"].includes(s)&&Wp(s),s==="D")return rA();if(!je){if(s==="A"&&(Ms=!Ms),s==="G"&&(Ss=!Ss),s==="C")return Er(Gn?2:3);if(s==="F"&&(es=!es,Mo.material.uniforms.teacup.value=Number(es)),s==="B")return Er(xi?Ch:5);if(s==="I"||s==="E"){Wp(s);return}ka(),fn(),tr()}}function Si(s=!0){if(je)return;let e=Ae==="16";Zt.userData.reaction=e?null:nt.response,Zt.userData.ambient=e?_t*60:nt.air/24,Zt.userData.catAge=e?-1:nt.cat,da(Zt,Jt,_t,Mn),Pt.pose(_t*1440,Zt.userData.stroke,!!(Na()&&!nt.response)),F("progress")&&(F("progress").value=_t),ht===5&&!Ae&&Dv(),s&&fn()}var Np=!1,Vt=0;function Sn(){if(Na()||Pt.pose(-1,0,!1),Np||je||document.hidden)return;Np=!0;function s(e){if(document.hidden||wr||To.open||!(ai||Ut>=0||Ji())){Np=!1;return}fn(),requestAnimationFrame(s)}requestAnimationFrame(s)}un.onclick=s=>{let e=s.target.closest("button");if(!e)return;let t=e.dataset.do;if(t==="close")return Va();if(Nt>=0&&["prevStop","nextStop"].includes(t)){let i=Nt+(t==="nextStop"?1:-1);return zi(Tv[i],i)}if(t.startsWith("link"))return zi(t.slice(4));if(t==="action"||t.startsWith("sky")){t==="action"?Uv():Er(+t.slice(3)),un.querySelector('[data-do="'+t+'"]')?.focus({preventScroll:!0});return}if(t==="page")return Bi(Ph("H"));if(t==="board")return Bi({...oi(1),x:385,y:215,yaw:3,a:16,w:554,h:325});t==="play"||t==="replay"?((t==="replay"||_t>=1)&&(_t=0),vt=t==="replay"||!vt,Vt=0,Si(),Sn()):/^[0-3]$/.test(t)&&(Mn=+t,Si());let n=un.scrollTop;tr(),un.scrollTop=n,un.querySelector('[data-do="'+t+'"]')?.focus({preventScroll:!0})};F("brand").onclick=F("fit").onclick=()=>rc(0);F("reel").onclick=()=>zi("01");F("menu").onclick=iA;F("lang").onclick=()=>{dn=Z("en","ru"),im()};for(let s of["portfolio","atmosphere"])F(s).onclick=()=>{Qs(),Va(),Hn=Hn===s?"":s,Ba(),er()};F("views").onclick=s=>{let e=s.target.closest("button");e&&rc(+e.dataset.view)};F("plus").onclick=()=>oc(1.35);F("minus").onclick=()=>oc(.74);at.onwheel=s=>{s.preventDefault(),oc(s.deltaY>0?.83:1.19,!0)};var li=new Map,Rr=!1,Xp=0;function rm(s){let e=Mi.getBoundingClientRect();return[s.clientX-e.left,s.clientY-e.top]}function Fv(){let[[s,e],[t,n]]=[...li.values()];return Math.hypot(s-t,e-n)}at.onpointerdown=s=>{Ht&&(li.set(s.pointerId,rm(s)),at.setPointerCapture(s.pointerId),Rr=li.size>1,Rr&&(Xp=Fv()),Rh(),xo=!1,Ar=null,Js++,Ui&&Sh())};at.onpointermove=s=>{let[e,t]=rm(s),n=li.get(s.pointerId);if(!n){s.pointerType==="mouse"&&!sc()&&ws(tm(e,t),e,t);return}let i=e-n[0],r=t-n[1];if(!(!Rr&&Math.hypot(i,r)<5)){if(Rr=!0,bi="",Sh(),ws(""),li.set(s.pointerId,[e,t]),li.size>1){let o=Fv();se.zoom=hn(se.zoom*o/Math.max(1,Xp),.72,4.7),Xp=o}else s.shiftKey&&!je?(se.yaw=hn(se.yaw+i*.1,-32,23),se.a=hn(se.a+r*.1,9,38)):(se.x=hn(se.x-i/Vn,0,1536),se.y=hn(se.y-r/Vn,0,1024));Qi()}};at.onpointerleave=()=>ws("");at.onpointercancel=at.onlostpointercapture=s=>{li.delete(s.pointerId)&&(Rr=!0,li.size||(Qs(),Ui&&La()))};at.onpointerup=s=>{if(li.has(s.pointerId)&&(li.delete(s.pointerId),Rr&&!li.size&&(Qs(),Ui&&La()),!Rr)){let e=tm(...rm(s));e&&zi(e)}};window.onkeydown=s=>{if(!(!Ht||ii.open||To.open)){if(ne){lA(s);return}if(!F("mixer").hidden){s.key==="Escape"&&F("mixClose").click();return}if(!F("skies").hidden){s.key==="Escape"&&$s(!0);return}if(!(s.target===F("details")||s.target===F("cue")||s.target===F("scrub")&&s.key.startsWith("Arrow"))){if(ht===5&&!Ae&&!Hn&&["ArrowLeft","ArrowRight"].includes(s.key)){s.preventDefault(),lc(+F("scrub").value+(s.key==="ArrowRight"?1:-1));return}if(s.key==="Escape"&&(Ae?Va():(Hn="",rc(0),Ba())),s.key==="0"&&rc(0),(s.key==="+"||s.key==="=")&&oc(1.3),s.key==="-"&&oc(.77),s.key.startsWith("Arrow")&&!Ae){Qs(),s.preventDefault();let e=(s.key==="ArrowRight")-(s.key==="ArrowLeft"),t=(s.key==="ArrowDown")-(s.key==="ArrowUp");Bi({x:hn(se.x+e*55/Vn,0,1536),y:hn(se.y+t*55/Vn,0,1024)})}}}};var Fi=F("cinema"),bs=F("movieSeek"),Ah=()=>Z("\u041C\u0438\u043D\u0443\u0442\u0430 \u0432 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439","A minute in the studio"),qp,Yp;function Ov(){if(!ne)return;let s=Pt.status(),e=F("movieVolume"),t=s.busy?Z("\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0437\u0432\u0443\u043A\u0430","Loading sound"):s.on?Z("\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A","Mute sound"):Z("\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A","Turn on sound");So(e,t),e.setAttribute("aria-pressed",String(s.on)),e.innerHTML=It(s.on?"volume":"quiet"),F("movieAlert").hidden=!s.failed,F("movieAlert").textContent=Z("\u0417\u0432\u0443\u043A \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0435\u0433\u043E \u0441\u043D\u043E\u0432\u0430.","Sound unavailable. Tap to retry.")}function Cr(){ne&&(clearTimeout(Yp),Fi.classList.remove("quiet"),ne.play&&!ne.drag&&(Yp=setTimeout(()=>{!ne?.play||ne.drag||Fi.querySelector("button:focus-visible,input:focus-visible")||Fi.classList.add("quiet")},2800)))}var aA=s=>Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0");function Lh(){let s=F("moviePlay"),e=ne.time>=Kn,t=e?Z("\u0421\u043D\u0430\u0447\u0430\u043B\u0430","Replay"):ne.play?Z("\u041F\u0430\u0443\u0437\u0430","Pause"):Z("\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C","Resume");So(s,t),s.innerHTML=It(e?"again":ne.play?"hold":"play"),F("movieEnd").hidden=!e,F("movieAgain").innerHTML=It("again")+Z("\u0415\u0449\u0451 \u0440\u0430\u0437","Replay"),F("movieBack").textContent=Z("\u0412 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0443\u044E","Return to studio"),Cr()}function kv(s){let e={...s.camera},t=Th(hn((1.16-ze.x/Math.max(1,ze.y))/.53,0,1));if(t){let[n,i,r,o]=T0[s.key],a=r-62/.96,l={x:i,y:512-a*.96+o*.28,z:a*.28+o*.96,w:n};for(let c in l)e[c]+=t*(l[c]-e[c])}return e}function ac(s,e=!0,t=!1){let n=ne.time;s=hn(s,0,Kn),ne.time=s;let i=id(s,wo),r=i.weight,o=ne.index!==i.index;o&&(Js++,ne.index=i.index,F("movieChapter").textContent=i[dn],Pt.focus(i.key==="hills")),!t&&n<kl&&s>=kl&&s<kl+.8&&Pt.cat(),r!==ne.weight&&(ne.weight=r,Yt=jn[2].v.map((l,c)=>l+(jn[3].v[c]-l)*r),In=r<.5?2:3,Gn=In===3,Qe.toneMappingExposure=.76-.11*r,em()),s>=Kn&&ne.play&&(ne.play=!1,ne.mark=0,Pt.movie(s,!0),Lh()),nt=qp(s),_t=nt.frame/1440,Object.assign(se,kv(i)),ne.motion=ne.play&&(i.pan||r>0&&r<1),Si(!1),Qi(e),ne.drag||(bs.value=String(s));let a=aA(s);(a!==ne.display||o)&&(ne.display=a,F("movieClock").textContent=a+" / 1:00",bs.setAttribute("aria-valuetext",i[dn]+" \xB7 "+a)),bs.style.setProperty("--pos",s/Kn*100+"%")}function Bv(s){if(!ne.play)return;let e=ne.mark?Math.max(0,s-ne.mark)/1e3:0;ne.mark=s,e&&ac(ne.time+e,!1)}function zv(s){if(ne||!Ht||je)return;$s(),cc(!1),ws("");let{_gsap:e,...t}=se;Rh(),xo=!1,Ar=null,clearTimeout(ic),Ui=!1,qp||(qp=D0()),ne={saved:{camera0:t,live:nt,phase:_t,playing:vt,stage:Mn,opened:Ae,view:ht,mode:Hn,walk:Nt,autoRun:Oi,pendingFocus:bi,preset:In,night:Gn,rain:xi,fromSky:Eh,palette:Yt,change:ai,blendTime:Da,tour:Ut,light:Ms,fairy:Ss,steam:es},origin:s,time:0,mark:0,play:!0,index:-1,weight:-1,drag:!1},ht=0,Hn=Ae=bi="",Nt=-1,Mn=3,Oi=vt=!1,xi=!1,Ms=Ss=es=!0,Mo.material.uniforms.teacup.value=1,ai=Da=xs=Vt=0,Ut=-1,document.body.classList.add("showFilm"),document.querySelector("main").inert=!0,Fi.hidden=!1,Fi.setAttribute("aria-label",Ah()),F("movieTitle").textContent=Ah(),F("movieClose").innerHTML=It("cross")+"<span>"+Z("\u0412 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0443\u044E","Return")+"</span>",So(F("movieClose"),Z("\u0412 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0443\u044E","Return to studio")),So(bs,Z("\u041F\u043E\u0437\u0438\u0446\u0438\u044F \u0432 \u0444\u0438\u043B\u044C\u043C\u0435","Movie position")),Fi.focus({preventScroll:!0}),ze.set(Mi.clientWidth,Mi.clientHeight),Pt.movie(0,!1),Ov(),ac(0,!0,!0),Lh(),Sn()}function Vv(){if(!ne)return;let{saved:s,origin:e}=ne;clearTimeout(Yp),Fi.hidden=!0,ne=null,Js++,document.body.classList.remove("showFilm"),document.querySelector("main").inert=!1,{live:nt,phase:_t,playing:vt,stage:Mn,opened:Ae,view:ht,mode:Hn,walk:Nt,autoRun:Oi,pendingFocus:bi,preset:In,night:Gn,rain:xi,fromSky:Eh,palette:Yt,change:ai,blendTime:Da,tour:Ut,light:Ms,fairy:Ss,steam:es}=s,Object.assign(se,s.camera0),Mo.material.uniforms.teacup.value=+es,Vt=xs=0,Pt.movie(null,!1),ka(),er(),Si(!1),ki(),Sn(),(e?.offsetWidth?e:F("menu")).focus({preventScroll:!0})}function uc(s){ne&&(s&&ne.time>=Kn&&ac(0,!1,!0),ne.play=s&&ne.time<Kn,ne.mark=0,Pt.movie(ne.time,!ne.play),Lh(),ac(ne.time,!0,!0),Sn())}function om(s){if(!ne)return;let e=ne.time>=Kn;ne.mark=0,ac(s,!0,!0),ne.drag||Pt.movie(ne.time,!ne.play),e!==ne.time>=Kn&&Lh(),Cr(),Sn()}F("watch").onclick=()=>zv(F("watch"));F("moviePlay").onclick=()=>uc(!ne.play);F("movieAgain").onclick=()=>uc(!0);F("movieClose").onclick=F("movieBack").onclick=Vv;F("movieVolume").onclick=()=>{Pt.enable(!Pt.status().on),Cr()};bs.onpointerdown=s=>{!ne||ne.drag||(ne.resume=ne.play,ne.drag=!0,bs.setPointerCapture(s.pointerId),uc(!1))};bs.oninput=()=>om(+bs.value);bs.onlostpointercapture=bs.onpointercancel=()=>{!ne||!ne.drag||(ne.drag=!1,uc(ne.resume&&ne.time<Kn))};Fi.onpointermove=s=>{s.pointerType==="mouse"&&Cr()};Fi.onfocusin=Cr;Fi.onclick=s=>{!ne||s.target.closest("button,input")||(Fi.classList.contains("quiet")||!ne.play?Cr():Fi.classList.add("quiet"))};function lA(s){if(Cr(),s.key==="Escape"){s.preventDefault(),Vv();return}if(s.key===" "&&s.target.tagName!=="BUTTON"){s.preventDefault(),uc(!ne.play);return}if(["ArrowRight","ArrowLeft","Home","End"].includes(s.key)){s.preventDefault(),om(s.key==="Home"?0:s.key==="End"?Kn:ne.time+(s.key==="ArrowRight"?5:-5));return}s.key.toLowerCase()==="m"&&!s.metaKey&&!s.ctrlKey&&F("movieVolume").click()}location.hash==="#qa"&&(window.roomQA={order:s=>Kt.sort(s),culling:s=>{Zp=s},cinema:()=>ne?{time:ne.time,play:ne.play,index:ne.index,weight:ne.weight,mark:ne.mark}:null,seekMovie:om,stepMovie:Bv,sound:()=>Pt.sample(),weather:s=>{Ip(s),fn()},weatherTick:wv,chooseSky:Er,freeze:()=>(wr=!0,Vt=0,nt.state),unfreeze:()=>{wr=!1,Vt=0,Sn()},advance:(s,e=!0)=>(wr=!0,nt.step(s,e),_t=nt.frame/1440,Si(),nt.state),simulate:(s,e,t,n=!0)=>(wr=!0,nt.seek(e),s&&nt.tap(s,ys[s].getWorldPosition(new L).multiplyScalar(270).toArray(),n?-21:0,n?14:30),nt.step(t,!0),_t=nt.frame/1440,Si(!1),{...nt.state,...Kt.check(),tip:Kt.spot()}),actor:()=>({...Kt.check(),tip:Kt.spot()}),plate:(s=0,e=30,t=0,n=900,i=600,r=524,o=531,a=280,l=600,c=!1,u=!1,h=!1,f=!1,d=!1)=>{h||tn.reset(),Kt.overview(d),nc(),dt.choose(-1),Ip(typeof c=="number"?c:c?3:2),Qe.getPixelRatio()!==1&&Qe.setPixelRatio(1),(at.width!==n||at.height!==i)&&Qe.setSize(n,i,!1);let _=r/540;return Object.assign(Mt,{left:-_,right:_,top:_*i/n,bottom:-_*i/n}),Mt.rotation.set(-Ra(e),Ra(t),0,"YXZ"),Mt.position.set(o/270,a/270,l/270).add(new L(0,0,14).applyQuaternion(Mt.quaternion)),Mt.updateProjectionMatrix(),Mt.updateMatrixWorld(),B0(Qe,si,Mt,Kt,Tr,n,i,!1)},overviewShot:s=>window.roomQA.take(...s,!1,!1,!1,!0),take:(s=0,e=30,t=0,n=900,i=600,r=524,o=531,a=280,l=600,c=!1,u=!1,h=!1,f=!1,d=!1)=>{h||tn.reset(),Kt.overview(d),nc(),dt.choose(-1),Ip(typeof c=="number"?c:c?3:2),Qe.getPixelRatio()!==1&&Qe.setPixelRatio(1),(at.width!==n||at.height!==i)&&Qe.setSize(n,i,!1);let _=r/540;Object.assign(Mt,{left:-_,right:_,top:_*i/n,bottom:-_*i/n}),Mt.rotation.set(-Ra(e),Ra(t),0,"YXZ"),Mt.position.set(o/270,a/270,l/270).add(new L(0,0,14).applyQuaternion(Mt.quaternion)),Mt.updateProjectionMatrix(),Mt.updateMatrixWorld(),da(Zt,Jt,s,3),dt.trace(Zt),si.background=f?null:new Fe(c?2103343:4400952),tn.render(h?"pen":"",[c],[Ua,Mo]);let g=at.toDataURL(f?"image/webp":u?"image/jpeg":"image/png",.965);return si.background=null,[g,Kt.spot(),Qe.info.render.triangles,tn.info().hit]},turn:s=>{Jt.rotation.copy(Jt.userData.r0),Jt.rotation.y+=.676*s,Jt.rotation.z-=.13*s},filter:s=>{bv=s,tn.reset()},checkLayer:s=>(dt.trace(Zt),tn.render(s,[s,dt.info().active],[Ua,Mo]),at.toDataURL()),cacheMode:s=>{mv=!s,tn.reset(),fn()},frame:oi,refresh:Qi,focus:Ph,seek:s=>{Object.assign(se,s),Qi()},route:(s,e,t)=>{let n=Th(t);for(let i in s)typeof s[i]=="number"&&(se[i]=s[i]+(e[i]-s[i])*n);Qi()},film:(s,e,t,n=960,i=-1,r=0)=>{tn.reset(),nc(),dt.choose(-1),Qe.getPixelRatio()!==1&&Qe.setPixelRatio(1),at.width!==n&&Qe.setSize(n,n*2/3,!1);let o=ri.getObjectByName(s),a=ri.getObjectByName(e),l=o.clone(),c=u=>u.getWorldPosition(new L).add(new L(0,0,-14).applyQuaternion(u.getWorldQuaternion(new gt)));l.position.copy(c(o)).lerp(c(a),t),l.quaternion.copy(o.getWorldQuaternion(new gt)).slerp(a.getWorldQuaternion(new gt),t),l.position.add(new L(0,0,14).applyQuaternion(l.quaternion));for(let u of["left","right","top","bottom"])l[u]=Vs.lerp(o[u],a[u],t);return l.updateProjectionMatrix(),da(Zt,Jt,r,Math.max(0,i)),i===-2&&(da(Zt,Jt,0,3),Jt.rotation.y+=.676*r,Jt.rotation.z-=.13*r),dt.trace(Zt),si.background=new Fe(984349),Qe.render(si,l),at.toDataURL("image/jpeg",.965)},debug:(s=0,e=!1,t=!1,n=Bn,i=null)=>{if($i=!0,e&&t)throw Error("ranges");dt.debug(s,e),dt.choose(i??(t?6:-1)),Qe.getPixelRatio()!==n&&Qe.setPixelRatio(n),fn()},auto:()=>{$i=!1,dt.debug(0),Qe.setPixelRatio(Bn),fn()},repaint:fn,select:rc,open:zi,close:Va,action:Uv,renderCamera:(s,e=1536)=>{let t=ri.getObjectByName(s);if(ri.updateMatrixWorld(!0),!t?.isOrthographicCamera)throw Error(s);tn.reset(),nc(),dt.trace(Zt),dt.choose(-1),Qe.setPixelRatio(1),Qe.setSize(e,e*2/3,!1),si.background=new Fe(984349),Qe.render(si,t);let n=at.toDataURL();return si.background=null,Qe.setPixelRatio(Bn),ki(),n},record:()=>(wh(),at.toDataURL()),pick:tm,anchors:Jp,state:se,sample:(s,e)=>{Mn=s,_t=e,vt=!1,Si(),ri.updateMatrixWorld(!0);let t=Kt.tip.getWorldPosition(new L);return[...Zt.parent.worldToLocal(t).multiplyScalar(270).toArray(),...Jt.rotation.toArray().slice(0,3)]},inspect:()=>({localShapes:Kt?.local,skipped:Fp,uniformRig:Kt?.uniformRig,walk:Nt,welcome:Fa,quality:en,smallActor:kp,lightMode:yo,palette:Yt,preset:In,change:ai,tour:Ut,live:nt.state,autoRun:Oi,running:Na(),pendingFocus:bi,prep:Bp,prepareLOD:zp,prepareSize:Vp,culled:Gp,dpr:Bn,queue:Oa?.info(),flight:Js,reducedQuality:Ui,cuff:Zt?.userData.cuff,stroke:Zt?.userData.stroke,cache:tn?.info(),tween:sc(),lighting:dt?.info(),buffer:[at.width,at.height],ready:Ht,flat:je,lang:dn,opened:Ae,mode:Hn,view:ht,lens:bn,phase:_t,playing:vt,stage:Mn,light:Ms,fairy:Ss,night:Gn,steam:es,rain:xi,music:jp,hover:Ia,calls:Qe?.info.render.calls,tri:Qe?.info.render.triangles,hand:Zt?.position.toArray(),face:Jt?.rotation.toArray(),hits:Object.keys(ys),names:Object.values(ys).map(s=>s.name)})});var To=w0({t:Z,icon:It,audible:()=>Pt.status().on,enter(s){if(!s){Vt=xs=0,cc(!1),$s(),Pt.external(!0);for(let e of ni.getTweensOf(se))e.pause()}},leave(s){if(s){try{history.replaceState(null,"",location.pathname+location.search)}catch{}Pv();return}Vt=xs=0,Pt.external(!1),ts?.resume(performance.now());for(let e of ni.getTweensOf(se))e.resume();ki(),Sn(),F("menu").focus({preventScroll:!0})}});location.hash==="#portrait"?To.route():Pv();})();
