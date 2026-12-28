(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var t0=0,_d=1,n0=2;var yd=1,i0=2,Lr=3,$n=0,Qn=1,Nt=2,ss=0,mo=1,cc=2,xd=3,bd=4,r0=5,Ps=100,s0=101,o0=102,a0=103,l0=104,c0=200,u0=201,h0=202,f0=203,Tu=204,Au=205,d0=206,p0=207,m0=208,g0=209,v0=210,_0=211,y0=212,x0=213,b0=214,Xu=0,za=1,qu=2,go=3,Yu=4,ju=5,Zu=6,Ku=7,Md=0,M0=1,w0=2,os=0,S0=1,T0=2,A0=3,E0=4,R0=5,C0=6,uc=7,cd="attached",P0="detached",wd=300,Eo=301,Ro=302,Ju=303,$u=304,hc=306,wr=1e3,br=1001,Ea=1002,Rn=1003,Qu=1004;var Co=1005;var sn=1006,Va=1007;var Ci=1008;var dr=1009,Sd=1010,Td=1011,Ha=1012,eh=1013,Gi=1014,Wi=1015,Ga=1016,th=1017,nh=1018,Wa=1020,Ad=35902,Ed=1021,Rd=1022,Dn=1023,Ra=1026,Xa=1027,ih=1028,rh=1029,fc=1030,sh=1031;var oh=1033,dc=33776,pc=33777,mc=33778,gc=33779,ah=35840,lh=35841,ch=35842,uh=35843,hh=36196,fh=37492,dh=37496,ph=37808,mh=37809,gh=37810,vh=37811,_h=37812,yh=37813,xh=37814,bh=37815,Mh=37816,wh=37817,Sh=37818,Th=37819,Ah=37820,Eh=37821,vc=36492,Rh=36494,Ch=36495,Cd=36283,Ph=36284,Ih=36285,Lh=36286,I0=2200,L0=2201,D0=2202,vo=2300,_o=2301,Su=2302,fo=2400,po=2401,Bl=2402,Dh=2500,k0=2501,Pd=0,_c=1,qa=2,U0=3200,N0=3201;var Id=0,F0=1,as="",rn="srgb",Cn="srgb-linear",zl="linear",St="srgb";var ho=7680;var ud=519,O0=512,B0=513,z0=514,Ld=515,V0=516,H0=517,G0=518,W0=519,Eu=35044,ks=35048;var yc="300 es",ur=2e3,Vl=2001;var Sr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],v1=1234567,Fl=Math.PI/180,yo=180/Math.PI;function fr(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bn[r&255]+Bn[r>>8&255]+Bn[r>>16&255]+Bn[r>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[t&63|128]+Bn[t>>8&255]+"-"+Bn[t>>16&255]+Bn[t>>24&255]+Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]).toLowerCase()}function lt(r,e,t){return Math.max(e,Math.min(t,r))}function Dd(r,e){return(r%e+e)%e}function Iv(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function Lv(r,e,t){return r!==e?(t-r)/(e-r):0}function Ol(r,e,t){return(1-t)*r+t*e}function Dv(r,e,t,n){return Ol(r,e,1-Math.exp(-t*n))}function kv(r,e=1){return e-Math.abs(Dd(r,e*2)-e)}function Uv(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Nv(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Fv(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Ov(r,e){return r+Math.random()*(e-r)}function Bv(r){return r*(.5-Math.random())}function zv(r){r!==void 0&&(v1=r);let e=v1+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vv(r){return r*Fl}function Hv(r){return r*yo}function Gv(r){return(r&r-1)===0&&r!==0}function Wv(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Xv(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function qv(r,e,t,n,i){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),v=o((n-e)/2);switch(i){case"XYX":r.set(a*u,c*h,c*f,a*l);break;case"YZY":r.set(c*f,a*u,c*h,a*l);break;case"ZXZ":r.set(c*h,c*f,a*u,a*l);break;case"XZX":r.set(a*u,c*v,c*d,a*l);break;case"YXY":r.set(c*d,a*u,c*v,a*l);break;case"ZYZ":r.set(c*v,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function cr(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function wt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var di={DEG2RAD:Fl,RAD2DEG:yo,generateUUID:fr,clamp:lt,euclideanModulo:Dd,mapLinear:Iv,inverseLerp:Lv,lerp:Ol,damp:Dv,pingpong:kv,smoothstep:Uv,smootherstep:Nv,randInt:Fv,randFloat:Ov,randFloatSpread:Bv,seededRandom:zv,degToRad:Vv,radToDeg:Hv,isPowerOfTwo:Gv,ceilPowerOfTwo:Wv,floorPowerOfTwo:Xv,setQuaternionFromProperEuler:qv,normalize:wt,denormalize:cr},tt=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3],f=s[o+0],d=s[o+1],v=s[o+2],g=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=v,e[t+3]=g;return}if(h!==g||c!==f||l!==d||u!==v){let p=1-a,m=c*f+l*d+u*v+h*g,y=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){let b=Math.sqrt(w),S=Math.atan2(b,m*y);p=Math.sin(p*S)/b,a=Math.sin(a*S)/b}let x=a*y;if(c=c*p+f*x,l=l*p+d*x,u=u*p+v*x,h=h*p+g*x,p===1-a){let b=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=b,l*=b,u*=b,h*=b}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=s[o],f=s[o+1],d=s[o+2],v=s[o+3];return e[t]=a*v+u*h+c*d-l*f,e[t+1]=c*v+u*f+l*h-a*d,e[t+2]=l*v+u*d+a*f-c*h,e[t+3]=u*v-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),h=a(s/2),f=c(n/2),d=c(i/2),v=c(s/2);switch(o){case"XYZ":this._x=f*u*h+l*d*v,this._y=l*d*h-f*u*v,this._z=l*u*v+f*d*h,this._w=l*u*h-f*d*v;break;case"YXZ":this._x=f*u*h+l*d*v,this._y=l*d*h-f*u*v,this._z=l*u*v-f*d*h,this._w=l*u*h+f*d*v;break;case"ZXY":this._x=f*u*h-l*d*v,this._y=l*d*h+f*u*v,this._z=l*u*v+f*d*h,this._w=l*u*h-f*d*v;break;case"ZYX":this._x=f*u*h-l*d*v,this._y=l*d*h+f*u*v,this._z=l*u*v-f*d*h,this._w=l*u*h+f*d*v;break;case"YZX":this._x=f*u*h+l*d*v,this._y=l*d*h+f*u*v,this._z=l*u*v-f*d*h,this._w=l*u*h-f*d*v;break;case"XZY":this._x=f*u*h-l*d*v,this._y=l*d*h-f*u*v,this._z=l*u*v+f*d*h,this._w=l*u*h+f*d*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(s-l)*d,this._z=(o-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(s+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-s*c,this._y=i*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_1.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_1.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-s*i),h=2*(s*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-s*h,this.z=i+c*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-s*a,this.y=s*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nf.copy(this).projectOnVector(e),this.sub(Nf)}reflect(e){return this.sub(Nf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nf=new k,_1=new gt,Je=class r{constructor(e,t,n,i,s,o,a,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,c,l)}set(e,t,n,i,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],v=n[8],g=i[0],p=i[3],m=i[6],y=i[1],w=i[4],x=i[7],b=i[2],S=i[5],T=i[8];return s[0]=o*g+a*y+c*b,s[3]=o*p+a*w+c*S,s[6]=o*m+a*x+c*T,s[1]=l*g+u*y+h*b,s[4]=l*p+u*w+h*S,s[7]=l*m+u*x+h*T,s[2]=f*g+d*y+v*b,s[5]=f*p+d*w+v*S,s[8]=f*m+d*x+v*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*s*u+n*a*c+i*s*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*s,d=l*s-o*c,v=t*h+n*f+i*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/v;return e[0]=h*g,e[1]=(i*l-u*n)*g,e[2]=(a*n-i*o)*g,e[3]=f*g,e[4]=(u*t-i*c)*g,e[5]=(i*s-a*t)*g,e[6]=d*g,e[7]=(n*c-l*t)*g,e[8]=(o*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ff.makeScale(e,t)),this}rotate(e){return this.premultiply(Ff.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ff.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ff=new Je;function kd(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Ca(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function X0(){let r=Ca("canvas");return r.style.display="block",r}var y1={};function xo(r){r in y1||(y1[r]=!0,console.warn(r))}function q0(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var x1=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),b1=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yv(){let r={enabled:!0,workingColorSpace:Cn,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===St&&(i.r=Qr(i.r),i.g=Qr(i.g),i.b=Qr(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(i.r=Aa(i.r),i.g=Aa(i.g),i.b=Aa(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===as?zl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return xo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return xo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Cn]:{primaries:e,whitePoint:n,transfer:zl,toXYZ:x1,fromXYZ:b1,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:n,transfer:St,toXYZ:x1,fromXYZ:b1,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),r}var ht=Yv();function Qr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Aa(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var fa,Ru=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fa===void 0&&(fa=Ca("canvas")),fa.width=e.width,fa.height=e.height;let i=fa.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=fa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ca("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Qr(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Qr(t[n]/255)*255):t[n]=Qr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},jv=0,Pa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jv++}),this.uuid=fr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Of(i[o].image)):s.push(Of(i[o]))}else s=Of(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Of(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ru.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zv=0,Bf=new k,_n=class r extends Sr{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=br,i=br,s=sn,o=Ci,a=Dn,c=dr,l=r.DEFAULT_ANISOTROPY,u=as){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zv++}),this.uuid=fr(),this.name="",this.source=new Pa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Bf).x}get height(){return this.source.getSize(Bf).y}get depth(){return this.source.getSize(Bf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wr:e.x=e.x-Math.floor(e.x);break;case br:e.x=e.x<0?0:1;break;case Ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wr:e.y=e.y-Math.floor(e.y);break;case br:e.y=e.y<0?0:1;break;case Ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=wd;_n.DEFAULT_ANISOTROPY=1;var rt=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],v=c[9],g=c[2],p=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-g)<.01&&Math.abs(v-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+g)<.1&&Math.abs(v+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,x=(d+1)/2,b=(m+1)/2,S=(u+f)/4,T=(h+g)/4,A=(v+p)/4;return w>x&&w>b?w<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(w),i=S/n,s=T/n):x>b?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=S/i,s=A/i):b<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(b),n=T/s,i=A/s),this.set(n,i,s,t),this}let y=Math.sqrt((p-v)*(p-v)+(h-g)*(h-g)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(p-v)/y,this.y=(h-g)/y,this.z=(f-u)/y,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cu=class extends Sr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new _n(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Pa(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends Cu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Hl=class extends _n{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=br,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pu=class extends _n{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=br,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var In=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(or.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(or.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=or.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,or):or.fromBufferAttribute(s,o),or.applyMatrix4(e.matrixWorld),this.expandByPoint(or);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),eu.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),eu.copy(n.boundingBox)),eu.applyMatrix4(e.matrixWorld),this.union(eu)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,or),or.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cl),tu.subVectors(this.max,Cl),da.subVectors(e.a,Cl),pa.subVectors(e.b,Cl),ma.subVectors(e.c,Cl),ws.subVectors(pa,da),Ss.subVectors(ma,pa),ao.subVectors(da,ma);let t=[0,-ws.z,ws.y,0,-Ss.z,Ss.y,0,-ao.z,ao.y,ws.z,0,-ws.x,Ss.z,0,-Ss.x,ao.z,0,-ao.x,-ws.y,ws.x,0,-Ss.y,Ss.x,0,-ao.y,ao.x,0];return!zf(t,da,pa,ma,tu)||(t=[1,0,0,0,1,0,0,0,1],!zf(t,da,pa,ma,tu))?!1:(nu.crossVectors(ws,Ss),t=[nu.x,nu.y,nu.z],zf(t,da,pa,ma,tu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,or).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(or).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yr=[new k,new k,new k,new k,new k,new k,new k,new k],or=new k,eu=new In,da=new k,pa=new k,ma=new k,ws=new k,Ss=new k,ao=new k,Cl=new k,tu=new k,nu=new k,lo=new k;function zf(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){lo.fromArray(r,s);let a=i.x*Math.abs(lo.x)+i.y*Math.abs(lo.y)+i.z*Math.abs(lo.z),c=e.dot(lo),l=t.dot(lo),u=n.dot(lo);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Kv=new In,Pl=new k,Vf=new k,li=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Kv.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pl.subVectors(e,this.center);let t=Pl.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Pl,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pl.copy(e.center).add(Vf)),this.expandByPoint(Pl.copy(e.center).sub(Vf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},jr=new k,Hf=new k,iu=new k,Ts=new k,Gf=new k,ru=new k,Wf=new k,Tr=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,jr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=jr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(jr.copy(this.origin).addScaledVector(this.direction,t),jr.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Hf.copy(e).add(t).multiplyScalar(.5),iu.copy(t).sub(e).normalize(),Ts.copy(this.origin).sub(Hf);let s=e.distanceTo(t)*.5,o=-this.direction.dot(iu),a=Ts.dot(this.direction),c=-Ts.dot(iu),l=Ts.lengthSq(),u=Math.abs(1-o*o),h,f,d,v;if(u>0)if(h=o*c-a,f=o*a-c,v=s*u,h>=0)if(f>=-v)if(f<=v){let g=1/u;h*=g,f*=g,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-v?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l):f<=v?(h=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Hf).addScaledVector(iu,f),d}intersectSphere(e,t){jr.subVectors(e.center,this.origin);let n=jr.dot(this.direction),i=jr.dot(jr)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,jr)!==null}intersectTriangle(e,t,n,i,s){Gf.subVectors(t,e),ru.subVectors(n,e),Wf.crossVectors(Gf,ru);let o=this.direction.dot(Wf),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ts.subVectors(this.origin,e);let c=a*this.direction.dot(ru.crossVectors(Ts,ru));if(c<0)return null;let l=a*this.direction.dot(Gf.cross(Ts));if(l<0||c+l>o)return null;let u=-a*Ts.dot(Wf);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ke=class r{constructor(e,t,n,i,s,o,a,c,l,u,h,f,d,v,g,p){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,c,l,u,h,f,d,v,g,p)}set(e,t,n,i,s,o,a,c,l,u,h,f,d,v,g,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=v,m[11]=g,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ga.setFromMatrixColumn(e,0).length(),s=1/ga.setFromMatrixColumn(e,1).length(),o=1/ga.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,d=o*h,v=a*u,g=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+v*l,t[5]=f-g*l,t[9]=-a*c,t[2]=g-f*l,t[6]=v+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,v=l*u,g=l*h;t[0]=f+g*a,t[4]=v*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-v,t[6]=g+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,v=l*u,g=l*h;t[0]=f-g*a,t[4]=-o*h,t[8]=v+d*a,t[1]=d+v*a,t[5]=o*u,t[9]=g-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,v=a*u,g=a*h;t[0]=c*u,t[4]=v*l-d,t[8]=f*l+g,t[1]=c*h,t[5]=g*l+f,t[9]=d*l-v,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,v=a*c,g=a*l;t[0]=c*u,t[4]=g-f*h,t[8]=v*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+v,t[10]=f-g*h}else if(e.order==="XZY"){let f=o*c,d=o*l,v=a*c,g=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+g,t[5]=o*u,t[9]=d*h-v,t[2]=v*h-d,t[6]=a*u,t[10]=g*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jv,e,$v)}lookAt(e,t,n){let i=this.elements;return Ai.subVectors(e,t),Ai.lengthSq()===0&&(Ai.z=1),Ai.normalize(),As.crossVectors(n,Ai),As.lengthSq()===0&&(Math.abs(n.z)===1?Ai.x+=1e-4:Ai.z+=1e-4,Ai.normalize(),As.crossVectors(n,Ai)),As.normalize(),su.crossVectors(Ai,As),i[0]=As.x,i[4]=su.x,i[8]=Ai.x,i[1]=As.y,i[5]=su.y,i[9]=Ai.y,i[2]=As.z,i[6]=su.z,i[10]=Ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],v=n[2],g=n[6],p=n[10],m=n[14],y=n[3],w=n[7],x=n[11],b=n[15],S=i[0],T=i[4],A=i[8],_=i[12],M=i[1],R=i[5],L=i[9],U=i[13],O=i[2],Y=i[6],z=i[10],K=i[14],H=i[3],Q=i[7],V=i[11],D=i[15];return s[0]=o*S+a*M+c*O+l*H,s[4]=o*T+a*R+c*Y+l*Q,s[8]=o*A+a*L+c*z+l*V,s[12]=o*_+a*U+c*K+l*D,s[1]=u*S+h*M+f*O+d*H,s[5]=u*T+h*R+f*Y+d*Q,s[9]=u*A+h*L+f*z+d*V,s[13]=u*_+h*U+f*K+d*D,s[2]=v*S+g*M+p*O+m*H,s[6]=v*T+g*R+p*Y+m*Q,s[10]=v*A+g*L+p*z+m*V,s[14]=v*_+g*U+p*K+m*D,s[3]=y*S+w*M+x*O+b*H,s[7]=y*T+w*R+x*Y+b*Q,s[11]=y*A+w*L+x*z+b*V,s[15]=y*_+w*U+x*K+b*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],v=e[3],g=e[7],p=e[11],m=e[15];return v*(+s*c*h-i*l*h-s*a*f+n*l*f+i*a*d-n*c*d)+g*(+t*c*d-t*l*f+s*o*f-i*o*d+i*l*u-s*c*u)+p*(+t*l*h-t*a*d-s*o*h+n*o*d+s*a*u-n*l*u)+m*(-i*a*u-t*c*h+t*a*f+i*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],v=e[12],g=e[13],p=e[14],m=e[15],y=h*p*l-g*f*l+g*c*d-a*p*d-h*c*m+a*f*m,w=v*f*l-u*p*l-v*c*d+o*p*d+u*c*m-o*f*m,x=u*g*l-v*h*l+v*a*d-o*g*d-u*a*m+o*h*m,b=v*h*c-u*g*c-v*a*f+o*g*f+u*a*p-o*h*p,S=t*y+n*w+i*x+s*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return e[0]=y*T,e[1]=(g*f*s-h*p*s-g*i*d+n*p*d+h*i*m-n*f*m)*T,e[2]=(a*p*s-g*c*s+g*i*l-n*p*l-a*i*m+n*c*m)*T,e[3]=(h*c*s-a*f*s-h*i*l+n*f*l+a*i*d-n*c*d)*T,e[4]=w*T,e[5]=(u*p*s-v*f*s+v*i*d-t*p*d-u*i*m+t*f*m)*T,e[6]=(v*c*s-o*p*s-v*i*l+t*p*l+o*i*m-t*c*m)*T,e[7]=(o*f*s-u*c*s+u*i*l-t*f*l-o*i*d+t*c*d)*T,e[8]=x*T,e[9]=(v*h*s-u*g*s-v*n*d+t*g*d+u*n*m-t*h*m)*T,e[10]=(o*g*s-v*a*s+v*n*l-t*g*l-o*n*m+t*a*m)*T,e[11]=(u*a*s-o*h*s-u*n*l+t*h*l+o*n*d-t*a*d)*T,e[12]=b*T,e[13]=(u*g*i-v*h*i+v*n*f-t*g*f-u*n*p+t*h*p)*T,e[14]=(v*a*i-o*g*i-v*n*c+t*g*c+o*n*p-t*a*p)*T,e[15]=(o*h*i-u*a*i+u*n*c-t*h*c-o*n*f+t*a*f)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,h=a+a,f=s*l,d=s*u,v=s*h,g=o*u,p=o*h,m=a*h,y=c*l,w=c*u,x=c*h,b=n.x,S=n.y,T=n.z;return i[0]=(1-(g+m))*b,i[1]=(d+x)*b,i[2]=(v-w)*b,i[3]=0,i[4]=(d-x)*S,i[5]=(1-(f+m))*S,i[6]=(p+y)*S,i[7]=0,i[8]=(v+w)*T,i[9]=(p-y)*T,i[10]=(1-(f+g))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=ga.set(i[0],i[1],i[2]).length(),o=ga.set(i[4],i[5],i[6]).length(),a=ga.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],ar.copy(this);let l=1/s,u=1/o,h=1/a;return ar.elements[0]*=l,ar.elements[1]*=l,ar.elements[2]*=l,ar.elements[4]*=u,ar.elements[5]*=u,ar.elements[6]*=u,ar.elements[8]*=h,ar.elements[9]*=h,ar.elements[10]*=h,t.setFromRotationMatrix(ar),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=ur,c=!1){let l=this.elements,u=2*s/(t-e),h=2*s/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),v,g;if(c)v=s/(o-s),g=o*s/(o-s);else if(a===ur)v=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Vl)v=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=ur,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),v,g;if(c)v=1/(o-s),g=o/(o-s);else if(a===ur)v=-2/(o-s),g=-(o+s)/(o-s);else if(a===Vl)v=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=v,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ga=new k,ar=new ke,Jv=new k(0,0,0),$v=new k(1,1,1),As=new k,su=new k,Ai=new k,M1=new ke,w1=new gt,Ln=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return M1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(M1,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return w1.setFromEuler(this),this.setFromQuaternion(w1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var Ia=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qv=0,S1=new k,va=new gt,Zr=new ke,ou=new k,Il=new k,e_=new k,t_=new gt,T1=new k(1,0,0),A1=new k(0,1,0),E1=new k(0,0,1),R1={type:"added"},n_={type:"removed"},_a={type:"childadded",child:null},Xf={type:"childremoved",child:null},Yt=class r extends Sr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qv++}),this.uuid=fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new k,t=new Ln,n=new gt,i=new k(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ke},normalMatrix:{value:new Je}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return va.setFromAxisAngle(e,t),this.quaternion.multiply(va),this}rotateOnWorldAxis(e,t){return va.setFromAxisAngle(e,t),this.quaternion.premultiply(va),this}rotateX(e){return this.rotateOnAxis(T1,e)}rotateY(e){return this.rotateOnAxis(A1,e)}rotateZ(e){return this.rotateOnAxis(E1,e)}translateOnAxis(e,t){return S1.copy(e).applyQuaternion(this.quaternion),this.position.add(S1.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(T1,e)}translateY(e){return this.translateOnAxis(A1,e)}translateZ(e){return this.translateOnAxis(E1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ou.copy(e):ou.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Il.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zr.lookAt(Il,ou,this.up):Zr.lookAt(ou,Il,this.up),this.quaternion.setFromRotationMatrix(Zr),i&&(Zr.extractRotation(i.matrixWorld),va.setFromRotationMatrix(Zr),this.quaternion.premultiply(va.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(R1),_a.child=e,this.dispatchEvent(_a),_a.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(n_),Xf.child=e,this.dispatchEvent(Xf),Xf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(R1),_a.child=e,this.dispatchEvent(_a),_a.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Il,e,e_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Il,t_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),v=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=i,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Yt.DEFAULT_UP=new k(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var lr=new k,Kr=new k,qf=new k,Jr=new k,ya=new k,xa=new k,C1=new k,Yf=new k,jf=new k,Zf=new k,Kf=new rt,Jf=new rt,$f=new rt,Cs=class r{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),lr.subVectors(e,t),i.cross(lr);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){lr.subVectors(i,t),Kr.subVectors(n,t),qf.subVectors(e,t);let o=lr.dot(lr),a=lr.dot(Kr),c=lr.dot(qf),l=Kr.dot(Kr),u=Kr.dot(qf),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,v=(o*u-a*c)*f;return s.set(1-d-v,v,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Jr)===null?!1:Jr.x>=0&&Jr.y>=0&&Jr.x+Jr.y<=1}static getInterpolation(e,t,n,i,s,o,a,c){return this.getBarycoord(e,t,n,i,Jr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Jr.x),c.addScaledVector(o,Jr.y),c.addScaledVector(a,Jr.z),c)}static getInterpolatedAttribute(e,t,n,i,s,o){return Kf.setScalar(0),Jf.setScalar(0),$f.setScalar(0),Kf.fromBufferAttribute(e,t),Jf.fromBufferAttribute(e,n),$f.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Kf,s.x),o.addScaledVector(Jf,s.y),o.addScaledVector($f,s.z),o}static isFrontFacing(e,t,n,i){return lr.subVectors(n,t),Kr.subVectors(e,t),lr.cross(Kr).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return lr.subVectors(this.c,this.b),Kr.subVectors(this.a,this.b),lr.cross(Kr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;ya.subVectors(i,n),xa.subVectors(s,n),Yf.subVectors(e,n);let c=ya.dot(Yf),l=xa.dot(Yf);if(c<=0&&l<=0)return t.copy(n);jf.subVectors(e,i);let u=ya.dot(jf),h=xa.dot(jf);if(u>=0&&h<=u)return t.copy(i);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(ya,o);Zf.subVectors(e,s);let d=ya.dot(Zf),v=xa.dot(Zf);if(v>=0&&d<=v)return t.copy(s);let g=d*l-c*v;if(g<=0&&l>=0&&v<=0)return a=l/(l-v),t.copy(n).addScaledVector(xa,a);let p=u*v-d*h;if(p<=0&&h-u>=0&&d-v>=0)return C1.subVectors(s,i),a=(h-u)/(h-u+(d-v)),t.copy(i).addScaledVector(C1,a);let m=1/(p+g+f);return o=g*m,a=f*m,t.copy(n).addScaledVector(ya,o).addScaledVector(xa,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Y0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Es={h:0,s:0,l:0},au={h:0,s:0,l:0};function Qf(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ht.workingColorSpace){if(e=Dd(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Qf(o,s,e+1/3),this.g=Qf(o,s,e),this.b=Qf(o,s,e-1/3)}return ht.colorSpaceToWorking(this,i),this}setStyle(e,t=rn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let n=Y0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qr(e.r),this.g=Qr(e.g),this.b=Qr(e.b),this}copyLinearToSRGB(e){return this.r=Aa(e.r),this.g=Aa(e.g),this.b=Aa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return ht.workingToColorSpace(zn.copy(this),e),Math.round(lt(zn.r*255,0,255))*65536+Math.round(lt(zn.g*255,0,255))*256+Math.round(lt(zn.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(zn.copy(this),t);let n=zn.r,i=zn.g,s=zn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(i-s)/h+(i<s?6:0);break;case i:c=(s-n)/h+2;break;case s:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(zn.copy(this),t),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=rn){ht.workingToColorSpace(zn.copy(this),e);let t=zn.r,n=zn.g,i=zn.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Es),this.setHSL(Es.h+e,Es.s+t,Es.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Es),e.getHSL(au);let n=Ol(Es.h,au.h,t),i=Ol(Es.s,au.s,t),s=Ol(Es.l,au.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new Ge;Ge.NAMES=Y0;var i_=0,ci=class extends Sr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:i_++}),this.uuid=fr(),this.name="",this.type="Material",this.blending=mo,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tu,this.blendDst=Au,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=go,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ho,this.stencilZFail=ho,this.stencilZPass=ho,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==mo&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Tu&&(n.blendSrc=this.blendSrc),this.blendDst!==Au&&(n.blendDst=this.blendDst),this.blendEquation!==Ps&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==go&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ud&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ho&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ho&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ho&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ri=class extends ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=Md,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var cn=new k,lu=new tt,r_=0,ot=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:r_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Eu,this.updateRanges=[],this.gpuType=Wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)lu.fromBufferAttribute(this,t),lu.applyMatrix3(e),this.setXY(t,lu.x,lu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=cr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=cr(t,this.array)),t}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=cr(t,this.array)),t}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=cr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=cr(t,this.array)),t}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),i=wt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),i=wt(i,this.array),s=wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Eu&&(e.usage=this.usage),e}};var Gl=class extends ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Wl=class extends ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Jn=class extends ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},s_=0,Vi=new ke,ed=new Yt,ba=new k,Ei=new In,Ll=new In,An=new k,yn=class r extends Sr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:s_++}),this.uuid=fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kd(e)?Wl:Gl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vi.makeRotationFromQuaternion(e),this.applyMatrix4(Vi),this}rotateX(e){return Vi.makeRotationX(e),this.applyMatrix4(Vi),this}rotateY(e){return Vi.makeRotationY(e),this.applyMatrix4(Vi),this}rotateZ(e){return Vi.makeRotationZ(e),this.applyMatrix4(Vi),this}translate(e,t,n){return Vi.makeTranslation(e,t,n),this.applyMatrix4(Vi),this}scale(e,t,n){return Vi.makeScale(e,t,n),this.applyMatrix4(Vi),this}lookAt(e){return ed.lookAt(e),ed.updateMatrix(),this.applyMatrix4(ed.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ba).negate(),this.translate(ba.x,ba.y,ba.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jn(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Ei.setFromBufferAttribute(s),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,Ei.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,Ei.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(Ei.min),this.boundingBox.expandByPoint(Ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Ei.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ll.setFromBufferAttribute(a),this.morphTargetsRelative?(An.addVectors(Ei.min,Ll.min),Ei.expandByPoint(An),An.addVectors(Ei.max,Ll.max),Ei.expandByPoint(An)):(Ei.expandByPoint(Ll.min),Ei.expandByPoint(Ll.max))}Ei.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)An.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(An));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)An.fromBufferAttribute(a,l),c&&(ba.fromBufferAttribute(e,l),An.add(ba)),i=Math.max(i,n.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ot(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new k,c[A]=new k;let l=new k,u=new k,h=new k,f=new tt,d=new tt,v=new tt,g=new k,p=new k;function m(A,_,M){l.fromBufferAttribute(n,A),u.fromBufferAttribute(n,_),h.fromBufferAttribute(n,M),f.fromBufferAttribute(s,A),d.fromBufferAttribute(s,_),v.fromBufferAttribute(s,M),u.sub(l),h.sub(l),d.sub(f),v.sub(f);let R=1/(d.x*v.y-v.x*d.y);isFinite(R)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(h,-d.y).multiplyScalar(R),p.copy(h).multiplyScalar(d.x).addScaledVector(u,-v.x).multiplyScalar(R),a[A].add(g),a[_].add(g),a[M].add(g),c[A].add(p),c[_].add(p),c[M].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let A=0,_=y.length;A<_;++A){let M=y[A],R=M.start,L=M.count;for(let U=R,O=R+L;U<O;U+=3)m(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let w=new k,x=new k,b=new k,S=new k;function T(A){b.fromBufferAttribute(i,A),S.copy(b);let _=a[A];w.copy(_),w.sub(b.multiplyScalar(b.dot(_))).normalize(),x.crossVectors(S,_);let R=x.dot(c[A])<0?-1:1;o.setXYZW(A,w.x,w.y,w.z,R)}for(let A=0,_=y.length;A<_;++A){let M=y[A],R=M.start,L=M.count;for(let U=R,O=R+L;U<O;U+=3)T(e.getX(U+0)),T(e.getX(U+1)),T(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new k,s=new k,o=new k,a=new k,c=new k,l=new k,u=new k,h=new k;if(e)for(let f=0,d=e.count;f<d;f+=3){let v=e.getX(f+0),g=e.getX(f+1),p=e.getX(f+2);i.fromBufferAttribute(t,v),s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,p),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),a.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,p),a.add(u),c.add(u),l.add(u),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)An.fromBufferAttribute(e,t),An.normalize(),e.setXYZ(t,An.x,An.y,An.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,v=0;for(let g=0,p=c.length;g<p;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*u;for(let m=0;m<u;m++)f[v++]=l[d++]}return new ot(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(i[c]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},P1=new ke,co=new Tr,cu=new li,I1=new k,uu=new k,hu=new k,fu=new k,td=new k,du=new k,L1=new k,pu=new k,yt=class extends Yt{constructor(e=new yn,t=new Ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){du.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],h=s[c];u!==0&&(td.fromBufferAttribute(h,e),o?du.addScaledVector(td,u):du.addScaledVector(td.sub(t),u))}t.add(du)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cu.copy(n.boundingSphere),cu.applyMatrix4(s),co.copy(e.ray).recast(e.near),!(cu.containsPoint(co.origin)===!1&&(co.intersectSphere(cu,I1)===null||co.origin.distanceToSquared(I1)>(e.far-e.near)**2))&&(P1.copy(s).invert(),co.copy(e.ray).applyMatrix4(P1),!(n.boundingBox!==null&&co.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,co)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,g=f.length;v<g;v++){let p=f[v],m=o[p.materialIndex],y=Math.max(p.start,d.start),w=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let x=y,b=w;x<b;x+=3){let S=a.getX(x),T=a.getX(x+1),A=a.getX(x+2);i=mu(this,m,e,n,l,u,h,S,T,A),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let v=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let p=v,m=g;p<m;p+=3){let y=a.getX(p),w=a.getX(p+1),x=a.getX(p+2);i=mu(this,o,e,n,l,u,h,y,w,x),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let v=0,g=f.length;v<g;v++){let p=f[v],m=o[p.materialIndex],y=Math.max(p.start,d.start),w=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let x=y,b=w;x<b;x+=3){let S=x,T=x+1,A=x+2;i=mu(this,m,e,n,l,u,h,S,T,A),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let v=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let p=v,m=g;p<m;p+=3){let y=p,w=p+1,x=p+2;i=mu(this,o,e,n,l,u,h,y,w,x),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function o_(r,e,t,n,i,s,o,a){let c;if(e.side===Qn?c=n.intersectTriangle(o,s,i,!0,a):c=n.intersectTriangle(i,s,o,e.side===$n,a),c===null)return null;pu.copy(a),pu.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(pu);return l<t.near||l>t.far?null:{distance:l,point:pu.clone(),object:r}}function mu(r,e,t,n,i,s,o,a,c,l){r.getVertexPosition(a,uu),r.getVertexPosition(c,hu),r.getVertexPosition(l,fu);let u=o_(r,e,t,n,uu,hu,fu,L1);if(u){let h=new k;Cs.getBarycoord(L1,uu,hu,fu,h),i&&(u.uv=Cs.getInterpolatedAttribute(i,a,c,l,h,new tt)),s&&(u.uv1=Cs.getInterpolatedAttribute(s,a,c,l,h,new tt)),o&&(u.normal=Cs.getInterpolatedAttribute(o,a,c,l,h,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new k,materialIndex:0};Cs.getNormal(uu,hu,fu,f.normal),u.face=f,u.barycoord=h}return u}var Is=class r extends yn{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;v("z","y","x",-1,-1,n,t,e,o,s,0),v("z","y","x",1,-1,n,t,-e,o,s,1),v("x","z","y",1,1,e,n,t,i,o,2),v("x","z","y",1,-1,e,n,-t,i,o,3),v("x","y","z",1,-1,e,t,n,i,s,4),v("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new Jn(l,3)),this.setAttribute("normal",new Jn(u,3)),this.setAttribute("uv",new Jn(h,2));function v(g,p,m,y,w,x,b,S,T,A,_){let M=x/T,R=b/A,L=x/2,U=b/2,O=S/2,Y=T+1,z=A+1,K=0,H=0,Q=new k;for(let V=0;V<z;V++){let D=V*R-U;for(let q=0;q<Y;q++){let $=q*M-L;Q[g]=$*y,Q[p]=D*w,Q[m]=O,l.push(Q.x,Q.y,Q.z),Q[g]=0,Q[p]=0,Q[m]=S>0?1:-1,u.push(Q.x,Q.y,Q.z),h.push(q/T),h.push(1-V/A),K+=1}}for(let V=0;V<A;V++)for(let D=0;D<T;D++){let q=f+D+Y*V,$=f+D+Y*(V+1),le=f+(D+1)+Y*(V+1),B=f+(D+1)+Y*V;c.push(q,$,B),c.push($,le,B),H+=6}a.addGroup(d,H,_),d+=H,f+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Po(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Vn(r){let e={};for(let t=0;t<r.length;t++){let n=Po(r[t]);for(let i in n)e[i]=n[i]}return e}function a_(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Ud(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var j0={clone:Po,merge:Vn},l_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,c_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,It=class extends ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l_,this.fragmentShader=c_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Po(e.uniforms),this.uniformsGroups=a_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Xl=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=ur,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Rs=new k,D1=new tt,k1=new tt,un=class extends Xl{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yo*2*Math.atan(Math.tan(Fl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z)}getViewSize(e,t){return this.getViewBounds(e,D1,k1),t.subVectors(k1,D1)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fl*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ma=-90,wa=1,Iu=class extends Yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new un(Ma,wa,e,t);i.layers=this.layers,this.add(i);let s=new un(Ma,wa,e,t);s.layers=this.layers,this.add(s);let o=new un(Ma,wa,e,t);o.layers=this.layers,this.add(o);let a=new un(Ma,wa,e,t);a.layers=this.layers,this.add(a);let c=new un(Ma,wa,e,t);c.layers=this.layers,this.add(c);let l=new un(Ma,wa,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===ur)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Vl)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},ql=class extends _n{constructor(e=[],t=Eo,n,i,s,o,a,c,l,u){super(e,t,n,i,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Lu=class extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ql(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Is(5,5,5),s=new It({name:"CubemapFromEquirect",uniforms:Po(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qn,blending:ss});s.uniforms.tEquirect.value=t;let o=new yt(i,s),a=t.minFilter;return t.minFilter===Ci&&(t.minFilter=sn),new Iu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},hr=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},u_={type:"move"},La=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let g of e.hand.values()){let p=t.getJointPose(g,n),m=this._getHandJoint(l,g);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,v=.005;l.inputState.pinching&&f>d+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(u_)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new hr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var bo=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Da=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Eu,this.updateRanges=[],this.version=0,this.uuid=fr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Kn=new k,ka=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyMatrix4(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyNormalMatrix(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.transformDirection(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=cr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=cr(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=cr(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=cr(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=cr(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),i=wt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),i=wt(i,this.array),s=wt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var U1=new k,N1=new rt,F1=new rt,h_=new k,O1=new ke,gu=new k,nd=new li,B1=new ke,id=new Tr,Yl=class extends yt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=cd,this.bindMatrix=new ke,this.bindMatrixInverse=new ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new In),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,gu),this.boundingBox.expandByPoint(gu)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new li),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,gu),this.boundingSphere.expandByPoint(gu)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nd.copy(this.boundingSphere),nd.applyMatrix4(i),e.ray.intersectsSphere(nd)!==!1&&(B1.copy(i).invert(),id.copy(e.ray).applyMatrix4(B1),!(this.boundingBox!==null&&id.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,id)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new rt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===cd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===P0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;N1.fromBufferAttribute(i.attributes.skinIndex,e),F1.fromBufferAttribute(i.attributes.skinWeight,e),U1.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=F1.getComponent(s);if(o!==0){let a=N1.getComponent(s);O1.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(h_.copy(U1).applyMatrix4(O1),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ua=class extends Yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ar=class extends _n{constructor(e=null,t=1,n=1,i,s,o,a,c,l=Rn,u=Rn,h,f){super(null,o,a,c,l,u,i,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},z1=new ke,f_=new ke,jl=class r{constructor(e=[],t=[]){this.uuid=fr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:f_;z1.multiplyMatrices(a,t[s]),z1.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ar(t,e,e,Dn,Wi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Ua),this.bones.push(o),this.boneInverses.push(new ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Ls=class extends ot{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Sa=new ke,V1=new ke,vu=[],H1=new In,d_=new ke,Dl=new yt,kl=new li,Mo=class extends yt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ls(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,d_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new In),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Sa),H1.copy(e.boundingBox).applyMatrix4(Sa),this.boundingBox.union(H1)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Sa),kl.copy(e.boundingSphere).applyMatrix4(Sa),this.boundingSphere.union(kl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Dl.geometry=this.geometry,Dl.material=this.material,Dl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kl.copy(this.boundingSphere),kl.applyMatrix4(n),e.ray.intersectsSphere(kl)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Sa),V1.multiplyMatrices(n,Sa),Dl.matrixWorld=V1,Dl.raycast(e,vu);for(let o=0,a=vu.length;o<a;o++){let c=vu[o];c.instanceId=s,c.object=this,t.push(c)}vu.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ar(new Float32Array(i*this.count),i,this.count,ih,Wi));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},rd=new k,p_=new k,m_=new Je,Hi=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=rd.subVectors(n,t).cross(p_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(rd),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||m_.getNormalMatrix(e),i=this.coplanarPoint(rd).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},uo=new li,g_=new tt(.5,.5),_u=new k,Ds=class{constructor(e=new Hi,t=new Hi,n=new Hi,i=new Hi,s=new Hi,o=new Hi){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ur,n=!1){let i=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],h=s[5],f=s[6],d=s[7],v=s[8],g=s[9],p=s[10],m=s[11],y=s[12],w=s[13],x=s[14],b=s[15];if(i[0].setComponents(l-o,d-u,m-v,b-y).normalize(),i[1].setComponents(l+o,d+u,m+v,b+y).normalize(),i[2].setComponents(l+a,d+h,m+g,b+w).normalize(),i[3].setComponents(l-a,d-h,m-g,b-w).normalize(),n)i[4].setComponents(c,f,p,x).normalize(),i[5].setComponents(l-c,d-f,m-p,b-x).normalize();else if(i[4].setComponents(l-c,d-f,m-p,b-x).normalize(),t===ur)i[5].setComponents(l+c,d+f,m+p,b+x).normalize();else if(t===Vl)i[5].setComponents(c,f,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),uo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),uo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(uo)}intersectsSprite(e){uo.center.set(0,0,0);let t=g_.distanceTo(e.center);return uo.radius=.7071067811865476+t,uo.applyMatrix4(e.matrixWorld),this.intersectsSphere(uo)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(_u.x=i.normal.x>0?e.max.x:e.min.x,_u.y=i.normal.y>0?e.max.y:e.min.y,_u.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(_u)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Na=class extends ci{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Du=new k,ku=new k,G1=new ke,Ul=new Tr,yu=new li,sd=new k,W1=new k,wo=class extends Yt{constructor(e=new yn,t=new Na){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Du.fromBufferAttribute(t,i-1),ku.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Du.distanceTo(ku);e.setAttribute("lineDistance",new Jn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yu.copy(n.boundingSphere),yu.applyMatrix4(i),yu.radius+=s,e.ray.intersectsSphere(yu)===!1)return;G1.copy(i).invert(),Ul.copy(e.ray).applyMatrix4(G1);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),v=Math.min(u.count,o.start+o.count);for(let g=d,p=v-1;g<p;g+=l){let m=u.getX(g),y=u.getX(g+1),w=xu(this,e,Ul,c,m,y,g);w&&t.push(w)}if(this.isLineLoop){let g=u.getX(v-1),p=u.getX(d),m=xu(this,e,Ul,c,g,p,v-1);m&&t.push(m)}}else{let d=Math.max(0,o.start),v=Math.min(f.count,o.start+o.count);for(let g=d,p=v-1;g<p;g+=l){let m=xu(this,e,Ul,c,g,g+1,g);m&&t.push(m)}if(this.isLineLoop){let g=xu(this,e,Ul,c,v-1,d,v-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function xu(r,e,t,n,i,s,o){let a=r.geometry.attributes.position;if(Du.fromBufferAttribute(a,i),ku.fromBufferAttribute(a,s),t.distanceSqToSegment(Du,ku,sd,W1)>n)return;sd.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(sd);if(!(l<e.near||l>e.far))return{distance:l,point:W1.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var X1=new k,q1=new k,Zl=class extends wo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)X1.fromBufferAttribute(t,i),q1.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+X1.distanceTo(q1);e.setAttribute("lineDistance",new Jn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Kl=class extends wo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Fa=class extends ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Y1=new ke,hd=new Tr,bu=new li,Mu=new k,Jl=class extends Yt{constructor(e=new yn,t=new Fa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bu.copy(n.boundingSphere),bu.applyMatrix4(i),bu.radius+=s,e.ray.intersectsSphere(bu)===!1)return;Y1.copy(i).invert(),hd.copy(e.ray).applyMatrix4(Y1);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let v=f,g=d;v<g;v++){let p=l.getX(v);Mu.fromBufferAttribute(h,p),j1(Mu,p,c,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let v=f,g=d;v<g;v++)Mu.fromBufferAttribute(h,v),j1(Mu,v,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function j1(r,e,t,n,i,s,o){let a=hd.distanceSqToPoint(r);if(a<t){let c=new k;hd.closestPointToPoint(r,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var $l=class extends _n{constructor(e,t,n,i,s,o,a,c,l){super(e,t,n,i,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},es=class extends _n{constructor(e,t,n=Gi,i,s,o,a=Rn,c=Rn,l,u=Ra,h=1){if(u!==Ra&&u!==Xa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var ui=class r extends yn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,h=e/a,f=t/c,d=[],v=[],g=[],p=[];for(let m=0;m<u;m++){let y=m*f-o;for(let w=0;w<l;w++){let x=w*h-s;v.push(x,-y,0),g.push(0,0,1),p.push(w/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){let w=y+l*m,x=y+l*(m+1),b=y+1+l*(m+1),S=y+1+l*m;d.push(w,x,S),d.push(x,b,S)}this.setIndex(d),this.setAttribute("position",new Jn(v,3)),this.setAttribute("normal",new Jn(g,3)),this.setAttribute("uv",new Jn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ql=class extends It{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},So=class extends ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Id,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hi=class extends So{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Uu=class extends ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=U0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nu=class extends ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wu(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function v_(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function __(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Z1(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let c=0;c!==e;++c)i[o++]=r[a+c]}return i}function Z0(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}var ts=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fu=class extends ts{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fo,endingEnd:fo}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case po:s=e,a=2*t-n;break;case Bl:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case po:o=e,c=2*n-t;break;case Bl:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,v=(n-t)/(i-t),g=v*v,p=g*v,m=-f*p+2*f*g-f*v,y=(1+f)*p+(-1.5-2*f)*g+(-.5+f)*v+1,w=(-1-d)*p+(1.5+d)*g+.5*v,x=d*p-d*g;for(let b=0;b!==a;++b)s[b]=m*o[u+b]+y*o[l+b]+w*o[c+b]+x*o[h+b];return s}},ec=class extends ts{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[l+f]*h+o[c+f]*u;return s}},Ou=class extends ts{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},fi=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wu(t,this.TimeBufferType),this.values=wu(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wu(e.times,Array),values:wu(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ou(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case vo:t=this.InterpolantFactoryMethodDiscrete;break;case _o:t=this.InterpolantFactoryMethodLinear;break;case Su:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vo;case this.InterpolantFactoryMethodLinear:return _o;case this.InterpolantFactoryMethodSmooth:return Su}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&v_(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Su,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let v=0;v!==n;++v){let g=t[h+v];if(g!==t[f+v]||g!==t[d+v]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=_o;var ns=class extends fi{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=vo;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var tc=class extends fi{constructor(e,t,n,i){super(e,t,n,i)}};tc.prototype.ValueTypeName="color";var Er=class extends fi{constructor(e,t,n,i){super(e,t,n,i)}};Er.prototype.ValueTypeName="number";var Bu=class extends ts{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let u=l+a;l!==u;l+=4)gt.slerpFlat(s,0,o,l-a,o,l,c);return s}},Rr=class extends fi{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Bu(this.times,this.values,this.getValueSize(),e)}};Rr.prototype.ValueTypeName="quaternion";Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends fi{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=vo;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Cr=class extends fi{constructor(e,t,n,i){super(e,t,n,i)}};Cr.prototype.ValueTypeName="vector";var To=class{constructor(e="",t=-1,n=[],i=Dh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=fr(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(x_(n[o]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(fi.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);let u=__(c);c=Z1(c,1,u),l=Z1(l,1,u),!i&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new Er(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(s);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,v,g){if(d.length!==0){let p=[],m=[];Z0(d,p,m,v),p.length!==0&&g.push(new h(f,p,m))}},i=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},v;for(v=0;v<f.length;v++)if(f[v].morphTargets)for(let g=0;g<f[v].morphTargets.length;g++)d[f[v].morphTargets[g]]=-1;for(let g in d){let p=[],m=[];for(let y=0;y!==f[v].morphTargets.length;++y){let w=f[v];p.push(w.time),m.push(w.morphTarget===g?1:0)}i.push(new Er(".morphTargetInfluence["+g+"]",p,m))}c=d.length*o}else{let d=".bones["+t[h].name+"]";n(Cr,d+".position",f,"pos",i),n(Rr,d+".quaternion",f,"rot",i),n(Cr,d+".scale",f,"scl",i)}}return i.length===0?null:new this(s,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function y_(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Er;case"vector":case"vector2":case"vector3":case"vector4":return Cr;case"color":return tc;case"quaternion":return Rr;case"bool":case"boolean":return ns;case"string":return is}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function x_(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=y_(r.type);if(r.times===void 0){let t=[],n=[];Z0(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var Mr={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},zu=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],v=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},K0=new zu,Pr=class{constructor(e){this.manager=e!==void 0?e:K0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Pr.DEFAULT_MATERIAL_NAME="__DEFAULT";var $r={},fd=class extends Error{constructor(e,t){super(e),this.response=t}},Oa=class extends Pr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Mr.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if($r[e]!==void 0){$r[e].push({onLoad:t,onProgress:n,onError:i});return}$r[e]=[],$r[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=$r[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,v=d!==0,g=0,p=new ReadableStream({start(m){y();function y(){h.read().then(({done:w,value:x})=>{if(w)m.close();else{g+=x.byteLength;let b=new ProgressEvent("progress",{lengthComputable:v,loaded:g,total:d});for(let S=0,T=u.length;S<T;S++){let A=u[S];A.onProgress&&A.onProgress(b)}m.enqueue(x),y()}},w=>{m.error(w)})}}});return new Response(p)}else throw new fd(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(v=>d.decode(v))}}}).then(l=>{Mr.add(`file:${e}`,l);let u=$r[e];delete $r[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=$r[e];if(u===void 0)throw this.manager.itemError(e),l;delete $r[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ta=new WeakMap,Vu=class extends Pr{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Mr.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let h=Ta.get(o);h===void 0&&(h=[],Ta.set(o,h)),h.push({onLoad:t,onError:i})}return o}let a=Ca("img");function c(){u(),t&&t(this);let h=Ta.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Ta.delete(this),s.manager.itemEnd(e)}function l(h){u(),i&&i(h),Mr.remove(`image:${e}`);let f=Ta.get(this)||[];for(let d=0;d<f.length;d++){let v=f[d];v.onError&&v.onError(h)}Ta.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Mr.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var Ao=class extends Pr{constructor(e){super(e)}load(e,t,n,i){let s=new _n,o=new Vu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},Ba=class extends Yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var od=new ke,K1=new k,J1=new k,nc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=dr,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ds,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;K1.setFromMatrixPosition(e.matrixWorld),t.position.copy(K1),J1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(J1),t.updateMatrixWorld(),od.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(od,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(od)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},dd=class extends nc{constructor(){super(new un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=yo*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ic=class extends Ba{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new dd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},$1=new ke,Nl=new k,ad=new k,pd=class extends nc{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new tt(4,2),this._viewportCount=6,this._viewports=[new rt(2,1,1,1),new rt(0,1,1,1),new rt(3,1,1,1),new rt(1,1,1,1),new rt(3,0,1,1),new rt(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Nl.setFromMatrixPosition(e.matrixWorld),n.position.copy(Nl),ad.copy(n.position),ad.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ad),n.updateMatrixWorld(),i.makeTranslation(-Nl.x,-Nl.y,-Nl.z),$1.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix($1,n.coordinateSystem,n.reversedDepth)}},rc=class extends Ba{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new pd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ir=class extends Xl{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},md=class extends nc{constructor(){super(new Ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sc=class extends Ba{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new md}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var rs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ld=new WeakMap,oc=class extends Pr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Mr.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(l=>{if(ld.has(o)===!0)i&&i(ld.get(o)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(l),s.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Mr.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){i&&i(l),ld.set(c,l),Mr.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Mr.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Hu=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Gu=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,o;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,s=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[s+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-s,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,o=i;s!==o;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let o=0;o!==s;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){gt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){let o=this._workIndex*s;gt.multiplyQuaternionsFlat(e,o,e,t,e,n),gt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,s){let o=1-i;for(let a=0;a!==s;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,s){for(let o=0;o!==s;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},Nd="\\[\\]\\.:\\/",b_=new RegExp("["+Nd+"]","g"),Fd="[^"+Nd+"]",M_="[^"+Nd.replace("\\.","")+"]",w_=/((?:WC+[\/:])*)/.source.replace("WC",Fd),S_=/(WCOD+)?/.source.replace("WCOD",M_),T_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fd),A_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fd),E_=new RegExp("^"+w_+S_+T_+A_+"$"),R_=["material","materials","bones","map"],gd=class{constructor(e,t,n){let i=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(b_,"")}static parseTrackName(e){let t=E_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);R_.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=gd;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wu=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let s=t.tracks,o=s.length,a=new Array(o),c={endingStart:fo,endingEnd:fo};for(let l=0;l!==o;++l){let u=s[l].createInterpolant(null);a[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=L0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,s=e._clip.duration,o=s/i,a=i/s;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,s=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=s,c[1]=s+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let c=(e-s)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case k0:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulateAdditive(a);break;case Dh:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,s=this._loopCount,o=n===D0;if(e===0)return s===-1?i:o&&(s&1)===1?t-i:i;if(n===I0){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,s+=Math.abs(a);let c=this.repetitions-s;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=po,i.endingEnd=po):(e?i.endingStart=this.zeroSlopeAtStart?po:fo:i.endingStart=Bl,t?i.endingEnd=this.zeroSlopeAtEnd?po:fo:i.endingEnd=Bl)}_scheduleFading(e,t,n){let i=this._mixer,s=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=s,c[0]=t,a[1]=s+e,c[1]=n,this}},C_=new Float32Array(1),ac=class extends Sr{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==s;++h){let f=i[h],d=f.name,v=u[d];if(v!==void 0)++v.referenceCount,o[h]=v;else{if(v=o[h],v!==void 0){v._cacheIndex===null&&(++v.referenceCount,this._addInactiveBinding(v,c,d));continue}let g=t&&t._propertyBindings[h].binding.parsedPath;v=new Gu(Rt.create(n,d,g),f.ValueTypeName,f.getValueSize()),++v.referenceCount,this._addInactiveBinding(v,c,d),o[h]=v}a[h].resultBuffer=v.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,s=this._actionsByClip,o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,o=this._actionsByClip,a=o[s],c=a.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],c.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,s=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[s],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new ec(new Float32Array(2),new Float32Array(2),1,C_),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let i=t||this._root,s=i.uuid,o=typeof e=="string"?To.findByName(i,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Dh),c!==void 0){let h=c.actionByRoot[s];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let u=new Wu(this,o,t,n);return this._bindAction(u,l),this._addInactiveAction(u,a,s),u}existingAction(e,t){let n=t||this._root,i=n.uuid,s=typeof e=="string"?To.findByName(n,e):e,o=s?s.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,s,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let o=s.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let u=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(let o in s){let a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Q1=new ke,lc=class{constructor(e,t,n=0,i=1/0){this.ray=new Tr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ia,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Q1.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Q1),this}intersectObject(e,t=!0,n=[]){return vd(e,this,n,t),n.sort(e0),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)vd(e[i],this,n,t);return n.sort(e0),n}};function e0(r,e){return r.distance-e.distance}function vd(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)vd(s[o],e,t,!0)}}function Od(r,e,t,n){let i=P_(n);switch(t){case Ed:return r*e;case ih:return r*e/i.components*i.byteLength;case rh:return r*e/i.components*i.byteLength;case fc:return r*e*2/i.components*i.byteLength;case sh:return r*e*2/i.components*i.byteLength;case Rd:return r*e*3/i.components*i.byteLength;case Dn:return r*e*4/i.components*i.byteLength;case oh:return r*e*4/i.components*i.byteLength;case dc:case pc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case mc:case gc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case lh:case uh:return Math.max(r,16)*Math.max(e,8)/4;case ah:case ch:return Math.max(r,8)*Math.max(e,8)/2;case hh:case fh:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case dh:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ph:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case mh:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case gh:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case vh:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case _h:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case yh:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case xh:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case bh:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Mh:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case wh:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Sh:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Th:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Ah:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Eh:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case vc:case Rh:case Ch:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Cd:case Ph:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Ih:case Lh:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function P_(r){switch(r){case dr:case Sd:return{byteLength:1,components:1};case Ha:case Td:case Ga:return{byteLength:2,components:1};case th:case nh:return{byteLength:2,components:4};case Gi:case eh:case Wi:return{byteLength:4,components:1};case Ad:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"179"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="179");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function x2(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function L_(r){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=r.createBuffer();r.bindBuffer(c,f),r.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=r.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=r.SHORT;else if(l instanceof Uint32Array)d=r.UNSIGNED_INT;else if(l instanceof Int32Array)d=r.INT;else if(l instanceof Int8Array)d=r.BYTE;else if(l instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(r.bindBuffer(l,a),h.length===0)r.bufferSubData(l,0,u);else{h.sort((d,v)=>d.start-v.start);let f=0;for(let d=1;d<h.length;d++){let v=h[f],g=h[d];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,h[f]=g)}h.length=f+1;for(let d=0,v=h.length;d<v;d++){let g=h[d];r.bufferSubData(l,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(r.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:s,update:o}}var D_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,k_=`#ifdef USE_ALPHAHASH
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
#endif`,U_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,N_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,B_=`#ifdef USE_AOMAP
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
#endif`,z_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,V_=`#ifdef USE_BATCHING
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
#endif`,H_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,G_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,W_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,X_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,q_=`#ifdef USE_IRIDESCENCE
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
#endif`,Y_=`#ifdef USE_BUMPMAP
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
#endif`,j_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Z_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,J_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Q_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ey=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ty=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ny=`#define PI 3.141592653589793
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
} // validated`,iy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ry=`vec3 transformedNormal = objectNormal;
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
#endif`,sy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,oy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ay=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ly=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cy="gl_FragColor = linearToOutputTexel( gl_FragColor );",uy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hy=`#ifdef USE_ENVMAP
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
#endif`,fy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dy=`#ifdef USE_ENVMAP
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
#endif`,py=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,my=`#ifdef USE_ENVMAP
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
#endif`,gy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_y=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xy=`#ifdef USE_GRADIENTMAP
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
}`,by=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,My=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sy=`uniform bool receiveShadow;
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
#endif`,Ty=`#ifdef USE_ENVMAP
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
#endif`,Ay=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ry=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Py=`PhysicalMaterial material;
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
#endif`,Iy=`struct PhysicalMaterial {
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
}`,Ly=`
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
#endif`,Dy=`#if defined( RE_IndirectDiffuse )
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
#endif`,ky=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Uy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ny=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Oy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,By=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hy=`#if defined( USE_POINTS_UV )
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
#endif`,Gy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jy=`#ifdef USE_MORPHTARGETS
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
#endif`,Zy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ky=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ex=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tx=`#ifdef USE_NORMALMAP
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
#endif`,nx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ix=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ox=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ax=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ux=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,px=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vx=`float getShadowMask() {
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
}`,_x=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yx=`#ifdef USE_SKINNING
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
#endif`,xx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bx=`#ifdef USE_SKINNING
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
#endif`,Mx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ax=`#ifdef USE_TRANSMISSION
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
#endif`,Ex=`#ifdef USE_TRANSMISSION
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
#endif`,Rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dx=`uniform sampler2D t2D;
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
}`,kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ux=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ox=`#include <common>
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
}`,Bx=`#if DEPTH_PACKING == 3200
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
}`,zx=`#define DISTANCE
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
}`,Vx=`#define DISTANCE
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
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wx=`uniform float scale;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,qx=`#include <common>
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
}`,Yx=`uniform vec3 diffuse;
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
}`,jx=`#define LAMBERT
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
}`,Zx=`#define LAMBERT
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
}`,Kx=`#define MATCAP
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
}`,Jx=`#define MATCAP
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
}`,$x=`#define NORMAL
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
}`,Qx=`#define NORMAL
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
}`,eb=`#define PHONG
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
}`,tb=`#define PHONG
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
}`,nb=`#define STANDARD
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
}`,ib=`#define STANDARD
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
}`,rb=`#define TOON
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
}`,sb=`#define TOON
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
}`,ob=`uniform float size;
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
}`,ab=`uniform vec3 diffuse;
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
}`,lb=`#include <common>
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
}`,cb=`uniform vec3 color;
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
}`,ub=`uniform float rotation;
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
}`,hb=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:D_,alphahash_pars_fragment:k_,alphamap_fragment:U_,alphamap_pars_fragment:N_,alphatest_fragment:F_,alphatest_pars_fragment:O_,aomap_fragment:B_,aomap_pars_fragment:z_,batching_pars_vertex:V_,batching_vertex:H_,begin_vertex:G_,beginnormal_vertex:W_,bsdfs:X_,iridescence_fragment:q_,bumpmap_pars_fragment:Y_,clipping_planes_fragment:j_,clipping_planes_pars_fragment:Z_,clipping_planes_pars_vertex:K_,clipping_planes_vertex:J_,color_fragment:$_,color_pars_fragment:Q_,color_pars_vertex:ey,color_vertex:ty,common:ny,cube_uv_reflection_fragment:iy,defaultnormal_vertex:ry,displacementmap_pars_vertex:sy,displacementmap_vertex:oy,emissivemap_fragment:ay,emissivemap_pars_fragment:ly,colorspace_fragment:cy,colorspace_pars_fragment:uy,envmap_fragment:hy,envmap_common_pars_fragment:fy,envmap_pars_fragment:dy,envmap_pars_vertex:py,envmap_physical_pars_fragment:Ty,envmap_vertex:my,fog_vertex:gy,fog_pars_vertex:vy,fog_fragment:_y,fog_pars_fragment:yy,gradientmap_pars_fragment:xy,lightmap_pars_fragment:by,lights_lambert_fragment:My,lights_lambert_pars_fragment:wy,lights_pars_begin:Sy,lights_toon_fragment:Ay,lights_toon_pars_fragment:Ey,lights_phong_fragment:Ry,lights_phong_pars_fragment:Cy,lights_physical_fragment:Py,lights_physical_pars_fragment:Iy,lights_fragment_begin:Ly,lights_fragment_maps:Dy,lights_fragment_end:ky,logdepthbuf_fragment:Uy,logdepthbuf_pars_fragment:Ny,logdepthbuf_pars_vertex:Fy,logdepthbuf_vertex:Oy,map_fragment:By,map_pars_fragment:zy,map_particle_fragment:Vy,map_particle_pars_fragment:Hy,metalnessmap_fragment:Gy,metalnessmap_pars_fragment:Wy,morphinstance_vertex:Xy,morphcolor_vertex:qy,morphnormal_vertex:Yy,morphtarget_pars_vertex:jy,morphtarget_vertex:Zy,normal_fragment_begin:Ky,normal_fragment_maps:Jy,normal_pars_fragment:$y,normal_pars_vertex:Qy,normal_vertex:ex,normalmap_pars_fragment:tx,clearcoat_normal_fragment_begin:nx,clearcoat_normal_fragment_maps:ix,clearcoat_pars_fragment:rx,iridescence_pars_fragment:sx,opaque_fragment:ox,packing:ax,premultiplied_alpha_fragment:lx,project_vertex:cx,dithering_fragment:ux,dithering_pars_fragment:hx,roughnessmap_fragment:fx,roughnessmap_pars_fragment:dx,shadowmap_pars_fragment:px,shadowmap_pars_vertex:mx,shadowmap_vertex:gx,shadowmask_pars_fragment:vx,skinbase_vertex:_x,skinning_pars_vertex:yx,skinning_vertex:xx,skinnormal_vertex:bx,specularmap_fragment:Mx,specularmap_pars_fragment:wx,tonemapping_fragment:Sx,tonemapping_pars_fragment:Tx,transmission_fragment:Ax,transmission_pars_fragment:Ex,uv_pars_fragment:Rx,uv_pars_vertex:Cx,uv_vertex:Px,worldpos_vertex:Ix,background_vert:Lx,background_frag:Dx,backgroundCube_vert:kx,backgroundCube_frag:Ux,cube_vert:Nx,cube_frag:Fx,depth_vert:Ox,depth_frag:Bx,distanceRGBA_vert:zx,distanceRGBA_frag:Vx,equirect_vert:Hx,equirect_frag:Gx,linedashed_vert:Wx,linedashed_frag:Xx,meshbasic_vert:qx,meshbasic_frag:Yx,meshlambert_vert:jx,meshlambert_frag:Zx,meshmatcap_vert:Kx,meshmatcap_frag:Jx,meshnormal_vert:$x,meshnormal_frag:Qx,meshphong_vert:eb,meshphong_frag:tb,meshphysical_vert:nb,meshphysical_frag:ib,meshtoon_vert:rb,meshtoon_frag:sb,points_vert:ob,points_frag:ab,shadow_vert:lb,shadow_frag:cb,sprite_vert:ub,sprite_frag:hb},Le={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Dr={basic:{uniforms:Vn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Vn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ge(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Vn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Vn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Vn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ge(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Vn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Vn([Le.points,Le.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Vn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Vn([Le.common,Le.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Vn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Vn([Le.sprite,Le.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:Vn([Le.common,Le.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:Vn([Le.lights,Le.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Dr.physical={uniforms:Vn([Dr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var kh={r:0,b:0,g:0},Io=new Ln,fb=new ke;function db(r,e,t,n,i,s,o){let a=new Ge(0),c=s===!0?0:1,l,u,h=null,f=0,d=null;function v(w){let x=w.isScene===!0?w.background:null;return x&&x.isTexture&&(x=(w.backgroundBlurriness>0?t:e).get(x)),x}function g(w){let x=!1,b=v(w);b===null?m(a,c):b&&b.isColor&&(m(b,1),x=!0);let S=r.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function p(w,x){let b=v(x);b&&(b.isCubeTexture||b.mapping===hc)?(u===void 0&&(u=new yt(new Is(1,1,1),new It({name:"BackgroundCubeMaterial",uniforms:Po(Dr.backgroundCube.uniforms),vertexShader:Dr.backgroundCube.vertexShader,fragmentShader:Dr.backgroundCube.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Io.copy(x.backgroundRotation),Io.x*=-1,Io.y*=-1,Io.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Io.y*=-1,Io.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(fb.makeRotationFromEuler(Io)),u.material.toneMapped=ht.getTransfer(b.colorSpace)!==St,(h!==b||f!==b.version||d!==r.toneMapping)&&(u.material.needsUpdate=!0,h=b,f=b.version,d=r.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new yt(new ui(2,2),new It({name:"BackgroundMaterial",uniforms:Po(Dr.background.uniforms),vertexShader:Dr.background.vertexShader,fragmentShader:Dr.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ht.getTransfer(b.colorSpace)!==St,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,d=r.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function m(w,x){w.getRGB(kh,Ud(r)),n.buffers.color.setClear(kh.r,kh.g,kh.b,x,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,x=1){a.set(w),c=x,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,m(a,c)},render:g,addToRenderList:p,dispose:y}}function pb(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null),s=i,o=!1;function a(M,R,L,U,O){let Y=!1,z=h(U,L,R);s!==z&&(s=z,l(s.object)),Y=d(M,U,L,O),Y&&v(M,U,L,O),O!==null&&e.update(O,r.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,x(M,R,L,U),O!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return r.createVertexArray()}function l(M){return r.bindVertexArray(M)}function u(M){return r.deleteVertexArray(M)}function h(M,R,L){let U=L.wireframe===!0,O=n[M.id];O===void 0&&(O={},n[M.id]=O);let Y=O[R.id];Y===void 0&&(Y={},O[R.id]=Y);let z=Y[U];return z===void 0&&(z=f(c()),Y[U]=z),z}function f(M){let R=[],L=[],U=[];for(let O=0;O<t;O++)R[O]=0,L[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:U,object:M,attributes:{},index:null}}function d(M,R,L,U){let O=s.attributes,Y=R.attributes,z=0,K=L.getAttributes();for(let H in K)if(K[H].location>=0){let V=O[H],D=Y[H];if(D===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(D=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(D=M.instanceColor)),V===void 0||V.attribute!==D||D&&V.data!==D.data)return!0;z++}return s.attributesNum!==z||s.index!==U}function v(M,R,L,U){let O={},Y=R.attributes,z=0,K=L.getAttributes();for(let H in K)if(K[H].location>=0){let V=Y[H];V===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(V=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(V=M.instanceColor));let D={};D.attribute=V,V&&V.data&&(D.data=V.data),O[H]=D,z++}s.attributes=O,s.attributesNum=z,s.index=U}function g(){let M=s.newAttributes;for(let R=0,L=M.length;R<L;R++)M[R]=0}function p(M){m(M,0)}function m(M,R){let L=s.newAttributes,U=s.enabledAttributes,O=s.attributeDivisors;L[M]=1,U[M]===0&&(r.enableVertexAttribArray(M),U[M]=1),O[M]!==R&&(r.vertexAttribDivisor(M,R),O[M]=R)}function y(){let M=s.newAttributes,R=s.enabledAttributes;for(let L=0,U=R.length;L<U;L++)R[L]!==M[L]&&(r.disableVertexAttribArray(L),R[L]=0)}function w(M,R,L,U,O,Y,z){z===!0?r.vertexAttribIPointer(M,R,L,O,Y):r.vertexAttribPointer(M,R,L,U,O,Y)}function x(M,R,L,U){g();let O=U.attributes,Y=L.getAttributes(),z=R.defaultAttributeValues;for(let K in Y){let H=Y[K];if(H.location>=0){let Q=O[K];if(Q===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor)),Q!==void 0){let V=Q.normalized,D=Q.itemSize,q=e.get(Q);if(q===void 0)continue;let $=q.buffer,le=q.type,B=q.bytesPerElement,G=le===r.INT||le===r.UNSIGNED_INT||Q.gpuType===eh;if(Q.isInterleavedBufferAttribute){let F=Q.data,ne=F.stride,ie=Q.offset;if(F.isInstancedInterleavedBuffer){for(let fe=0;fe<H.locationSize;fe++)m(H.location+fe,F.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let fe=0;fe<H.locationSize;fe++)p(H.location+fe);r.bindBuffer(r.ARRAY_BUFFER,$);for(let fe=0;fe<H.locationSize;fe++)w(H.location+fe,D/H.locationSize,le,V,ne*B,(ie+D/H.locationSize*fe)*B,G)}else{if(Q.isInstancedBufferAttribute){for(let F=0;F<H.locationSize;F++)m(H.location+F,Q.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let F=0;F<H.locationSize;F++)p(H.location+F);r.bindBuffer(r.ARRAY_BUFFER,$);for(let F=0;F<H.locationSize;F++)w(H.location+F,D/H.locationSize,le,V,D*B,D/H.locationSize*F*B,G)}}else if(z!==void 0){let V=z[K];if(V!==void 0)switch(V.length){case 2:r.vertexAttrib2fv(H.location,V);break;case 3:r.vertexAttrib3fv(H.location,V);break;case 4:r.vertexAttrib4fv(H.location,V);break;default:r.vertexAttrib1fv(H.location,V)}}}}y()}function b(){A();for(let M in n){let R=n[M];for(let L in R){let U=R[L];for(let O in U)u(U[O].object),delete U[O];delete R[L]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let R=n[M.id];for(let L in R){let U=R[L];for(let O in U)u(U[O].object),delete U[O];delete R[L]}delete n[M.id]}function T(M){for(let R in n){let L=n[R];if(L[M.id]===void 0)continue;let U=L[M.id];for(let O in U)u(U[O].object),delete U[O];delete L[M.id]}}function A(){_(),o=!0,s!==i&&(s=i,l(s.object))}function _(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:_,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:p,disableUnusedAttributes:y}}function mb(r,e,t){let n;function i(l){n=l}function s(l,u){r.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(r.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let v=0;v<h;v++)d+=u[v];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let v=0;v<l.length;v++)o(l[v],u[v],f[v]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let v=0;for(let g=0;g<h;g++)v+=u[g]*f[g];t.update(v,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function gb(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==Dn&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let A=T===Ga&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==dr&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Wi&&!A)}function c(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),w=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),b=v>0,S=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:x,vertexTextures:b,maxSamples:S}}function vb(r){let e=this,t=null,n=0,i=!1,s=!1,o=new Hi,a=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let v=h.clippingPlanes,g=h.clipIntersection,p=h.clipShadows,m=r.get(h);if(!i||v===null||v.length===0||s&&!p)s?u(null):l();else{let y=s?0:n,w=y*4,x=m.clippingState||null;c.value=x,x=u(v,f,w,d);for(let b=0;b!==w;++b)x[b]=t[b];m.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,v){let g=h!==null?h.length:0,p=null;if(g!==0){if(p=c.value,v!==!0||p===null){let m=d+g*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let w=0,x=d;w!==g;++w,x+=4)o.copy(h[w]).applyMatrix4(y,a),o.normal.toArray(p,x),p[x+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function _b(r){let e=new WeakMap;function t(o,a){return a===Ju?o.mapping=Eo:a===$u&&(o.mapping=Ro),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ju||a===$u)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Lu(c.height);return l.fromEquirectangularTexture(r,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var ja=4,J0=[.125,.215,.35,.446,.526,.582],ko=20,Bd=new Ir,$0=new Ge,zd=null,Vd=0,Hd=0,Gd=!1,Do=(1+Math.sqrt(5))/2,Ya=1/Do,Q0=[new k(-Do,Ya,0),new k(Do,Ya,0),new k(-Ya,0,Do),new k(Ya,0,Do),new k(0,Do,-Ya),new k(0,Do,Ya),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],yb=new k,Fh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){let{size:o=256,position:a=yb}=s;zd=this._renderer.getRenderTarget(),Vd=this._renderer.getActiveCubeFace(),Hd=this._renderer.getActiveMipmapLevel(),Gd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=n2(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=t2(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(zd,Vd,Hd),this._renderer.xr.enabled=Gd,e.scissorTest=!1,Uh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Eo||e.mapping===Ro?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zd=this._renderer.getRenderTarget(),Vd=this._renderer.getActiveCubeFace(),Hd=this._renderer.getActiveMipmapLevel(),Gd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:Ga,format:Dn,colorSpace:Cn,depthBuffer:!1},i=e2(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=e2(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xb(s)),this._blurMaterial=bb(s,e,t)}return i}_compileMaterial(e){let t=new yt(this._lodPlanes[0],e);this._renderer.compile(t,Bd)}_sceneToCubeUV(e,t,n,i,s){let c=new un(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor($0),h.toneMapping=os,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));let g=new Ri({name:"PMREM.Background",side:Qn,depthWrite:!1,depthTest:!1}),p=new yt(new Is,g),m=!1,y=e.background;y?y.isColor&&(g.color.copy(y),e.background=null,m=!0):(g.color.copy($0),m=!0);for(let w=0;w<6;w++){let x=w%3;x===0?(c.up.set(0,l[w],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[w],s.y,s.z)):x===1?(c.up.set(0,0,l[w]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[w],s.z)):(c.up.set(0,l[w],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[w]));let b=this._cubeSize;Uh(i,x*b,w>2?b:0,b,b),h.setRenderTarget(i),m&&h.render(p,c),h.render(e,c)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Eo||e.mapping===Ro;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=n2()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=t2());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new yt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Uh(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Bd)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Q0[(i-s-1)%Q0.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new yt(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,v=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*ko-1),g=s/v,p=isFinite(s)?1+Math.floor(u*g):ko;p>ko&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ko}`);let m=[],y=0;for(let T=0;T<ko;++T){let A=T/g,_=Math.exp(-A*A/2);m.push(_),T===0?y+=_:T<p&&(y+=2*_)}for(let T=0;T<m.length;T++)m[T]=m[T]/y;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:w}=this;f.dTheta.value=v,f.mipInt.value=w-n;let x=this._sizeLods[i],b=3*x*(i>w-ja?i-w+ja:0),S=4*(this._cubeSize-x);Uh(t,b,S,3*x,2*x),c.setRenderTarget(t),c.render(h,Bd)}};function xb(r){let e=[],t=[],n=[],i=r,s=r-ja+1+J0.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>r-ja?c=J0[o-r+ja-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,v=6,g=3,p=2,m=1,y=new Float32Array(g*v*d),w=new Float32Array(p*v*d),x=new Float32Array(m*v*d);for(let S=0;S<d;S++){let T=S%3*2/3-1,A=S>2?0:-1,_=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];y.set(_,g*v*S),w.set(f,p*v*S);let M=[S,S,S,S,S,S];x.set(M,m*v*S)}let b=new yn;b.setAttribute("position",new ot(y,g)),b.setAttribute("uv",new ot(w,p)),b.setAttribute("faceIndex",new ot(x,m)),e.push(b),i>ja&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function e2(r,e,t){let n=new Pn(r,e,t);return n.texture.mapping=hc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Uh(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function bb(r,e,t){let n=new Float32Array(ko),i=new k(0,1,0);return new It({name:"SphericalGaussianBlur",defines:{n:ko,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Qd(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function t2(){return new It({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qd(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function n2(){return new It({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function Qd(){return`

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
	`}function Mb(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ju||c===$u,u=c===Eo||c===Ro;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Fh(r)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&i(d)?(t===null&&(t=new Fh(r)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function i(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function wb(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&xo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Sb(r,e,t,n){let i={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let v in f.attributes)e.remove(f.attributes[v]);f.removeEventListener("dispose",o),delete i[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)e.update(f[d],r.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,v=h.attributes.position,g=0;if(d!==null){let y=d.array;g=d.version;for(let w=0,x=y.length;w<x;w+=3){let b=y[w+0],S=y[w+1],T=y[w+2];f.push(b,S,S,T,T,b)}}else if(v!==void 0){let y=v.array;g=v.version;for(let w=0,x=y.length/3-1;w<x;w+=3){let b=w+0,S=w+1,T=w+2;f.push(b,S,S,T,T,b)}}else return;let p=new(kd(f)?Wl:Gl)(f,1);p.version=g;let m=s.get(h);m&&e.remove(m),s.set(h,p)}function u(h){let f=s.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Tb(r,e,t){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){r.drawElements(n,d,s,f*o),t.update(d,n,1)}function l(f,d,v){v!==0&&(r.drawElementsInstanced(n,d,s,f*o,v),t.update(d,n,v))}function u(f,d,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,v);let p=0;for(let m=0;m<v;m++)p+=d[m];t.update(p,n,1)}function h(f,d,v,g){if(v===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],g[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,g,0,v);let m=0;for(let y=0;y<v;y++)m+=d[y]*g[y];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Ab(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Eb(r,e,t){let n=new WeakMap,i=new rt;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let _=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",_)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;d===!0&&(w=1),v===!0&&(w=2),g===!0&&(w=3);let x=a.attributes.position.count*w,b=1;x>e.maxTextureSize&&(b=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let S=new Float32Array(x*b*4*h),T=new Hl(S,x,b,h);T.type=Wi,T.needsUpdate=!0;let A=w*4;for(let M=0;M<h;M++){let R=p[M],L=m[M],U=y[M],O=x*b*4*M;for(let Y=0;Y<R.count;Y++){let z=Y*A;d===!0&&(i.fromBufferAttribute(R,Y),S[O+z+0]=i.x,S[O+z+1]=i.y,S[O+z+2]=i.z,S[O+z+3]=0),v===!0&&(i.fromBufferAttribute(L,Y),S[O+z+4]=i.x,S[O+z+5]=i.y,S[O+z+6]=i.z,S[O+z+7]=0),g===!0&&(i.fromBufferAttribute(U,Y),S[O+z+8]=i.x,S[O+z+9]=i.y,S[O+z+10]=i.z,S[O+z+11]=U.itemSize===4?i.w:1)}}f={count:h,texture:T,size:new tt(x,b)},n.set(a,f),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let v=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(r,"morphTargetBaseInfluence",v),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function Rb(r,e,t,n){let i=new WeakMap;function s(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(i.get(h)!==l&&(e.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return h}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var b2=new _n,i2=new es(1,1),M2=new Hl,w2=new Pu,S2=new ql,r2=[],s2=[],o2=new Float32Array(16),a2=new Float32Array(9),l2=new Float32Array(4);function Ka(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=r2[i];if(s===void 0&&(s=new Float32Array(i),r2[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function xn(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function bn(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function zh(r,e){let t=s2[e];t===void 0&&(t=new Int32Array(e),s2[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Cb(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Pb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;r.uniform2fv(this.addr,e),bn(t,e)}}function Ib(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;r.uniform3fv(this.addr,e),bn(t,e)}}function Lb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;r.uniform4fv(this.addr,e),bn(t,e)}}function Db(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),bn(t,e)}else{if(xn(t,n))return;l2.set(n),r.uniformMatrix2fv(this.addr,!1,l2),bn(t,n)}}function kb(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),bn(t,e)}else{if(xn(t,n))return;a2.set(n),r.uniformMatrix3fv(this.addr,!1,a2),bn(t,n)}}function Ub(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),bn(t,e)}else{if(xn(t,n))return;o2.set(n),r.uniformMatrix4fv(this.addr,!1,o2),bn(t,n)}}function Nb(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Fb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;r.uniform2iv(this.addr,e),bn(t,e)}}function Ob(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;r.uniform3iv(this.addr,e),bn(t,e)}}function Bb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;r.uniform4iv(this.addr,e),bn(t,e)}}function zb(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Vb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;r.uniform2uiv(this.addr,e),bn(t,e)}}function Hb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;r.uniform3uiv(this.addr,e),bn(t,e)}}function Gb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;r.uniform4uiv(this.addr,e),bn(t,e)}}function Wb(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(i2.compareFunction=Ld,s=i2):s=b2,t.setTexture2D(e||s,i)}function Xb(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||w2,i)}function qb(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||S2,i)}function Yb(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||M2,i)}function jb(r){switch(r){case 5126:return Cb;case 35664:return Pb;case 35665:return Ib;case 35666:return Lb;case 35674:return Db;case 35675:return kb;case 35676:return Ub;case 5124:case 35670:return Nb;case 35667:case 35671:return Fb;case 35668:case 35672:return Ob;case 35669:case 35673:return Bb;case 5125:return zb;case 36294:return Vb;case 36295:return Hb;case 36296:return Gb;case 35678:case 36198:case 36298:case 36306:case 35682:return Wb;case 35679:case 36299:case 36307:return Xb;case 35680:case 36300:case 36308:case 36293:return qb;case 36289:case 36303:case 36311:case 36292:return Yb}}function Zb(r,e){r.uniform1fv(this.addr,e)}function Kb(r,e){let t=Ka(e,this.size,2);r.uniform2fv(this.addr,t)}function Jb(r,e){let t=Ka(e,this.size,3);r.uniform3fv(this.addr,t)}function $b(r,e){let t=Ka(e,this.size,4);r.uniform4fv(this.addr,t)}function Qb(r,e){let t=Ka(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function e8(r,e){let t=Ka(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function t8(r,e){let t=Ka(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function n8(r,e){r.uniform1iv(this.addr,e)}function i8(r,e){r.uniform2iv(this.addr,e)}function r8(r,e){r.uniform3iv(this.addr,e)}function s8(r,e){r.uniform4iv(this.addr,e)}function o8(r,e){r.uniform1uiv(this.addr,e)}function a8(r,e){r.uniform2uiv(this.addr,e)}function l8(r,e){r.uniform3uiv(this.addr,e)}function c8(r,e){r.uniform4uiv(this.addr,e)}function u8(r,e,t){let n=this.cache,i=e.length,s=zh(t,i);xn(n,s)||(r.uniform1iv(this.addr,s),bn(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||b2,s[o])}function h8(r,e,t){let n=this.cache,i=e.length,s=zh(t,i);xn(n,s)||(r.uniform1iv(this.addr,s),bn(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||w2,s[o])}function f8(r,e,t){let n=this.cache,i=e.length,s=zh(t,i);xn(n,s)||(r.uniform1iv(this.addr,s),bn(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||S2,s[o])}function d8(r,e,t){let n=this.cache,i=e.length,s=zh(t,i);xn(n,s)||(r.uniform1iv(this.addr,s),bn(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||M2,s[o])}function p8(r){switch(r){case 5126:return Zb;case 35664:return Kb;case 35665:return Jb;case 35666:return $b;case 35674:return Qb;case 35675:return e8;case 35676:return t8;case 5124:case 35670:return n8;case 35667:case 35671:return i8;case 35668:case 35672:return r8;case 35669:case 35673:return s8;case 5125:return o8;case 36294:return a8;case 36295:return l8;case 36296:return c8;case 35678:case 36198:case 36298:case 36306:case 35682:return u8;case 35679:case 36299:case 36307:return h8;case 35680:case 36300:case 36308:case 36293:return f8;case 36289:case 36303:case 36311:case 36292:return d8}}var Xd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jb(t.type)}},qd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=p8(t.type)}},Yd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},Wd=/(\w+)(\])?(\[|\.)?/g;function c2(r,e){r.seq.push(e),r.map[e.id]=e}function m8(r,e,t){let n=r.name,i=n.length;for(Wd.lastIndex=0;;){let s=Wd.exec(n),o=Wd.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){c2(t,l===void 0?new Xd(a,r,e):new qd(a,r,e));break}else{let h=t.map[a];h===void 0&&(h=new Yd(a),c2(t,h)),t=h}}}var Za=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);m8(s,o,this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function u2(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var g8=37297,v8=0;function _8(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var h2=new Je;function y8(r){ht._getMatrix(h2,ht.workingColorSpace,r);let e=`mat3( ${h2.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(r)){case zl:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function f2(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+_8(r.getShaderSource(e),a)}else return s}function x8(r,e){let t=y8(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function b8(r,e){let t;switch(e){case S0:t="Linear";break;case T0:t="Reinhard";break;case A0:t="Cineon";break;case E0:t="ACESFilmic";break;case C0:t="AgX";break;case uc:t="Neutral";break;case R0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nh=new k;function M8(){ht.getLuminanceCoefficients(Nh);let r=Nh.x.toFixed(4),e=Nh.y.toFixed(4),t=Nh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w8(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xc).join(`
`)}function S8(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function T8(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function xc(r){return r!==""}function d2(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function p2(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var A8=/^[ \t]*#include +<([\w\d./]+)>/gm;function jd(r){return r.replace(A8,R8)}var E8=new Map;function R8(r,e){let t=st[e];if(t===void 0){let n=E8.get(e);if(n!==void 0)t=st[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return jd(t)}var C8=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function m2(r){return r.replace(C8,P8)}function P8(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function g2(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function I8(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===yd?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===i0?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Lr&&(e="SHADOWMAP_TYPE_VSM"),e}function L8(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Eo:case Ro:e="ENVMAP_TYPE_CUBE";break;case hc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function D8(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Ro:e="ENVMAP_MODE_REFRACTION";break}return e}function k8(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Md:e="ENVMAP_BLENDING_MULTIPLY";break;case M0:e="ENVMAP_BLENDING_MIX";break;case w0:e="ENVMAP_BLENDING_ADD";break}return e}function U8(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function N8(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=I8(t),l=L8(t),u=D8(t),h=k8(t),f=U8(t),d=w8(t),v=S8(s),g=i.createProgram(),p,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(xc).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(xc).join(`
`),m.length>0&&(m+=`
`)):(p=[g2(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xc).join(`
`),m=[g2(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==os?"#define TONE_MAPPING":"",t.toneMapping!==os?st.tonemapping_pars_fragment:"",t.toneMapping!==os?b8("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,x8("linearToOutputTexel",t.outputColorSpace),M8(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xc).join(`
`)),o=jd(o),o=d2(o,t),o=p2(o,t),a=jd(a),a=d2(a,t),a=p2(a,t),o=m2(o),a=m2(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===yc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=y+p+o,x=y+m+a,b=u2(i,i.VERTEX_SHADER,w),S=u2(i,i.FRAGMENT_SHADER,x);i.attachShader(g,b),i.attachShader(g,S),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function T(R){if(r.debug.checkShaderErrors){let L=i.getProgramInfoLog(g)||"",U=i.getShaderInfoLog(b)||"",O=i.getShaderInfoLog(S)||"",Y=L.trim(),z=U.trim(),K=O.trim(),H=!0,Q=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(H=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,b,S);else{let V=f2(i,b,"vertex"),D=f2(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+Y+`
`+V+`
`+D)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(z===""||K==="")&&(Q=!1);Q&&(R.diagnostics={runnable:H,programLog:Y,vertexShader:{log:z,prefix:p},fragmentShader:{log:K,prefix:m}})}i.deleteShader(b),i.deleteShader(S),A=new Za(i,g),_=T8(i,g)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let _;this.getAttributes=function(){return _===void 0&&T(this),_};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(g,g8)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=v8++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=S,this}var F8=0,Zd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Kd(e),t.set(e,n)),n}},Kd=class{constructor(e){this.id=F8++,this.code=e,this.usedTimes=0}};function O8(r,e,t,n,i,s,o){let a=new Ia,c=new Zd,l=new Set,u=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,M,R,L,U){let O=L.fog,Y=U.geometry,z=_.isMeshStandardMaterial?L.environment:null,K=(_.isMeshStandardMaterial?t:e).get(_.envMap||z),H=K&&K.mapping===hc?K.image.height:null,Q=v[_.type];_.precision!==null&&(d=i.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let V=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,D=V!==void 0?V.length:0,q=0;Y.morphAttributes.position!==void 0&&(q=1),Y.morphAttributes.normal!==void 0&&(q=2),Y.morphAttributes.color!==void 0&&(q=3);let $,le,B,G;if(Q){let bt=Dr[Q];$=bt.vertexShader,le=bt.fragmentShader}else $=_.vertexShader,le=_.fragmentShader,c.update(_),B=c.getVertexShaderID(_),G=c.getFragmentShaderID(_);let F=r.getRenderTarget(),ne=r.state.buffers.depth.getReversed(),ie=U.isInstancedMesh===!0,fe=U.isBatchedMesh===!0,Ee=!!_.map,Me=!!_.matcap,P=!!K,Te=!!_.aoMap,ce=!!_.lightMap,re=!!_.bumpMap,N=!!_.normalMap,de=!!_.displacementMap,me=!!_.emissiveMap,ve=!!_.metalnessMap,be=!!_.roughnessMap,Re=_.anisotropy>0,I=_.clearcoat>0,E=_.dispersion>0,j=_.iridescence>0,te=_.sheen>0,pe=_.transmission>0,ae=Re&&!!_.anisotropyMap,Ue=I&&!!_.clearcoatMap,we=I&&!!_.clearcoatNormalMap,Oe=I&&!!_.clearcoatRoughnessMap,Ne=j&&!!_.iridescenceMap,ye=j&&!!_.iridescenceThicknessMap,Ie=te&&!!_.sheenColorMap,Ye=te&&!!_.sheenRoughnessMap,Ve=!!_.specularMap,Pe=!!_.specularColorMap,it=!!_.specularIntensityMap,X=pe&&!!_.transmissionMap,Se=pe&&!!_.thicknessMap,Ce=!!_.gradientMap,Be=!!_.alphaMap,_e=_.alphaTest>0,ge=!!_.alphaHash,He=!!_.extensions,et=os;_.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(et=r.toneMapping);let kt={shaderID:Q,shaderType:_.type,shaderName:_.name,vertexShader:$,fragmentShader:le,defines:_.defines,customVertexShaderID:B,customFragmentShaderID:G,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:fe,batchingColor:fe&&U._colorsTexture!==null,instancing:ie,instancingColor:ie&&U.instanceColor!==null,instancingMorph:ie&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:F===null?r.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Cn,alphaToCoverage:!!_.alphaToCoverage,map:Ee,matcap:Me,envMap:P,envMapMode:P&&K.mapping,envMapCubeUVHeight:H,aoMap:Te,lightMap:ce,bumpMap:re,normalMap:N,displacementMap:f&&de,emissiveMap:me,normalMapObjectSpace:N&&_.normalMapType===F0,normalMapTangentSpace:N&&_.normalMapType===Id,metalnessMap:ve,roughnessMap:be,anisotropy:Re,anisotropyMap:ae,clearcoat:I,clearcoatMap:Ue,clearcoatNormalMap:we,clearcoatRoughnessMap:Oe,dispersion:E,iridescence:j,iridescenceMap:Ne,iridescenceThicknessMap:ye,sheen:te,sheenColorMap:Ie,sheenRoughnessMap:Ye,specularMap:Ve,specularColorMap:Pe,specularIntensityMap:it,transmission:pe,transmissionMap:X,thicknessMap:Se,gradientMap:Ce,opaque:_.transparent===!1&&_.blending===mo&&_.alphaToCoverage===!1,alphaMap:Be,alphaTest:_e,alphaHash:ge,combine:_.combine,mapUv:Ee&&g(_.map.channel),aoMapUv:Te&&g(_.aoMap.channel),lightMapUv:ce&&g(_.lightMap.channel),bumpMapUv:re&&g(_.bumpMap.channel),normalMapUv:N&&g(_.normalMap.channel),displacementMapUv:de&&g(_.displacementMap.channel),emissiveMapUv:me&&g(_.emissiveMap.channel),metalnessMapUv:ve&&g(_.metalnessMap.channel),roughnessMapUv:be&&g(_.roughnessMap.channel),anisotropyMapUv:ae&&g(_.anisotropyMap.channel),clearcoatMapUv:Ue&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:we&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Oe&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:Ye&&g(_.sheenRoughnessMap.channel),specularMapUv:Ve&&g(_.specularMap.channel),specularColorMapUv:Pe&&g(_.specularColorMap.channel),specularIntensityMapUv:it&&g(_.specularIntensityMap.channel),transmissionMapUv:X&&g(_.transmissionMap.channel),thicknessMapUv:Se&&g(_.thicknessMap.channel),alphaMapUv:Be&&g(_.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(N||Re),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!Y.attributes.uv&&(Ee||Be),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ne,skinning:U.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:q,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:et,decodeVideoTexture:Ee&&_.map.isVideoTexture===!0&&ht.getTransfer(_.map.colorSpace)===St,decodeVideoTextureEmissive:me&&_.emissiveMap.isVideoTexture===!0&&ht.getTransfer(_.emissiveMap.colorSpace)===St,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Nt,flipSided:_.side===Qn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:He&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&_.extensions.multiDraw===!0||fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function m(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)M.push(R),M.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(y(M,_),w(M,_),M.push(r.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function y(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function w(_,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),_.push(a.mask)}function x(_){let M=v[_.type],R;if(M){let L=Dr[M];R=j0.clone(L.uniforms)}else R=_.uniforms;return R}function b(_,M){let R;for(let L=0,U=u.length;L<U;L++){let O=u[L];if(O.cacheKey===M){R=O,++R.usedTimes;break}}return R===void 0&&(R=new N8(r,M,_,s),u.push(R)),R}function S(_){if(--_.usedTimes===0){let M=u.indexOf(_);u[M]=u[u.length-1],u.pop(),_.destroy()}}function T(_){c.remove(_)}function A(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:x,acquireProgram:b,releaseProgram:S,releaseShaderCache:T,programs:u,dispose:A}}function B8(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,c){r.get(o)[a]=c}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function z8(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function v2(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function _2(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(h,f,d,v,g,p){let m=r[e];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:v,renderOrder:h.renderOrder,z:g,group:p},r[e]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=v,m.renderOrder=h.renderOrder,m.z=g,m.group=p),e++,m}function a(h,f,d,v,g,p){let m=o(h,f,d,v,g,p);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):t.push(m)}function c(h,f,d,v,g,p){let m=o(h,f,d,v,g,p);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):t.unshift(m)}function l(h,f){t.length>1&&t.sort(h||z8),n.length>1&&n.sort(f||v2),i.length>1&&i.sort(f||v2)}function u(){for(let h=e,f=r.length;h<f;h++){let d=r[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:c,finish:u,sort:l}}function V8(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new _2,r.set(n,[o])):i>=s.length?(o=new _2,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function H8(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Ge};break;case"SpotLight":t={position:new k,direction:new k,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new k,halfWidth:new k,halfHeight:new k};break}return r[e.id]=t,t}}}function G8(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var W8=0;function X8(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function q8(r){let e=new H8,t=G8(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);let i=new k,s=new ke,o=new ke;function a(l){let u=0,h=0,f=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let d=0,v=0,g=0,p=0,m=0,y=0,w=0,x=0,b=0,S=0,T=0;l.sort(X8);for(let _=0,M=l.length;_<M;_++){let R=l[_],L=R.color,U=R.intensity,O=R.distance,Y=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=L.r*U,h+=L.g*U,f+=L.b*U;else if(R.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(R.sh.coefficients[z],U);T++}else if(R.isDirectionalLight){let z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let K=R.shadow,H=t.get(R);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=Y,n.directionalShadowMatrix[d]=R.shadow.matrix,y++}n.directional[d]=z,d++}else if(R.isSpotLight){let z=e.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(L).multiplyScalar(U),z.distance=O,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,n.spot[g]=z;let K=R.shadow;if(R.map&&(n.spotLightMap[b]=R.map,b++,K.updateMatrices(R),R.castShadow&&S++),n.spotLightMatrix[g]=K.matrix,R.castShadow){let H=t.get(R);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,n.spotShadow[g]=H,n.spotShadowMap[g]=Y,x++}g++}else if(R.isRectAreaLight){let z=e.get(R);z.color.copy(L).multiplyScalar(U),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),n.rectArea[p]=z,p++}else if(R.isPointLight){let z=e.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){let K=R.shadow,H=t.get(R);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,H.shadowCameraNear=K.camera.near,H.shadowCameraFar=K.camera.far,n.pointShadow[v]=H,n.pointShadowMap[v]=Y,n.pointShadowMatrix[v]=R.shadow.matrix,w++}n.point[v]=z,v++}else if(R.isHemisphereLight){let z=e.get(R);z.skyColor.copy(R.color).multiplyScalar(U),z.groundColor.copy(R.groundColor).multiplyScalar(U),n.hemi[m]=z,m++}}p>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==d||A.pointLength!==v||A.spotLength!==g||A.rectAreaLength!==p||A.hemiLength!==m||A.numDirectionalShadows!==y||A.numPointShadows!==w||A.numSpotShadows!==x||A.numSpotMaps!==b||A.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=p,n.point.length=v,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=x+b-S,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,A.directionalLength=d,A.pointLength=v,A.spotLength=g,A.rectAreaLength=p,A.hemiLength=m,A.numDirectionalShadows=y,A.numPointShadows=w,A.numSpotShadows=x,A.numSpotMaps=b,A.numLightProbes=T,n.version=W8++)}function c(l,u){let h=0,f=0,d=0,v=0,g=0,p=u.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){let w=l[m];if(w.isDirectionalLight){let x=n.directional[h];x.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),h++}else if(w.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),d++}else if(w.isRectAreaLight){let x=n.rectArea[v];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(p),o.identity(),s.copy(w.matrixWorld),s.premultiply(p),o.extractRotation(s),x.halfWidth.set(w.width*.5,0,0),x.halfHeight.set(0,w.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),v++}else if(w.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(p),f++}else if(w.isHemisphereLight){let x=n.hemi[g];x.direction.setFromMatrixPosition(w.matrixWorld),x.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:n}}function y2(r){let e=new q8(r),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Y8(r){let e=new WeakMap;function t(i,s=0){let o=e.get(i),a;return o===void 0?(a=new y2(r),e.set(i,[a])):s>=o.length?(a=new y2(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var j8=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z8=`uniform sampler2D shadow_pass;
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
}`;function K8(r,e,t){let n=new Ds,i=new tt,s=new tt,o=new rt,a=new Uu({depthPacking:N0}),c=new Nu,l={},u=t.maxTextureSize,h={[$n]:Qn,[Qn]:$n,[Nt]:Nt},f=new It({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:j8,fragmentShader:Z8}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let v=new yn;v.setAttribute("position",new ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new yt(v,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yd;let m=this.type;this.render=function(S,T,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let _=r.getRenderTarget(),M=r.getActiveCubeFace(),R=r.getActiveMipmapLevel(),L=r.state;L.setBlending(ss),L.buffers.depth.getReversed()?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let U=m!==Lr&&this.type===Lr,O=m===Lr&&this.type!==Lr;for(let Y=0,z=S.length;Y<z;Y++){let K=S[Y],H=K.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let Q=H.getFrameExtents();if(i.multiply(Q),s.copy(H.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/Q.x),i.x=s.x*Q.x,H.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/Q.y),i.y=s.y*Q.y,H.mapSize.y=s.y)),H.map===null||U===!0||O===!0){let D=this.type!==Lr?{minFilter:Rn,magFilter:Rn}:{};H.map!==null&&H.map.dispose(),H.map=new Pn(i.x,i.y,D),H.map.texture.name=K.name+".shadowMap",H.camera.updateProjectionMatrix()}r.setRenderTarget(H.map),r.clear();let V=H.getViewportCount();for(let D=0;D<V;D++){let q=H.getViewport(D);o.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),L.viewport(o),H.updateMatrices(K,D),n=H.getFrustum(),x(T,A,H.camera,K,this.type)}H.isPointLightShadow!==!0&&this.type===Lr&&y(H,A),H.needsUpdate=!1}m=this.type,p.needsUpdate=!1,r.setRenderTarget(_,M,R)};function y(S,T){let A=e.update(g);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Pn(i.x,i.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(T,null,A,f,g,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(T,null,A,d,g,null)}function w(S,T,A,_){let M=null,R=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)M=R;else if(M=A.isPointLight===!0?c:a,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let L=M.uuid,U=T.uuid,O=l[L];O===void 0&&(O={},l[L]=O);let Y=O[U];Y===void 0&&(Y=M.clone(),O[U]=Y,T.addEventListener("dispose",b)),M=Y}if(M.visible=T.visible,M.wireframe=T.wireframe,_===Lr?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:h[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let L=r.properties.get(M);L.light=A}return M}function x(S,T,A,_,M){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Lr)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let U=e.update(S),O=S.material;if(Array.isArray(O)){let Y=U.groups;for(let z=0,K=Y.length;z<K;z++){let H=Y[z],Q=O[H.materialIndex];if(Q&&Q.visible){let V=w(S,Q,_,M);S.onBeforeShadow(r,S,T,A,U,V,H),r.renderBufferDirect(A,null,U,V,S,H),S.onAfterShadow(r,S,T,A,U,V,H)}}}else if(O.visible){let Y=w(S,O,_,M);S.onBeforeShadow(r,S,T,A,U,Y,null),r.renderBufferDirect(A,null,U,Y,S,null),S.onAfterShadow(r,S,T,A,U,Y,null)}}let L=S.children;for(let U=0,O=L.length;U<O;U++)x(L[U],T,A,_,M)}function b(S){S.target.removeEventListener("dispose",b);for(let A in l){let _=l[A],M=S.target.uuid;M in _&&(_[M].dispose(),delete _[M])}}}var J8={[Xu]:za,[qu]:Zu,[Yu]:Ku,[go]:ju,[za]:Xu,[Zu]:qu,[Ku]:Yu,[ju]:go};function $8(r,e){function t(){let X=!1,Se=new rt,Ce=null,Be=new rt(0,0,0,0);return{setMask:function(_e){Ce!==_e&&!X&&(r.colorMask(_e,_e,_e,_e),Ce=_e)},setLocked:function(_e){X=_e},setClear:function(_e,ge,He,et,kt){kt===!0&&(_e*=et,ge*=et,He*=et),Se.set(_e,ge,He,et),Be.equals(Se)===!1&&(r.clearColor(_e,ge,He,et),Be.copy(Se))},reset:function(){X=!1,Ce=null,Be.set(-1,0,0,0)}}}function n(){let X=!1,Se=!1,Ce=null,Be=null,_e=null;return{setReversed:function(ge){if(Se!==ge){let He=e.get("EXT_clip_control");ge?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),Se=ge;let et=_e;_e=null,this.setClear(et)}},getReversed:function(){return Se},setTest:function(ge){ge?F(r.DEPTH_TEST):ne(r.DEPTH_TEST)},setMask:function(ge){Ce!==ge&&!X&&(r.depthMask(ge),Ce=ge)},setFunc:function(ge){if(Se&&(ge=J8[ge]),Be!==ge){switch(ge){case Xu:r.depthFunc(r.NEVER);break;case za:r.depthFunc(r.ALWAYS);break;case qu:r.depthFunc(r.LESS);break;case go:r.depthFunc(r.LEQUAL);break;case Yu:r.depthFunc(r.EQUAL);break;case ju:r.depthFunc(r.GEQUAL);break;case Zu:r.depthFunc(r.GREATER);break;case Ku:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Be=ge}},setLocked:function(ge){X=ge},setClear:function(ge){_e!==ge&&(Se&&(ge=1-ge),r.clearDepth(ge),_e=ge)},reset:function(){X=!1,Ce=null,Be=null,_e=null,Se=!1}}}function i(){let X=!1,Se=null,Ce=null,Be=null,_e=null,ge=null,He=null,et=null,kt=null;return{setTest:function(bt){X||(bt?F(r.STENCIL_TEST):ne(r.STENCIL_TEST))},setMask:function(bt){Se!==bt&&!X&&(r.stencilMask(bt),Se=bt)},setFunc:function(bt,qr,xr){(Ce!==bt||Be!==qr||_e!==xr)&&(r.stencilFunc(bt,qr,xr),Ce=bt,Be=qr,_e=xr)},setOp:function(bt,qr,xr){(ge!==bt||He!==qr||et!==xr)&&(r.stencilOp(bt,qr,xr),ge=bt,He=qr,et=xr)},setLocked:function(bt){X=bt},setClear:function(bt){kt!==bt&&(r.clearStencil(bt),kt=bt)},reset:function(){X=!1,Se=null,Ce=null,Be=null,_e=null,ge=null,He=null,et=null,kt=null}}}let s=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],v=null,g=!1,p=null,m=null,y=null,w=null,x=null,b=null,S=null,T=new Ge(0,0,0),A=0,_=!1,M=null,R=null,L=null,U=null,O=null,Y=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,K=0,H=r.getParameter(r.VERSION);H.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=K>=1):H.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=K>=2);let Q=null,V={},D=r.getParameter(r.SCISSOR_BOX),q=r.getParameter(r.VIEWPORT),$=new rt().fromArray(D),le=new rt().fromArray(q);function B(X,Se,Ce,Be){let _e=new Uint8Array(4),ge=r.createTexture();r.bindTexture(X,ge),r.texParameteri(X,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(X,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let He=0;He<Ce;He++)X===r.TEXTURE_3D||X===r.TEXTURE_2D_ARRAY?r.texImage3D(Se,0,r.RGBA,1,1,Be,0,r.RGBA,r.UNSIGNED_BYTE,_e):r.texImage2D(Se+He,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,_e);return ge}let G={};G[r.TEXTURE_2D]=B(r.TEXTURE_2D,r.TEXTURE_2D,1),G[r.TEXTURE_CUBE_MAP]=B(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[r.TEXTURE_2D_ARRAY]=B(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),G[r.TEXTURE_3D]=B(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),F(r.DEPTH_TEST),o.setFunc(go),re(!1),N(_d),F(r.CULL_FACE),Te(ss);function F(X){u[X]!==!0&&(r.enable(X),u[X]=!0)}function ne(X){u[X]!==!1&&(r.disable(X),u[X]=!1)}function ie(X,Se){return h[X]!==Se?(r.bindFramebuffer(X,Se),h[X]=Se,X===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=Se),X===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=Se),!0):!1}function fe(X,Se){let Ce=d,Be=!1;if(X){Ce=f.get(Se),Ce===void 0&&(Ce=[],f.set(Se,Ce));let _e=X.textures;if(Ce.length!==_e.length||Ce[0]!==r.COLOR_ATTACHMENT0){for(let ge=0,He=_e.length;ge<He;ge++)Ce[ge]=r.COLOR_ATTACHMENT0+ge;Ce.length=_e.length,Be=!0}}else Ce[0]!==r.BACK&&(Ce[0]=r.BACK,Be=!0);Be&&r.drawBuffers(Ce)}function Ee(X){return v!==X?(r.useProgram(X),v=X,!0):!1}let Me={[Ps]:r.FUNC_ADD,[s0]:r.FUNC_SUBTRACT,[o0]:r.FUNC_REVERSE_SUBTRACT};Me[a0]=r.MIN,Me[l0]=r.MAX;let P={[c0]:r.ZERO,[u0]:r.ONE,[h0]:r.SRC_COLOR,[Tu]:r.SRC_ALPHA,[v0]:r.SRC_ALPHA_SATURATE,[m0]:r.DST_COLOR,[d0]:r.DST_ALPHA,[f0]:r.ONE_MINUS_SRC_COLOR,[Au]:r.ONE_MINUS_SRC_ALPHA,[g0]:r.ONE_MINUS_DST_COLOR,[p0]:r.ONE_MINUS_DST_ALPHA,[_0]:r.CONSTANT_COLOR,[y0]:r.ONE_MINUS_CONSTANT_COLOR,[x0]:r.CONSTANT_ALPHA,[b0]:r.ONE_MINUS_CONSTANT_ALPHA};function Te(X,Se,Ce,Be,_e,ge,He,et,kt,bt){if(X===ss){g===!0&&(ne(r.BLEND),g=!1);return}if(g===!1&&(F(r.BLEND),g=!0),X!==r0){if(X!==p||bt!==_){if((m!==Ps||x!==Ps)&&(r.blendEquation(r.FUNC_ADD),m=Ps,x=Ps),bt)switch(X){case mo:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case cc:r.blendFunc(r.ONE,r.ONE);break;case xd:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case bd:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case mo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case cc:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case xd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}y=null,w=null,b=null,S=null,T.set(0,0,0),A=0,p=X,_=bt}return}_e=_e||Se,ge=ge||Ce,He=He||Be,(Se!==m||_e!==x)&&(r.blendEquationSeparate(Me[Se],Me[_e]),m=Se,x=_e),(Ce!==y||Be!==w||ge!==b||He!==S)&&(r.blendFuncSeparate(P[Ce],P[Be],P[ge],P[He]),y=Ce,w=Be,b=ge,S=He),(et.equals(T)===!1||kt!==A)&&(r.blendColor(et.r,et.g,et.b,kt),T.copy(et),A=kt),p=X,_=!1}function ce(X,Se){X.side===Nt?ne(r.CULL_FACE):F(r.CULL_FACE);let Ce=X.side===Qn;Se&&(Ce=!Ce),re(Ce),X.blending===mo&&X.transparent===!1?Te(ss):Te(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),s.setMask(X.colorWrite);let Be=X.stencilWrite;a.setTest(Be),Be&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),me(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?F(r.SAMPLE_ALPHA_TO_COVERAGE):ne(r.SAMPLE_ALPHA_TO_COVERAGE)}function re(X){M!==X&&(X?r.frontFace(r.CW):r.frontFace(r.CCW),M=X)}function N(X){X!==t0?(F(r.CULL_FACE),X!==R&&(X===_d?r.cullFace(r.BACK):X===n0?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ne(r.CULL_FACE),R=X}function de(X){X!==L&&(z&&r.lineWidth(X),L=X)}function me(X,Se,Ce){X?(F(r.POLYGON_OFFSET_FILL),(U!==Se||O!==Ce)&&(r.polygonOffset(Se,Ce),U=Se,O=Ce)):ne(r.POLYGON_OFFSET_FILL)}function ve(X){X?F(r.SCISSOR_TEST):ne(r.SCISSOR_TEST)}function be(X){X===void 0&&(X=r.TEXTURE0+Y-1),Q!==X&&(r.activeTexture(X),Q=X)}function Re(X,Se,Ce){Ce===void 0&&(Q===null?Ce=r.TEXTURE0+Y-1:Ce=Q);let Be=V[Ce];Be===void 0&&(Be={type:void 0,texture:void 0},V[Ce]=Be),(Be.type!==X||Be.texture!==Se)&&(Q!==Ce&&(r.activeTexture(Ce),Q=Ce),r.bindTexture(X,Se||G[X]),Be.type=X,Be.texture=Se)}function I(){let X=V[Q];X!==void 0&&X.type!==void 0&&(r.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function E(){try{r.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function j(){try{r.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function te(){try{r.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function pe(){try{r.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ae(){try{r.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ue(){try{r.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function we(){try{r.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Oe(){try{r.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ne(){try{r.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ye(){try{r.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ie(X){$.equals(X)===!1&&(r.scissor(X.x,X.y,X.z,X.w),$.copy(X))}function Ye(X){le.equals(X)===!1&&(r.viewport(X.x,X.y,X.z,X.w),le.copy(X))}function Ve(X,Se){let Ce=l.get(Se);Ce===void 0&&(Ce=new WeakMap,l.set(Se,Ce));let Be=Ce.get(X);Be===void 0&&(Be=r.getUniformBlockIndex(Se,X.name),Ce.set(X,Be))}function Pe(X,Se){let Be=l.get(Se).get(X);c.get(Se)!==Be&&(r.uniformBlockBinding(Se,Be,X.__bindingPointIndex),c.set(Se,Be))}function it(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),u={},Q=null,V={},h={},f=new WeakMap,d=[],v=null,g=!1,p=null,m=null,y=null,w=null,x=null,b=null,S=null,T=new Ge(0,0,0),A=0,_=!1,M=null,R=null,L=null,U=null,O=null,$.set(0,0,r.canvas.width,r.canvas.height),le.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:F,disable:ne,bindFramebuffer:ie,drawBuffers:fe,useProgram:Ee,setBlending:Te,setMaterial:ce,setFlipSided:re,setCullFace:N,setLineWidth:de,setPolygonOffset:me,setScissorTest:ve,activeTexture:be,bindTexture:Re,unbindTexture:I,compressedTexImage2D:E,compressedTexImage3D:j,texImage2D:Ne,texImage3D:ye,updateUBOMapping:Ve,uniformBlockBinding:Pe,texStorage2D:we,texStorage3D:Oe,texSubImage2D:te,texSubImage3D:pe,compressedTexSubImage2D:ae,compressedTexSubImage3D:Ue,scissor:Ie,viewport:Ye,reset:it}}function Q8(r,e,t,n,i,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new tt,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(I,E){return d?new OffscreenCanvas(I,E):Ca("canvas")}function g(I,E,j){let te=1,pe=Re(I);if((pe.width>j||pe.height>j)&&(te=j/Math.max(pe.width,pe.height)),te<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ae=Math.floor(te*pe.width),Ue=Math.floor(te*pe.height);h===void 0&&(h=v(ae,Ue));let we=E?v(ae,Ue):h;return we.width=ae,we.height=Ue,we.getContext("2d").drawImage(I,0,0,ae,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+ae+"x"+Ue+")."),we}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),I;return I}function p(I){return I.generateMipmaps}function m(I){r.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?r.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function w(I,E,j,te,pe=!1){if(I!==null){if(r[I]!==void 0)return r[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ae=E;if(E===r.RED&&(j===r.FLOAT&&(ae=r.R32F),j===r.HALF_FLOAT&&(ae=r.R16F),j===r.UNSIGNED_BYTE&&(ae=r.R8)),E===r.RED_INTEGER&&(j===r.UNSIGNED_BYTE&&(ae=r.R8UI),j===r.UNSIGNED_SHORT&&(ae=r.R16UI),j===r.UNSIGNED_INT&&(ae=r.R32UI),j===r.BYTE&&(ae=r.R8I),j===r.SHORT&&(ae=r.R16I),j===r.INT&&(ae=r.R32I)),E===r.RG&&(j===r.FLOAT&&(ae=r.RG32F),j===r.HALF_FLOAT&&(ae=r.RG16F),j===r.UNSIGNED_BYTE&&(ae=r.RG8)),E===r.RG_INTEGER&&(j===r.UNSIGNED_BYTE&&(ae=r.RG8UI),j===r.UNSIGNED_SHORT&&(ae=r.RG16UI),j===r.UNSIGNED_INT&&(ae=r.RG32UI),j===r.BYTE&&(ae=r.RG8I),j===r.SHORT&&(ae=r.RG16I),j===r.INT&&(ae=r.RG32I)),E===r.RGB_INTEGER&&(j===r.UNSIGNED_BYTE&&(ae=r.RGB8UI),j===r.UNSIGNED_SHORT&&(ae=r.RGB16UI),j===r.UNSIGNED_INT&&(ae=r.RGB32UI),j===r.BYTE&&(ae=r.RGB8I),j===r.SHORT&&(ae=r.RGB16I),j===r.INT&&(ae=r.RGB32I)),E===r.RGBA_INTEGER&&(j===r.UNSIGNED_BYTE&&(ae=r.RGBA8UI),j===r.UNSIGNED_SHORT&&(ae=r.RGBA16UI),j===r.UNSIGNED_INT&&(ae=r.RGBA32UI),j===r.BYTE&&(ae=r.RGBA8I),j===r.SHORT&&(ae=r.RGBA16I),j===r.INT&&(ae=r.RGBA32I)),E===r.RGB&&j===r.UNSIGNED_INT_5_9_9_9_REV&&(ae=r.RGB9_E5),E===r.RGBA){let Ue=pe?zl:ht.getTransfer(te);j===r.FLOAT&&(ae=r.RGBA32F),j===r.HALF_FLOAT&&(ae=r.RGBA16F),j===r.UNSIGNED_BYTE&&(ae=Ue===St?r.SRGB8_ALPHA8:r.RGBA8),j===r.UNSIGNED_SHORT_4_4_4_4&&(ae=r.RGBA4),j===r.UNSIGNED_SHORT_5_5_5_1&&(ae=r.RGB5_A1)}return(ae===r.R16F||ae===r.R32F||ae===r.RG16F||ae===r.RG32F||ae===r.RGBA16F||ae===r.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function x(I,E){let j;return I?E===null||E===Gi||E===Wa?j=r.DEPTH24_STENCIL8:E===Wi?j=r.DEPTH32F_STENCIL8:E===Ha&&(j=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Gi||E===Wa?j=r.DEPTH_COMPONENT24:E===Wi?j=r.DEPTH_COMPONENT32F:E===Ha&&(j=r.DEPTH_COMPONENT16),j}function b(I,E){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==Rn&&I.minFilter!==sn?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function S(I){let E=I.target;E.removeEventListener("dispose",S),A(E),E.isVideoTexture&&u.delete(E)}function T(I){let E=I.target;E.removeEventListener("dispose",T),M(E)}function A(I){let E=n.get(I);if(E.__webglInit===void 0)return;let j=I.source,te=f.get(j);if(te){let pe=te[E.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&_(I),Object.keys(te).length===0&&f.delete(j)}n.remove(I)}function _(I){let E=n.get(I);r.deleteTexture(E.__webglTexture);let j=I.source,te=f.get(j);delete te[E.__cacheKey],o.memory.textures--}function M(I){let E=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(E.__webglFramebuffer[te]))for(let pe=0;pe<E.__webglFramebuffer[te].length;pe++)r.deleteFramebuffer(E.__webglFramebuffer[te][pe]);else r.deleteFramebuffer(E.__webglFramebuffer[te]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[te])}else{if(Array.isArray(E.__webglFramebuffer))for(let te=0;te<E.__webglFramebuffer.length;te++)r.deleteFramebuffer(E.__webglFramebuffer[te]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let te=0;te<E.__webglColorRenderbuffer.length;te++)E.__webglColorRenderbuffer[te]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[te]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let j=I.textures;for(let te=0,pe=j.length;te<pe;te++){let ae=n.get(j[te]);ae.__webglTexture&&(r.deleteTexture(ae.__webglTexture),o.memory.textures--),n.remove(j[te])}n.remove(I)}let R=0;function L(){R=0}function U(){let I=R;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),R+=1,I}function O(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function Y(I,E){let j=n.get(I);if(I.isVideoTexture&&ve(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&j.__version!==I.version){let te=I.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(j,I,E);return}}else I.isExternalTexture&&(j.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,j.__webglTexture,r.TEXTURE0+E)}function z(I,E){let j=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&j.__version!==I.version){G(j,I,E);return}t.bindTexture(r.TEXTURE_2D_ARRAY,j.__webglTexture,r.TEXTURE0+E)}function K(I,E){let j=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&j.__version!==I.version){G(j,I,E);return}t.bindTexture(r.TEXTURE_3D,j.__webglTexture,r.TEXTURE0+E)}function H(I,E){let j=n.get(I);if(I.version>0&&j.__version!==I.version){F(j,I,E);return}t.bindTexture(r.TEXTURE_CUBE_MAP,j.__webglTexture,r.TEXTURE0+E)}let Q={[wr]:r.REPEAT,[br]:r.CLAMP_TO_EDGE,[Ea]:r.MIRRORED_REPEAT},V={[Rn]:r.NEAREST,[Qu]:r.NEAREST_MIPMAP_NEAREST,[Co]:r.NEAREST_MIPMAP_LINEAR,[sn]:r.LINEAR,[Va]:r.LINEAR_MIPMAP_NEAREST,[Ci]:r.LINEAR_MIPMAP_LINEAR},D={[O0]:r.NEVER,[W0]:r.ALWAYS,[B0]:r.LESS,[Ld]:r.LEQUAL,[z0]:r.EQUAL,[G0]:r.GEQUAL,[V0]:r.GREATER,[H0]:r.NOTEQUAL};function q(I,E){if(E.type===Wi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===sn||E.magFilter===Va||E.magFilter===Co||E.magFilter===Ci||E.minFilter===sn||E.minFilter===Va||E.minFilter===Co||E.minFilter===Ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(I,r.TEXTURE_WRAP_S,Q[E.wrapS]),r.texParameteri(I,r.TEXTURE_WRAP_T,Q[E.wrapT]),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,Q[E.wrapR]),r.texParameteri(I,r.TEXTURE_MAG_FILTER,V[E.magFilter]),r.texParameteri(I,r.TEXTURE_MIN_FILTER,V[E.minFilter]),E.compareFunction&&(r.texParameteri(I,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(I,r.TEXTURE_COMPARE_FUNC,D[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Rn||E.minFilter!==Co&&E.minFilter!==Ci||E.type===Wi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");r.texParameterf(I,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function $(I,E){let j=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",S));let te=E.source,pe=f.get(te);pe===void 0&&(pe={},f.set(te,pe));let ae=O(E);if(ae!==I.__cacheKey){pe[ae]===void 0&&(pe[ae]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,j=!0),pe[ae].usedTimes++;let Ue=pe[I.__cacheKey];Ue!==void 0&&(pe[I.__cacheKey].usedTimes--,Ue.usedTimes===0&&_(E)),I.__cacheKey=ae,I.__webglTexture=pe[ae].texture}return j}function le(I,E,j){return Math.floor(Math.floor(I/j)/E)}function B(I,E,j,te){let ae=I.updateRanges;if(ae.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,E.width,E.height,j,te,E.data);else{ae.sort((ye,Ie)=>ye.start-Ie.start);let Ue=0;for(let ye=1;ye<ae.length;ye++){let Ie=ae[Ue],Ye=ae[ye],Ve=Ie.start+Ie.count,Pe=le(Ye.start,E.width,4),it=le(Ie.start,E.width,4);Ye.start<=Ve+1&&Pe===it&&le(Ye.start+Ye.count-1,E.width,4)===Pe?Ie.count=Math.max(Ie.count,Ye.start+Ye.count-Ie.start):(++Ue,ae[Ue]=Ye)}ae.length=Ue+1;let we=r.getParameter(r.UNPACK_ROW_LENGTH),Oe=r.getParameter(r.UNPACK_SKIP_PIXELS),Ne=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,E.width);for(let ye=0,Ie=ae.length;ye<Ie;ye++){let Ye=ae[ye],Ve=Math.floor(Ye.start/4),Pe=Math.ceil(Ye.count/4),it=Ve%E.width,X=Math.floor(Ve/E.width),Se=Pe,Ce=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,it),r.pixelStorei(r.UNPACK_SKIP_ROWS,X),t.texSubImage2D(r.TEXTURE_2D,0,it,X,Se,Ce,j,te,E.data)}I.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,we),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Oe),r.pixelStorei(r.UNPACK_SKIP_ROWS,Ne)}}function G(I,E,j){let te=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(te=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(te=r.TEXTURE_3D);let pe=$(I,E),ae=E.source;t.bindTexture(te,I.__webglTexture,r.TEXTURE0+j);let Ue=n.get(ae);if(ae.version!==Ue.__version||pe===!0){t.activeTexture(r.TEXTURE0+j);let we=ht.getPrimaries(ht.workingColorSpace),Oe=E.colorSpace===as?null:ht.getPrimaries(E.colorSpace),Ne=E.colorSpace===as||we===Oe?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let ye=g(E.image,!1,i.maxTextureSize);ye=be(E,ye);let Ie=s.convert(E.format,E.colorSpace),Ye=s.convert(E.type),Ve=w(E.internalFormat,Ie,Ye,E.colorSpace,E.isVideoTexture);q(te,E);let Pe,it=E.mipmaps,X=E.isVideoTexture!==!0,Se=Ue.__version===void 0||pe===!0,Ce=ae.dataReady,Be=b(E,ye);if(E.isDepthTexture)Ve=x(E.format===Xa,E.type),Se&&(X?t.texStorage2D(r.TEXTURE_2D,1,Ve,ye.width,ye.height):t.texImage2D(r.TEXTURE_2D,0,Ve,ye.width,ye.height,0,Ie,Ye,null));else if(E.isDataTexture)if(it.length>0){X&&Se&&t.texStorage2D(r.TEXTURE_2D,Be,Ve,it[0].width,it[0].height);for(let _e=0,ge=it.length;_e<ge;_e++)Pe=it[_e],X?Ce&&t.texSubImage2D(r.TEXTURE_2D,_e,0,0,Pe.width,Pe.height,Ie,Ye,Pe.data):t.texImage2D(r.TEXTURE_2D,_e,Ve,Pe.width,Pe.height,0,Ie,Ye,Pe.data);E.generateMipmaps=!1}else X?(Se&&t.texStorage2D(r.TEXTURE_2D,Be,Ve,ye.width,ye.height),Ce&&B(E,ye,Ie,Ye)):t.texImage2D(r.TEXTURE_2D,0,Ve,ye.width,ye.height,0,Ie,Ye,ye.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){X&&Se&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Be,Ve,it[0].width,it[0].height,ye.depth);for(let _e=0,ge=it.length;_e<ge;_e++)if(Pe=it[_e],E.format!==Dn)if(Ie!==null)if(X){if(Ce)if(E.layerUpdates.size>0){let He=Od(Pe.width,Pe.height,E.format,E.type);for(let et of E.layerUpdates){let kt=Pe.data.subarray(et*He/Pe.data.BYTES_PER_ELEMENT,(et+1)*He/Pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,_e,0,0,et,Pe.width,Pe.height,1,Ie,kt)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,_e,0,0,0,Pe.width,Pe.height,ye.depth,Ie,Pe.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,_e,Ve,Pe.width,Pe.height,ye.depth,0,Pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Ce&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,_e,0,0,0,Pe.width,Pe.height,ye.depth,Ie,Ye,Pe.data):t.texImage3D(r.TEXTURE_2D_ARRAY,_e,Ve,Pe.width,Pe.height,ye.depth,0,Ie,Ye,Pe.data)}else{X&&Se&&t.texStorage2D(r.TEXTURE_2D,Be,Ve,it[0].width,it[0].height);for(let _e=0,ge=it.length;_e<ge;_e++)Pe=it[_e],E.format!==Dn?Ie!==null?X?Ce&&t.compressedTexSubImage2D(r.TEXTURE_2D,_e,0,0,Pe.width,Pe.height,Ie,Pe.data):t.compressedTexImage2D(r.TEXTURE_2D,_e,Ve,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Ce&&t.texSubImage2D(r.TEXTURE_2D,_e,0,0,Pe.width,Pe.height,Ie,Ye,Pe.data):t.texImage2D(r.TEXTURE_2D,_e,Ve,Pe.width,Pe.height,0,Ie,Ye,Pe.data)}else if(E.isDataArrayTexture)if(X){if(Se&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Be,Ve,ye.width,ye.height,ye.depth),Ce)if(E.layerUpdates.size>0){let _e=Od(ye.width,ye.height,E.format,E.type);for(let ge of E.layerUpdates){let He=ye.data.subarray(ge*_e/ye.data.BYTES_PER_ELEMENT,(ge+1)*_e/ye.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ge,ye.width,ye.height,1,Ie,Ye,He)}E.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,Ie,Ye,ye.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Ve,ye.width,ye.height,ye.depth,0,Ie,Ye,ye.data);else if(E.isData3DTexture)X?(Se&&t.texStorage3D(r.TEXTURE_3D,Be,Ve,ye.width,ye.height,ye.depth),Ce&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,Ie,Ye,ye.data)):t.texImage3D(r.TEXTURE_3D,0,Ve,ye.width,ye.height,ye.depth,0,Ie,Ye,ye.data);else if(E.isFramebufferTexture){if(Se)if(X)t.texStorage2D(r.TEXTURE_2D,Be,Ve,ye.width,ye.height);else{let _e=ye.width,ge=ye.height;for(let He=0;He<Be;He++)t.texImage2D(r.TEXTURE_2D,He,Ve,_e,ge,0,Ie,Ye,null),_e>>=1,ge>>=1}}else if(it.length>0){if(X&&Se){let _e=Re(it[0]);t.texStorage2D(r.TEXTURE_2D,Be,Ve,_e.width,_e.height)}for(let _e=0,ge=it.length;_e<ge;_e++)Pe=it[_e],X?Ce&&t.texSubImage2D(r.TEXTURE_2D,_e,0,0,Ie,Ye,Pe):t.texImage2D(r.TEXTURE_2D,_e,Ve,Ie,Ye,Pe);E.generateMipmaps=!1}else if(X){if(Se){let _e=Re(ye);t.texStorage2D(r.TEXTURE_2D,Be,Ve,_e.width,_e.height)}Ce&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ie,Ye,ye)}else t.texImage2D(r.TEXTURE_2D,0,Ve,Ie,Ye,ye);p(E)&&m(te),Ue.__version=ae.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function F(I,E,j){if(E.image.length!==6)return;let te=$(I,E),pe=E.source;t.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+j);let ae=n.get(pe);if(pe.version!==ae.__version||te===!0){t.activeTexture(r.TEXTURE0+j);let Ue=ht.getPrimaries(ht.workingColorSpace),we=E.colorSpace===as?null:ht.getPrimaries(E.colorSpace),Oe=E.colorSpace===as||Ue===we?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let Ne=E.isCompressedTexture||E.image[0].isCompressedTexture,ye=E.image[0]&&E.image[0].isDataTexture,Ie=[];for(let ge=0;ge<6;ge++)!Ne&&!ye?Ie[ge]=g(E.image[ge],!0,i.maxCubemapSize):Ie[ge]=ye?E.image[ge].image:E.image[ge],Ie[ge]=be(E,Ie[ge]);let Ye=Ie[0],Ve=s.convert(E.format,E.colorSpace),Pe=s.convert(E.type),it=w(E.internalFormat,Ve,Pe,E.colorSpace),X=E.isVideoTexture!==!0,Se=ae.__version===void 0||te===!0,Ce=pe.dataReady,Be=b(E,Ye);q(r.TEXTURE_CUBE_MAP,E);let _e;if(Ne){X&&Se&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Be,it,Ye.width,Ye.height);for(let ge=0;ge<6;ge++){_e=Ie[ge].mipmaps;for(let He=0;He<_e.length;He++){let et=_e[He];E.format!==Dn?Ve!==null?X?Ce&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,He,0,0,et.width,et.height,Ve,et.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,He,it,et.width,et.height,0,et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,He,0,0,et.width,et.height,Ve,Pe,et.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,He,it,et.width,et.height,0,Ve,Pe,et.data)}}}else{if(_e=E.mipmaps,X&&Se){_e.length>0&&Be++;let ge=Re(Ie[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Be,it,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(ye){X?Ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Ie[ge].width,Ie[ge].height,Ve,Pe,Ie[ge].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,it,Ie[ge].width,Ie[ge].height,0,Ve,Pe,Ie[ge].data);for(let He=0;He<_e.length;He++){let kt=_e[He].image[ge].image;X?Ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,He+1,0,0,kt.width,kt.height,Ve,Pe,kt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,He+1,it,kt.width,kt.height,0,Ve,Pe,kt.data)}}else{X?Ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Ve,Pe,Ie[ge]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,it,Ve,Pe,Ie[ge]);for(let He=0;He<_e.length;He++){let et=_e[He];X?Ce&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,He+1,0,0,Ve,Pe,et.image[ge]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ge,He+1,it,Ve,Pe,et.image[ge])}}}p(E)&&m(r.TEXTURE_CUBE_MAP),ae.__version=pe.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function ne(I,E,j,te,pe,ae){let Ue=s.convert(j.format,j.colorSpace),we=s.convert(j.type),Oe=w(j.internalFormat,Ue,we,j.colorSpace),Ne=n.get(E),ye=n.get(j);if(ye.__renderTarget=E,!Ne.__hasExternalTextures){let Ie=Math.max(1,E.width>>ae),Ye=Math.max(1,E.height>>ae);pe===r.TEXTURE_3D||pe===r.TEXTURE_2D_ARRAY?t.texImage3D(pe,ae,Oe,Ie,Ye,E.depth,0,Ue,we,null):t.texImage2D(pe,ae,Oe,Ie,Ye,0,Ue,we,null)}t.bindFramebuffer(r.FRAMEBUFFER,I),me(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,te,pe,ye.__webglTexture,0,de(E)):(pe===r.TEXTURE_2D||pe>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,te,pe,ye.__webglTexture,ae),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ie(I,E,j){if(r.bindRenderbuffer(r.RENDERBUFFER,I),E.depthBuffer){let te=E.depthTexture,pe=te&&te.isDepthTexture?te.type:null,ae=x(E.stencilBuffer,pe),Ue=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,we=de(E);me(E)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,we,ae,E.width,E.height):j?r.renderbufferStorageMultisample(r.RENDERBUFFER,we,ae,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,ae,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ue,r.RENDERBUFFER,I)}else{let te=E.textures;for(let pe=0;pe<te.length;pe++){let ae=te[pe],Ue=s.convert(ae.format,ae.colorSpace),we=s.convert(ae.type),Oe=w(ae.internalFormat,Ue,we,ae.colorSpace),Ne=de(E);j&&me(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ne,Oe,E.width,E.height):me(E)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ne,Oe,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,Oe,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function fe(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=n.get(E.depthTexture);te.__renderTarget=E,(!te.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),Y(E.depthTexture,0);let pe=te.__webglTexture,ae=de(E);if(E.depthTexture.format===Ra)me(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,pe,0,ae):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,pe,0);else if(E.depthTexture.format===Xa)me(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,pe,0,ae):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function Ee(I){let E=n.get(I),j=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let te=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),te){let pe=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,te.removeEventListener("dispose",pe)};te.addEventListener("dispose",pe),E.__depthDisposeCallback=pe}E.__boundDepthTexture=te}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");let te=I.texture.mipmaps;te&&te.length>0?fe(E.__webglFramebuffer[0],I):fe(E.__webglFramebuffer,I)}else if(j){E.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[te]),E.__webglDepthbuffer[te]===void 0)E.__webglDepthbuffer[te]=r.createRenderbuffer(),ie(E.__webglDepthbuffer[te],I,!1);else{let pe=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ae=E.__webglDepthbuffer[te];r.bindRenderbuffer(r.RENDERBUFFER,ae),r.framebufferRenderbuffer(r.FRAMEBUFFER,pe,r.RENDERBUFFER,ae)}}else{let te=I.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),ie(E.__webglDepthbuffer,I,!1);else{let pe=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ae=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ae),r.framebufferRenderbuffer(r.FRAMEBUFFER,pe,r.RENDERBUFFER,ae)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Me(I,E,j){let te=n.get(I);E!==void 0&&ne(te.__webglFramebuffer,I,I.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),j!==void 0&&Ee(I)}function P(I){let E=I.texture,j=n.get(I),te=n.get(E);I.addEventListener("dispose",T);let pe=I.textures,ae=I.isWebGLCubeRenderTarget===!0,Ue=pe.length>1;if(Ue||(te.__webglTexture===void 0&&(te.__webglTexture=r.createTexture()),te.__version=E.version,o.memory.textures++),ae){j.__webglFramebuffer=[];for(let we=0;we<6;we++)if(E.mipmaps&&E.mipmaps.length>0){j.__webglFramebuffer[we]=[];for(let Oe=0;Oe<E.mipmaps.length;Oe++)j.__webglFramebuffer[we][Oe]=r.createFramebuffer()}else j.__webglFramebuffer[we]=r.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){j.__webglFramebuffer=[];for(let we=0;we<E.mipmaps.length;we++)j.__webglFramebuffer[we]=r.createFramebuffer()}else j.__webglFramebuffer=r.createFramebuffer();if(Ue)for(let we=0,Oe=pe.length;we<Oe;we++){let Ne=n.get(pe[we]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=r.createTexture(),o.memory.textures++)}if(I.samples>0&&me(I)===!1){j.__webglMultisampledFramebuffer=r.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let we=0;we<pe.length;we++){let Oe=pe[we];j.__webglColorRenderbuffer[we]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,j.__webglColorRenderbuffer[we]);let Ne=s.convert(Oe.format,Oe.colorSpace),ye=s.convert(Oe.type),Ie=w(Oe.internalFormat,Ne,ye,Oe.colorSpace,I.isXRRenderTarget===!0),Ye=de(I);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ye,Ie,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+we,r.RENDERBUFFER,j.__webglColorRenderbuffer[we])}r.bindRenderbuffer(r.RENDERBUFFER,null),I.depthBuffer&&(j.__webglDepthRenderbuffer=r.createRenderbuffer(),ie(j.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ae){t.bindTexture(r.TEXTURE_CUBE_MAP,te.__webglTexture),q(r.TEXTURE_CUBE_MAP,E);for(let we=0;we<6;we++)if(E.mipmaps&&E.mipmaps.length>0)for(let Oe=0;Oe<E.mipmaps.length;Oe++)ne(j.__webglFramebuffer[we][Oe],I,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+we,Oe);else ne(j.__webglFramebuffer[we],I,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);p(E)&&m(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let we=0,Oe=pe.length;we<Oe;we++){let Ne=pe[we],ye=n.get(Ne),Ie=r.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ie=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Ie,ye.__webglTexture),q(Ie,Ne),ne(j.__webglFramebuffer,I,Ne,r.COLOR_ATTACHMENT0+we,Ie,0),p(Ne)&&m(Ie)}t.unbindTexture()}else{let we=r.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(we=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(we,te.__webglTexture),q(we,E),E.mipmaps&&E.mipmaps.length>0)for(let Oe=0;Oe<E.mipmaps.length;Oe++)ne(j.__webglFramebuffer[Oe],I,E,r.COLOR_ATTACHMENT0,we,Oe);else ne(j.__webglFramebuffer,I,E,r.COLOR_ATTACHMENT0,we,0);p(E)&&m(we),t.unbindTexture()}I.depthBuffer&&Ee(I)}function Te(I){let E=I.textures;for(let j=0,te=E.length;j<te;j++){let pe=E[j];if(p(pe)){let ae=y(I),Ue=n.get(pe).__webglTexture;t.bindTexture(ae,Ue),m(ae),t.unbindTexture()}}}let ce=[],re=[];function N(I){if(I.samples>0){if(me(I)===!1){let E=I.textures,j=I.width,te=I.height,pe=r.COLOR_BUFFER_BIT,ae=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ue=n.get(I),we=E.length>1;if(we)for(let Ne=0;Ne<E.length;Ne++)t.bindFramebuffer(r.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ne,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Ue.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ne,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);let Oe=I.texture.mipmaps;Oe&&Oe.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Ne=0;Ne<E.length;Ne++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(pe|=r.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(pe|=r.STENCIL_BUFFER_BIT)),we){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ne]);let ye=n.get(E[Ne]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ye,0)}r.blitFramebuffer(0,0,j,te,0,0,j,te,pe,r.NEAREST),c===!0&&(ce.length=0,re.length=0,ce.push(r.COLOR_ATTACHMENT0+Ne),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ce.push(ae),re.push(ae),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,re)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),we)for(let Ne=0;Ne<E.length;Ne++){t.bindFramebuffer(r.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ne,r.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ne]);let ye=n.get(E[Ne]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Ue.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ne,r.TEXTURE_2D,ye,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let E=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function de(I){return Math.min(i.maxSamples,I.samples)}function me(I){let E=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ve(I){let E=o.render.frame;u.get(I)!==E&&(u.set(I,E),I.update())}function be(I,E){let j=I.colorSpace,te=I.format,pe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||j!==Cn&&j!==as&&(ht.getTransfer(j)===St?(te!==Dn||pe!==dr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),E}function Re(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=L,this.setTexture2D=Y,this.setTexture2DArray=z,this.setTexture3D=K,this.setTextureCube=H,this.rebindTextures=Me,this.setupRenderTarget=P,this.updateRenderTargetMipmap=Te,this.updateMultisampleRenderTarget=N,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=me}function eM(r,e){function t(n,i=as){let s,o=ht.getTransfer(i);if(n===dr)return r.UNSIGNED_BYTE;if(n===th)return r.UNSIGNED_SHORT_4_4_4_4;if(n===nh)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Ad)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Sd)return r.BYTE;if(n===Td)return r.SHORT;if(n===Ha)return r.UNSIGNED_SHORT;if(n===eh)return r.INT;if(n===Gi)return r.UNSIGNED_INT;if(n===Wi)return r.FLOAT;if(n===Ga)return r.HALF_FLOAT;if(n===Ed)return r.ALPHA;if(n===Rd)return r.RGB;if(n===Dn)return r.RGBA;if(n===Ra)return r.DEPTH_COMPONENT;if(n===Xa)return r.DEPTH_STENCIL;if(n===ih)return r.RED;if(n===rh)return r.RED_INTEGER;if(n===fc)return r.RG;if(n===sh)return r.RG_INTEGER;if(n===oh)return r.RGBA_INTEGER;if(n===dc||n===pc||n===mc||n===gc)if(o===St)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===dc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===dc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ah||n===lh||n===ch||n===uh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ah)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===lh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ch)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hh||n===fh||n===dh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===hh||n===fh)return o===St?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===dh)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ph||n===mh||n===gh||n===vh||n===_h||n===yh||n===xh||n===bh||n===Mh||n===wh||n===Sh||n===Th||n===Ah||n===Eh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ph)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mh)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gh)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vh)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_h)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yh)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xh)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bh)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mh)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wh)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sh)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Th)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ah)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Eh)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vc||n===Rh||n===Ch)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===vc)return o===St?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ch)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cd||n===Ph||n===Ih||n===Lh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===vc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ph)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ih)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Wa?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var Oh=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}},tM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nM=`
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

}`,Jd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Oh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new It({vertexShader:tM,fragmentShader:nM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$d=class extends Sr{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,v=null,g=new Jd,p={},m=t.getContextAttributes(),y=null,w=null,x=[],b=[],S=new tt,T=null,A=new un;A.viewport=new rt;let _=new un;_.viewport=new rt;let M=[A,_],R=new Hu,L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let G=x[B];return G===void 0&&(G=new La,x[B]=G),G.getTargetRaySpace()},this.getControllerGrip=function(B){let G=x[B];return G===void 0&&(G=new La,x[B]=G),G.getGripSpace()},this.getHand=function(B){let G=x[B];return G===void 0&&(G=new La,x[B]=G),G.getHandSpace()};function O(B){let G=b.indexOf(B.inputSource);if(G===-1)return;let F=x[G];F!==void 0&&(F.update(B.inputSource,B.frame,l||o),F.dispatchEvent({type:B.type,data:B.inputSource}))}function Y(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",z);for(let B=0;B<x.length;B++){let G=b[B];G!==null&&(b[B]=null,x[B].disconnect(G))}L=null,U=null,g.reset();for(let B in p)delete p[B];e.setRenderTarget(y),d=null,f=null,h=null,i=null,w=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){s=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return v},this.getSession=function(){return i},this.setSession=async function(B){if(i=B,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",z),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(S),typeof XRWebGLBinding<"u"&&(h=new XRWebGLBinding(i,t)),h!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let F=null,ne=null,ie=null;m.depth&&(ie=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,F=m.stencil?Xa:Ra,ne=m.stencil?Wa:Gi);let fe={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:s};f=h.createProjectionLayer(fe),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new Pn(f.textureWidth,f.textureHeight,{format:Dn,type:dr,depthTexture:new es(f.textureWidth,f.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let F={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,F),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Pn(d.framebufferWidth,d.framebufferHeight,{format:Dn,type:dr,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),le.setContext(i),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(B){for(let G=0;G<B.removed.length;G++){let F=B.removed[G],ne=b.indexOf(F);ne>=0&&(b[ne]=null,x[ne].disconnect(F))}for(let G=0;G<B.added.length;G++){let F=B.added[G],ne=b.indexOf(F);if(ne===-1){for(let fe=0;fe<x.length;fe++)if(fe>=b.length){b.push(F),ne=fe;break}else if(b[fe]===null){b[fe]=F,ne=fe;break}if(ne===-1)break}let ie=x[ne];ie&&ie.connect(F)}}let K=new k,H=new k;function Q(B,G,F){K.setFromMatrixPosition(G.matrixWorld),H.setFromMatrixPosition(F.matrixWorld);let ne=K.distanceTo(H),ie=G.projectionMatrix.elements,fe=F.projectionMatrix.elements,Ee=ie[14]/(ie[10]-1),Me=ie[14]/(ie[10]+1),P=(ie[9]+1)/ie[5],Te=(ie[9]-1)/ie[5],ce=(ie[8]-1)/ie[0],re=(fe[8]+1)/fe[0],N=Ee*ce,de=Ee*re,me=ne/(-ce+re),ve=me*-ce;if(G.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(ve),B.translateZ(me),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),ie[10]===-1)B.projectionMatrix.copy(G.projectionMatrix),B.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let be=Ee+me,Re=Me+me,I=N-ve,E=de+(ne-ve),j=P*Me/Re*be,te=Te*Me/Re*be;B.projectionMatrix.makePerspective(I,E,j,te,be,Re),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function V(B,G){G===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(G.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(i===null)return;let G=B.near,F=B.far;g.texture!==null&&(g.depthNear>0&&(G=g.depthNear),g.depthFar>0&&(F=g.depthFar)),R.near=_.near=A.near=G,R.far=_.far=A.far=F,(L!==R.near||U!==R.far)&&(i.updateRenderState({depthNear:R.near,depthFar:R.far}),L=R.near,U=R.far),R.layers.mask=B.layers.mask|6,A.layers.mask=R.layers.mask&3,_.layers.mask=R.layers.mask&5;let ne=B.parent,ie=R.cameras;V(R,ne);for(let fe=0;fe<ie.length;fe++)V(ie[fe],ne);ie.length===2?Q(R,A,_):R.projectionMatrix.copy(A.projectionMatrix),D(B,R,ne)};function D(B,G,F){F===null?B.matrix.copy(G.matrixWorld):(B.matrix.copy(F.matrixWorld),B.matrix.invert(),B.matrix.multiply(G.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(G.projectionMatrix),B.projectionMatrixInverse.copy(G.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=yo*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(B){c=B,f!==null&&(f.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(B){return p[B]};let q=null;function $(B,G){if(u=G.getViewerPose(l||o),v=G,u!==null){let F=u.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let ne=!1;F.length!==R.cameras.length&&(R.cameras.length=0,ne=!0);for(let Me=0;Me<F.length;Me++){let P=F[Me],Te=null;if(d!==null)Te=d.getViewport(P);else{let re=h.getViewSubImage(f,P);Te=re.viewport,Me===0&&(e.setRenderTargetTextures(w,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(w))}let ce=M[Me];ce===void 0&&(ce=new un,ce.layers.enable(Me),ce.viewport=new rt,M[Me]=ce),ce.matrix.fromArray(P.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(P.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(Te.x,Te.y,Te.width,Te.height),Me===0&&(R.matrix.copy(ce.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ne===!0&&R.cameras.push(ce)}let ie=i.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&h){let Me=h.getDepthInformation(F[0]);Me&&Me.isValid&&Me.texture&&g.init(Me,i.renderState)}if(ie&&ie.includes("camera-access")&&(e.state.unbindTexture(),h))for(let Me=0;Me<F.length;Me++){let P=F[Me].camera;if(P){let Te=p[P];Te||(Te=new Oh,p[P]=Te);let ce=h.getCameraImage(P);Te.sourceTexture=ce}}}for(let F=0;F<x.length;F++){let ne=b[F],ie=x[F];ne!==null&&ie!==void 0&&ie.update(ne,G,l||o)}q&&q(B,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),v=null}let le=new x2;le.setAnimationLoop($),this.setAnimationLoop=function(B){q=B},this.dispose=function(){}}},Lo=new Ln,iM=new ke;function rM(r,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Ud(r)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,y,w,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,x)):m.isMeshMatcapMaterial?(s(p,m),v(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),g(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,y,w):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Qn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Qn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=e.get(m),w=y.envMap,x=y.envMapRotation;w&&(p.envMap.value=w,Lo.copy(x),Lo.x*=-1,Lo.y*=-1,Lo.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Lo.y*=-1,Lo.z*=-1),p.envMapRotation.value.setFromMatrix4(iM.makeRotationFromEuler(Lo)),p.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,y,w){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=w*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Qn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){let y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function sM(r,e,t,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,w){let x=w.program;n.uniformBlockBinding(y,x)}function l(y,w){let x=i[y.id];x===void 0&&(v(y),x=u(y),i[y.id]=x,y.addEventListener("dispose",p));let b=w.program;n.updateUBOMapping(y,b);let S=e.render.frame;s[y.id]!==S&&(f(y),s[y.id]=S)}function u(y){let w=h();y.__bindingPointIndex=w;let x=r.createBuffer(),b=y.__size,S=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,x),r.bufferData(r.UNIFORM_BUFFER,b,S),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,w,x),x}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let w=i[y.id],x=y.uniforms,b=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,w);for(let S=0,T=x.length;S<T;S++){let A=Array.isArray(x[S])?x[S]:[x[S]];for(let _=0,M=A.length;_<M;_++){let R=A[_];if(d(R,S,_,b)===!0){let L=R.__offset,U=Array.isArray(R.value)?R.value:[R.value],O=0;for(let Y=0;Y<U.length;Y++){let z=U[Y],K=g(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,r.bufferSubData(r.UNIFORM_BUFFER,L+O,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):(z.toArray(R.__data,O),O+=K.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,L,R.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(y,w,x,b){let S=y.value,T=w+"_"+x;if(b[T]===void 0)return typeof S=="number"||typeof S=="boolean"?b[T]=S:b[T]=S.clone(),!0;{let A=b[T];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return b[T]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function v(y){let w=y.uniforms,x=0,b=16;for(let T=0,A=w.length;T<A;T++){let _=Array.isArray(w[T])?w[T]:[w[T]];for(let M=0,R=_.length;M<R;M++){let L=_[M],U=Array.isArray(L.value)?L.value:[L.value];for(let O=0,Y=U.length;O<Y;O++){let z=U[O],K=g(z),H=x%b,Q=H%K.boundary,V=H+Q;x+=Q,V!==0&&b-V<K.storage&&(x+=b-V),L.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=K.storage}}}let S=x%b;return S>0&&(x+=b-S),y.__size=x,y.__cache={},this}function g(y){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=48,w.storage=48):y.isMatrix4?(w.boundary=64,w.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),w}function p(y){let w=y.target;w.removeEventListener("dispose",p);let x=o.indexOf(w.__bindingPointIndex);o.splice(x,1),r.deleteBuffer(i[w.id]),delete i[w.id],delete s[w.id]}function m(){for(let y in i)r.deleteBuffer(i[y]);o=[],i={},s={}}return{bind:c,update:l,dispose:m}}var Bh=class{constructor(e={}){let{canvas:t=X0(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let v=new Uint32Array(4),g=new Int32Array(4),p=null,m=null,y=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=os,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,b=!1;this._outputColorSpace=rn;let S=0,T=0,A=null,_=-1,M=null,R=new rt,L=new rt,U=null,O=new Ge(0),Y=0,z=t.width,K=t.height,H=1,Q=null,V=null,D=new rt(0,0,z,K),q=new rt(0,0,z,K),$=!1,le=new Ds,B=!1,G=!1,F=new ke,ne=new k,ie=new rt,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function Me(){return A===null?H:1}let P=n;function Te(C,Z){return t.getContext(C,Z)}try{let C={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"179"}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",_e,!1),P===null){let Z="webgl2";if(P=Te(Z,C),P===null)throw Te(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ce,re,N,de,me,ve,be,Re,I,E,j,te,pe,ae,Ue,we,Oe,Ne,ye,Ie,Ye,Ve,Pe,it;function X(){ce=new wb(P),ce.init(),Ve=new eM(P,ce),re=new gb(P,ce,e,Ve),N=new $8(P,ce),re.reversedDepthBuffer&&f&&N.buffers.depth.setReversed(!0),de=new Ab(P),me=new B8,ve=new Q8(P,ce,N,me,re,Ve,de),be=new _b(x),Re=new Mb(x),I=new L_(P),Pe=new pb(P,I),E=new Sb(P,I,de,Pe),j=new Rb(P,E,I,de),ye=new Eb(P,re,ve),we=new vb(me),te=new O8(x,be,Re,ce,re,Pe,we),pe=new rM(x,me),ae=new V8,Ue=new Y8(ce),Ne=new db(x,be,Re,N,j,d,c),Oe=new K8(x,j,re),it=new sM(P,de,re,N),Ie=new mb(P,ce,de),Ye=new Tb(P,ce,de),de.programs=te.programs,x.capabilities=re,x.extensions=ce,x.properties=me,x.renderLists=ae,x.shadowMap=Oe,x.state=N,x.info=de}X();let Se=new $d(x,P);this.xr=Se,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let C=ce.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ce.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(C){C!==void 0&&(H=C,this.setSize(z,K,!1))},this.getSize=function(C){return C.set(z,K)},this.setSize=function(C,Z,se=!0){if(Se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=C,K=Z,t.width=Math.floor(C*H),t.height=Math.floor(Z*H),se===!0&&(t.style.width=C+"px",t.style.height=Z+"px"),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(z*H,K*H).floor()},this.setDrawingBufferSize=function(C,Z,se){z=C,K=Z,H=se,t.width=Math.floor(C*se),t.height=Math.floor(Z*se),this.setViewport(0,0,C,Z)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(D)},this.setViewport=function(C,Z,se,oe){C.isVector4?D.set(C.x,C.y,C.z,C.w):D.set(C,Z,se,oe),N.viewport(R.copy(D).multiplyScalar(H).round())},this.getScissor=function(C){return C.copy(q)},this.setScissor=function(C,Z,se,oe){C.isVector4?q.set(C.x,C.y,C.z,C.w):q.set(C,Z,se,oe),N.scissor(L.copy(q).multiplyScalar(H).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(C){N.setScissorTest($=C)},this.setOpaqueSort=function(C){Q=C},this.setTransparentSort=function(C){V=C},this.getClearColor=function(C){return C.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(C=!0,Z=!0,se=!0){let oe=0;if(C){let J=!1;if(A!==null){let xe=A.texture.format;J=xe===oh||xe===sh||xe===rh}if(J){let xe=A.texture.type,De=xe===dr||xe===Gi||xe===Ha||xe===Wa||xe===th||xe===nh,ze=Ne.getClearColor(),Fe=Ne.getClearAlpha(),Ke=ze.r,$e=ze.g,Xe=ze.b;De?(v[0]=Ke,v[1]=$e,v[2]=Xe,v[3]=Fe,P.clearBufferuiv(P.COLOR,0,v)):(g[0]=Ke,g[1]=$e,g[2]=Xe,g[3]=Fe,P.clearBufferiv(P.COLOR,0,g))}else oe|=P.COLOR_BUFFER_BIT}Z&&(oe|=P.DEPTH_BUFFER_BIT),se&&(oe|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Ne.dispose(),ae.dispose(),Ue.dispose(),me.dispose(),be.dispose(),Re.dispose(),j.dispose(),Pe.dispose(),it.dispose(),te.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",xr),Se.removeEventListener("sessionend",h1),so.stop()};function Ce(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Be(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let C=de.autoReset,Z=Oe.enabled,se=Oe.autoUpdate,oe=Oe.needsUpdate,J=Oe.type;X(),de.autoReset=C,Oe.enabled=Z,Oe.autoUpdate=se,Oe.needsUpdate=oe,Oe.type=J}function _e(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ge(C){let Z=C.target;Z.removeEventListener("dispose",ge),He(Z)}function He(C){et(C),me.remove(C)}function et(C){let Z=me.get(C).programs;Z!==void 0&&(Z.forEach(function(se){te.releaseProgram(se)}),C.isShaderMaterial&&te.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,se,oe,J,xe){Z===null&&(Z=fe);let De=J.isMesh&&J.matrixWorld.determinant()<0,ze=Tv(C,Z,se,oe,J);N.setMaterial(oe,De);let Fe=se.index,Ke=1;if(oe.wireframe===!0){if(Fe=E.getWireframeAttribute(se),Fe===void 0)return;Ke=2}let $e=se.drawRange,Xe=se.attributes.position,ut=$e.start*Ke,Et=($e.start+$e.count)*Ke;xe!==null&&(ut=Math.max(ut,xe.start*Ke),Et=Math.min(Et,(xe.start+xe.count)*Ke)),Fe!==null?(ut=Math.max(ut,0),Et=Math.min(Et,Fe.count)):Xe!=null&&(ut=Math.max(ut,0),Et=Math.min(Et,Xe.count));let Jt=Et-ut;if(Jt<0||Jt===1/0)return;Pe.setup(J,oe,ze,se,Fe);let Ut,Pt=Ie;if(Fe!==null&&(Ut=I.get(Fe),Pt=Ye,Pt.setIndex(Ut)),J.isMesh)oe.wireframe===!0?(N.setLineWidth(oe.wireframeLinewidth*Me()),Pt.setMode(P.LINES)):Pt.setMode(P.TRIANGLES);else if(J.isLine){let je=oe.linewidth;je===void 0&&(je=1),N.setLineWidth(je*Me()),J.isLineSegments?Pt.setMode(P.LINES):J.isLineLoop?Pt.setMode(P.LINE_LOOP):Pt.setMode(P.LINE_STRIP)}else J.isPoints?Pt.setMode(P.POINTS):J.isSprite&&Pt.setMode(P.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)xo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Pt.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))Pt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let je=J._multiDrawStarts,Xt=J._multiDrawCounts,_t=J._multiDrawCount,Si=Fe?I.get(Fe).bytesPerElement:1,ha=me.get(oe).currentProgram.getUniforms();for(let Ti=0;Ti<_t;Ti++)ha.setValue(P,"_gl_DrawID",Ti),Pt.render(je[Ti]/Si,Xt[Ti])}else if(J.isInstancedMesh)Pt.renderInstances(ut,Jt,J.count);else if(se.isInstancedBufferGeometry){let je=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Xt=Math.min(se.instanceCount,je);Pt.renderInstances(ut,Jt,Xt)}else Pt.render(ut,Jt)};function kt(C,Z,se){C.transparent===!0&&C.side===Nt&&C.forceSinglePass===!1?(C.side=Qn,C.needsUpdate=!0,Qc(C,Z,se),C.side=$n,C.needsUpdate=!0,Qc(C,Z,se),C.side=Nt):Qc(C,Z,se)}this.compile=function(C,Z,se=null){se===null&&(se=C),m=Ue.get(se),m.init(Z),w.push(m),se.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(m.pushLight(J),J.castShadow&&m.pushShadow(J))}),C!==se&&C.traverseVisible(function(J){J.isLight&&J.layers.test(Z.layers)&&(m.pushLight(J),J.castShadow&&m.pushShadow(J))}),m.setupLights();let oe=new Set;return C.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let xe=J.material;if(xe)if(Array.isArray(xe))for(let De=0;De<xe.length;De++){let ze=xe[De];kt(ze,se,J),oe.add(ze)}else kt(xe,se,J),oe.add(xe)}),m=w.pop(),oe},this.compileAsync=function(C,Z,se=null){let oe=this.compile(C,Z,se);return new Promise(J=>{function xe(){if(oe.forEach(function(De){me.get(De).currentProgram.isReady()&&oe.delete(De)}),oe.size===0){J(C);return}setTimeout(xe,10)}ce.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let bt=null;function qr(C){bt&&bt(C)}function xr(){so.stop()}function h1(){so.start()}let so=new x2;so.setAnimationLoop(qr),typeof self<"u"&&so.setContext(self),this.setAnimationLoop=function(C){bt=C,Se.setAnimationLoop(C),C===null?so.stop():so.start()},Se.addEventListener("sessionstart",xr),Se.addEventListener("sessionend",h1),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(Z),Z=Se.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,Z,A),m=Ue.get(C,w.length),m.init(Z),w.push(m),F.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),le.setFromProjectionMatrix(F,ur,Z.reversedDepth),G=this.localClippingEnabled,B=we.init(this.clippingPlanes,G),p=ae.get(C,y.length),p.init(),y.push(p),Se.enabled===!0&&Se.isPresenting===!0){let xe=x.xr.getDepthSensingMesh();xe!==null&&kf(xe,Z,-1/0,x.sortObjects)}kf(C,Z,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(Q,V),Ee=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,Ee&&Ne.addToRenderList(p,C),this.info.render.frame++,B===!0&&we.beginShadows();let se=m.state.shadowsArray;Oe.render(se,C,Z),B===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();let oe=p.opaque,J=p.transmissive;if(m.setupLights(),Z.isArrayCamera){let xe=Z.cameras;if(J.length>0)for(let De=0,ze=xe.length;De<ze;De++){let Fe=xe[De];d1(oe,J,C,Fe)}Ee&&Ne.render(C);for(let De=0,ze=xe.length;De<ze;De++){let Fe=xe[De];f1(p,C,Fe,Fe.viewport)}}else J.length>0&&d1(oe,J,C,Z),Ee&&Ne.render(C),f1(p,C,Z);A!==null&&T===0&&(ve.updateMultisampleRenderTarget(A),ve.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(x,C,Z),Pe.resetDefaultState(),_=-1,M=null,w.pop(),w.length>0?(m=w[w.length-1],B===!0&&we.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function kf(C,Z,se,oe){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)se=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||le.intersectsSprite(C)){oe&&ie.setFromMatrixPosition(C.matrixWorld).applyMatrix4(F);let De=j.update(C),ze=C.material;ze.visible&&p.push(C,De,ze,se,ie.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||le.intersectsObject(C))){let De=j.update(C),ze=C.material;if(oe&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ie.copy(C.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),ie.copy(De.boundingSphere.center)),ie.applyMatrix4(C.matrixWorld).applyMatrix4(F)),Array.isArray(ze)){let Fe=De.groups;for(let Ke=0,$e=Fe.length;Ke<$e;Ke++){let Xe=Fe[Ke],ut=ze[Xe.materialIndex];ut&&ut.visible&&p.push(C,De,ut,se,ie.z,Xe)}}else ze.visible&&p.push(C,De,ze,se,ie.z,null)}}let xe=C.children;for(let De=0,ze=xe.length;De<ze;De++)kf(xe[De],Z,se,oe)}function f1(C,Z,se,oe){let J=C.opaque,xe=C.transmissive,De=C.transparent;m.setupLightsView(se),B===!0&&we.setGlobalState(x.clippingPlanes,se),oe&&N.viewport(R.copy(oe)),J.length>0&&$c(J,Z,se),xe.length>0&&$c(xe,Z,se),De.length>0&&$c(De,Z,se),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function d1(C,Z,se,oe){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[oe.id]===void 0&&(m.state.transmissionRenderTarget[oe.id]=new Pn(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?Ga:dr,minFilter:Ci,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));let xe=m.state.transmissionRenderTarget[oe.id],De=oe.viewport||R;xe.setSize(De.z*x.transmissionResolutionScale,De.w*x.transmissionResolutionScale);let ze=x.getRenderTarget(),Fe=x.getActiveCubeFace(),Ke=x.getActiveMipmapLevel();x.setRenderTarget(xe),x.getClearColor(O),Y=x.getClearAlpha(),Y<1&&x.setClearColor(16777215,.5),x.clear(),Ee&&Ne.render(se);let $e=x.toneMapping;x.toneMapping=os;let Xe=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),m.setupLightsView(oe),B===!0&&we.setGlobalState(x.clippingPlanes,oe),$c(C,se,oe),ve.updateMultisampleRenderTarget(xe),ve.updateRenderTargetMipmap(xe),ce.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let Et=0,Jt=Z.length;Et<Jt;Et++){let Ut=Z[Et],Pt=Ut.object,je=Ut.geometry,Xt=Ut.material,_t=Ut.group;if(Xt.side===Nt&&Pt.layers.test(oe.layers)){let Si=Xt.side;Xt.side=Qn,Xt.needsUpdate=!0,p1(Pt,se,oe,je,Xt,_t),Xt.side=Si,Xt.needsUpdate=!0,ut=!0}}ut===!0&&(ve.updateMultisampleRenderTarget(xe),ve.updateRenderTargetMipmap(xe))}x.setRenderTarget(ze,Fe,Ke),x.setClearColor(O,Y),Xe!==void 0&&(oe.viewport=Xe),x.toneMapping=$e}function $c(C,Z,se){let oe=Z.isScene===!0?Z.overrideMaterial:null;for(let J=0,xe=C.length;J<xe;J++){let De=C[J],ze=De.object,Fe=De.geometry,Ke=De.group,$e=De.material;$e.allowOverride===!0&&oe!==null&&($e=oe),ze.layers.test(se.layers)&&p1(ze,Z,se,Fe,$e,Ke)}}function p1(C,Z,se,oe,J,xe){C.onBeforeRender(x,Z,se,oe,J,xe),C.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),J.onBeforeRender(x,Z,se,oe,C,xe),J.transparent===!0&&J.side===Nt&&J.forceSinglePass===!1?(J.side=Qn,J.needsUpdate=!0,x.renderBufferDirect(se,Z,oe,J,C,xe),J.side=$n,J.needsUpdate=!0,x.renderBufferDirect(se,Z,oe,J,C,xe),J.side=Nt):x.renderBufferDirect(se,Z,oe,J,C,xe),C.onAfterRender(x,Z,se,oe,J,xe)}function Qc(C,Z,se){Z.isScene!==!0&&(Z=fe);let oe=me.get(C),J=m.state.lights,xe=m.state.shadowsArray,De=J.state.version,ze=te.getParameters(C,J.state,xe,Z,se),Fe=te.getProgramCacheKey(ze),Ke=oe.programs;oe.environment=C.isMeshStandardMaterial?Z.environment:null,oe.fog=Z.fog,oe.envMap=(C.isMeshStandardMaterial?Re:be).get(C.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&C.envMap===null?Z.environmentRotation:C.envMapRotation,Ke===void 0&&(C.addEventListener("dispose",ge),Ke=new Map,oe.programs=Ke);let $e=Ke.get(Fe);if($e!==void 0){if(oe.currentProgram===$e&&oe.lightsStateVersion===De)return g1(C,ze),$e}else ze.uniforms=te.getUniforms(C),C.onBeforeCompile(ze,x),$e=te.acquireProgram(ze,Fe),Ke.set(Fe,$e),oe.uniforms=ze.uniforms;let Xe=oe.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Xe.clippingPlanes=we.uniform),g1(C,ze),oe.needsLights=Ev(C),oe.lightsStateVersion=De,oe.needsLights&&(Xe.ambientLightColor.value=J.state.ambient,Xe.lightProbe.value=J.state.probe,Xe.directionalLights.value=J.state.directional,Xe.directionalLightShadows.value=J.state.directionalShadow,Xe.spotLights.value=J.state.spot,Xe.spotLightShadows.value=J.state.spotShadow,Xe.rectAreaLights.value=J.state.rectArea,Xe.ltc_1.value=J.state.rectAreaLTC1,Xe.ltc_2.value=J.state.rectAreaLTC2,Xe.pointLights.value=J.state.point,Xe.pointLightShadows.value=J.state.pointShadow,Xe.hemisphereLights.value=J.state.hemi,Xe.directionalShadowMap.value=J.state.directionalShadowMap,Xe.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Xe.spotShadowMap.value=J.state.spotShadowMap,Xe.spotLightMatrix.value=J.state.spotLightMatrix,Xe.spotLightMap.value=J.state.spotLightMap,Xe.pointShadowMap.value=J.state.pointShadowMap,Xe.pointShadowMatrix.value=J.state.pointShadowMatrix),oe.currentProgram=$e,oe.uniformsList=null,$e}function m1(C){if(C.uniformsList===null){let Z=C.currentProgram.getUniforms();C.uniformsList=Za.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function g1(C,Z){let se=me.get(C);se.outputColorSpace=Z.outputColorSpace,se.batching=Z.batching,se.batchingColor=Z.batchingColor,se.instancing=Z.instancing,se.instancingColor=Z.instancingColor,se.instancingMorph=Z.instancingMorph,se.skinning=Z.skinning,se.morphTargets=Z.morphTargets,se.morphNormals=Z.morphNormals,se.morphColors=Z.morphColors,se.morphTargetsCount=Z.morphTargetsCount,se.numClippingPlanes=Z.numClippingPlanes,se.numIntersection=Z.numClipIntersection,se.vertexAlphas=Z.vertexAlphas,se.vertexTangents=Z.vertexTangents,se.toneMapping=Z.toneMapping}function Tv(C,Z,se,oe,J){Z.isScene!==!0&&(Z=fe),ve.resetTextureUnits();let xe=Z.fog,De=oe.isMeshStandardMaterial?Z.environment:null,ze=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Cn,Fe=(oe.isMeshStandardMaterial?Re:be).get(oe.envMap||De),Ke=oe.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,$e=!!se.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),Xe=!!se.morphAttributes.position,ut=!!se.morphAttributes.normal,Et=!!se.morphAttributes.color,Jt=os;oe.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Jt=x.toneMapping);let Ut=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Pt=Ut!==void 0?Ut.length:0,je=me.get(oe),Xt=m.state.lights;if(B===!0&&(G===!0||C!==M)){let Zn=C===M&&oe.id===_;we.setState(oe,C,Zn)}let _t=!1;oe.version===je.__version?(je.needsLights&&je.lightsStateVersion!==Xt.state.version||je.outputColorSpace!==ze||J.isBatchedMesh&&je.batching===!1||!J.isBatchedMesh&&je.batching===!0||J.isBatchedMesh&&je.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&je.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&je.instancing===!1||!J.isInstancedMesh&&je.instancing===!0||J.isSkinnedMesh&&je.skinning===!1||!J.isSkinnedMesh&&je.skinning===!0||J.isInstancedMesh&&je.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&je.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&je.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&je.instancingMorph===!1&&J.morphTexture!==null||je.envMap!==Fe||oe.fog===!0&&je.fog!==xe||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==we.numPlanes||je.numIntersection!==we.numIntersection)||je.vertexAlphas!==Ke||je.vertexTangents!==$e||je.morphTargets!==Xe||je.morphNormals!==ut||je.morphColors!==Et||je.toneMapping!==Jt||je.morphTargetsCount!==Pt)&&(_t=!0):(_t=!0,je.__version=oe.version);let Si=je.currentProgram;_t===!0&&(Si=Qc(oe,Z,J));let ha=!1,Ti=!1,Rl=!1,qt=Si.getUniforms(),Bi=je.uniforms;if(N.useProgram(Si.program)&&(ha=!0,Ti=!0,Rl=!0),oe.id!==_&&(_=oe.id,Ti=!0),ha||M!==C){N.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),qt.setValue(P,"projectionMatrix",C.projectionMatrix),qt.setValue(P,"viewMatrix",C.matrixWorldInverse);let ai=qt.map.cameraPosition;ai!==void 0&&ai.setValue(P,ne.setFromMatrixPosition(C.matrixWorld)),re.logarithmicDepthBuffer&&qt.setValue(P,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&qt.setValue(P,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,Ti=!0,Rl=!0)}if(J.isSkinnedMesh){qt.setOptional(P,J,"bindMatrix"),qt.setOptional(P,J,"bindMatrixInverse");let Zn=J.skeleton;Zn&&(Zn.boneTexture===null&&Zn.computeBoneTexture(),qt.setValue(P,"boneTexture",Zn.boneTexture,ve))}J.isBatchedMesh&&(qt.setOptional(P,J,"batchingTexture"),qt.setValue(P,"batchingTexture",J._matricesTexture,ve),qt.setOptional(P,J,"batchingIdTexture"),qt.setValue(P,"batchingIdTexture",J._indirectTexture,ve),qt.setOptional(P,J,"batchingColorTexture"),J._colorsTexture!==null&&qt.setValue(P,"batchingColorTexture",J._colorsTexture,ve));let zi=se.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&ye.update(J,se,Si),(Ti||je.receiveShadow!==J.receiveShadow)&&(je.receiveShadow=J.receiveShadow,qt.setValue(P,"receiveShadow",J.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(Bi.envMap.value=Fe,Bi.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&Z.environment!==null&&(Bi.envMapIntensity.value=Z.environmentIntensity),Ti&&(qt.setValue(P,"toneMappingExposure",x.toneMappingExposure),je.needsLights&&Av(Bi,Rl),xe&&oe.fog===!0&&pe.refreshFogUniforms(Bi,xe),pe.refreshMaterialUniforms(Bi,oe,H,K,m.state.transmissionRenderTarget[C.id]),Za.upload(P,m1(je),Bi,ve)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(Za.upload(P,m1(je),Bi,ve),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&qt.setValue(P,"center",J.center),qt.setValue(P,"modelViewMatrix",J.modelViewMatrix),qt.setValue(P,"normalMatrix",J.normalMatrix),qt.setValue(P,"modelMatrix",J.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){let Zn=oe.uniformsGroups;for(let ai=0,Uf=Zn.length;ai<Uf;ai++){let oo=Zn[ai];it.update(oo,Si),it.bind(oo,Si)}}return Si}function Av(C,Z){C.ambientLightColor.needsUpdate=Z,C.lightProbe.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function Ev(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,Z,se){let oe=me.get(C);oe.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,oe.__autoAllocateDepthBuffer===!1&&(oe.__useRenderToTexture=!1),me.get(C.texture).__webglTexture=Z,me.get(C.depthTexture).__webglTexture=oe.__autoAllocateDepthBuffer?void 0:se,oe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Z){let se=me.get(C);se.__webglFramebuffer=Z,se.__useDefaultFramebuffer=Z===void 0};let Rv=P.createFramebuffer();this.setRenderTarget=function(C,Z=0,se=0){A=C,S=Z,T=se;let oe=!0,J=null,xe=!1,De=!1;if(C){let Fe=me.get(C);if(Fe.__useDefaultFramebuffer!==void 0)N.bindFramebuffer(P.FRAMEBUFFER,null),oe=!1;else if(Fe.__webglFramebuffer===void 0)ve.setupRenderTarget(C);else if(Fe.__hasExternalTextures)ve.rebindTextures(C,me.get(C.texture).__webglTexture,me.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Xe=C.depthTexture;if(Fe.__boundDepthTexture!==Xe){if(Xe!==null&&me.has(Xe)&&(C.width!==Xe.image.width||C.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ve.setupDepthRenderbuffer(C)}}let Ke=C.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(De=!0);let $e=me.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray($e[Z])?J=$e[Z][se]:J=$e[Z],xe=!0):C.samples>0&&ve.useMultisampledRTT(C)===!1?J=me.get(C).__webglMultisampledFramebuffer:Array.isArray($e)?J=$e[se]:J=$e,R.copy(C.viewport),L.copy(C.scissor),U=C.scissorTest}else R.copy(D).multiplyScalar(H).floor(),L.copy(q).multiplyScalar(H).floor(),U=$;if(se!==0&&(J=Rv),N.bindFramebuffer(P.FRAMEBUFFER,J)&&oe&&N.drawBuffers(C,J),N.viewport(R),N.scissor(L),N.setScissorTest(U),xe){let Fe=me.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Fe.__webglTexture,se)}else if(De){let Fe=Z;for(let Ke=0;Ke<C.textures.length;Ke++){let $e=me.get(C.textures[Ke]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ke,$e.__webglTexture,se,Fe)}}else if(C!==null&&se!==0){let Fe=me.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Fe.__webglTexture,se)}_=-1},this.readRenderTargetPixels=function(C,Z,se,oe,J,xe,De,ze=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=me.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&De!==void 0&&(Fe=Fe[De]),Fe){N.bindFramebuffer(P.FRAMEBUFFER,Fe);try{let Ke=C.textures[ze],$e=Ke.format,Xe=Ke.type;if(!re.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!re.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-oe&&se>=0&&se<=C.height-J&&(C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ze),P.readPixels(Z,se,oe,J,Ve.convert($e),Ve.convert(Xe),xe))}finally{let Ke=A!==null?me.get(A).__webglFramebuffer:null;N.bindFramebuffer(P.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(C,Z,se,oe,J,xe,De,ze=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=me.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&De!==void 0&&(Fe=Fe[De]),Fe)if(Z>=0&&Z<=C.width-oe&&se>=0&&se<=C.height-J){N.bindFramebuffer(P.FRAMEBUFFER,Fe);let Ke=C.textures[ze],$e=Ke.format,Xe=Ke.type;if(!re.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ut),P.bufferData(P.PIXEL_PACK_BUFFER,xe.byteLength,P.STREAM_READ),C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+ze),P.readPixels(Z,se,oe,J,Ve.convert($e),Ve.convert(Xe),0);let Et=A!==null?me.get(A).__webglFramebuffer:null;N.bindFramebuffer(P.FRAMEBUFFER,Et);let Jt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await q0(P,Jt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ut),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,xe),P.deleteBuffer(ut),P.deleteSync(Jt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Z=null,se=0){let oe=Math.pow(2,-se),J=Math.floor(C.image.width*oe),xe=Math.floor(C.image.height*oe),De=Z!==null?Z.x:0,ze=Z!==null?Z.y:0;ve.setTexture2D(C,0),P.copyTexSubImage2D(P.TEXTURE_2D,se,0,0,De,ze,J,xe),N.unbindTexture()};let Cv=P.createFramebuffer(),Pv=P.createFramebuffer();this.copyTextureToTexture=function(C,Z,se=null,oe=null,J=0,xe=null){xe===null&&(J!==0?(xo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=J,J=0):xe=0);let De,ze,Fe,Ke,$e,Xe,ut,Et,Jt,Ut=C.isCompressedTexture?C.mipmaps[xe]:C.image;if(se!==null)De=se.max.x-se.min.x,ze=se.max.y-se.min.y,Fe=se.isBox3?se.max.z-se.min.z:1,Ke=se.min.x,$e=se.min.y,Xe=se.isBox3?se.min.z:0;else{let zi=Math.pow(2,-J);De=Math.floor(Ut.width*zi),ze=Math.floor(Ut.height*zi),C.isDataArrayTexture?Fe=Ut.depth:C.isData3DTexture?Fe=Math.floor(Ut.depth*zi):Fe=1,Ke=0,$e=0,Xe=0}oe!==null?(ut=oe.x,Et=oe.y,Jt=oe.z):(ut=0,Et=0,Jt=0);let Pt=Ve.convert(Z.format),je=Ve.convert(Z.type),Xt;Z.isData3DTexture?(ve.setTexture3D(Z,0),Xt=P.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(ve.setTexture2DArray(Z,0),Xt=P.TEXTURE_2D_ARRAY):(ve.setTexture2D(Z,0),Xt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,Z.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,Z.unpackAlignment);let _t=P.getParameter(P.UNPACK_ROW_LENGTH),Si=P.getParameter(P.UNPACK_IMAGE_HEIGHT),ha=P.getParameter(P.UNPACK_SKIP_PIXELS),Ti=P.getParameter(P.UNPACK_SKIP_ROWS),Rl=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ut.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ut.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ke),P.pixelStorei(P.UNPACK_SKIP_ROWS,$e),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Xe);let qt=C.isDataArrayTexture||C.isData3DTexture,Bi=Z.isDataArrayTexture||Z.isData3DTexture;if(C.isDepthTexture){let zi=me.get(C),Zn=me.get(Z),ai=me.get(zi.__renderTarget),Uf=me.get(Zn.__renderTarget);N.bindFramebuffer(P.READ_FRAMEBUFFER,ai.__webglFramebuffer),N.bindFramebuffer(P.DRAW_FRAMEBUFFER,Uf.__webglFramebuffer);for(let oo=0;oo<Fe;oo++)qt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,me.get(C).__webglTexture,J,Xe+oo),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,me.get(Z).__webglTexture,xe,Jt+oo)),P.blitFramebuffer(Ke,$e,De,ze,ut,Et,De,ze,P.DEPTH_BUFFER_BIT,P.NEAREST);N.bindFramebuffer(P.READ_FRAMEBUFFER,null),N.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(J!==0||C.isRenderTargetTexture||me.has(C)){let zi=me.get(C),Zn=me.get(Z);N.bindFramebuffer(P.READ_FRAMEBUFFER,Cv),N.bindFramebuffer(P.DRAW_FRAMEBUFFER,Pv);for(let ai=0;ai<Fe;ai++)qt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,zi.__webglTexture,J,Xe+ai):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,zi.__webglTexture,J),Bi?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Zn.__webglTexture,xe,Jt+ai):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Zn.__webglTexture,xe),J!==0?P.blitFramebuffer(Ke,$e,De,ze,ut,Et,De,ze,P.COLOR_BUFFER_BIT,P.NEAREST):Bi?P.copyTexSubImage3D(Xt,xe,ut,Et,Jt+ai,Ke,$e,De,ze):P.copyTexSubImage2D(Xt,xe,ut,Et,Ke,$e,De,ze);N.bindFramebuffer(P.READ_FRAMEBUFFER,null),N.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Bi?C.isDataTexture||C.isData3DTexture?P.texSubImage3D(Xt,xe,ut,Et,Jt,De,ze,Fe,Pt,je,Ut.data):Z.isCompressedArrayTexture?P.compressedTexSubImage3D(Xt,xe,ut,Et,Jt,De,ze,Fe,Pt,Ut.data):P.texSubImage3D(Xt,xe,ut,Et,Jt,De,ze,Fe,Pt,je,Ut):C.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,xe,ut,Et,De,ze,Pt,je,Ut.data):C.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,xe,ut,Et,Ut.width,Ut.height,Pt,Ut.data):P.texSubImage2D(P.TEXTURE_2D,xe,ut,Et,De,ze,Pt,je,Ut);P.pixelStorei(P.UNPACK_ROW_LENGTH,_t),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Si),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ha),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ti),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Rl),xe===0&&Z.generateMipmaps&&P.generateMipmap(Xt),N.unbindTexture()},this.copyTextureToTexture3D=function(C,Z,se=null,oe=null,J=0){return xo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,Z,se,oe,J)},this.initRenderTarget=function(C){me.get(C).__webglFramebuffer===void 0&&ve.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ve.setTextureCube(C,0):C.isData3DTexture?ve.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ve.setTexture2DArray(C,0):ve.setTexture2D(C,0),N.unbindTexture()},this.resetState=function(){S=0,T=0,A=null,N.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ur}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};function Vh(r){let e=new DataView(r),t=e.getUint32(0,!0),n=4+12*t,i=new Uint8Array(r,n),s=i.slice();for(let o=0;o<t;o++){let a=4+o*12,c=e.getUint32(a,!0),l=e.getUint32(a+4,!0),u=e.getUint32(a+8,!0),h=u&255;if(!h||c+l>s.length||l%h)throw Error("Asset format");if(u===1026){for(let d=0,v=0;d<l/2;d++){let g=i[c+d]|i[c+d+l/2]<<8;v=v+(g>>>1^-(g&1))&65535,s[c+2*d]=v,s[c+2*d+1]=v>>8}continue}let f=c;for(let d=0;d<h;d++){let v=0;for(let g=c+d;g<c+l;g+=h){let p=i[f++];v=u&512?v^p:u&256?v+p&255:p,s[g]=v}}}return s.buffer}function ep(r,e,t,n=!1){let i=n?new Uint32Array(e):new Uint16Array(e);for(let s=0,o=0;s<e;s++){let a=r[s]|r[e+s]<<8|(t===3?r[2*e+s]<<16:0);o+=a>>>1^-(a&1),i[s]=o}return i}function Hh(r,e){let t=new DataView(r),n=[],i=0;for(let s=0;s<5;s++){let o=t.getUint32(i,!0);if(i+=4,o%3||o>e.length)throw Error("Invalid tier");n.push(ep(new Uint8Array(r,i,2*o),o,2)),i+=2*o}if(i!==r.byteLength)throw Error("Bad rig index");return n}var fn=(...r)=>new k(...r),No=()=>new gt,Gh=Math.PI/180,Uo=(r,e,t)=>No().setFromEuler(new Ln(r*Gh,e*Gh,t*Gh,"YXZ")),Fo=r=>r.normalize(),Hn=r=>fn().setFromMatrixPosition(r.matrixWorld).multiplyScalar(270),Pi=r=>r.getWorldQuaternion(No()),Ja=(r,e)=>r.clone().sub(e),tp=(r,e,t)=>Math.max(e,Math.min(r,t));function T2(r,e,t){let n=tp((r-e)/(t-e),0,1);return n*n*n*(10+n*(6*n-15))}var hn=(r,e,t,n,i)=>T2(r,e,t)-T2(r,n,i),oM=fn(0,1,0),Wh=fn(449,250,676),aM=fn(-2.78,11.55,42.92),ls=(r,e)=>{r.quaternion.copy(Pi(r.parent).invert().multiply(e)),r.updateWorldMatrix(!1,!1)};function lM(r,e,t){r.position.copy(r.parent.worldToLocal(e.clone().multiplyScalar(1/270))),ls(r,t)}function A2(r,e,t){let n=No().setFromUnitVectors(Fo(e),Fo(t));ls(r,n.multiply(Pi(r)))}function E2(r,e,t,n,i,s){let o=Hn(r),a=Hn(e),c=Hn(t),l=o.distanceTo(a),u=a.distanceTo(c),h=Ja(n,o),f=tp(h.length(),Math.abs(l-u)+.1,l+u-.06);Fo(h);let d=(l*l-u*u+f*f)/(2*f);i.addScaledVector(h,-h.dot(i)).normalize();let v=h.clone().multiplyScalar(d).addScaledVector(i,Math.sqrt(Math.max(0,l*l-d*d)));return A2(r,Ja(a,o),v),e.updateWorldMatrix(!0,!0),A2(e,Ja(Hn(t),Hn(e)),Ja(o.clone().addScaledVector(h,f),Hn(e))),ls(t,s),t.updateWorldMatrix(!0,!0),Hn(t).distanceTo(n)}var cM=(()=>{let r=Fo(fn(-.944,.03,.33)),e=Fo(fn(.13,-.88,.455)),t=Fo(fn().crossVectors(r,e));return e.crossVectors(t,r),No().setFromRotationMatrix(new ke().makeBasis(t,r,e))})(),uM=fn(29.8,22.4,16.3);function R2(r){let e={};r.traverse(d=>{d.isBone&&(e[d.name]=d)});let{Head:t,Chest:n,Spine:i,Neck:s,Pelvis:o}=e,a=Object.values(e).map(d=>[d,fn(),No()]),c=!1,l=0,u={at:Wh.clone(),rotation:No(),spin:0,left:0,carry:0,variant:0,foot:0,blink:0,look:0,smile:0,swallow:0,curl:0,nod:0,gap:0,reach:0};function h(){if(c){for(let[d,v,g]of a)d.position.copy(v),d.quaternion.copy(g);c=!1}}function f(d,v=0){l=v;let g=d/1440*Math.PI*2,p=Math.sin(l*2.39),m=Math.cos(l*1.77)-1,y=hn(d,402,460,526,578),w=hn(d,478+6*p,493+6*p,497+6*p,519+6*p),x=hn(d,616,650,686,715),b=hn(d,413,462+6*p,748+7*p,807),S=hn(d,1268,1329,1382,1436),T=hn(d,975,1005,1156,1189),A=hn(d,984,1016,1150,1181),_=hn(d,1002,1018,1146,1162),M=hn(d,1021,1074,1102,1145),R=hn(d,1071,1085+p*1.9,1091+p*2,1107),L=hn(d,1050,1073,1101,1127),U=hn(d,1115,1137,1154,1167),O=hn(d,977,988,1026,1054)+hn(d,1118,1133,1147,1169),Y=hn(d,1103,1126,1155,1188),z=T*(1-M),K=(3.6+p)*y+x*2.6+T*(6.8+2.6*M)+S*(2.5+.7*p);if(u.at.copy(Wh),u.rotation.identity(),u.carry=M,u.left=A,u.spin=(5.4*b+2.4*y+5*T+3.1*S)*(1+.12*p),u.foot=b,u.variant=v,u.look=O,u.swallow=R,u.nod=w,u.blink=hn(d,1071,1081,1091,1108)*.94+hn(d,1130,1133,1134,1138),u.smile=Y*.53+y*(.13+.14*w),u.curl=x*(.29*Math.sin((d-642)*.12)+.27),u.gap=u.reach=0,d<390&&l===0)return;for(let[Q,V,D]of a)V.copy(Q.position),D.copy(Q.quaternion);c=!0;let H={};for(let Q of["L","R"]){let V=e["Hand"+Q];H[Q]={p:Hn(V),q:Pi(V),e:Hn(e["Forearm"+Q])}}if(b||S||T){let Q=["L","R"].map($=>{let le=e["Shin"+$],B=e["Foot"+$];return{ank:B,shin:le,thigh:e["Thigh"+$],p:Hn(B),q:Pi(B),k:Hn(le)}}),V=Pi(i),D=Hn(i),q=Uo(0,u.spin*.69,0);ls(o,q.clone().multiply(Pi(o))),o.updateWorldMatrix(!0,!0),lM(i,D,V),i.updateWorldMatrix(!0,!0);for(let $=0;$<2;$++){let{ank:le,shin:B,thigh:G,p:F,q:ne,k:ie}=Q[$],fe=$?hn(d,439,479,760,812):b,Ee=$?fn(-18*fe+12*T,0,-13*fe-7*S):fn(33*fe-9*S,0,25*fe+8*T),Me=6*Math.sin(Math.PI*fe)+3*Math.sin(Math.PI*T)+1.4*Math.sin(Math.PI*S);Ee.y=Me;let P=Ja(ie,Hn(G)).add(fn(0,0,($?-1:1)*12*fe));E2(G,B,le,F.add(Ee),P,Uo(0,($?-5:10)*fe+2*T,0).multiply(ne))}}if(y||T||S||x||l){let Q=.46*p*Math.sin(3*g)+.29*m*Math.sin(2*g),V=(15.6+3.4*U)*z-2.4*y-1.6*S+Q,D=Uo(.9*y,K,V),q=Pi(i),$=Pi(n),le=Pi(t);ls(i,Uo(0,.53*K,V*.88).multiply(q)),i.updateWorldMatrix(!0,!0),ls(n,D.multiply($)),n.updateWorldMatrix(!0,!0),ls(s,Uo(0,5.4*T,2.1*O-1.1*R).multiply(Pi(s))),s.updateWorldMatrix(!0,!0);let B=T*(.9+3.7*R+1.36*M),G=Uo(-.6*y,y*2.4+x*2.3+T*(13+5*M)+Q*1.7,3.8*w+7*O-B-.9*y+Q);ls(t,G.multiply(le)),t.updateWorldMatrix(!0,!0);for(let F of["L","R"]){let{p:ne,q:ie,e:fe}=H[F],Ee=e["Hand"+F],Me=e["UpperArm"+F],P=e["Forearm"+F],Te=Ja(fe,Hn(Me));if(F==="L"&&x>0){let re=hn(d,638,662,678,701);ne.add(fn(1.1*re,2.7*re+u.curl*1.9,-1.7*re))}if(F==="L"&&A>0){let re=Hn(t).add(aM.clone().applyQuaternion(Pi(t))),N=fn(-.104,0,.995).applyQuaternion(Pi(t));N.y=0,N.normalize();let de=Math.atan2(N.z,-N.x),me=Uo(0,de*180/Math.PI,-(6+R*15.3));u.rotation.slerp(me,M);let ve=fn(19.2,39.7,0),be=re.clone().addScaledVector(N,.62).sub(ve.clone().applyQuaternion(me));u.at.lerp(be,M);let Re=4*M*(1-M);u.at.add(fn(-2*Re,14*Re,13*Re));let I=uM.clone().applyQuaternion(u.rotation).add(u.at);ne.lerp(I,A);let E=4*A*(1-A);ne.add(fn(2*E,22*E,9*E)),ie.slerp(u.rotation.clone().multiply(cM),A),Te.lerp(fn(-5,-56,46+18*M),A),L>.99&&(u.gap=re.distanceTo(ve.applyQuaternion(u.rotation).add(u.at)))}let ce=E2(Me,P,Ee,ne,Te,ie);F==="L"&&(u.reach=ce)}if(A>0)for(let[F,ne]of["Index","Middle","Ring","Little","Thumb"].entries()){let ie=_;F<4&&(ie=hn(d,1001+F,1014+F,1147+F,1158+F));let fe=u.rotation;for(let Ee=1;Ee<=3;Ee++){let Me=e[ne+"0"+Ee+"L"],P=Hn(Me).sub(u.at).applyQuaternion(fe.clone().invert()),Te=Math.atan2(P.z,P.x),ce=Ee===1?F===4?9.8:F===3?7.68:9.55:Ee===2?F===3?6.74:8.1:5.8,re=F===4?22.2:22.3,N=Math.max(1,Math.hypot(P.x,P.z)),de=Math.acos(tp((N*N+re*re-ce*ce)/(2*N*re),-1,1)),me=Te+(F===4?-1:1)*Math.max(.09,de),ve=fn(re*Math.cos(me),P.y+(F===4?1.27:-.58),re*Math.sin(me)),be=Fo(ve.sub(P).applyQuaternion(fe)),Re=Pi(Me),I=oM.clone().applyQuaternion(Re),E=No().setFromUnitVectors(I,be).multiply(Re);ls(Me,Re.slerp(E,ie)),Me.updateWorldMatrix(!0,!0)}}}r.updateMatrixWorld(!0)}return{undo:h,perform:f,props:u}}function C2(r,e,t,n){let i=e.getObjectByName("HIT_cup"),s=fn();r.roomMotion=()=>{let{at:a,rotation:c,spin:l,carry:u}=r.business;n.swivel.value=l*Gh,n.tea.value.copy(a).sub(Wh),n.teaRotation.value.setFromMatrix4(o.makeRotationFromQuaternion(c)),s.set(0,40,0).applyQuaternion(c).add(a),t.material.uniforms.origin.value.copy(s),t.material.uniforms.flow.value=1-.78*u,i.position.copy(s.set(0,22,0).applyQuaternion(c).add(a).sub(Wh).divideScalar(270)),i.updateMatrixWorld(!0)};let o=new ke;r.roomMotion()}var P2=`precision highp float;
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
`,I2=`precision highp float;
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
`;async function np(r){let e=new DataView(r).getUint32(0,!0),t=JSON.parse(new TextDecoder().decode(new Uint8Array(r,4,e))),n=(o,[a,c])=>new o(r,4+e+a,c),i=new Blob([n(Uint8Array,t.texture)],{type:"image/webp"}),s=URL.createObjectURL(i);try{let o=await new Ao().loadAsync(s);return o.colorSpace=rn,o.anisotropy=3,{meta:t,array:n,skin:o}}finally{URL.revokeObjectURL(s)}}function hM(r,e){if(!r)return null;let t=r.age-r.wait,n=r.duration??(r.hello?3.52:2.66);if(t<=0||t>=n)return null;let i=(o,a)=>di.smootherstep(t,o,a),s=(o,a,c,l)=>i(o,a)-i(c,l);return{eyes:s(.012,.16,n-.81,n-.53),smile:s(r.glance?.32:.56,r.glance?.91:1.34,n-(r.glance?.78:1.04),n-.2),blink:(r.repeat||r.glance?0:s(.045,.128,.156,.294))+s(n-.816,n-.727,n-.691,n-.55)}}function L2(r,e,t,n){let{meta:i,skin:s,array:o}=r,a=t.getObjectByName("Head"),c=t.getObjectByName("Neck"),l=new ke,u=new ke,h=new Je,f=new k,d=new k,v=new ke().fromArray(i.neck),g=new Je().setFromMatrix4(new ke().makeRotationX(-2*Math.PI/180).multiply(new ke().makeRotationX(Math.PI/2)).multiply(new ke().makeRotationY(79*Math.PI/180))),p=new Je,m=[new k,new k],y=new Float32Array(i.keys.length),w=new Float32Array(i.keys.length).fill(1/0),x=o(Float32Array,i.tracks),b=o(Float32Array,i.correction),S=i.fingers.map(G=>{let F=t.getObjectByName(G);return{bone:F,at:F.position.clone()}}),T=!1,A=null,_=0,M=-1,R=new ke,L=new k,U=new gt,O=new k;function Y(){if(T)for(let{bone:G,at:F}of S)G.position.copy(F);T=!1}function z(G){if(G<624||G>=704)return;T=!0;let F=Math.floor(G),ne=G-F;for(let ie=0;ie<S.length;ie++){let{bone:fe,at:Ee}=S[ie];Ee.copy(fe.position);let Me=45*(F-624)+3*ie,P=ce=>b[Me+ce]+ne*(b[Me+ce+45]-b[Me+ce]),Te=ce=>P(ce)-(ie%3?P(ce-3):0);L.set(Te(0),Te(1),Te(2)).applyQuaternion(fe.parent.getWorldQuaternion(U).invert()),fe.position.add(L),fe.updateWorldMatrix(!1,!1)}}function K({array:G,meta:F,skin:ne},ie,fe){let Ee=new yn,Me=fe===0?0:fe<3?1:2,P=j=>{let te=G(Int16Array,j),pe=new Float32Array(te.length);for(let ae=0;ae<te.length;ae++)pe[ae]=te[ae]/32767;return pe},Te=P(ie.n),ce=P(ie.p);for(let j=0;j<ce.length;j++)ce[j]*=1.02;let re=ce.slice(),N=Te.slice(),de=(j,te,pe=3,ae=!1)=>{let Ue=new ot(te,pe,ae);return Ee.setAttribute(j,Ue),Ue},me=de("position",re).setUsage(ks),ve=de("normal",N).setUsage(ks);de("rest",ce),de("tint",G(Uint8Array,ie.h),3,!0),de("mask",ie.mask?G(Uint8Array,ie.mask):new Uint8Array(ce.length),3,!0),de("uv",ie.uv?G(Uint16Array,ie.uv):new Uint16Array(ce.length/3*2),2,!0);let be=ie.ix.map(([j,te,pe])=>new ot(ep(G(Uint8Array,[j,te]),te/pe,pe,ce.length>65535*3),1));for(let j of be){if(j.count%3||!j.count)throw Error("Invalid portrait topology");for(let te=0,pe=j.array;te<pe.length;te++)if(pe[te]>=me.count)throw Error("Bad portrait index")}Ee.setIndex(be[0]);let Re=ie.sh.map(([j,te,pe,ae,Ue])=>({key:j,scale:te,ix:G(Uint16Array,pe),change:G(Int16Array,ae),delta:G(Int8Array,Ue)})),I=3*ie.active;function E(j){if(!(!j&&!Re.some(te=>Math.abs(w[te.key]-y[te.key])>1e-7))){re.set(ce.subarray(0,I)),N.set(Te.subarray(0,I));for(let{key:te,scale:pe,ix:ae,change:Ue,delta:we}of Re){let Oe=y[te];if(Math.abs(Oe)<1e-5)continue;let Ne=pe*Oe,ye=Oe/63.5;for(let Ie=0,Ye=0;Ie<ae.length;Ie++){let Ve=ae[Ie]*3;for(let Pe=0;Pe<3;Pe++,Ye++)re[Ve+Pe]+=Ne*Ue[Ye],N[Ve+Pe]+=ye*we[Ye]}}for(let te of[me,ve])te.clearUpdateRanges(),te.addUpdateRange(0,I),te.needsUpdate=!0}}return{g:Ee,skin:ne,deform:E,tiers:be}}let H=i.parts.map((G,F)=>{let ne=K(r,G,F),ie=ne.g,fe=F===0?0:F<3?1:2,Ee=I2.replace("uniform int kind;","const int kind="+fe+";"),Me=new Ql({glslVersion:yc,vertexShader:P2,fragmentShader:Ee,side:F?Nt:$n,uniforms:{skin:{value:s},head:{value:l},neck:{value:u},basis:{value:h},eyeDir:{value:f},monitorLight:{value:d},kind:{value:fe},wide:{value:0},iris:{value:m[F===2||F===4?1:0]},switches:n.switches,climate:n.climate,hovered:{value:0}}}),P=new yt(ie,Me);return P.name="Madina 02 / "+G.name,P.userData={hit:"I",performer:!0},P.frustumCulled=!1,P.raycast=()=>{},e.add(P),P.onBeforeRender=(Te,ce,re)=>{if(F===0){L.setFromMatrixColumn(re.matrixWorld,2),f.copy(L).applyMatrix3(g).normalize();let N=n.lcdA.value,de=n.lcdB.value;d.set((N.x+de.x-.48)*.38+.01,(N.y+de.y-.46)*.38+.028,(N.z+de.z-.57)*.38+.053)}},{mesh:P,mat:Me,base:ne,active:ne,full:null}}),Q=!1,V=!1,D=-1,q=!1;function $(G,F=!1){if(V||F&&Q){G.skin.dispose();return}if(G.meta.parts.length!==H.length)throw Error("Incomplete portrait");let ne=G.meta.parts.map((ie,fe)=>K(G,ie,fe));if(Q){G.skin.dispose();for(let ie=0;ie<ne.length;ie++)ne[ie].skin=H[ie].motion.skin}for(let ie=0;ie<ne.length;ie++)H[ie][F?"motion":"full"]=ne[ie];F||(V=!0),Q=!0}function le(G,F=!1,ne=!1,ie=!1,fe=!1){let Ee=ne?0:G?ie||!Q?2:F||!V?3:4:1;if(!(Ee===D&&q===fe)){q=fe,A=G,D=Ee;for(let[Me,P]of H.entries()){let Te=Ee===3?P.motion||P.full:Ee===4?P.full:P.base,ce=P.mesh.visible;P.mesh.visible=!ne&&(Me<3||G),P.mat.uniforms.wide.value=+!G,P.mesh.geometry=Te.g,P.mat.uniforms.skin.value=Te.skin,Te.g.setIndex(Te.tiers[+(Ee===3&&Te===P.full||fe&&Ee===1&&Me===0&&Te.tiers.length>1)]),P.mesh.visible&&(!ce||P.active!==Te)&&M!==-1&&Te.deform(!0),P.active=Te}}}function B(G,F,ne,ie){_=Math.min(1440,Math.max(0,G*1440)),z(_);let fe=Math.min(1439,Math.floor(_)),Ee=_-fe,Me=fe*i.width,P=ce=>x[Me+ce]+(x[Me+ce+i.width]-x[Me+ce])*Ee;for(let ce=0;ce<16;ce++)R.elements[ce]=P(ce);l.multiplyMatrices(a.matrixWorld,R),u.multiplyMatrices(c.matrixWorld,v),p.setFromMatrix4(l).multiplyScalar(470.3833/109.2),h.multiplyMatrices(g,p);for(let ce=0;ce<y.length;ce++)y[ce]=P(22+ce);let Te=hM(F,_);for(let ce=0;ce<2;ce++){let re=16+3*ce,N=m[ce].set(P(re),P(re+1),P(re+2));if(ie){let Re=2+6*ce;y[Re]=Math.max(y[Re],ie.blink),y[Re+1]+=ie.look*.42*(1-y[Re]),y[Re+3]=Math.min(1,y[Re+3]+ie.smile),y[Re+2]+=ie.smile*.21,y[Re+4]+=ie.smile*.32,y[Re+5]+=ie.nod*.13,N.z-=ie.look*.015,N.x+=ie.look*.019,ce===0&&(y[1]+=ie.curl)}if(!Te)continue;let de=2+6*ce;y[de]=Math.max(y[de],Te.blink),y[de+1]*=1-y[de];let me=Te.smile*(F.hello?.86:F.glance?.16:.34);y[de+2]=Math.min(.96,y[de+2]+me*.61)*(1-y[de]),y[de+3]=Math.max(y[de+3],me),y[de+4]=Math.max(y[de+4],me*.76),y[de+5]+=Te.eyes*(F.hello?.37:.15);let ve=ce?.3137643:-.0900424,be=ce?-.1675472:-.1652677;if(F.hello){let Re=F.yaw*Math.PI/180,I=F.pitch*Math.PI/180;O.set(Math.sin(Re)*Math.cos(I),Math.sin(I),Math.cos(Re)*Math.cos(I))}else O.fromArray(F.pos).multiplyScalar(1/270).sub(L.set(ve,N.y,be).applyMatrix4(l)).normalize();O.applyMatrix3(p.clone().transpose()),N.x+=(ve+di.clamp(.115*O.x,-.036,.036)-N.x)*Te.eyes,N.z+=(be+di.clamp(.112*O.z,-.021,.021)-.0036*y[de]-N.z)*Te.eyes}Te&&(y[0]*=1-Te.smile*.92);for(let ce of H)ce.mesh.visible&&ce.active.deform(M===-1);w.set(y),M=1}return{undo:Y,pose:B,detail:le,install:$,meshes:H.map(G=>G.mesh),check:()=>({frame:_,large:A,level:D,installed:Q,eyes:m.map(G=>G.toArray()),keys:[...y],head:l.toArray(),tris:D?H[0].mesh.geometry.index.count/3:0})}}function D2(r){let e=r.skeleton.bones.length,t=new Float32Array(16*e),n=new ke;function i(){let s=r.skeleton.boneMatrices;for(let o=0;o<t.length;o+=16)n.fromArray(s,o).premultiply(r.bindMatrixInverse).multiply(r.bindMatrix).toArray(t,o)}return r.onBeforeRender=i,{value:t}}function k2(r){let e=r.geometry.attributes.skinWeight;if(!e)return!1;for(let t=0;t<e.count;t++)if(e.getX(t)!==1||e.getY(t)!==0||e.getZ(t)!==0||e.getW(t)!==0)return!1;return!0}var U2=[[31,33,34,38],[138,140,141,145],[183,186,187,190],[284,286,287,291],[371,373,374,378],[416,418,419,424],[511,514,515,521],[615,616,617,619],[684,686,687,690],[717,718,719,722],[800,802,803,807],[893,896,897,901],[976,978,979,983],[1028,1030,1031,1035],[1106,1108,1109,1113],[1201,1204,1205,1210],[1283,1285,1286,1290],[1383,1386,1387,1392]];var Us=(r,e,t)=>Math.max(e,Math.min(r,t));function N2(r,e,t){let n=Us((r-e)/(t-e),0,1);return n*n*n*(n*(n*6-15)+10)}var pr=(r,e,t,n,i)=>N2(r,e,t)-N2(r,n,i),Mc=Math.PI/180,bc=(r=0,e=0,t=0)=>new gt().setFromEuler(new Ln(-e*Mc,r*Mc,t*Mc,"YXZ")),dM=[[53,63],[92,101],[122,135],[148,193],[233,244],[272,281],[299,308],[326,345],[359,367],[378,388],[413,566],[597,730],[766,776],[810,821],[839,847],[861,912],[953,966],[999,1009],[1031,1041],[1062,1073],[1088,1096],[1108,1160],[1192,1204],[1235,1248],[1274,1444]];function F2(r){for(let[e,t]of dM){let n=t-(t-e>30?3:2);if(r>n)continue;if(e===597&&r>599)return r<615?Math.min(r+3,615):Math.max(724,Math.min(r+2,726));let i={148:162,413:432,597:600,861:869,1108:1129,1274:1296}[e]??Math.round(.5*(e+t));return r<=i?i:Math.min(r+3,n)}return 1498}var pM=U2.map(([r,e,t,n])=>[r,n]);function mM(r){let e=F2(r);if(r>=965&&r<1186)return r<974?974:1193;for(let[t,n]of pM)e>t-1&&e<n+1&&(e=F2(n+1));return e}var Oo=class{constructor(){this.visits=0,this.variation=0,this.seek(0)}seek(e){this.frame=this.air=e,this.response=this.next=null,this.picked=-1,this.pluck=-1,this.mark=null}get active(){return!!(this.response||this.next||this.pluck>=0)}get state(){return{frame:this.frame,air:this.air,pluck:this.pluck,picked:this.picked,look:this.response,mark:this.mark}}tap(e,t,n=0,i=30){let s=t.slice();this.mark={id:e,pos:s,age:0},e==="E"&&(this.picked=-1,this.pluck=0);let o=["E","F","A","D"].includes(e);if(!o&&e!=="I"&&!/^0[1-9]$|^1[0-5]$/.test(e))return;let a={id:e,pos:s,yaw:n,pitch:i,age:0,start:this.frame,goal:mM(this.frame),hello:e==="I"};if(a.wait=Math.max(.1,Math.min(a.goal===1193?10:2.55,(a.goal-a.start)/24+.045)),a.glance=o,a.repeat=a.hello&&this.visits%2===1,a.duration=a.glance?2.16:a.hello?a.repeat?2.95:3.52:2.66,a.end=a.wait+a.duration,this.response){let c=this.response;if(c.id===e&&c.age<c.wait+.72)return;if(c.age<=c.wait)this.response=null,this.next=null;else{this.next=a;return}}a.hello&&this.visits++,this.response=a}leave(){this.next=null,this.response&&this.response.age<=this.response.wait&&(this.response=null)}step(e,t){this.mark&&(this.mark.age+=e)>.74&&(this.mark=null),this.pluck>=0&&(this.pluck+=e)>1.65&&(this.pluck=-1),(t||this.active)&&(this.air=(this.air+e*24)%1440);let n=this.response;if(!n){if(t){let u=this.frame+e*24;u>=1440&&(this.variation=1+(Math.random()*65535|0)),this.frame=u%1440}return}n.age+=e;let i=Math.min(n.wait,.09),s=Math.min(n.age,n.wait),o=Math.max(0,s-n.wait+i),a=Math.min(1,(s-.5*o*o/i)/(n.wait-.5*i)),c=n.goal-n.start,l=Math.max(0,c-24*(n.wait-.5*i));if(this.frame=(n.start+c*a+(l>1e-6?l*(a*a*(3-2*a)-a):0))%1440,n.age>=n.end)if(this.response=null,this.next){let u=this.next;this.next=null,this.tap(u.id,u.pos,u.yaw,u.pitch)}else t&&(this.frame=(this.frame+24*(n.age-n.end))%1440)}},wc=["Spine","Chest","Neck","Head","Jaw","BrowL","BrowR","EyeL","EyeR",...["L","R"].flatMap(r=>["Clavicle","UpperArm","Forearm","Hand"].map(e=>e+r))],gM=new gt(0,Math.SQRT1_2,Math.SQRT1_2,0);function Xh(r){return[Math.atan2(r.x,r.z)/Mc,Math.atan2(r.y,Math.hypot(r.x,r.z))/Mc]}function ip(r,e,t,n=e){r.p.sub(e).applyQuaternion(t).add(n),r.q.premultiply(t)}function O2(r,e,t){r.q.premultiply(new gt().setFromUnitVectors(e.normalize(),t.normalize()))}function vM(r,e,t,n){let i=r["Clavicle"+e],s=r["UpperArm"+e],o=r["Forearm"+e],a=r["Hand"+e],c=s.p.clone(),l=o.p.clone(),u=l.clone().sub(c),h=a.p.clone().sub(l),f=u.length(),d=h.length();ip(i,n,t),ip(s,n,t),s.q.copy(r["orig"+e]);let v=a.p.clone().sub(s.p),g=v.length();v.normalize();let p=(f*f-d*d+g*g)/(2*g),m=Math.sqrt(Math.max(0,f*f-p*p)),y=l.clone().sub(s.p);y.addScaledVector(v,-y.dot(v)).normalize(),o.p.copy(s.p).addScaledVector(v,p).addScaledVector(y,m),O2(s,u,o.p.clone().sub(s.p)),O2(o,h,a.p.clone().sub(o.p))}function B2(r,e,t,n){if(!n)return;let i=n.age-n.wait,s=n.hello,o=n.duration??(s?3.52:2.66);if(i<=0||i>=o)return;let a=n.glance,c=n.repeat,l=pr(i,.012,.16,o-.81,o-.53),u=pr(i,a?.13:.105,a?.77:.95,o-.66,o-.035),h=pr(i,.215,a?.9:1.13,o-.63,o),f=pr(i,a?.32:.56,a?.91:1.34,o-(a?.78:1.04),o-.2),d=s?pr(i,c?1.02:1.38,c?1.29:1.73,c?1.36:1.81,c?1.78:2.25):0,v=Math.sin(i*2.15+.6),g=r.Head,p=r.Neck,m=r.Chest,y=g.q.clone(),w=new k(...n.pos),[x,b]=s?[n.yaw,n.pitch]:Xh(w.clone().sub(g.p).add(new k(0,-29,0))),[S,T]=Xh(new k(0,0,1).applyQuaternion(y)),A=n.id==="01"||n.id==="02",_=Us(x,A?-157:-118,82),M=Us(b,-42,32),R=a?.55:1,L=S+Us((Us(_-(s?3.2:Math.sign(_-S)*7),A?-130:-108,65)-S)*R,-60,115),U=T+(M-T-(s?5.3:Math.sign(M-T)*4))*R-(s?c?3.5:5.1:2.3)*d,O=Us((L-S)*.32+Math.max(0,L)*.26,-14,a?24:48);r.Spine.q.premultiply(bc(O*.42*h));let z=bc(O*h,h*((s?2.6:1.15)+.43*v),h*(c?-.85:1.16)),K=m.p.clone(),H=p.p.clone(),Q=g.p.clone();m.q.premultiply(z);for(let ne of["L","R"])r["orig"+ne]=r["UpperArm"+ne].q.clone(),vM(r,ne,z,K);p.p.sub(K).applyQuaternion(z).add(K);let V=s?c?-3.2:4.15:-1.55,D=pr(i,.44,1.18,o-.52,o-.03),q=bc((L-S)*.63*u,(U-T)*.46*u,D*V*.35);p.q.premultiply(q),g.p.sub(H).applyQuaternion(q).add(p.p),g.q.slerp(bc(L+.69*v,U+.55*Math.sin(i*2.7),V*D-(c?-1:1)*1.9*d),u);let $=g.q.clone().multiply(y.clone().invert());for(let ne of["Jaw","BrowL","BrowR","EyeL","EyeR"])ip(r[ne],Q,$,g.p);let[le,B]=Xh(new k(0,0,1).applyQuaternion(g.q));for(let ne of[1,-1]){let ie=r[ne>0?"EyeL":"EyeR"],[fe,Ee]=s?[x,M]:Xh(w.clone().sub(ie.p)),Me=pr(i,1.02,1.1,1.42,1.53),P=Us(fe-le,A?-21:-15,15)+ne*(A?0:s?4.3:5.15)+(c?-.87:.82)*Me,Te=Us(Ee-B,-8,8)+.22*Math.sin(6.7*i);ie.q.slerp(g.q.clone().multiply(bc(P,Te)).multiply(gM),l),r[ne>0?"BrowL":"BrowR"].p.add(new k(0,(1.27+.32*ne)*pr(i,.17,.69,1.01,1.83),0).applyQuaternion(g.q))}let G=(c||a?0:pr(i,.045,.128,.156,.294))+pr(i,o-.816,o-.727,o-.691,o-.55),F=pr(i,.02,.42,o-.54,o-.056);for(let ne=0;ne<2;ne++){let ie=(.078+.093*f+(ne?.012:0))*F,fe=ie+(1-ie)*G,Ee=Math.max(F,G);t[ne*2]+=(Math.min(2*fe,2-2*fe)-t[ne*2])*Ee,t[ne*2+1]+=(Math.max(0,2*fe-1)-t[ne*2+1])*Ee,e[ne]+=((s?c?ne?.72:.87:ne?.87:.99:a?.19:.36)-e[ne])*f}e[4]+=(.27*Math.sin(6*i)+.18*Math.sin(i*3))*u,e[5]=.5+.5*Math.sin(i*3.7)*h+(e[5]-.5)*(1-h)}var _M=`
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
}`,yM=`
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
       rgb+=knit*(falloff*vec3(.039,.022,.012)*cord+vec3(.125,.055,.022)*velvet);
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
 if(detail==1.){
   float edgeLight=max(0.,1.-am-noonWeight-late-wet-ice);
   float warmSide=smoothstep(-.52,.68,dot(n,vec3(-.84,.42,.34)));
   float darkHair=smoothstep(380.,443.,P.y)*(1.-smoothstep(.15,.43,c.g));
   rgb+=edgeLight*(.65+.35*lamp)*(.16+.84*warmSide)*mix(vec3(.124,.043,.005),vec3(.058,.018,.002),day);
   rgb+=edgeLight*darkHair*(.3+.7*sun)*vec3(.092,.025,.004);
   rgb+=edgeLight*edge*sun*mix(vec3(.074,.086,.165),vec3(.162,.069,.023),day);
 }
 gl_FragColor=vec4(clamp(rgb,0.,1.),1.);
}`;function Ns(r,e){let t=r.array,n=new Uint32Array(e+1),i=new t.constructor(t.length);for(let s=0;s<t.length;s+=3)n[1+Math.min(t[s],t[s+1],t[s+2])]+=3;for(let s=1;s<=e;s++)n[s]+=n[s-1];for(let s=0;s<t.length;s+=3){let o=t[s],a=t[s+1],c=t[s+2],l=Math.min(o,a,c),u=n[l];i[u]=o,i[u+1]=a,i[u+2]=c,n[l]+=3}return new ot(i,1)}function rp(r){let e=r.morphAttributes.position;if(!r.morphTargetsRelative||!e?.length||e.length>8||r.morphAttributes.normal)return!1;let t=r.attributes.position.count,n=Array.from({length:3},()=>new Float32Array(4*t));for(let i=0;i<t;i++){let s=0;for(let o=0;o<e.length;o++){let a=e[o],c=a.getX(i),l=a.getY(i),u=a.getZ(i);if(c===0&&l===0&&u===0)continue;if(s===3)return!1;let h=n[s++],f=i*4;h[f]=c,h[f+1]=l,h[f+2]=u,h[f+3]=o}}return n.forEach((i,s)=>r.setAttribute("change"+s,new ot(i,4))),!0}function sp(r){let e=r.count,t=470.3833,n=i=>Math.min(1,Math.max(0,i));for(let i=0;i<e;i++){let s=t*r.getX(i),o=t*r.getY(i),a=t*r.getZ(i),c=n((o-769)/23),l=c*c*(3-2*c),u=n((Math.abs(s)-31)/10)*n((a-13)/11);(l||u)&&r.setXYZ(i,s*(1-l*.36*(1-u))/t,(o-u*n((o-748)/36)*24)/t,(a*(1-l*.43*(1-u))-u*n((o-747)/30)*9.5)/t)}}function z2(r,e,t,n,i=0,s,o=!1){let a=r.scene;a.position.set(632/270,0,623/270),e.add(a);let c=new ac(a),l=r.animations[0],u=c.clipAction(l);if(!l||l.duration<59.99)throw Error("Missing animation take");u.play(),c.update(0);let h=new k,f=new k,d=Array.from({length:5},()=>new k),v=[];a.traverse(N=>{if(!N.isSkinnedMesh)return;let de=N.material.map;de&&(de.anisotropy=4),N.frustumCulled=!1,N.userData.hit="I",N.userData.performer=!0;let me=new k(.22,.2,.34),ve=N.name==="Eyes",be=N.name==="Lids",Re=N.name==="Mouse",I=ve||be||Re,E=Re?3:ve?2:be?1.25:+!!de,j=yM.replace("uniform float hovered,detail;","uniform float hovered; const float detail="+E.toFixed(2)+";");N.material=new It({defines:I?{OCULAR:1}:{},side:I?Nt:$n,vertexShader:_M,fragmentShader:j,uniforms:{lcdA:t.lcdA,lcdB:t.lcdB,penBase:{value:h},penAxis:{value:f},pads:{value:d},skin:{value:de},detail:{value:Re?3:ve?2:be?1.25:+!!de},switches:t.switches,climate:t.climate,hovered:{value:0},tool:{value:me}}}),rp(N.geometry)&&(N.material.defines.LOCAL_SHAPES=1);let te=N.skeleton,pe=te.bones.length;pe*4+64<=i&&(te.boneTexture||te.computeBoneTexture(),N.material.defines.PALETTE_SIZE=pe,k2(N)&&(N.material.defines.ONE_BONE=1),N.material.uniforms.palette=D2(N)),v.push(N)});let g=v.find(N=>N.morphTargetInfluences?.length===6),p=s?L2(s,e,a,t):null,m=g.geometry.index,[y,w,x,b,S]=Hh(n,m.array).map(N=>new ot(N,1));if(o){let N=new Uint8Array(g.geometry.attributes.position.count);for(let de of[w,x,b,S])for(let me of de.array)N[me]=1;g.geometry.userData.mobileVertices=N}let T=g.geometry.attributes.position,A=T.count;p&&sp(T);let _=o?null:Ns(m,A),M=o?null:Ns(y,A),R=Ns(x,A),L=Ns(b,A),U=Ns(S,A),O=!0;function Y(N){let de=g.geometry;({original:m,far:y,nearDraw:_,wideDraw:M}=N),g.geometry=N.g,o=!1,de.dispose()}function z(N,de=!1){o&&N!==2&&N!==3&&N!==4&&N!==5&&(N=3),g.geometry.setIndex(N===3?R:N===4?L:N===5?U:N===2?w:O?N?M:_:N?y:m)}let K=N=>{O=N},H=a.getObjectByName("Head"),Q=H.quaternion.clone(),V=new gt,D=new k,q=a.getObjectByName("MouseRoot"),$=["Thumb","Index","Middle","Ring","Little"].map(N=>a.getObjectByName(N+"03R")),le=wc.map(N=>a.getObjectByName(N)),B=v.find(N=>N.morphTargetInfluences?.length===6).morphTargetInfluences,G=new Float32Array(4),F=new k,ne=new gt,ie=new gt,fe=le.map(N=>({p:N.position.clone(),q:N.quaternion.clone()})),Ee=Object.fromEntries(wc.map(N=>[N,{p:new k,q:new gt}])),Me=R2(a),P=!1,Te=[],ce=[];function re(N,de=0,me,ve=0){p?.undo(),Me.undo(),P&&(le.forEach((be,Re)=>{be.position.copy(fe[Re].p),be.quaternion.copy(fe[Re].q)}),Te.forEach((be,Re)=>B[Re]=be),ce.forEach((be,Re)=>G[Re]=be),P=!1),H.quaternion.copy(Q),c.setTime(N*l.duration),Q.copy(H.quaternion),de&&H.quaternion.multiply(V.setFromEuler(new Ln(0,de*.42,-de*.23))),a.updateMatrixWorld(!0),me&&me.age>me.wait&&(P=!0,Te=B.slice(),ce=G.slice(),le.forEach((be,Re)=>{fe[Re].p.copy(be.position),fe[Re].q.copy(be.quaternion);let I=Ee[wc[Re]];I.p.setFromMatrixPosition(be.matrixWorld).multiplyScalar(270),I.q.setFromRotationMatrix(be.matrixWorld).normalize()}),B2(Ee,B,G,me),le.forEach((be,Re)=>{let I=Ee[wc[Re]];be.position.copy(be.parent.worldToLocal(F.copy(I.p).divideScalar(270))),be.quaternion.copy(be.parent.getWorldQuaternion(ie).invert().multiply(I.q)),be.updateWorldMatrix(!1,!1)}),a.updateMatrixWorld(!0)),Me.perform(N*1440,ve),p?.pose(N,me,de,Me.props),h.setFromMatrixPosition(q.matrixWorld).multiplyScalar(270),f.set(1,0,0).transformDirection(q.matrixWorld);for(let be=0;be<5;be++){let Re=$[be];d[be].set(0,(be<3?3.63:2.72)/270,0).applyMatrix4(Re.matrixWorld).multiplyScalar(270)}}return re(0),{business:Me.props,body:g,upgrade:Y,partial:()=>o,portrait:p,sort:K,local:!!g.material.defines.LOCAL_SHAPES,uniformRig:!!g.material.uniforms.palette,overview:z,update:re,parts:v,hero:a,tip:q,clip:l,check:()=>({portrait:p?.check(),face:B.slice(),lid:G.slice(),bones:le.map(N=>N.getWorldPosition(F).multiplyScalar(270).toArray().concat(N.getWorldQuaternion(ne).toArray()))}),spot:()=>q.getWorldPosition(D).multiplyScalar(270).toArray()}}function V2(r,e,t){let n=0,i=0;e.userData.reach=r.business,e.userData.flex=s=>{n=s,r.update(s,i,e.userData.reaction,e.userData.variation),r.roomMotion?.()},t.userData.greet=()=>{let s=t.rotation.y-t.userData.r0.y;Math.abs(s-i)>1e-5&&(i=s,r.update(n,i,e.userData.reaction,e.userData.variation),r.roomMotion?.())}}async function H2(r,e,t){let n=new DataView(t),i=n.getUint32(0,!0);if(!i||i+4>=t.byteLength)throw Error("Missing body");let s=new Uint8Array(i+e.byteLength-4);s.set(new Uint8Array(t,4,i)),s.set(new Uint8Array(e,4),i);let o=new Blob([t.slice(4+i)]),a=Vh(await new Response(o.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),c=20+new DataView(a).getUint32(12,!0),l=JSON.parse(new TextDecoder().decode(new Uint8Array(a,20,c-20))),u=l.meshes[0].primitives[0],h=r.geometry,f=(b,S,T)=>{let A=l.accessors[b],_=l.bufferViews[A.bufferView];if(A.count*T*S.BYTES_PER_ELEMENT!==_.byteLength)throw Error("Unexpected shape");return new S(a,c+8+_.byteOffset,A.count*T)},d=f(u.indices,Uint16Array,1),[v,...g]=Hh(s.buffer,d),p=h.attributes.position.count,m=new Uint8Array(p);for(let b of g)for(let S of b)m[S]=1;if(!d.length||!v.length||!d.every(b=>b<p)||!v.every(b=>b<p))throw Error("Invalid indices");let y=new yn,w={POSITION:"position",NORMAL:"normal",TEXCOORD_0:"uv",JOINTS_0:"skinIndex",WEIGHTS_0:"skinWeight"};for(let[b,S]of Object.entries(u.attributes)){let T=w[b],A=h.attributes[T],_=A.itemSize,M=f(S,A.array.constructor,_);if(M.length!==A.array.length)throw Error("Unexpected attribute");let R=new ot(M,_,A.normalized);if(T==="skinWeight"){let L=new rt;for(let U=0;U<p;U++)if(!m[U]){L.fromBufferAttribute(R,U);let O=1/L.manhattanLength();O===1/0?L.set(1,0,0,0):L.multiplyScalar(O),R.setXYZW(U,L.x,L.y,L.z,L.w)}}T==="position"&&sp(R);for(let L=0;L<p;L++)if(m[L])for(let U=L*_;U<L*_+_;U++)M[U]=A.array[U];y.setAttribute(T,R)}if(y.morphAttributes=h.morphAttributes,y.morphTargetsRelative=h.morphTargetsRelative,r.material.defines.LOCAL_SHAPES&&!rp(y))throw Error("Body shapes");y.setIndex(new ot(d,1));let x=new ot(v,1);return{g:y,original:y.index,far:x,nearDraw:Ns(y.index,p),wideDraw:Ns(x,p)}}function Sc(r){if(r<=0||r>=1)return r<=0?0:1;let e=.28,t=r>.5?1-r:r,n=t/e,i=(t<e?e*n*n*n*(1-.5*n):t-.5*e)/(1-e);return r>.5?1-i:i}function G2(r,e,t,n,i){let s={...r},o={...r,...e},a=0,c=i;function l(u,h,f,d){if(u===0||u===1){Object.assign(d,u?o:s);return}let v=Sc(u),g=x=>Math.min(h/x.w,f/x.h),p=g(s)*s.zoom,m=g(o)*o.zoom,y=Math.log(m/p),w=Math.abs(y)<1e-6?v:Math.expm1(-y*v)/Math.expm1(-y);for(let x of["x","y","z","yaw","a","w","h"]){let b=x==="x"||x==="y"||x==="z"?w:v;d[x]=s[x]+(o[x]-s[x])*b}d.zoom=p*Math.exp(y*v-n*16*v*v*(1-v)*(1-v))/g(d)}return{sample:l,resume:u=>{c=u},step(u,h,f,d){let v=Math.max(0,u-c);c=u;let g=Sc(a),p=Math.min(.167,.108+Math.max(0,v-56)*3e-4),m=Math.min(1,a+v/(1e3*t));if(Sc(m)-g>p){let w=a,x=m;for(let b=0;b<16;b++){let S=.5*(w+x);Sc(S)-g>p?x=S:w=S}m=w}a=m;let y=1-Sc(a);return(y<1e-5||v>150&&y<.006&&1-g<=.173)&&(a=1),l(a,h,f,d),a}}}function xM(r){let e=r.geometry,{position:t,skinIndex:n,skinWeight:i}=e.attributes,s=e.morphAttributes.position||[];if(!n||!i||!e.index||s.length&&!e.morphTargetsRelative)return null;let o=new Map,a=[],c=new Uint32Array(t.count),l=new Float64Array(3),u=new Float64Array(3);for(let h=0;h<t.count;h++){if(e.userData.mobileVertices&&!e.userData.mobileVertices[h])continue;let f=t.getX(h),d=t.getY(h),v=t.getZ(h),g=Math.floor(f*32)+Math.floor(d*32)*256+Math.floor(v*32)*65536,p=o.get(g);p||(p={id:a.length,bounds:[],bones:new Map},a.push(p),o.set(g,p)),c[h]=p.id,l[0]=u[0]=f,l[1]=u[1]=d,l[2]=u[2]=v;for(let y of s)for(let w=0;w<3;w++){let x=y.getComponent(h,w);l[w]-=Math.abs(x)*1.25,u[w]+=Math.abs(x)*1.25}let m=0;for(let y=0;y<4;y++){let w=i.getComponent(h,y);if(w<0)return null;if(!w)continue;m+=w;let x=n.getComponent(h,y),b=p.bones.get(x);b||(b=[x,1/0,1/0,1/0,-1/0,-1/0,-1/0],p.bones.set(x,b),p.bounds.push(b));for(let S=0;S<3;S++)b[S+1]=Math.min(b[S+1],l[S]),b[S+4]=Math.max(b[S+4],u[S])}if(Math.abs(m-1)>1e-5)return null}for(let h of a){h.bones=null;for(let f of h.bounds)for(let d=1;d<=3;d++){let v=.5*(f[d]+f[d+3]);f[d+3]-=v,f[d]=v}}return{cells:a,address:c,flags:new Uint8Array(a.length),indices:new WeakMap,generation:0,matrices:r.skeleton.bones.map(()=>new ke)}}function bM(r,e,t,n){let i=r[0]*e[1]+r[4]*e[2]+r[8]*e[3]+r[12],s=r[1]*e[1]+r[5]*e[2]+r[9]*e[3]+r[13],o=Math.abs(r[0])*e[4]+Math.abs(r[4])*e[5]+Math.abs(r[8])*e[6],a=Math.abs(r[1])*e[4]+Math.abs(r[5])*e[5]+Math.abs(r[9])*e[6];return(i-o>t?1:i+o<-t?2:0)|(s-a>n?4:s+a<-n?8:0)}function op(r){let e=new WeakMap,t=[],n=new ke,i=new ke;function s(a,c,l){if(a.right-a.left>=5.8&&a.top-a.bottom>=5.3)return 0;i.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse);let u=1.0001+4/c,h=1.0001+4/l,f=0;for(let d of r){if(!d.visible||d.morphTargetInfluences?.some(L=>L<-1.25||L>1.25))continue;let v=d.geometry,g=v.index;e.has(d)||e.set(d,xM(d));let p=e.get(d);if(!p)continue;let{cells:m,flags:y,matrices:w,address:x,indices:b}=p,S=d.skeleton;n.multiplyMatrices(i,d.matrixWorld).multiply(d.bindMatrixInverse);for(let L=0;L<w.length;L++)w[L].multiplyMatrices(n,S.bones[L].matrixWorld).multiply(S.boneInverses[L]).multiply(d.bindMatrix);let T=!1,A=15,_=0;for(let L=0;L<m.length;L++){let U=15;for(let O of m[L].bounds)if(U&=bM(w[O[0]].elements,O,u,h),!U)break;y[L]!==U&&(y[L]=U,T=!0),A&=U,_|=U}if(T&&p.generation++,!_)continue;let M=0,R=g;if(!A){b.has(g)||b.set(g,{buffer:new ot(new g.array.constructor(g.count),1).setUsage(ks),generation:-1});let L=b.get(g);if(R=L.buffer,L.generation!==p.generation){let U=g.array,O=R.array,Y=U.length,z=0;for(let K=0;K<U.length;K+=3){let H=U[K],Q=U[K+1],V=U[K+2];y[x[H]]&y[x[Q]]&y[x[V]]||((O[M]!==H||O[M+1]!==Q||O[M+2]!==V)&&(M<Y&&(Y=M),O[M]=H,O[M+1]=Q,O[M+2]=V,z=M+3),M+=3)}if(L.count=M,L.generation=p.generation,z>Y){for(let K of R.updateRanges)Y=Math.min(Y,K.start),z=Math.max(z,K.start+K.count);R.clearUpdateRanges(),R.addUpdateRange(Y,z-Y),R.needsUpdate=!0}}else M=L.count}M!==g.count&&(f+=(g.count-M)/3,t.push([v,g,v.drawRange.start,v.drawRange.count]),v.setIndex(R),v.setDrawRange(0,M))}return f}function o(){for(let[a,c,l,u]of t)a.setIndex(c),a.setDrawRange(l,u);t.length=0}return{apply:s,restore:o}}function W2({t:r,icon:e,enter:t,leave:n,audible:i}){let s=M=>document.getElementById(M),o=s("verticalPoster"),a=s("verticalSrc"),c=s("vertical"),l=s("verticalPlayer"),u=s("backToRoom"),h=s("verticalFail"),f=s("verticalPlay"),d=s("verticalRetry"),v=null,g=!1,p=0,m=()=>r("\u0412\u0438\u0434\u0435\u043E \u0434\u043B\u044F \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430","Portrait film"),y=(Number(a.dataset.bytes)/1e6).toFixed(1),w=()=>r("\u0414\u0432\u0430 \u0440\u0430\u043A\u0443\u0440\u0441\u0430","Two angles");function x(){if(a.dataset.src)return a.dataset.src;if(v)return v;let M=a.textContent,R=[];for(let L=0;L<M.length;L+=65536){let U=M.slice(L,L+65536);R.push(Uint8Array.fromBase64?Uint8Array.fromBase64(U):Uint8Array.from(atob(U),O=>O.charCodeAt(0)))}return v=URL.createObjectURL(new Blob(R,{type:"video/mp4"})),a.textContent="",v}function b(){c.open&&(h.hidden=!1,f.hidden=!0,l.hidden=!0)}function S(){let M=++p;f.hidden=!0,o.hidden=!0,h.hidden=!0,l.hidden=!1;try{l.src=x(),l.play().catch(R=>{if(!(!c.open||p!==M)){if(R.name==="NotAllowedError"){l.controls=!0;return}R.name!=="AbortError"&&b()}})}catch{b()}}function T(M){if(c.open)return;g=M;let R=g||i();t(g),u.innerHTML=e("cross")+r("\u0412 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0443\u044E","Open studio"),s("verticalTitle").textContent=w(),s("verticalMessage").textContent=r("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0444\u0438\u043B\u044C\u043C.","The film could not be loaded."),d.textContent=r("\u041F\u043E\u043F\u0440\u043E\u0431\u043E\u0432\u0430\u0442\u044C \u0435\u0449\u0451 \u0440\u0430\u0437","Try again"),l.setAttribute("aria-label",w()),l.muted=!R,f.innerHTML=e("play")+r("\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0441\u043E \u0437\u0432\u0443\u043A\u043E\u043C","Play with sound"),o.hidden=!g,g&&(o.src=a.dataset.poster),h.hidden=!0,f.hidden=!g,l.hidden=g,c.showModal(),g?f.focus():S()}l.onerror=b,d.onclick=f.onclick=S,u.onclick=()=>c.close();let A=()=>{p++,o.hidden=!0,l.pause(),l.removeAttribute("src"),l.load(),n(g)};c.addEventListener("close",A);let _=()=>{document.hidden&&c.open&&l.pause()};return document.addEventListener("visibilitychange",_),{dispose(){document.removeEventListener("visibilitychange",_),c.removeEventListener("close",A),l.onerror=d.onclick=f.onclick=u.onclick=null},get open(){return c.open},route:()=>T(!0),button(M){let R=document.createElement("button");return R.id="playVertical",R.innerHTML=e("phone")+"<span>"+m()+"</span><small>"+r("40 \u0441 \xB7 "+y.replace(".",",")+" \u041C\u0411","40 s \xB7 "+y+" MB")+"</small>",R.onclick=L=>{L.stopPropagation(),M.close(),T(!1)},R}}}var X2={wide:[1670,768,255.54333,654.72],mark:[155,529,265,524],smile:[305,592,371,610],leap:[236,316,338,568],hills:[395,1075,358,363],desk:[638,451,316,536],nightfall:[1670,768,255.54333,654.72],hair:[248,598,358,630],tea:[313,550,340,631],close:[350,574,336,627]};var qi={labels:["birds","garden","town","rain","snow","cricket","glide","clock","score"],levels:[.82,.81,.27],scenes:[[.27945,.05625,.06825,0,0,0,.3016,.0408,.444222],[.04554,.2295,.2093,0,0,0,.3744,.051,.436563],[.067,.099,.188,0,0,.07,.32,.138,.587],[0,.05,.135,0,0,.164,.32,.138,.523],[0,0,.07189,0,.06889,.1185,.1664,.1734,.29716919999999997],[0,0,.065,.196,.042,0,.32,.138,.601],[0,0,.058,0,.194,0,.32,.138,.405]],keyFrames:[151,180,302,420,536,757,861,892,1037,1117,1288,1386],mouse:[[40,47],[89,110],[145,150],[207,235],[272,277],[307,341],[352,357],[384,389],[563,587],[747,785],[820,825],[931,971],[1006,1011],[1054,1082],[1191,1229],[1266,1271]]};function q2(r,e=()=>{}){let t,n=[],i=[0,1,0,0,0],s,o,a,c,l=[],u=[],h={},f,d=!1,v=!1,g=!1,p=!0,m=!1,y=qi.levels.slice(),w=-1,x=0,b=qi.scenes[2],S=0,T=-10,A=0,_=0,M=!1,R=!1,L=!1,U=[],O=null,Y=0,z=[...qi.labels,"key","guitar"],K=new Set,H=re=>document.getElementById(re),Q=(re,N,de=.033)=>{Math.abs((re.targetValue??-1)-N)<15e-5||(re.targetValue=N,re.gain.setTargetAtTime(N,s.currentTime,de))};function V(re,N=0){let de=s.createGain();return de.gain.value=N,de.connect(re),de}function D(){if(o){Q(o,g&&v&&!M&&!L?3.36:0,.024),n.forEach((re,N)=>Q(re,i[N],.115)),l.forEach((re,N)=>Q(re,y[N]*(N!==2||p?1:0),.046));for(let re=0;re<u.length;re++){let N=b[re];re===6&&(N*=x),re===8&&(N*=1-S*.28),re<6&&(N*=1+S*.36),Q(u[re],N,re===6?.026:.086)}}}async function q(){let re=H("samples").textContent.trim(),N=re?JSON.parse(re):null;async function de(be){let Re;if(N){let E=N[be];Re=Uint8Array.fromBase64?Uint8Array.fromBase64(E):Uint8Array.from(atob(E),j=>j.charCodeAt(0))}else{let E=await fetch("./assets/amber52/"+be+".mp3");if(!E.ok)throw Error("Missing audio "+be);Re=new Uint8Array(await E.arrayBuffer())}let I=await s.decodeAudioData(Re.buffer);if(!I.length||I.numberOfChannels<1)throw Error("Invalid recording "+be);return[be,I]}let me=[await de("score")],ve=z.filter(be=>be!=="score");for(let be=0;be<ve.length;be+=2){let Re=await Promise.all(ve.slice(be,be+2).map(de));me.push(...Re)}h=Object.fromEntries(me),u=qi.labels.map((be,Re)=>V(Re<6?t:l[Re<8?1:2])),$(e()??0),H("samples").textContent="",v=!0}function $(re){for(let de of U)de.stop(),de.disconnect();let N=s.currentTime+.018;Y=N-re,U=qi.labels.map((de,me)=>{let ve=s.createBufferSource();return ve.buffer=h[de],ve.loop=!0,ve.connect(u[me]),ve.start(N,re%ve.buffer.duration),ve})}function le(re,N){if(L=N,re!==null&&(w=T=-10),!!v){for(let de of K)de.stop();re!==null?(O===null&&(O=Math.max(0,s.currentTime-Y)),N||$(re)):O!==null&&($(O),O=null),D()}}function B(){let re=window.AudioContext||window.webkitAudioContext,N=matchMedia("(max-width: 600px), (pointer:coarse)").matches||navigator.deviceMemory<=4;try{s=new re(N?{sampleRate:24e3}:{})}catch{s=new re}a=s.createDynamicsCompressor(),a.threshold.value=-5,a.knee.value=4,a.ratio.value=8,a.attack.value=.003,a.release.value=.15,c=s.createAnalyser(),c.fftSize=2048,a.connect(c),c.connect(s.destination),o=V(a),l=[V(o),V(o),V(o)],t=s.createGain(),n=[[60,7e3,null,0,0,-6],[73,4800,"peaking",3630,-2.5,-1.7],[81,4080,"peaking",3670,-3.7,-1],[70,5e3,"highshelf",2e3,-2,-.6],[112,3700,"lowshelf",350,-2,-2]].map(([me,ve,be,Re,I,E],j)=>{let te=t;function pe(Ue,we,Oe=0){let Ne=s.createBiquadFilter();Ne.type=Ue,Ne.frequency.value=we,Ne.Q.value=Ue==="peaking"?j===1?1.4:1.2:-3.0103,Ne.gain.value=Oe,te.connect(Ne),te=Ne}pe("highpass",me),pe("lowpass",ve),be&&pe(be,Re,I);let ae=V(l[0],i[j]);return te.connect(V(ae,Math.pow(10,E/20))),ae})}let G;function F(){clearTimeout(G),s&&(G=setTimeout(()=>{(!g||M)&&s.suspend().catch(()=>{})},190))}async function ne(re){if(g=re,d=!1,clearTimeout(G),!g){D(),F(),r();return}try{s||B(),v&&e()!==void 0&&!L&&$(e());let N=s.resume();f||(f=q().catch(de=>{throw f=null,de})),r(),await Promise.all([N,f]),D()}catch(N){d=!0,g=!1,F(),console.warn("Sound unavailable",N.message)}r()}function ie(re,N,de=0,me=1){if(!v||!g||M||L||!y[1])return;let ve=s.createBufferSource(),be=V(l[1],N);ve.buffer=h[re],ve.playbackRate.value=me,ve.connect(be),K.add(ve),ve.onended=()=>{K.delete(ve),ve.disconnect(),be.disconnect()},ve.start(s.currentTime+de),re==="key"?A++:_++}function fe(re,N,de){if(x=de?N*N:0,de&&w>=0&&re>w&&re-w<48){let me=ve=>ve>w&&ve<=re;qi.keyFrames.some(me)&&ie("key",.41);for(let[ve,be]of qi.mouse)me(ve)&&ie("key",.285,0,1.66),me(be)&&ie("key",.202,me(ve)?.075:0,1.93)}w=re,D()}function Ee(re){let[N,de,me,ve,be,,,Re]=re,I=Math.min(1,Math.max(0,be-.94*N-de-.28*Re-.14*ve)),E=Math.max(0,1-I-N-de-me-ve-Re),j=[N,de,I,E,me,Re,ve];i=[N+de+me,I,E,Re,ve],b=qi.labels.map((te,pe)=>j.reduce((ae,Ue,we)=>ae+Ue*qi.scenes[we][pe],0)),D()}function Me(){let re=0;if(c){let N=new Float32Array(c.fftSize);c.getFloatTimeDomainData(N);for(let de of N)re=Math.max(re,Math.abs(de))}return{...P(),weather:i.slice(),trackTime:s?s.currentTime-Y:0,tracks:u.length,buffers:Object.keys(h).length,peak:re,scene:b,glide:x,keys:A,plucks:_,hidden:M,clock:s?.currentTime||0,sampleRate:s?.sampleRate||0,context:s?.state||"off"}}function P(){return{on:g,ready:v,radio:p,levels:y.slice(),failed:d,busy:g&&!v}}async function Te(){!g||!y[2]?(p=!0,y[2]||(y[2]=qi.levels[2]),await ne(!0)):(p=!p,D(),r())}function ce(){M=R||document.hidden,s&&(D(),M?F():g&&(clearTimeout(G),s.resume().catch(()=>{g=!1,r()})))}return document.addEventListener("visibilitychange",ce),{external:re=>{R=re,ce()},sample:Me,pose:fe,status:P,switchAir:Ee,toggleRadio:Te,enable:ne,movie:le,volume:(re,N)=>{y[re]=Math.min(1,Math.max(0,N)),re===2&&(p=N>0),D(),r()},focus:re=>{S=+re,D()},guitar:(re=-1)=>{if(!v||!g||M||!y[1]||s.currentTime-T<.055)return;T=s.currentTime,[82.4069,110,146.8324,195.9977,246.9417,329.6276].forEach((de,me)=>{(re<0||re===me)&&ie("guitar",re<0?.124:.24,re<0?.054*me:0,de/97.55)})},reset:()=>{y=qi.levels.slice(),p=!0,D(),r()}}}var pi=[{name:"Morning",ru:"\u0423\u0442\u0440\u043E",en:"Morning",v:[1,0,0,0,.94,1,1,0,.51,.42,.45,.24,.17,.24]},{name:"Day",ru:"\u0414\u0435\u043D\u044C",en:"Day",v:[0,1,0,0,1,1,1,0,.37,.54,.57,.119,.23,.3]},{name:"Sunset",ru:"\u0417\u0430\u043A\u0430\u0442",en:"Sunset",v:[0,0,0,0,1,1,1,0,.243,.138,.182,.108,.058,.103]},{name:"Evening",ru:"\u0412\u0435\u0447\u0435\u0440",en:"Evening",v:[0,0,0,0,0,1,1,0,.131,.091,.205,.037,.038,.09]},{name:"Night",ru:"\u041D\u043E\u0447\u044C",en:"Night",v:[0,0,1,0,0,1,1,0,.061,.092,.199,.012,.019,.061]},{name:"Rain",ru:"\u0414\u043E\u0436\u0434\u044C",en:"Rain",v:[0,0,0,0,.28,1,1,1,.188,.273,.317,.049,.089,.13]},{name:"Snow",ru:"\u0421\u043D\u0435\u0433",en:"Snow",v:[0,0,0,1,.14,1,1,0,.31,.355,.5,.102,.126,.244]}];var TM=`
varying vec2 pane;
void main(){
 pane=position.xy;
 vec3 p=vec3(1074.884,391.,315.37)+vec3(pane.x*.70710678,pane.y,pane.x*.70710678);
 gl_Position=projectionMatrix*viewMatrix*vec4(p/270.,1.);
}`,AM=`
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
}`;function Y2(r,e){let t=new It({vertexShader:TM,fragmentShader:AM+`
void main(){gl_FragColor=atmosphere();}`,uniforms:{seconds:r.clock,switches:r.switches,climate:r.climate},depthWrite:!1,transparent:!0,side:Nt,forceSinglePass:!0}),n=new yt(new ui(550,316),t);return n.name="Rain and snow behind the window",n.userData.airFX=!0,n.frustumCulled=!1,n.renderOrder=3,e.add(n),n}var mi=60,ap=[[0,"wide",30,0,1650,1480,768,255.54333,654.72,1,1.065,"\u0417\u0430\u043A\u0430\u0442","Sunset"],[8,"mark",25,-34,238,151,523,266,541,1,1.092,"\u041F\u0440\u0430\u0432\u043A\u0430 \u043F\u043E\u0437\u044B","Adjusting a pose"],[16,"smile",14,-31,474,345,568,334,616,1,1.045,"\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F","Reviewing motion"],[25,"hair",10,-38,375,275,594,362,635,1,1.046,"\u041F\u0440\u044F\u0434\u044C","A loose curl"],[30,"leap",14,54,306,191,316,338,568,1,1.05,"\u041F\u0440\u044B\u0436\u043E\u043A \u043B\u0438\u0441\u044B","Fox leap"],[35,"hills",14,-29,736,460,1057,398,326,1,1.088,"\u0417\u0430 \u043E\u043A\u043D\u043E\u043C","The window"],[40,"tea",13,-29,421,326,554,342,637,1,1.04,"\u0413\u043B\u043E\u0442\u043E\u043A \u0447\u0430\u044F","A sip of tea"],[50,"desk",27,23,735,460,443,323,552,1,1.036,"\u0417\u0430 \u0440\u0430\u0431\u043E\u0442\u043E\u0439","At work"],[54.5,"nightfall",30,0,1650,1480,768,255.54333,654.72,1.052,1,"\u0412\u0435\u0447\u0435\u0440","Evening"]],j2=r=>{let e=Math.min(1,Math.max(0,r));return e*e*e*(10+e*(6*e-15))};function lp(r,e=!1,t=0,n=0){let i=ap.findLastIndex(O=>O[0]<=r),[s,o,a,c,l,u,h,f,d,v,g,p,m]=ap[i],y=ap[i+1]?.[0]??mi,w=j2((r-s)/(y-s)),x=e?1:v+(g-v)*w,b=t===1?[30,0,1650,1480,768,255.54333,654.72]:[13,-31,436,337,569,340,630],[S,T,A,_,M,R,L]=t?b:[a,c,l,u,h,f,d],U=R-62/.96;return{index:i,key:t===1?"wide":t===2?"close":o,ru:p,en:m,zoom:t?1:x,weight:n?n-1:j2((r-33.5)/11.5),pan:!t&&!e&&w>0&&w<1,camera:{x:M,y:512-U*.96+L*.28,z:U*.28+L*.96,w:A,h:_,a:S,yaw:T,zoom:t?1:x}}}function Z2(){let r=new Oo,e=[];for(let t=0;t<=mi*24;t++)t&&r.step(1/24,!0),e.push({frame:r.frame,air:r.air,pluck:r.pluck,picked:r.picked,response:r.response?{...r.response}:null});return t=>{let n=Math.max(0,Math.min(mi,t))*24,i=Math.floor(n),s=e[i],o=new Oo;return Object.assign(o,s),s.response&&(o.response={...s.response}),n!==i&&o.step((n-i)/24,!0),o}}var K2=[20,22,32,38,43,45,46,50,63,68,94],J2=`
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
   p.x+=drift*(86.+22.*farBank)+sin(2.*u)*9.;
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
}`,Tc=`
uniform vec3 displayBounce;uniform vec3 tea;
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
 if(p.y>244.&&p.y<254.&&p.x<710.){
   vec2 d=p.xz-vec2(449.,676.);
   float pool=1.-smoothstep(26.,42.,length(d));
   float shadow=1.-smoothstep(4.,39.,length(d-tea.xz*.78));
   rgb*=1.-.37*pool-.21*shadow*(1.-smoothstep(3.,96.,tea.y));
   vec2 phone=mat2(.866,.5,-.5,.866)*(p.xz-vec2(316.,781.));
   rgb*=1.-.32*(1.-smoothstep(1.,11.,length(max(abs(phone)-vec2(36.,18.),0.))));
   vec2 light=(p.xz-vec2(424.,547.))/vec2(176.,115.);
   rgb+=displayBounce*max(0.,1.-dot(light,light))*(1.-.5*day);
 }
 return rgb;
}
`,$2=`
uniform vec3 origin;uniform float flow;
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
  p=origin+side*quad.x*48.+vec3(0.,.5+.5*quad.y,0.)*115.;
  typeAlpha=vec2(0.,flow);warmth=1.;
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
}`,Q2=`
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
 return vec4(mix(vec3(.90,.82,1.),vec3(1.,.926,.753),day),min(.48,haze*fade*1.41)*teacup*typeAlpha.y);
}`;function eg(r,e){let t=[];for(let o=0;o<166;o++)for(let[a,c]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])t.push(a,c,o);let n=new yn;n.setAttribute("position",new Jn(t,3));let i=new It({vertexShader:$2,fragmentShader:Q2+`
void main(){gl_FragColor=mist(switches.x);}`,uniforms:{seconds:r.clock,switches:r.switches,origin:{value:new k(449,290,676)},flow:{value:1},teacup:{value:1}},transparent:!0,depthWrite:!1,side:Nt,forceSinglePass:!0}),s=new yt(n,i);return s.name="Dust in the light and tea steam",s.userData.airFX=!0,s.frustumCulled=!1,s.renderOrder=10,e.add(s),s}function tg(r,e,t,n,i,s,o,a){let c=i.filter(g=>g.material?.uniforms?.tablet?.value===1),l=new Pn(s,o,{samples:4,depthTexture:new es(s,o,Gi)}),u=new Pn(s,o),h=new yt(new ui(2,2),new It({uniforms:{z:{value:l.depthTexture}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform highp sampler2D z; void main(){float v=texelFetch(z,ivec2(gl_FragCoord.xy),0).r;uint n=uint(v*16777215.);gl_FragColor=vec4(float(n&255u),float((n>>8)&255u),float((n>>16)&255u),255.)/255.;}"}));h.frustumCulled=!1;let f=new Uint8Array(s*o*4),d=g=>{r.readRenderTargetPixels(g,0,0,s,o,f);let p="";for(let m=0;m<f.length;m+=32768)p+=String.fromCharCode(...f.subarray(m,m+32768));return btoa(p)},v=[];e.traverse(g=>{g.visible&&(g.userData.airFX||[20,32,38,43,63,68,93,94].includes(g.material?.uniforms?.part?.value))&&v.push(g)});for(let g of v)g.visible=!1;c[0].material.uniforms.baking.value=1,n.hero.visible=!1;for(let g of c)g.material.uniforms.tablet.value=-1;e.background=new Ge(a?2103343:4400952);try{return r.setRenderTarget(l),r.render(e,t),r.setRenderTarget(u),r.render(h,t),r.setRenderTarget(null),{w:s,h:o,color:d(l),depth:a?"":d(u),view:t.matrixWorldInverse.toArray(),projection:t.projectionMatrix.toArray(),display:c[0].matrixWorld.clone().invert().toArray(),switches:c[0].material.uniforms.switches.value.toArray()}}finally{r.setRenderTarget(null),c[0].material.uniforms.baking.value=0,e.background=null,n.hero.visible=!0;for(let g of v)g.visible=!0;for(let g of c)g.material.uniforms.tablet.value=1;l.dispose(),u.dispose(),h.geometry.dispose(),h.material.dispose()}}function ng(r){let e=new ke,t=new WeakMap,n=[];function i(o,a,c){let l=0;for(let u of r){let h=u.geometry,f=h.index;if(!u.visible||f.count<1500)continue;let d=t.get(h),v=h.attributes.position;if(!d){let T=Math.max(f.count,u.userData.ranges.reduce((_,M)=>_+M[1],0));d={dst:new ot(new Uint16Array(T),1).setUsage(ks),x:new Float32Array(v.count),y:new Float32Array(v.count)},t.set(h,d)}let{dst:g,x:p,y:m}=d,y=f.array,w=g.array,x=v.array,b=e.multiplyMatrices(o,u.matrixWorld).elements;for(let T=0,A=0;T<v.count;T++,A+=3){let _=x[A],M=x[A+1],R=x[A+2];p[T]=(b[0]*_+b[4]*M+b[8]*R+b[12])*a,m[T]=(b[1]*_+b[5]*M+b[9]*R+b[13])*c}let S=0;for(let T=0;T<y.length;T+=3){let A=y[T],_=y[T+1],M=y[T+2],R=p[A],L=m[A],U=p[_],O=m[_],Y=p[M],z=m[M];Math.min(R,U,Y)>a+2||Math.max(R,U,Y)<-a-2||Math.min(L,O,z)>c+2||Math.max(L,O,z)<-c-2||(w[S++]=A,w[S++]=_,w[S++]=M)}S!==f.count&&(l+=(f.count-S)/3,g.clearUpdateRanges(),S&&g.addUpdateRange(0,S),g.needsUpdate=!0,n.push([h,f]),h.setIndex(g),h.setDrawRange(0,S))}return l}function s(){for(let[o,a]of n)o.setIndex(a),o.setDrawRange(0,1/0);n.length=0}return{apply:i,restore:s}}function ig(r,e,t=!1,n=()=>0,i=()=>!1,s=()=>!1){let o=[],a=0,c=!1,l=0,u=0,h=!1,f=!1,d=0,v=!1,g=0,p=0,m=0,y=0,w=!1,x=0,b=0,S=0,T=0,A=0,_=!1,M=0,R=!1,L=0,U=!1,O=s(),Y=()=>performance.now();function z(){!a&&!document.hidden&&!f&&(c||o.length)&&(a=requestAnimationFrame(V))}function K(){c&&l++,c=!0,z()}function H(){O=s(),v=!1,g=p=m=y=0,x=T=A=b=0,_=w=R=U=!1,M=L=0}function Q(){for(let q of o)r.deleteSync(q.sync);o.length=0,H()}function V(){if(a=0,document.hidden||f)return;for(;o.length;){let $=o[0],le=r.clientWaitSync($.sync,0,0);if(le===r.TIMEOUT_EXPIRED)break;if(le===r.WAIT_FAILED){h=!0,Q(),c=!0;break}r.deleteSync($.sync),o.shift();let B=Y(),G=B-$.end;if($.done?.(B),$.visible&&$.reused){let F=B-$.begin,ne=s();m=ne&&F>48?m+1:0,y=ne&&F>88?y+1:0,g=F>155?g+1:0,p=F<(ne?43:56)?p+1:0,(g>=2||y>=4||m>=4)&&(v=!0),!ne&&p>=32&&(v=!1),M=F>85?M+1:0,(M>=2||m>=4)&&(R=!0,L=0,_=!1),O&&(!ne||p>=5&&m===0&&!R&&!v?(R=v=O=!1,U=!0):(v||R)&&(O=!1,R=v=!0)),L=R&&B-$.begin<25?L+1:0,L>=45&&(L=0,R=v=!1,U=!0)}if($.visible&&!$.reused){let F=B-$.begin;F>80&&(w=!0),F<42&&(w=!1),x=F<21?x+1:0,b=B,T=F<27?T+1:0,A=F>44?A+1:0,T>=8&&!R&&!O&&!v&&(_=!0),A>=2&&(_=!1)}}let q=t&&o.length===1&&x>=8&&Y()-b<50&&o[0].visible&&!o[0].reused&&o[0].epoch===n()&&Y()-o[0].begin<19;if(c&&!i()&&(!o.length||q)){q&&(x=0,S++),c=!1;let $=Y(),le=n(),B=e({id:++d,begin:$,combined:l,blocked:u,depth:o.length+1,high:_,costly:w,slow:R||O&&s(),severe:v||O&&s(),admitted:S,recovered:U});if(U=!1,l=u=0,!h){let G=r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE,0);G?(r.flush(),o.push({...B,begin:$,epoch:le,sync:G,end:Y(),visible:!0})):h=!0}}else c&&u++;z()}function D(){H(),a&&cancelAnimationFrame(a),a=0;for(let q of o)q.visible=!1}return document.addEventListener("visibilitychange",()=>document.hidden?D():K()),r.canvas.addEventListener("webglcontextlost",()=>{f=!0,D(),o.length=0}),r.canvas.addEventListener("webglcontextrestored",()=>{f=h=!1,H(),K()}),{request:K,info:()=>({busy:!!(c||o.length),severe:v,limit:t?2:1,adaptive:t,admitted:S,costly:w,depth:o.length,seq:d,high:_,failed:h,blocked:u,combined:l})}}function rg(){let r=2171955,e=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,t=256,n=new Uint8Array(t*t*4);for(let o=0;o<n.length;o+=4){n[o]=n[o+1]=128,n[o+2]=255*e();let a=o/4%256,c=o>>10,l=(a+(c>>3)%2*4)%8,u=c%8,h=Math.cos((u+1.93*Math.abs(l-4))*.785398);n[o+3]=130+68*h+25*Math.cos(l*1.5708)+22*(e()-.5)}function i(o,a,c,l,u,h){for(let f=0;f<a;f++){let d=e()*t,v=e()*t,g=c*(.32+.69*e()),p=l*(.38+.72*e()),m=(e()-.5)*u,y=(e()-.5)*.49,w=17+221*e(),x=.18+.8*e();for(let b=-Math.ceil(p);b<=p;b++){let S=(1-.12*e())*h,T=b*y,A=Math.sqrt(Math.max(0,1-b*b/(p*p)))*g,_=T-A*(.82+.27*e()),M=T+A*(.81+.23*e()),R=(e()-.5)*x*36;for(let L=_;L<M;L++){let U=Math.floor(d+L)&255,O=Math.floor(v+b+L*m)&255,Y=(U+O*t)*4+o,z=S*Math.min(1,(L-_)*.55,(M-L)*.48);n[Y]+=z*(w+R-n[Y])}}}}i(0,540,37,8,.35,.74),i(0,1080,21,3,.43,.48),i(1,1590,16,3.8,.56,.78),i(1,1950,9,1.8,.62,.47);let s=new Ar(n,t,t,Dn);return s.wrapS=s.wrapT=wr,s.magFilter=sn,s.minFilter=Ci,s.generateMipmaps=!0,s.needsUpdate=!0,s}var sg=`
 uniform sampler2D pigment;
 // Warm and cool brush planes are sampled at complementary frequencies.
 vec4 paint(vec2 plane){
  return texture2D(pigment,plane/233.)-vec4(.50);
 }
 vec3 stain(vec4 t,float day,float amount){
  vec3 warm=mix(vec3(.69,.66,1.),vec3(1.,.72,.46),day);
  return amount*(warm*(t.r+.62*t.g)+vec3(.53,.36,.33)*t.b*.34);
 }
`,og=`
 // Keep the hero reads bright while letting the edges of the room fall off.
 float key51=lamp*glow(p-vec3(353.,315.,614.),270.);
 float warm51=lamp*glow(p-vec3(310.,300.,659.),330.);
 float window51=glow(p-vec3(1020.,367.,377.),422.);
 float oc51=.34+.66*occl;
 float glaze51=dot(lit,vec3(.24,.57,.19));
 if(wall||wood||rug||fabric||cushion||part==85.||part==87.||part==32.||part==9.){
  vec2 coord=vLocal.xy;
  bool drape=part==9.&&base.r>base.g*2.0&&vLocal.x>153.&&vLocal.y>18.;
  bool cloth51=fabric||cushion||rug||part==85.||drape||part==32.;
  if(wood||part==87.){
   coord=abs(n.y)>.48?vLocal.xz:vec2(vLocal.x+.64*vLocal.z,vLocal.y);
   if(floorboard)coord=vLocal.zx;
   if(wood&&abs(n.y)<.48&&part!=69.)coord=coord.yx;
   float wash=.013*coord.x;
   coord.y+=1.75*sin(wash+coord.y*.022)+.64*sin(.043*coord.x);
   coord*=vec2(.71,1.59);
  }else if(wall){
   coord=mat2(.73,.68,-.68,.73)*coord;
  }else if(cloth51){
   coord=mix(vec2(vLocal.x+.5*vLocal.z,vLocal.y),vLocal.xz,smoothstep(.35,.76,abs(n.y)));
   if(part==32.)coord=vLocal.yx;
   if(rug)coord=mat2(.92,.393,-.393,.92)*vLocal.xz;
  }
  vec4 tint51=paint(coord);
  float balance=.62+.38*day;
  float dose=wood?.22:wall?.086:rug?.138:.111;
  lit+=stain(tint51,day,dose*balance*(.57+min(.64,glaze51)));
  if(wood||wall||part==87.){
   vec3 umber=mix(vec3(.096,.056,.139),vec3(.131,.036,.091),day);
   float dark=1.-smoothstep(.085,.69,glaze51);
   lit=mix(lit,umber,dark*.146*twilight);
   lit+=lastSun*vec3(.057,.023,.002)*sat(.37+warm51+.34*top)*oc51;
   lit+=indigo*vec3(.203,.068,.011)*warm51*oc51;
   if(wood){
    float bevel=4.*sat(n.y)*(1.-sat(n.y));
    lit+=bevel*mix(vec3(.104,.095,.135),vec3(.168,.1,.036),day)*(.37+.63*occl);
    lit*=1.-.12*smoothstep(-.35,.85,-n.y);
   }
   if(wall){
    lit*=1.-.21*twilight*(1.-sat(halos+key51));
    lit+=bulbs*vec3(.098,.034,.007)*halos;
    lit+=indigo*window51*vec3(.006,.02,.094);
   }
   if(floorboard){
    float seam=abs(fract((vLocal.x+.07)/60.)-.5)*60.;
    float groove=1.-smoothstep(.0,1.25+.42*fwidth(vLocal.x),30.-seam);
    lit*=1.-.148*groove;
    float glint=bell(p.xz,vec2(681.,1197.),vec2(310.,265.));
    lit+=glint*vec3(.25,.135,.038)*lastSun*(.46+.68*tint51.r)*oc51;
    lit+=indigo*vec3(.023,.055,.162)*bell(p.xz,vec2(892.,996.),vec2(355.,477.))*oc51;
   }
   if(part==71.){
    vec2 gap=abs(vec2(abs(vLocal.x)-139.,mod(vLocal.y-18.+66.,133.)-66.));
    lit*=1.-.21*(1.-smoothstep(5.,30.,gap.x))*(1.-smoothstep(3.,25.,gap.y));
   }
  }
  if(cloth51){
   vec2 fibre=coord;
   if(rug)fibre=vLocal.xz;
   if(drape)fibre=vec2(vLocal.x,vLocal.y-vLocal.z);
   if(part==85.)fibre=vec2(vLocal.x+.47*vLocal.z,vLocal.y-.48*vLocal.z);
   vec4 weave=paint(fibre*(rug?1.52:1.75));
   float rough=weave.b*.225+weave.a*.179+weave.g*.103;
   float sheen=pow(max(0.,1.-facing),2.);
   lit+=vec3(.95,.83,.76)*rough*(.38+.62*day)*(.54+glaze51);
   lit+=sheen*mix(vec3(.077,.086,.174),vec3(.201,.112,.083),day);
   if(rug){
     float gold=smoothstep(.37,.45,base.g);
     vec2 e=vec2(298.5,329.5)-abs(vLocal.xz);
     float bound=min(e.x,e.y);
     float thread=(e.x<e.y?vLocal.z:vLocal.x)*.91+.24*bound;
     float f=1.-smoothstep(1.3,4.,fwidth(thread));
     float selvage=1.-smoothstep(3.,6.,bound);
     lit+=vec3(.147,.093,.055)*selvage*(.5+.5*day)*(1.+f*sin(thread));
     lit+=vec3(.14,.074,.032)*dryLine(bound,15.,.62)*(.73+.27*day);
     lit*=1.-.085*(1.-gold);
     lit+=gold*vec3(.133,.087,.042)*(.33+.67*top)*(.56+.44*day);
     lit+=indigo*vec3(.026,.010,.057)*sat(.72+tint51.r);
   }
   if(drape||part==85.&&base.r>2.42*base.g&&vLocal.y>151.){
    float rib=cos(.631*fibre.x+.5*sin(.031*fibre.y));
    lit+=vec3(.097,.058,.037)*rib*(.76+.24*day);
    lit+=vec3(.075,.034,.011)*lastSun;
   }
   if(cushion||part==46.){
    lit+=vec3(.0,.028,.027)*top;
    lit*=1.-.19*(1.-top);
   }
   if(part==85.){
    float val=length((vLocal.yz-vec2(116.,-13.))/vec2(94.,117.));
    float seam=dryLine(val,.74,.009)*smoothstep(128.,154.,abs(vLocal.x));
    float thread=sin(.59*vLocal.y+.47*vLocal.z);
    lit+=seam*vec3(.188,.109,.067)*(.72+.28*thread);
    lit+=twilight*vec3(.068,.022,.03)*oc51;
   }
  }
 }
 if(plant&&vB.z>.002){
  vec2 leaf=vec2(vB.z,(vB.w-.502)*2.02);
  float mid=abs(leaf.y);
  float bend=leaf.x-.29*mid-.056*mid*mid;
  float lobe=abs(fract(bend*4.85)-.5);
  float line=(1.-smoothstep(.008,.025+.42*fwidth(mid),mid));
  float vein=(1.-smoothstep(.003,.051+.22*fwidth(bend),lobe))*(1.-mid);
  float mask=smoothstep(.01,.19,leaf.x)*(1.-smoothstep(.87,1.,leaf.x));
  float edge51=smoothstep(.78,.97,mid);
  float halfTone=smoothstep(-.055,.055,leaf.y);
  vec4 brush=paint(vLocal.xy*1.21);
  lit=mix(lit,lit*vec3(.58,.746,.766),(.28+.63*halfTone)*(.57+.43*day));
  lit+=vec3(.058,.034,.007)*(1.-leaf.x)*day;
  lit+=mix(vec3(.056,.097,.124),vec3(.235,.187,.041),day)*(edge51*.54+mask*(.84*line+.54*vein));
  lit+=stain(brush,day,.116);lit*=vec3(1.,.945,.975);
  lit*=.86+.25*mask;
 }
 if(part==32.)lit*=mix(vec3(1.),vec3(1.,.927,.873),lastSun);
 if(part==50.||part==40.||part==80.||part==61.||part==66.||part==93.||part==70.){
   lit+=vec3(.071,.032,.011)*warm51*twilight;
   lit+=vec3(.07,.041,.013)*twilight*edge;
 }
 // Shoulder roll-off preserves the warm chroma of the sunlit curtain and floor.
 if(part>=85.&&part<=94.){
   float spill51=glow(p-vec3(310.,205.,1226.),237.)*indigo*lamp;
   lit+=vec3(.206,.087,.019)*spill51*(.56+.61*top);
   if(part==85.)lit*=mix(vec3(1.),vec3(.90,.84,.91),lastSun);
  }
  if(part>=70.&&part<=83.){
   float onShelf=glow(p-vec3(1403.,205.,765.),163.)*indigo*lamp;
   lit+=vec3(.19,.084,.013)*onShelf;
  }
  lit+=vec3(.090,.039,.003)*key51*indigo;
 lit+=vec3(.006,.016,.085)*window51*indigo*oc51;
 lit+=twilight*(lit-vec3(.41,.36,.35))*vec3(.112,.097,.082);
 vec3 hot=max(lit-vec3(.875,.86,.81),vec3(0.));
 lit-=twilight*hot*hot/(hot+vec3(.163,.19,.205));
`;var qh={"0":[0,42],"1":[42,84],"2":[126,42],"3":[168,18588],"4":[18756,42],"5":[18798,1770],"6":[20568,264],"7":[20832,1440],"8":[22272,3048],"9":[25320,12624],"10":[37944,630],"11":[38574,348],"12":[38922,156],"13":[39078,138],"14":[39216,540],"15":[39756,144],"16":[39900,888],"17":[40788,306],"18":[41094,270],"19":[41364,264],"20":[41628,5838],"21":[47466,36],"22":[47502,1032],"23":[48534,1266],"24":[49800,180],"25":[49980,960],"26":[50940,1512],"27":[52452,282],"28":[52734,264],"29":[52998,108],"30":[53106,108],"31":[53214,312],"32":[53526,6780],"33":[60306,2916],"34":[63222,192],"35":[63414,48],"36":[63462,3630],"37":[67092,264],"38":[67356,4056],"39":[71412,156],"40":[71568,3324],"41":[74892,36],"42":[74928,96],"43":[75024,6378],"44":[81402,372],"45":[81774,1746],"46":[83520,636],"47":[84156,108],"48":[84264,1098],"49":[85362,54],"50":[85416,2679],"51":[88095,3528],"52":[91623,108],"53":[91731,429],"54":[92160,1218],"55":[93378,408],"56":[93786,306],"57":[94092,216],"58":[94308,246],"59":[94554,294],"60":[94848,54],"61":[94902,3330],"62":[98232,234],"63":[98466,54],"64":[98520,1728],"65":[100248,66],"66":[100314,27432],"67":[127746,648],"68":[128394,324],"69":[128718,10338],"70":[139056,186],"71":[139242,2742],"72":[141984,1980],"73":[143964,534],"74":[144498,528],"75":[145026,5379],"76":[150405,738],"77":[151143,840],"78":[151983,1314],"79":[153297,54],"80":[153351,492],"81":[153843,144],"82":[153987,174],"83":[154161,4410],"84":[158571,7722],"85":[166293,6474],"86":[172767,966],"87":[173733,1701],"88":[175434,606],"89":[176040,1002],"90":[177042,14472],"91":[191514,108],"92":[191622,402],"93":[192024,14646],"94":[206670,936]};var ag=[[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,343,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,343,198,215,286],[315,280,341,198,215,286],[315,279,340,198,216,286],[315,278,339,198,216,286],[315,278,339,198,216,286],[314,278,339,198,216,286],[314,277,338,198,216,287],[314,276,337,198,216,286],[314,276,337,198,216,287],[315,277,337,198,216,286],[316,277,338,198,216,286],[317,278,339,198,216,286],[317,279,340,198,216,286],[318,279,340,198,216,286],[318,279,340,198,216,286],[317,278,339,198,215,287],[317,278,339,198,215,287],[318,278,339,198,215,287],[318,278,339,198,215,286],[318,279,340,198,215,286],[318,279,340,198,216,286],[318,280,341,198,216,286],[318,280,342,198,216,286],[318,280,342,198,216,286],[317,280,342,198,216,287],[317,280,342,198,216,286],[317,279,342,198,216,286],[317,279,341,198,216,286],[316,279,341,198,216,287],[315,278,340,199,216,287],[312,279,340,199,216,287],[311,280,340,200,216,287],[310,280,340,200,216,287],[310,280,340,200,216,287],[310,280,340,200,216,287],[310,280,340,200,216,287],[310,280,340,200,217,288],[310,280,340,200,217,288],[310,280,340,200,217,288],[310,280,341,200,217,288],[311,281,341,200,217,288],[311,281,342,200,216,287],[311,281,342,200,216,287],[311,281,342,200,216,287],[312,282,343,200,216,287],[312,282,343,200,216,287],[312,282,343,200,216,287],[312,282,343,199,216,287],[312,282,343,199,216,287],[312,282,343,200,216,287],[313,282,343,200,216,287],[313,282,344,200,216,287],[313,282,344,200,216,287],[313,282,344,199,216,287],[313,283,344,199,216,287],[313,283,344,199,216,287],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,283,344,200,216,286],[313,282,344,200,216,286],[312,282,344,200,216,286],[312,282,344,200,216,286],[312,282,344,200,216,286],[312,282,344,200,216,286],[312,283,344,200,216,286],[312,283,344,200,216,286],[312,283,344,200,216,286],[312,283,345,200,216,286],[312,283,345,200,216,286],[312,283,345,200,216,286],[312,283,344,200,216,287],[312,283,344,200,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,200,216,287],[312,283,344,200,216,286],[312,283,344,200,216,286],[312,283,344,200,216,286],[312,283,344,200,216,286],[312,283,344,200,216,286],[312,283,344,200,216,286],[312,283,344,200,216,287],[312,283,344,200,216,287],[312,283,344,199,216,287],[312,283,344,199,216,287],[312,283,345,199,216,287],[312,283,344,199,216,287],[312,283,344,199,216,287],[312,283,344,199,216,287],[312,283,344,199,216,287],[312,283,344,199,216,287],[312,283,344,199,216,287],[312,283,344,199,216,287],[312,283,345,199,216,287],[312,283,344,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,345,199,216,287],[312,283,344,199,216,287],[312,283,344,199,216,287],[312,283,344,199,216,287],[312,283,344,199,216,287],[312,283,344,199,216,287],[312,282,344,199,216,287],[311,282,343,199,216,287],[311,281,343,199,216,287],[311,281,343,199,216,287],[311,281,343,199,216,287],[311,281,343,200,216,286],[311,281,343,200,216,286],[311,281,343,200,216,286],[311,281,343,200,216,286],[311,281,343,200,216,286],[311,281,343,200,216,286],[312,282,344,200,216,286],[312,282,344,200,216,286],[312,282,344,200,216,286],[312,282,344,200,216,286],[312,282,344,200,216,286],[312,282,344,200,216,286],[312,283,344,200,216,286],[312,283,345,200,216,287],[313,283,345,200,217,287],[313,283,345,200,217,287],[313,283,345,200,217,287],[313,283,345,200,217,287],[313,283,345,200,217,287],[313,283,345,200,217,287],[313,283,345,200,217,287],[313,283,345,200,216,286],[314,283,345,200,216,286],[314,283,345,200,216,286],[314,283,344,200,217,286],[314,283,344,200,217,287],[314,283,344,200,217,287],[314,283,343,200,217,287],[314,283,343,200,217,287],[314,283,343,200,217,287],[314,283,343,200,217,287],[314,282,343,200,216,287],[314,282,343,200,216,286],[313,282,342,200,216,286],[313,282,342,200,216,286],[313,282,342,200,216,286],[313,282,342,200,216,286],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,200,216,287],[313,282,342,200,216,287],[313,282,342,200,216,287],[313,282,342,200,216,287],[313,282,342,200,216,287],[313,282,342,200,216,287],[313,282,342,200,216,287],[313,282,342,200,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,200,216,287],[313,282,342,200,216,286],[313,282,342,200,216,286],[313,282,342,200,216,286],[313,282,342,200,216,286],[313,282,342,200,216,286],[313,282,342,200,216,286],[313,282,342,200,216,286],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[313,282,342,199,216,287],[314,281,342,199,216,287],[315,279,340,199,216,287],[316,278,339,199,217,287],[316,278,339,199,217,287],[316,278,340,199,217,287],[316,278,340,199,217,288],[316,278,340,199,217,288],[315,278,340,199,217,287],[315,278,340,199,217,287],[315,278,339,199,217,287],[315,277,339,199,217,287],[315,278,339,199,217,287],[315,277,339,199,217,287],[315,277,339,199,217,287],[315,277,339,199,217,287],[316,278,339,199,217,287],[317,278,339,199,217,287],[317,278,339,199,217,287],[317,278,339,199,217,287],[317,278,339,199,217,288],[317,278,339,199,217,287],[317,278,339,199,217,287],[316,277,339,199,216,287],[317,277,339,199,216,287],[317,278,339,199,216,287],[317,278,339,198,216,287],[317,278,340,199,216,287],[317,279,341,199,217,287],[317,279,342,199,217,287],[317,279,342,199,217,287],[316,279,342,199,217,288],[316,279,342,199,217,287],[316,279,342,199,217,287],[316,279,341,199,217,287],[316,278,341,199,217,287],[315,278,340,199,217,287],[315,278,339,199,217,287],[315,277,339,199,217,287],[316,277,339,199,217,287],[316,278,339,199,217,287],[317,278,339,199,217,287],[317,278,339,199,217,287],[317,278,339,199,217,287],[317,278,339,199,217,287],[317,278,339,199,217,287],[317,278,339,199,217,288],[316,277,339,199,217,287],[317,277,339,199,217,287],[317,278,339,199,217,287],[317,278,339,199,216,287],[317,278,340,199,217,287],[317,279,341,199,217,287],[317,279,342,199,217,287],[317,280,342,198,216,287],[317,280,342,198,216,287],[317,280,342,198,216,287],[317,280,342,198,216,287],[317,279,342,198,216,287],[316,279,341,198,216,287],[316,279,341,198,216,287],[316,278,340,198,216,287],[316,278,339,198,216,287],[316,278,339,198,216,287],[317,278,339,198,216,287],[317,279,339,198,216,287],[317,279,340,198,216,287],[317,279,340,198,216,287],[317,279,340,198,216,287],[317,279,340,198,216,287],[317,278,339,198,216,287],[317,278,339,198,216,287],[317,278,339,198,216,287],[318,278,339,198,216,286],[318,279,340,198,216,286],[318,279,340,198,216,287],[318,279,341,198,216,287],[318,280,342,198,216,287],[317,280,342,198,216,287],[317,280,343,198,216,287],[317,280,342,198,216,287],[317,280,342,198,216,287],[317,279,342,198,216,287],[316,279,341,198,216,287],[316,279,341,198,216,287],[316,278,340,198,216,287],[316,278,339,198,216,287],[316,278,339,198,216,287],[317,278,339,198,216,287],[317,279,339,198,216,287],[318,279,340,198,216,287],[317,279,340,198,216,287],[317,279,340,198,216,287],[317,279,340,198,216,287],[317,278,339,198,216,287],[317,278,339,198,216,287],[317,278,339,198,216,287],[318,278,339,198,216,286],[318,279,340,198,216,286],[318,279,340,198,216,287],[318,280,341,198,216,287],[318,280,342,198,216,287],[317,280,342,198,216,287],[317,280,342,198,216,287],[317,280,342,198,216,287],[317,279,342,198,216,287],[317,279,342,198,216,287],[316,279,341,198,216,287],[316,279,341,198,216,287],[316,278,340,198,216,287],[316,278,339,198,216,287],[316,278,339,198,216,287],[317,278,339,198,216,287],[317,279,339,198,216,287],[317,279,339,198,216,287],[317,279,339,198,216,287],[317,278,339,198,216,287],[316,278,339,198,216,287],[313,279,339,198,216,287],[312,280,339,199,216,287],[311,280,339,199,216,287],[311,280,339,199,216,287],[311,280,339,199,216,287],[311,280,339,199,216,287],[311,280,340,199,216,287],[311,280,339,199,216,287],[311,280,339,199,216,287],[311,280,340,199,216,287],[311,280,340,199,216,287],[312,281,341,199,216,287],[312,281,341,199,216,287],[312,281,341,199,216,287],[312,281,342,199,216,287],[312,281,342,199,216,287],[312,281,342,199,216,287],[312,281,342,199,216,287],[312,281,342,199,216,287],[312,281,342,199,216,287],[311,281,342,199,216,287],[311,281,342,199,216,287],[311,282,342,199,216,287],[311,282,342,199,216,287],[311,282,342,199,216,287],[311,282,342,199,216,287],[312,282,342,199,216,287],[312,282,342,199,216,287],[312,282,341,199,216,287],[312,281,341,199,216,287],[312,281,341,199,215,287],[312,281,341,199,215,287],[312,281,341,199,216,287],[312,281,341,199,216,287],[312,281,341,199,216,287],[312,281,341,199,215,287],[312,281,342,198,215,287],[312,281,342,198,215,287],[312,282,342,199,216,287],[311,282,343,199,216,287],[311,282,343,199,216,287],[311,282,343,199,216,287],[311,282,344,199,216,287],[310,282,344,199,216,287],[310,282,344,199,216,287],[309,282,345,199,216,287],[308,282,345,199,216,287],[308,282,345,199,216,287],[308,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,215,287],[307,281,345,199,215,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,282,345,199,216,287],[306,282,345,199,216,287],[306,282,345,199,216,287],[306,282,345,199,216,287],[306,282,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[305,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,282,345,199,216,287],[306,282,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,281,345,199,216,287],[306,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,281,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,216,287],[307,282,345,199,215,286],[307,282,345,200,214,286],[307,281,345,201,213,285],[307,281,345,201,213,285],[306,281,345,201,213,285],[306,281,345,201,213,285],[306,281,345,201,213,285],[306,281,345,201,213,285],[306,281,345,201,213,285],[306,281,345,201,213,285],[306,281,345,201,213,285],[306,281,345,201,213,285],[306,281,345,201,213,285],[306,281,345,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[306,281,343,201,213,285],[306,280,343,201,213,285],[306,280,342,201,213,285],[306,280,342,201,213,285],[306,280,342,201,213,285],[306,280,342,201,213,285],[306,280,342,201,213,285],[306,280,342,201,213,285],[306,280,342,201,213,285],[306,280,342,201,213,285],[307,281,343,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,201,213,285],[307,281,344,200,213,285],[307,281,344,200,213,285],[307,281,344,200,213,285],[307,281,344,200,213,285],[307,281,344,200,213,285],[307,281,344,200,213,285],[307,281,344,200,213,285],[307,281,344,200,213,285],[307,281,344,200,213,285],[307,281,344,200,213,285],[307,281,345,200,213,285],[307,281,345,200,213,285],[307,281,345,200,213,285],[306,281,345,200,213,285],[306,281,345,200,213,285],[306,281,345,200,213,285],[306,281,345,200,213,285],[306,281,345,200,213,285],[306,281,345,200,213,285],[306,281,345,200,213,285],[307,281,345,200,213,285],[307,281,345,200,213,285],[307,281,345,200,213,285],[307,281,345,200,213,285],[307,281,345,200,213,285],[307,281,345,200,213,285],[307,281,345,200,213,285],[307,281,345,201,213,285],[307,281,345,201,213,285],[307,281,345,201,214,286],[307,281,344,201,214,286],[307,281,344,201,214,286],[307,281,344,201,214,286],[307,281,344,201,214,286],[307,281,344,201,214,286],[307,281,344,201,214,286],[307,281,344,201,214,286],[307,281,344,201,214,286],[307,281,344,201,214,286],[307,281,344,201,214,286],[307,281,344,201,214,286],[307,281,344,201,214,286],[307,281,345,202,214,285],[307,281,345,202,214,285],[307,281,345,202,214,285],[307,281,345,202,214,285],[307,281,345,202,214,285],[307,281,345,202,214,285],[307,281,345,202,214,285],[307,281,345,202,214,285],[307,281,345,202,214,285],[307,281,345,201,214,285],[307,281,345,201,214,285],[307,281,345,201,214,285],[307,281,345,201,214,285],[307,281,345,201,214,285],[307,281,345,201,214,285],[307,281,345,201,214,285],[307,281,345,201,214,285],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,281,345,201,214,286],[307,280,344,201,214,286],[308,278,342,201,214,286],[310,277,341,201,214,286],[310,276,339,201,214,286],[310,275,339,201,214,286],[309,275,339,201,214,286],[309,275,338,201,214,286],[309,275,338,201,214,286],[309,275,338,201,214,286],[310,275,338,201,214,286],[311,276,338,201,214,286],[311,276,339,201,214,286],[311,277,340,201,214,286],[311,277,340,201,214,286],[311,276,339,201,214,286],[311,276,339,201,214,286],[311,276,339,201,214,286],[312,276,339,201,214,286],[312,276,339,201,214,286],[312,276,340,201,214,286],[313,277,340,201,214,286],[313,277,341,201,214,286],[312,277,341,201,214,286],[312,277,342,201,214,286],[311,277,342,201,214,286],[311,277,342,201,214,286],[311,277,342,201,214,286],[311,277,341,201,214,286],[311,277,341,201,214,286],[310,276,340,201,214,286],[310,276,340,201,214,286],[309,276,340,201,214,286],[307,277,340,202,214,286],[306,278,340,202,214,286],[306,278,341,202,214,286],[306,278,341,202,214,286],[306,278,340,202,214,286],[306,278,340,202,214,286],[306,278,340,202,214,286],[306,278,340,202,214,286],[306,278,340,202,214,286],[306,278,341,202,215,286],[306,279,341,201,216,287],[306,279,342,200,217,287],[306,279,342,200,217,288],[306,279,342,200,217,288],[306,279,342,200,217,288],[306,279,342,200,217,287],[306,279,342,200,217,287],[306,279,342,200,216,287],[306,279,342,200,217,287],[306,279,342,200,217,287],[306,279,342,200,217,288],[306,280,342,200,217,288],[306,280,343,200,217,287],[307,280,343,200,217,287],[307,280,343,200,216,287],[307,280,343,199,216,287],[307,280,343,199,216,287],[307,280,343,199,216,287],[307,280,343,199,216,287],[307,280,343,200,217,287],[307,281,344,200,217,287],[308,281,344,199,217,287],[308,281,344,199,217,287],[308,281,344,199,217,287],[308,281,344,199,217,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,200,216,287],[307,281,344,200,216,287],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,287],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,200,216,286],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[308,281,344,199,216,287],[308,281,345,199,216,287],[308,281,345,198,215,287],[308,281,345,198,215,287],[308,281,345,198,215,287],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,287],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,281,344,198,215,286],[307,281,344,198,215,286],[307,281,344,198,215,286],[307,281,345,198,215,286],[307,281,345,198,215,286],[307,281,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,345,198,215,286],[307,282,345,198,215,286],[307,282,345,198,215,286],[307,282,345,198,215,286],[307,282,345,198,215,286],[307,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,281,344,198,215,286],[307,281,343,198,215,286],[307,281,343,198,215,286],[307,281,343,198,215,286],[307,280,343,198,215,286],[307,280,343,198,215,286],[307,280,343,198,215,286],[307,280,343,198,215,286],[307,280,343,198,215,286],[307,281,343,198,215,287],[308,281,344,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[309,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[309,282,345,198,215,286],[309,282,345,198,215,286],[309,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[309,282,345,198,215,286],[309,281,344,198,215,286],[310,279,342,198,216,286],[311,277,341,198,216,287],[311,276,340,198,216,287],[311,276,339,198,216,286],[311,276,339,198,216,287],[310,276,339,198,216,287],[310,276,338,198,216,287],[310,276,338,198,216,287],[311,276,339,198,216,287],[312,277,339,198,216,287],[312,277,340,198,216,287],[312,278,340,198,216,287],[312,277,340,198,216,286],[312,277,340,198,216,287],[312,277,340,198,216,287],[312,277,340,198,215,287],[313,277,340,198,215,287],[313,277,340,198,215,286],[313,277,340,198,215,286],[314,278,341,198,216,286],[314,278,341,198,216,287],[313,278,342,198,216,287],[313,278,342,198,216,287],[312,278,342,198,216,287],[312,278,342,198,216,287],[312,278,342,198,216,287],[312,277,341,198,216,287],[312,277,341,198,216,286],[311,277,341,198,216,286],[311,277,341,198,216,287],[311,277,340,198,216,287],[311,277,340,198,216,287],[312,277,340,198,216,287],[312,277,341,198,216,287],[313,278,341,198,216,287],[313,278,341,198,216,287],[312,278,340,198,216,287],[312,277,340,198,216,287],[312,277,340,198,216,287],[312,277,340,198,215,287],[312,277,340,198,215,287],[313,277,340,198,215,286],[313,277,340,198,215,286],[314,278,341,198,216,286],[314,278,342,198,216,287],[313,278,342,198,216,287],[313,278,342,198,216,287],[312,278,342,198,216,287],[312,278,342,198,216,287],[312,278,342,198,216,287],[312,277,341,198,216,287],[312,277,341,198,216,286],[311,277,340,198,216,286],[311,277,340,198,216,287],[311,276,340,198,216,287],[311,276,340,198,216,287],[312,277,340,198,216,287],[312,277,340,198,216,287],[313,278,341,198,216,287],[312,278,340,198,216,287],[312,277,340,198,216,286],[312,277,340,198,216,287],[312,277,340,198,216,287],[312,277,340,198,215,287],[313,277,340,198,216,287],[313,277,340,198,215,286],[313,277,340,198,215,286],[314,278,341,198,216,286],[313,278,341,198,216,287],[313,278,342,198,216,287],[313,278,342,198,216,287],[312,278,342,198,216,287],[312,278,342,198,216,287],[312,278,342,198,216,287],[310,280,343,198,216,287],[309,281,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,343,199,216,287],[309,282,344,199,216,287],[309,282,344,199,216,287],[309,282,344,199,216,287],[309,282,344,199,216,287],[309,282,344,199,216,287],[309,282,344,199,216,287],[309,282,344,199,216,287],[309,282,344,199,216,287],[309,282,344,199,216,287],[309,282,344,199,216,287],[309,282,344,199,216,287],[309,282,344,198,216,287],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[309,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,345,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,282,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[308,281,344,198,215,286],[310,278,342,198,216,286],[311,277,340,198,216,287],[311,276,340,198,216,286],[311,276,339,198,216,286],[310,276,339,198,216,286],[310,276,339,198,216,287],[309,275,338,198,216,287],[310,275,338,198,216,287],[310,276,338,198,216,287],[311,276,339,198,216,286],[312,277,340,198,216,287],[312,277,340,198,216,287],[312,277,340,198,216,287],[312,277,340,198,216,287],[311,277,340,198,216,287],[311,276,340,198,215,287],[312,277,340,198,216,287],[313,277,340,198,215,286],[313,277,340,198,215,286],[313,277,341,198,216,286],[313,278,341,198,216,287],[313,278,342,198,216,287],[312,278,342,198,216,287],[312,278,342,198,216,287],[312,278,342,198,216,287],[312,278,342,198,216,287],[311,277,341,198,216,287],[311,277,341,198,216,286],[311,277,341,198,216,286],[311,277,341,198,216,287],[310,277,340,198,216,287],[311,277,340,198,216,287],[311,277,340,198,216,287],[312,278,341,198,216,286],[312,278,341,198,216,287],[312,278,341,198,216,287],[312,277,340,198,216,286],[312,277,340,198,216,287],[311,277,340,198,216,287],[311,277,340,198,215,287],[312,277,340,198,215,286],[313,277,340,198,215,286],[313,277,340,198,215,286],[313,278,341,198,216,286],[313,278,342,198,216,287],[313,278,342,198,216,287],[312,278,342,198,216,287],[311,278,342,198,216,287],[311,278,342,198,216,287],[311,277,342,198,216,287],[311,277,341,198,216,286],[311,277,341,198,216,286],[311,277,341,198,216,286],[310,277,340,198,216,287],[310,276,340,198,216,287],[310,276,340,198,216,287],[311,277,340,198,216,287],[312,277,340,198,216,286],[312,277,341,198,216,287],[312,277,340,198,216,287],[312,277,340,198,216,287],[311,277,340,198,216,287],[311,277,340,198,216,287],[311,276,340,198,215,287],[312,277,340,198,215,287],[312,277,340,198,215,286],[313,277,340,198,215,286],[313,277,341,198,216,286],[313,278,341,198,216,287],[313,278,342,198,216,287],[312,278,342,198,216,287],[312,278,342,198,216,287],[311,278,342,198,216,287],[311,278,342,198,216,287],[311,277,341,198,216,287],[311,277,341,198,216,286],[311,277,341,198,216,286],[310,277,341,198,216,287],[310,276,340,198,216,287],[310,277,340,198,216,287],[311,277,340,198,216,287],[311,277,340,198,216,286],[312,277,341,198,216,287],[312,277,341,198,216,287],[311,277,340,198,216,287],[311,277,340,198,216,287],[311,277,340,198,216,287],[311,276,340,198,215,287],[312,277,340,198,216,286],[312,277,340,198,215,286],[313,277,340,198,215,286],[313,277,341,198,216,286],[313,278,341,198,216,287],[312,278,342,198,216,287],[312,278,342,198,216,287],[311,278,342,198,216,287],[311,278,342,198,216,287],[311,278,342,198,216,287],[308,279,342,198,216,287],[307,280,342,199,216,287],[306,280,342,199,216,287],[306,280,342,199,216,287],[306,280,342,199,216,287],[306,280,342,199,216,287],[306,280,342,199,216,287],[306,280,342,199,216,287],[306,280,342,199,216,287],[306,280,342,199,216,287],[307,280,343,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[307,281,344,199,216,287],[308,281,344,199,216,286],[308,281,344,199,215,286],[308,281,344,199,215,286],[309,281,344,199,215,286],[309,281,344,199,215,286],[309,281,344,199,215,286],[309,282,344,199,215,286],[309,282,344,199,215,286],[310,282,344,199,215,286],[310,282,344,199,215,286],[310,282,344,198,215,286],[310,282,344,198,215,286],[310,282,344,198,215,286],[311,282,344,198,215,286],[311,282,344,198,215,286],[311,282,344,198,215,286],[311,282,344,198,215,286],[312,282,344,198,215,286],[312,282,344,198,215,286],[312,282,344,198,215,286],[312,282,344,198,215,286],[312,282,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286],[313,283,344,198,215,286]];var{sin:gi,cos:mr,PI:Ac,max:Yh,min:CM,abs:PM,sqrt:lg}=Math,cg=2*Ac,jh=(r,e,t)=>r.map((n,i)=>n+(e[i]-n)*t),Zh=(r,e)=>r.map((t,n)=>t+e[n]),Kh=[1,4,7,10,13,16,19,22,25];function Bo(r,e,t,n){let s=e===0?[.27,.05,.22,.71,t,.72,.3,.095,.27]:e===1?[.45,.64,.52,.24,n,.38,.72,.64,.45]:[.34,.42,.7,.6,.34,.18,.36,.53,.34],o=((r-1)%24+24)%24/3,a=Math.floor(o),c=o-a,l=h=>s[(h+8)%8],u=h=>(l(h+1)-l(h))*(l(h)-l(h-1))>0?(l(h+1)-l(h-1))*.5:0;return l(a)+(l(a+1)-l(a))*c*c*(3-2*c)+c*(1-c)*((1-c)*u(a)-c*u(a+1))}function ug(r=13,e=.89,t=.21,n=0){let i=[],s=[],o=[],a={},c=[],l="";function u(D,q,$,le){s.push([D,q,$]),o.push(le),c.push(l)}let h=16218674,f=16750913,d=16773073,v=11814436,g=4663354,p=2365747,m=8861736;function y(D,q,$=10){let le=i.length;for(let B=0;B<D.length;B++){let[G,F,ne,ie,fe]=D[B],Ee=D[Yh(0,B-1)],Me=D[CM(D.length-1,B+1)],P=Me[0]-Ee[0],Te=Me[1]-Ee[1],ce=Math.hypot(P,Te)||1;for(let re=0;re<$;re++){let N=re*cg/$,de=mr(N)*ie;if(i.push([G-de*Te/ce,F+de*P/ce,ne+fe*gi(N)]),B>0){let me=le+$*(B-1)+re,ve=le+$*(B-1)+(re+1)%$,be=typeof q=="number"?q:q(B-1,mr(N+Ac/$),gi(N+Ac/$));u(me,ve,ve+$,be),u(me,ve+$,me+$,be)}}}for(let[B,G]of[[le,0],[le+$*(D.length-1),D.length-2]])for(let F=1;F<$-1;F++)u(B,B+F,B+F+1,typeof q=="number"?q:q(G,0,0))}function w(D,q,$,le,B,G=10){y([-.99,-.75,-.38,0,.38,.75,.99].map(F=>[D[0]+F*q,D[1],D[2],lg(1-F*F)*$,lg(1-F*F)*le]),B,G)}let x=D=>Bo(r,D,e,t),b=x(0),S=x(1),T=x(2),A=cg*(r-1)/24,_=42+b*40,M=(T-.43)*.67,R=(D,q,$=0)=>[D*mr(M)-q*gi(M),_+D*gi(M)+q*mr(M),$],L=(D,q,$,le)=>[...R(D,q),$,le],U=R(-24,0),O=R(23,1);a.root=R(0,0),a.hip=U,a.chest=O,l="Spine",y([L(-45,2,2,3),L(-40,1,11,11),L(-29,.2,16,15),L(-14,-.4,15,13),L(5,1,14,12),L(23,2,19,16),L(34,5,16,13),L(40,8,7,5)],(D,q)=>q<-.65?d:q>.54?f:h,12),l="Brush";let Y=[];for(let D=0;D<=12;D++){let q=D/12,$=Bo(r-q*4.4,1,e,t),le=[U[0]-10-92*q,U[1]+4+($-.39)*q*55+14*gi(q*Ac)+8*q*gi(Ac*2*q-A+.5)+13*q*q,6*q*mr(A-2*q)],B=[6,9,12,15,17,18,18.3,17,15,12,9,5,.3][D];Y.push([...le,B,.81*B]),(D===5||D===11)&&(a[D===5?"brush":"tip"]=le)}y(Y,(D,q,$)=>D>=(PM($)>.8?8:9)?d:q<-.46?f:q>.6?14308649:h,12);for(let D of[-1,1]){let q=D<0;for(let $ of[!1,!0]){l=($?"Fore":"Hind")+(q?".R":".L");let B=A+($?-.34:.41)+(q?.43:-.43),G=R($?24:-25,0,D*9),F=-mr(B),ne=Yh(0,(b-.24)/.76),fe=($?1:-1)*F*($?26:23)+($?6:-4)+($?n*ne:0),Ee=4+Yh(0,_+($?22:-22)*gi(M)-48)+11*Yh(0,gi(B*($?1:-1)))*ne+ne*($?8:4),Me=[G[0]+fe,Ee,D*11],P=$?-1:1,Te=Zh(jh(G,Me,.43),[P*($?8:14)*(1-.47*ne),3,0]),ce=Zh(jh(Te,Me,.63),[$?-3:-9,1,0]),re=(N,de)=>[...N,de,de*.87];y([re(G,$?8.7:11.5),re(jh(G,Te,.55),$?7.4:10),re(Te,$?6:7),re(jh(Te,ce,.54),5),re(ce,4),re(Me,3.8)],(N,de)=>N>=3?g:N===2?m:q?v:h,9),w(Zh(Me,[2.8,.4,0]),7,4.35,4.6,g,8),q||(a[$?"wrist":"hock"]=Te,a[$?"fore":"hind"]=Me)}}l="Ruff",y([L(22,0,15,14),L(32,9,18,17),L(39,20,16,14),L(43,26,10,9)],(D,q)=>q<.3?d:f,12),l="Head";let z=.12+.115*gi(A-.55),K=.015+M*.33+.051*mr(A),H=R(46,23);function Q(D,q,$=0){let le=D*mr(K)-q*gi(K);return Zh(H,[le*mr(z)-$*gi(z),D*gi(K)+q*mr(K),le*gi(z)+$*mr(z)])}a.head=R(35,14);function V(D,q,$,le){return[...Q(D,q),$,le]}y([V(-21,2,4,3),V(-17,2,13,13),V(-8,2,19,19),V(2,2,20,21),V(11,1,16,18),V(17,-1,11,11),V(19,-3,6,6)],(D,q)=>q<-.45?d:q>.64?f:h,14);for(let D of[-1,1]){l="Ear"+(D<0?".R":".L");let q=2.3*gi(A+.7*D),$=Q(-16,9,12*D),le=Q(5,13,12*D),B=Q(-3,12,20*D),G=Q(-9+q,37,18*D);y([[...$,3,3],[...Q(-6,13,11*D),10,8],[...Q(-6+q*.45,24,15*D),7.3,5],[...Q(-8+q*.86,33,17*D),3,2],[...G,.55,.55]],(ne,ie)=>ne>=2?g:h,9);let F=i.length;i.push(Q(5,15,9*D),Q(3,16,20*D),Q(-5+q*.85,32,17*D),Q(2,21,15*D)),u(F,F+1,F+3,16759701),u(F+1,F+2,F+3,13456965),u(F+2,F,F+3,16750978),l="Cheeks",y([[...Q(-20,-2,21*D),.4,.4],[...Q(-8,-7,15*D),6,5],[...Q(3,-9,14*D),6.2,6],[...Q(14,-7,9*D),4,4]],d,9),l="Eyes",w(Q(12.5,4,15.3*D),4.1,5.4,4.2,p,10),w(Q(14.5,5.5,18.3*D),1.45,1.6,1.45,16776437,7),y([[...Q(7,11,15*D),.55,.55],[...Q(11,10.5,14*D),1.15,1.4],[...Q(14,9,12*D),.4,.45]],m,6)}return l="Muzzle",y([V(7,-7,9,14),V(15,-7,8,12),V(24,-6,5.2,8),V(28,-5,3.6,5.7)],(D,q)=>q>.64?h:d,12),w(Q(28.3,-3),4.3,3.9,5.8,p),w(Q(30.6,-1.4,2.1),1.35,.86,1.6,11908816,7),{vertices:i,faces:s,names:c,colors:o,controls:a,height:b,arc:S}}var hg=r=>Math.max(0,Math.min(1,r)),IM=r=>r*r*(3-2*r),Fs=(r,e,t)=>IM(hg((r-e)/(t-e))),zo=(r,e,t,n,i)=>Fs(r,e,t)-Fs(r,n,i),fg=[["root",0],["lift",0],["select",0],["height",1],["key",1],["scrub",1],["key",1],["jump",1],["orbit",0],["tail",0],["key",1],["tangent",1],["root",0],["reach",0],["scrub",0],["jump",0]],LM=[[151,180,13],[420,536,7],[861,892,13],[1117,1191,13],[1288,1386,13]];function dg(r,e){r=(r%1440+1440)%1440;let{clicks:t,keys:n,samples:i}=e,s=i[Math.round(r)];function o(x){let[b,S]=t[x];if(r<=b)return 0;if(r>=S)return 1;let T=i[b],A=i[S],_=A[0]-T[0],M=A[1]-T[1];return hg(((s[0]-T[0])*_+(s[1]-T[1])*M)/(_*_+M*M))}let a=t.findLastIndex(([x])=>x<=r),c=zo(r,181,189,390,400)+zo(r,797,807,827,838)+zo(r,902,913,974,984),l=zo(r,184,199,393,411)+zo(r,800,819,831,851)+zo(r,906,926,977,997),u=n.reduce((x,b)=>x+([302,757,1037].includes(b)?zo(r,b-13,b-4,b+1,b+10):0),0),h=LM.find(([x,b])=>r>=x&&r<b),f=13;r>=180&&(f=18-Math.round(5*Fs(r,190,207))),r>=302&&(f=Math.round(13-6*o(5))),r>=536&&(f=3),r>=562&&(f=3+Math.round(10*o(8))),r>=892&&(f=20),r>=902&&(f=20-Math.round(7*Fs(r,902,931))),r>=1191&&(f=15-Math.round(2*o(14))),r>=1386&&(f=15-Math.round(2*Fs(r,1395,1426))),h&&(f=(h[2]-1+Math.floor(r-h[0]))%24+1);let d=Fs(r,1398,1440),v=.76+(.095*o(1)+.105*o(3)-.075*o(11))*(1-d),g=.235+.12*(o(9)-d),p=8*(o(13)-d),m=.38+.25*(o(8)-d)+.036*Math.sin(Math.PI*2*r/1440),y=n.findLast(x=>r>=x&&r<x+10);return{f:r,frame:f,index:a,rise:v,tail:g,reach:p,orbit:m,play:!!h,focus:c,turn:l,glance:u,mouse:s,shortcut:y===void 0?"":y===302?"I":y===757?"R":y===1037?"G":"Space",pressed:s[3]>.3,bone:r>=734&&r<1006?"Tail":r>=1006&&r<1257?"Foot.L":"Root",axis:r>=733&&r<902?1:0}}var{cos:pg,sin:mg,PI:DM,floor:gg,ceil:vg,min:$a,max:Qa,round:WE}=Math,_g=2*DM,cs="#1b1c2a",Jh="#252638",el="#333448",$h="#4b4d63",Mn="#eaeaf6",on="#b7bed6",gr="#6fc5ff",Yi="#ffb555",Os="#ffd979",tl="#ff7188",Ii="#55edd2",kM="#b795ff",Ec=[Ii,tl,gr],kr=720,yg=496;function xg(r,e){let t=document.createElement("canvas");return t.width=r,t.height=e,t}function UM(r){let e=560*r,t=320*r,n=xg(e,t),i=n.getContext("2d"),s=i.createImageData(e,t),o=s.data,a=new Float32Array(e*t),c="",l;return function(h){let f=[h.frame,h.rise,h.tail,h.reach,Math.round(h.orbit*100)].join();if(f===c)return[n,l];c=f;let d=ug(h.frame,h.rise,h.tail,h.reach),v=h.orbit,g=pg(v),p=mg(v),m=-.135,y=pg(m),w=mg(m),x=1.9;function b([T,A,_]){let M=g*T-p*_,R=p*T+g*_;return[313+M*x,286-(A*y+R*w)*x,(R*y-A*w)*x]}l=Object.fromEntries(Object.entries(d.controls).map(([T,A])=>[T,b(A)])),a.fill(-1e8),o.fill(0);let S=d.vertices.map(T=>b(T).map(A=>A*r));for(let T=0;T<d.faces.length;T++){let A=d.faces[T],_=S[A[0]],M=S[A[1]],R=S[A[2]],L=d.colors[T],U=M[0]-_[0],O=M[1]-_[1],Y=M[2]-_[2],z=R[0]-_[0],K=R[1]-_[1],H=R[2]-_[2],Q=U*K-O*z;if(Math.abs(Q)<.01)continue;let V=Qa(0,vg($a(_[0],M[0],R[0]))),D=$a(e-1,gg(Qa(_[0],M[0],R[0]))),q=Qa(0,vg($a(_[1],M[1],R[1]))),$=$a(t-1,gg(Qa(_[1],M[1],R[1]))),le=(O*H-Y*K)/Q,B=(Y*z-U*H)/Q,G=1/Math.sqrt(1+le*le+B*B);le*=G,B*=G;let F=$a(1,Qa(0,.35-.79*B+.34*G+.35*le)),ne=Qa(0,(-B-le)*.58)*(1-G),ie=(_[2]+M[2]+R[2])/3<-20*r&&d.names[T].endsWith(".R")?.72:1,fe=(L>>16)*(.77+.3*F)*ie+34*ne,Ee=(L>>8&255)*(.61+.45*F)*ie+29*ne,Me=(L&255)*(.8+.24*F)+9*(1-F)+24*ne;for(let P=q;P<=$;P++){let Te=e*P+V,ce=P-_[1];for(let re=V;re<=D;re++,Te++){let N=re-_[0],de=(N*K-ce*z)/Q,me=(ce*U-N*O)/Q;if(de<-1e-5||me<-1e-5||de+me>1.00001)continue;let ve=_[2]+de*Y+me*H;if(ve<=a[Te])continue;a[Te]=ve;let be=Te*4;o[be]=fe,o[be+1]=Ee,o[be+2]=Me,o[be+3]=255}}}for(let T=1;T<t-1;T++)for(let A=1,_=e*T+1;A<e-1;A++,_++){if(a[_]<-1e7)continue;$a(a[_-1],a[_+1],a[_-e],a[_+e])<-1e7&&(o[_*4]*=.83,o[_*4+1]*=.79,o[_*4+2]*=.84)}return i.putImageData(s,0,0),[n,l]}}function bg(r=1){let e=xg(2*kr*r,yg*r),t=e.getContext("2d",{alpha:!1}),n=UM(r);t.scale(r,r);let i=(p,m,y,w,x,b=0)=>{if(t.fillStyle=x,!b){t.fillRect(p,m,y,w);return}t.beginPath(),t.roundRect(p,m,y,w,b),t.fill()},s=(p,m,y,w)=>{t.fillStyle=w,t.beginPath(),t.arc(p,m,y,0,_g),t.fill()},o=(p,m,y,w,x,b=2,S=!1,T=0)=>{t.beginPath(),t.ellipse(p,m,y,w,T,0,_g),S?(t.fillStyle=x,t.fill()):(t.strokeStyle=x,t.lineWidth=b,t.stroke())};function a(p,m,y=1.5,w=!1){t.beginPath(),t.moveTo(p[0],p[1]);for(let x=2;x<p.length;x+=2)t.lineTo(p[x],p[x+1]);t.lineJoin="round",t.lineCap="round",w?(t.closePath(),t.fillStyle=m,t.fill()):(t.strokeStyle=m,t.lineWidth=y,t.stroke())}let c=(p,m,y,w)=>a([p,m-y,p+y,m,p,m+y,p-y,m],w,1,!0),l=(p,m,y,w=Mn,x=14,b=!1)=>{t.font=(b?"bold ":"")+x+"px Arial, sans-serif",t.fillStyle=w,t.fillText(y,p,m)};function u(p,m){i(0,0,kr,yg,cs),s(18,14,9,"#ff9348"),s(19,14,5,cs),s(19,14,3,gr),a([5,12,16,6,11,3],Yi,3),l(35,19,"Blender",Mn,15,!0),l(106,19,"Fox  /  Leap.blend",on),l(310,19,"Layout",on,13),i(372,3,93,26,el,5),l(383,20,"Animation",Mn,14,!0),i(379,26,78,2,Yi),l(478,19,"Rendering",on,13),l(567,19,"Compositing",on,13);for(let y=0;y<3;y++)s(674+15*y,14,4,[Ii,Os,tl][y]);if(i(0,29,kr,27,el),i(9,34,17,17,$h,3),a([12,48,16,41,20,45,24,37],m?Ii:Yi,2),l(34,48,p,Mn,14,!0),l(165,48,"View     Select     "+(m?"Marker     Channel     Key":"Pose"),on),m)l(565,48,"F-Curve     Keyframes",on,13);else for(let y=0;y<4;y++){let w=460+y*23;s(w,42,8,y===2?gr:$h),o(w,42,5,5,y===2?cs:Mn,1.3)}}function h(p,m,y,w=!1){let x=m,b=706-x,S=A=>x+(A-1)*b/24;i(0,y,kr,469-y,Jh),i(0,y,kr,24,el),l(12,y+17,w?"Timeline":"Dope Sheet",Mn,14,!0),w||l(182,y+17,"Summary",on,13);for(let A of Kh)if(i(S(A),y+25,1,443-y,$h),l(S(A)-3,y+40,String(A),on,12),w)c(S(A),y+52,4,A===13?Yi:Mn);else for(let _=0;_<2;_++)c(S(A),y+54+_*20,A===13?5.8:4.2,A===13?Yi:_===0?Mn:kM);w||(l(15,y+58,"Armature",Yi,13),l(24,y+78,p.bone,Ii,13));let T=S(p.frame);i(T-1.3,y+23,2.6,466-y,gr),i(T-12,y+23,24,21,"#397abd",4),l(T-(p.frame<10?4:8),y+38,p.frame,"#fff",14,!0),i(0,470,kr,26,el),l(13,488,"24 fps",Mn,14,!0),l(83,488,"Start   1     End   24",on,14),p.play?(i(342,476,5,14,Ii),i(351,476,5,14,Ii)):a([343,476,343,490,356,483],Mn,1,!0);for(let A of[-1,1]){let _=350+A*27;a([_-A*6,477,_-A*6,489,_+A*3,483],on,1,!0),i(_+A*5,477,2,12,on)}l(474,488,p.play?"Playback":"Frame  "+String(p.frame).padStart(2,"0"),p.play?Ii:gr,14,!0),l(613,488,"Fox  \xB7  Leap",on,14)}function f(p){u("Pose Mode",!1);let m=t.createLinearGradient(0,56,0,380);m.addColorStop(0,"#38394e"),m.addColorStop(.7,"#525572"),m.addColorStop(1,"#474961"),i(0,56,558,322,m),t.save(),t.beginPath(),t.rect(0,56,558,322),t.clip();for(let S=-21;S<22;S++){let T=314+S*34,A=340+S*10;a([T-420,256,T+420,424],S===0?"#b95f72":"#676983",S===0?1.8:1),a([50,A+58,570,A-56],S===0?"#6da597":"#676983",S===0?1.8:1)}let[y,w]=n(p);if(o(298,341,132-Bo(p.frame,0,p.rise,p.tail)*44,10,"#19152e63",1,!0,-.036),t.drawImage(y,0,56,560,320),!p.play){let S=(T,A)=>{let _=w[T],M=w[A];a([_[0],56+_[1],M[0],56+M[1]],"#e4fff5ae",1.55)};S("tip","brush"),S("brush","hip"),S("hip","root"),S("root","chest"),S("chest","head"),S("chest","wrist"),S("wrist","fore"),S("hip","hock"),S("hock","hind");for(let[T,[A,_]]of Object.entries(w)){let M=T==="root"||T==="tip"||T==="fore",R=T==={Root:"root",Tail:"tip","Foot.L":"fore"}[p.bone],L=R?Os:Ii;o(A,_+56,M?15:6,M?9:6,"#162b41ba",4),o(A,_+56,M?15:6,M?9:6,L,2.25),R&&(a([A,_+60,A,_+19],gr,3),a([A-5,_+22,A+5,_+22,A,_+12],gr,1,!0),a([A,_+56,A+36,_+56],tl,3),a([A+31,_+51,A+31,_+61,A+41,_+56],tl,1,!0))}o(308,341,86,17,Ii,2)}t.restore(),l(46,78,"User Perspective","#f5effd",13,!0),l(46,96,"("+p.frame+")  Fox Rig   /   "+p.bone,p.play?on:Os,13);for(let S=0;S<6;S++){let T=66+S*32;i(5,T,30,30,S===1?"#4874b5":Jh,4),S===0?a([13,T+6,25,T+18,18,T+18,15,T+24,13,T+6],Mn):S===1||S===4?(a([20,T+6,20,T+24],gr,2),a([11,T+15,28,T+15],tl,2),c(20,T+15,4,Mn)):(o(20,T+15,8,8,S===2?Ii:Mn,1.7),s(20,T+15,2,Mn))}a([518,94,518,72],gr,2),a([495,104,518,94,538,101],Ii,2);for(let[S,T,A,_]of[[518,72,gr,"Z"],[495,104,Ii,"Y"],[538,101,tl,"X"]])s(S,T,8,A),l(S-4,T+4,_,cs,11,!0);i(560,29,160,349,Jh),i(560,29,160,27,el),l(572,48,"Outliner",Mn,14,!0),["Collection","Fox Rig","Body","Tail","Controls","Camera"].forEach((S,T)=>{let A=T<2?566:578,_=74+T*22;T===1&&i(561,_-16,158,22,"#425f90"),c(A+6,_-4,5,T<2?Yi:Ii),l(A+18,_,S,T===1?Os:Mn,13),o(704,_-5,6,3,on,1),s(704,_-5,1.7,on)}),i(561,203,159,27,el),l(571,222,"Transform",Mn,14,!0),l(571,251,p.bone,Yi,14,!0);let b=[p.reach*.018,.01,Bo(p.frame,0,p.rise,p.tail)];for(let S=0;S<3;S++){let T=261+26*S;i(569,T,140,23,$h,4),l(579,T+16,"XYZ"[S],Ec[[1,0,2][S]],14,!0),l(616,T+16,b[S].toFixed(3)+" m",Mn,13)}return l(574,362,"Local    /    XYZ",on,13),h(p,118,378),w}function d(p){u("Graph Editor",!0),i(0,56,152,353,Jh),i(152,56,568,353,"#303245");let m=b=>169+(b-1)*22,y=b=>382-284*b;for(let b=0;b<=24;b++)i(m(b+1),56,1,350,b%3===0?"#555770":"#393b51");for(let b=0;b<17;b++)i(152,78+b*19,568,1,b%4===0?"#54566d":"#3e4056");i(152,382,568,1,"#a55d71");for(let b of Kh)l(m(b)-5,73,b,on,12);["Fox Rig","Action","Root  /  Z","Tail  /  X","Chest  /  Y"].forEach((b,S)=>{let T=83+29*S,A=S-2===p.axis;A&&i(0,T-20,152,28,"#405276"),S<2?c(S===0?11:21,T-5,5,Yi):s(23,T-5,5,Ec[S-2]),l(S===0?22:34,T,b,S<2?Os:A?"#fff":on,14,A),o(136,T-5,5,3,on,1.2)}),l(14,290,"Selected key",on,13),l(14,318,"Frame   13",Mn,15,!0),l(14,344,(p.axis?p.tail:p.rise).toFixed(3),Ec[p.axis],18,!0),l(14,379,"B\xE9zier",on,14);for(let b of[2,1,0]){let S=Ec[b],T=M=>Bo(M,b,p.rise,p.tail),A=b===p.axis,_=[];for(let M=0;M<=240;M++){let R=M/10+1;_.push(m(R),y(T(R)))}a(_,cs,A?6:4),a(_,S,A?3.9:2.9);for(let M of Kh){let R=m(M),L=y(T(M));if(A&&M===13&&!p.play){a([R-42,L,R+42,L],Yi,2);for(let U of[-42,42])s(R+U,L,5,cs),s(R+U,L,3.8,Yi)}c(R,L,A?7:5,cs),c(R,L,A?5.4:3.6,M===13&&A?Os:S)}}let x=m(p.frame);i(x-1.6,56,3.2,351,gr),i(x-13,56,26,22,"#367bc0",4),l(x-(p.frame<10?4:8),72,p.frame,"#fff",15,!0);for(let b=0;b<3;b++){let S=y(Bo(p.frame,b,p.rise,p.tail));s(x,S,6,cs),s(x,S,4.2,Ec[b])}h(p,169,407,!0)}function v(p,m,y){let w=z=>{let[K,H]=fg[z],[Q,V]=y[K==="tail"?"tip":K==="reach"?"fore":"root"],D=Q,q=V+56;return H&&(D=kr+433,q=382-284*(p.axis?p.tail:p.rise)),K==="scrub"&&(D=H?kr+169+22*(p.frame-1):118+24.5*(p.frame-1),q=H?437:410),K==="jump"&&(D=H?kr+301:412,q=H?438:410),K==="orbit"&&(D=320+180*(p.orbit-.38),q=228),[D,q]},x=p.index,b=(x+1)%16,S=w(x<0?15:x),T=w(b),A=x<0?m.clicks[15][1]-1440:m.clicks[x][1],_=b===0?x===15?1440+m.clicks[0][0]:m.clicks[0][0]:m.clicks[b][0],M=m.samples[_%1440],R=m.samples[(A+1440)%1440],L=Fs(p.f,A,_),U=p.mouse,O=z=>p.f<=A?0:(U[z]-(R[z]+(M[z]-R[z])*L))*1.2;return S.map((z,K)=>z+(T[K]-z)*L+O(K))}function g(p,m){let y=dg(p,m),w=f(y);t.save(),t.translate(kr,0),d(y),t.restore();let[x,b]=v(y,m,w);y.shortcut&&(i(46,325,86,35,"#17192ae8",7),l(58,349,y.shortcut,Os,19,!0)),y.pressed&&o(x,b,15,15,Yi,3);let S=[x,b,x+2,b+24,x+8,b+18,x+14,b+28,x+19,b+25,x+13,b+15,x+22,b+14,x,b];return a(S,cs,4),a(S,y.pressed?Os:"#fff",1,!0),y}return{canvas:e,paint:g}}var nl,Qh,Mg=r=>r*r*(3-2*r),cp=new Float32Array(4);function wg(r){nl=JSON.parse(new TextDecoder().decode(r)),Qh=nl.samples.length-1}function NM(r){let e=Math.min(Qh,Math.max(0,r*Qh)),t=Math.min(Qh-1,Math.floor(e)),n=nl.samples[t],i=nl.samples[t+1],s=e-t,[o,a,c,l,u,h]=n.map((f,d)=>f+(i[d]-f)*s);return{x:o,z:a,yaw:c,click:l,key:u,left:h,speed:Math.min(1,Math.hypot(i[0]-n[0],i[1]-n[1])*1.15)}}function Vo(r,e,t,n){let i=n===0?Math.floor(t*120)/120:n===1?Mg(t):n===2?t*.9+.1*Mg(t):t,s=NM(i);r.userData.seconds=i*60,r.userData.pointer=s,r.userData.stroke=s.speed,r.userData.left=1-s.left,r.userData.flex(i)}var FM=["Props","Floor","Desk","Wool","Wall","Wood","Cloth","Skin","Hair","Outside"],OM=`
 uniform float part;
 varying vec2 displayUV;
 void main(){
  vec3 p=position*270.;
  float a=part==68.?0.198967535:0.174532925;
  displayUV=vec2(p.x/191.+.5,((p.y-86.)*cos(a)-p.z*sin(a)+64.)/132.);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,BM=`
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
 }`,zM=`
 uniform float part;uniform vec3 tea;uniform mat3 teaRotation;uniform float swivel;
 ${J2}
 attribute vec4 _bake;
 varying vec3 vP,vN,vColor,vLocal;
 varying vec4 vB;
 void main(){
   vec3 live=perform(position*270.,part,gl_VertexID)/270.;
   bool vessel=part==50.&&(gl_VertexID<236||gl_VertexID>=348);
   if(vessel){
     vec3 u=position*270.;
     // Scale the vessel above the saucer. The surface of the drink
     // remains horizontal while the ceramic tips around the near rim.
     u.y-=5.;
     u*=vec3(.817,.783,.817);
     u.y+=5.;
     if(gl_VertexID<64||(gl_VertexID>=125&&gl_VertexID<236)){
       vec3 sky=vec3(teaRotation[0].y,teaRotation[1].y,teaRotation[2].y);
       u.y=31.8+(u.y-39.)-dot(u.xz,sky.xz)/max(.7,sky.y);
     }
     live=(teaRotation*u+tea)/270.;
   }
   // Only the seat, its back, and supports above the pedestal swivel.
   bool seat=part==46.||(part==45.&&((gl_VertexID>=1740&&gl_VertexID<2184)||gl_VertexID>=2464));
   mat2 twist=mat2(cos(swivel),-sin(swivel),sin(swivel),cos(swivel));
   if(seat)live.xz=twist*live.xz;
   vP=(modelMatrix*vec4(live,1.)).xyz*270.;
   vLocal=position*270.;
   vec3 transformed=vessel?teaRotation*normal:normal;
   if(seat)transformed.xz=twist*transformed.xz;
   vN=normalize(mat3(modelMatrix)*transformed);
   vColor=color.rgb;
   vB=_bake;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(live,1.);
 }`,ef=`uniform float restHand;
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
 }`,Sg=`
 uniform float baking,pluckAge;
 uniform vec4 climate;
 ${Tc}
 varying vec3 vP,vN,vColor,vLocal;
 varying vec4 vB;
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
 ${ef}
 ${sg}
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
    vec2 sunPos=vec2(-119.,104.)+vec2(212.,-3.)*dawn+vec2(210.,73.)*clear+vec2(225.,4.)*midnight;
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
    disc*=mix(1.,smoothstep(16.9,18.3,length(delta-vec2(-7.3,7.8))),max(blueHour,midnight));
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
  if(part==18.||part==19.||part==27.||part==28.||part==29.||part==30.||part==31.){
   vec4 hill=paint(vec2(vLocal.x+.58*vLocal.y,vLocal.y)*vec2(1.35,.76));
   float rift=smoothstep(.03,.24,hill.r+.42*hill.g);
   sky+=stain(hill,day,.122)+mix(vec3(.045,.054,.084),vec3(.093,.054,.037),day)*rift;
  }
  if(part==26.)sky*=mix(vec3(.579,.55,.72),vec3(.972,.855,.753),day);
  if(part==22.){
   float unit=grain(floor(vLocal.xy/vec2(16.,21.)));
   float phase=seconds*.10471975512;
   float on=smoothstep(.04,.31,sin(phase*(1.+floor(unit*2.99))+14.1*unit)+.42);
   float dark=sat(1.-day+.22+climate.z);
   vec3 homeLight=vec3(1.,.685+.26*unit,.291);
   vec3 quiet=mix(vec3(.139,.134,.32),vec3(.51,.255,.229),day);
   sky=mix(quiet,homeLight,on*(.12+.86*dark));
  }
  float streak=plane.x-.46*plane.y;
  float sheen=(1.-smoothstep(7.,46.,abs(streak+141.)))+.47*(1.-smoothstep(1.,4.,abs(streak+109.)))+.62*(1.-smoothstep(4.,39.,abs(streak-159.)));
  float edges=max(smoothstep(210.,263.,abs(plane.x)),smoothstep(109.,155.,abs(plane.y)));
  sky=mix(sky,vec3(.728,.782,.969),.064*sheen*(1.-wet));
  sky+=lamp*vec3(.102,.039,.009)*edges*(1.-day);
  gl_FragColor=vec4(clamp(sky,0.,1.),1.);
  #else
  vec2 field=vB.xy;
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
   vec2 plank=floorboard?vLocal.zx:vLocal.xz;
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
  if(desk){
    float oldCup=1.-smoothstep(25.,47.,length(p.xz-vec2(300.,796.)));
    occl=mix(occl,.98,oldCup);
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
    if(desk){
     float keep=smoothstep(22.,49.,length(p.xz-vec2(404.,726.)));
     keep*=smoothstep(26.,44.,length(p.xz-vec2(300.,796.)));
     closeAO*=keep;roomAO*=keep;
    }
    float total=sat(.97*roomAO+.76*closeAO);
    float darkness=total*(desk?.79:wall?.69:cushion?.75:.675);
    vec3 bounced=mix(vec3(.028,.021,.072),vec3(.09,.021,.038),day);
    vec3 under=lit*mix(vec3(.345,.387,.58),vec3(.468,.287,.492),day)+bounced;
    lit=mix(lit,under,darkness);
    lit*=1.-closeAO*vec3(.24,.23,.17);
    float litPane=vis.g;
    if(floorboard||rug||cushion||desk||shelfTop){
     float occluded=(1.-litPane)*twilight;
     lit*=1.-occluded*mix(vec3(.095,.052,.045),vec3(.14,.12,.064),day);
     vec3 toSun=vec3(.41,.252,.088)+.13*base;
     vec3 toSky=vec3(.074,.112,.212)+vec3(.019,.057,.086)*base;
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
    vec2 board=floorboard?vLocal.zx:vLocal.xz;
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
  ${og}
  if(baking<.5)lit=windowLight(lit,p,day,lamp,wet);
  lit+=hovered*vec3(.16,.119,.052);
  lit+=(grain(floor(p.xy*.91+vec2(.37,.99)*p.z))-.5)*.008;
  gl_FragColor=vec4(clamp(lit,0.,1.),tablet<0.?.5:1.);
  #endif
 }`;function VM(r,e){let t=r===43?38:r;return Sg.replace("uniform float kind,hovered,mode,channel,part;","uniform float hovered,mode,channel; const float kind="+e+".0,part="+t+".0;").replace("uniform float lift,tablet,stroke;","uniform float lift,stroke; const float tablet=0.;")}function Tg(r,e,t){let n=0;function i(V){let D=new Ar(new Uint8Array(r,n,V*V*2),V,V,fc);return n+=V*V*2,D.minFilter=D.magFilter=sn,D.needsUpdate=!0,{value:D}}let s={value:new rt(1,1,1,0)},o={value:0},a={climate:{value:new rt(0,0,0,0)},switches:s,mode:o,floorAO:i(768),deskAO:i(512),rugAO:i(448)},c=new Ar(new Uint8Array(r,n,1024*1024*4),1024,1024,Dn);c.magFilter=c.minFilter=sn,c.needsUpdate=!0,a.illum={value:c},a.pigment={value:rg()},Object.assign(a,{pointer:{value:new rt},picked:{value:-1},pluckAge:{value:-1},drawingSeconds:{value:0},seconds:{value:0},baking:{value:0},paths:{value:cp},advance:{value:new Float32Array(cp.length)},restHand:{value:1},nibSpace:{value:new ke},lift:{value:0},stroke:{value:0}});let l={value:new k},u={value:new k},h={value:0},f={value:new k},d={value:new Je},v={value:new k};Object.assign(a,{swivel:h,tea:f,teaRotation:d,displayBounce:v});let g=new Map;a.monitors={value:null};function p(V,D=!1,q=!1,$=!0){a.seconds.value=V.userData.ambient??V.userData.seconds??0,a.drawingSeconds.value=V.userData.seconds||0;let le=Math.round(a.drawingSeconds.value*24)%1440,B=q?.25:D?.5:1;(D||q)&&(le-=le%2);let G=ag[(le+1440)%1440];l.value.fromArray(G).multiplyScalar(.001),u.value.fromArray(G,3).multiplyScalar(.001);let F=v.value;if(F.set((G[0]-311)*.005+(G[3]-199)*.004,(G[1]-280)*.004+(G[4]-215)*.004,(G[2]-341)*.005+(G[5]-286)*.005),l.value.addScaledVector(F,2.4),u.value.addScaledVector(F,1.3),$){if(!g.has(B)){let fe=bg(B),Ee=new $l(fe.canvas);B===.25&&(Ee.generateMipmaps=!1,Ee.minFilter=sn),g.set(B,{desk:fe,texture:Ee,frame:-1})}let ie=g.get(B);ie.frame!==le&&(ie.desk.paint(le,nl),ie.texture.needsUpdate=!0,ie.frame=le),a.monitors.value=ie.texture}a.picked.value=V.userData.picked??-1,a.pluckAge.value=V.userData.pluckAge??-1;let ne=V.userData.pointer;a.pointer.value.set(ne.x-525,ne.z-520,ne.click,ne.key),a.stroke.value=ne.click,a.restHand.value=V.userData.left*(1-(V.userData.reach?.left||0)),a.nibSpace.value.makeRotationY(ne.yaw*Math.PI/180).setPosition(ne.x/270,252/270,ne.z/270).invert(),a.lift.value=ne.key}function m(V){return V.userData.hit="16",V.material=new It({side:Nt,uniforms:{...a,hovered:{value:0},tablet:{value:1}},vertexShader:`attribute vec3 color;varying vec3 rgb,P,N;
    void main(){rgb=1.055*pow(max(color,vec3(.00001)),vec3(1./2.4))-.055;P=position*270.;N=normal;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float tablet,baking,hovered;uniform vec4 switches,climate;uniform mat4 nibSpace;
    varying vec3 rgb,P,N;
    float sat(float a){return clamp(a,0.,1.);}
    float bell(vec2 p,vec2 c,vec2 w){vec2 d=(p-c)/w;return exp(-dot(d,d));}
    ${Tc}
    ${ef}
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
    }`}),V}let y=new Map,w=0,x=new DataView(e);for(let V of Object.keys(qh)){let[D,q]=qh[V];w=Math.max(w,(D+q)*2)}for(;w<e.byteLength;){let V=x.getUint16(w,!0),D=x.getUint16(w+2,!0);w+=4,y.set(V,new ot(new Uint16Array(e,w,D),1)),w+=2*D}let b=[],S=[],T=Uint8Array.from({length:256},(V,D)=>Math.round(255*(1.055*Math.pow(Math.max(D/255,.001),1/2.4)-.055)));function A(){for(let{arr:V}of b)V.needsUpdate=!0}function _(V,D){let q=V.material,$=q.emissive.clone().multiplyScalar(q.emissiveIntensity),le=D==="A"?1:D==="G"?2:0,B=FM.indexOf(V.userData.surface),G=Number(V.name.split("_")[1]);V.userData.living=K2.includes(G),V.userData.living&&(V.frustumCulled=!1);let F=V.geometry.attributes.color.array;for(let P=0;P<F.length;P+=4)F[P]=T[F[P]],F[P+1]=T[F[P+1]],F[P+2]=T[F[P+2]];V.material=new It({vertexShader:zM,fragmentShader:Sg,defines:B===9?{LANDSCAPE:1}:{},vertexColors:!0,side:Nt,uniforms:{...a,part:{value:G},tablet:{value:0},emission:{value:$},channel:{value:le},kind:{value:B},hovered:{value:0}}}),G===63||G===68?(V.material.vertexShader=OM,V.material.fragmentShader=BM):V.userData.living&&(V.material.fragmentShader=VM(G,B));let ne=V.geometry,[ie,fe]=qh[G]||[],Ee=fe?new ot(new Uint16Array(e,ie*2,fe),1):null,Me=y.get(G);if(b.push({o:V,geo:ne,kind:B,hi:ne.index,coarse:Ee,wind:Me,arr:V.material,cache:[]}),D==="G"&&q.name==="Glow"){let P=ne.attributes.position,Te=new Map;for(let ce=0;ce<P.count;ce++){let re=new k().fromBufferAttribute(P,ce).applyMatrix4(V.matrixWorld).multiplyScalar(270),N=Math.round((re.x-110)/32);Te.has(N)||Te.set(N,new In),Te.get(N).expandByPoint(re)}R(V,[...Te.values()].map(ce=>ce.getCenter(new k)),.383,le)}D==="A"&&q.name==="Lamp"&&R(V,[new k(185,426,765)],1.06,le)}let M=new ui(1,1);function R(V,D,q,$){let le=new It({blending:cc,depthWrite:!1,transparent:!0,vertexShader:`varying vec2 vUV;
    void main(){vUV=2.*uv-1.;vec4 p=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy*${q};p.z+=.044;gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec2 vUV;
    void main(){float a=pow(max(1.-length(vUV),0.),3.1);gl_FragColor=vec4(1.,.421,.11,a*.52);}`}),B=new Mo(M,le,D.length);D.forEach((G,F)=>B.setMatrixAt(F,new ke().setPosition(V.worldToLocal(G.divideScalar(270))))),B.frustumCulled=!1,S.push({spr:B,channel:$}),V.add(B)}let L=new Uint8Array(t),U=-1,O=!1,Y=0,z=!1;function K(V,D=!1){if(V===U&&z===D)return;if(z=D,!Y&&(b.sort(($,le)=>+$.o.name.split("_")[1]-le.o.name.split("_")[1]),Y=Math.ceil(b.reduce(($,le)=>$+le.hi.count/3,0)/8),Y*6!==L.length))throw Error("visibility size");U=V;let q=(V===7?5:V)*Y*8;for(let $ of b){let le=V===6&&$.coarse||$.hi,B=le;if(V>=0&&V<5||V===7){if(!$.cache[V]){let ne=le.array,ie=new Uint16Array(ne.length),fe=0;for(let Ee=0,Me=q;Ee<ne.length;Ee+=3,Me++)L[Me>>3]&1<<(Me&7)&&(ie[fe++]=ne[Ee],ie[fe++]=ne[Ee+1],ie[fe++]=ne[Ee+2]);$.cache[V]=fe===ne.length?le:new ot(ie.slice(0,fe),1)}q+=le.count/3,B=$.cache[V]}let G=Number($.o.name.split("_")[1]),F=G===93||G===40||G===41||G===48||G===49||G<=4||G===9||G===36||G===38||G===43||G===48||G===49||G>=61&&G<=69;$.geo.setIndex(D&&$.wind?$.wind:$.o.userData.living||F&&V!==6?$.hi:B)}}function H(V,D,q,$){s.value.set(+V,+D,+q,+$);for(let{spr:le,channel:B}of S)le.visible=B===1?D:q}function Q(V,D=!1){o.value=V;for(let{o:q,geo:$,arr:le}of b)if($.clearGroups(),q.material=le,D){for(let[B,G]of q.userData.ranges)$.addGroup(B,G,0);q.material=[le]}O=D}return{workstation:m,lcdA:l,lcdB:u,swivel:h,tea:f,teaRotation:d,climate:a.climate,switches:s,set:_,update:H,trace:p,clock:a.seconds,choose:K,debug:Q,resetPrograms:A,info:()=>({lift:a.lift.value,active:U,coarseOn:U===6,split:O,switches:s.value.toArray(),glows:S.reduce((V,D)=>V+(D.spr.visible?D.spr.count:0),0)})}}function Ag(r,e,t,n){let i=r.getContext(),s=new tt,o=n.filter(D=>D.material?.uniforms?.tablet?.value===1),a=o[0].material.uniforms,c=new ke,l=new ke,u=new rt,h=new tt,f=Tc.replace("uniform float seconds;","uniform float seconds;uniform vec4 skyTime;uniform vec2 rainTime;").replace(/float sky=.*?;/,"float sky=skyTime.x;").replace(/float wind=.*?;/,"float wind=skyTime.y;").replace("37.*sin(u-.68)","skyTime.z").replace("(.6*sin(u*7.)+.39*cos(u*9.))","skyTime.w").replace("8.*u)+.14*sin(.21*p.x+.193*p.z+16.*u)","rainTime.x)+.14*sin(.21*p.x+.193*p.z+rainTime.y)"),d=new yt(new ui(2,2),new It({uniforms:{tea:a.tea,displayBounce:a.displayBounce,skyTime:{value:u},rainTime:{value:h},evening:{value:null},blend:{value:0},zoom:{value:1},climate:a.climate,seconds:a.seconds,switches:a.switches,rgb:{value:null},z:{value:null},screenInv:{value:c},displayInv:{value:l},nibSpace:a.nibSpace,lift:a.lift,stroke:a.stroke,paths:a.paths,advance:a.advance,restHand:a.restHand,repaint:{value:!1}},depthFunc:za,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D rgb,z,evening; uniform float zoom,blend;
  uniform mat4 screenInv,displayInv,nibSpace;
  uniform float lift,stroke;
  uniform bool repaint;
  float sat(float a){return clamp(a,0.,1.);}
  float bell(vec2 p,vec2 c,vec2 w){vec2 d=(p-c)/w;return exp(-dot(d,d));}
  uniform vec4 switches,climate;
  ${f}
  ${ef}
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
  }`}));d.frustumCulled=!1,d.renderOrder=-9999,d.layers.set(2),e.add(d);let v,g,p="",m="",y=[],w=!1,x=!1,b=0,S=n.filter(D=>D.userData.living&&!D.material.transparent).map(D=>[D,D.renderOrder]),T=!1;function A(D){if(T!==D){T=D;for(let[q,$]of S)q.renderOrder=D?$+3:$}}let _=n.map(D=>{if(D.userData.living)return[D,"life"];let q=[];for(let $=D;$;$=$.parent)q.push($.userData.name||$.name);return[D,D.userData.performer?"actor":q.includes("HeadTurn")?"face":(q.includes("Pen display")||q.includes("DrawingHand")||q.includes("Sleeve.R"))&&!q.includes("RestingHand")?"pen":""]}),M=null,R=0,L=null,U,O=!1,Y=0,z=0;function K(){L&&(L.dispose(),L=null,U.children[0].material.uniforms.frame.value=null)}function H(D,q,$){if(!D||O||q*$>5e5||!q||!$){K(),r.render(e,t),{triangles:Y,calls:z}=r.info.render;return}if(!U){U=new bo;let le=new yt(new ui(2,2),new It({uniforms:{frame:{value:null}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D frame;
      void main(){
       vec2 size=vec2(textureSize(frame,0));
       vec2 uv=gl_FragCoord.xy/size;
       vec2 p=vec2(.45,.45)/size;
       vec4 c=texture2D(frame,uv);
       vec4 s=.25*(texture2D(frame,uv+p)+texture2D(frame,uv-p)+
        texture2D(frame,uv+vec2(p.x,-p.y))+texture2D(frame,uv+vec2(-p.x,p.y)));
       float contrast=max(abs(c.a-s.a),dot(abs(c.rgb-s.rgb),vec3(.25,.55,.2)));
       gl_FragColor=mix(c,s,.57*smoothstep(.04,.18,contrast));
      }`}));le.frustumCulled=!1,U.add(le)}if(L&&(L.width!==q||L.height!==$)&&K(),L)r.setRenderTarget(L);else{if(L=new Pn(q,$),r.setRenderTarget(L),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE){O=!0,r.setRenderTarget(null),H(!1,q,$);return}U.children[0].material.uniforms.frame.value=L.texture}M&&(r.clear(),i.enable(i.SCISSOR_TEST),i.scissor(0,M.pad,q,M.height));try{r.render(e,t),{triangles:Y,calls:z}=r.info.render}finally{M&&(i.disable(i.SCISSOR_TEST),i.scissor(0,0,q,$)),r.setRenderTarget(null)}U.children[0].layers.mask=t.layers.mask,M&&(r.clear(),i.enable(i.SCISSOR_TEST),i.scissor(0,M.pad,q,M.height));try{r.render(U,t),Y+=2,z++}finally{M&&(i.disable(i.SCISSOR_TEST),i.scissor(0,0,q,$))}}function Q(){A(!1),K(),m="",p="",w=!1,t.layers.set(0);for(let D of y)D.layers.set(0);y=[],g&&(g.dispose(),g=null,d.material.uniforms.evening.value=null),v&&(v.dispose(),v=null,d.material.uniforms.rgb.value=d.material.uniforms.z.value=null)}function V(D,q,$,le=t,B=1,G=null,F=!1,ne=!1){w=!1,r.getDrawingBufferSize(s);let ie=s.x,fe=s.y,Ee=Math.ceil(Math.min(ie/1650,fe/1480)*755)+4,Me=ne?Math.max(0,Math.floor(fe*.5)-Ee):0;if(M=Me>3?{pad:Me,height:fe-Me*2}:null,R=ie*(M?M.height:fe),!D||x||ie*fe>26e5||!ie||!fe){v&&Q(),H(F,ie,fe);return}let P=a.seconds.value*(Math.PI/30);u.set(.59+.19*Math.sin(2*P+.45)+.135*Math.sin(5*P-.65)+.08*Math.cos(3*P),Math.sin(3*P+.83)+.39*Math.sin(8*P),37*Math.sin(P-.68),.6*Math.sin(P*7)+.39*Math.cos(P*9)),h.set(8*P,16*P),d.material.uniforms.zoom.value=B;let Te=a.switches.value.x,ce=[D,F,G!==null,ie,fe,...le.matrixWorld.elements,...le.projectionMatrix.elements,...q].join("/");if(m!==ce){v&&Q(),m=ce,p=D;let re=D==="pen"||D==="stroke";d.material.uniforms.repaint.value=re;for(let[N,de]of _)!o.includes(N)&&de&&(de==="life"||de==="actor"&&D!=="fx"||D===de||D==="stroke"&&de==="pen"||D==="pen"&&de==="face")&&y.push(N);for(let N of $)N&&y.push(N);for(let N of y)N.layers.set(2);v=new Pn(ie,fe,{samples:F?0:Math.min(4,i.getParameter(i.MAX_SAMPLES)),depthTexture:new es(ie,fe,Gi)});try{if(r.setRenderTarget(v),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE)throw Error("MSAA");if(a.baking.value=1,c.multiplyMatrices(le.matrixWorld,le.projectionMatrixInverse),re){l.copy(o[0].matrixWorld).invert();for(let N of o)N.material.uniforms.tablet.value=-1}G!==null&&(a.switches.value.x=1),r.render(e,le),d.material.uniforms.rgb.value=v.texture,d.material.uniforms.z.value=v.depthTexture}catch{x=!0}finally{a.switches.value.x=Te,a.baking.value=0,r.setRenderTarget(null);for(let N of o)N.material.uniforms.tablet.value=1}if(x){Q(),H(!1,ie,fe);return}}else(!G||g)&&(w=!0,b++);if(G>0&&!g){g=new Pn(ie,fe,{samples:v.samples});try{if(r.setRenderTarget(g),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE)throw Error("dusk");a.baking.value=1,a.switches.value.x=0;for(let re of o)re.material.uniforms.tablet.value=-1;r.render(e,le),d.material.uniforms.evening.value=g.texture}catch{x=!0}finally{a.baking.value=0,a.switches.value.x=Te,r.setRenderTarget(null);for(let re of o)re.material.uniforms.tablet.value=1}if(x){Q(),H(!1,ie,fe);return}}d.material.uniforms.blend.value=G||0,A(F),t.layers.set(2);try{H(F,ie,fe)}finally{t.layers.set(0),A(!1)}}return{render:V,reset:Q,info:()=>({hit:w,reuse:b,painted:R,triangles:Y,calls:z,mobile:!!(L&&v&&p),quick:!!L,failed:x,dual:!!g,cache:!!v,live:y.length,mode:p})}}function Eg(){let r=[],e=[],t,n,i=null,s=[],o,a,c,l=[],u=[],h=[],f=()=>performance.now(),d=b=>Math.round(b*100)/100,v=b=>d(b-o);function g(b){if(!i||s.length>=48e3||b.target.closest?.("#meterStop")||b.type==="pointermove"&&!b.buttons)return;let S=f(),T=b.timeStamp,A={type:b.type,trusted:b.isTrusted,input:T<=S&&T>=0?v(T):null,handler:v(S)};s.push(A),l.push(A)}for(let b of["click","pointerdown","pointermove","pointerup","wheel","keydown"])window.addEventListener(b,g,!0);document.addEventListener("visibilitychange",b=>{i&&u.push({t:v(f()),trusted:b?.isTrusted,hidden:document.hidden})});function p(b){let S=f();if(a??(a=d(S)),!i)return;let T=JSON.stringify([b.pose,b.face,b.hand,b.pluck,b.light,b.fairy,b.night,b.hover,b.buffer,b.rain,b.steam]),A=n===void 0?null:T!==n||b.rain||b.steam;n=T;let _={...b,changed:A,commands:v(b.commands),begin:v(b.begin),t:v(S),signal:null,display:null};for(let M of l)M.frame=b.id,M.commandsMs=d(_.commands-M.handler),M.submitMs=d(_.t-M.handler);return l=[],i.push(_),i.length>=24e3&&x(),M=>{_.signal=v(M)}}let m=document.createElement("button");m.id="meterStop",m.hidden=!0,document.body.append(m),m.onclick=x;function y(b){r=[],e=[],n=void 0,s=[],i=[],l=[],u=[],h=[],o=f(),m.hidden=!1,window.PerformanceObserver?.supportedEntryTypes?.includes("event")&&(t=new PerformanceObserver(S=>{for(let T of S.getEntries())i&&T.startTime>=o&&e.length<12e3&&e.push({name:T.name,input:v(T.startTime),handler:v(T.processingStart),end:v(T.processingEnd),duration:T.duration,interaction:T.interactionId})}),t.observe({type:"event",durationThreshold:16})),m.textContent=b?"\u25CF \u0421\u0442\u043E\u043F \xB7 \u0421\u043A\u0430\u0447\u0430\u0442\u044C JSON":"\u25CF Stop \xB7 Save JSON"}function w(b){return b=b.filter(Number.isFinite).map(d).sort((S,T)=>S-T),{n:b.length,medianMs:b.length?d((b[b.length-1>>1]+b[b.length>>1])/2):null,p95Ms:b[Math.ceil(.95*b.length)-1]??null,maxMs:b.at(-1)??null}}function x(){if(!i)return;m.hidden=!0;let b=i.slice(1).flatMap((_,M)=>_.motion&&i[M].motion&&!u.some(R=>R.t>=i[M].t&&R.t<=_.t)?[_.t-i[M].t]:[]);for(let _ of h){let M=i.find(R=>R.begin>=_.goal&&R.full);M&&M.flight===_.flight&&(_.frame=M.id,_.fullSubmit=d(M.t-_.goal),_.fullSignal=M.signal==null?null:d(M.signal-_.goal))}t?.disconnect();let S=new Map(i.map(_=>[_.id,_]));for(let _ of s){let M=S.get(_.frame);M?.changed&&M.signal!=null&&!u.some(R=>R.t>=_.handler&&R.t<=M.signal)&&(_.changedSignal=d(M.signal-_.handler))}for(let _ of h){let M=i.findIndex(R=>R.flight===_.flight&&R.begin>=_.goal);if(!(M<0))for(let R of["lodFull","dprFull"]){let L=i.slice(M).find(U=>U[R]);L?.flight===_.flight&&L.signal!=null&&(_[R]=d(L.signal-_.goal))}}let T={version:"Amber-052",life:r,paint:e,combined:i.reduce((_,M)=>_+M.combined,0),changedSignal:w(s.map(_=>_.changedSignal)),inputToCommands:w(s.map(_=>_.commandsMs)),stateAgeAtFence:w(i.filter(_=>_.signal!==null).map(_=>_.signal-_.begin)),viewport:[innerWidth,innerHeight],dpr:devicePixelRatio,readyMs:c,firstSubmitMs:a,durationMs:v(f()),motion:w(b),inputToNextSubmit:w(s.map(_=>_.submitMs)),dispatch:w(s.filter(_=>_.input!==null).map(_=>_.handler-_.input)),prepare:w(i.map(_=>_.prep)),selectIndices:w(i.map(_=>_.prepareLOD)),resize:w(i.map(_=>_.prepareSize)),commandsToSubmit:w(i.map(_=>_.t-_.commands)),submission:w(i.map(_=>_.t-_.begin)),gpuObserved:w(i.filter(_=>_.signal!=null).map(_=>_.signal-_.t)),fullRecovery:w(h.map(_=>_.fullSignal)),estimatedMissed60Hz:b.reduce((_,M)=>_+Math.max(0,Math.round(M*.06)-1),0),note:"ms. DOM timestamp, capture, CPU start/end, first fence observation. changed = render state, not pixel proof. paint = Event Timing, not canvas display. Physical input and display unknown. Null = unavailable or pending at stop.",frames:i,events:s,hidden:u,rest:h};i=null,l=[];let A=document.createElement("a");A.download="Madinas-Room-v0.52-"+Date.now()+".json",A.href=URL.createObjectURL(new Blob([JSON.stringify(T,null,2)],{type:"application/json"})),A.click(),setTimeout(()=>URL.revokeObjectURL(A.href),3e4)}return{lifecycle:b=>{i&&r.push({type:b,t:v(f())})},submit:p,begin:y,loaded:()=>c=d(f()),active:()=>!!i,settle:b=>{i&&h.push({flight:b,goal:v(f())})}}}function up(r,e){if(e===Pd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===qa||e===_c){let t=r.getIndex();if(t===null){let o=[],a=r.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);r.setIndex(o),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===qa)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var Cc=class extends Pr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new vp(t)}),this.register(function(t){return new _p(t)}),this.register(function(t){return new Ep(t)}),this.register(function(t){return new Rp(t)}),this.register(function(t){return new Cp(t)}),this.register(function(t){return new xp(t)}),this.register(function(t){return new bp(t)}),this.register(function(t){return new Mp(t)}),this.register(function(t){return new wp(t)}),this.register(function(t){return new gp(t)}),this.register(function(t){return new Sp(t)}),this.register(function(t){return new yp(t)}),this.register(function(t){return new Ap(t)}),this.register(function(t){return new Tp(t)}),this.register(function(t){return new pp(t)}),this.register(function(t){return new Pp(t)}),this.register(function(t){return new Ip(t)})}load(e,t,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=rs.extractUrlBase(e);o=rs.resolveURL(l,this.path)}else o=rs.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Oa(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,o={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Lg){try{o[ct.KHR_BINARY_GLTF]=new Lp(e)}catch(h){i&&i(h);return}s=JSON.parse(o[ct.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Bp(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],f=s.extensionsRequired||[];switch(h){case ct.KHR_MATERIALS_UNLIT:o[h]=new mp;break;case ct.KHR_DRACO_MESH_COMPRESSION:o[h]=new Dp(s,this.dracoLoader);break;case ct.KHR_TEXTURE_TRANSFORM:o[h]=new kp;break;case ct.KHR_MESH_QUANTIZATION:o[h]=new Up;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function HM(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},pp=class{constructor(e){this.parser=e,this.name=ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,u=new Ge(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Cn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new sc(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new rc(u),l.distance=h;break;case"spot":l=new ic(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),us(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},mp=class{constructor(){this.name=ct.KHR_MATERIALS_UNLIT}getMaterialType(){return Ri}extendParams(e,t,n){let i=[];e.color=new Ge(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Cn),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,rn))}return Promise.all(i)}},gp=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},vp=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new tt(a,a)}return Promise.all(s)}},_p=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hi}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},yp=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},xp=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Ge(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Cn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,rn)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},bp=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},Mp=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ge().setRGB(a[0],a[1],a[2],Cn),Promise.all(s)}},wp=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hi}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Sp=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ge().setRGB(a[0],a[1],a[2],Cn),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,rn)),Promise.all(s)}},Tp=class{constructor(e){this.parser=e,this.name=ct.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},Ap=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:hi}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},Ep=class{constructor(e){this.parser=e,this.name=ct.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Rp=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Cp=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Pp=class{constructor(e){this.name=ct.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}},Ip=class{constructor(e){this.name=ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==ji.TRIANGLES&&l.mode!==ji.TRIANGLE_STRIP&&l.mode!==ji.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let v of h){let g=new ke,p=new k,m=new gt,y=new k(1,1,1),w=new Mo(v.geometry,v.material,f);for(let x=0;x<f;x++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,x),c.SCALE&&y.fromBufferAttribute(c.SCALE,x),w.setMatrixAt(x,g.compose(p,m,y));for(let x in c)if(x==="_COLOR_0"){let b=c[x];w.instanceColor=new Ls(b.array,b.itemSize,b.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&v.geometry.setAttribute(x,c[x]);Yt.prototype.copy.call(w,v),this.parser.assignFinalMaterial(w),d.push(w)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Lg="glTF",Rc=12,Rg={JSON:1313821514,BIN:5130562},Lp=class{constructor(e){this.name=ct.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Rc),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Lg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Rc,s=new DataView(e,Rc),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let c=s.getUint32(o,!0);if(o+=4,c===Rg.JSON){let l=new Uint8Array(e,Rc+o,a);this.content=n.decode(l)}else if(c===Rg.BIN){let l=Rc+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Dp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=Fp[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Fp[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=il[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(let v in d.attributes){let g=d.attributes[v],p=c[v];p!==void 0&&(g.normalized=p)}h(d)},a,l,Cn,f)})})}},kp=class{constructor(){this.name=ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Up=class{constructor(){this.name=ct.KHR_MESH_QUANTIZATION}},tf=class extends ts{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,h=(n-t)/u,f=h*h,d=f*h,v=e*l,g=v-l,p=-2*d+3*f,m=d-f,y=1-p,w=m-f+h;for(let x=0;x!==a;x++){let b=o[g+x+a],S=o[g+x+c]*u,T=o[v+x+a],A=o[v+x]*u;s[x]=y*b+w*S+p*T+m*A}return s}},GM=new gt,Np=class extends tf{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return GM.fromArray(s).normalize().toArray(s),s}},ji={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},il={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Cg={9728:Rn,9729:sn,9984:Qu,9985:Va,9986:Co,9987:Ci},Pg={33071:br,33648:Ea,10497:wr},hp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Fp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Bs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},WM={CUBICSPLINE:void 0,LINEAR:_o,STEP:vo},fp={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function XM(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new So({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:$n})),r.DefaultMaterial}function Ho(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function us(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function qM(r,e,t){let n=!1,i=!1,s=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):r.attributes.position;o.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):r.attributes.normal;a.push(f)}if(s){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):r.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(r.morphAttributes.position=u),i&&(r.morphAttributes.normal=h),s&&(r.morphAttributes.color=f),r.morphTargetsRelative=!0,r})}function YM(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function jM(r){let e,t=r.extensions&&r.extensions[ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+dp(t.attributes):e=r.indices+":"+dp(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+dp(r.targets[n]);return e}function dp(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Op(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ZM(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var KM=new ke,Bp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new HM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new Ao(this.options.manager):this.textureLoader=new oc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Oa(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ho(s,a,i),us(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())s(u,a.children[l])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ct.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(rs.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=hp[i.type],a=il[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new ot(l,o,c))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],c=hp[i.type],l=il[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,v=i.normalized===!0,g,p;if(d&&d!==h){let m=Math.floor(f/d),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,w=t.cache.get(y);w||(g=new l(a,m*d,i.count*d/u),w=new Da(g,d/u),t.cache.add(y,w)),p=new ka(w,c,f%d/u,v)}else a===null?g=new l(i.count*c):g=new l(a,f,i.count*c),p=new ot(g,c,v);if(i.sparse!==void 0){let m=hp.SCALAR,y=il[i.sparse.indices.componentType],w=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,b=new y(o[1],w,i.sparse.count*m),S=new l(o[2],x,i.sparse.count*c);a!==null&&(p=new ot(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let T=0,A=b.length;T<A;T++){let _=b[T];if(p.setX(_,S[T*c]),c>=2&&p.setY(_,S[T*c+1]),c>=3&&p.setZ(_,S[T*c+2]),c>=4&&p.setW(_,S[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=v}return p})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let i=this,s=this.json,o=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(s.samplers||{})[o.sampler]||{};return u.magFilter=Cg[f.magFilter]||sn,u.minFilter=Cg[f.minFilter]||Ci,u.wrapS=Pg[f.wrapS]||wr,u.wrapT=Pg[f.wrapT]||wr,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Rn&&u.minFilter!==sn,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let v=f;t.isImageBitmapLoader===!0&&(v=function(g){let p=new _n(g);p.needsUpdate=!0,f(p)}),t.load(rs.resolveURL(h,s.path),v,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),us(h,o),h.userData.mimeType=o.mimeType||ZM(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[ct.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ct.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=s.associations.get(o);o=s.extensions[ct.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Fa,ci.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Na,ci.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return So}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],o,a={},c=s.extensions||{},l=[];if(c[ct.KHR_MATERIALS_UNLIT]){let h=i[ct.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,s,t))}else{let h=s.pbrMetallicRoughness||{};if(a.color=new Ge(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Cn),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,rn)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Nt);let u=s.alphaMode||fp.OPAQUE;if(u===fp.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===fp.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Ri&&(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new tt(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;a.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&o!==Ri&&(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Ri){let h=s.emissiveFactor;a.emissive=new Ge().setRGB(h[0],h[1],h[2],Cn)}return s.emissiveTexture!==void 0&&o!==Ri&&l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,rn)),Promise.all(l).then(function(){let h=new o(a);return s.name&&(h.name=s.name),us(h,s),t.associations.set(h,{materials:e}),s.extensions&&Ho(i,h,s),h})}createUniqueName(e){let t=Rt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Ig(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=jM(l),h=i[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[ct.KHR_DRACO_MESH_COMPRESSION]?f=s(l):f=Ig(new yn,l,t),i[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?XM(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,v=u.length;d<v;d++){let g=u[d],p=o[d],m,y=l[d];if(p.mode===ji.TRIANGLES||p.mode===ji.TRIANGLE_STRIP||p.mode===ji.TRIANGLE_FAN||p.mode===void 0)m=s.isSkinnedMesh===!0?new Yl(g,y):new yt(g,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===ji.TRIANGLE_STRIP?m.geometry=up(m.geometry,_c):p.mode===ji.TRIANGLE_FAN&&(m.geometry=up(m.geometry,qa));else if(p.mode===ji.LINES)m=new Zl(g,y);else if(p.mode===ji.LINE_STRIP)m=new wo(g,y);else if(p.mode===ji.LINE_LOOP)m=new Kl(g,y);else if(p.mode===ji.POINTS)m=new Jl(g,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&YM(m,s),m.name=t.createUniqueName(s.name||"mesh_"+e),us(m,s),p.extensions&&Ho(i,m,p),t.assignFinalMaterial(m),h.push(m)}for(let d=0,v=h.length;d<v;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return s.extensions&&Ho(i,h[0],s),h[0];let f=new hr;s.extensions&&Ho(i,f,s),t.associations.set(f,{meshes:e});for(let d=0,v=h.length;d<v;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new un(di.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ir(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),us(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let f=new ke;s!==null&&f.fromArray(s.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new jl(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let d=i.channels[h],v=i.samplers[d.sampler],g=d.target,p=g.node,m=i.parameters!==void 0?i.parameters[v.input]:v.input,y=i.parameters!==void 0?i.parameters[v.output]:v.output;g.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",y)),l.push(v),u.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],v=h[2],g=h[3],p=h[4],m=[];for(let y=0,w=f.length;y<w;y++){let x=f[y],b=d[y],S=v[y],T=g[y],A=p[y];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let _=n._createAnimationTracks(x,b,S,T,A);if(_)for(let M=0;M<_.length;M++)m.push(_[M])}return new To(s,void 0,m)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,KM)});for(let d=0,v=h.length;d<v;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(s.isBone===!0?u=new Ua:l.length>1?u=new hr:l.length===1?u=l[0]:u=new Yt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(s.name&&(u.userData.name=s.name,u.name=o),us(u,s),s.extensions&&Ho(n,u,s),s.matrix!==void 0){let h=new ke;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new hr;n.name&&(s.name=i.createUniqueName(n.name)),us(s,n),n.extensions&&Ho(t,s,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)s.add(c[u]);let l=u=>{let h=new Map;for(let[f,d]of i.associations)(f instanceof ci||f instanceof _n)&&h.set(f,d);return u.traverse(f=>{let d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=l(s),s})}_createAnimationTracks(e,t,n,i,s){let o=[],a=e.name?e.name:e.uuid,c=[];Bs[s.path]===Bs.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Bs[s.path]){case Bs.weights:l=Er;break;case Bs.rotation:l=Rr;break;case Bs.translation:case Bs.scale:l=Cr;break;default:switch(n.itemSize){case 1:l=Er;break;case 2:case 3:default:l=Cr;break}break}let u=i.interpolation!==void 0?WM[i.interpolation]:_o,h=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let v=new l(c[f]+"."+Bs[s.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),o.push(v)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Op(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Rr?Np:tf;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function JM(r,e,t){let n=e.attributes,i=new In;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new k(c[0],c[1],c[2]),new k(l[0],l[1],l[2])),a.normalized){let u=Op(il[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new k,c=new k;for(let l=0,u=s.length;l<u;l++){let h=s[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,v=f.max;if(d!==void 0&&v!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(v[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(v[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(v[2]))),f.normalized){let g=Op(il[f.componentType]);c.multiplyScalar(g)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new li;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function Ig(r,e,t){let n=e.attributes,i=[];function s(o,a){return t.getDependency("accessor",o).then(function(c){r.setAttribute(a,c)})}for(let o in n){let a=Fp[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(e.indices!==void 0&&!r.index){let o=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});i.push(o)}return ht.workingColorSpace!==Cn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ht.workingColorSpace}" not supported.`),us(r,e),JM(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?qM(r,e.targets,t):r})}function hs(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function zg(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}/*!
 * GSAP 3.13.0
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var xi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},sl={duration:.5,overwrite:!1,delay:0},rm,Un,zt,Ki=1e8,Dt=1/Ki,Yp=Math.PI*2,$M=Yp/4,QM=0,Vg=Math.sqrt,ew=Math.cos,tw=Math.sin,wn=function(e){return typeof e=="string"},$t=function(e){return typeof e=="function"},ds=function(e){return typeof e=="number"},ff=function(e){return typeof e>"u"},Fr=function(e){return typeof e=="object"},yi=function(e){return e!==!1},sm=function(){return typeof window<"u"},nf=function(e){return $t(e)||wn(e)},Hg=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Gn=Array.isArray,jp=/(?:-?\.?\d|\.)+/gi,om=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,qo=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,zp=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,am=/[+-]=-?[.\d]+/,Gg=/[^,'"\[\]\s]+/gi,nw=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,jt,Ur,Zp,lm,Di={},af={},Wg,Xg=function(e){return(af=ol(e,Di))&&Wn},df=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Uc=function(e,t){return!t&&console.warn(e)},qg=function(e,t){return e&&(Di[e]=t)&&af&&(af[e]=t)||Di},Nc=function(){return 0},iw={suppressEvents:!0,isStart:!0,kill:!1},rf={suppressEvents:!0,kill:!1},rw={suppressEvents:!0},cm={},Vs=[],Kp={},Yg,vi={},Vp={},Dg=30,sf=[],um="",hm=function(e){var t=e[0],n,i;if(Fr(t)||$t(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=sf.length;i--&&!sf[i].targetTest(t););n=sf[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new mm(e[i],n)))||e.splice(i,1);return e},Hs=function(e){return e._gsap||hm(Ji(e))[0]._gsap},fm=function(e,t,n){return(n=e[t])&&$t(n)?e[t]():ff(n)&&e.getAttribute&&e.getAttribute(t)||n},ei=function(e,t){return(e=e.split(",")).forEach(t)||e},Qt=function(e){return Math.round(e*1e5)/1e5||0},dn=function(e){return Math.round(e*1e7)/1e7||0},Yo=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},sw=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},lf=function(){var e=Vs.length,t=Vs.slice(0),n,i;for(Kp={},Vs.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},dm=function(e){return!!(e._initted||e._startAt||e.add)},jg=function(e,t,n,i){Vs.length&&!Un&&lf(),e.render(t,n,i||!!(Un&&t<0&&dm(e))),Vs.length&&!Un&&lf()},Zg=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(Gg).length<2?t:wn(e)?e.trim():e},Kg=function(e){return e},ki=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},ow=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},ol=function(e,t){for(var n in t)e[n]=t[n];return e},kg=function r(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Fr(t[n])?r(e[n]||(e[n]={}),t[n]):t[n]);return e},cf=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},Lc=function(e){var t=e.parent||jt,n=e.keyframes?ow(Gn(e.keyframes)):ki;if(yi(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},aw=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},Jg=function(e,t,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=e[i],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=o,t.parent=t._dp=e,t},pf=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=t._prev,o=t._next;s?s._next=o:e[n]===t&&(e[n]=o),o?o._prev=s:e[i]===t&&(e[i]=s),t._next=t._prev=t.parent=null},Gs=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Go=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},lw=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Jp=function(e,t,n,i){return e._startAt&&(Un?e._startAt.revert(rf):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},cw=function r(e){return!e||e._ts&&r(e.parent)},Ug=function(e){return e._repeat?al(e._tTime,e=e.duration()+e._rDelay)*e:0},al=function(e,t){var n=Math.floor(e=dn(e/t));return e&&n===e?n-1:n},uf=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},mf=function(e){return e._end=dn(e._start+(e._tDur/Math.abs(e._ts||e._rts||Dt)||0))},gf=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=dn(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),mf(e),n._dirty||Go(n,e)),e},$g=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=uf(e.rawTime(),t),(!t._dur||Bc(0,t.totalDuration(),n)-t._tTime>Dt)&&t.render(n,!0)),Go(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Dt}},Nr=function(e,t,n,i){return t.parent&&Gs(t),t._start=dn((ds(n)?n:n||e!==jt?Zi(e,n,t):e._time)+t._delay),t._end=dn(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Jg(e,t,"_first","_last",e._sort?"_start":0),$p(t)||(e._recent=t),i||$g(e,t),e._ts<0&&gf(e,e._tTime),e},Qg=function(e,t){return(Di.ScrollTrigger||df("scrollTrigger",t))&&Di.ScrollTrigger.create(t,e)},e3=function(e,t,n,i,s){if(_m(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!Un&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Yg!==_i.frame)return Vs.push(e),e._lazy=[s,i],1},uw=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},$p=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},hw=function(e,t,n,i){var s=e.ratio,o=t<0||!t&&(!e._start&&uw(e)&&!(!e._initted&&$p(e))||(e._ts<0||e._dp._ts<0)&&!$p(e))?0:1,a=e._rDelay,c=0,l,u,h;if(a&&e._repeat&&(c=Bc(0,e._tDur,t),u=al(c,a),e._yoyo&&u&1&&(o=1-o),u!==al(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||Un||i||e._zTime===Dt||!t&&e._zTime){if(!e._initted&&e3(e,t,i,n,c))return;for(h=e._zTime,e._zTime=t||(n?Dt:0),n||(n=t&&!h),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=c,l=e._pt;l;)l.r(o,l.d),l=l._next;t<0&&Jp(e,t,n,!0),e._onUpdate&&!n&&Li(e,"onUpdate"),c&&e._repeat&&!n&&e.parent&&Li(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&Gs(e,1),!n&&!Un&&(Li(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},fw=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},ll=function(e,t,n,i){var s=e._repeat,o=dn(t)||0,a=e._tTime/e._tDur;return a&&!i&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:dn(o*(s+1)+e._rDelay*s):o,a>0&&!i&&gf(e,e._tTime=e._tDur*a),e.parent&&mf(e),n||Go(e.parent,e),e},Ng=function(e){return e instanceof kn?Go(e):ll(e,e._dur)},dw={_start:0,endTime:Nc,totalDuration:Nc},Zi=function r(e,t,n){var i=e.labels,s=e._recent||dw,o=e.duration()>=Ki?s.endTime(!1):e._dur,a,c,l;return wn(t)&&(isNaN(t)||t in i)?(c=t.charAt(0),l=t.substr(-1)==="%",a=t.indexOf("="),c==="<"||c===">"?(a>=0&&(t=t.replace(/=/,"")),(c==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(l?(a<0?s:n).totalDuration()/100:1)):a<0?(t in i||(i[t]=o),i[t]):(c=parseFloat(t.charAt(a-1)+t.substr(a+1)),l&&n&&(c=c/100*(Gn(n)?n[0]:n).totalDuration()),a>1?r(e,t.substr(0,a-1),n)+c:o+c)):t==null?o:+t},Dc=function(e,t,n){var i=ds(t[1]),s=(i?2:1)+(e<2?0:1),o=t[s],a,c;if(i&&(o.duration=t[1]),o.parent=n,e){for(a=o,c=n;c&&!("immediateRender"in a);)a=c.vars.defaults||{},c=yi(c.vars.inherit)&&c.parent;o.immediateRender=yi(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new an(t[0],o,t[s+1])},Ws=function(e,t){return e||e===0?t(e):t},Bc=function(e,t,n){return n<e?e:n>t?t:n},Nn=function(e,t){return!wn(e)||!(t=nw.exec(e))?"":t[1]},pw=function(e,t,n){return Ws(n,function(i){return Bc(e,t,i)})},Qp=[].slice,t3=function(e,t){return e&&Fr(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Fr(e[0]))&&!e.nodeType&&e!==Ur},mw=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var s;return wn(i)&&!t||t3(i,1)?(s=n).push.apply(s,Ji(i)):n.push(i)})||n},Ji=function(e,t,n){return zt&&!t&&zt.selector?zt.selector(e):wn(e)&&!n&&(Zp||!cl())?Qp.call((t||lm).querySelectorAll(e),0):Gn(e)?mw(e,n):t3(e)?Qp.call(e,0):e?[e]:[]},em=function(e){return e=Ji(e)[0]||Uc("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Ji(t,n.querySelectorAll?n:n===e?Uc("Invalid scope")||lm.createElement("div"):e)}},n3=function(e){return e.sort(function(){return .5-Math.random()})},i3=function(e){if($t(e))return e;var t=Fr(e)?e:{each:e},n=Wo(t.ease),i=t.from||0,s=parseFloat(t.base)||0,o={},a=i>0&&i<1,c=isNaN(i)||a,l=t.axis,u=i,h=i;return wn(i)?u=h={center:.5,edges:.5,end:1}[i]||0:!a&&c&&(u=i[0],h=i[1]),function(f,d,v){var g=(v||t).length,p=o[g],m,y,w,x,b,S,T,A,_;if(!p){if(_=t.grid==="auto"?0:(t.grid||[1,Ki])[1],!_){for(T=-Ki;T<(T=v[_++].getBoundingClientRect().left)&&_<g;);_<g&&_--}for(p=o[g]=[],m=c?Math.min(_,g)*u-.5:i%_,y=_===Ki?0:c?g*h/_-.5:i/_|0,T=0,A=Ki,S=0;S<g;S++)w=S%_-m,x=y-(S/_|0),p[S]=b=l?Math.abs(l==="y"?x:w):Vg(w*w+x*x),b>T&&(T=b),b<A&&(A=b);i==="random"&&n3(p),p.max=T-A,p.min=A,p.v=g=(parseFloat(t.amount)||parseFloat(t.each)*(_>g?g-1:l?l==="y"?g/_:_:Math.max(_,g/_))||0)*(i==="edges"?-1:1),p.b=g<0?s-g:s,p.u=Nn(t.amount||t.each)||0,n=n&&g<0?f3(n):n}return g=(p[f]-p.min)/p.max||0,dn(p.b+(n?n(g):g)*p.v)+p.u}},tm=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=dn(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(ds(n)?0:Nn(n))}},r3=function(e,t){var n=Gn(e),i,s;return!n&&Fr(e)&&(i=n=e.radius||Ki,e.values?(e=Ji(e.values),(s=!ds(e[0]))&&(i*=i)):e=tm(e.increment)),Ws(t,n?$t(e)?function(o){return s=e(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),c=parseFloat(s?o.y:0),l=Ki,u=0,h=e.length,f,d;h--;)s?(f=e[h].x-a,d=e[h].y-c,f=f*f+d*d):f=Math.abs(e[h]-a),f<l&&(l=f,u=h);return u=!i||l<=i?e[u]:o,s||u===o||ds(o)?u:u+Nn(o)}:tm(e))},s3=function(e,t,n,i){return Ws(Gn(e)?!t:n===!0?!!(n=0):!i,function(){return Gn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},gw=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(s,o){return o(s)},i)}},vw=function(e,t){return function(n){return e(parseFloat(n))+(t||Nn(n))}},_w=function(e,t,n){return a3(e,t,0,1,n)},o3=function(e,t,n){return Ws(n,function(i){return e[~~t(i)]})},yw=function r(e,t,n){var i=t-e;return Gn(e)?o3(e,r(0,e.length),t):Ws(n,function(s){return(i+(s-e)%i)%i+e})},xw=function r(e,t,n){var i=t-e,s=i*2;return Gn(e)?o3(e,r(0,e.length-1),t):Ws(n,function(o){return o=(s+(o-e)%s)%s||0,e+(o>i?s-o:o)})},ul=function(e){for(var t=0,n="",i,s,o,a;~(i=e.indexOf("random(",t));)o=e.indexOf(")",i),a=e.charAt(i+7)==="[",s=e.substr(i+7,o-i-7).match(a?Gg:jp),n+=e.substr(t,i-t)+s3(a?s:+s[0],a?0:+s[1],+s[2]||1e-5),t=o+1;return n+e.substr(t,e.length-t)},a3=function(e,t,n,i,s){var o=t-e,a=i-n;return Ws(s,function(c){return n+((c-e)/o*a||0)})},bw=function r(e,t,n,i){var s=isNaN(e+t)?0:function(d){return(1-d)*e+d*t};if(!s){var o=wn(e),a={},c,l,u,h,f;if(n===!0&&(i=1)&&(n=null),o)e={p:e},t={p:t};else if(Gn(e)&&!Gn(t)){for(u=[],h=e.length,f=h-2,l=1;l<h;l++)u.push(r(e[l-1],e[l]));h--,s=function(v){v*=h;var g=Math.min(f,~~v);return u[g](v-g)},n=t}else i||(e=ol(Gn(e)?[]:{},e));if(!u){for(c in t)gm.call(a,e,c,"get",t[c]);s=function(v){return bm(v,a)||(o?e.p:e)}}}return Ws(n,s)},Fg=function(e,t,n){var i=e.labels,s=Ki,o,a,c;for(o in i)a=i[o]-t,a<0==!!n&&a&&s>(a=Math.abs(a))&&(c=o,s=a);return c},Li=function(e,t,n){var i=e.vars,s=i[t],o=zt,a=e._ctx,c,l,u;if(s)return c=i[t+"Params"],l=i.callbackScope||e,n&&Vs.length&&lf(),a&&(zt=a),u=c?s.apply(l,c):s.call(l),zt=o,u},Pc=function(e){return Gs(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Un),e.progress()<1&&Li(e,"onInterrupt"),e},rl,l3=[],c3=function(e){if(e)if(e=!e.name&&e.default||e,sm()||e.headless){var t=e.name,n=$t(e),i=t&&!n&&e.init?function(){this._props=[]}:e,s={init:Nc,render:bm,add:gm,kill:Fw,modifier:Nw,rawVars:0},o={targetTest:0,get:0,getSetter:vf,aliases:{},register:0};if(cl(),e!==i){if(vi[t])return;ki(i,ki(cf(e,s),o)),ol(i.prototype,ol(s,cf(e,o))),vi[i.prop=t]=i,e.targetTest&&(sf.push(i),cm[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}qg(t,i),e.register&&e.register(Wn,i,ti)}else l3.push(e)},Lt=255,Ic={aqua:[0,Lt,Lt],lime:[0,Lt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Lt],navy:[0,0,128],white:[Lt,Lt,Lt],olive:[128,128,0],yellow:[Lt,Lt,0],orange:[Lt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Lt,0,0],pink:[Lt,192,203],cyan:[0,Lt,Lt],transparent:[Lt,Lt,Lt,0]},Hp=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Lt+.5|0},u3=function(e,t,n){var i=e?ds(e)?[e>>16,e>>8&Lt,e&Lt]:0:Ic.black,s,o,a,c,l,u,h,f,d,v;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Ic[e])i=Ic[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&Lt,i&Lt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&Lt,e&Lt]}else if(e.substr(0,3)==="hsl"){if(i=v=e.match(jp),!t)c=+i[0]%360/360,l=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(l+1):u+l-u*l,s=u*2-o,i.length>3&&(i[3]*=1),i[0]=Hp(c+1/3,s,o),i[1]=Hp(c,s,o),i[2]=Hp(c-1/3,s,o);else if(~e.indexOf("="))return i=e.match(om),n&&i.length<4&&(i[3]=1),i}else i=e.match(jp)||Ic.transparent;i=i.map(Number)}return t&&!v&&(s=i[0]/Lt,o=i[1]/Lt,a=i[2]/Lt,h=Math.max(s,o,a),f=Math.min(s,o,a),u=(h+f)/2,h===f?c=l=0:(d=h-f,l=u>.5?d/(2-h-f):d/(h+f),c=h===s?(o-a)/d+(o<a?6:0):h===o?(a-s)/d+2:(s-o)/d+4,c*=60),i[0]=~~(c+.5),i[1]=~~(l*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},h3=function(e){var t=[],n=[],i=-1;return e.split(fs).forEach(function(s){var o=s.match(qo)||[];t.push.apply(t,o),n.push(i+=o.length+1)}),t.c=n,t},Og=function(e,t,n){var i="",s=(e+i).match(fs),o=t?"hsla(":"rgba(",a=0,c,l,u,h;if(!s)return e;if(s=s.map(function(f){return(f=u3(f,t,1))&&o+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(u=h3(e),c=n.c,c.join(i)!==u.c.join(i)))for(l=e.replace(fs,"1").split(qo),h=l.length-1;a<h;a++)i+=l[a]+(~c.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!l)for(l=e.split(fs),h=l.length-1;a<h;a++)i+=l[a]+s[a];return i+l[h]},fs=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Ic)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),Mw=/hsl[a]?\(/,pm=function(e){var t=e.join(" "),n;if(fs.lastIndex=0,fs.test(t))return n=Mw.test(t),e[1]=Og(e[1],n),e[0]=Og(e[0],n,h3(e[1])),!0},Fc,_i=(function(){var r=Date.now,e=500,t=33,n=r(),i=n,s=1e3/240,o=s,a=[],c,l,u,h,f,d,v=function g(p){var m=r()-i,y=p===!0,w,x,b,S;if((m>e||m<0)&&(n+=m-t),i+=m,b=i-n,w=b-o,(w>0||y)&&(S=++h.frame,f=b-h.time*1e3,h.time=b=b/1e3,o+=w+(w>=s?4:s-w),x=1),y||(c=l(g)),x)for(d=0;d<a.length;d++)a[d](b,f,S,p)};return h={time:0,frame:0,tick:function(){v(!0)},deltaRatio:function(p){return f/(1e3/(p||60))},wake:function(){Wg&&(!Zp&&sm()&&(Ur=Zp=window,lm=Ur.document||{},Di.gsap=Wn,(Ur.gsapVersions||(Ur.gsapVersions=[])).push(Wn.version),Xg(af||Ur.GreenSockGlobals||!Ur.gsap&&Ur||{}),l3.forEach(c3)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,c&&h.sleep(),l=u||function(p){return setTimeout(p,o-h.time*1e3+1|0)},Fc=1,v(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(c),Fc=0,l=Nc},lagSmoothing:function(p,m){e=p||1/0,t=Math.min(m||33,e)},fps:function(p){s=1e3/(p||240),o=h.time*1e3+s},add:function(p,m,y){var w=m?function(x,b,S,T){p(x,b,S,T),h.remove(w)}:p;return h.remove(p),a[y?"unshift":"push"](w),cl(),w},remove:function(p,m){~(m=a.indexOf(p))&&a.splice(m,1)&&d>=m&&d--},_listeners:a},h})(),cl=function(){return!Fc&&_i.wake()},dt={},ww=/^[\d.\-M][\d.\-,\s]/,Sw=/["']/g,Tw=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],s=1,o=n.length,a,c,l;s<o;s++)c=n[s],a=s!==o-1?c.lastIndexOf(","):c.length,l=c.substr(0,a),t[i]=isNaN(l)?l.replace(Sw,"").trim():+l,i=c.substr(a+1).trim();return t},Aw=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},Ew=function(e){var t=(e+"").split("("),n=dt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[Tw(t[1])]:Aw(e).split(",").map(Zg)):dt._CE&&ww.test(e)?dt._CE("",e):n},f3=function(e){return function(t){return 1-e(1-t)}},d3=function r(e,t){for(var n=e._first,i;n;)n instanceof kn?r(n,t):n.vars.yoyoEase&&(!n._yoyo||!n._repeat)&&n._yoyo!==t&&(n.timeline?r(n.timeline,t):(i=n._ease,n._ease=n._yEase,n._yEase=i,n._yoyo=t)),n=n._next},Wo=function(e,t){return e&&($t(e)?e:dt[e]||Ew(e))||t},jo=function(e,t,n,i){n===void 0&&(n=function(c){return 1-t(1-c)}),i===void 0&&(i=function(c){return c<.5?t(c*2)/2:1-t((1-c)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:i},o;return ei(e,function(a){dt[a]=Di[a]=s,dt[o=a.toLowerCase()]=n;for(var c in s)dt[o+(c==="easeIn"?".in":c==="easeOut"?".out":".inOut")]=dt[a+"."+c]=s[c]}),s},p3=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Gp=function r(e,t,n){var i=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),o=s/Yp*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*tw((u-o)*s)+1},c=e==="out"?a:e==="in"?function(l){return 1-a(1-l)}:p3(a);return s=Yp/s,c.config=function(l,u){return r(e,l,u)},c},Wp=function r(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},i=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:p3(n);return i.config=function(s){return r(e,s)},i};ei("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;jo(r+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});dt.Linear.easeNone=dt.none=dt.Linear.easeIn;jo("Elastic",Gp("in"),Gp("out"),Gp());(function(r,e){var t=1/e,n=2*t,i=2.5*t,s=function(a){return a<t?r*a*a:a<n?r*Math.pow(a-1.5/e,2)+.75:a<i?r*(a-=2.25/e)*a+.9375:r*Math.pow(a-2.625/e,2)+.984375};jo("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);jo("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});jo("Circ",function(r){return-(Vg(1-r*r)-1)});jo("Sine",function(r){return r===1?1:-ew(r*$M)+1});jo("Back",Wp("in"),Wp("out"),Wp());dt.SteppedEase=dt.steps=Di.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),s=t?1:0,o=1-Dt;return function(a){return((i*Bc(0,o,a)|0)+s)*n}}};sl.ease=dt["quad.out"];ei("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return um+=r+","+r+"Params,"});var mm=function(e,t){this.id=QM++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:fm,this.set=t?t.getSetter:vf},Oc=(function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,ll(this,+t.duration,1,1),this.data=t.data,zt&&(this._ctx=zt,zt.data.push(this)),Fc||_i.wake()}var e=r.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,ll(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(cl(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(gf(this,n),!s._dp||s.parent||$g(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Nr(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Dt||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),jg(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Ug(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Ug(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?al(this._tTime,s)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-Dt?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?uf(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-Dt?0:this._rts,this.totalTime(Bc(-Math.abs(this._delay),this.totalDuration(),s),i!==!1),mf(this),lw(this)},e.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(cl(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==Dt&&(this._tTime-=Dt)))),this):this._ps},e.startTime=function(n){if(arguments.length){this._start=n;var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Nr(i,this,n-this._delay),this}return this._start},e.endTime=function(n){return this._start+(yi(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?uf(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=rw);var i=Un;return Un=n,dm(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Un=i,this},e.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Ng(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Ng(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(Zi(this,n),yi(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,yi(i)),this._dur||(this._zTime=-Dt),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Dt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Dt,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-Dt)},e.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},e.then=function(n){var i=this;return new Promise(function(s){var o=$t(n)?n:Kg,a=function(){var l=i.then;i.then=null,$t(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=l),s(o),i.then=l};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?a():i._prom=a})},e.kill=function(){Pc(this)},r})();ki(Oc.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Dt,_prom:0,_ps:!1,_rts:1});var kn=(function(r){zg(e,r);function e(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=yi(n.sortChildren),jt&&Nr(n.parent||jt,hs(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&Qg(hs(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(i,s,o){return Dc(0,arguments,this),this},t.from=function(i,s,o){return Dc(1,arguments,this),this},t.fromTo=function(i,s,o,a){return Dc(2,arguments,this),this},t.set=function(i,s,o){return s.duration=0,s.parent=this,Lc(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new an(i,s,Zi(this,o),1),this},t.call=function(i,s,o){return Nr(this,an.delayedCall(0,i,s),o)},t.staggerTo=function(i,s,o,a,c,l,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=l,o.onCompleteParams=u,o.parent=this,new an(i,o,Zi(this,c)),this},t.staggerFrom=function(i,s,o,a,c,l,u){return o.runBackwards=1,Lc(o).immediateRender=yi(o.immediateRender),this.staggerTo(i,s,o,a,c,l,u)},t.staggerFromTo=function(i,s,o,a,c,l,u,h){return a.startAt=o,Lc(a).immediateRender=yi(a.immediateRender),this.staggerTo(i,s,a,c,l,u,h)},t.render=function(i,s,o){var a=this._time,c=this._dirty?this.totalDuration():this._tDur,l=this._dur,u=i<=0?0:dn(i),h=this._zTime<0!=i<0&&(this._initted||!l),f,d,v,g,p,m,y,w,x,b,S,T;if(this!==jt&&u>c&&i>=0&&(u=c),u!==this._tTime||o||h){if(a!==this._time&&l&&(u+=this._time-a,i+=this._time-a),f=u,x=this._start,w=this._ts,m=!w,h&&(l||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(S=this._yoyo,p=l+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,s,o);if(f=dn(u%p),u===c?(g=this._repeat,f=l):(b=dn(u/p),g=~~b,g&&g===b&&(f=l,g--),f>l&&(f=l)),b=al(this._tTime,p),!a&&this._tTime&&b!==g&&this._tTime-b*p-this._dur<=0&&(b=g),S&&g&1&&(f=l-f,T=1),g!==b&&!this._lock){var A=S&&b&1,_=A===(S&&g&1);if(g<b&&(A=!A),a=A?0:u%l?l:u,this._lock=1,this.render(a||(T?0:dn(g*p)),s,!l)._lock=0,this._tTime=u,!s&&this.parent&&Li(this,"onRepeat"),this.vars.repeatRefresh&&!T&&(this.invalidate()._lock=1),a&&a!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(l=this._dur,c=this._tDur,_&&(this._lock=2,a=A?l:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!T&&this.invalidate()),this._lock=0,!this._ts&&!m)return this;d3(this,T)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=fw(this,dn(a),dn(f)),y&&(u-=f-(f=y._start))),this._tTime=u,this._time=f,this._act=!w,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&u&&!s&&!b&&(Li(this,"onStart"),this._tTime!==u))return this;if(f>=a&&i>=0)for(d=this._first;d;){if(v=d._next,(d._act||f>=d._start)&&d._ts&&y!==d){if(d.parent!==this)return this.render(i,s,o);if(d.render(d._ts>0?(f-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(f-d._start)*d._ts,s,o),f!==this._time||!this._ts&&!m){y=0,v&&(u+=this._zTime=-Dt);break}}d=v}else{d=this._last;for(var M=i<0?i:f;d;){if(v=d._prev,(d._act||M<=d._end)&&d._ts&&y!==d){if(d.parent!==this)return this.render(i,s,o);if(d.render(d._ts>0?(M-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(M-d._start)*d._ts,s,o||Un&&dm(d)),f!==this._time||!this._ts&&!m){y=0,v&&(u+=this._zTime=M?-Dt:Dt);break}}d=v}}if(y&&!s&&(this.pause(),y.render(f>=a?0:-Dt)._zTime=f>=a?1:-1,this._ts))return this._start=x,mf(this),this.render(i,s,o);this._onUpdate&&!s&&Li(this,"onUpdate",!0),(u===c&&this._tTime>=this.totalDuration()||!u&&a)&&(x===this._start||Math.abs(w)!==Math.abs(this._ts))&&(this._lock||((i||!l)&&(u===c&&this._ts>0||!u&&this._ts<0)&&Gs(this,1),!s&&!(i<0&&!a)&&(u||a||!c)&&(Li(this,u===c&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<c&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,s){var o=this;if(ds(s)||(s=Zi(this,s,i)),!(i instanceof Oc)){if(Gn(i))return i.forEach(function(a){return o.add(a,s)}),this;if(wn(i))return this.addLabel(i,s);if($t(i))i=an.delayedCall(0,i);else return this}return this!==i?Nr(this,i,s):this},t.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-Ki);for(var c=[],l=this._first;l;)l._start>=a&&(l instanceof an?s&&c.push(l):(o&&c.push(l),i&&c.push.apply(c,l.getChildren(!0,s,o)))),l=l._next;return c},t.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},t.remove=function(i){return wn(i)?this.removeLabel(i):$t(i)?this.killTweensOf(i):(i.parent===this&&pf(this,i),i===this._recent&&(this._recent=this._last),Go(this))},t.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=dn(_i.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},t.addLabel=function(i,s){return this.labels[i]=Zi(this,s),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,s,o){var a=an.delayedCall(0,s||Nc,o);return a.data="isPause",this._hasPause=1,Nr(this,a,Zi(this,i))},t.removePause=function(i){var s=this._first;for(i=Zi(this,i);s;)s._start===i&&s.data==="isPause"&&Gs(s),s=s._next},t.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),c=a.length;c--;)zs!==a[c]&&a[c].kill(i,s);return this},t.getTweensOf=function(i,s){for(var o=[],a=Ji(i),c=this._first,l=ds(s),u;c;)c instanceof an?sw(c._targets,a)&&(l?(!zs||c._initted&&c._ts)&&c.globalTime(0)<=s&&c.globalTime(c.totalDuration())>s:!s||c.isActive())&&o.push(c):(u=c.getTweensOf(a,s)).length&&o.push.apply(o,u),c=c._next;return o},t.tweenTo=function(i,s){s=s||{};var o=this,a=Zi(o,i),c=s,l=c.startAt,u=c.onStart,h=c.onStartParams,f=c.immediateRender,d,v=an.to(o,ki({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(l&&"time"in l?l.time:o._time))/o.timeScale())||Dt,onStart:function(){if(o.pause(),!d){var p=s.duration||Math.abs((a-(l&&"time"in l?l.time:o._time))/o.timeScale());v._dur!==p&&ll(v,p,0,1).render(v._time,!0,!0),d=1}u&&u.apply(v,h||[])}},s));return f?v.render(0):v},t.tweenFromTo=function(i,s,o){return this.tweenTo(s,ki({startAt:{time:Zi(this,i)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),Fg(this,Zi(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),Fg(this,Zi(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Dt)},t.shiftChildren=function(i,s,o){o===void 0&&(o=0);for(var a=this._first,c=this.labels,l;a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(l in c)c[l]>=o&&(c[l]+=i);return Go(this)},t.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Go(this)},t.totalDuration=function(i){var s=0,o=this,a=o._last,c=Ki,l,u,h;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(h=o.parent;a;)l=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>c&&o._sort&&a._ts&&!o._lock?(o._lock=1,Nr(o,a,u-a._delay,1)._lock=0):c=u,u<0&&a._ts&&(s-=u,(!h&&!o._dp||h&&h.smoothChildTiming)&&(o._start+=u/o._ts,o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),c=0),a._end>s&&a._ts&&(s=a._end),a=l;ll(o,o===jt&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(i){if(jt._ts&&(jg(jt,uf(i,jt)),Yg=_i.frame),_i.frame>=Dg){Dg+=xi.autoSleep||120;var s=jt._first;if((!s||!s._ts)&&xi.autoSleep&&_i._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||_i.sleep()}}},e})(Oc);ki(kn.prototype,{_lock:0,_hasPause:0,_forcing:0});var Rw=function(e,t,n,i,s,o,a){var c=new ti(this._pt,e,t,0,1,xm,null,s),l=0,u=0,h,f,d,v,g,p,m,y;for(c.b=n,c.e=i,n+="",i+="",(m=~i.indexOf("random("))&&(i=ul(i)),o&&(y=[n,i],o(y,e,t),n=y[0],i=y[1]),f=n.match(zp)||[];h=zp.exec(i);)v=h[0],g=i.substring(l,h.index),d?d=(d+1)%5:g.substr(-5)==="rgba("&&(d=1),v!==f[u++]&&(p=parseFloat(f[u-1])||0,c._pt={_next:c._pt,p:g||u===1?g:",",s:p,c:v.charAt(1)==="="?Yo(p,v)-p:parseFloat(v)-p,m:d&&d<4?Math.round:0},l=zp.lastIndex);return c.c=l<i.length?i.substring(l,i.length):"",c.fp=a,(am.test(i)||m)&&(c.e=0),this._pt=c,c},gm=function(e,t,n,i,s,o,a,c,l,u){$t(i)&&(i=i(s||0,e,o));var h=e[t],f=n!=="get"?n:$t(h)?l?e[t.indexOf("set")||!$t(e["get"+t.substr(3)])?t:"get"+t.substr(3)](l):e[t]():h,d=$t(h)?l?Dw:v3:ym,v;if(wn(i)&&(~i.indexOf("random(")&&(i=ul(i)),i.charAt(1)==="="&&(v=Yo(f,i)+(Nn(f)||0),(v||v===0)&&(i=v))),!u||f!==i||nm)return!isNaN(f*i)&&i!==""?(v=new ti(this._pt,e,t,+f||0,i-(f||0),typeof h=="boolean"?Uw:_3,0,d),l&&(v.fp=l),a&&v.modifier(a,this,e),this._pt=v):(!h&&!(t in e)&&df(t,i),Rw.call(this,e,t,f,i,d,c||xi.stringFilter,l))},Cw=function(e,t,n,i,s){if($t(e)&&(e=kc(e,s,t,n,i)),!Fr(e)||e.style&&e.nodeType||Gn(e)||Hg(e))return wn(e)?kc(e,s,t,n,i):e;var o={},a;for(a in e)o[a]=kc(e[a],s,t,n,i);return o},vm=function(e,t,n,i,s,o){var a,c,l,u;if(vi[e]&&(a=new vi[e]).init(s,a.rawVars?t[e]:Cw(t[e],i,s,o,n),n,i,o)!==!1&&(n._pt=c=new ti(n._pt,s,e,0,1,a.render,a,0,a.priority),n!==rl))for(l=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)l[a._props[u]]=c;return a},zs,nm,_m=function r(e,t,n){var i=e.vars,s=i.ease,o=i.startAt,a=i.immediateRender,c=i.lazy,l=i.onUpdate,u=i.runBackwards,h=i.yoyoEase,f=i.keyframes,d=i.autoRevert,v=e._dur,g=e._startAt,p=e._targets,m=e.parent,y=m&&m.data==="nested"?m.vars.targets:p,w=e._overwrite==="auto"&&!rm,x=e.timeline,b,S,T,A,_,M,R,L,U,O,Y,z,K;if(x&&(!f||!s)&&(s="none"),e._ease=Wo(s,sl.ease),e._yEase=h?f3(Wo(h===!0?s:h,sl.ease)):0,h&&e._yoyo&&!e._repeat&&(h=e._yEase,e._yEase=e._ease,e._ease=h),e._from=!x&&!!i.runBackwards,!x||f&&!i.stagger){if(L=p[0]?Hs(p[0]).harness:0,z=L&&i[L.prop],b=cf(i,cm),g&&(g._zTime<0&&g.progress(1),t<0&&u&&a&&!d?g.render(-1,!0):g.revert(u&&v?rf:iw),g._lazy=0),o){if(Gs(e._startAt=an.set(p,ki({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!g&&yi(c),startAt:null,delay:0,onUpdate:l&&function(){return Li(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Un||!a&&!d)&&e._startAt.revert(rf),a&&v&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&v&&!g){if(t&&(a=!1),T=ki({overwrite:!1,data:"isFromStart",lazy:a&&!g&&yi(c),immediateRender:a,stagger:0,parent:m},b),z&&(T[L.prop]=z),Gs(e._startAt=an.set(p,T)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Un?e._startAt.revert(rf):e._startAt.render(-1,!0)),e._zTime=t,!a)r(e._startAt,Dt,Dt);else if(!t)return}for(e._pt=e._ptCache=0,c=v&&yi(c)||c&&!v,S=0;S<p.length;S++){if(_=p[S],R=_._gsap||hm(p)[S]._gsap,e._ptLookup[S]=O={},Kp[R.id]&&Vs.length&&lf(),Y=y===p?S:y.indexOf(_),L&&(U=new L).init(_,z||b,e,Y,y)!==!1&&(e._pt=A=new ti(e._pt,_,U.name,0,1,U.render,U,0,U.priority),U._props.forEach(function(H){O[H]=A}),U.priority&&(M=1)),!L||z)for(T in b)vi[T]&&(U=vm(T,b,e,Y,_,y))?U.priority&&(M=1):O[T]=A=gm.call(e,_,T,"get",b[T],Y,y,0,i.stringFilter);e._op&&e._op[S]&&e.kill(_,e._op[S]),w&&e._pt&&(zs=e,jt.killTweensOf(_,O,e.globalTime(t)),K=!e.parent,zs=0),e._pt&&c&&(Kp[R.id]=1)}M&&Mm(e),e._onInit&&e._onInit(e)}e._onUpdate=l,e._initted=(!e._op||e._pt)&&!K,f&&t<=0&&x.render(Ki,!0,!0)},Pw=function(e,t,n,i,s,o,a,c){var l=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,h,f,d;if(!l)for(l=e._ptCache[t]=[],f=e._ptLookup,d=e._targets.length;d--;){if(u=f[d][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return nm=1,e.vars[t]="+=0",_m(e,a),nm=0,c?Uc(t+" not eligible for reset"):1;l.push(u)}for(d=l.length;d--;)h=l[d],u=h._pt||h,u.s=(i||i===0)&&!s?i:u.s+(i||0)+o*u.c,u.c=n-u.s,h.e&&(h.e=Qt(n)+Nn(h.e)),h.b&&(h.b=u.s+Nn(h.b))},Iw=function(e,t){var n=e[0]?Hs(e[0]).harness:0,i=n&&n.aliases,s,o,a,c;if(!i)return t;s=ol({},t);for(o in i)if(o in s)for(c=i[o].split(","),a=c.length;a--;)s[c[a]]=s[o];return s},Lw=function(e,t,n,i){var s=t.ease||i||"power1.inOut",o,a;if(Gn(t))a=n[e]||(n[e]=[]),t.forEach(function(c,l){return a.push({t:l/(t.length-1)*100,v:c,e:s})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},kc=function(e,t,n,i,s){return $t(e)?e.call(t,n,i,s):wn(e)&&~e.indexOf("random(")?ul(e):e},m3=um+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",g3={};ei(m3+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return g3[r]=1});var an=(function(r){zg(e,r);function e(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:Lc(i))||this;var c=a.vars,l=c.duration,u=c.delay,h=c.immediateRender,f=c.stagger,d=c.overwrite,v=c.keyframes,g=c.defaults,p=c.scrollTrigger,m=c.yoyoEase,y=i.parent||jt,w=(Gn(n)||Hg(n)?ds(n[0]):"length"in i)?[n]:Ji(n),x,b,S,T,A,_,M,R;if(a._targets=w.length?hm(w):Uc("GSAP target "+n+" not found. https://gsap.com",!xi.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,v||f||nf(l)||nf(u)){if(i=a.vars,x=a.timeline=new kn({data:"nested",defaults:g||{},targets:y&&y.data==="nested"?y.vars.targets:w}),x.kill(),x.parent=x._dp=hs(a),x._start=0,f||nf(l)||nf(u)){if(T=w.length,M=f&&i3(f),Fr(f))for(A in f)~m3.indexOf(A)&&(R||(R={}),R[A]=f[A]);for(b=0;b<T;b++)S=cf(i,g3),S.stagger=0,m&&(S.yoyoEase=m),R&&ol(S,R),_=w[b],S.duration=+kc(l,hs(a),b,_,w),S.delay=(+kc(u,hs(a),b,_,w)||0)-a._delay,!f&&T===1&&S.delay&&(a._delay=u=S.delay,a._start+=u,S.delay=0),x.to(_,S,M?M(b,_,w):0),x._ease=dt.none;x.duration()?l=u=0:a.timeline=0}else if(v){Lc(ki(x.vars.defaults,{ease:"none"})),x._ease=Wo(v.ease||i.ease||"none");var L=0,U,O,Y;if(Gn(v))v.forEach(function(z){return x.to(w,z,">")}),x.duration();else{S={};for(A in v)A==="ease"||A==="easeEach"||Lw(A,v[A],S,v.easeEach);for(A in S)for(U=S[A].sort(function(z,K){return z.t-K.t}),L=0,b=0;b<U.length;b++)O=U[b],Y={ease:O.e,duration:(O.t-(b?U[b-1].t:0))/100*l},Y[A]=O.v,x.to(w,Y,L),L+=Y.duration;x.duration()<l&&x.to({},{duration:l-x.duration()})}}l||a.duration(l=x.duration())}else a.timeline=0;return d===!0&&!rm&&(zs=hs(a),jt.killTweensOf(w),zs=0),Nr(y,hs(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(h||!l&&!v&&a._start===dn(y._time)&&yi(h)&&cw(hs(a))&&y.data!=="nested")&&(a._tTime=-Dt,a.render(Math.max(0,-u)||0)),p&&Qg(hs(a),p),a}var t=e.prototype;return t.render=function(i,s,o){var a=this._time,c=this._tDur,l=this._dur,u=i<0,h=i>c-Dt&&!u?c:i<Dt?0:i,f,d,v,g,p,m,y,w,x;if(!l)hw(this,i,s,o);else if(h!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(f=h,w=this.timeline,this._repeat){if(g=l+this._rDelay,this._repeat<-1&&u)return this.totalTime(g*100+i,s,o);if(f=dn(h%g),h===c?(v=this._repeat,f=l):(p=dn(h/g),v=~~p,v&&v===p?(f=l,v--):f>l&&(f=l)),m=this._yoyo&&v&1,m&&(x=this._yEase,f=l-f),p=al(this._tTime,g),f===a&&!o&&this._initted&&v===p)return this._tTime=h,this;v!==p&&(w&&this._yEase&&d3(w,m),this.vars.repeatRefresh&&!m&&!this._lock&&f!==g&&this._initted&&(this._lock=o=1,this.render(dn(g*v),!0).invalidate()._lock=0))}if(!this._initted){if(e3(this,u?i:f,o,s,h))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&v!==p))return this;if(l!==this._dur)return this.render(i,s,o)}if(this._tTime=h,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=y=(x||this._ease)(f/l),this._from&&(this.ratio=y=1-y),!a&&h&&!s&&!p&&(Li(this,"onStart"),this._tTime!==h))return this;for(d=this._pt;d;)d.r(y,d.d),d=d._next;w&&w.render(i<0?i:w._dur*w._ease(f/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&Jp(this,i,s,o),Li(this,"onUpdate")),this._repeat&&v!==p&&this.vars.onRepeat&&!s&&this.parent&&Li(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&Jp(this,i,!0,!0),(i||!l)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&Gs(this,1),!s&&!(u&&!a)&&(h||a||m)&&(Li(this,h===c?"onComplete":"onReverseComplete",!0),this._prom&&!(h<c&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},t.resetTo=function(i,s,o,a,c){Fc||_i.wake(),this._ts||this.play();var l=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||_m(this,l),u=this._ease(l/this._dur),Pw(this,i,s,o,a,u,l,c)?this.resetTo(i,s,o,a,1):(gf(this,0),this.parent||Jg(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Pc(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Un),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,zs&&zs.vars.overwrite!==!0)._first||Pc(this),this.parent&&o!==this.timeline.totalDuration()&&ll(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,c=i?Ji(i):a,l=this._ptLookup,u=this._pt,h,f,d,v,g,p,m;if((!s||s==="all")&&aw(a,c))return s==="all"&&(this._pt=0),Pc(this);for(h=this._op=this._op||[],s!=="all"&&(wn(s)&&(g={},ei(s,function(y){return g[y]=1}),s=g),s=Iw(a,s)),m=a.length;m--;)if(~c.indexOf(a[m])){f=l[m],s==="all"?(h[m]=s,v=f,d={}):(d=h[m]=h[m]||{},v=s);for(g in v)p=f&&f[g],p&&((!("kill"in p.d)||p.d.kill(g)===!0)&&pf(this,p,"_pt"),delete f[g]),d!=="all"&&(d[g]=1)}return this._initted&&!this._pt&&u&&Pc(this),this},e.to=function(i,s){return new e(i,s,arguments[2])},e.from=function(i,s){return Dc(1,arguments)},e.delayedCall=function(i,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(i,s,o){return Dc(2,arguments)},e.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(i,s)},e.killTweensOf=function(i,s,o){return jt.killTweensOf(i,s,o)},e})(Oc);ki(an.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});ei("staggerTo,staggerFrom,staggerFromTo",function(r){an[r]=function(){var e=new kn,t=Qp.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var ym=function(e,t,n){return e[t]=n},v3=function(e,t,n){return e[t](n)},Dw=function(e,t,n,i){return e[t](i.fp,n)},kw=function(e,t,n){return e.setAttribute(t,n)},vf=function(e,t){return $t(e[t])?v3:ff(e[t])&&e.setAttribute?kw:ym},_3=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Uw=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},xm=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},bm=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},Nw=function(e,t,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(e,t,n),s=o},Fw=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?pf(this,t,"_pt"):t.dep||(n=1),t=i;return!n},Ow=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},Mm=function(e){for(var t=e._pt,n,i,s,o;t;){for(n=t._next,i=s;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:o)?t._prev._next=t:s=t,(t._next=i)?i._prev=t:o=t,t=n}e._pt=s},ti=(function(){function r(t,n,i,s,o,a,c,l,u){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||_3,this.d=c||this,this.set=l||ym,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=Ow,this.m=n,this.mt=s,this.tween=i},r})();ei(um+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(r){return cm[r]=1});Di.TweenMax=Di.TweenLite=an;Di.TimelineLite=Di.TimelineMax=kn;jt=new kn({sortChildren:!1,defaults:sl,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});xi.stringFilter=pm;var Xo=[],of={},Bw=[],Bg=0,zw=0,Xp=function(e){return(of[e]||Bw).map(function(t){return t()})},im=function(){var e=Date.now(),t=[];e-Bg>2&&(Xp("matchMediaInit"),Xo.forEach(function(n){var i=n.queries,s=n.conditions,o,a,c,l;for(a in i)o=Ur.matchMedia(i[a]).matches,o&&(c=1),o!==s[a]&&(s[a]=o,l=1);l&&(n.revert(),c&&t.push(n))}),Xp("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Bg=e,Xp("matchMedia"))},y3=(function(){function r(t,n){this.selector=n&&em(n),this.data=[],this._r=[],this.isReverted=!1,this.id=zw++,t&&this.add(t)}var e=r.prototype;return e.add=function(n,i,s){$t(n)&&(s=i,i=n,n=$t);var o=this,a=function(){var l=zt,u=o.selector,h;return l&&l!==o&&l.data.push(o),s&&(o.selector=em(s)),zt=o,h=i.apply(o,arguments),$t(h)&&o._r.push(h),zt=l,o.selector=u,o.isReverted=!1,h};return o.last=a,n===$t?a(o,function(c){return o.add(null,c)}):n?o[n]=a:a},e.ignore=function(n){var i=zt;zt=null,n(this),zt=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof an&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var s=this;if(n?(function(){for(var a=s.getTweens(),c=s.data.length,l;c--;)l=s.data[c],l.data==="isFlip"&&(l.revert(),l.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),c=s.data.length;c--;)l=s.data[c],l instanceof kn?l.data!=="nested"&&(l.scrollTrigger&&l.scrollTrigger.revert(),l.kill()):!(l instanceof an)&&l.revert&&l.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i)for(var o=Xo.length;o--;)Xo[o].id===this.id&&Xo.splice(o,1)},e.revert=function(n){this.kill(n||{})},r})(),Vw=(function(){function r(t){this.contexts=[],this.scope=t,zt&&zt.data.push(this)}var e=r.prototype;return e.add=function(n,i,s){Fr(n)||(n={matches:n});var o=new y3(0,s||this.scope),a=o.conditions={},c,l,u;zt&&!o.selector&&(o.selector=zt.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(l in n)l==="all"?u=1:(c=Ur.matchMedia(n[l]),c&&(Xo.indexOf(o)<0&&Xo.push(o),(a[l]=c.matches)&&(u=1),c.addListener?c.addListener(im):c.addEventListener("change",im)));return u&&i(o,function(h){return o.add(null,h)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),hf={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return c3(i)})},timeline:function(e){return new kn(e)},getTweensOf:function(e,t){return jt.getTweensOf(e,t)},getProperty:function(e,t,n,i){wn(e)&&(e=Ji(e)[0]);var s=Hs(e||{}).get,o=n?Kg:Zg;return n==="native"&&(n=""),e&&(t?o((vi[t]&&vi[t].get||s)(e,t,n,i)):function(a,c,l){return o((vi[a]&&vi[a].get||s)(e,a,c,l))})},quickSetter:function(e,t,n){if(e=Ji(e),e.length>1){var i=e.map(function(u){return Wn.quickSetter(u,t,n)}),s=i.length;return function(u){for(var h=s;h--;)i[h](u)}}e=e[0]||{};var o=vi[t],a=Hs(e),c=a.harness&&(a.harness.aliases||{})[t]||t,l=o?function(u){var h=new o;rl._pt=0,h.init(e,n?u+n:u,rl,0,[e]),h.render(1,h),rl._pt&&bm(1,rl)}:a.set(e,c);return o?l:function(u){return l(e,c,n?u+n:u,a,1)}},quickTo:function(e,t,n){var i,s=Wn.to(e,ki((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(c,l,u){return s.resetTo(t,c,l,u)};return o.tween=s,o},isTweening:function(e){return jt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Wo(e.ease,sl.ease)),kg(sl,e||{})},config:function(e){return kg(xi,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,s=e.defaults,o=e.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!vi[a]&&!Di[a]&&Uc(t+" effect requires "+a+" plugin.")}),Vp[t]=function(a,c,l){return n(Ji(a),ki(c||{},s),l)},o&&(kn.prototype[t]=function(a,c,l){return this.add(Vp[t](a,Fr(c)?c:(l=c)&&{},this),l)})},registerEase:function(e,t){dt[e]=Wo(t)},parseEase:function(e,t){return arguments.length?Wo(e,t):dt},getById:function(e){return jt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new kn(e),i,s;for(n.smoothChildTiming=yi(e.smoothChildTiming),jt.remove(n),n._dp=0,n._time=n._tTime=jt._time,i=jt._first;i;)s=i._next,(t||!(!i._dur&&i instanceof an&&i.vars.onComplete===i._targets[0]))&&Nr(n,i,i._start-i._delay),i=s;return Nr(jt,n,0),n},context:function(e,t){return e?new y3(e,t):zt},matchMedia:function(e){return new Vw(e)},matchMediaRefresh:function(){return Xo.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||im()},addEventListener:function(e,t){var n=of[e]||(of[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=of[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:yw,wrapYoyo:xw,distribute:i3,random:s3,snap:r3,normalize:_w,getUnit:Nn,clamp:pw,splitColor:u3,toArray:Ji,selector:em,mapRange:a3,pipe:gw,unitize:vw,interpolate:bw,shuffle:n3},install:Xg,effects:Vp,ticker:_i,updateRoot:kn.updateRoot,plugins:vi,globalTimeline:jt,core:{PropTween:ti,globals:qg,Tween:an,Timeline:kn,Animation:Oc,getCache:Hs,_removeLinkedListItem:pf,reverting:function(){return Un},context:function(e){return e&&zt&&(zt.data.push(e),e._ctx=zt),zt},suppressOverwrites:function(e){return rm=e}}};ei("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return hf[r]=an[r]});_i.add(kn.updateRoot);rl=hf.to({},{duration:0});var Hw=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},Gw=function(e,t){var n=e._targets,i,s,o;for(i in t)for(s=n.length;s--;)o=e._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=Hw(o,i)),o&&o.modifier&&o.modifier(t[i],e,n[s],i))},qp=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,s,o){o._onInit=function(a){var c,l;if(wn(s)&&(c={},ei(s,function(u){return c[u]=1}),s=c),t){c={};for(l in s)c[l]=t(s[l]);s=c}Gw(a,s)}}}},Wn=hf.registerPlugin({name:"attr",init:function(e,t,n,i,s){var o,a,c;this.tween=n;for(o in t)c=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(c||0)+"",t[o],i,s,0,0,o),a.op=o,a.b=c,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)Un?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},qp("roundProps",tm),qp("modifiers"),qp("snap",r3))||hf;an.version=kn.version=Wn.version="3.13.0";Wg=1;sm()&&cl();var Ww=dt.Power0,Xw=dt.Power1,qw=dt.Power2,Yw=dt.Power3,jw=dt.Power4,Zw=dt.Linear,Kw=dt.Quad,Jw=dt.Cubic,$w=dt.Quart,Qw=dt.Quint,e4=dt.Strong,t4=dt.Elastic,n4=dt.Back,i4=dt.SteppedEase,r4=dt.Bounce,s4=dt.Sine,o4=dt.Expo,a4=dt.Circ;/*!
 * CSSPlugin 3.13.0
 * https://gsap.com
 *
 * Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var x3,Xs,fl,Rm,$o,l4,b3,Cm,c4=function(){return typeof window<"u"},ms={},Jo=180/Math.PI,dl=Math.PI/180,hl=Math.atan2,M3=1e8,Pm=/([A-Z])/g,u4=/(left|right|width|margin|padding|x)/i,h4=/[\s,\(]\S/,Or={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Sm=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},f4=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},d4=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},p4=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},P3=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},I3=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},m4=function(e,t,n){return e.style[t]=n},g4=function(e,t,n){return e.style.setProperty(t,n)},v4=function(e,t,n){return e._gsap[t]=n},_4=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},y4=function(e,t,n,i,s){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},x4=function(e,t,n,i,s){var o=e._gsap;o[t]=n,o.renderTransform(s,o)},Zt="transform",bi=Zt+"Origin",b4=function r(e,t){var n=this,i=this.target,s=i.style,o=i._gsap;if(e in ms&&s){if(this.tfm=this.tfm||{},e!=="transform")e=Or[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=ps(i,a)}):this.tfm[e]=o.x?o[e]:ps(i,e),e===bi&&(this.tfm.zOrigin=o.zOrigin);else return Or.transform.split(",").forEach(function(a){return r.call(n,a,t)});if(this.props.indexOf(Zt)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(bi,t,"")),e=Zt}(s||t)&&this.props.push(e,t,s[e])},L3=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},M4=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(Pm,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=Cm(),(!s||!s.isStart)&&!n[Zt]&&(L3(n),i.zOrigin&&n[bi]&&(n[bi]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},D3=function(e,t){var n={target:e,props:[],revert:M4,save:b4};return e._gsap||Wn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},k3,Tm=function(e,t){var n=Xs.createElementNS?Xs.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Xs.createElement(e);return n&&n.style?n:Xs.createElement(e)},$i=function r(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(Pm,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&r(e,pl(t)||t,1)||""},w3="O,Moz,ms,Ms,Webkit".split(","),pl=function(e,t,n){var i=t||$o,s=i.style,o=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(w3[o]+e in s););return o<0?null:(o===3?"ms":o>=0?w3[o]:"")+e},Am=function(){c4()&&window.document&&(x3=window,Xs=x3.document,fl=Xs.documentElement,$o=Tm("div")||{style:{}},l4=Tm("div"),Zt=pl(Zt),bi=Zt+"Origin",$o.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",k3=!!pl("perspective"),Cm=Wn.core.reverting,Rm=1)},S3=function(e){var t=e.ownerSVGElement,n=Tm("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),s;i.style.display="block",n.appendChild(i),fl.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),fl.removeChild(n),s},T3=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},U3=function(e){var t,n;try{t=e.getBBox()}catch{t=S3(e),n=1}return t&&(t.width||t.height)||n||(t=S3(e)),t&&!t.width&&!t.x&&!t.y?{x:+T3(e,["x","cx","x1"])||0,y:+T3(e,["y","cy","y1"])||0,width:0,height:0}:t},N3=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&U3(e))},Qo=function(e,t){if(t){var n=e.style,i;t in ms&&t!==bi&&(t=Zt),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(Pm,"-$1").toLowerCase())):n.removeAttribute(t)}},qs=function(e,t,n,i,s,o){var a=new ti(e._pt,t,n,0,1,o?I3:P3);return e._pt=a,a.b=i,a.e=s,e._props.push(n),a},A3={deg:1,rad:1,turn:1},w4={grid:1,flex:1},Ys=function r(e,t,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=$o.style,c=u4.test(t),l=e.tagName.toLowerCase()==="svg",u=(l?"client":"offset")+(c?"Width":"Height"),h=100,f=i==="px",d=i==="%",v,g,p,m;if(i===o||!s||A3[i]||A3[o])return s;if(o!=="px"&&!f&&(s=r(e,t,n,"px")),m=e.getCTM&&N3(e),(d||o==="%")&&(ms[t]||~t.indexOf("adius")))return v=m?e.getBBox()[c?"width":"height"]:e[u],Qt(d?s/v*h:s/100*v);if(a[c?"width":"height"]=h+(f?o:i),g=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!l?e:e.parentNode,m&&(g=(e.ownerSVGElement||{}).parentNode),(!g||g===Xs||!g.appendChild)&&(g=Xs.body),p=g._gsap,p&&d&&p.width&&c&&p.time===_i.time&&!p.uncache)return Qt(s/p.width*h);if(d&&(t==="height"||t==="width")){var y=e.style[t];e.style[t]=h+i,v=e[u],y?e.style[t]=y:Qo(e,t)}else(d||o==="%")&&!w4[$i(g,"display")]&&(a.position=$i(e,"position")),g===e&&(a.position="static"),g.appendChild($o),v=$o[u],g.removeChild($o),a.position="absolute";return c&&d&&(p=Hs(g),p.time=_i.time,p.width=g[u]),Qt(f?v*s/h:v&&s?h/v*s:0)},ps=function(e,t,n,i){var s;return Rm||Am(),t in Or&&t!=="transform"&&(t=Or[t],~t.indexOf(",")&&(t=t.split(",")[0])),ms[t]&&t!=="transform"?(s=Hc(e,i),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:yf($i(e,bi))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=_f[t]&&_f[t](e,t,n)||$i(e,t)||fm(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Ys(e,t,s,n)+n:s},S4=function(e,t,n,i){if(!n||n==="none"){var s=pl(t,e,1),o=s&&$i(e,s,1);o&&o!==n?(t=s,n=o):t==="borderColor"&&(n=$i(e,"borderTopColor"))}var a=new ti(this._pt,e.style,t,0,1,xm),c=0,l=0,u,h,f,d,v,g,p,m,y,w,x,b;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=$i(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(g=e.style[t],e.style[t]=i,i=$i(e,t)||i,g?e.style[t]=g:Qo(e,t)),u=[n,i],pm(u),n=u[0],i=u[1],f=n.match(qo)||[],b=i.match(qo)||[],b.length){for(;h=qo.exec(i);)p=h[0],y=i.substring(c,h.index),v?v=(v+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(v=1),p!==(g=f[l++]||"")&&(d=parseFloat(g)||0,x=g.substr((d+"").length),p.charAt(1)==="="&&(p=Yo(d,p)+x),m=parseFloat(p),w=p.substr((m+"").length),c=qo.lastIndex-w.length,w||(w=w||xi.units[t]||x,c===i.length&&(i+=w,a.e+=w)),x!==w&&(d=Ys(e,t,g,w)||0),a._pt={_next:a._pt,p:y||l===1?y:",",s:d,c:m-d,m:v&&v<4||t==="zIndex"?Math.round:0});a.c=c<i.length?i.substring(c,i.length):""}else a.r=t==="display"&&i==="none"?I3:P3;return am.test(i)&&(a.e=0),this._pt=a,a},E3={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},T4=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=E3[n]||n,t[1]=E3[i]||i,t.join(" ")},A4=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,s=t.u,o=n._gsap,a,c,l;if(s==="all"||s===!0)i.cssText="",c=1;else for(s=s.split(","),l=s.length;--l>-1;)a=s[l],ms[a]&&(c=1,a=a==="transformOrigin"?bi:Zt),Qo(n,a);c&&(Qo(n,Zt),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Hc(n,1),o.uncache=1,L3(i)))}},_f={clearProps:function(e,t,n,i,s){if(s.data!=="isFromStart"){var o=e._pt=new ti(e._pt,t,n,0,0,A4);return o.u=i,o.pr=-10,o.tween=s,e._props.push(n),1}}},Vc=[1,0,0,1,0,0],F3={},O3=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},R3=function(e){var t=$i(e,Zt);return O3(t)?Vc:t.substr(7).match(om).map(Qt)},Im=function(e,t){var n=e._gsap||Hs(e),i=e.style,s=R3(e),o,a,c,l;return n.svg&&e.getAttribute("transform")?(c=e.transform.baseVal.consolidate().matrix,s=[c.a,c.b,c.c,c.d,c.e,c.f],s.join(",")==="1,0,0,1,0,0"?Vc:s):(s===Vc&&!e.offsetParent&&e!==fl&&!n.svg&&(c=i.display,i.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(l=1,a=e.nextElementSibling,fl.appendChild(e)),s=R3(e),c?i.display=c:Qo(e,"display"),l&&(a?o.insertBefore(e,a):o?o.appendChild(e):fl.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Em=function(e,t,n,i,s,o){var a=e._gsap,c=s||Im(e,!0),l=a.xOrigin||0,u=a.yOrigin||0,h=a.xOffset||0,f=a.yOffset||0,d=c[0],v=c[1],g=c[2],p=c[3],m=c[4],y=c[5],w=t.split(" "),x=parseFloat(w[0])||0,b=parseFloat(w[1])||0,S,T,A,_;n?c!==Vc&&(T=d*p-v*g)&&(A=x*(p/T)+b*(-g/T)+(g*y-p*m)/T,_=x*(-v/T)+b*(d/T)-(d*y-v*m)/T,x=A,b=_):(S=U3(e),x=S.x+(~w[0].indexOf("%")?x/100*S.width:x),b=S.y+(~(w[1]||w[0]).indexOf("%")?b/100*S.height:b)),i||i!==!1&&a.smooth?(m=x-l,y=b-u,a.xOffset=h+(m*d+y*g)-m,a.yOffset=f+(m*v+y*p)-y):a.xOffset=a.yOffset=0,a.xOrigin=x,a.yOrigin=b,a.smooth=!!i,a.origin=t,a.originIsAbsolute=!!n,e.style[bi]="0px 0px",o&&(qs(o,a,"xOrigin",l,x),qs(o,a,"yOrigin",u,b),qs(o,a,"xOffset",h,a.xOffset),qs(o,a,"yOffset",f,a.yOffset)),e.setAttribute("data-svg-origin",x+" "+b)},Hc=function(e,t){var n=e._gsap||new mm(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,s=n.scaleX<0,o="px",a="deg",c=getComputedStyle(e),l=$i(e,bi)||"0",u,h,f,d,v,g,p,m,y,w,x,b,S,T,A,_,M,R,L,U,O,Y,z,K,H,Q,V,D,q,$,le,B;return u=h=f=g=p=m=y=w=x=0,d=v=1,n.svg=!!(e.getCTM&&N3(e)),c.translate&&((c.translate!=="none"||c.scale!=="none"||c.rotate!=="none")&&(i[Zt]=(c.translate!=="none"?"translate3d("+(c.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(c.rotate!=="none"?"rotate("+c.rotate+") ":"")+(c.scale!=="none"?"scale("+c.scale.split(" ").join(",")+") ":"")+(c[Zt]!=="none"?c[Zt]:"")),i.scale=i.rotate=i.translate="none"),T=Im(e,n.svg),n.svg&&(n.uncache?(H=e.getBBox(),l=n.xOrigin-H.x+"px "+(n.yOrigin-H.y)+"px",K=""):K=!t&&e.getAttribute("data-svg-origin"),Em(e,K||l,!!K||n.originIsAbsolute,n.smooth!==!1,T)),b=n.xOrigin||0,S=n.yOrigin||0,T!==Vc&&(R=T[0],L=T[1],U=T[2],O=T[3],u=Y=T[4],h=z=T[5],T.length===6?(d=Math.sqrt(R*R+L*L),v=Math.sqrt(O*O+U*U),g=R||L?hl(L,R)*Jo:0,y=U||O?hl(U,O)*Jo+g:0,y&&(v*=Math.abs(Math.cos(y*dl))),n.svg&&(u-=b-(b*R+S*U),h-=S-(b*L+S*O))):(B=T[6],$=T[7],V=T[8],D=T[9],q=T[10],le=T[11],u=T[12],h=T[13],f=T[14],A=hl(B,q),p=A*Jo,A&&(_=Math.cos(-A),M=Math.sin(-A),K=Y*_+V*M,H=z*_+D*M,Q=B*_+q*M,V=Y*-M+V*_,D=z*-M+D*_,q=B*-M+q*_,le=$*-M+le*_,Y=K,z=H,B=Q),A=hl(-U,q),m=A*Jo,A&&(_=Math.cos(-A),M=Math.sin(-A),K=R*_-V*M,H=L*_-D*M,Q=U*_-q*M,le=O*M+le*_,R=K,L=H,U=Q),A=hl(L,R),g=A*Jo,A&&(_=Math.cos(A),M=Math.sin(A),K=R*_+L*M,H=Y*_+z*M,L=L*_-R*M,z=z*_-Y*M,R=K,Y=H),p&&Math.abs(p)+Math.abs(g)>359.9&&(p=g=0,m=180-m),d=Qt(Math.sqrt(R*R+L*L+U*U)),v=Qt(Math.sqrt(z*z+B*B)),A=hl(Y,z),y=Math.abs(A)>2e-4?A*Jo:0,x=le?1/(le<0?-le:le):0),n.svg&&(K=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!O3($i(e,Zt)),K&&e.setAttribute("transform",K))),Math.abs(y)>90&&Math.abs(y)<270&&(s?(d*=-1,y+=g<=0?180:-180,g+=g<=0?180:-180):(v*=-1,y+=y<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=h-((n.yPercent=h&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=f+o,n.scaleX=Qt(d),n.scaleY=Qt(v),n.rotation=Qt(g)+a,n.rotationX=Qt(p)+a,n.rotationY=Qt(m)+a,n.skewX=y+a,n.skewY=w+a,n.transformPerspective=x+o,(n.zOrigin=parseFloat(l.split(" ")[2])||!t&&n.zOrigin||0)&&(i[bi]=yf(l)),n.xOffset=n.yOffset=0,n.force3D=xi.force3D,n.renderTransform=n.svg?R4:k3?B3:E4,n.uncache=0,n},yf=function(e){return(e=e.split(" "))[0]+" "+e[1]},wm=function(e,t,n){var i=Nn(t);return Qt(parseFloat(t)+parseFloat(Ys(e,"x",n+"px",i)))+i},E4=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,B3(e,t)},Zo="0deg",zc="0px",Ko=") ",B3=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,c=n.z,l=n.rotation,u=n.rotationY,h=n.rotationX,f=n.skewX,d=n.skewY,v=n.scaleX,g=n.scaleY,p=n.transformPerspective,m=n.force3D,y=n.target,w=n.zOrigin,x="",b=m==="auto"&&e&&e!==1||m===!0;if(w&&(h!==Zo||u!==Zo)){var S=parseFloat(u)*dl,T=Math.sin(S),A=Math.cos(S),_;S=parseFloat(h)*dl,_=Math.cos(S),o=wm(y,o,T*_*-w),a=wm(y,a,-Math.sin(S)*-w),c=wm(y,c,A*_*-w+w)}p!==zc&&(x+="perspective("+p+Ko),(i||s)&&(x+="translate("+i+"%, "+s+"%) "),(b||o!==zc||a!==zc||c!==zc)&&(x+=c!==zc||b?"translate3d("+o+", "+a+", "+c+") ":"translate("+o+", "+a+Ko),l!==Zo&&(x+="rotate("+l+Ko),u!==Zo&&(x+="rotateY("+u+Ko),h!==Zo&&(x+="rotateX("+h+Ko),(f!==Zo||d!==Zo)&&(x+="skew("+f+", "+d+Ko),(v!==1||g!==1)&&(x+="scale("+v+", "+g+Ko),y.style[Zt]=x||"translate(0, 0)"},R4=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,c=n.rotation,l=n.skewX,u=n.skewY,h=n.scaleX,f=n.scaleY,d=n.target,v=n.xOrigin,g=n.yOrigin,p=n.xOffset,m=n.yOffset,y=n.forceCSS,w=parseFloat(o),x=parseFloat(a),b,S,T,A,_;c=parseFloat(c),l=parseFloat(l),u=parseFloat(u),u&&(u=parseFloat(u),l+=u,c+=u),c||l?(c*=dl,l*=dl,b=Math.cos(c)*h,S=Math.sin(c)*h,T=Math.sin(c-l)*-f,A=Math.cos(c-l)*f,l&&(u*=dl,_=Math.tan(l-u),_=Math.sqrt(1+_*_),T*=_,A*=_,u&&(_=Math.tan(u),_=Math.sqrt(1+_*_),b*=_,S*=_)),b=Qt(b),S=Qt(S),T=Qt(T),A=Qt(A)):(b=h,A=f,S=T=0),(w&&!~(o+"").indexOf("px")||x&&!~(a+"").indexOf("px"))&&(w=Ys(d,"x",o,"px"),x=Ys(d,"y",a,"px")),(v||g||p||m)&&(w=Qt(w+v-(v*b+g*T)+p),x=Qt(x+g-(v*S+g*A)+m)),(i||s)&&(_=d.getBBox(),w=Qt(w+i/100*_.width),x=Qt(x+s/100*_.height)),_="matrix("+b+","+S+","+T+","+A+","+w+","+x+")",d.setAttribute("transform",_),y&&(d.style[Zt]=_)},C4=function(e,t,n,i,s){var o=360,a=wn(s),c=parseFloat(s)*(a&&~s.indexOf("rad")?Jo:1),l=c-i,u=i+l+"deg",h,f;return a&&(h=s.split("_")[1],h==="short"&&(l%=o,l!==l%(o/2)&&(l+=l<0?o:-o)),h==="cw"&&l<0?l=(l+o*M3)%o-~~(l/o)*o:h==="ccw"&&l>0&&(l=(l-o*M3)%o-~~(l/o)*o)),e._pt=f=new ti(e._pt,t,n,i,l,f4),f.e=u,f.u="deg",e._props.push(n),f},C3=function(e,t){for(var n in t)e[n]=t[n];return e},P4=function(e,t,n){var i=C3({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,c,l,u,h,f,d,v;i.svg?(l=n.getAttribute("transform"),n.setAttribute("transform",""),o[Zt]=t,a=Hc(n,1),Qo(n,Zt),n.setAttribute("transform",l)):(l=getComputedStyle(n)[Zt],o[Zt]=t,a=Hc(n,1),o[Zt]=l);for(c in ms)l=i[c],u=a[c],l!==u&&s.indexOf(c)<0&&(d=Nn(l),v=Nn(u),h=d!==v?Ys(n,c,l,v):parseFloat(l),f=parseFloat(u),e._pt=new ti(e._pt,a,c,h,f-h,Sm),e._pt.u=v||0,e._props.push(c));C3(a,i)};ei("padding,margin,Width,Radius",function(r,e){var t="Top",n="Right",i="Bottom",s="Left",o=(e<3?[t,n,i,s]:[t+s,t+n,i+n,i+s]).map(function(a){return e<2?r+a:"border"+a+r});_f[e>1?"border"+r:r]=function(a,c,l,u,h){var f,d;if(arguments.length<4)return f=o.map(function(v){return ps(a,v,l)}),d=f.join(" "),d.split(f[0]).length===5?f[0]:d;f=(u+"").split(" "),d={},o.forEach(function(v,g){return d[v]=f[g]=f[g]||f[(g-1)/2|0]}),a.init(c,d,h)}});var Lm={name:"css",register:Am,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,s){var o=this._props,a=e.style,c=n.vars.startAt,l,u,h,f,d,v,g,p,m,y,w,x,b,S,T,A;Rm||Am(),this.styles=this.styles||D3(e),A=this.styles.props,this.tween=n;for(g in t)if(g!=="autoRound"&&(u=t[g],!(vi[g]&&vm(g,t,n,i,e,s)))){if(d=typeof u,v=_f[g],d==="function"&&(u=u.call(n,i,e,s),d=typeof u),d==="string"&&~u.indexOf("random(")&&(u=ul(u)),v)v(this,e,g,u,n)&&(T=1);else if(g.substr(0,2)==="--")l=(getComputedStyle(e).getPropertyValue(g)+"").trim(),u+="",fs.lastIndex=0,fs.test(l)||(p=Nn(l),m=Nn(u)),m?p!==m&&(l=Ys(e,g,l,m)+m):p&&(u+=p),this.add(a,"setProperty",l,u,i,s,0,0,g),o.push(g),A.push(g,0,a[g]);else if(d!=="undefined"){if(c&&g in c?(l=typeof c[g]=="function"?c[g].call(n,i,e,s):c[g],wn(l)&&~l.indexOf("random(")&&(l=ul(l)),Nn(l+"")||l==="auto"||(l+=xi.units[g]||Nn(ps(e,g))||""),(l+"").charAt(1)==="="&&(l=ps(e,g))):l=ps(e,g),f=parseFloat(l),y=d==="string"&&u.charAt(1)==="="&&u.substr(0,2),y&&(u=u.substr(2)),h=parseFloat(u),g in Or&&(g==="autoAlpha"&&(f===1&&ps(e,"visibility")==="hidden"&&h&&(f=0),A.push("visibility",0,a.visibility),qs(this,a,"visibility",f?"inherit":"hidden",h?"inherit":"hidden",!h)),g!=="scale"&&g!=="transform"&&(g=Or[g],~g.indexOf(",")&&(g=g.split(",")[0]))),w=g in ms,w){if(this.styles.save(g),d==="string"&&u.substring(0,6)==="var(--"&&(u=$i(e,u.substring(4,u.indexOf(")"))),h=parseFloat(u)),x||(b=e._gsap,b.renderTransform&&!t.parseTransform||Hc(e,t.parseTransform),S=t.smoothOrigin!==!1&&b.smooth,x=this._pt=new ti(this._pt,a,Zt,0,1,b.renderTransform,b,0,-1),x.dep=1),g==="scale")this._pt=new ti(this._pt,b,"scaleY",b.scaleY,(y?Yo(b.scaleY,y+h):h)-b.scaleY||0,Sm),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){A.push(bi,0,a[bi]),u=T4(u),b.svg?Em(e,u,0,S,0,this):(m=parseFloat(u.split(" ")[2])||0,m!==b.zOrigin&&qs(this,b,"zOrigin",b.zOrigin,m),qs(this,a,g,yf(l),yf(u)));continue}else if(g==="svgOrigin"){Em(e,u,1,S,0,this);continue}else if(g in F3){C4(this,b,g,f,y?Yo(f,y+u):u);continue}else if(g==="smoothOrigin"){qs(this,b,"smooth",b.smooth,u);continue}else if(g==="force3D"){b[g]=u;continue}else if(g==="transform"){P4(this,u,e);continue}}else g in a||(g=pl(g)||g);if(w||(h||h===0)&&(f||f===0)&&!h4.test(u)&&g in a)p=(l+"").substr((f+"").length),h||(h=0),m=Nn(u)||(g in xi.units?xi.units[g]:p),p!==m&&(f=Ys(e,g,l,m)),this._pt=new ti(this._pt,w?b:a,g,f,(y?Yo(f,y+h):h)-f,!w&&(m==="px"||g==="zIndex")&&t.autoRound!==!1?p4:Sm),this._pt.u=m||0,p!==m&&m!=="%"&&(this._pt.b=l,this._pt.r=d4);else if(g in a)S4.call(this,e,g,l,y?y+u:u);else if(g in e)this.add(e,g,l||e[g],y?y+u:u,i,s);else if(g!=="parseTransform"){df(g,u);continue}w||(g in a?A.push(g,0,a[g]):typeof e[g]=="function"?A.push(g,2,e[g]()):A.push(g,1,l||e[g])),o.push(g)}}T&&Mm(this)},render:function(e,t){if(t.tween._time||!Cm())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:ps,aliases:Or,getSetter:function(e,t,n){var i=Or[t];return i&&i.indexOf(",")<0&&(t=i),t in ms&&t!==bi&&(e._gsap.x||ps(e,"x"))?n&&b3===n?t==="scale"?_4:v4:(b3=n||{})&&(t==="scale"?y4:x4):e.style&&!ff(e.style[t])?m4:~t.indexOf("-")?g4:vf(e,t)},core:{_removeProperty:Qo,_getMatrix:Im}};Wn.utils.checkPrefix=pl;Wn.core.getStyleSaver=D3;(function(r,e,t,n){var i=ei(r+","+e+","+t,function(s){ms[s]=1});ei(e,function(s){xi.units[s]="deg",F3[s]=1}),Or[i[13]]=r+","+e,ei(n,function(s){var o=s.split(":");Or[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");ei("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){xi.units[r]="px"});Wn.registerPlugin(Lm);var vr=Wn.registerPlugin(Lm)||Wn,g6=vr.core.Tween;var Dm={"10":[1281.1807,441.6121],"11":[423.2194,931.2166],"12":[498,905.6342],"13":[1028.9223,464.939],"14":[202,571.9144],"15":[316,579],"16":[516,468],"01":[312.884,398.597],"02":[454.965,318.347],"03":[160,459.7567],"04":[1414.8543,461.1362],"05":[1230.7363,559.3787],"06":[1270.6878,680.1384],"07":[1300.9459,581.3514],"08":[1395.3518,597.3648],"09":[1387.8239,706.8597],A:[168,364.6112],B:[1115.8964,216.0772],C:[1395.9108,281.4312],D:[1074.1771,352.627],E:[244,696],F:[449,510],G:[395.3547,117.7985],H:[319,984.89],I:[605,389.2234]};var ea=[{id:"01",key:"screen_reel",type:"portfolio",node:"HIT_screen_reel",anchor:[313,410],marker:[313,292],elbows:[],polygon:[[282,368],[319,313],[344,452],[307,508]],ru:{object:"\u041E\u0441\u043D\u043E\u0432\u043D\u043E\u0439 \u043C\u043E\u043D\u0438\u0442\u043E\u0440",title:"\u0428\u043E\u0443\u0440\u0438\u043B",body:"\u0417\u0434\u0435\u0441\u044C \u043C\u043E\u0436\u043D\u043E \u0431\u0443\u0434\u0435\u0442 \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043F\u043E\u0434\u0431\u043E\u0440\u043A\u0443 \u043C\u043E\u0438\u0445 \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0445 \u0448\u043E\u0442\u043E\u0432. \u0414\u043B\u044F \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0444\u0440\u0430\u0433\u043C\u0435\u043D\u0442\u0430 \u044F \u0443\u043A\u0430\u0436\u0443 \u043F\u0440\u043E\u0435\u043A\u0442 \u0438 \u0441\u0432\u043E\u044E \u0440\u043E\u043B\u044C.",note:"\u0412\u0438\u0434\u0435\u043E \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u043E."},en:{object:"Main monitor",title:"Showreel",body:"This is where you\u2019ll be able to watch my reel. Each shot will have a production credit and a note about my role.",note:"Video pending."},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u044D\u043A\u0440\u0430\u043D \u0441\u043B\u0435\u0432\u0430",action:"\u041F\u043B\u0435\u0435\u0440 \u0438 \u0441\u043F\u0438\u0441\u043E\u043A \u043B\u0438\u0447\u043D\u044B\u0445 \u0448\u043E\u0442\u043E\u0432 \u0441 \u0440\u043E\u043B\u044F\u043C\u0438 \u0438 \u0442\u0430\u0439\u043C\u043A\u043E\u0434\u0430\u043C\u0438. \u041F\u043E \u043E\u043A\u043E\u043D\u0447\u0430\u043D\u0438\u0438 \u2014 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043A \u0440\u0430\u0437\u0431\u043E\u0440\u0430\u043C.",related:["02"]},{id:"02",key:"screen_shots",type:"portfolio",node:"HIT_screen_shots",anchor:[455,365],marker:[455,247],elbows:[],polygon:[[364,309],[530,277],[546,421],[380,453]],ru:{object:"\u0412\u0442\u043E\u0440\u043E\u0439 \u043C\u043E\u043D\u0438\u0442\u043E\u0440",title:"\u0420\u0430\u0437\u0431\u043E\u0440\u044B \u0448\u043E\u0442\u043E\u0432",body:"\u041A\u0430\u043A \u043C\u0435\u043D\u044F\u0435\u0442\u0441\u044F \u0438\u0433\u0440\u0430 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436\u0430 \u043E\u0442 \u043F\u0435\u0440\u0432\u043E\u0439 \u043F\u043E\u0437\u044B \u0434\u043E \u0444\u0438\u043D\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F? \u0417\u0434\u0435\u0441\u044C \u043C\u043E\u0436\u043D\u043E \u0431\u0443\u0434\u0435\u0442 \u0441\u0440\u0430\u0432\u043D\u0438\u0442\u044C \u044D\u0442\u0430\u043F\u044B \u0440\u0430\u0431\u043E\u0442\u044B \u043D\u0430\u0434 \u043E\u0434\u043D\u0438\u043C \u0448\u043E\u0442\u043E\u043C.",note:"\u041F\u0440\u0438\u043C\u0435\u0440 \u0448\u043E\u0442\u0430 \u043F\u043E\u043A\u0430 \u043D\u0435 \u0432\u044B\u0431\u0440\u0430\u043D."},en:{object:"Second monitor",title:"Shot breakdowns",body:"How does a performance change from the first pose to the finished movement? This space will show different passes of the same shot.",note:"No sample shot selected yet."},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u044D\u043A\u0440\u0430\u043D \u0441\u043F\u0440\u0430\u0432\u0430",action:"\u041E\u0434\u043D\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0439 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u0440\u0430\u0437\u0440\u0435\u0448\u0451\u043D\u043D\u044B\u0445 \u0432\u0435\u0440\u0441\u0438\u0439 \u043E\u0434\u043D\u043E\u0433\u043E \u0448\u043E\u0442\u0430 \u0441 \u043E\u0431\u0449\u0438\u043C \u0442\u0430\u0439\u043C\u043A\u043E\u0434\u043E\u043C \u0438 \u043F\u043E\u044F\u0441\u043D\u0435\u043D\u0438\u0435\u043C \u0437\u0430\u0434\u0430\u0447\u0438.",related:["01","16"]},{id:"03",key:"neuron",type:"portfolio",node:"HIT_neuron",anchor:[158,425],marker:[71,407],elbows:[],polygon:[[94,394],[131,369],[183,365],[213,396],[219,462],[197,485],[198,515],[129,521],[122,475],[95,458]],ru:{object:"\u0424\u0438\u0433\u0443\u0440\u043A\u0430 \u043D\u0435\u0439\u0440\u043E\u043D\u0430",title:"\xAB\u041D\u0435\u0439\u0440\u043E\u043D\u044B\xBB",body:"\u0412 \xAB\u041D\u0435\u0439\u0440\u043E\u043D\u0430\u0445\xBB \u044F \u0440\u0430\u0431\u043E\u0442\u0430\u043B\u0430 \u0432\u0435\u0434\u0443\u0449\u0438\u043C \u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440\u043E\u043C. \u0412 \u0440\u0430\u0437\u0431\u043E\u0440\u0435 \u0445\u043E\u0447\u0443 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E \u043F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0441\u0432\u043E\u0438 \u0448\u043E\u0442\u044B \u0438 \u0440\u0430\u0441\u0441\u043A\u0430\u0437\u0430\u0442\u044C \u043E \u0440\u0430\u0431\u043E\u0442\u0435 \u0441 \u043A\u043E\u043C\u0430\u043D\u0434\u043E\u0439.",note:"\u041F\u0440\u0438\u043C\u0435\u0440\u044B \u0438 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u0434\u043B\u044F \u043F\u043E\u043A\u0430\u0437\u0430 \u0435\u0449\u0451 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B."},en:{object:"Neuron figurine",title:"\u041D\u0435\u0439\u0440\u043E\u043D\u044B \xB7 Lead Animator",body:"I was the lead animator on \xAB\u041D\u0435\u0439\u0440\u043E\u043D\u044B\xBB. I\u2019ll separate my own shots from examples of how I worked with the team.",note:"Examples and production material are pending."},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u043F\u043E\u0434 \u043B\u0430\u043C\u043F\u043E\u0439",action:"\u0414\u0432\u0435 \u0447\u0430\u0441\u0442\u0438 \u043A\u0435\u0439\u0441\u0430. \u041B\u0438\u0447\u043D\u044B\u0435 \u0448\u043E\u0442\u044B \u0438 \u0440\u0430\u0431\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0449\u0438\u043C \u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440\u043E\u043C. \u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u043A\u043E\u043C\u0430\u043D\u0434\u044B \u043F\u043E\u0434\u043F\u0438\u0441\u0430\u0442\u044C \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E.",related:["02","12"]},{id:"04",key:"snow_globe",type:"portfolio",node:"HIT_snow_globe",anchor:[1434,416],marker:[1473,332],elbows:[],polygon:[[1380,405],[1395,376],[1423,362],[1455,367],[1481,391],[1483,430],[1466,453],[1479,495],[1387,486],[1393,451]],ru:{object:"\u0421\u043D\u0435\u0436\u043D\u044B\u0439 \u0448\u0430\u0440",title:"\xAB\u0413\u0435\u0440\u043E\u0438 \u0410\u0440\u043A\u0442\u0438\u043A\u0438\xBB",body:"\u042F \u0443\u0447\u0430\u0441\u0442\u0432\u043E\u0432\u0430\u043B\u0430 \u0432 \u0440\u0430\u0431\u043E\u0442\u0435 \u043D\u0430\u0434 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u043C \xAB\u0413\u0435\u0440\u043E\u0438 \u0410\u0440\u043A\u0442\u0438\u043A\u0438\xBB.",note:"\u0428\u043E\u0442\u044B \u0438 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u043C\u043E\u0435\u0433\u043E \u0432\u043A\u043B\u0430\u0434\u0430 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u044F \u043F\u043E\u043A\u0430\u0437\u0430."},en:{object:"Snow globe",title:"\u0413\u0435\u0440\u043E\u0438 \u0410\u0440\u043A\u0442\u0438\u043A\u0438",body:"I worked on the production of \xAB\u0413\u0435\u0440\u043E\u0438 \u0410\u0440\u043A\u0442\u0438\u043A\u0438\xBB.",note:"Selected shots and a breakdown of my contribution are pending clearance."},assets:[],position:"\u0421\u0442\u0435\u043B\u043B\u0430\u0436 \xB7 \u0441\u0432\u0435\u0440\u0445\u0443 \u0441\u043F\u0440\u0430\u0432\u0430",action:"\u0421\u043D\u0435\u0433 \u043E\u0441\u0435\u0434\u0430\u0435\u0442 \u0432\u043D\u0443\u0442\u0440\u0438 \u0448\u0430\u0440\u0430, \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u043F\u0440\u043E\u0435\u043A\u0442\u0430 \u0441 \u0434\u043E\u043F\u0443\u0449\u0435\u043D\u043D\u044B\u043C\u0438 \u043A \u043F\u043E\u043A\u0430\u0437\u0443 \u0448\u043E\u0442\u0430\u043C\u0438.",related:[]},{id:"05",key:"comic",type:"portfolio",node:"HIT_comic",anchor:[1232,532],marker:[1143,546],elbows:[],polygon:[[1206,487],[1269,492],[1265,583],[1202,577]],ru:{object:"\u041A\u043E\u043C\u0438\u043A\u0441",title:"\xAB\u0421\u0443\u043F\u0435\u0440\u0433\u0435\u0440\u043E\u0438.\u0440\u0443\xBB",body:"\u042F \u0443\u0447\u0430\u0441\u0442\u0432\u043E\u0432\u0430\u043B\u0430 \u0432 \u0440\u0430\u0431\u043E\u0442\u0435 \u043D\u0430\u0434 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u043C \xAB\u0421\u0443\u043F\u0435\u0440\u0433\u0435\u0440\u043E\u0438.\u0440\u0443\xBB.",note:"\u0428\u043E\u0442\u044B \u0438 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u043C\u043E\u0435\u0433\u043E \u0432\u043A\u043B\u0430\u0434\u0430 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u044F \u043F\u043E\u043A\u0430\u0437\u0430."},en:{object:"Comic book",title:"\u0421\u0443\u043F\u0435\u0440\u0433\u0435\u0440\u043E\u0438.\u0440\u0443",body:"I worked on \xAB\u0421\u0443\u043F\u0435\u0440\u0433\u0435\u0440\u043E\u0438.\u0440\u0443\xBB.",note:"Selected shots and a breakdown of my contribution are pending clearance."},assets:[],position:"\u0421\u0442\u0435\u043B\u043B\u0430\u0436 \xB7 \u0441\u043B\u0435\u0432\u0430 \u0432 \u0441\u0440\u0435\u0434\u043D\u0435\u043C \u0440\u044F\u0434\u0443",action:"\u0420\u0430\u0441\u043A\u0440\u044B\u0442\u044C \u043E\u0431\u043B\u043E\u0436\u043A\u0443 \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u0443 \u043A\u0430\u043C\u0435\u0440\u044B. \u0412\u043D\u0443\u0442\u0440\u0438 \u2014 \u0433\u0430\u043B\u0435\u0440\u0435\u044F \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u0445 \u0448\u043E\u0442\u043E\u0432.",related:[]},{id:"06",key:"yellow_road",type:"portfolio",node:"HIT_yellow_road",anchor:[1260,669],marker:[1205,771],elbows:[],polygon:[[1196,706],[1206,653],[1244,632],[1274,602],[1301,623],[1315,663],[1315,719]],ru:{object:"\u0414\u043E\u0440\u043E\u0433\u0430 \u0438\u0437 \u0436\u0451\u043B\u0442\u043E\u0433\u043E \u043A\u0438\u0440\u043F\u0438\u0447\u0430",title:"\xAB\u0412\u043E\u043B\u0448\u0435\u0431\u043D\u0438\u043A \u0418\u0437\u0443\u043C\u0440\u0443\u0434\u043D\u043E\u0433\u043E \u0433\u043E\u0440\u043E\u0434\u0430. \u0414\u043E\u0440\u043E\u0433\u0430 \u0438\u0437 \u0436\u0451\u043B\u0442\u043E\u0433\u043E \u043A\u0438\u0440\u043F\u0438\u0447\u0430\xBB",body:"\u042F \u0443\u0447\u0430\u0441\u0442\u0432\u043E\u0432\u0430\u043B\u0430 \u0432 \u0440\u0430\u0431\u043E\u0442\u0435 \u043D\u0430\u0434 \u044D\u0442\u0438\u043C \u0444\u0438\u043B\u044C\u043C\u043E\u043C. \u041C\u0438\u043D\u0438\u0430\u0442\u044E\u0440\u043D\u0430\u044F \u0434\u043E\u0440\u043E\u0433\u0430 \u043D\u0430 \u043F\u043E\u043B\u043A\u0435 \u043F\u043E\u043C\u043E\u0433\u0430\u0435\u0442 \u043D\u0430\u0439\u0442\u0438 \u0435\u0433\u043E \u0432 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439.",note:"\u0428\u043E\u0442\u044B \u0438 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u043C\u043E\u0435\u0433\u043E \u0432\u043A\u043B\u0430\u0434\u0430 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u044F \u043F\u043E\u043A\u0430\u0437\u0430."},en:{object:"Yellow brick road",title:"\u0412\u043E\u043B\u0448\u0435\u0431\u043D\u0438\u043A \u0418\u0437\u0443\u043C\u0440\u0443\u0434\u043D\u043E\u0433\u043E \u0433\u043E\u0440\u043E\u0434\u0430. \u0414\u043E\u0440\u043E\u0433\u0430 \u0438\u0437 \u0436\u0451\u043B\u0442\u043E\u0433\u043E \u043A\u0438\u0440\u043F\u0438\u0447\u0430",body:"I worked on this film. The little road on the bottom shelf marks its place in my studio.",note:"Selected shots and a breakdown of my contribution are pending clearance."},assets:[],position:"\u0421\u0442\u0435\u043B\u043B\u0430\u0436 \xB7 \u0432\u043D\u0438\u0437\u0443 \u0441\u043B\u0435\u0432\u0430",action:"\u041E\u0442\u0431\u043B\u0435\u0441\u043A \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u043F\u043E \u0438\u0437\u0433\u0438\u0431\u0443 \u0434\u043E\u0440\u043E\u0436\u043A\u0438. \u041E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u0444\u0438\u043B\u044C\u043C\u0430 \u0441 \u0443\u043A\u0430\u0437\u0430\u043D\u0438\u0435\u043C \u043B\u0438\u0447\u043D\u043E\u0433\u043E \u0432\u043A\u043B\u0430\u0434\u0430.",related:[]},{id:"07",key:"storybook",type:"portfolio",node:"HIT_storybook",anchor:[1301,545],marker:[1312,614],elbows:[],polygon:[[1270,496],[1335,504],[1334,594],[1265,584]],ru:{object:"\u0418\u043B\u043B\u044E\u0441\u0442\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u0430\u044F \u043A\u043D\u0438\u0433\u0430",title:"\xAB\u041C\u0430\u043B\u0443\u0448\u0430\xBB",body:"\u042F \u0443\u0447\u0430\u0441\u0442\u0432\u043E\u0432\u0430\u043B\u0430 \u0432 \u0440\u0430\u0431\u043E\u0442\u0435 \u043D\u0430\u0434 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u043C \xAB\u041C\u0430\u043B\u0443\u0448\u0430\xBB.",note:"\u0428\u043E\u0442\u044B \u0438 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u043C\u043E\u0435\u0433\u043E \u0432\u043A\u043B\u0430\u0434\u0430 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u044F \u043F\u043E\u043A\u0430\u0437\u0430."},en:{object:"Illustrated book",title:"\u041C\u0430\u043B\u0443\u0448\u0430",body:"I worked on \xAB\u041C\u0430\u043B\u0443\u0448\u0430\xBB.",note:"Selected shots and a breakdown of my contribution are pending clearance."},assets:[],position:"\u0421\u0442\u0435\u043B\u043B\u0430\u0436 \xB7 \u0446\u0435\u043D\u0442\u0440 \u0441\u0440\u0435\u0434\u043D\u0435\u0433\u043E \u0440\u044F\u0434\u0430",action:"\u0417\u0435\u043B\u0451\u043D\u0430\u044F \u043A\u043D\u0438\u0433\u0430 \u043F\u0440\u0438\u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F. \u041B\u0438\u0441\u0442\u0430\u043D\u0438\u0435 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u043D\u044B\u0445 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u043E\u0432 \u043F\u0440\u043E\u0435\u043A\u0442\u0430 \u0432 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0435.",related:[]},{id:"08",key:"saturn",type:"portfolio",node:"HIT_saturn",anchor:[1387,545],marker:[1461,571],elbows:[],polygon:[[1339,548],[1361,521],[1396,518],[1430,531],[1423,562],[1403,576],[1410,605],[1363,605],[1370,574],[1339,562]],ru:{object:"\u041C\u043E\u0434\u0435\u043B\u044C \u043F\u043B\u0430\u043D\u0435\u0442\u044B",title:"\xAB\u0421\u0431\u0435\u0436\u0430\u0432\u0448\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430\xBB",body:"\u042F \u0443\u0447\u0430\u0441\u0442\u0432\u043E\u0432\u0430\u043B\u0430 \u0432 \u0440\u0430\u0431\u043E\u0442\u0435 \u043D\u0430\u0434 \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u043C \xAB\u0421\u0431\u0435\u0436\u0430\u0432\u0448\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430\xBB.",note:"\u0428\u043E\u0442\u044B \u0438 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u043C\u043E\u0435\u0433\u043E \u0432\u043A\u043B\u0430\u0434\u0430 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u044F \u043F\u043E\u043A\u0430\u0437\u0430."},en:{object:"Planet model",title:"\u0421\u0431\u0435\u0436\u0430\u0432\u0448\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430",body:"I worked on \xAB\u0421\u0431\u0435\u0436\u0430\u0432\u0448\u0430\u044F \u043F\u043B\u0430\u043D\u0435\u0442\u0430\xBB.",note:"Selected shots and a breakdown of my contribution are pending clearance."},assets:[],position:"\u0421\u0442\u0435\u043B\u043B\u0430\u0436 \xB7 \u0441\u043F\u0440\u0430\u0432\u0430 \u0432 \u0441\u0440\u0435\u0434\u043D\u0435\u043C \u0440\u044F\u0434\u0443",action:"\u041A\u043E\u043B\u044C\u0446\u043E \u0441\u043B\u0435\u0433\u043A\u0430 \u043F\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044F. \u041A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u043F\u0440\u043E\u0435\u043A\u0442\u0430 \u0441 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u043C\u0438 \u0448\u043E\u0442\u0430\u043C\u0438.",related:[]},{id:"09",key:"chest",type:"portfolio",node:"HIT_chest",anchor:[1364,681],marker:[1403,789],elbows:[],polygon:[[1319,649],[1335,631],[1372,627],[1423,639],[1436,653],[1436,729],[1403,738],[1318,719]],ru:{object:"\u0421\u0442\u0430\u0440\u0438\u043D\u043D\u044B\u0439 \u0441\u0443\u043D\u0434\u0443\u043A",title:"\xAB\u0411\u043E\u043B\u0430\u0442\xBB",body:"\u042F \u0440\u0430\u0437\u0432\u0438\u0432\u0430\u044E \u043F\u0440\u043E\u0435\u043A\u0442 \u0434\u0435\u0442\u0441\u043A\u043E\u0433\u043E \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u043E\u043D\u043D\u043E\u0433\u043E \u0441\u0435\u0440\u0438\u0430\u043B\u0430 \u043D\u0430 \u043E\u0441\u0435\u0442\u0438\u043D\u0441\u043A\u043E\u043C \u044F\u0437\u044B\u043A\u0435. \u0412 \u0438\u0441\u0442\u043E\u0440\u0438\u0438 \u0411\u043E\u043B\u0430\u0442 \u043D\u0430\u0445\u043E\u0434\u0438\u0442 \u0443 \u0431\u0430\u0431\u0443\u0448\u043A\u0438 \u0438 \u0434\u0435\u0434\u0443\u0448\u043A\u0438 \u0441\u0443\u043D\u0434\u0443\u043A \u0441 \u043A\u043E\u0434\u043E\u0432\u044B\u043C \u0437\u0430\u043C\u043A\u043E\u043C.",note:"\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u043F\u0440\u043E\u0435\u043A\u0442\u0430 \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B."},en:{object:"Antique chest",title:"\u0411\u043E\u043B\u0430\u0442 \xB7 Bolat",body:"I\u2019m developing a children\u2019s animated series in Ossetian. Bolat finds a chest with a combination lock at his grandparents\u2019 house.",note:"Project artwork is pending."},assets:[],position:"\u0421\u0442\u0435\u043B\u043B\u0430\u0436 \xB7 \u0432\u043D\u0438\u0437\u0443 \u0441\u043F\u0440\u0430\u0432\u0430",action:"\u0429\u0435\u043B\u0447\u043E\u043A \u0437\u0430\u043C\u043A\u0430 \u0438 \u043F\u043E\u0434\u044A\u0451\u043C \u043A\u0440\u044B\u0448\u043A\u0438. \u041E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u0430\u0432\u0442\u043E\u0440\u0441\u043A\u043E\u0433\u043E \u043F\u0440\u043E\u0435\u043A\u0442\u0430 \u0441 \u0442\u0435\u043A\u0443\u0449\u0438\u043C \u0441\u0442\u0430\u0442\u0443\u0441\u043E\u043C.",related:["11"]},{id:"10",key:"tram",type:"portfolio",node:"HIT_tram",anchor:[1313,425],marker:[1200,356],elbows:[],polygon:[[1251,390],[1273,377],[1312,378],[1362,349],[1368,359],[1334,381],[1378,397],[1384,464],[1352,478],[1248,457]],ru:{object:"\u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u0442\u0440\u0430\u043C\u0432\u0430\u0439",title:"\xAB\u041F\u0440\u043E\u0433\u0443\u043B\u043A\u0430 \u043F\u043E \u043F\u0440\u043E\u0441\u043F\u0435\u043A\u0442\u0443 \u041C\u0438\u0440\u0430\xBB",body:"\u041C\u043E\u0439 \u043F\u0440\u043E\u0435\u043A\u0442 \u043E \u0412\u043B\u0430\u0434\u0438\u043A\u0430\u0432\u043A\u0430\u0437\u0435. \u0412 \u043D\u0451\u043C \u043C\u043E\u0436\u043D\u043E \u043F\u0440\u043E\u0439\u0442\u0438 \u043F\u043E \u043F\u0440\u043E\u0441\u043F\u0435\u043A\u0442\u0443 \u041C\u0438\u0440\u0430 \u0438 \u0440\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0437\u043D\u0430\u043A\u043E\u043C\u044B\u0435 \u0437\u0434\u0430\u043D\u0438\u044F \u0432 3D.",note:"\u0412 \u044D\u0442\u043E\u0439 \u0432\u0435\u0440\u0441\u0438\u0438 \u043D\u0435\u0442 \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430 \u0432 \u0438\u0433\u0440\u0443."},en:{object:"Red tram",title:"\u041F\u0440\u043E\u0433\u0443\u043B\u043A\u0430 \u043F\u043E \u043F\u0440\u043E\u0441\u043F\u0435\u043A\u0442\u0443 \u041C\u0438\u0440\u0430",body:"My project about Vladikavkaz lets visitors walk down Prospekt Mira and explore the buildings in 3D.",note:"This preview does not open the game."},assets:[],position:"\u0421\u0442\u0435\u043B\u043B\u0430\u0436 \xB7 \u0441\u0432\u0435\u0440\u0445\u0443 \u0441\u043B\u0435\u0432\u0430",action:"\u0412\u0430\u0433\u043E\u043D \u0442\u0438\u0445\u043E \u0437\u0432\u0435\u043D\u0438\u0442. \u0412 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0435 \u2014 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0430 \u043F\u043E \u0412\u043B\u0430\u0434\u0438\u043A\u0430\u0432\u043A\u0430\u0437\u0443. \u0417\u0430\u043F\u0443\u0441\u043A \u0438\u0433\u0440\u044B \u0442\u043E\u043B\u044C\u043A\u043E \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u043C \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0435\u043C.",related:[]},{id:"11",key:"slate",type:"portfolio",node:"HIT_slate",anchor:[413,822],marker:[422,931],elbows:[],polygon:[[361,800],[440,773],[449,786],[428,797],[447,794],[463,849],[390,864]],ru:{object:"\u041A\u0438\u043D\u043E\u0445\u043B\u043E\u043F\u0443\u0448\u043A\u0430",title:"\u0421\u0442\u0443\u0434\u0438\u044F Alanima",body:"\u042F \u0441\u043E\u043E\u0441\u043D\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u0438\u0446\u0430 \u0441\u0442\u0443\u0434\u0438\u0438 Alanima. \u0417\u0434\u0435\u0441\u044C \u044F \u0440\u0430\u0441\u0441\u043A\u0430\u0436\u0443 \u043E \u0441\u0442\u0443\u0434\u0438\u0438 \u0438 \u043D\u0430\u0448\u0438\u0445 \u043F\u0440\u043E\u0435\u043A\u0442\u0430\u0445.",note:"\u041F\u0440\u0435\u0437\u0435\u043D\u0442\u0430\u0446\u0438\u044F \u0441\u0442\u0443\u0434\u0438\u0438 \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u0430."},en:{object:"Clapperboard",title:"Alanima studio",body:"I co-founded Alanima. This space is for the studio and our projects.",note:"Studio presentation pending."},assets:[],position:"\u0421\u0442\u043E\u043B\u0438\u043A \xB7 \u043F\u043E \u0446\u0435\u043D\u0442\u0440\u0443",action:"\u0425\u043B\u043E\u043F\u043E\u043A \u0438 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043A \u0441\u0442\u0443\u0434\u0438\u0438, \u0440\u043E\u043B\u0438 \u0441\u043E\u043E\u0441\u043D\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u0438\u0446\u044B \u0438 \u0441\u0442\u0443\u0434\u0438\u0439\u043D\u044B\u043C \u043F\u0440\u043E\u0435\u043A\u0442\u0430\u043C.",related:["09","15"]},{id:"12",key:"microphone",type:"portfolio",node:"HIT_microphone",anchor:[488,768],marker:[578,759],elbows:[],polygon:[[457,739],[492,729],[512,742],[515,786],[498,809],[497,828],[519,838],[518,863],[462,864],[464,838],[476,828],[477,808],[455,794]],ru:{object:"\u041C\u0438\u043A\u0440\u043E\u0444\u043E\u043D",title:"\u041B\u0435\u043A\u0446\u0438\u0438 \u0438 \u0432\u044B\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u044F",body:"\u042F \u0432\u044B\u0441\u0442\u0443\u043F\u0430\u044E \u043D\u0430 \u043A\u043E\u043D\u0444\u0435\u0440\u0435\u043D\u0446\u0438\u044F\u0445 \u0438 \u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0445 \u043C\u0435\u0440\u043E\u043F\u0440\u0438\u044F\u0442\u0438\u044F\u0445. \u0421\u0440\u0435\u0434\u0438 \u043C\u043E\u0438\u0445 \u0442\u0435\u043C \u2014 \u0440\u0430\u0431\u043E\u0442\u0430 \u0432\u0435\u0434\u0443\u0449\u0435\u0433\u043E \u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440\u0430 \u0438 \u043E\u0446\u0435\u043D\u043A\u0430 \u043A\u0430\u0447\u0435\u0441\u0442\u0432\u0430 \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u0438.",note:"\u0417\u0430\u043F\u0438\u0441\u0438 \u0438 \u0441\u043B\u0430\u0439\u0434\u044B \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B."},en:{object:"Microphone",title:"Talks and teaching",body:"I speak at conferences and educational events about the work of a lead animator and how to assess animation quality.",note:"Recordings and slides are pending."},assets:[],position:"\u0421\u0442\u043E\u043B\u0438\u043A \xB7 \u0441\u043F\u0440\u0430\u0432\u0430",action:"\u041A\u043E\u0440\u043E\u0442\u043A\u043E \u0437\u0430\u0433\u043E\u0440\u0430\u0435\u0442\u0441\u044F \u0438\u043D\u0434\u0438\u043A\u0430\u0442\u043E\u0440. \u0421\u043F\u0438\u0441\u043E\u043A \u0432\u044B\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u0439 \u0441 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u043C\u0438 \u0437\u0430\u043F\u0438\u0441\u044F\u043C\u0438 \u0438 \u0441\u043B\u0430\u0439\u0434\u0430\u043C\u0438.",related:["03"]},{id:"13",key:"journal",type:"portfolio",node:"HIT_journal",anchor:[1045,486],marker:[935,559],elbows:[],polygon:[[995,488],[1037,462],[1099,470],[1102,495],[1064,518],[1027,514],[1016,527],[1005,521],[1009,510],[992,502]],ru:{object:"\u0415\u0436\u0435\u0434\u043D\u0435\u0432\u043D\u0438\u043A",title:"\u041E\u0431\u043E \u043C\u043D\u0435",body:"\u042F \u041C\u0430\u0434\u0438\u043D\u0430 \u0413\u0435\u0440\u0433\u0438\u0435\u0432\u0430, 3D-\u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440 \u0438 \u0432\u0435\u0434\u0443\u0449\u0438\u0439 \u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440. \u0412 \u043F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u0438 \u043E\u043A\u043E\u043B\u043E \u043F\u044F\u0442\u0438 \u043B\u0435\u0442. \u0412 \u043E\u0441\u043D\u043E\u0432\u043D\u043E\u043C \u044F \u0440\u0430\u0431\u043E\u0442\u0430\u044E \u0432 Blender, \u0442\u0430\u043A\u0436\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u044E Maya, Substance Painter \u0438 Marmoset.",note:"\u041F\u043E\u043B\u043D\u0443\u044E \u0438\u0441\u0442\u043E\u0440\u0438\u044E \u043C\u043E\u0435\u0433\u043E \u043F\u0443\u0442\u0438 \u0434\u043E\u0431\u0430\u0432\u043B\u044E \u043F\u043E\u0437\u0436\u0435."},en:{object:"Journal",title:"About me",body:"I\u2019m Madina Gergieva, a 3D animator and lead animator with about five years of experience. I work mainly in Blender and also use Maya, Substance Painter and Marmoset.",note:"A fuller career timeline will follow."},assets:[],position:"\u0421\u043A\u0430\u043C\u044C\u044F \xB7 \u0443 \u043F\u043B\u0435\u0434\u0430",action:"\u0415\u0436\u0435\u0434\u043D\u0435\u0432\u043D\u0438\u043A \u0440\u0430\u0441\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F. \u041A\u0440\u0430\u0442\u043A\u0430\u044F \u0431\u0438\u043E\u0433\u0440\u0430\u0444\u0438\u044F \u0441 \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0430\u043C\u0438 \u043A \u043E\u043F\u044B\u0442\u0443, \u0440\u0435\u0437\u044E\u043C\u0435 \u0438 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u0430\u043C.",related:["03","14","15"]},{id:"14",key:"folder",type:"portfolio",node:"HIT_folder",anchor:[197,546],marker:[137,621],elbows:[],polygon:[[125,531],[219,512],[268,549],[270,565],[185,583],[127,551]],ru:{object:"\u0421\u0438\u043D\u044F\u044F \u043F\u0430\u043F\u043A\u0430",title:"\u0420\u0435\u0437\u044E\u043C\u0435",body:"\u0417\u0434\u0435\u0441\u044C \u0431\u0443\u0434\u0443\u0442 \u0434\u0432\u0435 \u0432\u0435\u0440\u0441\u0438\u0438 \u043C\u043E\u0435\u0433\u043E \u0440\u0435\u0437\u044E\u043C\u0435 \u0434\u043B\u044F \u0441\u0442\u0443\u0434\u0438\u0439 \u0438 \u0440\u0435\u043A\u0440\u0443\u0442\u0435\u0440\u043E\u0432.",note:"\u0424\u0430\u0439\u043B\u044B PDF \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B."},en:{object:"Blue document folder",title:"R\xE9sum\xE9",body:"My r\xE9sum\xE9 will be available here in Russian and English.",note:"No PDFs are attached yet."},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u0443 \u043B\u0435\u0432\u043E\u0433\u043E \u043A\u0440\u0430\u044F",action:"\u0412\u044B\u0431\u043E\u0440 \u044F\u0437\u044B\u043A\u0430 \u0438 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 PDF. \u0421\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u0435 \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u0440\u0438 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0443\u044E\u0449\u0435\u0433\u043E \u0444\u0430\u0439\u043B\u0430.",related:["13","15"]},{id:"15",key:"phone",type:"portfolio",node:"HIT_phone",anchor:[316,548],marker:[280,636],elbows:[],polygon:[[275,549],[329,536],[357,542],[358,550],[300,568],[277,558]],ru:{object:"\u0421\u043C\u0430\u0440\u0442\u0444\u043E\u043D",title:"\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u044B",body:"\u0417\u0434\u0435\u0441\u044C \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043C\u043E\u0438 \u0440\u0430\u0431\u043E\u0447\u0438\u0435 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u044B \u0438 \u0441\u0441\u044B\u043B\u043A\u0438 \u043D\u0430 \u043F\u0440\u043E\u0444\u0435\u0441\u0441\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0435 \u043F\u0440\u043E\u0444\u0438\u043B\u0438.",note:"\u0410\u0434\u0440\u0435\u0441\u0430 \u0438 \u0441\u0441\u044B\u043B\u043A\u0438 \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B."},en:{object:"Phone",title:"Contact",body:"This is where you\u2019ll find my work contact details and professional profiles.",note:"Contact details and links are pending."},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u043F\u0435\u0440\u0435\u0434 \u043F\u0443\u043B\u044C\u0442\u043E\u043C",action:"\u042D\u043A\u0440\u0430\u043D \u043F\u0440\u043E\u0441\u044B\u043F\u0430\u0435\u0442\u0441\u044F. \u0421\u043F\u0438\u0441\u043E\u043A \u043F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u044B\u0445 \u0441\u043F\u043E\u0441\u043E\u0431\u043E\u0432 \u0441\u0432\u044F\u0437\u0438 \u0441 \u044F\u0432\u043D\u043E\u0439 \u043A\u043D\u043E\u043F\u043A\u043E\u0439 \u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F \u0430\u0434\u0440\u0435\u0441\u0430.",related:["14"]},{id:"16",key:"controller",type:"portfolio",node:"HIT_controller",anchor:[516,477],marker:[604,571],elbows:[[566,498]],polygon:[[461,459],[546,442],[583,485],[576,497],[490,513],[461,498],[456,476]],ru:{object:"\u041C\u044B\u0448\u044C \u0438 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u0430",title:"\u041A\u0430\u043A \u044F \u0430\u043D\u0438\u043C\u0438\u0440\u0443\u044E",body:"\u0412 Maya \u0438 Blender \u044F \u0432\u044B\u0441\u0442\u0430\u0432\u043B\u044F\u044E \u043F\u043E\u0437\u044B \u043C\u044B\u0448\u044C\u044E, \u043F\u0440\u0430\u0432\u043B\u044E \u043A\u043B\u044E\u0447\u0435\u0432\u044B\u0435 \u043A\u0430\u0434\u0440\u044B \u0438 \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u044E \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u0441 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B. \u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0438, \u043A\u0430\u043A \u043C\u0435\u043D\u044F\u0435\u0442\u0441\u044F \u0440\u0438\u0442\u043C \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F \u043D\u0430 \u0447\u0435\u0442\u044B\u0440\u0451\u0445 \u044D\u0442\u0430\u043F\u0430\u0445.",note:"\u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0439 \u044D\u0442\u0430\u043F\u044B \u043D\u0430 \u043F\u0430\u0443\u0437\u0435, \u0447\u0442\u043E\u0431\u044B \u0441\u0440\u0430\u0432\u043D\u0438\u0442\u044C \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435."},en:{object:"Mouse and keyboard",title:"How I animate",body:"In Maya and Blender I pose the character and edit keys with my mouse, then start playback from the keyboard. Compare four stages of animation.",note:"Switch stages on pause to compare the motion."},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u043F\u043E\u0434 \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u0430\u043C\u0438",action:"\u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u044C \u0447\u0435\u0442\u044B\u0440\u0435 \u0432\u0435\u0440\u0441\u0438\u0438 \u043E\u0434\u043D\u043E\u0433\u043E \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0431\u0435\u0437 \u0441\u043C\u0435\u043D\u044B \u043A\u0430\u043C\u0435\u0440\u044B. \u0421\u043E\u0445\u0440\u0430\u043D\u044F\u0442\u044C \u0442\u0435\u043A\u0443\u0449\u0443\u044E \u0444\u0430\u0437\u0443 \u043F\u0440\u0438 \u0441\u043C\u0435\u043D\u0435 \u044D\u0442\u0430\u043F\u0430.",related:["02"]},{id:"A",key:"desk_lamp",type:"atmosphere",node:"HIT_desk_lamp",anchor:[177,313],marker:[89,273],elbows:[],polygon:[[77,345],[91,291],[121,261],[171,252],[193,280],[219,294],[243,323],[212,342],[130,366],[123,332],[147,286],[106,313],[93,365],[92,501],[124,512],[122,537],[55,540],[54,508],[74,500]],ru:{object:"\u041D\u0430\u0441\u0442\u043E\u043B\u044C\u043D\u0430\u044F \u043B\u0430\u043C\u043F\u0430",title:"\u0421\u0432\u0435\u0442 \u043D\u0430 \u0441\u0442\u043E\u043B\u0435",body:"\u0421\u0440\u0430\u0432\u043D\u0438 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u0435 \u0432\u043E\u0437\u043B\u0435 \u0444\u0438\u0433\u0443\u0440\u043A\u0438 \u043D\u0435\u0439\u0440\u043E\u043D\u0430 \u0438 \u0441\u0438\u043D\u0435\u0439 \u043F\u0430\u043F\u043A\u0438.",note:""},en:{object:"Desk lamp",title:"Desk light",body:"Compare the light around the neuron and the blue folder.",note:""},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u043B\u0435\u0432\u044B\u0439 \u043A\u0440\u0430\u0439",action:"\u0421\u0432\u0435\u0442\u0438\u043B\u044C\u043D\u0438\u043A \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0435\u0442\u0441\u044F \u043D\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043C\u043E \u043E\u0442 \u0441\u043E\u043B\u043D\u0446\u0430. \u041C\u0435\u043D\u044F\u0435\u0442\u0441\u044F \u0441\u0432\u0435\u0442 \u043D\u0430 \u0441\u0442\u043E\u043B\u0435, \u043D\u0435 \u044D\u043A\u0441\u043F\u043E\u0437\u0438\u0446\u0438\u044F \u0432\u0441\u0435\u0439 \u043A\u043E\u043C\u043D\u0430\u0442\u044B.",related:[]},{id:"B",key:"window",type:"atmosphere",node:"HIT_window",anchor:[1112,281],marker:[1158,175],elbows:[],polygon:[[997,113],[1188,140],[1206,220],[1256,340],[1246,431],[1189,425],[1171,380],[1133,377],[1020,372],[1014,413],[917,405],[919,259]],ru:{object:"\u041E\u043A\u043D\u043E",title:"\u041F\u043E\u0433\u043E\u0434\u0430 \u0437\u0430 \u043E\u043A\u043D\u043E\u043C",body:"\u0412\u044B\u0431\u0435\u0440\u0438 \u043F\u043E\u0433\u043E\u0434\u0443 \u0438 \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0438 \u043D\u0430 \u0421\u0442\u043E\u043B\u043E\u0432\u0443\u044E \u0433\u043E\u0440\u0443 \u0447\u0435\u0440\u0435\u0437 \u0441\u0442\u0435\u043A\u043B\u043E.",note:""},en:{object:"Window",title:"Weather",body:"Change the weather over Table Mountain.",note:""},assets:[],position:"\u041E\u043A\u043D\u043E \xB7 \u0441\u0442\u0435\u043A\u043B\u043E \u043D\u0430\u0434 \u0440\u0430\u0434\u0438\u043E",action:"\u042F\u0441\u043D\u043E, \u0434\u043E\u0436\u0434\u044C \u0438\u043B\u0438 \u0441\u043D\u0435\u0433 \u0437\u0430 \u0441\u0442\u0435\u043A\u043B\u043E\u043C. \u0420\u0430\u043C\u0430, \u0448\u0442\u043E\u0440\u044B \u0438 \u0440\u0430\u0434\u0438\u043E \u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F \u043F\u0435\u0440\u0435\u0434 \u043E\u0441\u0430\u0434\u043A\u0430\u043C\u0438.",related:[]},{id:"C",key:"wall_clock",type:"atmosphere",node:"HIT_wall_clock",anchor:[1407,253],marker:[1344,183],elbows:[],polygon:[[1348,228],[1376,197],[1402,170],[1427,175],[1428,201],[1458,222],[1466,269],[1444,308],[1393,319],[1351,287]],ru:{object:"\u041D\u0430\u0441\u0442\u0435\u043D\u043D\u044B\u0435 \u0447\u0430\u0441\u044B",title:"\u0412\u0440\u0435\u043C\u044F \u0441\u0443\u0442\u043E\u043A",body:"\u0412\u044B\u0431\u0435\u0440\u0438 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u0435 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439. \u0421\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u043B\u0430\u043C\u043F\u044B \u0438 \u0433\u0438\u0440\u043B\u044F\u043D\u0434\u044B \u043C\u043E\u0436\u043D\u043E \u043C\u0435\u043D\u044F\u0442\u044C \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E.",note:""},en:{object:"Wall clock",title:"Time of day",body:"Choose the light in the room. The lamp and string lights have separate controls.",note:""},assets:[],position:"\u041F\u0440\u0430\u0432\u0430\u044F \u0441\u0442\u0435\u043D\u0430 \xB7 \u043D\u0430\u0434 \u0448\u0430\u0440\u043E\u043C",action:"\u0414\u0435\u043D\u044C, \u0437\u0430\u043A\u0430\u0442, \u043D\u043E\u0447\u044C. \u041C\u0435\u043D\u044F\u044E\u0442\u0441\u044F \u043D\u0435\u0431\u043E \u0438 \u043A\u043B\u044E\u0447\u0435\u0432\u043E\u0439 \u0441\u0432\u0435\u0442, \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u0435\u043B\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u044E\u0442\u0441\u044F.",related:[]},{id:"D",key:"radio",type:"atmosphere",node:"HIT_radio",anchor:[1070,409],marker:[974,368],elbows:[],polygon:[[1021,384],[1051,376],[1125,384],[1136,400],[1136,452],[1018,438]],ru:{object:"\u0420\u0430\u0434\u0438\u043E\u043F\u0440\u0438\u0451\u043C\u043D\u0438\u043A",title:"\u0420\u0430\u0434\u0438\u043E \xB7 Amber",body:"\u0412 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439 \u0437\u0432\u0443\u0447\u0438\u0442 \u043F\u0440\u0438\u0433\u043B\u0443\u0448\u0451\u043D\u043D\u044B\u0439 lo-fi \xABAmber\xBB. \u041C\u043E\u0436\u043D\u043E \u0432\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443 \u0438 \u0441\u043B\u0443\u0448\u0430\u0442\u044C \u0442\u043E\u043B\u044C\u043A\u043E \u043A\u043E\u043C\u043D\u0430\u0442\u0443 \u0438 \u0443\u043B\u0438\u0446\u0443.",note:"\u0422\u0440\u0438 \u0440\u0435\u0433\u0443\u043B\u044F\u0442\u043E\u0440\u0430 \u0433\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u0438 \u043D\u0430\u0445\u043E\u0434\u044F\u0442\u0441\u044F \u0440\u044F\u0434\u043E\u043C \u0441 \u043A\u043D\u043E\u043F\u043A\u043E\u0439 \u0437\u0432\u0443\u043A\u0430."},en:{object:"Radio",title:"Radio \xB7 Amber",body:"Amber is the quiet lo-fi track playing in my studio. Turn off the music to hear just the room and the street outside.",note:"Adjust the three levels using the sliders beside the sound button."},assets:[],position:"\u041F\u043E\u0434\u043E\u043A\u043E\u043D\u043D\u0438\u043A \xB7 \u043B\u0435\u0432\u0435\u0435 \u0431\u0430\u0448\u043D\u0438",action:"\u041C\u0443\u0437\u044B\u043A\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E \u044F\u0432\u043D\u043E\u0439 \u043A\u043E\u043C\u0430\u043D\u0434\u0435. \u0414\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u043F\u043E\u0441\u0442\u043E\u044F\u043D\u043D\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438. \u041D\u0435 \u0437\u0432\u0443\u0447\u0438\u0442 \u0432 \u0441\u043A\u0440\u044B\u0442\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0435.",related:[]},{id:"E",key:"guitar",type:"atmosphere",node:"HIT_guitar",anchor:[244,610],marker:[149,568],elbows:[],polygon:[[156,722],[214,630],[243,532],[299,539],[307,622],[268,722]],ru:{object:"\u0413\u0438\u0442\u0430\u0440\u0430",title:"\u041C\u043E\u044F \u0433\u0438\u0442\u0430\u0440\u0430",body:"\u0412\u044B\u0431\u0435\u0440\u0438 \u0441\u0442\u0440\u0443\u043D\u0443 \u0438\u043B\u0438 \u043F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u043E \u0432\u0441\u0435\u043C \u0448\u0435\u0441\u0442\u0438.",note:""},en:{object:"Guitar",title:"My guitar",body:"Pick one string or strum all six.",note:""},assets:[],position:"\u0413\u0438\u0442\u0430\u0440\u0430 \u0432 \u043A\u0440\u0435\u0441\u043B\u0435",action:"\u041F\u043E\u0441\u043B\u0443\u0448\u0430\u0442\u044C \u0441\u0442\u0440\u0443\u043D\u044B",related:[]},{id:"F",key:"cup",type:"atmosphere",node:"HIT_cup",anchor:[449,502],marker:[449,584],elbows:[],polygon:[[412,483],[433,471],[475,475],[475,511],[490,518],[486,534],[427,538],[412,517]],ru:{object:"\u0427\u0430\u0448\u043A\u0430",title:"\u041F\u0435\u0440\u0435\u0440\u044B\u0432 \u043D\u0430 \u0447\u0430\u0439",body:"\u041F\u043E\u043A\u0430 \u044F \u0440\u0430\u0431\u043E\u0442\u0430\u044E, \u0447\u0430\u0439 \u043F\u043E\u043D\u0435\u043C\u043D\u043E\u0433\u0443 \u043E\u0441\u0442\u044B\u0432\u0430\u0435\u0442.",note:""},en:{object:"Teacup",title:"Tea break",body:"My tea cools as I animate.",note:""},assets:[],position:"\u0421\u0442\u043E\u043B \xB7 \u0440\u044F\u0434\u043E\u043C \u0441 \u043B\u0435\u0432\u043E\u0439 \u0440\u0443\u043A\u043E\u0439",action:"\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0438\u043B\u0438 \u0441\u043A\u0440\u044B\u0442\u044C \u043F\u0430\u0440 \u043D\u0430\u0434 \u0447\u0430\u0435\u043C. \u041A\u0440\u0443\u0436\u043A\u0430 \u0434\u0432\u0438\u0436\u0435\u0442\u0441\u044F \u0432\u043C\u0435\u0441\u0442\u0435 \u0441 \u043A\u0438\u0441\u0442\u044C\u044E.",related:[]},{id:"G",key:"fairy_lights",type:"atmosphere",node:"HIT_fairy_lights",anchor:[385,121],marker:[324,62],elbows:[],polygon:[[55,217],[115,184],[137,148],[201,152],[274,122],[358,109],[444,95],[524,62],[587,71],[659,35],[669,63],[610,103],[560,116],[517,107],[448,137],[381,144],[313,160],[264,168],[193,196],[146,187],[126,226],[68,248]],ru:{object:"\u0413\u0438\u0440\u043B\u044F\u043D\u0434\u0430",title:"\u041E\u0433\u043E\u043D\u044C\u043A\u0438 \u043D\u0430\u0434 \u0441\u0442\u043E\u043B\u043E\u043C",body:"\u0412\u043A\u043B\u044E\u0447\u0438 \u0438\u043B\u0438 \u043F\u0440\u0438\u0433\u043B\u0443\u0448\u0438 \u043E\u0433\u043E\u043D\u044C\u043A\u0438 \u043D\u0430\u0434 \u0434\u043E\u0441\u043A\u043E\u0439 \u0441 \u0440\u0438\u0441\u0443\u043D\u043A\u0430\u043C\u0438.",note:""},en:{object:"String lights",title:"Fairy lights",body:"Light up or dim the bulbs above the sketches.",note:""},assets:[],position:"\u041B\u0435\u0432\u0430\u044F \u0441\u0442\u0435\u043D\u0430 \xB7 \u043D\u0430\u0434 \u0440\u0438\u0441\u0443\u043D\u043A\u0430\u043C\u0438",action:"\u041D\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043C\u044B\u0439 \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u0435\u043B\u044C \u0433\u0438\u0440\u043B\u044F\u043D\u0434\u044B. \u0411\u0435\u0437 \u043C\u0435\u0440\u0446\u0430\u043D\u0438\u044F \u0438 \u0441\u0442\u0440\u043E\u0431\u043E\u0441\u043A\u043E\u043F\u0430.",related:[]},{id:"H",key:"sketchbook",type:"atmosphere",node:"HIT_sketchbook",anchor:[328,850],marker:[277,936],elbows:[],polygon:[[266,835],[297,814],[339,808],[360,812],[391,868],[447,857],[468,877],[409,881],[383,879],[309,890]],ru:{object:"\u0421\u043A\u0435\u0442\u0447\u0431\u0443\u043A",title:"\u0420\u0438\u0441\u0443\u043D\u043A\u0438",body:"\u041B\u0438\u0441\u0442\u0430\u0439 \u0444\u0440\u0430\u0433\u043C\u0435\u043D\u0442\u044B \u043A\u043E\u043D\u0446\u0435\u043F\u0442\u0430 \u043A\u043E\u043C\u043D\u0430\u0442\u044B. \u041D\u0430 \u0441\u0442\u043E\u043B\u0438\u043A\u0435 \u0432\u0438\u0434\u0435\u043D \u0441\u043A\u0435\u0442\u0447\u0431\u0443\u043A, \u0430 \u043D\u0430\u0434 \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u0430\u043C\u0438 \u0437\u0430\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u044B \u0444\u0430\u0437\u044B \u043F\u0440\u044B\u0436\u043A\u0430.",note:"\u042D\u0442\u043E \u0434\u0435\u0442\u0430\u043B\u0438 \u043A\u043E\u043D\u0446\u0435\u043F\u0442\u0430. \u041F\u043E\u0434\u0431\u043E\u0440\u043A\u0430 \u043C\u043E\u0438\u0445 \u0440\u0438\u0441\u0443\u043D\u043A\u043E\u0432 \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u0430."},en:{object:"Sketchbook",title:"Sketches",body:"Browse details of the room concept. The sketchbook sits on the low table. A sequence of poses is pinned above the screens.",note:"These are concept details. My own drawings have not been added yet."},assets:[],position:"\u0421\u0442\u043E\u043B\u0438\u043A \xB7 \u0441\u043B\u0435\u0432\u0430",action:"\u041B\u0438\u0441\u0442\u0430\u0442\u044C \u0440\u0438\u0441\u0443\u043D\u043A\u0438 \u0432 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E\u043C \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0449\u0438\u043A\u0435 \u0441 \u0432\u043E\u0437\u0432\u0440\u0430\u0442\u043E\u043C \u043A \u0442\u043E\u043C\u0443 \u0436\u0435 \u043C\u0430\u0441\u0448\u0442\u0430\u0431\u0443 \u043A\u043E\u043C\u043D\u0430\u0442\u044B.",related:[]},{id:"I",key:"madina",type:"atmosphere",node:"HIT_madina",anchor:[599,380],marker:[720,313],elbows:[],polygon:[[521,344],[530,309],[566,291],[594,264],[641,258],[681,310],[680,363],[637,399],[684,445],[661,524],[652,570],[607,591],[538,588],[482,667],[512,683],[505,712],[415,728],[408,707],[436,678],[486,553],[532,536],[481,504],[490,480],[523,484],[499,461],[533,430],[542,447],[573,452],[577,411],[539,395]],ru:{object:"\u041C\u0430\u0434\u0438\u043D\u0430",title:"\u041F\u043E\u0437\u0434\u043E\u0440\u043E\u0432\u0430\u0442\u044C\u0441\u044F",body:"\u0412 3D \u044F \u043E\u0442\u043E\u0440\u0432\u0443\u0441\u044C \u043E\u0442 \u0440\u0430\u0431\u043E\u0442\u044B, \u043E\u0431\u0435\u0440\u043D\u0443\u0441\u044C \u043A \u0442\u0435\u0431\u0435 \u0438 \u0443\u043B\u044B\u0431\u043D\u0443\u0441\u044C. \u0417\u0434\u0435\u0441\u044C \u043C\u043E\u0436\u043D\u043E \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0434\u0432\u0435 \u0443\u0442\u0432\u0435\u0440\u0436\u0434\u0451\u043D\u043D\u044B\u0435 \u043F\u043E\u0437\u044B.",note:"\u041A\u0430\u0434\u0440\u044B \u0438\u0437 \u043A\u043E\u043D\u0446\u0435\u043F\u0442\u043E\u0432 v0.2. \u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u043D\u0430 \u043E\u0431\u0449\u0435\u043C \u043F\u043B\u0430\u043D\u0435 \u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F \u043F\u0440\u0435\u0436\u043D\u0435\u0439."},en:{object:"Madina",title:"Say hello",body:"In 3D I\u2019ll pause, turn to you and smile. Here you can compare the two approved poses.",note:"Still frames from v0.2. The main room stays unchanged."},assets:[],position:"\u041A\u0440\u0435\u0441\u043B\u043E \u0443 \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u043E\u0432",action:"\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0432\u0437\u0433\u043B\u044F\u0434, \u0437\u0430\u0442\u0435\u043C \u043F\u043B\u0435\u0447\u0438 \u0438 \u043A\u043E\u0440\u043F\u0443\u0441. \u0423\u043B\u044B\u0431\u043A\u0430 \u0438 \u043C\u044F\u0433\u043A\u0438\u0439 \u0432\u043E\u0437\u0432\u0440\u0430\u0442. \u041D\u0435 \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u0442\u044C \u043E\u0434\u043D\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u043E \u0441 \u0447\u0430\u0435\u043F\u0438\u0442\u0438\u0435\u043C.",related:[]}];var eo=!!window.amberSlim,Om,bf=!1,z3=0;function D4(){!eo||bf||performance.now()<z3||(bf=!0,(async()=>{let r=await fetch("assets/amber52/full-rig.bin");if(!r.ok)throw Error("Missing body mesh");let e=await H2(at.body,Om,await r.arrayBuffer());at.upgrade(e),Mf=op(at.parts),Om=null,eo=!1,gn()})().catch(r=>{z3=performance.now()+8e3,console.warn("Keeping mobile rig",r.message)}).finally(()=>{bf=!1}))}var Mf,Jm=!0,Bm=0,en=pi[2].v.slice(),qn=2,Cf=en,Yn=0,xl=0,Wt=-1;function xf(r){qn=r,oi=r===3||r===4||r===6,Ui=r===5,Yn=0,Wt=-1,en=pi[r].v.slice(),Sl()}var We=new Oo,he=null,nr=!1,gs=!1,zm=!1,ri="",km=0,Kt=null,Js=()=>he?he.play:Kt?Kt.play:Ae==="16"||Ze===5?Tt:nr,Fn=()=>!gs&&(he?he.play:Js()||Ae!=="16"&&We.active),Ft,X3=!1,V3=!1,vs=Eg(),at,W=r=>document.getElementById(r),Fi=W("viewport"),mt=W("scene"),nn=W("card"),Mi=W("directory"),sa=r=>ea.find(e=>e.id===r),Ot=r=>'<svg aria-hidden="true"><use href="#'+r+'"/></svg>',xt=0,En="ru",Ae="",jn="",Ze=0,_l="",Bt=!1,Qe=!1,$m=!1,Gr=!0,Wr=!0,oi=!1,Ui=!1,yr=!0,Mt=0,Tt=!1,On=3,ee=(r,e)=>En==="ru"?r:e,la=matchMedia("(prefers-reduced-motion:reduce)").matches,k4=["Blocking","Spline","Polish","Final"],mn=di.clamp,Vm=[],q3={},er={},$s=[],Gc={},Y3=[],Qm={},e1={},qe=new tt,U4=new tt,N4=new k,js=new lc,Sn=new bo,pt=new Ir(-1,1,1,-1,.1,80),nt,Xn,Ct,tn,ft,oa,to,Br=new Ir(-1,1,1,-1,.1,80),F4=matchMedia("(pointer:coarse)"),Qi=()=>Math.min(innerWidth,innerHeight)<555||F4.matches&&Math.min(innerWidth,innerHeight)<880;function O4(){let r=Math.min(qe.x/ue.w,qe.y/ue.h)*540;return Br.left=-(Br.right=qe.x/r),Br.bottom=-(Br.top=qe.y/r),Br.near=pt.near,Br.position.copy(pt.position),Br.quaternion.copy(pt.quaternion),Br.updateProjectionMatrix(),Br.updateMatrixWorld(),Br}var ni=!1,ta=!1,j3=!1,vt="auto",Um=!1,wf=["auto","eco","detail"];try{let r=localStorage.getItem("madina.render");wf.includes(r)&&(vt=r)}catch{}function B4(r){if(wf.includes(r)){vt=r;try{localStorage.setItem("madina.render",vt)}catch{}Ft?.reset(),gn()}}js.layers.enable(2);var gl=di.degToRad,H3=new Ds,Z3=new ke,z4=new In;function V4(r=pt){r.updateMatrixWorld(),H3.setFromProjectionMatrix(Z3.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse)),Xn.updateMatrixWorld();for(let e of $s){let t=e.material?.uniforms?.part?.value,n=e.userData.living?(t===50?255:t===45||t===46?38:t===20?132:t===32?42:t===38||t===43?32:t===94?2:1)/270:1e-4;e.visible=e.children.length>0||!Jm&&e.userData.living||H3.intersectsBox(z4.copy(e.geometry.boundingBox).expandByScalar(n).applyMatrix4(e.matrixWorld))}}function ml(){for(let r of $s)r.visible=!0}var K3=[[768,512,1650,1480,0,30],[420,410,820,564,-4,21],[1320,542,575,586,-21,14],[1045,330,786,600,-4,16],[314,779,661,414,7,23]],ue={x:768,y:512,z:682,w:1650,h:1480,yaw:0,a:30,zoom:1},t1=()=>new k(768,62/.96,0).divideScalar(270);function J3(r,e,t=0){return t1().add(new k(r-768,(512-e)*.96+t*.28,(e-512)*.28+t*.96).divideScalar(270))}function $3(r){if(Qe){let[t,n]=Dm[r.id]||r.anchor;return[qe.x/2+(t-ue.x)*Tn,qe.y/2+(n-ue.y)*Tn]}let e=er[r.id].getWorldPosition(N4).project(pt);return[(1+e.x)*qe.x/2,(1-e.y)*qe.y/2]}var Tn=1;function _r(r=!0){if(!(!Bt||!qe.x||!qe.y)){if(Tn=Math.min(qe.x/ue.w,qe.y/ue.h)*ue.zoom,Qe)W("flat").style.cssText="width:"+1650*Tn+"px;height:"+1480*Tn+"px;left:"+(qe.x/2-(ue.x+57)*Tn)+"px;top:"+(qe.y/2-(ue.y+228)*Tn)+"px";else{let e=qe.x/Tn/540,t=qe.y/Tn/540;Object.assign(pt,{left:-e,right:e,top:t,bottom:-t}),pt.near=.1+13.1*di.smoothstep(-ue.yaw,55,74),pt.rotation.set(-gl(ue.a),gl(ue.yaw),0,"YXZ"),pt.position.copy(J3(ue.x,ue.y,ue.z)).add(new k(0,0,14).applyQuaternion(pt.quaternion)),pt.updateProjectionMatrix(),pt.updateMatrixWorld(),r&&gn()}he||ca()}}var na=!1,Hm=0,Gm=0,Wm=0,wl,_s=0,Qs=null,ii=Math.min(1.7,devicePixelRatio),Nm,Xm,qm=0,Q3=location.hash==="#qa"&&new URLSearchParams(location.search).get("clip")==="0"?!1:null;function Sf(){Nm?.removeEventListener("change",Sf),Nm=matchMedia("(resolution: "+devicePixelRatio+"dppx)"),Nm.addEventListener("change",Sf),ii=Math.min(1.7,devicePixelRatio),ia=!1,Bt&&(Ft?.reset(),ir())}Sf();window.addEventListener("resize",()=>{ii!==Math.min(1.7,devicePixelRatio)&&Sf()});var ia=!1,tr=!1,Xc,ln=!1;function yl(){clearTimeout(Xc),tr=!1,vs.settle(_s),gn()}function Tf(){!nt||Qe||!ft||(tr||(ia=wl.info().high),tr=!0,clearTimeout(Xc),Xc=setTimeout(()=>{ra()||yl()},150))}function gn(){!Qe&&Bt&&!ua.open&&wl.request()}function zr(r={}){if(ua.open)return{reused:!1};if(r.id&&pn&&H4(r.begin),he?(jc(),r.id&&!gs&&Mv(r.begin)):r.id&&!gs&&nv(r.begin),!he&&r.id&&Fn()){let Y=Gt?Math.max(0,(r.begin-Gt)*.001):0;if(Gt=r.begin,Kt){let z=Math.min(Kt.end,We.frame+Y*24);We.step((z-We.frame)/24,!0),Mt=We.frame/1440,z>=Kt.end&&(Kt.play=!1,Gt=0,_v())}else if(Ae==="16")Mt+=Y/60,Mt>=1&&(Mt=1,Tt=!1,Gt=0,bs());else{let z=Y;for(;We.active&&z>.1;)We.step(.1,Js()),z-=.1;We.step(z,Js()),Mt=We.frame/1440;let K=We.response;ri&&Ae===ri&&(!K||K.id===Ae&&K.age>K.wait+1.49)&&(ri="",rr(Zc(Ae)))}si(!1)}else Fn()||(Gt=0);if(!ln){let Y=he?vt==="detail":Ze===5&&xt&&xt!==4||Ae==="I"||Ae==="16"||ue.zoom>1.3,z=!Y&&Fn()&&!Ae&&ue.zoom<=1.3,K=Math.max(1,qe.x*qe.y);r.slow&&(Um=!0),(r.high||r.recovered)&&(Um=!1),ni=vt==="eco"||vt==="auto"&&Um;let H=Qi(),Q=vt==="eco"?H?245e3:277e3:ni&&H?278e3:ni?415e3:H?457e3:246e4,V=ni&&vt!=="detail"&&!he,D=Fn()&&!Ae&&ue.zoom<=1.3&&(Ze===0||Ze===5&&xt===4),q=Fn()&&(Ze===5&&[1,2,3].includes(xt)||Ae==="I"||Ae==="16"),$=vt==="eco"?21e4:H?238e3:26e4,le=z&&vt!=="detail"?Math.min(ii,Math.sqrt(Q/K)):ii;if(V&&D&&(le=Math.min(ii,Math.sqrt($/K))),V&&q&&(le=Math.min(ii,Math.sqrt((H?351e3:34e4)/K))),H&&D&&!he&&vt==="auto"&&Ze===0&&ue.zoom<=1.05&&(le=Math.min(le,ni?1.05:1.27)),H&&!he&&vt!=="detail"&&Fn()){if(D){let ne=r.severe&&V&&ue.w===1650&&ue.zoom===1&&!pn?115e3:146e3;le=Math.min(le,Math.sqrt((V?ne:219e3)/K))}if(q){let ne=Ae==="I"||Ze===5&&!Ae&&xt===1,ie=Ae==="16"||Ze===5&&!Ae&&xt===2,Ee=r.severe&&V&&!pn&&(ne||ie)?ne?133e3:126e3:V?208e3:382e3;le=Math.min(le,Math.sqrt(Ee/K))}}pn&&!Zs&&(Zs=ia?1/0:H?ni||r.costly?57e3:155e3:ni||r.costly?112e3:1/0);let G=pn&&vt!=="detail"&&Number.isFinite(Zs)?Math.min(ii,Math.sqrt(Zs/K)):!tr||Y||ia||vt==="detail"?le:Math.min(le,Math.max(.85,Math.min(1,864/qe.x))),F=nt.getSize(U4);(G!==nt.getPixelRatio()||F.x!==qe.x||F.y!==qe.y)&&nt.setDrawingBufferSize(qe.x,qe.y,G)}nt.setRenderTarget(null);let e=performance.now();if(Wm=e-(r.begin??e),!ln){let Y=K3.findIndex(q=>Math.abs(q[4]-ue.yaw)<1e-5&&Math.abs(q[5]-ue.a)<1e-5),z=Fn()||vr.isTweening(tn.rotation)||Ae==="I"||Ae==="16"||Ae==="E",K=vt!=="detail"&&tr&&!ia&&Ae!=="I"&&Ae!=="16"&&ue.zoom<=1.3&&!vr.isTweening(tn.rotation),H=ue.yaw>=-43&&ue.yaw<=16&&ue.a>=10&&ue.a<=32,Q=Qs!==null&&Y>=0&&!z,V=pn&&Qi()&&vt!=="detail"&&!he&&Zs<=155e3,D=r.severe&&ni&&Qi()&&!he&&z&&vt!=="detail"&&!Ae&&ue.w===1650&&ue.h===1480&&ue.yaw===0&&ue.a===30&&!ra()&&ue.zoom===1&&ue.x===768&&ue.y===512&&ue.z===682;ft.choose(V?6:D?0:Q||Y>=0&&!z?Y:K&&H?6:-1,!!D)}Gm=performance.now()-e;let t=mt.width*mt.height,n=he?.play&&he.weight>0&&he.weight<1&&t<=7e5,i=he?.play&&vt!=="detail"&&!ln&&t<=26e5&&(n||he.weight===0||he.weight===1)&&ue.zoom>=1&&ue.zoom<=1.1,s=i&&n,o=i?O4():pt,a=!!(r.id&&Qi()&&!Ae&&!ln&&!he&&!pn&&!wi.size&&Fn()&&ue.w===1650&&ue.zoom===1&&ue.x===768&&ue.y===512&&ue.z===682&&ue.yaw===0&&ue.a===30);ln&&ft.info().active!==6?ml():(!a||!zr.culledWide||zr.lastW!==qe.x||zr.lastH!==qe.y||!Ft.info().cache)&&V4(o),zr.culledWide=a,zr.lastW=qe.x,zr.lastH=qe.y,ta=!ln&&!Ae&&(Ze===0||Ze===5&&xt===4||!!pn)&&Fn()&&Tn*nt.getPixelRatio()<=.65&&(ni||Qi()&&vt==="auto"),!ln&&!he&&vt!=="detail"&&ni&&Fn()&&(Ae==="I"||Ae==="16"||Ze===5&&[1,2,3].includes(xt))&&(ta=!0);let c=pn&&!he&&!ln&&vt!=="detail"&&!ia&&(ni||r.costly)&&Tn*nt.getPixelRatio()<=.48;c&&(ta=!0);let l=ta&&!he&&vt!=="detail"&&!Ae&&Tn*nt.getPixelRatio()<=.46&&(ni||Qi())&&(Ze===0&&ue.zoom<=1.05||!!pn||Ze===5&&xt===4),u=!!pn&&!he&&!ln&&vt!=="detail"&&Zs<=155e3,h=!ln&&!he&&vt!=="detail"&&ni&&Qi()&&Fn(),f=Ae==="I"||Ze===5&&!Ae&&xt===1?4:Ae==="16"||Ze===5&&!Ae&&xt===2?5:0,d=r.severe&&Qi()&&!he&&vt!=="detail"&&!ln,v=d&&(u||h&&!Yn&&(We.active||Ze===0||Ze===5||f)),g=u?Tn*nt.getPixelRatio()>.72?2:3:h&&l?3:h&&f?f:d&&h&&Ze===5&&xt===3||l||c?2:ta,p=!!(a&&v&&ue.h===1480&&(Ze===0||Ze===5&&xt===4)&&!ra()&&!Yn),m=p?2:g;eo&&(!Js()||he||vt==="detail"||![2,3,4,5].includes(m)&&!u)&&D4(),at.overview(m,d);let y=Ze===5&&xt===2&&!he&&!pn&&!Ae&&ue.zoom>=1&&Math.abs(ue.a-25)<.001&&Math.abs(ue.yaw+35)<.001&&Math.abs(ue.x-532)<.001&&Math.abs(J3(ue.x,ue.y,ue.z).y*270-265)<.001,w=ue.w/ue.zoom>=790||u&&ue.w/ue.zoom>255||y&&h&&pt.top*270<172,x=y&&pt.top*270<83;!w&&!x&&!u&&jc(h||gs&&Wc[1].ready&&Js()),at.portrait.detail(!w,u||h,x,u&&d,p),oa.visible=ft.switches.value.w+ft.climate.value.w>.001,ta=!!g,tn.userData.greet(),ft.trace(Ct,!ln&&!Ae&&(ue.w/ue.zoom>900||d&&Fn()&&Tn*nt.getPixelRatio()<=1.36),!ln&&vt!=="detail"&&(u||c||l||!Vm.some(Y=>Y.visible)),ln||Vm.some(Y=>Y.visible));let b=he?he.motion&&!i:ra()||wi.size>0,S=vr.isTweening(tn.rotation),T=S&&r.costly&&!Ft.info().cache&&!Ui&&!Tt&&!ln&&V3;S&&(V3=!1);let A=he?.play||Fn()||We.active||Ze===5&&!Ae&&!!xt||Ae==="16"&&Mt>0&&Mt<1,_=he&&!he.play||Yn||ln||X3||b||T?"":S?"face":A?"stroke":Ui?"fx":"",M=a&&v&&_==="stroke"&&!he&&!b&&!Ae&&(Ze===0||Ze===5&&xt===4)&&ue.h===1480,R=!i&&(Q3??(!ln&&r.costly&&(!_||_!==Ft.info().mode)&&(ue.w<1260||ue.zoom>1.15||Ae==="I"||Ae==="16")));qm=R?Xm.apply(Z3,mt.width,mt.height):0,Bm=Jm&&!ln?Mf.apply(pt,mt.width,mt.height):0;let L=performance.now();Hm=L-(r.begin??L);try{Ft.render(_,[s?"dusk":qn,_l,s?!1:oi,Ui,yr,Gr,Wr,ft.info().active,Ae,_==="fx"?Mt:0],[oa,to],o,i?ue.zoom:1,s?he.weight:null,v,M)}finally{Mf.restore(),R&&Xm.restore()}let U=Ft.info().hit,O;if(r.id&&(vs.active()||!zr.done)&&(O=vs.submit({...r,commands:L,prep:Hm,prepareLOD:Gm,prepareSize:Wm,flight:_s,culled:qm,dpr:ii,deviceDpr:devicePixelRatio,lodFull:![5,6].includes(ft.info().active),dprFull:nt.getPixelRatio()===ii,full:!tr&&![5,6].includes(ft.info().active)&&nt.getPixelRatio()===ii,light:Gr,night:oi,fairy:Wr,hover:_l,face:tn.rotation.y,hand:Ct.position.toArray(),pluck:We.pluck,motion:!!(b||Fn()||Ui||S),view:Ze,opened:Ae,phase:Mt,stage:On,rain:Ui,steam:yr,skipped:Bm,dual:Ft.info().dual,buffer:[mt.width,mt.height],slot:ft.info().active,tri:Ft.info().triangles,reused:U,layer:Ft.info().mode,pose:[ue.x,ue.y,ue.w,ue.yaw,ue.a,ue.zoom,ue.z,ue.h]}),zr.done=!0),r.id&&W("flat").classList.contains("opening")){let Y=O,z=()=>{Gt=0,W("flat").hidden=!0,W("flat").classList.remove("opening"),W("loading").hidden=!0};O=K=>{Y?.(K),z()},wl.info().failed&&requestAnimationFrame(z)}return{done:O,reused:U}}function ir(){qe.set(Fi.clientWidth,Fi.clientHeight),he&&Object.assign(ue,bv(lp(he.time,la,he.angle,he.sky))),_r()}new ResizeObserver(()=>{(qe.x!==Fi.clientWidth||qe.y!==Fi.clientHeight)&&ir()}).observe(Fi);function ev(r){let e=Fi.getBoundingClientRect(),t=Math.min(r.width/ue.w,r.height/ue.h)*ue.zoom;if(!Qe&&!la&&t>0&&e.width&&e.height){let n=new k((e.left+e.width/2-r.left-r.width/2)/t,(r.top+r.height/2-e.top-e.height/2)/t,0).applyQuaternion(pt.quaternion);ue.x+=n.x,ue.y+=-.96*n.y+.28*n.z,ue.z+=.28*n.y+.96*n.z,ue.zoom=t/Math.min(e.width/ue.w,e.height/ue.h)}qe.set(Fi.clientWidth,Fi.clientHeight)}var pn=null,Zs=0;function ra(){return!!pn||vr.isTweening(ue)}function Pf(){Zs=0,pn=null,vr.killTweensOf(ue)}function H4(r){if(!pn||!qe.x||!qe.y)return;pn.step(r,qe.x,qe.y,ue)>=1?(pn=null,Zs=0,Qs=null,clearTimeout(Xc),tr=!1,vs.settle(_s)):wl.request(),_r(!1)}function Af(r){return r*r*(3-2*r)}function rr(r,e=!1){!Qe&&Bt&&((r.w||ue.w)/(r.zoom||1)<790&&!(Ze===5&&xt===2&&!Ae)||Ze===5&&xt===1)&&jc(),Pf(),na=!1,_s++,Xr("");let t=Object.keys(r).length===1;Qs=t?r.zoom??null:null;let n={...ue,...r};if(la){Object.assign(ue,r),Qs=null,_r(),yl();return}let i=f=>Math.min(qe.x/f.w,qe.y/f.h),s=i(ue)*ue.zoom,o=i(n)*n.zoom,a=Math.hypot(n.x-ue.x,n.y-ue.y,n.z-ue.z),c=a/(ue.w+n.w),l=Math.abs(n.yaw-ue.yaw)+Math.abs(n.a-ue.a),u=e?.24:mn(.39+.23*Math.abs(Math.log(o/s))+.46*c+.003*l,.41,1.08),h=mn((c-.19)*.9,0,.68);if(!Qe&&!t&&qe.x&&qe.y){if(a+l+Math.abs(Math.log(o/s))<1e-5){Object.assign(ue,r),_r(),yl();return}Tf();let f=Qi()&&!he&&vt!=="detail"&&Ze===5&&xt===1;pn=G2(ue,r,f?Math.max(.38,u*.82):u,h,performance.now()),gn();return}na=!0,Tf(),vr.to(ue,{...r,duration:u,ease:e?"power2.out":Af,onUpdate:function(){let f=e?1-(1-this.progress())**3:Af(this.progress());ue.zoom=s*Math.pow(o/s,f)*Math.exp(-h*16*f*f*(1-f)*(1-f))/i(ue),na=this.time()<.012,_r()},onComplete:()=>{Object.assign(ue,r),ue.zoom=n.zoom,na=!1,Qs=null,_r(),yl()}})}var tv={5:[275,265,1044,27,17,465,337],6:[1046,397,335,13,-34,790,495],7:[538,339,632,13,-24,359,280],8:[375,323,607,15,12,373,233],9:[728,532,308,15,-25,462,289],10:[267,212,1096,27,16,562,388]};function Ni(r){if(r===5&&xt===4)return Ni(0);if(r===5&&xt){let[c,l,u,h,f,d,v]=tv[xt]||(xt===1?[615,394,623,6,-75,172,187]:xt===3?[576,356,606,14,-24,350,291]:[532,265,527,25,-35,153,119]),g=l-62/.96;return{x:c,y:512-g*.96+u*.28,z:g*.28+u*.96,w:d,h:v,a:h,yaw:f,zoom:1}}if(r===5)return{x:537,y:512-(297-62/.96)*.96+614*.28,z:(297-62/.96)*.28+614*.96,w:495,h:413,yaw:0,a:30,zoom:1};if(!r&&Qe)return{x:768,y:512,z:0,w:1650,h:1480,yaw:0,a:30,zoom:1};if(!r)return{x:768,y:512,z:682,w:1650,h:1480,yaw:0,a:30,zoom:1};let[e,t,n,i,s,o]=K3[r],a=[0,604,724,506,1142][r];if(!Qe){let c=Xn.getObjectByName(["Overview","Desk","Shelf","WindowView","LoungeView"][r]),l=c.getWorldPosition(new k).add(new k(0,0,-14).applyQuaternion(c.getWorldQuaternion(new gt))).sub(t1()).multiplyScalar(270);e=768+l.x,t=512-l.y*.96+l.z*.28,a=l.y*.28+l.z*.96}return{x:e,y:t,z:a,w:n,h:i,yaw:s,a:o,zoom:1}}function qc(r){Bt&&(xs(),El(!1),Ze=r,Tt=!1,Gt=0,!Qe&&at&&(Mt=We.frame/1440,On=3,si(!1)),ro(),ir(),rr(Ni(r)),vn())}function Yc(r,e=!1){Bt&&(xs(),ri="",Pf(),rr({zoom:mn((Qs??ue.zoom)*r,.72,4.7)},e))}function G4(r){for(;r;){if(r.userData.zone)return r.userData.zone;r=r.parent}return""}var W4=["#ffce98,#8dd0d9","#a2e8ef,#1e95c6","#ffc467,#d95667","#ff9c79,#625897","#667bd0,#212859","#92b6c8,#395362","#edf8ff,#899cce"],G3=r=>'<span class="sample" style="background:linear-gradient(28deg,'+W4[r]+')"></span>',Vr=0,If=2;function n1(){let r=W("look").getBoundingClientRect(),e=W("skies");e.style.right=Math.max(9,Math.min(innerWidth-e.offsetWidth-10,innerWidth-r.right))+"px",e.style.top=Math.max(8,Math.min(innerHeight-e.offsetHeight-9,r.bottom+7))+"px"}function ys(r=!1){W("skies").hidden=!0,W("look").setAttribute("aria-expanded","false"),r&&W("look").focus()}function Lf(){let r=W("sky");r.hidden=Qe,r.innerHTML=Ot(oi?"sun":"moon"),r.title=oi?ee("\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0437\u0430\u043A\u0430\u0442","Sunset"):ee("\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0432\u0435\u0447\u0435\u0440\u043D\u0438\u0439 \u0441\u0432\u0435\u0442","Evening light"),r.setAttribute("aria-label",r.title),W("look").innerHTML=G3(qn)+pi[qn][En]+"<i></i>";let e=ee("\u0421\u0432\u0435\u0442 \u0438 \u043F\u043E\u0433\u043E\u0434\u0430","Light and weather");W("look").title=e,W("look").setAttribute("aria-label",e+" \xB7 "+pi[qn][En]),W("skies").setAttribute("aria-label",e),W("skies").innerHTML='<div class="cardtop"><b>'+e+'</b><button id="hideSkies" aria-label="'+ee("\u0417\u0430\u043A\u0440\u044B\u0442\u044C","Close")+'">'+Ot("cross")+'</button></div><div class="slist">'+pi.map((t,n)=>'<button data-preset="'+n+'" aria-pressed="'+(n===qn)+'">'+G3(n)+t[En]+"</button>").join("")+'</div><button id="cycle" aria-pressed="'+(Wt>=0)+'">'+(Wt>=0?"\u2161 "+ee("\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043F\u043E\u043A\u0430\u0437","Stop tour"):Ot("play")+ee("\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0432\u0441\u0435","Play all")+"<small>70 "+ee("\u0441","s")+"</small>")+"</button>",W("skies").hidden||n1()}function i1(){At.switchAir(en),ft.climate.value.fromArray(en),ft.update(en[4],Gr,Wr,en[7]),oa&&(oa.visible=en[3]+en[7]>1e-4);let r=en[0],e=en[1],t=en[2],n=en[3],i=en[7],s=Math.max(0,1-en[4]-.06*r-t-.86*n-.72*i),o=Math.max(0,1-r-e-t-n-s-i),a=(h,f,d,v,g,p,m)=>Math.round(o*h+s*f+r*d+e*v+t*g+i*p+n*m),c=(h,f,d)=>"rgb("+h+" "+f+" "+d+")",l=c(a(115,66,194,95,34,101,132),a(61,43,136,137,45,129,140),a(83,87,133,147,86,143,181)),u=c(a(56,28,104,37,8,24,44),a(24,18,66,63,12,39,48),a(47,44,87,81,35,57,84));document.body.style.background="radial-gradient(ellipse at 50% 46%,"+l+","+u+")"}function Sl(){Lf(),document.body.classList.toggle("twilight",oi),i1(),nt.toneMappingExposure=oi?.65:.76}function no(r,e=1.85,t=!1){!Bt||Qe||!pi[r]||(t||(Wt=-1),r<5&&(If=r),qn=r,oi=r===3||r===4||r===6,Ui=r===5,Yn=la&&!t?0:e,xl=0,Cf=en.slice(),Vr=0,Yn||(en=pi[r].v.slice()),Sl(),(Ae==="B"||Ae==="C")&&bs(),gn(),vn())}function nv(r){if(!Yn&&Wt<0)return;let e=Vr?Math.max(0,(r-Vr)/1e3):0;for(Vr=r;e>1e-8&&(Yn||Wt>=0);){let t=e;Wt>=0&&(t=Math.min(t,(Math.floor((Wt+3)/10)+1)*10-3-Wt,70-Wt)),e-=t,X4(t,r)}}function X4(r,e){if(Yn){xl+=r;let t=Math.min(1,xl/Yn),n=t*t*t*(10+t*(-15+6*t));en=Cf.map((i,s)=>i+(pi[qn].v[s]-i)*n),t>=1&&(Yn=0,en=pi[qn].v.slice()),i1()}if(Wt>=0){let t=Math.floor((Wt+3)/10);Wt+=r;let n=Math.floor((Wt+3)/10);Wt>=70?(Wt=-1,Lf()):n>t&&(no(n%7,3,!0),Vr=e)}}W("sky").onclick=()=>no(oi?2:3);W("look").onclick=()=>{if(!W("skies").hidden){ys();return}W("skies").hidden=!1,W("look").setAttribute("aria-expanded","true"),n1(),W("skies").querySelector("[data-preset][aria-pressed=true]")?.focus()};W("skies").onclick=r=>{let e=r.target.closest("button");e&&(ys(!0),e.dataset.preset&&no(+e.dataset.preset),e.id==="cycle"&&(Wt>=0?(Wt=-1,Lf()):(Wt=0,no(0,1.35,!0))))};window.addEventListener("resize",()=>{W("skies").hidden||n1()});document.addEventListener("pointerdown",r=>{!W("skies").hidden&&!r.target.closest("#look,#skies")&&ys()});var iv=new ke,rv=new Tr;function r1(r,e,t=!1){if(!Bt)return"";if(Qe){let o=32,a="";for(let c of ea){let[l,u]=$3(c),h=Math.hypot(l-r,u-e);h<o&&(o=h,a=c.id)}return a}js.setFromCamera({x:r/qe.x*2-1,y:1-e/qe.y*2},pt);let n=[Ks];for(let o of $s){if(o.parent.userData.name==="Pen display")continue;let a=iv.copy(o.matrixWorld).invert();rv.copy(js.ray).applyMatrix4(a).intersectsBox(o.geometry.boundingBox)&&n.push(o)}let i=js.intersectObjects(n,!1)[0];if(at.business.carry>.005){let o=js.intersectObject(er.F.children[0],!1)[0];if(o&&(!i||o.distance<i.distance+.02))return"F"}let s=js.intersectObject(er.I.children[0],!1)[0];if(i?.object===Ks)return"16";if(s&&(!i||s.distance<i.distance+.02))return"I";if(i&&i.object.userData.hit)return i.object.userData.hit;if(t)return"";for(let o of js.intersectObjects(Y3,!1))if((!i||o.distance<i.distance+.02)&&o.object.userData.id!=="G")return o.object.userData.id;return""}var Ht=-1,bl=!0,sv=["I","16","E","B"],ov="madina.visit.24";try{bl=localStorage.getItem(ov)!=="seen"}catch{}var s1=r=>({I:ee("\u041F\u043E\u0437\u0434\u043E\u0440\u043E\u0432\u0430\u0442\u044C\u0441\u044F \u0441 \u041C\u0430\u0434\u0438\u043D\u043E\u0439","Say hello to Madina"),E:ee("\u041F\u043E\u0441\u043B\u0443\u0448\u0430\u0442\u044C \u0433\u0438\u0442\u0430\u0440\u0443","Play the guitar"),B:ee("\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u043F\u043E\u0433\u043E\u0434\u0443","Change the weather"),A:ee("\u041D\u0430\u0441\u0442\u043E\u043B\u044C\u043D\u0430\u044F \u043B\u0430\u043C\u043F\u0430","Desk lamp"),D:ee("\u0420\u0430\u0434\u0438\u043E \xB7 Amber","Radio \xB7 Amber"),F:ee("\u041F\u0435\u0440\u0435\u0440\u044B\u0432 \u043D\u0430 \u0447\u0430\u0439","Take a tea break"),16:ee("\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u044D\u0442\u0430\u043F\u044B \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u0438","See the animation stages")})[r]||sa(r)[En].title;function av(r,e){r.onfocus=r.onmouseenter=()=>Xr(e,r.offsetLeft,r.offsetTop-13),r.onblur=r.onmouseleave=()=>Xr("")}function lv(){let r=bl&&Bt&&!Qe;document.body.classList.toggle("invited",r),W("invite").hidden=W("hintPins").hidden=!r,r&&(W("helloTitle").innerHTML=ee("\u041F\u0440\u0438\u0432\u0435\u0442, <span>\u044F \u041C\u0430\u0434\u0438\u043D\u0430</span>","Hi, <span>I\u2019m Madina</span>"),W("helloBody").textContent=ee("\u042F 3D-\u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440. \u0425\u043E\u0447\u0435\u0448\u044C \u0443\u0432\u0438\u0434\u0435\u0442\u044C, \u043A\u0430\u043A \u044F \u0440\u0430\u0431\u043E\u0442\u0430\u044E?","I bring characters to life in 3D. Want to see what\u2019s on my desk?"),W("begin").innerHTML=ee("\u041D\u0430\u0447\u0430\u0442\u044C \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0443","Take a tour")+Ot("ahead"),W("skip").textContent=ee("\u041F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C","Skip"),W("hintPins").replaceChildren(...["I","E","B"].map(e=>{let t=document.createElement("button");return t.dataset.pin=e,t.innerHTML=Ot("sun"),t.setAttribute("aria-label",s1(e)),av(t,e),t.onclick=()=>sr(e),t})),ca())}function q4(){if(W("hintPins").hidden)return;let r=Math.min(1,Tn*2.35);for(let e of W("hintPins").children){let t=e.dataset.pin,n=e1[t];if(!n)continue;let[i,s]=t==="I"?[31,-58]:t==="E"?[-40,-25]:[14,-16];e.style.left=mn(n[0]+i*r,23,qe.x-23)+"px",e.style.top=mn(n[1]+s*r,23,qe.y-23)+"px"}}function xs(){if(!(!bl||!Bt||Qe)){bl=!1,Xr(""),lv();try{localStorage.setItem(ov,"seen")}catch{}ir()}}W("skip").onclick=()=>{xs(),W("meet").focus({preventScroll:!0})};W("begin").onclick=()=>cv();function cv(){!Bt||Qe||(Ae&&El(!1),ys(),jn="",Ze=0,Tt=!1,On=3,sr("I",0),l1=Ni(0),vl=W("menu"))}function Y4(){let r=ee(["\u0417\u0430 \u043C\u043E\u0438\u043C \u0441\u0442\u043E\u043B\u043E\u043C","\u041A\u043B\u044E\u0447\u0435\u0432\u0430\u044F \u043F\u043E\u0437\u0430","\u041C\u043E\u044F \u0433\u0438\u0442\u0430\u0440\u0430","\u0417\u0430 \u043E\u043A\u043D\u043E\u043C"],["At my desk","A key pose","My guitar","Outside the window"]),e=ee(["\u042F \u041C\u0430\u0434\u0438\u043D\u0430, 3D-\u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440. \u041C\u043D\u0435 \u043D\u0440\u0430\u0432\u0438\u0442\u0441\u044F \u043B\u043E\u0432\u0438\u0442\u044C \u043C\u043E\u043C\u0435\u043D\u0442, \u043A\u043E\u0433\u0434\u0430 \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436 \u0435\u0449\u0451 \u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u0441\u043A\u0430\u0437\u0430\u043B, \u0430 \u043F\u043E \u0432\u0437\u0433\u043B\u044F\u0434\u0443 \u0443\u0436\u0435 \u0432\u0441\u0451 \u043F\u043E\u043D\u044F\u0442\u043D\u043E.","\u042F \u0430\u043D\u0438\u043C\u0438\u0440\u0443\u044E \u0432 Maya \u0438 Blender. \u041C\u044B\u0448\u044C\u044E \u043C\u0435\u043D\u044F\u044E \u043F\u043E\u0437\u0443 \u043B\u0438\u0441\u044B \u0438 \u0434\u0432\u0438\u0433\u0430\u044E \u043A\u043B\u044E\u0447\u0438 \u043D\u0430 \u0448\u043A\u0430\u043B\u0435 \u0432\u0440\u0435\u043C\u0435\u043D\u0438. \u041B\u0435\u0432\u043E\u0439 \u0440\u0443\u043A\u043E\u0439 \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u044E \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u0441 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B.","\u0412 \u043A\u0440\u0435\u0441\u043B\u0435 \u0441\u0442\u043E\u0438\u0442 \u043C\u043E\u044F \u0433\u0438\u0442\u0430\u0440\u0430. \u0412\u043A\u043B\u044E\u0447\u0438 \u0437\u0432\u0443\u043A \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439 \u0438 \u043F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u043E \u0441\u0442\u0440\u0443\u043D\u0430\u043C.","\u0417\u0434\u0435\u0441\u044C \u043C\u043E\u0436\u043D\u043E \u0437\u0430\u0434\u0435\u0440\u0436\u0430\u0442\u044C\u0441\u044F. \u0412\u044B\u0431\u0435\u0440\u0438 \u0434\u043E\u0436\u0434\u044C \u0438\u043B\u0438 \u0441\u043D\u0435\u0433, \u0430 \u0435\u0441\u043B\u0438 \u0445\u043E\u0447\u0435\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0443\u0448\u0430\u0442\u044C \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0443\u044E, \u0432\u043A\u043B\u044E\u0447\u0438 \u0437\u0432\u0443\u043A \u0432\u0432\u0435\u0440\u0445\u0443."],["I\u2019m Madina, a 3D animator. I love the moment when a character hasn\u2019t said a word yet, but one look tells you everything.","I animate in Maya and Blender. I use the mouse to pose the fox and move keys on the timeline. My left hand starts playback from the keyboard.","My guitar is in the armchair. Turn on the studio sound and strum the strings.","Stay a little longer. Try rain or snow and turn on the sound at the top to hear the room."]),t=ee(["\u041A \u043C\u044B\u0448\u0438","\u041A \u0433\u0438\u0442\u0430\u0440\u0435","\u041A \u043E\u043A\u043D\u0443","\u0412 \u043A\u043E\u043C\u043D\u0430\u0442\u0443"],["See the mouse","To the guitar","To the window","Back to the room"]),n=ee("\u0417\u0430\u043A\u043E\u043D\u0447\u0438\u0442\u044C \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0443","End tour"),i=sv.map((o,a)=>'<i class="'+(a<=Ht?"lit":"")+'"></i>').join(""),s=Ht===0?Vt("action",ee("\u041F\u043E\u0437\u0434\u043E\u0440\u043E\u0432\u0430\u0442\u044C\u0441\u044F \u0435\u0449\u0451 \u0440\u0430\u0437","Say hello again")):Ht===1?Vt("play",Tt?ee("\u041F\u0430\u0443\u0437\u0430","Pause"):ee("\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C","Play"))+Vt("replay",ee("\u0421\u043D\u0430\u0447\u0430\u043B\u0430","Replay")):Ht===2?At.status().on?Vt("action",ee("\u041F\u043E\u0441\u043B\u0443\u0448\u0430\u0442\u044C \u0433\u0438\u0442\u0430\u0440\u0443","Play the guitar")):Vt("listen",ee("\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A","Enable sound")):[If,5,6].map((o,a)=>Vt("sky"+o,a?pi[o][En]:ee("\u042F\u0441\u043D\u043E","Clear"),qn===o)).join("");nn.dataset.id=Ae,nn.dataset.walk=String(Ht),nn.setAttribute("aria-labelledby","stopTitle"),nn.innerHTML='<div class="cardtop"><span class="eyebrow">'+ee("\u041F\u0440\u043E\u0433\u0443\u043B\u043A\u0430","Studio tour")+" &nbsp; 0"+(Ht+1)+' / 04</span><button class="close" data-do="close" aria-label="'+n+'">'+Ot("cross")+'</button></div><div class="pathLine" aria-hidden="true">'+i+'</div><h2 id="stopTitle">'+r[Ht]+"</h2><p>"+e[Ht]+'</p><div class="links">'+s+'</div><div class="walkNav">'+(Ht?Vt("prevStop",Ot("ahead")+ee("\u041D\u0430\u0437\u0430\u0434","Back")):Vt("close",ee("\u041F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C","Skip")))+'<button class="gold" data-do="'+(Ht===3?"close":"nextStop")+'">'+t[Ht]+Ot("ahead")+"</button></div>",nn.scrollTop=0}function ca(){if(!Bt)return;let r="",e=[];for(let t of ea){let n=Qm[t.id];if(!n)continue;let[i,s]=$3(t);e1[t.id]=[i,s];let o=jn===t.type&&i>0&&i<qe.x&&s>0&&s<qe.y&&!Ae;if(n.hidden===o&&(n.hidden=!o),!o)continue;let a=qe.x<800?42:38,c=1/0,l;for(let f=0;f<100;f++){let d=f*2.39996,v=8*Math.sqrt(f),g=mn(i+Math.cos(d)*v,22,qe.x-22),p=mn(s+Math.sin(d)*v,22,qe.y-22),m=Math.hypot(i-g,s-p)+e.reduce((y,[w,x])=>y+Math.max(0,a-Math.hypot(w-g,x-p))*35,0);if(m<c&&(l=[g,p],c=m),c===0)break}let[u,h]=l;e.push(l),n.style.left=u+"px",n.style.top=h+"px",Math.hypot(u-i,h-s)>15&&(r+='<path d="M'+i+" "+s+" L"+u+" "+h+'" stroke="#ffe0a2" stroke-width="2"/><circle cx="'+i+'" cy="'+s+'" r="3" fill="#ffe0a2"/>')}(r||W("threads").firstChild)&&(W("threads").innerHTML=r),q4()}function Xr(r,e,t){if(r!==_l){if(!Qe&&Bt){for(let i of[_l,r])if(i)for(let s of Gc[i])s.material.uniforms.hovered.value=+(i===r);gn()}_l=r}mt.style.cursor=r?"pointer":"grab";let n=W("tip");n.hidden=!r||!Number.isFinite(e),n.hidden||(n.textContent=s1(r),n.style.left=mn(e+15,2,qe.x-n.offsetWidth-5)+"px",n.style.top=mn(t-n.offsetHeight-10,2,qe.y-n.offsetHeight-3)+"px")}var Ks;function j4(r,e,t){Ks=ft.workstation(r.scene.getObjectByName("Station")),Ks.position.set(0,0,0),Sn.add(Ks);for(let[s,o,a]of[["VIS_cup",449,676],["VIS_phone",316,781],["VIS_controller",378,630]])Xn.getObjectByName(s).position.set(o/270,250/270,a/270);Xn.updateMatrixWorld(!0);for(let s of ea){let o=er[s.id]=Xn.getObjectByName(s.node),a=q3[s.id]=Xn.getObjectByName("VIS_"+s.key);if(!o||o.userData.id!==s.id||a.userData.zone!==s.id)throw Error(s.node);let c=new yt(new Is(1,1,1),new Ri({side:Nt}));c.visible=!1,c.userData.id=s.id,o.add(c),Y3.push(c),Gc[s.id]=[]}Xn.traverse(s=>{if(!s.isMesh||!s.visible||s.isInstancedMesh)return;$s.push(s);let o=s.parent.userData.name==="Pen display"?null:G4(s);if(s.userData.hit=o,o&&Gc[o].push(s),s.parent.userData.name==="Pen display"&&(s.parent.visible=!1),+s.name.split("_")[1]==36){let c=s.geometry,l=c.attributes.position,u=new k,h=c.index.array,f=Array.from({length:l.count},(d,v)=>u.fromBufferAttribute(l,v).applyMatrix4(s.matrixWorld).x*270>410);for(let d=0;d<h.length;d+=3)f[h[d]]&&(h[d+2]=h[d+1]=h[d])}ft.set(s,o),s.geometry.computeBoundingBox(),[63,68].includes(s.material?.uniforms?.part?.value)&&Vm.push(s);let a=s.geometry.index;s.raycast=function(c,l){let u=this.geometry.index;this.geometry.index=a;try{yt.prototype.raycast.call(this,c,l)}finally{this.geometry.index=u}}}),[Ct,tn]=["DrawingHand","HeadTurn"].map(s=>Xn.getObjectByName(s));for(let s of[Ct,tn])s.userData.p0=s.position.clone(),s.userData.r0=s.rotation.clone();for(let s of $s)s.updateMatrix(),s.matrixAutoUpdate=!1;oa=Y2(ft,Sn),to=eg(ft,Sn),at=z2(r,Sn,ft,e,nt.capabilities.maxVertexUniforms,t,eo),Mf=op(at.parts),C2(at,Xn,to,ft),V2(at,Ct,tn),Gc[16].push(Ks),Gc.I.push(...at.parts,...at.portrait.meshes),Vo(Ct,tn,0,3);let n=er[16];n.position.copy(n.parent.worldToLocal(new k(516,262,552).divideScalar(270))),er.I.position.set(598/270,354/270,622/270),Sn.add(Xn),Xm=ng($s.filter(s=>!s.userData.living)),Ft=Ag(nt,Sn,pt,[...$s,Ks,...at.parts,...at.portrait.meshes]),Sn.updateMatrixWorld(!0),Sl()}var Z4={"10":[1281,433],"11":[423,798],"12":[498,765],"13":[1029,510],"14":[202,543],"15":[316,548],"16":[516,477],"G":[395,140],"D":[1074,415],"C":[1396,257],"B":[1116,266],"F":[449,502],"A":[168,330],"03":[160,449],"01":[313,410],"02":[455,365],"09":[1388,705],"05":[1231,560],"08":[1395,579],"04":[1415,432],"07":[1301,572],"06":[1271,694],"H":[319,842],"E":[244,610],"I":[605,385]},Wc=[{},{}];function K4(){return Qi()&&!he&&vt!=="detail"&&ni&&Fn()&&!ln}function jc(r=K4()){if(!at||Wc[0].ready||r&&Wc[1].ready)return;let e=!!(r&&W("motion48")?.textContent),t=Wc[+e];if(t.ready||t.pending||performance.now()<(t.retry||0)||e&&Wc[0].pending)return;let n=W(e?"motion48":"precision47"),i=n.textContent;t.pending=!0,(async()=>{let s;if(i.startsWith("assets/")){let c=await fetch(i,{priority:"high"});if(!c.ok)throw Error("Portrait network "+c.status);s=c.body}else{let c=Uint8Array.fromBase64?Uint8Array.fromBase64(i):hv(i);s=new Blob([c]).stream()}let o=await new Response(s.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),a=await np(o);at.portrait.install(a,e),t.ready=!0,n.textContent="",gn()})().catch(s=>{t.retry=performance.now()+15e3,console.warn("Using compact portrait:",s.message),e&&jc(!1)}).finally(()=>{t.pending=!1})}async function J4(){let r=W("data"),e=window.amberAssets?.list||r.textContent.split("|"),t=window.amberAssets?.weights||r.dataset.weights.split(",").map(Number);delete window.amberAssets,delete window.amberSlim;let n=!1,i=t.reduce((l,u)=>l+u),s=t.map(()=>0),o=(l,u)=>{s[l]=Math.min(u,t[l]),!n&&(n=!0,requestAnimationFrame(()=>{n=!1;let h=s.reduce((f,d)=>f+d)/i;!Bt&&h<1&&W("loading").style.setProperty("--loaded",.035+.83*h)}))},a=async(l,u)=>{let h;if(l.startsWith("assets/")){let d=await(window.amberFetch?.get(l)??fetch(l));if(!d||!d.ok||!d.body)throw Error("Missing asset");let v=0;h=d.body.pipeThrough(new TransformStream({transform(g,p){v+=g.length,o(u,v),p.enqueue(g)}}))}else{let d=Uint8Array.fromBase64?Uint8Array.fromBase64(l):hv(l);h=new Blob([d]).stream()}let f=await new Response(h.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return o(u,t[u]),u===0||u===4?Vh(f):f};r.textContent="";let c=e.map((l,u)=>a(l,u));if(eo){let l=Promise.all([c[4],c[6]]).catch(()=>(eo=!1,Promise.all([a("assets/amber52/actor.bin",4),a("assets/amber52/overview.bin",6)])));c[4]=l.then(u=>u[0]),c[6]=l.then(u=>u[1])}return delete window.amberFetch,Promise.all(c)}function uv(r){for(let e of document.querySelectorAll("footer,#brand,#reel,#menu,#shortcuts,#sky"))e.inert=r;document.body.classList.add("booted")}function W3(r=!1){delete window.amberFetch,W("flat").dataset.src&&W("flat").src.includes("phone-cover.webp")&&(W("flat").src=W("flat").dataset.src),j3=r,Qe=!0,W("scene").style.opacity=0,document.querySelector("header").after(W("warning")),W("flat").classList.remove("opening"),W("flat").hidden=!1,jn="portfolio",dv()}function hv(r){let e=atob(r),t=new Uint8Array(e.length);for(let n=0;n<e.length;++n)t[n]=e.charCodeAt(n);return t}async function fv(){for(let r of ea){let e=Qm[r.id]=document.createElement("button");e.hidden=!0,e.textContent=r.id,e.className=r.type==="atmosphere"?"air":"",e.onclick=()=>sr(r.id),av(e,r.id),W("markers").append(e)}a1(),uv(!0);try{let r=mt.getContext("webgl2",{alpha:!0,antialias:!0});if(!r||!window.DecompressionStream||!window.TransformStream){W3();return}nt=new Bh({canvas:mt,context:r,antialias:!0,alpha:!0}),wl=ig(r,zr,location.hash==="#qa"&&new URLSearchParams(location.search).get("adaptive")==="1",()=>_s,()=>na,Qi),mt.addEventListener("webglcontextlost",f=>{f.preventDefault(),vs.lifecycle("lost"),Tt=!1,Al(),Ae==="16"&&bs()}),mt.addEventListener("webglcontextrestored",()=>{vs.lifecycle("restored"),ft?.resetPrograms(),Ft?.reset(),ia=!1,nt.toneMapping=uc,ft&&Sl(),ir(),gn()}),vr.ticker.lagSmoothing(0),nt.setPixelRatio(ii),nt.toneMapping=uc;let[e,t,n,i,s,o,a,c]=await J4();wg(o),W("loading").style.setProperty("--loaded",".89"),eo&&(Om=a),ft=Tg(t,n,i);let[l,u,h]=await Promise.all([new Cc().parseAsync(e,""),new Cc().parseAsync(s,""),np(c)]);if((Qi()||navigator.deviceMemory<=4)&&window.createImageBitmap){let f=new Set;u.scene.traverse(d=>{d.material?.map?.image?.width>1280&&f.add(d.material.map)});for(let d of f){let v=d.image;try{d.image=await createImageBitmap(v,{resizeWidth:1024,resizeHeight:1024,resizeQuality:"high",colorSpaceConversion:"none"}),d.needsUpdate=!0}catch{}}}Xn=l.scene,j4(u,a,h),W("loading").style.setProperty("--loaded",".96"),dv()}catch(r){console.warn("3D unavailable",r.message,r.stack?.slice(0,380)),Bt||W3(!0)}}function dv(){Qe&&Object.assign(ue,Ni(0)),vs.loaded(),Bt=!0,Qe&&(W("loading").hidden=!0),W("data").remove(),ir(),a1(),uv(!1),document.body.dataset.ready=Qe?"2d":"3d",nr=!Qe&&!la,Al(),nr&&vn()}function ro(){Al(),document.body.classList.toggle("overview",!Ae&&!Ze);for(let r of W("views").children)r.setAttribute("aria-pressed",String(+r.dataset.view===Ze&&!Ae));for(let r of["portfolio","atmosphere"])W(r).setAttribute("aria-pressed",String(jn===r));At.focus(Ae==="B"||!Ae&&Ze===3)}function pv(){let r=Math.min(1440,1+Math.round(Mt*1440)),e=String(r).padStart(4,"0")+" / 1440";if(W("timecode").textContent===e&&W("scrub").value===String(r))return;W("scrub").value=String(r),W("timecode").textContent=e;let t=(r-1)/24;W("scrub").setAttribute("aria-valuetext",t.toFixed(2)+" "+ee("\u0441","s")),W("cue").value=String([1,194,407,605,731,913,977,1188,1289].filter(n=>n<=r).pop()||1)}function Tl(r){!at||Ze!==5||Ae||jn||(Tt=!1,Gt=0,On=3,We.seek((r-1+1440)%1440),Mt=We.frame/1440,si(),Al())}W("cue").onchange=r=>Tl(+r.target.value);W("scrub").oninput=r=>Tl(+r.target.value);W("prevF").onclick=()=>Tl(+W("scrub").value-1);W("nextF").onclick=()=>Tl(+W("scrub").value+1);function o1(r){(r===1||r===3)&&jc(),!(xt===r&&!ra()&&ue.zoom===1)&&(xt=r,rr(Ni(5)),ro())}W("details").onchange=r=>{!r.target.value||Ae||Ze!==5||o1(+r.target.value)};W("angles").onclick=r=>{let e=r.target.closest("button");!e||Ae||Ze!==5||o1(+e.dataset.lens)};function Al(){let r=W("take");r.hidden=Qe||!Bt||!!Ae||!!jn;let e=r.hidden||Ze!==5;if(W("look").hidden=Qe||!Bt||!!Ae||Ze===5||!!jn,W("look").hidden&&ys(),W("greetings").hidden=r.hidden||Ze===5,W("idle").innerHTML=Ot(nr?"hold":"play"),W("idle").title=nr?ee("\u041F\u0440\u0438\u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0443\u044E","Pause studio"):ee("\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C","Resume studio"),W("idle").setAttribute("aria-label",W("idle").title),W("watch").innerHTML=Ot("movie")+ee("\u041A\u0438\u043D\u043E \xB7 1 \u043C\u0438\u043D","Film \xB7 1 min"),W("watch").title=Rf(),W("meet").textContent=ee("\u041C\u0430\u0434\u0438\u043D\u0430","Madina"),W("guitar").textContent=ee("\u0413\u0438\u0442\u0430\u0440\u0430","Guitar"),W("angles").hidden=W("line").hidden=e,!e){for(let t of W("angles").querySelectorAll("button"))t.setAttribute("aria-pressed",String(+t.dataset.lens===xt));W("details").value=xt>=5?String(xt):"",pv()}r.innerHTML=Ot(Tt?"hold":"play")+ee(Tt?"\u041F\u0430\u0443\u0437\u0430":Ze===5?"\u041F\u0443\u0441\u043A":"\u0420\u0430\u043A\u0443\u0440\u0441\u044B",Tt?"Pause":Ze===5?"Play":"Cameras"),r.setAttribute("aria-pressed",String(Tt))}W("take").onclick=()=>{at&&(xs(),Ze!==5&&(Ze=5,xt=4,On=3,Mt=We.frame/1440,rr(Ni(5))),Tt=!Tt,Gt=0,si(),ro(),vn())};W("idle").onclick=()=>{nr=!nr,Gt=0,Al(),vn(),gn()};W("meet").onclick=()=>sr("I");W("guitar").onclick=()=>sr("E");function a1(){let r=ee("\u042D\u043F\u0438\u0437\u043E\u0434","Beat");W("cue").setAttribute("aria-label",r);let e=ee(["\u041F\u043E\u0437\u0430","\u041A\u043B\u044E\u0447\u0438","\u041E\u0446\u0435\u043D\u043A\u0430","\u041F\u0440\u044F\u0434\u044C","\u0414\u0435\u0442\u0430\u043B\u0438","\u0424\u0430\u0437\u0430","\u0413\u043B\u043E\u0442\u043E\u043A","\u041F\u0440\u0430\u0432\u043A\u0430","\u041F\u0440\u043E\u0431\u0435\u0433"],["Posing","Keyframes","Review","Hair","Detail","Pose","Sip","Edit","Run"]);W("cue").innerHTML=[1,194,407,605,731,913,977,1188,1289].map((i,s)=>'<option value="'+i+'">'+e[s]+"</option>").join("");let t=ee(["\u0414\u0435\u0442\u0430\u043B\u0438","\u0413\u0438\u0442\u0430\u0440\u0430","\u041E\u043A\u043D\u043E","\u0427\u0430\u0448\u043A\u0430","\u041B\u0438\u0441\u0430","\u041B\u0438\u0441\u0442\u044C\u044F","\u041A\u0440\u0435\u0441\u043B\u043E"],["Details","Guitar","Window","Tea","Fox","Leaves","Armchair"]);W("details").setAttribute("aria-label",t[0]),W("details").replaceChildren(...t.map((i,s)=>{let o=new Option(i,s?String(s+4):"");return s||(o.disabled=!0),o}));let n=ee(["\u0421\u0442\u043E\u043B","\u0412\u0437\u0433\u043B\u044F\u0434","\u0420\u0443\u043A\u0430","\u041F\u043E\u0440\u0442\u0440\u0435\u0442","\u041A\u043E\u043C\u043D\u0430\u0442\u0430"],["Desk","Gaze","Hand","Portrait","Room"]);for(let i of W("angles").querySelectorAll("button"))i.textContent=n[+i.dataset.lens];for(let[i,s]of[["angles",ee("\u041A\u0440\u0443\u043F\u043D\u044B\u0435 \u043F\u043B\u0430\u043D\u044B","Camera views")],["prevF",ee("\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u043A\u0430\u0434\u0440","Previous frame")],["nextF",ee("\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u043A\u0430\u0434\u0440","Next frame")],["scrub",ee("\u041A\u0430\u0434\u0440","Frame")]])W(i).setAttribute("aria-label",s),W(i).title=s;Lf(),document.documentElement.lang=En,W("intro").innerHTML='<div class="eyebrow">Madina\u2019s Room</div><h1>'+ee("\u041C\u043E\u044F \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0430\u044F","My workshop")+"</h1><span>"+ee("\u041A\u043E\u0441\u043D\u0438\u0441\u044C \u043F\u0440\u0435\u0434\u043C\u0435\u0442\u0430 \u0438\u043B\u0438 \u0432\u044B\u0431\u0435\u0440\u0438 \u043A\u0440\u0443\u043F\u043D\u044B\u0439 \u043F\u043B\u0430\u043D.","Tap an object or choose a close-up.")+"</span>",W("shortcuts").innerHTML=["13","14","15"].map(i=>'<button data-short="'+i+'">'+sa(i)[En].title+"</button>").join(""),W("shortcuts").onclick=i=>{let s=i.target.closest("button");s&&sr(s.dataset.short)},(!Bt||!W("loading").hidden)&&(W("loading").textContent=ee("\u041E\u0442\u043A\u0440\u044B\u0432\u0430\u044E \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0443\u044E\u2026","Opening the studio\u2026")),W("name").textContent=ee("\u041C\u0430\u0434\u0438\u043D\u0430 \u0413\u0435\u0440\u0433\u0438\u0435\u0432\u0430","Madina Gergieva"),W("reel").innerHTML=Ot("play")+ee("\u0428\u043E\u0443\u0440\u0438\u043B","Showreel"),W("lang").textContent=ee("EN","RU"),W("menu").innerHTML=Ot("hamb")+"<span>"+ee("\u041C\u0435\u043D\u044E","Menu")+"</span>",W("portfolio").innerHTML=Ot("pin")+ee("\u041F\u043E\u0440\u0442\u0444\u043E\u043B\u0438\u043E","Portfolio")+"<em>16</em>",W("atmosphere").innerHTML=Ot("sun")+ee("\u0410\u0442\u043C\u043E\u0441\u0444\u0435\u0440\u0430","Atmosphere")+"<em>9</em>",W("views").innerHTML=ee(["\u041A\u043E\u043C\u043D\u0430\u0442\u0430","\u0421\u0442\u043E\u043B","\u041F\u043E\u043B\u043A\u0430","\u041E\u043A\u043D\u043E","\u041E\u0442\u0434\u044B\u0445"],["Room","Desk","Shelf","Window","Lounge"]).map((i,s)=>'<button data-view="'+s+'">'+i+"</button>").join("");for(let[i,s]of Object.entries({fit:ee("\u041E\u0431\u0449\u0438\u0439 \u0432\u0438\u0434","Reset view"),plus:ee("\u041F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u044C","Zoom in"),minus:ee("\u041E\u0442\u0434\u0430\u043B\u0438\u0442\u044C","Zoom out"),menu:ee("\u041C\u0435\u043D\u044E","Menu"),sound:ee("\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0440\u0430\u0434\u0438\u043E","Stop music"),scene:ee("3D-\u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0430\u044F \u041C\u0430\u0434\u0438\u043D\u044B","Madina\u2019s 3D workshop")}))W(i).setAttribute("aria-label",s),i!=="scene"&&(W(i).title=s);for(let i of ea)Qm[i.id].setAttribute("aria-label",i[En].object+" \xB7 "+s1(i.id));Qe&&(W("warning").hidden=!1,W("warning").textContent=j3?ee("\u041F\u043E\u043A\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 2D-\u0432\u0435\u0440\u0441\u0438\u044F \u0441\u043E \u0437\u0432\u0443\u043A\u043E\u043C. \u0427\u0442\u043E\u0431\u044B \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0443 3D, \u043E\u0431\u043D\u043E\u0432\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443.","3D unavailable. Use markers, menu and sound, or reload to retry."):ee("\u041E\u0442\u043A\u0440\u044B\u0442\u0430 2D-\u0432\u0435\u0440\u0441\u0438\u044F \u0441\u043E \u0437\u0432\u0443\u043A\u043E\u043C. \u0412\u044B\u0431\u0438\u0440\u0430\u0439 \u043F\u0440\u0435\u0434\u043C\u0435\u0442\u044B \u043F\u043E \u043C\u0435\u0442\u043A\u0430\u043C \u0438\u043B\u0438 \u0447\u0435\u0440\u0435\u0437 \u043C\u0435\u043D\u044E.","2D \xB7 WebGL 2 and gzip support required. Use labels or menu.")),tS(),Ae&&bs(),ro(),lv(),Bt&&ir()}function $4(){let r=[["01","02","03","04","05","06","07","08","16"],["13","14","15","11","12","09","10"],[..."ABCDEFGHI"]];if(Mi.innerHTML='<div class="cardtop"><span class="eyebrow">Madina\u2019s Room &nbsp; / &nbsp; Amber \xB7 0.52</span><button class="close" aria-label="'+ee("\u0417\u0430\u043A\u0440\u044B\u0442\u044C","Close")+'">'+Ot("cross")+"</button></div><h1>"+ee("\u041C\u0435\u043D\u044E","Menu")+'</h1><div class="columns">'+r.map((t,n)=>"<section><h3>"+ee(["\u0420\u0430\u0431\u043E\u0442\u044B \u0438 \u043F\u0440\u043E\u0435\u043A\u0442\u044B","\u041E\u0431\u043E \u043C\u043D\u0435 \u0438 \u0441\u0432\u044F\u0437\u044C","\u0410\u0442\u043C\u043E\u0441\u0444\u0435\u0440\u0430 \u043A\u043E\u043C\u043D\u0430\u0442\u044B"],["Work & projects","About & contact","Room atmosphere"])[n]+"</h3>"+t.map(i=>'<button data-id="'+i+'"><i>'+i+"</i>"+sa(i)[En].title+"</button>").join("")+"</section>").join("")+"</div>",!Qe){let t=document.createElement("div");t.id="qualityBar",t.innerHTML="<b>"+ee("\u041A\u0430\u0447\u0435\u0441\u0442\u0432\u043E 3D","3D quality")+'</b><div role="group" aria-label="'+ee("\u041A\u0430\u0447\u0435\u0441\u0442\u0432\u043E 3D","3D quality")+'">'+wf.map((i,s)=>'<button data-quality="'+i+'" aria-pressed="'+(i===vt)+'">'+ee(["\u0410\u0432\u0442\u043E","\u042D\u043A\u043E\u043D\u043E\u043C\u043D\u043E","\u0414\u0435\u0442\u0430\u043B\u044C\u043D\u043E"],["Auto","Eco","Detail"])[s]+"</button>").join("")+'</div><p aria-live="polite"></p>';let n=()=>{t.querySelector("p").textContent=ee(["\u041C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0430\u044F \u043F\u043E\u0434\u0441\u0442\u0440\u0430\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u043F\u043E\u0434 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430.","\u0412\u043E \u0432\u0440\u0435\u043C\u044F \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043D\u0438\u0436\u0435. \u041D\u0430 \u043F\u0430\u0443\u0437\u0435 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442\u0441\u044F \u043F\u043E\u043B\u043D\u0430\u044F \u0434\u0435\u0442\u0430\u043B\u0438\u0437\u0430\u0446\u0438\u044F.","\u041F\u043E\u043B\u043D\u0430\u044F \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F \u0438 \u0447\u0451\u0442\u043A\u043E\u0441\u0442\u044C. \u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u043C\u043E\u0436\u0435\u0442 \u0441\u0442\u0430\u0442\u044C \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u0435\u0435."],["The room adapts to your device.","Lower load in motion. Pause for full detail.","Full geometry and sharpness. Motion may be less smooth."])[wf.indexOf(vt)]};t.onclick=i=>{let s=i.target.closest("[data-quality]");if(s){i.stopPropagation(),s.dataset.quality!==vt&&B4(s.dataset.quality);for(let o of t.querySelectorAll("button"))o.setAttribute("aria-pressed",String(o===s));n()}},n(),Mi.querySelector(".columns").before(t)}if(!Qe){let t=document.createElement("button");t.id="walkAgain",t.className="gold",t.innerHTML=ee("\u041F\u0440\u043E\u0433\u0443\u043B\u043A\u0430 \u043F\u043E \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439","Tour the studio")+Ot("ahead"),t.onclick=i=>{i.stopPropagation(),Mi.close(),cv()};let n=document.createElement("button");n.id="playFilm",n.innerHTML=Ot("movie")+Rf(),n.onclick=i=>{i.stopPropagation(),Mi.close(),wv(W("menu"))},Mi.querySelector(".columns").before(t,n)}let e=document.createElement("div");e.id="filmChoices";for(let t of["walkAgain","playFilm"])W(t)&&e.append(W(t));if(e.append(ua.button(Mi)),Mi.querySelector(".columns").before(e),!Qe&&!vs.active()){let t=document.createElement("button");t.id="meterStart",t.textContent=ee("\u0418\u0437\u043C\u0435\u0440\u0438\u0442\u044C \u043F\u043B\u0430\u0432\u043D\u043E\u0441\u0442\u044C \xB7 JSON","Record frame times \xB7 JSON"),t.onclick=()=>{Mi.close(),vs.begin(En==="ru"),gn()},Mi.append(t)}Mi.showModal(),Mi.scrollTop=0}Mi.onclick=r=>{let e=r.target.closest("button");e&&(Mi.close(),e.dataset.id&&sr(e.dataset.id))};function Zc(r){let e=sa(r),t=Qe?null:er[r].getWorldPosition(new k).sub(t1()).multiplyScalar(270),[n,i]=Z4[r]||e.anchor,s=t?t.y*.28+t.z*.96:0;if(Qe){let[a,c]=Dm[r];return{...Ni(0),x:a,y:c,w:610,h:490}}if(r==="I"||r==="E"||Ht>=0&&["16","B"].includes(r)){let[a,c,l,u,h,f,d]=r==="I"?[550,353,610,14,-21,480,300]:r==="16"?[523,266,541,25,-35,228,156]:r==="B"?[1057,398,326,14,-29,736,460]:tv[5],v=c-62/.96;return{x:a,y:512-v*.96+l*.28,z:v*.28+l*.96,w:f,h:d,a:u,yaw:h,zoom:1}}if(!Qe&&r==="16")return{...Ni(1),w:442,h:337,x:523,y:466,z:624,yaw:-18,a:24.5};if(r==="16"||r==="I"||r==="F")return{...Ni(1),w:625,h:451,x:488,y:443,yaw:-2,a:19};if(r==="G")return{...Ni(1),x:380,y:206,h:428,w:773,a:16,yaw:0};if(r==="B")return Ni(3);if(r==="01"||r==="02")return{x:n,y:i,z:s,w:345,h:263,a:14,yaw:r==="01"?52:1.5,zoom:1};let o=["04","05","06","07","08","09","10"].includes(r)?2:["E","H","11","12"].includes(r)?4:["C","D","13"].includes(r)?3:1;return{x:n,y:i,z:s,w:o===2?365:o===4?455:o===3?470:r==="01"?480:360,h:o===2?306:337,yaw:[0,-4,-27,-7,4][o],a:["13","14","15","H"].includes(r)?32:o===2?11:20,zoom:1}}var l1,vl;function Ym(r){if(Qe)return;let e=er[r].getWorldPosition(new k).multiplyScalar(270).toArray(),t=Fn();r==="E"&&At.guitar(),We.tap(r,e,-21,14),t||(Gt=0),vn()}function sr(r,e=-1){if(!Bt||!sa(r))return;Kt=null;let t=Fi.getBoundingClientRect(),n=bl&&!Qe;if(Ae&&Ae!==r&&We.leave(),ri="",Ht=e,xs(),!Ae){let{_gsap:s,...o}=ue;l1=o,vl=n?W("meet"):document.activeElement,zm=Ze===5&&Tt}if(Ae==="16"&&(Tt=!1,Mt=km),Xr(""),Ae=r,Qe||(r==="16"?(km=We.frame/1440,Mt=Ht>=0?0:km,Tt=Ht>=0&&nr&&!la,Gt=0,Ht>=0&&(On=3,We.seek(We.frame))):(On=3,Tt=zm,(["A","D","F","I","E"].includes(r)||Number(r)>0)&&Ym(r),Number(r)>0&&(ri=r)),si(!1)),nn.hidden=!1,bs(),ro(),ev(t),nn.focus({preventScroll:!0}),ri){let s=er[r].getWorldPosition(new k).multiplyScalar(270),o=(s.x+590)/2,a=(s.y+355)/2-62/.96,c=(s.z+619)/2,l=Math.max(566,Math.abs(s.x-590)+351),u=Math.max(406,Math.abs(s.y-355)+Math.abs(s.z-619)*.35+263);rr({x:o,y:512-a*.96+c*.28,z:a*.28+c*.96,w:l,h:u,a:19,yaw:s.x>905?12:0,zoom:1})}else rr(Zc(r));ca(),vn()}function El(r=!0){if(!Ae)return;let e=Fi.getBoundingClientRect();Kt=null,Ht=-1,We.leave(),ri="",Ae="",Tt=zm,Gt=0,On=3,nn.hidden=!0,Xr(""),Qe||(Mt=We.frame/1440,si()),ro(),ev(e),r&&rr(l1),ca(),r&&(vl?.isConnected&&vl.offsetWidth&&vl.tagName==="BUTTON"?vl:W("menu")).focus({preventScroll:!0}),vn()}var Q4=()=>ee(["\u041A\u043B\u044E\u0447\u0435\u0432\u044B\u0435 \u043F\u043E\u0437\u044B \u0441 \u0432\u044B\u0434\u0435\u0440\u0436\u043A\u0430\u043C\u0438.","\u041F\u043B\u0430\u0432\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u0442\u0435\u043C\u0438 \u0436\u0435 \u043F\u043E\u0437\u0430\u043C\u0438.","\u0422\u043E\u0440\u043C\u043E\u0436\u0435\u043D\u0438\u0435 \u043A\u0438\u0441\u0442\u0438 \u0438 \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u043E\u0435 \u043E\u043F\u0435\u0440\u0435\u0436\u0435\u043D\u0438\u0435 \u0432\u0437\u0433\u043B\u044F\u0434\u043E\u043C.","\u0423\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u043F\u0430\u043B\u0435\u0446 \u043D\u0430\u0436\u0438\u043C\u0430\u0435\u0442 \u043A\u043D\u043E\u043F\u043A\u0443 \u043C\u044B\u0448\u0438. \u041F\u0435\u0440\u0435\u043C\u0435\u0449\u0430\u044E \u043A\u043B\u044E\u0447 \u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u044E \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u043B\u0438\u0441\u044B."],["Held key poses.","A continuous path between the same poses.","A softer stop with a slight gaze lead.","My index finger presses the mouse button. I move a key and check the fox in motion."])[On];function Vt(r,e,t=!1){return'<button data-do="'+r+'" class="'+(t?"on":"")+'">'+e+"</button>"}function bs(){if(Ht>=0)return Y4();delete nn.dataset.walk,nn.removeAttribute("aria-labelledby");let r=Ae,e=sa(r),t=e[En],n="",i=t.body,s=t.note;if(!Qe&&(r==="01"||r==="02")){let o=r==="01";i=o?ee("\u0412 Blender \u044F \u0441\u0442\u0430\u0432\u043B\u044E \u043B\u0438\u0441\u0443 \u0432 \u043A\u043B\u044E\u0447\u0435\u0432\u044B\u0435 \u043F\u043E\u0437\u044B. \u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043C\u0435\u043D\u044F\u044E \u0432\u044B\u0441\u043E\u0442\u0443 \u043F\u0440\u044B\u0436\u043A\u0430, \u0437\u0430\u0442\u0435\u043C \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u044E, \u043A\u0430\u043A \u043E\u043D\u0430 \u043E\u0442\u0442\u0430\u043B\u043A\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u0438 \u043F\u0440\u0438\u0437\u0435\u043C\u043B\u044F\u0435\u0442\u0441\u044F.","In Blender I pose the fox, adjust the height of her leap and check how she pushes off and lands."):ee("\u041D\u0430 \u0437\u0435\u043B\u0451\u043D\u043E\u0439 \u043A\u0440\u0438\u0432\u043E\u0439 \u044F \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u044E \u043A\u043B\u044E\u0447 \u0432 \u043A\u0430\u0434\u0440\u0435 13. \u0417\u0430\u0442\u0435\u043C \u043F\u0440\u043E\u043A\u0440\u0443\u0447\u0438\u0432\u0430\u044E \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u043D\u0430\u0437\u0430\u0434 \u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u044E, \u043A\u0430\u043A \u043B\u0438\u0441\u0430 \u043E\u0442\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043E\u0442 \u0437\u0435\u043C\u043B\u0438.","I raise the green curve at frame 13, then scrub back to check the fox\u2019s takeoff."),s=ee("\u0423\u0447\u0435\u0431\u043D\u0430\u044F \u0441\u0446\u0435\u043D\u0430 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439","Studio animation study"),n='<div class="links">'+(o?Vt("cue-lift",ee("\u041F\u043E\u0437\u0430","Pose"))+Vt("cue-play",ee("\u041F\u0440\u044B\u0436\u043E\u043A","Leap")):Vt("cue-curve",ee("\u0412\u044B\u0441\u043E\u0442\u0430","Height"))+Vt("cue-scrub",ee("\u041F\u0435\u0440\u0435\u043C\u043E\u0442\u043A\u0430","Scrub")))+Vt("cue-toggle",vv())+"</div>"}else r==="16"?(s=ee("\u0421\u0440\u0430\u0432\u043D\u0438 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u0432 \u043E\u0434\u043D\u043E\u0439 \u0438 \u0442\u043E\u0439 \u0436\u0435 \u043F\u043E\u0437\u0435, \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u044F \u044D\u0442\u0430\u043F\u044B \u043D\u0430 \u043F\u0430\u0443\u0437\u0435.","Pause and switch stages to compare poses at the same instant."),n='<div class="links">'+k4.map((o,a)=>Vt(a,o,On===a)).join("")+'</div><progress id="progress" value="'+Mt+'" max="1"></progress><p id="desc">'+Q4()+'</p><div class="links">'+Vt("play",Tt?ee("\u041F\u0430\u0443\u0437\u0430","Pause"):ee("\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C","Play"))+Vt("replay",ee("\u0421\u043D\u0430\u0447\u0430\u043B\u0430","Replay"))+"</div>"):r==="H"?(i=ee("\u0412 \u0441\u043A\u0435\u0442\u0447\u0431\u0443\u043A\u0435 \u0438 \u043D\u0430 \u0434\u043E\u0441\u043A\u0435 \u0437\u0430 \u0441\u0442\u043E\u043B\u043E\u043C \u0441\u043F\u0440\u044F\u0442\u0430\u043D\u044B \u043F\u043E\u0437\u044B \u043B\u0438\u0441\u044B. \u0421\u0440\u0430\u0432\u043D\u0438 \u0438\u0445 \u0441 \u0441\u0438\u043B\u0443\u044D\u0442\u043E\u043C \u043D\u0430 \u044D\u043A\u0440\u0430\u043D\u0435.","Find the fox poses in the sketchbook and on the board behind the desk. Compare them with the silhouette on screen."),s=ee("\u0413\u0440\u0430\u0444\u0438\u043A\u0430 \u0434\u043B\u044F \u043C\u0430\u043A\u0435\u0442\u0430. \u041C\u043E\u0438 \u0440\u0438\u0441\u0443\u043D\u043A\u0438 \u043F\u043E\u043A\u0430 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u044B.","Prototype artwork. My own sketches are pending."),n='<div class="links">'+Vt("page",ee("\u0421\u043A\u0435\u0442\u0447\u0431\u0443\u043A","Sketchbook"))+Vt("board",ee("\u0414\u043E\u0441\u043A\u0430","Board"))+"</div>"):e.type==="atmosphere"&&(r==="I"&&(i=ee("\u041F\u0440\u0438\u0432\u0435\u0442! \u042F \u041C\u0430\u0434\u0438\u043D\u0430 \u0413\u0435\u0440\u0433\u0438\u0435\u0432\u0430, 3D-\u0430\u043D\u0438\u043C\u0430\u0442\u043E\u0440. \u041B\u044E\u0431\u043B\u044E \u043F\u0440\u0438\u0434\u0443\u043C\u044B\u0432\u0430\u0442\u044C, \u043A\u0430\u043A \u043F\u0435\u0440\u0441\u043E\u043D\u0430\u0436 \u0432\u044B\u0434\u0430\u0451\u0442 \u0441\u0432\u043E\u0438 \u043C\u044B\u0441\u043B\u0438 \u043E\u0434\u043D\u0438\u043C \u0432\u0437\u0433\u043B\u044F\u0434\u043E\u043C.","Hi, I\u2019m Madina Gergieva, a 3D animator. I love finding ways for characters to give away their thoughts with a glance."),s=ee("\u0412 \u043C\u0435\u043D\u044E \u043C\u043E\u0436\u043D\u043E \u043D\u0430\u0447\u0430\u0442\u044C \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0443 \u043F\u043E \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439.","Open the menu for a tour of the studio.")),r==="F"&&(i=ee("\u041F\u043E\u043A\u0430 \u044F \u0440\u0430\u0431\u043E\u0442\u0430\u044E, \u0447\u0430\u0439 \u043F\u043E\u043D\u0435\u043C\u043D\u043E\u0433\u0443 \u043E\u0441\u0442\u044B\u0432\u0430\u0435\u0442.","My tea slowly cools as I animate."),s=""),n='<div class="links">'+Vt("action",{A:Gr?ee("\u041F\u043E\u0433\u0430\u0441\u0438\u0442\u044C \u043B\u0430\u043C\u043F\u0443","Lamp off"):ee("\u0417\u0430\u0436\u0435\u0447\u044C \u043B\u0430\u043C\u043F\u0443","Lamp on"),B:Ui?ee("\u042F\u0441\u043D\u043E","Clear"):ee("\u0414\u043E\u0436\u0434\u044C","Rain"),C:oi?ee("\u0417\u0430\u043A\u0430\u0442","Sunset"):ee("\u0412\u0435\u0447\u0435\u0440","Evening"),D:$m?ee("\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0440\u0430\u0434\u0438\u043E","Stop music"):ee("\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0440\u0430\u0434\u0438\u043E","Play music"),E:ee("\u0421\u044B\u0433\u0440\u0430\u0442\u044C \u0430\u043A\u043A\u043E\u0440\u0434","Strum"),F:yr?ee("\u0423\u0431\u0440\u0430\u0442\u044C \u043F\u0430\u0440","Hide steam"):ee("\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043F\u0430\u0440","Show steam"),G:Wr?ee("\u041F\u0440\u0438\u0433\u043B\u0443\u0448\u0438\u0442\u044C","Dim lights"):ee("\u0417\u0430\u0436\u0435\u0447\u044C","Turn on"),I:ee("\u0415\u0449\u0451 \u0440\u0430\u0437","Say hello again")}[r])+"</div>");r==="E"&&!Qe&&(i=ee("\u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u0441\u0442\u0440\u0443\u043D\u0443 \u0438\u043B\u0438 \u0432\u044B\u0431\u0435\u0440\u0438 \u043D\u043E\u0442\u0443. \u041C\u043E\u0436\u043D\u043E \u0441\u044B\u0433\u0440\u0430\u0442\u044C \u0438 \u0432\u0441\u0435 \u0448\u0435\u0441\u0442\u044C \u0441\u0442\u0440\u0443\u043D \u0441\u0440\u0430\u0437\u0443.","Tap a string or pick a note. You can also strum all six strings at once."),n='<div class="fingerboard">'+["E\u2082","A\u2082","D\u2083","G\u2083","B\u2083","E\u2084"].map((o,a)=>Vt("pick"+a,o)).join("")+'</div><div class="links">'+Vt("action",ee("\u0421\u044B\u0433\u0440\u0430\u0442\u044C \u0430\u043A\u043A\u043E\u0440\u0434","Strum"))+"</div>",s=At.status().on?ee("\u0421\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u043D\u044B\u0439 \u0441\u0442\u0440\u043E\u0439 \u043E\u0442 \u0448\u0435\u0441\u0442\u043E\u0439 \u0441\u0442\u0440\u0443\u043D\u044B \u043A \u043F\u0435\u0440\u0432\u043E\u0439.","Standard tuning, from the sixth string to the first."):ee("\u0417\u0432\u0443\u043A \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D.","Sound is off."),At.status().on||(n+='<div class="links">'+Vt("listen",ee("\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A","Enable sound"))+"</div>")),(r==="B"||r==="C")&&(i=r==="C"?ee("\u0412\u044B\u0431\u0435\u0440\u0438 \u0432\u0440\u0435\u043C\u044F \u0441\u0443\u0442\u043E\u043A. \u0421\u0432\u0435\u0442 \u0432 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439 \u0438\u0437\u043C\u0435\u043D\u0438\u0442\u0441\u044F \u043F\u043B\u0430\u0432\u043D\u043E.","Select a time of day to change the studio lighting."):ee("\u0412 \u0434\u043E\u0436\u0434\u044C \u043D\u0430 \u0441\u0442\u0435\u043A\u043B\u0435 \u0441\u043E\u0431\u0438\u0440\u0430\u044E\u0442\u0441\u044F \u043A\u0430\u043F\u043B\u0438. \u0412\u043E \u0432\u0440\u0435\u043C\u044F \u0441\u043D\u0435\u0433\u043E\u043F\u0430\u0434\u0430 \u0431\u0435\u043B\u0435\u044E\u0442 \u043A\u0440\u044B\u0448\u0438.","Raindrops gather on the glass. Snow settles on the rooftops."),s="",n='<div class="links">'+(r==="C"?[0,1,2,3,4]:[If,5,6]).map((a,c)=>Vt("sky"+a,r==="B"&&!c?ee("\u042F\u0441\u043D\u043E","Clear"):pi[a][En],qn===a)).join("")+"</div>"),Qe&&n&&r!=="D"&&(n="",s=ee("\u0414\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u043D\u0443\u0436\u0435\u043D WebGL 2.","This interaction requires WebGL 2.")),nn.dataset.id=r,nn.innerHTML='<div class="cardtop"><span class="eyebrow">'+r+" &nbsp; / &nbsp; "+t.object+'</span><button class="close" data-do="close" aria-label="'+ee("\u0417\u0430\u043A\u0440\u044B\u0442\u044C","Close")+'">'+Ot("cross")+"</button></div><h2>"+t.title+"</h2><p>"+i+"</p>"+n+(s?'<p class="note">'+s+"</p>":"")+'<div class="links">'+e.related.map(o=>Vt("link"+o,sa(o)[En].title)).join("")+'</div><button id="back" class="gold" data-do="close">'+ee("\u0412 \u043A\u043E\u043C\u043D\u0430\u0442\u0443","Back to room")+"</button>",nn.scrollTop=0}var At=q2(mv,()=>he?.time),aa=(r,e)=>{r.title=e,r.setAttribute("aria-label",e)};function eS(){return At.toggleRadio()}function tS(){W("mixTitle").textContent=ee("\u0417\u0432\u0443\u043A \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439","Studio sound"),aa(W("mixButton"),ee("\u041D\u0430\u0441\u0442\u0440\u043E\u0438\u0442\u044C \u0433\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C","Mix levels")),aa(W("mixClose"),ee("\u0417\u0430\u043A\u0440\u044B\u0442\u044C","Close")),W("mixReset").textContent=ee("\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C","Reset"),W("faders").innerHTML=ee(["\u0417\u0430 \u043E\u043A\u043D\u043E\u043C","\u0412 \u043A\u043E\u043C\u043D\u0430\u0442\u0435","\u041C\u0443\u0437\u044B\u043A\u0430"],["Outdoors","Room","Music"]).map((r,e)=>'<label for="vol'+e+'">'+r+'<output id="g'+e+'"></output></label><input id="vol'+e+'" type="range" min="0" max="100" step="1" data-level="'+e+'">').join(""),mv()}function mv(){he&&xv();let r=At.status();$m=r.on&&r.radio&&r.levels[2]>0;let e=r.busy?ee("\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430\u2026","Loading\u2026"):r.on?ee("\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A","Mute sound"):ee("\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A","Enable sound"),t=W("sound");t.innerHTML=Ot(r.on?"volume":"quiet")+"<span>"+ee("\u0417\u0432\u0443\u043A","Sound")+"</span>",aa(t,e),t.setAttribute("aria-pressed",String(r.on)),W("mixPower").textContent=e,W("mixMessage").hidden=!r.failed,W("mixMessage").textContent=r.failed?ee("\u0417\u0432\u0443\u043A \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u0441\u044F. \u041D\u0430\u0436\u043C\u0438 \u0435\u0449\u0451 \u0440\u0430\u0437.","Audio could not load. Tap again."):"",r.levels.forEach((n,i)=>{let s=Math.round(n*100);W("vol"+i).value=s,W("g"+i).textContent=i===2&&!r.radio?ee("\u0412\u044B\u043A\u043B.","Off"):s+"%",W("vol"+i).setAttribute("aria-valuetext",s+"%")}),(Ae==="D"||Ae==="E")&&bs()}function Kc(r){W("mixer").hidden=!r,W("mixButton").setAttribute("aria-expanded",String(r)),r&&(ys(),W("mixClose").focus())}W("sound").onclick=W("mixPower").onclick=()=>At.enable(!At.status().on);W("mixButton").onclick=()=>Kc(W("mixer").hidden);W("mixClose").onclick=()=>{Kc(!1),W("mixButton").focus()};W("mixReset").onclick=At.reset;W("faders").oninput=r=>At.volume(+r.target.dataset.level,+r.target.value/100);document.addEventListener("pointerdown",r=>{!W("mixer").hidden&&!r.target.closest("#mixer,#listen")&&Kc(!1)});document.addEventListener("visibilitychange",()=>{if(Gt=0,Vr=0,pn?.resume(performance.now()),!ua.open){if(he){he.mark=0,document.hidden||(ir(),Ms(),vn());return}document.hidden?(wi.clear(),io=!1,Tt=!1,Al(),Ae==="16"&&bs()):(ir(),gn(),vn())}});function gv(){let r=Ae;if(["D","A","F"].includes(r)&&Ym(r),r==="D")return eS();if(!Qe){if(r==="A"&&(Gr=!Gr),r==="G"&&(Wr=!Wr),r==="C")return no(oi?2:3);if(r==="F"&&(yr=!yr,to.material.uniforms.teacup.value=Number(yr)),r==="B")return no(Ui?If:5);if(r==="E"){Ef(-1);return}if(r==="I"){Ym(r);return}Sl(),gn(),bs()}}function si(r=!0){if(Qe)return;let e=Ae==="16";Ct.userData.reaction=e?null:We.response,Ct.userData.variation=e||he?0:We.variation||0,Ct.userData.ambient=e?Mt*60:We.air/24,Ct.userData.picked=We.picked,Ct.userData.pluckAge=e?-1:We.pluck,Vo(Ct,tn,Mt,On),At.pose(Ct.userData.seconds*24,Ct.userData.stroke,!!(Js()&&!We.response&&at.business.left<.05)),W("progress")&&(W("progress").value=Mt),jn==="atmosphere"&&Ct.userData.reach.left>0&&!Ae&&ca(),Ze===5&&!Ae&&pv(),r&&gn()}var Fm=!1,Gt=0;function vn(){if(Js()||At.pose(-1,0,!1),Fm||Qe||document.hidden)return;Fm=!0;function r(e){if(document.hidden||gs||ua.open||!(Yn||Wt>=0||Fn())){Fm=!1;return}gn(),requestAnimationFrame(r)}requestAnimationFrame(r)}var nS={lift:[73,120],play:[411,535],curve:[193,253],scrub:[297,351]};function vv(){return Kt?Kt.play?ee("\u041F\u0430\u0443\u0437\u0430","Pause"):We.frame>=Kt.end?ee("\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C","Replay"):ee("\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C","Resume"):ee("\u0421\u0442\u043E\u043F-\u043A\u0430\u0434\u0440","Freeze")}function _v(){let r=nn.querySelector('[data-do="cue-toggle"]');r&&(r.textContent=vv());for(let e of nn.querySelectorAll('button[data-do^="cue-"]'))e.dataset.do!=="cue-toggle"&&e.classList.toggle("on",e.dataset.do==="cue-"+Kt?.key)}function iS(r){if(!["01","02"].includes(Ae)||Qe)return;ri&&(ri="",rr(Zc(Ae)));let e=We.air;if(r==="toggle"&&Kt&&We.frame>=Kt.end&&(r=Kt.key),r==="toggle")Kt?Kt.play=!Kt.play:Kt={key:"all",start:0,end:1439,play:!1},We.seek(We.frame);else{let[t,n]=nS[r]||[0,1439];Kt={key:r,start:t,end:n,play:!0},We.seek(t)}We.air=e,Mt=We.frame/1440,Gt=0,_v(),si(),vn()}function Ef(r){if(!(Qe||Ae!=="E")){We.picked=r,We.pluck=0,Gt=0,At.guitar(r);for(let e of nn.querySelectorAll(".fingerboard button"))e.classList.toggle("on",e.dataset.do==="pick"+r);si(),vn()}}nn.onclick=r=>{let e=r.target.closest("button");if(!e)return;let t=e.dataset.do;if(t==="close")return El();if(t==="listen"){At.enable(!0).then(()=>{Ae==="E"&&(Ef(-1),nn.querySelector("[data-do=action]")?.focus({preventScroll:!0}))});return}if(t.startsWith("pick"))return Ef(Number(t.slice(4)));if(Ht>=0&&["prevStop","nextStop"].includes(t)){let i=Ht+(t==="nextStop"?1:-1);return sr(sv[i],i)}if(t.startsWith("link"))return sr(t.slice(4));if(t==="action"||t.startsWith("sky")){t==="action"?gv():no(+t.slice(3)),nn.querySelector('[data-do="'+t+'"]')?.focus({preventScroll:!0});return}if(t.startsWith("cue-"))return iS(t.slice(4));if(t==="page")return rr(Zc("H"));if(t==="board")return rr({...Ni(1),x:385,y:215,yaw:3,a:16,w:554,h:325});t==="play"||t==="replay"?((t==="replay"||Mt>=1)&&(Mt=0),Tt=t==="replay"||!Tt,Gt=0,si(),vn()):/^[0-3]$/.test(t)&&(On=+t,si());let n=nn.scrollTop;bs(),nn.scrollTop=n,nn.querySelector('[data-do="'+t+'"]')?.focus({preventScroll:!0})};W("brand").onclick=W("fit").onclick=()=>qc(0);W("reel").onclick=()=>sr("01");W("menu").onclick=$4;W("lang").onclick=()=>{En=ee("en","ru"),a1()};for(let r of["portfolio","atmosphere"])W(r).onclick=()=>{xs(),El(),jn=jn===r?"":r,ca(),ro()};W("views").onclick=r=>{let e=r.target.closest("button");e&&qc(+e.dataset.view)};W("plus").onclick=()=>Yc(1.35);W("minus").onclick=()=>Yc(.74);mt.onwheel=r=>{r.preventDefault(),Yc(r.deltaY>0?.83:1.19,!0)};var wi=new Map,io=!1,jm=0;function c1(r){let e=Fi.getBoundingClientRect();return[r.clientX-e.left,r.clientY-e.top]}function yv(){let[[r,e],[t,n]]=[...wi.values()];return Math.hypot(r-t,e-n)}mt.onpointerdown=r=>{Bt&&(wi.set(r.pointerId,c1(r)),mt.setPointerCapture(r.pointerId),io=wi.size>1,io&&(jm=yv()),Pf(),na=!1,Qs=null,_s++,tr&&Tf())};mt.onpointermove=r=>{let[e,t]=c1(r),n=wi.get(r.pointerId);if(!n){r.pointerType==="mouse"&&!ra()&&Xr(r1(e,t),e,t);return}let i=e-n[0],s=t-n[1];if(!(!io&&Math.hypot(i,s)<5)){if(io=!0,ri="",Tf(),Xr(""),wi.set(r.pointerId,[e,t]),wi.size>1){let o=yv();ue.zoom=mn(ue.zoom*o/Math.max(1,jm),.72,4.7),jm=o}else r.shiftKey&&!Qe?(ue.yaw=mn(ue.yaw+i*.1,-32,23),ue.a=mn(ue.a+s*.1,9,38)):(ue.x=mn(ue.x-i/Tn,0,1536),ue.y=mn(ue.y-s/Tn,0,1024));_r()}};mt.onpointerleave=()=>Xr("");mt.onpointercancel=mt.onlostpointercapture=r=>{wi.delete(r.pointerId)&&(io=!0,wi.size||(xs(),tr&&yl()))};mt.onpointerup=r=>{if(wi.has(r.pointerId)&&(wi.delete(r.pointerId),io&&!wi.size&&(xs(),tr&&yl()),!io)){let e=r1(...c1(r));if(Ae==="E"&&e==="E"&&!Qe){let t=iv.copy(q3.E.matrixWorld).invert(),n=rv.copy(js.ray).applyMatrix4(t).intersectPlane(new Hi(new k(0,0,1),-18/270),new k);if(n){let i=n.x*270,s=n.y*270,o=3.05-1.03*mn((s-44.5)/189.5,0,1);return Ef(s>40&&s<237&&Math.abs(i)<o*3.1?mn(Math.round(i/o+2.5),0,5):-1)}}e&&sr(e)}};window.onkeydown=r=>{if(!(!Bt||Mi.open||ua.open)){if(he){sS(r);return}if(!W("mixer").hidden){r.key==="Escape"&&W("mixClose").click();return}if(!W("skies").hidden){r.key==="Escape"&&ys(!0);return}if(!(r.target===W("details")||r.target===W("cue")||r.target===W("scrub")&&r.key.startsWith("Arrow"))){if(Ze===5&&!Ae&&!jn&&["ArrowLeft","ArrowRight"].includes(r.key)){r.preventDefault(),Tl(+W("scrub").value+(r.key==="ArrowRight"?1:-1));return}if(r.key==="Escape"&&(Ae?El():(jn="",qc(0),ca())),r.key==="0"&&qc(0),(r.key==="+"||r.key==="=")&&Yc(1.3),r.key==="-"&&Yc(.77),r.key.startsWith("Arrow")&&!Ae){xs(),r.preventDefault();let e=(r.key==="ArrowRight")-(r.key==="ArrowLeft"),t=(r.key==="ArrowDown")-(r.key==="ArrowUp");rr({x:mn(ue.x+e*55/Tn,0,1536),y:mn(ue.y+t*55/Tn,0,1024)})}}}};var Oi=W("cinema"),Hr=W("movieSeek"),Rf=()=>ee("\u041C\u0438\u043D\u0443\u0442\u0430 \u0432 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u043E\u0439","A minute in the studio"),Zm,Km;function xv(){if(!he)return;let r=At.status(),e=W("movieVolume"),t=r.busy?ee("\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0437\u0432\u0443\u043A\u0430","Loading sound"):r.on?ee("\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A","Mute sound"):ee("\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A","Turn on sound");aa(e,t),e.setAttribute("aria-pressed",String(r.on)),e.innerHTML=Ot(r.on?"volume":"quiet"),W("movieAlert").hidden=!r.failed,W("movieAlert").textContent=ee("\u0417\u0432\u0443\u043A \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0435\u0433\u043E \u0441\u043D\u043E\u0432\u0430.","Sound unavailable. Tap to retry.")}function Ms(){he&&(clearTimeout(Km),Oi.classList.remove("quiet"),he.play&&!he.drag&&(Km=setTimeout(()=>{!he?.play||he.drag||Oi.querySelector("button:focus-visible,input:focus-visible,select:focus")||Oi.classList.add("quiet")},2800)))}var rS=r=>Math.floor(r/60)+":"+String(Math.floor(r%60)).padStart(2,"0");function Df(){let r=W("moviePlay"),e=he.time>=mi,t=e?ee("\u0421\u043D\u0430\u0447\u0430\u043B\u0430","Replay"):he.play?ee("\u041F\u0430\u0443\u0437\u0430","Pause"):ee("\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C","Resume");aa(r,t),r.innerHTML=Ot(e?"again":he.play?"hold":"play"),W("movieEnd").hidden=!e,W("movieAgain").innerHTML=Ot("again")+ee("\u0415\u0449\u0451 \u0440\u0430\u0437","Replay"),W("movieBack").textContent=ee("\u0412 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0443\u044E","Return to studio"),Ms()}function bv(r){let e={...r.camera},t=Af(mn((1.16-qe.x/Math.max(1,qe.y))/.53,0,1));if(t){let[n,i,s,o]=X2[r.key],a=s-62/.96,c={x:i,y:512-a*.96+o*.28,z:a*.28+o*.96,w:n};for(let l in c)e[l]+=t*(c[l]-e[l])}return e}function Ml(r,e=!0,t=!1){let n=he.time;r=mn(r,0,mi),he.time=r;let i=lp(r,la,he.angle,he.sky),s=i.weight,o=he.index!==i.index;o&&(_s++,he.index=i.index,W("movieChapter").textContent=he.angle||he.sky?ee(["\u0417\u0430 \u0440\u0430\u0431\u043E\u0442\u043E\u0439","\u041F\u0440\u0430\u0432\u043A\u0430 \u043F\u043E\u0437\u044B","\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F","\u041F\u0440\u044F\u0434\u044C","\u041F\u0440\u043E\u0441\u043C\u043E\u0442\u0440","\u041F\u0430\u0443\u0437\u0430","\u0413\u043B\u043E\u0442\u043E\u043A \u0447\u0430\u044F","\u041A \u043A\u043B\u0430\u0432\u0438\u0448\u0430\u043C","\u0424\u0438\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440"],["At work","Adjusting a pose","Reviewing motion","A loose curl","Playback","Pause","A sip of tea","Back to work","Final review"])[i.index]:i[En],At.focus(i.key==="hills")),s!==he.weight&&(he.weight=s,en=pi[2].v.map((c,l)=>c+(pi[3].v[l]-c)*s),qn=s<.5?2:3,oi=qn===3,nt.toneMappingExposure=.76-.11*s,i1()),r>=mi&&he.play&&(he.play=!1,he.mark=0,At.movie(r,!0),Df()),We=Zm(r),Mt=We.frame/1440,Object.assign(ue,bv(i)),he.motion=he.play&&(i.pan||s>0&&s<1),si(!1),_r(e),he.drag||(Hr.value=String(r));let a=rS(r);(a!==he.display||o)&&(he.display=a,W("movieClock").textContent=a+" / 1:00",Hr.setAttribute("aria-valuetext",i[En]+" \xB7 "+a)),Hr.style.setProperty("--pos",r/mi*100+"%")}function Mv(r){if(!he.play)return;let e=he.mark?Math.max(0,r-he.mark)/1e3:0;he.mark=r,e&&Ml(he.time+e,!1)}function wv(r){if(he||!Bt||Qe)return;ys(),Kc(!1),Xr("");let{_gsap:e,...t}=ue;Pf(),na=!1,Qs=null,clearTimeout(Xc),tr=!1,Zm||(Zm=Z2());let n={camera0:t,excerpt:Kt,live:We,phase:Mt,playing:Tt,stage:On,opened:Ae,view:Ze,mode:jn,walk:Ht,autoRun:nr,pendingFocus:ri,preset:qn,night:oi,rain:Ui,fromSky:Cf,palette:en,change:Yn,blendTime:xl,tour:Wt,light:Gr,fairy:Wr,steam:yr};for(let[i,s,o]of[["movieAngle",ee("\u041A\u0430\u043C\u0435\u0440\u0430","Camera"),ee(["\u041C\u043E\u043D\u0442\u0430\u0436","\u041A\u043E\u043C\u043D\u0430\u0442\u0430 30\xB0","\u041A\u0440\u0443\u043F\u043D\u044B\u0439 \u043F\u043B\u0430\u043D"],["Film","Room 30\xB0","Close-up"])],["movieSky",ee("\u041E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u0435","Lighting"),ee(["\u0421\u043C\u0435\u043D\u0430 \u0441\u0432\u0435\u0442\u0430","\u0417\u0430\u043A\u0430\u0442","\u0412\u0435\u0447\u0435\u0440"],["Light cycle","Sunset","Evening"])]]){let a=W(i);a.replaceChildren(...o.map((c,l)=>new Option(c,String(l)))),a.setAttribute("aria-label",s),a.title=s}he={saved:n,origin:r,angle:0,sky:0,time:0,mark:0,play:!0,index:-1,weight:-1,drag:!1},Kt=null,Ze=0,jn=Ae=ri="",Ht=-1,On=3,nr=Tt=!1,Ui=!1,Gr=Wr=yr=!0,to.material.uniforms.teacup.value=1,Yn=xl=Vr=Gt=0,Wt=-1,document.body.classList.add("showFilm"),document.querySelector("main").inert=!0,Oi.hidden=!1,Oi.setAttribute("aria-label",Rf()),W("movieTitle").textContent=Rf(),W("movieClose").innerHTML=Ot("cross")+"<span>"+ee("\u0412 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0443\u044E","Return")+"</span>",aa(W("movieClose"),ee("\u0412 \u043C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0443\u044E","Return to studio")),aa(Hr,ee("\u041F\u043E\u0437\u0438\u0446\u0438\u044F \u0432 \u0444\u0438\u043B\u044C\u043C\u0435","Movie position")),Oi.focus({preventScroll:!0}),qe.set(Fi.clientWidth,Fi.clientHeight),At.movie(0,!1),xv(),Ml(0,!0,!0),Df(),vn()}function Sv(){if(!he)return;let{saved:r,origin:e}=he;clearTimeout(Km),Oi.hidden=!0,he=null,_s++,document.body.classList.remove("showFilm"),document.querySelector("main").inert=!1,{excerpt:Kt,live:We,phase:Mt,playing:Tt,stage:On,opened:Ae,view:Ze,mode:jn,walk:Ht,autoRun:nr,pendingFocus:ri,preset:qn,night:oi,rain:Ui,fromSky:Cf,palette:en,change:Yn,blendTime:xl,tour:Wt,light:Gr,fairy:Wr,steam:yr}=r,Object.assign(ue,r.camera0),to.material.uniforms.teacup.value=+yr,Gt=Vr=0,At.movie(null,!1),Sl(),ro(),si(!1),ir(),vn(),(e?.offsetWidth?e:W("menu")).focus({preventScroll:!0})}function Jc(r){he&&(r&&he.time>=mi&&Ml(0,!1,!0),he.play=r&&he.time<mi,he.mark=0,At.movie(he.time,!he.play),Df(),Ml(he.time,!0,!0),vn())}function u1(r){if(!he)return;let e=he.time>=mi;he.mark=0,Ml(r,!0,!0),he.drag||At.movie(he.time,!he.play),e!==he.time>=mi&&Df(),Ms(),vn()}for(let[r,e]of[["movieAngle","angle"],["movieSky","sky"]])W(r).onchange=t=>{he&&(t.target.matches(":focus:not(:focus-visible)")&&Oi.focus({preventScroll:!0}),he[e]=+t.target.value,he.index=-1,he.mark=0,Ms(),Ml(he.time,!0,!0),vn())};W("watch").onclick=()=>wv(W("watch"));W("moviePlay").onclick=()=>Jc(!he.play);W("movieAgain").onclick=()=>Jc(!0);W("movieClose").onclick=W("movieBack").onclick=Sv;W("movieVolume").onclick=()=>{At.enable(!At.status().on),Ms()};Hr.onpointerdown=r=>{!he||he.drag||(he.resume=he.play,he.drag=!0,Hr.setPointerCapture(r.pointerId),Jc(!1))};Hr.oninput=()=>u1(+Hr.value);Hr.onlostpointercapture=Hr.onpointercancel=()=>{!he||!he.drag||(he.drag=!1,Jc(he.resume&&he.time<mi))};Oi.onpointermove=r=>{r.pointerType==="mouse"&&Ms()};Oi.onfocusin=Ms;Oi.onclick=r=>{!he||r.target.closest("button,input,select")||(Oi.classList.contains("quiet")||!he.play?Ms():Oi.classList.add("quiet"))};function sS(r){if(Ms(),!(r.target.tagName==="SELECT"&&r.key!=="Escape")){if(r.key==="Escape"){r.preventDefault(),Sv();return}if(r.key===" "&&r.target.tagName!=="BUTTON"){r.preventDefault(),Jc(!he.play);return}if(["ArrowRight","ArrowLeft","Home","End"].includes(r.key)){r.preventDefault(),u1(r.key==="Home"?0:r.key==="End"?mi:he.time+(r.key==="ArrowRight"?5:-5));return}r.key.toLowerCase()==="m"&&!r.metaKey&&!r.ctrlKey&&W("movieVolume").click()}}location.hash==="#qa"&&(window.roomQA={beat:()=>({...at.business,at:at.business.at.toArray(),rotation:at.business.rotation.toArray()}),lens:o1,stopAt:Tl,order:r=>at.sort(r),culling:r=>{Jm=r},cinema:()=>he?{time:he.time,play:he.play,index:he.index,weight:he.weight,mark:he.mark}:null,seekMovie:u1,stepMovie:Mv,sound:()=>At.sample(),weather:r=>{xf(r),gn()},weatherTick:nv,chooseSky:no,freeze:()=>(gs=!0,Gt=0,We.state),unfreeze:()=>{gs=!1,Gt=0,vn()},advance:(r,e=!0)=>(gs=!0,We.step(r,e),Mt=We.frame/1440,si(),We.state),simulate:(r,e,t,n=!0)=>(gs=!0,We.seek(e),r&&We.tap(r,er[r].getWorldPosition(new k).multiplyScalar(270).toArray(),n?-21:0,n?14:30),We.step(t,!0),Mt=We.frame/1440,si(!1),{...We.state,...at.check(),tip:at.spot()}),actor:()=>({...at.check(),tip:at.spot()}),plate:(r=0,e=30,t=0,n=900,i=600,s=524,o=531,a=280,c=600,l=!1,u=!1,h=!1,f=!1,d=!1)=>{h||Ft.reset(),at.overview(d),at.portrait.detail(s<790),ml(),ft.choose(-1),xf(typeof l=="number"?l:l?3:2),nt.getPixelRatio()!==1&&nt.setPixelRatio(1),(mt.width!==n||mt.height!==i)&&nt.setSize(n,i,!1);let v=s/540;return Object.assign(pt,{left:-v,right:v,top:v*i/n,bottom:-v*i/n}),pt.near=.1+13.1*di.smoothstep(-t,55,74),pt.rotation.set(-gl(e),gl(t),0,"YXZ"),pt.position.set(o/270,a/270,c/270).add(new k(0,0,14).applyQuaternion(pt.quaternion)),pt.updateProjectionMatrix(),pt.updateMatrixWorld(),tg(nt,Sn,pt,at,[...$s,Ks],n,i,!1)},seated:(r=!1,e=0)=>{let t=new un(62,1.6,.295,14);t.position.set(602.89,389.62,637.19).divideScalar(270),t.lookAt(new k(386,337,489).divideScalar(270)),t.updateProjectionMatrix(),t.updateMatrixWorld(),Ft.reset(),at.overview(!1),at.portrait.detail(!0),ml(),ft.choose(-1),xf(r?3:2),nt.setPixelRatio(1),nt.setSize(1344,840,!1),Vo(Ct,tn,e/1440,3),ft.trace(Ct);let n=Sn.background;Sn.background=new Ge(r?2103343:4400952),nt.render(Sn,t);let i=mt.toDataURL("image/webp",.97);return Sn.background=n,i},overviewShot:r=>window.roomQA.take(...r,!1,!1,!1,!0),take:(r=0,e=30,t=0,n=900,i=600,s=524,o=531,a=280,c=600,l=!1,u=!1,h=!1,f=!1,d=!1)=>{h||Ft.reset(),at.overview(d),at.portrait.detail(s<790),ml(),ft.choose(-1),xf(typeof l=="number"?l:l?3:2),nt.getPixelRatio()!==1&&nt.setPixelRatio(1),(mt.width!==n||mt.height!==i)&&nt.setSize(n,i,!1);let v=s/540;Object.assign(pt,{left:-v,right:v,top:v*i/n,bottom:-v*i/n}),pt.near=.1+13.1*di.smoothstep(-t,55,74),pt.rotation.set(-gl(e),gl(t),0,"YXZ"),pt.position.set(o/270,a/270,c/270).add(new k(0,0,14).applyQuaternion(pt.quaternion)),pt.updateProjectionMatrix(),pt.updateMatrixWorld(),Vo(Ct,tn,r,3),ft.trace(Ct),Sn.background=f?null:new Ge(l?2103343:4400952),Ft.render(h?"pen":"",[l],[oa,to]);let g=mt.toDataURL(f?"image/webp":u?"image/jpeg":"image/png",f?.855:.965);return Sn.background=null,[g,at.spot(),nt.info.render.triangles,Ft.info().hit]},turn:r=>{tn.rotation.copy(tn.userData.r0),tn.rotation.y+=.676*r,tn.rotation.z-=.13*r},filter:r=>{Q3=r,Ft.reset()},checkLayer:r=>(ft.trace(Ct),Ft.render(r,[r,ft.info().active],[oa,to]),mt.toDataURL()),cacheMode:r=>{X3=!r,Ft.reset(),gn()},frame:Ni,refresh:_r,focus:Zc,seek:r=>{Object.assign(ue,r),_r()},route:(r,e,t)=>{let n=Af(t);for(let i in r)typeof r[i]=="number"&&(ue[i]=r[i]+(e[i]-r[i])*n);_r()},film:(r,e,t,n=960,i=-1,s=0)=>{Ft.reset(),ml(),ft.choose(-1),nt.getPixelRatio()!==1&&nt.setPixelRatio(1),mt.width!==n&&nt.setSize(n,n*2/3,!1);let o=Xn.getObjectByName(r),a=Xn.getObjectByName(e),c=o.clone(),l=u=>u.getWorldPosition(new k).add(new k(0,0,-14).applyQuaternion(u.getWorldQuaternion(new gt)));c.position.copy(l(o)).lerp(l(a),t),c.quaternion.copy(o.getWorldQuaternion(new gt)).slerp(a.getWorldQuaternion(new gt),t),c.position.add(new k(0,0,14).applyQuaternion(c.quaternion));for(let u of["left","right","top","bottom"])c[u]=di.lerp(o[u],a[u],t);return c.updateProjectionMatrix(),Vo(Ct,tn,s,Math.max(0,i)),i===-2&&(Vo(Ct,tn,0,3),tn.rotation.y+=.676*s,tn.rotation.z-=.13*s),ft.trace(Ct),Sn.background=new Ge(984349),nt.render(Sn,c),mt.toDataURL("image/jpeg",.965)},debug:(r=0,e=!1,t=!1,n=ii,i=null)=>{if(ln=!0,e&&t)throw Error("ranges");ft.debug(r,e),ft.choose(i??(t?6:-1)),nt.getPixelRatio()!==n&&nt.setPixelRatio(n),gn()},auto:()=>{ln=!1,ft.debug(0),nt.setPixelRatio(ii),gn()},repaint:gn,select:qc,open:sr,close:El,action:gv,renderCamera:(r,e=1536)=>{let t=Xn.getObjectByName(r);if(Xn.updateMatrixWorld(!0),!t?.isOrthographicCamera)throw Error(r);Ft.reset(),ml(),ft.trace(Ct),ft.choose(-1),nt.setPixelRatio(1),nt.setSize(e,e*2/3,!1),Sn.background=new Ge(984349),nt.render(Sn,t);let n=mt.toDataURL();return Sn.background=null,nt.setPixelRatio(ii),ir(),n},record:()=>(zr(),mt.toDataURL()),pick:r1,anchors:e1,state:ue,sample:(r,e)=>{On=r,Mt=e,Tt=!1,si(),Xn.updateMatrixWorld(!0);let t=at.tip.getWorldPosition(new k);return[...Ct.parent.worldToLocal(t).multiplyScalar(270).toArray(),...tn.rotation.toArray().slice(0,3)]},inspect:()=>({staged:eo,fetching:bf,localShapes:at?.local,skipped:Bm,uniformRig:at?.uniformRig,walk:Ht,welcome:bl,quality:vt,smallActor:ta,lightMode:ni,palette:en,preset:qn,change:Yn,tour:Wt,live:We.state,autoRun:nr,running:Js(),pendingFocus:ri,prep:Hm,prepareLOD:Gm,prepareSize:Wm,culled:qm,dpr:ii,queue:wl?.info(),flight:_s,reducedQuality:tr,cuff:Ct?.userData.cuff,stroke:Ct?.userData.stroke,cache:Ft?.info(),tween:ra(),lighting:ft?.info(),buffer:[mt.width,mt.height],ready:Bt,flat:Qe,lang:En,opened:Ae,mode:jn,view:Ze,lens:xt,phase:Mt,playing:Tt,stage:On,light:Gr,fairy:Wr,night:oi,steam:yr,rain:Ui,music:$m,hover:_l,calls:Ft?.info().calls,tri:Ft?.info().triangles,hand:Ct?.position.toArray(),face:tn?.rotation.toArray(),hits:Object.keys(er),names:Object.values(er).map(r=>r.name)})});var ua=W2({t:ee,icon:Ot,audible:()=>At.status().on,enter(r){if(!r){Gt=Vr=0,Kc(!1),ys(),At.external(!0);for(let e of vr.getTweensOf(ue))e.pause()}},leave(r){if(r){try{history.replaceState(null,"",location.pathname+location.search)}catch{}fv();return}Gt=Vr=0,At.external(!1),pn?.resume(performance.now());for(let e of vr.getTweensOf(ue))e.resume();ir(),vn(),W("menu").focus({preventScroll:!0})}});location.hash==="#portrait"?ua.route():fv();})();
