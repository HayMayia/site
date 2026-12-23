"use strict";(()=>{var nd=0,Sc=1,id=2;var us=1,sd=2,nr=3,Zn=0,nn=1,dt=2,ds=0,ir=1,Sn=2,wc=3,Ec=4,rd=5;var fs=100,ad=101,od=102,ld=103,cd=104,hd=200,ud=201,dd=202,fd=203,Tc=204,Ac=205,pd=206,md=207,gd=208,bd=209,xd=210,_d=211,vd=212,yd=213,Md=214,to=0,no=1,io=2,Bs=3,so=4,ro=5,ao=6,oo=7,Rc=0,Sd=1,wd=2,$n=0,Cc=1,Pc=2,Ic=3,ea=4,Lc=5,Dc=6,Nc=7,uc="attached",Ed="detached",Fc=300,wi=301,zi=302,ta=303,na=304,Xn=1e3,_n=1001,Hs=1002,lt=1003,sr=1004;var ia=1005;var Ct=1006,Ro=1007;var Qn=1008;var ln=1009,Uc=1010,Oc=1011,rr=1012,Co=1013,On=1014,sn=1015,cn=1016,Po=1017,Io=1018,ps=1020,kc=35902,Bc=35899,Hc=1021,zc=1022,wn=1023,Kn=1026,ei=1027,Lo=1028,Do=1029,Gi=1030,No=1031;var Fo=1033,sa=33776,ra=33777,aa=33778,oa=33779,Uo=35840,Oo=35841,ko=35842,Bo=35843,Ho=36196,zo=37492,Go=37496,Vo=37488,Wo=37489,la=37490,qo=37491,Xo=37808,Ko=37809,jo=37810,Yo=37811,Jo=37812,Zo=37813,$o=37814,Qo=37815,el=37816,tl=37817,nl=37818,il=37819,sl=37820,rl=37821,al=36492,ol=36494,ll=36495,cl=36283,hl=36284,ca=36285,ul=36286;var es=2300,ts=2301,Qa=2302,dc=2303,fc=2400,pc=2401,mc=2402,Td=2500;var Gc=0,ha=1,ar=2,Ad=3200;var dl=0,Rd=1,Ei="",bt="srgb",$t="srgb-linear",Dr="linear",it="srgb";var eo=7680;var Cd=519,Pd=512,Id=513,Ld=514,Vc=515,Dd=516,Nd=517,Wc=518,qc=519,Xc=35044;var Kc="300 es",vn=2e3,zs=2001;function Qf(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}var ep={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ep.Float16Array=Float16Array);function tp(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Gs(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Fd(){let r=Gs("canvas");return r.style.display="block",r}var uu={},Vs=null;function Nr(...r){let e="THREE."+r.shift();Vs?Vs("log",e,...r):console.log(e,...r)}function Ud(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Ae(...r){r=Ud(r);let e="THREE."+r.shift();if(Vs)Vs("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function Ie(...r){r=Ud(r);let e="THREE."+r.shift();if(Vs)Vs("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function yn(...r){let e=r.join(" ");e in uu||(uu[e]=!0,Ae(...r))}function Od(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var kd={[to]:to,[io]:ao,[so]:so,[Bs]:ro,[no]:no,[ao]:io,[oo]:oo,[ro]:Bs},jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],du=1234567,Ir=Math.PI/180,ns=180/Math.PI;function ti(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[r&255]+Kt[r>>8&255]+Kt[r>>16&255]+Kt[r>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function We(r,e,t){return Math.max(e,Math.min(t,r))}function jc(r,e){return(r%e+e)%e}function np(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function ip(r,e,t){return r!==e?(t-r)/(e-r):0}function Lr(r,e,t){return(1-t)*r+t*e}function sp(r,e,t,n){return Lr(r,e,1-Math.exp(-t*n))}function rp(r,e=1){return e-Math.abs(jc(r,e*2)-e)}function ap(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function op(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function lp(r,e){return r+Math.floor(Math.random()*(e-r+1))}function cp(r,e){return r+Math.random()*(e-r)}function hp(r){return r*(.5-Math.random())}function up(r){r!==void 0&&(du=r);let e=du+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function dp(r){return r*Ir}function fp(r){return r*ns}function pp(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function mp(r){return Math.pow(2,Math.ceil(Math.log2(r)))}function ua(r){return Math.pow(2,Math.floor(Math.log2(r)))}function gp(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),h=a((e+n)/2),d=s((e-n)/2),u=a((e-n)/2),f=s((n-e)/2),b=a((n-e)/2);switch(i){case"XYX":r.set(o*h,c*d,c*u,o*l);break;case"YZY":r.set(c*u,o*h,c*d,o*l);break;case"ZXZ":r.set(c*d,c*u,o*h,o*l);break;case"XZX":r.set(o*h,c*b,c*f,o*l);break;case"YXY":r.set(c*f,o*h,c*b,o*l);break;case"ZYZ":r.set(c*b,c*f,o*h,o*l);break;default:Ae("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function fl(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yc(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;let t=fl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function Jc(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;let t=fl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var Wt={DEG2RAD:Ir,RAD2DEG:ns,generateUUID:ti,clamp:We,euclideanModulo:jc,mapLinear:np,inverseLerp:ip,lerp:Lr,damp:sp,pingpong:rp,smoothstep:ap,smootherstep:op,randInt:lp,randFloat:cp,randFloatSpread:hp,seededRandom:up,degToRad:dp,radToDeg:fp,isPowerOfTwo:pp,ceilPowerOfTwo:mp,floorPowerOfTwo:ua,setQuaternionFromProperEuler:gp,normalize:Jc,denormalize:Yc},th=class th{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};th.prototype.isVector2=!0;var be=th,ct=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3],u=s[a+0],f=s[a+1],b=s[a+2],x=s[a+3];if(d!==x||c!==u||l!==f||h!==b){let g=c*u+l*f+h*b+d*x;g<0&&(u=-u,f=-f,b=-b,x=-x,g=-g);let p=1-o;if(g<.9995){let _=Math.acos(g),S=Math.sin(_);p=Math.sin(p*_)/S,o=Math.sin(o*_)/S,c=c*p+u*o,l=l*p+f*o,h=h*p+b*o,d=d*p+x*o}else{c=c*p+u*o,l=l*p+f*o,h=h*p+b*o,d=d*p+x*o;let _=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=_,l*=_,h*=_,d*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=s[a],u=s[a+1],f=s[a+2],b=s[a+3];return e[t]=o*b+h*d+c*f-l*u,e[t+1]=c*b+h*u+l*d-o*f,e[t+2]=l*b+h*f+o*u-c*d,e[t+3]=h*b-o*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),d=o(s/2),u=c(n/2),f=c(i/2),b=c(s/2);switch(a){case"XYZ":this._x=u*h*d+l*f*b,this._y=l*f*d-u*h*b,this._z=l*h*b+u*f*d,this._w=l*h*d-u*f*b;break;case"YXZ":this._x=u*h*d+l*f*b,this._y=l*f*d-u*h*b,this._z=l*h*b-u*f*d,this._w=l*h*d+u*f*b;break;case"ZXY":this._x=u*h*d-l*f*b,this._y=l*f*d+u*h*b,this._z=l*h*b+u*f*d,this._w=l*h*d-u*f*b;break;case"ZYX":this._x=u*h*d-l*f*b,this._y=l*f*d+u*h*b,this._z=l*h*b-u*f*d,this._w=l*h*d+u*f*b;break;case"YZX":this._x=u*h*d+l*f*b,this._y=l*f*d+u*h*b,this._z=l*h*b-u*f*d,this._w=l*h*d-u*f*b;break;case"XZY":this._x=u*h*d-l*f*b,this._y=l*f*d-u*h*b,this._z=l*h*b+u*f*d,this._w=l*h*d+u*f*b;break;default:Ae("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(a-i)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(s-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-s*c,this._y=i*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nh=class nh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-s*i),d=2*(s*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-s*d,this.z=i+c*d+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return kl.copy(this).projectOnVector(e),this.sub(kl)}reflect(e){return this.sub(kl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};nh.prototype.isVector3=!0;var I=nh,kl=new I,fu=new ct,ih=class ih{constructor(e,t,n,i,s,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l)}set(e,t,n,i,s,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],b=n[8],x=i[0],g=i[3],p=i[6],_=i[1],S=i[4],M=i[7],E=i[2],v=i[5],m=i[8];return s[0]=a*x+o*_+c*E,s[3]=a*g+o*S+c*v,s[6]=a*p+o*M+c*m,s[1]=l*x+h*_+d*E,s[4]=l*g+h*S+d*v,s[7]=l*p+h*M+d*m,s[2]=u*x+f*_+b*E,s[5]=u*g+f*S+b*v,s[8]=u*p+f*M+b*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*s*h+n*o*c+i*s*l-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*s,f=l*s-a*c,b=t*d+n*u+i*f;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/b;return e[0]=d*x,e[1]=(i*l-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=u*x,e[4]=(h*t-i*c)*x,e[5]=(i*s-o*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bl.makeScale(e,t)),this}rotate(e){return yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bl.makeRotation(-e)),this}translate(e,t){return yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ih.prototype.isMatrix3=!0;var Ue=ih,Bl=new Ue,pu=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mu=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bp(){let r={enabled:!0,workingColorSpace:$t,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===it&&(i.r=di(i.r),i.g=di(i.g),i.b=di(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===it&&(i.r=ks(i.r),i.g=ks(i.g),i.b=ks(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ei?Dr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[$t]:{primaries:e,whitePoint:n,transfer:Dr,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:e,whitePoint:n,transfer:it,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),r}var Ve=bp();function di(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ks(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var vs,lo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vs===void 0&&(vs=Gs("canvas")),vs.width=e.width,vs.height=e.height;let i=vs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=vs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Gs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=di(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(di(t[n]/255)*255):t[n]=di(t[n]);return{data:t,width:e.width,height:e.height}}else return Ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xp=0,Ws=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=ti(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Hl(i[a].image)):s.push(Hl(i[a]))}else s=Hl(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Hl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?lo.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Ae("Texture: Unable to serialize Texture."),{})}var _p=0,zl=new I,Ut=class r extends jn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=_n,i=_n,s=Ct,a=Qn,o=wn,c=ln,l=r.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=ti(),this.name="",this.source=new Ws(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zl).x}get height(){return this.source.getSize(zl).y}get depth(){return this.source.getSize(zl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ae(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ae(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xn:e.x=e.x-Math.floor(e.x);break;case _n:e.x=e.x<0?0:1;break;case Hs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xn:e.y=e.y-Math.floor(e.y);break;case _n:e.y=e.y<0?0:1;break;case Hs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=Fc;Ut.DEFAULT_ANISOTROPY=1;var sh=class sh{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=We(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],b=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(b-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(b+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,M=(f+1)/2,E=(p+1)/2,v=(h+u)/4,m=(d+x)/4,y=(b+g)/4;return S>M&&S>E?S<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(S),i=v/n,s=m/n):M>E?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=v/i,s=y/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=m/s,i=y/s),this.set(n,i,s,t),this}let _=Math.sqrt((g-b)*(g-b)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-b)/_,this.y=(d-x)/_,this.z=(u-h)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};sh.prototype.isVector4=!0;var tt=sh,co=class extends jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ct,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Ut({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ct,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=e,i.image.height=t,i.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ws(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vt=class extends co{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fr=class extends Ut{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=lt,this.minFilter=lt,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ho=class extends Ut{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=lt,this.minFilter=lt,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ao=class Ao{constructor(e,t,n,i,s,a,o,c,l,h,d,u,f,b,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,c,l,h,d,u,f,b,x,g)}set(e,t,n,i,s,a,o,c,l,h,d,u,f,b,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=b,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ao().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/ys.setFromMatrixColumn(e,0).length(),s=1/ys.setFromMatrixColumn(e,1).length(),a=1/ys.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=a*h,f=a*d,b=o*h,x=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+b*l,t[5]=u-x*l,t[9]=-o*c,t[2]=x-u*l,t[6]=b+f*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,f=c*d,b=l*h,x=l*d;t[0]=u+x*o,t[4]=b*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-b,t[6]=x+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,f=c*d,b=l*h,x=l*d;t[0]=u-x*o,t[4]=-a*d,t[8]=b+f*o,t[1]=f+b*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,f=a*d,b=o*h,x=o*d;t[0]=c*h,t[4]=b*l-f,t[8]=u*l+x,t[1]=c*d,t[5]=x*l+u,t[9]=f*l-b,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,f=a*l,b=o*c,x=o*l;t[0]=c*h,t[4]=x-u*d,t[8]=b*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*d+b,t[10]=u-x*d}else if(e.order==="XZY"){let u=a*c,f=a*l,b=o*c,x=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+x,t[5]=a*h,t[9]=f*d-b,t[2]=b*d-f,t[6]=o*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vp,e,yp)}lookAt(e,t,n){let i=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Pi.crossVectors(n,dn),Pi.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Pi.crossVectors(n,dn)),Pi.normalize(),va.crossVectors(dn,Pi),i[0]=Pi.x,i[4]=va.x,i[8]=dn.x,i[1]=Pi.y,i[5]=va.y,i[9]=dn.y,i[2]=Pi.z,i[6]=va.z,i[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],b=n[2],x=n[6],g=n[10],p=n[14],_=n[3],S=n[7],M=n[11],E=n[15],v=i[0],m=i[4],y=i[8],R=i[12],A=i[1],P=i[5],N=i[9],D=i[13],O=i[2],H=i[6],W=i[10],z=i[14],Z=i[3],q=i[7],$=i[11],ge=i[15];return s[0]=a*v+o*A+c*O+l*Z,s[4]=a*m+o*P+c*H+l*q,s[8]=a*y+o*N+c*W+l*$,s[12]=a*R+o*D+c*z+l*ge,s[1]=h*v+d*A+u*O+f*Z,s[5]=h*m+d*P+u*H+f*q,s[9]=h*y+d*N+u*W+f*$,s[13]=h*R+d*D+u*z+f*ge,s[2]=b*v+x*A+g*O+p*Z,s[6]=b*m+x*P+g*H+p*q,s[10]=b*y+x*N+g*W+p*$,s[14]=b*R+x*D+g*z+p*ge,s[3]=_*v+S*A+M*O+E*Z,s[7]=_*m+S*P+M*H+E*q,s[11]=_*y+S*N+M*W+E*$,s[15]=_*R+S*D+M*z+E*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],b=e[3],x=e[7],g=e[11],p=e[15],_=c*f-l*u,S=o*f-l*d,M=o*u-c*d,E=a*f-l*h,v=a*u-c*h,m=a*d-o*h;return t*(x*_-g*S+p*M)-n*(b*_-g*E+p*v)+i*(b*S-x*E+p*m)-s*(b*M-x*v+g*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(s*h-o*c)+i*(s*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],b=e[12],x=e[13],g=e[14],p=e[15],_=t*o-n*a,S=t*c-i*a,M=t*l-s*a,E=n*c-i*o,v=n*l-s*o,m=i*l-s*c,y=h*x-d*b,R=h*g-u*b,A=h*p-f*b,P=d*g-u*x,N=d*p-f*x,D=u*p-f*g,O=_*D-S*N+M*P+E*A-v*R+m*y;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/O;return e[0]=(o*D-c*N+l*P)*H,e[1]=(i*N-n*D-s*P)*H,e[2]=(x*m-g*v+p*E)*H,e[3]=(u*v-d*m-f*E)*H,e[4]=(c*A-a*D-l*R)*H,e[5]=(t*D-i*A+s*R)*H,e[6]=(g*M-b*m-p*S)*H,e[7]=(h*m-u*M+f*S)*H,e[8]=(a*N-o*A+l*y)*H,e[9]=(n*A-t*N-s*y)*H,e[10]=(b*v-x*M+p*_)*H,e[11]=(d*M-h*v-f*_)*H,e[12]=(o*R-a*P-c*y)*H,e[13]=(t*P-n*R+i*y)*H,e[14]=(x*S-b*E-g*_)*H,e[15]=(h*E-d*S+u*_)*H,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,h=a+a,d=o+o,u=s*l,f=s*h,b=s*d,x=a*h,g=a*d,p=o*d,_=c*l,S=c*h,M=c*d,E=n.x,v=n.y,m=n.z;return i[0]=(1-(x+p))*E,i[1]=(f+M)*E,i[2]=(b-S)*E,i[3]=0,i[4]=(f-M)*v,i[5]=(1-(u+p))*v,i[6]=(g+_)*v,i[7]=0,i[8]=(b+S)*m,i[9]=(g-_)*m,i[10]=(1-(u+x))*m,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=ys.set(i[0],i[1],i[2]).length(),o=ys.set(i[4],i[5],i[6]).length(),c=ys.set(i[8],i[9],i[10]).length();s<0&&(a=-a),In.copy(this);let l=1/a,h=1/o,d=1/c;return In.elements[0]*=l,In.elements[1]*=l,In.elements[2]*=l,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=d,In.elements[9]*=d,In.elements[10]*=d,t.setFromRotationMatrix(In),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,i,s,a,o=vn,c=!1){let l=this.elements,h=2*s/(t-e),d=2*s/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),b,x;if(c)b=s/(a-s),x=a*s/(a-s);else if(o===vn)b=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===zs)b=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=b,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=vn,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-i),u=-(t+e)/(t-e),f=-(n+i)/(n-i),b,x;if(c)b=1/(a-s),x=a/(a-s);else if(o===vn)b=-2/(a-s),x=-(a+s)/(a-s);else if(o===zs)b=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=b,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ao.prototype.isMatrix4=!0;var Be=Ao,ys=new I,In=new Be,vp=new I(0,0,0),yp=new I(1,1,1),Pi=new I,va=new I,dn=new I,gu=new Be,bu=new ct,Un=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(We(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-We(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(We(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bu.setFromEuler(this),this.setFromQuaternion(bu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var Ur=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mp=0,xu=new I,Ms=new ct,ai=new Be,ya=new I,xr=new I,Sp=new I,wp=new ct,_u=new I(1,0,0),vu=new I(0,1,0),yu=new I(0,0,1),Mu={type:"added"},Ep={type:"removed"},Ss={type:"childadded",child:null},Gl={type:"childremoved",child:null},Vl=!0,Wl=!0,ht=class r extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new I,t=new Un,n=new ct,i=new I(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Be},normalMatrix:{value:new Ue}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=Vl,this.matrixWorldAutoUpdate=Wl,this.matrixWorldNeedsUpdate=!1,this.layers=new Ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.premultiply(Ms),this}rotateX(e){return this.rotateOnAxis(_u,e)}rotateY(e){return this.rotateOnAxis(vu,e)}rotateZ(e){return this.rotateOnAxis(yu,e)}translateOnAxis(e,t){return xu.copy(e).applyQuaternion(this.quaternion),this.position.add(xu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_u,e)}translateY(e){return this.translateOnAxis(vu,e)}translateZ(e){return this.translateOnAxis(yu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ya.copy(e):ya.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(xr,ya,this.up):ai.lookAt(ya,xr,this.up),this.quaternion.setFromRotationMatrix(ai),i&&(ai.extractRotation(i.matrixWorld),Ms.setFromRotationMatrix(ai),this.quaternion.premultiply(Ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ie("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mu),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null):Ie("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ep),Gl.child=e,this.dispatchEvent(Gl),Gl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mu),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,e,Sp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,wp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),b=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),b.length>0&&(n.nodes=b)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wl=e}};ht.DEFAULT_UP=new I(0,1,0);var Ke=class extends ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tp={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,b=.005;l.inputState.pinching&&u>f+b?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-b&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tp)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ke;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ln={h:0,s:0,l:0},Yi={h:0,s:0,l:0};function ql(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ve.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ve.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ve.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ve.workingColorSpace){if(e=jc(e,1),t=We(t,0,1),n=We(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=ql(a,s,e+1/3),this.g=ql(a,s,e),this.b=ql(a,s,e-1/3)}return Ve.colorSpaceToWorking(this,i),this}setStyle(e,t=bt){function n(s){s!==void 0&&parseFloat(s)<1&&Ae("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ae("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ae("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let n=Bd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ae("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=di(e.r),this.g=di(e.g),this.b=di(e.b),this}copyLinearToSRGB(e){return this.r=ks(e.r),this.g=ks(e.g),this.b=ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return Ve.workingToColorSpace(jt.copy(this),e),Math.round(We(jt.r*255,0,255))*65536+Math.round(We(jt.g*255,0,255))*256+Math.round(We(jt.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ve.workingColorSpace){Ve.workingToColorSpace(jt.copy(this),t);let n=jt.r,i=jt.g,s=jt.b,a=Math.max(n,i,s),o=Math.min(n,i,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(i-s)/d+(i<s?6:0);break;case i:c=(s-n)/d+2;break;case s:c=(n-i)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ve.workingColorSpace){return Ve.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=bt){Ve.workingToColorSpace(jt.copy(this),e);let t=jt.r,n=jt.g,i=jt.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ln),this.setHSL(Ln.h+e,Ln.s+t,Ln.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ln),e.getHSL(Yi),Ln.s===0&&(Ln.h=Yi.h),Yi.s===0&&(Yi.h=Ln.h);let n=Lr(Ln.h,Yi.h,t),i=Lr(Ln.s,Yi.s,t),s=Lr(Ln.l,Yi.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new xe;xe.NAMES=Bd;var Or=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new xe(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Fi=class extends ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Dn=new I,oi=new I,Xl=new I,li=new I,ws=new I,Es=new I,Su=new I,Kl=new I,jl=new I,Yl=new I,Jl=new tt,Zl=new tt,$l=new tt,Xs=class r{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Dn.subVectors(e,t),i.cross(Dn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Dn.subVectors(i,t),oi.subVectors(n,t),Xl.subVectors(e,t);let a=Dn.dot(Dn),o=Dn.dot(oi),c=Dn.dot(Xl),l=oi.dot(oi),h=oi.dot(Xl),d=a*l-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,f=(l*c-o*h)*u,b=(a*h-o*c)*u;return s.set(1-f-b,b,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,n,i,s,a,o,c){return this.getBarycoord(e,t,n,i,li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,li.x),c.addScaledVector(a,li.y),c.addScaledVector(o,li.z),c)}static getInterpolatedAttribute(e,t,n,i,s,a){return Jl.setScalar(0),Zl.setScalar(0),$l.setScalar(0),Jl.fromBufferAttribute(e,t),Zl.fromBufferAttribute(e,n),$l.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Jl,s.x),a.addScaledVector(Zl,s.y),a.addScaledVector($l,s.z),a}static isFrontFacing(e,t,n,i){return Dn.subVectors(n,t),oi.subVectors(e,t),Dn.cross(oi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Dn.cross(oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;ws.subVectors(i,n),Es.subVectors(s,n),Kl.subVectors(e,n);let c=ws.dot(Kl),l=Es.dot(Kl);if(c<=0&&l<=0)return t.copy(n);jl.subVectors(e,i);let h=ws.dot(jl),d=Es.dot(jl);if(h>=0&&d<=h)return t.copy(i);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(ws,a);Yl.subVectors(e,s);let f=ws.dot(Yl),b=Es.dot(Yl);if(b>=0&&f<=b)return t.copy(s);let x=f*l-c*b;if(x<=0&&l>=0&&b<=0)return o=l/(l-b),t.copy(n).addScaledVector(Es,o);let g=h*b-f*d;if(g<=0&&d-h>=0&&f-b>=0)return Su.subVectors(s,i),o=(d-h)/(d-h+(f-b)),t.copy(i).addScaledVector(Su,o);let p=1/(g+x+u);return a=x*p,o=u*p,t.copy(n).addScaledVector(ws,a).addScaledVector(Es,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qt=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Nn):Nn.fromBufferAttribute(s,a),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ma.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ma.copy(n.boundingBox)),Ma.applyMatrix4(e.matrixWorld),this.union(Ma)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(_r),Sa.subVectors(this.max,_r),Ts.subVectors(e.a,_r),As.subVectors(e.b,_r),Rs.subVectors(e.c,_r),!Ql(Ap,Ts,As,Rs,Sa)))return!1;Ii.subVectors(As,Ts),Li.subVectors(Rs,As),Ji.subVectors(Ts,Rs);let t=[0,-Ii.z,Ii.y,0,-Li.z,Li.y,0,-Ji.z,Ji.y,Ii.z,0,-Ii.x,Li.z,0,-Li.x,Ji.z,0,-Ji.x,-Ii.y,Ii.x,0,-Li.y,Li.x,0,-Ji.y,Ji.x,0];return Ql(t,Ts,As,Rs,Sa)?(wa.crossVectors(Ii,Li),t=[wa.x,wa.y,wa.z],Ql(t,Ts,As,Rs,Sa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ci=[new I,new I,new I,new I,new I,new I,new I,new I],Nn=new I,Ma=new Qt,Ts=new I,As=new I,Rs=new I,Ii=new I,Li=new I,Ji=new I,_r=new I,Sa=new I,wa=new I,Zi=new I,Ap=[1,0,0,0,1,0,0,0,1];function Ql(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Zi.fromArray(r,s);let o=i.x*Math.abs(Zi.x)+i.y*Math.abs(Zi.y)+i.z*Math.abs(Zi.z),c=e.dot(Zi),l=t.dot(Zi),h=n.dot(Zi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Lt=new I,Ea=new be,Rp=0,Ft=class extends jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xc,this.updateRanges=[],this.gpuType=sn,this.version=0,this._normalizationScale=e!==void 0?fl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jc(e,this.array)}};var Ks=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var js=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var $e=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cp=new Qt,vr=new I,ec=new I,an=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Cp.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vr.subVectors(e,this.center);let t=vr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(vr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ec.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vr.copy(e.center).add(ec)),this.expandByPoint(vr.copy(e.center).sub(ec))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pp=0,xn=new Be,tc=new ht,Cs=new I,fn=new Qt,yr=new Qt,Vn=new I,Ta=new I,Aa=new I,xt=class r extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qf(e)?js:Ks)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ue().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return tc.lookAt(e),tc.updateMatrix(),this.applyMatrix4(tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $e(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&Ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];fn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ta.addVectors(this.boundingBox.min,fn.min),Aa.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Ta),this.boundingBox.expandByPoint(Aa)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new an);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];yr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ta.addVectors(fn.min,yr.min),Aa.addVectors(fn.max,yr.max),fn.expandByPoint(Ta),fn.expandByPoint(Aa)):(fn.expandByPoint(yr.min),fn.expandByPoint(yr.max))}fn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)Vn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Vn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Vn.fromBufferAttribute(o,l),c&&(Cs.fromBufferAttribute(e,l),Vn.add(Cs)),i=Math.max(i,n.distanceToSquared(Vn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ft(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new I,c[R]=new I;let h=new I,d=new I,u=new I,f=new be,b=new be,x=new be,g=new I,p=new I;function _(R,A,P){l[R]=l[A]=l[P]=1,h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,A),u.fromBufferAttribute(n,P),f.fromBufferAttribute(s,R),b.fromBufferAttribute(s,A),x.fromBufferAttribute(s,P),d.sub(h),u.sub(h),b.sub(f),x.sub(f);let N=1/(b.x*x.y-x.x*b.y);isFinite(N)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(u,-b.y).multiplyScalar(N),p.copy(u).multiplyScalar(b.x).addScaledVector(d,-x.x).multiplyScalar(N),o[R].add(g),o[A].add(g),o[P].add(g),c[R].add(p),c[A].add(p),c[P].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let R=0,A=S.length;R<A;++R){let P=S[R],N=P.start,D=P.count;for(let O=N,H=Math.min(e.count,N+D);O<H;O+=3)_(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let M=new I,E=new I,v=new I,m=new I;function y(R){v.fromBufferAttribute(i,R),m.copy(v);let A=o[R];M.copy(A),M.sub(v.multiplyScalar(v.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(m.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(m,M).normalize()),E.crossVectors(m,A);let N=E.dot(c[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,N)}for(let R=0,A=n.count;R<A;++R)l[R]&&y(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new I,s=new I,a=new I,o=new I,c=new I,l=new I,h=new I,d=new I;if(e)for(let u=0,f=e.count;u<f;u+=3){let b=e.getX(u+0),x=e.getX(u+1),g=e.getX(u+2);i.fromBufferAttribute(t,b),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),o.fromBufferAttribute(n,b),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(b,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vn.fromBufferAttribute(e,t),Vn.normalize(),e.setXYZ(t,Vn.x,Vn.y,Vn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),f=0,b=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let p=0;p<h;p++)u[b++]=l[f++]}return new Ft(u,h,d)}if(this.index===null)return Ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=e(c,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=e(u,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],d=s[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},is=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xc,this.updateRanges=[],this.version=0,this.uuid=ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=wu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=wu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function wu(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=ti()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var Zt=new I,Ui=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?fl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Nr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Nr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yc(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jc(e,this.data.array)}},nc=new I,Ip=new I,Lp=new Ue,Fn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=nc.subVectors(n,t).cross(Ip.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(nc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Lp.getNormalMatrix(e),i=this.coplanarPoint(nc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Dp=0,en=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=ti(),this.name="",this.type="Material",this.blending=ir,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tc,this.blendDst=Ac,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eo,this.stencilZFail=eo,this.stencilZPass=eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ae(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ae(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Fn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Oi=class extends en{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ps,Mr=new I,Is=new I,Ls=new I,Ds=new be,Sr=new be,Hd=new Be,Ra=new I,wr=new I,Ca=new I,Eu=new be,ic=new be,Tu=new be,ki=class extends ht{constructor(e=new Oi){if(super(),this.isSprite=!0,this.type="Sprite",Ps===void 0){Ps=new xt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new is(t,5);Ps.setIndex([0,1,2,0,2,3]),Ps.setAttribute("position",new Ui(n,3,0,!1)),Ps.setAttribute("uv",new Ui(n,2,3,!1))}this.geometry=Ps,this.material=e,this.center=new be(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ie('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Is.setFromMatrixScale(this.matrixWorld),Hd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ls.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Is.multiplyScalar(-Ls.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let a=this.center;Pa(Ra.set(-.5,-.5,0),Ls,a,Is,i,s),Pa(wr.set(.5,-.5,0),Ls,a,Is,i,s),Pa(Ca.set(.5,.5,0),Ls,a,Is,i,s),Eu.set(0,0),ic.set(1,0),Tu.set(1,1);let o=e.ray.intersectTriangle(Ra,wr,Ca,!1,Mr);if(o===null&&(Pa(wr.set(-.5,.5,0),Ls,a,Is,i,s),ic.set(0,1),o=e.ray.intersectTriangle(Ra,Ca,wr,!1,Mr),o===null))return;let c=e.ray.origin.distanceTo(Mr);c<e.near||c>e.far||t.push({distance:c,point:Mr.clone(),uv:Xs.getInterpolation(Mr,Ra,wr,Ca,Eu,ic,Tu,new be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Pa(r,e,t,n,i,s){Ds.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(Sr.x=s*Ds.x-i*Ds.y,Sr.y=i*Ds.x+s*Ds.y):Sr.copy(Ds),r.copy(e),r.x+=Sr.x,r.y+=Sr.y,r.applyMatrix4(Hd)}var hi=new I,sc=new I,Ia=new I,La=new I,ss=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){sc.copy(e).add(t).multiplyScalar(.5),Ia.copy(t).sub(e).normalize(),La.copy(this.origin).sub(sc);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Ia),o=La.dot(this.direction),c=-La.dot(Ia),l=La.lengthSq(),h=Math.abs(1-a*a),d,u,f,b;if(h>0)if(d=a*c-o,u=a*o-c,b=s*h,d>=0)if(u>=-b)if(u<=b){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-b?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-c),s),f=-d*d+u*(u+2*c)+l):u<=b?(d=0,u=Math.min(Math.max(-s,-c),s),f=u*(u+2*c)+l):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-c),s),f=-d*d+u*(u+2*c)+l);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(sc).addScaledVector(Ia,u),f}intersectSphere(e,t){if(e.radius<0)return null;hi.subVectors(e.center,this.origin);let n=hi.dot(this.direction),i=hi.dot(hi)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,n,i,s){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,b=t.x-a.x,x=t.y-a.y,g=t.z-a.z,p=n.x-a.x,_=n.y-a.y,S=n.z-a.z,M=Math.abs(c),E=Math.abs(l),v=Math.abs(h),m,y,R,A,P,N,D,O,H,W,z,Z;if(M>=E&&M>=v?(R=c,N=d,H=b,Z=p,c>=0?(m=l,y=h,A=u,P=f,D=x,O=g,W=_,z=S):(m=h,y=l,A=f,P=u,D=g,O=x,W=S,z=_)):E>=v?(R=l,N=u,H=x,Z=_,l>=0?(m=h,y=c,A=f,P=d,D=g,O=b,W=S,z=p):(m=c,y=h,A=d,P=f,D=b,O=g,W=p,z=S)):(R=h,N=f,H=g,Z=S,h>=0?(m=c,y=l,A=d,P=u,D=b,O=x,W=p,z=_):(m=l,y=c,A=u,P=d,D=x,O=b,W=_,z=p)),R===0)return null;let q=m/R,$=y/R,ge=1/R,_e=A-q*N,je=P-$*N,Y=D-q*H,fe=O-$*H,Me=W-q*Z,Ce=z-$*Z,pe=Me*fe-Ce*Y,ke=_e*Ce-je*Me,Pt=Y*je-fe*_e;if(i){if(pe<0||ke<0||Pt<0)return null}else if((pe<0||ke<0||Pt<0)&&(pe>0||ke>0||Pt>0))return null;let Le=pe+ke+Pt;if(Le===0)return null;let st=ge*(pe*N+ke*H+Pt*Z);return(Le>0?st<0:st>0)?null:this.at(st/Le,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_t=class extends en{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Au=new Be,$i=new ss,Da=new an,Ru=new I,Na=new I,Fa=new I,Ua=new I,Cu=new I,Pu=new I,Iu=new I,Oa=new be,ka=new be,Ba=new be,rc=new tt,Ha=new tt,Lu=new I,za=new I,ye=class extends ht{constructor(e=new xt,t=new _t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],a=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(a&&c){Ha.setScalar(0);for(let l=0,h=a.length;l<h;l++){let d=c[l];d!==0&&(rc.fromBufferAttribute(a[l],t),o?Ha.addScaledVector(rc,d):Ha.addScaledVector(rc.sub(n),d))}n.add(Ha)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(s),$i.copy(e.ray).recast(e.near),!(Da.containsPoint($i.origin)===!1&&($i.intersectSphere(Da,Ru)===null||$i.origin.distanceToSquared(Ru)>(e.far-e.near)**2))&&(Au.copy(s).invert(),$i.copy(e.ray).applyMatrix4(Au),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$i)))}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let b=0,x=u.length;b<x;b++){let g=u[b],p=a[g.materialIndex],_=Math.max(g.start,f.start),S=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let M=_,E=S;M<E;M+=3){let v=o.getX(M),m=o.getX(M+1),y=o.getX(M+2);i=Ga(this,p,e,n,l,h,d,v,m,y),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let b=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=b,p=x;g<p;g+=3){let _=o.getX(g),S=o.getX(g+1),M=o.getX(g+2);i=Ga(this,a,e,n,l,h,d,_,S,M),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let b=0,x=u.length;b<x;b++){let g=u[b],p=a[g.materialIndex],_=Math.max(g.start,f.start),S=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let M=_,E=S;M<E;M+=3){let v=M,m=M+1,y=M+2;i=Ga(this,p,e,n,l,h,d,v,m,y),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let b=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=b,p=x;g<p;g+=3){let _=g,S=g+1,M=g+2;i=Ga(this,a,e,n,l,h,d,_,S,M),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function Np(r,e,t,n,i,s,a,o){let c;if(e.side===nn?c=n.intersectTriangle(a,s,i,!0,o):c=n.intersectTriangle(i,s,a,e.side===Zn,o),c===null)return null;za.copy(o),za.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(za);return l<t.near||l>t.far?null:{distance:l,point:za.clone(),object:r}}function Ga(r,e,t,n,i,s,a,o,c,l){r.getVertexAttribute("position",o,Na),r.getVertexAttribute("position",c,Fa),r.getVertexAttribute("position",l,Ua);let h=Np(r,e,t,n,Na,Fa,Ua,Lu);if(h){let d=new I;Xs.getBarycoord(Lu,Na,Fa,Ua,d),i&&(r.getVertexAttribute("uv",o,Oa),r.getVertexAttribute("uv",c,ka),r.getVertexAttribute("uv",l,Ba),h.uv=new be().addScaledVector(Oa,d.x).addScaledVector(ka,d.y).addScaledVector(Ba,d.z)),s&&(r.getVertexAttribute("uv1",o,Oa),r.getVertexAttribute("uv1",c,ka),r.getVertexAttribute("uv1",l,Ba),h.uv1=new be().addScaledVector(Oa,d.x).addScaledVector(ka,d.y).addScaledVector(Ba,d.z)),a&&(r.getVertexAttribute("normal",o,Cu),r.getVertexAttribute("normal",c,Pu),r.getVertexAttribute("normal",l,Iu),h.normal=new I().addScaledVector(Cu,d.x).addScaledVector(Pu,d.y).addScaledVector(Iu,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new I,materialIndex:0};Xs.getNormal(Na,Fa,Ua,u.normal),h.face=u,h.barycoord=d}return h}var Er=new tt,Du=new tt,Nu=new tt,Fu=new tt,Tr=new tt,Va=new I,ac=new an,Uu=new Be,oc=new ss,kr=class extends ye{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=uc,this.bindMatrix=new Be,this.bindMatrixInverse=new Be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Qt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Va),this.boundingBox.expandByPoint(Va)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new an),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Va),this.boundingSphere.expandByPoint(Va)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ac.copy(this.boundingSphere),ac.applyMatrix4(i),e.ray.intersectsSphere(ac)!==!1&&(Uu.copy(i).invert(),oc.copy(e.ray).applyMatrix4(Uu),!(this.boundingBox!==null&&oc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,oc)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Tr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Tr),n.x=Tr.x,n.y=Tr.y,n.z=Tr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new tt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===uc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ed?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ae("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Du.fromBufferAttribute(i.attributes.skinIndex,e),Nu.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Er.copy(t),t.set(0,0,0,0)):(Er.set(t.x,t.y,t.z,1),t.set(0,0,0)),Er.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=Nu.getComponent(s);if(a!==0){let o=Du.getComponent(s);Fu.copy(Er).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Fu,a)}}return t.isVector4&&(t.w=Er.w),t.applyMatrix4(this.bindMatrixInverse)}},Ys=class extends ht{constructor(){super(),this.isBone=!0,this.type="Bone"}},Js=class extends Ut{constructor(e=null,t=1,n=1,i,s,a,o,c,l=lt,h=lt,d,u){super(null,a,o,c,l,h,i,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ou=new Be,Fp=new Be,Br=class r{constructor(e=[],t=[]){this.uuid=ti(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ae("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Be;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:Fp;Ou.multiplyMatrices(o,t[s]),Ou.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Js(t,e,e,wn,sn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(Ae("Skeleton: No bone found with UUID:",s),a=new Ys),this.bones.push(a),this.boneInverses.push(new Be().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},fi=class extends Ft{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ns=new Be,ku=new Be,Wa=[],Bu=new Qt,Up=new Be,Ar=new ye,Rr=new an,pi=class extends ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Up)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ns),Bu.copy(e.boundingBox).applyMatrix4(Ns),this.boundingBox.union(Bu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new an),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ns),Rr.copy(e.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(Rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ar.geometry=this.geometry,Ar.material=this.material,Ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rr.copy(this.boundingSphere),Rr.applyMatrix4(n),e.ray.intersectsSphere(Rr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Ns),ku.multiplyMatrices(n,Ns),Ar.matrixWorld=ku,Ar.raycast(e,Wa);for(let a=0,o=Wa.length;a<o;a++){let c=Wa[a];c.instanceId=s,c.object=this,t.push(c)}Wa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new fi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Js(new Float32Array(i*this.count),i,this.count,Lo,sn));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;return s[c]=o,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Qi=new an,Op=new be(.5,.5),qa=new I,Bi=class{constructor(e=new Fn,t=new Fn,n=new Fn,i=new Fn,s=new Fn,a=new Fn){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vn,n=!1){let i=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],d=s[5],u=s[6],f=s[7],b=s[8],x=s[9],g=s[10],p=s[11],_=s[12],S=s[13],M=s[14],E=s[15];if(i[0].setComponents(l-a,f-h,p-b,E-_).normalize(),i[1].setComponents(l+a,f+h,p+b,E+_).normalize(),i[2].setComponents(l+o,f+d,p+x,E+S).normalize(),i[3].setComponents(l-o,f-d,p-x,E-S).normalize(),n)i[4].setComponents(c,u,g,M).normalize(),i[5].setComponents(l-c,f-u,p-g,E-M).normalize();else if(i[4].setComponents(l-c,f-u,p-g,E-M).normalize(),t===vn)i[5].setComponents(l+c,f+u,p+g,E+M).normalize();else if(t===zs)i[5].setComponents(c,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(e){Qi.center.set(0,0,0);let t=Op.distanceTo(e.center);return Qi.radius=.7071067811865476+t,Qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(qa.x=i.normal.x>0?e.max.x:e.min.x,qa.y=i.normal.y>0?e.max.y:e.min.y,qa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(qa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hu=new Be,uo=class r{constructor(){this.coordinateSystem=vn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];Hu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new Bi),n[i].setFromProjectionMatrix(Hu,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Bi),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new r().copy(this)}};var Zs=class extends en{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fo=new I,po=new I,zu=new Be,Cr=new ss,Xa=new an,lc=new I,Gu=new I,rs=class extends ht{constructor(e=new xt,t=new Zs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)fo.fromBufferAttribute(t,i-1),po.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=fo.distanceTo(po);e.setAttribute("lineDistance",new $e(n,1))}else Ae("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(i),Xa.radius+=s,e.ray.intersectsSphere(Xa)===!1)return;zu.copy(i).invert(),Cr.copy(e.ray).applyMatrix4(zu);let o=s/i.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),b=Math.min(h.count,a.start+a.count);for(let x=f,g=b-1;x<g;x+=l){let p=h.getX(x),_=h.getX(x+1),S=Ka(this,e,Cr,c,p,_,x);S&&t.push(S)}if(this.isLineLoop){let x=h.getX(b-1),g=h.getX(f),p=Ka(this,e,Cr,c,x,g,b-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),b=Math.min(u.count,a.start+a.count);for(let x=f,g=b-1;x<g;x+=l){let p=Ka(this,e,Cr,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Ka(this,e,Cr,c,b-1,f,b-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Ka(r,e,t,n,i,s,a){let o=r.geometry.attributes.position;if(fo.fromBufferAttribute(o,i),po.fromBufferAttribute(o,s),t.distanceSqToSegment(fo,po,lc,Gu)>n)return;lc.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(lc);if(!(l<e.near||l>e.far))return{distance:l,point:Gu.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var Vu=new I,Wu=new I,Hr=class extends rs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Vu.fromBufferAttribute(t,i),Wu.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Vu.distanceTo(Wu);e.setAttribute("lineDistance",new $e(n,1))}else Ae("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},zr=class extends rs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},$s=class extends en{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qu=new Be,gc=new ss,ja=new an,Ya=new I,as=class extends ht{constructor(e=new xt,t=new $s){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(i),ja.radius+=s,e.ray.intersectsSphere(ja)===!1)return;qu.copy(i).invert(),gc.copy(e.ray).applyMatrix4(qu);let o=s/i.getMaxScaleOnAxis(),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let b=u,x=f;b<x;b++){let g=l.getX(b);Ya.fromBufferAttribute(d,g),Xu(Ya,g,c,i,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let b=u,x=f;b<x;b++)Ya.fromBufferAttribute(d,b),Xu(Ya,b,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Xu(r,e,t,n,i,s,a){let o=gc.distanceSqToPoint(r);if(o<t){let c=new I;gc.closestPointToPoint(r,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Gr=class extends Ut{constructor(e=[],t=wi,n,i,s,a,o,c,l,h){super(e,t,n,i,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},os=class extends Ut{constructor(e,t,n,i,s,a,o,c,l){super(e,t,n,i,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var mi=class extends Ut{constructor(e,t,n=On,i,s,a,o=lt,c=lt,l,h=Kn,d=1){if(h!==Kn&&h!==ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,i,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ws(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Vr=class extends mi{constructor(e,t=On,n=wi,i,s,a=lt,o=lt,c,l=Kn){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,i,s,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Wr=class extends Ut{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Mn=class r extends xt{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,f=0;b("z","y","x",-1,-1,n,t,e,a,s,0),b("z","y","x",1,-1,n,t,-e,a,s,1),b("x","z","y",1,1,e,n,t,i,a,2),b("x","z","y",1,-1,e,n,-t,i,a,3),b("x","y","z",1,-1,e,t,n,i,s,4),b("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(d,2));function b(x,g,p,_,S,M,E,v,m,y,R){let A=M/m,P=E/y,N=M/2,D=E/2,O=v/2,H=m+1,W=y+1,z=0,Z=0,q=new I;for(let $=0;$<W;$++){let ge=$*P-D;for(let _e=0;_e<H;_e++){let je=_e*A-N;q[x]=je*_,q[g]=ge*S,q[p]=O,l.push(q.x,q.y,q.z),q[x]=0,q[g]=0,q[p]=v>0?1:-1,h.push(q.x,q.y,q.z),d.push(_e/m),d.push(1-$/y),z+=1}}for(let $=0;$<y;$++)for(let ge=0;ge<m;ge++){let _e=u+ge+H*$,je=u+ge+H*($+1),Y=u+(ge+1)+H*($+1),fe=u+(ge+1)+H*$;c.push(_e,je,fe),c.push(je,Y,fe),Z+=6}o.addGroup(f,Z,R),f+=Z,u+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var vt=class r extends xt{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let h=[],d=[],u=[],f=[],b=0,x=[],g=n/2,p=0;_(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new $e(d,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(f,2));function _(){let M=new I,E=new I,v=0,m=(t-e)/n;for(let y=0;y<=s;y++){let R=[],A=y/s,P=A*(t-e)+e;for(let N=0;N<=i;N++){let D=N/i,O=D*c+o,H=Math.sin(O),W=Math.cos(O);E.x=P*H,E.y=-A*n+g,E.z=P*W,d.push(E.x,E.y,E.z),M.set(H,m,W).normalize(),u.push(M.x,M.y,M.z),f.push(D,1-A),R.push(b++)}x.push(R)}for(let y=0;y<i;y++)for(let R=0;R<s;R++){let A=x[R][y],P=x[R+1][y],N=x[R+1][y+1],D=x[R][y+1];(e>0||R!==0)&&(h.push(A,P,D),v+=3),(t>0||R!==s-1)&&(h.push(P,N,D),v+=3)}l.addGroup(p,v,0),p+=v}function S(M){let E=b,v=new be,m=new I,y=0,R=M===!0?e:t,A=M===!0?1:-1;for(let N=1;N<=i;N++)d.push(0,g*A,0),u.push(0,A,0),f.push(.5,.5),b++;let P=b;for(let N=0;N<=i;N++){let O=N/i*c+o,H=Math.cos(O),W=Math.sin(O);m.x=R*W,m.y=g*A,m.z=R*H,d.push(m.x,m.y,m.z),u.push(0,A,0),v.x=H*.5+.5,v.y=W*.5*A+.5,f.push(v.x,v.y),b++}for(let N=0;N<i;N++){let D=E+N,O=P+N;M===!0?h.push(O,O+1,D):h.push(O+1,O,D),y+=3}l.addGroup(p,y,M===!0?1:2),p+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var mo=class r extends xt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];o(i),l(n),h(),this.setAttribute("position",new $e(s,3)),this.setAttribute("normal",new $e(s.slice(),3)),this.setAttribute("uv",new $e(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let S=new I,M=new I,E=new I;for(let v=0;v<t.length;v+=3)f(t[v+0],S),f(t[v+1],M),f(t[v+2],E),c(S,M,E,_)}function c(_,S,M,E){let v=E+1,m=[];for(let y=0;y<=v;y++){m[y]=[];let R=_.clone().lerp(M,y/v),A=S.clone().lerp(M,y/v),P=v-y;for(let N=0;N<=P;N++)N===0&&y===v?m[y][N]=R:m[y][N]=R.clone().lerp(A,N/P)}for(let y=0;y<v;y++)for(let R=0;R<2*(v-y)-1;R++){let A=Math.floor(R/2);R%2===0?(u(m[y][A+1]),u(m[y+1][A]),u(m[y][A])):(u(m[y][A+1]),u(m[y+1][A+1]),u(m[y+1][A]))}}function l(_){let S=new I;for(let M=0;M<s.length;M+=3)S.x=s[M+0],S.y=s[M+1],S.z=s[M+2],S.normalize().multiplyScalar(_),s[M+0]=S.x,s[M+1]=S.y,s[M+2]=S.z}function h(){let _=new I;for(let S=0;S<s.length;S+=3){_.x=s[S+0],_.y=s[S+1],_.z=s[S+2];let M=g(_)/2/Math.PI+.5,E=p(_)/Math.PI+.5;a.push(M,1-E)}b(),d()}function d(){for(let _=0;_<a.length;_+=6){let S=a[_+0],M=a[_+2],E=a[_+4],v=Math.max(S,M,E),m=Math.min(S,M,E);v>.9&&m<.1&&(S<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function u(_){s.push(_.x,_.y,_.z)}function f(_,S){let M=_*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function b(){let _=new I,S=new I,M=new I,E=new I,v=new be,m=new be,y=new be;for(let R=0,A=0;R<s.length;R+=9,A+=6){_.set(s[R+0],s[R+1],s[R+2]),S.set(s[R+3],s[R+4],s[R+5]),M.set(s[R+6],s[R+7],s[R+8]),v.set(a[A+0],a[A+1]),m.set(a[A+2],a[A+3]),y.set(a[A+4],a[A+5]),E.copy(_).add(S).add(M).divideScalar(3);let P=g(E);x(v,A+0,_,P),x(m,A+2,S,P),x(y,A+4,M,P)}}function x(_,S,M,E){E<0&&_.x===1&&(a[S]=_.x-1),M.x===0&&M.z===0&&(a[S]=E/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.detail)}},qr=class r extends mo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}};var Xr=class r extends xt{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=We(i,0,Math.PI*2);let s=[],a=[],o=[],c=[],l=[],h=1/t,d=new I,u=new be,f=new I,b=new I,x=new I,g=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-g,f.z=p*0,b.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(b)}for(let _=0;_<=t;_++){let S=n+_*h*i,M=Math.sin(S),E=Math.cos(S);for(let v=0;v<=e.length-1;v++){d.x=e[v].x*M,d.y=e[v].y,d.z=e[v].x*E,a.push(d.x,d.y,d.z),u.x=_/t,u.y=v/(e.length-1),o.push(u.x,u.y);let m=c[3*v+0]*M,y=c[3*v+1],R=c[3*v+0]*E;l.push(m,y,R)}}for(let _=0;_<t;_++)for(let S=0;S<e.length-1;S++){let M=S+_*e.length,E=M,v=M+e.length,m=M+e.length+1,y=M+1;s.push(E,v,y),s.push(m,y,v)}this.setIndex(s),this.setAttribute("position",new $e(a,3)),this.setAttribute("uv",new $e(o,2)),this.setAttribute("normal",new $e(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}};var yt=class r extends xt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,d=e/o,u=t/c,f=[],b=[],x=[],g=[];for(let p=0;p<h;p++){let _=p*u-a;for(let S=0;S<l;S++){let M=S*d-s;b.push(M,-_,0),x.push(0,0,1),g.push(S/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<o;_++){let S=_+l*p,M=_+l*(p+1),E=_+1+l*(p+1),v=_+1+l*p;f.push(S,M,v),f.push(M,E,v)}this.setIndex(f),this.setAttribute("position",new $e(b,3)),this.setAttribute("normal",new $e(x,3)),this.setAttribute("uv",new $e(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var gi=class r extends xt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new I,u=new I,f=[],b=[],x=[],g=[];for(let p=0;p<=n;p++){let _=[],S=p/n,M=a+S*o,E=e*Math.cos(M),v=Math.sqrt(e*e-E*E),m=0;p===0&&a===0?m=.5/t:p===n&&c===Math.PI&&(m=-.5/t);for(let y=0;y<=t;y++){let R=y/t,A=i+R*s;d.x=-v*Math.cos(A),d.y=E,d.z=v*Math.sin(A),b.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(R+m,1-S),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let S=h[p][_+1],M=h[p][_],E=h[p+1][_],v=h[p+1][_+1];(p!==0||a>0)&&f.push(S,M,v),(p!==n-1||c<Math.PI)&&f.push(M,E,v)}this.setIndex(f),this.setAttribute("position",new $e(b,3)),this.setAttribute("normal",new $e(x,3)),this.setAttribute("uv",new $e(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Kr=class r extends xt{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let c=[],l=[],h=[],d=[],u=new I,f=new I,b=new I;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let p=0;p<=i;p++){let _=p/i*s;f.x=(e+t*Math.cos(g))*Math.cos(_),f.y=(e+t*Math.cos(g))*Math.sin(_),f.z=t*Math.sin(g),l.push(f.x,f.y,f.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),b.subVectors(f,u).normalize(),h.push(b.x,b.y,b.z),d.push(p/i),d.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=i;g++){let p=(i+1)*x+g-1,_=(i+1)*(x-1)+g-1,S=(i+1)*(x-1)+g,M=(i+1)*x+g;c.push(p,_,M),c.push(_,S,M)}this.setIndex(c),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ms(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];if(Ku(i))i.isRenderTargetTexture?(Ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Ku(i[0])){let s=[];for(let a=0,o=i.length;a<o;a++)s[a]=i[a].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Yt(r){let e={};for(let t=0;t<r.length;t++){let n=ms(r[t]);for(let i in n)e[i]=n[i]}return e}function Ku(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function kp(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Zc(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ve.workingColorSpace}var zd={clone:ms,merge:Yt},Bp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ht=class extends en{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bp,this.fragmentShader=Hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ms(e.uniforms),this.uniformsGroups=kp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new xe().setHex(i.value);break;case"v2":this.uniforms[n].value=new be().fromArray(i.value);break;case"v3":this.uniforms[n].value=new I().fromArray(i.value);break;case"v4":this.uniforms[n].value=new tt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ue().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Be().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},go=class extends Ht{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qe=class extends en{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dl,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},tn=class extends Qe{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return We(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return yn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){yn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var bo=class extends en{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xo=class extends en{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ni(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Pr(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function zp(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function ju(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let c=0;c!==e;++c)i[a++]=r[o+c]}return i}function Gp(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}var Yn=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_o=class extends Yn{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fc,endingEnd:fc}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case pc:s=e,o=2*t-n;break;case mc:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case pc:a=e,c=2*n-t;break;case mc:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,b=(n-t)/(i-t),x=b*b,g=x*b,p=-u*g+2*u*x-u*b,_=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*b+1,S=(-1-f)*g+(1.5+f)*x+.5*b,M=f*g-f*x;for(let E=0;E!==o;++E)s[E]=p*a[h+E]+_*a[l+E]+S*a[c+E]+M*a[d+E];return s}},vo=class extends Yn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==o;++u)s[u]=a[l+u]*d+a[c+u]*h;return s}},yo=class extends Yn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Mo=class extends Yn{interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let b=(n-t)/(i-t),x=1-b;for(let g=0;g!==o;++g)s[g]=a[l+g]*x+a[c+g]*b;return s}let u=o*2,f=e-1;for(let b=0;b!==o;++b){let x=a[l+b],g=a[c+b],p=f*u+b*2,_=d[p],S=d[p+1],M=e*u+b*2,E=h[M],v=h[M+1],m=Wp(n,t,_,E,i);s[b]=Gd(m,x,S,v,g)}return s}};function Gd(r,e,t,n,i){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*n+r*r*r*i}function Vp(r,e,t,n,i){let s=1-r;return 3*s*s*(t-e)+6*s*r*(n-t)+3*r*r*(i-n)}function Wp(r,e,t,n,i){let s=(r-e)/(i-e);for(let a=0;a<8;a++){let o=Gd(s,e,t,n,i)-r;if(Math.abs(o)<1e-10)break;let c=Vp(s,e,t,n,i);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-o/c))}return s}var on=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ni(t,this.TimeBufferType),this.values=Ni(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ni(e.times,Array),values:Ni(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Pr(e.settings)&&(n.settings={inTangents:Ni(e.settings.inTangents,Array),outTangents:Ni(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Mo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case es:t=this.InterpolantFactoryMethodDiscrete;break;case ts:t=this.InterpolantFactoryMethodLinear;break;case Qa:t=this.InterpolantFactoryMethodSmooth;break;case dc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ae("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return es;case this.InterpolantFactoryMethodLinear:return ts;case this.InterpolantFactoryMethodSmooth:return Qa;case this.InterpolantFactoryMethodBezier:return dc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Pr(this.settings)&&(Yu(this.settings.inTangents,e),Yu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Pr(this.settings)&&(Ju(this.settings.inTangents,e),Ju(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ie("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(Ie("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Ie("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Ie("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&tp(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){Ie("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Qa,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{let d=o*n,u=d-n,f=d+n;for(let b=0;b!==n;++b){let x=t[d+b];if(x!==t[u+b]||x!==t[f+b]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Pr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Yu(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]+=e}function Ju(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]*=e}on.prototype.ValueTypeName="";on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=ts;var bi=class extends on{constructor(e,t,n){super(e,t,n)}};bi.prototype.ValueTypeName="bool";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=es;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var jr=class extends on{constructor(e,t,n,i){super(e,t,n,i)}};jr.prototype.ValueTypeName="color";var xi=class extends on{constructor(e,t,n,i){super(e,t,n,i)}};xi.prototype.ValueTypeName="number";var So=class extends Yn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),l=e*o;for(let h=l+o;l!==h;l+=4)ct.slerpFlat(s,0,a,l-o,a,l,c);return s}},_i=class extends on{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new So(this.times,this.values,this.getValueSize(),e)}};_i.prototype.ValueTypeName="quaternion";_i.prototype.InterpolantFactoryMethodSmooth=void 0;var vi=class extends on{constructor(e,t,n){super(e,t,n)}};vi.prototype.ValueTypeName="string";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=es;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends on{constructor(e,t,n,i){super(e,t,n,i)}};Hi.prototype.ValueTypeName="vector";var Yr=class{constructor(e="",t=-1,n=[],i=Td){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ti(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Xp(n[a]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(on.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,a=[];for(let o=0;o<s;o++){let c=[],l=[];c.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);let h=zp(c);c=ju(c,1,h),l=ju(l,1,h),!i&&c[0]===0&&(c.push(s),l.push(l[0])),a.push(new xi(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(s);if(h&&h.length>1){let d=h[1],u=i[d];u||(i[d]=u=[]),u.push(l)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function qp(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return xi;case"vector":case"vector2":case"vector3":case"vector4":return Hi;case"color":return jr;case"quaternion":return _i;case"bool":case"boolean":return bi;case"string":return vi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Xp(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=qp(r.type);if(r.times===void 0){let n=[],i=[];Gp(r.keys,n,i,"value"),r.times=n,r.values=i}let t;return e.parse!==void 0?t=e.parse(r):t=new e(r.name,r.times,r.values,r.interpolation),Pr(r.settings)&&(t.settings={inTangents:Ni(r.settings.inTangents,Float32Array),outTangents:Ni(r.settings.outTangents,Float32Array)}),t}var qn={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(Zu(r)||(this.files[r]=e))},get:function(r){if(this.enabled!==!1&&!Zu(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function Zu(r){try{let e=r.slice(r.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var wo=class{constructor(e,t,n){let i=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],b=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return b}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vd=new wo,Jn=class{constructor(e){this.manager=e!==void 0?e:Vd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Jn.DEFAULT_MATERIAL_NAME="__DEFAULT";var ui={},bc=class extends Error{constructor(e,t){super(e),this.response=t}},Qs=class extends Jn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=qn.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(ui[e]!==void 0){ui[e].push({onLoad:t,onProgress:n,onError:i});return}ui[e]=[],ui[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ae("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=ui[e],d=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,b=f!==0,x=0,g=new ReadableStream({start(p){_();function _(){d.read().then(({done:S,value:M})=>{if(S)p.close();else{x+=M.byteLength;let E=new ProgressEvent("progress",{lengthComputable:b,loaded:x,total:f});for(let v=0,m=h.length;v<m;v++){let y=h[v];y.onProgress&&y.onProgress(E)}p.enqueue(M),_()}},S=>{p.error(S)})}}});return new Response(g)}else throw new bc(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(b=>f.decode(b))}}}).then(l=>{qn.add(`file:${e}`,l);let h=ui[e];delete ui[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=ui[e];if(h===void 0)throw this.manager.itemError(e),l;delete ui[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Fs=new WeakMap,Eo=class extends Jn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=qn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let d=Fs.get(a);d===void 0&&(d=[],Fs.set(a,d)),d.push({onLoad:t,onError:i})}return a}let o=Gs("img");function c(){h(),t&&t(this);let d=Fs.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Fs.delete(this),s.manager.itemEnd(e)}function l(d){h(),i&&i(d),qn.remove(`image:${e}`);let u=Fs.get(this)||[];for(let f=0;f<u.length;f++){let b=u[f];b.onError&&b.onError(d)}Fs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),qn.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var ls=class extends Jn{constructor(e){super(e)}load(e,t,n,i){let s=new Ut,a=new Eo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},cs=class extends ht{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Jr=class extends cs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},cc=new Be,$u=new I,Qu=new I,er=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bi,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;$u.setFromMatrixPosition(e.matrixWorld),t.position.copy($u),Qu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){cc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(cc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=i?i.z/s.x:1,o=i?i.w/s.y:1,c=i?i.x/s.x:0,l=i?i.y/s.y:0;e.coordinateSystem===zs||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(cc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ja=new I,Za=new ct,Wn=new I,Zr=class extends ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ja,Za,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,Za,Wn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ja,Za,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,Za,Wn.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Di=new I,ed=new be,td=new be,Et=class extends Zr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ns*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ir*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ns*2*Math.atan(Math.tan(Ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,t){return this.getViewBounds(e,ed,td),t.subVectors(td,ed)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ir*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xc=class extends er{constructor(){super(new Et(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ns*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},hs=class extends cs{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new xc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},_c=class extends er{constructor(){super(new Et(90,1,.5,500)),this.isPointLightShadow=!0}},yi=class extends cs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new _c}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Mi=class extends Zr{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vc=class extends er{constructor(){super(new Mi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$r=class extends cs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.shadow=new vc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Si=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var hc=new WeakMap,Qr=class extends Jn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ae("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ae("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=qn.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(l=>{hc.has(a)===!0?(i&&i(hc.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(l),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(l){return qn.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){i&&i(l),hc.set(c,l),qn.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});qn.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Us=-90,Os=1,tr=class extends ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Et(Us,Os,e,t);i.layers=this.layers,this.add(i);let s=new Et(Us,Os,e,t);s.layers=this.layers,this.add(s);let a=new Et(Us,Os,e,t);a.layers=this.layers,this.add(a);let o=new Et(Us,Os,e,t);o.layers=this.layers,this.add(o);let c=new Et(Us,Os,e,t);c.layers=this.layers,this.add(c);let l=new Et(Us,Os,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===vn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=b,n.texture.needsPMREMUpdate=!0}},To=class extends Et{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var $c="\\[\\]\\.:\\/",Kp=new RegExp("["+$c+"]","g"),Qc="[^"+$c+"]",jp="[^"+$c.replace("\\.","")+"]",Yp=/((?:WC+[\/:])*)/.source.replace("WC",Qc),Jp=/(WCOD+)?/.source.replace("WCOD",jp),Zp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qc),$p=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qc),Qp=new RegExp("^"+Yp+Jp+Zp+$p+"$"),em=["material","materials","bones","map"],$a=["__proto__","constructor","prototype"],yc=class{constructor(e,t,n){let i=n||at.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},at=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Kp,"")}static parseTrackName(e){let t=Qp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);em.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ae("PropertyBinding: No target node found for track: "+this.path+".");return}if($a.includes(n)||$a.includes(t.objectIndex)||$a.includes(i)||$a.includes(s)){Ie("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;Ie("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){Ie("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};at.Composite=yc;at.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};at.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};at.prototype.GetterByBindingType=[at.prototype._getValue_direct,at.prototype._getValue_array,at.prototype._getValue_arrayElement,at.prototype._getValue_toArray];at.prototype.SetterByBindingTypeAndVersioning=[[at.prototype._setValue_direct,at.prototype._setValue_direct_setNeedsUpdate,at.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[at.prototype._setValue_array,at.prototype._setValue_array_setNeedsUpdate,at.prototype._setValue_array_setMatrixWorldNeedsUpdate],[at.prototype._setValue_arrayElement,at.prototype._setValue_arrayElement_setNeedsUpdate,at.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[at.prototype._setValue_fromArray,at.prototype._setValue_fromArray_setNeedsUpdate,at.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var o_=new Float32Array(1);var rh=class rh{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}};rh.prototype.isMatrix2=!0;var Mc=rh;function eh(r,e,t,n){let i=tm(n);switch(t){case Hc:return r*e;case Lo:return r*e/i.components*i.byteLength;case Do:return r*e/i.components*i.byteLength;case Gi:return r*e*2/i.components*i.byteLength;case No:return r*e*2/i.components*i.byteLength;case zc:return r*e*3/i.components*i.byteLength;case wn:return r*e*4/i.components*i.byteLength;case Fo:return r*e*4/i.components*i.byteLength;case sa:case ra:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case aa:case oa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Oo:case Bo:return Math.max(r,16)*Math.max(e,8)/4;case Uo:case ko:return Math.max(r,8)*Math.max(e,8)/2;case Ho:case zo:case Vo:case Wo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Go:case la:case qo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Xo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case jo:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Jo:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Zo:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case $o:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Qo:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case el:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case tl:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case nl:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case il:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case sl:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case rl:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case al:case ol:case ll:return Math.ceil(r/4)*Math.ceil(e/4)*16;case cl:case hl:return Math.ceil(r/4)*Math.ceil(e/4)*8;case ca:case ul:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tm(r){switch(r){case ln:case Uc:return{byteLength:1,components:1};case rr:case Oc:case cn:return{byteLength:2,components:1};case Po:case Io:return{byteLength:2,components:4};case On:case Co:case sn:return{byteLength:4,components:1};case kc:case Bc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function df(){let r=null,e=!1,t=null,n=null;function i(s,a){n=r.requestAnimationFrame(i),t(s,a)}return{start:function(){e!==!0&&t!==null&&r!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function im(r){let e=new WeakMap;function t(c,l){let h=c.array,d=c.usage,u=h.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,h,d),c.onUploadCallback();let b;if(h instanceof Float32Array)b=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)b=r.HALF_FLOAT;else if(h instanceof Uint16Array)b=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)b=r.SHORT;else if(h instanceof Uint32Array)b=r.UNSIGNED_INT;else if(h instanceof Int32Array)b=r.INT;else if(h instanceof Int8Array)b=r.BYTE;else if(h instanceof Uint8Array)b=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)b=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:b,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let d=l.array,u=l.updateRanges;if(r.bindBuffer(h,c),u.length===0)r.bufferSubData(h,0,d);else{u.sort(i);let f=0;for(let b=1;b<u.length;b++){let x=u[f],g=u[b];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,u[f]=g)}u.length=f+1;for(let b=0,x=u.length;b<x;b++){let g=u[b];r.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(c,l){return c.start-l.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(r.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:s,remove:a,update:o}}var sm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rm=`#ifdef USE_ALPHAHASH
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
#endif`,am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,om=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,um=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dm=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,fm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bm=`#ifdef USE_IRIDESCENCE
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
#endif`,xm=`#ifdef USE_BUMPMAP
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
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Am=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Rm=`vec3 transformedNormal = objectNormal;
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
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Im=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Hm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,qm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Ym=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Jm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,eg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,tg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,ng=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ig=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,sg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ug=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fg=`#if defined( USE_POINTS_UV )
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
#endif`,pg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_g=`#ifdef USE_MORPHTARGETS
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
#endif`,vg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Mg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Eg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Tg=`#ifdef USE_NORMALMAP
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
#endif`,Ag=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ig=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Dg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ug=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Og=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Hg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,zg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Gg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Vg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wg=`#ifdef USE_SKINNING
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
#endif`,qg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xg=`#ifdef USE_SKINNING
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
#endif`,Kg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zg=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,$g=`#ifdef USE_TRANSMISSION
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,e0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,n0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,i0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s0=`uniform sampler2D t2D;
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
}`,r0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c0=`#include <common>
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
}`,h0=`#if DEPTH_PACKING == 3200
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
}`,u0=`#define DISTANCE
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
}`,d0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,p0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m0=`uniform float scale;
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
}`,g0=`uniform vec3 diffuse;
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
}`,b0=`#include <common>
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
}`,x0=`uniform vec3 diffuse;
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
}`,_0=`#define LAMBERT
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
}`,v0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,y0=`#define MATCAP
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
}`,M0=`#define MATCAP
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
}`,S0=`#define NORMAL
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
}`,w0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,E0=`#define PHONG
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
}`,T0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,A0=`#define STANDARD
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
}`,R0=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,C0=`#define TOON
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
}`,P0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,I0=`uniform float size;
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
}`,L0=`uniform vec3 diffuse;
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
}`,D0=`#include <common>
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
}`,N0=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,F0=`uniform float rotation;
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
}`,U0=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:sm,alphahash_pars_fragment:rm,alphamap_fragment:am,alphamap_pars_fragment:om,alphatest_fragment:lm,alphatest_pars_fragment:cm,aomap_fragment:hm,aomap_pars_fragment:um,batching_pars_vertex:dm,batching_vertex:fm,begin_vertex:pm,beginnormal_vertex:mm,bsdfs:gm,iridescence_fragment:bm,bumpmap_pars_fragment:xm,clipping_planes_fragment:_m,clipping_planes_pars_fragment:vm,clipping_planes_pars_vertex:ym,clipping_planes_vertex:Mm,color_fragment:Sm,color_pars_fragment:wm,color_pars_vertex:Em,color_vertex:Tm,common:Am,defaultnormal_vertex:Rm,displacementmap_pars_vertex:Cm,displacementmap_vertex:Pm,emissivemap_fragment:Im,emissivemap_pars_fragment:Lm,colorspace_fragment:Dm,colorspace_pars_fragment:Nm,envmap_fragment:Fm,envmap_common_pars_fragment:Um,envmap_pars_fragment:Om,envmap_pars_vertex:km,envmap_physical_pars_fragment:Ym,envmap_vertex:Bm,fog_vertex:Hm,fog_pars_vertex:zm,fog_fragment:Gm,fog_pars_fragment:Vm,gradientmap_pars_fragment:Wm,lightmap_pars_fragment:qm,lights_lambert_fragment:Xm,lights_lambert_pars_fragment:Km,lights_pars_begin:jm,lights_toon_fragment:Jm,lights_toon_pars_fragment:Zm,lights_phong_fragment:$m,lights_phong_pars_fragment:Qm,lights_physical_fragment:eg,lights_physical_pars_fragment:tg,lights_fragment_begin:ng,lights_fragment_maps:ig,lights_fragment_end:sg,lightprobes_pars_fragment:rg,logdepthbuf_fragment:ag,logdepthbuf_pars_fragment:og,logdepthbuf_pars_vertex:lg,logdepthbuf_vertex:cg,map_fragment:hg,map_pars_fragment:ug,map_particle_fragment:dg,map_particle_pars_fragment:fg,metalnessmap_fragment:pg,metalnessmap_pars_fragment:mg,morphinstance_vertex:gg,morphcolor_vertex:bg,morphnormal_vertex:xg,morphtarget_pars_vertex:_g,morphtarget_vertex:vg,normal_fragment_begin:yg,normal_fragment_maps:Mg,normal_pars_fragment:Sg,normal_pars_vertex:wg,normal_vertex:Eg,normalmap_pars_fragment:Tg,clearcoat_normal_fragment_begin:Ag,clearcoat_normal_fragment_maps:Rg,clearcoat_pars_fragment:Cg,iridescence_pars_fragment:Pg,opaque_fragment:Ig,packing:Lg,premultiplied_alpha_fragment:Dg,project_vertex:Ng,dithering_fragment:Fg,dithering_pars_fragment:Ug,roughnessmap_fragment:Og,roughnessmap_pars_fragment:kg,shadowmap_pars_fragment:Bg,shadowmap_pars_vertex:Hg,shadowmap_vertex:zg,shadowmask_pars_fragment:Gg,skinbase_vertex:Vg,skinning_pars_vertex:Wg,skinning_vertex:qg,skinnormal_vertex:Xg,specularmap_fragment:Kg,specularmap_pars_fragment:jg,tonemapping_fragment:Yg,tonemapping_pars_fragment:Jg,transmission_fragment:Zg,transmission_pars_fragment:$g,uv_pars_fragment:Qg,uv_pars_vertex:e0,uv_vertex:t0,worldpos_vertex:n0,background_vert:i0,background_frag:s0,backgroundCube_vert:r0,backgroundCube_frag:a0,cube_vert:o0,cube_frag:l0,depth_vert:c0,depth_frag:h0,distance_vert:u0,distance_frag:d0,equirect_vert:f0,equirect_frag:p0,linedashed_vert:m0,linedashed_frag:g0,meshbasic_vert:b0,meshbasic_frag:x0,meshlambert_vert:_0,meshlambert_frag:v0,meshmatcap_vert:y0,meshmatcap_frag:M0,meshnormal_vert:S0,meshnormal_frag:w0,meshphong_vert:E0,meshphong_frag:T0,meshphysical_vert:A0,meshphysical_frag:R0,meshtoon_vert:C0,meshtoon_frag:P0,points_vert:I0,points_frag:L0,shadow_vert:D0,shadow_frag:N0,sprite_vert:F0,sprite_frag:U0},pa=class extends Vt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Gr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Mn(5,5,5),s=new Ht({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:ds});s.uniforms.tEquirect.value=t;let a=new ye(i,s),o=t.minFilter;return t.minFilter===Qn&&(t.minFilter=Ct),new tr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},gl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new tr(1,10,null),this._boxMesh=new ye(new Mn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===wi||e.mapping===zi?(this._cubemapMaterial===null&&(this._cubemapMaterial=qd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function bl(r,e,t){return new pa(r,{minFilter:Qn,generateMipmaps:e,type:cn,colorSpace:$t,depthBuffer:t})}function cr(r,e,t){return new Ht({name:r,uniforms:e,vertexShader:Ge.cube_vert,fragmentShader:t,side:nn,blending:ds,depthTest:!1,depthWrite:!1})}function Wd(r){return cr(r+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function qd(r){return cr(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var O0=256,Xd=256,k0=512,lh=class{constructor(e){this._cubeMapGenerator=new gl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(ua(6/s),16),O0),o=Math.min(2*a,Xd),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(s*s-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=bl(a,!1,!1),n.texture.minFilter=Ct);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=B0());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===wi||e.mapping===zi?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(ua(i),Xd),k0);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bl(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function B0(){return cr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var de={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},ii={basic:{uniforms:Yt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Yt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new xe(0)},envMapIntensity:{value:1}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Yt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Yt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Yt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new xe(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Yt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Yt([de.points,de.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Yt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Yt([de.common,de.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Yt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Yt([de.sprite,de.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distance:{uniforms:Yt([de.common,de.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distance_vert,fragmentShader:Ge.distance_frag},shadow:{uniforms:Yt([de.lights,de.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};ii.physical={uniforms:Yt([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var pl={r:0,b:0,g:0},H0=new Be,ff=new Ue;ff.set(-1,0,0,0,1,0,0,0,1);function z0(r,e,t,n,i,s){let a=new xe(0),o=i===!0?0:1,c,l,h=null,d=0,u=null,f=new WeakMap,b=null;function x(E){let v=E.isScene===!0?E.background:null;if(v&&v.isTexture){let m=v.mapping;(m===wi||m===zi||m===ta||m===na)&&E.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=g(E):v=e.get(v)}return v}function g(E){let v=E.background,m=f.get(E);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(E,m));let y=E.backgroundBlurriness;if(m.texture!==v||m.version!==v.pmremVersion||m.blurriness!==y){let R=v.image;if(!(R&&(v.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;b===null&&(b=new lh(r)),m.renderTarget=b.fromTexture(v,y,m.renderTarget),m.texture!==v&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),v.addEventListener("dispose",m.onTextureDispose),m.texture=v),m.version=v.pmremVersion,m.blurriness=y}return m.renderTarget.texture}function p(E){let v=!1,m=x(E);m===null?S(a,o):m&&m.isColor&&(S(m,1),v=!0);let y=r.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function _(E,v){let m=x(v);m&&m.isCubeTexture?(l===void 0&&(l=new ye(new Mn(1,1,1),new Ht({name:"BackgroundCubeMaterial",uniforms:ms(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(H0.makeRotationFromEuler(v.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ff),l.material.toneMapped=Ve.getTransfer(m.colorSpace)!==it,(h!==m||d!==m.version||u!==r.toneMapping)&&(l.material.needsUpdate=!0,h=m,d=m.version,u=r.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(c===void 0&&(c=new ye(new yt(2,2),new Ht({name:"BackgroundMaterial",uniforms:ms(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=m,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Ve.getTransfer(m.colorSpace)!==it,m.matrixAutoUpdate===!0&&m.updateMatrix(),c.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||d!==m.version||u!==r.toneMapping)&&(c.material.needsUpdate=!0,h=m,d=m.version,u=r.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function S(E,v){E.getRGB(pl,Zc(r)),t.buffers.color.setClear(pl.r,pl.g,pl.b,v,s)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,b!==null&&(b.dispose(),b=null)}return{getClearColor:function(){return a},setClearColor:function(E,v=1){a.set(E),o=v,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,S(a,o)},render:p,addToRenderList:_,dispose:M}}function G0(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=u(null),s=i,a=!1;function o(P,N,D,O,H){let W=!1,z=d(P,O,D,N);s!==z&&(s=z,l(s.object)),W=f(P,O,D,H),W&&b(P,O,D,H),H!==null&&e.update(H,r.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,M(P,N,D,O),H!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return r.createVertexArray()}function l(P){return r.bindVertexArray(P)}function h(P){return r.deleteVertexArray(P)}function d(P,N,D,O){let H=O.wireframe===!0,W=n[N.id];W===void 0&&(W={},n[N.id]=W);let z=P.isInstancedMesh===!0?P.id:0,Z=W[z];Z===void 0&&(Z={},W[z]=Z);let q=Z[D.id];q===void 0&&(q={},Z[D.id]=q);let $=q[H];return $===void 0&&($=u(c()),q[H]=$),$}function u(P){let N=[],D=[],O=[];for(let H=0;H<t;H++)N[H]=0,D[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:D,attributeDivisors:O,object:P,attributes:{},index:null}}function f(P,N,D,O){let H=s.attributes,W=N.attributes,z=0,Z=D.getAttributes();for(let q in Z)if(Z[q].location>=0){let ge=H[q],_e=W[q];if(_e===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(_e=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(_e=P.instanceColor)),ge===void 0||ge.attribute!==_e||_e&&ge.data!==_e.data)return!0;z++}return s.attributesNum!==z||s.index!==O}function b(P,N,D,O){let H={},W=N.attributes,z=0,Z=D.getAttributes();for(let q in Z)if(Z[q].location>=0){let ge=W[q];ge===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(ge=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(ge=P.instanceColor));let _e={};_e.attribute=ge,ge&&ge.data&&(_e.data=ge.data),H[q]=_e,z++}s.attributes=H,s.attributesNum=z,s.index=O}function x(){let P=s.newAttributes;for(let N=0,D=P.length;N<D;N++)P[N]=0}function g(P){p(P,0)}function p(P,N){let D=s.newAttributes,O=s.enabledAttributes,H=s.attributeDivisors;D[P]=1,O[P]===0&&(r.enableVertexAttribArray(P),O[P]=1),H[P]!==N&&(r.vertexAttribDivisor(P,N),H[P]=N)}function _(){let P=s.newAttributes,N=s.enabledAttributes;for(let D=0,O=N.length;D<O;D++)N[D]!==P[D]&&(r.disableVertexAttribArray(D),N[D]=0)}function S(P,N,D,O,H,W,z){z===!0?r.vertexAttribIPointer(P,N,D,H,W):r.vertexAttribPointer(P,N,D,O,H,W)}function M(P,N,D,O){x();let H=O.attributes,W=D.getAttributes(),z=N.defaultAttributeValues;for(let Z in W){let q=W[Z];if(q.location>=0){let $=H[Z];if($===void 0&&(Z==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),Z==="instanceColor"&&P.instanceColor&&($=P.instanceColor)),$!==void 0){let ge=$.normalized,_e=$.itemSize,je=e.get($);if(je===void 0)continue;let Y=je.buffer,fe=je.type,Me=je.bytesPerElement,Ce=fe===r.INT||fe===r.UNSIGNED_INT||$.gpuType===Co;if($.isInterleavedBufferAttribute){let pe=$.data,ke=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,Pt=$.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Le=0;Le<q.locationSize;Le++)p(q.location+Le,pe.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Le=0;Le<q.locationSize;Le++)g(q.location+Le);r.bindBuffer(r.ARRAY_BUFFER,Y);for(let Le=0;Le<q.locationSize;Le++)S(q.location+Le,_e/q.locationSize,fe,ge,ke*Me,(Pt+_e/q.locationSize*Le)*Me,Ce)}else{if($.isInstancedBufferAttribute){for(let pe=0;pe<q.locationSize;pe++)p(q.location+pe,$.meshPerAttribute);P.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let pe=0;pe<q.locationSize;pe++)g(q.location+pe);r.bindBuffer(r.ARRAY_BUFFER,Y);for(let pe=0;pe<q.locationSize;pe++)S(q.location+pe,_e/q.locationSize,fe,ge,_e*Me,_e/q.locationSize*pe*Me,Ce)}}else if(z!==void 0){let ge=z[Z];if(ge!==void 0)switch(ge.length){case 2:r.vertexAttrib2fv(q.location,ge);break;case 3:r.vertexAttrib3fv(q.location,ge);break;case 4:r.vertexAttrib4fv(q.location,ge);break;default:r.vertexAttrib1fv(q.location,ge)}}}}_()}function E(){R();for(let P in n){let N=n[P];for(let D in N){let O=N[D];for(let H in O){let W=O[H];for(let z in W)h(W[z].object),delete W[z];delete O[H]}}delete n[P]}}function v(P){if(n[P.id]===void 0)return;let N=n[P.id];for(let D in N){let O=N[D];for(let H in O){let W=O[H];for(let z in W)h(W[z].object),delete W[z];delete O[H]}}delete n[P.id]}function m(P){for(let N in n){let D=n[N];for(let O in D){let H=D[O];if(H[P.id]===void 0)continue;let W=H[P.id];for(let z in W)h(W[z].object),delete W[z];delete H[P.id]}}}function y(P){for(let N in n){let D=n[N],O=P.isInstancedMesh===!0?P.id:0,H=D[O];if(H!==void 0){for(let W in H){let z=H[W];for(let Z in z)h(z[Z].object),delete z[Z];delete H[W]}delete D[O],Object.keys(D).length===0&&delete n[N]}}}function R(){A(),a=!0,s!==i&&(s=i,l(s.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:v,releaseStatesOfObject:y,releaseStatesOfProgram:m,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function V0(r,e,t){let n;function i(c){n=c}function s(c,l){r.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(r.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];t.update(u,n,1)}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function W0(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(m){return!(m!==wn&&n.convert(m)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let y=m===cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==ln&&m!==sn&&!y&&n.convert(m)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function c(m){if(m==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ae("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),b=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=r.getParameter(r.MAX_SAMPLES),v=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:b,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:M,maxSamples:E,samples:v}}function q0(r){let e=this,t=null,n=0,i=!1,s=!1,a=new Fn,o=new Ue,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let b=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=r.get(d);if(!i||b===null||b.length===0||s&&!g)s?h(null):l();else{let _=s?0:n,S=_*4,M=p.clippingState||null;c.value=M,M=h(b,u,S,f);for(let E=0;E!==S;++E)M[E]=t[E];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,b){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=c.value,b!==!0||g===null){let p=f+x*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,M=f;S!==x;++S,M+=4)a.copy(d[S]).applyMatrix4(_,o),a.normal.toArray(g,M),g[M+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var Kd=256,X0=3,K0=20,pf=256,mf=16,j0=3,Y0=new I,J0=new xe,lr=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:a=256,position:o=Y0}=s,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,b=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(J0));let g=new tr(n,i,h);return g.position.copy(o),g.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=b,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Kd,ua(e))}_fromTexture(e,t){e.mapping===wi||e.mapping===zi?this._setSize(e.image.length===0?Kd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=bl(e,!1,!1),n=Math.log2(e)-X0;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Z0(),this._integrationMaterial=$0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/mf);for(let a=0;a<=n;a++){let o=r.lodToRoughness(a,n);if(a>n-j0)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(pf*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Q0());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function Z0(){return cr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $0(){return cr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Q0(){return cr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${K0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function eb(r){let e=new WeakMap,t=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?a(u):s(u)}function s(u){if(u&&u.isTexture){let f=u.mapping;if(f===ta||f===na)if(e.has(u)){let b=e.get(u).texture;return o(b,u.mapping)}else{let b=u.image;if(b&&b.height>0){let x=new pa(b.height);return x.fromEquirectangularTexture(r,u),e.set(u,x),u.addEventListener("dispose",l),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,b=f===ta||f===na,x=f===wi||f===zi;if(b||x){let g=t.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new lr(r)),g=b?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return b&&_&&_.height>0||x&&_&&c(_)?(n===null&&(n=new lr(r)),g=b?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===ta?u.mapping=wi:f===na&&(u.mapping=zi),u}function c(u){let f=0,b=6;for(let x=0;x<b;x++)u[x]!==void 0&&f++;return f===b}function l(u){let f=u.target;f.removeEventListener("dispose",l);let b=e.get(f);b!==void 0&&(e.delete(f),b.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let b=t.get(f);b!==void 0&&(t.delete(f),b.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function tb(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&yn("WebGLRenderer: "+n+" extension not supported."),i}}}function nb(r,e,t,n){let i={},s=new WeakMap,a=new FinalizationRegistry(b=>delete i[b]);function o(b){c(b.target)}function c(b){b.index!==null&&e.remove(b.index);for(let g in b.attributes)e.remove(b.attributes[g]);b.removeEventListener("dispose",o),delete i[b.id],a.unregister(b);let x=s.get(b);x&&(e.remove(x),s.delete(b)),n.releaseStatesOfGeometry(b),b.isInstancedBufferGeometry===!0&&delete b._maxInstanceCount,t.memory.geometries--}function l(b,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(b){let x=b.attributes;for(let g in x)e.update(x[g],r.ARRAY_BUFFER)}function d(b){let x=b.index,g=b.attributes.position,p=0;if(g===void 0)return;let _=x!==null?x.count:g.count-1,S=g.count>=65535?js:Ks,M=new S(Math.ceil(_/3)*6,1),E=M.array;if(x!==null){let m=x.array;p=x.version;for(let y=0,R=0;y<_;y+=3){let A=m[y+0],P=m[y+1],N=m[y+2];E[R++]=A,E[R++]=P,E[R++]=P,E[R++]=N,E[R++]=N,E[R++]=A}}else{p=g.version;for(let m=0,y=0;m<_;m+=3){let R=m+0,A=m+1,P=m+2;E[y++]=R,E[y++]=A,E[y++]=A,E[y++]=P,E[y++]=P,E[y++]=R}}M.version=p;let v=s.get(b);v&&e.remove(v),s.set(b,M)}function u(b){let x=s.get(b);if(x){let g=b.index;g!==null&&x.version<g.version&&d(b)}else d(b);return s.get(b)}function f(){for(let b in i){let x=i[b].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function ib(r,e,t){let n;function i(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function c(d,u){r.drawElements(n,u,s,d*a),t.update(u,n,1)}function l(d,u,f){f!==0&&(r.drawElementsInstanced(n,u,s,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,d,0,f);let x=0;for(let g=0;g<f;g++)x+=u[g];t.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function sb(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:Ie("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function rb(r,e,t){let n=new WeakMap,i=new tt;function s(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let R=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,b=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],S=0;f===!0&&(S=1),b===!0&&(S=2),x===!0&&(S=3);let M=o.attributes.position.count*S,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let v=new Float32Array(M*E*4*d),m=new Fr(v,M,E,d);m.type=sn,m.needsUpdate=!0;let y=S*4;for(let A=0;A<d;A++){let P=g[A],N=p[A],D=_[A],O=M*E*4*A;for(let H=0;H<P.count;H++){let W=H*y;f===!0&&(i.fromBufferAttribute(P,H),v[O+W+0]=i.x,v[O+W+1]=i.y,v[O+W+2]=i.z,v[O+W+3]=0),b===!0&&(i.fromBufferAttribute(N,H),v[O+W+4]=i.x,v[O+W+5]=i.y,v[O+W+6]=i.z,v[O+W+7]=0),x===!0&&(i.fromBufferAttribute(D,H),v[O+W+8]=i.x,v[O+W+9]=i.y,v[O+W+10]=i.z,v[O+W+11]=D.itemSize===4?i.w:1)}}u={count:d,texture:m,size:new be(M,E)},n.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let b=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(r,"morphTargetBaseInfluence",b),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function ab(r,e,t,n,i){let s=new WeakMap;function a(l){let h=i.render.frame,d=l.geometry,u=e.get(l,d);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==h&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function o(){s=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var ob={[Cc]:"LINEAR_TONE_MAPPING",[Pc]:"REINHARD_TONE_MAPPING",[Ic]:"CINEON_TONE_MAPPING",[ea]:"ACES_FILMIC_TONE_MAPPING",[Dc]:"AGX_TONE_MAPPING",[Nc]:"NEUTRAL_TONE_MAPPING",[Lc]:"CUSTOM_TONE_MAPPING"};function lb(r,e,t,n,i,s){let a=new Vt(e,t,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new xt;h.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $e([0,2,0,0,2,0],2));let d=new go({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new ye(h,d),f=new Mi(-1,1,1,-1,0,1),b=null,x=null,g=!1,p,_=null,S=[],M=!1,E=performance.now();this.setSize=function(v,m){a.setSize(v,m),o!==null&&o.setSize(v,m),c!==null&&c.setSize(v,m);for(let y=0;y<S.length;y++){let R=S[y];R.setSize&&R.setSize(v,m)}},this.setEffects=function(v){S=v,M=S.length>0&&S[0].isRenderPass===!0;let m=a.width,y=a.height;S.length>0&&o===null&&(o=new Vt(m,y,{type:cn,depthBuffer:!1,stencilBuffer:!1}),c=new Vt(m,y,{type:cn,depthBuffer:!1,stencilBuffer:!1}));let R=i===!0&&S.some(A=>A.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&l===null&&(l=new mi(m,y),s===!0&&(l.format=ei,l.type=ps)),a.dispose(),a.depthTexture=R?l:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let A=0;A<S.length;A++){let P=S[A];P.setSize&&P.setSize(m,y),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(v,m){if(g||v.toneMapping===$n&&S.length===0)return!1;if(_=m,m!==null){let y=m.width,R=m.height;(a.width!==y||a.height!==R)&&this.setSize(y,R)}return M===!1&&v.setRenderTarget(a),p=v.toneMapping,v.toneMapping=$n,!0},this.hasRenderPass=function(){return M},this.end=function(v){v.toneMapping=p,g=!0;let m=performance.now(),y=(m-E)/1e3;E=m;let R=a,A=o;for(let P=0;P<S.length;P++){let N=S[P];N.enabled!==!1&&(N.render(v,A,R,y),N.needsSwap!==!1&&(R=A,A=A===o?c:o))}if(b!==v.outputColorSpace||x!==v.toneMapping){b=v.outputColorSpace,x=v.toneMapping,d.defines={},Ve.getTransfer(b)===it&&(d.defines.SRGB_TRANSFER="");let P=ob[x];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,v.setRenderTarget(_),v.render(u,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var gf=new Ut,bf=new mi(1,1),xf=new Vr(1),_f=new Fr,vf=new ho,yf=new Gr,jd=[],Yd=[],Jd=new Float32Array(16),Zd=new Float32Array(9),$d=new Float32Array(4);function hr(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=jd[i];if(s===void 0&&(s=new Float32Array(i),jd[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Ot(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function kt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function _l(r,e){let t=Yd[e];t===void 0&&(t=new Int32Array(e),Yd[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function cb(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function hb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;r.uniform2fv(this.addr,e),kt(t,e)}}function ub(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;r.uniform3fv(this.addr,e),kt(t,e)}}function db(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;r.uniform4fv(this.addr,e),kt(t,e)}}function fb(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Ot(t,n))return;$d.set(n),r.uniformMatrix2fv(this.addr,!1,$d),kt(t,n)}}function pb(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Ot(t,n))return;Zd.set(n),r.uniformMatrix3fv(this.addr,!1,Zd),kt(t,n)}}function mb(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Ot(t,n))return;Jd.set(n),r.uniformMatrix4fv(this.addr,!1,Jd),kt(t,n)}}function gb(r,e){let t=this.cache;e=Number(e),t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function bb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;r.uniform2iv(this.addr,e),kt(t,e)}}function xb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;r.uniform3iv(this.addr,e),kt(t,e)}}function _b(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;r.uniform4iv(this.addr,e),kt(t,e)}}function vb(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function yb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;r.uniform2uiv(this.addr,e),kt(t,e)}}function Mb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;r.uniform3uiv(this.addr,e),kt(t,e)}}function Sb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;r.uniform4uiv(this.addr,e),kt(t,e)}}function vl(r){return r.version===0&&(r.compareFunction=qc,r.needsUpdate=!0),r}function wb(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=vl(bf):s=gf,t.setTexture2D(e||s,i)}function Eb(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||vf,i)}function Tb(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=vl(xf):s=yf,t.setTextureCube(e||s,i)}function Ab(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||_f,i)}function Rb(r){switch(r){case 5126:return cb;case 35664:return hb;case 35665:return ub;case 35666:return db;case 35674:return fb;case 35675:return pb;case 35676:return mb;case 5124:case 35670:return gb;case 35667:case 35671:return bb;case 35668:case 35672:return xb;case 35669:case 35673:return _b;case 5125:return vb;case 36294:return yb;case 36295:return Mb;case 36296:return Sb;case 35678:case 36198:case 36298:case 36306:case 35682:return wb;case 35679:case 36299:case 36307:return Eb;case 35680:case 36300:case 36308:case 36293:return Tb;case 36289:case 36303:case 36311:case 36292:return Ab}}function Cb(r,e){r.uniform1fv(this.addr,e)}function Pb(r,e){let t=hr(e,this.size,2);r.uniform2fv(this.addr,t)}function Ib(r,e){let t=hr(e,this.size,3);r.uniform3fv(this.addr,t)}function Lb(r,e){let t=hr(e,this.size,4);r.uniform4fv(this.addr,t)}function Db(r,e){let t=hr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Nb(r,e){let t=hr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Fb(r,e){let t=hr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Ub(r,e){r.uniform1iv(this.addr,e)}function Ob(r,e){r.uniform2iv(this.addr,e)}function kb(r,e){r.uniform3iv(this.addr,e)}function Bb(r,e){r.uniform4iv(this.addr,e)}function Hb(r,e){r.uniform1uiv(this.addr,e)}function zb(r,e){r.uniform2uiv(this.addr,e)}function Gb(r,e){r.uniform3uiv(this.addr,e)}function Vb(r,e){r.uniform4uiv(this.addr,e)}function Wb(r,e,t){let n=this.cache,i=e.length,s=_l(t,i);Ot(n,s)||(r.uniform1iv(this.addr,s),kt(n,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=vl(bf):a=gf;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,s[o])}function qb(r,e,t){let n=this.cache,i=e.length,s=_l(t,i);Ot(n,s)||(r.uniform1iv(this.addr,s),kt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||vf,s[a])}function Xb(r,e,t){let n=this.cache,i=e.length,s=_l(t,i);Ot(n,s)||(r.uniform1iv(this.addr,s),kt(n,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=vl(xf):a=yf;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,s[o])}function Kb(r,e,t){let n=this.cache,i=e.length,s=_l(t,i);Ot(n,s)||(r.uniform1iv(this.addr,s),kt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||_f,s[a])}function jb(r){switch(r){case 5126:return Cb;case 35664:return Pb;case 35665:return Ib;case 35666:return Lb;case 35674:return Db;case 35675:return Nb;case 35676:return Fb;case 5124:case 35670:return Ub;case 35667:case 35671:return Ob;case 35668:case 35672:return kb;case 35669:case 35673:return Bb;case 5125:return Hb;case 36294:return zb;case 36295:return Gb;case 36296:return Vb;case 35678:case 36198:case 36298:case 36306:case 35682:return Wb;case 35679:case 36299:case 36307:return qb;case 35680:case 36300:case 36308:case 36293:return Xb;case 36289:case 36303:case 36311:case 36292:return Kb}}var ch=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Rb(t.type)}},hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jb(t.type)}},uh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},ah=/(\w+)(\])?(\[|\.)?/g;function Qd(r,e){r.seq.push(e),r.map[e.id]=e}function Yb(r,e,t){let n=r.name,i=n.length;for(ah.lastIndex=0;;){let s=ah.exec(n),a=ah.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Qd(t,l===void 0?new ch(o,r,e):new hh(o,r,e));break}else{let d=t.map[o];d===void 0&&(d=new uh(o),Qd(t,d)),t=d}}}var or=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Yb(o,c,this)}let i=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function ef(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var Jb=37297,Zb=0;function $b(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var tf=new Ue;function Qb(r){Ve._getMatrix(tf,Ve.workingColorSpace,r);let e=`mat3( ${tf.elements.map(t=>t.toFixed(4))} )`;switch(Ve.getTransfer(r)){case Dr:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return Ae("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function nf(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+$b(r.getShaderSource(e),o)}else return s}function ex(r,e){let t=Qb(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var tx={[Cc]:"Linear",[Pc]:"Reinhard",[Ic]:"Cineon",[ea]:"ACESFilmic",[Dc]:"AgX",[Nc]:"Neutral",[Lc]:"Custom"};function nx(r,e){let t=tx[e];return t===void 0?(Ae("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ml=new I;function ix(){Ve.getLuminanceCoefficients(ml);let r=ml.x.toFixed(4),e=ml.y.toFixed(4),t=ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sx(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function rx(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ax(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function fa(r){return r!==""}function sf(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function rf(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(r){return r.replace(ox,lx)}function lx(r,e){let t=Ge[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return dh(t)}var cx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function af(r){return r.replace(cx,hx)}function hx(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function of(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}var ux={[us]:"SHADOWMAP_TYPE_PCF",[nr]:"SHADOWMAP_TYPE_VSM"};function dx(r){return ux[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fx={[zi]:"ENVMAP_MODE_REFRACTION"};function px(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":fx[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var mx={[Rc]:"ENVMAP_BLENDING_MULTIPLY",[Sd]:"ENVMAP_BLENDING_MIX",[wd]:"ENVMAP_BLENDING_ADD"};function gx(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":mx[r.combine]||"ENVMAP_BLENDING_NONE"}function bx(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=dx(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=px(t),d=gx(t),u=sx(t),f=rx(s),b=i.createProgram(),x,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(fa).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(fa).join(`
`),g.length>0&&(g+=`
`)):(x=[of(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),g=[of(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?Ge.tonemapping_pars_fragment:"",t.toneMapping!==$n?nx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,ex("linearToOutputTexel",t.outputColorSpace),ix(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fa).join(`
`)),a=dh(a),a=sf(a,t),a=rf(a,t),o=dh(o),o=sf(o,t),o=rf(o,t),a=af(a),o=af(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=p+x+a,S=p+g+o,M=ef(i,i.VERTEX_SHADER,_),E=ef(i,i.FRAGMENT_SHADER,S);i.attachShader(b,M),i.attachShader(b,E),t.index0AttributeName!==void 0?i.bindAttribLocation(b,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(b,0,"position"),i.linkProgram(b);function v(A){if(r.debug.checkShaderErrors){let P=i.getProgramInfoLog(b)||"",N=i.getShaderInfoLog(M)||"",D=i.getShaderInfoLog(E)||"",O=P.trim(),H=N.trim(),W=D.trim(),z=!0,Z=!0;if(i.getProgramParameter(b,i.LINK_STATUS)===!1)if(z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,b,M,E);else{let q=nf(i,M,"vertex"),$=nf(i,E,"fragment");Ie("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(b,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+q+`
`+$)}else O!==""?Ae("WebGLProgram: Program Info Log:",O):(H===""||W==="")&&(Z=!1);Z&&(A.diagnostics={runnable:z,programLog:O,vertexShader:{log:H,prefix:x},fragmentShader:{log:W,prefix:g}})}i.deleteShader(M),i.deleteShader(E),m=new or(i,b),y=ax(i,b)}let m;this.getUniforms=function(){return m===void 0&&v(this),m};let y;this.getAttributes=function(){return y===void 0&&v(this),y};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(b,Jb)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zb++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=M,this.fragmentShader=E,this}var xx=0,fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ph(e),t.set(e,n)),n}},ph=class{constructor(e){this.id=xx++,this.code=e,this.usedTimes=0}};function _x(r){return r===Gi||r===la||r===ca}function vx(r,e,t,n,i,s){let a=new Ur,o=new fh,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return c.add(m),m===0?"uv":`uv${m}`}function b(m,y,R,A,P,N){let D=A.fog,O=P.geometry,H=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?A.environment:null,W=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,z=e.get(m.envMap||H,W),Z=u[m.type],q=n.precision;m.precision!==null&&(q=n.getMaxPrecision(m.precision),q!==m.precision&&Ae("WebGLProgram.getParameters:",m.precision,"not supported, using",q,"instead."));let $=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ge=$!==void 0?$.length:0,_e=0;O.morphAttributes.position!==void 0&&(_e=1),O.morphAttributes.normal!==void 0&&(_e=2),O.morphAttributes.color!==void 0&&(_e=3);let je,Y,fe,Me;if(Z){let ue=ii[Z];je=ue.vertexShader,Y=ue.fragmentShader}else{je=m.vertexShader,Y=m.fragmentShader;let ue=o.getVertexShaderStage(m),ze=o.getFragmentShaderStage(m);o.update(m,ue,ze),fe=ue.id,Me=ze.id}let Ce=r.getRenderTarget(),pe=r.state.buffers.depth.getReversed(),ke=P.isInstancedMesh===!0,Pt=P.isBatchedMesh===!0,Le=!!m.map,st=!!m.matcap,ft=!!z,Je=ft&&z.isPMREMTexture===!0,zt=!!m.aoMap,St=!!m.lightMap,pn=!!m.bumpMap&&m.wireframe===!1,pt=!!m.normalMap,Rn=!!m.displacementMap,Gt=!!m.emissiveMap,un=!!m.metalnessMap,mn=!!m.roughnessMap,gn=m.anisotropy>0,U=m.clearcoat>0,bn=m.diffuseRoughness>0,mt=m.dispersion>0,gt=m.retroreflectivity>0,re=m.iridescence>0,Dt=m.sheen>0,De=m.transmission>0,Oe=gn&&!!m.anisotropyMap,C=U&&!!m.clearcoatMap,w=U&&!!m.clearcoatNormalMap,k=U&&!!m.clearcoatRoughnessMap,Q=bn&&!!m.diffuseRoughnessMap,J=re&&!!m.iridescenceMap,ie=re&&!!m.iridescenceThicknessMap,ae=Dt&&!!m.sheenColorMap,K=Dt&&!!m.sheenRoughnessMap,j=!!m.specularMap,se=!!m.specularColorMap,ve=!!m.specularIntensityMap,L=De&&!!m.transmissionMap,X=De&&!!m.thicknessMap,ee=!!m.gradientMap,ne=!!m.alphaMap,ce=m.alphaTest>0,he=!!m.alphaHash,Ne=!!m.extensions,te=$n;m.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(te=r.toneMapping);let He=Je?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Te={shaderID:Z,shaderType:m.type,shaderName:m.name,vertexShader:je,fragmentShader:Y,defines:m.defines,customVertexShaderID:fe,customFragmentShaderID:Me,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:q,batching:Pt,batchingColor:Pt&&P._colorsTexture!==null,instancing:ke,instancingColor:ke&&P.instanceColor!==null,instancingMorph:ke&&P.morphTexture!==null,outputColorSpace:Ce===null?r.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:Ve.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Le,matcap:st,envMap:ft,envMapMode:ft&&z.mapping,envMapPMREM:Je,envMapMaxLod:Je?He.length-1:null,envMapSize:Je?He[0].width:null,aoMap:zt,lightMap:St,bumpMap:pn,normalMap:pt,displacementMap:Rn,emissiveMap:Gt,normalMapObjectSpace:pt&&m.normalMapType===Rd,normalMapTangentSpace:pt&&m.normalMapType===dl,packedNormalMap:pt&&m.normalMapType===dl&&_x(m.normalMap.format),metalnessMap:un,roughnessMap:mn,anisotropy:gn,anisotropyMap:Oe,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:k,diffuseRoughness:bn,diffuseRoughnessMap:Q,dispersion:mt,retroreflection:gt,iridescence:re,iridescenceMap:J,iridescenceThicknessMap:ie,sheen:Dt,sheenColorMap:ae,sheenRoughnessMap:K,specularMap:j,specularColorMap:se,specularIntensityMap:ve,transmission:De,transmissionMap:L,thicknessMap:X,gradientMap:ee,opaque:m.transparent===!1&&m.blending===ir&&m.alphaToCoverage===!1,alphaMap:ne,alphaTest:ce,alphaHash:he,combine:m.combine,mapUv:Le&&f(m.map.channel),aoMapUv:zt&&f(m.aoMap.channel),lightMapUv:St&&f(m.lightMap.channel),bumpMapUv:pn&&f(m.bumpMap.channel),normalMapUv:pt&&f(m.normalMap.channel),displacementMapUv:Rn&&f(m.displacementMap.channel),emissiveMapUv:Gt&&f(m.emissiveMap.channel),metalnessMapUv:un&&f(m.metalnessMap.channel),roughnessMapUv:mn&&f(m.roughnessMap.channel),anisotropyMapUv:Oe&&f(m.anisotropyMap.channel),clearcoatMapUv:C&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:J&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(m.sheenRoughnessMap.channel),specularMapUv:j&&f(m.specularMap.channel),specularColorMapUv:se&&f(m.specularColorMap.channel),specularIntensityMapUv:ve&&f(m.specularIntensityMap.channel),transmissionMapUv:L&&f(m.transmissionMap.channel),thicknessMapUv:X&&f(m.thicknessMap.channel),alphaMapUv:ne&&f(m.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(pt||gn),vertexNormals:!!O.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!O.attributes.uv&&(Le||ne),fog:!!D,useFog:m.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||O.attributes.normal===void 0&&pt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pe,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:_e,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(ue=>ue.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:te,decodeVideoTexture:Le&&m.map.isVideoTexture===!0&&Ve.getTransfer(m.map.colorSpace)===it,decodeVideoTextureEmissive:Gt&&m.emissiveMap.isVideoTexture===!0&&Ve.getTransfer(m.emissiveMap.colorSpace)===it,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===dt,flipSided:m.side===nn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ne&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&m.extensions.multiDraw===!0||Pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te}function x(m){let y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(let R in m.defines)y.push(R),y.push(m.defines[R]);return m.isRawShaderMaterial===!1&&(g(y,m),p(y,m)),y.push(m.customProgramCacheKey),y.join()}function g(m,y){m.push(y.precision),m.push(y.outputColorSpace),m.push(y.envMapMode),m.push(y.envMapPMREM),m.push(y.envMapMaxLod),m.push(y.envMapSize),m.push(y.mapUv),m.push(y.alphaMapUv),m.push(y.lightMapUv),m.push(y.aoMapUv),m.push(y.bumpMapUv),m.push(y.normalMapUv),m.push(y.displacementMapUv),m.push(y.emissiveMapUv),m.push(y.metalnessMapUv),m.push(y.roughnessMapUv),m.push(y.anisotropyMapUv),m.push(y.clearcoatMapUv),m.push(y.clearcoatNormalMapUv),m.push(y.clearcoatRoughnessMapUv),m.push(y.diffuseRoughnessMapUv),m.push(y.iridescenceMapUv),m.push(y.iridescenceThicknessMapUv),m.push(y.sheenColorMapUv),m.push(y.sheenRoughnessMapUv),m.push(y.specularMapUv),m.push(y.specularColorMapUv),m.push(y.specularIntensityMapUv),m.push(y.transmissionMapUv),m.push(y.thicknessMapUv),m.push(y.combine),m.push(y.fogExp2),m.push(y.sizeAttenuation),m.push(y.morphTargetsCount),m.push(y.numSunLights),m.push(y.numDirLights),m.push(y.numPointLights),m.push(y.numSpotLights),m.push(y.numSpotLightMaps),m.push(y.numHemiLights),m.push(y.numRectAreaLights),m.push(y.numSunLightShadows),m.push(y.numDirLightShadows),m.push(y.numPointLightShadows),m.push(y.numSpotLightShadows),m.push(y.numSpotLightShadowsWithMaps),m.push(y.numLightProbeGrids),m.push(y.shadowMapType),m.push(y.toneMapping),m.push(y.numClippingPlanes),m.push(y.numClipIntersection),m.push(y.depthPacking)}function p(m,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function _(m){let y=u[m.type],R;if(y){let A=ii[y];R=zd.clone(A.uniforms)}else R=m.uniforms;return R}function S(m,y){let R=h.get(y);return R!==void 0?++R.usedTimes:(R=new bx(r,y,m,i),l.push(R),h.set(y,R)),R}function M(m){if(--m.usedTimes===0){let y=l.indexOf(m);l[y]=l[l.length-1],l.pop(),h.delete(m.cacheKey),m.destroy()}}function E(m){o.remove(m)}function v(){o.dispose()}return{getParameters:b,getProgramCacheKey:x,getUniforms:_,acquireProgram:S,releaseProgram:M,releaseShaderCache:E,programs:l,dispose:v}}function yx(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,c){r.get(a)[o]=c}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function Mx(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function lf(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function cf(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,b,x,g,p){let _=r[e];return _===void 0?(_={id:u.id,object:u,geometry:f,material:b,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:p},r[e]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=b,_.materialVariant=a(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=g,_.group=p),e++,_}function c(u,f,b,x,g,p,_){_.reversedDepth===!0&&(g=-g);let S=o(u,f,b,x,g,p);b.transmission>0?n.push(S):b.transparent===!0?i.push(S):t.push(S)}function l(u,f,b,x,g,p){let _=o(u,f,b,x,g,p);b.transmission>0?n.unshift(_):b.transparent===!0?i.unshift(_):t.unshift(_)}function h(u,f){t.length>1&&t.sort(u||Mx),n.length>1&&n.sort(f||lf),i.length>1&&i.sort(f||lf)}function d(){for(let u=e,f=r.length;u<f;u++){let b=r[u];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:c,unshift:l,finish:d,sort:h}}function Sx(){let r=new WeakMap;function e(n,i){let s=r.get(n),a;return s===void 0?(a=new cf,r.set(n,[a])):i>=s.length?(a=new cf,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function wx(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new xe};break;case"SpotLight":t={position:new I,direction:new I,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":t={color:new xe,position:new I,halfWidth:new I,halfHeight:new I};break}return r[e.id]=t,t}}}function Ex(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var Tx=0;function Ax(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Rx(r){let e=new wx,t=Ex(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new I,s=new Be,a=new Be;function o(l){let h=0,d=0,u=0,f=0,b=0,x=0,g=0,p=0,_=0,S=0,M=0,E=0,v=0,m=0,y=0,R=0;l.sort(Ax);for(let P=0,N=l.length;P<N;P++){let D=l[P],O=D.color,H=D.intensity,W=D.distance,z=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Gi?z=D.shadow.map.texture:z=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=O.r*H,d+=O.g*H,u+=O.b*H;else if(D.isSunLight){let Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,$=t.get(D);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[b]=$,n.sunShadowMap[b]=z;let ge=q.getViewportCount();for(let _e=0;_e<ge;_e++)n.sunShadowMatrix[x+_e]=q.getMatrix(_e),n.sunShadowCascade[x+_e]=q._cascadeData[_e];x+=ge,b++}n.sun[f]=Z,f++}else if(D.isDirectionalLight){let Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,$=t.get(D);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,n.directionalShadow[g]=$,n.directionalShadowMap[g]=z,n.directionalShadowMatrix[g]=D.shadow.matrix,E++}n.directional[g]=Z,g++}else if(D.isSpotLight){let Z=e.get(D);Z.position.setFromMatrixPosition(D.matrixWorld),Z.color.copy(O).multiplyScalar(H),Z.distance=W,Z.coneCos=Math.cos(D.angle),Z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Z.decay=D.decay,n.spot[_]=Z;let q=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,q.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[_]=q.matrix,D.castShadow){let $=t.get(D);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,n.spotShadow[_]=$,n.spotShadowMap[_]=z,m++}_++}else if(D.isRectAreaLight){let Z=e.get(D);Z.color.copy(O).multiplyScalar(H),Z.halfWidth.set(D.width*.5,0,0),Z.halfHeight.set(0,D.height*.5,0),n.rectArea[S]=Z,S++}else if(D.isPointLight){let Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),Z.distance=D.distance,Z.decay=D.decay,D.castShadow){let q=D.shadow,$=t.get(D);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,$.shadowCameraNear=q.camera.near,$.shadowCameraFar=q.camera.far,n.pointShadow[p]=$,n.pointShadowMap[p]=z,n.pointShadowMatrix[p]=D.shadow.matrix,v++}n.point[p]=Z,p++}else if(D.isHemisphereLight){let Z=e.get(D);Z.skyColor.copy(D.color).multiplyScalar(H),Z.groundColor.copy(D.groundColor).multiplyScalar(H),n.hemi[M]=Z,M++}}S>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let A=n.hash;(A.sunLength!==f||A.directionalLength!==g||A.pointLength!==p||A.spotLength!==_||A.rectAreaLength!==S||A.hemiLength!==M||A.numSunShadows!==b||A.numDirectionalShadows!==E||A.numPointShadows!==v||A.numSpotShadows!==m||A.numSpotMaps!==y)&&(n.sun.length=f,n.directional.length=g,n.spot.length=_,n.rectArea.length=S,n.point.length=p,n.hemi.length=M,n.sunShadow.length=b,n.sunShadowMap.length=b,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+y-R,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=R,A.sunLength=f,A.directionalLength=g,A.pointLength=p,A.spotLength=_,A.rectAreaLength=S,A.hemiLength=M,A.numSunShadows=b,A.numDirectionalShadows=E,A.numPointShadows=v,A.numSpotShadows=m,A.numSpotMaps=y,n.version=Tx++)}function c(l,h){let d=0,u=0,f=0,b=0,x=0,g=0,p=h.matrixWorldInverse;for(let _=0,S=l.length;_<S;_++){let M=l[_];if(M.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(p),d++}else if(M.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(p),u++}else if(M.isSpotLight){let E=n.spot[b];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(p),b++}else if(M.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),a.identity(),s.copy(M.matrixWorld),s.premultiply(p),a.extractRotation(s),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:n}}function hf(r){let e=new Rx(r),t=[],n=[],i=[];function s(d){h.camera=d,t.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):t.push(d)}function o(d){n.push(d)}function c(){e.setup(t),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Cx(r){let e=new WeakMap;function t(i,s=0){let a=e.get(i),o;return a===void 0?(o=new hf(r),e.set(i,[o])):s>=a.length?(o=new hf(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Px=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ix=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Lx=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Dx=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],uf=new Be,da=new I,oh=new I;function Nx(r,e,t){let n=new Bi,i=new be,s=new be,a=new tt,o=new bo,c=new xo,l={},h=t.maxTextureSize,d={[Zn]:nn,[nn]:Zn,[dt]:dt},u=new Ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:Px,fragmentShader:Ix}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let b=new xt;b.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ye(b,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=us;let p=this.type;this.render=function(v,m,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;this.type===sd&&(Ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=us);let R=r.getRenderTarget(),A=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),N=r.state;N.setBlending(ds),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=p!==this.type;D&&m.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(H=>H.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,H=v.length;O<H;O++){let W=v[O],z=W.shadow;if(z===void 0){Ae("WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let Z=z.getFrameExtents();i.multiply(Z),s.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Z.x),i.x=s.x*Z.x,z.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Z.y),i.y=s.y*Z.y,z.mapSize.y=s.y));let q=r.state.buffers.depth.getReversed();if(z.camera._reversedDepth=q,z.map===null||D===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===nr){if(W.isPointLight){Ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Vt(i.x,i.y,{format:Gi,type:cn,minFilter:Ct,magFilter:Ct,generateMipmaps:!1}),z.map.texture.name=W.name+".shadowMap",z.map.depthTexture=new mi(i.x,i.y,sn),z.map.depthTexture.name=W.name+".shadowMapDepth",z.map.depthTexture.format=Kn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=lt,z.map.depthTexture.magFilter=lt}else W.isPointLight?(z.map=new pa(i.x),z.map.depthTexture=new Vr(i.x,On)):(z.map=new Vt(i.x,i.y),z.map.depthTexture=new mi(i.x,i.y,On)),z.map.depthTexture.name=W.name+".shadowMap",z.map.depthTexture.format=Kn,this.type===us?(z.map.depthTexture.compareFunction=q?Wc:Vc,z.map.depthTexture.minFilter=Ct,z.map.depthTexture.magFilter=Ct):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=lt,z.map.depthTexture.magFilter=lt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==i.x||z.map.height!==i.y)&&z.map.setSize(i.x,i.y);let $=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();W.isPointLight!==!0&&z.updateMatrices(W,y);let ge=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:y.layers;for(let _e=0;_e<$;_e++){let je=z.getCamera(_e);if(W.isPointLight){let Y=z.camera,fe=z.matrix,Me=W.distance||Y.far;Me!==Y.far&&(Y.far=Me,Y.updateProjectionMatrix()),da.setFromMatrixPosition(W.matrixWorld),Y.position.copy(da),oh.copy(Y.position),oh.add(Lx[_e]),Y.up.copy(Dx[_e]),Y.lookAt(oh),Y.updateMatrixWorld(),fe.makeTranslation(-da.x,-da.y,-da.z),uf.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),z._frustum.setFromProjectionMatrix(uf,Y.coordinateSystem,Y.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)r.setRenderTarget(z.map,_e),r.clear();else{_e===0&&(r.setRenderTarget(z.map),r.clear());let Y=z.getViewport(_e);a.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),N.viewport(a)}n=z.getFrustum(_e),M(m,y,je,W,ge,this.type)}z.isPointLightShadow!==!0&&this.type===nr&&_(z,y),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(R,A,P)};function _(v,m){let y=e.update(x);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new Vt(i.x,i.y,{format:Gi,type:cn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),u.uniforms.shadow_pass.value=v.map.depthTexture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,r.setRenderTarget(v.mapPass),r.clear(),r.renderBufferDirect(m,null,y,u,x,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,r.setRenderTarget(v.map),r.clear(),r.renderBufferDirect(m,null,y,f,x,null)}function S(v,m,y,R){let A=null,P=y.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(P!==void 0)A=P;else if(A=y.isPointLight===!0?c:o,r.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let N=A.uuid,D=m.uuid,O=l[N];O===void 0&&(O={},l[N]=O);let H=O[D];H===void 0&&(H=A.clone(),O[D]=H,m.addEventListener("dispose",E)),A=H}if(A.visible=m.visible,A.wireframe=m.wireframe,R===nr?A.side=m.shadowSide!==null?m.shadowSide:m.side:A.side=m.shadowSide!==null?m.shadowSide:d[m.side],A.alphaMap=m.alphaMap,A.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,A.map=m.map,A.clipShadows=m.clipShadows,A.clippingPlanes=m.clippingPlanes,A.clipIntersection=m.clipIntersection,A.displacementMap=m.displacementMap,A.displacementScale=m.displacementScale,A.displacementBias=m.displacementBias,A.wireframeLinewidth=m.wireframeLinewidth,A.linewidth=m.linewidth,y.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=r.properties.get(A);N.light=y}return A}function M(v,m,y,R,A,P){if(v.visible===!1)return;if(v.layers.test(A)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&P===nr)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,v.matrixWorld);let O=e.update(v),H=v.material;if(Array.isArray(H)){let W=O.groups;for(let z=0,Z=W.length;z<Z;z++){let q=W[z],$=H[q.materialIndex];if($&&$.visible){let ge=S(v,$,R,P);v.onBeforeShadow(r,v,m,y,O,ge,q),r.renderBufferDirect(y,null,O,ge,v,q),v.onAfterShadow(r,v,m,y,O,ge,q)}}}else if(H.visible){let W=S(v,H,R,P);v.onBeforeShadow(r,v,m,y,O,W,null),r.renderBufferDirect(y,null,O,W,v,null),v.onAfterShadow(r,v,m,y,O,W,null)}}let D=v.children;for(let O=0,H=D.length;O<H;O++)M(D[O],m,y,R,A,P)}function E(v){v.target.removeEventListener("dispose",E);for(let y in l){let R=l[y],A=v.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function Fx(r,e){function t(){let L=!1,X=new tt,ee=null,ne=new tt(0,0,0,0);return{setMask:function(ce){ee!==ce&&!L&&(r.colorMask(ce,ce,ce,ce),ee=ce)},setLocked:function(ce){L=ce},setClear:function(ce,he,Ne,te,He){He===!0&&(ce*=te,he*=te,Ne*=te),X.set(ce,he,Ne,te),ne.equals(X)===!1&&(r.clearColor(ce,he,Ne,te),ne.copy(X))},reset:function(){L=!1,ee=null,ne.set(-1,0,0,0)}}}function n(){let L=!1,X=!1,ee=null,ne=null,ce=null;return{setReversed:function(he){if(X!==he){let Ne=e.get("EXT_clip_control");he?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),X=he;let te=ce;ce=null,this.setClear(te)}},getReversed:function(){return X},setTest:function(he){he?pe(r.DEPTH_TEST):ke(r.DEPTH_TEST)},setMask:function(he){ee!==he&&!L&&(r.depthMask(he),ee=he)},setFunc:function(he){if(X&&(he=kd[he]),ne!==he){switch(he){case to:r.depthFunc(r.NEVER);break;case no:r.depthFunc(r.ALWAYS);break;case io:r.depthFunc(r.LESS);break;case Bs:r.depthFunc(r.LEQUAL);break;case so:r.depthFunc(r.EQUAL);break;case ro:r.depthFunc(r.GEQUAL);break;case ao:r.depthFunc(r.GREATER);break;case oo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ne=he}},setLocked:function(he){L=he},setClear:function(he){ce!==he&&(ce=he,X&&(he=1-he),r.clearDepth(he))},reset:function(){L=!1,ee=null,ne=null,ce=null,X=!1}}}function i(){let L=!1,X=null,ee=null,ne=null,ce=null,he=null,Ne=null,te=null,He=null;return{setTest:function(Te){L||(Te?pe(r.STENCIL_TEST):ke(r.STENCIL_TEST))},setMask:function(Te){X!==Te&&!L&&(r.stencilMask(Te),X=Te)},setFunc:function(Te,ue,ze){(ee!==Te||ne!==ue||ce!==ze)&&(r.stencilFunc(Te,ue,ze),ee=Te,ne=ue,ce=ze)},setOp:function(Te,ue,ze){(he!==Te||Ne!==ue||te!==ze)&&(r.stencilOp(Te,ue,ze),he=Te,Ne=ue,te=ze)},setLocked:function(Te){L=Te},setClear:function(Te){He!==Te&&(r.clearStencil(Te),He=Te)},reset:function(){L=!1,X=null,ee=null,ne=null,ce=null,he=null,Ne=null,te=null,He=null}}}let s=new t,a=new n,o=new i,c={},l=new WeakMap,h={},d={},u={},f=new WeakMap,b=[],x=null,g=!1,p=null,_=null,S=null,M=null,E=null,v=null,m=null,y=new xe(0,0,0),R=0,A=!1,P=null,N=null,D=null,O=null,H=null,W=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Z=0,q=r.getParameter(r.VERSION);q.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(q)[1]),z=Z>=1):q.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),z=Z>=2);let $=null,ge={},_e=r.getParameter(r.SCISSOR_BOX),je=r.getParameter(r.VIEWPORT),Y=new tt().fromArray(_e),fe=new tt().fromArray(je);function Me(L,X,ee,ne){let ce=new Uint8Array(4),he=r.createTexture();r.bindTexture(L,he),r.texParameteri(L,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(L,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ne=0;Ne<ee;Ne++)L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY?r.texImage3D(X,0,r.RGBA,1,1,ne,0,r.RGBA,r.UNSIGNED_BYTE,ce):r.texImage2D(X+Ne,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ce);return he}let Ce={};Ce[r.TEXTURE_2D]=Me(r.TEXTURE_2D,r.TEXTURE_2D,1),Ce[r.TEXTURE_CUBE_MAP]=Me(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[r.TEXTURE_2D_ARRAY]=Me(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ce[r.TEXTURE_3D]=Me(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(r.DEPTH_TEST),a.setFunc(Bs),pt(!1),Rn(Sc),pe(r.CULL_FACE),St(ds);function pe(L){h[L]!==!0&&(r.enable(L),h[L]=!0)}function ke(L){h[L]!==!1&&(r.disable(L),h[L]=!1)}function Pt(L,X){return L===r.FRAMEBUFFER?u[r.DRAW_FRAMEBUFFER]===X&&u[r.READ_FRAMEBUFFER]===X?!1:(r.bindFramebuffer(r.FRAMEBUFFER,X),u[r.DRAW_FRAMEBUFFER]=X,u[r.READ_FRAMEBUFFER]=X,!0):u[L]===X?!1:(r.bindFramebuffer(L,X),u[L]=X,!0)}function Le(L){return L===r.FRAMEBUFFER&&(L=r.DRAW_FRAMEBUFFER),u[L]||null}function st(L,X){let ee=b,ne=!1;if(L){ee=f.get(X),ee===void 0&&(ee=[],f.set(X,ee));let ce=L.textures;if(ee.length!==ce.length||ee[0]!==r.COLOR_ATTACHMENT0){for(let he=0,Ne=ce.length;he<Ne;he++)ee[he]=r.COLOR_ATTACHMENT0+he;ee.length=ce.length,ne=!0}}else ee[0]!==r.BACK&&(ee[0]=r.BACK,ne=!0);ne&&r.drawBuffers(ee)}function ft(L){return x!==L?(r.useProgram(L),x=L,!0):!1}let Je={[fs]:r.FUNC_ADD,[ad]:r.FUNC_SUBTRACT,[od]:r.FUNC_REVERSE_SUBTRACT};Je[ld]=r.MIN,Je[cd]=r.MAX;let zt={[hd]:r.ZERO,[ud]:r.ONE,[dd]:r.SRC_COLOR,[Tc]:r.SRC_ALPHA,[xd]:r.SRC_ALPHA_SATURATE,[gd]:r.DST_COLOR,[pd]:r.DST_ALPHA,[fd]:r.ONE_MINUS_SRC_COLOR,[Ac]:r.ONE_MINUS_SRC_ALPHA,[bd]:r.ONE_MINUS_DST_COLOR,[md]:r.ONE_MINUS_DST_ALPHA,[_d]:r.CONSTANT_COLOR,[vd]:r.ONE_MINUS_CONSTANT_COLOR,[yd]:r.CONSTANT_ALPHA,[Md]:r.ONE_MINUS_CONSTANT_ALPHA};function St(L,X,ee,ne,ce,he,Ne,te,He,Te){if(L===ds){g===!0&&(ke(r.BLEND),g=!1);return}if(g===!1&&(pe(r.BLEND),g=!0),L!==rd){if(L!==p||Te!==A){if((_!==fs||E!==fs)&&(r.blendEquation(r.FUNC_ADD),_=fs,E=fs),Te)switch(L){case ir:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Sn:r.blendFunc(r.ONE,r.ONE);break;case wc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Ec:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Ie("WebGLState: Invalid blending: ",L);break}else switch(L){case ir:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Sn:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case wc:Ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ec:Ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ie("WebGLState: Invalid blending: ",L);break}S=null,M=null,v=null,m=null,y.set(0,0,0),R=0,p=L,A=Te}return}ce=ce||X,he=he||ee,Ne=Ne||ne,(X!==_||ce!==E)&&(r.blendEquationSeparate(Je[X],Je[ce]),_=X,E=ce),(ee!==S||ne!==M||he!==v||Ne!==m)&&(r.blendFuncSeparate(zt[ee],zt[ne],zt[he],zt[Ne]),S=ee,M=ne,v=he,m=Ne),(te.equals(y)===!1||He!==R)&&(r.blendColor(te.r,te.g,te.b,He),y.copy(te),R=He),p=L,A=!1}function pn(L,X){L.side===dt?ke(r.CULL_FACE):pe(r.CULL_FACE);let ee=L.side===nn;X&&(ee=!ee),pt(ee),L.blending===ir&&L.transparent===!1?St(ds):St(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),s.setMask(L.colorWrite);let ne=L.stencilWrite;o.setTest(ne),ne&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),un(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?pe(r.SAMPLE_ALPHA_TO_COVERAGE):ke(r.SAMPLE_ALPHA_TO_COVERAGE)}function pt(L){P!==L&&(L?r.frontFace(r.CW):r.frontFace(r.CCW),P=L)}function Rn(L){L!==nd?(pe(r.CULL_FACE),L!==N&&(L===Sc?r.cullFace(r.BACK):L===id?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ke(r.CULL_FACE),N=L}function Gt(L){L!==D&&(z&&r.lineWidth(L),D=L)}function un(L,X,ee){L?(pe(r.POLYGON_OFFSET_FILL),(O!==X||H!==ee)&&(O=X,H=ee,a.getReversed()&&(X=-X,ee=-ee),r.polygonOffset(X,ee))):ke(r.POLYGON_OFFSET_FILL)}function mn(L){L?pe(r.SCISSOR_TEST):ke(r.SCISSOR_TEST)}function gn(L){L===void 0&&(L=r.TEXTURE0+W-1),$!==L&&(r.activeTexture(L),$=L)}function U(L,X,ee){ee===void 0&&($===null?ee=r.TEXTURE0+W-1:ee=$);let ne=ge[ee];ne===void 0&&(ne={type:void 0,texture:void 0},ge[ee]=ne),(ne.type!==L||ne.texture!==X)&&($!==ee&&(r.activeTexture(ee),$=ee),r.bindTexture(L,X||Ce[L]),ne.type=L,ne.texture=X)}function bn(){let L=ge[$];L!==void 0&&L.type!==void 0&&(r.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function mt(){try{r.compressedTexImage2D(...arguments)}catch(L){Ie("WebGLState:",L)}}function gt(){try{r.compressedTexImage3D(...arguments)}catch(L){Ie("WebGLState:",L)}}function re(){try{r.texSubImage2D(...arguments)}catch(L){Ie("WebGLState:",L)}}function Dt(){try{r.texSubImage3D(...arguments)}catch(L){Ie("WebGLState:",L)}}function De(){try{r.compressedTexSubImage2D(...arguments)}catch(L){Ie("WebGLState:",L)}}function Oe(){try{r.compressedTexSubImage3D(...arguments)}catch(L){Ie("WebGLState:",L)}}function C(){try{r.texStorage2D(...arguments)}catch(L){Ie("WebGLState:",L)}}function w(){try{r.texStorage3D(...arguments)}catch(L){Ie("WebGLState:",L)}}function k(){try{r.texImage2D(...arguments)}catch(L){Ie("WebGLState:",L)}}function Q(){try{r.texImage3D(...arguments)}catch(L){Ie("WebGLState:",L)}}function J(L){return d[L]!==void 0?d[L]:r.getParameter(L)}function ie(L,X){d[L]!==X&&(r.pixelStorei(L,X),d[L]=X)}function ae(L){Y.equals(L)===!1&&(r.scissor(L.x,L.y,L.z,L.w),Y.copy(L))}function K(L){fe.equals(L)===!1&&(r.viewport(L.x,L.y,L.z,L.w),fe.copy(L))}function j(L,X){let ee=l.get(X);ee===void 0&&(ee=new WeakMap,l.set(X,ee));let ne=ee.get(L);ne===void 0&&(ne=r.getUniformBlockIndex(X,L.name),r.uniformBlockBinding(X,ne,ne),ee.set(L,ne))}function se(L,X,ee){let ce=l.get(X).get(L);c[ce]!==ee&&(r.bindBufferBase(r.UNIFORM_BUFFER,ce,ee),c[ce]=ee)}function ve(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},d={},$=null,ge={},u={},c={},f=new WeakMap,b=[],x=null,g=!1,p=null,_=null,S=null,M=null,E=null,v=null,m=null,y=new xe(0,0,0),R=0,A=!1,P=null,N=null,D=null,O=null,H=null,Y.set(0,0,r.canvas.width,r.canvas.height),fe.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:pe,disable:ke,bindFramebuffer:Pt,getBoundFramebuffer:Le,drawBuffers:st,useProgram:ft,setBlending:St,setMaterial:pn,setFlipSided:pt,setCullFace:Rn,setLineWidth:Gt,setPolygonOffset:un,setScissorTest:mn,activeTexture:gn,bindTexture:U,unbindTexture:bn,compressedTexImage2D:mt,compressedTexImage3D:gt,texImage2D:k,texImage3D:Q,pixelStorei:ie,getParameter:J,updateUBOMapping:j,uniformBlockBinding:se,texStorage2D:C,texStorage3D:w,texSubImage2D:re,texSubImage3D:Dt,compressedTexSubImage2D:De,compressedTexSubImage3D:Oe,scissor:ae,viewport:K,reset:ve}}function Ux(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new be,h=new WeakMap,d=new Set,u,f=new WeakMap,b=new Set,x=new FinalizationRegistry(C=>b.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,w){return g?new OffscreenCanvas(C,w):Gs("canvas")}function _(C,w,k){let Q=1,J=Oe(C);if((J.width>k||J.height>k)&&(Q=k/Math.max(J.width,J.height)),Q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ie=Math.floor(Q*J.width),ae=Math.floor(Q*J.height);u===void 0&&(u=p(ie,ae));let K=w?p(ie,ae):u;return K.width=ie,K.height=ae,K.getContext("2d").drawImage(C,0,0,ie,ae),Ae("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+ie+"x"+ae+")."),K}else return"data"in C&&Ae("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),C;return C}function S(C){return C.type===sn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){r.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function v(C,w,k,Q,J,ie=!1){if(C!==null){if(r[C]!==void 0)return r[C];Ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ae;Q&&(ae=e.get("EXT_texture_norm16"),ae||Ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=w;if(w===r.RED&&(k===r.FLOAT&&(K=r.R32F),k===r.HALF_FLOAT&&(K=r.R16F),k===r.UNSIGNED_BYTE&&(K=r.R8),k===r.UNSIGNED_SHORT&&ae&&(K=ae.R16_EXT),k===r.SHORT&&ae&&(K=ae.R16_SNORM_EXT)),w===r.RED_INTEGER&&(k===r.UNSIGNED_BYTE&&(K=r.R8UI),k===r.UNSIGNED_SHORT&&(K=r.R16UI),k===r.UNSIGNED_INT&&(K=r.R32UI),k===r.BYTE&&(K=r.R8I),k===r.SHORT&&(K=r.R16I),k===r.INT&&(K=r.R32I)),w===r.RG&&(k===r.FLOAT&&(K=r.RG32F),k===r.HALF_FLOAT&&(K=r.RG16F),k===r.UNSIGNED_BYTE&&(K=r.RG8),k===r.UNSIGNED_SHORT&&ae&&(K=ae.RG16_EXT),k===r.SHORT&&ae&&(K=ae.RG16_SNORM_EXT)),w===r.RG_INTEGER&&(k===r.UNSIGNED_BYTE&&(K=r.RG8UI),k===r.UNSIGNED_SHORT&&(K=r.RG16UI),k===r.UNSIGNED_INT&&(K=r.RG32UI),k===r.BYTE&&(K=r.RG8I),k===r.SHORT&&(K=r.RG16I),k===r.INT&&(K=r.RG32I)),w===r.RGB_INTEGER&&(k===r.UNSIGNED_BYTE&&(K=r.RGB8UI),k===r.UNSIGNED_SHORT&&(K=r.RGB16UI),k===r.UNSIGNED_INT&&(K=r.RGB32UI),k===r.BYTE&&(K=r.RGB8I),k===r.SHORT&&(K=r.RGB16I),k===r.INT&&(K=r.RGB32I)),w===r.RGBA_INTEGER&&(k===r.UNSIGNED_BYTE&&(K=r.RGBA8UI),k===r.UNSIGNED_SHORT&&(K=r.RGBA16UI),k===r.UNSIGNED_INT&&(K=r.RGBA32UI),k===r.BYTE&&(K=r.RGBA8I),k===r.SHORT&&(K=r.RGBA16I),k===r.INT&&(K=r.RGBA32I)),w===r.RGB&&(k===r.UNSIGNED_SHORT&&ae&&(K=ae.RGB16_EXT),k===r.SHORT&&ae&&(K=ae.RGB16_SNORM_EXT),k===r.UNSIGNED_INT_5_9_9_9_REV&&(K=r.RGB9_E5),k===r.UNSIGNED_INT_10F_11F_11F_REV&&(K=r.R11F_G11F_B10F)),w===r.RGBA){let j=ie?Dr:Ve.getTransfer(J);k===r.FLOAT&&(K=r.RGBA32F),k===r.HALF_FLOAT&&(K=r.RGBA16F),k===r.UNSIGNED_BYTE&&(K=j===it?r.SRGB8_ALPHA8:r.RGBA8),k===r.UNSIGNED_SHORT&&ae&&(K=ae.RGBA16_EXT),k===r.SHORT&&ae&&(K=ae.RGBA16_SNORM_EXT),k===r.UNSIGNED_SHORT_4_4_4_4&&(K=r.RGBA4),k===r.UNSIGNED_SHORT_5_5_5_1&&(K=r.RGB5_A1)}return(K===r.R16F||K===r.R32F||K===r.RG16F||K===r.RG32F||K===r.RGBA16F||K===r.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function m(C,w){let k;return C?w===null||w===On||w===ps?k=r.DEPTH24_STENCIL8:w===sn?k=r.DEPTH32F_STENCIL8:w===rr&&(k=r.DEPTH24_STENCIL8,Ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===On||w===ps?k=r.DEPTH_COMPONENT24:w===sn?k=r.DEPTH_COMPONENT32F:w===rr&&(k=r.DEPTH_COMPONENT16),k}function y(C,w){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==lt&&C.minFilter!==Ct?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function R(C){let w=new WeakRef(C);n.get(C).__ref=w,b.add(w),x.register(C,w,w)}function A(C){let w=n.get(C).__ref;w!==void 0&&(b.delete(w),x.unregister(w))}function P(C){D(C.target)}function N(C){O(C.target)}function D(C){C.removeEventListener("dispose",P),A(C),W(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function O(C){C.removeEventListener("dispose",N),A(C),Z(C)}function H(){for(let C of b){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?O(w):D(w))}b.clear(),d.clear()}function W(C){let w=n.get(C);if(w.__webglInit===void 0)return;let k=C.source,Q=f.get(k);if(Q){let J=Q[w.__cacheKey];J.usedTimes--,J.usedTimes===0&&z(C),Object.keys(Q).length===0&&f.delete(k)}n.remove(C)}function z(C){let w=n.get(C);r.deleteTexture(w.__webglTexture);let k=C.source,Q=f.get(k);delete Q[w.__cacheKey],a.memory.textures--}function Z(C){let w=n.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let k=C.depthTexture;if(k&&k.renderTarget===C&&D(k),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(w.__webglFramebuffer[J]))for(let ie=0;ie<w.__webglFramebuffer[J].length;ie++)r.deleteFramebuffer(w.__webglFramebuffer[J][ie]);else r.deleteFramebuffer(w.__webglFramebuffer[J]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[J])}else{if(Array.isArray(w.__webglFramebuffer))for(let J=0;J<w.__webglFramebuffer.length;J++)r.deleteFramebuffer(w.__webglFramebuffer[J]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let J=0;J<w.__webglColorRenderbuffer.length;J++)w.__webglColorRenderbuffer[J]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[J]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Q=C.textures;for(let J=0,ie=Q.length;J<ie;J++){let ae=n.get(Q[J]);ae.__webglTexture&&(r.deleteTexture(ae.__webglTexture),a.memory.textures--),n.remove(Q[J])}n.remove(C)}let q=0;function $(){q=0}function ge(){return q}function _e(C){q=C}function je(){let C=q;return C>=i.maxTextures&&Ae("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),q+=1,C}function Y(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function fe(C,w){let k=n.get(C);if(C.isVideoTexture&&Dt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){let Q=C.image;if(Q===null)Ae("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Ae("WebGLRenderer: Texture marked for update but image is incomplete");else{St(k,C,w);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,k.__webglTexture,r.TEXTURE0+w)}function Me(C,w){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){St(k,C,w);return}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,k.__webglTexture,r.TEXTURE0+w)}function Ce(C,w){let k=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){St(k,C,w);return}t.bindTexture(r.TEXTURE_3D,k.__webglTexture,r.TEXTURE0+w)}function pe(C,w){let k=n.get(C);if(C.version>0&&k.__version!==C.version){pn(k,C,w);return}t.bindTexture(r.TEXTURE_CUBE_MAP,k.__webglTexture,r.TEXTURE0+w)}let ke={[Xn]:r.REPEAT,[_n]:r.CLAMP_TO_EDGE,[Hs]:r.MIRRORED_REPEAT},Pt={[lt]:r.NEAREST,[sr]:r.NEAREST_MIPMAP_NEAREST,[ia]:r.NEAREST_MIPMAP_LINEAR,[Ct]:r.LINEAR,[Ro]:r.LINEAR_MIPMAP_NEAREST,[Qn]:r.LINEAR_MIPMAP_LINEAR},Le={[Pd]:r.NEVER,[qc]:r.ALWAYS,[Id]:r.LESS,[Vc]:r.LEQUAL,[Ld]:r.EQUAL,[Wc]:r.GEQUAL,[Dd]:r.GREATER,[Nd]:r.NOTEQUAL};function st(C,w){let k=w.magFilter,Q=w.minFilter;if(w.type===sn&&w.format!==Kn&&w.format!==ei&&e.has("OES_texture_float_linear")===!1&&((k!==lt||Q!==lt&&Q!==sr)&&yn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=lt,Q=Q!==lt&&Q!==Ct&&w.mipmaps.length>0?sr:lt),r.texParameteri(C,r.TEXTURE_WRAP_S,ke[w.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,ke[w.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,ke[w.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,Pt[k]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,Pt[Q]),w.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,Le[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===lt||w.minFilter!==ia&&w.minFilter!==Qn||w.type===sn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");r.texParameterf(C,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ft(C,w){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",P),R(w));let Q=w.source,J=f.get(Q);J===void 0&&(J={},f.set(Q,J));let ie=Y(w);if(ie!==C.__cacheKey){J[ie]===void 0&&(J[ie]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,k=!0),J[ie].usedTimes++;let ae=J[C.__cacheKey];ae!==void 0&&(J[C.__cacheKey].usedTimes--,ae.usedTimes===0&&z(w)),C.__cacheKey=ie,C.__webglTexture=J[ie].texture}return k}function Je(C,w,k){return Math.floor(Math.floor(C/k)/w)}function zt(C,w,k,Q){let ie=C.updateRanges;if(ie.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,w.width,w.height,k,Q,w.data);else{ie.sort((ve,L)=>ve.start-L.start);let ae=0;for(let ve=1;ve<ie.length;ve++){let L=ie[ae],X=ie[ve],ee=L.start+L.count,ne=Je(X.start,w.width,4),ce=Je(L.start,w.width,4);X.start<=ee+1&&ne===ce&&Je(X.start+X.count-1,w.width,4)===ne?L.count=Math.max(L.count,X.start+X.count-L.start):(++ae,ie[ae]=X)}ie.length=ae+1;let K=t.getParameter(r.UNPACK_ROW_LENGTH),j=t.getParameter(r.UNPACK_SKIP_PIXELS),se=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,w.width);for(let ve=0,L=ie.length;ve<L;ve++){let X=ie[ve],ee=Math.floor(X.start/4),ne=Math.ceil(X.count/4),ce=ee%w.width,he=Math.floor(ee/w.width),Ne=ne,te=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(r.UNPACK_SKIP_ROWS,he),t.texSubImage2D(r.TEXTURE_2D,0,ce,he,Ne,te,k,Q,w.data)}C.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,K),t.pixelStorei(r.UNPACK_SKIP_PIXELS,j),t.pixelStorei(r.UNPACK_SKIP_ROWS,se)}}function St(C,w,k){let Q=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Q=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Q=r.TEXTURE_3D);let J=ft(C,w),ie=w.source;t.bindTexture(Q,C.__webglTexture,r.TEXTURE0+k);let ae=n.get(ie);if(ie.version!==ae.__version||J===!0){if(t.activeTexture(r.TEXTURE0+k),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let te=Ve.getPrimaries(Ve.workingColorSpace),He=w.colorSpace===Ei?null:Ve.getPrimaries(w.colorSpace),Te=w.colorSpace===Ei||te===He?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}t.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment);let j=_(w.image,!1,i.maxTextureSize);j=De(w,j);let se=s.convert(w.format,w.colorSpace),ve=s.convert(w.type),L=v(w.internalFormat,se,ve,w.normalized,w.colorSpace,w.isVideoTexture);st(Q,w);let X,ee=w.mipmaps,ne=w.isVideoTexture!==!0,ce=ae.__version===void 0||J===!0,he=ie.dataReady,Ne=y(w,j);if(w.isDepthTexture)L=m(w.format===ei,w.type),ce&&(ne?t.texStorage2D(r.TEXTURE_2D,1,L,j.width,j.height):t.texImage2D(r.TEXTURE_2D,0,L,j.width,j.height,0,se,ve,null));else if(w.isDataTexture)if(ee.length>0){ne&&ce&&t.texStorage2D(r.TEXTURE_2D,Ne,L,ee[0].width,ee[0].height);for(let te=0,He=ee.length;te<He;te++)X=ee[te],ne?he&&t.texSubImage2D(r.TEXTURE_2D,te,0,0,X.width,X.height,se,ve,X.data):t.texImage2D(r.TEXTURE_2D,te,L,X.width,X.height,0,se,ve,X.data);w.generateMipmaps=!1}else ne?(ce&&t.texStorage2D(r.TEXTURE_2D,Ne,L,j.width,j.height),he&&zt(w,j,se,ve)):t.texImage2D(r.TEXTURE_2D,0,L,j.width,j.height,0,se,ve,j.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ne&&ce&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ne,L,ee[0].width,ee[0].height,j.depth);for(let te=0,He=ee.length;te<He;te++)if(X=ee[te],w.format!==wn)if(se!==null)if(ne){if(he)if(w.layerUpdates.size>0){let Te=eh(X.width,X.height,w.format,w.type);for(let ue of w.layerUpdates){let ze=X.data.subarray(ue*Te/X.data.BYTES_PER_ELEMENT,(ue+1)*Te/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,te,0,0,ue,X.width,X.height,1,se,ze)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,te,0,0,0,X.width,X.height,j.depth,se,X.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,te,L,X.width,X.height,j.depth,0,X.data,0,0);else Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?he&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,te,0,0,0,X.width,X.height,j.depth,se,ve,X.data):t.texImage3D(r.TEXTURE_2D_ARRAY,te,L,X.width,X.height,j.depth,0,se,ve,X.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ne&&ce&&t.texStorage2D(r.TEXTURE_2D,Ne,L,ee[0].width,ee[0].height);for(let te=0,He=ee.length;te<He;te++)X=ee[te],w.format!==wn?se!==null?ne?he&&t.compressedTexSubImage2D(r.TEXTURE_2D,te,0,0,X.width,X.height,se,X.data):t.compressedTexImage2D(r.TEXTURE_2D,te,L,X.width,X.height,0,X.data):Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?he&&t.texSubImage2D(r.TEXTURE_2D,te,0,0,X.width,X.height,se,ve,X.data):t.texImage2D(r.TEXTURE_2D,te,L,X.width,X.height,0,se,ve,X.data)}else if(w.isDataArrayTexture)if(ne){if(ce&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ne,L,j.width,j.height,j.depth),he)if(w.layerUpdates.size>0){let te=eh(j.width,j.height,w.format,w.type);for(let He of w.layerUpdates){let Te=j.data.subarray(He*te/j.data.BYTES_PER_ELEMENT,(He+1)*te/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,He,j.width,j.height,1,se,ve,Te)}w.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,se,ve,j.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,L,j.width,j.height,j.depth,0,se,ve,j.data);else if(w.isData3DTexture)ne?(ce&&t.texStorage3D(r.TEXTURE_3D,Ne,L,j.width,j.height,j.depth),he&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,se,ve,j.data)):t.texImage3D(r.TEXTURE_3D,0,L,j.width,j.height,j.depth,0,se,ve,j.data);else if(w.isFramebufferTexture){if(ce)if(ne)t.texStorage2D(r.TEXTURE_2D,Ne,L,j.width,j.height);else{let te=j.width,He=j.height;for(let Te=0;Te<Ne;Te++)t.texImage2D(r.TEXTURE_2D,Te,L,te,He,0,se,ve,null),te>>=1,He>>=1}}else if(w.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let te=r.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==te){te.appendChild(j),d.add(w),te.onpaint=ze=>{let It=ze.changedElements;for(let Cn of d)It.includes(Cn.image)&&(Cn.needsUpdate=!0)},te.requestPaint();return}let He;try{He=te.getElementImageDefaultSize(j)}catch(ze){if(ze.name!=="InvalidStateError")throw ze;te.requestPaint();return}let Te=Math.ceil(He.width),ue=Math.ceil(He.height);if(Te===0||ue===0)return;(ce||C.__width!==Te||C.__height!==ue)&&(t.texImage2D(r.TEXTURE_2D,0,r.RGBA8,Te,ue,0,r.RGBA,r.UNSIGNED_BYTE,null),C.__width=Te,C.__height=ue),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,j,{width:Te,height:ue}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(ee.length>0){if(ne&&ce){let te=Oe(ee[0]);t.texStorage2D(r.TEXTURE_2D,Ne,L,te.width,te.height)}for(let te=0,He=ee.length;te<He;te++)X=ee[te],ne?he&&t.texSubImage2D(r.TEXTURE_2D,te,0,0,se,ve,X):t.texImage2D(r.TEXTURE_2D,te,L,se,ve,X);w.generateMipmaps=!1}else if(ne){if(ce){let te=Oe(j);t.texStorage2D(r.TEXTURE_2D,Ne,L,te.width,te.height)}he&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,se,ve,j)}else t.texImage2D(r.TEXTURE_2D,0,L,se,ve,j);S(w)&&w.mipmapsAutoUpdate===!0&&M(Q),ae.__version=ie.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function pn(C,w,k){if(w.image.length!==6)return;let Q=ft(C,w),J=w.source;t.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+k);let ie=n.get(J);if(J.version!==ie.__version||Q===!0){t.activeTexture(r.TEXTURE0+k);let ae=Ve.getPrimaries(Ve.workingColorSpace),K=w.colorSpace===Ei?null:Ve.getPrimaries(w.colorSpace),j=w.colorSpace===Ei||ae===K?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let se=w.isCompressedTexture||w.image[0].isCompressedTexture,ve=w.image[0]&&w.image[0].isDataTexture,L=[];for(let ue=0;ue<6;ue++)!se&&!ve?L[ue]=_(w.image[ue],!0,i.maxCubemapSize):L[ue]=ve?w.image[ue].image:w.image[ue],L[ue]=De(w,L[ue]);let X=L[0],ee=s.convert(w.format,w.colorSpace),ne=s.convert(w.type),ce=v(w.internalFormat,ee,ne,w.normalized,w.colorSpace),he=w.isVideoTexture!==!0,Ne=ie.__version===void 0||Q===!0,te=J.dataReady,He=y(w,X);st(r.TEXTURE_CUBE_MAP,w);let Te;if(w.isDepthTexture){if(ce=m(w.format===ei,w.type),Ne)if(he)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,ce,X.width,X.height);else for(let ue=0;ue<6;ue++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ce,X.width,X.height,0,ee,ne,null)}else if(se){he&&Ne&&t.texStorage2D(r.TEXTURE_CUBE_MAP,He,ce,X.width,X.height);for(let ue=0;ue<6;ue++){Te=L[ue].mipmaps;for(let ze=0;ze<Te.length;ze++){let It=Te[ze];w.format!==wn?ee!==null?he?te&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze,0,0,It.width,It.height,ee,It.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze,ce,It.width,It.height,0,It.data):Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?te&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze,0,0,It.width,It.height,ee,ne,It.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze,ce,It.width,It.height,0,ee,ne,It.data)}}}else{if(Te=w.mipmaps,he&&Ne){Te.length>0&&He++;let ue=Oe(L[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,He,ce,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(ve){he?te&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,L[ue].width,L[ue].height,ee,ne,L[ue].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ce,L[ue].width,L[ue].height,0,ee,ne,L[ue].data);for(let ze=0;ze<Te.length;ze++){let Cn=Te[ze].image[ue].image;he?te&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze+1,0,0,Cn.width,Cn.height,ee,ne,Cn.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze+1,ce,Cn.width,Cn.height,0,ee,ne,Cn.data)}}else{he?te&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,ee,ne,L[ue]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ce,ee,ne,L[ue]);for(let ze=0;ze<Te.length;ze++){let It=Te[ze];he?te&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze+1,0,0,ee,ne,It.image[ue]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ze+1,ce,ee,ne,It.image[ue])}}}S(w)&&w.mipmapsAutoUpdate===!0&&M(r.TEXTURE_CUBE_MAP),ie.__version=J.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function pt(C,w,k,Q,J,ie){let ae=s.convert(k.format,k.colorSpace),K=s.convert(k.type),j=v(k.internalFormat,ae,K,k.normalized,k.colorSpace),se=n.get(w),ve=n.get(k);if(ve.__renderTarget=w,!se.__hasExternalTextures){let L=Math.max(1,w.width>>ie),X=Math.max(1,w.height>>ie);J===r.TEXTURE_3D||J===r.TEXTURE_2D_ARRAY?t.texImage3D(J,ie,j,L,X,w.depth,0,ae,K,null):t.texImage2D(J,ie,j,L,X,0,ae,K,null)}t.bindFramebuffer(r.FRAMEBUFFER,C),re(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Q,J,ve.__webglTexture,0,gt(w)):(J===r.TEXTURE_2D||J>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Q,J,ve.__webglTexture,ie),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Rn(C,w,k){if(r.bindRenderbuffer(r.RENDERBUFFER,C),w.depthBuffer){let Q=w.depthTexture,J=Q&&Q.isDepthTexture?Q.type:null,ie=m(w.stencilBuffer,J),ae=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;re(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,gt(w),ie,w.width,w.height):k?r.renderbufferStorageMultisample(r.RENDERBUFFER,gt(w),ie,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,ie,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ae,r.RENDERBUFFER,C)}else{let Q=w.textures;for(let J=0;J<Q.length;J++){let ie=Q[J],ae=s.convert(ie.format,ie.colorSpace),K=s.convert(ie.type),j=v(ie.internalFormat,ae,K,ie.normalized,ie.colorSpace);re(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,gt(w),j,w.width,w.height):k?r.renderbufferStorageMultisample(r.RENDERBUFFER,gt(w),j,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,j,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Gt(C,w,k){let Q=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(w.depthTexture);J.__renderTarget=w;let ie=Q?w.depthTexture.image[0]:w.depthTexture.image;(!J.__webglTexture||ie.width!==w.width||ie.height!==w.height)&&(ie.width=w.width,ie.height=w.height,w.depthTexture.needsUpdate=!0),Q?pe(w.depthTexture,0):fe(w.depthTexture,0);let ae=J.__webglTexture,K=gt(w),j=Q?r.TEXTURE_CUBE_MAP_POSITIVE_X+k:r.TEXTURE_2D,se=w.depthTexture.format===ei?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(w.depthTexture.format===Kn)re(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,se,j,ae,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,se,j,ae,0);else if(w.depthTexture.format===ei)re(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,se,j,ae,0,K):r.framebufferTexture2D(r.FRAMEBUFFER,se,j,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function un(C){let w=n.get(C),k=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let Q=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Q){let J=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Q.removeEventListener("dispose",J)};Q.addEventListener("dispose",J),w.__depthDisposeCallback=J}w.__boundDepthTexture=Q}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(k)for(let Q=0;Q<6;Q++)Gt(w.__webglFramebuffer[Q],C,Q);else C.texture.mipmaps.length>0?Gt(w.__webglFramebuffer[0],C,0):Gt(w.__webglFramebuffer,C,0);else if(k){w.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[Q]),w.__webglDepthbuffer[Q]===void 0)w.__webglDepthbuffer[Q]=r.createRenderbuffer(),Rn(w.__webglDepthbuffer[Q],C,!1);else{let J=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ie=w.__webglDepthbuffer[Q];r.bindRenderbuffer(r.RENDERBUFFER,ie),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,ie)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),Rn(w.__webglDepthbuffer,C,!1);else{let J=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ie=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ie),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,ie)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function mn(C,w,k){let Q=n.get(C);w!==void 0&&pt(Q.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),k!==void 0&&un(C)}function gn(C){let w=C.texture,k=n.get(C),Q=n.get(w);C.addEventListener("dispose",N),R(C);let J=C.textures,ie=C.isWebGLCubeRenderTarget===!0,ae=J.length>1;if(ae||(Q.__webglTexture===void 0&&(Q.__webglTexture=r.createTexture()),Q.__version=w.version,a.memory.textures++),ie){k.__webglFramebuffer=[];for(let K=0;K<6;K++)if(w.mipmaps.length>0){k.__webglFramebuffer[K]=[];for(let j=0;j<w.mipmaps.length;j++)k.__webglFramebuffer[K][j]=r.createFramebuffer()}else k.__webglFramebuffer[K]=r.createFramebuffer()}else{if(w.mipmaps.length>0){k.__webglFramebuffer=[];for(let K=0;K<w.mipmaps.length;K++)k.__webglFramebuffer[K]=r.createFramebuffer()}else k.__webglFramebuffer=r.createFramebuffer();if(ae)for(let K=0,j=J.length;K<j;K++){let se=n.get(J[K]);se.__webglTexture===void 0&&(se.__webglTexture=r.createTexture(),a.memory.textures++)}if(C.samples>0&&re(C)===!1){k.__webglMultisampledFramebuffer=r.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let K=0;K<J.length;K++){let j=J[K];k.__webglColorRenderbuffer[K]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,k.__webglColorRenderbuffer[K]);let se=s.convert(j.format,j.colorSpace),ve=s.convert(j.type),L=v(j.internalFormat,se,ve,j.normalized,j.colorSpace,C.isXRRenderTarget===!0),X=gt(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,X,L,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+K,r.RENDERBUFFER,k.__webglColorRenderbuffer[K])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=r.createRenderbuffer(),Rn(k.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ie){t.bindTexture(r.TEXTURE_CUBE_MAP,Q.__webglTexture),st(r.TEXTURE_CUBE_MAP,w);for(let K=0;K<6;K++)if(w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)pt(k.__webglFramebuffer[K][j],C,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else pt(k.__webglFramebuffer[K],C,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);S(w)?M(r.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(ae){for(let K=0,j=J.length;K<j;K++){let se=J[K],ve=n.get(se),L=r.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(L,ve.__webglTexture),st(L,se),pt(k.__webglFramebuffer,C,se,r.COLOR_ATTACHMENT0+K,L,0),S(se)&&M(L)}t.unbindTexture()}else{let K=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(K,Q.__webglTexture),st(K,w),w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)pt(k.__webglFramebuffer[j],C,w,r.COLOR_ATTACHMENT0,K,j);else pt(k.__webglFramebuffer,C,w,r.COLOR_ATTACHMENT0,K,0);S(w)?M(K):w.mipmaps.length>0&&r.texParameteri(K,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&un(C)}function U(C){let w=C.textures;for(let k=0,Q=w.length;k<Q;k++){let J=w[k];if(S(J)&&J.mipmapsAutoUpdate===!0){let ie=E(C),ae=n.get(J).__webglTexture;t.bindTexture(ie,ae),M(ie),t.unbindTexture()}}}let bn=[];function mt(C){if(C.samples>0){if(re(C)===!1){let w=C.textures,k=C.width,Q=C.height,J=r.COLOR_BUFFER_BIT,ie=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ae=n.get(C),K=w.length>1;if(K)for(let se=0;se<w.length;se++)t.bindFramebuffer(r.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+se,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,ae.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+se,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let se=0;se<w.length;se++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(J|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(J|=r.STENCIL_BUFFER_BIT)),K){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ae.__webglColorRenderbuffer[se]);let ve=n.get(w[se]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ve,0)}r.blitFramebuffer(0,0,k,Q,0,0,k,Q,J,r.NEAREST),c===!0&&(bn.length=0,bn.push(r.COLOR_ATTACHMENT0+se),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&bn.push(ie),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,bn))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),K)for(let se=0;se<w.length;se++){t.bindFramebuffer(r.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+se,r.RENDERBUFFER,ae.__webglColorRenderbuffer[se]);let ve=n.get(w[se]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,ae.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+se,r.TEXTURE_2D,ve,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let w=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function gt(C){return Math.min(i.maxSamples,C.samples)}function re(C){let w=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Dt(C){let w=a.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function De(C,w){let k=C.colorSpace,Q=C.format,J=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==$t&&k!==Ei&&(Ve.getTransfer(k)===it?(Q!==wn||J!==ln)&&Ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ie("WebGLTextures: Unsupported texture color space:",k)),w}function Oe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=je,this.resetTextureUnits=$,this.getTextureUnits=ge,this.setTextureUnits=_e,this.setTexture2D=fe,this.setTexture2DArray=Me,this.setTexture3D=Ce,this.setTextureCube=pe,this.rebindTextures=mn,this.setupRenderTarget=gn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=un,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=re,this.dispose=H}function Ox(r,e){function t(n,i=Ei){let s,a=Ve.getTransfer(i);if(n===ln)return r.UNSIGNED_BYTE;if(n===Po)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Io)return r.UNSIGNED_SHORT_5_5_5_1;if(n===kc)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Bc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uc)return r.BYTE;if(n===Oc)return r.SHORT;if(n===rr)return r.UNSIGNED_SHORT;if(n===Co)return r.INT;if(n===On)return r.UNSIGNED_INT;if(n===sn)return r.FLOAT;if(n===cn)return r.HALF_FLOAT;if(n===Hc)return r.ALPHA;if(n===zc)return r.RGB;if(n===wn)return r.RGBA;if(n===Kn)return r.DEPTH_COMPONENT;if(n===ei)return r.DEPTH_STENCIL;if(n===Lo)return r.RED;if(n===Do)return r.RED_INTEGER;if(n===Gi)return r.RG;if(n===No)return r.RG_INTEGER;if(n===Fo)return r.RGBA_INTEGER;if(n===sa||n===ra||n===aa||n===oa)if(a===it)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===sa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===sa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ra)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===aa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Uo||n===Oo||n===ko||n===Bo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Uo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ko)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ho||n===zo||n===Go||n===Vo||n===Wo||n===la||n===qo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ho||n===zo)return a===it?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Go)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Vo)return s.COMPRESSED_R11_EAC;if(n===Wo)return s.COMPRESSED_SIGNED_R11_EAC;if(n===la)return s.COMPRESSED_RG11_EAC;if(n===qo)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Xo||n===Ko||n===jo||n===Yo||n===Jo||n===Zo||n===$o||n===Qo||n===el||n===tl||n===nl||n===il||n===sl||n===rl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Xo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ko)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$o)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tl)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nl)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===il)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sl)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rl)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===al||n===ol||n===ll)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===al)return a===it?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ol)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ll)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cl||n===hl||n===ca||n===ul)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===cl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ca)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ul)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ps?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var kx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bx=`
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

}`,mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Wr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ht({vertexShader:kx,fragmentShader:Bx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ye(new yt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gh=class extends jn{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,b=null,x=typeof XRWebGLBinding<"u",g=new mh,p={},_=t.getContextAttributes(),S=null,M=null,E=[],v=[],m=new be,y=null,R=null,A=new Et;A.viewport=new tt;let P=new Et;P.viewport=new tt;let N=[A,P],D=new To,O=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let fe=E[Y];return fe===void 0&&(fe=new qs,E[Y]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(Y){let fe=E[Y];return fe===void 0&&(fe=new qs,E[Y]=fe),fe.getGripSpace()},this.getHand=function(Y){let fe=E[Y];return fe===void 0&&(fe=new qs,E[Y]=fe),fe.getHandSpace()};function W(Y){let fe=v.indexOf(Y.inputSource);if(fe===-1)return;let Me=E[fe];Me!==void 0&&(Me.update(Y.inputSource,Y.frame,l||a),Me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",Z);for(let Y=0;Y<E.length;Y++){let fe=v[Y];fe!==null&&(v[Y]=null,E[Y].disconnect(fe))}O=null,H=null,g.reset();for(let Y in p)delete p[Y];if(e.setRenderTarget(S),f=null,u=null,d=null,i=null,M=null,je.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(m.width,m.height,!1),R!==null){let Y=R.camera;Y.fov=R.fov,Y.zoom=R.zoom,Y.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&Ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return b},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",z),i.addEventListener("inputsourceschange",Z),_.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(m),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Ce=null,pe=null;_.depth&&(pe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=_.stencil?ei:Kn,Ce=_.stencil?ps:On);let ke={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(ke),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new Vt(u.textureWidth,u.textureHeight,{format:wn,type:ln,depthTexture:new mi(u.textureWidth,u.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Me={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,Me),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Vt(f.framebufferWidth,f.framebufferHeight,{format:wn,type:ln,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),je.setContext(i),je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(Y){for(let fe=0;fe<Y.removed.length;fe++){let Me=Y.removed[fe],Ce=v.indexOf(Me);Ce>=0&&(v[Ce]=null,E[Ce].disconnect(Me))}for(let fe=0;fe<Y.added.length;fe++){let Me=Y.added[fe],Ce=v.indexOf(Me);if(Ce===-1){for(let ke=0;ke<E.length;ke++)if(ke>=v.length){v.push(Me),Ce=ke;break}else if(v[ke]===null){v[ke]=Me,Ce=ke;break}if(Ce===-1)break}let pe=E[Ce];pe&&pe.connect(Me)}}function q(Y,fe){fe===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(fe.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let fe=Y.near,Me=Y.far;g.texture!==null&&(g.depthNear>0&&(fe=g.depthNear),g.depthFar>0&&(Me=g.depthFar)),D.near=P.near=A.near=fe,D.far=P.far=A.far=Me,(O!==D.near||H!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,H=D.far),D.layers.mask=Y.layers.mask|6,A.layers.mask=D.layers.mask&-5,P.layers.mask=D.layers.mask&-3;let Ce=Y.parent,pe=D.cameras;q(D,Ce);for(let ke=0;ke<pe.length;ke++)q(pe[ke],Ce);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&Y.isPerspectiveCamera&&(R={camera:Y,fov:Y.fov,zoom:Y.zoom}),$(Y,D,Ce)};function $(Y,fe,Me){Me===null?Y.matrix.copy(fe.matrixWorld):(Y.matrix.copy(Me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(fe.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(fe.projectionMatrix),Y.projectionMatrixInverse.copy(fe.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ns*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(Y){c=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(Y){return p[Y]};let ge=null;function _e(Y,fe){if(h=fe.getViewerPose(l||a),b=fe,h!==null){let Me=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Ce=!1;Me.length!==D.cameras.length&&(D.cameras.length=0,Ce=!0);for(let Le=0;Le<Me.length;Le++){let st=Me[Le],ft=null;if(f!==null)ft=f.getViewport(st);else{let zt=d.getViewSubImage(u,st);ft=zt.viewport,Le===0&&(e.setRenderTargetTextures(M,zt.colorTexture,zt.depthStencilTexture),e.setRenderTarget(M))}let Je=N[Le];Je===void 0&&(Je=new Et,Je.layers.enable(Le),Je.viewport=new tt,N[Le]=Je),Je.matrix.fromArray(st.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray(st.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(ft.x,ft.y,ft.width,ft.height),Le===0&&(D.matrix.copy(Je.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ce===!0&&D.cameras.push(Je)}let pe=i.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Le=d.getDepthInformation(Me[0]);Le&&Le.isValid&&Le.texture&&g.init(Le,i.renderState)}if(pe&&pe.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let Le=0;Le<Me.length;Le++){let st=Me[Le].camera;if(st){let ft=p[st];ft||(ft=new Wr,p[st]=ft);let Je=d.getCameraImage(st);ft.sourceTexture=Je}}}}for(let Me=0;Me<E.length;Me++){let Ce=v[Me],pe=E[Me];Ce!==null&&pe!==void 0&&pe.update(Ce,fe,l||a)}ge&&ge(Y,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),b=null}let je=new df;je.setAnimationLoop(_e),this.setAnimationLoop=function(Y){ge=Y},this.dispose=function(){}}},Hx=new Be,Mf=new Ue;Mf.set(-1,0,0,0,1,0,0,0,1);function zx(r,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Zc(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,_,S,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(g,p):p.isMeshLambertMaterial?(s(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(g,p),d(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,M)):p.isMeshMatcapMaterial?(s(g,p),b(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),x(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,_,S):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===nn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===nn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=e.get(p),S=_.envMap,M=_.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(Hx.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Mf),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,_,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=S*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,_){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function b(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Gx(r,e,t,n){let i={},s={};function a(_,S){let M=S.program;n.uniformBlockBinding(_,M,i[_.id])}function o(_,S){let M=i[_.id];M===void 0&&(b(_),M=c(_),i[_.id]=M,_.addEventListener("dispose",g));let E=S.program;n.updateUBOMapping(_,E);let v=e.render.frame;s[_.id]!==v&&(l(_),s[_.id]=v)}function c(_){let S=r.createBuffer(),M=_.__size,E=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,S),r.bufferData(r.UNIFORM_BUFFER,M,E),r.bindBuffer(r.UNIFORM_BUFFER,null),S}function l(_){let S=i[_.id],M=_.uniforms,E=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let v=0,m=M.length;v<m;v++){let y=M[v];if(Array.isArray(y))for(let R=0,A=y.length;R<A;R++)h(y[R],v,R,E);else h(y,v,0,E)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(_,S,M,E){if(u(_,S,M,E)===!0){let v=_.__offset,m=_.value;if(Array.isArray(m)){let y=0;for(let R=0;R<m.length;R++){let A=m[R],P=x(A,!0);d(A,_.__data,y),y+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,_.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,v,_.__data)}}function d(_,S,M){typeof _=="number"||typeof _=="boolean"?S[M]=_:_.isMatrix3?(S[M]=_.elements[0],S[M+1]=_.elements[1],S[M+2]=_.elements[2],S[M+3]=0,S[M+4]=_.elements[3],S[M+5]=_.elements[4],S[M+6]=_.elements[5],S[M+7]=0,S[M+8]=_.elements[6],S[M+9]=_.elements[7],S[M+10]=_.elements[8],S[M+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-M),M):_.toArray(S,M)}function u(_,S,M,E){let v=_.value,m=S+"_"+M;if(Array.isArray(v)){E[m]===void 0&&(E[m]=[]);let y=E[m],R=!1;for(let A=0;A<v.length;A++)f(v[A],y,A)===!0&&(R=!0);return R}return f(v,E,m)}function f(_,S,M){if(S[M]===void 0)return typeof _=="number"||typeof _=="boolean"?S[M]=_:ArrayBuffer.isView(_)?S[M]=_.slice():S[M]=_.clone(),!0;{let E=S[M];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return S[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function b(_){let S=_.uniforms,M=0,E=16;for(let m=0,y=S.length;m<y;m++){let R=Array.isArray(S[m])?S[m]:[S[m]];for(let A=0,P=R.length;A<P;A++){let N=R[A],D=Array.isArray(N.value)?N.value:[N.value],O=Array.isArray(S[m])||Array.isArray(N.value),H=M;for(let z=0,Z=D.length;z<Z;z++){let q=D[z],$=x(q,O),ge=M%E,_e=ge%$.boundary,je=ge+_e;M+=_e,je!==0&&E-je<$.storage&&(M+=E-je),z===0&&(H=M),M+=$.storage}let W=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new W((M-H)/Float32Array.BYTES_PER_ELEMENT),N.__offset=H}}let v=M%E;return v>0&&(M+=E-v),_.__size=M,_.__cache={},this}function x(_,S){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Ae("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(_){let S=_.target;S.removeEventListener("dispose",g),r.deleteBuffer(i[S.id]),delete i[S.id],delete s[S.id]}function p(){for(let _ in i)r.deleteBuffer(i[_]);i={},s={}}return{bind:a,update:o,dispose:p}}var Vx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function Wx(){return ni===null&&(ni=new Js(Vx,16,16,Gi,cn),ni.name="DFG_LUT",ni.minFilter=Ct,ni.magFilter=Ct,ni.wrapS=_n,ni.wrapT=_n,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var xl=class{constructor(e={}){let{canvas:t=Fd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=ln}=e;this.isWebGLRenderer=!0;let b;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=n.getContextAttributes().alpha}else b=a;let x=f,g=new Set([Fo,No,Do]),p=new Set([ln,On,rr,ps,Po,Io]),_=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,v=null,m=[],y=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,N=null,D=null,O=null,H=null;this._outputColorSpace=bt;let W=0,z=0,Z=null,q=-1,$=null,ge=new tt,_e=new tt,je=null,Y=new xe(0),fe=0,Me=t.width,Ce=t.height,pe=1,ke=null,Pt=null,Le=new tt(0,0,Me,Ce),st=new tt(0,0,Me,Ce),ft=!1,Je=new Bi,zt=new uo,St=!1,pn=!1,pt=new Be,Rn=new I,Gt=new tt,un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mn=!1;function gn(){return Z===null?pe:1}let U=n;function bn(T,F){return t.getContext(T,F)}let mt,gt,re,Dt,De,Oe,C,w,k,Q,J,ie,ae,K,j,se,ve,L,X,ee,ne,ce,he;try{let T={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",ue,!1),U===null){let F="webgl2";if(U=bn(F,T),U===null)throw bn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ne()}catch(T){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),Ie("WebGLRenderer: "+T.message),T}function Ne(){mt=new tb(U),mt.init(),ne=new Ox(U,mt),gt=new W0(U,mt,e,ne),re=new Fx(U,mt),gt.reversedDepthBuffer&&u&&re.buffers.depth.setReversed(!0),D=U.createFramebuffer(),O=U.createFramebuffer(),H=U.createFramebuffer(),Dt=new sb(U),De=new yx,Oe=new Ux(U,mt,re,De,gt,ne,Dt),C=new eb(A),w=new im(U),ce=new G0(U,w),k=new nb(U,w,Dt,ce),Q=new ab(U,k,w,ce,Dt),L=new rb(U,gt,Oe),j=new q0(De),J=new vx(A,C,mt,gt,ce,j),ie=new zx(A,De),ae=new Sx,K=new Cx(mt),ve=new z0(A,C,re,Q,b,c),se=new Nx(A,Q,gt),he=new Gx(U,Dt,gt,re),X=new V0(U,mt,Dt),ee=new ib(U,mt,Dt),Dt.programs=J.programs,A.capabilities=gt,A.extensions=mt,A.properties=De,A.renderLists=ae,A.shadowMap=se,A.state=re,A.info=Dt}x!==ln&&(R=new lb(x,t.width,t.height,o,i,s));let te=new gh(A,U);this.xr=te,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=mt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=mt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(T){T===void 0||T===pe||(pe=T,this.setSize(Me,Ce,!1))},this.getSize=function(T){return T.set(Me,Ce)},this.setSize=function(T,F,V=!0){if(te.isPresenting){Ae("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=T,Ce=F,t.width=Math.floor(T*pe),t.height=Math.floor(F*pe),V===!0&&(t.style.width=T+"px",t.style.height=F+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(Me*pe,Ce*pe).floor()},this.setDrawingBufferSize=function(T,F,V){Me=T,Ce=F,pe=V,t.width=Math.floor(T*V),t.height=Math.floor(F*V),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(x===ln){Ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){Ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ge)},this.getViewport=function(T){return T.copy(Le)},this.setViewport=function(T,F,V,B){T.isVector4?Le.set(T.x,T.y,T.z,T.w):Le.set(T,F,V,B),re.viewport(ge.copy(Le).multiplyScalar(gn()).round())},this.getScissor=function(T){return T.copy(st)},this.setScissor=function(T,F,V,B){T.isVector4?st.set(T.x,T.y,T.z,T.w):st.set(T,F,V,B),re.scissor(_e.copy(st).multiplyScalar(gn()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(T){re.setScissorTest(ft=T)},this.setOpaqueSort=function(T){ke=T},this.setTransparentSort=function(T){Pt=T},this.getClearColor=function(T){return T.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,V=!0){let B=0;if(T){let G=!1;if(Z!==null){let oe=Z.texture.format;G=g.has(oe)}if(G){let oe=Z.texture.type,Se=p.has(oe),le=ve.getClearColor(),me=ve.getClearAlpha(),Re=le.r,Fe=le.g,Ze=le.b;Se?(_[0]=Re,_[1]=Fe,_[2]=Ze,_[3]=me,U.clearBufferuiv(U.COLOR,0,_)):(S[0]=Re,S[1]=Fe,S[2]=Ze,S[3]=me,U.clearBufferiv(U.COLOR,0,S))}else B|=U.COLOR_BUFFER_BIT}F&&(B|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(B|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&U.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),N=T},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),R!==null&&R.dispose(),ve.dispose(),ae.dispose(),K.dispose(),Oe.dispose(),De.dispose(),C.dispose(),Q.dispose(),k.dispose(),ce.dispose(),he.dispose(),J.dispose(),te.dispose(),te.removeEventListener("sessionstart",tu),te.removeEventListener("sessionend",nu),Xi.stop()};function He(T){T.preventDefault(),Nr("WebGLRenderer: Context Lost."),P=!0}function Te(){Nr("WebGLRenderer: Context Restored."),P=!1;let T=Dt.autoReset,F=se.enabled,V=se.autoUpdate,B=se.needsUpdate,G=se.type;Ne(),Dt.autoReset=T,se.enabled=F,se.autoUpdate=V,se.needsUpdate=B,se.type=G}function ue(T){Ie("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ze(T){let F=T.target;F.removeEventListener("dispose",ze),It(F)}function It(T){Cn(T),De.remove(T)}function Cn(T){let F=De.get(T).programs;F!==void 0&&(F.forEach(function(V){J.releaseProgram(V)}),(T.isShaderMaterial||T.isNodeMaterial)&&J.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,V,B,G,oe){F===null&&(F=un);let Se=G.isMesh&&G.matrixWorld.determinantAffine()<0,le=Jf(T,F,V,B,G);re.setMaterial(B,Se);let me=V.index,Re=1;if(B.wireframe===!0){if(me=k.getWireframeAttribute(V),me===void 0)return;Re=2}let Fe=V.drawRange,Ze=V.attributes.position,Ee=Fe.start*Re,Xe=(Fe.start+Fe.count)*Re;oe!==null&&(Ee=Math.max(Ee,oe.start*Re),Xe=Math.min(Xe,(oe.start+oe.count)*Re)),me!==null?(Ee=Math.max(Ee,0),Xe=Math.min(Xe,me.count)):Ze!=null&&(Ee=Math.max(Ee,0),Xe=Math.min(Xe,Ze.count));let wt=Xe-Ee;if(wt<0||wt===1/0)return;ce.setup(G,B,le,V,me);let ot,rt=X;if(me!==null&&(ot=w.get(me),rt=ee,rt.setIndex(ot)),G.isMesh)B.wireframe===!0?(re.setLineWidth(B.wireframeLinewidth*gn()),rt.setMode(U.LINES)):rt.setMode(U.TRIANGLES);else if(G.isLine){let qt=B.linewidth;qt===void 0&&(qt=1),re.setLineWidth(qt*gn()),G.isLineSegments?rt.setMode(U.LINES):G.isLineLoop?rt.setMode(U.LINE_LOOP):rt.setMode(U.LINE_STRIP)}else G.isPoints?rt.setMode(U.POINTS):G.isSprite&&rt.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(mt.get("WEBGL_multi_draw"))rt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let qt=G._multiDrawStarts,we=G._multiDrawCounts,Jt=G._multiDrawCount,nt=me?w.get(me).bytesPerElement:1,Ki=De.get(B).currentProgram.getUniforms();for(let Xt=0;Xt<Jt;Xt++)Ki.setValue(U,"_gl_DrawID",Xt),rt.render(qt[Xt]/nt,we[Xt])}else if(G.isInstancedMesh)rt.renderInstances(Ee,wt,G.count);else if(V.isInstancedBufferGeometry){let qt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,we=Math.min(V.instanceCount,qt);rt.renderInstances(Ee,wt,we)}else rt.render(Ee,wt)};function eu(T,F,V,B){N!==null&&T.isNodeMaterial&&N.setObject(B,T),St===!0&&j.setState(T,V,!1),T.transparent===!0&&T.side===dt&&T.forceSinglePass===!1?(T.side=nn,T.needsUpdate=!0,br(T,F,B),T.side=Zn,T.needsUpdate=!0,br(T,F,B),T.side=dt):br(T,F,B)}this.compile=function(T,F,V=null){V===null&&(V=T),N!==null&&N.renderStart(T,F,V),v=K.get(V),v.init(F),y.push(v),V.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(v.pushLight(G),G.castShadow&&v.pushShadow(G))}),T!==V&&T.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(v.pushLight(G),G.castShadow&&v.pushShadow(G))}),v.setupLights(),N!==null&&N.updateLights(v.state.lightsArray),pn=this.localClippingEnabled,St=j.init(this.clippingPlanes,pn),St===!0&&j.setGlobalState(this.clippingPlanes,F),N!==null&&se.render(v.state.shadowsArray,V,F);let B=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let oe=G.material;if(oe)if(Array.isArray(oe))for(let Se=0;Se<oe.length;Se++){let le=oe[Se];eu(le,V,F,G),B.add(le)}else eu(oe,V,F,G),B.add(oe)}),v=y.pop(),N!==null&&N.renderEnd(),B},this.compileAsync=function(T,F,V=null){let B=this.compile(T,F,V);return new Promise(G=>{function oe(){if(B.forEach(function(Se){let me=De.get(Se).currentProgram;(me===void 0||me.isReady())&&B.delete(Se)}),B.size===0){G(T);return}setTimeout(oe,10)}mt.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Ul=null;function jf(T){Ul&&Ul(T)}function tu(){Xi.stop()}function nu(){Xi.start()}let Xi=new df;Xi.setAnimationLoop(jf),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(T){Ul=T,te.setAnimationLoop(T),T===null?Xi.stop():Xi.start()},te.addEventListener("sessionstart",tu),te.addEventListener("sessionend",nu),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){Ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(T,F);let V=te.enabled===!0&&te.isPresenting===!0,B=R!==null&&(Z===null||V)&&R.begin(A,Z);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(F),F=te.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,F,Z),v=K.get(T,y.length),v.init(F),v.state.textureUnits=Oe.getTextureUnits(),y.push(v),pt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?zt.setFromArrayCamera(F):Je.setFromProjectionMatrix(pt,vn,F.reversedDepth),pn=this.localClippingEnabled,St=j.init(this.clippingPlanes,pn),E=ae.get(T,m.length),E.init(),m.push(E),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){let Se=A.xr.getDepthSensingMesh();Se!==null&&Ol(Se,F,-1/0,A.sortObjects)}Ol(T,F,0,A.sortObjects),E.finish(),N!==null&&N.updateLights(v.state.lightsArray),A.sortObjects===!0&&E.sort(ke,Pt),mn=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,mn&&ve.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),St===!0&&j.beginShadows();let G=v.state.shadowsArray;if(se.render(G,T,F),St===!0&&j.endShadows(),(B&&R.hasRenderPass())===!1){let Se=E.opaque,le=E.transmissive;if(v.setupLights(),F.isArrayCamera){let me=F.cameras;if(le.length>0)for(let Re=0,Fe=me.length;Re<Fe;Re++){let Ze=me[Re];su(Se,le,T,Ze)}mn&&ve.render(T);for(let Re=0,Fe=me.length;Re<Fe;Re++){let Ze=me[Re];iu(E,T,Ze,Ze.viewport)}}else le.length>0&&su(Se,le,T,F),mn&&ve.render(T),iu(E,T,F)}Z!==null&&z===0&&(Oe.updateMultisampleRenderTarget(Z),Oe.updateRenderTargetMipmap(Z)),B&&R.end(A),T.isScene===!0&&T.onAfterRender(A,T,F),ce.resetDefaultState(),q=-1,$=null,y.pop(),y.length>0?(v=y[y.length-1],Oe.setTextureUnits(v.state.textureUnits),St===!0&&j.setGlobalState(A.clippingPlanes,v.state.camera)):v=null,m.pop(),m.length>0?E=m[m.length-1]:E=null,N!==null&&N.renderEnd()};function Ol(T,F,V,B){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)v.pushLight(T),T.castShadow&&v.pushShadow(T);else if(T.isSprite){let Se=F.isArrayCamera?zt:Je;if(!T.frustumCulled||T.intersectsFrustum(Se)){B&&Gt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(pt);let le=Q.update(T),me=T.material;me.visible&&E.push(T,le,me,V,Gt.z,null,F)}}else if(T.isMesh||T.isLine||T.isPoints){let Se=F.isArrayCamera?zt:Je;if(!T.frustumCulled||T.intersectsFrustum(Se)){let le=Q.update(T),me=T.material;if(B&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Gt.copy(T.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),Gt.copy(le.boundingSphere.center)),Gt.applyMatrix4(T.matrixWorld).applyMatrix4(pt)),Array.isArray(me)){let Re=le.groups;for(let Fe=0,Ze=Re.length;Fe<Ze;Fe++){let Ee=Re[Fe],Xe=me[Ee.materialIndex];Xe&&Xe.visible&&E.push(T,le,Xe,V,Gt.z,Ee,F)}}else me.visible&&E.push(T,le,me,V,Gt.z,null,F)}}}let oe=T.children;for(let Se=0,le=oe.length;Se<le;Se++)Ol(oe[Se],F,V,B)}function iu(T,F,V,B){let{opaque:G,transmissive:oe,transparent:Se}=T;v.setupLightsView(V),St===!0&&j.setGlobalState(A.clippingPlanes,V),B&&re.viewport(ge.copy(B)),G.length>0&&xa(G,F,V),oe.length>0&&xa(oe,F,V),Se.length>0&&xa(Se,F,V),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function su(T,F,V,B){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[B.id]===void 0){let Ee=mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[B.id]=new Vt(1,1,{generateMipmaps:!0,type:Ee?cn:ln,minFilter:Qn,samples:Math.max(4,gt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ve.workingColorSpace})}let oe=v.state.transmissionRenderTarget[B.id],Se=B.viewport||ge;oe.setSize(Se.z*A.transmissionResolutionScale,Se.w*A.transmissionResolutionScale);let le=A.getRenderTarget(),me=A.getActiveCubeFace(),Re=A.getActiveMipmapLevel();A.setRenderTarget(oe),A.getClearColor(Y),fe=A.getClearAlpha(),fe<1&&A.setClearColor(16777215,.5),A.clear(),mn&&ve.render(V);let Fe=A.toneMapping;A.toneMapping=$n;let Ze=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),v.setupLightsView(B),St===!0&&j.setGlobalState(A.clippingPlanes,B),xa(T,V,B),Oe.updateMultisampleRenderTarget(oe),Oe.updateRenderTargetMipmap(oe),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let Xe=0,wt=F.length;Xe<wt;Xe++){let ot=F[Xe],{object:rt,geometry:qt,material:we,group:Jt}=ot;if(we.side===dt&&rt.layers.test(B.layers)){let nt=we.side;we.side=nn,we.needsUpdate=!0,ru(rt,V,B,qt,we,Jt),we.side=nt,we.needsUpdate=!0,Ee=!0}}Ee===!0&&(Oe.updateMultisampleRenderTarget(oe),Oe.updateRenderTargetMipmap(oe))}A.setRenderTarget(le,me,Re),A.setClearColor(Y,fe),Ze!==void 0&&(B.viewport=Ze),A.toneMapping=Fe}function xa(T,F,V){let B=F.isScene===!0?F.overrideMaterial:null;for(let G=0,oe=T.length;G<oe;G++){let Se=T[G],{object:le,geometry:me,group:Re}=Se,Fe=Se.material;Fe.allowOverride===!0&&B!==null&&(Fe=B),le.layers.test(V.layers)&&ru(le,F,V,me,Fe,Re)}}function ru(T,F,V,B,G,oe){N!==null&&G.isNodeMaterial&&N.setObject(T,G),T.onBeforeRender(A,F,V,B,G,oe),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(A,F,V,B,T,oe),G.transparent===!0&&G.side===dt&&G.forceSinglePass===!1?(G.side=nn,G.needsUpdate=!0,A.renderBufferDirect(V,F,B,G,T,oe),G.side=Zn,G.needsUpdate=!0,A.renderBufferDirect(V,F,B,G,T,oe),G.side=dt):A.renderBufferDirect(V,F,B,G,T,oe),T.onAfterRender(A,F,V,B,G,oe)}function au(T){let F=0;for(let V of T)V.texture!==null&&F++;return F}function br(T,F,V){F.isScene!==!0&&(F=un);let B=De.get(T),G=v.state.lights,oe=v.state.shadowsArray,Se=G.state.version,le=J.getParameters(T,G.state,oe,F,V,v.state.lightProbeGridArray),me=J.getProgramCacheKey(le),Re=B.programs;B.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,B.fog=F.fog;let Fe=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;B.envMap=C.get(T.envMap||B.environment,Fe),B.envMapRotation=B.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Re===void 0&&(T.addEventListener("dispose",ze),Re=new Map,B.programs=Re,B.programVariants=new Map);let Ze=Re.get(me);if(Ze!==void 0){if(B.currentProgram===Ze&&B.lightsStateVersion===Se)return lu(T,le),Ze}else le.uniforms=J.getUniforms(T),N!==null&&T.isNodeMaterial&&N.build(T,V,le),T.onBeforeCompile(le,A),Ze=J.acquireProgram(le,me),Re.set(me,Ze),B.uniforms=le.uniforms;let Ee=B.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ee.clippingPlanes=j.uniform),lu(T,le),B.needsLights=$f(T),B.lightsStateVersion=Se,B.needsLights&&(Ee.ambientLightColor.value=G.state.ambient,Ee.sunLights.value=G.state.sun,Ee.sunLightShadows.value=G.state.sunShadow,Ee.directionalLights.value=G.state.directional,Ee.directionalLightShadows.value=G.state.directionalShadow,Ee.spotLights.value=G.state.spot,Ee.spotLightShadows.value=G.state.spotShadow,Ee.rectAreaLights.value=G.state.rectArea,Ee.ltc_1.value=G.state.rectAreaLTC1,Ee.ltc_2.value=G.state.rectAreaLTC2,Ee.pointLights.value=G.state.point,Ee.pointLightShadows.value=G.state.pointShadow,Ee.hemisphereLights.value=G.state.hemi,Ee.sunShadowMatrix.value=G.state.sunShadowMatrix,Ee.sunShadowCascade.value=G.state.sunShadowCascade,Ee.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ee.spotLightMatrix.value=G.state.spotLightMatrix,Ee.spotLightMap.value=G.state.spotLightMap,Ee.pointShadowMatrix.value=G.state.pointShadowMatrix),B.numLightProbeGrids=au(v.state.lightProbeGridArray),B.currentProgram=Ze,B.uniformsList=null,Ze}function Yf(T,F,V,B,G){let oe=De.get(T),Se=oe.currentProgram.id+","+B+","+G,le=oe.programVariants.get(Se);return le===void 0?(le=br(T,F,V),oe.programVariants.set(Se,le)):(oe.currentProgram=le,oe.uniformsList=null,oe.outputColorSpace=B,oe.toneMapping=G),le}function ou(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=or.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function lu(T,F){let V=De.get(T);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function Jf(T,F,V,B,G){F.isScene!==!0&&(F=un),Oe.resetTextureUnits();let oe=F.fog,Se=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?F.environment:null,le=Z===null?A.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Ve.workingColorSpace,me=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Re=C.get(B.envMap||Se,me),Fe=B.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ze=!!V.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ee=!!V.morphAttributes.position,Xe=!!V.morphAttributes.normal,wt=!!V.morphAttributes.color,ot=$n;B.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(ot=A.toneMapping);let rt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,qt=rt!==void 0?rt.length:0,we=De.get(B),Jt=v.state.lights;if(St===!0&&(pn===!0||T!==$)){let ut=T===$&&B.id===q;j.setState(B,T,ut)}let nt=!1,Ki=!1;B.version===we.__version?we.needsLights&&we.lightsStateVersion!==Jt.state.version||G.isBatchedMesh&&we.batching===!1||!G.isBatchedMesh&&we.batching===!0||G.isBatchedMesh&&we.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&we.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&we.instancing===!1||!G.isInstancedMesh&&we.instancing===!0||G.isSkinnedMesh&&we.skinning===!1||!G.isSkinnedMesh&&we.skinning===!0||G.isInstancedMesh&&we.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&we.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&we.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&we.instancingMorph===!1&&G.morphTexture!==null||we.envMap!==Re||B.fog===!0&&we.fog!==oe||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==j.numPlanes||we.numIntersection!==j.numIntersection)||we.vertexAlphas!==Fe||we.vertexTangents!==Ze||we.morphTargets!==Ee||we.morphNormals!==Xe||we.morphColors!==wt||we.morphTargetsCount!==qt||we.numLightProbeGrids!==au(v.state.lightProbeGridArray)?nt=!0:(we.outputColorSpace!==le||we.toneMapping!==ot)&&(Ki=!0):(nt=!0,we.__version=B.version);let Xt=we.currentProgram;(nt===!0||Ki===!0)&&(Xt=Ki===!0?Yf(B,F,G,le,ot):br(B,F,G),N&&B.isNodeMaterial&&N.onUpdateProgram(B,Xt,we));let _a=!1,Ci=!1,ji=!1,et=Xt.getUniforms(),Bt=we.uniforms;if(re.useProgram(Xt.program)&&(_a=!0,Ci=!0,ji=!0),B.id!==q&&(q=B.id,Ci=!0),_a||$!==T){re.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),et.setValue(U,"projectionMatrix",T.projectionMatrix),et.setValue(U,"viewMatrix",T.matrixWorldInverse);let Nt=et.map.cameraPosition;Nt!==void 0&&Nt.setValue(U,Rn.setFromMatrixPosition(T.matrixWorld)),gt.logarithmicDepthBuffer&&et.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&et.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),$!==T&&($=T,Ci=!0,ji=!0)}if(we.needsLights&&(Jt.state.sunShadowMap.length>0&&et.setValue(U,"sunShadowMap",Jt.state.sunShadowMap,Oe),Jt.state.directionalShadowMap.length>0&&et.setValue(U,"directionalShadowMap",Jt.state.directionalShadowMap,Oe),Jt.state.spotShadowMap.length>0&&et.setValue(U,"spotShadowMap",Jt.state.spotShadowMap,Oe),Jt.state.pointShadowMap.length>0&&et.setValue(U,"pointShadowMap",Jt.state.pointShadowMap,Oe)),G.isSkinnedMesh){et.setOptional(U,G,"bindMatrix"),et.setOptional(U,G,"bindMatrixInverse");let ut=G.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),et.setValue(U,"boneTexture",ut.boneTexture,Oe))}G.isBatchedMesh&&(et.setOptional(U,G,"batchingTexture"),et.setValue(U,"batchingTexture",G._matricesTexture,Oe),et.setOptional(U,G,"batchingIdTexture"),et.setValue(U,"batchingIdTexture",G._indirectTexture,Oe),et.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&et.setValue(U,"batchingColorTexture",G._colorsTexture,Oe));let Pn=V.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&L.update(G,V,Xt),(Ci||we.receiveShadow!==G.receiveShadow)&&(we.receiveShadow=G.receiveShadow,et.setValue(U,"receiveShadow",G.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&F.environment!==null&&(Bt.envMapIntensity.value=F.environmentIntensity),Bt.dfgLUT!==void 0&&(Bt.dfgLUT.value=Wx()),Ci){if(et.setValue(U,"toneMappingExposure",A.toneMappingExposure),we.needsLights&&Zf(Bt,ji),oe&&B.fog===!0&&ie.refreshFogUniforms(Bt,oe),ie.refreshMaterialUniforms(Bt,B,pe,Ce,v.state.transmissionRenderTarget[T.id]),we.needsLights&&we.numLightProbeGrids>0){let ut=M,Nt=0;for(let Gn of v.state.lightProbeGridArray)Gn.texture!==null&&(ut.textures[Nt]=Gn.texture,ut.min[Nt]=Gn.boundingBox.min,ut.max[Nt]=Gn.boundingBox.max,ut.resolution[Nt]=Gn.resolution,ut.intensity[Nt]=Gn.intensity,Nt++);for(let Gn in ut)ut[Gn].length=Nt;Bt.probesSH.value=ut.textures,Bt.probesMin.value=ut.min,Bt.probesMax.value=ut.max,Bt.probesResolution.value=ut.resolution,Bt.probesIntensity.value=ut.intensity}or.upload(U,ou(we),Bt,Oe)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(or.upload(U,ou(we),Bt,Oe),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&et.setValue(U,"center",G.center),et.setValue(U,"modelViewMatrix",G.modelViewMatrix),et.setValue(U,"normalMatrix",G.normalMatrix),et.setValue(U,"modelMatrix",G.matrixWorld),B.uniformsGroups!==void 0){let ut=B.uniformsGroups;for(let Nt=0,Gn=ut.length;Nt<Gn;Nt++){let hu=ut[Nt];he.update(hu,Xt),he.bind(hu,Xt)}}return Xt}function Zf(T,F){T.ambientLightColor.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function $f(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(T,F,V){let B=De.get(T);B.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),De.get(T.texture).__webglTexture=F,De.get(T.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:V,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let V=De.get(T);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,V=0){Z=T,W=F,z=V;let B=null,G=!1,oe=!1;if(T){let le=De.get(T);if(le.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(U.FRAMEBUFFER,le.__webglFramebuffer),ge.copy(T.viewport),_e.copy(T.scissor),je=T.scissorTest,re.viewport(ge),re.scissor(_e),re.setScissorTest(je),q=-1;return}else if(le.__webglFramebuffer===void 0)Oe.setupRenderTarget(T);else if(le.__hasExternalTextures)Oe.rebindTextures(T,De.get(T.texture).__webglTexture,De.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Fe=T.depthTexture;if(le.__boundDepthTexture!==Fe){if(Fe!==null&&De.has(Fe)&&(T.width!==Fe.image.width||T.height!==Fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(T)}}let me=T.texture;(me.isData3DTexture||me.isDataArrayTexture||me.isCompressedArrayTexture)&&(oe=!0);let Re=De.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Re[F])?B=Re[F][V]:B=Re[F],G=!0):T.samples>0&&Oe.useMultisampledRTT(T)===!1?B=De.get(T).__webglMultisampledFramebuffer:Array.isArray(Re)?B=Re[V]:B=Re,ge.copy(T.viewport),_e.copy(T.scissor),je=T.scissorTest}else ge.copy(Le).multiplyScalar(pe).round(),_e.copy(st).multiplyScalar(pe).round(),je=ft;if(V!==0&&(B=D),re.bindFramebuffer(U.FRAMEBUFFER,B)&&re.drawBuffers(T,B),re.viewport(ge),re.scissor(_e),re.setScissorTest(je),G){let le=De.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,le.__webglTexture,V)}else if(oe){let le=F;for(let me=0;me<T.textures.length;me++){let Re=De.get(T.textures[me]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+me,Re.__webglTexture,V,le)}}else if(T!==null&&V!==0){let le=De.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,le.__webglTexture,V)}q=-1};function cu(T){let F=De.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=gt.textureFormatReadable(T.format),F.__typeReadable=gt.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,V,B,G,oe,Se,le=0){if(!(T&&T.isWebGLRenderTarget)){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=De.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Se!==void 0&&(me=me[Se]),Array.isArray(me)&&(me=me[0]),me){let Re=re.getBoundFramebuffer(U.READ_FRAMEBUFFER);re.bindFramebuffer(U.READ_FRAMEBUFFER,me);try{let Fe=T.textures[le],Ze=Fe.format,Ee=Fe.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+le);let Xe=cu(Fe);if(Xe.__formatReadable===!1){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-B&&V>=0&&V<=T.height-G&&U.readPixels(F,V,B,G,ne.convert(Ze),ne.convert(Ee),oe)}finally{re.bindFramebuffer(U.READ_FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(T,F,V,B,G,oe,Se,le=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=De.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Se!==void 0&&(me=me[Se]),Array.isArray(me)&&(me=me[0]),me)if(F>=0&&F<=T.width-B&&V>=0&&V<=T.height-G){let Re=re.getBoundFramebuffer(U.READ_FRAMEBUFFER);re.bindFramebuffer(U.READ_FRAMEBUFFER,me);let Fe=T.textures[le],Ze=Fe.format,Ee=Fe.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+le);let Xe=cu(Fe);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,wt),U.bufferData(U.PIXEL_PACK_BUFFER,oe.byteLength,U.STREAM_READ),U.readPixels(F,V,B,G,ne.convert(Ze),ne.convert(Ee),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),re.bindFramebuffer(U.READ_FRAMEBUFFER,Re);let ot=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Od(U,ot,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,wt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,oe),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(wt),U.deleteSync(ot),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,V=0){let B=Math.pow(2,-V),G=Math.floor(T.image.width*B),oe=Math.floor(T.image.height*B),Se=F!==null?F.x:0,le=F!==null?F.y:0;Oe.setTexture2D(T,0),re.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,V,0,0,Se,le,G,oe),re.unbindTexture()},this.copyTextureToTexture=function(T,F,V=null,B=null,G=0,oe=0){let Se,le,me,Re,Fe,Ze,Ee,Xe,wt,ot=T.isCompressedTexture?T.mipmaps[oe]:T.image;if(V!==null)Se=V.max.x-V.min.x,le=V.max.y-V.min.y,me=V.isBox3?V.max.z-V.min.z:1,Re=V.min.x,Fe=V.min.y,Ze=V.isBox3?V.min.z:0;else{let et=Math.pow(2,-G);Se=Math.floor(T.width*et),le=Math.floor(T.height*et),T.isDataArrayTexture?me=ot.depth:T.isData3DTexture?me=Math.floor(ot.depth*et):me=1,Re=0,Fe=0,Ze=0}B!==null?(Ee=B.x,Xe=B.y,wt=B.z):(Ee=0,Xe=0,wt=0);let rt=ne.convert(F.format),qt=ne.convert(F.type),we;F.isData3DTexture?(Oe.setTexture3D(F,0),we=U.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Oe.setTexture2DArray(F,0),we=U.TEXTURE_2D_ARRAY):(Oe.setTexture2D(F,0),we=U.TEXTURE_2D),re.activeTexture(U.TEXTURE0),re.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),re.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),re.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);let Jt=re.getParameter(U.UNPACK_ROW_LENGTH),nt=re.getParameter(U.UNPACK_IMAGE_HEIGHT),Ki=re.getParameter(U.UNPACK_SKIP_PIXELS),Xt=re.getParameter(U.UNPACK_SKIP_ROWS),_a=re.getParameter(U.UNPACK_SKIP_IMAGES);re.pixelStorei(U.UNPACK_ROW_LENGTH,ot.width),re.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ot.height),re.pixelStorei(U.UNPACK_SKIP_PIXELS,Re),re.pixelStorei(U.UNPACK_SKIP_ROWS,Fe),re.pixelStorei(U.UNPACK_SKIP_IMAGES,Ze);let Ci=T.isDataArrayTexture||T.isData3DTexture,ji=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let et=De.get(T),Bt=De.get(F),Pn=De.get(et.__renderTarget),ut=De.get(Bt.__renderTarget);re.bindFramebuffer(U.READ_FRAMEBUFFER,Pn.__webglFramebuffer),re.bindFramebuffer(U.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let Nt=0;Nt<me;Nt++)Ci&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,De.get(T).__webglTexture,G,Ze+Nt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,De.get(F).__webglTexture,oe,wt+Nt)),U.blitFramebuffer(Re,Fe,Re+Se,Fe+le,Ee,Xe,Ee+Se,Xe+le,U.DEPTH_BUFFER_BIT,U.NEAREST);re.bindFramebuffer(U.READ_FRAMEBUFFER,null),re.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||T.isRenderTargetTexture||De.has(T)){let et=De.get(T),Bt=De.get(F);re.bindFramebuffer(U.READ_FRAMEBUFFER,O),re.bindFramebuffer(U.DRAW_FRAMEBUFFER,H);for(let Pn=0;Pn<me;Pn++)Ci?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,et.__webglTexture,G,Ze+Pn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,et.__webglTexture,G),ji?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Bt.__webglTexture,oe,wt+Pn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Bt.__webglTexture,oe),G!==0?U.blitFramebuffer(Re,Fe,Re+Se,Fe+le,Ee,Xe,Ee+Se,Xe+le,U.COLOR_BUFFER_BIT,U.NEAREST):ji?U.copyTexSubImage3D(we,oe,Ee,Xe,wt+Pn,Re,Fe,Se,le):U.copyTexSubImage2D(we,oe,Ee,Xe,Re,Fe,Se,le);re.bindFramebuffer(U.READ_FRAMEBUFFER,null),re.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ji?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(we,oe,Ee,Xe,wt,Se,le,me,rt,qt,ot.data):F.isCompressedArrayTexture?U.compressedTexSubImage3D(we,oe,Ee,Xe,wt,ot.width,ot.height,me,rt,ot.data):U.texSubImage3D(we,oe,Ee,Xe,wt,Se,le,me,rt,qt,ot):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,oe,Ee,Xe,Se,le,rt,qt,ot.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,oe,Ee,Xe,ot.width,ot.height,rt,ot.data):U.texSubImage2D(U.TEXTURE_2D,oe,Ee,Xe,Se,le,rt,qt,ot);re.pixelStorei(U.UNPACK_ROW_LENGTH,Jt),re.pixelStorei(U.UNPACK_IMAGE_HEIGHT,nt),re.pixelStorei(U.UNPACK_SKIP_PIXELS,Ki),re.pixelStorei(U.UNPACK_SKIP_ROWS,Xt),re.pixelStorei(U.UNPACK_SKIP_IMAGES,_a),oe===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&U.generateMipmap(we),re.unbindTexture()},this.initRenderTarget=function(T){De.get(T).__webglFramebuffer===void 0&&Oe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Oe.setTextureCube(T,0):T.isData3DTexture?Oe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Oe.setTexture2DArray(T,0):Oe.setTexture2D(T,0),re.unbindTexture()},this.resetState=function(){W=0,z=0,Z=null,re.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ve._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ve._getUnpackColorSpace()}};var qx=new Float64Array(1),oM=new Int32Array(qx.buffer);function bh(r,e){if(e===Gc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===ar||e===ha){let t=r.getIndex();if(t===null){let s=[],a=r.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)s.push(o);r.setIndex(s),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===ar)for(let s=1;s<=n;s++)i.push(t.getX(0)),i.push(t.getX(s)),i.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(i.push(t.getX(s)),i.push(t.getX(s+1)),i.push(t.getX(s+2))):(i.push(t.getX(s+2)),i.push(t.getX(s+1)),i.push(t.getX(s)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}function Sf(r){let e=new Map,t=new Map,n=r.clone();return wf(r,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let s=i,a=e.get(i),o=a.skeleton.bones;s.skeleton=a.skeleton.clone(),s.bindMatrix.copy(a.bindMatrix),s.skeleton.bones=o.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),n}function wf(r,e,t){t(r,e);for(let n=0;n<r.children.length;n++)wf(r.children[n],e.children[n],t)}var yl=class extends Jn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new wh(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new Rh(t)}),this.register(function(t){return new Ch(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new Ih(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new Lh(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new Dh(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new Ml(t,qe.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ml(t,qe.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new kh(t)})}load(e,t,n,i){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Si.extractUrlBase(e);a=Si.resolveURL(l,this.path)}else a=Si.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){i?i(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Qs(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,a={},o={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Cf){try{a[qe.KHR_BINARY_GLTF]=new Bh(e)}catch(d){i&&i(d);return}s=JSON.parse(a[qe.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Xh(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let d=s.extensionsUsed[h],u=s.extensionsRequired||[];switch(d){case qe.KHR_MATERIALS_UNLIT:a[d]=new Mh;break;case qe.KHR_DRACO_MESH_COMPRESSION:a[d]=new Hh(s,this.dracoLoader);break;case qe.KHR_TEXTURE_TRANSFORM:a[d]=new zh;break;case qe.KHR_MESH_QUANTIZATION:a[d]=new Gh;break;default:u.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function Xx(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}function Mt(r,e,t){let n=r.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},yh=class{constructor(e){this.parser=e,this.name=qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,h=new xe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],$t);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new $r(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new yi(h),l.distance=d;break;case"spot":l=new hs(h),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),si(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Mh=class{constructor(){this.name=qe.KHR_MATERIALS_UNLIT}getMaterialType(){return _t}extendParams(e,t,n){let i=[];e.color=new xe(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],$t),e.opacity=a[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,bt))}return Promise.all(i)}},Sh=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Mt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},wh=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Mt(this.parser,e,this.name)!==null?tn:null}extendMaterialParams(e,t){let n=Mt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new be(s,s)}return Promise.all(i)}},Eh=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Mt(this.parser,e,this.name)!==null?tn:null}extendMaterialParams(e,t){let n=Mt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},Th=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Mt(this.parser,e,this.name)!==null?tn:null}extendMaterialParams(e,t){let n=Mt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Ah=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Mt(this.parser,e,this.name)!==null?tn:null}extendMaterialParams(e,t){let n=Mt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},Rh=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_SHEEN}getMaterialType(e){return Mt(this.parser,e,this.name)!==null?tn:null}extendMaterialParams(e,t){let n=Mt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new xe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],$t)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,bt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},Ch=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Mt(this.parser,e,this.name)!==null?tn:null}extendMaterialParams(e,t){let n=Mt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},Ph=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_VOLUME}getMaterialType(e){return Mt(this.parser,e,this.name)!==null?tn:null}extendMaterialParams(e,t){let n=Mt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new xe().setRGB(s[0],s[1],s[2],$t),Promise.all(i)}},Ih=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_IOR}getMaterialType(e){return Mt(this.parser,e,this.name)!==null?tn:null}extendMaterialParams(e,t){let n=Mt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Lh=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Mt(this.parser,e,this.name)!==null?tn:null}extendMaterialParams(e,t){let n=Mt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return t.specularColor=new xe().setRGB(s[0],s[1],s[2],$t),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,bt)),Promise.all(i)}},Dh=class{constructor(e){this.parser=e,this.name=qe.EXT_MATERIALS_BUMP}getMaterialType(e){return Mt(this.parser,e,this.name)!==null?tn:null}extendMaterialParams(e,t){let n=Mt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},Nh=class{constructor(e){this.parser=e,this.name=qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Mt(this.parser,e,this.name)!==null?tn:null}extendMaterialParams(e,t){let n=Mt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},Fh=class{constructor(e){this.parser=e,this.name=qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},Uh=class{constructor(e){this.parser=e,this.name=qe.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Oh=class{constructor(e){this.parser=e,this.name=qe.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=i.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Ml=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,d=i.byteStride,u=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,u,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(f),h,d,u,i.mode,i.filter),f})})}else return null}},kh=class{constructor(e){this.name=qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==En.TRIANGLES&&l.mode!==En.TRIANGLE_STRIP&&l.mode!==En.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),d=h.isGroup?h.children:[h],u=l[0].count,f=[];for(let b of d){let x=new Be,g=new I,p=new ct,_=new I(1,1,1),S=new pi(b.geometry,b.material,u);for(let E=0;E<u;E++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,E),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,E),c.SCALE&&_.fromBufferAttribute(c.SCALE,E),S.setMatrixAt(E,x.compose(g,p,_));let M=null;for(let E in c)if(E==="_COLOR_0"){let v=c[E];S.instanceColor=new fi(v.array,v.itemSize,v.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"){if(M===null){let m=S.geometry;M=new xt,M.name=m.name;for(let y in m.attributes)M.setAttribute(y,m.attributes[y]);for(let y in m.morphAttributes)M.morphAttributes[y]=m.morphAttributes[y];m.index!==null&&M.setIndex(m.index),M.morphTargetsRelative=m.morphTargetsRelative;for(let y of m.groups)M.addGroup(y.start,y.count,y.materialIndex);m.boundingBox!==null&&(M.boundingBox=m.boundingBox.clone()),m.boundingSphere!==null&&(M.boundingSphere=m.boundingSphere.clone()),M.drawRange.start=m.drawRange.start,M.drawRange.count=m.drawRange.count,M.userData=Object.assign({},m.userData),S.geometry=M}let v=c[E];M.setAttribute(E,new fi(v.array,v.itemSize,v.normalized))}ht.prototype.copy.call(S,b),this.parser.assignFinalMaterial(S),f.push(S)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Cf="glTF",ma=12,Ef={JSON:1313821514,BIN:5130562},Bh=class{constructor(e){this.name=qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ma),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Cf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ma,s=new DataView(e,ma),a=0;for(;a<i;){let o=s.getUint32(a,!0);a+=4;let c=s.getUint32(a,!0);if(a+=4,c===Ef.JSON){let l=new Uint8Array(e,ma+a,o);this.content=n.decode(l)}else if(c===Ef.BIN){let l=ma+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Hh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let d=Wh[h]||h.toLowerCase();o[d]=a[h]}for(let h in e.attributes){let d=Wh[h]||h.toLowerCase();if(a[h]!==void 0){let u=n.accessors[e.attributes[h]],f=ur[u.componentType];l[d]=f.name,c[d]=u.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(d,u){i.decodeDracoFile(h,function(f){for(let b in f.attributes){let x=f.attributes[b],g=c[b];g!==void 0&&(x.normalized=g)}d(f)},o,l,$t,u)})})}},zh=class{constructor(){this.name=qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Gh=class{constructor(){this.name=qe.KHR_MESH_QUANTIZATION}},Sl=class extends Yn{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-t,d=(n-t)/h,u=d*d,f=u*d,b=e*l,x=b-l,g=-2*f+3*u,p=f-u,_=1-g,S=p-u+d;for(let M=0;M!==o;M++){let E=a[x+M+o],v=a[x+M+c]*h,m=a[b+M+o],y=a[b+M]*h;s[M]=_*E+S*v+g*m+p*y}return s}},Kx=new ct,Vh=class extends Sl{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return Kx.fromArray(s).normalize().toArray(s),s}},En={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ur={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Tf={9728:lt,9729:Ct,9984:sr,9985:Ro,9986:ia,9987:Qn},Af={33071:_n,33648:Hs,10497:Xn},xh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Wh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Vi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},jx={CUBICSPLINE:void 0,LINEAR:ts,STEP:es},_h={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Yx(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new Qe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Zn})),r.DefaultMaterial}function gs(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function si(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Jx(r,e,t){let n=!1,i=!1,s=!1;for(let l=0,h=e.length;l<h;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let d=e[l];if(n){let u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):r.attributes.position;a.push(u)}if(i){let u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):r.attributes.normal;o.push(u)}if(s){let u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):r.attributes.color;c.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],d=l[1],u=l[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=d),s&&(r.morphAttributes.color=u),r.morphTargetsRelative=!0,r})}function Zx(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function $x(r){let e,t=r.extensions&&r.extensions[qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+vh(t.attributes):e=r.indices+":"+vh(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+vh(r.targets[n]);return e}function vh(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function qh(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Qx(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var e_=new Be,Xh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Xx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,s=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&a<98?(this.textureLoader=new ls(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Qr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Qs(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return gs(s,o,i),si(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())s(h,o.children[l])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[qe.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,a){n.load(Si.resolveURL(t.uri,i.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=xh[i.type],o=ur[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new Ft(l,a,c))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],c=xh[i.type],l=ur[i.componentType],h=l.BYTES_PER_ELEMENT,d=h*c,u=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,b=i.normalized===!0,x,g;if(f&&f!==d){let p=Math.floor(u/f),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,S=t.cache.get(_);S||(x=new l(o,p*f,i.count*f/h),S=new is(x,f/h),t.cache.add(_,S)),g=new Ui(S,c,u%f/h,b)}else o===null?x=new l(i.count*c):x=new l(o,u,i.count*c),g=new Ft(x,c,b);if(i.sparse!==void 0){let p=xh.SCALAR,_=ur[i.sparse.indices.componentType],S=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,E=new _(a[1],S,i.sparse.count*p),v=new l(a[2],M,i.sparse.count*c);o!==null&&(g=new Ft(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let m=0,y=E.length;m<y;m++){let R=E[m];if(g.setX(R,v[m*c]),c>=2&&g.setY(R,v[m*c+1]),c>=3&&g.setZ(R,v[m*c+2]),c>=4&&g.setW(R,v[m*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=b}return g})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let i=this,s=this.json,a=s.textures[e],o=s.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let u=(s.samplers||{})[a.sampler]||{};return h.magFilter=Tf[u.magFilter]||Ct,h.minFilter=Tf[u.minFilter]||Qn,h.wrapS=Af[u.wrapS]||Xn,h.wrapT=Af[u.wrapT]||Xn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==lt&&h.minFilter!==Ct,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(u){return new Promise(function(f,b){t.parse(u,f,b)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(u){return new Promise(function(f,b){let x=f;t.isImageBitmapLoader===!0&&(x=function(g){let p=new Ut(g);p.needsUpdate=!0,f(p)}),t.load(Si.resolveURL(u,s.path),x,void 0,b)})})}let d=h.then(function(u){return l===!0&&o.revokeObjectURL(c),si(u,a),u.userData.mimeType=a.mimeType||Qx(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=d,d}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[qe.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[qe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=s.associations.get(a);a=s.extensions[qe.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new $s,en.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Zs,en.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||s||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),s&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Qe}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],a,o={},c=s.extensions||{},l=[];if(c[qe.KHR_MATERIALS_UNLIT]){let d=i[qe.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),l.push(d.extendParams(o,s,t))}else{let d=s.pbrMetallicRoughness||{};if(o.color=new xe(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let u=d.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],$t),o.opacity=u[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",d.baseColorTexture,bt)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=dt);let h=s.alphaMode||_h.OPAQUE;if(h===_h.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===_h.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==_t&&(l.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new be(1,1),s.normalTexture.scale!==void 0)){let d=s.normalTexture.scale;o.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&a!==_t&&(l.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==_t){let d=s.emissiveFactor;o.emissive=new xe().setRGB(d[0],d[1],d[2],$t)}return s.emissiveTexture!==void 0&&a!==_t&&l.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,bt)),Promise.all(l).then(function(){let d=new a(o);return s.name&&(d.name=s.name),si(d,s),t.associations.set(d,{materials:e}),s.extensions&&gs(i,d,s),d})}createUniqueName(e){let t=at.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Rf(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=$x(l),d=i[h];if(d)a.push(d.promise);else{let u;l.extensions&&l.extensions[qe.KHR_DRACO_MESH_COMPRESSION]?u=s(l):u=Rf(new xt,l,t),l.mode===En.TRIANGLE_STRIP?u=u.then(f=>bh(f,ha)):l.mode===En.TRIANGLE_FAN&&(u=u.then(f=>bh(f,ar))),i[h]={primitive:l,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?Yx(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],d=[];for(let f=0,b=h.length;f<b;f++){let x=h[f],g=a[f],p,_=l[f];if(g.mode===En.TRIANGLES||g.mode===En.TRIANGLE_STRIP||g.mode===En.TRIANGLE_FAN||g.mode===void 0){let S=s.isSkinnedMesh===!0,M=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");S&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=S&&M?new kr(x,_):new ye(x,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(g.mode===En.LINES)p=new Hr(x,_);else if(g.mode===En.LINE_STRIP)p=new rs(x,_);else if(g.mode===En.LINE_LOOP)p=new zr(x,_);else if(g.mode===En.POINTS)p=new as(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&Zx(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),si(p,s),g.extensions&&gs(i,p,g),t.assignFinalMaterial(p),d.push(p)}for(let f=0,b=d.length;f<b;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return s.extensions&&gs(i,d[0],s),d[0];let u=new Ke;s.extensions&&gs(i,u,s),t.associations.set(u,{meshes:e});for(let f=0,b=d.length;f<b;f++)u.add(d[f]);return u})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Et(Wt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Mi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),si(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let d=a[l];if(d){o.push(d);let u=new Be;s!==null&&u.fromArray(s.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Br(o,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let d=0,u=i.channels.length;d<u;d++){let f=i.channels[d],b=i.samplers[f.sampler],x=f.target,g=x.node,p=i.parameters!==void 0?i.parameters[b.input]:b.input,_=i.parameters!==void 0?i.parameters[b.output]:b.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",_)),l.push(b),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(d){let u=d[0],f=d[1],b=d[2],x=d[3],g=d[4],p=[];for(let S=0,M=u.length;S<M;S++){let E=u[S],v=f[S],m=b[S],y=x[S],R=g[S];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let A=n._createAnimationTracks(E,v,m,y,R);if(A)for(let P=0;P<A.length;P++)p.push(A[P])}let _=new Yr(s,void 0,p);return si(_,i),_})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let a=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(a),c]).then(function(l){let h=l[0],d=l[1],u=l[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,e_)});for(let f=0,b=d.length;f<b;f++)h.add(d[f]);if(h.userData.pivot!==void 0&&d.length>0){let f=h.userData.pivot,b=d[0];h.pivot=new I().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],b.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?i.createUniqueName(s.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),s.camera!==void 0&&o.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(s.isBone===!0?h=new Ys:l.length>1?h=new Ke:l.length===1?h=l[0]:h=new ht,h!==l[0])for(let d=0,u=l.length;d<u;d++)h.add(l[d]);if(s.name&&(h.userData.name=s.name,h.name=a),si(h,s),s.extensions&&gs(n,h,s),s.matrix!==void 0){let d=new Be;d.fromArray(s.matrix),h.applyMatrix4(d)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let d=i.associations.get(h);i.associations.set(h,{...d})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new Ke;n.name&&(s.name=i.createUniqueName(n.name)),si(s,n),n.extensions&&gs(t,s,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,d=c.length;h<d;h++){let u=c[h];u.parent!==null?s.add(Sf(u)):s.add(u)}let l=h=>{let d=new Map;for(let[u,f]of i.associations)(u instanceof en||u instanceof Ut)&&d.set(u,f);return h.traverse(u=>{let f=i.associations.get(u);f!=null&&d.set(u,f)}),d};return i.associations=l(s),s})}_createAnimationTracks(e,t,n,i,s){let a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}Vi[s.path]===Vi.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(Vi[s.path]){case Vi.weights:h=xi;break;case Vi.rotation:h=_i;break;case Vi.translation:case Vi.scale:h=Hi;break;default:n.itemSize===1?h=xi:h=Hi;break}let d=i.interpolation!==void 0?jx[i.interpolation]:ts,u=this._getArrayFromAccessor(n);for(let f=0,b=c.length;f<b;f++){let x=new h(c[f]+"."+Vi[s.path],t.array,u,d);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=qh(t.constructor),i=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof _i?Vh:Sl;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function t_(r,e,t){let n=e.attributes,i=new Qt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),o.normalized){let h=qh(ur[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new I,c=new I;for(let l=0,h=s.length;l<h;l++){let d=s[l];if(d.POSITION!==void 0){let u=t.json.accessors[d.POSITION],f=u.min,b=u.max;if(f!==void 0&&b!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(b[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(b[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(b[2]))),u.normalized){let x=qh(ur[u.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}r.boundingBox=i;let a=new an;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=a}function Rf(r,e,t){let n=e.attributes,i=[];function s(a,o){return t.getDependency("accessor",a).then(function(c){r.setAttribute(o,c)})}for(let a in n){let o=Wh[a]||a.toLowerCase();o in r.attributes||i.push(s(n[a],o))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});i.push(a)}return Ve.workingColorSpace!==$t&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ve.workingColorSpace}" not supported.`),si(r,e),t_(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Jx(r,e.targets,t):r})}var Pf=(function(){var r="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(r),s,a=WebAssembly.instantiate(i,{}).then(function(p){s=p.instance,s.exports.__wasm_call_ctors()});function o(p){for(var _=new Uint8Array(p.length),S=0;S<p.length;++S){var M=p.charCodeAt(S);_[S]=M>96?M-97:M>64?M-39:M+4}for(var E=0,S=0;S<p.length;++S)_[E++]=_[S]<60?n[_[S]]:(_[S]-60)*64+_[++S];return _.buffer.slice(0,E)}function c(p,_,S,M,E,v,m){var y=p.exports.sbrk,R=M+3&-4,A=y(R*E),P=y(v.length),N=new Uint8Array(p.exports.memory.buffer);N.set(v,P);var D=_(A,M,E,P,v.length);if(D==0&&m&&m(A,R,E),S.set(N.subarray(A,A+M*E)),y(A-y(0)),D!=0)throw new Error("Malformed buffer data: "+D)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],u=0;function f(p){var _={object:new Worker(p),pending:0,requests:{}};return _.object.onmessage=function(S){var M=S.data;_.pending-=M.count,_.requests[M.id][M.action](M.value),delete _.requests[M.id]},_}function b(p){for(var _="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),S=new Blob([_],{type:"text/javascript"}),M=URL.createObjectURL(S),E=d.length;E<p;++E)d[E]=f(M);for(var E=p;E<d.length;++E)d[E].object.postMessage({});d.length=p,URL.revokeObjectURL(M)}function x(p,_,S,M,E){for(var v=d[0],m=1;m<d.length;++m)d[m].pending<v.pending&&(v=d[m]);return new Promise(function(y,R){var A=new Uint8Array(S),P=++u;v.pending+=p,v.requests[P]={resolve:y,reject:R},v.object.postMessage({id:P,count:p,size:_,source:A,mode:M,filter:E},[A.buffer])})}function g(p){var _=p.data;self.ready.then(function(S){if(!_.id)return self.close();try{var M=new Uint8Array(_.count*_.size);c(S,S.exports[_.mode],M,_.count,_.size,_.source,S.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:M},[M.buffer])}catch(E){self.postMessage({id:_.id,count:_.count,action:"reject",value:E})}})}return{ready:a,supported:!0,useWorkers:function(p){b(p)},decodeVertexBuffer:function(p,_,S,M,E){c(s,s.exports.meshopt_decodeVertexBuffer,p,_,S,M,s.exports[l[E]])},decodeIndexBuffer:function(p,_,S,M){c(s,s.exports.meshopt_decodeIndexBuffer,p,_,S,M)},decodeIndexSequence:function(p,_,S,M){c(s,s.exports.meshopt_decodeIndexSequence,p,_,S,M)},decodeGltfBuffer:function(p,_,S,M,E,v){c(s,s.exports[h[E]],p,_,S,M,s.exports[l[v]])},decodeGltfBufferAsync:function(p,_,S,M,E){return d.length>0?x(p,_,S,h[M],l[E]):a.then(function(){var v=new Uint8Array(p*_);return c(s,s.exports[h[M]],v,p,_,S,s.exports[l[E]]),v})}}})();var Kh="assets/",Tt={},wl={},El={},n_=["panel","parquet","boards","brick","stone","tile","plaster","ceil","wood"],i_=["GothicBed_01","GothicCabinet_01","GothicCommode_01","ClassicNightstand_01","ArmChair_01","Sofa_01","Rockingchair_01","ClassicConsole_01","vintage_grandfather_clock_01","ornate_mirror_01","marble_bust_01","gothic_statue","Chandelier_02","wheelchair_01","wooden_bookshelf_worn","dining_table","GreenChair_01","vintage_oil_lamp","wooden_candlestick","wine_barrel_01","wooden_crate_01","barrel_stove","painted_wooden_cabinet","painted_wooden_table","painted_wooden_shelves","brass_pot_01","fancy_picture_frame_01","hanging_picture_frame_01","old_drill_press","bench_vice_01","WoodenTable_01","vintage_suitcase","large_castle_door","vintage_day_bed","vintage_crutches_01","wine_bottles_01","mantel_clock_01","Ottoman_01","bull_head","wooden_stool_01","antique_ceramic_vase_01","vintage_cabinet_01","spinning_wheel_01","wooden_bucket_01","old_bed_frame","painted_wooden_nightstand"];async function If(r,e){let t=Math.min(8,r.capabilities.getMaxAnisotropy()),n=new ls,i=new yl;i.setMeshoptDecoder(Pf);let s=0,a=[],o=(d,u,f="jpg",b=!0)=>a.push(async()=>{let x=await n.loadAsync(`${Kh}tex/${d}.${f}`);u&&(x.colorSpace=bt),b&&(x.wrapS=x.wrapT=Xn),x.anisotropy=t,Tt[d]=x});for(let d of n_)o(d+"_d",!0),o(d+"_n",!1),o(d+"_a",!1);for(let d of["wall","rug","skin","face"])o(d+"_d",!0),o(d+"_n",!1);o("cloth_n",!1);for(let d of["ismene","child","doctor","drawing"])o(d,!0,"jpg",!1);o("hair",!0,"png");for(let d of i_)a.push(async()=>{let u=await i.loadAsync(`${Kh}mdl/${d}.glb`);u.scene.traverse(f=>{let b=f;if(!b.isMesh)return;b.castShadow=!0,b.receiveShadow=!0;let x=b.material;x.map&&(x.map.anisotropy=4),x.envMapIntensity=1}),wl[d]=u.scene});a.push(async()=>{(await i.loadAsync(`${Kh}mdl/creature.glb`)).scene.traverse(u=>{let f=u;f.isMesh&&(El[f.name]=f)});for(let u of["face_d","face_n"]);});let c=a.length,l=0,h=async()=>{for(;l<c;){let d=a[l++];await d(),s++,e(s/c,"house")}};await Promise.all([h(),h(),h(),h(),h(),h()]);for(let d of["face_d","face_n","hair"])Tt[d].flipY=!1,Tt[d].needsUpdate=!0}function Tn(r,e={},t=1){let n=new Qe({map:Tt[r+"_d"],normalMap:Tt[r+"_n"],roughness:1,metalness:0,vertexColors:!0,...e}),i=Tt[r+"_a"];return i&&(n.roughnessMap=i,n.aoMap=i,n.aoMapIntensity=.8),n.normalScale.set(t,t),n}function kn(r,e,t,n=!0){let i=document.createElement("canvas");i.width=r,i.height=e,t(i.getContext("2d"));let s=new os(i);return n&&(s.colorSpace=bt),s}function bs(r,e){return kn(r,r,t=>{let n=t.createRadialGradient(r/2,r/2,0,r/2,r/2,r/2);for(let[i,s]of e)n.addColorStop(i,s);t.fillStyle=n,t.fillRect(0,0,r,r)})}var Lf=["a","b","x","y","lb","rb","lt","rt","select","start","l3","r3","up","down","left","right"],ri=typeof window<"u"?window.HushNative:void 0,Df={KeyE:"a",Enter:"a",KeyC:"b",KeyR:"x",Tab:"y",KeyF:"lb",KeyG:"rb",KeyQ:"lt",KeyV:"up",KeyH:"down",KeyZ:"left",KeyX:"right",ShiftLeft:"l3",KeyT:"r3",Escape:"start",KeyM:"select",Space:"a",ArrowUp:"up",ArrowDown:"down",ArrowLeft:"left",ArrowRight:"right"},Nf=new ct().setFromAxisAngle(new I(1,0,0),-Math.PI/2),Ff=r=>new ct().setFromAxisAngle(new I(0,0,1),r),xs=class{constructor(e){this.move=new be;this.look=new be;this.mouse=new be;this.held=new Set;this.pressed=new Set;this.released=new Set;this.lt=0;this.rt=0;this.padName="";this.kind="pad";this.pose=new ct;this.hasPose=!1;this.taps=[];this.xr=null;this.invert=!1;this.sens=1;this.rumbleOn=!0;this.dead=.14;this.touchButtons=[];this.touchPlay=!1;this.touchSeen=!1;this.stickL=null;this.keys=new Set;this.kp=new Set;this.prev=new Set;this.touches=new Map;this.tb=new Set;this.orient=0;this.mouseBtn=new Set;this.el=e,addEventListener("keydown",s=>{if((s.code==="Tab"||s.code.startsWith("Arrow")||s.code==="Space")&&s.preventDefault(),s.repeat)return;this.keys.add(s.code);let a=Df[s.code];a&&this.kp.add(a),this.kind="keys"}),addEventListener("keyup",s=>this.keys.delete(s.code)),addEventListener("blur",()=>{this.keys.clear(),this.mouseBtn.clear()}),addEventListener("mousemove",s=>{document.pointerLockElement&&(this.mouse.x+=s.movementX,this.mouse.y+=s.movementY)}),addEventListener("mousedown",s=>{if(document.pointerLockElement){let a=s.button===0?"rt":s.button===2?"lt":"rb";this.mouseBtn.add(a),this.kp.add(a),this.kind="keys"}else this.touchSeen||this.taps.push({x:s.clientX,y:s.clientY})}),addEventListener("mouseup",()=>this.mouseBtn.clear()),addEventListener("contextmenu",s=>s.preventDefault());let t=()=>(screen.orientation&&screen.orientation.angle||0)*Math.PI/180;addEventListener("deviceorientation",s=>{if(ri||s.alpha==null||s.beta==null||s.gamma==null)return;this.orient=t();let a=Math.PI/180;this.pose.setFromEuler(new Un(s.beta*a,s.alpha*a,-s.gamma*a,"YXZ")).multiply(Nf).multiply(Ff(-this.orient)),this.hasPose=!0});let n=s=>({x:s.clientX,y:s.clientY});e.addEventListener("touchstart",s=>{s.preventDefault(),this.touchSeen=!0;for(let a of Array.from(s.changedTouches)){let o=n(a);if(!this.touchPlay){this.taps.push(o);continue}this.kind="touch";let c=this.touchButtons.find(l=>Math.hypot(l.x-o.x,l.y-o.y)<l.r*1.15);c?(this.touches.set(a.identifier,{t:"btn",...o,ox:o.x,oy:o.y,b:c.b}),this.tb.add(c.b),this.kp.add(c.b)):this.touches.set(a.identifier,{t:o.x<innerWidth*.42?"move":"look",...o,ox:o.x,oy:o.y})}},{passive:!1}),e.addEventListener("touchmove",s=>{s.preventDefault();for(let a of Array.from(s.changedTouches)){let o=this.touches.get(a.identifier);o&&(o.t==="look"&&(this.mouse.x+=(a.clientX-o.x)*2.2,this.mouse.y+=(a.clientY-o.y)*2.2),o.x=a.clientX,o.y=a.clientY)}},{passive:!1});let i=s=>{for(let a of Array.from(s.changedTouches)){let o=this.touches.get(a.identifier);o?.b&&this.tb.delete(o.b),this.touches.delete(a.identifier)}};e.addEventListener("touchend",i),e.addEventListener("touchcancel",i)}lock(){if(!ri&&!this.touchSeen&&!document.pointerLockElement)try{this.el.requestPointerLock()?.catch?.(()=>{})}catch{}}unlock(){document.pointerLockElement&&document.exitPointerLock()}sensors(e){ri?.sensors(e)}static async askMotion(){let e=window.DeviceOrientationEvent;try{await e?.requestPermission?.()}catch{}}poll(){let e=new Set,t=new Set(this.kp);this.kp.clear();let n=0,i=0,s=0,a=0;this.lt=this.rt=0,this.stickL=null;let o=(h,d)=>{let u=Math.hypot(h,d);if(u<this.dead)return[0,0];let f=Math.min(1,(u-this.dead)/(1-this.dead))/u;return[h*f,d*f]},c=!1;if(ri){let h=ri.poll().split("|");if(h[0]){let b=h[0].split(",").map(Number),x=b[4];this.pose.set(b[0],b[1],b[2],b[3]).premultiply(Nf).multiply(Ff(x===3?Math.PI/2:x===1?-Math.PI/2:x===2?Math.PI:0)),this.hasPose=!0}let d=+h[1],u=+h[2],f=h[3].split(",").map(Number);this.padName=h[4]||"",Lf.forEach((b,x)=>{d&1<<x&&e.add(b),u&1<<x&&t.add(b)}),[n,i]=o(f[0],f[1]),[s,a]=o(f[2],f[3]),this.lt=f[4],this.rt=f[5],c=d!==0||u!==0||Math.abs(n)+Math.abs(i)+Math.abs(s)+Math.abs(a)>.2}else{let h=navigator.getGamepads?navigator.getGamepads():[];this.padName="";for(let d of h){if(!d||!d.connected||d.mapping!=="standard"&&d.buttons.length<10)continue;this.padName=d.id;let u=o(d.axes[0]||0,d.axes[1]||0),f=o(d.axes[2]||0,d.axes[3]||0);n+=u[0],i+=u[1],s+=f[0],a+=f[1],this.lt=Math.max(this.lt,d.buttons[6]?.value||0),this.rt=Math.max(this.rt,d.buttons[7]?.value||0),Lf.forEach((b,x)=>{(d.buttons[x]?.pressed||x===6&&this.lt>.35||x===7&&this.rt>.5)&&e.add(b)}),(e.size||Math.hypot(u[0],u[1],f[0],f[1])>.2)&&(c=!0)}}if(this.xr?.isPresenting){let h=this.xr.getSession();for(let d of Array.from(h?.inputSources||[])){let u=d.gamepad;if(!u)continue;let f=d.handedness==="left",b=p=>!!u.buttons[p]?.pressed,[x,g]=o(u.axes[2]??0,u.axes[3]??0);f?(n+=x,i+=g,b(0)&&e.add("lt"),b(1)&&e.add("lb"),b(3)&&e.add("l3"),b(4)&&e.add("x"),b(5)&&e.add("y"),this.lt=u.buttons[0]?.value||0):(s+=x,a+=g,b(0)&&e.add("rt"),b(1)&&e.add("rb"),b(3)&&e.add("up"),b(4)&&e.add("a"),b(5)&&e.add("b"))}this.kind="xr"}else c&&(this.kind="pad");let l=h=>this.keys.has(h);n+=(l("KeyD")?1:0)-(l("KeyA")?1:0),i+=(l("KeyS")?1:0)-(l("KeyW")?1:0);for(let h of this.keys){let d=Df[h];d&&e.add(d)}for(let h of this.mouseBtn)e.add(h);for(let h of this.tb)e.add(h);for(let h of this.touches.values())if(h.t==="move"){let d=(h.x-h.ox)/60,u=(h.y-h.oy)/60,f=Math.max(1,Math.hypot(d,u));n+=d/f,i+=u/f,this.stickL=h}this.move.set(Wt.clamp(n,-1,1),Wt.clamp(i,-1,1)),this.move.length()>1&&this.move.normalize(),this.look.set(s,a*(this.invert?-1:1)),this.pressed.clear(),this.released.clear();for(let h of e)this.prev.has(h)||this.pressed.add(h);for(let h of t)this.pressed.add(h);for(let h of this.prev)e.has(h)||this.released.add(h);this.prev=new Set(e),this.held=e}hit(e){return this.pressed.has(e)}rumble(e,t,n){if(this.rumbleOn){if(ri){ri.rumble(e,t,n);return}for(let i of navigator.getGamepads?.()||[])i?.vibrationActuator?.playEffect?.("dual-rumble",{duration:n,strongMagnitude:e,weakMagnitude:t}).catch(()=>{});for(let i of Array.from(this.xr?.getSession()?.inputSources||[]))i.gamepad?.hapticActuators?.[0]?.pulse(Math.min(1,e+t),n)}}glyph(e){return this.kind==="keys"?{a:"E",b:"C",x:"R",y:"Tab",lb:"F",rb:"G",lt:"Q",rt:"Click",up:"V",down:"H",left:"Z",right:"X",l3:"Shift",r3:"T",start:"Esc",select:"M"}[e]:this.kind==="xr"?{a:"A",b:"B",x:"X",y:"Y",lb:"L grip",rb:"R grip",lt:"L trigger",rt:"R trigger",up:"R stick",down:"",left:"",right:"",l3:"L stick",r3:"",start:"Y",select:""}[e]:{a:"A",b:"B",x:"X",y:"Y",lb:"LB",rb:"RB",lt:"LT",rt:"RT",up:"D-pad up",down:"D-pad down",left:"D-pad left",right:"D-pad right",l3:"L3",r3:"R3",start:"Start",select:"View"}[e]}},Wi=!!ri,Uf=()=>ri?.server()||"",Of=()=>ri?.exit();var kf="rain thunder1 thunder2 drone chase sting wind cellar clock chime creak1 creak2 creak3 casket door_open door_close slam locked unlock wardrobe knock drawer metal step_wood0 step_wood1 step_wood2 step_wood3 step_stone0 step_stone1 step_stone2 step_rug0 step_rug1 step_rug2 step_her page pickup key switch battery cloth throw glass wind_box flash scream1 jumpscare scream2 moan1 moan2 moan4 her_breath growl cry laugh heart breath_calm breath_fast whisper lullaby piano_low piano_one strings ui_move ui_ok".split(" "),Tl=class{constructor(){this.buf={};this.voices=new Set;this.los=()=>!0;this.acc=0;this.ctx=new AudioContext({latencyHint:"interactive"});let e=this.ctx,t=e.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=5,t.attack.value=.004,t.release.value=.25,this.duck=e.createBiquadFilter(),this.duck.type="lowpass",this.duck.frequency.value=2e4,this.master=e.createGain(),this.master.gain.value=.9,this.master.connect(this.duck).connect(t).connect(e.destination),this.sfx=e.createGain(),this.amb=e.createGain(),this.sfx.connect(this.master),this.amb.connect(this.master);let n=(i,s)=>{let a=Math.floor(i*e.sampleRate),o=e.createBuffer(2,a,e.sampleRate);for(let c=0;c<2;c++){let l=o.getChannelData(c),h=0;for(let d=0;d<a;d++){let u=s*(1-.7*d/a);h+=(Math.random()*2-1-h)*u,l[d]=h*Math.exp(-6.2*d/a)*(d<200?d/200:1)}}return o};this.room=e.createConvolver(),this.room.buffer=n(1.3,.35),this.cave=e.createConvolver(),this.cave.buffer=n(3.4,.22),this.roomG=e.createGain(),this.caveG=e.createGain(),this.roomG.gain.value=.32,this.caveG.gain.value=0,this.sfx.connect(this.room).connect(this.roomG).connect(this.master),this.sfx.connect(this.cave).connect(this.caveG).connect(this.master)}async load(e){let t=0,n=kf.slice(),i=async()=>{for(let s=n.shift();s;s=n.shift()){let a=await fetch(`assets/snd/${s}.ogg`);this.buf[s]=await this.ctx.decodeAudioData(await a.arrayBuffer()),e(++t/kf.length)}};await Promise.all([i(),i(),i(),i()])}resume(){this.ctx.state!=="running"&&this.ctx.resume()}volume(e){this.master.gain.setTargetAtTime(e,this.ctx.currentTime,.05)}space(e){let t=this.ctx.currentTime;this.roomG.gain.setTargetAtTime(e?.05:.32,t,.5),this.caveG.gain.setTargetAtTime(e?.55:0,t,.5)}play(e,t={}){let n=this.ctx,i=n.createBufferSource();i.buffer=this.buf[e]||null,i.loop=!!t.loop,i.playbackRate.value=t.rate??1;let s=n.createBiquadFilter();s.type="lowpass",s.frequency.value=2e4;let a=n.createGain(),o=t.vol??1;a.gain.value=o,i.connect(s).connect(a);let c;if(t.pos){c=n.createPanner(),c.panningModel="HRTF",c.distanceModel="inverse",c.refDistance=t.ref??1.6,c.rolloffFactor=1.25,c.maxDistance=60,c.positionX.value=t.pos.x,c.positionY.value=t.pos.y,c.positionZ.value=t.pos.z,a.connect(c).connect(this.sfx);let h=t.muffle??(this.los(t.pos)?2e4:1100);s.frequency.value=h}else a.connect(t.dry||t.ui?this.master:t.loop?this.amb:this.sfx);let l={gain:a,src:i,pan:c,lp:s,pos:t.pos,vol:o,dead:!1,stop:(h=.05)=>{if(!l.dead){l.dead=!0,a.gain.cancelScheduledValues(n.currentTime),a.gain.setTargetAtTime(0,n.currentTime,h/3);try{i.stop(n.currentTime+h*2+.05)}catch{}}},set:(h,d=.2)=>{l.vol=h,a.gain.setTargetAtTime(h,n.currentTime,d)}};return i.onended=()=>{l.dead=!0,this.voices.delete(l),a.disconnect(),c?.disconnect()},this.voices.add(l),i.start(0,t.loop?Math.random()*(i.buffer?.duration||0):0),l}update(e,t){let n=this.ctx.listener,i=t.getWorldPosition(new I),s=t.getWorldQuaternion(new ct),a=new I(0,0,-1).applyQuaternion(s),o=new I(0,1,0).applyQuaternion(s),c=this.ctx.currentTime;if(n.positionX){let h=(d,u)=>d.setTargetAtTime(u,c,.02);h(n.positionX,i.x),h(n.positionY,i.y),h(n.positionZ,i.z),h(n.forwardX,a.x),h(n.forwardY,a.y),h(n.forwardZ,a.z),h(n.upX,o.x),h(n.upY,o.y),h(n.upZ,o.z)}else n.setPosition(i.x,i.y,i.z),n.setOrientation(a.x,a.y,a.z,o.x,o.y,o.z);this.acc+=e;let l=this.acc>.25;l&&(this.acc=0);for(let h of this.voices)h.pan&&h.pos&&(h.pan.positionX.setTargetAtTime(h.pos.x,c,.03),h.pan.positionY.setTargetAtTime(h.pos.y,c,.03),h.pan.positionZ.setTargetAtTime(h.pos.z,c,.03),l&&h.lp.frequency.setTargetAtTime(this.los(h.pos)?18e3:1100,c,.15))}};var Bf="varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",s_=`
uniform sampler2D t,b,u; uniform vec2 res; uniform float time,exposure,grain,vig,fear,fade,bloom,aspect,uiOn,k1,k2,flash,uv2; uniform bool vr; varying vec2 v;
float h(vec2 p){ p=fract(p*vec2(443.897,441.423)); p+=dot(p,p.yx+19.19); return fract((p.x+p.y)*p.x); }
vec3 aces(vec3 x){ x*=.62; return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
vec3 S(vec2 p){ return texture2D(t,p).rgb; }
void main(){
  vec2 p=v; float eye=0.; vec2 c=v*2.-1.; float mask=1.;
  if(vr){ eye=step(.5,v.x); c=vec2(fract(v.x*2.)*2.-1., v.y*2.-1.);
    c.x+= eye>.5 ? .06 : -.06;
    float r2=dot(c*vec2(aspect,1.),c*vec2(aspect,1.))*.5; float f=1.+k1*r2+k2*r2*r2; vec2 d=c*f/(1.+k1*.42+k2*.18);
    vec2 a=smoothstep(vec2(1.),vec2(.965),abs(d)); mask=a.x*a.y; c=d; p=vec2((d.x*.5+.5)*.5+eye*.5, d.y*.5+.5); }
  float w=fear*(.0035+.002*sin(time*7.)); 
  p+=w*vec2(sin(c.y*9.+time*2.3),cos(c.x*8.+time*1.9))*(vr?.35:1.);
  vec2 ca=c*(vr?.0011:.0014)*(1.+fear*3.)*dot(c,c); if(vr) ca.x*=.5;
  vec3 col=vec3(S(p+ca).r,S(p).g,S(p-ca).b);
  col+=texture2D(b,p).rgb*bloom;
  col*=exposure; col+=flash*vec3(1.,.97,.9);
  col=aces(col);
  float l=dot(col,vec3(.2126,.7152,.0722)); col=mix(vec3(l),col,.86-.35*fear); col=mix(col*vec3(.90,1.0,1.04),col*vec3(1.05,1.,.93),smoothstep(0.,.55,l));
  float vv=1.-vig*smoothstep(.35,1.5+(vr?.3:0.),length(c*vec2(vr?1.:.9,1.))); col*=vv;
  col=pow(col,vec3(1./2.2));
  float g=h(floor(gl_FragCoord.xy*.62)*.0137+fract(time*7.13)*3.7)-.5; col+=g*grain*(1.-l*.7);
  col*=fade; gl_FragColor=vec4(col*mask,1.);
}`,r_=`uniform sampler2D t; uniform vec2 d; uniform float th; varying vec2 v;
vec3 s(vec2 p){ vec3 c=min(texture2D(t,p).rgb,vec3(12.)); return max(c-th,0.); }
void main(){ vec3 c=s(v)*.227; c+=(s(v+d*1.385)+s(v-d*1.385))*.316; c+=(s(v+d*3.231)+s(v-d*3.231))*.0703; gl_FragColor=vec4(c,1.); }`,Al=class{constructor(e){this.mode="flat";this.ipd=.064;this.fovVR=92;this.scale=1;this.quality=2;this.ortho=new Mi(-1,1,1,-1,0,1);this.qs=new Fi;this.eyeL=new Et;this.eyeR=new Et;this.exposure=1;this.fear=0;this.fade=1;this.flash=0;this.vig=.62;this.brightness=1;this.gl=new xl({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.gl.shadowMap.enabled=!0,this.gl.shadowMap.type=us,this.gl.xr.enabled=!0,this.gl.xr.setReferenceSpaceType("local"),this.gl.toneMapping=ea,this.gl.toneMappingExposure=1,this.gl.info.autoReset=!1,this.fin=new Ht({vertexShader:Bf,fragmentShader:s_,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{t:{value:null},b:{value:null},u:{value:null},res:{value:new be},time:{value:0},exposure:{value:1},grain:{value:.038},vig:{value:.7},fear:{value:0},fade:{value:1},bloom:{value:.55},aspect:{value:1},k1:{value:.22},k2:{value:.16},flash:{value:0},vr:{value:!1}}}),this.blur=new Ht({vertexShader:Bf,fragmentShader:r_,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{t:{value:null},d:{value:new be},th:{value:0}}}),this.quad=new ye(new yt(2,2),this.fin),this.quad.frustumCulled=!1,this.qs.add(this.quad),this.resize()}resize(){if(this.gl.xr.isPresenting)return;let e=this.quality,t=innerWidth,n=innerHeight,i=Math.min(devicePixelRatio||1,e===3?2:e===2?1.5:1);this.gl.setPixelRatio(i),this.gl.setSize(t,n,!1);let s=e===0?.7:e===1?.85:1,a=Math.max(2,Math.round(t*i*s*this.scale)),o=Math.max(2,Math.round(n*i*s*this.scale));for(let l of[this.rt,this.b1,this.b2])l?.dispose();this.rt=new Vt(a,o,{type:cn,samples:e===0?0:e>=3?4:2});let c={type:cn,depthBuffer:!1};this.b1=new Vt(a>>2,o>>2,c),this.b2=new Vt(a>>2,o>>2,c),this.fin.uniforms.res.value.set(t*i,n*i)}pass(e,t){this.quad.material=e,this.gl.setRenderTarget(t),this.gl.render(this.qs,this.ortho)}render(e,t,n){let i=this.gl;if(i.info.reset(),i.xr.isPresenting){i.toneMappingExposure=this.exposure*this.brightness*this.fade*1.1+this.flash*3,i.setRenderTarget(null),i.render(e,t);return}let s=this.fin.uniforms,a=this.rt.width,o=this.rt.height;if(this.mode==="cardboard"){t.updateMatrixWorld();let c=a/2/o;[this.eyeL,this.eyeR].forEach((l,h)=>{l.fov=this.fovVR,l.aspect=c,l.near=t.near,l.far=t.far,l.updateProjectionMatrix(),l.layers.mask=t.layers.mask,t.getWorldPosition(l.position),t.getWorldQuaternion(l.quaternion),l.translateX((h?1:-1)*this.ipd/2),l.updateMatrixWorld(!0),this.rt.viewport.set(h*a/2,0,a/2,o),this.rt.scissor.set(h*a/2,0,a/2,o),this.rt.scissorTest=!0,i.shadowMap.autoUpdate=h===0,i.setRenderTarget(this.rt),i.render(e,l)}),i.shadowMap.autoUpdate=!0,this.rt.scissorTest=!1,this.rt.viewport.set(0,0,a,o),s.vr.value=!0,s.aspect.value=c}else t.aspect=innerWidth/innerHeight,t.updateProjectionMatrix(),i.setRenderTarget(this.rt),i.render(e,t),s.vr.value=!1;if(this.quality>0){let c=this.blur.uniforms;c.t.value=this.rt.texture,c.th.value=.55,c.d.value.set(1/this.b1.width,0),this.pass(this.blur,this.b1),c.th.value=0,c.t.value=this.b1.texture,c.d.value.set(0,1/this.b1.height),this.pass(this.blur,this.b2),c.t.value=this.b2.texture,c.d.value.set(1.9/this.b1.width,0),this.pass(this.blur,this.b1),c.t.value=this.b1.texture,c.d.value.set(0,1.9/this.b1.height),this.pass(this.blur,this.b2),s.b.value=this.b2.texture,s.bloom.value=.5}else s.bloom.value=0,s.b.value=this.b2.texture;s.t.value=this.rt.texture,s.time.value=n%100,s.exposure.value=this.exposure*this.brightness*1.25,s.fear.value=this.fear,s.fade.value=this.fade,s.flash.value=this.flash,s.vig.value=this.vig,this.pass(this.fin,null)}};var rn=(r,e,t,n,i,s,a,o,c,l=0,h=3.4,d="wood")=>({id:r,name:e,x0:t,z0:n,x1:i,z1:s,y:l,h,wall:a,floor:o,wains:c,step:d}),Hn=[rn("foyer","Foyer",-4,4,4,12,"wall","parquet",!0,0,3.7),rn("parlour","Parlour",-14,4,-4,12,"wall","boards",!0),rn("dining","Dining room",4,4,14,12,"wall","parquet",!0),rn("hall","Long hall",-14,1,14,4,"wall","boards",!0),rn("library","Library",-14,-7,-4,1,"panel","parquet",!1),rn("study","Aldous's study",-4,-7,1,1,"panel","boards",!1),rn("ncorr","North passage",1,-15,4,1,"wall","boards",!0),rn("kitchen","Kitchen",4,-7,14,1,"plaster","tile",!1,0,3.2,"stone"),rn("master","Ismene's room",-14,-15,-5,-7,"wall","boards",!0),rn("nursery","Nursery",-5,-15,1,-7,"wall","boards",!0),rn("laundry","Laundry",4,-15,14,-7,"plaster","tile",!1,0,3.2,"stone"),rn("stair1","Cellar stair",14,-4,20,-2,"brick","stone",!1,-3,6,"stone"),rn("cellar","Cellar",20,-8,30,3,"stone","stone",!1,-3,2.8,"stone"),rn("works","Workshop",20,-17,30,-8,"brick","tile",!1,-3,3,"stone"),rn("stair2","Laundry stair",14,-14,20,-12,"brick","stone",!1,-3,6,"stone")],Rl=[{x:0,z:4,ax:"x",w:2.6,h:2.8,t:"open",a:"foyer",b:"hall"},{x:0,z:12,ax:"x",w:1.96,h:2.9,t:"front",lock:"front",a:"foyer"},{x:-4,z:8.5,ax:"z",w:1.1,h:2.3,t:"door",a:"foyer",b:"parlour"},{x:-10,z:4,ax:"x",w:1.1,h:2.3,t:"door",a:"parlour",b:"hall"},{x:4,z:8.5,ax:"z",w:1.1,h:2.3,t:"door",a:"foyer",b:"dining"},{x:10,z:4,ax:"x",w:1.1,h:2.3,t:"door",a:"dining",b:"hall"},{x:-9,z:1,ax:"x",w:1.1,h:2.3,t:"door",a:"library",b:"hall"},{x:-4,z:-4,ax:"z",w:1.1,h:2.3,t:"door",lock:"study",a:"library",b:"study"},{x:-1.5,z:1,ax:"x",w:1.1,h:2.3,t:"door",lock:"study",a:"study",b:"hall"},{x:2.5,z:1,ax:"x",w:2.2,h:2.7,t:"open",a:"ncorr",b:"hall"},{x:9,z:1,ax:"x",w:1.1,h:2.3,t:"door",a:"kitchen",b:"hall"},{x:4,z:-3,ax:"z",w:1.1,h:2.3,t:"door",a:"kitchen",b:"ncorr"},{x:-10,z:-7,ax:"x",w:1.1,h:2.3,t:"door",a:"library",b:"master"},{x:-5,z:-12,ax:"z",w:1.1,h:2.3,t:"door",lock:"nursery",a:"master",b:"nursery"},{x:1,z:-11,ax:"z",w:1.1,h:2.3,t:"door",lock:"nursery",a:"nursery",b:"ncorr"},{x:4,z:-11,ax:"z",w:1.1,h:2.3,t:"door",a:"laundry",b:"ncorr"},{x:9,z:-7,ax:"x",w:1.1,h:2.3,t:"door",a:"laundry",b:"kitchen"},{x:14,z:-3,ax:"z",w:1.1,h:2.3,t:"door",a:"kitchen",b:"stair1"},{x:20,z:-3,ax:"z",w:1.5,h:2.4,t:"open",a:"stair1",b:"cellar"},{x:25,z:-8,ax:"x",w:1.1,h:2.3,t:"door",a:"cellar",b:"works"},{x:20,z:-13,ax:"z",w:1.5,h:2.4,t:"open",a:"stair2",b:"works"},{x:14,z:-13,ax:"z",w:1.1,h:2.3,t:"door",a:"laundry",b:"stair2"}],Hf=[["parlour",-11.6,12,"x"],["parlour",-7,12,"x"],["parlour",-14,8.2,"z"],["dining",7,12,"x"],["dining",11,12,"x"],["library",-14,-5,"z"],["library",-14,-1,"z"],["master",-14,-12,"z"],["master",-7,-15,"x"],["nursery",-2,-15,"x"],["ncorr",2.5,-15,"x"],["laundry",7,-15,"x"],["laundry",11,-15,"x"],["hall",-14,2.5,"z"],["hall",14,2.5,"z"]],Bn=1.3,dr=1.02,ga=2.75,Ri=class{constructor(){this.p=[];this.n=[];this.u=[];this.c=[];this.i=[]}quad(e,t,n,i,s,a,o,c=.6){let l=new I().crossVectors(t,n),h=Math.max(1,Math.ceil(i/c)),d=Math.max(1,Math.ceil(s/c)),u=this.p.length/3,f=new I;for(let b=0;b<=d;b++)for(let x=0;x<=h;x++){let g=i*x/h,p=s*b/d;f.copy(e).addScaledVector(t,g).addScaledVector(n,p),this.p.push(f.x,f.y,f.z),this.n.push(l.x,l.y,l.z),this.u.push(...a(g,p));let _=o(f);if(this.c.push(_,_,_),x<h&&b<d){let S=u+b*(h+1)+x;this.i.push(S,S+1,S+h+2,S,S+h+2,S+h+1)}}}box(e,t,n,i,s,a,o=1.2,c=1){let l=(f,b,x,g,p)=>{let _=p>g;this.quad(new I(...f),new I(...b),new I(...x),g,p,(S,M)=>_?[M/o+e,S/o+n]:[S/o+n,M/o+t],()=>c,9)},h=i/2,d=s/2,u=a/2;l([e-h,t-d,n+u],[1,0,0],[0,1,0],i,s),l([e+h,t-d,n-u],[-1,0,0],[0,1,0],i,s),l([e+h,t-d,n+u],[0,0,-1],[0,1,0],a,s),l([e-h,t-d,n-u],[0,0,1],[0,1,0],a,s),l([e-h,t+d,n+u],[1,0,0],[0,0,-1],i,a),l([e-h,t-d,n-u],[1,0,0],[0,0,1],i,a)}mesh(e){let t=new xt;t.setAttribute("position",new $e(this.p,3)),t.setAttribute("normal",new $e(this.n,3)),t.setAttribute("uv",new $e(this.u,2)),t.setAttribute("color",new $e(this.c,3)),t.setIndex(this.i);let n=new ye(t,e);return n.castShadow=n.receiveShadow=!0,n}},fr=(r,e,t)=>{let n=Math.min(1,Math.max(0,(t-r)/(e-r)));return n*n*(3-2*n)},jh=class{constructor(e,t){this.def=e;this.pivot=new Ke;this.open=0;this.target=0;this.cells=[];this.speed=1.6;this.jam=0;this.locked=e.lock??null,this.pos=new I(e.x,t+1.1,e.z);let n=e.w/2,i=.09;this.box=e.ax==="x"?{x0:e.x-n,x1:e.x+n,z0:e.z-i,z1:e.z+i,tall:!0}:{x0:e.x-i,x1:e.x+i,z0:e.z-n,z1:e.z+n,tall:!0}}get solid(){return this.open<.55}},hn=.3,pr=-14.7,mr=-17.7,At=152,Ai=102,Cl=class{constructor(e,t){this.cloth=e;this.clothTime=t;this.group=new Ke;this.doors=[];this.boxes=[];this.hides=[];this.lights=[];this.props={};this.dynamic=[];this.clockPos=new I(-3.6,1.6,5.2);this.boxPos=new I(-2,.78,-10.6);this.sheets=[];this.solid=new Uint8Array(At*Ai);this.opaque=new Uint8Array(At*Ai);this.doorAt=new Int8Array(At*Ai).fill(-1);this.mats={};this.geos={};this.blob=new _t({map:bs(64,[[0,"rgba(0,0,0,.85)"],[.5,"rgba(0,0,0,.6)"],[1,"rgba(0,0,0,0)"]]),transparent:!0,depthWrite:!1});this.flameT=bs(64,[[0,"rgba(255,240,200,1)"],[.18,"rgba(255,190,90,.95)"],[.45,"rgba(255,110,20,.28)"],[1,"rgba(255,60,0,0)"]]);this.flameM=new Oi({map:this.flameT,blending:Sn,depthWrite:!1,transparent:!0,color:new xe(2.4,2,1.6)});this.rugs=[];this.hearth=[];this.bookG=new Mn(1,1,1);this.bookM=[];this.bookC=[];this.seen=new Set;this.build(),this.furnish(),this.grid()}room(e,t){for(let n of Hn)if(e>=n.x0&&e<=n.x1&&t>=n.z0&&t<=n.z1)return n;return null}floorY(e,t){if(e<=14)return 0;let n=this.room(e,t);return e>=20?-3:n&&(n.id==="stair1"||n.id==="stair2")?-3*fr(0,1,0)-3*Math.min(1,Math.max(0,(e-14.6)/5)):-3}g(e){var t;return(t=this.geos)[e]??(t[e]=new Ri)}build(){let e={wall:2.6,panel:2.6,parquet:2,boards:2.4,brick:2.2,stone:2.6,tile:2.2,plaster:3,ceil:3,wood:1.2},t=this.mats;t.wall=Tn("wall",{roughness:.86,color:12170142},.9),t.panel=Tn("panel",{color:14207160},1.1),t.parquet=Tn("parquet",{color:9271910}),t.boards=Tn("boards",{color:11049612},1.2),t.brick=Tn("brick",{color:10128e3},1.4),t.stone=Tn("stone",{color:9407620},1.5),t.tile=Tn("tile",{color:11578532}),t.plaster=Tn("plaster",{color:10525328},1.2),t.ceil=Tn("ceil",{color:10262156}),t.wood=Tn("wood",{color:7031354},1),this.glass=new _t({color:16777215,map:kn(256,384,l=>{let h=l.createLinearGradient(0,0,0,384);h.addColorStop(0,"#5d7894"),h.addColorStop(.55,"#33475c"),h.addColorStop(1,"#111a24"),l.fillStyle=h,l.fillRect(0,0,256,384);for(let u=0;u<26;u++){l.strokeStyle=`rgba(3,6,9,${.3+Math.random()*.5})`,l.lineWidth=1+Math.random()*5,l.beginPath();let f=Math.random()*256,b=384;l.moveTo(f,b);for(let x=0;x<8;x++)f+=(Math.random()-.5)*46,b-=20+Math.random()*28,l.lineTo(f,b);l.stroke()}for(let u=0;u<420;u++){l.fillStyle=`rgba(190,215,235,${Math.random()*.22})`;let f=Math.random()*256,b=Math.random()*384;l.fillRect(f,b,1.3,3+Math.random()*16)}let d=l.createRadialGradient(128,170,60,128,190,230);d.addColorStop(0,"rgba(0,0,0,0)"),d.addColorStop(1,"rgba(8,9,8,.8)"),l.fillStyle=d,l.fillRect(0,0,256,384)})}),this.glass.color.setScalar(.32);let n=new I;for(let l of Hn){let h=l.id==="stair1"||l.id==="stair2",d=l.y+l.h,u=x=>Math.min(x.x-l.x0,l.x1-x.x,x.z-l.z0,l.z1-x.z),f=x=>.42+.58*fr(0,1.1,u(x));if(!h)this.g(l.floor).quad(new I(l.x0,l.y,l.z1),new I(1,0,0),new I(0,0,-1),l.x1-l.x0,l.z1-l.z0,(x,g)=>[(l.x0+x)/e[l.floor],(g-l.z1)/e[l.floor]],f);else for(let x=0;x<16;x++){let g=.3333333333333333,p=14.6+(x-1)*g+g/2,_=-3*Math.min(1,x/15);this.g("stone").box(x?p:14.3,_-.6,(l.z0+l.z1)/2,x?g:.6,1.2,l.z1-l.z0,2.2,.75),x===15&&this.g("stone").box(19.8,-3.6,(l.z0+l.z1)/2,.5,1.2,l.z1-l.z0,2.2,.7)}this.g(l.wall==="stone"||l.wall==="brick"?"brick":"ceil").quad(new I(l.x0,d,l.z0),new I(1,0,0),new I(0,0,1),l.x1-l.x0,l.z1-l.z0,(x,g)=>[(l.x0+x)/3,(l.z0+g)/3],x=>.35+.6*fr(0,1.3,u(x)));let b=[[new I(l.x0,0,l.z0),new I(1,0,0),l.x1-l.x0,"x",l.z0],[new I(l.x1,0,l.z1),new I(-1,0,0),l.x1-l.x0,"x",l.z1],[new I(l.x0,0,l.z1),new I(0,0,-1),l.z1-l.z0,"z",l.x0],[new I(l.x1,0,l.z0),new I(0,0,1),l.z1-l.z0,"z",l.x1]];for(let[x,g,p,_,S]of b){let M=new I().crossVectors(g,new I(0,1,0)),E=[],v=(P,N)=>_==="x"?(P-x.x)*g.x:(N-x.z)*g.z;for(let P of Rl)if(P.ax===_&&Math.abs((_==="x"?P.z:P.x)-S)<.01&&(P.a===l.id||P.b===l.id)){let N=v(P.x,P.z),D=this.floorY(P.x>14?P.x+.01:P.x,P.z),O=P.x>=20?-3:D;E.push([N-P.w/2,N+P.w/2,O,O+P.h,!1])}for(let[P,N,D,O]of Hf)if(P===l.id&&O===_&&Math.abs((_==="x"?D:N)-S)<.01){let H=v(N,D);E.push([H-Bn/2,H+Bn/2,dr,ga,!0])}let m=[0,p,...E.flatMap(P=>[P[0],P[1]])].sort((P,N)=>P-N),y=P=>{let N=_==="x"?Math.min(P.x-l.x0,l.x1-P.x):Math.min(P.z-l.z0,l.z1-P.z);return(.5+.5*fr(0,.8,N))*(.5+.5*fr(-.05,.9,P.y-l.y))*(.45+.55*fr(0,1,d-P.y))},R=(P,N,D,O,H,W)=>{if(D-N<.001||H-O<.001)return;n.copy(x).addScaledVector(g,N).addScaledVector(M,W).setY(O);let z=e[P],Z=_==="x"?n.x*g.x:n.z*g.z;this.g(P).quad(n.clone(),g,new I(0,1,0),D-N,H-O,(q,$)=>P==="panel"&&l.wains?[(Z+q)/2.6,($+.02)/1.35*.5]:[(Z+q)/z,(O+$)/z],y,.5)},A=(P,N,D,O,H)=>{let W=(P+N)/2;n.copy(x).addScaledVector(g,W).addScaledVector(M,.1+H/2),this.g("wood").box(n.x,D+O/2,n.z,_==="x"?N-P:H,O,_==="x"?H:N-P,1.2,.8)};for(let P=0;P<m.length-1;P++){let N=m[P],D=m[P+1];if(D-N<.002)continue;let O=E.find(W=>W[0]<(N+D)/2&&W[1]>(N+D)/2),H=(W,z)=>{l.wains?(R("panel",N,D,Math.min(W,1),Math.min(z,1),.12),R(l.wall,N,D,Math.max(W,1),Math.max(z,1),.1)):R(l.wall,N,D,W,z,.1)};if(O?(O[2]>l.y&&H(l.y,O[2]),O[3]<d&&H(O[3],d),O[4]&&l.y===0&&A(N,D,0,.17,.045)):(H(l.y,d),l.wains&&A(N,D,.98,.07,.055),!h&&l.y===0&&A(N,D,0,.17,.045)),l.y===0&&l.wall!=="plaster"&&A(N,D,d-.14,.14,.09),!O||O[4]){let W=x.clone().addScaledVector(g,N),z=x.clone().addScaledVector(g,D);this.boxes.push({x0:Math.min(W.x,z.x)-(_==="z"?.12:0),x1:Math.max(W.x,z.x)+(_==="z"?.12:0),z0:Math.min(W.z,z.z)-(_==="x"?.12:0),z1:Math.max(W.z,z.z)+(_==="x"?.12:0),tall:!0})}}}}let i=Tn("wood",{color:5978923},1.2),s=new Qe({color:9071156,metalness:1,roughness:.38});for(let l of Rl){let h=l.x>=20?-3:this.floorY(l.x,l.z),d=l.ax==="x",u=this.g("wood"),f=g=>u.box(l.x+(d?g:0),h+l.h/2,l.z+(d?0:g),d?.09:.32,l.h,d?.32:.09,1.2,.75);f(-l.w/2-.035),f(l.w/2+.035),u.box(l.x,h+l.h+.05,l.z,d?l.w+.24:.34,.14,d?.34:l.w+.24,1.2,.75);for(let g of[-1,1])for(let p of[-1,1])u.box(l.x+(d?p*(l.w/2+.11):g*.135),h+l.h/2,l.z+(d?g*.135:p*(l.w/2+.11)),d?.14:.06,l.h+.1,d?.06:.14,1.2,.8);if(l.t==="open")continue;let b=new jh(l,h),x=b.pivot;if(x.position.set(l.x-(d?l.w/2:0),h,l.z+(d?0:l.w/2)),x.rotation.y=d?0:Math.PI/2,l.t==="front"){let g=wl.large_castle_door.clone();g.position.set(l.w/2+.04,0,0),x.add(g)}else{let g=new Ri,p=l.w-.02,_=l.h-.02;g.box(p/2,_/2,0,p,_,.04,1.1,.95);for(let S of[-1,1])for(let[M,E,v,m]of[[.06,_/2,.12,_],[p-.06,_/2,.12,_],[p/2,.11,p,.22],[p/2,_-.07,p,.14],[p/2,1.02,p,.16],[p/2,_/2,.09,_]])g.box(M,E,S*.028,v,m,.018,1.1,1);x.add(g.mesh(i));for(let S of[-1,1]){let M=new ye(new gi(.034,14,10),s);M.position.set(p-.07,1.02,S*.085),M.scale.z=.75;let E=new ye(new Mn(.05,.17,.008),s);E.position.set(p-.07,.99,S*.04);let v=new ye(new vt(.011,.011,.05),s);v.rotation.x=Math.PI/2,v.position.set(p-.07,1.02,S*.06),x.add(M,E,v)}}x.traverse(g=>{g.castShadow=g.receiveShadow=!0}),this.doors.push(b),this.group.add(x),l.t==="front"&&(this.exitGlow=new ye(new yt(l.w,l.h),new _t({color:0})),this.exitGlow.position.set(l.x,h+l.h/2,l.z+.4),this.exitGlow.rotation.y=Math.PI,this.group.add(this.exitGlow))}let a=kn(128,192,l=>{l.fillStyle="#000",l.fillRect(0,0,128,192),l.filter="blur(5px)",l.fillStyle="#fff";for(let h=0;h<2;h++)for(let d=0;d<3;d++)l.fillRect(18+h*48,18+d*54,42,47)}),o=kn(64,128,l=>{let h=l.createLinearGradient(0,0,0,128);h.addColorStop(0,"#777"),h.addColorStop(1,"#000"),l.fillStyle=h,l.fillRect(0,0,64,128);let d=l.createLinearGradient(0,0,64,0);d.addColorStop(0,"rgba(0,0,0,1)"),d.addColorStop(.3,"rgba(0,0,0,0)"),d.addColorStop(.5,"rgba(0,0,0,.4)"),d.addColorStop(.7,"rgba(0,0,0,0)"),d.addColorStop(1,"rgba(0,0,0,1)"),l.fillStyle=d,l.fillRect(0,0,64,128)}),c={blending:Sn,transparent:!0,depthWrite:!1,fog:!0};this.pool=new _t({map:a,color:10469600,opacity:.05,...c}),this.shaft=new _t({map:o,color:10469600,opacity:.035,side:dt,...c});for(let[,l,h,d]of Hf){let u=d==="x",f=u?h>0?-1:1:l>0?-1:1,b=this.g("wood"),x=(dr+ga)/2,g=ga-dr,p=(v,m,y,R,A=.06,P=-.02)=>b.box(l+(u?v:f*P),m,h+(u?f*P:v),u?y:A,R,u?A:y,1.2,.85);p(-Bn/2,x,.1,g+.1,.28,.02),p(Bn/2,x,.1,g+.1,.28,.02),p(0,ga,Bn+.16,.12,.28,.02),p(0,dr,Bn+.24,.07,.36,.05),p(0,x,.035,g),p(0,x+.02,Bn,.05),p(0,dr+g*.27,Bn,.025),p(0,dr+g*.75,Bn,.025);let _=u?f>0?0:Math.PI:f>0?Math.PI/2:-Math.PI/2,S=new ye(new yt(Bn,g),this.glass);S.position.set(l-(u?0:f*.05),x,h-(u?f*.05:0)),S.rotation.y=_,this.group.add(S);let M=new ye(new yt(Bn*1.15,2.6),this.pool);M.rotation.set(-Math.PI/2,0,_),M.position.set(l+(u?0:f*2.1),.016,h+(u?f*2.1:0)),this.group.add(M);let E=new Ke;for(let v of[-.3,0,.3]){let m=new ye(new yt(.75,3.1),this.shaft);m.geometry.translate(0,-1.55,0),m.rotation.set(-.86,0,0,"YXZ"),m.position.x=v;let y=m.clone();y.rotation.z=1.2,y.scale.x=.4,E.add(m,y)}E.position.set(l+(u?0:f*.12),ga-.25,h+(u?f*.12:0)),E.rotation.y=_,this.group.add(E),this.lights.push({pos:new I(l+(u?0:f*1.1),1.9,h+(u?f*1.1:0)),color:new xe(8232900),power:1.5,flick:0,on:!0,seed:0,range:8})}for(let[l,h]of Object.entries(this.geos))this.group.add(h.mesh(t[l]));this.geos={}}put(e,t,n,i=0,s={}){let a=wl[e].clone(),o=s.s??1;a.scale.setScalar(o),a.position.set(t,(s.y??0)+this.floorY(t,n),n),a.rotation.set(s.rx??0,i*Math.PI/180,s.rz??0,"YXZ"),this.group.add(a),a.updateMatrixWorld(!0);let c=new Qt().setFromObject(a,!0);if(s.solid!==!1&&!s.y){this.boxes.push({x0:c.min.x,x1:c.max.x,z0:c.min.z,z1:c.max.z,tall:s.tall??c.max.y-c.min.y>1.9});let l=new ye(new yt((c.max.x-c.min.x)*1.35+.15,(c.max.z-c.min.z)*1.35+.15),this.blob);l.rotation.x=-Math.PI/2,l.position.set((c.min.x+c.max.x)/2,c.min.y+.013,(c.min.z+c.max.z)/2),l.renderOrder=1,this.group.add(l)}return this.dynamic.push({o:a,x:t,z:n,room:this.room(t,n)?.id??""}),s.id&&(this.props[s.id]=a),a}fire(e,t,n,i=2.6,s=!1){let a=new ki(this.flameM);a.scale.set(s?.09:.075,s?.12:.13,1);let o=this.floorY(e,n)+t;a.position.set(e,o,n),this.group.add(a),this.lights.push({pos:new I(e,o+.06,n),color:new xe(16748348),power:i,flick:1,on:!0,flame:a,seed:Math.random()*99,range:7})}candle(e,t,n,i=2.2){this.put("wooden_candlestick",e,t,0,{y:n});let s=new ye(new vt(.013,.016,.11,10),new Qe({color:13616032,roughness:.6,emissive:4465152}));s.position.set(e,n+.26+this.floorY(e,t),t),this.group.add(s),this.fire(e,n+.35,t,i)}lamp(e,t,n,i=3){this.put("vintage_oil_lamp",e,t,0,{y:n,s:.62}),this.fire(e,n+.24,t,i,!0)}picture(e,t,n,i,s,a){let o=Tt[e].image,c=a*o.width/o.height,l=new Ke,h=new ye(new yt(c,a),new Qe({map:Tt[e],roughness:.42}));if(h.position.z=.02,h.receiveShadow=!0,l.add(h),e!=="drawing"){let d=new Ri,u=.09;d.box(0,a/2+u/2,.025,c+2*u,u,.07,.8),d.box(0,-a/2-u/2,.025,c+2*u,u,.07,.8),d.box(-c/2-u/2,0,.025,u,a,.07,.8),d.box(c/2+u/2,0,.025,u,a,.07,.8);let f=d.mesh(new Qe({color:6046756,metalness:.65,roughness:.45,normalMap:Tt.wood_n,vertexColors:!0}));l.add(f)}return l.position.set(t,n,i),l.rotation.y=s,this.group.add(l),l}rug(e,t,n,i,s=!1){let a=new ye(new yt(s?i:n,s?n:i),new Qe({map:Tt.rug_d,normalMap:Tt.rug_n,roughness:.97,color:10523788}));a.rotation.set(-Math.PI/2,0,s?Math.PI/2:0),a.position.set(e,.009,t),a.receiveShadow=!0,this.group.add(a),this.rugs.push([e-n/2,t-i/2,e+n/2,t+i/2])}hide(e,t,n){this.put("GothicCabinet_01",e,t,n);let i=n*Math.PI/180,s=this.floorY(e,t),a=new I(Math.sin(i),0,Math.cos(i));this.hides.push({pos:new I(e+a.x*.32,s+1.5,t+a.z*.32),yaw:i,front:new I(e+a.x*1.15,s,t+a.z*1.15)})}furnish(){let e=Math.PI;this.put("Chandelier_02",0,8,0,{y:2.8,solid:!1}),this.put("vintage_grandfather_clock_01",-3.65,5.3,90,{id:"clock"}),this.put("ClassicConsole_01",3.56,6,-90),this.lamp(3.56,5.7,.95,3.2),this.put("mantel_clock_01",3.6,6.4,-80,{y:.95}),this.put("ornate_mirror_01",3.88,6,-90,{y:1.85,s:1.7}),this.rug(0,8.2,3.2,5),this.put("gothic_statue",-2.9,10.9,140,{s:.92}),this.put("vintage_suitcase",2.9,10.9,200,{s:.8}),this.put("Ottoman_01",3.3,10,90),this.put("fancy_picture_frame_01",-3.88,6.8,90,{y:1.9,s:1.6}),this.picture("ismene",.35,1.98,1.12,0,1.55),this.rug(-7,2.5,10,1.5,!0),this.rug(7,2.5,10,1.5,!0),this.put("GothicCommode_01",-6,3.58,180),this.put("marble_bust_01",-6.2,3.6,172,{y:1.21,id:"bust"}),this.candle(-5.6,3.58,1.21),this.put("ClassicConsole_01",5.4,3.55,180),this.candle(5.1,3.55,.95),this.put("antique_ceramic_vase_01",5.8,3.55,0,{y:.95}),this.hide(6.4,1.6,0),this.put("wheelchair_01",-12.4,2.7,80,{id:"wheel"}),this.put("GreenChair_01",12.7,1.65,-40),this.put("bull_head",-4.1,1.15,0,{y:2,s:1.6});for(let i of[-12.2,-7.2,7.8])this.put("hanging_picture_frame_01",i,i>0?3.88:1.12,i>0?180:0,{y:1.9,rz:.03});this.rug(-9,7.4,4.6,3.3),this.put("Sofa_01",-9,8.7,180,{s:1.25}),this.put("ArmChair_01",-10.9,7,70),this.put("ArmChair_01",-7.2,7.1,-60,{id:"arm"}),this.put("WoodenTable_01",-9,7.2,4,{s:.85}),this.candle(-9.3,7.2,.47),this.put("vintage_day_bed",-12.7,10.7,90),this.put("vintage_cabinet_01",-4.42,10.7,-90),this.put("spinning_wheel_01",-12.4,5.2,40),this.hide(-13.42,5.9,90),this.picture("child",-12.3,1.95,4.12,0,1.2);let t=new Ri,n=new Ri;t.box(-6.6,1.22,4.3,2.1,.09,.46),t.box(-7.45,.6,4.25,.24,1.2,.32),t.box(-5.75,.6,4.25,.24,1.2,.32),t.box(-6.6,1.06,4.24,1.6,.26,.3),n.box(-7.2,.46,4.2,.26,.92,.22,1.6,.4),n.box(-6,.46,4.2,.26,.92,.22,1.6,.4),n.box(-6.6,.46,4.13,1.1,.92,.04,1.6,.16),n.box(-6.6,.03,4.55,1.9,.06,.6,1.6,.6),this.group.add(t.mesh(this.mats.wood),n.mesh(this.mats.brick)),this.boxes.push({x0:-7.6,x1:-5.6,z0:4,z1:4.6,tall:!1});for(let i=0;i<5;i++){let s=new ye(new vt(.045,.05,.5,9),new Qe({color:1182214,roughness:1,emissive:16722436,emissiveIntensity:.05+.05*(i%2)}));s.rotation.set(e/2*.1,i*1.3,e/2+(i-2)*.08),s.position.set(-6.6+(i-2)*.06,.12+i%3*.05,4.33),this.group.add(s)}for(let[i,s,a]of[[-6.72,.27,.3],[-6.58,.32,.38],[-6.44,.25,.26],[-6.62,.2,.22]]){let o=new ki(this.flameM);o.scale.set(a*.62,a,1),o.position.set(i,s,4.36),this.group.add(o),this.hearth.push(o)}this.lights.push({pos:new I(-6.6,.45,4.75),color:new xe(16734748),power:3.4,flick:.8,on:!0,seed:5,range:7}),this.put("mantel_clock_01",-6.6,4.3,0,{y:1.265}),this.put("antique_ceramic_vase_01",-7.2,4.3,0,{y:1.265,s:.7}),this.put("dining_table",9,8,0,{s:1.12}),this.put("Chandelier_02",9,8,30,{y:2.45,solid:!1});for(let[i,s,a]of[[8.1,6.9,4],[9.1,6.7,-14],[10,6.95,8],[8.2,9.15,184],[10,9.2,172],[7.1,8.1,95]])this.put("GreenChair_01",i,s,a);this.put("GreenChair_01",11.6,8.8,20,{rx:-1.5,y:.3}),this.candle(8.7,8,.97),this.candle(9.5,8.1,.97,1.6),this.put("brass_pot_01",9.1,7.8,0,{y:.97}),this.put("vintage_cabinet_01",13.58,8,-90),this.picture("doctor",6.6,1.95,4.12,0,1.25),this.put("Ottoman_01",4.7,11.3,45);for(let i of[-13.1,-11.65,-8.2,-6.75,-5.3])this.shelf(i,-6.58,0);this.shelf(-8.6,-3.7,0),this.shelf(-7.15,-3.7,0),this.shelf(-8.6,-3.05,180),this.shelf(-7.15,-3.05,180),this.shelf(-4.45,-1.2,-90),this.put("painted_wooden_table",-12.4,-3,90,{s:.8}),this.lamp(-12.4,-3.5,.77,3.2),this.put("ArmChair_01",-11.4,-3,-90),this.rug(-11,-1.2,3.6,2.6),this.put("wooden_stool_01",-6,-5.2,0),this.put("marble_bust_01",-12.4,-2.4,90,{y:.77}),this.put("ClassicConsole_01",-1.4,-4.6,0,{s:1.15}),this.put("ArmChair_01",-1.4,-5.7,0),this.lamp(-1.9,-4.7,1.09,3),this.hide(.42,-1.6,-90),this.put("GothicCommode_01",-3.58,-1.4,90),this.put("mantel_clock_01",-3.6,-1.6,90,{y:1.21}),this.put("mantel_clock_01",-3.6,-1.2,80,{y:1.21}),this.put("vintage_crutches_01",.7,-6.2,-90),this.picture("doctor",-1.4,1.95,-6.88,0,1.4),this.shelf(-3.1,-6.58,0),this.rug(2.5,-7,1.6,12),this.put("ClassicNightstand_01",1.35,-5,90),this.put("antique_ceramic_vase_01",1.35,-5,0,{y:.7}),this.put("GreenChair_01",3.5,-6.6,-90),this.put("wheelchair_01",2.5,-13.9,4,{id:"wheel2"}),this.picture("drawing",1.115,1.6,-7.4,e/2,.42),this.picture("child",3.88,1.9,-8.7,-e/2,1.05),this.put("ClassicNightstand_01",3.65,-1,-90),this.candle(3.65,-1,.7,2),this.put("painted_wooden_table",9,-3.2,0),this.put("brass_pot_01",8.5,-3.1,0,{y:.96}),this.candle(9.6,-3.3,.96),this.put("painted_wooden_cabinet",6,-6.6,0),this.put("painted_wooden_shelves",11.2,-6.88,0,{s:1.4}),this.put("barrel_stove",13.3,-6.2,-90),this.put("wooden_bucket_01",12.4,-6.4),this.put("wooden_stool_01",8.2,-4.2,30),this.put("wooden_stool_01",10.4,-2.4,80,{rz:1.5,y:.2}),this.put("wooden_crate_01",4.9,.4,10),this.put("wooden_crate_01",4.9,.42,-8,{y:.34}),this.hide(13.42,-.6,-90),this.put("painted_wooden_cabinet",6.3,.55,180),this.rug(-9.6,-12,4.4,3),this.put("GothicBed_01",-9.6,-13.5,0,{s:1.3}),this.put("painted_wooden_nightstand",-11.1,-14.5),this.candle(-11.1,-14.5,.62),this.put("painted_wooden_nightstand",-8.1,-14.5),this.hide(-13.42,-9.2,90),this.put("GothicCommode_01",-5.42,-9.2,-90),this.put("ornate_mirror_01",-5.12,-9.2,-90,{y:1.75,s:1.4}),this.put("ArmChair_01",-12.9,-14,45),this.picture("child",-7,1.9,-7.12,e,1),this.put("vintage_suitcase",-12,-8,170,{s:.8}),this.rug(-2,-11,3.6,3),this.put("old_bed_frame",-4.2,-13.8,0,{s:.8}),this.put("Rockingchair_01",-.2,-13.4,-30,{id:"rock"}),this.put("ClassicNightstand_01",-2,-10.6,0),this.hide(-3.6,-7.62,180),this.put("vintage_day_bed",.35,-8.7,-90,{s:.85}),this.picture("drawing",-4.885,1.5,-10,e/2,.5),this.picture("drawing",-4.885,1.2,-9.2,e/2,.36).rotation.z=.12,this.picture("drawing",.885,1.4,-12.6,-e/2,.44),this.candle(-3.4,-14.5,.02,2.2),this.candle(-1.3,-14.6,.02,2),this.musicBox(),this.put("painted_wooden_table",6,-14.35,0),this.put("wooden_bucket_01",5.3,-14.3,0,{y:.96}),this.put("wooden_bucket_01",8,-14.2),this.put("wooden_bucket_01",12.6,-13.9,60),this.put("old_bed_frame",12.9,-9.4,180),this.put("barrel_stove",4.7,-8,90),this.put("vintage_crutches_01",13.6,-11.2,-90),this.lamp(6.6,-14.4,.96,2.6),this.hide(5.6,-7.62,180);for(let[i,s]of[[6.6,-9.8],[8.2,-9.8],[10,-9.8],[7.3,-11.4],[9.2,-11.4],[10.9,-11.4],[8.4,-12.9],[10.4,-12.9]])this.linen(i,s);for(let[i,s]of[[29.4,-7.2],[29.4,-6.3],[29.4,-5.4],[28.5,-7.3],[29.4,.2],[29.4,1.1],[29.3,2.2],[28.4,2.3]])this.put("wine_barrel_01",i,s,i*77%360);this.put("wine_barrel_01",28.95,-6.75,20,{y:.87}),this.put("painted_wooden_shelves",24,-7.88,0,{s:1.5}),this.put("wine_bottles_01",23.7,-7.6,0,{y:.75});for(let[i,s,a]of[[20.8,.4,20],[20.9,1,-10],[21.8,2.4,80],[26.8,-2.2,10]])this.put("wooden_crate_01",i,s,a,{s:1.2});this.put("wine_bottles_01",26.5,-2.2,10,{y:.41}),this.hide(24,2.42,180),this.put("vintage_suitcase",26,2.5,190),this.put("gothic_statue",21.2,-6.9,45),this.lamp(26.9,-2.2,.41,2.8),this.put("old_bed_frame",22.4,-5,90,{s:.95}),this.candle(29.4,-5.4,.87,2),this.put("dining_table",25,-13,0),this.lamp(24.3,-13.2,.87,3.4),this.put("old_drill_press",28.9,-9.2,-90,{y:.87,solid:!1}),this.put("dining_table",28.9,-10,90,{s:1}),this.put("bench_vice_01",28.6,-10.8,-90,{y:.96}),this.put("ArmChair_01",25,-14.9,0),this.put("vintage_crutches_01",20.4,-9.2,90),this.hide(23,-16.42,0),this.shelf(26.5,-16.55,0,.4),this.shelf(28,-16.55,0,.3);for(let i=0;i<5;i++)this.put("marble_bust_01",25.4-i*.42+.9,-13.5+i%2*.16,180+i*9,{y:.87,s:.8});this.put("mantel_clock_01",28.9,-11,-90,{y:.87}),this.put("spinning_wheel_01",21,-15.7,60),this.put("wheelchair_01",22.2,-10.6,160),this.candle(28.7,-10.2,.87,2.4),this.picture("ismene",25,-1.35,-16.88,0,1.1),this.debris(),this.webs(),this.marks()}shelf(e,t,n,i=.82){this.put("wooden_bookshelf_worn",e,t,n);let s=n*Math.PI/180,a=this.floorY(e,t),o=new ht;o.rotation.order="YXZ";for(let c of[.13,.52,.9,1.28,1.66]){let l=-.58;for(;l<.55;){let h=.022+Math.random()*.035,d=.2+Math.random()*.1,u=.15+Math.random()*.05;if(Math.random()<i){let f=Math.random()<.08?.22:0;o.position.set(e+Math.cos(s)*l+Math.sin(s)*.02,a+c+d/2,t-Math.sin(s)*l+Math.cos(s)*.02),o.rotation.set(0,s,f),o.scale.set(h,d,u),o.updateMatrix(),this.bookM.push(o.matrix.clone()),this.bookC.push(new xe().setHSL([.02,.07,.11,.3,.58][Math.floor(Math.random()*5)],.32,.05+Math.random()*.1))}l+=h+.002}}}debris(){let e=new pi(this.bookG,new Qe({roughness:.8,normalMap:Tt.cloth_n}),this.bookM.length);this.bookM.forEach((l,h)=>{e.setMatrixAt(h,l),e.setColorAt(h,this.bookC[h])}),e.receiveShadow=!0,this.group.add(e);let t=kn(128,170,l=>{l.fillStyle="#b8a985",l.fillRect(0,0,128,170),l.fillStyle="rgba(60,40,20,.55)";for(let h=16;h<156;h+=8)l.fillRect(12,h,60+Math.random()*44,1.4);for(let h=0;h<8;h++)l.fillStyle=`rgba(80,50,20,${Math.random()*.2})`,l.beginPath(),l.arc(Math.random()*128,Math.random()*170,Math.random()*40,0,7),l.fill()}),n=150,i=new pi(new yt(.17,.23),new Qe({map:t,roughness:.95,side:dt}),n),s=new ht,a=420,o=new pi(new qr(1,0),new Qe({map:Tt.plaster_d,color:9209466,roughness:1}),a),c=()=>{let l=Hn[Math.floor(Math.random()*13)%13];return l.id==="stair1"?this.rnd(Hn[0]):this.rnd(l)};for(let l=0;l<n;l++){let[h,d]=c();s.position.set(h,this.floorY(h,d)+.012+Math.random()*.01,d),s.rotation.set(-Math.PI/2+(Math.random()-.5)*.12,(Math.random()-.5)*.12,Math.random()*7),s.scale.setScalar(1),s.updateMatrix(),i.setMatrixAt(l,s.matrix)}for(let l=0;l<a;l++){let[h,d]=c(),u=this.room(h,d),b=Math.random()<.7?Math.random()<.5?u.x0+.15+Math.random()*.35:u.x1-.15-Math.random()*.35:h,x=.008+Math.random()**3*.05;s.position.set(b,this.floorY(b,d)+x*.4,d),s.rotation.set(Math.random()*6,Math.random()*6,0),s.scale.set(x*1.4,x*.7,x),s.updateMatrix(),o.setMatrixAt(l,s.matrix)}i.receiveShadow=o.receiveShadow=!0,this.group.add(i,o)}rnd(e){return[e.x0+.5+Math.random()*(e.x1-e.x0-1),e.z0+.5+Math.random()*(e.z1-e.z0-1)]}webs(){let e=kn(256,256,i=>{i.strokeStyle="rgba(200,205,205,.5)",i.lineWidth=.8;let s=[];for(let a=0;a<=9;a++)s.push(a/9*Math.PI/2);for(let a of s)i.beginPath(),i.moveTo(0,0),i.lineTo(Math.cos(a)*250,Math.sin(a)*250),i.stroke();for(let a=24;a<240;a+=11+Math.random()*9)i.beginPath(),s.forEach((o,c)=>{let l=a*(c%2?.9:1)+Math.random()*6;c?i.lineTo(Math.cos(o)*l,Math.sin(o)*l):i.moveTo(l,0)}),i.stroke()}),t=new Qe({map:e,transparent:!0,side:dt,depthWrite:!1,roughness:1,opacity:.6}),n=new yt(1,1);n.translate(.5,-.5,0);for(let i of Hn)if(!i.id.startsWith("stair"))for(let[s,a,o]of[[i.x0+.1,i.z0+.1,-Math.PI/4],[i.x1-.1,i.z0+.1,-Math.PI*.75],[i.x0+.1,i.z1-.1,Math.PI/4],[i.x1-.1,i.z1-.1,Math.PI*.75]]){if(Math.random()<.25)continue;let c=new ye(n,t);c.position.set(s,i.y+i.h-.12,a),c.rotation.set(0,o,0),c.scale.setScalar(.5+Math.random()*.7),this.group.add(c)}}linen(e,t){let n=new yt(1.35,2,14,16);n.translate(0,-1,0),n.setAttribute("color",new $e(new Float32Array(n.attributes.position.count*3).fill(1),3));let i=new ye(n,this.cloth);i.position.set(e,2.35,t),i.castShadow=i.receiveShadow=!0,this.group.add(i),this.sheets.push(i),this.boxes.push({x0:e-.62,x1:e+.62,z0:t-.04,z1:t+.04,tall:!0});let s=new ye(new vt(.006,.006,1.8),new Qe({color:2236440}));s.rotation.z=Math.PI/2,s.position.set(e,2.35,t),this.group.add(s)}musicBox(){let e=new Ke,t=new Ri;t.box(0,.05,0,.34,.1,.22,.5);let n=new Ri;n.box(0,.11,0,.34,.22,.02,.5);let i=n.mesh(this.mats.wood);i.position.set(0,.1,-.11),i.rotation.x=-.25,e.add(t.mesh(this.mats.wood),i);let s=new Qe({color:10517564,metalness:1,roughness:.3}),a=new ye(new vt(.03,.03,.24,20),s);a.rotation.z=Math.PI/2,a.position.y=.115;let o=new Ke,c=new ye(new Mn(.012,.09,.012),s);c.position.y=.04;let l=new ye(new gi(.014),s);l.position.set(.02,.085,0),o.add(c,l),o.position.set(.185,.06,0),this.crank=o,e.add(a,o),e.position.set(-2,.7,-10.6),this.group.add(e),this.props.box=e}marks(){let e=(u,f=512,b=256)=>kn(f,b,u,!1),t=(u,f,b,x,g)=>{u.save(),u.translate(f,b),u.rotate(g),u.scale(x,x),u.globalAlpha=.75,u.beginPath(),u.ellipse(0,0,17,20,0,0,7),u.fill();for(let p=0;p<4;p++)u.save(),u.rotate((p-1.5)*.22),u.beginPath(),u.ellipse(0,-36-(p===1||p===2?5:0),4.6,14,0,0,7),u.fill(),u.restore();u.rotate(-1.1),u.beginPath(),u.ellipse(0,-24,5,12,0,0,7),u.fill(),u.restore()},n=[{value:new I},{value:new I(0,0,-1)},{value:0}],i=u=>new Ht({transparent:!0,depthWrite:!1,blending:Sn,side:dt,uniforms:{t:{value:u},P:n[0],D:n[1],on:n[2]},vertexShader:"varying vec2 v; varying vec3 w; void main(){ v=uv; vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:"uniform sampler2D t; uniform vec3 P,D; uniform float on; varying vec2 v; varying vec3 w; void main(){ float a=texture2D(t,v).r; vec3 d=w-P; float l=length(d); float k=smoothstep(.80,.93,dot(d/l,D))*smoothstep(9.,1.5,l); gl_FragColor=vec4(vec3(.25,1.,.62)*a*k*on*1.3,1.); }"}),s=u=>i(e(f=>{f.fillStyle="#000",f.fillRect(0,0,512,256),f.fillStyle="#fff",f.font="44px Hand, cursive",f.textAlign="center",u.forEach((b,x)=>f.fillText(b,256+(Math.random()-.5)*20,128+(x-(u.length-1)/2)*62+14)),t(f,60,210,.8,-.3),t(f,450,60,.7,.5)})),a=i(e(u=>{u.fillStyle="#000",u.fillRect(0,0,512,256),u.fillStyle="#fff";for(let f=0;f<6;f++)t(u,50+f*82,130+f%2*60-20,.85,(Math.random()-.5)*.7+1.2)}));this.uvMat=a;let o=(u,f,b,x,g,p,_=!1)=>{let S=new ye(new yt(p,p/2),u);S.position.set(f,b+(f>=20?-3:0),x),S.rotation.set(_?-Math.PI/2:0,_?0:g,_?g:0),S.renderOrder=3,this.group.add(S)},c=0,l=Math.PI,h=-Math.PI/2,d=Math.PI/2;o(s(["she hears you","she does not see"]),-2.8,1.45,4.13,c,1.5),o(s(["mama is under","the white sheets"]),-13,1.4,1.13,c,1.4),o(s(["hold your breath","count to eight"]),4.7,1.5,1.13,c,1.3),o(s(["the study key","is with the supper"]),-2.6,1.6,1.13,c,1),o(s(["mrs pike hid me","in the basket"]),13.86,1.5,-9,h,1.5),o(s(["papa's key hangs","where he cut her"]),20.14,1.5,-5.6,d,1.6),o(s(["wind it for me","wind it wind it"]),-2,1.7,-7.13,l,1.4),o(s(["my name is","WREN"]),-.6,1.6,-14.86,c,1.2);for(let[u,f,b,x]of[[1.13,1.1,-3,d],[1.13,1,-9,d],[3.87,1.1,-12.5,h],[-4.9,1,-8.4,d],[13.86,1,-13.9,h],[-13.86,1.1,3.4,d]])o(a,u,f,b,x,1.3);o(a,2.5,.02,-9.6,d,1.6,!0),o(a,9,.02,-8.5,0,1.5,!0),this.uvU=n}grid(){let t=(n,i,s,a)=>{for(let o=Math.max(0,Math.floor((n.x0-a-pr)/hn+.5));o<=Math.min(At-1,Math.floor((n.x1+a-pr)/hn-.5));o++)for(let c=Math.max(0,Math.floor((n.z0-a-mr)/hn+.5));c<=Math.min(Ai-1,Math.floor((n.z1+a-mr)/hn-.5));c++)i[c*At+o]=s};for(let n=0;n<Ai;n++)for(let i=0;i<At;i++)this.room(pr+(i+.5)*hn,mr+(n+.5)*hn)||(this.solid[n*At+i]=1);for(let n of this.boxes)t(n,this.solid,1,.27);this.doors.forEach((n,i)=>{let s=n.def.ax==="x",a={x0:n.def.x-(s?.2:.5),x1:n.def.x+(s?.2:.5),z0:n.def.z-(s?.5:.2),z1:n.def.z+(s?.5:.2),tall:!0};t(a,this.solid,0,0),t(a,this.doorAt,i,0)});for(let n of Rl)if(n.t==="open"){let i=n.ax==="x",s=n.w/2-.3;t({x0:n.x-(i?s:.45),x1:n.x+(i?s:.45),z0:n.z-(i?.45:s),z1:n.z+(i?.45:s),tall:!0},this.solid,0,0)}}walkable(e,t){let n=Math.floor((e-pr)/hn),i=Math.floor((t-mr)/hn);return n>=0&&i>=0&&n<At&&i<Ai&&!this.solid[i*At+n]}near(e,t){if(this.walkable(e,t))return[e,t];for(let n=1;n<14;n++)for(let i=0;i<16;i++){let s=e+Math.cos(i/16*6.283)*n*hn,a=t+Math.sin(i/16*6.283)*n*hn;if(this.walkable(s,a))return[s,a]}return[e,t]}randomIn(e){let t=Hn.find(n=>n.id===e);for(let n=0;n<60;n++){let[i,s]=this.rnd(t);if(this.walkable(i,s))return new I(i,this.floorY(i,s),s)}return new I((t.x0+t.x1)/2,t.y,(t.z0+t.z1)/2)}collide(e,t){for(let n=0;n<3;n++){let i=s=>{let a=Math.max(s.x0,Math.min(e.x,s.x1)),o=Math.max(s.z0,Math.min(e.z,s.z1)),c=e.x-a,l=e.z-o,h=c*c+l*l;if(!(h>=t*t))if(h>1e-8){let d=Math.sqrt(h),u=(t-d)/d;e.x+=c*u,e.z+=l*u}else{let d=[e.x-s.x0,s.x1-e.x,e.z-s.z0,s.z1-e.z],u=Math.min(...d),f=d.indexOf(u);f===0?e.x=s.x0-t:f===1?e.x=s.x1+t:f===2?e.z=s.z0-t:e.z=s.z1+t}};for(let s of this.boxes)i(s);for(let s of this.doors)s.solid&&i(s.box)}return e}los(e,t,n,i){let s=a=>{let o=0,c=1,l=n-e,h=i-t;for(let[d,u,f,b]of[[e,l,a.x0,a.x1],[t,h,a.z0,a.z1]])if(Math.abs(u)<1e-9){if(d<f||d>b)return!1}else{let x=(f-d)/u,g=(b-d)/u;if(x>g&&([x,g]=[g,x]),o=Math.max(o,x),c=Math.min(c,g),o>c)return!1}return!0};for(let a of this.boxes)if(a.tall&&s(a))return!1;for(let a of this.doors)if(a.solid&&s(a.box))return!1;return!0}path(e,t){let[n,i]=this.near(e.x,e.z),[s,a]=this.near(t.x,t.z),o=(m,y)=>Math.floor((y-mr)/hn)*At+Math.floor((m-pr)/hn),c=o(n,i),l=o(s,a),h=new Float32Array(At*Ai).fill(1e9),d=new Int32Array(At*Ai).fill(-1),u=[[0,c]];h[c]=0;let f=l%At,b=l/At|0,x=m=>{let y=u.push(m)-1;for(;y;){let R=y-1>>1;if(u[R][0]<=u[y][0])break;[u[R],u[y]]=[u[y],u[R]],y=R}},g=()=>{let m=u[0],y=u.pop();if(u.length){u[0]=y;let R=0;for(;;){let A=R*2+1;if(A>=u.length||(A+1<u.length&&u[A+1][0]<u[A][0]&&A++,u[R][0]<=u[A][0]))break;[u[A],u[R]]=[u[R],u[A]],R=A}}return m},p=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]];for(;u.length;){let[,m]=g();if(m===l)break;let y=m%At,R=m/At|0;for(let[A,P,N]of p){let D=y+A,O=R+P;if(D<0||O<0||D>=At||O>=Ai)continue;let H=O*At+D;if(this.solid[H]||A&&P&&(this.solid[R*At+D]||this.solid[O*At+y]))continue;let W=this.doorAt[H],z=N;if(W>=0){let q=this.doors[W];if(q.locked)continue;q.solid&&(z+=2.5)}let Z=h[m]+z;Z<h[H]&&(h[H]=Z,d[H]=m,x([Z+Math.hypot(D-f,O-b),H]))}}if(d[l]<0)return[];let _=[];for(let m=l;m>=0&&m!==c;m=d[m]){let y=pr+(m%At+.5)*hn,R=mr+((m/At|0)+.5)*hn;_.push(new I(y,this.floorY(y,R),R))}_.reverse();let S=[],M=0,E=(m,y)=>{let R=Math.hypot(y.x-m.x,y.z-m.z),A=Math.ceil(R/.15);for(let P=1;P<=A;P++)if(!this.walkable(m.x+(y.x-m.x)*P/A,m.z+(y.z-m.z)*P/A))return!1;return!0},v=new I(n,0,i);for(;M<_.length;){let m=M;for(let y=M+1;y<Math.min(_.length,M+26);y++)E(v,_[y])&&(m=y);S.push(_[m]),v=_[m],M=m+1}return S}doorNear(e,t){let n=null,i=t;for(let s of this.doors){let a=Math.hypot(s.pos.x-e.x,s.pos.z-e.z);a<i&&Math.abs(s.pos.y-1.1-this.floorY(e.x,e.z))<1.5&&(i=a,n=s)}return n}surface(e,t){for(let n of this.rugs)if(e>n[0]&&e<n[2]&&t>n[1]&&t<n[3])return"rug";return this.room(e,t)?.step??"wood"}update(e,t,n,i){this.clothTime.value=t,this.hearth.forEach((s,a)=>{s.scale.y=(.24+a%2*.1)*(1+.22*Math.sin(t*(9+a*2.3)+a)+.12*Math.sin(t*23+a)),s.position.x=-6.72+a*.09+Math.sin(t*5+a*2)*.012});for(let s of this.doors){if(s.open!==s.target){let o=s.speed*e;s.open=s.target>s.open?Math.min(s.target,s.open+o):Math.max(s.target,s.open-o)}let a=s.open*s.open*(3-2*s.open);s.pivot.rotation.y=(s.def.ax==="x"?0:Math.PI/2)+a*1.75*(s.def.t==="front"?1:-1)}this.seen=this.visible(n.x,n.z);for(let s of this.dynamic)s.o.visible=this.seen.has(s.room)&&Math.abs(s.x-n.x)<i&&Math.abs(s.z-n.z)<i}visible(e,t){let n=this.room(e,t)?.id,i=new Set(n?[n]:Hn.map(a=>a.id)),s=n?[n]:[];for(let a=0;a<4&&s.length;a++){let o=[];for(let c of s)for(let l of Rl){if(!l.b||l.a!==c&&l.b!==c||l.t!=="open"&&!this.doors.some(d=>d.def===l&&d.open>.01))continue;let h=l.a===c?l.b:l.a;i.has(h)||(i.add(h),o.push(h))}s=o}return i}};var Jh={value:0};function Zh(r,e,t=dt,n=1){let i=Tt.cloth_n,s=new Qe({map:Tt.ceil_d,normalMap:i,roughness:.96,color:r,side:t});return s.normalScale.set(.8,.8),s.onBeforeCompile=a=>{a.uniforms.uT=Jh,a.vertexShader=`uniform float uT; varying float vHem;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vec4 cw=modelMatrix*vec4(position,1.); float hk=${e<0?"clamp(-position.y*.5,0.,1.)":"clamp(1.-position.y/1.3,0.,1.)"}; float am=${Math.abs(e).toFixed(3)}*hk*hk;
      transformed.x+=sin(uT*1.3+cw.x*3.+cw.z*2.+position.y*3.)*am; transformed.z+=(sin(uT*1.1+cw.x*2.6+position.y*4.)+.6*sin(cw.x*9.))*am; vHem=position.y;`),a.fragmentShader=`varying float vHem;
`+a.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
      ${e>0?"float dirt=smoothstep(.75,.0,vHem); diffuseColor.rgb*=mix(vec3(1.),vec3(.34,.27,.2),dirt*.85); ":""}`)},s.customProgramCacheKey=()=>`cloth${e}`,s}var zf=()=>{let r=Zh(13617594,-.05);return r.vertexColors=!1,r},Yh=null;function Gf(r=1){Yh??(Yh=Zh(14078144,.004,dt));let e=new Ke,t=new ye(El.sheet.geometry,Yh);return t.castShadow=t.receiveShadow=!0,e.add(t),e.scale.setScalar(r),e}var Pl=class{constructor(){this.root=new Ke;this.body=new Ke;this.head=new Ke;this.arms=[];this.feet=[];this.jaw=0;this.reach=0;this.phase=0;this.twitch=new I;this.tw=0;this.look=new be;this.stepT=0;this.pose={a:0};this.lean=0;this.eyes=[];this.crouch=0;this.stepCb=()=>{};let e=new Qe({map:Tt.skin_d,normalMap:Tt.skin_n,roughness:.52,color:12104874}),t=new Qe({map:Tt.face_d,normalMap:Tt.face_n,roughness:.47,color:13947080});t.normalScale.set(.9,.9);let n=new Qe({map:Tt.hair,alphaTest:.32,side:dt,roughness:.42,color:9076856}),i=Zh(9279124,.035),s=(d,u)=>{let f=new ye(El[d].geometry,u);return f.castShadow=f.receiveShadow=!0,f};this.root.add(this.body);let a=s("gown",i);this.body.add(a),this.body.add(this.head),this.head.position.set(0,1.93,.045),this.headMesh=s("head",t),this.headMesh.morphTargetInfluences=[0],this.headMesh.position.set(0,.1,0),this.mouth=s("mouth",new _t({color:327937,side:dt})),this.mouth.morphTargetInfluences=[0],this.mouth.position.copy(this.headMesh.position),this.mouth.castShadow=!1;let o=s("hair",n);o.position.copy(this.headMesh.position),this.fringe=s("fringe",n),this.fringe.position.copy(o.position),this.head.add(this.fringe);let c=new ye(new vt(.038,.058,.2,18,3),e);c.position.set(0,-.055,-.034),c.castShadow=!0,this.head.add(this.headMesh,this.mouth,o,c);let l=bs(32,[[0,"rgba(190,205,215,1)"],[.3,"rgba(120,140,150,.5)"],[1,"rgba(0,0,0,0)"]]),h=new Oi({map:l,blending:Sn,transparent:!0,depthWrite:!1,opacity:.5});for(let d of[-1,1]){let u=new ki(h);u.scale.setScalar(.024),u.position.set(d*.0413,.134,.086),this.eyes.push(u),this.head.add(u)}for(let d of[-1,1]){let u=new Ke,f=new Ke;u.position.set(d*.188,1.725,0),u.add(s("sleeve",i)),f.position.y=-.46;let b=s("hand",e);d<0&&(b.scale.x=-1),b.rotation.y=d*-1.3,f.add(b),u.add(f),this.body.add(u),this.arms.push({sh:u,el:f,s:d});let x=new Ke,g=s("foot",e);d<0&&(g.scale.x=-1),x.add(g),x.position.set(d*.1,0,0),this.root.add(x),this.feet.push(x)}}update(e,t,n,i,s){this.phase+=n*e*2.1;let a=Math.floor(this.pose.a/Math.PI);this.stepT+=e;let o=i?1/15:1/11;if(this.jaw+=((i?.75+.25*Math.sin(t*9):s<3?.18:.04)-this.jaw)*Math.min(1,e*6),this.headMesh.morphTargetInfluences[0]=this.mouth.morphTargetInfluences[0]=this.jaw,this.mouth.visible=!0,this.reach+=((i?1:0)-this.reach)*Math.min(1,e*3),this.lean+=((i?.24:.07)-this.lean)*Math.min(1,e*3),this.tw-=e,this.tw<0){this.tw=Math.random()<.35?.05+Math.random()*.1:.8+Math.random()*3.2;let d=this.tw<.2?.85:i?.18:.42;this.twitch.set((Math.random()-.4)*d*.6,(Math.random()-.5)*d*.8,(Math.random()-.5)*d*1.7)}if(this.stepT<o)return;this.stepT=0,this.pose.a=this.phase,Math.floor(this.phase/Math.PI)!==a&&n>.05&&this.stepCb();let c=this.phase,l=()=>(Math.random()-.5)*(i?.05:.018),h=Math.min(1,n);this.body.position.y=-this.crouch*.5+Math.abs(Math.sin(c))*.035*h,this.body.rotation.set(this.lean+this.crouch*.5,Math.sin(c)*.06*h,Math.sin(c)*.045*h+l()),this.head.rotation.set(this.twitch.x-this.lean*.6+this.look.y,this.twitch.y+this.look.x,this.twitch.z+.16+l(),"YXZ");for(let{sh:d,el:u,s:f}of this.arms){let b=Math.sin(c+(f>0?0:Math.PI));d.rotation.set(-this.reach*(1.25+.2*b)+b*.16*h*(1-this.reach)+l(),0,f*(.07+.1*this.reach)+l()),u.rotation.set(-.16-this.reach*(.45-.25*b),0,0)}this.feet.forEach((d,u)=>{let f=c+(u?0:Math.PI);d.position.z=Math.cos(f)*.17*h,d.position.y=Math.max(0,Math.sin(f))*.07*h,d.rotation.x=Math.max(0,Math.sin(f))*.5*h})}};var a_=Hn.filter(r=>!r.id.startsWith("stair")).map(r=>r.id),Il=class{constructor(e,t,n){this.L=e;this.A=t;this.T=n;this.rig=new Pl;this.pos=new I(12,0,-12);this.yaw=0;this.state="dormant";this.alert=0;this.seesNow=!1;this.path=[];this.goal=new I;this.rep=0;this.wait=0;this.timer=0;this.speed=0;this.lastSeen=new I;this.lost=0;this.doorWait=0;this.breathV=null;this.humV=null;this.voiceT=6;this.hidCheck=0;this.caught=!1;this.chases=0;this.escaped=0;this.passedHidden=0;this.onChase=()=>{};this.onLose=()=>{};this.onEvent=()=>{};this.sv=new I;this.after="search";this.rig.stepCb=()=>{this.state!=="asleep"&&this.state!=="dormant"&&this.A.play("step_her",{pos:this.sv.copy(this.pos).clone(),vol:this.state==="chase"?1.3:.75,rate:.85+Math.random()*.2,ref:1.8})}}place(e){this.pos.copy(e),this.pos.y=this.L.floorY(e.x,e.z),this.path=[]}wake(){this.state==="dormant"&&(this.state="patrol",this.breathV=this.A.play("her_breath",{pos:this.pos,loop:!0,vol:.55,ref:1,rate:.85}),this.humV=this.A.play("lullaby",{pos:this.pos,loop:!0,vol:.16,ref:1.3,rate:.62}))}silence(){this.breathV?.stop(.5),this.humV?.stop(.5),this.breathV=this.humV=null}hear(e,t,n=!1){if(this.state==="dormant"||this.state==="stunned"||this.state==="finale"||this.state==="asleep"||this.state==="chase"&&!n)return;let i=Math.hypot(e.x-this.pos.x,e.z-this.pos.z),s=this.L.los(this.pos.x,this.pos.z,e.x,e.z)?1:.62;if(i>t*this.T.hear*s)return;this.alert=Math.min(.95,this.alert+.2),this.state="investigate";let a=n?.3:Math.min(2.5,i*.18),[o,c]=this.L.near(e.x+(Math.random()-.5)*a,e.z+(Math.random()-.5)*a);this.goal.set(o,0,c),this.path=this.L.path(this.pos,this.goal),this.wait=0,n&&this.onEvent("lured"),Math.random()<.5&&this.A.play("moan1",{pos:this.pos.clone(),vol:.7,rate:.95})}stun(){if(this.state==="asleep"||this.state==="dormant")return!1;let e=this.state==="finale";return this.state==="chase"&&this.escaped++,this.state="stunned",this.timer=this.T.stun*(e?.5:1),this.after=e?"finale":"search",this.A.play("scream1",{pos:this.pos.clone(),vol:1.1,rate:.85}),this.onLose(),!0}finale(e){this.state="finale",this.goal.copy(e),this.path=[],this.rep=0}sleep(){this.state="asleep",this.silence(),this.path=[]}startChase(e){this.state!=="chase"&&(this.state="chase",this.chases++,this.lost=0,this.lastSeen.copy(e.pos),this.A.play("scream1",{pos:this.pos.clone(),vol:1.4,ref:3}),this.onChase())}far(e){let t=this.L.randomIn("cellar"),n=-1;for(let i of a_){let s=this.L.randomIn(i),a=Math.hypot(s.x-e.pos.x,s.z-e.pos.z);if(a<9||!this.L.path(this.pos,s).length)continue;let c=30-a+Math.random()*14*(1.3-this.T.bold);c>n&&(n=c,t=s)}return t}update(e,t,n){if(this.caught=!1,this.state==="dormant"){this.sync(e,t,!1,99);return}let i=n.pos.x-this.pos.x,s=n.pos.z-this.pos.z,a=Math.hypot(i,s),o=Math.atan2(i,s),c=0,l=Math.abs(Wt.euclideanModulo(o-this.yaw+Math.PI,Math.PI*2)-Math.PI),h=a<16&&this.L.los(this.pos.x,this.pos.z,n.pos.x,n.pos.z),d=(n.torch?11:5.5)*(n.crouch?.6:1)*this.T.see;this.state==="chase"&&(d=18,l*=.6),this.seesNow=h&&!n.hidden&&(a<d&&l<1.25||a<1.5);let u=this.state==="patrol"||this.state==="investigate"||this.state==="search";switch(u&&(this.seesNow?(this.alert+=e*(.35+1.6*(1-a/d))*(this.state==="patrol"?1:1.6),this.alert>.25&&a>3&&this.lastSeen.copy(n.pos),this.alert>=1&&this.startChase(n)):this.alert=Math.max(0,this.alert-e*.12)),this.state){case"patrol":c=this.T.walk,this.path.length||(this.wait-=e,c=0,this.wait<0&&(this.path=this.L.path(this.pos,this.far2(n)),this.wait=1.5+Math.random()*4));break;case"investigate":c=this.T.walk*1.55,this.path.length||(this.state="search",this.timer=9,this.wait=1.5);break;case"search":if(c=this.T.walk*1.35,this.timer-=e,!this.path.length&&(c=0,this.wait-=e,this.wait<0)){let x=this.lastSeen.lengthSq()?this.lastSeen:this.pos,[g,p]=this.L.near(x.x+(Math.random()-.5)*7,x.z+(Math.random()-.5)*7);this.path=this.L.path(this.pos,new I(g,0,p)),this.wait=1+Math.random()*2}this.timer<0&&(this.state="patrol",this.alert=0);break;case"chase":c=this.T.chase*(this.L.room(this.pos.x,this.pos.z)?.id.startsWith("stair")?.8:1),this.alert=1,this.seesNow?(this.lost=0,this.lastSeen.copy(n.pos)):this.lost+=e,this.rep-=e,this.rep<0&&(this.rep=.3,this.path=this.L.path(this.pos,this.lost<1.6&&!n.hidden?n.pos:this.lastSeen)),(this.lost>1.6&&!this.path.length||this.lost>7)&&(this.state="search",this.timer=14,this.wait=1.2,this.alert=.4,this.escaped++,this.onLose(),this.A.play("moan4",{pos:this.pos.clone(),vol:.9}));break;case"stunned":c=0,this.timer-=e,this.timer<0&&(this.state=this.after,this.timer=7,this.wait=.5,this.alert=0);break;case"finale":c=this.T.walk*1.25,this.rep-=e,this.rep<0&&(this.rep=.6,this.path=this.L.path(this.pos,this.goal));break;case"asleep":c=0;break}let f=c,b=this.path[0];if(b&&c>0){let x=this.L.doorNear(this.pos,1.15);x&&x.solid&&!x.locked&&this.crosses(x,b)&&(f=0,this.doorWait<=0&&(this.doorWait=this.state==="chase"?.85:1.6,this.state==="chase"&&this.A.play("knock",{pos:x.pos,vol:1.3,rate:1.1})),this.doorWait-=e,this.doorWait<=0&&(x.speed=this.state==="chase"?4:.8,x.target=1,x.open=.56,this.A.play(this.state==="chase"?"slam":"creak1",{pos:x.pos,vol:1})));let g=b.x-this.pos.x,p=b.z-this.pos.z,_=Math.hypot(g,p);if(_<.14)this.path.shift();else{let S=Math.min(_,f*e);this.pos.x+=g/_*S,this.pos.z+=p/_*S,this.turn(Math.atan2(g,p),e*(this.state==="chase"?9:4))}}else f=0;(this.state==="chase"||this.alert>.35)&&this.seesNow&&!f&&this.turn(o,e*4),this.pos.y=this.L.floorY(this.pos.x,this.pos.z),this.speed=f,(this.state==="chase"||this.state==="finale"||u&&a<.75&&!n.hidden)&&a<.95&&!n.hidden&&h&&(this.caught=!0),n.hidden&&a<3.2&&(this.state==="search"||this.state==="investigate"||this.state==="patrol")?(this.hidCheck+=e,n.breath?this.passedHidden+=e:this.hidCheck>1.3&&a<2.6&&(this.hidCheck=0,Math.random()<.5&&(this.caught=!0))):a>4&&(this.hidCheck=0,this.passedHidden>1.2&&this.onEvent("held"),this.passedHidden=0),this.voiceT-=e,this.voiceT<0&&this.state!=="asleep"&&this.state!=="stunned"&&(this.voiceT=9+Math.random()*12,this.A.play(["moan1","moan2","moan4","growl"][Math.floor(Math.random()*(this.state==="chase"?4:3))],{pos:this.pos.clone(),vol:.6,rate:.85+Math.random()*.25})),this.humV?.set(this.state==="patrol"||this.state==="search"?.2:.02,.8),this.rig.look.set(this.seesNow?Wt.clamp(Wt.euclideanModulo(o-this.yaw+Math.PI,Math.PI*2)-Math.PI,-1,1):Math.sin(t*.7)*.35,.05),this.sync(e,t,this.state==="chase"||this.state==="finale",a)}far2(e){return Math.random()<this.T.bold?this.L.randomIn(this.L.room(e.pos.x,e.pos.z)?.id.replace("stair1","cellar").replace("stair2","laundry")??"hall"):this.far(e)}crosses(e,t){let n=e.def.ax==="x",i=n?this.pos.z-e.def.z:this.pos.x-e.def.x,s=n?t.z-e.def.z:t.x-e.def.x;return i*s<=.02||Math.abs(s)<.25}turn(e,t){let n=Wt.euclideanModulo(e-this.yaw+Math.PI,Math.PI*2)-Math.PI;this.yaw+=Wt.clamp(n,-t,t)}sync(e,t,n,i){let s=this.rig;s.root.position.copy(this.pos),s.root.rotation.y=this.yaw,s.crouch+=((this.state==="asleep"?1.5:this.state==="stunned"?.55:0)-s.crouch)*Math.min(1,e*2.2),s.update(e,t,this.speed,n&&this.state!=="stunned",i),s.root.position.y=this.pos.y-(this.state==="asleep"?Math.min(1,s.crouch/1.5)*.28:0)}};var qi="#d9d2c0",ba="rgba(217,210,192,.58)",Vf="#c2452d",Ll=class{constructor(e){this.input=e;this.W=1600;this.H=900;this.screen=null;this.vr=!1;this.rects=[];this.rep=0;this.axis=0;this.time=0;this.onMove=()=>{};this.onOk=()=>{};this.k=1;this.cv=document.getElementById("ui"),this.c=this.cv.getContext("2d"),this.tex=new os(this.cv),this.tex.colorSpace=bt,this.tex.generateMipmaps=!1,this.tex.minFilter=Ct,this.panel=new ye(new yt(2.5,2.5*9/16),new _t({map:this.tex,transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1})),this.panel.renderOrder=999,this.panel.position.set(0,0,-1.9),this.panel.frustumCulled=!1,this.resize(!1)}resize(e){this.vr=e,this.cv.style.visibility=e?"hidden":"visible";let t,n;if(e)t=1600,n=900,this.W=1600,this.H=900;else{let i=Math.min(2,devicePixelRatio||1);t=innerWidth*i,n=innerHeight*i,this.H=900,this.W=900*innerWidth/innerHeight}this.cv.width=Math.round(t),this.cv.height=Math.round(n),this.k=this.cv.height/this.H,this.tex.dispose()}open(e){this.screen=e,e&&(e.sel=Math.min(e.sel??0,Math.max(0,e.items.length-1)))}begin(){this.c.setTransform(this.k,0,0,this.k,0,0),this.c.clearRect(0,0,this.W,this.H),this.c.textBaseline="alphabetic",this.c.textAlign="left"}end(){this.vr&&(this.tex.needsUpdate=!0)}text(e,t,n,i,s=qi,a="left",o="Fell"){let c=this.c;c.font=`${i}px ${o}, serif`,c.textAlign=a,c.fillStyle=s,c.shadowColor="rgba(0,0,0,.85)",c.shadowBlur=9,c.fillText(e,t,n),c.shadowBlur=0}wrap(e,t,n,i,s,a,o=qi,c="Fell",l="left"){let h=this.c;h.font=`${s}px ${c}, serif`;for(let d of e.split(`
`)){let u="";for(let f of d.split(" ")){let b=u?u+" "+f:f;h.measureText(b).width>i&&u?(this.text(u,t,n,s,o,l,c),n+=a,u=f):u=b}u&&this.text(u,t,n,s,o,l,c),n+=a*(d?1:.55)}return n}key(e,t,n,i,s=26,a="left"){let o=this.c,c=this.input.glyph(e);o.font=`${s*.82}px Fell, serif`;let l=Math.max(s*1.25,o.measureText(c).width+s*.7);o.font=`${s}px Fell, serif`;let h=o.measureText(i).width;return a==="center"&&(t-=(l+12+h)/2),o.fillStyle="rgba(10,10,9,.6)",o.strokeStyle=qi,o.lineWidth=1.6,o.beginPath(),o.roundRect(t,n-s*.95,l,s*1.25,s*.62),o.fill(),o.stroke(),this.text(c,t+l/2,n-s*.06,s*.82,qi,"center"),this.text(i,t+l+12,n,s),l+12+h}menu(e){let t=this.screen;if(!t)return;let n=this.c,i=this.input,s=t.items.length,a=(i.hit("down")?1:0)-(i.hit("up")?1:0),o=i.move.y;this.rep-=e,Math.abs(o)>.55?(Math.sign(o)!==this.axis||this.rep<0)&&(this.rep=this.axis===Math.sign(o)?.14:.38,this.axis=Math.sign(o),a+=this.axis):Math.abs(i.move.x)<.5&&(this.axis=0),i.kind==="keys"&&(i.hit("up")||i.hit("down")),a&&s&&(t.sel=((t.sel+a)%s+s)%s,this.onMove());let c=(i.hit("right")?1:0)-(i.hit("left")?1:0);Math.abs(i.move.x)>.6&&Math.abs(o)<.4&&this.axis!==9&&(c=Math.sign(i.move.x),this.axis=9);let l=t.items[t.sel];c&&l?.adj&&(l.adj(c),this.onMove());for(let x of i.pressed)if(t.onBtn?.(x))return;if((i.hit("a")||i.hit("rt"))&&l){this.onOk(),l.act?l.act():l.adj?.(1);return}if((i.hit("b")||i.hit("start"))&&t.back){this.onOk(),t.back();return}for(let x of i.taps){if(this.vr){if(l){this.onOk(),(l.act??(()=>l.adj?.(1)))();return}continue}let g=x.y/innerHeight*this.H,p=this.rects.find(_=>g>_.y&&g<_.y+_.h);if(p){t.sel=p.i;let _=t.items[p.i];this.onOk(),_.act?_.act():_.adj?.(x.x>innerWidth*.36||t.side==="center"?1:-1);return}}t.dim&&(n.fillStyle=`rgba(4,5,5,${t.dim})`,n.fillRect(0,0,this.W,this.H));let h=t.side!=="center",d=h?Math.max(80,this.W*.07):this.W/2,u=h?"left":"center",f=t.y0??190;t.title&&(this.text(t.title,d,t.y0?t.y0-80:140,58,qi,u),f=t.y0??215),t.sub&&(this.wrap(t.sub,d,f-26,720,25,32,ba,"Fell",u),f+=36),this.rects=[];let b=s>9?50:58;if(t.items.forEach((x,g)=>{let p=g===t.sel,_=f+g*b+24;p&&h&&(n.fillStyle=Vf,n.fillRect(d-30,_-22,3,27)),this.text(x.label,d,_,p?37:33,p?"#fff8e6":ba,u),x.value&&this.text(x.value(),h?d+430:d,h?_:_+30,30,p?"#fff8e6":ba,h?"left":"center"),this.rects.push({y:_-b*.62,h:b,i:g})}),t.draw?.(this),t.hint!==""){let x=h?d:this.W/2-130;s&&(x+=this.key("a",x,this.H-46,l?.adj&&!l.act?"Change":"Select",23)+34),t.back&&this.key("b",x,this.H-46,"Back",23)}}pad(e,t,n){let i=this.c;i.save(),i.translate(e,t),i.scale(n,n),i.strokeStyle=qi,i.lineWidth=2,i.fillStyle="rgba(20,20,18,.75)",i.beginPath(),i.moveTo(-120,-88),i.bezierCurveTo(-200,-92,-236,40,-222,118),i.bezierCurveTo(-212,168,-160,150,-118,82),i.lineTo(118,82),i.bezierCurveTo(160,150,212,168,222,118),i.bezierCurveTo(236,40,200,-92,120,-88),i.closePath(),i.fill(),i.stroke();let s=(o,c,l)=>{i.beginPath(),i.arc(o,c,l,0,7),i.stroke()};s(-132,-26,28),s(-132,-26,15),s(64,34,28),s(64,34,15);for(let[o,c]of[[132,-52],[132,0],[106,-26],[158,-26]])s(o,c,12);i.strokeRect(-76,10,17,50),i.strokeRect(-92.5,26.5,50,17);for(let o of[-1,1])i.beginPath(),i.roundRect(o*134-36,-112,72,18,7),i.stroke(),i.beginPath(),i.roundRect(o*134-26,-146,52,28,9),i.stroke();s(-26,-30,7),s(26,-30,7),i.restore();let a=(o,c,l,h,d,u,f)=>{i.strokeStyle="rgba(217,210,192,.4)",i.lineWidth=1.3,i.beginPath(),i.moveTo(e+o*n,t+c*n),i.lineTo(e+l*n,t+h*n),i.stroke();let b=e+l*n+(f==="left"?10:-10);this.text(d,b,t+h*n-3,21,ba,f),this.text(u,b,t+h*n+24,26,qi,f)};a(-160,-132,-285,-168,"LT","Hold your breath","right"),a(-170,-103,-285,-106,"LB","Torch on / off","right"),a(-160,-26,-285,-44,"Left stick, press L3","Move, run","right"),a(-93,35,-285,18,"D-pad up","Wood's lamp (hidden writing)","right"),a(-93,35,-285,80,"D-pad left / right","Lean round corners","right"),a(-68,60,-285,142,"D-pad down","Smelling salts","right"),a(160,-132,285,-168,"RT","Camera flash","left"),a(170,-103,285,-106,"RB","Hold to aim, release to throw","left"),a(132,-52,285,-44,"Y","Journal, map, letters","left"),a(158,-26,285,18,"B","Crouch","left"),a(132,0,285,80,"A","Use, open, take, hide","left"),a(106,-26,285,142,"X","Fresh battery","left"),a(64,62,90,178,"Right stick, press R3","Look, recentre view","left"),a(-26,-23,-60,178,"View / Start","VR on / off, pause","right")}},Pe={PAPER:qi,DIM:ba,RED:Vf};var Dl=["NOVEMBER 1931","Vesper House comes down on Thursday. Pell & Sons have paid you to spend one night inside it, listing the clocks.","You are Nell Harrow. You were adopted at six. You remember nothing before that, except a tune.","The front door locks behind you. Somewhere above the rain, a woman is humming it."],$h=[{id:"l1",title:"Commission",by:"Pell & Sons, Demolition",room:"foyer",at:[3.5,.955,6.12],text:`Miss Harrow,

Inventory the clocks. Nothing else in the house is worth the cartage.

Our last man left before midnight and will not say why. He asked only that you be told this: if you hear singing, do not go and look for it.

The family name was Vesper. A surgeon, his wife, one girl. The girl was never found.`},{id:"l2",title:"I shall sing until she sleeps",by:"Ismene Vesper",room:"parlour",at:[-9.05,.475,7.3],text:`2nd November, 1911

Wren has not slept in nine nights. She says the dark has footsteps in it.

I sing and she grows quiet, but when I stop her eyes come open again. So I do not stop. My throat is raw as meat.

Aldous says there is a mechanical answer. With Aldous there always is.`},{id:"l3",title:"House rules",by:"Mrs. Pike, housekeeper",room:"dining",at:[8.35,.98,8.35],text:`To the new girl. Read it twice.

When the missus walks, shut every door behind you. It slows her.

She hears better than she sees. Go soft. Go low.

If she comes in, get in a wardrobe and HOLD YOUR BREATH till she has gone by.

She cannot abide a bright flash. Break a bottle and she will go to the noise.

Do not look under the white sheets.`},{id:"l4",title:"On the wax",by:"Dr. Aldous Vesper",room:"library",at:[-12.45,.775,-3.05],text:`Wax holds what the throat cannot.

Five cylinders, five verses, one voice. The box will sing when Ismene is asleep, or away, or gone. The child need never know the difference.

The subject tires by the third verse. I have asked her to go on. I have asked her firmly.`},{id:"l5",title:"Correction of a fault",by:"Dr. Aldous Vesper",room:"study",at:[-1.75,1.1,-4.42],text:`The fault is in the mouth. It closes.

I have corrected it with silk, eleven stitches to a side, so that the last verse may be held as long as the wax requires.

She does not weep. She hums. It is really very beautiful.

The nursery key is here on my desk. The child is not to be let out until the work is finished.`},{id:"l6",title:"He has moved my mouth",by:"Ismene Vesper",room:"master",at:[-11.02,.625,-14.3],text:`he has moved my mouth

i can only make the one shape now

wren is not in her bed. i have looked in all the beds. i have looked under all the sheets

if i am very quiet i will hear her feet

if i am very quiet

if i am`},{id:"l7",title:"What I did",by:"Agnes Pike",room:"cellar",at:[26.65,.415,-2.05],text:`God forgive me, I took the child out by the laundry stair in a linen basket, under the sheets, and I told her not to make a sound.

She did not. Not for a year.

I gave her to my sister in Harrow Lane. I gave her a plain name.

The missus is still listening for her. I hear her through the floor. Nobody ever told her the girl got out.`},{id:"l8",title:"Parish register",by:"St. Jude's, Harrow Lane",room:"works",at:[24.75,.875,-12.75],text:`Received this day, 19 November 1911:

One female child, about six years. Healthy. Will not speak. Hums constantly.

Startles at clocks.

Answers to NELL.`}],Nl={leave:{name:"The Appraiser",pages:["You turn the key and do not look back.","On Thursday the house comes down. The men say the singing went on until the last wall.","You still hum when you are working. You have never asked yourself where you learned it."]},hush:{name:"Hush",pages:["The fifth verse ends. The house, for the first time in twenty years, is quiet.","She folds down onto the nursery floor with her long hands in her lap, like something put away.","You walk out into a grey morning. You did not list a single clock."]},wren:{name:"Wren",pages:["You know the last verse. You sing it before the wax does.","Her head turns. The stitched mouth tries, and fails, to make another shape. So you say it for her: I got out, Mama. I got out.","Her hand is cold on your hair, and careful. Then there is only a nightgown on the boards.","You leave by the front door, in daylight, under your own name."]},kept:{name:"Kept",pages:["She has been listening for so long. She is not going to be particular.","There is a new sheet in the parlour. Under it, someone is humming."]}},Fl=[["seen","First sight","See her, and get away"],["flash","Say cheese","Stop her with a flashbulb"],["breath","Not a sound","Hold your breath while she passes your wardrobe"],["bottle","Over there","Lure her away with a bottle"],["wood","What the child wrote","Read a message by Wood's lamp"],["letters","Archivist","Find all eight letters"],["clean","Three candles","Finish without being caught"],["swift","Before midnight","Finish in under twelve minutes"],["vigil","Vigil","Finish on the hardest setting"],["wren","Wren","Remember your name"]];var gr=[{id:"visitor",name:"Visitor",note:"Slower steps, duller ears. Score x0.75",mult:.75,drain:.7,T:{chase:2.35,walk:.85,hear:.7,see:.75,stun:7,bold:.12}},{id:"tenant",name:"Tenant",note:"As the house intends. Score x1",mult:1,drain:1,T:{chase:2.85,walk:1.05,hear:1,see:1,stun:5,bold:.25}},{id:"vigil",name:"Vigil",note:"She is nearly as fast as you are. Score x1.5",mult:1.5,drain:1.35,T:{chase:3.2,walk:1.25,hear:1.3,see:1.2,stun:3.6,bold:.4}}],Wf=/Android|iPhone|iPad/i.test(navigator.userAgent),qf={quality:Wf?1:2,sens:1,invert:!1,rumble:!0,volume:.9,bright:Wf?1.2:1,snap:!0,gyro:!1,ipd:64,fov:92,lens:1,vign:!0,diff:1,name:"NELL",ach:[],scores:[],queue:[]},Xf={load(){try{return{...qf,...JSON.parse(localStorage.getItem("hush")||"{}")}}catch{return{...qf}}},save(r){try{localStorage.setItem("hush",JSON.stringify(r))}catch{}}},Ye=(r,e,t)=>new I(r,e,t),Rt=Wt.clamp,_s=Wt.lerp,An=(r,e)=>r+Math.random()*(e-r),zn=r=>r[Math.floor(Math.random()*r.length)],Kf=r=>`${Math.floor(r/60)}:${String(Math.floor(r%60)).padStart(2,"0")}`,Qh=class{constructor(){this.S=Xf.load();this.scene=new Fi;this.cam=new Et(68,1,.04,42);this.rig=new Ke;this.mode="title";this.time=0;this.yaw=0;this.pitch=0;this.poseYaw=0;this.eye=1.62;this.pos=Ye(0,0,10.4);this.vel=new be;this.crouch=!1;this.run=!1;this.stamina=1;this.breath=1;this.holding=!1;this.winded=0;this.nerve=1;this.torchOn=!0;this.uv=0;this.battery=1;this.cells=1;this.bulbs=2;this.bottles=1;this.salts=1;this.candles=3;this.charge=1;this.lean=0;this.hide=null;this.keys=new Set;this.cyl=0;this.letters=new Set;this.clock=0;this.diff=gr[1];this.bob=0;this.stepD=0;this.msg="";this.msgT=0;this.aim=0;this.hintI=0;this.hintT=0;this.visited=new Set;this.wind=-1;this.windA=null;this.slept=!1;this.leaving=0;this.unlocked=!1;this.pool=[];this.tq=new ct;this.things=[];this.things0=[];this.flying=[];this.sheets=[];this.dirT=20;this.bolt=0;this.boltT=18;this.app=null;this.focus=null;this.voices={};this.heartT=0;this.caughtT=0;this.endI=0;this.endT=0;this.endK="kept";this.introI=0;this.reading=null;this.tab=0;this.nameC=[];this.nameI=0;this.last=null;this.online=null;this.onlineMsg="";this.fps=60;this.slow=0;this.xrOk=!1;this.toast=null;this.rock=0;this.ctrl=[];this.fadeXR=0;this.rankAll=0;this.uvRead=0;this.pausedFrom=!1;this.snapL=!1;this.needCentre=!0;this.hidSeen=0;this.windTick=0;this.sawT=0;this.flick=0;this.tipZ=0;this.adapt=1;this.ev=e=>{e==="lured"&&this.award("bottle"),e==="held"&&this.award("breath")};let e=document.getElementById("gl");this.R=new Al(e),this.I=new xs(e),this.I.xr=this.R.gl.xr,this.apply(),addEventListener("resize",()=>this.resize()),this.scene.background=new xe(131843),this.scene.fog=new Or(263687,.062),this.rig.add(this.cam),this.scene.add(this.rig);for(let n=0;n<2;n++){let i=this.R.gl.xr.getController(n);i.addEventListener("connected",s=>{i.userData.hand=s.data.handedness}),this.rig.add(i),this.ctrl.push(i)}navigator.xr?.isSessionSupported("immersive-vr").then(n=>{this.xrOk=n}).catch(()=>{}),document.addEventListener("visibilitychange",()=>{document.hidden?(this.mode==="play"&&this.pause(),this.A?.ctx.suspend()):this.A?.ctx.resume()});let t=()=>this.A?.resume();for(let n of["pointerdown","keydown","touchstart"])addEventListener(n,t);this.boot()}apply(){let e=this.S;this.R.quality=e.quality,this.R.ipd=e.ipd/1e3,this.R.fovVR=e.fov,this.R.brightness=e.bright,this.R.fin.uniforms.k1.value=.22*e.lens,this.R.fin.uniforms.k2.value=.16*e.lens,this.I.sens=e.sens,this.I.invert=e.invert,this.I.rumbleOn=e.rumble,this.A?.volume(e.volume),this.I.sensors(e.gyro||this.R.mode==="cardboard"),this.torch&&this.torch.shadow.mapSize.setScalar(e.quality>=2?1024:512)}save(){Xf.save(this.S)}resize(){this.R.resize(),this.U?.resize(this.R.mode!=="flat"||this.R.gl.xr.isPresenting)}async boot(){let e=document.querySelector("#bar i"),t=document.getElementById("err"),n=0,i=0,s=()=>{e.style.width=`${(n*.7+i*.3)*100}%`};try{this.A=new Tl,await Promise.all([document.fonts.load("20px Fell"),document.fonts.load("20px Hand")]),await Promise.all([If(this.R.gl,c=>{n=c,s()}),this.A.load(c=>{i=c,s()})]),this.L=new Cl(zf(),Jh),this.scene.add(this.L.group),this.A.los=c=>{let l=this.cam.getWorldPosition(Ye(0,0,0));return this.L.los(l.x,l.z,c.x,c.z)},this.H=new Il(this.L,this.A,gr[1].T),this.scene.add(this.H.rig.root),this.lighting(),this.U=new Ll(this.I),this.cam.add(this.U.panel),this.U.panel.visible=!1,this.U.onMove=()=>this.A.play("ui_move",{ui:!0,vol:.5}),this.U.onOk=()=>this.A.play("ui_ok",{ui:!0,vol:.35}),this.apply(),this.reset(),this.titleView(),this.titleMenu(),this.R.gl.compile(this.scene,this.cam);let a=document.getElementById("boot");a.style.opacity="0",a.style.pointerEvents="none",setTimeout(()=>a.remove(),1300),this.voices.rain=this.A.play("rain",{loop:!0,vol:.3}),this.voices.wind=this.A.play("wind",{loop:!0,vol:.35}),this.voices.drone=this.A.play("drone",{loop:!0,vol:.28}),this.voices.chase=this.A.play("chase",{loop:!0,vol:0}),this.voices.breath=this.A.play("breath_calm",{loop:!0,vol:0}),this.voices.pant=this.A.play("breath_fast",{loop:!0,vol:0}),this.voices.cellar=this.A.play("cellar",{loop:!0,vol:0}),this.voices.clock=this.A.play("clock",{loop:!0,vol:.8,pos:this.L.clockPos,ref:1.1}),this.voices.whisper=this.A.play("whisper",{loop:!0,vol:0});let o=performance.now();this.R.gl.setAnimationLoop(c=>{let l=Math.min(.05,Math.max(.001,(c-o)/1e3));o=c,this.fps=_s(this.fps,1/l,.03),this.frame(l)}),this.flush()}catch(a){console.error(a),t.textContent="The house would not open: "+(a instanceof Error?a.message:String(a))+". Update Android System WebView or your browser, then try again."}}lighting(){let e=this.scene;this.hemi=new Jr(5661804,3023899,.95),e.add(this.hemi);let t=new Fi;t.background=new xe(725014);for(let[u,f,b,x,g]of[[0,4,-6,5932720,3],[6,0,2,11561516,1.6],[-6,1,3,2767434,3]]){let p=new ye(new gi(g),new _t({color:new xe(x).multiplyScalar(2)}));p.position.set(u,f,b),t.add(p)}let n=new lr(this.R.gl);e.environment=n.fromScene(t,.06).texture,e.environmentIntensity=.13;let i=kn(256,256,u=>{u.fillStyle="#000",u.fillRect(0,0,256,256);let f=u.createRadialGradient(128,128,4,128,128,126);f.addColorStop(0,"#fff"),f.addColorStop(.22,"#e9e6de"),f.addColorStop(.3,"#b9b4a8"),f.addColorStop(.4,"#cfcabd"),f.addColorStop(.55,"#6d6960"),f.addColorStop(.85,"#34312b"),f.addColorStop(1,"#000"),u.fillStyle=f,u.beginPath(),u.arc(128,128,126,0,7),u.fill();for(let b=0;b<16;b++)u.fillStyle=`rgba(0,0,0,${Math.random()*.1})`,u.beginPath(),u.arc(60+Math.random()*136,60+Math.random()*136,3+Math.random()*12,0,7),u.fill()},!0);this.torch=new hs(16771528,60,26,.64,.5,1.2),this.torch.castShadow=!0,this.torch.shadow.mapSize.setScalar(this.S.quality>=2?1024:512),this.torch.shadow.camera.near=.15,this.torch.shadow.camera.far=18,this.torch.shadow.bias=-6e-4,this.torch.shadow.normalBias=.025,this.torch.shadow.radius=3,this.torch.map=i,e.add(this.torch,this.torch.target),this.fill=new yi(16769984,0,7,1.6),e.add(this.fill),this.flashL=new yi(15922943,0,30,1.1),e.add(this.flashL);for(let u=0;u<4;u++){let f=new yi(16748348,0,8,1.8);this.pool.push(f),e.add(f)}let s=420,a=new xt,o=new Float32Array(s*3);for(let u=0;u<s*3;u++)o[u]=Math.random()*8;a.setAttribute("position",new Ft(o,3)),this.dust=new as(a,new Ht({transparent:!0,depthWrite:!1,blending:Sn,uniforms:{T:{value:0},C:{value:Ye(0,0,0)},D:{value:Ye(0,0,-1)},P:{value:Ye(0,0,0)},on:{value:1},col:{value:new xe(1,.9,.75)},px:{value:900}},vertexShader:"uniform float T,on,px; uniform vec3 C,D,P; varying float a; void main(){ vec3 q=position+vec3(sin(T*.13+position.y)*.5,-T*.035+sin(T*.21+position.x)*.2,cos(T*.11+position.z)*.5); q=mod(q-C+4.,8.)-4.+C; vec3 d=q-P; float l=length(d); a=smoothstep(.86,.97,dot(d/l,D))*smoothstep(6.,.6,l)*smoothstep(.15,.6,l)*on; vec4 m=viewMatrix*vec4(q,1.); gl_Position=projectionMatrix*m; gl_PointSize=clamp(px*.0045/-m.z,1.,7.); }",fragmentShader:"uniform vec3 col; varying float a; void main(){ float r=length(gl_PointCoord-.5); gl_FragColor=vec4(col*a*.32*smoothstep(.5,.1,r),1.); }"})),this.dust.frustumCulled=!1,e.add(this.dust);let c=new vt(.03,1.75,5,32,1,!0);c.translate(0,-2.5,0),c.rotateX(Math.PI/2),c.scale(1,1,-1),this.beam=new ye(c,new Ht({transparent:!0,depthWrite:!1,side:dt,blending:Sn,uniforms:{on:{value:1},col:{value:new xe(1,.9,.74)},T:{value:0}},vertexShader:"varying vec3 p; varying vec3 n; varying vec3 e; void main(){ p=position; vec4 m=modelViewMatrix*vec4(position,1.); e=normalize(-m.xyz); n=normalize(normalMatrix*normal); gl_Position=projectionMatrix*m; }",fragmentShader:"uniform float on,T; uniform vec3 col; varying vec3 p,n,e; void main(){ float f=pow(abs(dot(n,e)),2.); float l=-p.z/5.; float k=smoothstep(1.,.1,l)*smoothstep(0.,.12,l); k*=.75+.25*sin(p.x*7.+T*.4+p.z*3.)*sin(p.y*6.-T*.3); gl_FragColor=vec4(col*f*k*.02*on,1.); }"})),this.beam.frustumCulled=!1,e.add(this.beam);let l=this.torchBody=new Ke,h=new Qe({color:3815992,metalness:.9,roughness:.42}),d=(u,f,b,x,g=h)=>{let p=new ye(new vt(u,f,b,24),g);p.rotation.x=-Math.PI/2,p.position.z=x,l.add(p)};d(.019,.019,.17,.05),d(.031,.02,.045,-.055),d(.033,.033,.02,-.085);for(let u=0;u<6;u++)d(.0205,.0205,.004,.02+u*.016);d(.028,.028,.002,-.0965,new _t({color:16773328})),l.position.set(.21,-.19,-.42),l.rotation.set(.04,.05,0),this.cam.add(l),this.vignetteXR=new ye(new yt(3,3),new _t({transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,opacity:0,map:bs(256,[[0,"rgba(0,0,0,0)"],[.3,"rgba(0,0,0,0)"],[.55,"rgba(0,0,0,1)"],[1,"rgba(0,0,0,1)"]])})),this.vignetteXR.position.z=-.6,this.vignetteXR.renderOrder=990,this.cam.add(this.vignetteXR)}reset(){for(let v of this.things0)v.removeFromParent();this.things0=[],this.things=[];for(let v of this.sheets)v.g.removeFromParent();this.sheets=[];for(let v of this.flying)v.o.removeFromParent();this.flying=[],this.diff=gr[this.S.diff],this.H.silence(),this.H.T=this.diff.T,this.H.state="dormant",this.H.rig.crouch=0,this.H.chases=this.H.escaped=0,this.H.alert=0,this.H.place(this.L.randomIn("laundry")),Object.assign(this,{yaw:0,pitch:0,crouch:!1,run:!1,stamina:1,breath:1,nerve:1,torchOn:!0,uv:0,battery:1,cells:1,bulbs:2,bottles:1,salts:1,candles:3,charge:1,hide:null,cyl:0,clock:0,hintI:0,hintT:0,wind:-1,slept:!1,leaving:0,unlocked:!1,dirT:25,app:null,msgT:0,uvRead:0}),this.keys.clear(),this.letters.clear(),this.visited.clear(),this.pos.set(0,0,10.3);for(let v of this.L.doors)v.locked=v.def.lock??null,v.open=v.target=0;this.L.exitGlow.material.color.setScalar(0);for(let v of this.L.lights)v.on=!0;let e=(v,m,y,R,A,P)=>{let N={id:v,pos:m,r:y,label:typeof R=="string"?()=>R:R,use:A,on:!0,obj:P};return P&&(P.position.copy(m),this.scene.add(P),this.things0.push(P)),this.things.push(N),N},t=(v,m,y)=>Ye(v,y+this.L.floorY(v,m),m),n=v=>{v.on=!1,v.obj&&(v.obj.visible=!1)},i=new Qe({color:11044170,metalness:1,roughness:.32}),s=new Qe({color:4860436,roughness:.35}),a=()=>{let v=new Ke,m=new ye(new vt(.036,.036,.12,24),s);v.add(m);for(let R of[-1,1]){let A=new ye(new vt(.039,.039,.014,24),i);A.position.y=R*.062,v.add(A)}for(let R of v.children)R.rotation.z=Math.PI/2,R.position.y&&(R.position.x=R.position.y,R.position.y=0);let y=new Ke;return v.position.y=.04,y.add(v),y},o=[[[-5.95,4.32,1.265],[-8.55,7.2,.47],[9.95,7.75,.98]],[[-12.35,-2.72,.775],[-6,-5.2,.445],[3.54,6.95,.955]],[[-5.45,-8.85,1.215],[-8.1,-14.45,.625]],[[8.9,-3.4,.965],[6.85,-14.25,.965]],[[29.4,.2,.875],[26,-12.9,.875]]];for(let v of o){let[m,y,R]=zn(v),A=e("cyl",t(m,y,R),.5,"Take the wax cylinder",()=>{n(A),this.cyl++,this.A.play("pickup",{vol:.8}),this.A.play("piano_one",{vol:.5,rate:1-this.cyl*.06}),this.say(this.cyl===5?"All five verses. The music box is in the nursery.":`Verse ${this.cyl} of 5`),this.H.wake(),this.cyl>1&&this.H.hear(this.pos,14+this.cyl*2),this.dirT=3},a());A.obj.rotation.y=An(0,6)}let c=new Qe({map:kn(128,176,v=>{v.fillStyle="#cbbd98",v.fillRect(0,0,128,176),v.font="11px Hand",v.fillStyle="#35271a";for(let m=22;m<160;m+=13)v.fillText(zn(["she will not sleep","i sing until","the wax holds it","do not go and look","footsteps in it"]),10,m)}),roughness:.9,side:dt});for(let v of $h){let m=new ye(new yt(.15,.21),c),y=new Ke;m.rotation.x=-Math.PI/2,m.rotation.z=An(-.6,.6),m.position.y=.006,m.receiveShadow=!0,y.add(m);let R=e(v.id,t(v.at[0],v.at[2],v.at[1]),.5,"Read the letter",()=>{n(R),this.letters.add(v.id),this.reading=v,this.mode="read",this.A.play("page",{vol:.8}),this.letters.size===8&&this.award("letters")},y)}let l=()=>{let v=new Ke,m=new ye(new Kr(.022,.005,8,20),i),y=new ye(new vt(.005,.005,.08,8),i),R=new ye(new Mn(.004,.018,.024),i);m.rotation.x=Math.PI/2,y.rotation.x=Math.PI/2,y.position.z=.06,R.position.set(0,0,.09),R.rotation.z=Math.PI/2;let A=new Ke;return A.add(m,y,R),A.position.y=.008,v.add(A),v},h=(v,m,y,R,A)=>{let P=e("key",t(y,R,A),.5,`Take the ${m}`,()=>{n(P),this.keys.add(v),this.A.play("key",{vol:.9}),this.say(`You have the ${m}`),this.H.hear(this.pos,9)},l());return P};h("study","study key",9.05,8.3,.98),h("nursery","nursery key",-.95,-4.55,1.095),h("front","front door key",29.84,-12.5,1.55).obj.rotation.set(Math.PI/2,0,Math.PI/2);let u=new ye(new vt(.02,.02,.01),i);u.rotation.x=Math.PI/2;let f=[[-2.9,6.8,0],[1.6,11.2,0],[-13.2,8.2,0],[-5,9.2,0],[13.2,5.2,0],[5,5,0],[7.6,11.4,0],[-13.3,.2,0],[-10.4,-5.9,0],[-3.4,.3,0],[.3,-6.3,0],[1.5,-13.8,0],[3.5,-4.6,0],[4.7,-5.8,0],[12.8,-2.2,0],[9.6,-3.45,.965],[-13.2,-12.4,0],[-6,-13.8,0],[-.8,-9.2,0],[13.2,-8,0],[9.6,-14.4,0],[20.8,-2,0],[27.8,-4,0],[22.6,2.4,0],[29.2,-14.8,0],[21,-12,0],[27.3,-9,0],[-7.8,2.9+.7,0],[11.8,3.5,0]];f.sort(()=>Math.random()-.5);let b=()=>{let v=new Ke;for(let m of[-.022,.022]){let y=new ye(new vt(.019,.019,.075,16),new Qe({color:8004632,roughness:.4,metalness:.3})),R=new ye(new vt(.019,.019,.012,16),i);y.position.set(m,.038,0),R.position.set(m,.08,0),v.add(y,R)}return v},x=v=>new Qe({color:v,roughness:.08,metalness:.1,transparent:!0,opacity:.72}),g=()=>{let v=[[0,0],[.036,0],[.037,.15],[.03,.18],[.013,.21],[.013,.27],[.016,.275],[.016,.285]].map(R=>new be(R[0],R[1])),m=new ye(new Xr(v,20),x(2375722));m.castShadow=!0;let y=new Ke;return y.add(m),y},p=()=>{let v=new Ke,m=new ye(new vt(.018,.018,.07,14),x(8366264)),y=new ye(new vt(.012,.014,.02,12),i);return m.position.y=.035,y.position.y=.08,v.add(m,y),v},_=()=>{let v=new Ke;for(let m of[-.03,.03]){let y=new ye(new gi(.024,14,10),x(13162728)),R=new ye(new vt(.011,.011,.025,12),i);y.position.set(m,.045,0),R.position.set(m,.012,0),v.add(y,R)}return v},S=(v,m,y,R)=>{for(let A=0;A<v;A++){let P=f.pop();if(!P)return;let[N,D]=P[2]?[P[0],P[1]]:this.L.near(P[0],P[1]),O=e("sup",t(N,D,P[2]),.5,m,()=>{n(O),R(),this.A.play("pickup",{vol:.7})},y())}},M=this.S.diff===2?-1:0;S(6+M,"Take the batteries",b,()=>{this.cells++,this.say(`Batteries: ${this.cells}`)}),S(5+M,"Take the flashbulbs",_,()=>{this.bulbs+=2,this.say(`Flashbulbs: ${this.bulbs}`)}),S(7,"Take the bottle",g,()=>{this.bottles++,this.say(`Bottles: ${this.bottles}`)}),S(3,"Take the smelling salts",p,()=>{this.salts++,this.say(`Smelling salts: ${this.salts}`)});for(let v of this.L.doors)e("door",v.pos,.6,()=>v.locked?this.keys.has(v.locked)?"Unlock the door":"Locked":v.target?"Close the door":v.def.t==="front"?"Leave the house":"Open the door",()=>this.useDoor(v));for(let v of this.L.hides)e("hide",v.front.clone().setY(v.front.y+1.3).addScaledVector(Ye(Math.sin(v.yaw),0,Math.cos(v.yaw)),-.55),.7,"Hide in the wardrobe",()=>this.enterHide(v));e("box",this.L.boxPos.clone(),.5,()=>this.slept?"The box is quiet":this.cyl<5?`The music box needs ${5-this.cyl} more`:this.wind<0?"Fit the five cylinders":"Keep winding",()=>this.useBox());let E=[[-13,9.4,!1],[-5.6,9.6,!1],[12.6,10.8,!1],[-3.2,-9,!0],[23,-1,!1],[27.6,-15,!1]];for(let[v,m,y]of E){let R=Gf(y?.62:.98+Math.random()*.06),[A,P]=this.L.near(v,m);R.position.set(A,this.L.floorY(A,P),P),R.rotation.y=An(0,6.3),this.scene.add(R),this.things0.push(R),this.sheets.push({g:R,t:An(12,40),small:y})}}say(e,t=3.4){this.msg=e,this.msgT=t}award(e){if(this.S.ach.includes(e))return;this.S.ach.push(e),this.save();let t=Fl.find(n=>n[0]===e);this.toast={t:4.5,s:t[1]},this.A.play("chime",{vol:.35,rate:1.6,ui:!0})}titleView(){this.mode="title",this.pos.set(-1.7,0,2.2),this.yaw=Math.PI/2*-1,this.pitch=0,this.H.state="dormant",this.H.place(Ye(3.1,0,2.95)),this.H.yaw=-Math.PI/2,this.H.speed=0,this.I.unlock(),this.I.touchPlay=!1}titleMenu(e=0){let t=[{label:"Enter the house",act:()=>this.diffMenu()},{label:"How to play",act:()=>this.helpMenu(()=>this.titleMenu(1))},{label:"Scoreboard",act:()=>this.boardMenu()},{label:"Keepsakes",act:()=>this.achMenu()},{label:"Settings",act:()=>this.setMenu(()=>this.titleMenu(4))}];Wi&&t.push({label:"Quit",act:()=>Of()}),this.U.open({items:t,sel:e,y0:400,draw:n=>{let i=Math.max(80,n.W*.07);n.text("Hush, Wren",i-4,270,132),n.text("One night. Five verses. Someone is listening for you.",i,328,29,Pe.DIM),n.text(this.I.padName?"Controller connected":"Connect a controller for the full game",i,n.H-96,23,Pe.DIM)}})}diffMenu(){this.U.open({title:"Who are you tonight?",sel:this.S.diff,dim:.35,back:()=>this.titleMenu(),items:gr.map((e,t)=>({label:e.name,act:()=>{this.S.diff=t,this.save(),this.startIntro()}})),draw:e=>e.text(gr[e.screen.sel].note,Math.max(80,e.W*.07),460,28,Pe.DIM)})}helpMenu(e){this.U.open({items:[],dim:.86,back:e,draw:t=>{t.text("How to play",t.W/2,92,50,Pe.PAPER,"center"),t.pad(t.W/2,320,Math.min(1.22,t.W/1160));let n=Math.min(1180,t.W-120);t.wrap("Find five wax cylinders and wind the music box in the nursery. She hears better than she sees: crouch, close doors behind you, and keep your torch low. If she finds you, blind her with the flash, throw a bottle the other way, or get into a wardrobe and hold your breath. Darkness frays your nerve. Three candles, three chances.",t.W/2,690,n,27,37,Pe.PAPER,"Fell","center")}})}setMenu(e){let t=this.S,n=o=>o?"On":"Off",i=o=>{o(),this.apply(),this.save()},s=this.R.mode==="cardboard",a=[{label:"VR",value:()=>this.R.gl.xr.isPresenting?"Headset":this.R.mode==="cardboard"?"Phone in a viewer":this.xrOk?"Off (headset ready)":"Off",act:()=>{this.toggleVR().then(()=>this.setMenu(e))}},{label:"Picture quality",value:()=>["Low","Medium","High","Ultra"][t.quality],adj:o=>i(()=>{t.quality=(t.quality+o+4)%4,this.R.quality=t.quality,this.R.scale=1,this.resize()})},{label:"Brightness",value:()=>`${Math.round(t.bright*100)}%`,adj:o=>i(()=>{t.bright=Rt(+(t.bright+o*.1).toFixed(2),.6,2.4)})},{label:"Volume",value:()=>`${Math.round(t.volume*100)}%`,adj:o=>i(()=>{t.volume=Rt(+(t.volume+o*.1).toFixed(2),0,1.2)})},{label:"Look speed",value:()=>t.sens.toFixed(1),adj:o=>i(()=>{t.sens=Rt(+(t.sens+o*.1).toFixed(1),.3,2.5)})},{label:"Invert look",value:()=>n(t.invert),adj:()=>i(()=>{t.invert=!t.invert})},{label:"Rumble",value:()=>n(t.rumble),adj:()=>i(()=>{t.rumble=!t.rumble,this.I.rumbleOn=t.rumble,this.I.rumble(.6,.6,200)})},{label:"Move phone to look",value:()=>n(t.gyro),adj:()=>i(()=>{t.gyro=!t.gyro,this.needCentre=!0,t.gyro&&xs.askMotion()})},{label:"VR turning",value:()=>t.snap?"Snap 30\xB0":"Smooth",adj:()=>i(()=>{t.snap=!t.snap})},{label:"VR comfort vignette",value:()=>n(t.vign),adj:()=>i(()=>{t.vign=!t.vign})}];s&&a.push({label:"Eye distance",value:()=>`${t.ipd} mm`,adj:o=>i(()=>{t.ipd=Rt(t.ipd+o,54,74)})},{label:"Lens correction",value:()=>t.lens.toFixed(1),adj:o=>i(()=>{t.lens=Rt(+(t.lens+o*.1).toFixed(1),0,2)})}),this.U.open({title:"Settings",items:a,sel:0,dim:.6,back:e})}achMenu(){this.U.open({title:"Keepsakes",sub:`${this.S.ach.length} of ${Fl.length} found`,items:[],dim:.75,back:()=>this.titleMenu(3),draw:e=>{let t=Math.max(80,e.W*.07),n=Math.min(640,(e.W-t*2)/2);Fl.forEach((i,s)=>{let a=t+s%2*n,o=290+Math.floor(s/2)*100,c=this.S.ach.includes(i[0]);e.text(i[1],a,o,34,c?"#fff8e6":"rgba(217,210,192,.38)"),e.text(i[2],a,o+32,24,c?Pe.DIM:"rgba(217,210,192,.3)")})}})}boardMenu(e=this.tab){this.tab=e;let t={title:"Scoreboard",items:[],dim:.78,back:()=>this.titleMenu(2),onBtn:n=>n==="left"||n==="right"||n==="lb"||n==="rb"?(this.tab^=1,this.U.onMove(),!0):!1,draw:n=>{let i=Math.max(80,n.W*.07),s=n.W-i*2,a=this.tab?this.online??[]:this.S.scores;n.text("This device",i,200,30,this.tab?Pe.DIM:"#fff8e6"),n.text("Everyone",i+200,200,30,this.tab?"#fff8e6":Pe.DIM),n.key("right",i+360,200,"Switch",22),n.c.fillStyle=Pe.RED,n.c.fillRect(i+(this.tab?200:0),212,60,2);let o=[0,.06,.32,.48,.66,.84].map(c=>i+s*c);["","Name","Score","Setting","Ending","Time"].forEach((c,l)=>n.text(c,o[l],262,22,Pe.DIM)),a.slice(0,10).forEach((c,l)=>{let h=306+l*48;[String(l+1),c.name,c.score.toLocaleString("en"),gr.find(d=>d.id===c.difficulty)?.name??c.difficulty,Nl[c.ending]?.name??c.ending,Kf(c.seconds)].forEach((d,u)=>n.text(d,o[u],h,30,u===1||u===2?Pe.PAPER:Pe.DIM))}),a.length||n.wrap(this.tab?this.onlineMsg||"Fetching the board":"No one has survived here yet.",i,330,s,30,40,Pe.DIM)}};this.U.open(t),this.fetchBoard();for(let n of this.I.taps);}base(){return Wi?Uf().replace(/\/$/,""):""}async fetchBoard(){if(Wi&&!this.base()){this.online=null,this.onlineMsg="This copy is not linked to an online board yet. Open the game's web page on this phone and press Link scoreboard. Your scores are kept here meanwhile.";return}try{let e=await fetch(this.base()+"/api/scores");if(!e.ok)throw new Error;this.online=(await e.json()).scores,this.onlineMsg=this.online.length?"":"No one has posted a score yet."}catch{this.onlineMsg="Could not reach the online board. Your scores are kept on this device."}}async flush(){if(!(Wi&&!this.base()))for(;this.S.queue.length;){let e=this.S.queue[0];try{let t=await fetch(this.base()+"/api/scores",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)});if(!t.ok&&t.status>=500)return;t.ok&&(this.rankAll=(await t.json()).rank)}catch{return}this.S.queue.shift(),this.save()}}pause(){if(this.mode!=="play")return;this.mode="menu",this.I.unlock(),this.I.touchPlay=!1;let e=()=>{this.mode="play",this.U.open(null),this.I.lock()},t=(n=0)=>this.U.open({title:"Paused",sub:this.objective(),sel:n,dim:.55,back:e,items:[{label:"Go on",act:e},{label:"Controls",act:()=>this.helpMenu(()=>t(1))},{label:"Settings",act:()=>this.setMenu(()=>t(2))},{label:"Give up",act:()=>{this.quiet(),this.reset(),this.titleView(),this.titleMenu()}}]});t()}quiet(){this.H.silence();for(let e of["chase","pant","breath","whisper"])this.voices[e]?.set(0,.2);this.R.fear=0}journal(){if(this.mode!=="play")return;this.mode="menu",this.I.unlock(),this.I.touchPlay=!1,this.A.play("page",{vol:.6});let e=0,t=0,n=()=>$h.filter(s=>this.letters.has(s.id)),i=()=>{this.mode="play",this.U.open(null),this.I.lock()};this.U.open({items:[],dim:.8,back:i,hint:"",onBtn:s=>s==="lb"||s==="rb"?(e=(e+(s==="rb"?1:2))%3,this.A.play("page",{vol:.5}),!0):s==="y"?(i(),!0):s==="down"||s==="right"?(t=Math.min(t+1,Math.max(0,n().length-1)),!0):s==="up"||s==="left"?(t=Math.max(0,t-1),!0):s==="a"&&e===0?(this.useSalts(),!0):!1,draw:s=>{let a=Math.max(80,s.W*.07);if(["Notes","Map","Letters"].forEach((o,c)=>s.text(o,a+c*170,120,40,c===e?"#fff8e6":Pe.DIM)),s.key("rb",a+540,118,"Turn the page",23),s.key("b",a+780,118,"Close",23),e===0&&(s.wrap(this.objective(),a,220,Math.min(900,s.W-a*2),36,48),[["Wax cylinders",`${this.cyl} of 5`],["Letters",`${this.letters.size} of 8`],["Keys",this.keys.size?[...this.keys].map(c=>({study:"study",nursery:"nursery",front:"front door"})[c]).join(", "):"none"],["Batteries",String(this.cells)],["Flashbulbs",String(this.bulbs)],["Bottles",String(this.bottles)],["Smelling salts",String(this.salts)],["Nerve",this.nerve>.7?"steady":this.nerve>.4?"shaken":"failing"],["Time",Kf(this.clock)]].forEach((c,l)=>{s.text(c[0],a,370+l*46,29,Pe.DIM),s.text(c[1],a+280,370+l*46,29)}),s.key("a",a,830,"Use smelling salts",25)),e===1&&this.map(s),e===2){let o=n();if(!o.length){s.text("You have not found any letters.",a,230,32,Pe.DIM);return}o.forEach((c,l)=>s.text(c.title,a,220+l*52,29,l===t?"#fff8e6":Pe.DIM)),this.sheet(s,o[t],Math.min(a+470,s.W*.45),170,Math.min(640,s.W*.48),26)}}})}map(e){let t=e.c,n=Math.min((e.W-220)/46,17.5),i=e.W/2-8*n,s=520;t.lineWidth=2;for(let a of Hn){let o=this.visited.has(a.id),c=i+a.x0*n,l=s+a.z0*n,h=(a.x1-a.x0)*n,d=(a.z1-a.z0)*n;t.fillStyle=o?"rgba(217,210,192,.12)":"rgba(217,210,192,.03)",t.fillRect(c,l,h,d),t.strokeStyle=o?"rgba(217,210,192,.75)":"rgba(217,210,192,.2)",t.strokeRect(c,l,h,d),o&&!a.id.startsWith("stair")&&e.wrap(a.name,c+h/2,l+d/2+(a.id==="hall"?5:0),Math.max(50,h-8),Math.min(21,n*1.15,h/3.6),22,Pe.DIM,"Fell","center")}for(let a of this.L.doors){t.fillStyle=a.locked?Pe.RED:"rgba(217,210,192,.8)";let o=a.def.ax==="x";t.fillRect(i+a.def.x*n-(o?9:2),s+a.def.z*n-(o?2:9),o?18:4,o?4:18)}t.save(),t.translate(i+this.pos.x*n,s+this.pos.z*n),t.rotate(-this.heading()),t.fillStyle="#fff8e6",t.beginPath(),t.moveTo(0,-11),t.lineTo(7,8),t.lineTo(-7,8),t.fill(),t.restore(),e.text("Red doors are locked. She is not on the map.",e.W/2,850,25,Pe.DIM,"center")}sheet(e,t,n,i,s,a){let o=e.c,c=Math.min(e.H-i-40,680);o.save(),o.fillStyle="#c8ba94",o.shadowColor="rgba(0,0,0,.8)",o.shadowBlur=40,o.fillRect(n,i,s,c),o.shadowBlur=0;let l=o.createLinearGradient(n,i,n+s,i+c);l.addColorStop(0,"rgba(90,60,20,.05)"),l.addColorStop(.5,"rgba(90,60,20,.18)"),l.addColorStop(1,"rgba(40,20,5,.42)"),o.fillStyle=l,o.fillRect(n,i,s,c),o.fillStyle="rgba(50,30,10,.09)",o.fillRect(n,i+c/3,s,2),o.fillRect(n,i+c*.66,s,2),o.beginPath(),o.rect(n,i,s,c),o.clip();let h=(d,u,f,b,x,g)=>{o.font=`${b}px ${x}, serif`,o.fillStyle="#2a1c10",o.textAlign="left";for(let p of d.split(`
`)){let _="";for(let S of p.split(" ")){let M=_?_+" "+S:S;o.measureText(M).width>g&&_?(o.fillText(_,u,f),f+=b*1.42,_=S):_=M}_&&o.fillText(_,u,f),f+=b*(p?1.42:.6)}return f};h(t.by,n+44,i+58,22,"Fell",s),h(t.text,n+44,i+112,a,t.by.startsWith("Pell")||t.by.startsWith("St")?"Fell":"Hand",s-88),o.restore()}objective(){return this.slept?"The house is quiet. Leave by the front door.":this.wind>=0?"Wind the box. Do not stop.":this.cyl>=5?this.keys.has("nursery")?"You have all five verses. Take them to the music box in the nursery.":"You have all five verses. The nursery is locked: find its key in the study.":this.keys.has("front")?`You could unlock the front door and go. Or find the last ${5-this.cyl} verses and finish the song.`:this.cyl||this.letters.size>1?"Find the five wax cylinders, then wind the music box in the nursery.":"Look around the house. Take anything with her voice in it."}startIntro(){this.reset(),this.mode="intro",this.introI=0,this.endT=0,this.U.open(null),this.R.fade=0,this.I.lock(),(this.S.gyro||this.R.mode==="cardboard")&&xs.askMotion(),this.A.play("door_open",{vol:.8}),this.recentre()}begin(){this.mode="play",this.U.open(null),this.yaw=0,this.pitch=0,this.pos.set(0,0,10.3),this.recentre(),this.R.fade=0,this.A.play("slam",{vol:1,pos:Ye(0,1.4,12)}),this.I.rumble(.8,.4,250),this.hintT=2,this.I.lock()}async toggleVR(){let e=this.R.gl.xr;if(e.isPresenting){await e.getSession()?.end();return}if(this.xrOk)try{let t=navigator.xr,n=await t.requestSession("immersive-vr",{optionalFeatures:["local-floor"]});n.addEventListener("end",()=>{this.U.resize(!1),setTimeout(()=>this.resize(),60)}),await e.setSession(n),this.R.mode="xr",this.U.resize(!0),n.addEventListener("end",()=>{this.R.mode="flat"});return}catch(t){console.warn(t)}if(this.R.mode=this.R.mode==="cardboard"?"flat":"cardboard",this.apply(),this.resize(),this.needCentre=!0,this.R.mode==="cardboard"&&!Wi){await xs.askMotion();try{await document.documentElement.requestFullscreen?.()}catch{}}}recentre(){this.needCentre=!this.I.hasPose;let e=Ye(0,0,-1).applyQuaternion(this.I.pose);this.poseYaw=this.I.hasPose?Math.atan2(-e.x,-e.z):0}heading(){let e=Ye(0,0,-1).applyQuaternion(this.cam.getWorldQuaternion(new ct));return Math.atan2(-e.x,-e.z)}useDoor(e){if(e.locked){if(this.keys.has(e.locked)){let n=e.locked;for(let i of this.L.doors)i.locked===n&&(i.locked=null);this.A.play("unlock",{pos:e.pos,vol:1}),this.H.hear(e.pos,7),this.say("Unlocked"),n==="front"&&this.say("The way out is open")}else this.A.play("locked",{pos:e.pos,vol:1}),this.say(e.locked==="front"?"Locked. The key is somewhere below the house.":`Locked. There must be a ${e.locked} key.`),this.H.hear(e.pos,6);return}if(e.def.t==="front"){this.leaving=.01,e.speed=.5,e.target=1,this.A.play("creak2",{pos:e.pos,vol:1});return}e.target=e.target?0:1;let t=this.crouch;e.speed=t?.9:1.9,this.A.play(e.target?"door_open":"door_close",{pos:e.pos,vol:t?.35:.8}),e.target&&this.A.play(zn(["creak1","creak2","creak3"]),{pos:e.pos,vol:t?.12:.34,rate:An(.9,1.15)}),this.H.hear(e.pos,t?2.5:7),this.I.rumble(.1,.25,60)}enterHide(e){let t=this.H.state==="chase"&&this.H.seesNow&&this.H.pos.distanceTo(this.pos)<6;this.hide=e,this.yaw=e.yaw+Math.PI,this.pitch=0,(this.R.mode==="cardboard"||this.S.gyro)&&this.recentre(),this.A.play("wardrobe",{vol:.8}),this.crouch=!1,t?this.hidSeen=1.6:this.hidSeen=0}leaveHide(){this.hide&&(this.pos.copy(this.hide.front),this.hide=null,this.A.play("wardrobe",{vol:.7,rate:1.1}),this.H.hear(this.pos,4))}useBox(){if(!this.slept){if(this.cyl<5){this.A.play("wind_box",{vol:.35}),this.say("It clicks, and has nothing to say");return}if(this.wind<0){this.wind=0,this.windA=null,this.A.play("wind_box",{pos:this.L.boxPos,vol:.9}),this.H.wake(),this.H.pos.distanceTo(this.pos)<12&&this.H.place(this.L.randomIn("dining")),this.H.finale(this.L.boxPos),this.voices.chase.set(.35,2),this.A.play("scream2",{vol:1});for(let e of this.L.doors)!e.locked&&e.def.t!=="front"&&Math.random()<.5&&(e.speed=5,e.target=1);this.A.play("slam",{vol:.8}),this.I.rumble(1,1,500)}else this.wind+=.012}}useSalts(){if(!this.salts){this.say("No smelling salts");return}if(this.nerve>.95){this.say("Your nerve is steady");return}this.salts--,this.nerve=Math.min(1,this.nerve+.55),this.A.play("breath_calm",{vol:.5}).stop(4),this.say("Your head clears")}noise(e){this.H.hear(this.pos,e)}flash(){if(this.charge<1){this.A.play("switch",{vol:.5});return}if(!this.bulbs){this.A.play("switch",{vol:.6}),this.say("No flashbulbs");return}this.bulbs--,this.charge=0,this.A.play("flash",{vol:.8}),this.I.rumble(.3,.9,90),this.R.flash=.55;let e=this.cam.getWorldPosition(Ye(0,0,0)),t=this.cam.getWorldDirection(Ye(0,0,0));this.flashL.position.copy(e).addScaledVector(t,.3),this.flashL.intensity=260,this.noise(8);let n=this.H.pos.clone().setY(this.H.pos.y+1.6).sub(e),i=n.length();i<9&&t.dot(n.divideScalar(i))>.72&&this.L.los(e.x,e.z,this.H.pos.x,this.H.pos.z)&&this.H.stun()&&(this.award("flash"),this.say("She recoils. Move."))}throwB(){if(this.aim=0,!this.bottles){this.say("No bottles");return}this.bottles--;let e=this.cam.getWorldPosition(Ye(0,0,0)),t=this.cam.getWorldDirection(Ye(0,0,0)),n=new ye(new vt(.014,.036,.26,12),new Qe({color:2375722,roughness:.1}));n.position.copy(e).addScaledVector(t,.4),this.scene.add(n),this.flying.push({o:n,v:t.multiplyScalar(8.5).add(Ye(0,2,0)),t:0}),this.A.play("throw",{vol:.8})}caught(){if(this.mode!=="play")return;this.mode="caught",this.caughtT=0,this.hide=null,this.A.play("jumpscare",{vol:1.5,dry:!0}),this.I.rumble(1,1,1100),this.voices.chase.set(0,.1);let e=Ye(0,0,-1).applyQuaternion(this.cam.getWorldQuaternion(new ct)).setY(0).normalize(),t=this.cam.getWorldPosition(Ye(0,0,0));this.H.speed=0,this.H.rig.root.position.set(t.x+e.x*.52,t.y-2.02,t.z+e.z*.52),this.H.pos.copy(this.H.rig.root.position),this.H.yaw=Math.atan2(-e.x,-e.z),this.H.rig.root.rotation.y=this.H.yaw,this.torchOn=!0}afterCaught(){if(this.candles--,this.H.rig.fringe.visible=!0,this.H.rig.reach=0,this.candles<=0){this.end("kept");return}this.mode="play";let[e,t,n]=zn([["parlour",-10,9.8],["master",-11.5,-10.5],["foyer",1.5,9]]);this.pos.set(t,0,n),this.yaw=An(0,6),this.pitch=0,this.H.state="search",this.H.alert=0;let i=this.L.randomIn("cellar");for(let s=0;s<8;s++){let a=this.L.randomIn(zn(["cellar","kitchen","laundry","library"]));(a.distanceTo(this.pos)>i.distanceTo(this.pos)||s===0)&&(i=a)}this.H.place(i),this.H.state="patrol",this.nerve=Math.max(this.nerve,.7),this.battery=Math.max(this.battery,.4),this.wind>=0&&!this.slept&&(this.wind=-1),this.R.fade=0,this.say(this.candles===1?"You wake on the floor. One candle left.":"You wake on the floor. Two candles left.",5),this.A.play("chime",{pos:this.L.clockPos,vol:1})}end(e){this.mode="ending",this.endK=e,this.endI=0,this.endT=0,this.quiet(),this.I.unlock(),this.I.touchPlay=!1,e!=="kept"&&(this.S.ach.length,this.candles===3&&this.award("clean"),this.clock<720&&this.award("swift"),this.S.diff===2&&this.award("vigil"),e==="wren"&&this.award("wren")),this.A.play(e==="kept"?"piano_low":"lullaby",{vol:.6,rate:e==="kept"?1:.9})}tally(){let e=[["Verses",this.cyl*500],["Letters",this.letters.size*250],["Ending: "+Nl[this.endK].name,{leave:1e3,hush:3e3,wren:5e3,kept:0}[this.endK]],["Escapes",Math.min(8,this.H.escaped)*200]];this.endK!=="kept"&&e.push(["Candles left",this.candles*600],["Nerve",Math.round(this.nerve*500)],["Time",Math.max(0,Math.round(3e3-this.clock*1.5))]);let t=Math.round(e.reduce((n,i)=>n+i[1],0)*this.diff.mult);return{b:e,s:t}}scoreView(){let{b:e,s:t}=this.tally(),n=t>11e3?"S":t>8500?"A":t>6e3?"B":t>3e3?"C":"D";this.mode="score",this.nameC=[...this.S.name.toUpperCase().padEnd(6," ").slice(0,6)].map(a=>" ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789".indexOf(a)),this.nameI=0;let i=!1,s=()=>{if(i)return;i=!0;let a=this.nameC.map(c=>" ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"[Math.max(0,c)]).join("").trim()||"NELL";this.S.name=a;let o={name:a,score:t,difficulty:this.diff.id,ending:this.endK,seconds:Math.round(this.clock),cylinders:this.cyl,letters:this.letters.size,candles:Math.max(0,this.candles),platform:Wi?"android":this.R.gl.xr.isPresenting?"headset":"web"};this.S.scores.push(o),this.S.scores.sort((c,l)=>l.score-c.score),this.S.scores.length=Math.min(20,this.S.scores.length),this.S.queue.push(o),this.save(),this.flush().then(()=>this.fetchBoard()),this.reset(),this.titleView(),this.boardMenu(this.base()||!Wi?1:0)};this.U.open({items:[{label:"Sign the visitors' book",act:s}],side:"center",y0:780,dim:.72,hint:"",onBtn:a=>a==="left"?(this.nameI=(this.nameI+5)%6,!0):a==="right"?(this.nameI=(this.nameI+1)%6,!0):a==="up"?(this.nameC[this.nameI]=(Math.max(0,this.nameC[this.nameI])+1)%37,this.U.onMove(),!0):a==="down"?(this.nameC[this.nameI]=(Math.max(0,this.nameC[this.nameI])-1+37)%37,this.U.onMove(),!0):!1,draw:a=>{let o=a.W/2;a.text(this.endK==="kept"?"She kept you":"You are out",o,120,62,Pe.PAPER,"center"),e.forEach((l,h)=>{a.text(l[0],o-260,200+h*42,29,Pe.DIM),a.text(l[1].toLocaleString("en"),o+260,200+h*42,29,Pe.PAPER,"right")});let c=218+e.length*42;a.text(`${this.diff.name} x${this.diff.mult}`,o-260,c,29,Pe.DIM),a.text(t.toLocaleString("en"),o+260,c+20,58,"#fff8e6","right"),a.text(`Grade ${n}`,o-260,c+44,34),a.text("Your name (D-pad to change)",o,652,24,Pe.DIM,"center"),this.nameC.forEach((l,h)=>{let d=o-150+h*60;a.text(" ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"[Math.max(0,l)],d,714,50,h===this.nameI?"#fff8e6":Pe.DIM,"center"),a.c.fillStyle=h===this.nameI?Pe.RED:"rgba(217,210,192,.3)",a.c.fillRect(d-22,726,44,2)})}})}frame(e){let t=this.I;t.poll(),this.time+=e,this.needCentre&&t.hasPose&&(this.R.mode==="cardboard"||this.S.gyro)&&this.recentre();let n=this.R.gl.xr.isPresenting,i=n||this.R.mode==="cardboard";this.U.vr!==i&&this.U.resize(i),this.U.panel.visible=i,this.torchBody.visible=!i&&this.mode!=="title"&&!this.hide&&this.torchOn&&this.mode!=="caught"&&this.tipZ<-.4,this.U.begin(),t.hit("select")&&(this.mode==="title"||this.mode==="play"||this.mode==="menu")&&this.toggleVR();let s=this.mode==="play"&&t.touchSeen&&!i;switch(t.touchPlay=s,s&&this.touchLayout(),i&&this.mode==="play"&&t.taps.length&&t.pressed.add("a"),this.msgT-=e,this.R.flash*=Math.exp(-e*7),this.flashL.intensity*=Math.exp(-e*9),this.charge=Math.min(1,this.charge+e/2.4),this.mode){case"title":this.H.rig.look.set(0,0),this.H.sync(e,this.time,!1,9),this.yaw=-Math.PI/2+Math.sin(this.time*.13)*.035,this.R.fade=Math.min(1,this.R.fade+e*.8),this.U.menu(e);break;case"intro":this.endT+=e;{let a=this.U,o=Rt(Math.min(this.endT*1.2,1),0,1);a.c.globalAlpha=o,this.introI===0?a.text(Dl[0],a.W/2,a.H/2,46,Pe.PAPER,"center"):a.wrap(Dl[this.introI],a.W/2,a.H/2-40,Math.min(860,a.W-120),40,56,Pe.PAPER,"Fell","center"),a.c.globalAlpha=1,a.key("a",a.W/2,a.H-70,"Continue",25,"center"),t.hit("a")||t.hit("rt")||t.taps.length||this.endT>9?(this.introI++,this.endT=0,this.introI===3&&this.A.play("lullaby",{vol:.22,rate:.62}).stop(14),(this.introI>=Dl.length||t.hit("start"))&&this.begin()):t.hit("start")&&this.begin()}break;case"play":this.play(e);break;case"read":{let a=this.U,o=this.reading;a.c.fillStyle="rgba(4,4,3,.55)",a.c.fillRect(0,0,a.W,a.H);let c=Math.min(660,a.W-80);this.sheet(a,o,a.W/2-c/2,90,c,29),a.key("a",a.W/2,a.H-40,"Put it away",25,"center"),(t.hit("a")||t.hit("b")||t.hit("rt")||t.taps.length)&&(this.mode="play",this.reading=null,this.say(`Letter ${this.letters.size} of 8`));break}case"menu":case"score":this.U.menu(e);break;case"caught":{this.caughtT+=e;let a=this.H.rig;{let o=Ye(0,0,-1).applyQuaternion(this.cam.getWorldQuaternion(new ct)).setY(0).normalize(),c=this.cam.getWorldPosition(Ye(0,0,0)),l=.62-Math.min(.12,this.caughtT*.2);a.root.position.set(c.x+o.x*l,c.y-2.02,c.z+o.z*l),a.root.rotation.y=Math.atan2(-o.x,-o.z),this.H.pos.copy(a.root.position)}a.jaw=Math.min(1.1,a.jaw+e*7),a.fringe.visible=!1,a.headMesh.morphTargetInfluences[0]=a.mouth.morphTargetInfluences[0]=a.jaw,a.head.rotation.set(-.02+(Math.random()-.5)*.07,(Math.random()-.5)*.08,.1+Math.sin(this.caughtT*38)*.05),a.body.rotation.set(.02,0,0),a.body.position.y=0;for(let o of a.arms)o.sh.rotation.set(-1.7,o.s*-.1,o.s*.3),o.el.rotation.x=-.35;this.pitch*=.8,this.R.fear=1,this.R.fade=this.caughtT>1.35?0:1,this.caughtT>2.6&&this.afterCaught();break}case"ending":{this.endT+=e;let a=this.U,o=Nl[this.endK].pages;this.R.fade=Math.max(0,this.R.fade-e*.7);let c=this.endK!=="kept"?Rt(this.R.fade,0,1):0;c>0&&(a.c.fillStyle=`rgba(196,204,206,${c*.8})`,a.c.fillRect(0,0,a.W,a.H)),a.c.globalAlpha=Rt(this.endT,0,1),a.wrap(o[this.endI],a.W/2,a.H/2-50,Math.min(880,a.W-120),40,56,Pe.PAPER,"Fell","center"),a.c.globalAlpha=1,this.endT>.8&&a.key("a",a.W/2,a.H-70,"Continue",25,"center"),this.endT>.8&&(t.hit("a")||t.hit("rt")||t.taps.length)&&(this.endI++,this.endT=0,this.endI>=o.length&&(this.R.fade=0,this.scoreView()));break}}if(this.toast){this.toast.t-=e;let a=this.U;a.c.globalAlpha=Rt(this.toast.t,0,1),a.text("Keepsake found",a.W-70,84,23,Pe.DIM,"right"),a.text(this.toast.s,a.W-70,122,36,Pe.PAPER,"right"),a.c.globalAlpha=1,this.toast.t<0&&(this.toast=null)}t.taps.length=0,t.mouse.set(0,0),this.camera(e),this.lights(e),this.world(e),this.U.end(),this.A.update(e,this.cam),n||(this.fps<38&&this.time>6?(this.slow+=e,this.slow>2.5&&this.R.scale>.55&&(this.R.scale=Math.max(.55,this.R.scale-.12),this.R.resize(),this.slow=0)):this.slow=Math.max(0,this.slow-e)),this.R.render(this.scene,this.cam,this.time)}camera(e){let t=this.R.gl.xr.isPresenting,n=(this.R.mode==="cardboard"||this.S.gyro)&&this.I.hasPose&&!t&&this.mode!=="title",i=this.crouch?.95:1.62;this.eye+=(i-this.eye)*Math.min(1,e*8);let s=this.pos.x,a=this.pos.z,o=this.L.floorY(s,a)+this.eye;if(this.hide&&(s=this.hide.pos.x,a=this.hide.pos.z,o=this.hide.pos.y),this.mode==="title"&&(o=1.5),this.rig.position.lerp(Ye(s,o,a),1),this.rig.rotation.set(0,this.yaw-(n?this.poseYaw:0),0),t)return;let c=this.R.mode==="flat"?1:0;this.cam.position.set(this.lean*.42+Math.cos(this.bob)*.012*c,Math.abs(Math.sin(this.bob))*.028*c-Math.abs(this.lean)*.05,0),n?this.cam.quaternion.copy(this.I.pose):(this.cam.rotation.set(this.pitch+Math.sin(this.time*.9)*.0025,0,-this.lean*.16+(this.mode==="caught"?(Math.random()-.5)*.03:0),"YXZ"),this.mode==="caught"&&this.cam.position.add(Ye((Math.random()-.5)*.015,(Math.random()-.5)*.015,0))),this.cam.fov=_s(this.cam.fov,this.mode==="caught"?58:this.holding?62:this.run&&this.vel.length()>2.4?73:68,Math.min(1,e*5)),this.rig.updateMatrixWorld(!0)}play(e){let t=this.I,n=this.R.mode!=="flat";if(this.clock+=e,this.R.fade=Math.min(1,this.R.fade+e*.9),t.hit("start")&&!this.leaving){this.pause();return}if(t.hit("y")&&!this.leaving){this.journal();return}let i=this.wind>=0&&!this.slept&&this.pos.distanceTo(Ye(-2,0,-10.6))<1.8;(!i||t.kind==="keys")&&(n&&this.S.snap?Math.abs(t.look.x)>.6?this.snapL||(this.yaw-=Math.sign(t.look.x)*Math.PI/6,this.snapL=!0):Math.abs(t.look.x)<.3&&(this.snapL=!1):this.yaw-=t.look.x*Math.abs(t.look.x)**.5*2.9*t.sens*e,n||(this.pitch-=t.look.y*Math.abs(t.look.y)**.5*2*t.sens*e)),this.yaw-=t.mouse.x*.0022*t.sens,this.pitch=Rt(this.pitch-t.mouse.y*.0022*t.sens*(this.S.invert?-1:1),-1.45,1.45),t.hit("r3")&&((n||this.S.gyro)&&this.recentre(),this.pitch=0),t.hit("b")&&!this.hide&&(this.crouch=!this.crouch,this.A.play("cloth",{vol:.35}),this.crouch&&(this.run=!1)),t.hit("l3")&&(this.run=t.kind==="keys"?!0:!this.run,this.run&&(this.crouch=!1)),t.kind==="keys"&&!t.held.has("l3")&&(this.run=!1),t.hit("lb")&&(this.torchOn=!this.torchOn,this.uv=0,this.A.play("switch",{vol:.6}),t.rumble(0,.3,30)),t.hit("up")&&(this.uv=this.uv?0:1,this.torchOn=!0,this.A.play("switch",{vol:.6,rate:.8})),t.hit("x")&&(this.cells?this.battery>.85?this.say("The torch is still bright"):(this.cells--,this.battery=1,this.A.play("battery",{vol:.8}),t.rumble(.1,.5,80)):this.say("No batteries")),t.hit("down")&&this.useSalts(),t.hit("rt")&&!this.hide&&this.flash(),t.held.has("rb")&&this.bottles&&!this.hide?this.aim+=e:t.released.has("rb")&&this.aim>0?this.throwB():t.hit("rb")&&!this.bottles?this.say("No bottles"):t.held.has("rb")||(this.aim=0);let s=(t.held.has("right")?1:0)-(t.held.has("left")?1:0);this.lean+=(s*(n?.8:1)-this.lean)*Math.min(1,e*7),this.winded=Math.max(0,this.winded-e),this.holding=t.held.has("lt")&&this.breath>0&&this.winded<=0,this.holding?(this.breath-=e/8.5,this.breath<=0&&(this.winded=3,this.A.play("breath_fast",{vol:1}).stop(3),this.noise(5))):this.breath=Math.min(1,this.breath+e/5);let a=new be(t.move.x,t.move.y),o=a.length()>.05;(!o||a.y>.3||this.stamina<=0)&&(t.kind!=="keys"||this.stamina<=0)&&(this.run=!1);let c=this.crouch?.95:this.run?3.35:1.75;this.holding&&(c*=.55),this.aim>0&&(c*=.6),this.stamina=Rt(this.stamina+(this.run&&o?-e/7.5:e/9),0,1),(this.hide||i&&t.kind!=="keys"&&!o||this.leaving)&&a.set(0,0);let l=this.heading(),h=(a.x*Math.cos(l)+a.y*Math.sin(l))*c,d=(-a.x*Math.sin(l)+a.y*Math.cos(l))*c;this.vel.x+=(h-this.vel.x)*Math.min(1,e*9),this.vel.y+=(d-this.vel.y)*Math.min(1,e*9),this.hide||(this.pos.x+=this.vel.x*e,this.pos.z+=this.vel.y*e,this.L.collide(this.pos,.27),this.pos.y=this.L.floorY(this.pos.x,this.pos.z));let u=this.vel.length();if(u>.2&&!this.hide){let g=this.run?1.05:this.crouch?.62:.74;if(this.stepD+=u*e,this.bob+=u*e/g*Math.PI,this.stepD>g){this.stepD=0;let p=this.L.surface(this.pos.x,this.pos.z),_=p==="wood"?4:3,S=Math.floor(Math.random()*_);this.A.play(`step_${p}${S}`,{vol:(this.run?.75:this.crouch?.12:.36)*(p==="rug"?.8:1),rate:An(.88,1.1)}),p==="wood"&&Math.random()<(this.crouch?.02:.07)&&(this.A.play("creak3",{vol:.22,rate:An(.9,1.3)}),this.noise(5)),this.noise((this.run?11:this.crouch?1.3:4.2)*(p==="rug"?.6:1)),this.run&&t.rumble(.08,.05,40)}}let f=this.L.room(this.pos.x,this.pos.z);f&&!this.visited.has(f.id)&&(this.visited.add(f.id),!f.id.startsWith("stair")&&this.visited.size>1&&this.say(f.name,2.4)),this.focus=null;let b=this.cam.getWorldPosition(Ye(0,0,0)),x=this.cam.getWorldDirection(Ye(0,0,0));if(!this.hide&&!this.leaving){let g=9;for(let p of this.things){if(!p.on)continue;let _=Ye(p.pos.x-b.x,p.pos.y-b.y,p.pos.z-b.z),S=_.length();if(S>(p.id==="door"?2.1:2.15))continue;let M=x.angleTo(_),E=Math.atan2(p.r,S)+.1;if(M<E){let v=M+S*.12+(p.id==="door"||p.id==="hide"?.3:0);v<g&&(g=v,this.focus=p)}}}if(t.hit("a")){if(this.hide?this.leaveHide():this.focus&&this.focus.use(),this.mode!=="play")return}else this.hide&&(t.hit("b")||t.move.length()>.9&&t.move.y<-.7)&&this.leaveHide();if(i){let g=Math.hypot(t.look.x,t.look.y)>.5?Math.atan2(t.look.y,t.look.x):null;if(g!==null&&this.windA!==null){let p=Math.abs(Wt.euclideanModulo(g-this.windA+Math.PI,Math.PI*2)-Math.PI);p<1.8&&(this.wind+=p/(Math.PI*2)/14)}this.windA=g,(t.kind!=="pad"||n)&&t.held.has("a")&&(this.wind+=e/17),this.L.crank.rotation.x=this.wind*Math.PI*28,Math.floor(this.wind*28)!==this.windTick&&(this.windTick=Math.floor(this.wind*28),this.A.play("switch",{pos:this.L.boxPos,vol:.5,rate:.7}),t.rumble(.05,.35,35)),this.wind>=1&&this.sung()}if(this.H.state==="dormant"&&(this.clock>75||this.pos.z<.5)&&this.H.wake(),this.H.update(e,this.time,{pos:this.pos,eye:b,crouch:this.crouch,torch:this.torchOn&&this.battery>0,hidden:!!this.hide,breath:this.holding,moving:o}),this.hidSeen>0&&this.hide&&(this.hidSeen-=e,this.hidSeen<=0&&(this.H.caught=!0)),this.H.caught&&this.R.fade>.9&&!this.slept&&!this.leaving){this.caught();return}if(this.fear(e,b,x),this.director(e,b,x),this.leaving&&(this.leaving+=e,this.L.exitGlow.material.color.setRGB(.55,.62,.68).multiplyScalar(Math.min(1.5,this.leaving*.6)),this.leaving>3.2)){this.end(this.slept?this.letters.size>=8?"wren":"hush":"leave");return}this.hud(e,i)}sung(){this.slept=!0,this.H.sleep(),this.voices.chase.set(0,1),this.A.play("lullaby",{pos:this.L.boxPos,vol:1.6,ref:4});for(let e of this.L.doors)e.locked==="front"&&(e.locked=null);this.say(this.letters.size>=8?"You know this song. You have always known it.":"She stops. She listens. She lies down.",7),this.nerve=1}fear(e,t,n){let i=this.H,s=i.pos.distanceTo(this.pos),a=i.pos.clone().setY(i.pos.y+1.7).sub(t),o=a.length(),c=o<14&&n.dot(a.divideScalar(o))>.72&&this.L.los(t.x,t.z,i.pos.x,i.pos.z)&&i.state!=="asleep"&&i.state!=="dormant",l=!this.torchOn||this.battery<=0,h=0;for(let p of this.L.lights)p.on&&p.flick&&p.pos.distanceTo(t)<4.5&&(h=1);this.slept?this.nerve=Math.min(1,this.nerve+e*.1):this.nerve=Rt(this.nerve+e*this.diff.drain*((l&&!h?-.012:h?.012:.001)+(c?-.055:0)+(i.state==="chase"?-.03:0)),0,1),c&&!this.S.ach.includes("seen")&&i.state!=="chase"&&o>3&&(this.sawT+=e),this.sawT>0&&!c&&s>10&&(this.award("seen"),this.sawT=0);let d=Rt(1-s/9,0,1)*(i.state==="asleep"||i.state==="dormant"?0:1),u=Rt((.45-this.nerve)/.45,0,1),f=i.state==="chase"||i.state==="finale";this.R.fear=_s(this.R.fear,Rt(d*.35+u*.7+(f?.25:0),0,1),Math.min(1,e*2));let b=this.voices;b.chase.set(i.state==="chase"?.55:i.state==="finale"?.4:0,.5),b.whisper.set(u*.55+(d>.4?.08:0),.8),b.drone.set(.2+d*.35,.8);let x=this.pos.y<-1.4;b.cellar.set(x?.6:0,1),b.rain.set(x?.05:this.hide?.12:.3,1),b.wind.set(x?.1:.35,1),this.A.space(x),this.A.duck.frequency.setTargetAtTime(this.hide?2600:2e4,this.A.ctx.currentTime,.2);let g=this.holding?0:Math.max(1-this.stamina,this.winded>0?1:0,f?.5:0);if(b.pant.set(g>.3?g*.35:0,.3),b.breath.set(this.holding||g>.3?0:.06+u*.2+(this.hide?.12:0),.3),this.heartT-=e*(.75+d*1.1+(this.holding?(1-this.breath)*.9:0)+u*.5),this.heartT<0){this.heartT=1;let p=Math.max(d,u,this.holding?.7:0,f?.9:0);p>.12&&(this.A.play("heart",{vol:p*1.1,dry:!0,rate:.95+d*.2}),this.I.rumble(p*.55,0,90))}this.uv&&this.L.uvU&&(this.uvRead+=e,this.uvRead>6&&this.award("wood")),this.battery=Math.max(0,this.battery-(this.torchOn?e/(this.uv?130:210)*(.6+this.diff.drain*.4):0)),this.battery<=0&&this.torchOn&&(this.torchOn=!1,this.uv=0,this.A.play("switch",{vol:.6}),this.say(this.cells?"The torch dies. Fit a fresh battery.":"The torch dies"))}director(e,t,n){let i=(l,h=.45)=>{let d=Ye(l.x-t.x,l.y+1-t.y,l.z-t.z),u=d.length();return n.dot(d.divideScalar(u))>h&&this.L.los(t.x,t.z,l.x,l.z)};for(let l of this.sheets){l.t-=e;let h=l.g;if(h.visible=this.L.seen.has(this.L.room(h.position.x,h.position.z)?.id??""),i(h.position)&&h.position.distanceTo(t)<15||this.slept)continue;let u=Math.atan2(t.x-h.position.x,t.z-h.position.z);if(h.rotation.y=u,l.t<0){l.t=An(14,40);let f=this.L.room(this.pos.x,this.pos.z);if(!f||f.id.startsWith("stair"))continue;for(let b=0;b<12;b++){let x=Math.random()<.6?f.id:zn(["hall","ncorr","parlour","library","cellar"]),g=this.L.randomIn(x),p=g.distanceTo(this.pos);if(!(p<2.4||i(g,.2)||this.L.doorNear(g,1.3)||this.sheets.some(_=>_!==l&&_.g.position.distanceTo(g)<1.5))){h.position.copy(g),h.rotation.y=Math.atan2(t.x-g.x,t.z-g.z),p<7&&this.A.play("cloth",{pos:g.clone().setY(g.y+1),vol:.9,rate:.6});break}}}}if(this.boltT-=e,this.boltT<0&&(this.boltT=An(22,55),this.bolt=1,this.A.play(zn(["thunder1","thunder2"]),{vol:this.pos.y<-1?.12:.55})),this.app&&(this.app.t-=e,this.app.t<0&&(this.app=null)),this.slept||(this.dirT-=e,this.dirT>0||this.H.state==="chase"||this.H.state==="finale"))return;this.dirT=An(16,38)*(.6+this.nerve*.5);let s=Ye(-n.x,0,-n.z).normalize(),a=this.pos.clone().addScaledVector(s,An(2,5)).setY(this.pos.y+1.2),o=this.pos.clone().setY(this.pos.y+4.5);zn([()=>this.A.play("knock",{pos:a,vol:1}),()=>{for(let l=0;l<5;l++)setTimeout(()=>this.A.play("step_wood1",{pos:o.clone().add(Ye(l*.7,0,0)),vol:1.1,rate:.7,ref:3,muffle:700}),l*620)},()=>this.A.play("piano_one",{pos:Ye(-9,1,8),vol:1.6,ref:4,rate:zn([.75,.84,1])}),()=>this.A.play("cry",{pos:Ye(-3,1,-12),vol:1.5,ref:4}),()=>this.A.play("laugh",{pos:a,vol:.5,rate:1.2}),()=>this.A.play("creak3",{pos:a,vol:.9}),()=>{this.rock=8,this.A.play("creak1",{pos:Ye(-.2,.4,-13.4),vol:.9,rate:.7})},()=>{let l=this.L.doors.filter(h=>h.target&&h.pos.distanceTo(this.pos)<12&&h.pos.distanceTo(this.pos)>2.2);if(l.length){let h=zn(l);h.speed=6,h.target=0,this.A.play("slam",{pos:h.pos,vol:1.3}),this.I.rumble(.4,.2,120)}else this.A.play("metal",{pos:a,vol:.5})},()=>{let l=this.L.lights.filter(h=>h.flick&&h.on&&h.pos.distanceTo(this.pos)<9);if(l.length){let h=zn(l);h.on=!1,this.A.play("her_breath",{pos:h.pos,vol:.9}).stop(2),setTimeout(()=>{h.on=!0},24e3)}},()=>this.A.play("chime",{pos:this.L.clockPos,vol:1.2,ref:4}),()=>this.A.play("casket",{pos:a,vol:.8}),()=>{this.flick=1.6,this.A.play("strings",{vol:.25})}])()}world(e){let t=this.cam.getWorldPosition(Ye(0,0,0));this.L.update(e,this.time,t,19),this.bolt=Math.max(0,this.bolt-e*1.5);let n=this.bolt>0?this.bolt*(Math.sin(this.time*47)>-.3?1:.15):0;this.L.glass.color.setScalar(.3+n*6),this.L.pool.opacity=.05+n*.55,this.L.shaft.opacity=.03+n*.16,this.hemi.intensity=.95+n*1.6,this.rock=Math.max(0,this.rock-e);let i=this.L.props.rock;i&&(i.rotation.x=Math.sin(this.time*2.6)*.12*Math.min(1,this.rock/3)),this.H.state==="asleep"&&this.H.update(e,this.time,{pos:this.pos,eye:t,crouch:!1,torch:!1,hidden:!0,breath:!0,moving:!1}),this.H.rig.root.visible=this.mode==="caught"||this.H.pos.distanceTo(this.pos)<20&&this.mode!=="intro"&&!(this.H.state==="dormant"&&this.mode!=="title")&&(this.mode==="title"||this.L.seen.has(this.L.room(this.H.pos.x,this.H.pos.z)?.id??""));for(let s of this.flying){s.t+=e,s.v.y-=9.8*e;let a=s.o.position,o=a.clone();a.addScaledVector(s.v,e),s.o.rotation.x+=e*11,s.o.rotation.z+=e*7,(a.y<this.L.floorY(a.x,a.z)+.05||!this.L.walkable(a.x,a.z)&&!this.L.los(o.x,o.z,a.x,a.z)||s.t>4)&&(s.o.removeFromParent(),s.t=99,this.A.play("glass",{pos:o,vol:1.4,ref:3}),this.H.onEvent=this.ev,this.H.hear(o,22,!0))}this.flying=this.flying.filter(s=>s.t<90),this.H.onEvent!==this.ev&&(this.H.onEvent=this.ev)}lights(e){let t=this.cam.getWorldPosition(Ye(0,0,0)),n=this.cam.getWorldQuaternion(new ct),i=this.R.gl.xr.isPresenting;this.tq.slerp(n,i?1:1-Math.exp(-e*13));let s=i||this.R.mode!=="flat"||this.mode==="caught"||this.H.pos.distanceTo(this.pos)<1.8?0:-.54;this.tipZ+=(s-this.tipZ)*(s?Math.min(1,e*6):1);let a=Ye(this.mode==="caught"?.05:.2,this.mode==="caught"?-.12:-.17,this.tipZ).applyQuaternion(n).add(t),o=Ye(0,0,-1),c=i?this.ctrl.find(E=>E.userData.hand==="right"):null;c?(c.getWorldPosition(a),o.applyQuaternion(c.getWorldQuaternion(new ct))):o.set(-.03,.035,-1).normalize().applyQuaternion(this.tq),this.flick=Math.max(0,this.flick-e);let l=this.H.state==="chase"||this.H.state==="patrol"?Rt(1-this.H.pos.distanceTo(this.pos)/5,0,1):0,h=this.torchOn&&this.mode!=="intro"?1:0;this.hide&&(h*=.25),this.battery<.2&&(h*=.45+this.battery*2.7*(Math.sin(this.time*31)>-.75?1:.3)),(this.flick>0||l>.3)&&Math.random()<.18+l*.12&&(h*=Math.random()),this.mode==="title"&&(h*=.75+(Math.sin(this.time*1.7)*Math.sin(this.time*7.3)>.72?-.55:0)),this.mode==="caught"&&(h=.16*(Math.random()<.12?.2:1)),this.torch.position.copy(a),this.torch.target.position.copy(a).addScaledVector(o,4),this.torch.target.updateMatrixWorld();let d=this.uv&&this.torchOn?1:0;this.torch.color.set(d?5909759:16770756),this.torch.intensity=h*(d?52:100);let u=6,f=this.H.pos.distanceTo(this.pos),b=this.H.pos.clone().setY(this.H.pos.y+1.4).sub(a).normalize();for(let E=.5;E<6;E+=.25){let v=a.x+o.x*E,m=a.z+o.z*E;if(a.y+o.y*E<this.L.floorY(v,m)+.05||!this.L.los(a.x,a.z,v,m)){u=E;break}}this.H.rig.root.visible&&b.dot(o)>.8&&(u=Math.min(u,f)),this.adapt=_s(this.adapt,Rt(u/4.2,.3,1),.12),this.mode!=="caught"&&(this.torch.intensity*=this.adapt),this.fill.position.copy(a).addScaledVector(o,u*.72),this.fill.color.copy(this.torch.color).lerp(new xe(16767408),.3),this.fill.intensity=_s(this.fill.intensity,h*(d?.35:1.1)*Rt(1.6-u*.16,.5,1.4),.3);let x=this.dust.material;x.uniforms.T.value=this.time,x.uniforms.C.value.copy(t),x.uniforms.P.value.copy(a),x.uniforms.D.value.copy(o),x.uniforms.on.value=h,x.uniforms.px.value=innerHeight*Math.min(2,devicePixelRatio),x.uniforms.col.value.copy(this.torch.color);let g=this.beam.material;this.beam.position.copy(a),this.beam.quaternion.setFromUnitVectors(Ye(0,0,-1),o),g.uniforms.on.value=h,g.uniforms.T.value=this.time,g.uniforms.col.value.copy(this.torch.color);let p=this.L.uvU;p[0].value.copy(a),p[1].value.copy(o),p[2].value=d*h;let _=this.L.lights,S=_.map(E=>{let v=E.pos.distanceTo(t);return{e:E,d:v+(this.L.los(t.x,t.z,E.pos.x,E.pos.z)?0:5)+(E.flick?0:2.5)}}).sort((E,v)=>E.d-v.d),M=S[4]?.d??12;for(let E of _)if(E.flame){E.flame.visible=E.on;let v=1+Math.sin(this.time*11+E.seed)*.08+Math.sin(this.time*23+E.seed*2)*.05;E.flame.scale.y=.13*v}this.pool.forEach((E,v)=>{let m=S[v].e,y=m.flick?.86+.09*Math.sin(this.time*9.1+m.seed)+.07*Math.sin(this.time*21+m.seed*3):1;E.position.copy(m.pos),E.color.copy(m.color),E.distance=m.range;let R=m.on?m.power*y*Rt((M-S[v].d)/2.5,0,1)*(m.flick?1:1+this.bolt*14):0;E.userData.e!==m&&(E.userData.e=m,E.intensity=0),E.intensity=_s(E.intensity,R,Math.min(1,e*6))}),this.R.exposure=_s(this.R.exposure,this.torchOn&&h>.2?1:2.1,Math.min(1,e*.7)),this.vignetteXR.material.opacity=this.S.vign&&this.R.mode!=="flat"?Rt(this.vel.length()/3,0,.85)*(this.mode==="play"?1:0):0,this.vignetteXR.visible=this.R.mode!=="flat"}touchLayout(){let e=innerWidth,t=innerHeight,n=Math.min(34,t*.085),i=n*2.3,s=(a,o,c,l,h=1)=>({x:a,y:o,r:n*h,b:c,label:l});this.I.touchButtons=[s(e-n*1.7,t-n*1.7,"a","Use",1.15),s(e-n*1.7-i,t-n*1.5,"b","Low"),s(e-n*1.7,t-n*1.7-i,"rt","Flash"),s(e-n*1.7-i,t-n*1.5-i,"lt","Hold"),s(e-n*1.7,t-n*1.7-i*2,"lb","Torch"),s(e-n*1.7-i,t-n*1.5-i*2,"rb","Throw"),s(n*1.5,n*1.5,"start","II",.8),s(n*1.5+i,n*1.5,"y","Notes",.8),s(n*1.5+i*2,n*1.5,"x","Cell",.8),s(n*1.5+i*3,n*1.5,"up","Wood",.8),s(n*1.5+i*4,n*1.5,"l3","Run",.8)]}hud(e,t){let n=this.U,i=n.c,s=n.W,a=n.H,o=n.vr,c=o?330:64,l=o?700:a-58;if(o&&(i.save(),i.translate(s/2,a/2),i.scale(1.5,1.5),i.translate(-s/2,-a/2)),this.hide){i.fillStyle="rgba(3,2,1,.93)";let _=46;for(let S=0;S<a;S+=_)i.fillRect(0,S,s,S>a*.3&&S<a*.62?_*.42:_+1);i.fillRect(0,0,s*.16,a),i.fillRect(s*.84,0,s,a),i.fillRect(s/2-10,0,20,a)}i.strokeStyle=Pe.PAPER,i.lineWidth=1.6;let h=this.I,d=h.touchPlay,u=c,f=d?a-40:l;i.globalAlpha=.85;for(let _=0;_<3;_++){let S=u+_*24,M=_<this.candles;i.fillStyle=M?Pe.PAPER:"rgba(217,210,192,.18)",i.fillRect(S,f-24,9,26),M&&(i.fillStyle="#f0a54a",i.beginPath(),i.ellipse(S+4.5,f-33-Math.sin(this.time*9+_)*.8,3.6,7.5,0,0,7),i.fill())}i.strokeRect(u+92,f-20,62,19),i.fillStyle=this.battery<.2?Pe.RED:this.uv?"#8f7bff":Pe.PAPER,i.fillRect(u+95,f-17,56*this.battery,13),i.fillStyle=Pe.PAPER,i.fillRect(u+154,f-15,4,9),n.text(`Batteries ${this.cells}    Bulbs ${this.bulbs}    Bottles ${this.bottles}    Salts ${this.salts}`,u+178,f,23,Pe.DIM),n.text(`${this.cyl} / 5`,s-c,l,34,Pe.PAPER,"right"),d||n.text("verses",s-c,l-38,21,Pe.DIM,"right"),i.globalAlpha=1,this.stamina<.98&&(i.fillStyle="rgba(217,210,192,.2)",i.fillRect(s/2-90,l-4,180,3),i.fillStyle=Pe.PAPER,i.fillRect(s/2-90,l-4,180*this.stamina,3)),(this.holding||this.breath<.99)&&(i.lineWidth=4,i.strokeStyle="rgba(217,210,192,.16)",i.beginPath(),i.arc(s/2,a/2,46,0,7),i.stroke(),i.strokeStyle=this.breath<.3?Pe.RED:Pe.PAPER,i.beginPath(),i.arc(s/2,a/2,46,-Math.PI/2,-Math.PI/2+Math.PI*2*this.breath),i.stroke());let b=this.H.alert;if(b>.05&&this.H.state!=="chase"&&this.H.state!=="asleep"){let _=120*b;i.fillStyle=`rgba(217,210,192,${.3+b*.6})`,i.fillRect(s/2-_,o?190:46,_*2,2.5),n.text(this.H.seesNow?"She is looking":"She is listening",s/2,o?226:82,24,`rgba(217,210,192,${.35+b*.6})`,"center")}i.fillStyle=this.focus?Pe.PAPER:"rgba(217,210,192,.32)",i.beginPath(),i.arc(s/2,a/2,this.focus?4:2.2,0,7),i.fill(),this.aim>0&&(i.strokeStyle=Pe.PAPER,i.lineWidth=1.5,i.beginPath(),i.arc(s/2,a/2-40,14,0,7),i.stroke());let x=o?590:a*.7;if(t)n.text(h.kind==="pad"&&!o||h.kind==="xr"?"Turn the right stick in circles":"Hold Use to wind",s/2,x,34,"#fff8e6","center"),i.lineWidth=7,i.strokeStyle="rgba(217,210,192,.18)",i.beginPath(),i.arc(s/2,a/2,74,0,7),i.stroke(),i.strokeStyle=Pe.PAPER,i.beginPath(),i.arc(s/2,a/2,74,-Math.PI/2,-Math.PI/2+Math.PI*2*Rt(this.wind,0,1)),i.stroke();else if(this.hide)n.key("lt",s/2,x+10,"Hold your breath when she is close",28,"center"),n.key("a",s/2,x+62,"Step out",25,"center");else if(this.focus){let _=this.focus.label();_==="Locked"||_.startsWith("The music box needs")||_.startsWith("The box is")?n.text(_,s/2,x,30,Pe.DIM,"center"):n.key("a",s/2,x,_,30,"center")}this.msgT>0&&(i.globalAlpha=Rt(this.msgT,0,1),n.text(this.msg,s/2,o?280:a*.2,36,Pe.PAPER,"center"),i.globalAlpha=1);let p=[["a","Pick up what is on the console to your right",()=>this.letters.size>0],["lb","Torch on and off. Light draws her eye",()=>this.hintT>9],["b","Crouch to move without a sound",()=>this.crouch||this.hintT>10],["y","Open your journal and map",()=>this.hintT>8],["up","Wood's lamp shows what a child once wrote",()=>this.uv>0||this.hintT>10]][this.hintI];if(p&&!this.focus&&!this.hide&&!t&&this.msgT<=0&&(this.hintT+=e,p[2]()||this.hintT>26?(this.hintI++,this.hintT=0):this.hintT>2&&n.key(p[0],s/2,x,p[1],27,"center")),o&&i.restore(),d){let _=a/innerHeight;for(let S of h.touchButtons)i.fillStyle="rgba(12,12,11,.34)",i.strokeStyle=h.held.has(S.b)?Pe.PAPER:"rgba(217,210,192,.4)",i.lineWidth=1.6,i.beginPath(),i.arc(S.x*_,S.y*_,S.r*_,0,7),i.fill(),i.stroke(),n.text(S.label,S.x*_,S.y*_+7,S.r*_*.46,Pe.PAPER,"center");h.stickL&&(i.beginPath(),i.arc(h.stickL.ox*_,h.stickL.oy*_,60*_,0,7),i.stroke())}}};try{window.__g=new Qh}catch(r){console.error(r);let e=document.getElementById("err");e&&(e.textContent="This device cannot start the 3D engine (WebGL 2). Update Android System WebView or your browser, then try again.")}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
