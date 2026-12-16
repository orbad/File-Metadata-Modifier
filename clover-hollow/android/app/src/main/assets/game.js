(()=>{var Im=Object.defineProperty;var Pm=(i,e)=>{for(var t in e)Im(i,t,{get:e[t],enumerable:!0})};var Hf=0,N0=1,Wf=2;var F0=1,Bc=2,mi=3,Pi=0,bn=1,Qt=2,xi=0,ws=1,Fi=2,O0=3,B0=4,qf=5,is=100,Xf=101,$f=102,Yf=103,Zf=104,Jf=200,Kf=201,jf=202,Qf=203,ac=204,cc=205,ed=206,td=207,nd=208,id=209,sd=210,rd=211,od=212,ad=213,cd=214,zc=0,Gc=1,Vc=2,Ts=3,Hc=4,Wc=5,qc=6,Xc=7,$c=0,ld=1,hd=2,Oi=0,ud=1,fd=2,dd=3,pd=4,md=5,xd=6,gd=7;var z0=300,Ds=301,Us=302,Yc=303,Zc=304,jo=306,_r=1e3,li=1001,lc=1002,Mn=1003,bd=1004;var Qo=1005;var xn=1006,Jc=1007;var cs=1008;var ei=1009,G0=1010,V0=1011,Lr=1012,Kc=1013,ls=1014,ti=1015,Ns=1016,jc=1017,Qc=1018,kr=1020,H0=35902,W0=35899,q0=1021,X0=1022,Sn=1023,yr=1026,Dr=1027,el=1028,tl=1029,nl=1030,il=1031;var sl=1033,ea=33776,ta=33777,na=33778,ia=33779,rl=35840,ol=35841,al=35842,cl=35843,ll=36196,hl=37492,ul=37496,fl=37808,dl=37809,pl=37810,ml=37811,xl=37812,gl=37813,bl=37814,_l=37815,yl=37816,vl=37817,Ml=37818,Sl=37819,wl=37820,Tl=37821,El=36492,Al=36494,Rl=36495,Cl=36283,Il=36284,Pl=36285,Ll=36286;var _o=2300,hc=2301,oc=2302,E0=2400,A0=2401,R0=2402;var _d=3200,yd=3201;var $0=0,vd=1,Bi="",jt="srgb",Es="srgb-linear",yo="linear",ut="srgb";var Ss=7680;var C0=519,Md=512,Sd=513,wd=514,Y0=515,Td=516,Ed=517,Ad=518,Rd=519,uc=35044,Z0=35048;var J0="300 es",jn=2e3,vo=2001;function K0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Mo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cd(){let i=Mo("canvas");return i.style.display="block",i}var hf={},vr=null;function So(...i){let e="THREE."+i.shift();vr?vr("log",e,...i):console.log(e,...i)}function Ue(...i){let e="THREE."+i.shift();vr?vr("warn",e,...i):console.warn(e,...i)}function Ke(...i){let e="THREE."+i.shift();vr?vr("error",e,...i):console.error(e,...i)}function Mr(...i){let e=i.join(" ");e in hf||(hf[e]=!0,Ue(...i))}function Id(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uf=1234567,mo=Math.PI/180,Sr=180/Math.PI;function hi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function j0(i,e){return(i%e+e)%e}function Lm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function km(i,e,t){return i!==e?(t-i)/(e-i):0}function xo(i,e,t){return(1-t)*i+t*e}function Dm(i,e,t,n){return xo(i,e,1-Math.exp(-t*n))}function Um(i,e=1){return e-Math.abs(j0(i,e*2)-e)}function Nm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Fm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Om(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Bm(i,e){return i+Math.random()*(e-i)}function zm(i){return i*(.5-Math.random())}function Gm(i){i!==void 0&&(uf=i);let e=uf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vm(i){return i*mo}function Hm(i){return i*Sr}function Wm(i){return(i&i-1)===0&&i!==0}function qm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Xm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function $m(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),f=r((e-n)/2),d=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*f,c*d,a*l);break;case"YZY":i.set(c*d,a*u,c*f,a*l);break;case"ZXZ":i.set(c*f,c*d,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*p,a*l);break;case"YXY":i.set(c*p,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*p,a*u,a*l);break;default:Ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ht(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var zi={DEG2RAD:mo,RAD2DEG:Sr,generateUUID:hi,clamp:je,euclideanModulo:j0,mapLinear:Lm,inverseLerp:km,lerp:xo,damp:Dm,pingpong:Um,smoothstep:Nm,smootherstep:Fm,randInt:Om,randFloat:Bm,randFloatSpread:zm,seededRandom:Gm,degToRad:Vm,radToDeg:Hm,isPowerOfTwo:Wm,ceilPowerOfTwo:qm,floorPowerOfTwo:Xm,setQuaternionFromProperEuler:$m,normalize:ht,denormalize:Kn},ue=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],d=r[o+0],p=r[o+1],g=r[o+2],b=r[o+3];if(a<=0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(a>=1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=b;return}if(f!==b||c!==d||l!==p||u!==g){let x=c*d+l*p+u*g+f*b;x<0&&(d=-d,p=-p,g=-g,b=-b,x=-x);let m=1-a;if(x<.9995){let y=Math.acos(x),_=Math.sin(y);m=Math.sin(m*y)/_,a=Math.sin(a*y)/_,c=c*m+d*a,l=l*m+p*a,u=u*m+g*a,f=f*m+b*a}else{c=c*m+d*a,l=l*m+p*a,u=u*m+g*a,f=f*m+b*a;let y=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=y,l*=y,u*=y,f*=y}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+u*f+c*p-l*d,e[t+1]=c*g+u*d+l*f-a*p,e[t+2]=l*g+u*p+a*d-c*f,e[t+3]=u*g-a*f-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),f=a(r/2),d=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*f+l*p*g,this._y=l*p*f-d*u*g,this._z=l*u*g+d*p*f,this._w=l*u*f-d*p*g;break;case"YXZ":this._x=d*u*f+l*p*g,this._y=l*p*f-d*u*g,this._z=l*u*g-d*p*f,this._w=l*u*f+d*p*g;break;case"ZXY":this._x=d*u*f-l*p*g,this._y=l*p*f+d*u*g,this._z=l*u*g+d*p*f,this._w=l*u*f-d*p*g;break;case"ZYX":this._x=d*u*f-l*p*g,this._y=l*p*f+d*u*g,this._z=l*u*g-d*p*f,this._w=l*u*f+d*p*g;break;case"YZX":this._x=d*u*f+l*p*g,this._y=l*p*f+d*u*g,this._z=l*u*g-d*p*f,this._w=l*u*f-d*p*g;break;case"XZY":this._x=d*u*f-l*p*g,this._y=l*p*f-d*u*g,this._z=l*u*g+d*p*f,this._w=l*u*f+d*p*g;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],d=n+a+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ff.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ff.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=s+c*f+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qh.copy(this).projectOnVector(e),this.sub(Qh)}reflect(e){return this.sub(Qh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qh=new C,ff=new qt,Xe=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],d=n[2],p=n[5],g=n[8],b=s[0],x=s[3],m=s[6],y=s[1],_=s[4],S=s[7],I=s[2],E=s[5],P=s[8];return r[0]=o*b+a*y+c*I,r[3]=o*x+a*_+c*E,r[6]=o*m+a*S+c*P,r[1]=l*b+u*y+f*I,r[4]=l*x+u*_+f*E,r[7]=l*m+u*S+f*P,r[2]=d*b+p*y+g*I,r[5]=d*x+p*_+g*E,r[8]=d*m+p*S+g*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,d=a*c-u*r,p=l*r-o*c,g=t*f+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return e[0]=f*b,e[1]=(s*l-u*n)*b,e[2]=(a*n-s*o)*b,e[3]=d*b,e[4]=(u*t-s*c)*b,e[5]=(s*r-a*t)*b,e[6]=p*b,e[7]=(n*c-l*t)*b,e[8]=(o*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(e0.makeScale(e,t)),this}rotate(e){return this.premultiply(e0.makeRotation(-e)),this}translate(e,t){return this.premultiply(e0.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},e0=new Xe,df=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pf=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ym(){let i={enabled:!0,workingColorSpace:Es,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ut&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ut&&(s.r=gr(s.r),s.g=gr(s.g),s.b=gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?yo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Mr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Mr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Es]:{primaries:e,whitePoint:n,transfer:yo,toXYZ:df,fromXYZ:pf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:e,whitePoint:n,transfer:ut,toXYZ:df,fromXYZ:pf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),i}var ct=Ym();function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var er,fc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{er===void 0&&(er=Mo("canvas")),er.width=e.width,er.height=e.height;let s=er.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=er}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Mo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ii(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ii(t[n]/255)*255):t[n]=Ii(t[n]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Zm=0,wr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=hi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(t0(s[o].image)):r.push(t0(s[o]))}else r=t0(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function t0(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var Jm=0,n0=new C,gn=class i extends Li{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=li,s=li,r=xn,o=cs,a=Sn,c=ei,l=i.DEFAULT_ANISOTROPY,u=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=hi(),this.name="",this.source=new wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(n0).x}get height(){return this.source.getSize(n0).y}get depth(){return this.source.getSize(n0).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==z0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _r:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case lc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _r:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case lc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=z0;gn.DEFAULT_ANISOTROPY=1;var Lt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],f=c[8],d=c[1],p=c[5],g=c[9],b=c[2],x=c[6],m=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-b)<.01&&Math.abs(g-x)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+b)<.1&&Math.abs(g+x)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,S=(p+1)/2,I=(m+1)/2,E=(u+d)/4,P=(f+b)/4,U=(g+x)/4;return _>S&&_>I?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=P/n):S>I?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=E/s,r=U/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=P/r,s=U/r),this.set(n,s,r,t),this}let y=Math.sqrt((x-g)*(x-g)+(f-b)*(f-b)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(x-g)/y,this.y=(f-b)/y,this.z=(d-u)/y,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dc=class extends Li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new gn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new wr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ui=class extends dc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wo=class extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var pc=class extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vn=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Yn):Yn.fromBufferAttribute(r,o),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ka.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ka.copy(n.boundingBox)),ka.applyMatrix4(e.matrixWorld),this.union(ka)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(io),Da.subVectors(this.max,io),tr.subVectors(e.a,io),nr.subVectors(e.b,io),ir.subVectors(e.c,io),Ki.subVectors(nr,tr),ji.subVectors(ir,nr),_s.subVectors(tr,ir);let t=[0,-Ki.z,Ki.y,0,-ji.z,ji.y,0,-_s.z,_s.y,Ki.z,0,-Ki.x,ji.z,0,-ji.x,_s.z,0,-_s.x,-Ki.y,Ki.x,0,-ji.y,ji.x,0,-_s.y,_s.x,0];return!i0(t,tr,nr,ir,Da)||(t=[1,0,0,0,1,0,0,0,1],!i0(t,tr,nr,ir,Da))?!1:(Ua.crossVectors(Ki,ji),t=[Ua.x,Ua.y,Ua.z],i0(t,tr,nr,ir,Da))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},wi=[new C,new C,new C,new C,new C,new C,new C,new C],Yn=new C,ka=new Vn,tr=new C,nr=new C,ir=new C,Ki=new C,ji=new C,_s=new C,io=new C,Da=new C,Ua=new C,ys=new C;function i0(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ys.fromArray(i,r);let a=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),c=e.dot(ys),l=t.dot(ys),u=n.dot(ys);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Km=new Vn,so=new C,s0=new C,Qn=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Km.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;so.subVectors(e,this.center);let t=so.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(so,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(s0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(so.copy(e.center).add(s0)),this.expandByPoint(so.copy(e.center).sub(s0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ti=new C,r0=new C,Na=new C,Qi=new C,o0=new C,Fa=new C,a0=new C,To=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){r0.copy(e).add(t).multiplyScalar(.5),Na.copy(t).sub(e).normalize(),Qi.copy(this.origin).sub(r0);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Na),a=Qi.dot(this.direction),c=-Qi.dot(Na),l=Qi.lengthSq(),u=Math.abs(1-o*o),f,d,p,g;if(u>0)if(f=o*c-a,d=o*a-c,g=r*u,f>=0)if(d>=-g)if(d<=g){let b=1/u;f*=b,d*=b,p=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(r0).addScaledVector(Na,d),p}intersectSphere(e,t){Ti.subVectors(e.center,this.origin);let n=Ti.dot(this.direction),s=Ti.dot(Ti)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,n,s,r){o0.subVectors(t,e),Fa.subVectors(n,e),a0.crossVectors(o0,Fa);let o=this.direction.dot(a0),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qi.subVectors(this.origin,e);let c=a*this.direction.dot(Fa.crossVectors(Qi,Fa));if(c<0)return null;let l=a*this.direction.dot(o0.cross(Qi));if(l<0||c+l>o)return null;let u=-a*Qi.dot(a0);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qe=class i{constructor(e,t,n,s,r,o,a,c,l,u,f,d,p,g,b,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,f,d,p,g,b,x)}set(e,t,n,s,r,o,a,c,l,u,f,d,p,g,b,x){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=f,m[14]=d,m[3]=p,m[7]=g,m[11]=b,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/sr.setFromMatrixColumn(e,0).length(),r=1/sr.setFromMatrixColumn(e,1).length(),o=1/sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=o*u,p=o*f,g=a*u,b=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=p+g*l,t[5]=d-b*l,t[9]=-a*c,t[2]=b-d*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,p=c*f,g=l*u,b=l*f;t[0]=d+b*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=b+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,p=c*f,g=l*u,b=l*f;t[0]=d-b*a,t[4]=-o*f,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=b-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,p=o*f,g=a*u,b=a*f;t[0]=c*u,t[4]=g*l-p,t[8]=d*l+b,t[1]=c*f,t[5]=b*l+d,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,p=o*l,g=a*c,b=a*l;t[0]=c*u,t[4]=b-d*f,t[8]=g*f+p,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*f+g,t[10]=d-b*f}else if(e.order==="XZY"){let d=o*c,p=o*l,g=a*c,b=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=d*f+b,t[5]=o*u,t[9]=p*f-g,t[2]=g*f-p,t[6]=a*u,t[10]=b*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jm,e,Qm)}lookAt(e,t,n){let s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),es.crossVectors(n,Rn),es.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),es.crossVectors(n,Rn)),es.normalize(),Oa.crossVectors(Rn,es),s[0]=es.x,s[4]=Oa.x,s[8]=Rn.x,s[1]=es.y,s[5]=Oa.y,s[9]=Rn.y,s[2]=es.z,s[6]=Oa.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],d=n[9],p=n[13],g=n[2],b=n[6],x=n[10],m=n[14],y=n[3],_=n[7],S=n[11],I=n[15],E=s[0],P=s[4],U=s[8],T=s[12],M=s[1],D=s[5],O=s[9],V=s[13],W=s[2],Z=s[6],X=s[10],ae=s[14],q=s[3],oe=s[7],he=s[11],Ie=s[15];return r[0]=o*E+a*M+c*W+l*q,r[4]=o*P+a*D+c*Z+l*oe,r[8]=o*U+a*O+c*X+l*he,r[12]=o*T+a*V+c*ae+l*Ie,r[1]=u*E+f*M+d*W+p*q,r[5]=u*P+f*D+d*Z+p*oe,r[9]=u*U+f*O+d*X+p*he,r[13]=u*T+f*V+d*ae+p*Ie,r[2]=g*E+b*M+x*W+m*q,r[6]=g*P+b*D+x*Z+m*oe,r[10]=g*U+b*O+x*X+m*he,r[14]=g*T+b*V+x*ae+m*Ie,r[3]=y*E+_*M+S*W+I*q,r[7]=y*P+_*D+S*Z+I*oe,r[11]=y*U+_*O+S*X+I*he,r[15]=y*T+_*V+S*ae+I*Ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],d=e[10],p=e[14],g=e[3],b=e[7],x=e[11],m=e[15];return g*(+r*c*f-s*l*f-r*a*d+n*l*d+s*a*p-n*c*p)+b*(+t*c*p-t*l*d+r*o*d-s*o*p+s*l*u-r*c*u)+x*(+t*l*f-t*a*p-r*o*f+n*o*p+r*a*u-n*l*u)+m*(-s*a*u-t*c*f+t*a*d+s*o*f-n*o*d+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],d=e[10],p=e[11],g=e[12],b=e[13],x=e[14],m=e[15],y=f*x*l-b*d*l+b*c*p-a*x*p-f*c*m+a*d*m,_=g*d*l-u*x*l-g*c*p+o*x*p+u*c*m-o*d*m,S=u*b*l-g*f*l+g*a*p-o*b*p-u*a*m+o*f*m,I=g*f*c-u*b*c-g*a*d+o*b*d+u*a*x-o*f*x,E=t*y+n*_+s*S+r*I;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/E;return e[0]=y*P,e[1]=(b*d*r-f*x*r-b*s*p+n*x*p+f*s*m-n*d*m)*P,e[2]=(a*x*r-b*c*r+b*s*l-n*x*l-a*s*m+n*c*m)*P,e[3]=(f*c*r-a*d*r-f*s*l+n*d*l+a*s*p-n*c*p)*P,e[4]=_*P,e[5]=(u*x*r-g*d*r+g*s*p-t*x*p-u*s*m+t*d*m)*P,e[6]=(g*c*r-o*x*r-g*s*l+t*x*l+o*s*m-t*c*m)*P,e[7]=(o*d*r-u*c*r+u*s*l-t*d*l-o*s*p+t*c*p)*P,e[8]=S*P,e[9]=(g*f*r-u*b*r-g*n*p+t*b*p+u*n*m-t*f*m)*P,e[10]=(o*b*r-g*a*r+g*n*l-t*b*l-o*n*m+t*a*m)*P,e[11]=(u*a*r-o*f*r-u*n*l+t*f*l+o*n*p-t*a*p)*P,e[12]=I*P,e[13]=(u*b*s-g*f*s+g*n*d-t*b*d-u*n*x+t*f*x)*P,e[14]=(g*a*s-o*b*s-g*n*c+t*b*c+o*n*x-t*a*x)*P,e[15]=(o*f*s-u*a*s+u*n*c-t*f*c-o*n*d+t*a*d)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,f=a+a,d=r*l,p=r*u,g=r*f,b=o*u,x=o*f,m=a*f,y=c*l,_=c*u,S=c*f,I=n.x,E=n.y,P=n.z;return s[0]=(1-(b+m))*I,s[1]=(p+S)*I,s[2]=(g-_)*I,s[3]=0,s[4]=(p-S)*E,s[5]=(1-(d+m))*E,s[6]=(x+y)*E,s[7]=0,s[8]=(g+_)*P,s[9]=(x-y)*P,s[10]=(1-(d+b))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=sr.set(s[0],s[1],s[2]).length(),o=sr.set(s[4],s[5],s[6]).length(),a=sr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Zn.copy(this);let l=1/r,u=1/o,f=1/a;return Zn.elements[0]*=l,Zn.elements[1]*=l,Zn.elements[2]*=l,Zn.elements[4]*=u,Zn.elements[5]*=u,Zn.elements[6]*=u,Zn.elements[8]*=f,Zn.elements[9]*=f,Zn.elements[10]*=f,t.setFromRotationMatrix(Zn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=jn,c=!1){let l=this.elements,u=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),g,b;if(c)g=r/(o-r),b=o*r/(o-r);else if(a===jn)g=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===vo)g=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=jn,c=!1){let l=this.elements,u=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),g,b;if(c)g=1/(o-r),b=o/(o-r);else if(a===jn)g=-2/(o-r),b=-(o+r)/(o-r);else if(a===vo)g=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},sr=new C,Zn=new Qe,jm=new C(0,0,0),Qm=new C(1,1,1),es=new C,Oa=new C,Rn=new C,mf=new Qe,xf=new qt,Bt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xf.setFromEuler(this),this.setFromQuaternion(xf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bt.DEFAULT_ORDER="XYZ";var Eo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ex=0,gf=new C,rr=new qt,Ei=new Qe,Ba=new C,ro=new C,tx=new C,nx=new qt,bf=new C(1,0,0),_f=new C(0,1,0),yf=new C(0,0,1),vf={type:"added"},ix={type:"removed"},or={type:"childadded",child:null},c0={type:"childremoved",child:null},zt=class i extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new C,t=new Bt,n=new qt,s=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new Xe}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.multiply(rr),this}rotateOnWorldAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.premultiply(rr),this}rotateX(e){return this.rotateOnAxis(bf,e)}rotateY(e){return this.rotateOnAxis(_f,e)}rotateZ(e){return this.rotateOnAxis(yf,e)}translateOnAxis(e,t){return gf.copy(e).applyQuaternion(this.quaternion),this.position.add(gf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bf,e)}translateY(e){return this.translateOnAxis(_f,e)}translateZ(e){return this.translateOnAxis(yf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ba.copy(e):Ba.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(ro,Ba,this.up):Ei.lookAt(Ba,ro,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),rr.setFromRotationMatrix(Ei),this.quaternion.premultiply(rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vf),or.child=e,this.dispatchEvent(or),or.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ix),c0.child=e,this.dispatchEvent(c0),c0.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vf),or.child=e,this.dispatchEvent(or),or.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,e,tx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,nx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};zt.DEFAULT_UP=new C(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jn=new C,Ai=new C,l0=new C,Ri=new C,ar=new C,cr=new C,Mf=new C,h0=new C,u0=new C,f0=new C,d0=new Lt,p0=new Lt,m0=new Lt,Ci=class i{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Jn.subVectors(e,t),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Jn.subVectors(s,t),Ai.subVectors(n,t),l0.subVectors(e,t);let o=Jn.dot(Jn),a=Jn.dot(Ai),c=Jn.dot(l0),l=Ai.dot(Ai),u=Ai.dot(l0),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ri.x),c.addScaledVector(o,Ri.y),c.addScaledVector(a,Ri.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return d0.setScalar(0),p0.setScalar(0),m0.setScalar(0),d0.fromBufferAttribute(e,t),p0.fromBufferAttribute(e,n),m0.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(d0,r.x),o.addScaledVector(p0,r.y),o.addScaledVector(m0,r.z),o}static isFrontFacing(e,t,n,s){return Jn.subVectors(n,t),Ai.subVectors(e,t),Jn.cross(Ai).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),Jn.cross(Ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ar.subVectors(s,n),cr.subVectors(r,n),h0.subVectors(e,n);let c=ar.dot(h0),l=cr.dot(h0);if(c<=0&&l<=0)return t.copy(n);u0.subVectors(e,s);let u=ar.dot(u0),f=cr.dot(u0);if(u>=0&&f<=u)return t.copy(s);let d=c*f-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(ar,o);f0.subVectors(e,r);let p=ar.dot(f0),g=cr.dot(f0);if(g>=0&&p<=g)return t.copy(r);let b=p*l-c*g;if(b<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(cr,a);let x=u*g-p*f;if(x<=0&&f-u>=0&&p-g>=0)return Mf.subVectors(r,s),a=(f-u)/(f-u+(p-g)),t.copy(s).addScaledVector(Mf,a);let m=1/(x+b+d);return o=b*m,a=d*m,t.copy(n).addScaledVector(ar,o).addScaledVector(cr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},za={h:0,s:0,l:0};function x0(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=j0(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=x0(o,r,e+1/3),this.g=x0(o,r,e),this.b=x0(o,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=jt){function n(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){let n=Pd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}copyLinearToSRGB(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return ct.workingToColorSpace(cn.copy(this),e),Math.round(je(cn.r*255,0,255))*65536+Math.round(je(cn.g*255,0,255))*256+Math.round(je(cn.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(cn.copy(this),t);let n=cn.r,s=cn.g,r=cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=jt){ct.workingToColorSpace(cn.copy(this),e);let t=cn.r,n=cn.g,s=cn.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ts),this.setHSL(ts.h+e,ts.s+t,ts.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ts),e.getHSL(za);let n=xo(ts.h,za.h,t),s=xo(ts.s,za.s,t),r=xo(ts.l,za.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new ge;ge.NAMES=Pd;var sx=0,fi=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=ws,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ac,this.blendDst=cc,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=C0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ss,this.stencilZFail=Ss,this.stencilZPass=Ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ws&&(n.blending=this.blending),this.side!==Pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ac&&(n.blendSrc=this.blendSrc),this.blendDst!==cc&&(n.blendDst=this.blendDst),this.blendEquation!==is&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==C0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Tt=class extends fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bt,this.combine=$c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Wt=new C,Ga=new ue,rx=0,Ot=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=uc,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ga.fromBufferAttribute(this,t),Ga.applyMatrix3(e),this.setXY(t,Ga.x,Ga.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==uc&&(e.usage=this.usage),e}};var Ao=class extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ro=class extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tt=class extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},ox=0,Gn=new Qe,g0=new zt,lr=new C,Cn=new Vn,oo=new Vn,Kt=new C,Mt=class i extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(K0(e)?Ro:Ao)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,n){return Gn.makeTranslation(e,t,n),this.applyMatrix4(Gn),this}scale(e,t,n){return Gn.makeScale(e,t,n),this.applyMatrix4(Gn),this}lookAt(e){return g0.lookAt(e),g0.updateMatrix(),this.applyMatrix4(g0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];oo.setFromBufferAttribute(a),this.morphTargetsRelative?(Kt.addVectors(Cn.min,oo.min),Cn.expandByPoint(Kt),Kt.addVectors(Cn.max,oo.max),Cn.expandByPoint(Kt)):(Cn.expandByPoint(oo.min),Cn.expandByPoint(oo.max))}Cn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Kt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Kt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Kt.fromBufferAttribute(a,l),c&&(lr.fromBufferAttribute(e,l),Kt.add(lr)),s=Math.max(s,n.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ot(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<n.count;U++)a[U]=new C,c[U]=new C;let l=new C,u=new C,f=new C,d=new ue,p=new ue,g=new ue,b=new C,x=new C;function m(U,T,M){l.fromBufferAttribute(n,U),u.fromBufferAttribute(n,T),f.fromBufferAttribute(n,M),d.fromBufferAttribute(r,U),p.fromBufferAttribute(r,T),g.fromBufferAttribute(r,M),u.sub(l),f.sub(l),p.sub(d),g.sub(d);let D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(b.copy(u).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(D),x.copy(f).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(D),a[U].add(b),a[T].add(b),a[M].add(b),c[U].add(x),c[T].add(x),c[M].add(x))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let U=0,T=y.length;U<T;++U){let M=y[U],D=M.start,O=M.count;for(let V=D,W=D+O;V<W;V+=3)m(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let _=new C,S=new C,I=new C,E=new C;function P(U){I.fromBufferAttribute(s,U),E.copy(I);let T=a[U];_.copy(T),_.sub(I.multiplyScalar(I.dot(T))).normalize(),S.crossVectors(E,T);let D=S.dot(c[U])<0?-1:1;o.setXYZW(U,_.x,_.y,_.z,D)}for(let U=0,T=y.length;U<T;++U){let M=y[U],D=M.start,O=M.count;for(let V=D,W=D+O;V<W;V+=3)P(e.getX(V+0)),P(e.getX(V+1)),P(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new C,r=new C,o=new C,a=new C,c=new C,l=new C,u=new C,f=new C;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),b=e.getX(d+1),x=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,x),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,x),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,f=a.normalized,d=new l.constructor(c.length*u),p=0,g=0;for(let b=0,x=c.length;b<x;b++){a.isInterleavedBufferAttribute?p=c[b]*a.data.stride+a.offset:p=c[b]*u;for(let m=0;m<u;m++)d[g++]=l[p++]}return new Ot(d,u,f)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let d=l[u],p=e(d,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,d=l.length;f<d;f++){let p=l[f];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],f=r[l];for(let d=0,p=f.length;d<p;d++)u.push(f[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sf=new Qe,vs=new To,Va=new Qn,wf=new C,Ha=new C,Wa=new C,qa=new C,b0=new C,Xa=new C,Tf=new C,$a=new C,Ge=class extends zt{constructor(e=new Mt,t=new Tt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Xa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],f=r[c];u!==0&&(b0.fromBufferAttribute(f,e),o?Xa.addScaledVector(b0,u):Xa.addScaledVector(b0.sub(t),u))}t.add(Xa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(r),vs.copy(e.ray).recast(e.near),!(Va.containsPoint(vs.origin)===!1&&(vs.intersectSphere(Va,wf)===null||vs.origin.distanceToSquared(wf)>(e.far-e.near)**2))&&(Sf.copy(r).invert(),vs.copy(e.ray).applyMatrix4(Sf),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,vs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,b=d.length;g<b;g++){let x=d[g],m=o[x.materialIndex],y=Math.max(x.start,p.start),_=Math.min(a.count,Math.min(x.start+x.count,p.start+p.count));for(let S=y,I=_;S<I;S+=3){let E=a.getX(S),P=a.getX(S+1),U=a.getX(S+2);s=Ya(this,m,e,n,l,u,f,E,P,U),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(a.count,p.start+p.count);for(let x=g,m=b;x<m;x+=3){let y=a.getX(x),_=a.getX(x+1),S=a.getX(x+2);s=Ya(this,o,e,n,l,u,f,y,_,S),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,b=d.length;g<b;g++){let x=d[g],m=o[x.materialIndex],y=Math.max(x.start,p.start),_=Math.min(c.count,Math.min(x.start+x.count,p.start+p.count));for(let S=y,I=_;S<I;S+=3){let E=S,P=S+1,U=S+2;s=Ya(this,m,e,n,l,u,f,E,P,U),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(c.count,p.start+p.count);for(let x=g,m=b;x<m;x+=3){let y=x,_=x+1,S=x+2;s=Ya(this,o,e,n,l,u,f,y,_,S),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function ax(i,e,t,n,s,r,o,a){let c;if(e.side===bn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Pi,a),c===null)return null;$a.copy(a),$a.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo($a);return l<t.near||l>t.far?null:{distance:l,point:$a.clone(),object:i}}function Ya(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Ha),i.getVertexPosition(c,Wa),i.getVertexPosition(l,qa);let u=ax(i,e,t,n,Ha,Wa,qa,Tf);if(u){let f=new C;Ci.getBarycoord(Tf,Ha,Wa,qa,f),s&&(u.uv=Ci.getInterpolatedAttribute(s,a,c,l,f,new ue)),r&&(u.uv1=Ci.getInterpolatedAttribute(r,a,c,l,f,new ue)),o&&(u.normal=Ci.getInterpolatedAttribute(o,a,c,l,f,new C),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new C,materialIndex:0};Ci.getNormal(Ha,Wa,qa,d.normal),u.face=d,u.barycoord=f}return u}var di=class i extends Mt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],f=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(f,2));function g(b,x,m,y,_,S,I,E,P,U,T){let M=S/P,D=I/U,O=S/2,V=I/2,W=E/2,Z=P+1,X=U+1,ae=0,q=0,oe=new C;for(let he=0;he<X;he++){let Ie=he*D-V;for(let at=0;at<Z;at++){let ft=at*M-O;oe[b]=ft*y,oe[x]=Ie*_,oe[m]=W,l.push(oe.x,oe.y,oe.z),oe[b]=0,oe[x]=0,oe[m]=E>0?1:-1,u.push(oe.x,oe.y,oe.z),f.push(at/P),f.push(1-he/U),ae+=1}}for(let he=0;he<U;he++)for(let Ie=0;Ie<P;Ie++){let at=d+Ie+Z*he,ft=d+Ie+Z*(he+1),xt=d+(Ie+1)+Z*(he+1),gt=d+(Ie+1)+Z*he;c.push(at,ft,gt),c.push(ft,xt,gt),q+=6}a.addGroup(p,q,T),p+=q,d+=ae}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Fs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function ln(i){let e={};for(let t=0;t<i.length;t++){let n=Fs(i[t]);for(let s in n)e[s]=n[s]}return e}function cx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Q0(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Ld={clone:Fs,merge:ln},lx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hn=class extends fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lx,this.fragmentShader=hx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fs(e.uniforms),this.uniformsGroups=cx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Co=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ns=new C,Ef=new ue,Af=new ue,Ft=class extends Co{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Sr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sr*2*Math.atan(Math.tan(mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ns.x,ns.y).multiplyScalar(-e/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-e/ns.z)}getViewSize(e,t){return this.getViewBounds(e,Ef,Af),t.subVectors(Af,Ef)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hr=-90,ur=1,mc=class extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ft(hr,ur,e,t);s.layers=this.layers,this.add(s);let r=new Ft(hr,ur,e,t);r.layers=this.layers,this.add(r);let o=new Ft(hr,ur,e,t);o.layers=this.layers,this.add(o);let a=new Ft(hr,ur,e,t);a.layers=this.layers,this.add(a);let c=new Ft(hr,ur,e,t);c.layers=this.layers,this.add(c);let l=new Ft(hr,ur,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(f,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Io=class extends gn{constructor(e=[],t=Ds,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xc=class extends ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Io(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new di(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:xi});r.uniforms.tEquirect.value=t;let o=new Ge(s,r),a=t.minFilter;return t.minFilter===cs&&(t.minFilter=xn),new mc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},He=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ux={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let b of e.hand.values()){let x=t.getJointPose(b,n),m=this._getHandJoint(l,b);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=u.position.distanceTo(f.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ux)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new He;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var As=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ge(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ki=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bt,this.environmentIntensity=1,this.environmentRotation=new Bt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},gc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=uc,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},mn=new C,Po=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Kn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){So("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){So("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ss=class extends fi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fr,ao=new C,dr=new C,pr=new C,mr=new ue,co=new ue,kd=new Qe,Za=new C,lo=new C,Ja=new C,Rf=new ue,_0=new ue,Cf=new ue,Rs=class extends zt{constructor(e=new ss){if(super(),this.isSprite=!0,this.type="Sprite",fr===void 0){fr=new Mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new gc(t,5);fr.setIndex([0,1,2,0,2,3]),fr.setAttribute("position",new Po(n,3,0,!1)),fr.setAttribute("uv",new Po(n,2,3,!1))}this.geometry=fr,this.material=e,this.center=new ue(.5,.5),this.count=1}raycast(e,t){e.camera===null&&Ke('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),dr.setFromMatrixScale(this.matrixWorld),kd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),pr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&dr.multiplyScalar(-pr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ka(Za.set(-.5,-.5,0),pr,o,dr,s,r),Ka(lo.set(.5,-.5,0),pr,o,dr,s,r),Ka(Ja.set(.5,.5,0),pr,o,dr,s,r),Rf.set(0,0),_0.set(1,0),Cf.set(1,1);let a=e.ray.intersectTriangle(Za,lo,Ja,!1,ao);if(a===null&&(Ka(lo.set(-.5,.5,0),pr,o,dr,s,r),_0.set(0,1),a=e.ray.intersectTriangle(Za,Ja,lo,!1,ao),a===null))return;let c=e.ray.origin.distanceTo(ao);c<e.near||c>e.far||t.push({distance:c,point:ao.clone(),uv:Ci.getInterpolation(ao,Za,lo,Ja,Rf,_0,Cf,new ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ka(i,e,t,n,s,r){mr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(co.x=r*mr.x-s*mr.y,co.y=s*mr.x+r*mr.y):co.copy(mr),i.copy(e),i.x+=co.x,i.y+=co.y,i.applyMatrix4(kd)}var Cs=class extends gn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Mn,u=Mn,f,d){super(null,o,a,c,l,u,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Lo=class extends Ot{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xr=new Qe,If=new Qe,ja=[],Pf=new Vn,fx=new Qe,ho=new Ge,uo=new Qn,In=class extends Ge{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Lo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,fx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xr),Pf.copy(e.boundingBox).applyMatrix4(xr),this.boundingBox.union(Pf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xr),uo.copy(e.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(uo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ho.geometry=this.geometry,ho.material=this.material,ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uo.copy(this.boundingSphere),uo.applyMatrix4(n),e.ray.intersectsSphere(uo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xr),If.multiplyMatrices(n,xr),ho.matrixWorld=If,ho.raycast(e,ja);for(let o=0,a=ja.length;o<a;o++){let c=ja[o];c.instanceId=r,c.object=this,t.push(c)}ja.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Lo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cs(new Float32Array(s*this.count),s,this.count,el,ti));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},y0=new C,dx=new C,px=new Xe,ci=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=y0.subVectors(n,t).cross(dx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(y0),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||px.getNormalMatrix(e),s=this.coplanarPoint(y0).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ms=new Qn,mx=new ue(.5,.5),Qa=new C,Er=class{constructor(e=new ci,t=new ci,n=new ci,s=new ci,r=new ci,o=new ci){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],f=r[5],d=r[6],p=r[7],g=r[8],b=r[9],x=r[10],m=r[11],y=r[12],_=r[13],S=r[14],I=r[15];if(s[0].setComponents(l-o,p-u,m-g,I-y).normalize(),s[1].setComponents(l+o,p+u,m+g,I+y).normalize(),s[2].setComponents(l+a,p+f,m+b,I+_).normalize(),s[3].setComponents(l-a,p-f,m-b,I-_).normalize(),n)s[4].setComponents(c,d,x,S).normalize(),s[5].setComponents(l-c,p-d,m-x,I-S).normalize();else if(s[4].setComponents(l-c,p-d,m-x,I-S).normalize(),t===jn)s[5].setComponents(l+c,p+d,m+x,I+S).normalize();else if(t===vo)s[5].setComponents(c,d,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(e){Ms.center.set(0,0,0);let t=mx.distanceTo(e.center);return Ms.radius=.7071067811865476+t,Ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Qa.x=s.normal.x>0?e.max.x:e.min.x,Qa.y=s.normal.y>0?e.max.y:e.min.y,Qa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ar=class extends fi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},bc=new C,_c=new C,Lf=new Qe,fo=new To,ec=new Qn,v0=new C,kf=new C,yc=class extends zt{constructor(e=new Mt,t=new Ar){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)bc.fromBufferAttribute(t,s-1),_c.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=bc.distanceTo(_c);e.setAttribute("lineDistance",new tt(n,1))}else Ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ec.copy(n.boundingSphere),ec.applyMatrix4(s),ec.radius+=r,e.ray.intersectsSphere(ec)===!1)return;Lf.copy(s).invert(),fo.copy(e.ray).applyMatrix4(Lf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let b=p,x=g-1;b<x;b+=l){let m=u.getX(b),y=u.getX(b+1),_=tc(this,e,fo,c,m,y,b);_&&t.push(_)}if(this.isLineLoop){let b=u.getX(g-1),x=u.getX(p),m=tc(this,e,fo,c,b,x,g-1);m&&t.push(m)}}else{let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let b=p,x=g-1;b<x;b+=l){let m=tc(this,e,fo,c,b,b+1,b);m&&t.push(m)}if(this.isLineLoop){let b=tc(this,e,fo,c,g-1,p,g-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function tc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(bc.fromBufferAttribute(a,s),_c.fromBufferAttribute(a,r),t.distanceSqToSegment(bc,_c,v0,kf)>n)return;v0.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(v0);if(!(l<e.near||l>e.far))return{distance:l,point:kf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Df=new C,Uf=new C,ko=class extends yc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Df.fromBufferAttribute(t,s),Uf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Df.distanceTo(Uf);e.setAttribute("lineDistance",new tt(n,1))}else Ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var pi=class extends gn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Do=class extends gn{constructor(e,t,n=ls,s,r,o,a=Mn,c=Mn,l,u=yr,f=1){if(u!==yr&&u!==Dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Uo=class extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var No=class i extends Mt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new C,u=new ue;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let p=n+f/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(a,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},rs=class i extends Mt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],p=[],g=0,b=[],x=n/2,m=0;y(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new tt(f,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(p,2));function y(){let S=new C,I=new C,E=0,P=(t-e)/n;for(let U=0;U<=r;U++){let T=[],M=U/r,D=M*(t-e)+e;for(let O=0;O<=s;O++){let V=O/s,W=V*c+a,Z=Math.sin(W),X=Math.cos(W);I.x=D*Z,I.y=-M*n+x,I.z=D*X,f.push(I.x,I.y,I.z),S.set(Z,P,X).normalize(),d.push(S.x,S.y,S.z),p.push(V,1-M),T.push(g++)}b.push(T)}for(let U=0;U<s;U++)for(let T=0;T<r;T++){let M=b[T][U],D=b[T+1][U],O=b[T+1][U+1],V=b[T][U+1];(e>0||T!==0)&&(u.push(M,D,V),E+=3),(t>0||T!==r-1)&&(u.push(D,O,V),E+=3)}l.addGroup(m,E,0),m+=E}function _(S){let I=g,E=new ue,P=new C,U=0,T=S===!0?e:t,M=S===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,x*M,0),d.push(0,M,0),p.push(.5,.5),g++;let D=g;for(let O=0;O<=s;O++){let W=O/s*c+a,Z=Math.cos(W),X=Math.sin(W);P.x=T*X,P.y=x*M,P.z=T*Z,f.push(P.x,P.y,P.z),d.push(0,M,0),E.x=Z*.5+.5,E.y=X*.5*M+.5,p.push(E.x,E.y),g++}for(let O=0;O<s;O++){let V=I+O,W=D+O;S===!0?u.push(W,W+1,V):u.push(W+1,W,V),U+=3}l.addGroup(m,U,S===!0?1:2),m+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Is=class i extends rs{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Rr=class i extends Mt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new tt(r,3)),this.setAttribute("normal",new tt(r.slice(),3)),this.setAttribute("uv",new tt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new C,S=new C,I=new C;for(let E=0;E<t.length;E+=3)p(t[E+0],_),p(t[E+1],S),p(t[E+2],I),c(_,S,I,y)}function c(y,_,S,I){let E=I+1,P=[];for(let U=0;U<=E;U++){P[U]=[];let T=y.clone().lerp(S,U/E),M=_.clone().lerp(S,U/E),D=E-U;for(let O=0;O<=D;O++)O===0&&U===E?P[U][O]=T:P[U][O]=T.clone().lerp(M,O/D)}for(let U=0;U<E;U++)for(let T=0;T<2*(E-U)-1;T++){let M=Math.floor(T/2);T%2===0?(d(P[U][M+1]),d(P[U+1][M]),d(P[U][M])):(d(P[U][M+1]),d(P[U+1][M+1]),d(P[U+1][M]))}}function l(y){let _=new C;for(let S=0;S<r.length;S+=3)_.x=r[S+0],_.y=r[S+1],_.z=r[S+2],_.normalize().multiplyScalar(y),r[S+0]=_.x,r[S+1]=_.y,r[S+2]=_.z}function u(){let y=new C;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let S=x(y)/2/Math.PI+.5,I=m(y)/Math.PI+.5;o.push(S,1-I)}g(),f()}function f(){for(let y=0;y<o.length;y+=6){let _=o[y+0],S=o[y+2],I=o[y+4],E=Math.max(_,S,I),P=Math.min(_,S,I);E>.9&&P<.1&&(_<.2&&(o[y+0]+=1),S<.2&&(o[y+2]+=1),I<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function p(y,_){let S=y*3;_.x=e[S+0],_.y=e[S+1],_.z=e[S+2]}function g(){let y=new C,_=new C,S=new C,I=new C,E=new ue,P=new ue,U=new ue;for(let T=0,M=0;T<r.length;T+=9,M+=6){y.set(r[T+0],r[T+1],r[T+2]),_.set(r[T+3],r[T+4],r[T+5]),S.set(r[T+6],r[T+7],r[T+8]),E.set(o[M+0],o[M+1]),P.set(o[M+2],o[M+3]),U.set(o[M+4],o[M+5]),I.copy(y).add(_).add(S).divideScalar(3);let D=x(I);b(E,M+0,y,D),b(P,M+2,_,D),b(U,M+4,S,D)}}function b(y,_,S,I){I<0&&y.x===1&&(o[_]=y.x-1),S.x===0&&S.z===0&&(o[_]=I/2/Math.PI+.5)}function x(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Fo=class i extends Rr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ue("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,p=(o-u)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ue:new C);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new C,s=[],r=[],o=[],a=new C,c=new Qe;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new C)}r[0]=new C,o[0]=new C;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(je(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(je(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Cr=class extends Pn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ue){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*u-p*f+this.aX,l=d*f+p*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},vc=class extends Cr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function eu(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,f){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+f)+(c-a)/f;d*=u,p*=u,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var nc=new C,M0=new eu,S0=new eu,w0=new eu,Mc=class extends Pn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new C){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(nc.subVectors(s[0],s[1]).add(s[0]),l=nc);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(nc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=nc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),p),b=Math.pow(f.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(u),p);b<1e-4&&(b=1),g<1e-4&&(g=b),x<1e-4&&(x=b),M0.initNonuniformCatmullRom(l.x,f.x,d.x,u.x,g,b,x),S0.initNonuniformCatmullRom(l.y,f.y,d.y,u.y,g,b,x),w0.initNonuniformCatmullRom(l.z,f.z,d.z,u.z,g,b,x)}else this.curveType==="catmullrom"&&(M0.initCatmullRom(l.x,f.x,d.x,u.x,this.tension),S0.initCatmullRom(l.y,f.y,d.y,u.y,this.tension),w0.initCatmullRom(l.z,f.z,d.z,u.z,this.tension));return n.set(M0.calc(c),S0.calc(c),w0.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function xx(i,e){let t=1-i;return t*t*e}function gx(i,e){return 2*(1-i)*i*e}function bx(i,e){return i*i*e}function go(i,e,t,n){return xx(i,e)+gx(i,t)+bx(i,n)}function _x(i,e){let t=1-i;return t*t*t*e}function yx(i,e){let t=1-i;return 3*t*t*i*e}function vx(i,e){return 3*(1-i)*i*i*e}function Mx(i,e){return i*i*i*e}function bo(i,e,t,n,s){return _x(i,e)+yx(i,t)+vx(i,n)+Mx(i,s)}var Oo=class extends Pn{constructor(e=new ue,t=new ue,n=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(bo(e,s.x,r.x,o.x,a.x),bo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sc=class extends Pn{constructor(e=new C,t=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(bo(e,s.x,r.x,o.x,a.x),bo(e,s.y,r.y,o.y,a.y),bo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bo=class extends Pn{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wc=class extends Pn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zo=class extends Pn{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(go(e,s.x,r.x,o.x),go(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tc=class extends Pn{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(go(e,s.x,r.x,o.x),go(e,s.y,r.y,o.y),go(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Go=class extends Pn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Nf(a,c.x,l.x,u.x,f.x),Nf(a,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},Ff=Object.freeze({__proto__:null,ArcCurve:vc,CatmullRomCurve3:Mc,CubicBezierCurve:Oo,CubicBezierCurve3:Sc,EllipseCurve:Cr,LineCurve:Bo,LineCurve3:wc,QuadraticBezierCurve:zo,QuadraticBezierCurve3:Tc,SplineCurve:Go}),Ec=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ff[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ff[s.type]().fromJSON(s))}return this}},Vo=class extends Ec{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Bo(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new zo(this.currentPoint.clone(),new ue(e,t),new ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Oo(this.currentPoint.clone(),new ue(e,t),new ue(n,s),new ue(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Go(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Cr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ir=class extends Vo{constructor(e){super(e),this.uuid=hi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Vo().fromJSON(s))}return this}};function Sx(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Dd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Rx(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let u=a,f=c;for(let d=t;d<s;d+=t){let p=i[d],g=i[d+1];p<a&&(a=p),g<c&&(c=g),p>u&&(u=p),g>f&&(f=g)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return Ho(r,o,t,a,c,l,0),o}function Dd(i,e,t,n,s){let r;if(s===Bx(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Of(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Of(o/n|0,i[o],i[o+1],r);return r&&Pr(r,r.next)&&(qo(r),r=r.next),r}function Ps(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Pr(t,t.next)||Pt(t.prev,t,t.next)===0)){if(qo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ho(i,e,t,n,s,r,o){if(!i)return;!o&&r&&kx(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Tx(i,n,s,r):wx(i)){e.push(c.i,i.i,l.i),qo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Ex(Ps(i),e),Ho(i,e,t,n,s,r,2)):o===2&&Ax(i,e,t,n,s,r):Ho(Ps(i),e,t,n,s,r,1);break}}}function wx(i){let e=i.prev,t=i,n=i.next;if(Pt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(s,r,o),f=Math.min(a,c,l),d=Math.max(s,r,o),p=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=f&&g.y<=p&&po(s,a,r,c,o,l,g.x,g.y)&&Pt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Tx(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Pt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,f=r.y,d=o.y,p=Math.min(a,c,l),g=Math.min(u,f,d),b=Math.max(a,c,l),x=Math.max(u,f,d),m=I0(p,g,e,t,n),y=I0(b,x,e,t,n),_=i.prevZ,S=i.nextZ;for(;_&&_.z>=m&&S&&S.z<=y;){if(_.x>=p&&_.x<=b&&_.y>=g&&_.y<=x&&_!==s&&_!==o&&po(a,u,c,f,l,d,_.x,_.y)&&Pt(_.prev,_,_.next)>=0||(_=_.prevZ,S.x>=p&&S.x<=b&&S.y>=g&&S.y<=x&&S!==s&&S!==o&&po(a,u,c,f,l,d,S.x,S.y)&&Pt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;_&&_.z>=m;){if(_.x>=p&&_.x<=b&&_.y>=g&&_.y<=x&&_!==s&&_!==o&&po(a,u,c,f,l,d,_.x,_.y)&&Pt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;S&&S.z<=y;){if(S.x>=p&&S.x<=b&&S.y>=g&&S.y<=x&&S!==s&&S!==o&&po(a,u,c,f,l,d,S.x,S.y)&&Pt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Ex(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Pr(n,s)&&Nd(n,t,t.next,s)&&Wo(n,s)&&Wo(s,n)&&(e.push(n.i,t.i,s.i),qo(t),qo(t.next),t=i=s),t=t.next}while(t!==i);return Ps(t)}function Ax(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Nx(o,a)){let c=Fd(o,a);o=Ps(o,o.next),c=Ps(c,c.next),Ho(o,e,t,n,s,r,0),Ho(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Rx(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Dd(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Ux(l))}s.sort(Cx);for(let r=0;r<s.length;r++)t=Ix(s[r],t);return t}function Cx(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Ix(i,e){let t=Px(i,e);if(!t)return e;let n=Fd(t,i);return Ps(n,n.next),Ps(t,t.next)}function Px(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Pr(i,t))return t;do{if(Pr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Ud(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Wo(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&Lx(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function Lx(i,e){return Pt(i.prev,i,e.prev)<0&&Pt(e.next,i,i.next)<0}function kx(i,e,t,n){let s=i;do s.z===0&&(s.z=I0(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Dx(s)}function Dx(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function I0(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ux(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ud(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function po(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Ud(i,e,t,n,s,r,o,a)}function Nx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Fx(i,e)&&(Wo(i,e)&&Wo(e,i)&&Ox(i,e)&&(Pt(i.prev,i,e.prev)||Pt(i,e.prev,e))||Pr(i,e)&&Pt(i.prev,i,i.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Pr(i,e){return i.x===e.x&&i.y===e.y}function Nd(i,e,t,n){let s=sc(Pt(i,e,t)),r=sc(Pt(i,e,n)),o=sc(Pt(t,n,i)),a=sc(Pt(t,n,e));return!!(s!==r&&o!==a||s===0&&ic(i,t,e)||r===0&&ic(i,n,e)||o===0&&ic(t,i,n)||a===0&&ic(t,e,n))}function ic(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function sc(i){return i>0?1:i<0?-1:0}function Fx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Nd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Wo(i,e){return Pt(i.prev,i,i.next)<0?Pt(i,e,i.next)>=0&&Pt(i,i.prev,e)>=0:Pt(i,e,i.prev)<0||Pt(i,i.next,e)<0}function Ox(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Fd(i,e){let t=P0(i.i,i.x,i.y),n=P0(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Of(i,e,t,n){let s=P0(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function qo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function P0(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bx(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var L0=class{static triangulate(e,t,n=2){return Sx(e,t,n)}},br=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Bf(e),zf(n,e);let o=e.length;t.forEach(Bf);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,zf(n,t[c]);let a=L0.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Bf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function zf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Di=class i extends Rr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Xo=class i extends Rr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ln=class i extends Mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,f=e/a,d=t/c,p=[],g=[],b=[],x=[];for(let m=0;m<u;m++){let y=m*d-o;for(let _=0;_<l;_++){let S=_*f-r;g.push(S,-y,0),b.push(0,0,1),x.push(_/a),x.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){let _=y+l*m,S=y+l*(m+1),I=y+1+l*(m+1),E=y+1+l*m;p.push(_,S,E),p.push(S,I,E)}this.setIndex(p),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(b,3)),this.setAttribute("uv",new tt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var $o=class i extends Mt{constructor(e=new Ir([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new tt(s,3)),this.setAttribute("normal",new tt(r,3)),this.setAttribute("uv",new tt(o,2));function l(u){let f=s.length/3,d=u.extractPoints(t),p=d.shape,g=d.holes;br.isClockWise(p)===!1&&(p=p.reverse());for(let x=0,m=g.length;x<m;x++){let y=g[x];br.isClockWise(y)===!0&&(g[x]=y.reverse())}let b=br.triangulateShape(p,g);for(let x=0,m=g.length;x<m;x++){let y=g[x];p=p.concat(y)}for(let x=0,m=p.length;x<m;x++){let y=p[x];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let x=0,m=b.length;x<m;x++){let y=b[x],_=y[0]+f,S=y[1]+f,I=y[2]+f;n.push(_,S,I),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return zx(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function zx(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Ls=class i extends Mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new C,d=new C,p=[],g=[],b=[],x=[];for(let m=0;m<=n;m++){let y=[],_=m/n,S=0;m===0&&o===0?S=.5/t:m===n&&c===Math.PI&&(S=-.5/t);for(let I=0;I<=t;I++){let E=I/t;f.x=-e*Math.cos(s+E*r)*Math.sin(o+_*a),f.y=e*Math.cos(o+_*a),f.z=e*Math.sin(s+E*r)*Math.sin(o+_*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),b.push(d.x,d.y,d.z),x.push(E+S,1-_),y.push(l++)}u.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let _=u[m][y+1],S=u[m][y],I=u[m+1][y],E=u[m+1][y+1];(m!==0||o>0)&&p.push(_,S,E),(m!==n-1||c<Math.PI)&&p.push(S,I,E)}this.setIndex(p),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(b,3)),this.setAttribute("uv",new tt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Yo=class i extends Mt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new C,f=new C,d=new C;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let b=g/s*r,x=p/n*Math.PI*2;f.x=(e+t*Math.cos(x))*Math.cos(b),f.y=(e+t*Math.cos(x))*Math.sin(b),f.z=t*Math.sin(x),a.push(f.x,f.y,f.z),u.x=e*Math.cos(b),u.y=e*Math.sin(b),d.subVectors(f,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let b=(s+1)*p+g-1,x=(s+1)*(p-1)+g-1,m=(s+1)*(p-1)+g,y=(s+1)*p+g;o.push(b,x,y),o.push(x,m,y)}this.setIndex(o),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ht=class extends fi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$0,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bt,this.combine=$c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ac=class extends fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Rc=class extends fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Gx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ks=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Cc=class extends ks{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:E0,endingEnd:E0}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case A0:r=e,a=2*t-n;break;case R0:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case A0:o=e,c=2*n-t;break;case R0:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),b=g*g,x=b*g,m=-d*x+2*d*b-d*g,y=(1+d)*x+(-1.5-2*d)*b+(-.5+d)*g+1,_=(-1-p)*x+(1.5+p)*b+.5*g,S=p*x-p*b;for(let I=0;I!==a;++I)r[I]=m*o[u+I]+y*o[l+I]+_*o[c+I]+S*o[f+I];return r}},Ic=class extends ks{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),f=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*f+o[c+d]*u;return r}},Pc=class extends ks{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},kn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rc(t,this.TimeBufferType),this.values=rc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rc(e.times,Array),values:rc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case _o:t=this.InterpolantFactoryMethodDiscrete;break;case hc:t=this.InterpolantFactoryMethodLinear;break;case oc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ue("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _o;case this.InterpolantFactoryMethodLinear:return hc;case this.InterpolantFactoryMethodSmooth:return oc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Ke("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Ke("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Gx(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Ke("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===oc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,d=f-n,p=f+n;for(let g=0;g!==n;++g){let b=t[f+g];if(b!==t[d+g]||b!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[f+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=hc;var os=class extends kn{constructor(e,t,n){super(e,t,n)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=_o;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Lc=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};Lc.prototype.ValueTypeName="color";var kc=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};kc.prototype.ValueTypeName="number";var Dc=class extends ks{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)qt.slerpFlat(r,0,o,l-a,o,l,c);return r}},Zo=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Dc(this.times,this.values,this.getValueSize(),e)}};Zo.prototype.ValueTypeName="quaternion";Zo.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends kn{constructor(e,t,n){super(e,t,n)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=_o;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Uc=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};Uc.prototype.ValueTypeName="vector";var Nc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=l.length;f<d;f+=2){let p=l[f],g=l[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Od=new Nc,Fc=class{constructor(e){this.manager=e!==void 0?e:Od,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Fc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jo=class extends zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ui=class extends Jo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},T0=new Qe,Gf=new C,Vf=new C,k0=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Er,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Gf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gf),Vf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vf),t.updateMatrixWorld(),T0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(T0,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(T0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ko=class extends Co{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},D0=class extends k0{constructor(){super(new Ko(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ni=class extends Jo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new D0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Oc=class extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var tu="\\[\\]\\.:\\/",Vx=new RegExp("["+tu+"]","g"),nu="[^"+tu+"]",Hx="[^"+tu.replace("\\.","")+"]",Wx=/((?:WC+[\/:])*)/.source.replace("WC",nu),qx=/(WCOD+)?/.source.replace("WCOD",Hx),Xx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nu),$x=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nu),Yx=new RegExp("^"+Wx+qx+Xx+$x+"$"),Zx=["material","materials","bones","map"],U0=class{constructor(e,t,n){let s=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vx,"")}static parseTrackName(e){let t=Yx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Zx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=U0;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cv=new Float32Array(1);function iu(i,e,t,n){let s=Jx(n);switch(t){case q0:return i*e;case el:return i*e/s.components*s.byteLength;case tl:return i*e/s.components*s.byteLength;case nl:return i*e*2/s.components*s.byteLength;case il:return i*e*2/s.components*s.byteLength;case X0:return i*e*3/s.components*s.byteLength;case Sn:return i*e*4/s.components*s.byteLength;case sl:return i*e*4/s.components*s.byteLength;case ea:case ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case na:case ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ol:case cl:return Math.max(i,16)*Math.max(e,8)/4;case rl:case al:return Math.max(i,8)*Math.max(e,8)/2;case ll:case hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case pl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case gl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case bl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case _l:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case vl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Tl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case El:case Al:case Rl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Cl:case Il:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Pl:case Ll:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jx(i){switch(i){case ei:case G0:return{byteLength:1,components:1};case Lr:case V0:case Ns:return{byteLength:2,components:1};case jc:case Qc:return{byteLength:2,components:4};case ls:case Kc:case ti:return{byteLength:4,components:1};case H0:case W0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function ap(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function jx(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let u=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,u);else{f.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<f.length;p++){let g=f[d],b=f[p];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++d,f[d]=b)}f.length=d+1;for(let p=0,g=f.length;p<g;p++){let b=f[p];i.bufferSubData(l,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Qx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eg=`#ifdef USE_ALPHAHASH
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
#endif`,tg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ng=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ig=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rg=`#ifdef USE_AOMAP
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
#endif`,og=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ag=`#ifdef USE_BATCHING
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
#endif`,cg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ug=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fg=`#ifdef USE_IRIDESCENCE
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
#endif`,dg=`#ifdef USE_BUMPMAP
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
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_g=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Mg=`#define PI 3.141592653589793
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
} // validated`,Sg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wg=`vec3 transformedNormal = objectNormal;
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
#endif`,Tg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Eg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ig=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,kg=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Og=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zg=`#ifdef USE_GRADIENTMAP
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
}`,Gg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wg=`uniform bool receiveShadow;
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
#endif`,qg=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,Xg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jg=`PhysicalMaterial material;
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
#endif`,Kg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,jg=`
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
#endif`,Qg=`#if defined( RE_IndirectDiffuse )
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
#endif`,e1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,r1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,c1=`#if defined( USE_POINTS_UV )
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
#endif`,l1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,f1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,d1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p1=`#ifdef USE_MORPHTARGETS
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
#endif`,m1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,g1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,b1=`#ifndef FLAT_SHADED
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
#endif`,y1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,v1=`#ifdef USE_NORMALMAP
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
#endif`,M1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,R1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,C1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,D1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F1=`float getShadowMask() {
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
}`,O1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B1=`#ifdef USE_SKINNING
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
#endif`,z1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,G1=`#ifdef USE_SKINNING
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
#endif`,V1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,X1=`#ifdef USE_TRANSMISSION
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
#endif`,$1=`#ifdef USE_TRANSMISSION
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
#endif`,Y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,j1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q1=`uniform sampler2D t2D;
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
}`,eb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,nb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ib=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sb=`#include <common>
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
}`,rb=`#if DEPTH_PACKING == 3200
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
}`,ob=`#define DISTANCE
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
}`,ab=`#define DISTANCE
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
}`,cb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hb=`uniform float scale;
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
}`,ub=`uniform vec3 diffuse;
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
}`,fb=`#include <common>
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
}`,db=`uniform vec3 diffuse;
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
}`,pb=`#define LAMBERT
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
}`,mb=`#define LAMBERT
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
}`,xb=`#define MATCAP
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
}`,gb=`#define MATCAP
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
}`,bb=`#define NORMAL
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
}`,yb=`#define PHONG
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
}`,vb=`#define PHONG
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
}`,Mb=`#define STANDARD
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
}`,Sb=`#define STANDARD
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
}`,wb=`#define TOON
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
}`,Tb=`#define TOON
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
}`,Eb=`uniform float size;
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
}`,Ab=`uniform vec3 diffuse;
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
}`,Rb=`#include <common>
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
}`,Cb=`uniform vec3 color;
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
}`,Ib=`uniform float rotation;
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
}`,Pb=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:Qx,alphahash_pars_fragment:eg,alphamap_fragment:tg,alphamap_pars_fragment:ng,alphatest_fragment:ig,alphatest_pars_fragment:sg,aomap_fragment:rg,aomap_pars_fragment:og,batching_pars_vertex:ag,batching_vertex:cg,begin_vertex:lg,beginnormal_vertex:hg,bsdfs:ug,iridescence_fragment:fg,bumpmap_pars_fragment:dg,clipping_planes_fragment:pg,clipping_planes_pars_fragment:mg,clipping_planes_pars_vertex:xg,clipping_planes_vertex:gg,color_fragment:bg,color_pars_fragment:_g,color_pars_vertex:yg,color_vertex:vg,common:Mg,cube_uv_reflection_fragment:Sg,defaultnormal_vertex:wg,displacementmap_pars_vertex:Tg,displacementmap_vertex:Eg,emissivemap_fragment:Ag,emissivemap_pars_fragment:Rg,colorspace_fragment:Cg,colorspace_pars_fragment:Ig,envmap_fragment:Pg,envmap_common_pars_fragment:Lg,envmap_pars_fragment:kg,envmap_pars_vertex:Dg,envmap_physical_pars_fragment:qg,envmap_vertex:Ug,fog_vertex:Ng,fog_pars_vertex:Fg,fog_fragment:Og,fog_pars_fragment:Bg,gradientmap_pars_fragment:zg,lightmap_pars_fragment:Gg,lights_lambert_fragment:Vg,lights_lambert_pars_fragment:Hg,lights_pars_begin:Wg,lights_toon_fragment:Xg,lights_toon_pars_fragment:$g,lights_phong_fragment:Yg,lights_phong_pars_fragment:Zg,lights_physical_fragment:Jg,lights_physical_pars_fragment:Kg,lights_fragment_begin:jg,lights_fragment_maps:Qg,lights_fragment_end:e1,logdepthbuf_fragment:t1,logdepthbuf_pars_fragment:n1,logdepthbuf_pars_vertex:i1,logdepthbuf_vertex:s1,map_fragment:r1,map_pars_fragment:o1,map_particle_fragment:a1,map_particle_pars_fragment:c1,metalnessmap_fragment:l1,metalnessmap_pars_fragment:h1,morphinstance_vertex:u1,morphcolor_vertex:f1,morphnormal_vertex:d1,morphtarget_pars_vertex:p1,morphtarget_vertex:m1,normal_fragment_begin:x1,normal_fragment_maps:g1,normal_pars_fragment:b1,normal_pars_vertex:_1,normal_vertex:y1,normalmap_pars_fragment:v1,clearcoat_normal_fragment_begin:M1,clearcoat_normal_fragment_maps:S1,clearcoat_pars_fragment:w1,iridescence_pars_fragment:T1,opaque_fragment:E1,packing:A1,premultiplied_alpha_fragment:R1,project_vertex:C1,dithering_fragment:I1,dithering_pars_fragment:P1,roughnessmap_fragment:L1,roughnessmap_pars_fragment:k1,shadowmap_pars_fragment:D1,shadowmap_pars_vertex:U1,shadowmap_vertex:N1,shadowmask_pars_fragment:F1,skinbase_vertex:O1,skinning_pars_vertex:B1,skinning_vertex:z1,skinnormal_vertex:G1,specularmap_fragment:V1,specularmap_pars_fragment:H1,tonemapping_fragment:W1,tonemapping_pars_fragment:q1,transmission_fragment:X1,transmission_pars_fragment:$1,uv_pars_fragment:Y1,uv_pars_vertex:Z1,uv_vertex:J1,worldpos_vertex:K1,background_vert:j1,background_frag:Q1,backgroundCube_vert:eb,backgroundCube_frag:tb,cube_vert:nb,cube_frag:ib,depth_vert:sb,depth_frag:rb,distanceRGBA_vert:ob,distanceRGBA_frag:ab,equirect_vert:cb,equirect_frag:lb,linedashed_vert:hb,linedashed_frag:ub,meshbasic_vert:fb,meshbasic_frag:db,meshlambert_vert:pb,meshlambert_frag:mb,meshmatcap_vert:xb,meshmatcap_frag:gb,meshnormal_vert:bb,meshnormal_frag:_b,meshphong_vert:yb,meshphong_frag:vb,meshphysical_vert:Mb,meshphysical_frag:Sb,meshtoon_vert:wb,meshtoon_frag:Tb,points_vert:Eb,points_frag:Ab,shadow_vert:Rb,shadow_frag:Cb,sprite_vert:Ib,sprite_frag:Pb},fe={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},gi={basic:{uniforms:ln([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:ln([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new ge(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:ln([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:ln([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:ln([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new ge(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:ln([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:ln([fe.points,fe.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:ln([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:ln([fe.common,fe.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:ln([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:ln([fe.sprite,fe.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:ln([fe.common,fe.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:ln([fe.lights,fe.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};gi.physical={uniforms:ln([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var kl={r:0,b:0,g:0},Os=new Bt,Lb=new Qe;function kb(i,e,t,n,s,r,o){let a=new ge(0),c=r===!0?0:1,l,u,f=null,d=0,p=null;function g(_){let S=_.isScene===!0?_.background:null;return S&&S.isTexture&&(S=(_.backgroundBlurriness>0?t:e).get(S)),S}function b(_){let S=!1,I=g(_);I===null?m(a,c):I&&I.isColor&&(m(I,1),S=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,S){let I=g(S);I&&(I.isCubeTexture||I.mapping===jo)?(u===void 0&&(u=new Ge(new di(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:Fs(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,P,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Os.copy(S.backgroundRotation),Os.x*=-1,Os.y*=-1,Os.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),u.material.uniforms.envMap.value=I,u.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Lb.makeRotationFromEuler(Os)),u.material.toneMapped=ct.getTransfer(I.colorSpace)!==ut,(f!==I||d!==I.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,f=I,d=I.version,p=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):I&&I.isTexture&&(l===void 0&&(l=new Ge(new Ln(2,2),new Hn({name:"BackgroundMaterial",uniforms:Fs(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=I,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ct.getTransfer(I.colorSpace)!==ut,I.matrixAutoUpdate===!0&&I.updateMatrix(),l.material.uniforms.uvTransform.value.copy(I.matrix),(f!==I||d!==I.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,f=I,d=I.version,p=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,S){_.getRGB(kl,Q0(i)),n.buffers.color.setClear(kl.r,kl.g,kl.b,S,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,S=1){a.set(_),c=S,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,m(a,c)},render:b,addToRenderList:x,dispose:y}}function Db(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(M,D,O,V,W){let Z=!1,X=f(V,O,D);r!==X&&(r=X,l(r.object)),Z=p(M,V,O,W),Z&&g(M,V,O,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,S(M,D,O,V),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function f(M,D,O){let V=O.wireframe===!0,W=n[M.id];W===void 0&&(W={},n[M.id]=W);let Z=W[D.id];Z===void 0&&(Z={},W[D.id]=Z);let X=Z[V];return X===void 0&&(X=d(c()),Z[V]=X),X}function d(M){let D=[],O=[],V=[];for(let W=0;W<t;W++)D[W]=0,O[W]=0,V[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:V,object:M,attributes:{},index:null}}function p(M,D,O,V){let W=r.attributes,Z=D.attributes,X=0,ae=O.getAttributes();for(let q in ae)if(ae[q].location>=0){let he=W[q],Ie=Z[q];if(Ie===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(Ie=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(Ie=M.instanceColor)),he===void 0||he.attribute!==Ie||Ie&&he.data!==Ie.data)return!0;X++}return r.attributesNum!==X||r.index!==V}function g(M,D,O,V){let W={},Z=D.attributes,X=0,ae=O.getAttributes();for(let q in ae)if(ae[q].location>=0){let he=Z[q];he===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(he=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(he=M.instanceColor));let Ie={};Ie.attribute=he,he&&he.data&&(Ie.data=he.data),W[q]=Ie,X++}r.attributes=W,r.attributesNum=X,r.index=V}function b(){let M=r.newAttributes;for(let D=0,O=M.length;D<O;D++)M[D]=0}function x(M){m(M,0)}function m(M,D){let O=r.newAttributes,V=r.enabledAttributes,W=r.attributeDivisors;O[M]=1,V[M]===0&&(i.enableVertexAttribArray(M),V[M]=1),W[M]!==D&&(i.vertexAttribDivisor(M,D),W[M]=D)}function y(){let M=r.newAttributes,D=r.enabledAttributes;for(let O=0,V=D.length;O<V;O++)D[O]!==M[O]&&(i.disableVertexAttribArray(O),D[O]=0)}function _(M,D,O,V,W,Z,X){X===!0?i.vertexAttribIPointer(M,D,O,W,Z):i.vertexAttribPointer(M,D,O,V,W,Z)}function S(M,D,O,V){b();let W=V.attributes,Z=O.getAttributes(),X=D.defaultAttributeValues;for(let ae in Z){let q=Z[ae];if(q.location>=0){let oe=W[ae];if(oe===void 0&&(ae==="instanceMatrix"&&M.instanceMatrix&&(oe=M.instanceMatrix),ae==="instanceColor"&&M.instanceColor&&(oe=M.instanceColor)),oe!==void 0){let he=oe.normalized,Ie=oe.itemSize,at=e.get(oe);if(at===void 0)continue;let ft=at.buffer,xt=at.type,gt=at.bytesPerElement,J=xt===i.INT||xt===i.UNSIGNED_INT||oe.gpuType===Kc;if(oe.isInterleavedBufferAttribute){let ee=oe.data,_e=ee.stride,qe=oe.offset;if(ee.isInstancedInterleavedBuffer){for(let Ae=0;Ae<q.locationSize;Ae++)m(q.location+Ae,ee.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Ae=0;Ae<q.locationSize;Ae++)x(q.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let Ae=0;Ae<q.locationSize;Ae++)_(q.location+Ae,Ie/q.locationSize,xt,he,_e*gt,(qe+Ie/q.locationSize*Ae)*gt,J)}else{if(oe.isInstancedBufferAttribute){for(let ee=0;ee<q.locationSize;ee++)m(q.location+ee,oe.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let ee=0;ee<q.locationSize;ee++)x(q.location+ee);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let ee=0;ee<q.locationSize;ee++)_(q.location+ee,Ie/q.locationSize,xt,he,Ie*gt,Ie/q.locationSize*ee*gt,J)}}else if(X!==void 0){let he=X[ae];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(q.location,he);break;case 3:i.vertexAttrib3fv(q.location,he);break;case 4:i.vertexAttrib4fv(q.location,he);break;default:i.vertexAttrib1fv(q.location,he)}}}}y()}function I(){U();for(let M in n){let D=n[M];for(let O in D){let V=D[O];for(let W in V)u(V[W].object),delete V[W];delete D[O]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let D=n[M.id];for(let O in D){let V=D[O];for(let W in V)u(V[W].object),delete V[W];delete D[O]}delete n[M.id]}function P(M){for(let D in n){let O=n[D];if(O[M.id]===void 0)continue;let V=O[M.id];for(let W in V)u(V[W].object),delete V[W];delete O[M.id]}}function U(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:T,dispose:I,releaseStatesOfGeometry:E,releaseStatesOfProgram:P,initAttributes:b,enableAttribute:x,disableUnusedAttributes:y}}function Ub(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,f){f!==0&&(i.drawArraysInstanced(n,l,u,f),t.update(u,n,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let p=0;for(let g=0;g<f;g++)p+=u[g];t.update(p,n,1)}function c(l,u,f,d){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,f);let g=0;for(let b=0;b<f;b++)g+=u[b]*d[b];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Nb(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Sn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let U=P===Ns&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==ei&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==ti&&!U)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Ue("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:S,vertexTextures:I,maxSamples:E}}function Fb(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ci,a=new Xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,p){let g=f.clippingPlanes,b=f.clipIntersection,x=f.clipShadows,m=i.get(f);if(!s||g===null||g.length===0||r&&!x)r?u(null):l();else{let y=r?0:n,_=y*4,S=m.clippingState||null;c.value=S,S=u(g,d,_,p);for(let I=0;I!==_;++I)S[I]=t[I];m.clippingState=S,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,d,p,g){let b=f!==null?f.length:0,x=null;if(b!==0){if(x=c.value,g!==!0||x===null){let m=p+b*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(x===null||x.length<m)&&(x=new Float32Array(m));for(let _=0,S=p;_!==b;++_,S+=4)o.copy(f[_]).applyMatrix4(y,a),o.normal.toArray(x,S),x[S+3]=o.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,x}}function Ob(i){let e=new WeakMap;function t(o,a){return a===Yc?o.mapping=Ds:a===Zc&&(o.mapping=Us),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Yc||a===Zc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new xc(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var hs=4,Bd=[.125,.215,.35,.446,.526,.582],zs=20,Bb=512,sa=new Ko,zd=new ge,su=null,ru=0,ou=0,au=!1,zb=new C,Ul=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=zb}=r;su=this._renderer.getRenderTarget(),ru=this._renderer.getActiveCubeFace(),ou=this._renderer.getActiveMipmapLevel(),au=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(su,ru,ou),this._renderer.xr.enabled=au,e.scissorTest=!1,Ur(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ds||e.mapping===Us?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),su=this._renderer.getRenderTarget(),ru=this._renderer.getActiveCubeFace(),ou=this._renderer.getActiveMipmapLevel(),au=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:Ns,format:Sn,colorSpace:Es,depthBuffer:!1},s=Gd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gd(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Gb(r)),this._blurMaterial=Hb(r,e,t)}return s}_compileMaterial(e){let t=new Ge(new Mt,e);this._renderer.compile(t,sa)}_sceneToCubeUV(e,t,n,s,r){let c=new Ft(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,p=f.toneMapping;f.getClearColor(zd),f.toneMapping=Oi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ge(new di,new Tt({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1})));let b=this._backgroundBox,x=b.material,m=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,m=!0):(x.color.copy(zd),m=!0);for(let _=0;_<6;_++){let S=_%3;S===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[_],r.y,r.z)):S===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[_]));let I=this._cubeSize;Ur(s,S*I,_>2?I:0,I,I),f.setRenderTarget(s),m&&f.render(b,c),f.render(e,c)}f.toneMapping=p,f.autoClear=d,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ds||e.mapping===Us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Ur(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,sa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget;if(this._ggxMaterial===null){let y=3*Math.max(this._cubeSize,16),_=4*this._cubeSize;this._ggxMaterial=Vb(this._lodMax,y,_)}let o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let c=o.uniforms,l=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),f=Math.sqrt(l*l-u*u),d=.05+l*.95,p=f*d,{_lodMax:g}=this,b=this._sizeLods[n],x=3*b*(n>g-hs?n-g+hs:0),m=4*(this._cubeSize-b);c.envMap.value=e.texture,c.roughness.value=p,c.mipInt.value=g-t,Ur(r,x,m,3*b,2*b),s.setRenderTarget(r),s.render(a,sa),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=g-n,Ur(e,x,m,3*b,2*b),s.setRenderTarget(e),s.render(a,sa)}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&Ke("blur direction must be either latitudinal or longitudinal!");let u=3,f=this._lodMeshes[s];f.material=l;let d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*zs-1),b=r/g,x=isFinite(r)?1+Math.floor(u*b):zs;x>zs&&Ue(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${zs}`);let m=[],y=0;for(let P=0;P<zs;++P){let U=P/b,T=Math.exp(-U*U/2);m.push(T),P===0?y+=T:P<x&&(y+=2*T)}for(let P=0;P<m.length;P++)m[P]=m[P]/y;d.envMap.value=e.texture,d.samples.value=x,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;let S=this._sizeLods[s],I=3*S*(s>_-hs?s-_+hs:0),E=4*(this._cubeSize-S);Ur(t,I,E,3*S,2*S),c.setRenderTarget(t),c.render(f,sa)}};function Gb(i){let e=[],t=[],n=[],s=i,r=i-hs+1+Bd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-hs?c=Bd[o-i+hs-1]:o===0&&(c=0),t.push(c);let l=1/(a-2),u=-l,f=1+l,d=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,g=6,b=3,x=2,m=1,y=new Float32Array(b*g*p),_=new Float32Array(x*g*p),S=new Float32Array(m*g*p);for(let E=0;E<p;E++){let P=E%3*2/3-1,U=E>2?0:-1,T=[P,U,0,P+2/3,U,0,P+2/3,U+1,0,P,U,0,P+2/3,U+1,0,P,U+1,0];y.set(T,b*g*E),_.set(d,x*g*E);let M=[E,E,E,E,E,E];S.set(M,m*g*E)}let I=new Mt;I.setAttribute("position",new Ot(y,b)),I.setAttribute("uv",new Ot(_,x)),I.setAttribute("faceIndex",new Ot(S,m)),n.push(new Ge(I,null)),s>hs&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Gd(i,e,t){let n=new ui(i,e,t);return n.texture.mapping=jo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ur(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Vb(i,e,t){return new Hn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Bb,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Fl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Hb(i,e,t){let n=new Float32Array(zs),s=new C(0,1,0);return new Hn({name:"SphericalGaussianBlur",defines:{n:zs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Fl(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Vd(){return new Hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fl(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Hd(){return new Hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Fl(){return`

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
	`}function Wb(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Yc||c===Zc,u=c===Ds||c===Us;if(l||u){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Ul(i)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return l&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new Ul(i)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function qb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Mr("WebGLRenderer: "+n+" extension not supported."),s}}}function Xb(i,e,t,n){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(f){let d=f.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER)}function l(f){let d=[],p=f.index,g=f.attributes.position,b=0;if(p!==null){let y=p.array;b=p.version;for(let _=0,S=y.length;_<S;_+=3){let I=y[_+0],E=y[_+1],P=y[_+2];d.push(I,E,E,P,P,I)}}else if(g!==void 0){let y=g.array;b=g.version;for(let _=0,S=y.length/3-1;_<S;_+=3){let I=_+0,E=_+1,P=_+2;d.push(I,E,E,P,P,I)}}else return;let x=new(K0(d)?Ro:Ao)(d,1);x.version=b;let m=r.get(f);m&&e.remove(m),r.set(f,x)}function u(f){let d=r.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function $b(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*o),t.update(p,n,1)}function l(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*o,g),t.update(p,n,g))}function u(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let x=0;for(let m=0;m<g;m++)x+=p[m];t.update(x,n,1)}function f(d,p,g,b){if(g===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<d.length;m++)l(d[m]/o,p[m],b[m]);else{x.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,b,0,g);let m=0;for(let y=0;y<g;y++)m+=p[y]*b[y];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Yb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ke("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Zb(i,e,t){let n=new WeakMap,s=new Lt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==f){let T=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;p===!0&&(_=1),g===!0&&(_=2),b===!0&&(_=3);let S=a.attributes.position.count*_,I=1;S>e.maxTextureSize&&(I=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let E=new Float32Array(S*I*4*f),P=new wo(E,S,I,f);P.type=ti,P.needsUpdate=!0;let U=_*4;for(let M=0;M<f;M++){let D=x[M],O=m[M],V=y[M],W=S*I*4*M;for(let Z=0;Z<D.count;Z++){let X=Z*U;p===!0&&(s.fromBufferAttribute(D,Z),E[W+X+0]=s.x,E[W+X+1]=s.y,E[W+X+2]=s.z,E[W+X+3]=0),g===!0&&(s.fromBufferAttribute(O,Z),E[W+X+4]=s.x,E[W+X+5]=s.y,E[W+X+6]=s.z,E[W+X+7]=0),b===!0&&(s.fromBufferAttribute(V,Z),E[W+X+8]=s.x,E[W+X+9]=s.y,E[W+X+10]=s.z,E[W+X+11]=V.itemSize===4?s.w:1)}}d={count:f,texture:P,size:new ue(S,I)},n.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let b=0;b<l.length;b++)p+=l[b];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Jb(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,f=e.get(c,u);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var cp=new gn,Wd=new Do(1,1),lp=new wo,hp=new pc,up=new Io,qd=[],Xd=[],$d=new Float32Array(16),Yd=new Float32Array(9),Zd=new Float32Array(4);function Fr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=qd[s];if(r===void 0&&(r=new Float32Array(s),qd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ol(i,e){let t=Xd[e];t===void 0&&(t=new Int32Array(e),Xd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Kb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function jb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2fv(this.addr,e),Zt(t,e)}}function Qb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;i.uniform3fv(this.addr,e),Zt(t,e)}}function e_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4fv(this.addr,e),Zt(t,e)}}function t_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;Zd.set(n),i.uniformMatrix2fv(this.addr,!1,Zd),Zt(t,n)}}function n_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;Yd.set(n),i.uniformMatrix3fv(this.addr,!1,Yd),Zt(t,n)}}function i_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;$d.set(n),i.uniformMatrix4fv(this.addr,!1,$d),Zt(t,n)}}function s_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function r_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2iv(this.addr,e),Zt(t,e)}}function o_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3iv(this.addr,e),Zt(t,e)}}function a_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4iv(this.addr,e),Zt(t,e)}}function c_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function l_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2uiv(this.addr,e),Zt(t,e)}}function h_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3uiv(this.addr,e),Zt(t,e)}}function u_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4uiv(this.addr,e),Zt(t,e)}}function f_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Wd.compareFunction=Y0,r=Wd):r=cp,t.setTexture2D(e||r,s)}function d_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||hp,s)}function p_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||up,s)}function m_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||lp,s)}function x_(i){switch(i){case 5126:return Kb;case 35664:return jb;case 35665:return Qb;case 35666:return e_;case 35674:return t_;case 35675:return n_;case 35676:return i_;case 5124:case 35670:return s_;case 35667:case 35671:return r_;case 35668:case 35672:return o_;case 35669:case 35673:return a_;case 5125:return c_;case 36294:return l_;case 36295:return h_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return f_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}function g_(i,e){i.uniform1fv(this.addr,e)}function b_(i,e){let t=Fr(e,this.size,2);i.uniform2fv(this.addr,t)}function __(i,e){let t=Fr(e,this.size,3);i.uniform3fv(this.addr,t)}function y_(i,e){let t=Fr(e,this.size,4);i.uniform4fv(this.addr,t)}function v_(i,e){let t=Fr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function M_(i,e){let t=Fr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function S_(i,e){let t=Fr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function w_(i,e){i.uniform1iv(this.addr,e)}function T_(i,e){i.uniform2iv(this.addr,e)}function E_(i,e){i.uniform3iv(this.addr,e)}function A_(i,e){i.uniform4iv(this.addr,e)}function R_(i,e){i.uniform1uiv(this.addr,e)}function C_(i,e){i.uniform2uiv(this.addr,e)}function I_(i,e){i.uniform3uiv(this.addr,e)}function P_(i,e){i.uniform4uiv(this.addr,e)}function L_(i,e,t){let n=this.cache,s=e.length,r=Ol(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||cp,r[o])}function k_(i,e,t){let n=this.cache,s=e.length,r=Ol(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||hp,r[o])}function D_(i,e,t){let n=this.cache,s=e.length,r=Ol(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||up,r[o])}function U_(i,e,t){let n=this.cache,s=e.length,r=Ol(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||lp,r[o])}function N_(i){switch(i){case 5126:return g_;case 35664:return b_;case 35665:return __;case 35666:return y_;case 35674:return v_;case 35675:return M_;case 35676:return S_;case 5124:case 35670:return w_;case 35667:case 35671:return T_;case 35668:case 35672:return E_;case 35669:case 35673:return A_;case 5125:return R_;case 36294:return C_;case 36295:return I_;case 36296:return P_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return k_;case 35680:case 36300:case 36308:case 36293:return D_;case 36289:case 36303:case 36311:case 36292:return U_}}var lu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=x_(t.type)}},hu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=N_(t.type)}},uu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},cu=/(\w+)(\])?(\[|\.)?/g;function Jd(i,e){i.seq.push(e),i.map[e.id]=e}function F_(i,e,t){let n=i.name,s=n.length;for(cu.lastIndex=0;;){let r=cu.exec(n),o=cu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Jd(t,l===void 0?new lu(a,i,e):new hu(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new uu(a),Jd(t,f)),t=f}}}var Nr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);F_(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Kd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var O_=37297,B_=0;function z_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var jd=new Xe;function G_(i){ct._getMatrix(jd,ct.workingColorSpace,i);let e=`mat3( ${jd.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case yo:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Qd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+z_(i.getShaderSource(e),a)}else return r}function V_(i,e){let t=G_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function H_(i,e){let t;switch(e){case ud:t="Linear";break;case fd:t="Reinhard";break;case dd:t="Cineon";break;case pd:t="ACESFilmic";break;case xd:t="AgX";break;case gd:t="Neutral";break;case md:t="Custom";break;default:Ue("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Dl=new C;function W_(){ct.getLuminanceCoefficients(Dl);let i=Dl.x.toFixed(4),e=Dl.y.toFixed(4),t=Dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function X_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ra(i){return i!==""}function ep(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function tp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Y_=/^[ \t]*#include +<([\w\d./]+)>/gm;function fu(i){return i.replace(Y_,J_)}var Z_=new Map;function J_(i,e){let t=Ze[e];if(t===void 0){let n=Z_.get(e);if(n!==void 0)t=Ze[n],Ue('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return fu(t)}var K_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function np(i){return i.replace(K_,j_)}function j_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ip(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Q_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===F0?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Bc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===mi&&(e="SHADOWMAP_TYPE_VSM"),e}function ey(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ds:case Us:e="ENVMAP_TYPE_CUBE";break;case jo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ty(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Us&&(e="ENVMAP_MODE_REFRACTION"),e}function ny(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case $c:e="ENVMAP_BLENDING_MULTIPLY";break;case ld:e="ENVMAP_BLENDING_MIX";break;case hd:e="ENVMAP_BLENDING_ADD";break}return e}function iy(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function sy(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Q_(t),l=ey(t),u=ty(t),f=ny(t),d=iy(t),p=q_(t),g=X_(r),b=s.createProgram(),x,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ra).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ra).join(`
`),m.length>0&&(m+=`
`)):(x=[ip(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),m=[ip(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oi?"#define TONE_MAPPING":"",t.toneMapping!==Oi?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Oi?H_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,V_("linearToOutputTexel",t.outputColorSpace),W_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ra).join(`
`)),o=fu(o),o=ep(o,t),o=tp(o,t),a=fu(a),a=ep(a,t),a=tp(a,t),o=np(o),a=np(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,x=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===J0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===J0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=y+x+o,S=y+m+a,I=Kd(s,s.VERTEX_SHADER,_),E=Kd(s,s.FRAGMENT_SHADER,S);s.attachShader(b,I),s.attachShader(b,E),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function P(D){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(b)||"",V=s.getShaderInfoLog(I)||"",W=s.getShaderInfoLog(E)||"",Z=O.trim(),X=V.trim(),ae=W.trim(),q=!0,oe=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,I,E);else{let he=Qd(s,I,"vertex"),Ie=Qd(s,E,"fragment");Ke("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Z+`
`+he+`
`+Ie)}else Z!==""?Ue("WebGLProgram: Program Info Log:",Z):(X===""||ae==="")&&(oe=!1);oe&&(D.diagnostics={runnable:q,programLog:Z,vertexShader:{log:X,prefix:x},fragmentShader:{log:ae,prefix:m}})}s.deleteShader(I),s.deleteShader(E),U=new Nr(s,b),T=$_(s,b)}let U;this.getUniforms=function(){return U===void 0&&P(this),U};let T;this.getAttributes=function(){return T===void 0&&P(this),T};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(b,O_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=B_++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=I,this.fragmentShader=E,this}var ry=0,du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new pu(e),t.set(e,n)),n}},pu=class{constructor(e){this.id=ry++,this.code=e,this.usedTimes=0}};function oy(i,e,t,n,s,r,o){let a=new Eo,c=new du,l=new Set,u=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(T){return l.add(T),T===0?"uv":`uv${T}`}function x(T,M,D,O,V){let W=O.fog,Z=V.geometry,X=T.isMeshStandardMaterial?O.environment:null,ae=(T.isMeshStandardMaterial?t:e).get(T.envMap||X),q=ae&&ae.mapping===jo?ae.image.height:null,oe=g[T.type];T.precision!==null&&(p=s.getMaxPrecision(T.precision),p!==T.precision&&Ue("WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));let he=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ie=he!==void 0?he.length:0,at=0;Z.morphAttributes.position!==void 0&&(at=1),Z.morphAttributes.normal!==void 0&&(at=2),Z.morphAttributes.color!==void 0&&(at=3);let ft,xt,gt,J;if(oe){let dt=gi[oe];ft=dt.vertexShader,xt=dt.fragmentShader}else ft=T.vertexShader,xt=T.fragmentShader,c.update(T),gt=c.getVertexShaderID(T),J=c.getFragmentShaderID(T);let ee=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),qe=V.isInstancedMesh===!0,Ae=V.isBatchedMesh===!0,it=!!T.map,sn=!!T.matcap,et=!!ae,wt=!!T.aoMap,L=!!T.lightMap,st=!!T.bumpMap,rt=!!T.normalMap,bt=!!T.displacementMap,we=!!T.emissiveMap,Rt=!!T.metalnessMap,Ce=!!T.roughnessMap,We=T.anisotropy>0,R=T.clearcoat>0,v=T.dispersion>0,B=T.iridescence>0,Y=T.sheen>0,Q=T.transmission>0,H=We&&!!T.anisotropyMap,Ee=R&&!!T.clearcoatMap,de=R&&!!T.clearcoatNormalMap,Pe=R&&!!T.clearcoatRoughnessMap,Te=B&&!!T.iridescenceMap,te=B&&!!T.iridescenceThicknessMap,re=Y&&!!T.sheenColorMap,Ne=Y&&!!T.sheenRoughnessMap,ke=!!T.specularMap,xe=!!T.specularColorMap,ze=!!T.specularIntensityMap,k=Q&&!!T.transmissionMap,pe=Q&&!!T.thicknessMap,ce=!!T.gradientMap,le=!!T.alphaMap,ne=T.alphaTest>0,j=!!T.alphaHash,Me=!!T.extensions,Ve=Oi;T.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Ve=i.toneMapping);let yt={shaderID:oe,shaderType:T.type,shaderName:T.name,vertexShader:ft,fragmentShader:xt,defines:T.defines,customVertexShaderID:gt,customFragmentShaderID:J,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:Ae,batchingColor:Ae&&V._colorsTexture!==null,instancing:qe,instancingColor:qe&&V.instanceColor!==null,instancingMorph:qe&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Es,alphaToCoverage:!!T.alphaToCoverage,map:it,matcap:sn,envMap:et,envMapMode:et&&ae.mapping,envMapCubeUVHeight:q,aoMap:wt,lightMap:L,bumpMap:st,normalMap:rt,displacementMap:d&&bt,emissiveMap:we,normalMapObjectSpace:rt&&T.normalMapType===vd,normalMapTangentSpace:rt&&T.normalMapType===$0,metalnessMap:Rt,roughnessMap:Ce,anisotropy:We,anisotropyMap:H,clearcoat:R,clearcoatMap:Ee,clearcoatNormalMap:de,clearcoatRoughnessMap:Pe,dispersion:v,iridescence:B,iridescenceMap:Te,iridescenceThicknessMap:te,sheen:Y,sheenColorMap:re,sheenRoughnessMap:Ne,specularMap:ke,specularColorMap:xe,specularIntensityMap:ze,transmission:Q,transmissionMap:k,thicknessMap:pe,gradientMap:ce,opaque:T.transparent===!1&&T.blending===ws&&T.alphaToCoverage===!1,alphaMap:le,alphaTest:ne,alphaHash:j,combine:T.combine,mapUv:it&&b(T.map.channel),aoMapUv:wt&&b(T.aoMap.channel),lightMapUv:L&&b(T.lightMap.channel),bumpMapUv:st&&b(T.bumpMap.channel),normalMapUv:rt&&b(T.normalMap.channel),displacementMapUv:bt&&b(T.displacementMap.channel),emissiveMapUv:we&&b(T.emissiveMap.channel),metalnessMapUv:Rt&&b(T.metalnessMap.channel),roughnessMapUv:Ce&&b(T.roughnessMap.channel),anisotropyMapUv:H&&b(T.anisotropyMap.channel),clearcoatMapUv:Ee&&b(T.clearcoatMap.channel),clearcoatNormalMapUv:de&&b(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&b(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&b(T.iridescenceMap.channel),iridescenceThicknessMapUv:te&&b(T.iridescenceThicknessMap.channel),sheenColorMapUv:re&&b(T.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&b(T.sheenRoughnessMap.channel),specularMapUv:ke&&b(T.specularMap.channel),specularColorMapUv:xe&&b(T.specularColorMap.channel),specularIntensityMapUv:ze&&b(T.specularIntensityMap.channel),transmissionMapUv:k&&b(T.transmissionMap.channel),thicknessMapUv:pe&&b(T.thicknessMap.channel),alphaMapUv:le&&b(T.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(rt||We),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!Z.attributes.uv&&(it||le),fog:!!W,useFog:T.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_e,skinning:V.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Ie,morphTextureStride:at,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ve,decodeVideoTexture:it&&T.map.isVideoTexture===!0&&ct.getTransfer(T.map.colorSpace)===ut,decodeVideoTextureEmissive:we&&T.emissiveMap.isVideoTexture===!0&&ct.getTransfer(T.emissiveMap.colorSpace)===ut,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Qt,flipSided:T.side===bn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Me&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&T.extensions.multiDraw===!0||Ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return yt.vertexUv1s=l.has(1),yt.vertexUv2s=l.has(2),yt.vertexUv3s=l.has(3),l.clear(),yt}function m(T){let M=[];if(T.shaderID?M.push(T.shaderID):(M.push(T.customVertexShaderID),M.push(T.customFragmentShaderID)),T.defines!==void 0)for(let D in T.defines)M.push(D),M.push(T.defines[D]);return T.isRawShaderMaterial===!1&&(y(M,T),_(M,T),M.push(i.outputColorSpace)),M.push(T.customProgramCacheKey),M.join()}function y(T,M){T.push(M.precision),T.push(M.outputColorSpace),T.push(M.envMapMode),T.push(M.envMapCubeUVHeight),T.push(M.mapUv),T.push(M.alphaMapUv),T.push(M.lightMapUv),T.push(M.aoMapUv),T.push(M.bumpMapUv),T.push(M.normalMapUv),T.push(M.displacementMapUv),T.push(M.emissiveMapUv),T.push(M.metalnessMapUv),T.push(M.roughnessMapUv),T.push(M.anisotropyMapUv),T.push(M.clearcoatMapUv),T.push(M.clearcoatNormalMapUv),T.push(M.clearcoatRoughnessMapUv),T.push(M.iridescenceMapUv),T.push(M.iridescenceThicknessMapUv),T.push(M.sheenColorMapUv),T.push(M.sheenRoughnessMapUv),T.push(M.specularMapUv),T.push(M.specularColorMapUv),T.push(M.specularIntensityMapUv),T.push(M.transmissionMapUv),T.push(M.thicknessMapUv),T.push(M.combine),T.push(M.fogExp2),T.push(M.sizeAttenuation),T.push(M.morphTargetsCount),T.push(M.morphAttributeCount),T.push(M.numDirLights),T.push(M.numPointLights),T.push(M.numSpotLights),T.push(M.numSpotLightMaps),T.push(M.numHemiLights),T.push(M.numRectAreaLights),T.push(M.numDirLightShadows),T.push(M.numPointLightShadows),T.push(M.numSpotLightShadows),T.push(M.numSpotLightShadowsWithMaps),T.push(M.numLightProbes),T.push(M.shadowMapType),T.push(M.toneMapping),T.push(M.numClippingPlanes),T.push(M.numClipIntersection),T.push(M.depthPacking)}function _(T,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),T.push(a.mask)}function S(T){let M=g[T.type],D;if(M){let O=gi[M];D=Ld.clone(O.uniforms)}else D=T.uniforms;return D}function I(T,M){let D;for(let O=0,V=u.length;O<V;O++){let W=u[O];if(W.cacheKey===M){D=W,++D.usedTimes;break}}return D===void 0&&(D=new sy(i,M,T,r),u.push(D)),D}function E(T){if(--T.usedTimes===0){let M=u.indexOf(T);u[M]=u[u.length-1],u.pop(),T.destroy()}}function P(T){c.remove(T)}function U(){c.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:S,acquireProgram:I,releaseProgram:E,releaseShaderCache:P,programs:u,dispose:U}}function ay(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function cy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function sp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function rp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f,d,p,g,b,x){let m=i[e];return m===void 0?(m={id:f.id,object:f,geometry:d,material:p,groupOrder:g,renderOrder:f.renderOrder,z:b,group:x},i[e]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=p,m.groupOrder=g,m.renderOrder=f.renderOrder,m.z=b,m.group=x),e++,m}function a(f,d,p,g,b,x){let m=o(f,d,p,g,b,x);p.transmission>0?n.push(m):p.transparent===!0?s.push(m):t.push(m)}function c(f,d,p,g,b,x){let m=o(f,d,p,g,b,x);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):t.unshift(m)}function l(f,d){t.length>1&&t.sort(f||cy),n.length>1&&n.sort(d||sp),s.length>1&&s.sort(d||sp)}function u(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function ly(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new rp,i.set(n,[o])):s>=r.length?(o=new rp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function hy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new ge};break;case"SpotLight":t={position:new C,direction:new C,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":t={color:new ge,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function uy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var fy=0;function dy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function py(i){let e=new hy,t=uy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);let s=new C,r=new Qe,o=new Qe;function a(l){let u=0,f=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let p=0,g=0,b=0,x=0,m=0,y=0,_=0,S=0,I=0,E=0,P=0;l.sort(dy);for(let T=0,M=l.length;T<M;T++){let D=l[T],O=D.color,V=D.intensity,W=D.distance,Z=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=O.r*V,f+=O.g*V,d+=O.b*V;else if(D.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(D.sh.coefficients[X],V);P++}else if(D.isDirectionalLight){let X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ae=D.shadow,q=t.get(D);q.shadowIntensity=ae.intensity,q.shadowBias=ae.bias,q.shadowNormalBias=ae.normalBias,q.shadowRadius=ae.radius,q.shadowMapSize=ae.mapSize,n.directionalShadow[p]=q,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=D.shadow.matrix,y++}n.directional[p]=X,p++}else if(D.isSpotLight){let X=e.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(O).multiplyScalar(V),X.distance=W,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,n.spot[b]=X;let ae=D.shadow;if(D.map&&(n.spotLightMap[I]=D.map,I++,ae.updateMatrices(D),D.castShadow&&E++),n.spotLightMatrix[b]=ae.matrix,D.castShadow){let q=t.get(D);q.shadowIntensity=ae.intensity,q.shadowBias=ae.bias,q.shadowNormalBias=ae.normalBias,q.shadowRadius=ae.radius,q.shadowMapSize=ae.mapSize,n.spotShadow[b]=q,n.spotShadowMap[b]=Z,S++}b++}else if(D.isRectAreaLight){let X=e.get(D);X.color.copy(O).multiplyScalar(V),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),n.rectArea[x]=X,x++}else if(D.isPointLight){let X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){let ae=D.shadow,q=t.get(D);q.shadowIntensity=ae.intensity,q.shadowBias=ae.bias,q.shadowNormalBias=ae.normalBias,q.shadowRadius=ae.radius,q.shadowMapSize=ae.mapSize,q.shadowCameraNear=ae.camera.near,q.shadowCameraFar=ae.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=D.shadow.matrix,_++}n.point[g]=X,g++}else if(D.isHemisphereLight){let X=e.get(D);X.skyColor.copy(D.color).multiplyScalar(V),X.groundColor.copy(D.groundColor).multiplyScalar(V),n.hemi[m]=X,m++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let U=n.hash;(U.directionalLength!==p||U.pointLength!==g||U.spotLength!==b||U.rectAreaLength!==x||U.hemiLength!==m||U.numDirectionalShadows!==y||U.numPointShadows!==_||U.numSpotShadows!==S||U.numSpotMaps!==I||U.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=b,n.rectArea.length=x,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=S+I-E,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=P,U.directionalLength=p,U.pointLength=g,U.spotLength=b,U.rectAreaLength=x,U.hemiLength=m,U.numDirectionalShadows=y,U.numPointShadows=_,U.numSpotShadows=S,U.numSpotMaps=I,U.numLightProbes=P,n.version=fy++)}function c(l,u){let f=0,d=0,p=0,g=0,b=0,x=u.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){let _=l[m];if(_.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),f++}else if(_.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(x),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),p++}else if(_.isRectAreaLight){let S=n.rectArea[g];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(x),o.identity(),r.copy(_.matrixWorld),r.premultiply(x),o.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(x),d++}else if(_.isHemisphereLight){let S=n.hemi[b];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(x),b++}}}return{setup:a,setupView:c,state:n}}function op(i){let e=new py(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function my(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new op(i),e.set(s,[a])):r>=o.length?(a=new op(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var xy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gy=`uniform sampler2D shadow_pass;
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
}`;function by(i,e,t){let n=new Er,s=new ue,r=new ue,o=new Lt,a=new Ac({depthPacking:yd}),c=new Rc,l={},u=t.maxTextureSize,f={[Pi]:bn,[bn]:Pi,[Qt]:Qt},d=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:xy,fragmentShader:gy}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Mt;g.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ge(g,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=F0;let m=this.type;this.render=function(E,P,U){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;let T=i.getRenderTarget(),M=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),O=i.state;O.setBlending(xi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let V=m!==mi&&this.type===mi,W=m===mi&&this.type!==mi;for(let Z=0,X=E.length;Z<X;Z++){let ae=E[Z],q=ae.shadow;if(q===void 0){Ue("WebGLShadowMap:",ae,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let oe=q.getFrameExtents();if(s.multiply(oe),r.copy(q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/oe.x),s.x=r.x*oe.x,q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/oe.y),s.y=r.y*oe.y,q.mapSize.y=r.y)),q.map===null||V===!0||W===!0){let Ie=this.type!==mi?{minFilter:Mn,magFilter:Mn}:{};q.map!==null&&q.map.dispose(),q.map=new ui(s.x,s.y,Ie),q.map.texture.name=ae.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let he=q.getViewportCount();for(let Ie=0;Ie<he;Ie++){let at=q.getViewport(Ie);o.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),O.viewport(o),q.updateMatrices(ae,Ie),n=q.getFrustum(),S(P,U,q.camera,ae,this.type)}q.isPointLightShadow!==!0&&this.type===mi&&y(q,U),q.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(T,M,D)};function y(E,P){let U=e.update(b);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ui(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(P,null,U,d,b,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(P,null,U,p,b,null)}function _(E,P,U,T){let M=null,D=U.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)M=D;else if(M=U.isPointLight===!0?c:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let O=M.uuid,V=P.uuid,W=l[O];W===void 0&&(W={},l[O]=W);let Z=W[V];Z===void 0&&(Z=M.clone(),W[V]=Z,P.addEventListener("dispose",I)),M=Z}if(M.visible=P.visible,M.wireframe=P.wireframe,T===mi?M.side=P.shadowSide!==null?P.shadowSide:P.side:M.side=P.shadowSide!==null?P.shadowSide:f[P.side],M.alphaMap=P.alphaMap,M.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,M.map=P.map,M.clipShadows=P.clipShadows,M.clippingPlanes=P.clippingPlanes,M.clipIntersection=P.clipIntersection,M.displacementMap=P.displacementMap,M.displacementScale=P.displacementScale,M.displacementBias=P.displacementBias,M.wireframeLinewidth=P.wireframeLinewidth,M.linewidth=P.linewidth,U.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let O=i.properties.get(M);O.light=U}return M}function S(E,P,U,T,M){if(E.visible===!1)return;if(E.layers.test(P.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===mi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,E.matrixWorld);let V=e.update(E),W=E.material;if(Array.isArray(W)){let Z=V.groups;for(let X=0,ae=Z.length;X<ae;X++){let q=Z[X],oe=W[q.materialIndex];if(oe&&oe.visible){let he=_(E,oe,T,M);E.onBeforeShadow(i,E,P,U,V,he,q),i.renderBufferDirect(U,null,V,he,E,q),E.onAfterShadow(i,E,P,U,V,he,q)}}}else if(W.visible){let Z=_(E,W,T,M);E.onBeforeShadow(i,E,P,U,V,Z,null),i.renderBufferDirect(U,null,V,Z,E,null),E.onAfterShadow(i,E,P,U,V,Z,null)}}let O=E.children;for(let V=0,W=O.length;V<W;V++)S(O[V],P,U,T,M)}function I(E){E.target.removeEventListener("dispose",I);for(let U in l){let T=l[U],M=E.target.uuid;M in T&&(T[M].dispose(),delete T[M])}}}var _y={[zc]:Gc,[Vc]:qc,[Hc]:Xc,[Ts]:Wc,[Gc]:zc,[qc]:Vc,[Xc]:Hc,[Wc]:Ts};function yy(i,e){function t(){let k=!1,pe=new Lt,ce=null,le=new Lt(0,0,0,0);return{setMask:function(ne){ce!==ne&&!k&&(i.colorMask(ne,ne,ne,ne),ce=ne)},setLocked:function(ne){k=ne},setClear:function(ne,j,Me,Ve,yt){yt===!0&&(ne*=Ve,j*=Ve,Me*=Ve),pe.set(ne,j,Me,Ve),le.equals(pe)===!1&&(i.clearColor(ne,j,Me,Ve),le.copy(pe))},reset:function(){k=!1,ce=null,le.set(-1,0,0,0)}}}function n(){let k=!1,pe=!1,ce=null,le=null,ne=null;return{setReversed:function(j){if(pe!==j){let Me=e.get("EXT_clip_control");j?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT),pe=j;let Ve=ne;ne=null,this.setClear(Ve)}},getReversed:function(){return pe},setTest:function(j){j?ee(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(j){ce!==j&&!k&&(i.depthMask(j),ce=j)},setFunc:function(j){if(pe&&(j=_y[j]),le!==j){switch(j){case zc:i.depthFunc(i.NEVER);break;case Gc:i.depthFunc(i.ALWAYS);break;case Vc:i.depthFunc(i.LESS);break;case Ts:i.depthFunc(i.LEQUAL);break;case Hc:i.depthFunc(i.EQUAL);break;case Wc:i.depthFunc(i.GEQUAL);break;case qc:i.depthFunc(i.GREATER);break;case Xc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}le=j}},setLocked:function(j){k=j},setClear:function(j){ne!==j&&(pe&&(j=1-j),i.clearDepth(j),ne=j)},reset:function(){k=!1,ce=null,le=null,ne=null,pe=!1}}}function s(){let k=!1,pe=null,ce=null,le=null,ne=null,j=null,Me=null,Ve=null,yt=null;return{setTest:function(dt){k||(dt?ee(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(dt){pe!==dt&&!k&&(i.stencilMask(dt),pe=dt)},setFunc:function(dt,ai,$n){(ce!==dt||le!==ai||ne!==$n)&&(i.stencilFunc(dt,ai,$n),ce=dt,le=ai,ne=$n)},setOp:function(dt,ai,$n){(j!==dt||Me!==ai||Ve!==$n)&&(i.stencilOp(dt,ai,$n),j=dt,Me=ai,Ve=$n)},setLocked:function(dt){k=dt},setClear:function(dt){yt!==dt&&(i.clearStencil(dt),yt=dt)},reset:function(){k=!1,pe=null,ce=null,le=null,ne=null,j=null,Me=null,Ve=null,yt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},f={},d=new WeakMap,p=[],g=null,b=!1,x=null,m=null,y=null,_=null,S=null,I=null,E=null,P=new ge(0,0,0),U=0,T=!1,M=null,D=null,O=null,V=null,W=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ae=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(q)[1]),X=ae>=1):q.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),X=ae>=2);let oe=null,he={},Ie=i.getParameter(i.SCISSOR_BOX),at=i.getParameter(i.VIEWPORT),ft=new Lt().fromArray(Ie),xt=new Lt().fromArray(at);function gt(k,pe,ce,le){let ne=new Uint8Array(4),j=i.createTexture();i.bindTexture(k,j),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Me=0;Me<ce;Me++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,le,0,i.RGBA,i.UNSIGNED_BYTE,ne):i.texImage2D(pe+Me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ne);return j}let J={};J[i.TEXTURE_2D]=gt(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=gt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=gt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=gt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(i.DEPTH_TEST),o.setFunc(Ts),st(!1),rt(N0),ee(i.CULL_FACE),wt(xi);function ee(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function _e(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function qe(k,pe){return f[k]!==pe?(i.bindFramebuffer(k,pe),f[k]=pe,k===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=pe),k===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function Ae(k,pe){let ce=p,le=!1;if(k){ce=d.get(pe),ce===void 0&&(ce=[],d.set(pe,ce));let ne=k.textures;if(ce.length!==ne.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let j=0,Me=ne.length;j<Me;j++)ce[j]=i.COLOR_ATTACHMENT0+j;ce.length=ne.length,le=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,le=!0);le&&i.drawBuffers(ce)}function it(k){return g!==k?(i.useProgram(k),g=k,!0):!1}let sn={[is]:i.FUNC_ADD,[Xf]:i.FUNC_SUBTRACT,[$f]:i.FUNC_REVERSE_SUBTRACT};sn[Yf]=i.MIN,sn[Zf]=i.MAX;let et={[Jf]:i.ZERO,[Kf]:i.ONE,[jf]:i.SRC_COLOR,[ac]:i.SRC_ALPHA,[sd]:i.SRC_ALPHA_SATURATE,[nd]:i.DST_COLOR,[ed]:i.DST_ALPHA,[Qf]:i.ONE_MINUS_SRC_COLOR,[cc]:i.ONE_MINUS_SRC_ALPHA,[id]:i.ONE_MINUS_DST_COLOR,[td]:i.ONE_MINUS_DST_ALPHA,[rd]:i.CONSTANT_COLOR,[od]:i.ONE_MINUS_CONSTANT_COLOR,[ad]:i.CONSTANT_ALPHA,[cd]:i.ONE_MINUS_CONSTANT_ALPHA};function wt(k,pe,ce,le,ne,j,Me,Ve,yt,dt){if(k===xi){b===!0&&(_e(i.BLEND),b=!1);return}if(b===!1&&(ee(i.BLEND),b=!0),k!==qf){if(k!==x||dt!==T){if((m!==is||S!==is)&&(i.blendEquation(i.FUNC_ADD),m=is,S=is),dt)switch(k){case ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fi:i.blendFunc(i.ONE,i.ONE);break;case O0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case B0:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ke("WebGLState: Invalid blending: ",k);break}else switch(k){case ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case O0:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case B0:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",k);break}y=null,_=null,I=null,E=null,P.set(0,0,0),U=0,x=k,T=dt}return}ne=ne||pe,j=j||ce,Me=Me||le,(pe!==m||ne!==S)&&(i.blendEquationSeparate(sn[pe],sn[ne]),m=pe,S=ne),(ce!==y||le!==_||j!==I||Me!==E)&&(i.blendFuncSeparate(et[ce],et[le],et[j],et[Me]),y=ce,_=le,I=j,E=Me),(Ve.equals(P)===!1||yt!==U)&&(i.blendColor(Ve.r,Ve.g,Ve.b,yt),P.copy(Ve),U=yt),x=k,T=!1}function L(k,pe){k.side===Qt?_e(i.CULL_FACE):ee(i.CULL_FACE);let ce=k.side===bn;pe&&(ce=!ce),st(ce),k.blending===ws&&k.transparent===!1?wt(xi):wt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let le=k.stencilWrite;a.setTest(le),le&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),we(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(k){M!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),M=k)}function rt(k){k!==Hf?(ee(i.CULL_FACE),k!==D&&(k===N0?i.cullFace(i.BACK):k===Wf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),D=k}function bt(k){k!==O&&(X&&i.lineWidth(k),O=k)}function we(k,pe,ce){k?(ee(i.POLYGON_OFFSET_FILL),(V!==pe||W!==ce)&&(i.polygonOffset(pe,ce),V=pe,W=ce)):_e(i.POLYGON_OFFSET_FILL)}function Rt(k){k?ee(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)}function Ce(k){k===void 0&&(k=i.TEXTURE0+Z-1),oe!==k&&(i.activeTexture(k),oe=k)}function We(k,pe,ce){ce===void 0&&(oe===null?ce=i.TEXTURE0+Z-1:ce=oe);let le=he[ce];le===void 0&&(le={type:void 0,texture:void 0},he[ce]=le),(le.type!==k||le.texture!==pe)&&(oe!==ce&&(i.activeTexture(ce),oe=ce),i.bindTexture(k,pe||J[k]),le.type=k,le.texture=pe)}function R(){let k=he[oe];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(k){k("WebGLState:",k)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(k){k("WebGLState:",k)}}function Y(){try{i.texSubImage2D(...arguments)}catch(k){k("WebGLState:",k)}}function Q(){try{i.texSubImage3D(...arguments)}catch(k){k("WebGLState:",k)}}function H(){try{i.compressedTexSubImage2D(...arguments)}catch(k){k("WebGLState:",k)}}function Ee(){try{i.compressedTexSubImage3D(...arguments)}catch(k){k("WebGLState:",k)}}function de(){try{i.texStorage2D(...arguments)}catch(k){k("WebGLState:",k)}}function Pe(){try{i.texStorage3D(...arguments)}catch(k){k("WebGLState:",k)}}function Te(){try{i.texImage2D(...arguments)}catch(k){k("WebGLState:",k)}}function te(){try{i.texImage3D(...arguments)}catch(k){k("WebGLState:",k)}}function re(k){ft.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),ft.copy(k))}function Ne(k){xt.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),xt.copy(k))}function ke(k,pe){let ce=l.get(pe);ce===void 0&&(ce=new WeakMap,l.set(pe,ce));let le=ce.get(k);le===void 0&&(le=i.getUniformBlockIndex(pe,k.name),ce.set(k,le))}function xe(k,pe){let le=l.get(pe).get(k);c.get(pe)!==le&&(i.uniformBlockBinding(pe,le,k.__bindingPointIndex),c.set(pe,le))}function ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},oe=null,he={},f={},d=new WeakMap,p=[],g=null,b=!1,x=null,m=null,y=null,_=null,S=null,I=null,E=null,P=new ge(0,0,0),U=0,T=!1,M=null,D=null,O=null,V=null,W=null,ft.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ee,disable:_e,bindFramebuffer:qe,drawBuffers:Ae,useProgram:it,setBlending:wt,setMaterial:L,setFlipSided:st,setCullFace:rt,setLineWidth:bt,setPolygonOffset:we,setScissorTest:Rt,activeTexture:Ce,bindTexture:We,unbindTexture:R,compressedTexImage2D:v,compressedTexImage3D:B,texImage2D:Te,texImage3D:te,updateUBOMapping:ke,uniformBlockBinding:xe,texStorage2D:de,texStorage3D:Pe,texSubImage2D:Y,texSubImage3D:Q,compressedTexSubImage2D:H,compressedTexSubImage3D:Ee,scissor:re,viewport:Ne,reset:ze}}function vy(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ue,u=new WeakMap,f,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,v){return p?new OffscreenCanvas(R,v):Mo("canvas")}function b(R,v,B){let Y=1,Q=We(R);if((Q.width>B||Q.height>B)&&(Y=B/Math.max(Q.width,Q.height)),Y<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let H=Math.floor(Y*Q.width),Ee=Math.floor(Y*Q.height);f===void 0&&(f=g(H,Ee));let de=v?g(H,Ee):f;return de.width=H,de.height=Ee,de.getContext("2d").drawImage(R,0,0,H,Ee),Ue("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+H+"x"+Ee+")."),de}else return"data"in R&&Ue("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function x(R){return R.generateMipmaps}function m(R){i.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(R,v,B,Y,Q=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let H=v;if(v===i.RED&&(B===i.FLOAT&&(H=i.R32F),B===i.HALF_FLOAT&&(H=i.R16F),B===i.UNSIGNED_BYTE&&(H=i.R8)),v===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(H=i.R8UI),B===i.UNSIGNED_SHORT&&(H=i.R16UI),B===i.UNSIGNED_INT&&(H=i.R32UI),B===i.BYTE&&(H=i.R8I),B===i.SHORT&&(H=i.R16I),B===i.INT&&(H=i.R32I)),v===i.RG&&(B===i.FLOAT&&(H=i.RG32F),B===i.HALF_FLOAT&&(H=i.RG16F),B===i.UNSIGNED_BYTE&&(H=i.RG8)),v===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(H=i.RG8UI),B===i.UNSIGNED_SHORT&&(H=i.RG16UI),B===i.UNSIGNED_INT&&(H=i.RG32UI),B===i.BYTE&&(H=i.RG8I),B===i.SHORT&&(H=i.RG16I),B===i.INT&&(H=i.RG32I)),v===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(H=i.RGB8UI),B===i.UNSIGNED_SHORT&&(H=i.RGB16UI),B===i.UNSIGNED_INT&&(H=i.RGB32UI),B===i.BYTE&&(H=i.RGB8I),B===i.SHORT&&(H=i.RGB16I),B===i.INT&&(H=i.RGB32I)),v===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),B===i.UNSIGNED_INT&&(H=i.RGBA32UI),B===i.BYTE&&(H=i.RGBA8I),B===i.SHORT&&(H=i.RGBA16I),B===i.INT&&(H=i.RGBA32I)),v===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(H=i.R11F_G11F_B10F)),v===i.RGBA){let Ee=Q?yo:ct.getTransfer(Y);B===i.FLOAT&&(H=i.RGBA32F),B===i.HALF_FLOAT&&(H=i.RGBA16F),B===i.UNSIGNED_BYTE&&(H=Ee===ut?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function S(R,v){let B;return R?v===null||v===ls||v===kr?B=i.DEPTH24_STENCIL8:v===ti?B=i.DEPTH32F_STENCIL8:v===Lr&&(B=i.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ls||v===kr?B=i.DEPTH_COMPONENT24:v===ti?B=i.DEPTH_COMPONENT32F:v===Lr&&(B=i.DEPTH_COMPONENT16),B}function I(R,v){return x(R)===!0||R.isFramebufferTexture&&R.minFilter!==Mn&&R.minFilter!==xn?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function E(R){let v=R.target;v.removeEventListener("dispose",E),U(v),v.isVideoTexture&&u.delete(v)}function P(R){let v=R.target;v.removeEventListener("dispose",P),M(v)}function U(R){let v=n.get(R);if(v.__webglInit===void 0)return;let B=R.source,Y=d.get(B);if(Y){let Q=Y[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&T(R),Object.keys(Y).length===0&&d.delete(B)}n.remove(R)}function T(R){let v=n.get(R);i.deleteTexture(v.__webglTexture);let B=R.source,Y=d.get(B);delete Y[v.__cacheKey],o.memory.textures--}function M(R){let v=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(v.__webglFramebuffer[Y]))for(let Q=0;Q<v.__webglFramebuffer[Y].length;Q++)i.deleteFramebuffer(v.__webglFramebuffer[Y][Q]);else i.deleteFramebuffer(v.__webglFramebuffer[Y]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Y])}else{if(Array.isArray(v.__webglFramebuffer))for(let Y=0;Y<v.__webglFramebuffer.length;Y++)i.deleteFramebuffer(v.__webglFramebuffer[Y]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Y=0;Y<v.__webglColorRenderbuffer.length;Y++)v.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Y]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let B=R.textures;for(let Y=0,Q=B.length;Y<Q;Y++){let H=n.get(B[Y]);H.__webglTexture&&(i.deleteTexture(H.__webglTexture),o.memory.textures--),n.remove(B[Y])}n.remove(R)}let D=0;function O(){D=0}function V(){let R=D;return R>=s.maxTextures&&Ue("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),D+=1,R}function W(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function Z(R,v){let B=n.get(R);if(R.isVideoTexture&&Rt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){let Y=R.image;if(Y===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{J(B,R,v);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+v)}function X(R,v){let B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){J(B,R,v);return}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+v)}function ae(R,v){let B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){J(B,R,v);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+v)}function q(R,v){let B=n.get(R);if(R.version>0&&B.__version!==R.version){ee(B,R,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+v)}let oe={[_r]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[lc]:i.MIRRORED_REPEAT},he={[Mn]:i.NEAREST,[bd]:i.NEAREST_MIPMAP_NEAREST,[Qo]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[Jc]:i.LINEAR_MIPMAP_NEAREST,[cs]:i.LINEAR_MIPMAP_LINEAR},Ie={[Md]:i.NEVER,[Rd]:i.ALWAYS,[Sd]:i.LESS,[Y0]:i.LEQUAL,[wd]:i.EQUAL,[Ad]:i.GEQUAL,[Td]:i.GREATER,[Ed]:i.NOTEQUAL};function at(R,v){if(v.type===ti&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===xn||v.magFilter===Jc||v.magFilter===Qo||v.magFilter===cs||v.minFilter===xn||v.minFilter===Jc||v.minFilter===Qo||v.minFilter===cs)&&Ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,oe[v.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,oe[v.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,oe[v.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,he[v.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,he[v.minFilter]),v.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ie[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Mn||v.minFilter!==Qo&&v.minFilter!==cs||v.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ft(R,v){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",E));let Y=v.source,Q=d.get(Y);Q===void 0&&(Q={},d.set(Y,Q));let H=W(v);if(H!==R.__cacheKey){Q[H]===void 0&&(Q[H]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),Q[H].usedTimes++;let Ee=Q[R.__cacheKey];Ee!==void 0&&(Q[R.__cacheKey].usedTimes--,Ee.usedTimes===0&&T(v)),R.__cacheKey=H,R.__webglTexture=Q[H].texture}return B}function xt(R,v,B){return Math.floor(Math.floor(R/B)/v)}function gt(R,v,B,Y){let H=R.updateRanges;if(H.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,B,Y,v.data);else{H.sort((te,re)=>te.start-re.start);let Ee=0;for(let te=1;te<H.length;te++){let re=H[Ee],Ne=H[te],ke=re.start+re.count,xe=xt(Ne.start,v.width,4),ze=xt(re.start,v.width,4);Ne.start<=ke+1&&xe===ze&&xt(Ne.start+Ne.count-1,v.width,4)===xe?re.count=Math.max(re.count,Ne.start+Ne.count-re.start):(++Ee,H[Ee]=Ne)}H.length=Ee+1;let de=i.getParameter(i.UNPACK_ROW_LENGTH),Pe=i.getParameter(i.UNPACK_SKIP_PIXELS),Te=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let te=0,re=H.length;te<re;te++){let Ne=H[te],ke=Math.floor(Ne.start/4),xe=Math.ceil(Ne.count/4),ze=ke%v.width,k=Math.floor(ke/v.width),pe=xe,ce=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ze),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),t.texSubImage2D(i.TEXTURE_2D,0,ze,k,pe,ce,B,Y,v.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,de),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Te)}}function J(R,v,B){let Y=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Y=i.TEXTURE_3D);let Q=ft(R,v),H=v.source;t.bindTexture(Y,R.__webglTexture,i.TEXTURE0+B);let Ee=n.get(H);if(H.version!==Ee.__version||Q===!0){t.activeTexture(i.TEXTURE0+B);let de=ct.getPrimaries(ct.workingColorSpace),Pe=v.colorSpace===Bi?null:ct.getPrimaries(v.colorSpace),Te=v.colorSpace===Bi||de===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let te=b(v.image,!1,s.maxTextureSize);te=Ce(v,te);let re=r.convert(v.format,v.colorSpace),Ne=r.convert(v.type),ke=_(v.internalFormat,re,Ne,v.colorSpace,v.isVideoTexture);at(Y,v);let xe,ze=v.mipmaps,k=v.isVideoTexture!==!0,pe=Ee.__version===void 0||Q===!0,ce=H.dataReady,le=I(v,te);if(v.isDepthTexture)ke=S(v.format===Dr,v.type),pe&&(k?t.texStorage2D(i.TEXTURE_2D,1,ke,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,ke,te.width,te.height,0,re,Ne,null));else if(v.isDataTexture)if(ze.length>0){k&&pe&&t.texStorage2D(i.TEXTURE_2D,le,ke,ze[0].width,ze[0].height);for(let ne=0,j=ze.length;ne<j;ne++)xe=ze[ne],k?ce&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,xe.width,xe.height,re,Ne,xe.data):t.texImage2D(i.TEXTURE_2D,ne,ke,xe.width,xe.height,0,re,Ne,xe.data);v.generateMipmaps=!1}else k?(pe&&t.texStorage2D(i.TEXTURE_2D,le,ke,te.width,te.height),ce&&gt(v,te,re,Ne)):t.texImage2D(i.TEXTURE_2D,0,ke,te.width,te.height,0,re,Ne,te.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){k&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,le,ke,ze[0].width,ze[0].height,te.depth);for(let ne=0,j=ze.length;ne<j;ne++)if(xe=ze[ne],v.format!==Sn)if(re!==null)if(k){if(ce)if(v.layerUpdates.size>0){let Me=iu(xe.width,xe.height,v.format,v.type);for(let Ve of v.layerUpdates){let yt=xe.data.subarray(Ve*Me/xe.data.BYTES_PER_ELEMENT,(Ve+1)*Me/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,Ve,xe.width,xe.height,1,re,yt)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,xe.width,xe.height,te.depth,re,xe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,ke,xe.width,xe.height,te.depth,0,xe.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,xe.width,xe.height,te.depth,re,Ne,xe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,ke,xe.width,xe.height,te.depth,0,re,Ne,xe.data)}else{k&&pe&&t.texStorage2D(i.TEXTURE_2D,le,ke,ze[0].width,ze[0].height);for(let ne=0,j=ze.length;ne<j;ne++)xe=ze[ne],v.format!==Sn?re!==null?k?ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,xe.width,xe.height,re,xe.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,ke,xe.width,xe.height,0,xe.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?ce&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,xe.width,xe.height,re,Ne,xe.data):t.texImage2D(i.TEXTURE_2D,ne,ke,xe.width,xe.height,0,re,Ne,xe.data)}else if(v.isDataArrayTexture)if(k){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,le,ke,te.width,te.height,te.depth),ce)if(v.layerUpdates.size>0){let ne=iu(te.width,te.height,v.format,v.type);for(let j of v.layerUpdates){let Me=te.data.subarray(j*ne/te.data.BYTES_PER_ELEMENT,(j+1)*ne/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,te.width,te.height,1,re,Ne,Me)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,re,Ne,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ke,te.width,te.height,te.depth,0,re,Ne,te.data);else if(v.isData3DTexture)k?(pe&&t.texStorage3D(i.TEXTURE_3D,le,ke,te.width,te.height,te.depth),ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,re,Ne,te.data)):t.texImage3D(i.TEXTURE_3D,0,ke,te.width,te.height,te.depth,0,re,Ne,te.data);else if(v.isFramebufferTexture){if(pe)if(k)t.texStorage2D(i.TEXTURE_2D,le,ke,te.width,te.height);else{let ne=te.width,j=te.height;for(let Me=0;Me<le;Me++)t.texImage2D(i.TEXTURE_2D,Me,ke,ne,j,0,re,Ne,null),ne>>=1,j>>=1}}else if(ze.length>0){if(k&&pe){let ne=We(ze[0]);t.texStorage2D(i.TEXTURE_2D,le,ke,ne.width,ne.height)}for(let ne=0,j=ze.length;ne<j;ne++)xe=ze[ne],k?ce&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,re,Ne,xe):t.texImage2D(i.TEXTURE_2D,ne,ke,re,Ne,xe);v.generateMipmaps=!1}else if(k){if(pe){let ne=We(te);t.texStorage2D(i.TEXTURE_2D,le,ke,ne.width,ne.height)}ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re,Ne,te)}else t.texImage2D(i.TEXTURE_2D,0,ke,re,Ne,te);x(v)&&m(Y),Ee.__version=H.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function ee(R,v,B){if(v.image.length!==6)return;let Y=ft(R,v),Q=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+B);let H=n.get(Q);if(Q.version!==H.__version||Y===!0){t.activeTexture(i.TEXTURE0+B);let Ee=ct.getPrimaries(ct.workingColorSpace),de=v.colorSpace===Bi?null:ct.getPrimaries(v.colorSpace),Pe=v.colorSpace===Bi||Ee===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let Te=v.isCompressedTexture||v.image[0].isCompressedTexture,te=v.image[0]&&v.image[0].isDataTexture,re=[];for(let j=0;j<6;j++)!Te&&!te?re[j]=b(v.image[j],!0,s.maxCubemapSize):re[j]=te?v.image[j].image:v.image[j],re[j]=Ce(v,re[j]);let Ne=re[0],ke=r.convert(v.format,v.colorSpace),xe=r.convert(v.type),ze=_(v.internalFormat,ke,xe,v.colorSpace),k=v.isVideoTexture!==!0,pe=H.__version===void 0||Y===!0,ce=Q.dataReady,le=I(v,Ne);at(i.TEXTURE_CUBE_MAP,v);let ne;if(Te){k&&pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,le,ze,Ne.width,Ne.height);for(let j=0;j<6;j++){ne=re[j].mipmaps;for(let Me=0;Me<ne.length;Me++){let Ve=ne[Me];v.format!==Sn?ke!==null?k?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Me,0,0,Ve.width,Ve.height,ke,Ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Me,ze,Ve.width,Ve.height,0,Ve.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Me,0,0,Ve.width,Ve.height,ke,xe,Ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Me,ze,Ve.width,Ve.height,0,ke,xe,Ve.data)}}}else{if(ne=v.mipmaps,k&&pe){ne.length>0&&le++;let j=We(re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,le,ze,j.width,j.height)}for(let j=0;j<6;j++)if(te){k?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,re[j].width,re[j].height,ke,xe,re[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,ze,re[j].width,re[j].height,0,ke,xe,re[j].data);for(let Me=0;Me<ne.length;Me++){let yt=ne[Me].image[j].image;k?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Me+1,0,0,yt.width,yt.height,ke,xe,yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Me+1,ze,yt.width,yt.height,0,ke,xe,yt.data)}}else{k?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ke,xe,re[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,ze,ke,xe,re[j]);for(let Me=0;Me<ne.length;Me++){let Ve=ne[Me];k?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Me+1,0,0,ke,xe,Ve.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Me+1,ze,ke,xe,Ve.image[j])}}}x(v)&&m(i.TEXTURE_CUBE_MAP),H.__version=Q.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function _e(R,v,B,Y,Q,H){let Ee=r.convert(B.format,B.colorSpace),de=r.convert(B.type),Pe=_(B.internalFormat,Ee,de,B.colorSpace),Te=n.get(v),te=n.get(B);if(te.__renderTarget=v,!Te.__hasExternalTextures){let re=Math.max(1,v.width>>H),Ne=Math.max(1,v.height>>H);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,H,Pe,re,Ne,v.depth,0,Ee,de,null):t.texImage2D(Q,H,Pe,re,Ne,0,Ee,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),we(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,Q,te.__webglTexture,0,bt(v)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,Q,te.__webglTexture,H),t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(R,v,B){if(i.bindRenderbuffer(i.RENDERBUFFER,R),v.depthBuffer){let Y=v.depthTexture,Q=Y&&Y.isDepthTexture?Y.type:null,H=S(v.stencilBuffer,Q),Ee=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=bt(v);we(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,H,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,H,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,H,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,R)}else{let Y=v.textures;for(let Q=0;Q<Y.length;Q++){let H=Y[Q],Ee=r.convert(H.format,H.colorSpace),de=r.convert(H.type),Pe=_(H.internalFormat,Ee,de,H.colorSpace),Te=bt(v);B&&we(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,Pe,v.width,v.height):we(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te,Pe,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Pe,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ae(R,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(v.depthTexture);Y.__renderTarget=v,(!Y.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Z(v.depthTexture,0);let Q=Y.__webglTexture,H=bt(v);if(v.depthTexture.format===yr)we(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(v.depthTexture.format===Dr)we(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function it(R){let v=n.get(R),B=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let Y=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Y){let Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Y.removeEventListener("dispose",Q)};Y.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=Y}if(R.depthTexture&&!v.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let Y=R.texture.mipmaps;Y&&Y.length>0?Ae(v.__webglFramebuffer[0],R):Ae(v.__webglFramebuffer,R)}else if(B){v.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[Y]),v.__webglDepthbuffer[Y]===void 0)v.__webglDepthbuffer[Y]=i.createRenderbuffer(),qe(v.__webglDepthbuffer[Y],R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=v.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,H)}}else{let Y=R.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),qe(v.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,H)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function sn(R,v,B){let Y=n.get(R);v!==void 0&&_e(Y.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&it(R)}function et(R){let v=R.texture,B=n.get(R),Y=n.get(v);R.addEventListener("dispose",P);let Q=R.textures,H=R.isWebGLCubeRenderTarget===!0,Ee=Q.length>1;if(Ee||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=v.version,o.memory.textures++),H){B.__webglFramebuffer=[];for(let de=0;de<6;de++)if(v.mipmaps&&v.mipmaps.length>0){B.__webglFramebuffer[de]=[];for(let Pe=0;Pe<v.mipmaps.length;Pe++)B.__webglFramebuffer[de][Pe]=i.createFramebuffer()}else B.__webglFramebuffer[de]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){B.__webglFramebuffer=[];for(let de=0;de<v.mipmaps.length;de++)B.__webglFramebuffer[de]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let de=0,Pe=Q.length;de<Pe;de++){let Te=n.get(Q[de]);Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&we(R)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let de=0;de<Q.length;de++){let Pe=Q[de];B.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[de]);let Te=r.convert(Pe.format,Pe.colorSpace),te=r.convert(Pe.type),re=_(Pe.internalFormat,Te,te,Pe.colorSpace,R.isXRRenderTarget===!0),Ne=bt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,re,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,B.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),qe(B.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(H){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),at(i.TEXTURE_CUBE_MAP,v);for(let de=0;de<6;de++)if(v.mipmaps&&v.mipmaps.length>0)for(let Pe=0;Pe<v.mipmaps.length;Pe++)_e(B.__webglFramebuffer[de][Pe],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Pe);else _e(B.__webglFramebuffer[de],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);x(v)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let de=0,Pe=Q.length;de<Pe;de++){let Te=Q[de],te=n.get(Te),re=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(re=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,te.__webglTexture),at(re,Te),_e(B.__webglFramebuffer,R,Te,i.COLOR_ATTACHMENT0+de,re,0),x(Te)&&m(re)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(de=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,Y.__webglTexture),at(de,v),v.mipmaps&&v.mipmaps.length>0)for(let Pe=0;Pe<v.mipmaps.length;Pe++)_e(B.__webglFramebuffer[Pe],R,v,i.COLOR_ATTACHMENT0,de,Pe);else _e(B.__webglFramebuffer,R,v,i.COLOR_ATTACHMENT0,de,0);x(v)&&m(de),t.unbindTexture()}R.depthBuffer&&it(R)}function wt(R){let v=R.textures;for(let B=0,Y=v.length;B<Y;B++){let Q=v[B];if(x(Q)){let H=y(R),Ee=n.get(Q).__webglTexture;t.bindTexture(H,Ee),m(H),t.unbindTexture()}}}let L=[],st=[];function rt(R){if(R.samples>0){if(we(R)===!1){let v=R.textures,B=R.width,Y=R.height,Q=i.COLOR_BUFFER_BIT,H=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(R),de=v.length>1;if(de)for(let Te=0;Te<v.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);let Pe=R.texture.mipmaps;Pe&&Pe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Te=0;Te<v.length;Te++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Te]);let te=n.get(v[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,B,Y,0,0,B,Y,Q,i.NEAREST),c===!0&&(L.length=0,st.length=0,L.push(i.COLOR_ATTACHMENT0+Te),R.depthBuffer&&R.resolveDepthBuffer===!1&&(L.push(H),st.push(H),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,st)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,L))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let Te=0;Te<v.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Te]);let te=n.get(v[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let v=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function bt(R){return Math.min(s.maxSamples,R.samples)}function we(R){let v=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Rt(R){let v=o.render.frame;u.get(R)!==v&&(u.set(R,v),R.update())}function Ce(R,v){let B=R.colorSpace,Y=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==Es&&B!==Bi&&(ct.getTransfer(B)===ut?(Y!==Sn||Q!==ei)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",B)),v}function We(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=O,this.setTexture2D=Z,this.setTexture2DArray=X,this.setTexture3D=ae,this.setTextureCube=q,this.rebindTextures=sn,this.setupRenderTarget=et,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=we}function My(i,e){function t(n,s=Bi){let r,o=ct.getTransfer(s);if(n===ei)return i.UNSIGNED_BYTE;if(n===jc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===H0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===W0)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===G0)return i.BYTE;if(n===V0)return i.SHORT;if(n===Lr)return i.UNSIGNED_SHORT;if(n===Kc)return i.INT;if(n===ls)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===Ns)return i.HALF_FLOAT;if(n===q0)return i.ALPHA;if(n===X0)return i.RGB;if(n===Sn)return i.RGBA;if(n===yr)return i.DEPTH_COMPONENT;if(n===Dr)return i.DEPTH_STENCIL;if(n===el)return i.RED;if(n===tl)return i.RED_INTEGER;if(n===nl)return i.RG;if(n===il)return i.RG_INTEGER;if(n===sl)return i.RGBA_INTEGER;if(n===ea||n===ta||n===na||n===ia)if(o===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rl||n===ol||n===al||n===cl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ll||n===hl||n===ul)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ll||n===hl)return o===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ul)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===fl||n===dl||n===pl||n===ml||n===xl||n===gl||n===bl||n===_l||n===yl||n===vl||n===Ml||n===Sl||n===wl||n===Tl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ml)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_l)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ml)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===El||n===Al||n===Rl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===El)return o===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cl||n===Il||n===Pl||n===Ll)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===kr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Sy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wy=`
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

}`,mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Uo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Hn({vertexShader:Sy,fragmentShader:wy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new Ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xu=class extends Li{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,d=null,p=null,g=null,b=typeof XRWebGLBinding<"u",x=new mu,m={},y=t.getContextAttributes(),_=null,S=null,I=[],E=[],P=new ue,U=null,T=new Ft;T.viewport=new Lt;let M=new Ft;M.viewport=new Lt;let D=[T,M],O=new Oc,V=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ee=I[J];return ee===void 0&&(ee=new Tr,I[J]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(J){let ee=I[J];return ee===void 0&&(ee=new Tr,I[J]=ee),ee.getGripSpace()},this.getHand=function(J){let ee=I[J];return ee===void 0&&(ee=new Tr,I[J]=ee),ee.getHandSpace()};function Z(J){let ee=E.indexOf(J.inputSource);if(ee===-1)return;let _e=I[ee];_e!==void 0&&(_e.update(J.inputSource,J.frame,l||o),_e.dispatchEvent({type:J.type,data:J.inputSource}))}function X(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ae);for(let J=0;J<I.length;J++){let ee=E[J];ee!==null&&(E[J]=null,I[J].disconnect(ee))}V=null,W=null,x.reset();for(let J in m)delete m[J];e.setRenderTarget(_),p=null,d=null,f=null,s=null,S=null,gt.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ae),y.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(P),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,qe=null,Ae=null;y.depth&&(Ae=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=y.stencil?Dr:yr,qe=y.stencil?kr:ls);let it={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(it),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new ui(d.textureWidth,d.textureHeight,{format:Sn,type:ei,depthTexture:new Do(d.textureWidth,d.textureHeight,qe,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let _e={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new ui(p.framebufferWidth,p.framebufferHeight,{format:Sn,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),gt.setContext(s),gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ae(J){for(let ee=0;ee<J.removed.length;ee++){let _e=J.removed[ee],qe=E.indexOf(_e);qe>=0&&(E[qe]=null,I[qe].disconnect(_e))}for(let ee=0;ee<J.added.length;ee++){let _e=J.added[ee],qe=E.indexOf(_e);if(qe===-1){for(let it=0;it<I.length;it++)if(it>=E.length){E.push(_e),qe=it;break}else if(E[it]===null){E[it]=_e,qe=it;break}if(qe===-1)break}let Ae=I[qe];Ae&&Ae.connect(_e)}}let q=new C,oe=new C;function he(J,ee,_e){q.setFromMatrixPosition(ee.matrixWorld),oe.setFromMatrixPosition(_e.matrixWorld);let qe=q.distanceTo(oe),Ae=ee.projectionMatrix.elements,it=_e.projectionMatrix.elements,sn=Ae[14]/(Ae[10]-1),et=Ae[14]/(Ae[10]+1),wt=(Ae[9]+1)/Ae[5],L=(Ae[9]-1)/Ae[5],st=(Ae[8]-1)/Ae[0],rt=(it[8]+1)/it[0],bt=sn*st,we=sn*rt,Rt=qe/(-st+rt),Ce=Rt*-st;if(ee.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ce),J.translateZ(Rt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ae[10]===-1)J.projectionMatrix.copy(ee.projectionMatrix),J.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let We=sn+Rt,R=et+Rt,v=bt-Ce,B=we+(qe-Ce),Y=wt*et/R*We,Q=L*et/R*We;J.projectionMatrix.makePerspective(v,B,Y,Q,We,R),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function Ie(J,ee){ee===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ee.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ee=J.near,_e=J.far;x.texture!==null&&(x.depthNear>0&&(ee=x.depthNear),x.depthFar>0&&(_e=x.depthFar)),O.near=M.near=T.near=ee,O.far=M.far=T.far=_e,(V!==O.near||W!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),V=O.near,W=O.far),O.layers.mask=J.layers.mask|6,T.layers.mask=O.layers.mask&3,M.layers.mask=O.layers.mask&5;let qe=J.parent,Ae=O.cameras;Ie(O,qe);for(let it=0;it<Ae.length;it++)Ie(Ae[it],qe);Ae.length===2?he(O,T,M):O.projectionMatrix.copy(T.projectionMatrix),at(J,O,qe)};function at(J,ee,_e){_e===null?J.matrix.copy(ee.matrixWorld):(J.matrix.copy(_e.matrixWorld),J.matrix.invert(),J.matrix.multiply(ee.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ee.projectionMatrix),J.projectionMatrixInverse.copy(ee.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Sr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(J){c=J,d!==null&&(d.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(O)},this.getCameraTexture=function(J){return m[J]};let ft=null;function xt(J,ee){if(u=ee.getViewerPose(l||o),g=ee,u!==null){let _e=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let qe=!1;_e.length!==O.cameras.length&&(O.cameras.length=0,qe=!0);for(let et=0;et<_e.length;et++){let wt=_e[et],L=null;if(p!==null)L=p.getViewport(wt);else{let rt=f.getViewSubImage(d,wt);L=rt.viewport,et===0&&(e.setRenderTargetTextures(S,rt.colorTexture,rt.depthStencilTexture),e.setRenderTarget(S))}let st=D[et];st===void 0&&(st=new Ft,st.layers.enable(et),st.viewport=new Lt,D[et]=st),st.matrix.fromArray(wt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(wt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(L.x,L.y,L.width,L.height),et===0&&(O.matrix.copy(st.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),qe===!0&&O.cameras.push(st)}let Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=n.getBinding();let et=f.getDepthInformation(_e[0]);et&&et.isValid&&et.texture&&x.init(et,s.renderState)}if(Ae&&Ae.includes("camera-access")&&b){e.state.unbindTexture(),f=n.getBinding();for(let et=0;et<_e.length;et++){let wt=_e[et].camera;if(wt){let L=m[wt];L||(L=new Uo,m[wt]=L);let st=f.getCameraImage(wt);L.sourceTexture=st}}}}for(let _e=0;_e<I.length;_e++){let qe=E[_e],Ae=I[_e];qe!==null&&Ae!==void 0&&Ae.update(qe,ee,l||o)}ft&&ft(J,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}let gt=new ap;gt.setAnimationLoop(xt),this.setAnimationLoop=function(J){ft=J},this.dispose=function(){}}},Bs=new Bt,Ty=new Qe;function Ey(i,e){function t(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,Q0(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,y,_,S){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(x,m):m.isMeshToonMaterial?(r(x,m),f(x,m)):m.isMeshPhongMaterial?(r(x,m),u(x,m)):m.isMeshStandardMaterial?(r(x,m),d(x,m),m.isMeshPhysicalMaterial&&p(x,m,S)):m.isMeshMatcapMaterial?(r(x,m),g(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),b(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&a(x,m)):m.isPointsMaterial?c(x,m,y,_):m.isSpriteMaterial?l(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,t(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===bn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,t(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===bn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,t(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,t(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let y=e.get(m),_=y.envMap,S=y.envMapRotation;_&&(x.envMap.value=_,Bs.copy(S),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),x.envMapRotation.value.setFromMatrix4(Ty.makeRotationFromEuler(Bs)),x.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform))}function a(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function c(x,m,y,_){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*y,x.scale.value=_*.5,m.map&&(x.map.value=m.map,t(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function l(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function u(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function f(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function d(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function p(x,m,y){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===bn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,m){m.matcap&&(x.matcap.value=m.matcap)}function b(x,m){let y=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ay(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){let S=_.program;n.uniformBlockBinding(y,S)}function l(y,_){let S=s[y.id];S===void 0&&(g(y),S=u(y),s[y.id]=S,y.addEventListener("dispose",x));let I=_.program;n.updateUBOMapping(y,I);let E=e.render.frame;r[y.id]!==E&&(d(y),r[y.id]=E)}function u(y){let _=f();y.__bindingPointIndex=_;let S=i.createBuffer(),I=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,I,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,S),S}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return Ke("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let _=s[y.id],S=y.uniforms,I=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,P=S.length;E<P;E++){let U=Array.isArray(S[E])?S[E]:[S[E]];for(let T=0,M=U.length;T<M;T++){let D=U[T];if(p(D,E,T,I)===!0){let O=D.__offset,V=Array.isArray(D.value)?D.value:[D.value],W=0;for(let Z=0;Z<V.length;Z++){let X=V[Z],ae=b(X);typeof X=="number"||typeof X=="boolean"?(D.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,O+W,D.__data)):X.isMatrix3?(D.__data[0]=X.elements[0],D.__data[1]=X.elements[1],D.__data[2]=X.elements[2],D.__data[3]=0,D.__data[4]=X.elements[3],D.__data[5]=X.elements[4],D.__data[6]=X.elements[5],D.__data[7]=0,D.__data[8]=X.elements[6],D.__data[9]=X.elements[7],D.__data[10]=X.elements[8],D.__data[11]=0):(X.toArray(D.__data,W),W+=ae.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,_,S,I){let E=y.value,P=_+"_"+S;if(I[P]===void 0)return typeof E=="number"||typeof E=="boolean"?I[P]=E:I[P]=E.clone(),!0;{let U=I[P];if(typeof E=="number"||typeof E=="boolean"){if(U!==E)return I[P]=E,!0}else if(U.equals(E)===!1)return U.copy(E),!0}return!1}function g(y){let _=y.uniforms,S=0,I=16;for(let P=0,U=_.length;P<U;P++){let T=Array.isArray(_[P])?_[P]:[_[P]];for(let M=0,D=T.length;M<D;M++){let O=T[M],V=Array.isArray(O.value)?O.value:[O.value];for(let W=0,Z=V.length;W<Z;W++){let X=V[W],ae=b(X),q=S%I,oe=q%ae.boundary,he=q+oe;S+=oe,he!==0&&I-he<ae.storage&&(S+=I-he),O.__data=new Float32Array(ae.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=S,S+=ae.storage}}}let E=S%I;return E>0&&(S+=I-E),y.__size=S,y.__cache={},this}function b(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ue("WebGLRenderer: Unsupported uniform value type.",y),_}function x(y){let _=y.target;_.removeEventListener("dispose",x);let S=o.indexOf(_.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var Ry=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),Gi=null;function Cy(){return Gi===null&&(Gi=new Cs(Ry,32,32,nl,Ns),Gi.minFilter=xn,Gi.magFilter=xn,Gi.wrapS=li,Gi.wrapT=li,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var Nl=class{constructor(e={}){let{canvas:t=Cd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Set([sl,il,tl]),b=new Set([ei,ls,Lr,kr,jc,Qc]),x=new Uint32Array(4),m=new Int32Array(4),y=null,_=null,S=[],I=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,P=!1;this._outputColorSpace=jt;let U=0,T=0,M=null,D=-1,O=null,V=new Lt,W=new Lt,Z=null,X=new ge(0),ae=0,q=t.width,oe=t.height,he=1,Ie=null,at=null,ft=new Lt(0,0,q,oe),xt=new Lt(0,0,q,oe),gt=!1,J=new Er,ee=!1,_e=!1,qe=new Qe,Ae=new C,it=new Lt,sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function wt(){return M===null?he:1}let L=n;function st(w,N){return t.getContext(w,N)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",j,!1),t.addEventListener("webglcontextcreationerror",Me,!1),L===null){let N="webgl2";if(L=st(N,w),L===null)throw st(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw w("WebGLRenderer: "+w.message),w}let rt,bt,we,Rt,Ce,We,R,v,B,Y,Q,H,Ee,de,Pe,Te,te,re,Ne,ke,xe,ze,k,pe;function ce(){rt=new qb(L),rt.init(),ze=new My(L,rt),bt=new Nb(L,rt,e,ze),we=new yy(L,rt),bt.reversedDepthBuffer&&d&&we.buffers.depth.setReversed(!0),Rt=new Yb(L),Ce=new ay,We=new vy(L,rt,we,Ce,bt,ze,Rt),R=new Ob(E),v=new Wb(E),B=new jx(L),k=new Db(L,B),Y=new Xb(L,B,Rt,k),Q=new Jb(L,Y,B,Rt),Ne=new Zb(L,bt,We),Te=new Fb(Ce),H=new oy(E,R,v,rt,bt,k,Te),Ee=new Ey(E,Ce),de=new ly,Pe=new my(rt),re=new kb(E,R,v,we,Q,p,c),te=new by(E,Q,bt),pe=new Ay(L,Rt,bt,we),ke=new Ub(L,rt,Rt),xe=new $b(L,rt,Rt),Rt.programs=H.programs,E.capabilities=bt,E.extensions=rt,E.properties=Ce,E.renderLists=de,E.shadowMap=te,E.state=we,E.info=Rt}ce();let le=new xu(E,L);this.xr=le,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let w=rt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=rt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(w){w!==void 0&&(he=w,this.setSize(q,oe,!1))},this.getSize=function(w){return w.set(q,oe)},this.setSize=function(w,N,z=!0){if(le.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}q=w,oe=N,t.width=Math.floor(w*he),t.height=Math.floor(N*he),z===!0&&(t.style.width=w+"px",t.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(q*he,oe*he).floor()},this.setDrawingBufferSize=function(w,N,z){q=w,oe=N,he=z,t.width=Math.floor(w*z),t.height=Math.floor(N*z),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(V)},this.getViewport=function(w){return w.copy(ft)},this.setViewport=function(w,N,z,G){w.isVector4?ft.set(w.x,w.y,w.z,w.w):ft.set(w,N,z,G),we.viewport(V.copy(ft).multiplyScalar(he).round())},this.getScissor=function(w){return w.copy(xt)},this.setScissor=function(w,N,z,G){w.isVector4?xt.set(w.x,w.y,w.z,w.w):xt.set(w,N,z,G),we.scissor(W.copy(xt).multiplyScalar(he).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(w){we.setScissorTest(gt=w)},this.setOpaqueSort=function(w){Ie=w},this.setTransparentSort=function(w){at=w},this.getClearColor=function(w){return w.copy(re.getClearColor())},this.setClearColor=function(){re.setClearColor(...arguments)},this.getClearAlpha=function(){return re.getClearAlpha()},this.setClearAlpha=function(){re.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,z=!0){let G=0;if(w){let F=!1;if(M!==null){let se=M.texture.format;F=g.has(se)}if(F){let se=M.texture.type,me=b.has(se),Se=re.getClearColor(),be=re.getClearAlpha(),De=Se.r,Be=Se.g,Re=Se.b;me?(x[0]=De,x[1]=Be,x[2]=Re,x[3]=be,L.clearBufferuiv(L.COLOR,0,x)):(m[0]=De,m[1]=Be,m[2]=Re,m[3]=be,L.clearBufferiv(L.COLOR,0,m))}else G|=L.COLOR_BUFFER_BIT}N&&(G|=L.DEPTH_BUFFER_BIT),z&&(G|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",j,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),re.dispose(),de.dispose(),Pe.dispose(),Ce.dispose(),R.dispose(),v.dispose(),Q.dispose(),k.dispose(),pe.dispose(),H.dispose(),le.dispose(),le.removeEventListener("sessionstart",nf),le.removeEventListener("sessionend",sf),gs.stop()};function ne(w){w.preventDefault(),So("WebGLRenderer: Context Lost."),P=!0}function j(){So("WebGLRenderer: Context Restored."),P=!1;let w=Rt.autoReset,N=te.enabled,z=te.autoUpdate,G=te.needsUpdate,F=te.type;ce(),Rt.autoReset=w,te.enabled=N,te.autoUpdate=z,te.needsUpdate=G,te.type=F}function Me(w){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ve(w){let N=w.target;N.removeEventListener("dispose",Ve),yt(N)}function yt(w){dt(w),Ce.remove(w)}function dt(w){let N=Ce.get(w).programs;N!==void 0&&(N.forEach(function(z){H.releaseProgram(z)}),w.isShaderMaterial&&H.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,z,G,F,se){N===null&&(N=sn);let me=F.isMesh&&F.matrixWorld.determinant()<0,Se=wm(w,N,z,G,F);we.setMaterial(G,me);let be=z.index,De=1;if(G.wireframe===!0){if(be=Y.getWireframeAttribute(z),be===void 0)return;De=2}let Be=z.drawRange,Re=z.attributes.position,ot=Be.start*De,pt=(Be.start+Be.count)*De;se!==null&&(ot=Math.max(ot,se.start*De),pt=Math.min(pt,(se.start+se.count)*De)),be!==null?(ot=Math.max(ot,0),pt=Math.min(pt,be.count)):Re!=null&&(ot=Math.max(ot,0),pt=Math.min(pt,Re.count));let Ut=pt-ot;if(Ut<0||Ut===1/0)return;k.setup(F,G,Se,z,be);let Nt,mt=ke;if(be!==null&&(Nt=B.get(be),mt=xe,mt.setIndex(Nt)),F.isMesh)G.wireframe===!0?(we.setLineWidth(G.wireframeLinewidth*wt()),mt.setMode(L.LINES)):mt.setMode(L.TRIANGLES);else if(F.isLine){let Le=G.linewidth;Le===void 0&&(Le=1),we.setLineWidth(Le*wt()),F.isLineSegments?mt.setMode(L.LINES):F.isLineLoop?mt.setMode(L.LINE_LOOP):mt.setMode(L.LINE_STRIP)}else F.isPoints?mt.setMode(L.POINTS):F.isSprite&&mt.setMode(L.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Mr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))mt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Le=F._multiDrawStarts,Ct=F._multiDrawCounts,lt=F._multiDrawCount,En=be?B.get(be).bytesPerElement:1,Qs=Ce.get(G).currentProgram.getUniforms();for(let An=0;An<lt;An++)Qs.setValue(L,"_gl_DrawID",An),mt.render(Le[An]/En,Ct[An])}else if(F.isInstancedMesh)mt.renderInstances(ot,Ut,F.count);else if(z.isInstancedBufferGeometry){let Le=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Ct=Math.min(z.instanceCount,Le);mt.renderInstances(ot,Ut,Ct)}else mt.render(ot,Ut)};function ai(w,N,z){w.transparent===!0&&w.side===Qt&&w.forceSinglePass===!1?(w.side=bn,w.needsUpdate=!0,La(w,N,z),w.side=Pi,w.needsUpdate=!0,La(w,N,z),w.side=Qt):La(w,N,z)}this.compile=function(w,N,z=null){z===null&&(z=w),_=Pe.get(z),_.init(N),I.push(_),z.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(_.pushLight(F),F.castShadow&&_.pushShadow(F))}),w!==z&&w.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(_.pushLight(F),F.castShadow&&_.pushShadow(F))}),_.setupLights();let G=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let se=F.material;if(se)if(Array.isArray(se))for(let me=0;me<se.length;me++){let Se=se[me];ai(Se,z,F),G.add(Se)}else ai(se,z,F),G.add(se)}),_=I.pop(),G},this.compileAsync=function(w,N,z=null){let G=this.compile(w,N,z);return new Promise(F=>{function se(){if(G.forEach(function(me){Ce.get(me).currentProgram.isReady()&&G.delete(me)}),G.size===0){F(w);return}setTimeout(se,10)}rt.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let $n=null;function Sm(w){$n&&$n(w)}function nf(){gs.stop()}function sf(){gs.start()}let gs=new ap;gs.setAnimationLoop(Sm),typeof self<"u"&&gs.setContext(self),this.setAnimationLoop=function(w){$n=w,le.setAnimationLoop(w),w===null?gs.stop():gs.start()},le.addEventListener("sessionstart",nf),le.addEventListener("sessionend",sf),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(N),N=le.getCamera()),w.isScene===!0&&w.onBeforeRender(E,w,N,M),_=Pe.get(w,I.length),_.init(N),I.push(_),qe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),J.setFromProjectionMatrix(qe,jn,N.reversedDepth),_e=this.localClippingEnabled,ee=Te.init(this.clippingPlanes,_e),y=de.get(w,S.length),y.init(),S.push(y),le.enabled===!0&&le.isPresenting===!0){let se=E.xr.getDepthSensingMesh();se!==null&&Kh(se,N,-1/0,E.sortObjects)}Kh(w,N,0,E.sortObjects),y.finish(),E.sortObjects===!0&&y.sort(Ie,at),et=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,et&&re.addToRenderList(y,w),this.info.render.frame++,ee===!0&&Te.beginShadows();let z=_.state.shadowsArray;te.render(z,w,N),ee===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=y.opaque,F=y.transmissive;if(_.setupLights(),N.isArrayCamera){let se=N.cameras;if(F.length>0)for(let me=0,Se=se.length;me<Se;me++){let be=se[me];of(G,F,w,be)}et&&re.render(w);for(let me=0,Se=se.length;me<Se;me++){let be=se[me];rf(y,w,be,be.viewport)}}else F.length>0&&of(G,F,w,N),et&&re.render(w),rf(y,w,N);M!==null&&T===0&&(We.updateMultisampleRenderTarget(M),We.updateRenderTargetMipmap(M)),w.isScene===!0&&w.onAfterRender(E,w,N),k.resetDefaultState(),D=-1,O=null,I.pop(),I.length>0?(_=I[I.length-1],ee===!0&&Te.setGlobalState(E.clippingPlanes,_.state.camera)):_=null,S.pop(),S.length>0?y=S[S.length-1]:y=null};function Kh(w,N,z,G){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)_.pushLight(w),w.castShadow&&_.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||J.intersectsSprite(w)){G&&it.setFromMatrixPosition(w.matrixWorld).applyMatrix4(qe);let me=Q.update(w),Se=w.material;Se.visible&&y.push(w,me,Se,z,it.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||J.intersectsObject(w))){let me=Q.update(w),Se=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),it.copy(w.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),it.copy(me.boundingSphere.center)),it.applyMatrix4(w.matrixWorld).applyMatrix4(qe)),Array.isArray(Se)){let be=me.groups;for(let De=0,Be=be.length;De<Be;De++){let Re=be[De],ot=Se[Re.materialIndex];ot&&ot.visible&&y.push(w,me,ot,z,it.z,Re)}}else Se.visible&&y.push(w,me,Se,z,it.z,null)}}let se=w.children;for(let me=0,Se=se.length;me<Se;me++)Kh(se[me],N,z,G)}function rf(w,N,z,G){let{opaque:F,transmissive:se,transparent:me}=w;_.setupLightsView(z),ee===!0&&Te.setGlobalState(E.clippingPlanes,z),G&&we.viewport(V.copy(G)),F.length>0&&Pa(F,N,z),se.length>0&&Pa(se,N,z),me.length>0&&Pa(me,N,z),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function of(w,N,z,G){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[G.id]===void 0&&(_.state.transmissionRenderTarget[G.id]=new ui(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?Ns:ei,minFilter:cs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let se=_.state.transmissionRenderTarget[G.id],me=G.viewport||V;se.setSize(me.z*E.transmissionResolutionScale,me.w*E.transmissionResolutionScale);let Se=E.getRenderTarget(),be=E.getActiveCubeFace(),De=E.getActiveMipmapLevel();E.setRenderTarget(se),E.getClearColor(X),ae=E.getClearAlpha(),ae<1&&E.setClearColor(16777215,.5),E.clear(),et&&re.render(z);let Be=E.toneMapping;E.toneMapping=Oi;let Re=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),_.setupLightsView(G),ee===!0&&Te.setGlobalState(E.clippingPlanes,G),Pa(w,z,G),We.updateMultisampleRenderTarget(se),We.updateRenderTargetMipmap(se),rt.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let pt=0,Ut=N.length;pt<Ut;pt++){let Nt=N[pt],{object:mt,geometry:Le,material:Ct,group:lt}=Nt;if(Ct.side===Qt&&mt.layers.test(G.layers)){let En=Ct.side;Ct.side=bn,Ct.needsUpdate=!0,af(mt,z,G,Le,Ct,lt),Ct.side=En,Ct.needsUpdate=!0,ot=!0}}ot===!0&&(We.updateMultisampleRenderTarget(se),We.updateRenderTargetMipmap(se))}E.setRenderTarget(Se,be,De),E.setClearColor(X,ae),Re!==void 0&&(G.viewport=Re),E.toneMapping=Be}function Pa(w,N,z){let G=N.isScene===!0?N.overrideMaterial:null;for(let F=0,se=w.length;F<se;F++){let me=w[F],{object:Se,geometry:be,group:De}=me,Be=me.material;Be.allowOverride===!0&&G!==null&&(Be=G),Se.layers.test(z.layers)&&af(Se,N,z,be,Be,De)}}function af(w,N,z,G,F,se){w.onBeforeRender(E,N,z,G,F,se),w.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(E,N,z,G,w,se),F.transparent===!0&&F.side===Qt&&F.forceSinglePass===!1?(F.side=bn,F.needsUpdate=!0,E.renderBufferDirect(z,N,G,F,w,se),F.side=Pi,F.needsUpdate=!0,E.renderBufferDirect(z,N,G,F,w,se),F.side=Qt):E.renderBufferDirect(z,N,G,F,w,se),w.onAfterRender(E,N,z,G,F,se)}function La(w,N,z){N.isScene!==!0&&(N=sn);let G=Ce.get(w),F=_.state.lights,se=_.state.shadowsArray,me=F.state.version,Se=H.getParameters(w,F.state,se,N,z),be=H.getProgramCacheKey(Se),De=G.programs;G.environment=w.isMeshStandardMaterial?N.environment:null,G.fog=N.fog,G.envMap=(w.isMeshStandardMaterial?v:R).get(w.envMap||G.environment),G.envMapRotation=G.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,De===void 0&&(w.addEventListener("dispose",Ve),De=new Map,G.programs=De);let Be=De.get(be);if(Be!==void 0){if(G.currentProgram===Be&&G.lightsStateVersion===me)return lf(w,Se),Be}else Se.uniforms=H.getUniforms(w),w.onBeforeCompile(Se,E),Be=H.acquireProgram(Se,be),De.set(be,Be),G.uniforms=Se.uniforms;let Re=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Re.clippingPlanes=Te.uniform),lf(w,Se),G.needsLights=Em(w),G.lightsStateVersion=me,G.needsLights&&(Re.ambientLightColor.value=F.state.ambient,Re.lightProbe.value=F.state.probe,Re.directionalLights.value=F.state.directional,Re.directionalLightShadows.value=F.state.directionalShadow,Re.spotLights.value=F.state.spot,Re.spotLightShadows.value=F.state.spotShadow,Re.rectAreaLights.value=F.state.rectArea,Re.ltc_1.value=F.state.rectAreaLTC1,Re.ltc_2.value=F.state.rectAreaLTC2,Re.pointLights.value=F.state.point,Re.pointLightShadows.value=F.state.pointShadow,Re.hemisphereLights.value=F.state.hemi,Re.directionalShadowMap.value=F.state.directionalShadowMap,Re.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Re.spotShadowMap.value=F.state.spotShadowMap,Re.spotLightMatrix.value=F.state.spotLightMatrix,Re.spotLightMap.value=F.state.spotLightMap,Re.pointShadowMap.value=F.state.pointShadowMap,Re.pointShadowMatrix.value=F.state.pointShadowMatrix),G.currentProgram=Be,G.uniformsList=null,Be}function cf(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=Nr.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function lf(w,N){let z=Ce.get(w);z.outputColorSpace=N.outputColorSpace,z.batching=N.batching,z.batchingColor=N.batchingColor,z.instancing=N.instancing,z.instancingColor=N.instancingColor,z.instancingMorph=N.instancingMorph,z.skinning=N.skinning,z.morphTargets=N.morphTargets,z.morphNormals=N.morphNormals,z.morphColors=N.morphColors,z.morphTargetsCount=N.morphTargetsCount,z.numClippingPlanes=N.numClippingPlanes,z.numIntersection=N.numClipIntersection,z.vertexAlphas=N.vertexAlphas,z.vertexTangents=N.vertexTangents,z.toneMapping=N.toneMapping}function wm(w,N,z,G,F){N.isScene!==!0&&(N=sn),We.resetTextureUnits();let se=N.fog,me=G.isMeshStandardMaterial?N.environment:null,Se=M===null?E.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Es,be=(G.isMeshStandardMaterial?v:R).get(G.envMap||me),De=G.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Be=!!z.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Re=!!z.morphAttributes.position,ot=!!z.morphAttributes.normal,pt=!!z.morphAttributes.color,Ut=Oi;G.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(Ut=E.toneMapping);let Nt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,mt=Nt!==void 0?Nt.length:0,Le=Ce.get(G),Ct=_.state.lights;if(ee===!0&&(_e===!0||w!==O)){let pn=w===O&&G.id===D;Te.setState(G,w,pn)}let lt=!1;G.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Ct.state.version||Le.outputColorSpace!==Se||F.isBatchedMesh&&Le.batching===!1||!F.isBatchedMesh&&Le.batching===!0||F.isBatchedMesh&&Le.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Le.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Le.instancing===!1||!F.isInstancedMesh&&Le.instancing===!0||F.isSkinnedMesh&&Le.skinning===!1||!F.isSkinnedMesh&&Le.skinning===!0||F.isInstancedMesh&&Le.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Le.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Le.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Le.instancingMorph===!1&&F.morphTexture!==null||Le.envMap!==be||G.fog===!0&&Le.fog!==se||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==Te.numPlanes||Le.numIntersection!==Te.numIntersection)||Le.vertexAlphas!==De||Le.vertexTangents!==Be||Le.morphTargets!==Re||Le.morphNormals!==ot||Le.morphColors!==pt||Le.toneMapping!==Ut||Le.morphTargetsCount!==mt)&&(lt=!0):(lt=!0,Le.__version=G.version);let En=Le.currentProgram;lt===!0&&(En=La(G,N,F));let Qs=!1,An=!1,no=!1,It=En.getUniforms(),yn=Le.uniforms;if(we.useProgram(En.program)&&(Qs=!0,An=!0,no=!0),G.id!==D&&(D=G.id,An=!0),Qs||O!==w){we.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),It.setValue(L,"projectionMatrix",w.projectionMatrix),It.setValue(L,"viewMatrix",w.matrixWorldInverse);let vn=It.map.cameraPosition;vn!==void 0&&vn.setValue(L,Ae.setFromMatrixPosition(w.matrixWorld)),bt.logarithmicDepthBuffer&&It.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&It.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),O!==w&&(O=w,An=!0,no=!0)}if(F.isSkinnedMesh){It.setOptional(L,F,"bindMatrix"),It.setOptional(L,F,"bindMatrixInverse");let pn=F.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),It.setValue(L,"boneTexture",pn.boneTexture,We))}F.isBatchedMesh&&(It.setOptional(L,F,"batchingTexture"),It.setValue(L,"batchingTexture",F._matricesTexture,We),It.setOptional(L,F,"batchingIdTexture"),It.setValue(L,"batchingIdTexture",F._indirectTexture,We),It.setOptional(L,F,"batchingColorTexture"),F._colorsTexture!==null&&It.setValue(L,"batchingColorTexture",F._colorsTexture,We));let zn=z.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&Ne.update(F,z,En),(An||Le.receiveShadow!==F.receiveShadow)&&(Le.receiveShadow=F.receiveShadow,It.setValue(L,"receiveShadow",F.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(yn.envMap.value=be,yn.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&N.environment!==null&&(yn.envMapIntensity.value=N.environmentIntensity),yn.dfgLUT!==void 0&&(yn.dfgLUT.value=Cy()),An&&(It.setValue(L,"toneMappingExposure",E.toneMappingExposure),Le.needsLights&&Tm(yn,no),se&&G.fog===!0&&Ee.refreshFogUniforms(yn,se),Ee.refreshMaterialUniforms(yn,G,he,oe,_.state.transmissionRenderTarget[w.id]),Nr.upload(L,cf(Le),yn,We)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Nr.upload(L,cf(Le),yn,We),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&It.setValue(L,"center",F.center),It.setValue(L,"modelViewMatrix",F.modelViewMatrix),It.setValue(L,"normalMatrix",F.normalMatrix),It.setValue(L,"modelMatrix",F.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let pn=G.uniformsGroups;for(let vn=0,jh=pn.length;vn<jh;vn++){let bs=pn[vn];pe.update(bs,En),pe.bind(bs,En)}}return En}function Tm(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function Em(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(w,N,z){let G=Ce.get(w);G.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ce.get(w.texture).__webglTexture=N,Ce.get(w.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:z,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){let z=Ce.get(w);z.__webglFramebuffer=N,z.__useDefaultFramebuffer=N===void 0};let Am=L.createFramebuffer();this.setRenderTarget=function(w,N=0,z=0){M=w,U=N,T=z;let G=!0,F=null,se=!1,me=!1;if(w){let be=Ce.get(w);if(be.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(L.FRAMEBUFFER,null),G=!1;else if(be.__webglFramebuffer===void 0)We.setupRenderTarget(w);else if(be.__hasExternalTextures)We.rebindTextures(w,Ce.get(w.texture).__webglTexture,Ce.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Re=w.depthTexture;if(be.__boundDepthTexture!==Re){if(Re!==null&&Ce.has(Re)&&(w.width!==Re.image.width||w.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(w)}}let De=w.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(me=!0);let Be=Ce.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Be[N])?F=Be[N][z]:F=Be[N],se=!0):w.samples>0&&We.useMultisampledRTT(w)===!1?F=Ce.get(w).__webglMultisampledFramebuffer:Array.isArray(Be)?F=Be[z]:F=Be,V.copy(w.viewport),W.copy(w.scissor),Z=w.scissorTest}else V.copy(ft).multiplyScalar(he).floor(),W.copy(xt).multiplyScalar(he).floor(),Z=gt;if(z!==0&&(F=Am),we.bindFramebuffer(L.FRAMEBUFFER,F)&&G&&we.drawBuffers(w,F),we.viewport(V),we.scissor(W),we.setScissorTest(Z),se){let be=Ce.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,be.__webglTexture,z)}else if(me){let be=N;for(let De=0;De<w.textures.length;De++){let Be=Ce.get(w.textures[De]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+De,Be.__webglTexture,z,be)}}else if(w!==null&&z!==0){let be=Ce.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,be.__webglTexture,z)}D=-1},this.readRenderTargetPixels=function(w,N,z,G,F,se,me,Se=0){if(!(w&&w.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Ce.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&me!==void 0&&(be=be[me]),be){we.bindFramebuffer(L.FRAMEBUFFER,be);try{let De=w.textures[Se],Be=De.format,Re=De.type;if(!bt.textureFormatReadable(Be)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!bt.textureTypeReadable(Re)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-G&&z>=0&&z<=w.height-F&&(w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Se),L.readPixels(N,z,G,F,ze.convert(Be),ze.convert(Re),se))}finally{let De=M!==null?Ce.get(M).__webglFramebuffer:null;we.bindFramebuffer(L.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(w,N,z,G,F,se,me,Se=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Ce.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&me!==void 0&&(be=be[me]),be)if(N>=0&&N<=w.width-G&&z>=0&&z<=w.height-F){we.bindFramebuffer(L.FRAMEBUFFER,be);let De=w.textures[Se],Be=De.format,Re=De.type;if(!bt.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!bt.textureTypeReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ot),L.bufferData(L.PIXEL_PACK_BUFFER,se.byteLength,L.STREAM_READ),w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Se),L.readPixels(N,z,G,F,ze.convert(Be),ze.convert(Re),0);let pt=M!==null?Ce.get(M).__webglFramebuffer:null;we.bindFramebuffer(L.FRAMEBUFFER,pt);let Ut=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Id(L,Ut,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ot),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,se),L.deleteBuffer(ot),L.deleteSync(Ut),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,z=0){let G=Math.pow(2,-z),F=Math.floor(w.image.width*G),se=Math.floor(w.image.height*G),me=N!==null?N.x:0,Se=N!==null?N.y:0;We.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,z,0,0,me,Se,F,se),we.unbindTexture()};let Rm=L.createFramebuffer(),Cm=L.createFramebuffer();this.copyTextureToTexture=function(w,N,z=null,G=null,F=0,se=null){se===null&&(F!==0?(Mr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=F,F=0):se=0);let me,Se,be,De,Be,Re,ot,pt,Ut,Nt=w.isCompressedTexture?w.mipmaps[se]:w.image;if(z!==null)me=z.max.x-z.min.x,Se=z.max.y-z.min.y,be=z.isBox3?z.max.z-z.min.z:1,De=z.min.x,Be=z.min.y,Re=z.isBox3?z.min.z:0;else{let zn=Math.pow(2,-F);me=Math.floor(Nt.width*zn),Se=Math.floor(Nt.height*zn),w.isDataArrayTexture?be=Nt.depth:w.isData3DTexture?be=Math.floor(Nt.depth*zn):be=1,De=0,Be=0,Re=0}G!==null?(ot=G.x,pt=G.y,Ut=G.z):(ot=0,pt=0,Ut=0);let mt=ze.convert(N.format),Le=ze.convert(N.type),Ct;N.isData3DTexture?(We.setTexture3D(N,0),Ct=L.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(We.setTexture2DArray(N,0),Ct=L.TEXTURE_2D_ARRAY):(We.setTexture2D(N,0),Ct=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);let lt=L.getParameter(L.UNPACK_ROW_LENGTH),En=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Qs=L.getParameter(L.UNPACK_SKIP_PIXELS),An=L.getParameter(L.UNPACK_SKIP_ROWS),no=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Nt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Nt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,De),L.pixelStorei(L.UNPACK_SKIP_ROWS,Be),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Re);let It=w.isDataArrayTexture||w.isData3DTexture,yn=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){let zn=Ce.get(w),pn=Ce.get(N),vn=Ce.get(zn.__renderTarget),jh=Ce.get(pn.__renderTarget);we.bindFramebuffer(L.READ_FRAMEBUFFER,vn.__webglFramebuffer),we.bindFramebuffer(L.DRAW_FRAMEBUFFER,jh.__webglFramebuffer);for(let bs=0;bs<be;bs++)It&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ce.get(w).__webglTexture,F,Re+bs),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ce.get(N).__webglTexture,se,Ut+bs)),L.blitFramebuffer(De,Be,me,Se,ot,pt,me,Se,L.DEPTH_BUFFER_BIT,L.NEAREST);we.bindFramebuffer(L.READ_FRAMEBUFFER,null),we.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(F!==0||w.isRenderTargetTexture||Ce.has(w)){let zn=Ce.get(w),pn=Ce.get(N);we.bindFramebuffer(L.READ_FRAMEBUFFER,Rm),we.bindFramebuffer(L.DRAW_FRAMEBUFFER,Cm);for(let vn=0;vn<be;vn++)It?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,zn.__webglTexture,F,Re+vn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,zn.__webglTexture,F),yn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,pn.__webglTexture,se,Ut+vn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,pn.__webglTexture,se),F!==0?L.blitFramebuffer(De,Be,me,Se,ot,pt,me,Se,L.COLOR_BUFFER_BIT,L.NEAREST):yn?L.copyTexSubImage3D(Ct,se,ot,pt,Ut+vn,De,Be,me,Se):L.copyTexSubImage2D(Ct,se,ot,pt,De,Be,me,Se);we.bindFramebuffer(L.READ_FRAMEBUFFER,null),we.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else yn?w.isDataTexture||w.isData3DTexture?L.texSubImage3D(Ct,se,ot,pt,Ut,me,Se,be,mt,Le,Nt.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(Ct,se,ot,pt,Ut,me,Se,be,mt,Nt.data):L.texSubImage3D(Ct,se,ot,pt,Ut,me,Se,be,mt,Le,Nt):w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,se,ot,pt,me,Se,mt,Le,Nt.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,se,ot,pt,Nt.width,Nt.height,mt,Nt.data):L.texSubImage2D(L.TEXTURE_2D,se,ot,pt,me,Se,mt,Le,Nt);L.pixelStorei(L.UNPACK_ROW_LENGTH,lt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,En),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Qs),L.pixelStorei(L.UNPACK_SKIP_ROWS,An),L.pixelStorei(L.UNPACK_SKIP_IMAGES,no),se===0&&N.generateMipmaps&&L.generateMipmap(Ct),we.unbindTexture()},this.initRenderTarget=function(w){Ce.get(w).__webglFramebuffer===void 0&&We.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?We.setTextureCube(w,0):w.isData3DTexture?We.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?We.setTexture2DArray(w,0):We.setTexture2D(w,0),we.unbindTexture()},this.resetState=function(){U=0,T=0,M=null,we.reset(),k.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var h={time:0,dt:0,S:null,colliders:[],fields:{},shelves:{},convs:{},pads:{},helpers:[],customers:[],decor:{},icons:{},iconURL:{}};var Ye=(i,e,t)=>i<e?e:i>t?t:i,Or=(i,e,t)=>i+(e-i)*t,_u=(i,e,t,n)=>Or(i,e,1-Math.exp(-t*n)),A=(i=0,e=1)=>i+Math.random()*(e-i),Wn=(i,e)=>Math.floor(A(i,e+1)),Fe=i=>i[Math.floor(Math.random()*i.length)];var fp=i=>1+2.70158*Math.pow(i-1,3)+1.70158*Math.pow(i-1,2);var Vl=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2;function Br(i,e,t){let n=(e-i+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),i+n*t}function Je(i){return i=Math.floor(i),i<1e3?String(i):i<1e6?(i/1e3).toFixed(i<1e4?1:0).replace(/\.0$/,"")+"k":i<1e9?(i/1e6).toFixed(i<1e7?2:1).replace(/\.?0+$/,"")+"M":(i/1e9).toFixed(2).replace(/\.?0+$/,"")+"B"}var T3=new ge;var Bl=new Qe,zl=new qt,Gl=new Bt,gu=new C,bu=new C,$=class{constructor(){this.parts=[]}add(e,t,n=0,s=0,r=0,o=0,a=0,c=0,l=1,u=1,f=1){Gl.set(o,a,c),zl.setFromEuler(Gl),gu.set(n,s,r),bu.set(l,u,f),Bl.compose(gu,zl,bu);let d=e.index?e.toNonIndexed():e.clone();return d.applyMatrix4(Bl),this.parts.push({g:d,c:new ge(t)}),e.dispose(),this}box(e,t,n,s,r,o,a,c,l,u){return this.add(new di(e,t,n),s,r,o,a,c,l,u)}cyl(e,t,n,s,r,o,a,c,l,u,f,d=1,p=1,g=1){return this.add(new rs(e,t,n,s),r,o,a,c,l,u,f,d,p,g)}cone(e,t,n,s,r,o,a,c,l,u){return this.add(new Is(e,t,n),s,r,o,a,c,l,u)}ball(e,t,n,s,r,o,a=1,c=1,l=1,u=0,f=0,d=0){return this.add(new Di(e,t),n,s,r,o,u,f,d,a,c,l)}sphere(e,t,n,s,r,o,a,c=1,l=1,u=1){return this.add(new Ls(e,t,n),s,r,o,a,0,0,0,c,l,u)}dodeca(e,t,n,s,r,o=1,a=1,c=1,l=0){return this.add(new Fo(e,0),t,n,s,r,0,l,0,o,a,c)}torus(e,t,n,s,r,o,a,c,l,u,f){return this.add(new Yo(e,t,n,s),r,o,a,c,l,u,f)}merge(e,t=0,n=0,s=0,r=0,o=1){Gl.set(0,r,0),zl.setFromEuler(Gl),Bl.compose(gu.set(t,n,s),zl,bu.set(o,o,o));for(let a of e.parts){let c=a.g.clone();c.applyMatrix4(Bl),this.parts.push({g:c,c:a.c})}return this}build(){let e=0;for(let o of this.parts)e+=o.g.attributes.position.count;let t=new Float32Array(e*3),n=new Float32Array(e*3),s=0;for(let o of this.parts){let a=o.g.attributes.position;t.set(a.array,s*3);for(let c=0;c<a.count;c++){let l=(s+c)*3;n[l]=o.c.r,n[l+1]=o.c.g,n[l+2]=o.c.b}s+=a.count,o.g.dispose()}this.parts=[];let r=new Mt;return r.setAttribute("position",new Ot(t,3)),r.setAttribute("color",new Ot(n,3)),r.computeVertexNormals(),r.computeBoundingSphere(),r.computeBoundingBox(),r}},hn={vc:new Ht({vertexColors:!0}),scene:new Ht({vertexColors:!0}),tree:new Ht({vertexColors:!0})};function ie(i,e=!0,t=!1,n=hn.vc){let s=new Ge(i,n);return s.castShadow=e,s.receiveShadow=t,s}var Gt=(i,e=!0,t=!1)=>ie(i,e,t,hn.scene),Hl=(i,e=!0,t=!1)=>ie(i,e,t,hn.tree);function yu(i,e,t,n,s,r){i.beginPath(),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()}var Oe=Math.PI,K={grass:9688172,grass2:8833631,sand:15849375,soil:10251078,soilDark:8344373,wood:13864023,woodDark:10906174,woodLight:15380602,leaf:6142807,leafDark:4168264,leafLight:9164395,pine:3119711,pineDark:2325066,trunk:9132604,rock:11776424,white:16250092,red:14828860,orange:15764028,yellow:16174405,cream:16511448,dark:3814192,metal:7107192,brick:13133386,water:6538214},Vi=[16307640,15645846,13933426,11038538,8015411],Hi=[3877408,7029286,14263135,2302755,12080686,15326400,9067067],dp=[15167313,2792847,15320170,9089405,7183813,16032353,11887990,10193876,15699886,6269139],pp=[4020864,4869737,7041116,6182030,8344889,3494e3],Su={carrot(i){i.cone(.1,.42,7,15761196,-.02,.1,0,0,0,Oe/2),i.cyl(.1,.1,.03,7,16095818,.19,.1,0,0,0,Oe/2),i.cone(.035,.2,4,5221962,.3,.12,0,0,0,-Oe/2+.25),i.cone(.035,.18,4,6537818,.29,.08,.04,.4,0,-Oe/2-.25),i.cone(.035,.18,4,4168264,.29,.1,-.05,-.5,0,-Oe/2)},tomato(i){i.ball(.15,1,14828860,0,.13,0,1,.85,1),i.cyl(.075,.06,.025,5,4168264,0,.25,0),i.cyl(.015,.015,.06,4,4168264,0,.28,0)},corn(i){i.cyl(.085,.07,.42,8,16174405,0,.1,0,0,0,Oe/2),i.cone(.1,.34,5,8176476,.16,.12,.05,.35,0,-Oe/2),i.cone(.1,.32,5,6138440,.16,.08,-.05,-.35,0,-Oe/2)},wheat(i){for(let e=0;e<5;e++){let t=.05+e%2*.06,n=-.08+e*.04;i.cyl(.018,.018,.44,4,14925936,0,t,n,0,0,Oe/2),i.ball(.045,0,14263363,.25,t,n,1.8,.8,.8)}i.cyl(.095,.095,.05,8,11879471,-.02,.08,0,0,0,Oe/2,1,1,1.05)},egg(i){i.box(.38,.1,.26,14267530,0,.05,0);for(let e of[-.115,0,.115])for(let t of[-.06,.06])i.ball(.055,1,16774886,e,.12,t,1,1.25,1)},apple(i){i.ball(.14,1,14236213,0,.13,0,1,.92,1),i.cyl(.012,.012,.08,4,7029286,0,.28,0),i.ball(.045,0,6142807,.05,.29,0,1.6,.4,.9)},pumpkin(i){for(let e=0;e<6;e++){let t=e/6*Oe*2;i.ball(.15,1,e%2?15895592:15964984,Math.cos(t)*.085,.16,Math.sin(t)*.085,1,1.05,1)}i.cyl(.03,.04,.12,5,5930298,0,.33,0)},soup(i){i.cyl(.13,.13,.22,10,14172975,0,.11,0),i.cyl(.134,.134,.09,10,16511448,0,.11,0),i.cyl(.12,.125,.05,10,13936714,0,.245,0)},bread(i){i.box(.42,.09,.22,13208139,0,.045,0),i.cyl(.11,.11,.42,8,14260821,0,.1,0,0,0,Oe/2,.75,1,1);for(let e of[-.12,0,.12])i.box(.03,.02,.16,15979162,e,.185,0,0,.5,0)},honey(i){i.cyl(.12,.11,.22,9,15770170,0,.11,0),i.cyl(.124,.124,.08,9,16511448,0,.12,0),i.cyl(.09,.12,.04,9,15770170,0,.24,0),i.cyl(.13,.12,.05,8,14828860,0,.27,0),i.cyl(.07,.07,.02,8,16511448,0,.3,0)},juice(i){i.cyl(.1,.1,.24,8,15905076,0,.12,0),i.cyl(.04,.1,.06,8,15905076,0,.27,0),i.cyl(.042,.042,.05,8,15905076,0,.32,0),i.cyl(.048,.048,.03,8,14236213,0,.355,0),i.cyl(.103,.103,.11,8,9225791,0,.12,0)}},vu={};function Iy(i){if(!vu[i]){let e=new $;Su[i](e),vu[i]=e.build()}return vu[i]}function Wl(i){let e=ie(Iy(i),!0,!1);return e.userData.type=i,e}function Py(i){let e=new $;if(i==="carrot")for(let t=0;t<3;t++)e.cone(.05,.3,4,6142807,Math.cos(t*2.1)*.05,.15,Math.sin(t*2.1)*.05,Math.sin(t*2.1)*.3,0,Math.cos(t*2.1)*.3);else if(i==="tomato")e.ball(.2,0,5221962,0,.2,0,1,1,1);else if(i==="corn")e.cyl(.04,.05,.55,5,7191375,0,.27,0),e.cone(.07,.5,4,6138440,.12,.3,0,0,0,-.7),e.cone(.07,.45,4,8176476,-.1,.3,.05,.2,0,.7);else if(i==="wheat")for(let t=0;t<6;t++)e.cyl(.018,.018,.35,4,8176476,Math.cos(t)*.12,.17,Math.sin(t*1.7)*.12,A(-.15,.15),0,A(-.15,.15));else if(i==="pumpkin")for(let t=0;t<4;t++)e.ball(.16,0,t%2?5221962:7191375,Math.cos(t*1.6)*.18,.1,Math.sin(t*1.6)*.18,1,.45,1);return e.build()}function Ly(i){let e=new $;if(i==="carrot"){for(let t=0;t<5;t++)e.cone(.06,.42,4,t%2?5221962:7193694,Math.cos(t*1.3)*.06,.24,Math.sin(t*1.3)*.06,Math.sin(t*1.3)*.35,0,Math.cos(t*1.3)*.35);e.cyl(.11,.09,.12,7,15761196,0,.05,0)}else if(i==="tomato"){e.cyl(.025,.025,.9,4,9132604,0,.45,-.05),e.ball(.3,0,5221962,0,.36,0,1,1.1,1),e.ball(.2,0,6142807,.12,.62,-.05,1,1,1);let t=[[.2,.3,.2],[-.2,.38,.18],[.05,.5,.27],[.24,.55,.05],[-.15,.2,.22]];for(let[n,s,r]of t)e.ball(.1,1,14828860,n,s,r,1,.9,1)}else if(i==="corn")e.cyl(.045,.06,1.3,5,7191375,0,.65,0),e.cone(.08,.7,4,6138440,.18,.55,0,0,0,-.8),e.cone(.08,.65,4,8176476,-.16,.7,.05,.2,0,.8),e.cone(.07,.5,4,6138440,.02,.9,-.15,-.8,0,0),e.cyl(.07,.06,.32,6,16174405,.1,.75,.08,.3,0,-.35),e.cyl(.065,.055,.28,6,16174405,-.09,.55,.06,.2,0,.4),e.cone(.05,.25,4,14860400,0,1.4,0);else if(i==="wheat")for(let t=0;t<8;t++){let n=Math.cos(t*2.4)*.14*(t%3/2+.4),s=Math.sin(t*2.4)*.14*(t%3/2+.4),r=A(.55,.75);e.cyl(.018,.018,r,4,14136414,n,r/2,s,A(-.12,.12),0,A(-.12,.12)),e.ball(.05,0,15185996,n,r+.06,s,.8,2,.8)}else if(i==="pumpkin"){for(let t=0;t<4;t++)e.ball(.2,0,t%2?5221962:7191375,Math.cos(t*1.6+.4)*.3,.1,Math.sin(t*1.6+.4)*.3,1,.45,1);for(let t=0;t<6;t++){let n=t/6*Oe*2;e.ball(.24,1,t%2?15895592:15964984,Math.cos(n)*.14,.24,Math.sin(n)*.14,1,1,1)}e.cyl(.04,.06,.16,5,5930298,0,.5,0)}return e.build()}var wu={},Mu={};function Tu(i){if(!Mu[i]){let e=wu[i];Mu[i]=e?{young:e.young(),ripe:e.ripe()}:{young:Py(i),ripe:Ly(i)}}return Mu[i]}function ql(){let i=new $;return i.cyl(.14,.2,1.3,6,K.trunk,0,.65,0),i.cyl(.05,.07,.6,5,K.trunk,.25,1.2,0,0,0,-.8),i.ball(.95,1,6142807,0,1.9,0,1,.85,1),i.ball(.6,1,7193694,.5,2.15,.25),i.ball(.55,1,5221962,-.45,2.05,-.2),i.build()}function Xl(){let i=new $,e=[[.75,1.8,.35],[-.6,1.75,.55],[.15,2.35,.75],[-.3,2.3,-.65],[.55,2,-.55],[-.85,2.05,-.1],[.05,1.55,.85]];for(let[t,n,s]of e)i.ball(.13,1,14236213,t,n,s);return i.build()}function mp(i,e,t,n=!0){let s=new $;s.box(i,.14,e,K.soil,0,.07,0);let r=e/t;for(let o=0;o<t;o++){let a=-e/2+r*(o+.5);s.box(i-.3,.04,r*.55,K.soilDark,0,.15,a)}for(let o of[-1,1])for(let a of[-1,1])s.box(.12,.3,.12,K.woodDark,o*i/2,.15,a*e/2);return s.build()}function Un(i={}){let e=i.skin??Vi[0],t=i.shirt??7183813,n=i.pants??4020864,s=i.hair??Hi[0],r=new He,o=new He;r.add(o);let a=new $;a.cyl(.25,.28,.5,9,t,0,.72,0),i.overalls?(a.cyl(.285,.29,.24,9,n,0,.58,0),a.box(.3,.24,.06,n,0,.78,.24),a.box(.05,.3,.05,n,.12,.88,.235,.15,0,0),a.box(.05,.3,.05,n,-.12,.88,.235,.15,0,0),a.ball(.025,0,16174405,.12,.86,.27),a.ball(.025,0,16174405,-.12,.86,.27)):(i.apron&&a.box(.42,.42,.04,16777215,0,.62,.27),a.cyl(.285,.29,.14,9,n,0,.53,0)),a.cyl(.09,.1,.1,6,e,0,.99,0),a.ball(.27,1,e,0,1.24,0,1,.95,1),a.ball(.035,0,2827554,.09,1.26,.245,1,1.25,.6),a.ball(.035,0,2827554,-.09,1.26,.245,1,1.25,.6),a.ball(.045,0,15900832,.16,1.17,.2,1,.6,.4),a.ball(.045,0,15900832,-.16,1.17,.2,1,.6,.4),a.ball(.035,0,e,0,1.2,.27);let c=i.hairStyle??0;i.hat!=="straw"&&i.hat!=="chef"?(a.ball(.285,1,s,0,1.31,-.04,1,.82,1),c===1&&a.ball(.16,1,s,0,1.25,-.3),c===2&&(a.box(.12,.4,.12,s,.24,1.08,-.08),a.box(.12,.4,.12,s,-.24,1.08,-.08)),c===3&&a.box(.5,.42,.18,s,0,1.1,-.18)):a.ball(.28,1,s,0,1.24,-.06,1,.75,1),i.hat==="straw"?(a.cyl(.46,.46,.04,14,15781746,0,1.43,0),a.cyl(.21,.25,.2,12,15980420,0,1.54,0),a.cyl(.255,.255,.06,12,14828860,0,1.47,0)):i.hat==="cap"?(a.ball(.28,1,i.hatColor??2792847,0,1.36,0,1,.6,1),a.box(.32,.03,.22,i.hatColor??2792847,0,1.36,.3)):i.hat==="chef"?(a.cyl(.2,.18,.3,10,16777215,0,1.55,0),a.ball(.24,1,16777215,0,1.75,0,1,.7,1)):i.hat==="sun"&&(a.cyl(.4,.4,.03,14,i.hatColor??15699886,0,1.42,0),a.ball(.24,1,i.hatColor??15699886,0,1.48,0,1,.6,1)),i.backpack&&(a.box(.36,.38,.14,10906174,0,.76,-.31),a.box(.04,.9,.04,9132604,.17,.95,-.38),a.box(.04,.9,.04,9132604,-.17,.95,-.38),a.box(.42,.04,.32,9132604,0,.56,-.45));let l=ie(a.build());o.add(l);let u=(b,x,m,y,_)=>{let S=new $;return S.box(b,x,m,y,0,-x/2,0),_?S.ball(.075,0,e,0,-x-.02,0):S.box(b+.02,.08,m+.08,5980211,0,-x+.02,.04),ie(S.build())},f=u(.15,.42,.17,n,!1),d=u(.15,.42,.17,n,!1);f.position.set(.12,.46,0),d.position.set(-.12,.46,0),r.add(f,d);let p=u(.11,.36,.12,t,!0),g=u(.11,.36,.12,t,!0);return p.position.set(.32,.93,0),g.position.set(-.32,.93,0),p.rotation.z=.12,g.rotation.z=-.12,o.add(p,g),{group:r,root:o,body:l,legL:f,legR:d,armL:p,armR:g}}function xp(i){for(let e of[i.body,i.legL,i.legR,i.armL,i.armR])e.geometry.dispose()}function oa(i=16777215){let e=new $;return e.ball(.2,1,i,0,.26,0,1,.85,1.25),e.ball(.12,1,i,0,.45,.17),e.box(.05,.08,.1,14828860,0,.58,.17),e.cone(.04,.09,4,16169275,0,.44,.3,Oe/2,0,0),e.box(.03,.06,.02,14828860,0,.38,.26),e.cone(.1,.2,4,i,0,.36,-.25,-.9,0,0),e.ball(.02,0,2236962,.08,.48,.24),e.ball(.02,0,2236962,-.08,.48,.24),e.cyl(.015,.015,.12,4,16169275,.07,.06,0),e.cyl(.015,.015,.12,4,16169275,-.07,.06,0),e.build()}function gp(){let i=new $;return i.ball(.22,1,16448250,0,.1,0,1,.7,1.3),i.ball(.13,1,16448250,0,.32,.18),i.box(.12,.04,.14,15964984,0,.3,.32),i.cone(.08,.16,4,16448250,0,.2,-.28,-1,0,0),i.ball(.02,0,2236962,.08,.36,.26),i.ball(.02,0,2236962,-.08,.36,.26),i.build()}function bp(i){let e=new $,t=1.9,n=1.1;for(let r of[-1,1])for(let o of[-1,1])e.box(.1,.7,.1,K.woodDark,r*(t/2-.08),.35,o*(n/2-.08));e.box(t,.08,n,K.wood,0,.72,0),e.box(t+.06,.04,n+.06,K.woodLight,0,.77,0);let s=6;for(let r=0;r<s;r++){let o=r%2?16777215:i;e.box(t/s,.42,.03,o,-t/2+t/s*(r+.5),.5,n/2+.02),e.ball(t/s/2,0,o,-t/2+t/s*(r+.5),.29,n/2+.02,1,.35,.15)}return e.box(.03,.42,n,i,t/2+.02,.5,0),e.box(.03,.42,n,i,-t/2-.02,.5,0),e.box(.06,1.1,.06,K.woodDark,t/2-.05,.85,n/2-.05),e.build()}function $l(){let i=new $;i.box(1.5,.82,.85,K.wood,0,.41,0),i.box(1.6,.06,.95,K.woodLight,0,.85,0);for(let e=0;e<4;e++)i.box(.03,.7,.02,K.woodDark,-.6+e*.4,.42,.43);i.box(.5,.26,.4,6122357,-.2,1.01,0),i.box(.42,.18,.06,2765368,-.2,1.23,-.08,-.4,0,0),i.box(.36,.1,.05,10216058,-.2,1.24,-.06,-.4,0,0);for(let e=0;e<3;e++)for(let t=0;t<2;t++)i.box(.08,.03,.08,16250092,-.34+e*.12,1.15,.06+t*.1);return i.cyl(.08,.1,.06,10,13936714,.4,.91,.1),i.ball(.07,1,16174405,.4,.96,.1,1,.8,1),i.cyl(.03,.03,2.2,6,15658734,.85,1.1,.45),i.cone(.62,.28,10,14828860,.85,2.3,.45),i.cone(.34,.15,10,16777215,.85,2.46,.45),i.ball(.05,0,16777215,.85,2.55,.45),i.build()}function Yl(){let i=new $;return i.box(.36,.035,.18,6076508,0,.0175,0),i.box(.12,.037,.12,9427087,0,.0185,0),i.box(.37,.036,.03,4168264,0,.018,0),i.build()}function _p(){let i=new $;return i.box(1.6,.04,1.2,4889690,0,.02,0),i.box(1.45,.045,1.05,6076508,0,.022,0),i.build()}function yp(i=1.1,e=.9){let t=new $;for(let n of[-e/2+.06,0,e/2-.06])t.box(i,.06,.12,K.woodDark,0,.03,n);for(let n=0;n<5;n++)t.box(.16,.04,e,K.wood,-i/2+.08+n*((i-.16)/4),.08,0);return t.build()}function vp(i=1.2,e=.9){let t=new $;for(let n of[-1,1])for(let s of[-1,1])t.box(.08,.5,.08,K.woodDark,n*(i/2-.08),.25,s*(e/2-.08));return t.box(i,.07,e,K.wood,0,.53,0),t.build()}function Zl(){let i=new $;for(let e=0;e<10;e++){let t=e/10*Oe*2;i.dodeca(.17,10263186,Math.cos(t)*.95,.1,Math.sin(t)*.95,1,.7,1,t)}i.cyl(.07,.07,1.2,5,K.trunk,0,.1,0,0,.6,Oe/2),i.cyl(.07,.07,1.2,5,K.trunk,0,.1,0,0,-.6,Oe/2),i.cyl(.62,.45,.45,12,4868687,0,.75,0),i.cyl(.45,.25,.25,12,4868687,0,.42,0),i.cyl(.6,.62,.18,12,4868687,0,1.05,0),i.torus(.62,.05,5,16,3881792,0,1.13,0,Oe/2,0,0),i.cyl(.56,.56,.04,12,14700602,0,1.1,0);for(let e=0;e<3;e++){let t=e/3*Oe*2+.5;i.cyl(.05,.05,.5,5,3881792,Math.cos(t)*.5,.22,Math.sin(t)*.5,Math.sin(t)*.3,0,-Math.cos(t)*.3)}return i.cyl(.025,.025,.9,5,K.woodDark,.25,1.35,-.1,.2,0,-.5),i.build()}function Mp(){let i=new $;return i.cone(.22,.45,5,16756794,0,.3,0),i.cone(.13,.3,5,16769658,.05,.25,.08),i.cone(.12,.28,5,16742970,-.12,.22,-.05),i.build()}function Jl(){let i=new $;i.box(2.1,.55,1.9,12170408,0,.275,0),i.ball(1,1,K.brick,0,.55,0,1,.85,.95);for(let e=0;e<9;e++){let t=e/9*Oe*2;i.box(.25,.12,.08,14254175,Math.cos(t)*.8,1.05+e%2*.2,Math.sin(t)*.8,0,-t,0)}i.box(.7,.55,.3,11096891,0,.85,.86),i.box(.5,.4,.1,2759960,0,.83,1),i.cyl(.16,.18,.9,8,11096891,.3,1.6,-.35),i.cyl(.19,.19,.08,8,9061168,.3,2.06,-.35),i.box(.3,.3,.6,K.woodDark,-1.2,.15,.4);for(let e=0;e<3;e++)i.cyl(.07,.07,.6,5,K.trunk,-1.2,.36+e*.1,.4-.12+e*.12,Oe/2,0,0);return i.build()}function Sp(){let i=new $;return i.box(.46,.36,.05,16751162,0,.83,1.06),i.build()}function zr(i=14236213,e=11038783,t=12091466){let n=new $;n.cyl(.55,.5,.35,12,e,0,.18,0),n.cyl(.6,.55,.35,12,t,0,.53,0),n.cyl(.55,.6,.3,12,e,0,.85,0);for(let s of[.25,.72])n.torus(.6,.035,4,16,5988195,0,s,0,Oe/2,0,0);return n.box(.12,2.1,.12,K.woodDark,.72,1.05,0),n.box(.12,2.1,.12,K.woodDark,-.72,1.05,0),n.box(1.6,.16,.18,K.woodDark,0,2.05,0),n.cyl(.06,.06,1,6,7107192,0,1.5,0),n.cyl(.45,.45,.1,12,K.woodLight,0,1.05,0),n.box(.9,.05,.05,7107192,0,1.85,0),n.box(.18,.08,.35,7107192,0,.35,.62),n.ball(.2,0,i,.2,1.12,.1,1,.5,1),n.build()}function wp(){let i=new $;i.box(2.4,1.4,2,13653823,0,.9,0),i.box(2.5,.2,2.1,K.woodDark,0,.1,0),i.box(1.75,.1,2.3,16250092,.64,2.1,0,0,0,-.6435),i.box(1.75,.1,2.3,16250092,-.64,2.1,0,0,0,.6435),i.cyl(1.4,1.4,2,3,13653823,0,1.9,0,-Oe/2,0,0,1,1,.43),i.box(.6,.7,.05,5978666,0,.6,1.02),i.box(.7,.06,1,K.wood,0,.22,1.4,.35,0,0);for(let e of[-.8,.8])i.box(.4,.4,.05,16643015,e,1.05,1.02),i.box(.46,.06,.06,16250092,e,1.05,1.04),i.box(.06,.46,.06,16250092,e,1.05,1.04);return i.box(.08,1.4,.05,16250092,1.22,.9,0,0,Oe/2,.6),i.box(.08,1.4,.05,16250092,1.22,.9,0,0,Oe/2,-.6),i.build()}function Tp(){let i=new $;i.box(1.3,.22,1,K.woodDark,0,.11,0),i.box(1.2,.08,.9,15320170,0,.24,0);for(let e=0;e<10;e++)i.box(.3,.03,.04,16177029,A(-.5,.5),.29,A(-.35,.35),0,A(0,Oe),0);return i.build()}function Kl(){let n=new He,s=new He;n.add(s);let r=new $;r.box(.4,.34,.7,14256965,0,.5,0),r.box(.34,.1,.56,16312265,0,.34,.03),r.box(.42,.07,.12,14828860,0,.68,.3),r.ball(.05,0,16174405,0,.62,.37);let o=ie(r.build(),!0,!1);s.add(o);let a=new He;a.position.set(0,.78,.4);let c=new $;c.box(.38,.34,.36,14256965,0,0,0),c.box(.22,.15,.2,16312265,0,-.07,.24),c.box(.08,.06,.05,3814192,0,-.02,.35),c.box(.24,.08,.04,16312265,0,-.12,.17);for(let g of[-1,1])c.cone(.09,.2,4,14256965,g*.12,.24,-.04,0,Oe/4,g*-.2),c.cone(.05,.12,4,16312265,g*.12,.23,-0,0,Oe/4,g*-.2),c.box(.05,.06,.03,3814192,g*.1,.05,.18);a.add(ie(c.build(),!0,!1)),s.add(a);let l=new He;l.position.set(0,.62,-.34);let u=new $;u.torus(.11,.055,5,9,14256965,0,.1,-.02,0,Oe/2,0),u.ball(.06,0,16312265,0,.18,.06),l.add(ie(u.build(),!0,!1)),s.add(l);let f=new $;f.box(.12,.36,.12,14256965,0,-.18,0),f.box(.13,.07,.15,16312265,0,-.34,.02);let d=f.build(),p=[];for(let[g,b]of[[-.12,.24],[.12,.24],[-.12,-.24],[.12,-.24]]){let x=new He;x.position.set(g,.38,b),x.add(ie(d,!0,!1)),s.add(x),p.push(x)}return{group:n,root:s,body:o,head:a,tail:l,legs:p}}function Ep(){let i=new $;return i.box(1.1,.75,1,13133386,0,.375,0),i.box(1.16,.06,1.06,K.woodDark,0,.03,0),i.cyl(.62,.62,1.2,3,8215108,0,.94,0,-Oe/2,0,-Oe/2,1,1,.5),i.box(.42,.5,.04,3814192,0,.27,.5),i.cyl(.21,.21,.04,10,3814192,0,.52,.5,Oe/2,0,0),i.box(.36,.12,.03,K.cream,0,.92,.53),i.cyl(.2,.16,.1,10,5214168,.75,.05,.45),i.cyl(.16,.16,.02,10,13208139,.75,.1,.45),i.build()}function jl(){let i=new $;for(let[e,t]of[[-.32,-.25],[.32,-.25],[-.32,.25],[.32,.25]])i.box(.08,.32,.08,K.woodDark,e,.16,t);return i.box(.85,.06,.75,K.woodDark,0,.35,0),i.box(.76,.36,.66,15984335,0,.56,0),i.box(.8,.05,.7,15320170,0,.76,0),i.box(.76,.3,.66,15984335,0,.93,0),i.box(.9,.08,.8,13133386,0,1.12,0),i.box(.3,.05,.04,3814192,0,.42,.34),i.build()}function Ap(){let i=new $;i.box(1.3,.08,.95,K.wood,0,.62,0);for(let[e,t]of[[-.55,-.38],[.55,-.38],[-.55,.38],[.55,.38]])i.box(.08,.6,.08,K.woodDark,e,.3,t);return i.box(1.1,.04,.75,15320170,0,.68,0),i.build()}function Rp(){let i=new $;return i.ball(.06,0,16174405,0,0,0,1,.85,1.25),i.box(.125,.03,.03,3814192,0,.02,.01),i.box(.06,.012,.07,16777215,.05,.05,0,0,0,.4),i.box(.06,.012,.07,16777215,-.05,.05,0,0,0,-.4),i.build()}function Ql(){let i=new $;i.cyl(.03,.035,.36,5,4168264,0,-.18,0);for(let e=0;e<4;e++){let t=e/4*Oe*2+Oe/4,n=Math.cos(t),s=Math.sin(t),r=e%2?4173388:5620826;i.ball(.15,1,r,n*.21-s*.1,0,s*.21+n*.1,1,.3,1),i.ball(.15,1,r,n*.21+s*.1,0,s*.21-n*.1,1,.3,1),i.ball(.11,1,r,n*.11,0,s*.11,1,.3,1),i.ball(.05,0,13234344,n*.17,.035,s*.17,1,.3,1)}return i.ball(.05,1,4168264,0,.02,0),i.build()}function Jt(i,e,t,n,s,r=15047523,o=0){let a=Math.hypot(n-e,s-t),c=Math.max(1,Math.round(a/1.4)),l=Math.atan2(s-t,n-e);for(let d=0;d<=c;d++){let p=d/c;i.box(.14,.75,.14,r,e+(n-e)*p,.37,t+(s-t)*p,0,-l,0),i.box(.16,.06,.16,15775109,e+(n-e)*p,.76,t+(s-t)*p,0,-l,0)}let u=(e+n)/2,f=(t+s)/2;i.box(a,.1,.06,r,u,.55,f,0,-l,0),i.box(a,.1,.06,r,u,.3,f,0,-l,0)}function eh(){let i=new $,e=5214168,t=3830453;i.box(4.2,.35,1.7,3817284,0,.55,0),i.box(1.3,1.1,1.7,e,-1.05,1.25,0),i.box(.9,.55,1.68,e,-1.95,.95,0),i.box(.04,.5,1.4,12576511,-1.71,1.45,0),i.box(.9,.45,.04,12576511,-1,1.45,.86),i.box(.9,.45,.04,12576511,-1,1.45,-.86),i.box(1.35,.08,1.75,t,-1.05,1.84,0),i.box(.06,.18,1.5,14278112,-2.42,.8,0),i.box(.05,.12,.25,16773808,-2.41,1,.6),i.box(.05,.12,.25,16773808,-2.41,1,-.6),i.box(2.4,.12,1.7,9132604,.75,.78,0),i.box(2.4,.5,.08,K.wood,.75,1.05,.81),i.box(2.4,.5,.08,K.wood,.75,1.05,-.81),i.box(.08,.5,1.7,K.wood,1.95,1.05,0),i.box(.08,.5,1.7,K.wood,-.42,1.05,0);for(let n of[-1.6,1.3])for(let s of[-.85,.85])i.cyl(.38,.38,.25,12,2763310,n,.38,s,Oe/2,0,0),i.cyl(.18,.18,.27,8,14278112,n,.38,s,Oe/2,0,0);return i.build()}function Cp(){let i=new $;i.box(1,.8,.8,5216858,0,.4,0),i.box(1.08,.1,.88,4161352,0,.85,-.05,-.25,0,0),i.ball(.12,0,9164395,0,.45,.41,1.5,1,.3),i.box(.03,.2,.03,4161352,0,.43,.42,0,0,.5);for(let e of[-.42,.42])i.cyl(.08,.08,.05,8,2236962,e,.08,.36,Oe/2,0,0);return i.build()}function th(){let i=new $;i.box(4.2,2.4,3.4,16511448,0,1.2,0),i.box(4.4,.25,3.6,12170408,0,.12,0),i.box(4.7,.18,2.6,13653823,0,3.16,.95,-.661,0,0),i.box(4.7,.18,2.6,13653823,0,3.16,-.95,.661,0,0),i.cyl(2.08,2.08,4.2,3,16511448,0,2.867,0,-Oe/2,0,-Oe/2,1,1,.449),i.box(.45,1.1,.45,11096891,1.2,3.6,-.5),i.box(.8,1.3,.06,9132604,0,.75,1.72),i.ball(.05,0,16174405,.25,.75,1.76);for(let e of[-1.4,1.4]){i.box(.8,.7,.05,12576511,e,1.55,1.71),i.box(.9,.08,.08,16777215,e,1.55,1.74),i.box(.08,.8,.08,16777215,e,1.55,1.74),i.box(.95,.12,.3,9132604,e,1.15,1.85);for(let t=0;t<4;t++)i.ball(.09,0,Fe([15699886,16174405,15167313,16777215]),e-.33+t*.22,1.27,1.85)}return i.box(2,.12,1.2,K.wood,0,.3,2.2),i.box(.1,1.6,.1,K.woodDark,-.9,1.05,2.7),i.box(.1,1.6,.1,K.woodDark,.9,1.05,2.7),i.box(2.2,.1,1.4,9132604,0,1.9,2.2,.15,0,0),i.build()}function Eu(i,e,t,n=1,s=K.pine,r=K.pineDark){i.cyl(.15*n,.22*n,.8*n,5,K.trunk,e,.4*n,t),i.cone(1.1*n,1.5*n,7,r,e,1.3*n,t,0,A(0,3),0),i.cone(.85*n,1.3*n,7,s,e,2*n,t,0,A(0,3),0),i.cone(.6*n,1.1*n,7,r,e,2.65*n,t,0,A(0,3),0)}function Gr(i,e,t,n=1){i.cyl(.14*n,.2*n,1.2*n,5,K.trunk,e,.6*n,t);let s=Fe([6142807,7193694,5221962,8176476]);i.ball(.95*n,1,s,e,1.8*n,t,1,.9,1),i.ball(.6*n,1,8835947,e+.35*n,2.15*n,t+.3*n)}function Hs(i,e,t,n=1){i.ball(.5*n,1,6142807,e,.35*n,t,1.2,.8,1),i.ball(.35*n,1,7193694,e+.3*n,.45*n,t+.1*n)}function Nn(i,e,t,n){i.cyl(.015,.015,.25,3,5221962,e,.12,t),i.ball(.07,0,n,e,.27,t,1,.6,1),i.ball(.03,0,16174405,e,.3,t)}function nh(i,e,t){for(let n=0;n<3;n++)i.cone(.05,A(.2,.35),3,Fe([6991180,7912277,5939523]),e+A(-.08,.08),.1,t+A(-.08,.08),A(-.3,.3),0,A(-.3,.3))}function _n(i,e,t,n=1){i.dodeca(.35*n,Fe([11776424,10855322,12763318]),e,.15*n,t,1.2,.7,1,A(0,3))}function Ip(i,e,t){i.cyl(.06,.08,2.2,6,4869717,e,1.1,t),i.box(.3,.06,.3,4869717,e,2.55,t),i.cone(.26,.2,4,4869717,e,2.68,t,0,Oe/4,0),i.box(.14,.05,.14,4869717,e,2.18,t)}function Pp(i,e,t){i.box(.2,.3,.2,16777215,e,2.37,t)}function ih(){let i=new $;i.cyl(1.4,1.5,.5,14,13223354,0,.25,0),i.cyl(1.2,1.2,.06,14,K.water,0,.46,0),i.cyl(.2,.28,1,8,13223354,0,.9,0),i.cyl(.6,.25,.25,12,13223354,0,1.45,0),i.cyl(.5,.5,.04,12,K.water,0,1.56,0),i.cyl(.08,.1,.35,6,13223354,0,1.75,0);for(let e=0;e<8;e++){let t=e/8*Oe*2;Nn(i,Math.cos(t)*1.75,Math.sin(t)*1.75,Fe([15699886,16174405,16777215,15167313]))}return i.build()}function sh(){let i=new $;i.cyl(3.1,3.2,.1,18,12170408,0,.05,0,0,0,0,1.3,1,1),i.cyl(2.85,2.85,.12,18,K.water,0,.08,0,0,0,0,1.3,1,1);for(let e=0;e<14;e++){let t=e/14*Oe*2;_n(i,Math.cos(t)*3.9*1,Math.sin(t)*3,A(.5,.8))}for(let e=0;e<5;e++)i.cyl(.35,.35,.03,8,5221962,A(-2.5,2.5),.15,A(-1.8,1.8));for(let e=0;e<6;e++)i.cyl(.02,.02,.9,3,5930298,-3.3+A(-.3,.3),.45,A(-1,1));return i.build()}function rh(){let i=new $;for(let[e,t]of[[-1.4,0],[1.4,0]]){i.box(2,.3,1.4,K.woodDark,e,.15,t),i.box(1.85,.06,1.25,K.soil,e,.3,t);for(let n=0;n<14;n++)Nn(i,e+A(-.8,.8),t+A(-.5,.5),Fe([15699886,16174405,16777215,15167313,10193876]))}i.box(1.6,.08,.5,K.wood,0,.45,1.6),i.box(1.6,.4,.08,K.wood,0,.7,1.82);for(let e of[-.7,.7])i.box(.08,.45,.45,K.woodDark,e,.22,1.6);for(let e of[-.9,.9])i.box(.1,2.2,.1,16250092,e,1.1,-1.2);i.torus(.9,.06,4,12,16250092,0,2.2,-1.2,0,0,0);for(let e=0;e<12;e++){let t=e/12*Oe;i.ball(.12,0,e%3?6142807:15699886,Math.cos(t)*.9,2.2+Math.sin(t)*.9,-1.2)}return i.build()}function Vr(){let i=new $;return i.cyl(1,1.5,4.6,8,15262160,0,2.3,0),i.cyl(1.6,1.6,.2,8,12170408,0,.1,0),i.cone(1.35,1.6,8,13653823,0,5.4,0),i.box(.7,1.1,.06,9132604,0,.6,1.37,-.08,0,0),i.box(.45,.45,.06,12576511,0,2.8,1.18,-.1,0,0),i.box(.45,.45,.06,12576511,0,3.9,1.05,-.1,0,0),i.cyl(.18,.18,.6,8,5988195,0,4.7,1.05,Oe/2,0,0),i.build()}function Hr(){let i=new $;for(let e=0;e<4;e++){let t=e/4*Oe*2;i.box(.12,3,.08,9132604,Math.sin(t)*1.5,Math.cos(t)*1.5,0,0,0,-t),i.box(.6,2.4,.03,16250092,Math.sin(t)*1.65+Math.cos(t)*.35,Math.cos(t)*1.65-Math.sin(t)*.35,.02,0,0,-t)}return i.cyl(.22,.22,.2,8,5988195,0,0,.05,Oe/2,0,0),i.build()}function Lp(i){let e=new $;return e.box(.18,.01,.14,i,.1,0,.02),e.box(.12,.01,.1,i,.07,0,-.1),e.build()}function kp(){let i=new $;return i.cone(.32,.5,4,16765503,0,0,0,Oe,Oe/4,0),i.cyl(.13,.13,.45,6,16765503,0,.45,0),i.build()}function Dp(){return new Xo(.09,0)}var Gs,Vs;function Up(i,e,t=128,n=-.6,s=.5,r=.92){if(!Gs){Gs=new ki,Gs.add(new Ui(16777215,12175776,2.4));let f=new Ni(16777215,2);f.position.set(2,5,4),Gs.add(f),Vs=new Ft(28,1,.01,200)}Gs.add(e),e.updateMatrixWorld(!0);let a=new Vn().setFromObject(e).getBoundingSphere(new Qn),c=a.radius/Math.sin(zi.degToRad(14))*(1/r),l=a.center;Vs.position.set(l.x+Math.sin(n)*Math.cos(s)*c,l.y+Math.sin(s)*c,l.z+Math.cos(n)*Math.cos(s)*c),Vs.lookAt(l),Vs.near=c*.1,Vs.far=c*3,Vs.updateProjectionMatrix(),i.setRenderTarget(null),i.setClearColor(0,0),i.clear(),i.render(Gs,Vs);let u=document.createElement("canvas");return u.width=u.height=t,u.getContext("2d").drawImage(i.domElement,0,0,t,t),Gs.remove(e),u}var ye=Math.PI;function Np(i,e,t,n=0,s=.075){i.ball(.1,1,e,n,s,0,2.1,.78,.72),i.ball(.07,1,t,n+.02,s-.03,0,2.2,.5,.8),i.cone(.085,.14,4,e,n-.26,s,0,0,0,ye/2,1,1,.35),i.cone(.04,.09,3,e,n-.02,s+.09,0,0,0,-.2),i.ball(.018,0,2236962,n+.16,s+.025,.055),i.ball(.018,0,2236962,n+.16,s+.025,-.055)}function Fp(i,e,t,n,s=.26){i.cyl(.095,.1,s,9,e,0,s/2,0),i.cyl(.045,.095,.07,9,e,0,s+.035,0),i.cyl(.046,.046,.05,8,e,0,s+.09,0),i.cyl(.052,.052,.03,8,n,0,s+.125,0),i.cyl(.103,.103,s*.4,9,t,0,s*.48,0)}function Op(i,e=.16,t=.11,n=13208139){i.cyl(e,e*.78,t,10,n,0,t/2,0),i.torus(e,.018,4,12,10906174,0,t,0,ye/2,0,0)}Object.assign(Su,{strawberry(i){i.box(.34,.09,.26,8176476,0,.045,0),i.box(.36,.02,.28,6138440,0,.09,0);for(let[e,t]of[[-.1,-.06],[.02,-.07],[.12,-.04],[-.06,.06],[.07,.06]])i.cone(.06,.12,6,14824266,e,.14,t,ye,0,0),i.cyl(.04,.035,.015,5,4168264,e,.205,t)},watermelon(i){i.ball(.19,1,5020222,0,.17,0,1.2,.9,1);for(let e=0;e<4;e++)i.torus(.17,.014,3,14,3108652,0,.17,0,0,e*ye/4,0);i.cyl(.012,.012,.05,4,7029286,0,.34,0)},jam(i){i.cyl(.11,.11,.2,9,12068927,0,.1,0),i.cyl(.114,.114,.08,9,16511448,0,.1,0),i.cyl(.14,.11,.05,8,15222106,0,.225,0),i.cyl(.08,.08,.02,8,16250092,0,.255,0),i.cyl(.115,.115,.015,9,16250092,0,.2,0)},lemon(i){i.ball(.11,1,16176963,0,.11,0,1.35,1,1),i.ball(.03,0,15910205,.15,.11,0),i.ball(.05,0,6142807,-.11,.2,0,1.6,.4,.8)},lemonade(i){i.cyl(.1,.11,.27,9,16773536,0,.135,0),i.cyl(.104,.104,.06,9,16250092,0,.27,0),i.cyl(.065,.065,.016,8,16176963,.08,.3,0,ye/2,0,.2),i.cyl(.012,.012,.22,4,15222106,-.03,.34,.02,0,0,.25),i.cyl(.112,.112,.06,9,16176963,0,.09,0)},fish(i){Np(i,7317712,14675703)},smokedfish(i){i.box(.56,.035,.2,K.wood,0,.018,0),Np(i,11890748,14260826,0,.1)},potato(i){i.ball(.16,1,13807738,0,.14,0,1.1,.95,1),i.cyl(.07,.1,.06,7,13807738,0,.26,0),i.torus(.07,.015,3,8,9132604,0,.25,0,ye/2,0,0),i.ball(.055,0,11569754,.06,.31,.03,1.2,.9,1),i.ball(.05,0,10517066,-.05,.3,-.02,1.2,.9,1)},blueberry(i){Op(i,.15,.1);for(let e=0;e<12;e++){let t=e*2.4,n=.03+e%4*.03;i.ball(.04,0,e%3?4872888:6123472,Math.cos(t)*n,.11+e%2*.03,Math.sin(t)*n)}},stew(i){i.cyl(.17,.1,.13,10,15326400,0,.065,0),i.cyl(.15,.15,.02,10,11883311,0,.12,0);for(let[e,t,n]of[[.05,.04,15764028],[-.06,.02,15918e3],[.01,-.07,15918e3],[-.04,-.05,6138440]])i.box(.05,.03,.05,n,e,.135,t,0,A(0,3),0);i.cyl(.015,.015,.24,4,12170408,.1,.2,0,0,0,-.7)},wool(i){for(let[e,t,n,s]of[[0,.12,0,.13],[.1,.1,.05,.1],[-.1,.1,-.03,.1],[.02,.2,-.04,.09],[-.03,.09,.1,.08]])i.ball(s,1,16250092,e,t,n)},scarf(i){i.box(.42,.06,.24,13653823,0,.03,0),i.box(.4,.06,.22,13653823,.01,.09,0,0,.06,0);for(let e of[-.12,0,.12])i.box(.04,.125,.235,16250092,e,.06,0);for(let e=0;e<5;e++)i.box(.015,.02,.06,16250092,.22,.03,-.09+e*.045)},milk(i){Fp(i,16250092,5214168,5214168,.24)},cheese(i){i.cyl(.2,.2,.15,14,15910205,0,.075,0),i.cyl(.204,.204,.03,14,14264362,0,.015,0),i.cyl(.204,.204,.03,14,14264362,0,.135,0);for(let[e,t]of[[.08,.04],[-.06,.09],[-.05,-.08],[.1,-.08]])i.cyl(.025,.025,.012,6,14264362,e,.152,t)},grape(i){[[0,.2,0],[-.06,.2,.05],[.06,.2,.05],[-.06,.2,-.05],[.06,.2,-.05],[0,.14,.04],[-.05,.14,-.02],[.05,.14,-.02],[0,.08,0],[.03,.03,0]].forEach(([t,n,s],r)=>i.ball(.05,1,r%3?8077216:10116288,t*1.4,n,s*1.4)),i.cyl(.012,.012,.08,4,7029286,0,.27,0),i.ball(.07,0,6991180,.06,.28,0,1.5,.3,1.1)},sunflower(i){for(let e=0;e<3;e++)i.cyl(.014,.014,.42,4,6138440,-.04,.05+e*.03,-.06+e*.06,0,0,ye/2);for(let[e,t]of[[.08,-.08],[.17,0],[.08,.08]])i.cyl(.11,.11,.025,12,16171309,.2,e,t,0,0,ye/2),i.cyl(.055,.055,.03,10,7029286,.215,e,t,0,0,ye/2);i.box(.05,.08,.2,15222106,-.05,.08,0)},grapejuice(i){Fp(i,6958986,15984335,9132604,.26),i.ball(.03,0,8077216,0,.13,.1)},mushroom(i){Op(i,.16,.09);for(let[e,t,n,s]of[[-.06,.02,1,13194810],[.07,-.03,.85,12088138],[0,.08,.7,13194810]])i.cyl(.03*n,.035*n,.1*n,6,15984335,e,.1+.05*n,t),i.sphere(.08*n,8,4,s,e,.15+.08*n,t,1,.6,1),i.ball(.015,0,16777215,e+.03*n,.17+.1*n,t+.02)},syrup(i){i.cyl(.1,.11,.22,9,11887914,0,.11,0),i.cyl(.04,.1,.07,9,11887914,0,.255,0),i.cyl(.042,.042,.05,8,11887914,0,.31,0),i.cyl(.048,.048,.03,8,13653823,0,.345,0),i.torus(.07,.018,4,10,11887914,.09,.2,0,0,0,0),i.box(.13,.09,.01,15984335,0,.11,.106),i.box(.05,.05,.012,13653823,0,.11,.11,0,0,ye/4)},chestnut(i){i.ball(.1,1,8014378,0,.09,0,1,.85,1),i.ball(.07,0,13214315,0,.04,0,1,.5,1),i.cone(.02,.05,4,5911840,0,.18,0)},roastnut(i){i.cone(.15,.3,8,15326400,0,.15,0,ye,0,0),i.cyl(.152,.152,.04,8,13653823,0,.25,0);for(let[e,t]of[[0,0],[.06,.04],[-.06,.03],[.02,-.06]])i.ball(.05,0,8014378,e,.3,t,1,.85,1)},pancake(i){for(let e=0;e<3;e++)i.cyl(.17,.17,.045,12,e%2?14916160:15379541,0,.025+e*.048,0);i.cyl(.15,.16,.012,12,11887914,0,.152,0),i.box(.06,.03,.06,16773536,0,.17,0,0,.4,0),i.cyl(.025,.02,.06,5,11887914,.15,.12,0)}});function Ws(i,e,t,n,s,r=.08,o=1){for(let a=0;a<e;a++){let c=a/e*ye*2+A(-.3,.3);i.ball(t,0,a%2?n:s,Math.cos(c)*t*.9*o,r,Math.sin(c)*t*.9*o,1.2,.45,1)}}Object.assign(wu,{strawberry:{young:()=>{let i=new $;return Ws(i,4,.09,5221962,7191375,.06),i.build()},ripe:()=>{let i=new $;Ws(i,6,.12,5221962,7191375,.09);for(let e=0;e<5;e++){let t=e/5*ye*2+.3;i.cone(.055,.11,6,14824266,Math.cos(t)*.16,.1,Math.sin(t)*.16,ye,0,0)}return i.ball(.04,0,16777215,0,.16,0),i.build()}},watermelon:{young:()=>{let i=new $;return Ws(i,5,.11,5221962,7191375,.05),i.build()},ripe:()=>{let i=new $;Ws(i,6,.14,5221962,7191375,.05,1.6),i.ball(.3,1,5020222,.05,.22,.05,1.25,.85,1);for(let e=0;e<4;e++)i.torus(.27,.02,3,14,3108652,.05,.22,.05,0,e*ye/4,0);return i.build()}},potato:{young:()=>{let i=new $;return Ws(i,4,.1,6138440,8176476,.1),i.build()},ripe:()=>{let i=new $;i.ball(.24,0,6138440,0,.26,0,1,.8,1),i.ball(.16,0,8176476,.1,.38,.05);for(let e=0;e<4;e++)i.ball(.04,0,16250092,Math.cos(e*1.7)*.18,.44,Math.sin(e*1.7)*.15);return i.ball(.09,0,13214315,.18,.04,.12,1.2,.8,1),i.ball(.08,0,11569754,-.16,.04,.1,1.2,.8,1),i.build()}},blueberry:{young:()=>{let i=new $;return i.ball(.24,0,4164170,0,.2,0,1,.85,1),i.build()},ripe:()=>{let i=new $;i.ball(.36,1,4164170,0,.32,0,1,.85,1),i.ball(.24,1,5216853,.16,.48,.08);for(let e=0;e<16;e++){let t=e*2.4,n=.2+e%5*.08,s=.34*Math.sqrt(1-((n-.32)/.4)**2);i.ball(.05,0,e%3?4872888:6979296,Math.cos(t)*s,n,Math.sin(t)*s)}return i.build()}},grape:{young:()=>{let i=new $;return i.box(.08,1.1,.08,K.woodDark,0,.55,-.2),i.box(.04,.04,1.2,12170408,0,.95,-.2,0,ye/2,0),Ws(i,4,.13,6138440,7191375,.85,1.2),i.build()},ripe:()=>{let i=new $;i.box(.08,1.1,.08,K.woodDark,0,.55,-.2),i.box(.04,.04,1.2,12170408,0,.95,-.2,0,ye/2,0),Ws(i,6,.17,6138440,8176476,.92,1.4);for(let e of[-.25,.22])for(let t=0;t<7;t++)i.ball(.055,0,t%2?8077216:10116288,e+(t%3-1)*.06,.78-Math.floor(t/3)*.08,.02+t%2*.04);return i.build()}},sunflower:{young:()=>{let i=new $;return i.cyl(.03,.04,.5,5,6138440,0,.25,0),i.ball(.1,0,7191375,.1,.25,0,1.4,.4,.9),i.ball(.1,0,5221962,-.1,.35,0,1.4,.4,.9),i.build()},ripe:()=>{let i=new $;i.cyl(.035,.05,1.35,5,6138440,0,.67,0),i.ball(.13,0,7191375,.14,.55,0,1.5,.35,.9),i.ball(.13,0,5221962,-.14,.8,.02,1.5,.35,.9);for(let e=0;e<12;e++){let t=e/12*ye*2;i.ball(.09,0,e%2?16171309:16240714,Math.cos(t)*.26,1.42+Math.sin(t)*.26*.8,.08+Math.sin(t)*.1,1.4,.7,.3,0,0,t)}return i.cyl(.17,.17,.08,12,7029286,0,1.42,.1,ye/2-.45,0,0),i.build()}}});var ky=[[.75,1.8,.35],[-.6,1.75,.55],[.15,2.35,.75],[-.3,2.3,-.65],[.55,2,-.55],[-.85,2.05,-.1],[.05,1.55,.85]],Bp={lemon:{leaves:[4168264,5221962,3115580],fruit:(i,e,t,n)=>i.ball(.13,1,16176963,e,t,n,1.3,1,1)},chestnut:{leaves:[14721072,14256682,15381574],trunk:7029286,fruit:(i,e,t,n)=>i.ball(.14,0,10127930,e,t,n)}};function oh(i){let e=Bp[i],t=new $;return t.cyl(.15,.22,1.3,6,e.trunk||K.trunk,0,.65,0),t.cyl(.05,.07,.6,5,e.trunk||K.trunk,.25,1.2,0,0,0,-.8),t.ball(.95,1,e.leaves[0],0,1.9,0,1,.85,1),t.ball(.6,1,e.leaves[1],.5,2.15,.25),t.ball(.55,1,e.leaves[2],-.45,2.05,-.2),t.build()}function ah(i){let e=new $;for(let[t,n,s]of ky)Bp[i].fruit(e,t,n,s);return e.build()}function Dy(i,e,t=10,n=10263186){for(let s=0;s<t;s++){let r=s/t*ye*2;i.dodeca(.17,n,Math.cos(r)*e,.1,Math.sin(r)*e,1,.7,1,r)}}var Uy={kettle(){let i=new $;i.box(1.6,.7,1.2,13133386,0,.35,0),i.box(1.7,.08,1.3,12170408,0,.74,0),i.box(.5,.35,.05,2759960,0,.3,.61),i.cyl(.5,.4,.5,12,13138490,0,1.03,0),i.torus(.5,.04,4,16,11100206,0,1.28,0,ye/2,0,0),i.cyl(.46,.46,.03,12,13054538,0,1.25,0),i.cyl(.025,.025,.9,5,K.woodDark,.2,1.5,-.1,.2,0,-.5);for(let e=0;e<4;e++)i.cyl(.07,.07,.14,8,e%2?13054538:15222106,-.55+e*.12,.85,.45);return i.cyl(.13,.15,.7,8,9061168,.55,1.1,-.4),i.build()},stand(){let i=new $;i.box(2,.9,1,15984335,0,.45,0);for(let e=0;e<5;e++)i.box(.4,.88,.03,e%2?16176963:16777215,-.8+e*.4,.45,.51);i.box(2.1,.06,1.1,K.wood,0,.92,0);for(let e of[-.95,.95])i.box(.08,1.5,.08,K.woodDark,e,1.65,-.4);for(let e=0;e<6;e++)i.box(.37,.05,1.3,e%2?16176963:16777215,-.93+e*.37,2.42,.1,.32,0,0);i.cyl(.26,.26,.5,10,16773536,-.35,1.2,0),i.cyl(.27,.27,.05,10,12170408,-.35,1.47,0),i.cyl(.04,.04,.1,6,12170408,-.35,1,.25,ye/2,0,0);for(let[e,t]of[[.35,.1],[.5,-.1],[.62,.15],[.45,.25]])i.ball(.1,1,16176963,e,1.03,t,1.3,1,1);return i.build()},smoker(){let i=new $;i.box(1.5,1.4,1.3,8018500,0,.7,0);for(let e=0;e<5;e++)i.box(1.52,.04,1.32,6177843,0,.2+e*.28,0);i.box(1.2,.1,1.6,4869717,.36,1.6,0,0,0,-.6),i.box(1.2,.1,1.6,4869717,-.36,1.6,0,0,0,.6),i.box(.5,.8,.05,3811872,0,.45,.66),i.cyl(.14,.16,.8,8,9061168,.45,2,-.3);for(let e=0;e<3;e++)i.box(.03,.3,.03,6177843,-.4+e*.4,1.15,.72),i.ball(.07,0,11890748,-.4+e*.4,.95,.72,.8,2.2,.7);return i.box(.04,.04,1.4,6177843,0,1.3,.72,0,ye/2,0),i.build()},stewpot(){let i=new $;Dy(i,.95,10,11118496);for(let e=0;e<3;e++){let t=e/3*ye*2+.3;i.cyl(.05,.06,2.3,5,K.trunk,Math.cos(t)*.55,1.05,Math.sin(t)*.55,Math.sin(t)*.45,0,-Math.cos(t)*.45)}return i.cyl(.02,.02,.6,4,4869717,0,1.7,0),i.cyl(.55,.4,.5,12,3881792,0,1.1,0),i.torus(.55,.045,4,16,3026483,0,1.36,0,ye/2,0,0),i.cyl(.5,.5,.03,12,11883311,0,1.33,0),i.cyl(.07,.07,1.2,5,K.trunk,0,.1,0,0,.6,ye/2),i.cyl(.07,.07,1.2,5,K.trunk,0,.1,0,0,-.6,ye/2),i.build()},loom(){let i=new $;for(let e of[-.85,.85])i.box(.12,1.8,.12,K.woodDark,e,.9,-.3),i.box(.12,.9,.12,K.woodDark,e,.45,.5),i.box(.1,.1,.9,K.wood,e,.85,.1);i.box(1.82,.1,.1,K.wood,0,1.75,-.3),i.box(1.82,.1,.1,K.wood,0,.85,.5),i.cyl(.07,.07,1.7,8,K.woodLight,0,.88,.45,0,0,ye/2);for(let e=0;e<9;e++)i.box(.025,.9,.02,[13653823,16250092,16174405][e%3],-.64+e*.16,1.3,-.3);for(let e=0;e<4;e++)i.box(1.5,.1,.03,e%2?13653823:16250092,0,.95+e*.1,-.15,.6,0,0);for(let[e,t]of[[-1.25,13653823],[-1.2,16174405],[1.25,5926864]])i.ball(.13,1,t,e,.13,.6+(e>0?0:t===16174405?-.28:0));return i.cyl(.2,.2,.42,8,K.wood,0,.21,1.05),i.build()},vat(){let i=new $;i.sphere(1.2,10,6,12170408,0,0,-.1,1,.95,1);for(let e=0;e<14;e++){let t=e/14*ye;i.box(.3,.16,.1,10263186,Math.cos(t)*.62,.05+Math.sin(t)*.62,.98,0,0,t+ye/2)}i.box(.8,.95,.12,K.woodDark,0,.48,1.02),i.ball(.04,0,16174405,.25,.5,1.1),i.cyl(.15,.15,.5,8,10263186,.5,1.25,-.4);for(let[e,t]of[[-1.15,.12],[-1,.3],[1.1,.12]])i.cyl(.22,.22,.16,12,15910205,e,t,.6);return i.build()},gpress(){return zr(8077216,9067068,10119752)},roaster(){let i=new $;for(let e of[-.7,.7])i.box(.1,1.2,.1,4869717,e,.6,-.3),i.box(.1,1.2,.1,4869717,e,.6,.3);i.cyl(.45,.45,1.3,12,3881792,0,1.15,0,0,0,ye/2);for(let e of[-.5,0,.5])i.torus(.46,.03,4,14,7107192,e,1.15,0,0,ye/2,0);return i.cyl(.03,.03,.4,5,7107192,.85,1.15,0,0,0,ye/2),i.box(.05,.35,.05,7107192,1.05,1.3,0),i.box(1.2,.25,.8,7107192,0,.3,0),i.cyl(.1,.12,.9,8,3881792,-.4,1.95,-.25),i.box(.9,.6,.06,K.wood,0,.5,.75),i.box(.95,.12,.08,13653823,0,.84,.75),i.build()},griddle(){let i=new $;i.box(1.7,.8,1,15311946,0,.55,0),i.box(1.8,.06,1.1,K.wood,0,.98,0),i.box(1.2,.05,.8,3026483,-.15,1.03,0);for(let e of[-.6,.6])i.cyl(.18,.18,.08,10,3814192,e,.18,.52,ye/2,0,0);for(let[e,t]of[[-.4,-.15],[.1,.15]])i.cyl(.2,.2,.03,10,15379541,e,1.07,t);i.box(.05,.02,.35,12170408,.55,1.08,0,0,.3,0);for(let e of[-.8,.8])i.box(.06,1.2,.06,K.woodDark,e,1.6,-.45);for(let e=0;e<5;e++)i.box(.37,.05,.9,e%2?13653823:16250092,-.74+e*.37,2.22,-.2,.25,0,0);return i.cyl(.08,.08,.2,6,11887914,.6,1.1,-.3),i.build()}},ch=i=>Uy[i](),zp={stewpot:[0,.02,0],roaster:[0,.35,.05]};function Wr(){let i=new $;for(let[e,t]of[[-.12,-.18],[.12,-.18],[-.12,.18],[.12,.18]])i.cyl(.035,.035,.3,4,3814192,e,.15,t);for(let[e,t,n,s]of[[0,.45,0,.26],[.1,.5,.15,.18],[-.1,.5,-.15,.18],[0,.58,0,.18],[.12,.42,-.12,.16],[-.12,.42,.13,.16]])i.ball(s,1,16250092,e,t,n);return i.ball(.12,1,3814192,0,.55,.32,.9,1,1.2),i.ball(.06,0,16250092,0,.65,.3),i.box(.12,.04,.06,3814192,.12,.58,.28,0,0,-.5),i.box(.12,.04,.06,3814192,-.12,.58,.28,0,0,.5),i.build()}function lh(){let i=new $;for(let[e,t]of[[-.2,-.35],[.2,-.35],[-.2,.35],[.2,.35]])i.cyl(.06,.06,.45,5,16250092,e,.22,t);i.box(.56,.45,1,16250092,0,.66,0);for(let[e,t,n,s,r]of[[.2,.75,.1,.2,.35],[-.18,.6,-.25,.22,.3],[.05,.9,-.1,.3,.25]])i.box(s,.2,r,3814192,e,t,n);return i.box(.4,.38,.4,16250092,0,.85,.62),i.box(.36,.2,.16,15906992,0,.75,.83),i.box(.12,.08,.08,3814192,.22,1.02,.6),i.box(.12,.08,.08,3814192,-.22,1.02,.6),i.cone(.03,.12,4,15326400,.12,1.08,.55,0,0,-.4),i.cone(.03,.12,4,15326400,-.12,1.08,.55,0,0,.4),i.ball(.08,0,15906992,0,.42,-.1),i.cyl(.02,.02,.45,4,16250092,0,.6,-.55,.3,0,0),i.box(.05,.6,.02,5214168,0,.62,.42,.1,0,0),i.build()}function Gp(){let i=new $;return i.ball(.12,0,16777215,0,0,0,.8,.8,1.6),i.ball(.07,0,16777215,0,.08,.16),i.cone(.025,.08,4,16171309,0,.07,.26,ye/2,0,0),i.build()}function hh(i){let e=new $;if(i==="pier"){e.box(9,.14,1.8,K.woodLight,4.2,.35,0);for(let t=0;t<18;t++)e.box(.05,.145,1.8,K.woodDark,-.2+t*.5,.36,0);for(let t=0;t<6;t++)for(let n of[-.85,.85])e.cyl(.1,.1,1.6,6,K.trunk,t*1.75,-.35,n);for(let t of[-.95,.95])e.box(9,.06,.06,K.woodDark,4.2,.9,t);for(let t=0;t<6;t++)for(let n of[-.95,.95])e.box(.06,.55,.06,K.woodDark,t*1.75,.65,n);e.cyl(.25,.25,.4,8,6269139,1.2,.62,.5),e.cyl(.25,.25,.4,8,6269139,1.7,.62,.55),e.torus(.3,.06,5,12,14828860,3.2,.85,-.96,0,0,0)}else if(i==="sheep"){Jt(e,-3.2,-2.6,3.2,-2.6,15984335),Jt(e,-3.2,-2.6,-3.2,2.4,15984335),Jt(e,3.2,-2.6,3.2,-.4,15984335),Jt(e,-3.2,2.4,1.2,2.4,15984335),e.box(2,1.2,1.4,9132604,-1.7,.6,-1.6),e.box(1.3,.1,1.7,7029286,-1.25,1.42,-1.6,0,0,-.55),e.box(1.3,.1,1.7,7029286,-2.15,1.42,-1.6,0,0,.55),e.box(.6,.8,.05,3811872,-1.7,.4,-.88);for(let t=0;t<3;t++)e.cyl(.35,.35,.5,8,15320170,1.8+t%2*.4,.25+Math.floor(t/2)*.5,-1.8,ye/2,0,0);e.box(1,.3,.4,K.woodDark,.6,.15,-2.1)}else if(i==="cows")Jt(e,-3.4,-2.8,3.4,-2.8,15984335),Jt(e,-3.4,-2.8,-3.4,2.6,15984335),Jt(e,3.4,-2.8,3.4,2.6,15984335),Jt(e,3.4,2.6,-.6,2.6,15984335),e.box(3,1.9,2.4,13124666,1.3,.95,-1.4),e.box(1.8,.14,2.6,16250092,.55,2.2,-1.4,0,0,.62),e.box(1.8,.14,2.6,16250092,2.05,2.2,-1.4,0,0,-.62),e.cyl(1.55,1.55,2.4,3,13124666,1.3,2.25,-1.4,-ye/2,0,0,1,1,.46),e.box(1.2,1.3,.06,16250092,1.3,.65,-.17),e.box(1.1,.06,.07,16250092,1.3,.65,-.13,0,0,.83),e.box(1.1,.06,.07,16250092,1.3,.65,-.13,0,0,-.83),e.box(.5,.5,.05,16250092,1.3,1.75,-.17),e.box(1.4,.35,.5,K.woodDark,-1.6,.18,-2.2),e.box(1.3,.1,.4,15320170,-1.6,.38,-2.2);else if(i==="logs"){for(let[t,n,s,r]of[[-1.6,-1,.32,2.6],[.9,-1.4,.36,3],[-.4,.9,.3,2.4],[2,.6,.28,2]]){let o=A(-.4,.4);e.cyl(s,s,r,8,8018500,t,s,n,0,o,ye/2),e.cyl(s*.8,s*.8,r+.02,8,13214315,t,s,n,0,o,ye/2),e.cyl(s,s,r-.04,8,8018500,t,s,n,0,o,ye/2);for(let a=0;a<4;a++){let c=(a/3-.5)*r*.8,l=t+Math.cos(o)*c,u=n-Math.sin(o)*c;e.cyl(.04,.05,.14,5,15984335,l,s*2+.05,u),e.sphere(.12,7,4,a%2?13194810:12088138,l,s*2+.13,u,1,.55,1)}}for(let t=0;t<6;t++)e.cone(.18,.5,4,5208634,A(-2.8,2.8),.25,A(-2,1.8),A(-.4,.4),0,A(-.4,.4))}else if(i==="maple"){for(let[t,n,s]of[[-1.8,-1.2,1],[.9,-1.8,1.15],[2.2,.6,.9]])e.cyl(.2*s,.28*s,1.6*s,6,7029286,t,.8*s,n),e.ball(1.1*s,1,14239018,t,2.3*s,n,1,.85,1),e.ball(.75*s,1,15230511,t+.5*s,2.6*s,n+.3*s),e.ball(.65*s,1,12728868,t-.5*s,2.5*s,n-.2*s),e.cyl(.13,.11,.22,8,12170408,t,.8,n+.28*s),e.cyl(.015,.015,.15,4,7107192,t,1,n+.22*s,ye/2,0,0);e.box(1.8,1.2,1.3,9132604,-1,.6,1.2),e.box(1.2,.1,1.5,13124666,-.6,1.38,1.2,0,0,-.6),e.box(1.2,.1,1.5,13124666,-1.4,1.38,1.2,0,0,.6),e.cyl(.12,.14,.8,8,4869717,-.5,1.8,.9)}return e.build()}var Vp={pier:[8.2,.6,0],sheep:[0,.6,0],cows:[0,.8,0],logs:[0,.7,0],maple:[0,1,0]},uh={sheep:["sheep",5,[2.6,1.9],.55],cows:["cow",3,[2.6,2],.45]};function Hp(i=6269139){let e=new $;e.box(1.3,.08,.95,K.wood,0,.62,0);for(let[t,n]of[[-.55,-.38],[.55,-.38],[-.55,.38],[.55,.38]])e.box(.08,.6,.08,K.woodDark,t,.3,n);return e.box(1.1,.04,.75,i,0,.68,0),e.build()}function us(i=5214168,e=!0){let t=new $;return t.box(2.6,.45,1,i,0,.3,0),t.cone(.55,.9,4,i,1.7,.3,0,0,ye/4,-ye/2,1,1,1),t.box(2.7,.08,1.06,16250092,0,.55,0),t.box(2.3,.06,.8,K.woodLight,0,.5,0),e&&(t.cyl(.05,.05,2.6,5,K.woodDark,.2,1.8,0),t.box(1.2,.05,.05,K.woodDark,-.35,.9,0)),t.build()}function qr(){let i=new $,e=new $;return e.cone(.9,2.2,3,16777215,0,1.1,0,0,0,0,1,1,.05),i.merge(e,0,0,0),i.build()}function fs(i){let e=new $;if(i==="umbrellas"){for(let[t,n,s]of[[-1.4,-.6,15222106],[.6,.2,5214168],[2,-1.2,16176963]]){e.cyl(.04,.04,2.2,5,16250092,t,1.1,n,.08,0,.05);for(let r=0;r<8;r++){let o=r/8*ye*2;e.box(.75,.04,.45,r%2?s:16777215,t+Math.cos(o)*.5,2.05,n+Math.sin(o)*.5,0,-o,.38)}e.box(.7,.03,1.4,Ny(s),t+.6,.02,n+.7)}e.cyl(.4,.5,.35,6,15784352,-.2,.17,1.6);for(let t=0;t<4;t++)e.cyl(.12,.14,.4,6,15784352,-.2+Math.cos(t*1.57)*.4,.35,1.6+Math.sin(t*1.57)*.4);e.cyl(.18,.2,.5,6,15784352,-.2,.55,1.6),e.box(.25,.15,.01,15222106,-.1,1,1.6),e.cyl(.01,.01,.4,3,7029286,-.2,.9,1.6)}else if(i==="lighthouse"){e.cyl(1.7,2,.5,9,10263186,0,.25,0);for(let t=0;t<5;t++)e.cyl(.9-t*.07,.97-t*.07,1.2,12,t%2?14828860:16250092,0,1.1+t*1.2,0);e.cyl(.85,.85,.15,12,3814192,0,7.15,0),e.torus(.85,.04,4,16,3814192,0,7.55,0,ye/2,0,0);for(let t=0;t<8;t++)e.box(.04,.4,.04,3814192,Math.cos(t/8*ye*2)*.85,7.35,Math.sin(t/8*ye*2)*.85);e.cyl(.62,.62,.1,10,3814192,0,8.4,0),e.cone(.75,.7,10,14828860,0,8.8,0),e.ball(.12,0,16174405,0,9.2,0),e.box(.5,.9,.05,3811872,0,.9,.9);for(let t=0;t<6;t++)_n(e,Math.cos(t)*2.1,Math.sin(t)*2.1,A(.6,1))}else if(i==="snowman")for(let[t,n,s]of[[-1,0,1],[.8,-.4,.8],[.1,.9,.55]])e.ball(.5*s,1,16251388,t,.45*s,n),e.ball(.36*s,1,16251388,t,1.1*s,n),e.ball(.26*s,1,16251388,t,1.6*s,n),e.cone(.05*s,.25*s,5,15764028,t,1.6*s,n+.32*s,ye/2,0,0),e.ball(.035*s,0,2236962,t-.09*s,1.68*s,n+.22*s),e.ball(.035*s,0,2236962,t+.09*s,1.68*s,n+.22*s),e.cyl(.3*s,.3*s,.1*s,10,Fe([13653823,5214168,5940329]),t,1.38*s,n),e.cyl(.2*s,.2*s,.3*s,8,3026483,t,1.95*s,n),e.cyl(.3*s,.3*s,.04*s,8,3026483,t,1.82*s,n),e.cyl(.02,.02,.6*s,3,7029286,t+.4*s,1.15*s,n,0,0,.9);else if(i==="rink"){e.cyl(3.2,3.3,.12,20,15988475,0,.06,0,0,0,0,1.3,1,1),e.cyl(2.9,2.9,.14,20,12575477,0,.08,0,0,0,0,1.3,1,1);for(let t=0;t<6;t++)e.box(A(.6,1.6),.005,.03,15135995,A(-2,2),.155,A(-1.8,1.8),0,A(0,ye),0);for(let t=0;t<12;t++){let n=t/12*ye*2;e.ball(.35,0,16251388,Math.cos(n)*3.9,.12,Math.sin(n)*3,1.3,.5,1)}e.box(1.4,.08,.35,K.wood,-3,.45,-2.5,0,.6,0);for(let t of[-.5,.5])e.box(.08,.45,.3,K.woodDark,-3+t*.83,.22,-2.5+t*.56,0,.6,0)}else if(i==="cabin"){e.box(4,2.2,3.2,9132604,0,1.1,0);for(let t=0;t<7;t++)e.cyl(.16,.16,4.1,6,t%2?8014378:10119752,0,.16+t*.31,1.62,0,0,ye/2);e.box(4.6,.2,2.5,6177843,0,2.85,.9,-.7,0,0),e.box(4.6,.2,2.5,6177843,0,2.85,-.9,.7,0,0),e.cyl(1.98,1.98,4,3,9132604,0,2.6,0,-ye/2,0,-ye/2,1,1,.55),e.box(.6,1.6,.6,10263186,1.3,3,-.4),e.box(.8,1.3,.06,6177843,0,.65,1.65);for(let t=0;t<10;t++)e.cyl(.14,.14,.7,6,10119752,-2.4,.15+t%3*.26,-.8+Math.floor(t/3)*.3,ye/2,0,0)}else if(i==="scarecrow"){e.box(.08,2.2,.08,K.woodDark,0,1.1,0),e.box(1.6,.08,.08,K.woodDark,0,1.6,0),e.box(.7,.8,.35,5930394,0,1.4,0),e.box(.5,.15,.36,13653823,0,1.15,.01);for(let t of[-.6,.6])e.box(.45,.22,.22,5930394,t,1.6,0);e.ball(.25,1,15324314,0,2.05,0),e.cyl(.45,.45,.05,10,14263363,0,2.25,0),e.cone(.22,.3,8,14263363,0,2.42,0);for(let[t,n]of[[-1.3,.7],[1.2,.5],[.9,-.9]])e.box(.9,.5,.6,15320170,t,.25,n,0,A(-.4,.4),0);for(let[t,n]of[[-.6,1],[.5,1.1],[1.5,1.4]]){for(let s=0;s<6;s++){let r=s/6*ye*2;e.ball(.15,1,s%2?15895592:15964984,t+Math.cos(r)*.09,.16,n+Math.sin(r)*.09)}e.cyl(.03,.04,.1,5,5930298,t,.33,n)}}else if(i==="lanterns"){for(let t=0;t<5;t++){let n=-3.4+t*1.7;e.box(.08,2,.08,K.woodDark,n,1,0),e.box(.4,.06,.06,K.woodDark,n+.15,1.98,0)}for(let t=0;t<8;t++)Fy(e,A(-3.5,3.5),A(.8,1.6))}else if(i==="gazebo"){for(let t=0;t<6;t++){let n=t/6*ye*2;e.box(.14,2.2,.14,16250092,Math.cos(n)*1.8,1.1,Math.sin(n)*1.8)}e.cyl(2.1,2.2,.25,6,K.woodLight,0,.12,0),e.cone(2.6,1.4,6,13124666,0,2.9,0),e.cyl(2.25,2.25,.12,6,16250092,0,2.2,0),e.ball(.15,0,16174405,0,3.7,0);for(let t=0;t<3;t++){let n=t/3*ye*2+.5;e.box(1,.08,.35,K.wood,Math.cos(n)*1.3,.5,Math.sin(n)*1.3,0,-n,0)}for(let t=0;t<14;t++)Nn(e,Math.cos(t*.45)*2.6,Math.sin(t*.45)*2.6,Fe([16171309,15230511,16777215,14239018]))}return e.build()}function Ny(i){return i===16176963?6269139:i===5214168?16176963:5214168}function Fy(i,e,t){i.ball(.32,0,Fe([15230511,14239018,16171309]),e,.03,t,1.4,.15,1)}function fh(){let i=new $;for(let e=0;e<5;e++){let t=-3.4+e*1.7;i.ball(.18,1,16777215,t+.3,1.72,0,1,1.25,1)}return i.build()}function ca(i){let e={coast:{wall:12575215,roof:16250092,trim:16777215,door:5214168,base:15260864},alpine:{wall:9132604,roof:6177843,trim:16250092,door:6177843,base:10263186},autumn:{wall:15258288,roof:9058858,trim:16250092,door:7029286,base:10855322}}[i],t=new $,n=new $;if(t.box(4.2,2.4,3.4,e.wall,0,1.2,0),i==="alpine")for(let s=0;s<8;s++)t.cyl(.15,.15,4.25,6,s%2?8014378:10119752,0,.15+s*.3,1.72,0,0,ye/2);t.box(4.4,.25,3.6,e.base,0,.12,0),t.box(4.7,.18,2.6,e.roof,0,3.16,.95,-.661,0,0),t.box(4.7,.18,2.6,e.roof,0,3.16,-.95,.661,0,0),t.cyl(2.08,2.08,4.2,3,e.wall,0,2.867,0,-ye/2,0,-ye/2,1,1,.449),t.box(.45,1.1,.45,i==="alpine"?10263186:11096891,1.2,3.6,-.5),t.box(.8,1.3,.06,e.door,0,.75,1.76),t.ball(.05,0,16174405,.25,.75,1.8);for(let s of[-1.4,1.4]){n.box(.8,.7,.05,16777215,s,1.55,1.76),t.box(.9,.08,.08,e.trim,s,1.55,1.79),t.box(.08,.8,.08,e.trim,s,1.55,1.79),t.box(.95,.12,.3,9132604,s,1.15,1.9);for(let r=0;r<4;r++)t.ball(.09,0,Fe(i==="autumn"?[15230511,16171309,14239018]:[15699886,16174405,15167313,16777215]),s-.33+r*.22,1.27,1.9)}return t.box(2,.12,1.2,K.wood,0,.3,2.25),t.box(.1,1.6,.1,K.woodDark,-.9,1.05,2.75),t.box(.1,1.6,.1,K.woodDark,.9,1.05,2.75),t.box(2.2,.1,1.4,i==="coast"?5214168:9132604,0,1.9,2.25,.15,0,0),{body:t.build(),glass:n.build()}}function Wp(){let i=new $;for(let e of[-1.4,1.4])i.box(.8,.7,.05,16777215,e,1.55,1.73);return i.build()}function dh(){let i=new $;for(let e of[-1.2,1.2])i.box(.7,.6,.05,16777215,e,1.3,1.66);return i.build()}function la(i,e,t,n=1){let s=A(-.25,.25),r=A(-.2,.2);for(let l=0;l<6;l++){let u=l/6;i.cyl(.16*n*(1-u*.3),.18*n*(1-u*.3),.62*n,6,l%2?10123858:9071173,e+s*u*3*n,(.31+l*.58)*n,t+r*u*3*n)}let o=e+s*3*n,a=3.55*n,c=t+r*3*n;for(let l=0;l<7;l++){let u=l/7*ye*2+A(-.2,.2);i.box(1.8*n,.05,.42*n,l%2?4168264:6142807,o+Math.cos(u)*.8*n,a-.2*n,c+Math.sin(u)*.8*n,0,-u,-.35)}for(let l=0;l<3;l++)i.ball(.12*n,0,8018474,o+Math.cos(l*2)*.18*n,a-.18*n,c+Math.sin(l*2)*.18*n)}function ha(i,e,t,n=1){i.cyl(.15*n,.22*n,.8*n,5,K.trunk,e,.4*n,t);let s=A(0,3);i.cone(1.15*n,1.5*n,7,2783829,e,1.3*n,t,0,s,0),i.cone(.95*n,.6*n,7,15988475,e,1.82*n,t,0,s,0),i.cone(.9*n,1.3*n,7,3115615,e,2*n,t,0,s+.3,0),i.cone(.72*n,.5*n,7,15988475,e,2.45*n,t,0,s+.3,0),i.cone(.62*n,1.1*n,7,2783829,e,2.65*n,t,0,s,0),i.cone(.42*n,.55*n,7,16251388,e,3.05*n,t,0,s,0)}function ua(i,e,t,n=1){i.cyl(.14*n,.2*n,1.2*n,5,7029286,e,.6*n,t);let s=Fe([15230511,14239018,16167229,14721072,12728868]),r=Fe([16171309,15230511,15895592]);i.ball(.95*n,1,s,e,1.8*n,t,1,.9,1),i.ball(.6*n,1,r,e+.35*n,2.15*n,t+.3*n)}function qs(i,e,t,n=1,s=!0){let r=A(0,ye);i.cone(6*n,9*n,6,Fe([9081504,8226454,9739435]),e,4.5*n,t,0,r,0),s&&i.cone(2.75*n,4.1*n,6,16251388,e,6.97*n,t,0,r,0),i.cone(4*n,6*n,6,Fe([9081504,8226454]),e+4.5*n,3*n,t+1.5*n,0,r+.5,0),s&&i.cone(1.5*n,2.2*n,6,16251388,e+4.5*n,4.9*n,t+1.5*n,0,r+.5,0)}function Xr(i,e,t,n=1){for(let s=0;s<4;s++)i.ball(.35*n,0,Fe([15230511,14239018,16167229]),e+A(-.3,.3)*n,.06,t+A(-.3,.3)*n,1.3,.35,1)}function Au(i,e,t){i.cone(.09,.06,6,Fe([16245716,15911344,16777215]),e,.03,t,0,A(0,3),0)}function fa(i,e,t,n=1){i.ball(.6*n,1,16251388,e,.05,t,1.6,.45,1)}var mh=[15.5,5.8],Cu=(i,e)=>e.map(t=>({...t,cost:Math.round(t.cost*i)})),Ru={x:16.5,z:-11,nestX:13.6,nestZ:-6.8},da={x:-15.8,z:-18.3,tableX:-12.9,tableZ:-19.8},Oy={id:"hollow",name:"Clover Hollow",tagline:"Sunny meadow farm",biome:"meadow",econ:1,cost:0,starsReq:0,color:"#58b947",start:{field:"carrot",shelf:"carrot"},coop:Ru,apiary:da,shelfX:{carrot:-2.6,tomato:2.6,soup:-4.9,corn:4.9,egg:-7.2,bread:7.2,juice:-9.5,pumpkin:9.5,honey:-11.8},fields:{carrot:{cx:-6.2,cz:-7.6,cols:4,rows:3,sp:1.15,grow:5,yield:1},tomato:{cx:6.2,cz:-7.6,cols:4,rows:3,sp:1.2,grow:7,yield:1},corn:{cx:7,cz:-15.2,cols:4,rows:3,sp:1.2,grow:8,yield:1},wheat:{cx:-7,cz:-15.2,cols:5,rows:3,sp:1.05,grow:7,yield:1},apple:{cx:-7,cz:-23.6,cols:3,rows:2,sp:2.6,grow:10,yield:3,tree:!0},pumpkin:{cx:7,cz:-23.6,cols:3,rows:3,sp:1.55,grow:12,yield:1}},convs:{kitchen:{name:"Soup kitchen",x:0,z:-8.2,inType:"tomato",outType:"soup",time:2.2},oven:{name:"Bakery oven",x:0,z:-16.2,inType:"wheat",outType:"bread",time:2.8},press:{name:"Juice press",x:0,z:-24.2,inType:"apple",outType:"juice",time:2.5}},prods:{},unlocks:[{id:"f_tomato",kind:"field",type:"tomato",name:"Tomato patch",cost:30,req:[]},{id:"s_tomato",kind:"shelf",type:"tomato",name:"Tomato stall",cost:20,req:["f_tomato"]},{id:"h_carrot",kind:"helper",name:"Carrot farmhand",cost:80,req:["s_tomato"],pad:[-6.2,-4.7],route:[["field:carrot","shelf:carrot"]],look:"farm",shirt:5940329},{id:"k_soup",kind:"conv",conv:"kitchen",name:"Soup kitchen",cost:150,req:["s_tomato"]},{id:"dog",kind:"pet",name:"Farm dog",cost:240,req:["h_carrot"],pad:[-11.1,-5.25]},{id:"s_soup",kind:"shelf",type:"soup",name:"Soup stall",cost:100,req:["k_soup"]},{id:"d_flowers",kind:"decor",decor:"flowers",name:"Flower garden",cost:450,req:["s_soup"],pad:[-14.5,-12.5],charm:1},{id:"f_corn",kind:"field",type:"corn",name:"Corn field",cost:260,req:["s_soup"]},{id:"s_corn",kind:"shelf",type:"corn",name:"Corn stall",cost:180,req:["f_corn"]},{id:"h_tomato",kind:"helper",name:"Tomato farmhand",cost:320,req:["s_soup"],pad:[6.2,-4.7],route:[["field:tomato","shelf:tomato"]],look:"farm",shirt:14711391},{id:"e_carrot",kind:"expand",type:"carrot",name:"Bigger carrot patch",cost:380,req:["h_carrot","s_corn"]},{id:"dock",kind:"dock",name:"Delivery dock",cost:350,req:["s_corn"],pad:mh},{id:"coop",kind:"coop",name:"Chicken coop",cost:550,req:["s_corn"],pad:[Ru.x-1,Ru.z+1]},{id:"s_egg",kind:"shelf",type:"egg",name:"Egg stall",cost:400,req:["coop"]},{id:"h_soup",kind:"helper",name:"Soup cook",cost:650,req:["s_egg"],pad:[2.4,-10.6],route:[["field:tomato","in:kitchen"],["out:kitchen","shelf:soup"]],look:"chef",shirt:16052714},{id:"f_wheat",kind:"field",type:"wheat",name:"Wheat field",cost:900,req:["s_egg"]},{id:"oven",kind:"conv",conv:"oven",name:"Bakery oven",cost:1100,req:["f_wheat"]},{id:"s_bread",kind:"shelf",type:"bread",name:"Bread stall",cost:800,req:["oven"]},{id:"h_corn",kind:"helper",name:"Corn farmhand",cost:950,req:["s_bread"],pad:[7,-12.2],route:[["field:corn","shelf:corn"]],look:"farm",shirt:15320170},{id:"h_egg",kind:"helper",name:"Egg collector",cost:1100,req:["s_bread"],pad:[12.4,-5.4],route:[["nest","shelf:egg"]],look:"farm",shirt:8370150},{id:"cashier",kind:"cashier",name:"Cashier",cost:1400,req:["s_bread"],pad:[2.2,-3.4]},{id:"e_tomato",kind:"expand",type:"tomato",name:"Bigger tomato patch",cost:700,req:["h_tomato","s_egg"]},{id:"d_fountain",kind:"decor",decor:"fountain",name:"Village fountain",cost:1600,req:["s_bread"],pad:[14.2,1.6],charm:1},{id:"f_apple",kind:"field",type:"apple",name:"Apple orchard",cost:1800,req:["h_corn"]},{id:"press",kind:"conv",conv:"press",name:"Juice press",cost:2100,req:["f_apple"]},{id:"s_juice",kind:"shelf",type:"juice",name:"Juice stall",cost:1500,req:["press"]},{id:"h_bread",kind:"helper",name:"Baker",cost:1900,req:["s_juice"],pad:[-2.4,-18.6],route:[["field:wheat","in:oven"],["out:oven","shelf:bread"]],look:"chef",shirt:16052714},{id:"e_corn",kind:"expand",type:"corn",name:"Bigger corn field",cost:1500,req:["h_corn","s_juice"]},{id:"d_pond",kind:"decor",decor:"pond",name:"Duck pond",cost:2600,req:["s_juice"],pad:[16,-21],charm:1},{id:"hives",kind:"hive",name:"Beehives",cost:2400,req:["d_flowers","s_juice"],pad:[da.x+1.4,da.z+1.9]},{id:"s_honey",kind:"shelf",type:"honey",name:"Honey stall",cost:1900,req:["hives"]},{id:"h_honey",kind:"helper",name:"Beekeeper",cost:3e3,req:["s_honey"],pad:[da.tableX-.2,da.tableZ-2],route:[["hive","shelf:honey"]],look:"farm",shirt:16174405},{id:"f_pumpkin",kind:"field",type:"pumpkin",name:"Pumpkin patch",cost:3200,req:["s_juice"]},{id:"s_pumpkin",kind:"shelf",type:"pumpkin",name:"Pumpkin stall",cost:2400,req:["f_pumpkin"]},{id:"h_juice",kind:"helper",name:"Juicer",cost:2900,req:["s_pumpkin"],pad:[-2.4,-26.8],route:[["field:apple","in:press"],["out:press","shelf:juice"]],look:"chef",shirt:16052714},{id:"h_pumpkin",kind:"helper",name:"Pumpkin farmhand",cost:3600,req:["s_pumpkin"],pad:[7,-20.2],route:[["field:pumpkin","shelf:pumpkin"]],look:"farm",shirt:11887990},{id:"e_wheat",kind:"expand",type:"wheat",name:"Bigger wheat field",cost:2300,req:["h_bread"]},{id:"d_windmill",kind:"decor",decor:"windmill",name:"Old windmill",cost:5200,req:["s_pumpkin"],pad:[-16,-25.5],charm:2}],quests:[{t:"harvest",item:"carrot",n:6,text:"Walk through the carrot patch to pick carrots"},{t:"stock",item:"carrot",n:6,text:"Bring the carrots to the carrot stall"},{t:"sell",item:"carrot",n:5,text:"Sell 5 carrots to visitors"},{t:"collect",n:1,text:"Collect your earnings by the register"},{t:"unlock",id:"f_tomato"},{t:"unlock",id:"s_tomato"},{t:"sell",item:"tomato",n:6,text:"Sell 6 tomatoes"},{t:"unlock",id:"h_carrot",text:"Hire a farmhand to look after the carrots"},{t:"unlock",id:"k_soup"},{t:"make",item:"soup",n:4,text:"Drop tomatoes in the pot to cook 4 soups"},{t:"unlock",id:"s_soup"},{t:"upgrade",n:1,text:"Buy any upgrade from the tool shed"},{t:"unlock",id:"f_corn"},{t:"unlock",id:"s_corn"},{t:"unlock",id:"h_tomato"},{t:"unlock",id:"dock"},{t:"truck",n:1,text:"Fill an order on the delivery truck"},{t:"unlock",id:"coop"},{t:"unlock",id:"s_egg"},{t:"sell",item:"egg",n:8,text:"Sell 8 boxes of eggs"},{t:"unlock",id:"h_soup"},{t:"unlock",id:"f_wheat"},{t:"unlock",id:"oven"},{t:"unlock",id:"s_bread"},{t:"make",item:"bread",n:6,text:"Bake 6 loaves of bread"},{t:"unlock",id:"cashier"},{t:"unlock",id:"h_corn"},{t:"unlock",id:"f_apple"},{t:"unlock",id:"press"},{t:"unlock",id:"s_juice"},{t:"unlock",id:"f_pumpkin"},{t:"unlock",id:"s_pumpkin"},{t:"unlock",id:"hives",text:"Set up beehives by the flower garden"},{t:"unlock",id:"s_honey"},{t:"sell",item:"honey",n:6,text:"Sell 6 jars of honey"}]},qp=20,By={id:"bay",name:"Saltwind Bay",tagline:"Seaside farm and fishing pier",biome:"coast",econ:qp,cost:15e3,starsReq:2,color:"#2fa8c8",start:{field:"strawberry",shelf:"strawberry"},shelfX:{strawberry:-2.6,watermelon:2.6,jam:-4.9,fish:4.9,lemonade:-7.2,smokedfish:7.2},fields:{strawberry:{cx:-6.2,cz:-7.6,cols:4,rows:3,sp:1.15,grow:5.5,yield:1},watermelon:{cx:6.2,cz:-7.6,cols:3,rows:3,sp:1.45,grow:9,yield:1},lemon:{cx:-7,cz:-15.6,cols:3,rows:2,sp:2.6,grow:10,yield:3,tree:!0}},convs:{kettle:{name:"Jam kettle",x:0,z:-8.2,inType:"strawberry",outType:"jam",time:2.3},stand:{name:"Lemonade stand",x:0,z:-16.2,inType:"lemon",outType:"lemonade",time:2.5},smoker:{name:"Smokehouse",x:0,z:-24.2,inType:"fish",outType:"smokedfish",time:3}},prods:{pier:{name:"Fishing pier",model:"pier",x:19.5,z:-12.5,tableX:16.4,tableZ:-12.5,item:"fish",every:5,cap:12,area:[2.4,2.2]}},unlocks:Cu(qp,[{id:"f_watermelon",kind:"field",type:"watermelon",name:"Watermelon patch",cost:40,req:[]},{id:"s_watermelon",kind:"shelf",type:"watermelon",name:"Melon stall",cost:30,req:["f_watermelon"]},{id:"h_straw",kind:"helper",name:"Berry picker",cost:100,req:["s_watermelon"],pad:[-6.2,-4.7],route:[["field:strawberry","shelf:strawberry"]],look:"farm",shirt:15222106,hat:"sun"},{id:"k_jam",kind:"conv",conv:"kettle",name:"Jam kettle",cost:170,req:["s_watermelon"]},{id:"s_jam",kind:"shelf",type:"jam",name:"Jam stall",cost:120,req:["k_jam"]},{id:"pier",kind:"prod",prod:"pier",name:"Fishing pier",cost:300,req:["s_jam"],pad:[16.2,-9.6]},{id:"s_fish",kind:"shelf",type:"fish",name:"Fish stall",cost:220,req:["pier"]},{id:"h_melon",kind:"helper",name:"Melon farmhand",cost:360,req:["s_jam"],pad:[6.2,-4.7],route:[["field:watermelon","shelf:watermelon"]],look:"farm",shirt:5221962,hat:"sun"},{id:"e_strawberry",kind:"expand",type:"strawberry",name:"Bigger berry patch",cost:420,req:["h_straw","s_fish"]},{id:"dock",kind:"dock",name:"Delivery dock",cost:380,req:["s_fish"],pad:mh},{id:"d_umbrellas",kind:"decor",decor:"umbrellas",name:"Beach umbrellas",cost:500,req:["s_fish"],pad:[15.5,-20.5],charm:1},{id:"h_jam",kind:"helper",name:"Jam cook",cost:700,req:["s_fish"],pad:[2.4,-10.6],route:[["field:strawberry","in:kettle"],["out:kettle","shelf:jam"]],look:"chef",shirt:16052714},{id:"f_lemon",kind:"field",type:"lemon",name:"Lemon grove",cost:950,req:["h_jam"]},{id:"stand",kind:"conv",conv:"stand",name:"Lemonade stand",cost:1150,req:["f_lemon"]},{id:"s_lemonade",kind:"shelf",type:"lemonade",name:"Lemonade stall",cost:850,req:["stand"]},{id:"h_fisher",kind:"helper",name:"Fisher",cost:1100,req:["s_lemonade"],pad:[13.4,-9.4],route:[["prod:pier","shelf:fish"]],look:"farm",shirt:6269139,hat:"sun"},{id:"cashier",kind:"cashier",name:"Cashier",cost:1400,req:["s_lemonade"],pad:[2.2,-3.4]},{id:"e_watermelon",kind:"expand",type:"watermelon",name:"Bigger melon patch",cost:800,req:["h_melon","s_lemonade"]},{id:"d_boat",kind:"decor",decor:"boat",name:"Sailboat",cost:1600,req:["s_lemonade"],pad:[16.5,-5.6],charm:1},{id:"smoker",kind:"conv",conv:"smoker",name:"Smokehouse",cost:1900,req:["h_fisher"]},{id:"s_smoked",kind:"shelf",type:"smokedfish",name:"Smoked fish stall",cost:1500,req:["smoker"]},{id:"h_lemon",kind:"helper",name:"Lemonade maker",cost:2e3,req:["s_smoked"],pad:[-2.4,-19.4],route:[["field:lemon","in:stand"],["out:stand","shelf:lemonade"]],look:"chef",shirt:16176963},{id:"h_smoke",kind:"helper",name:"Smokehouse keeper",cost:2800,req:["s_smoked"],pad:[-2.4,-26.8],route:[["prod:pier","in:smoker"],["out:smoker","shelf:smokedfish"]],look:"chef",shirt:11890748},{id:"d_lighthouse",kind:"decor",decor:"lighthouse",name:"Lighthouse",cost:5e3,req:["h_smoke"],pad:[16.8,-27.6],charm:2}]),quests:[{t:"harvest",item:"strawberry",n:6,text:"Pick 6 punnets of strawberries"},{t:"sell",item:"strawberry",n:6,text:"Sell 6 punnets to beachgoers"},{t:"unlock",id:"f_watermelon"},{t:"unlock",id:"s_watermelon"},{t:"unlock",id:"h_straw"},{t:"unlock",id:"k_jam"},{t:"make",item:"jam",n:4,text:"Cook 4 jars of strawberry jam"},{t:"unlock",id:"s_jam"},{t:"unlock",id:"pier"},{t:"unlock",id:"s_fish"},{t:"sell",item:"fish",n:8,text:"Sell 8 fresh fish"},{t:"unlock",id:"h_melon"},{t:"unlock",id:"dock"},{t:"truck",n:1,text:"Fill an order on the delivery truck"},{t:"unlock",id:"h_jam"},{t:"unlock",id:"f_lemon"},{t:"unlock",id:"stand"},{t:"unlock",id:"s_lemonade"},{t:"make",item:"lemonade",n:6,text:"Squeeze 6 lemonades"},{t:"unlock",id:"h_fisher"},{t:"unlock",id:"cashier"},{t:"unlock",id:"smoker"},{t:"unlock",id:"s_smoked"},{t:"sell",item:"smokedfish",n:8,text:"Sell 8 smoked fish"}]},Xp=150,zy={id:"ridge",name:"Frostpine Ridge",tagline:"Snowy mountain farm",biome:"alpine",econ:Xp,cost:25e4,starsReq:5,color:"#6f8fd8",start:{field:"potato",shelf:"potato"},shelfX:{potato:-2.6,blueberry:2.6,stew:-4.9,milk:4.9,scarf:-7.2,cheese:7.2},fields:{potato:{cx:-6.2,cz:-7.6,cols:4,rows:3,sp:1.15,grow:5.5,yield:1},blueberry:{cx:6.2,cz:-7.6,cols:3,rows:3,sp:1.45,grow:8,yield:2,bush:!0}},convs:{stewpot:{name:"Stew pot",x:0,z:-8.2,inType:"potato",outType:"stew",time:2.4},loom:{name:"Weaving loom",x:0,z:-16.2,inType:"wool",outType:"scarf",time:3},vat:{name:"Cheese cellar",x:0,z:-24.2,inType:"milk",outType:"cheese",time:3}},prods:{sheep:{name:"Sheep meadow",model:"sheep",x:-15.3,z:-16.8,tableX:-11.4,tableZ:-12.9,item:"wool",every:5,cap:12,area:[3.3,2.6]},cows:{name:"Cow barn",model:"cows",x:16.3,z:-11.5,tableX:13.4,tableZ:-6.8,item:"milk",every:5.5,cap:12,area:[3.3,2.8]}},unlocks:Cu(Xp,[{id:"f_blueberry",kind:"field",type:"blueberry",name:"Blueberry bushes",cost:45,req:[]},{id:"s_blueberry",kind:"shelf",type:"blueberry",name:"Blueberry stall",cost:32,req:["f_blueberry"]},{id:"h_potato",kind:"helper",name:"Potato farmhand",cost:100,req:["s_blueberry"],pad:[-6.2,-4.7],route:[["field:potato","shelf:potato"]],look:"farm",shirt:11569754},{id:"k_stew",kind:"conv",conv:"stewpot",name:"Stew pot",cost:170,req:["s_blueberry"]},{id:"s_stew",kind:"shelf",type:"stew",name:"Stew stall",cost:120,req:["k_stew"]},{id:"sheep",kind:"prod",prod:"sheep",name:"Sheep meadow",cost:320,req:["s_stew"],pad:[-13.2,-10.6]},{id:"loom",kind:"conv",conv:"loom",name:"Weaving loom",cost:420,req:["sheep"]},{id:"s_scarf",kind:"shelf",type:"scarf",name:"Scarf stall",cost:300,req:["loom"]},{id:"h_blue",kind:"helper",name:"Berry picker",cost:380,req:["s_stew"],pad:[6.2,-4.7],route:[["field:blueberry","shelf:blueberry"]],look:"farm",shirt:5926864},{id:"e_potato",kind:"expand",type:"potato",name:"Bigger potato patch",cost:420,req:["h_potato","s_scarf"]},{id:"dock",kind:"dock",name:"Delivery dock",cost:400,req:["s_scarf"],pad:mh},{id:"d_snowman",kind:"decor",decor:"snowman",name:"Snow family",cost:500,req:["s_scarf"],pad:[14.2,1.6],charm:1},{id:"h_stew",kind:"helper",name:"Stew cook",cost:700,req:["s_scarf"],pad:[2.4,-10.6],route:[["field:potato","in:stewpot"],["out:stewpot","shelf:stew"]],look:"chef",shirt:16052714},{id:"cows",kind:"prod",prod:"cows",name:"Cow barn",cost:950,req:["h_stew"],pad:[15.5,-8.6]},{id:"s_milk",kind:"shelf",type:"milk",name:"Milk stall",cost:800,req:["cows"]},{id:"h_wool",kind:"helper",name:"Weaver",cost:1150,req:["s_milk"],pad:[-2.4,-19.4],route:[["prod:sheep","in:loom"],["out:loom","shelf:scarf"]],look:"chef",shirt:13653823},{id:"cashier",kind:"cashier",name:"Cashier",cost:1400,req:["s_milk"],pad:[2.2,-3.4]},{id:"e_blueberry",kind:"expand",type:"blueberry",name:"More blueberry bushes",cost:850,req:["h_blue","s_milk"]},{id:"vat",kind:"conv",conv:"vat",name:"Cheese cellar",cost:1800,req:["h_wool"]},{id:"s_cheese",kind:"shelf",type:"cheese",name:"Cheese stall",cost:1400,req:["vat"]},{id:"h_milk",kind:"helper",name:"Milkmaid",cost:1900,req:["s_cheese"],pad:[11.6,-4.9],route:[["prod:cows","shelf:milk"]],look:"farm",shirt:9421800},{id:"d_rink",kind:"decor",decor:"rink",name:"Skating pond",cost:2400,req:["s_cheese"],pad:[16,-21],charm:1},{id:"h_cheese",kind:"helper",name:"Cheesemaker",cost:2800,req:["s_cheese"],pad:[-2.4,-26.8],route:[["prod:cows","in:vat"],["out:vat","shelf:cheese"]],look:"chef",shirt:15910205},{id:"d_cabin",kind:"decor",decor:"cabin",name:"Cosy cabin",cost:5200,req:["h_cheese"],pad:[-16,-25.5],charm:2}]),quests:[{t:"harvest",item:"potato",n:6,text:"Dig up 6 sacks of potatoes"},{t:"sell",item:"potato",n:6,text:"Sell 6 sacks of potatoes"},{t:"unlock",id:"f_blueberry"},{t:"unlock",id:"s_blueberry"},{t:"unlock",id:"h_potato"},{t:"unlock",id:"k_stew"},{t:"make",item:"stew",n:4,text:"Cook 4 bowls of potato stew"},{t:"unlock",id:"s_stew"},{t:"unlock",id:"sheep",text:"Let the sheep into their meadow"},{t:"unlock",id:"loom"},{t:"unlock",id:"s_scarf"},{t:"make",item:"scarf",n:4,text:"Weave 4 wool scarves"},{t:"unlock",id:"h_blue"},{t:"unlock",id:"dock"},{t:"unlock",id:"h_stew"},{t:"unlock",id:"cows"},{t:"unlock",id:"s_milk"},{t:"sell",item:"milk",n:8,text:"Sell 8 bottles of milk"},{t:"unlock",id:"h_wool"},{t:"unlock",id:"cashier"},{t:"unlock",id:"vat"},{t:"unlock",id:"s_cheese"},{t:"sell",item:"cheese",n:8,text:"Sell 8 cheese wheels"}]},$p=1e3,Gy={id:"grove",name:"Amberleaf Grove",tagline:"Golden autumn woodland",biome:"autumn",econ:$p,cost:4e6,starsReq:8,color:"#e07b2e",start:{field:"grape",shelf:"grape"},shelfX:{grape:-2.6,sunflower:2.6,grapejuice:-4.9,mushroom:4.9,syrup:-7.2,roastnut:7.2,pancake:-9.5},fields:{grape:{cx:-6.2,cz:-7.6,cols:4,rows:3,sp:1.2,grow:7,yield:2,vine:!0},sunflower:{cx:6.2,cz:-7.6,cols:4,rows:3,sp:1.15,grow:8,yield:1},chestnut:{cx:7,cz:-16.4,cols:3,rows:2,sp:2.6,grow:11,yield:3,tree:!0}},convs:{gpress:{name:"Grape press",x:0,z:-8.2,inType:"grape",outType:"grapejuice",time:2.6},roaster:{name:"Chestnut roaster",x:0,z:-16.2,inType:"chestnut",outType:"roastnut",time:2.8},griddle:{name:"Pancake griddle",x:0,z:-24.2,inType:"syrup",outType:"pancake",time:3}},prods:{logs:{name:"Mushroom logs",model:"logs",x:-15.3,z:-16.8,tableX:-11.4,tableZ:-12.9,item:"mushroom",every:5.5,cap:12,area:[3.2,2.5]},maple:{name:"Maple taps",model:"maple",x:16.3,z:-11.5,tableX:13.4,tableZ:-6.8,item:"syrup",every:6,cap:12,area:[3.3,2.8]}},unlocks:Cu($p,[{id:"logs",kind:"prod",prod:"logs",name:"Mushroom logs",cost:45,req:[],pad:[-13.2,-10.6]},{id:"s_mushroom",kind:"shelf",type:"mushroom",name:"Mushroom stall",cost:32,req:["logs"]},{id:"h_grape",kind:"helper",name:"Grape picker",cost:100,req:["s_mushroom"],pad:[-6.2,-4.7],route:[["field:grape","shelf:grape"]],look:"farm",shirt:9064368},{id:"k_gpress",kind:"conv",conv:"gpress",name:"Grape press",cost:170,req:["s_mushroom"]},{id:"s_gjuice",kind:"shelf",type:"grapejuice",name:"Grape juice stall",cost:120,req:["k_gpress"]},{id:"f_sunflower",kind:"field",type:"sunflower",name:"Sunflower field",cost:300,req:["s_gjuice"]},{id:"s_sunflower",kind:"shelf",type:"sunflower",name:"Sunflower stall",cost:220,req:["f_sunflower"]},{id:"h_mush",kind:"helper",name:"Mushroom forager",cost:380,req:["s_gjuice"],pad:[-9.2,-10.2],route:[["prod:logs","shelf:mushroom"]],look:"farm",shirt:13205610},{id:"e_grape",kind:"expand",type:"grape",name:"Longer vine rows",cost:420,req:["h_grape","s_sunflower"]},{id:"dock",kind:"dock",name:"Delivery dock",cost:400,req:["s_sunflower"],pad:mh},{id:"d_scarecrow",kind:"decor",decor:"scarecrow",name:"Harvest scarecrow",cost:500,req:["s_sunflower"],pad:[14.2,1.6],charm:1},{id:"h_gjuice",kind:"helper",name:"Press keeper",cost:700,req:["s_sunflower"],pad:[2.4,-10.6],route:[["field:grape","in:gpress"],["out:gpress","shelf:grapejuice"]],look:"chef",shirt:8077216},{id:"maple",kind:"prod",prod:"maple",name:"Maple taps",cost:950,req:["h_gjuice"],pad:[15.5,-8.6]},{id:"s_syrup",kind:"shelf",type:"syrup",name:"Syrup stall",cost:800,req:["maple"]},{id:"h_sun",kind:"helper",name:"Flower farmhand",cost:1e3,req:["s_syrup"],pad:[6.2,-4.7],route:[["field:sunflower","shelf:sunflower"]],look:"farm",shirt:16171309},{id:"cashier",kind:"cashier",name:"Cashier",cost:1400,req:["s_syrup"],pad:[2.2,-3.4]},{id:"f_chestnut",kind:"field",type:"chestnut",name:"Chestnut trees",cost:1500,req:["s_syrup"]},{id:"roaster",kind:"conv",conv:"roaster",name:"Chestnut roaster",cost:1700,req:["f_chestnut"]},{id:"s_roast",kind:"shelf",type:"roastnut",name:"Roast chestnut stall",cost:1300,req:["roaster"]},{id:"h_syrup",kind:"helper",name:"Sap tapper",cost:1600,req:["s_roast"],pad:[11.6,-4.9],route:[["prod:maple","shelf:syrup"]],look:"farm",shirt:11887914},{id:"e_sunflower",kind:"expand",type:"sunflower",name:"Bigger sunflower field",cost:1100,req:["h_sun","s_roast"]},{id:"griddle",kind:"conv",conv:"griddle",name:"Pancake griddle",cost:2100,req:["s_roast"]},{id:"s_pancake",kind:"shelf",type:"pancake",name:"Pancake stall",cost:1700,req:["griddle"]},{id:"h_roast",kind:"helper",name:"Chestnut roaster",cost:2200,req:["s_pancake"],pad:[-2.4,-19.4],route:[["field:chestnut","in:roaster"],["out:roaster","shelf:roastnut"]],look:"chef",shirt:9132604},{id:"d_lanterns",kind:"decor",decor:"lanterns",name:"Lantern walk",cost:2600,req:["s_pancake"],pad:[16,-21],charm:1},{id:"h_pancake",kind:"helper",name:"Pancake chef",cost:3e3,req:["s_pancake"],pad:[-2.4,-26.8],route:[["prod:maple","in:griddle"],["out:griddle","shelf:pancake"]],look:"chef",shirt:16052714},{id:"d_gazebo",kind:"decor",decor:"gazebo",name:"Garden gazebo",cost:5600,req:["h_pancake"],pad:[-16,-25.5],charm:2}]),quests:[{t:"harvest",item:"grape",n:6,text:"Pick 6 bunches of grapes"},{t:"sell",item:"grape",n:6,text:"Sell 6 bunches of grapes"},{t:"unlock",id:"logs",text:"Set up the mushroom logs"},{t:"unlock",id:"s_mushroom"},{t:"unlock",id:"h_grape"},{t:"unlock",id:"k_gpress"},{t:"make",item:"grapejuice",n:4,text:"Press 4 bottles of grape juice"},{t:"unlock",id:"s_gjuice"},{t:"unlock",id:"f_sunflower"},{t:"unlock",id:"s_sunflower"},{t:"unlock",id:"h_mush"},{t:"unlock",id:"dock"},{t:"unlock",id:"h_gjuice"},{t:"unlock",id:"maple",text:"Tap the maple trees"},{t:"unlock",id:"s_syrup"},{t:"unlock",id:"cashier"},{t:"unlock",id:"f_chestnut"},{t:"unlock",id:"roaster"},{t:"unlock",id:"s_roast"},{t:"unlock",id:"griddle"},{t:"unlock",id:"s_pancake"},{t:"make",item:"pancake",n:6,text:"Flip 6 stacks of pancakes"}]},kt={hollow:Oy,bay:By,ridge:zy,grove:Gy};var nt={carrot:{name:"Carrot",plural:"carrots",price:3,h:.2,season:0},tomato:{name:"Tomato",plural:"tomatoes",price:5,h:.25,season:1},soup:{name:"Tomato soup",plural:"soups",price:13,h:.27,season:3},corn:{name:"Corn",plural:"corn cobs",price:7,h:.2,season:1},egg:{name:"Eggs",plural:"egg boxes",price:10,h:.19,season:0},wheat:{name:"Wheat",plural:"wheat bundles",price:0,h:.19},bread:{name:"Bread",plural:"loaves",price:18,h:.21,season:3},apple:{name:"Apple",plural:"apples",price:0,h:.24},juice:{name:"Apple juice",plural:"juices",price:22,h:.36,season:2},pumpkin:{name:"Pumpkin",plural:"pumpkins",price:30,h:.34,season:2},honey:{name:"Honey",plural:"honey jars",price:26,h:.3,season:0},strawberry:{name:"Strawberries",plural:"strawberry punnets",price:100,h:.17,season:0},watermelon:{name:"Watermelon",plural:"watermelons",price:260,h:.34,season:1},jam:{name:"Strawberry jam",plural:"jars of jam",price:330,h:.27,season:3},lemon:{name:"Lemon",plural:"lemons",price:0,h:.2},lemonade:{name:"Lemonade",plural:"lemonades",price:470,h:.36,season:1},fish:{name:"Fresh fish",plural:"fish",price:230,h:.15,season:1},smokedfish:{name:"Smoked fish",plural:"smoked fish",price:640,h:.17,season:3},potato:{name:"Potatoes",plural:"potato sacks",price:900,h:.26,season:0},blueberry:{name:"Blueberries",plural:"blueberry baskets",price:1350,h:.2,season:1},stew:{name:"Potato stew",plural:"stews",price:3300,h:.25,season:3},wool:{name:"Wool",plural:"wool bales",price:0,h:.26},scarf:{name:"Wool scarf",plural:"scarves",price:6200,h:.14,season:3},milk:{name:"Milk",plural:"milk bottles",price:2100,h:.34,season:0},cheese:{name:"Cheese",plural:"cheese wheels",price:5400,h:.2,season:2},grape:{name:"Grapes",plural:"grape bunches",price:8e3,h:.22,season:2},sunflower:{name:"Sunflowers",plural:"sunflower bunches",price:12e3,h:.3,season:1},grapejuice:{name:"Grape juice",plural:"grape juices",price:26e3,h:.36,season:2},mushroom:{name:"Mushrooms",plural:"mushroom baskets",price:15e3,h:.22,season:2},syrup:{name:"Maple syrup",plural:"syrup bottles",price:19e3,h:.34,season:0},chestnut:{name:"Chestnuts",plural:"chestnuts",price:0,h:.2},roastnut:{name:"Roast chestnuts",plural:"bags of roast chestnuts",price:31e3,h:.28,season:3},pancake:{name:"Pancakes",plural:"pancake stacks",price:42e3,h:.2,season:3}},Iu={carrot:15764028,tomato:14828860,soup:14242639,corn:15910205,egg:10471144,bread:13208139,juice:9225791,pumpkin:15899182,honey:15905076,strawberry:15222106,watermelon:5221962,jam:13054538,lemonade:16176963,fish:6269139,smokedfish:11890748,potato:11569754,blueberry:5926864,stew:13133386,scarf:13653823,milk:9421800,cheese:15910205,grape:9064368,sunflower:16171309,grapejuice:8077216,mushroom:13205610,syrup:11887914,roastnut:9132604,pancake:15311946},en={x:0,z:-1.7},bi={x:0,z:0},wn={x:-12.6,z:-2.4},qn={x:-12.6,z:-6.9},ni={x:15.5,z:8.3,dropX:15.5,dropZ:6},pa=5.4,Wi={minX:-21,maxX:21,minZ:-31,maxZ:10.5},tn={step:5,bonus:.03,max:12},qi={first:[150,230],every:[270,390],length:45,pay:1.3},$e=null,On={},ma={},ds={},Xi={},Fn=[],$r={},xh=[],Et=null,Dt=null;function Yp(i){return $e=kt[i],On=$e.fields,ma=$e.shelfX,ds=$e.convs,Xi=$e.prods||{},Fn=$e.unlocks,$r=Object.fromEntries(Fn.map(e=>[e.id,e])),xh=$e.quests,Et=$e.coop||null,Dt=$e.apiary||null,$e}var Xt=["hollow","bay","ridge","grove"],Yr=[{id:"cap",scope:"farmer",name:"Bigger basket",desc:i=>`Carry ${6+2*i} \u2192 ${8+2*i} items`,base:40,mul:1.6,max:12,icon:"basket"},{id:"speed",scope:"farmer",name:"Comfy boots",desc:i=>`Walk ${7*i}% \u2192 ${7*(i+1)}% faster`,base:60,mul:1.65,max:10,icon:"boot"},{id:"grow",scope:"farm",name:"Rich compost",desc:i=>`Crops and animals ${Math.round((1-.92**i)*100)}% \u2192 ${Math.round((1-.92**(i+1))*100)}% faster`,base:90,mul:1.7,max:10,icon:"sprout"},{id:"price",scope:"farm",name:"Market charm",desc:i=>`Prices +${10*i}% \u2192 +${10*(i+1)}%`,base:120,mul:1.7,max:15,icon:"tag"},{id:"shelf",scope:"farm",name:"Bigger stalls",desc:i=>`Stalls hold ${12+4*i} \u2192 ${16+4*i}`,base:150,mul:1.8,max:6,icon:"crate"},{id:"helper",scope:"farm",name:"Farmhand training",desc:i=>`Helpers carry ${4+i} \u2192 ${5+i}, walk faster`,base:220,mul:1.75,max:10,icon:"hat"},{id:"station",scope:"farm",name:"Quick stations",desc:i=>`Kitchens and presses ${Math.round((1-.9**i)*100)}% \u2192 ${Math.round((1-.9**(i+1))*100)}% faster`,base:260,mul:1.8,max:8,icon:"gear"}],xa=(i,e,t=1)=>Math.round(i.base*Math.pow(i.mul,e)*(i.scope==="farm"?t:1)),ga=i=>Math.round(40*Math.pow(1.42,i-1)),ba=[{id:"swift",name:"Swift helpers",desc:"Helpers walk and work 12% faster",max:5,base:3,icon:"hat"},{id:"green",name:"Greenhouse glass",desc:"Crops and animals in every farm 6% faster",max:5,base:3,icon:"sprout"},{id:"crowd",name:"Friendly faces",desc:"Shoppers arrive 8% more often",max:5,base:3,icon:"heart"},{id:"golden",name:"Golden touch",desc:"Golden crops 50% more common",max:4,base:4,icon:"goldstar"},{id:"idle",name:"Night shift",desc:"Farms earn 15% more while you are away",max:5,base:3,icon:"moon"},{id:"pockets",name:"Deep pockets",desc:"Farms save up 1 more hour while you are away",max:6,base:4,icon:"bill"},{id:"courier",name:"Valley courier",desc:"Collect every farm\u2019s savings from the valley map",max:1,base:10,icon:"truck"},{id:"bigbuy",name:"Big appetites",desc:"Shoppers buy up to 1 more item",max:3,base:5,icon:"basket"},{id:"fortune",name:"Four-leaf fortune",desc:"Clovers sprout more often and pay more",max:3,base:4,icon:"clover"},{id:"trucker",name:"Express orders",desc:"Truck orders pay 15% more",max:4,base:3,icon:"truck"},{id:"quester",name:"Seed money",desc:"Quest rewards 20% bigger",max:5,base:3,icon:"scroll"},{id:"rain",name:"Rain dance",desc:"Growing showers come more often",max:3,base:4,icon:"drop"}],_a=(i,e)=>Math.round(i.base*(1+e*1.5)),Xs=840,$s=[{id:"spring",name:"Spring",bonus:.25},{id:"summer",name:"Summer",bonus:.25},{id:"autumn",name:"Autumn",bonus:.25},{id:"winter",name:"Winter",bonus:.25}],ps={steps:[40,150,500,1500,5e3,15e3],bonus:.06};var $t={uTime:{value:0},uCloud:{value:.3},uDay:{value:1},uCloudTex:{value:null},uPlayer:{value:new ue(0,-4)},uSnow:{value:0},uAutumn:{value:0},uBloom:{value:0},uShore:{value:0}};function Vy(){let e=new Uint8Array(65536),t=o=>Array.from({length:o*o},()=>Math.random()),n=[[6,t(6),.68],[13,t(13),.32]],s=(o,a,c,l)=>{let u=c*o,f=l*o,d=Math.floor(u),p=Math.floor(f),g=u-d,b=f-p,x=g*g*(3-2*g),m=b*b*(3-2*b),y=(P,U)=>a[U%o*o+P%o],_=y(d,p),S=y(d+1,p),I=y(d,p+1),E=y(d+1,p+1);return _+(S-_)*x+(I-_)*m+(_-S-I+E)*x*m};for(let o=0;o<128;o++)for(let a=0;a<128;a++){let c=0;for(let[u,f,d]of n)c+=s(u,f,a/128,o/128)*d;let l=(o*128+a)*4;e[l]=e[l+1]=e[l+2]=Math.round(Ye(c,0,1)*255),e[l+3]=255}let r=new Cs(e,128,128,Sn);return r.wrapS=r.wrapT=_r,r.magFilter=r.minFilter=xn,r.needsUpdate=!0,r}$t.uCloudTex.value=Vy();var Hy=`
  vec4 mvPosition = vec4( transformed, 1.0 );
  #ifdef USE_INSTANCING
    mvPosition = instanceMatrix * mvPosition;
    {
      float hk = clamp( position.y * 2.0, 0.0, 1.0 );
      hk *= hk;
      vec2 base = vec2( instanceMatrix[3][0], instanceMatrix[3][2] );
      float gust = sin( base.x * 0.31 + uTime * 1.6 ) + sin( base.y * 0.23 + uTime * 1.05 + base.x * 0.12 );
      vec2 wind = vec2( 0.08 + 0.06 * gust, 0.04 + 0.035 * gust );
      vec2 away = base - uPlayer;
      float pd = max( length( away ), 0.001 );
      float pk = smoothstep( 1.05, 0.15, pd );
      mvPosition.xz += ( wind + away / pd * pk * 0.34 ) * hk;
      mvPosition.y -= pk * hk * 0.16;
    }
  #endif
  mvPosition = modelViewMatrix * mvPosition;
  gl_Position = projectionMatrix * mvPosition;
`,Wy=`
  {
    vec3 sc = diffuseColor.rgb;
    float green = clamp( ( sc.g - max( sc.r, sc.b ) ) * 6.0, 0.0, 1.0 );
    float hk = smoothstep( 0.05, 1.6, vWorldPos.y );
    float nz = texture( uCloudTex, vWorldPos.xz * 0.11 + vWorldPos.y * 0.07 ).r;
    if ( uAutumn > 0.0 ) {
      vec3 warm = mix( vec3( 0.96, 0.58, 0.18 ), vec3( 0.86, 0.32, 0.2 ), smoothstep( 0.35, 0.7, nz ) );
      warm = mix( warm, vec3( 0.98, 0.8, 0.3 ), smoothstep( 0.62, 0.85, nz ) );
      float lum = dot( sc, vec3( 0.3, 0.55, 0.15 ) );
      float ak = uAutumn * green * mix( 0.45, 1.0, hk );
      diffuseColor.rgb = mix( sc, warm * ( 0.55 + lum * 0.9 ), ak );
    }
    if ( uBloom > 0.0 ) {
      float sp = texture( uCloudTex, vWorldPos.xz * 1.3 + vWorldPos.y * 0.9 ).r;
      float bk = uBloom * green * hk * smoothstep( 0.58, 0.64, sp );
      diffuseColor.rgb = mix( diffuseColor.rgb, mix( vec3( 1.0, 0.8, 0.88 ), vec3( 1.0, 0.97, 0.97 ), step( 0.75, sp ) ), bk );
    }
    if ( uSnow > 0.0 ) {
      float up = smoothstep( 0.5, 0.92, vWorldN.y );
      // snow drifts in patches on the ground, and settles fully on roofs and branches
      float drift = mix( smoothstep( 0.3, 0.55, nz + ( uSnow - 0.55 ) * 0.6 ), 1.0, smoothstep( 0.15, 0.6, vWorldPos.y ) );
      float sk = clamp( uSnow * up * drift * 1.15, 0.0, 0.96 );
      diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.97, 0.98, 1.0 ), sk );
    }
  }
`,qy=`
  {
    vec4 wp0 = modelMatrix * vec4( transformed, 1.0 );
    float hk = max( wp0.y - 0.6, 0.0 );
    hk = hk * hk * 0.012;
    float gust = sin( wp0.x * 0.16 + uTime * 1.1 ) + 0.5 * sin( wp0.z * 0.21 + uTime * 1.9 );
    transformed.x += hk * ( 0.9 + gust );
    transformed.z += hk * 0.45 * gust;
  }
`,Xy=`
  {
    vec4 wp0 = modelMatrix * vec4( transformed, 1.0 );
    #ifdef SEA_Z
      float sc0 = wp0.z, sa0 = wp0.x;
    #else
      float sc0 = wp0.x, sa0 = wp0.z;
    #endif
    float far = clamp( ( sc0 - uShore ) / 10.0, 0.0, 1.0 );
    transformed.y += far * ( sin( sc0 * 0.45 - uTime * 1.3 + sa0 * 0.12 ) * 0.12 + sin( sa0 * 0.6 + uTime * 0.8 ) * 0.06 );
  }
`,$y=`
  #ifdef SEA_Z
    float seaC = vWorldXZ.y, seaA = vWorldXZ.x;
  #else
    float seaC = vWorldXZ.x, seaA = vWorldXZ.y;
  #endif
  float swash = sin( uTime * 0.85 + seaA * 0.18 ) * 0.45;
  float sd = seaC - uShore - sin( seaA * 0.35 + 1.0 ) * 0.6;
  if ( sd < swash * 0.7 - 0.35 ) discard;
  float depth = clamp( sd / 18.0, 0.0, 1.0 );
  diffuseColor.rgb = mix( vec3( 0.45, 0.88, 0.86 ), vec3( 0.14, 0.47, 0.76 ), sqrt( depth ) );
  float wv = sin( vWorldXZ.x * 1.3 + uTime * 1.1 ) * sin( vWorldXZ.y * 1.7 - uTime * 0.8 )
           + 0.6 * sin( ( vWorldXZ.x - vWorldXZ.y ) * 2.3 + uTime * 1.5 );
  diffuseColor.rgb *= 0.94 + 0.07 * wv;
  float foam = smoothstep( 0.5, 0.0, abs( sd - swash * 0.7 + 0.05 ) ) + 0.45 * smoothstep( 0.3, 0.0, abs( sd - 1.7 - swash * 1.3 ) );
  diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 1.0 ), clamp( foam, 0.0, 1.0 ) * 0.8 );
`;function Yi(i,e={}){i.onBeforeCompile=n=>{Object.assign(n.uniforms,$t),e.sea&&(n.uniforms.uShore={value:e.shore}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vWorldXZ;
varying vec3 vWorldPos;
varying vec3 vWorldN;
uniform float uTime;
uniform vec2 uPlayer;
uniform float uShore;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
  vec4 wxz = vec4( transformed, 1.0 );
  #ifdef USE_INSTANCING
    wxz = instanceMatrix * wxz;
  #endif
  vWorldPos = ( modelMatrix * wxz ).xyz;
  vWorldXZ = vWorldPos.xz;
  vWorldN = normalize( mat3( modelMatrix ) * objectNormal );`),e.grass&&(n.vertexShader=n.vertexShader.replace("#include <project_vertex>",Hy)),e.sway&&(n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+qy)),e.sea&&(n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+Xy)),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vWorldXZ;
varying vec3 vWorldPos;
varying vec3 vWorldN;
uniform float uTime;
uniform float uCloud;
uniform float uDay;
uniform sampler2D uCloudTex;
uniform float uSnow;
uniform float uAutumn;
uniform float uBloom;
uniform float uShore;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
  float cloudN = texture( uCloudTex, vWorldXZ * 0.021 + vec2( uTime * 0.0075, uTime * 0.004 ) ).r;
  reflectedLight.directDiffuse *= 1.0 - uCloud * smoothstep( 0.44, 0.7, cloudN );`),e.grass&&(n.fragmentShader=n.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
  normal = normalize( vNormal );`)),e.season&&(n.fragmentShader=n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+Wy)),e.sea&&(n.fragmentShader=n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+$y).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  totalEmissiveRadiance += vec3( 0.85, 0.95, 1.0 ) * smoothstep( 1.15, 1.45, wv ) * ( 0.1 + 0.35 * uDay );`)),e.water&&(n.fragmentShader=n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  float wv = sin( vWorldXZ.x * 2.3 + uTime * 1.2 ) * sin( vWorldXZ.y * 2.9 - uTime * 0.9 )
           + 0.6 * sin( ( vWorldXZ.x - vWorldXZ.y ) * 4.1 + uTime * 1.7 );
  diffuseColor.rgb *= 0.93 + 0.09 * wv;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  totalEmissiveRadiance += vec3( 0.85, 0.95, 1.0 ) * smoothstep( 1.12, 1.42, wv ) * ( 0.12 + 0.4 * uDay );`))},e.seaZ&&(i.defines=Object.assign(i.defines||{},{SEA_Z:""}));let t=["grass","water","season","sway","sea","seaZ"].filter(n=>e[n]).join("-");return i.customProgramCacheKey=()=>"nature-"+t,i.needsUpdate=!0,i}function Yy(i=6793285,e=10935416){let t=[],n=[],s=[],r=new ge(i),o=new ge(e),a=new ge;for(let l=0;l<3;l++){let u=l/3*Math.PI*2+A(-.4,.4),f=Math.cos(u),d=Math.sin(u),p=f*.05,g=d*.05,b=.075,x=A(.26,.42),m=A(.04,.1),y=-d*b,_=f*b,S=[[p-y,0,g-_,0],[p+y,0,g+_,0],[p-y*.6+f*m*.5,x*.55,g-_*.6+d*m*.5,.55],[p+y*.6+f*m*.5,x*.55,g+_*.6+d*m*.5,.55],[p+f*m*1.3,x,g+d*m*1.3,1]];for(let I of[[0,1,3],[0,3,2],[2,3,4]])for(let E of I){let[P,U,T,M]=S[E];t.push(P,U,T),s.push(0,1,0),a.copy(r).lerp(o,M),n.push(a.r,a.g,a.b)}}let c=new Mt;return c.setAttribute("position",new tt(t,3)),c.setAttribute("normal",new tt(s,3)),c.setAttribute("color",new tt(n,3)),c}var Zp={meadow:[6793285,10935416,1],coast:[6201157,11721850,.8],alpine:[6261346,12178100,.45],autumn:[9083455,14205024,.85]};function jp(i,e,t=[],n="meadow"){let[s,r,o]=Zp[n]||Zp.meadow,a=[],c=(m,y)=>{if(!e(m,y))return!1;for(let[_,S,I]of t)if((m-_)**2+(y-S)**2<I*I)return!1;return!0};for(let m=0;m<4e3&&a.length<2700*o;m++){let y=A(-21.7,21.7),_=A(-31.7,4.1);if(!c(y,_))continue;let S=5+Math.floor(Math.random()*9);for(let I=0;I<S;I++){let E=A(0,Math.PI*2),P=Math.sqrt(Math.random())*1.1,U=y+Math.cos(E)*P,T=_+Math.sin(E)*P;c(U,T)&&a.push([U,T])}}for(let m=0;m<26e3&&a.length<5400*o;m++){let y=A(-21.7,21.7),_=A(-31.7,4.1);c(y,_)&&a.push([y,_])}for(let m=0;m<6e3&&a.length<6600*o;m++){let y=A(-34,34),_=A(-42,4);Math.abs(y)<22.2&&_>-32.2||n==="coast"&&y>16||a.push([y,_])}if(n!=="coast")for(let m=0;m<900*o;m++)a.push([A(-40,40),A(11.2,20)]);let l=Yi(new Ht({vertexColors:!0,side:Qt}),{grass:!0,season:!0}),u=new In(Yy(s,r),l,a.length),f=new Qe,d=new qt,p=new C,g=new C,b=new Bt,x=new ge;return a.forEach(([m,y],_)=>{let S=A(.75,1.25);f.compose(g.set(m,0,y),d.setFromEuler(b.set(0,A(0,Math.PI*2),0)),p.set(S,S*A(.8,1.2),S)),u.setMatrixAt(_,f),Math.random()<.07?x.setRGB(1.06,1.03,.8):x.setScalar(A(.86,1.02)),u.setColorAt(_,x)}),u.receiveShadow=!0,u.frustumCulled=!1,i.add(u),h.grass=u,u}function Zr(i,e,t=1,n=28){let s=new No(i,n);s.rotateX(-Math.PI/2),s.scale(t,1,1),s.translate(0,e,0);let r=new Ge(s,Zy());return r.receiveShadow=!0,r}var Pu=null;function Zy(){return Pu||(Pu=Yi(new Ht({color:6275302}),{water:!0})),Pu}function Du({shore:i,axis:e="x",x0:t,x1:n,z0:s,z1:r}){let o=new Ln(n-t,r-s,60,50);o.rotateX(-Math.PI/2),o.translate((t+n)/2,.03,(s+r)/2);let a=new Ge(o,Yi(new Ht({color:16777215}),{sea:!0,shore:i,seaZ:e==="z"}));return a.receiveShadow=!0,a}var Jp={leaves:{n:90,cols:[15230511,16164145,13190446,15910987],fall:.9,size:.16},petals:{n:70,cols:[16762070,16769258,16777215],fall:.55,size:.11},snow:{n:260,cols:[16777215,15923199],fall:1.1,size:.07}},Lu=class{constructor(e){let t=new Ln(1,.7),n=new Tt({color:16777215,side:Qt,transparent:!0,opacity:.95,depthWrite:!1});this.max=260,this.mesh=new In(t,n,this.max),this.mesh.frustumCulled=!1,this.mesh.count=0,this.p=[];for(let s=0;s<this.max;s++)this.p.push({x:0,y:-1,z:0,ph:A(0,6),sp:A(.7,1.3),rx:A(0,6),ry:A(0,6)});e.add(this.mesh),this.kind=null,this.amount=0,this.m=new Qe,this.q=new qt,this.e=new Bt,this.s=new C,this.v=new C,this.c=new ge}set(e){if(e===this.kind)return;if(this.kind=e,!e){this.mesh.count=0;return}let t=Jp[e];for(let n=0;n<this.max;n++)this.mesh.setColorAt(n,this.c.set(t.cols[n%t.cols.length])),this.p[n].y=-1;this.mesh.instanceColor.needsUpdate=!0}update(e,t){if(!this.kind)return;let n=Jp[this.kind],s=Math.round(n.n*t);if(this.mesh.count=s,!s)return;let r=h.camTarget.x,o=h.camTarget.z,a=h.time;for(let c=0;c<s;c++){let l=this.p[c];(l.y<0||Math.abs(l.x-r)>20||Math.abs(l.z-o)>17)&&(l.x=r+A(-19,19),l.z=o+A(-16,12),l.y=l.y<-.5?A(.5,9):A(7,9));let u=Math.sin(a*1.3*l.sp+l.ph);l.y-=n.fall*l.sp*e,l.x+=(.35+u*.5)*e,l.z+=Math.cos(a*.9+l.ph)*.25*e,l.rx+=e*2.1*l.sp,l.ry+=e*1.4;let f=n.size*(this.kind==="snow"?1:.8+.4*Math.abs(u));this.q.setFromEuler(this.e.set(l.rx,l.ry,u)),this.m.compose(this.v.set(l.x,l.y,l.z),this.q,this.s.set(f,f,f)),this.mesh.setMatrixAt(c,this.m)}this.mesh.instanceMatrix.needsUpdate=!0}},$i=null;function Qp(i){$i=new Lu(i)}var Kp={meadow:[{bloom:1,fx:"petals",sky:14281983},{fx:null,sky:12577023},{autumn:.85,fx:"leaves",sky:15916226},{snow:.8,fx:"snow",sky:14674421}],coast:[{bloom:.6,fx:"petals"},{fx:null},{autumn:.25,fx:null},{fx:null,sky:13625077}],alpine:[{snow:.5,bloom:.4,fx:null},{snow:.42,fx:null},{snow:.62,autumn:.35,fx:"snow"},{snow:.9,fx:"snow",sky:15134456}],autumn:[{autumn:.55,bloom:.3,fx:"leaves"},{autumn:.65,fx:"leaves"},{autumn:.95,fx:"leaves",sky:16177332},{autumn:.7,snow:.4,fx:"snow",sky:15262954}]},Jy=new ge;function bh(i,e,t,n=!1){let s=(Kp[e]||Kp.meadow)[t]||{},r=n?1:1-Math.exp(-i*.4);if($t.uSnow.value+=((s.snow||0)-$t.uSnow.value)*r,$t.uAutumn.value+=((s.autumn||0)-$t.uAutumn.value)*r,$t.uBloom.value+=((s.bloom||0)-$t.uBloom.value)*r,h.snowy=$t.uSnow.value>.5,s.sky?h.seasonSky=(h.seasonSky||new ge(s.sky)).lerp(Jy.set(s.sky),r):h.seasonSky=null,$i){$i.set(s.fx||null),$i.amount=$i.amount||0;let o=s.fx?h.night>.5&&s.fx!=="snow"?.4:1:0;$i.amount+=(o-$i.amount)*(n?1:1-Math.exp(-i*.5)),$i.update(i,$i.amount)}}var ku=class{constructor(e){let t=new Ls(.13,6,4);t.scale(.8,.7,1.9);let n=new Mt;n.setAttribute("position",new tt([0,0,.15,.34,0,.04,0,0,-.12,.34,0,.04,.66,0,-.16,0,0,-.12],3)),n.computeVertexNormals();let s=new Ht({color:15328990,side:Qt}),r=new Ht({color:5988211});this.group=new He,this.birds=[];for(let o=0;o<5;o++){let a=new He,c=new Ge(t,r),l=new Ge(n,s),u=new Ge(n,s);u.scale.x=-1;for(let p of[c,l,u])p.castShadow=!0;a.add(c,l,u);let f=o===0?0:o%2?1:-1,d=Math.ceil(o/2);a.userData={l,r:u,ox:f*d*1.1,oz:-d*1,oy:A(-.3,.3),ph:A(0,6)},this.group.add(a),this.birds.push(a)}this.group.visible=!1,e.add(this.group),this.wait=A(18,30)}update(e){if(!this.group.visible){if(this.wait-=e,this.wait>0||h.night>.3||!h.started)return;let n=Math.random()<.5?1:-1;this.dir=n,this.group.position.set(h.camTarget.x-n*34,A(7.5,9.5),h.camTarget.z+A(-12,2)),this.group.rotation.y=n>0?Math.PI/2:-Math.PI/2,this.group.visible=!0,this.speed=A(5,6.5),this.chirped=!1;return}this.group.position.x+=this.dir*this.speed*e,this.group.position.z+=Math.sin(h.time*.4)*e*.6;for(let n of this.birds){let s=n.userData,o=Math.sin(h.time*.7+s.ph)>.55?.12:Math.sin(h.time*11+s.ph)*.75;s.l.rotation.z=o,s.r.rotation.z=-o,n.position.set(s.ox,s.oy+Math.sin(h.time*2+s.ph)*.12,s.oz)}let t=this.group.position.x-h.camTarget.x;!this.chirped&&Math.abs(t)<6&&(this.chirped=!0,h.audio.chirp()),t*this.dir>36&&(this.group.visible=!1,this.wait=A(45,90))}},gh=null;function em(i){gh=new ku(i),h.flock=gh,h.natureU=$t}function tm(i){$t.uTime.value=h.time,h.player&&$t.uPlayer.value.set(h.player.pos.x,h.player.pos.z);let e=1-(h.night||0);$t.uDay.value=e,$t.uCloud.value=Or(.12,.36,e)+(h.rainK||0)*.2,gh&&gh.update(i)}function sm(i){let e=new Nl({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"});return e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),e.shadowMap.enabled=!0,e.shadowMap.type=Bc,e.outputColorSpace=jt,e}function rm(){let i=new ki;i.background=new ge(12577023),i.fog=new As(12577023,70,150);let e=new Ui(16777215,9420650,1.15);i.add(e);let t=new Ni(16773590,2.7);t.castShadow=!0,t.shadow.mapSize.set(2048,2048);let n=t.shadow.camera;return n.left=-26,n.right=26,n.top=26,n.bottom=-26,n.near=1,n.far=80,t.shadow.bias=-4e-4,t.shadow.normalBias=.03,i.add(t,t.target),h.camera||(h.camera=new Ft(42,1,.5,220)),h.scene=i,h.sun=t,h.hemi=e,h.camTarget=new C(0,0,0),h.camZoom=h.camZoom||1,{scene:i,camera:h.camera}}var Nu=[];function rn(i,e,t,n){Nu.push([Math.min(i,t),Math.min(e,n),Math.max(i,t),Math.max(e,n)])}function om(){Nu.length=0}function Ys(i,e,t=.4){for(let n of Nu)if(i>n[0]-t&&i<n[2]+t&&e>n[1]-t&&e<n[3]+t)return!1;return!($e&&$e.biome==="coast"&&i>21.6)}var Ky={meadow:[K.grass,K.grass2,10738808],coast:[12376458,11193724,15129768],alpine:[10469272,9416844,12571588],autumn:[11781222,10728538,14201946]},jy={meadow:K.sand,coast:16049332,alpine:13220258,autumn:15190415};function am(i){let e=$e.biome,[t,n,s]=Ky[e],r=new Ln(190,150,76,60);r.rotateX(-Math.PI/2),r.translate(0,0,-14);let o=new Float32Array(r.attributes.position.count*3),a=new ge(t),c=new ge(n),l=new ge(s),u=new ge(15785120),f=new ge(14271626),d=new ge;for(let y=0;y<r.attributes.position.count;y++){let _=r.attributes.position.getX(y),S=r.attributes.position.getZ(y),I=Math.sin(_*.21+Math.cos(S*.17)*2)*.5+Math.sin(S*.13-_*.07)*.5;if(d.copy(a).lerp(I>0?l:c,Math.abs(I)*.7),e==="coast"){let E=Math.max(Ye((_-15.5+Math.sin(S*.3)*.8)/3.5,0,1),Ye((S-10.4)/.6,0,1));d.lerp(u,E),_>22.5&&d.lerp(f,Ye((_-22.5)/2,0,1)),S>11.2&&d.lerp(f,Ye((S-11.2)/1,0,1))}o[y*3]=d.r,o[y*3+1]=d.g,o[y*3+2]=d.b}r.setAttribute("color",new Ot(o,3));let p=new Ge(r,Qy());p.receiveShadow=!0,i.add(p);let g=new $,b=jy[e],x=(y,_,S,I,E,P=b,U=.02)=>{let T=Math.hypot(S-y,I-_),M=Math.atan2(I-_,S-y);g.box(T,U,E,P,(y+S)/2,U/2,(_+I)/2,0,-M,0),g.cyl(E/2,E/2,U,12,P,y,U/2,_),g.cyl(E/2,E/2,U,12,P,S,U/2,I),rn(y-(Math.abs(I-_)>.1?E/2:0),_-E/2,S+(Math.abs(I-_)>.1?E/2:0),I+E/2)};x(-13.5,-2.7,14,-2.7,2.4),x(0,-2.7,0,-27.5,2.2),x(-11.5,-11.7,11.5,-11.7,1.7),x(-11.5,-19.8,11.5,-19.8,1.7),x(13.6,-2.7,13.6,-6.6,1.8),x(-40,5.4,40,5.4,1.6,e==="alpine"?15130838:15389344);let m=e==="alpine"?[11115142,13352102]:[14272416,15918276];g.box(26.8,.022,5,m[0],-1.2,.011,2.45),g.box(26.4,.026,4.6,m[1],-1.2,.013,2.45),rn(-14.4,.2,12,4.8),g.box(110,.02,4.2,12103062,0,.01,8.4),g.box(110,.022,.12,10589823,0,.011,6.35),g.box(110,.022,.12,10589823,0,.011,10.45);for(let y=-54;y<54;y+=3)g.box(1.4,.026,.14,16249054,y,.013,8.4);rn(-60,4.4,60,10.6),i.add(ie(g.build(),!1,!0));for(let y in On){let _=On[y],S=_.cols*_.sp,I=(_.rows+1)*_.sp;rn(_.cx-S/2-.6,_.cz-I/2-_.sp-.6,_.cx+S/2+.6,_.cz+I/2+.6)}for(let y in Xi){let _=Xi[y];_.model==="pier"?rn(_.x-1,_.z-1.6,_.x+10,_.z+1.6):rn(_.x-_.area[0]-.6,_.z-_.area[1]-.6,_.x+_.area[0]+.6,_.z+_.area[1]+.6),rn(_.tableX-1.2,_.tableZ-1.2,_.tableX+1.2,_.tableZ+1.8)}for(let y of Fn)if(y.kind==="decor"){let _=y.decor==="pond"||y.decor==="rink"||y.decor==="lanterns";rn(y.pad[0]-(_?4.2:2.8),y.pad[1]-(_?3.4:2.6),y.pad[0]+(_?4.2:2.8),y.pad[1]+(_?3.4:2.6))}else y.pad&&rn(y.pad[0]-1.3,y.pad[1]-1.3,y.pad[0]+1.3,y.pad[1]+1.3);$e.coop&&rn(12.5,-14,20,-5.8),$e.apiary&&rn(-18.2,-20.6,-11.9,-16.4),rn(-13.2,-1.5,11,1.2),rn(qn.x-1,qn.z-.9,qn.x+1,qn.z+.9),rn(-2.2,-27,2.2,-5.5),rn(-19,-9,-13.8,-3.2),rn(wn.x-1,wn.z-1,wn.x+1,wn.z+1),rn(13.5,4.5,17.5,7.2)}function Qy(){return Yi(new Ht({vertexColors:!0}),{season:!0})}function vh(i,e,t,n,s=[.3,.6,.88]){let r=[],o=(a,c)=>{for(let l of r)if((l[0]-a)**2+(l[1]-c)**2<t*t)return!1;return r.push([a,c]),!0};for(let a=0;a<e*6&&r.length<e;a++){let c=Math.random(),l,u;c<s[0]?(l=A(-42,-23.6),u=A(-50,13)):c<s[1]?(l=A(23.6,42),u=A(-50,13)):c<s[2]?(l=A(-42,42),u=A(-52,-33.6)):(l=A(-42,42),u=A(12,25)),o(l,u)&&n(i,l,u,A(.85,1.35))}}function cm(i){let e=$e.biome,t=new $,n=new $,s={meadow:15047523,coast:16250092,alpine:9132604,autumn:13208139}[e];Jt(t,-22,-32,22,-32,s),Jt(t,-22,-32,-22,4.3,s),e!=="coast"&&Jt(t,22,-32,22,-1.5,s),Jt(t,-22,4.3,-15,4.3,s),h.colliders.push({box:[-22.3,4.05,-14.8,4.55]}),h.winMat=new Tt({color:13625589});let r=new He;if(e==="meadow")r.add(Gt(th(),!0,!0)),r.add(new Ge(Wp(),h.winMat));else{let b=ca(e);r.add(Gt(b.body,!0,!0)),r.add(new Ge(b.glass,h.winMat))}r.position.set(-16.5,0,-6.5),i.add(r),h.colliders.push({box:[-18.8,-8.4,-14.2,-3.4]}),t.box(.08,1,.08,K.woodDark,-13.6,.5,-3.9),t.box(.3,.25,.45,5214168,-13.6,1.1,-3.9),e==="meadow"?ev(t,n):e==="coast"?tv(t,n,i):e==="alpine"?nv(t,n):iv(t,n);let o=new $,a=[[-11.6,-4.2],[11.6,-4.2],[1.5,-12.8],[-1.5,-20.8],[-12,4.5],[12,4.5],[1.5,-4.2]];for(let[b,x]of a)Ip(t,b,x),Pp(o,b,x),h.colliders.push({c:[b,x,.2]});i.add(Gt(t.build(),!0,!0)),i.add(Hl(n.build(),!0,!0)),h.lampMat=new Tt({color:16774084}),i.add(new Ge(o.build(),h.lampMat)),h.lampPositions=a;let c=document.createElement("canvas");c.width=c.height=64;let l=c.getContext("2d"),u=l.createRadialGradient(32,32,0,32,32,32);u.addColorStop(0,"rgba(255,240,190,1)"),u.addColorStop(.35,"rgba(255,220,140,0.45)"),u.addColorStop(1,"rgba(255,210,120,0)"),l.fillStyle=u,l.fillRect(0,0,64,64);let f=new pi(c);h.glowMat=new ss({map:f,blending:Fi,depthWrite:!1,transparent:!0,opacity:0});for(let[b,x]of a){let m=new Rs(h.glowMat);m.position.set(b,2.37,x),m.scale.set(2.2,2.2,1),i.add(m)}let d=Gt(Cp(),!0,!0);d.position.set(wn.x,0,wn.z),d.rotation.y=.3,i.add(d),h.compostMesh=d,h.colliders.push({c:[wn.x,wn.z,.55]}),h.butterflies=[];let p=e==="autumn"?[16757575,16777215,15230511,16171309]:[16765503,16777215,15699886,10471144,16752451];for(let b=0;b<(e==="alpine"?0:9);b++){let x=new He,m=Fe(p),y=Lp(m),_=ie(y,!1),S=ie(y,!1);S.scale.x=-1,x.add(_,S),x.position.set(A(-18,18),A(.8,1.6),A(-28,2)),i.add(x),h.butterflies.push({g:x,l:_,r:S,t:A(0,10),tx:x.position.x,tz:x.position.z,sp:A(.8,1.4)})}let g=new Di(.06,0);h.ffMat=new Tt({color:e==="alpine"?13625599:16774554,transparent:!0,opacity:0}),h.fireflies=[];for(let b=0;b<26;b++){let x=new Ge(g,h.ffMat);x.position.set(A(-20,20),A(.4,1.6),A(-30,4)),i.add(x),h.fireflies.push({m:x,ox:x.position.x,oz:x.position.z,t:A(0,10)})}}function Mh(i,e,t){for(let n=0;n<e;n++){let s=A(-21,21),r=A(-31,4);Ys(s,r)&&t(i,s,r,Math.random())}}function Fu(i,e){for(let[t,n,s]of[[-19.5,-1.5,1.1],[19.8,-3.5,1],[-19.8,-18.5,1.2],[19.8,-28.5,1.1],[-10.5,-29.5,1],[10.5,-29.8,.95]])Ys(t,n,.2)&&(e(i,t,n,s),h.colliders.push({c:[t,n,.5]}))}function ev(i,e){vh(e,170,2.3,(t,n,s,r)=>Math.random()<.55?Eu(t,n,s,r):Gr(t,n,s,r)),Fu(e,Gr);for(let t=0;t<40;t++){let n=Math.random(),[s,r]=n<.33?[A(-21,21),-31.2]:n<.66?[-21.2,A(-31,3)]:[21.2,A(-31,-2)];Hs(i,s,r,A(.7,1.2))}Mh(i,400,(t,n,s,r)=>{r<.12?nh(t,n,s):r<.62?Nn(t,n,s,Fe([16777215,16174405,15699886,10193876,15167313])):r<.9&&_n(t,n,s,A(.4,.8))});for(let t=0;t<160;t++){let n=A(-45,45),s=A(-46,22);Math.abs(n)<22&&s>-32&&s<4.5||s>4&&s<11||(Math.random()<.25?nh(i,n,s):Nn(i,n,s,Fe([16777215,16174405,15699886])))}}function tv(i,e,t){t.add(Du({shore:23.4,x0:21.5,x1:130,z0:-95,z1:4})),t.add(Du({shore:12,axis:"z",x0:-130,x1:130,z0:10.9,z1:70})),i.box(110,.012,7.8,12564132,77,.006,7.9);for(let n of[4.1,11.7]){i.box(110,.32,.4,11116428,77.5,.16,n);for(let s=24;s<70;s+=4)i.box(.5,.55,.5,9866362,s,.27,n)}vh(e,110,3,(n,s,r,o)=>{s>22||(Math.random()<.7?la(n,s,r,o):Gr(n,s,r,o*.9))},[.5,.5,1.01]);for(let[n,s,r]of[[-19.5,-1.5,1.1],[-19.8,-18.5,1.2],[-10.5,-29.5,1],[10.5,-29.8,.95],[19.6,-2.8,1],[20.2,-17.2,1.15],[19.8,-23.5,.9]])Ys(n,s,.2)&&(la(e,n,s,r),h.colliders.push({c:[n,s,.35]}));for(let n=0;n<30;n++){let s=Math.random(),[r,o]=s<.5?[A(-21,15),-31.2]:[-21.2,A(-31,3)];Hs(i,r,o,A(.6,1))}Mh(i,380,(n,s,r,o)=>{if(s>17){o<.35?Au(n,s,r):o<.45&&_n(n,s,r,A(.3,.6));return}o<.15?nh(n,s,r):o<.5?Nn(n,s,r,Fe([16777215,16174405,6269139,15699886])):o<.7&&_n(n,s,r,A(.4,.7))});for(let n=0;n<26;n++)_n(i,A(22.5,26),A(-40,4),A(.5,1.3));for(let n=0;n<70;n++)Au(i,A(17,23),A(-34,4));for(let n=-40;n<22;n+=A(.9,1.6))_n(i,n,A(11,11.5),A(.55,.95));for(let n=0;n<14;n++)_n(i,A(-30,22),A(13,17),A(.6,1.3))}function nv(i,e){vh(e,190,2.2,(t,n,s,r)=>ha(t,n,s,r)),Fu(e,ha);for(let t=0;t<8;t++)qs(i,-56+t*16+A(-4,4),A(-50,-42),A(1.5,2.2));for(let t=0;t<3;t++)qs(i,A(-52,-40),-32+t*14+A(-3,3),A(1.1,1.5)),qs(i,A(40,52),-32+t*14+A(-3,3),A(1.1,1.5));Mh(i,260,(t,n,s,r)=>{r<.25?fa(t,n,s,A(.6,1.1)):r<.45?_n(t,n,s,A(.4,.8)):r<.52&&Hs(t,n,s,A(.5,.8))});for(let t=0;t<120;t++){let n=A(-45,45),s=A(-46,22);Math.abs(n)<22&&s>-32&&s<4.5||s>4&&s<11||(Math.random()<.6?fa(i,n,s,A(.8,1.6)):_n(i,n,s,A(.6,1.2)))}}function iv(i,e){vh(e,180,2.3,(t,n,s,r)=>Math.random()<.25?Eu(t,n,s,r,4164181,3108677):ua(t,n,s,r)),Fu(e,ua);for(let t=0;t<40;t++){let n=Math.random(),[s,r]=n<.33?[A(-21,21),-31.2]:n<.66?[-21.2,A(-31,3)]:[21.2,A(-31,-2)];Xr(i,s,r,A(.8,1.3))}Mh(i,380,(t,n,s,r)=>{r<.3?Xr(t,n,s,A(.5,.9)):r<.45?Nn(t,n,s,Fe([16171309,15230511,16777215])):r<.6?_n(t,n,s,A(.4,.7)):r<.64&&(t.cyl(.04,.05,.14,5,15984335,n,.07,s),t.sphere(.12,7,4,13194810,n,.15,s,1,.55,1))});for(let t=0;t<160;t++){let n=A(-45,45),s=A(-46,22);Math.abs(n)<22&&s>-32&&s<4.5||s>4&&s<11||Xr(i,n,s,A(.6,1.2))}}var _h=[{t:0,sky:12577023,sun:16773590,si:2.7,hi:1.15,hs:16777215,hg:9420650},{t:.5,sky:12577023,sun:16773590,si:2.7,hi:1.15,hs:16777215,hg:9420650},{t:.62,sky:16767400,sun:16762758,si:2.5,hi:1.05,hs:16771276,hg:10469226},{t:.71,sky:11839964,sun:16757658,si:1.7,hi:1.05,hs:14735103,hg:8822908},{t:.79,sky:7636164,sun:12175615,si:1.35,hi:1.05,hs:13161215,hg:7311232},{t:.88,sky:7636164,sun:12175615,si:1.35,hi:1.05,hs:13161215,hg:7311232},{t:.95,sky:16305592,sun:16765608,si:2.2,hi:1.05,hs:16772829,hg:9420650},{t:1,sky:12577023,sun:16773590,si:2.7,hi:1.15,hs:16777215,hg:9420650}],sv={meadow:null,coast:[11133695,12111754,16774364],alpine:[13229810,9676980,16774378],autumn:[16047296,12099680,16769720]},nm=new ge,im=new ge,Uu=new ge;function yh(i,e,t,n){return nm.set(i),im.set(e),n.copy(nm).lerp(im,t)}var rv=420,ov=new ge(13625589),av=new ge(16765562);function lm(i){h.dayT=(h.dayT+i/rv)%1;let e=h.dayT,t=0;for(;t<_h.length-2&&_h[t+1].t<=e;)t++;let n=_h[t],s=_h[t+1],r=Ye((e-n.t)/(s.t-n.t||1),0,1),o=r*r*(3-2*r);yh(n.sky,s.sky,o,h.scene.background),yh(n.sun,s.sun,o,h.sun.color),yh(n.hg,s.hg,o,h.hemi.groundColor);let a=sv[$e.biome],c=e<.6?1:e<.7?1-(e-.6)/.1:e>.95?(e-.95)/.05:0;a&&(h.scene.background.lerp(Uu.set(a[0]),.85*c),h.hemi.groundColor.lerp(Uu.set(a[1]),.7*c),h.sun.color.lerp(Uu.set(a[2]),.6*c)),h.seasonSky&&h.scene.background.lerp(h.seasonSky,.35*c),h.scene.fog.color.copy(h.scene.background),h.sun.intensity=Or(n.si,s.si,o)*($e.biome==="alpine"?.88:1),h.hemi.intensity=Or(n.hi,s.hi,o)*(h.rainK?1-h.rainK*.12:1),yh(n.hs,s.hs,o,h.hemi.color);let l=e>.68&&e<.95?Math.min(1,Math.min((e-.68)/.06,(.95-e)/.05)):0;h.night=l,h.lampMat.color.setRGB(1,.95,.75).multiplyScalar(.75+l*.6),h.winMat&&h.winMat.color.copy(ov).lerp(av,Math.min(1,l*1.2+(e>.6&&e<.68?(e-.6)/.08*.4:0))),h.ffMat.opacity=l*.9,h.glowMat.opacity=l*.85,h.onSky&&h.onSky(e,l)}function Ou(i,e,t=!1){let n=h.camera,s=n.aspect,r=Math.tan(zi.degToRad(n.fov/2)),o=8.4/r,a=5.4/(r*s),c=Ye(Math.max(o,a),18,33)*h.camZoom,l=zi.degToRad(50),u=t?1:1-Math.exp(-6*i);h.camTarget.x+=(e.x-h.camTarget.x)*u,h.camTarget.z+=(e.z-.8-h.camTarget.z)*u,h.camTarget.x=Ye(h.camTarget.x,Wi.minX+3,Wi.maxX-3),h.camTarget.z=Ye(h.camTarget.z,Wi.minZ+2,Wi.maxZ-4),n.position.set(h.camTarget.x,Math.sin(l)*c,h.camTarget.z+Math.cos(l)*c),n.lookAt(h.camTarget.x,0,h.camTarget.z);let f=h.sun;f.target.position.set(h.camTarget.x,0,h.camTarget.z-4),f.position.set(h.camTarget.x+12,30,h.camTarget.z+4);let d=Ye(c*.62,16,30),p=f.shadow.camera;Math.abs(p.right-d)>.5&&(p.left=-d,p.right=d,p.top=d,p.bottom=-d,p.updateProjectionMatrix())}function hm(i){let e=h.time;for(let t of h.butterflies){t.t+=i;let n=t.g.position,s=t.tx-n.x,r=t.tz-n.z,o=Math.hypot(s,r);o<.5?(t.tx=Ye(n.x+A(-6,6),-20,20),t.tz=Ye(n.z+A(-6,6),-30,3)):(n.x+=s/o*t.sp*i,n.z+=r/o*t.sp*i,t.g.rotation.y=Math.atan2(s,r)-Math.PI/2),n.y=1.1+Math.sin(t.t*2.3)*.35;let a=Math.sin(t.t*22)*.9;t.l.rotation.z=a,t.r.rotation.z=-a,t.g.visible=h.night<.6}if(h.night>.01)for(let t of h.fireflies)t.t+=i,t.m.position.set(t.ox+Math.sin(t.t*.7)*1.2,.8+Math.sin(t.t*1.3)*.4,t.oz+Math.cos(t.t*.5)*1.2)}function Bu(i,e){for(let t of h.colliders)if(!t.off){if(t.c){let n=i.x-t.c[0],s=i.z-t.c[1],r=t.c[2]+e,o=n*n+s*s;if(o<r*r){let a=Math.sqrt(o)||.001;i.x=t.c[0]+n/a*r,i.z=t.c[1]+s/a*r}}else if(t.box){let[n,s,r,o]=t.box,a=Ye(i.x,n,r),c=Ye(i.z,s,o),l=i.x-a,u=i.z-c,f=l*l+u*u;if(f<e*e)if(f>1e-6){let d=Math.sqrt(f);i.x=a+l/d*e,i.z=c+u/d*e}else{let d=i.x-n,p=r-i.x,g=i.z-s,b=o-i.z,x=Math.min(d,p,g,b);x===d?i.x=n-e:x===p?i.x=r+e:x===g?i.z=s-e:i.z=o+e}}}i.x=Ye(i.x,Wi.minX,Wi.maxX),i.z=Ye(i.z,Wi.minZ,Wi.maxZ)}var zu=420,Sh=new Qe,wh=new qt,um=new Bt,Th=new C,q3=new C,Eh=new ge,Ah=class{constructor(e){this.scene=e;let t=new Ht({color:16777215});this.bits=new In(new di(1,1,1),t,zu),this.bits.instanceMatrix.setUsage(Z0),this.bits.frustumCulled=!1,this.bits.count=0;for(let s=0;s<zu;s++)this.bits.setColorAt(s,Eh.set(16777215));e.add(this.bits),this.parts=[];let n=new Ht({color:16777215,transparent:!0,opacity:.85});this.puffs=new In(new Di(1,0),n,120),this.puffs.frustumCulled=!1,this.puffs.count=0;for(let s=0;s<120;s++)this.puffs.setColorAt(s,Eh.set(16777215));e.add(this.puffs),this.puffList=[],this.flyers=[],this.billGeo=Yl(),this.billMat=new Ht({vertexColors:!0}),this.billPool=[],this.sparkMat=new Tt({color:16769126}),this.sparkGeo=Dp()}burst(e,t,n=10,s=3,r=3,o=.09,a=.9,c=9){for(let l=0;l<n;l++){this.parts.length>=zu&&this.parts.shift();let u=Math.random()*Math.PI*2,f=s*A(.4,1);this.parts.push({p:new C(e.x,e.y,e.z),v:new C(Math.cos(u)*f,r*A(.6,1.3),Math.sin(u)*f),r:new C(A(0,6),A(0,6),A(0,6)),rv:new C(A(-8,8),A(-8,8),A(-8,8)),life:a,max:a,size:o*A(.7,1.3),c:Array.isArray(t)?t[l%t.length]:t,g:c,flat:o>=.12?1:0})}}confetti(e,t=40){this.burst(e,[16739179,16765503,5164484,10193876,16752451,8115081],t,5,7,.14,1.6,9)}puff(e,t=6,n=.35,s=16777215){for(let r=0;r<t;r++){this.puffList.length>=120&&this.puffList.shift();let o=Math.random()*Math.PI*2;this.puffList.push({p:new C(e.x+Math.cos(o)*.3,e.y+A(0,.3),e.z+Math.sin(o)*.3),v:new C(Math.cos(o)*A(.5,1.5),A(.6,1.6),Math.sin(o)*A(.5,1.5)),life:.7,max:.7,size:n*A(.7,1.2),c:s})}}dust(e,t=15852223){this.puffList.length>=120&&this.puffList.shift(),this.puffList.push({p:new C(e.x+A(-.12,.12),.08,e.z+A(-.12,.12)),v:new C(A(-.3,.3),A(.25,.5),A(-.3,.3)),life:.45,max:.45,size:A(.13,.2),c:t})}fly(e,t,n,s=.4,r=1.2,o=null,a=!1,c=0){this.scene.add(e),e.position.copy(t),this.flyers.push({mesh:e,from:t.clone(),to:n,t:0,dur:s,h:r,onDone:o,shrink:a,spin:c})}bill(){let e=this.billPool.pop()||new Ge(this.billGeo,this.billMat);return e.scale.setScalar(1),e.rotation.set(0,A(-.4,.4),0),e.visible=!0,e}freeBill(e){e.parent&&e.parent.remove(e),this.billPool.push(e)}sparkle(){return new Ge(this.sparkGeo,this.sparkMat)}update(e){let t=0;for(let n=this.parts.length-1;n>=0;n--){let s=this.parts[n];if(s.life-=e,s.life<=0){this.parts.splice(n,1);continue}s.v.y-=s.g*e,s.v.multiplyScalar(Math.exp(-1.5*e)),s.p.addScaledVector(s.v,e),s.p.y<.05&&(s.p.y=.05,s.v.y*=-.3,s.v.x*=.6,s.v.z*=.6),s.r.addScaledVector(s.rv,e)}for(let n of this.parts){let s=Math.min(1,n.life/(n.max*.35));um.set(n.r.x,n.r.y,n.r.z),wh.setFromEuler(um),Th.set(n.size*s,n.size*s*(n.flat?.35:1),n.size*s),Sh.compose(n.p,wh,Th),this.bits.setMatrixAt(t,Sh),this.bits.setColorAt(t,Eh.set(n.c)),t++}this.bits.count=t,this.bits.instanceMatrix.needsUpdate=!0,this.bits.instanceColor&&(this.bits.instanceColor.needsUpdate=!0),t=0;for(let n=this.puffList.length-1;n>=0;n--){let s=this.puffList[n];if(s.life-=e,s.life<=0){this.puffList.splice(n,1);continue}s.p.addScaledVector(s.v,e),s.v.multiplyScalar(Math.exp(-3*e))}for(let n of this.puffList){let s=1-n.life/n.max,r=n.size*(.6+s*.8)*(1-s*s);wh.identity(),Th.set(r,r,r),Sh.compose(n.p,wh,Th),this.puffs.setMatrixAt(t,Sh),this.puffs.setColorAt(t,Eh.set(n.c)),t++}this.puffs.count=t,this.puffs.instanceMatrix.needsUpdate=!0,this.puffs.instanceColor&&(this.puffs.instanceColor.needsUpdate=!0);for(let n=this.flyers.length-1;n>=0;n--){let s=this.flyers[n];s.t=Math.min(1,s.t+e/s.dur);let r=typeof s.to=="function"?s.to():s.to,o=Vl(s.t);s.mesh.position.lerpVectors(s.from,r,o),s.mesh.position.y+=Math.sin(Math.PI*s.t)*s.h,s.spin&&(s.mesh.rotation.y+=s.spin*e),s.shrink&&s.mesh.scale.setScalar(Math.max(.05,1-Math.pow(s.t,3)*.9)),s.t>=1&&(this.flyers.splice(n,1),s.onDone?s.onDone(s.mesh):s.mesh.parent&&s.mesh.parent.remove(s.mesh))}}};var Rh=[0,2,4,7,9,12,14,16,19,21,24,26,28],Vt=i=>440*Math.pow(2,(i-69)/12),Ch=class{constructor(){this.ctx=null,this.sfxOn=!0,this.musicOn=!0,this.popStep=0,this.popT=0,this.dropStep=0,this.dropT=0,this.lastCoin=0,this.nextBar=0,this.bar=0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;try{this.ctx=new e}catch{return}let t=this.ctx;this.master=t.createGain(),this.master.gain.value=.9;let n=t.createDynamicsCompressor();n.threshold.value=-18,n.ratio.value=3,this.master.connect(n).connect(t.destination),this.sfx=t.createGain(),this.sfx.gain.value=this.sfxOn?.55:0,this.sfx.connect(this.master),this.mus=t.createGain(),this.mus.gain.value=this.musicOn?.32:0,this.mus.connect(this.master),this.verb=t.createConvolver();let s=t.sampleRate*2.2,r=t.createBuffer(2,s,t.sampleRate);for(let o=0;o<2;o++){let a=r.getChannelData(o);for(let c=0;c<s;c++)a[c]=(Math.random()*2-1)*Math.pow(1-c/s,3)}this.verb.buffer=r,this.verbIn=t.createGain(),this.verbIn.gain.value=.35,this.verbIn.connect(this.verb).connect(this.master),t.state==="suspended"&&t.resume().catch(()=>{}),this.nextBar=t.currentTime+.3}setSfx(e){this.sfxOn=e,this.sfx&&this.sfx.gain.setTargetAtTime(e?.55:0,this.ctx.currentTime,.05)}setMusic(e){this.musicOn=e,this.mus&&this.mus.gain.setTargetAtTime(e?.32:0,this.ctx.currentTime,.3)}note(e,t,n,s,r="sine",o=this.sfx,a=.005,c=.3){let l=this.ctx,u=l.createOscillator(),f=l.createGain();if(u.type=r,u.frequency.value=e,f.gain.setValueAtTime(0,t),f.gain.linearRampToValueAtTime(s,t+a),f.gain.exponentialRampToValueAtTime(1e-4,t+n),u.connect(f).connect(o),c>0){let d=l.createGain();d.gain.value=c,f.connect(d).connect(this.verbIn)}u.start(t),u.stop(t+n+.05)}ok(){return this.ctx&&this.ctx.state==="running"}pop(){if(!this.ok()||!this.sfxOn)return;let e=this.ctx.currentTime;e-this.popT>.7&&(this.popStep=0),this.popT=e;let t=72+Rh[Math.min(this.popStep,Rh.length-1)];this.popStep++,this.note(Vt(t),e,.18,.22,"triangle"),this.note(Vt(t+12),e,.08,.05,"sine")}drop(){if(!this.ok()||!this.sfxOn)return;let e=this.ctx.currentTime;e-this.dropT>.7&&(this.dropStep=0),this.dropT=e;let t=60+Rh[Math.min(this.dropStep,8)];this.dropStep++,this.note(Vt(t),e,.14,.2,"sine"),this.note(Vt(t)*2.01,e,.05,.05,"triangle",this.sfx,.002,0)}coin(){if(!this.ok()||!this.sfxOn)return;let e=this.ctx.currentTime;if(e-this.lastCoin<.05)return;this.lastCoin=e;let t=1568+Math.random()*120;this.note(t,e,.12,.12,"square",this.sfx,.002,.1),this.note(t*1.5,e+.06,.3,.1,"sine",this.sfx,.002,.3)}sold(){if(!this.ok()||!this.sfxOn)return;let e=this.ctx.currentTime;this.note(Vt(84),e,.15,.08,"sine"),this.note(Vt(91),e+.07,.25,.08,"sine")}pay(e){if(!this.ok()||!this.sfxOn)return;let t=this.ctx.currentTime,n=67+Rh[e%8];this.note(Vt(n),t,.08,.1,"triangle",this.sfx,.002,.05)}unlock(){if(!this.ok()||!this.sfxOn)return;let e=this.ctx.currentTime;[60,64,67,72,76,79,84].forEach((t,n)=>this.note(Vt(t),e+n*.06,.9,.13,"triangle",this.sfx,.005,.5)),this.whoosh(e)}level(){if(!this.ok()||!this.sfxOn)return;let e=this.ctx.currentTime;[72,76,79,84,79,84,88].forEach((n,s)=>this.note(Vt(n),e+s*.09,.6,.14,"triangle",this.sfx,.005,.5)),[60,64,67].forEach(n=>this.note(Vt(n),e+.5,1.6,.08,"sine",this.sfx,.05,.6))}lucky(){if(!this.ok()||!this.sfxOn)return;let e=this.ctx.currentTime;[79,83,86,91,95].forEach((t,n)=>this.note(Vt(t),e+n*.055,.7,.09,"sine",this.sfx,.003,.7)),this.note(Vt(98),e+.3,1.1,.05,"triangle",this.sfx,.01,.8)}bark(){if(!this.ok()||!this.sfxOn)return;let e=this.ctx,t=e.currentTime;for(let n=0;n<2;n++){let s=t+n*.17,r=e.createOscillator(),o=e.createBiquadFilter(),a=e.createGain();r.type="sawtooth",r.frequency.setValueAtTime(380-n*30,s),r.frequency.exponentialRampToValueAtTime(200,s+.1),o.type="lowpass",o.frequency.value=1100,o.Q.value=3,a.gain.setValueAtTime(1e-4,s),a.gain.linearRampToValueAtTime(.07,s+.012),a.gain.exponentialRampToValueAtTime(1e-4,s+.12),r.connect(o).connect(a).connect(this.sfx),r.start(s),r.stop(s+.14)}}fanfare(){if(!this.ok()||!this.sfxOn)return;let e=this.ctx.currentTime;[67,72,76,79,76,79,84].forEach((t,n)=>this.note(Vt(t),e+n*.11,n===6?1.1:.3,.12,"square",this.sfx,.004,.35)),[48,55,60].forEach(t=>this.note(Vt(t),e+.66,1.4,.08,"triangle",this.sfx,.02,.5))}travel(){if(!this.ok()||!this.sfxOn)return;let e=this.ctx.currentTime;this.whoosh(e),[72,76,79,84].forEach((t,n)=>this.note(Vt(t),e+.12+n*.09,.4,.09,"triangle",this.sfx,.004,.3))}star(){if(!this.ok()||!this.sfxOn)return;let e=this.ctx.currentTime;[76,83,88,91,96].forEach((t,n)=>this.note(Vt(t),e+n*.07,.9,.1,"sine",this.sfx,.003,.7))}quest(){if(!this.ok()||!this.sfxOn)return;let e=this.ctx.currentTime;[79,84,88].forEach((t,n)=>this.note(Vt(t),e+n*.08,.5,.11,"sine",this.sfx,.004,.5))}click(){!this.ok()||!this.sfxOn||this.note(880,this.ctx.currentTime,.06,.08,"triangle",this.sfx,.002,0)}honk(){if(!this.ok()||!this.sfxOn)return;let e=this.ctx.currentTime;for(let[t,n]of[[0,392],[.22,392]])this.note(n,e+t,.18,.09,"square",this.sfx,.01,.1),this.note(n*1.26,e+t,.18,.06,"square",this.sfx,.01,.1)}cluck(){if(!this.ok()||!this.sfxOn)return;let e=this.ctx,t=e.currentTime,n=e.createOscillator(),s=e.createGain();n.type="triangle",n.frequency.setValueAtTime(700,t),n.frequency.exponentialRampToValueAtTime(380,t+.09),s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(.05,t+.01),s.gain.exponentialRampToValueAtTime(1e-4,t+.12),n.connect(s).connect(this.sfx),n.start(t),n.stop(t+.15)}whoosh(e){let t=this.ctx,n=t.sampleRate*.5,s=t.createBuffer(1,n,t.sampleRate),r=s.getChannelData(0);for(let l=0;l<n;l++)r[l]=Math.random()*2-1;let o=t.createBufferSource();o.buffer=s;let a=t.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(400,e),a.frequency.exponentialRampToValueAtTime(3e3,e+.4);let c=t.createGain();c.gain.setValueAtTime(1e-4,e),c.gain.linearRampToValueAtTime(.12,e+.1),c.gain.exponentialRampToValueAtTime(1e-4,e+.5),o.connect(a).connect(c).connect(this.sfx),o.start(e)}chirp(){if(!this.ok()||!this.sfxOn)return;let e=this.ctx,t=e.currentTime+Math.random()*.2,n=2+Math.floor(Math.random()*3),s=2600+Math.random()*1400;for(let r=0;r<n;r++){let o=e.createOscillator(),a=e.createGain(),c=t+r*.11;o.type="sine",o.frequency.setValueAtTime(s,c),o.frequency.exponentialRampToValueAtTime(s*1.35,c+.06),a.gain.setValueAtTime(1e-4,c),a.gain.linearRampToValueAtTime(.025,c+.01),a.gain.exponentialRampToValueAtTime(1e-4,c+.08),o.connect(a).connect(this.mus),o.start(c),o.stop(c+.1)}}update(){if(!this.ok())return;let e=this.ctx,t=3.2;for(;this.nextBar<e.currentTime+.5;){let n=this.nextBar,r=[[48,55,64,71],[45,52,60,67],[41,48,57,64],[43,50,59,62]][Math.floor(this.bar/2)%4];for(let a of r.slice(1)){let c=e.createOscillator(),l=e.createGain(),u=e.createBiquadFilter();u.type="lowpass",u.frequency.value=900,c.type="triangle",c.frequency.value=Vt(a),c.detune.value=(Math.random()-.5)*8,l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(.045,n+1),l.gain.linearRampToValueAtTime(.03,n+t-.4),l.gain.exponentialRampToValueAtTime(1e-4,n+t+.8),c.connect(u).connect(l).connect(this.mus);let f=e.createGain();f.gain.value=.5,l.connect(f).connect(this.verbIn),c.start(n),c.stop(n+t+1)}this.note(Vt(r[0]-12),n,1.4,.09,"sine",this.mus,.02,.1),this.note(Vt(r[0]-12),n+t/2,1.2,.06,"sine",this.mus,.02,.1);let o=8;for(let a=0;a<o;a++)if(Math.random()<(a%2===0?.42:.18)){let c=[72,74,76,79,81,84,86],l=c[Math.floor(Math.random()*c.length)];Math.random()<.4&&(l=r[2]+12);let u=n+a*t/o;this.note(Vt(l),u,.9,.07,"sine",this.mus,.004,.5),this.note(Vt(l)*4,u,.12,.012,"sine",this.mus,.002,.2)}this.nextBar+=t,this.bar++,Math.random()<.3&&setTimeout(()=>this.chirp(),Math.random()*2500)}}};var Qr={};Pm(Qr,{KEY:()=>va,ORDERS_LEVEL:()=>js,addSeeds:()=>yi,buyPerk:()=>Wu,checkStars:()=>wa,claimDaily:()=>Zu,defaultSave:()=>_i,ensureRequests:()=>si,farmRec:()=>Ma,idleCapSecs:()=>Ta,idleRate:()=>Jr,inSeason:()=>$u,loadSave:()=>Vu,masteryMul:()=>Ph,masteryNext:()=>qu,masteryTier:()=>jr,migrate:()=>Gu,newFarmRecord:()=>ya,offlineFor:()=>Hu,owned:()=>on,perk:()=>_t,progress:()=>Sa,rand:()=>A,requestSale:()=>Yu,season:()=>ii,seasonMul:()=>Xu,settle:()=>Ks,settleAll:()=>Kr,starParts:()=>Ih,stars:()=>Zs,totalStars:()=>Js});var va="cloverHollow.save.v1";function ya(i=!1){return{owned:i,unlocked:{},padPaid:{},up:{},quest:{i:0,prog:0,gen:null},world:null,truck:null,t:Date.now(),bank:0,earned:0}}function _i(){return{v:2,cash:0,xp:0,level:1,seeds:0,farm:"hollow",farms:{hollow:ya(!0)},up:{},perks:{},stats:{earned:0,served:0,harvested:0,trucks:0,sold:{},play:0,festivals:0,requests:0,seeds:0},requests:[],daily:{day:"",streak:0},settings:{music:!0,sfx:!0},t:Date.now(),seen:!1}}function Gu(i){if(!i||typeof i!="object")return _i();if(i.v===2){let n=_i(),s=Object.assign(n,i);s.stats=Object.assign(_i().stats,i.stats||{});for(let r in s.farms)s.farms[r]=Object.assign(ya(),s.farms[r]);return(!kt[s.farm]||!s.farms[s.farm]||!s.farms[s.farm].owned)&&(s.farm="hollow"),s}if(i.v!==1)return _i();let e=i.up||{},t=_i();return Object.assign(t,{cash:i.cash||0,xp:i.xp||0,level:i.level||1,clovers:i.clovers||0,cloverSeen:!!i.cloverSeen,settings:i.settings||t.settings,seen:!!i.seen,t:i.t||Date.now()}),t.stats=Object.assign(t.stats,i.stats||{}),t.up={cap:e.cap||0,speed:e.speed||0},t.farms.hollow=Object.assign(ya(!0),{unlocked:i.unlocked||{},padPaid:i.padPaid||{},up:{grow:e.grow||0,price:e.price||0,shelf:e.shelf||0,helper:e.helper||0},quest:i.quest||{i:0,prog:0,gen:null},world:i.world||null,truck:i.truck||null,t:i.t||Date.now()}),t.migrated=!0,t}function Vu(i){if(i&&(i.v===1||i.v===2))return Gu(i);try{let e=localStorage.getItem(va);if(e)return Gu(JSON.parse(e))}catch{}return _i()}var Ma=i=>h.S.farms[i]||(h.S.farms[i]=ya()),on=i=>!!(h.S.farms[i]&&h.S.farms[i].owned),_t=i=>h.S&&h.S.perks&&h.S.perks[i]||0;function Ih(i){let e=kt[i],t=h.S.farms[i];if(!t||!t.owned)return[!1,!1,!1];let n=t.unlocked,s=r=>e.unlocks.filter(r).every(o=>n[o.id]);return[s(r=>r.kind==="shelf"),s(r=>r.kind==="helper"||r.kind==="cashier"),s(()=>!0)]}var Zs=i=>Ih(i).filter(Boolean).length,Js=()=>Xt.reduce((i,e)=>i+Zs(e),0);function Sa(i){let e=kt[i],t=h.S.farms[i];return t?e.unlocks.filter(n=>t.unlocked[n.id]).length/e.unlocks.length:0}function wa(i){let e=h.S;e.starSeen=e.starSeen||{};let t=Zs(i),n=e.starSeen[i]||0;return t>n?(e.starSeen[i]=t,yi(5*(t-n)),t):0}var cv=()=>1+tn.bonus*Math.min(tn.max,Math.floor((h.S.clovers||0)/tn.step));function Jr(i){let e=kt[i],t=h.S.farms[i];if(!t||!t.owned)return 0;let n=4+(t.up.helper||0),s=0;for(let r of e.unlocks){if(r.kind!=="helper"||!t.unlocked[r.id])continue;let o=r.route[r.route.length-1][1].split(":")[1];s+=(nt[o]?nt[o].price*Ph(o):5*e.econ)*n/18}return t.unlocked.cashier&&(s*=1.15),s*(1+.1*(t.up.price||0))*cv()*.26*(1+.15*_t("idle"))}var Ta=()=>3600*(2+_t("pockets"));function Ks(i,e=Date.now()){let t=h.S.farms[i];if(!t||!t.owned)return 0;let n=Math.max(0,(e-(t.t||e))/1e3);if(t.t=e,i===h.S.farm&&h.started)return t.bank||0;let s=Jr(i);return t.bank=Math.min(s*Ta(),(t.bank||0)+s*n),t.bank}function Kr(){let i=Date.now();for(let e of Xt)on(e)&&e!==h.S.farm&&Ks(e,i)}function Hu(i,e){return e<90?0:Math.round(Jr(i)*Math.min(e,Ta()))}function yi(i){i&&(h.S.seeds=(h.S.seeds||0)+i,h.S.stats.seeds=(h.S.stats.seeds||0)+i,h.ui&&h.ui.setSeeds(!0))}function Wu(i){let e=ba.find(s=>s.id===i),t=_t(i);if(!e||t>=e.max)return!1;let n=_a(e,t);return(h.S.seeds||0)<n?!1:(h.S.seeds-=n,h.S.perks[i]=t+1,h.ui&&h.ui.setSeeds(),!0)}function jr(i){let e=h.S.stats.sold&&h.S.stats.sold[i]||0,t=0;for(let n of ps.steps)e>=n&&t++;return t}var Ph=i=>1+ps.bonus*jr(i);function qu(i){let e=h.S.stats.sold&&h.S.stats.sold[i]||0,t=jr(i),n=t?ps.steps[t-1]:0,s=ps.steps[t];return{n:e,tier:t,max:ps.steps.length,prog:s?(e-n)/(s-n):1,next:s||null}}function ii(){let i=h.S&&h.S.stats.play||0,e=Math.floor(i/Xs)%4;return{i:e,k:i%Xs/Xs,...$s[e]}}var Xu=i=>nt[i]&&nt[i].season===ii().i?1+$s[ii().i].bonus:1,$u=()=>Object.keys(nt).filter(i=>nt[i].season===ii().i&&nt[i].price>0);function lv(i){let e=kt[i],t=h.S.farms[i],n=[e.start.shelf];for(let s of e.unlocks)s.kind==="shelf"&&t.unlocked[s.id]&&n.push(s.type);return n}function dm(){let i=Xt.filter(on),e=[];return i.forEach((t,n)=>{let s=n>=i.length-2?3:1;for(let r of lv(t))for(let o=0;o<s;o++)e.push(r)}),e}function hv(){let i=h.S,e=dm(),t=new Set(i.requests.flatMap(u=>u.items.map(f=>f.type))),n=e.filter(u=>!t.has(u));n.length<1&&(n=e);let s=[],r=new Set(n).size,o=Math.min(r,r>3&&Math.random()<.5?3:2);for(let u=0;u<o;u++){let f=Fe(n);n=n.filter(d=>d!==f),s.push({type:f,n:Wn(8,16)+Math.min(24,Math.floor(i.level/2)),have:0})}let a=4*kt[Xt.filter(on).pop()].econ,c=0;for(let u of s)c+=Math.max(nt[u.type].price,a)*u.n*1.6;let l=["the bakery in town","the village school","the harbour inn","the mountain lodge","the autumn fair","the town mayor","a wedding party","the train station caf\xE9","the library picnic","the lighthouse keeper"];return{id:Math.random().toString(36).slice(2,8),who:Fe(l),items:s,cash:Math.round(c),seeds:1+s.length}}var js=5;function si(){let i=h.S;if(i.requests=(i.requests||[]).filter(n=>n.items.every(s=>nt[s.type])),i.level<js)return;let e=new Set(dm()).size,t=e>=4?3:e>=2?2:1;for(;i.requests.length<t;)i.requests.push(hv())}function Yu(i,e){let t=h.S,n=[];for(let s of t.requests||[]){let r=!1;for(let o of s.items)o.type===i&&o.have<o.n&&(o.have=Math.min(o.n,o.have+e),r=!0);r&&s.items.every(o=>o.have>=o.n)&&n.push(s)}for(let s of n)t.requests.splice(t.requests.indexOf(s),1),t.stats.requests=(t.stats.requests||0)+1;return n.length&&si(),n}var fm=i=>`${i.getFullYear()}-${i.getMonth()+1}-${i.getDate()}`;function Zu(){let i=h.S,e=new Date,t=fm(e);if(i.daily.day===t)return null;let n=new Date(e);n.setDate(n.getDate()-1);let s=i.daily.day===fm(n)?i.daily.streak+1:1;i.daily={day:t,streak:s};let r=Xt.filter(on).map(c=>kt[c].econ).reduce((c,l)=>Math.max(c,l),1),o=2+Math.min(s,6),a=Math.round((30+10*i.level)*r*(1+Math.min(s,7)*.1));return{streak:s,seeds:o,cash:a}}var Ju=new C,uv=3,Lh=()=>Math.min(tn.max,Math.floor((h.S.clovers||0)/tn.step)),pm=()=>1+tn.bonus*Lh(),kh=class{constructor(){this.list=[],this.t=A(28,45),this.geo=Ql();let e=document.createElement("canvas");e.width=e.height=64;let t=e.getContext("2d"),n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,250,190,0.95)"),n.addColorStop(.4,"rgba(210,255,160,0.45)"),n.addColorStop(1,"rgba(200,255,150,0)"),t.fillStyle=n,t.fillRect(0,0,64,64),this.glowMat=new ss({map:new pi(e),blending:Fi,depthWrite:!1,transparent:!0}),this.avoid=Fn.filter(s=>s.pad).map(s=>s.pad)}spot(){let e=h.player.pos;for(let t=0;t<200;t++){let n=A(-20.5,20.5),s=A(-30.5,3.5),r=Math.hypot(n-e.x,s-e.z);if(!(r<4||r>24)&&Ys(n,s,.6)&&!this.avoid.some(([o,a])=>Math.hypot(o-n,a-s)<1.8)&&!this.list.some(o=>Math.hypot(o.x-n,o.z-s)<4))return[n,s]}return null}spawn(){if(this.list.length>=uv)return!1;let e=this.spot();if(!e)return!1;let[t,n]=e,s=new He;s.position.set(t,0,n);let r=ie(this.geo,!0,!1);r.position.y=.5,r.rotation.x=.5,r.scale.setScalar(1.35),s.add(r);let o=new Rs(this.glowMat);return o.scale.set(1.5,1.5,1),o.position.y=.45,s.add(o),s.scale.setScalar(.001),h.scene.add(s),this.list.push({x:t,z:n,group:s,leaf:r,t:A(0,6),grow:0,sparkT:A(.3,1)}),h.S.cloverSeen||(h.S.cloverSeen=!0,h.ui.toast("A lucky clover sprouted somewhere. Can you find it?","good"),h.ui.setLuck(!0)),!0}nearest(e,t,n){let s=null,r=n;for(let o of this.list){let a=Math.hypot(o.x-e,o.z-t);a<r&&(r=a,s=o)}return s}afterRain(){let e=0;for(;e<2&&this.spawn();)e++;e&&h.ui.toast("The rain woke up some lucky clovers","good")}collect(e){e.gone=!0,this.list.splice(this.list.indexOf(e),1);let t=h.S,n=Lh();t.clovers=(t.clovers||0)+1;let s=Math.round((12+5*t.level)*$e.econ*h.game.priceMul()*(1+.25*_t("fortune"))),r=Ju.set(e.x,1.2,e.z).clone();h.fx.fly(e.group,e.group.position.clone().setY(.4),()=>Ju.set(h.player.pos.x,1.6,h.player.pos.z),.45,1.4,a=>{h.scene.remove(a)},!0,8),h.fx.burst(r,[5620826,9166970,16774054,16777215],18,2.6,4.5,.1,1.1,6),h.audio.lucky(),h.game.earn(s,r,"gold"),h.game.addXP(6),h.game.event("clover",null,1);let o=Lh();o>n&&(h.ui.toast(`Lucky charm ${o}! Everything sells for ${Math.round(tn.bonus*o*100)}% more`,"good"),h.fx.confetti(r,40)),h.ui.setLuck(!0,!0)}update(e){if(!h.started)return;this.t-=e,this.t<=0&&(this.t=A(40,75)*(1-.15*_t("fortune")),this.spawn());let t=h.player.pos;for(let n=this.list.length-1;n>=0;n--){let s=this.list[n];if(s.t+=e,s.grow<1){s.grow=Math.min(1,s.grow+e/.6);let r=s.grow;s.group.scale.setScalar(Math.max(.001,1+2.70158*(r-1)**3+1.70158*(r-1)**2))}s.leaf.rotation.y+=e*1.4,s.leaf.position.y=.5+Math.sin(s.t*2.4)*.08,s.sparkT-=e,s.sparkT<=0&&(s.sparkT=A(.7,1.4),h.fx.burst(Ju.set(s.x,.7,s.z),[16774054,16777215],2,.6,1.6,.05,.7,1)),s.grow>=1&&Math.hypot(t.x-s.x,t.z-s.z)<.9&&this.collect(s)}}};function Ku(){let i=h.S.clovers||0,e=Lh(),t=e>=tn.max?null:(e+1)*tn.step-i;return{n:i,tier:e,bonus:Math.round(tn.bonus*e*100),next:t,prog:e>=tn.max?1:Ye(i%tn.step/tn.step,0,1)}}var ve=i=>document.getElementById(i),ri=new C,Dh=class{constructor(){this.input={x:0,y:0},this.keys={},this.joy={id:null,ox:0,oy:0,active:!1},this.pointers=new Map,this.pinch=0,this.bubbles=new Map,this.floats=[],this.shownCash=0,this.cashBump=0,this.labels=ve("labels"),this.bindInput(),this.bindButtons()}bindInput(){let e=ve("touch");e.addEventListener("pointerdown",n=>{if(h.audio.init(),this.pointers.set(n.pointerId,{x:n.clientX,y:n.clientY}),this.pointers.size===2){this.endJoy();let[s,r]=[...this.pointers.values()];this.pinch=Math.hypot(s.x-r.x,s.y-r.y);return}if(this.joy.id===null){this.joy={id:n.pointerId,ox:n.clientX,oy:n.clientY,active:!0};let s=ve("joy");s.style.transform=`translate(${n.clientX-60}px, ${n.clientY-60}px)`,s.classList.add("on"),ve("knob").style.transform="translate(0px, 0px)"}try{e.setPointerCapture(n.pointerId)}catch{}n.preventDefault()}),e.addEventListener("pointermove",n=>{if(!this.pointers.has(n.pointerId))return;if(this.pointers.set(n.pointerId,{x:n.clientX,y:n.clientY}),this.pointers.size===2){let[u,f]=[...this.pointers.values()],d=Math.hypot(u.x-f.x,u.y-f.y);this.pinch>0&&(h.camZoom=Ye(h.camZoom*(this.pinch/d),.7,1.35)),this.pinch=d;return}if(n.pointerId!==this.joy.id)return;let s=n.clientX-this.joy.ox,r=n.clientY-this.joy.oy,o=Math.hypot(s,r),a=52;o>a&&(this.joy.ox+=s/o*(o-a),this.joy.oy+=r/o*(o-a),ve("joy").style.transform=`translate(${this.joy.ox-60}px, ${this.joy.oy-60}px)`,s=s/o*a,r=r/o*a),ve("knob").style.transform=`translate(${s}px, ${r}px)`;let c=Math.min(1,o/a),l=o>4?c/Math.max(.001,Math.hypot(s,r)):0;this.input.x=s*l,this.input.y=r*l});let t=n=>{this.pointers.delete(n.pointerId),this.pointers.size<2&&(this.pinch=0),n.pointerId===this.joy.id&&this.endJoy()};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),e.addEventListener("wheel",n=>{h.camZoom=Ye(h.camZoom*(1+Math.sign(n.deltaY)*.08),.7,1.35),n.preventDefault()},{passive:!1}),window.addEventListener("keydown",n=>{n.target&&n.target.tagName==="BUTTON"&&(n.key===" "||n.key==="Enter")||(this.keys[n.key.toLowerCase()]=!0,h.audio.init(),["arrowup","arrowdown","arrowleft","arrowright"," "].includes(n.key.toLowerCase())&&n.preventDefault(),n.key==="Escape"&&this.closeModal())}),window.addEventListener("keyup",n=>{this.keys[n.key.toLowerCase()]=!1}),window.addEventListener("blur",()=>{this.keys={},this.endJoy()})}endJoy(){this.joy.id=null,this.joy.active=!1,this.input.x=this.input.y=0,ve("joy").classList.remove("on")}readInput(){if(this.joy.active)return this.input;let e=this.keys,t=(e.d||e.arrowright?1:0)-(e.a||e.arrowleft?1:0),n=(e.s||e.arrowdown?1:0)-(e.w||e.arrowup?1:0),s=Math.hypot(t,n);return s>0&&(t/=s,n/=s),{x:t,y:n}}bindButtons(){ve("btnUp").addEventListener("click",()=>{h.audio.init(),h.audio.click(),this.openUpgrades()}),ve("btnLuck").addEventListener("click",()=>{h.audio.init(),h.audio.click(),this.openLuck()}),ve("btnMap").addEventListener("click",()=>{h.audio.init(),h.audio.click(),h.map.show()}),ve("btnBook").addEventListener("click",()=>{h.audio.init(),h.audio.click(),this.openBook()}),ve("chips").addEventListener("click",e=>{let t=e.target.closest(".chip");t&&(h.audio.click(),t.id==="chipSeason"?this.openBook("seasons"):t.id==="chipGold"?this.toast("Golden hour: everything sells for 10% more until sunset"):t.id==="chipRain"&&this.toast("Rainbow: golden crops are much more common for a little while"))}),ve("btnSet").addEventListener("click",()=>{h.audio.init(),h.audio.click(),this.openSettings()}),ve("modalBg").addEventListener("click",e=>{e.target===ve("modalBg")&&this.closeModal()}),ve("modalClose").addEventListener("click",()=>this.closeModal())}openModal(e,t,n=""){ve("modalTitle").textContent=e,ve("modalBody").innerHTML=t,ve("modal").className=n,ve("modalBg").classList.add("on"),this.modalOpen=!0,h.ui.endJoy()}closeModal(){if(this.onClose){let e=this.onClose;this.onClose=null,e()}ve("modalBg").classList.remove("on"),this.modalOpen=!1,this.modalKind=null}openUpgrades(){this.modalKind="up",this.openModal("Tool shed",'<div id="upList"></div>',"sheet"),this.renderUpgrades()}renderUpgrades(){let e=ve("upList");if(!e)return;let t=n=>{let r=(n.scope==="farm"?h.F.up:h.S.up)[n.id]||0,o=r>=n.max,a=xa(n,r,$e.econ),c=!o&&h.S.cash>=a,l=Array.from({length:Math.min(n.max,15)},(u,f)=>`<i class="${f<r?"f":""}"></i>`).join("");return`<div class="up">
        <img src="${h.iconURL[n.icon]||""}" alt="">
        <div class="upText"><b>${n.name}</b><span>${o?"Fully upgraded":n.desc(r)}</span><div class="dots">${l}</div></div>
        <button class="buy${c?"":" no"}" data-id="${n.id}" ${o?"disabled":""}>${o?"Max":`<img src="${h.iconURL.bill}" alt="">${Je(a)}`}</button>
      </div>`};e.innerHTML='<h3 class="sec">You, the farmer <em>\xB7 every farm</em></h3>'+Yr.filter(n=>n.scope==="farmer").map(t).join("")+`<h3 class="sec">${$e.name} <em>\xB7 this farm only</em></h3>`+Yr.filter(n=>n.scope==="farm").map(t).join(""),e.querySelectorAll("button.buy").forEach(n=>n.addEventListener("click",()=>{h.game.buyUpgrade(n.dataset.id)?this.renderUpgrades():(n.classList.remove("shake"),n.offsetWidth,n.classList.add("shake"))}))}openSettings(){this.modalKind="set";let e=h.S,t=e.stats,n=Math.floor((t.play||0)/60),s=`
      <div class="setRow"><span>Music</span><button class="tog${e.settings.music?" on":""}" id="togMusic" aria-pressed="${e.settings.music}"><i></i></button></div>
      <div class="setRow"><span>Sound effects</span><button class="tog${e.settings.sfx?" on":""}" id="togSfx" aria-pressed="${e.settings.sfx}"><i></i></button></div>
      <div class="stats">
        <div><b>${Je(t.earned||0)}</b><span>earned in total</span></div>
        <div><b>${Je(t.served||0)}</b><span>happy visitors</span></div>
        <div><b>${Je(t.harvested||0)}</b><span>crops picked</span></div>
        <div><b>${Je(t.trucks||0)}</b><span>truck orders</span></div>
        <div><b>${Xt.reduce((r,o)=>r+(e.farms[o]?Object.keys(e.farms[o].unlocked).length:0),0)}</b><span>places built</span></div>
        <div><b>${n}m</b><span>time on the farm</span></div>
        <div><b>${e.clovers||0}</b><span>lucky clovers</span></div>
        <div><b>${t.festivals||0}</b><span>market days</span></div>
        <div><b>${Js()}</b><span>farm stars</span></div>
        <div><b>${t.requests||0}</b><span>valley orders</span></div>
        <div><b>${t.seeds||0}</b><span>seeds found</span></div>
      </div>
      <p class="hint">Move with a finger anywhere on the screen, or with WASD / arrow keys. Walk over crops to pick them, near stalls to stock them, and stand on a price tag to build.</p>
      <button class="danger" id="btnReset">Start the whole valley again</button>`;this.openModal("Settings",s),ve("togMusic").addEventListener("click",r=>{e.settings.music=!e.settings.music,h.audio.setMusic(e.settings.music),r.currentTarget.classList.toggle("on",e.settings.music),r.currentTarget.setAttribute("aria-pressed",e.settings.music)}),ve("togSfx").addEventListener("click",r=>{e.settings.sfx=!e.settings.sfx,h.audio.setSfx(e.settings.sfx),r.currentTarget.classList.toggle("on",e.settings.sfx),r.currentTarget.setAttribute("aria-pressed",e.settings.sfx)}),ve("btnReset").addEventListener("click",r=>{let o=r.currentTarget;if(!o.dataset.sure){o.dataset.sure="1",o.textContent="Tap again to erase every farm";return}h.game.reset()})}openLuck(){this.modalKind="luck";let e=Ku(),t=e.next===null?"Your luck is as high as it goes.":`Find ${e.next} more for the next lucky charm (+${Math.round(tn.bonus*100)}% prices on every farm).`,n=`
      <div class="luckBig"><img src="${h.iconURL.clover}" alt=""><div><b>${e.n}</b><span>lucky clovers found</span></div></div>
      <p class="hint">Four-leaf clovers sprout in the grass now and then, and after rain. Walk over one to pick it.</p>
      <p class="hint">Every ${tn.step} clovers make the whole market luckier. Right now everything sells for <b>${e.bonus}%</b> more.</p>
      <p class="hint">${t}${h.dog?" Your dog barks when it finds one.":""}</p>`;this.openModal("Lucky clovers",n)}setLuck(e,t=!1){let n=ve("btnLuck");if(!e&&!h.S.cloverSeen)return;n.hidden=!1;let s=Ku();ve("luckText").textContent=s.n,n.querySelector("#luckBar b").style.width=Math.round(s.prog*100)+"%",t&&(n.classList.remove("bump"),n.offsetWidth,n.classList.add("bump"))}setFestival(e,t=1,n=0){let s=ve("fest");if(!e){s.hidden=!0;return}s.hidden=!1,ve("festText").textContent=`prices +${Math.round((qi.pay-1)*100)}% \xB7 ${Math.ceil(n)}s`,s.querySelector("#festBar b").style.width=Math.round(t*100)+"%"}update(e){let t=h.S,n=t.cash-this.shownCash;Math.abs(n)<.5?this.shownCash=t.cash:this.shownCash+=n*(1-Math.exp(-10*e));let s=Je(this.shownCash);s!==this._cashTxt&&(ve("cash").textContent=s,this._cashTxt=s),this.cashBump>0&&(this.cashBump-=e,ve("cashPill").style.transform=`scale(${1+Math.max(0,this.cashBump)*.5})`);let r=ga(t.level),o=Ye(t.xp/r*100,0,100);Math.abs(o-(this._xp||-1))>.2&&(ve("xpFill").style.width=o+"%",this._xp=o),this._lvl!==t.level&&(ve("lvl").textContent=t.level,this._lvl=t.level),this._chipT=(this._chipT||0)-e,this._chipT<=0&&(this._chipT=.5,this.updateChips()),this.modalKind==="up"&&(this._upT=(this._upT||0)-e,this._upT<=0&&(this._upT=.4,this.refreshBuyButtons())),this.updateLabels(e)}refreshBuyButtons(){document.querySelectorAll("#upList button.buy").forEach(e=>{let t=Yr.find(s=>s.id===e.dataset.id),n=(t.scope==="farm"?h.F.up:h.S.up)[t.id]||0;e.classList.toggle("no",n>=t.max||h.S.cash<xa(t,n,$e.econ))})}bumpCash(){this.cashBump=.18}setQuest(e){let t=ve("quest");if(!e){t.classList.add("hide");return}t.classList.remove("hide","done"),ve("qIcon").src=e.icon&&h.iconURL[e.icon]||"",ve("qText").textContent=e.text,ve("qReward").innerHTML=`<img src="${h.iconURL.bill}" alt="">${Je(e.reward)}`,this.setQuestProgress(e.prog,e.n)}setQuestProgress(e,t){ve("qBar").style.width=Ye(e/t*100,0,100)+"%",ve("qCount").textContent=`${Math.min(e,t)} / ${t}`}questDone(){ve("quest").classList.add("done")}pulseUpgrades(e){ve("btnUp").classList.toggle("pulse",e)}toast(e,t=""){let n=document.createElement("div");n.className="toast "+t,n.textContent=e;let s=ve("toasts");for(;s.children.length>=2;)s.firstChild.remove();s.appendChild(n),setTimeout(()=>n.classList.add("out"),2300),setTimeout(()=>n.remove(),2800)}levelBanner(e,t,n=0){let s=ve("levelUp");ve("luNum").textContent=e,ve("luBonus").innerHTML=`<img src="${h.iconURL.bill}" alt="">+${Je(t)}`+(n?`<img src="${h.iconURL.seeds}" alt="">+${n}`:" bonus"),s.classList.remove("on"),s.offsetWidth,s.classList.add("on"),clearTimeout(this._lu),this._lu=setTimeout(()=>s.classList.remove("on"),2600)}refreshHud(){let e=h.S,t=Xt.filter(on).length;ve("btnMap").hidden=!(e.level>=4||t>1),ve("btnBook").hidden=!(e.level>=3||(e.seeds||0)>0||t>1),this.setSeeds(),this.updateChips()}setSeeds(e=!1){ve("seedText").textContent=Je(h.S.seeds||0);let t=ve("btnBook");e&&(t.hidden=!1,t.classList.remove("bump"),t.offsetWidth,t.classList.add("bump"));let n=ba.some(s=>_t(s.id)<s.max&&(h.S.seeds||0)>=_a(s,_t(s.id)));t.classList.toggle("dot",n)}farmGoods(e){let t=kt[e],n=h.S.farms[e],s=[t.start.shelf];for(let r of t.unlocks)r.kind==="shelf"&&n&&n.unlocked[r.id]&&s.push(r.type);return s}updateChips(){if(!h.started)return;let e=ii(),t=this.farmGoods(h.S.farm).filter(a=>nt[a].season===e.i),n=t.length?t:$u().filter(a=>Xt.some(c=>on(c)&&this.farmGoods(c).includes(a))),s=e.i+":"+n.slice(0,3).join(","),r=ve("chipSeason");s!==this._seasonKey&&(this._seasonKey=s,r.className="chip s"+e.i,r.innerHTML=`<i class="sdot"></i><b>${e.name}</b>${n.slice(0,3).map(a=>`<img src="${h.iconURL[a]}" alt="">`).join("")}<span>+${Math.round($s[e.i].bonus*100)}%</span><u><s></s></u>`,this._seasonI!==void 0&&this._seasonI!==e.i&&this.toast(`${e.name} has come to the valley`,"good"),this._seasonI=e.i);let o=r.querySelector("s");o&&(o.style.width=Math.round(e.k*100)+"%"),ve("chipGold").hidden=!(h.game&&h.game.goldenHour()>1),ve("chipRain").hidden=!((h.rainbowLeft||0)>0)}starToast(e,t){let n=ve("starBanner");n.querySelector(".sb").innerHTML=[0,1,2].map(s=>`<i class="${s<t?"on":""}${s===t-1?" new":""}"></i>`).join(""),ve("sbText").innerHTML=`<b>${e}</b> earned a farm star! <span><img src="${h.iconURL.seeds}" alt="">+5 seeds</span>`,n.classList.remove("on"),n.offsetWidth,n.classList.add("on"),clearTimeout(this._sb),this._sb=setTimeout(()=>n.classList.remove("on"),3400),h.audio.star(),this.refreshHud()}arrive(e,t){let n=ve("arrive");ve("arName").textContent=e,ve("arTag").textContent=t,n.classList.remove("on"),n.offsetWidth,n.classList.add("on"),clearTimeout(this._ar),this._ar=setTimeout(()=>n.classList.remove("on"),2600),this._seasonKey=null,this.refreshHud()}clearWorldLabels(){for(let[,e]of this.bubbles)e.el.remove();this.bubbles.clear();for(let e of this.floats)e.el.remove();this.floats.length=0,this.labels.innerHTML=""}openBook(e="perks"){this.modalKind="book",this.bookTab=e;let t=[["perks","Perks"],["orders","Orders"],["mastery","Mastery"],["seasons","Seasons"],["farms","Farms"]];this.openModal("Valley almanac",`<div class="tabs">${t.map(([n,s])=>`<button data-t="${n}" class="${n===e?"on":""}">${s}</button>`).join("")}</div><div id="bookBody"></div>`,"sheet"),ve("modalBody").querySelector(".tabs").addEventListener("click",n=>{let s=n.target.closest("button");s&&(h.audio.click(),this.bookTab=s.dataset.t,ve("modalBody").querySelectorAll(".tabs button").forEach(r=>r.classList.toggle("on",r===s)),this.renderBook())}),this.renderBook()}renderBook(){let e=ve("bookBody");if(!e)return;let t=h.S,n=this.bookTab,s=`<img src="${h.iconURL.seeds}" alt="">`;if(n==="perks")e.innerHTML=`<div class="seedBank">${s}<div><b>${Je(t.seeds||0)}</b><span>valley seeds \xB7 earned from levels, farm stars, quests, mastery and orders</span></div></div>`+ba.map(r=>{let o=_t(r.id),a=o>=r.max,c=_a(r,o),l=!a&&(t.seeds||0)>=c,u=Array.from({length:r.max},(f,d)=>`<i class="${d<o?"f":""}"></i>`).join("");return`<div class="up"><img src="${h.iconURL[r.icon]||""}" alt=""><div class="upText"><b>${r.name}</b><span>${r.desc}</span><div class="dots">${u}</div></div>
            <button class="buy seed${l?"":" no"}" data-perk="${r.id}" ${a?"disabled":""}>${a?"Max":`${s}${c}`}</button></div>`}).join(""),e.querySelectorAll("button[data-perk]").forEach(r=>r.addEventListener("click",()=>{Wu(r.dataset.perk)?(h.audio.unlock(),this.toast("Perk learned!","good"),this.renderBook(),this.setSeeds(),h.game.save()):(r.classList.remove("shake"),r.offsetWidth,r.classList.add("shake"))}));else if(n==="orders"){if(si(),t.level<js){e.innerHTML=`<p class="hint">The market town will start sending orders when you reach level ${js}. Orders pay cash and valley seeds.</p>`;return}e.innerHTML='<p class="hint">Folk in the market town want goods from your farms. Every sale on any farm counts toward these orders, and finished orders pay out at once.</p>'+t.requests.map(r=>{let o=r.items.map(a=>`<div class="ritem${a.have>=a.n?" ok":""}"><img src="${h.iconURL[a.type]}" alt=""><span>${Math.min(a.have,a.n)}/${a.n}</span><u><s style="width:${Math.round(a.have/a.n*100)}%"></s></u></div>`).join("");return`<div class="req"><b>For ${r.who}</b><div class="ritems">${o}</div><div class="rrew"><img src="${h.iconURL.bill}" alt="">${Je(r.cash)}<span>${s}+${r.seeds}</span></div></div>`}).join("")+`<p class="hint">Orders finished: <b>${t.stats.requests||0}</b> \xB7 Daily gift streak: <b>${t.daily&&t.daily.streak||0}</b> day${(t.daily&&t.daily.streak)===1?"":"s"}</p>`}else if(n==="mastery"){let r=[];for(let o of Xt)if(on(o))for(let a of this.farmGoods(o))r.includes(a)||r.push(a);e.innerHTML=`<p class="hint">Sell more of a product to master it. Each tier adds ${Math.round(ps.bonus*100)}% to its price for good, plus 2 seeds.</p><div class="mastery">`+r.map(o=>{let a=qu(o),c=Array.from({length:a.max},(l,u)=>`<i class="${u<a.tier?"on":""}"></i>`).join("");return`<div class="mcell"><img src="${h.iconURL[o]}" alt=""><b>${nt[o].name}</b><span class="mst">${c}</span><u><s style="width:${Math.round(a.prog*100)}%"></s></u><em>${a.next?`${Je(a.n)} / ${Je(a.next)} sold`:"Mastered!"}</em></div>`}).join("")+"</div>"}else if(n==="seasons"){let r=ii(),o=Math.ceil((1-r.k)*Xs/60);e.innerHTML=`<p class="hint">The valley turns through the seasons as you play: one season every ${Math.round(Xs/60)} minutes. Goods in season sell for <b>${Math.round($s[r.i].bonus*100)}%</b> more on every farm. It is <b>${r.name}</b> now, for about ${o} more minute${o===1?"":"s"}.</p>`+$s.map((a,c)=>{let l=Object.keys(nt).filter(u=>nt[u].season===c&&nt[u].price>0);return`<div class="seasonRow s${c}${c===r.i?" now":""}"><b><i class="sdot"></i>${a.name}</b><div>${l.map(u=>`<img src="${h.iconURL[u]}" alt="${nt[u].name}" title="${nt[u].name}">`).join("")}</div></div>`}).join("")+'<p class="hint">Golden hour comes every evening before sunset: everything sells for 10% more. After a rain shower, look for the rainbow: golden crops grow far more often while it lasts.</p>'}else n==="farms"&&(e.innerHTML=Xt.map(r=>{let o=kt[r],a=on(r),c=t.farms[r],l=Zs(r),u=[0,1,2].map(f=>`<i class="${f<l?"on":""}"></i>`).join("");return`<div class="farmRow${a?"":" locked"}" style="--c:${o.color}"><img src="${h.iconURL[o.start.shelf]}" alt=""><div><b>${o.name}</b><span>${a?`${Math.round(Sa(r)*100)}% built \xB7 earned ${Je(c&&c.earned||0)}`:`Needs ${o.starsReq} stars and ${Je(o.cost)}`}</span></div><span class="fst">${a?u:""}</span></div>`}).join("")+'<p class="hint">Earn a star on a farm for opening every stall, for hiring every helper and for building everything. Stars open new farms on the valley map, and each one brings 5 seeds.</p>')}openDaily(e){let t=`<img src="${h.iconURL.seeds}" alt="">`,n=Array.from({length:7},(o,a)=>`<i class="${a<Math.min(e.streak,7)?"on":""}">${a+1}</i>`).join("");this.openModal("Daily gift",`<div class="daily"><div class="streak">${n}</div><p class="hint">Day ${e.streak} in a row. Come back tomorrow for a bigger gift.</p>
      <div class="gift"><span>${t}+${e.seeds}</span><span><img src="${h.iconURL.bill}" alt="">+${Je(e.cash)}</span></div>
      <button class="buy big" id="btnGift">Collect</button></div>`);let s=!1,r=()=>{s||(s=!0,yi(e.seeds),h.game.earn(e.cash,h.player.pos.clone().setY(2.4),"big"),h.audio.coin(),h.game.save())};this.onClose=r,ve("btnGift").addEventListener("click",()=>this.closeModal())}openWelcome2(){this.openModal("A bigger valley",`<div class="welcome"><img src="${h.iconURL.map}" alt=""><p>Clover Hollow has neighbours now. Open the <b>Valley</b> map to buy new farms by the sea, in the snowy hills and in an autumn grove.</p>
      <img src="${h.iconURL.goldstar}" alt=""><p>Each farm has three <b>stars</b> to earn. Your finished Clover Hollow already has some!</p>
      <img src="${h.iconURL.seeds}" alt=""><p><b>Valley seeds</b> buy perks that help every farm. Here are a few to start.</p></div>
      <button class="buy big" id="btnW2">Let's go</button>`),wa("hollow")||yi(3),this.refreshHud(),ve("btnW2").addEventListener("click",()=>{this.closeModal(),h.map.show()})}project(e,t){return ri.copy(e).project(h.camera),t.x=(ri.x*.5+.5)*this.w,t.y=(-ri.y*.5+.5)*this.h,t.vis=ri.z<1&&t.x>-60&&t.x<this.w+60&&t.y>-60&&t.y<this.h+60,t}floatText(e,t,n=""){let s=document.createElement("div");s.className="float "+n,s.textContent=e,this.labels.appendChild(s),this.floats.push({el:s,pos:t.clone(),t:0})}addBubble(e){let t=document.createElement("div");t.className="bubble",t.innerHTML=`<img src="${h.iconURL[e.type]}" alt=""><span></span>`,this.labels.appendChild(t),this.bubbles.set(e,{el:t,span:t.querySelector("span"),dirty:!0,kind:"cust"})}addTruckBubble(e){let t=document.createElement("div");t.className="bubble truck",this.labels.appendChild(t),this.bubbles.set(e,{el:t,dirty:!0,kind:"truck"})}bubbleDirty(e){let t=this.bubbles.get(e);t&&(t.dirty=!0)}removeBubble(e){let t=this.bubbles.get(e);t&&(t.el.remove(),this.bubbles.delete(e))}updateLabels(e){this.w=window.innerWidth,this.h=window.innerHeight;let t={};for(let[n,s]of this.bubbles)if(s.kind==="cust"){ri.set(n.pos.x,2.05,n.pos.z),this.project(ri,t);let r=t.vis&&(n.state==="queue"||n.state==="shop"||n.happy>0);if(s.el.style.display=r?"":"none",!r)continue;if(s.el.style.transform=`translate(${t.x|0}px, ${t.y|0}px) translate(-50%, -100%)`,s.dirty){s.dirty=!1;let o=n.want-n.got;n.happy>0?(s.el.classList.add("happy"),s.span.textContent=""):s.span.textContent=String(o)}}else if(s.kind==="truck"){let r=n,o=r.state==="waiting"&&r.order;if(ri.set(r.group.position.x+.6,2.7,r.group.position.z),this.project(ri,t),s.el.style.display=o&&t.vis?"":"none",!o||!t.vis)continue;let a=r.order.map(u=>u.have).join(",")+":"+r.order.length;s.key!==a&&(s.key=a,s.el.innerHTML=r.order.map(u=>`<div class="ord${u.have>=u.need?" ok":""}"><img src="${h.iconURL[u.type]}" alt=""><span>${Math.min(u.have,u.need)}/${u.need}</span></div>`).join("")+`<div class="rew"><img src="${h.iconURL.bill}" alt="">${Je(r.reward())}</div>`,s.w=s.el.offsetWidth);let c=(s.w||200)/2+8,l=Ye(t.x,c,Math.max(c,this.w-c));s.el.style.transform=`translate(${l|0}px, ${t.y|0}px) translate(-50%, -100%)`}for(let n=this.floats.length-1;n>=0;n--){let s=this.floats[n];if(s.t+=e,s.t>1.1){s.el.remove(),this.floats.splice(n,1);continue}ri.copy(s.pos),ri.y+=s.t*1.4,this.project(ri,t),s.el.style.transform=`translate(${t.x|0}px, ${t.y|0}px) translate(-50%, -50%) scale(${s.t<.15?.6+s.t*2.7:1})`,s.el.style.opacity=s.t>.75?String(1-(s.t-.75)/.35):"1"}}};var Uh={};function un(i){let t=(Uh[i]||(Uh[i]=[])).pop()||Wl(i);return t.visible=!0,t.scale.setScalar(1),t.rotation.set(0,0,0),t}function xs(i){i.parent&&i.parent.remove(i),(Uh[i.userData.type]||(Uh[i.userData.type]=[])).push(i)}var ms=new C,mm=.3;function xm(i,e,t,n){if(i.t<1){i.t=Math.min(1,i.t+t/i.dur);let s=Vl(i.t),r=i.mesh;r.position.lerpVectors(i.from,e,s),r.position.y+=Math.sin(Math.PI*i.t)*n;let o=.75+.25*s;return r.scale.setScalar(i.t<1?o:1),i.t>=1&&(i.land=.18),!0}return!1}var eo=class{constructor(e,t=6){this.anchor=e,this.cap=t,this.items=[],this.lean=new ue,this.leanV=new ue}get count(){return this.items.length}get full(){return this.items.length>=this.cap}countOf(e){let t=0;for(let n of this.items)n.type===e&&t++;return t}add(e,t,n){this.anchor.add(t);let s=n?this.anchor.worldToLocal(ms.copy(n)).clone():new C(0,0,0);t.position.copy(s),this.items.push({type:e,mesh:t,t:0,dur:mm,from:s,land:0,yaw:A(-.12,.12)})}take(e=null){for(let t=this.items.length-1;t>=0;t--){let n=this.items[t];if(e===null||n.type===e){this.items.splice(t,1);let s=n.mesh.getWorldPosition(new C);return{type:n.type,mesh:n.mesh,world:s}}}return null}types(){return this.items.map(e=>e.type)}clear(e){for(let t of this.items)e(t.mesh);this.items=[]}update(e,t=0,n=0){let s=Ye(-t*.03,-.25,.25),r=Ye(-n*.03,-.25,.25),o=140,a=9;this.leanV.x+=((s-this.lean.x)*o-this.leanV.x*a)*e,this.leanV.y+=((r-this.lean.y)*o-this.leanV.y*a)*e,this.lean.x+=this.leanV.x*e,this.lean.y+=this.leanV.y*e;let c=this.cap>16?2:1,l=[0,0];for(let u=0;u<this.items.length;u++){let f=this.items[u],d=u%c,p=nt[f.type].h,g=l[d];l[d]+=p;let b=Math.pow(g,1.25)*.55;if(ms.set((c===2?d?.2:-.2:0)+this.lean.x*b,g,this.lean.y*b),!xm(f,ms,e,.9))if(f.mesh.position.lerp(ms,Ye(e*22,0,1)),f.land>0){f.land-=e;let x=1+Math.sin(f.land/.18*Math.PI)*.18;f.mesh.scale.set(x,2-x,x)}else f.mesh.scale.setScalar(1);f.mesh.rotation.set(this.lean.y*b*.6,f.yaw,-this.lean.x*b*.6)}}},vi=class{constructor(e,t,{cols:n=3,rows:s=2,sx:r=.42,sz:o=.36,cap:a=12}={}){this.parent=e,this.origin=t.clone(),this.cols=n,this.rows=s,this.sx=r,this.sz=o,this.cap=a,this.items=[],this.incoming=0}get count(){return this.items.length}get full(){return this.items.length>=this.cap}slot(e,t,n){let s=this.cols*this.rows,r=Math.floor(e/s),o=e%s,a=o%this.cols,c=Math.floor(o/this.cols),l=nt[t].h;return n.set(this.origin.x+(a-(this.cols-1)/2)*this.sx,this.origin.y+r*l*1.02,this.origin.z+(c-(this.rows-1)/2)*this.sz)}add(e,t,n,s=mm){this.parent.add(t);let r=n?this.parent.worldToLocal(ms.copy(n)).clone():this.slot(this.items.length,e,new C);t.position.copy(r),t.rotation.set(0,A(-.12,.12),0),this.items.push({type:e,mesh:t,t:n?0:1,dur:s,from:r,land:0})}take(){let e=this.items.pop();if(!e)return null;let t=e.mesh.getWorldPosition(new C);return{type:e.type,mesh:e.mesh,world:t}}worldPos(e=new C){return this.parent.localToWorld(e.copy(this.origin))}topWorld(e=new C){let t=Math.max(0,this.items.length-1),n=this.items.length?this.items[t].type:"tomato";return this.slot(t,n,e),this.parent.localToWorld(e)}update(e){for(let t=0;t<this.items.length;t++){let n=this.items[t];if(this.slot(t,n.type,ms),!xm(n,ms,e,.8)){if(n.land>0){n.land-=e;let s=1+Math.sin(n.land/.18*Math.PI)*.2;n.mesh.scale.set(s,2-s,s)}else n.mesh.scale.x!==1&&n.mesh.scale.setScalar(1);n.mesh.position.copy(ms)}}}};var Bn=new C,fn=Math.PI;function nn(i,e=0){i.userData.pop=-e,i.scale.setScalar(.001),h.popping.push(i)}function _m(i){for(let e=h.popping.length-1;e>=0;e--){let t=h.popping[e];t.userData.pop+=i/.55;let n=Ye(t.userData.pop,0,1);t.scale.setScalar(Math.max(.001,fp(n))),n>=1&&(t.scale.setScalar(1),h.popping.splice(e,1))}}var fv={carrot:1.55,tomato:1.2,corn:1.05,wheat:1.25,pumpkin:1.15,strawberry:1.35,watermelon:1,potato:1.15,blueberry:1,grape:1,sunflower:1},Wh=()=>Math.pow(.92,h.F.up.grow||0)*Math.pow(.94,_t("green"))*(h.rainK?1-.3*h.rainK:1),ju={};function dv(i){return ju[i]||(ju[i]=i==="apple"?{tree:ql(),fruit:Xl()}:{tree:oh(i),fruit:ah(i)}),ju[i]}var gm=i=>i.tree?1.8:i.vine?.8:i.bush?.5:.4,Ea=class{constructor(e,t){this.type=e,this.def=On[e],this.group=new He,this.group.position.set(this.def.cx,0,this.def.cz),h.scene.add(this.group),this.plants=[],this.rows=this.def.rows+(h.F.unlocked["e_"+e]?1:0),this.buildSoil();for(let n=0;n<this.rows;n++)for(let s=0;s<this.def.cols;s++)this.addPlant(n,s,t?(n*this.def.cols+s)*.04:0);t&&nn(this.group)}get pos(){return{x:this.def.cx,z:this.def.cz-(this.rows-this.def.rows)*this.def.sp/2}}localZ(e){return((this.def.rows-1)/2-e)*this.def.sp}buildSoil(){this.soil&&(this.group.remove(this.soil),this.soil.geometry.dispose());let e=this.def;if(e.tree){let t=new $;for(let n=0;n<this.rows;n++)for(let s=0;s<e.cols;s++)t.cyl(.9,1,.06,10,K.soil,(s-(e.cols-1)/2)*e.sp,.03,this.localZ(n));this.soil=ie(t.build(),!1,!0)}else{let t=e.cols*e.sp+.3,n=this.rows*e.sp+.3;this.soil=ie(mp(t,n,this.rows),!1,!0),this.soil.position.z=(this.localZ(0)+this.localZ(this.rows-1))/2}this.group.add(this.soil)}addPlant(e,t,n=0){let s=this.def,r=(t-(s.cols-1)/2)*s.sp,o=this.localZ(e),a={field:this,lx:r,lz:o,x:s.cx+r,z:s.cz+o,ripe:!1,t:A(.6,1),golden:!1,left:0,pop:0,claimed:null};if(s.tree){let c=dv(this.type);a.mesh=Hl(c.tree,!0,!1),a.fruit=ie(c.fruit,!0,!1),a.mesh.add(a.fruit),a.mesh.rotation.y=A(0,fn*2),h.colliders.push({c:[a.x,a.z,.3]})}else a.mesh=ie(Tu(this.type).young,!0,!1),a.base=fv[this.type]||1,a.mesh.position.y=s.tree?0:.14,a.mesh.rotation.y=A(-.4,.4);return a.mesh.position.x=r,a.mesh.position.z=o,s.tree||(a.mesh.position.y=.14),this.group.add(a.mesh),this.plants.push(a),this.setVisual(a),n&&nn(a.mesh,n),a}expand(){this.rows++,this.buildSoil();let e=this.rows-1;for(let t=0;t<this.def.cols;t++)this.addPlant(e,t,t*.06);h.fx.confetti(Bn.set(this.def.cx,.5,this.def.cz+this.localZ(e)),30)}setVisual(e){let t=this.def.tree?null:Tu(this.type);if(this.def.tree){let n=e.ripe?Math.max(.35,e.left/this.def.yield):Ye(e.t,.05,1)*.8;e.fruit.scale.setScalar(Math.max(.001,n))}else e.ripe?e.mesh.geometry!==t.ripe&&(e.mesh.geometry=t.ripe):(e.mesh.geometry!==t.young&&(e.mesh.geometry=t.young),e.mesh.scale.setScalar((.35+.65*Ye(e.t,0,1))*e.base))}ripen(e){e.ripe=!0,e.t=1,e.left=this.def.yield,e.pop=.35,e.golden=Math.random()<.035*(1+.5*_t("golden"))*(h.rainbowK?1+h.rainbowK*2:1),e.golden&&(e.spark=h.fx.sparkle(),e.spark.position.set(e.lx,this.def.tree?3.2:1.1,e.lz),this.group.add(e.spark)),this.setVisual(e)}harvest(e){if(!e.ripe)return null;let t=e.golden;return e.left--,h.fx.burst(Bn.set(e.x,gm(this.def),e.z),[6142807,9164395,4168264],5,1.6,2.5,.07,.6),e.left<=0&&(e.ripe=!1,e.t=0,e.claimed=null,e.spark&&(this.group.remove(e.spark),e.spark=null),e.golden=!1,e.pop=.25),this.setVisual(e),{golden:t,world:Bn.set(e.x,this.def.tree?1.9:gm(this.def),e.z).clone()}}nearestRipe(e,t,n=1e9,s=null){let r=null,o=n*n;for(let a of this.plants){if(!a.ripe||s&&a.claimed&&a.claimed!==s)continue;let c=(a.x-e)**2+(a.z-t)**2;c<o&&(o=c,r=a)}return r}ripeCount(){let e=0;for(let t of this.plants)t.ripe&&(e+=t.left);return e}update(e){let t=Wh(),n=h.time;for(let s of this.plants){if(s.ripe||(s.t+=e/(this.def.grow*t),s.t>=1?this.ripen(s):this.setVisual(s)),s.pop>0){s.pop-=e;let r=Math.sin(Math.max(0,s.pop)/.35*fn)*.22;this.def.tree?s.fruit.scale.setScalar(Math.max(.001,(s.ripe?Math.max(.35,s.left/this.def.yield):Ye(s.t,.05,1)*.8)*(1+r*.4))):s.mesh.scale.setScalar((s.ripe?1:.35+.65*s.t)*(1+r)*s.base)}else s.ripe&&!this.def.tree&&s.mesh.scale.x!==s.base&&s.mesh.scale.setScalar(s.base);!this.def.tree&&!this.def.vine&&(s.mesh.rotation.z=Math.sin(n*1.6+s.x*.7+s.z)*(this.def.bush?.025:.06)),s.spark&&(s.spark.rotation.y+=e*3,s.spark.position.y=(this.def.tree?3.2:1.1)+Math.sin(n*4)*.1)}}};function pv(i,e=!0){let t=document.createElement("canvas");t.width=t.height=128;let n=t.getContext("2d");e&&(n.fillStyle="#fffaf0",n.beginPath(),n.arc(64,64,60,0,fn*2),n.fill(),n.lineWidth=6,n.strokeStyle="#a66a3e",n.stroke()),h.icons[i]&&n.drawImage(h.icons[i],14,14,100,100);let s=new pi(t);return s.colorSpace=jt,s.anisotropy=4,s}var bm=()=>12+4*(h.F.up.shelf||0),Aa=class{constructor(e,t){this.type=e,this.x=ma[e],this.z=0,this.group=new He,this.group.position.set(this.x,0,0),h.scene.add(this.group),this.mesh=ie(bp(Iu[e]),!0,!0),this.group.add(this.mesh);let n=new Ge(new Ln(.62,.62),new Tt({map:pv(e),transparent:!0}));n.position.set(.9,1.68,.5),this.group.add(n),this.pile=new vi(this.group,new C(0,.8,.02),{cols:4,rows:3,sx:.42,sz:.31,cap:bm()}),this.queue=[],this.collider={box:[this.x-.98,-.6,this.x+.98,.6]},h.colliders.push(this.collider),t&&nn(this.group)}spot(e){return{x:this.x,z:1.45+e*.95}}update(e){this.pile.cap=bm(),this.pile.update(e)}},mv={oven:1.25,stand:1.1,smoker:.95,vat:1.25,loom:1,roaster:.95,griddle:1,kettle:1},Nh=class{constructor(e,t){this.id=e,this.def=ds[e],this.x=this.def.x,this.z=this.def.z,this.group=new He,this.group.position.set(this.x,0,this.z),h.scene.add(this.group);let n=e==="kitchen"?Zl():e==="oven"?Jl():e==="press"?zr():ch(e);this.model=Gt(n,!0,!0),this.group.add(this.model);let s=e==="kitchen"?[0,.02,0]:zp[e];s&&(this.flame=new Ge(Mp(),new Tt({vertexColors:!0})),this.flame.position.set(...s),this.group.add(this.flame)),e==="oven"&&(this.glowMat=new Tt({color:5909016}),this.glow=new Ge(Sp(),this.glowMat),this.group.add(this.glow));let r=ie(yp(1.3,.95),!0,!0);r.position.set(-1.7,0,1.75);let o=ie(vp(1.3,.95),!0,!0);o.position.set(1.7,0,1.75),this.group.add(r,o),this.in=new vi(this.group,new C(-1.7,.11,1.75),{cols:3,rows:2,sx:.4,sz:.4,cap:12}),this.out=new vi(this.group,new C(1.7,.57,1.75),{cols:3,rows:2,sx:.4,sz:.4,cap:12}),this.inPos={x:this.x-1.7,z:this.z+1.75},this.outPos={x:this.x+1.7,z:this.z+1.75},this.busy=!1,this.t=0,this.puffT=0,h.colliders.push({c:[this.x,this.z,mv[e]||1.05]}),t&&nn(this.group)}update(e){if(this.in.update(e),this.out.update(e),!this.busy&&this.in.count>0&&this.out.count<this.out.cap){let n=this.in.take();this.busy=!0,this.t=0,h.fx.fly(n.mesh,n.world,Bn.set(this.x,1.2,this.z).clone(),.35,.9,s=>xs(s),!0)}let t=this.id==="oven"?1.4:1.3;if(this.busy){this.t+=e/(this.def.time*Math.pow(.9,h.F.up.station||0)),this.puffT-=e,this.puffT<=0&&(this.puffT=.28,this.id==="oven"?h.fx.puff(Bn.set(this.x+.3,2.2,this.z-.35),1,.22,14540253):h.fx.puff(Bn.set(this.x+A(-.3,.3),t,this.z+A(-.3,.3)),1,.2,16777215));let n=Math.sin(this.t*fn*6)*.03;if(this.model.scale.set(1-n,1+n,1-n),this.t>=1){this.busy=!1,this.model.scale.setScalar(1);let s=un(this.def.outType);this.out.add(this.def.outType,s,Bn.set(this.x,t+.3,this.z).clone(),.45),h.game.event("make",this.def.outType,1)}}if(this.flame){let n=this.busy?1.15:.75;this.flame.scale.set(n+Math.sin(h.time*17)*.08,n+Math.sin(h.time*23)*.15,n+Math.cos(h.time*19)*.08)}this.glow&&this.glowMat.color.setHex(this.busy?Math.sin(h.time*10)>0?16752704:16747056:5909016)}},Fh=class{constructor(){this.group=new He,this.group.position.set(en.x,0,en.z),h.scene.add(this.group);let e=ie(_p(),!1,!0);this.group.add(e),this.amount=0,this.bills=[],this.collectT=0;let t=ie($l(),!0,!0);t.position.set(bi.x,0,bi.z),h.scene.add(t),h.colliders.push({box:[bi.x-.8,bi.z-.45,bi.x+.8,bi.z+.45]})}slot(e,t){let n=Math.floor(e/6),s=e%6;return t.set((s%2-.5)*.42,.05+n*.04,(Math.floor(s/2)-1)*.24)}add(e,t){this.amount+=e;let n=Ye(Math.round(e/8),1,4);for(let s=0;s<n;s++){let r=h.fx.bill(),o=this.bills.length+s,a=this.group.localToWorld(this.slot(Math.min(o,59),new C));setTimeout(()=>{h.fx.fly(r,t,a,.5,1.6,c=>{this.bills.length<60&&this.amount>0?(this.group.add(c),this.slot(this.bills.length,c.position),c.rotation.set(0,A(-.15,.15),0),this.bills.push(c)):h.fx.freeBill(c)},!1,6)},s*70)}}collect(e,t){if(this.amount<=0)return 0;let n=this.amount;this.amount=0;let s=this.bills.splice(0);return s.reverse().forEach((r,o)=>{let a=r.getWorldPosition(new C);setTimeout(()=>{h.fx.fly(r,a,e,.32,.8,c=>{h.fx.freeBill(c),t&&t()},!0)},Math.min(o*18,500))}),!s.length&&t&&t(),n}},Oh=class{constructor(e,t){this.def=e,this.id=e.id,this.x=t[0],this.z=t[1],this.cost=e.cost,this.paid=h.F.padPaid[e.id]||0,this.cv=document.createElement("canvas"),this.cv.width=this.cv.height=256,this.tex=new pi(this.cv),this.tex.colorSpace=jt,this.tex.anisotropy=h.renderer.capabilities.getMaxAnisotropy();let n=new Tt({map:this.tex,transparent:!0,depthWrite:!1});this.mesh=new Ge(new Ln(2.4,2.4),n),this.mesh.rotation.x=-fn/2,this.mesh.position.set(this.x,.06,this.z),this.mesh.renderOrder=2,h.scene.add(this.mesh),this.stand=0,this.billT=0,this.drawT=0,this.affordable=null,this.draw(),nn(this.mesh)}draw(){let e=this.cv.getContext("2d"),t=256;e.clearRect(0,0,t,t);let n=Math.max(0,this.cost-this.paid),s=h.S.cash>=n;e.save(),yu(e,14,14,t-28,t-28,34),e.fillStyle=s?"rgba(255,255,255,0.34)":"rgba(255,255,255,0.2)",e.fill(),e.clip();let r=this.paid/this.cost;r>0&&(e.fillStyle="rgba(126,217,87,0.75)",e.fillRect(0,t-14-(t-28)*r,t,t)),e.restore(),e.setLineDash([22,14]),e.lineWidth=9,e.strokeStyle=s?"#ffffff":"rgba(255,255,255,0.8)",yu(e,14,14,t-28,t-28,34),e.stroke(),e.setLineDash([]);let o=Qu(this.def);h.icons[o]&&e.drawImage(h.icons[o],68,22,120,120),(this.def.kind==="expand"||this.def.kind==="helper")&&(e.fillStyle="#ffd23f",e.beginPath(),e.arc(176,46,22,0,fn*2),e.fill(),e.fillStyle="#5b3a1a",e.font="700 34px Fredoka, system-ui, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("+",176,47)),e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",e.font="600 25px Fredoka, system-ui, sans-serif",e.lineWidth=6,e.strokeStyle="rgba(40,60,30,0.55)",e.strokeText(this.def.name,t/2,160),e.fillStyle="#ffffff",e.fillText(this.def.name,t/2,160),e.font="700 46px Fredoka, system-ui, sans-serif";let a=Je(Math.ceil(n)),c=e.measureText(a).width,l=t/2-(c+46)/2;h.icons.bill&&e.drawImage(h.icons.bill,l-6,182,50,50),e.lineWidth=8,e.strokeText(a,l+46+c/2,208),e.fillStyle=s?"#ffffff":"#fff1d0",e.fillText(a,l+46+c/2,208),this.tex.needsUpdate=!0,this.affordable=s}update(e,t){let s=(t.pos.x-this.x)**2+(t.pos.z-this.z)**2<1.25*1.25;if(this.drawT-=e,s&&h.S.cash>0){if(this.stand+=e,this.stand>.25){let o=Math.max(this.cost*.85,25)*(1+this.stand*.6),a=Math.min(o*e,h.S.cash,this.cost-this.paid);if(h.S.cash-=a,this.paid+=a,h.F.padPaid[this.id]=this.paid,this.billT-=e,this.billT<=0){this.billT=.06;let c=h.fx.bill();h.fx.fly(c,Bn.set(t.pos.x,1.2,t.pos.z).clone(),new C(this.x+A(-.4,.4),.1,this.z+A(-.4,.4)),.3,.9,l=>h.fx.freeBill(l),!0,8),h.audio.pay(this.step=(this.step||0)+1)}if(this.drawT<=0&&(this.drawT=.05,this.draw()),this.paid>=this.cost-1e-6){h.game.unlock(this.id);return}}}else this.stand=0,this.step=0,h.S.cash>=this.cost-this.paid!==this.affordable&&this.drawT<=0&&(this.draw(),this.drawT=.3);let r=this.affordable?1+Math.sin(h.time*4)*.035:1;h.popping.includes(this.mesh)||this.mesh.scale.set(r,r,r)}remove(){h.scene.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.tex.dispose(),h.fx.puff(Bn.set(this.x,.3,this.z),10,.45)}};function Qu(i){switch(i.kind){case"field":return On[i.type]&&On[i.type].tree?i.type+"tree":i.type;case"shelf":return i.type;case"expand":return i.type==="wheat"?"wheat":i.type;case"helper":return i.look==="chef"?"chef":i.hat==="sun"?"sunhand":"farmhand";case"conv":return i.conv;case"prod":return"p_"+Xi[i.prod].model;case"dock":return"truck";case"coop":return"chicken";case"cashier":return"register";case"decor":return i.decor;case"pet":return"dog";case"hive":return"hive"}return"bill"}var Bh=class{constructor(e){this.group=new He,this.mesh=ie(eh(),!0,!1),this.group.add(this.mesh),this.group.position.set(48,0,ni.z),h.scene.add(this.group),this.bed=new vi(this.group,new C(.75,.86,0),{cols:5,rows:3,sx:.42,sz:.45,cap:200}),this.state="away",this.timer=e?.5:2,this.order=h.F.truck&&h.F.truck.order?h.F.truck.order:null,this.wheelT=0;let t=new $;t.box(2.6,.08,1.6,K.wood,0,.04,0);for(let n=0;n<6;n++)t.box(.04,.085,1.6,K.woodDark,-1.25+n*.5,.045,0);this.platform=Gt(t.build(),!1,!0),this.platform.position.set(ni.dropX,0,ni.dropZ),h.scene.add(this.platform),e&&nn(this.platform)}newOrder(){let e=Object.keys(h.shelves).filter(o=>nt[o].price>0),t=Math.min(e.length,e.length>=4?Wn(2,3):Wn(1,2)),n=[],s=e.slice();for(let o=0;o<t;o++)n.push(s.splice(Math.floor(Math.random()*s.length),1)[0]);let r=h.S.level;this.order=n.map(o=>({type:o,need:Wn(3,5)+Math.min(6,Math.floor(r/3)),have:0})),h.F.truck={order:this.order}}reward(){let e=0;for(let t of this.order)e+=nt[t.type].price*t.need;return Math.round(e*1.8*h.game.priceMul()*(1+.15*_t("trucker")))}wants(e){if(this.state!=="waiting"||!this.order)return!1;let t=this.order.find(n=>n.type===e);return t&&t.have<t.need}deliver(e,t,n){let s=this.order.find(r=>r.type===e);s.have++,this.bed.add(e,t,n,.35),h.F.truck={order:this.order},this.order.every(r=>r.have>=r.need)&&this.complete()}complete(){let e=this.reward();this.state="leaving",this.timer=.9,h.F.truck=null,h.game.truckDone(e,this.group.position)}update(e){this.bed.update(e);let t=this.group.position;if(this.state==="away")this.timer-=e,this.timer<=0&&(this.order||this.newOrder(),this.state="arriving",t.x=48);else if(this.state==="arriving"){let s=ni.x-t.x;t.x+=s*(1-Math.exp(-2.2*e))-.02,Math.abs(s)<.08&&(t.x=ni.x,this.state="waiting",h.audio.honk())}else if(this.state==="leaving"&&(this.timer-=e,this.timer<=0&&(this.speed=(this.speed||0)+e*9,t.x-=this.speed*e,t.x<-50)))for(this.state="away",this.speed=0,this.timer=16,this.order=null;this.bed.count;)xs(this.bed.take().mesh);let n=this.state==="arriving"||this.state==="leaving"&&this.timer<=0;this.mesh.position.y=n?Math.abs(Math.sin(h.time*18))*.03:0,this.mesh.rotation.z=this.state==="waiting"?Math.sin(h.time*2)*.005:0}},zh=class{constructor(e){this.group=new He,this.group.position.set(Et.x,0,Et.z),h.scene.add(this.group);let t=Gt(wp(),!0,!0);t.position.set(1.6,0,-1.2),t.rotation.y=-.3,this.group.add(t);let n=new $;Jt(n,-3.2,-2.6,3.2,-2.6,15984335),Jt(n,-3.2,-2.6,-3.2,2.4,15984335),Jt(n,3.2,-2.6,3.2,2.4,15984335),Jt(n,3.2,2.4,-.6,2.4,15984335),n.box(6.2,.02,4.8,14271626,0,.01,-.1);for(let l=0;l<30;l++)n.box(.25,.025,.05,15324314,A(-2.8,2.8),.02,A(-2.3,2.2),0,A(0,fn),0);let s=Gt(n.build(),!0,!0);this.group.add(s),h.colliders.push({c:[Et.x+1.6,Et.z-1.2,1.4]});let r=Gt(Tp(),!0,!0);r.position.set(Et.nestX,0,Et.nestZ),h.scene.add(r),this.nestMesh=r;let o=new He;o.position.set(Et.nestX,0,Et.nestZ),h.scene.add(o),this.nest=new vi(o,new C(0,.3,0),{cols:3,rows:2,sx:.4,sz:.3,cap:12}),this.nestPos={x:Et.nestX,z:Et.nestZ},this.chickens=[];let a=oa(16777215),c=oa(13208139);for(let l=0;l<4;l++){let u=ie(l===2?c:a,!0,!1);u.position.set(A(-2.5,.5),0,A(-1.8,1.8)),this.group.add(u),this.chickens.push({m:u,tx:u.position.x,tz:u.position.z,wait:A(0,2),peck:0})}this.layT=2,e&&(nn(this.group),nn(r,.2))}update(e){this.nest.update(e);for(let t of this.chickens){let n=t.m.position;if(t.wait>0)t.wait-=e,t.peck+=e*9,t.m.rotation.x=Math.max(0,Math.sin(t.peck))*.5;else{let s=t.tx-n.x,r=t.tz-n.z,o=Math.hypot(s,r);o<.1?(t.wait=A(.8,3),t.tx=A(-2.7,2.7),t.tz=A(-2.1,1.9),t.tx>.4&&t.tz<-.2&&(t.tx=A(-2.7,0))):(n.x+=s/o*.9*e,n.z+=r/o*.9*e,t.m.rotation.y=Math.atan2(s,r),t.m.rotation.x=0,n.y=Math.abs(Math.sin(h.time*14))*.04)}}if(this.layT-=e,this.layT<=0&&(this.layT=4.5*Wh(),this.nest.count<this.nest.cap)){let t=Fe(this.chickens),n=t.m.getWorldPosition(new C).setY(.5);this.nest.add("egg",un("egg"),n,.6),t.wait=.6,h.player&&Math.hypot(h.player.pos.x-Et.x,h.player.pos.z-Et.z)<9&&h.audio.cluck()}}},Gh=class{constructor(e){this.group=new He,this.group.position.set(Dt.x,0,Dt.z),h.scene.add(this.group);let t=jl();this.hives=[];for(let[o,a,c]of[[-1.5,-.5,.15],[0,-.9,-.05],[1.5,-.5,-.2]]){let l=Gt(t,!0,!0);l.position.set(o,0,a),l.rotation.y=c,this.group.add(l),this.hives.push(l),h.colliders.push({c:[Dt.x+o,Dt.z+a,.55]})}let n=new $;for(let o=0;o<16;o++)Nn(n,A(-2.2,2.2),A(.4,1.4),Fe([15699886,16174405,16777215,10193876]));this.group.add(ie(n.build(),!0,!0));let s=Gt(Ap(),!0,!0);s.position.set(Dt.tableX,0,Dt.tableZ),h.scene.add(s),this.table=s,h.colliders.push({box:[Dt.tableX-.65,Dt.tableZ-.48,Dt.tableX+.65,Dt.tableZ+.48]});let r=new He;r.position.set(Dt.tableX,0,Dt.tableZ),h.scene.add(r),this.pile=new vi(r,new C(0,.72,0),{cols:3,rows:2,sx:.36,sz:.3,cap:10}),this.pos={x:Dt.tableX,z:Dt.tableZ+.95},this.bees=new In(Rp(),hn.vc,14),this.bees.frustumCulled=!1,this.group.add(this.bees),this.beeData=Array.from({length:14},(o,a)=>({h:a%3,a:A(0,fn*2),r:A(.5,1.2),s:A(1.2,2.4)*(Math.random()<.5?-1:1),y:A(.7,1.6)})),this.makeT=3,e&&(nn(this.group),nn(s,.2))}update(e){this.pile.update(e);let t=new Qe,n=new qt,s=new Bt,r=new C(1,1,1);if(this.beeData.forEach((o,a)=>{o.a+=o.s*e;let c=this.hives[o.h].position;Bn.set(c.x+Math.cos(o.a)*o.r,o.y+Math.sin(h.time*3+a)*.15,c.z+Math.sin(o.a)*o.r*.8),n.setFromEuler(s.set(0,-o.a+(o.s>0?0:fn),0)),t.compose(Bn,n,r),this.bees.setMatrixAt(a,t)}),this.bees.instanceMatrix.needsUpdate=!0,this.makeT-=e,this.makeT<=0&&(this.makeT=6*Wh(),this.pile.count<this.pile.cap)){let a=Fe(this.hives).getWorldPosition(new C).setY(1.3);this.pile.add("honey",un("honey"),a,.8)}}},xv={sheep:(i,e)=>[{c:[i-1.7,e-1.6,1.15]},{c:[i+2,e-1.8,.7]}],cows:(i,e)=>[{box:[i-.25,e-2.65,i+2.85,e-.2]},{box:[i-2.35,e-2.5,i-.85,e-1.9]}],logs:(i,e)=>[[-1.6,-1],[.9,-1.4],[-.4,.9],[2,.6]].map(([t,n])=>({c:[i+t,e+n,.75]})),maple:(i,e)=>[{c:[i-1.8,e-1.2,.4]},{c:[i+.9,e-1.8,.45]},{c:[i+2.2,e+.6,.4]},{box:[i-1.95,e+.5,i-.05,e+1.9]}],pier:()=>[]},Vh=class{constructor(e,t){this.id=e;let n=this.def=Xi[e];this.group=new He,this.group.position.set(n.x,0,n.z),h.scene.add(this.group),this.group.add(Gt(hh(n.model),!0,!0));let s=ie(Hp(Iu[n.item]||6269139),!0,!0);s.position.set(n.tableX,0,n.tableZ),h.scene.add(s),this.table=s,h.colliders.push({box:[n.tableX-.65,n.tableZ-.48,n.tableX+.65,n.tableZ+.48]});for(let a of xv[n.model](n.x,n.z))h.colliders.push(a);let r=new He;r.position.set(n.tableX,0,n.tableZ),h.scene.add(r),this.pile=new vi(r,new C(0,.72,0),{cols:3,rows:2,sx:.36,sz:.3,cap:n.cap||12}),this.pos={x:n.tableX,z:n.tableZ+.95},this.from=new C(...Vp[n.model]),this.animals=[];let o=uh[n.model];if(o){let a=o[0]==="sheep"?Wr():lh(),[c,l]=o[2];for(let u=0;u<o[1];u++){let f=ie(a,!0,!1);f.position.set(A(-c,c),0,A(-l*.2,l)),f.rotation.y=A(0,fn*2),this.group.add(f),this.animals.push({m:f,tx:f.position.x,tz:f.position.z,wait:A(0,3),graze:0,area:[c,l],sp:o[3]})}}n.model==="pier"&&(this.boat=Gt(us(14828860,!1),!0,!1),this.boat.position.set(7.2,-.12,2.2),this.boat.rotation.y=.15,this.group.add(this.boat),this.gull=ie(Gp(),!0,!1),this.gull.position.set(8.9,.98,-.95),this.group.add(this.gull)),this.makeT=2.5,t&&(nn(this.group),nn(s,.2))}update(e){this.pile.update(e);for(let t of this.animals){let n=t.m.position;if(t.wait>0)t.wait-=e,t.graze+=e*2.2,t.m.rotation.x=Math.max(0,Math.sin(t.graze))*.12;else{let s=t.tx-n.x,r=t.tz-n.z,o=Math.hypot(s,r);o<.1?(t.wait=A(2,6),t.tx=A(-t.area[0],t.area[0]),t.tz=A(-t.area[1]*.15,t.area[1])):(n.x+=s/o*t.sp*e,n.z+=r/o*t.sp*e,t.m.rotation.y=gv(t.m.rotation.y,Math.atan2(s,r),e*4),t.m.rotation.x=0,n.y=Math.abs(Math.sin(h.time*7+t.tx))*.03)}}if(this.boat&&(this.boat.position.y=-.12+Math.sin(h.time*1.3)*.06,this.boat.rotation.z=Math.sin(h.time*1.1)*.04,this.gull.rotation.y=Math.sin(h.time*.4)*1.2),this.makeT-=e,this.makeT<=0&&(this.makeT=this.def.every*Wh(),this.pile.count<this.pile.cap)){let t=this.group.localToWorld(this.animals.length?Fe(this.animals).m.position.clone().setY(.7):this.from.clone());this.pile.add(this.def.item,un(this.def.item),t,this.def.model==="pier"?1:.8),this.def.model==="pier"&&h.fx.burst(t,[10476789,14086911,16777215],6,1.4,2.6,.08,.6)}}};function gv(i,e,t){let n=(e-i+fn)%(fn*2)-fn;return n<-fn&&(n+=fn*2),i+n*Math.min(1,t)}var Hh=class{constructor(e,t){if(this.kind=e.decor,this.group=new He,this.group.position.set(e.pad[0],0,e.pad[1]),h.scene.add(this.group),this.kind==="flowers")this.group.add(Gt(rh(),!0,!0));else if(this.kind==="fountain")this.group.add(Gt(ih(),!0,!0)),this.group.add(Zr(1.17,.497),Zr(.47,1.587)),h.colliders.push({c:[e.pad[0],e.pad[1],1.5]}),this.dropT=0;else if(this.kind==="pond"){this.group.add(Gt(sh(),!1,!0)),this.group.add(Zr(2.82,.142,1.3,36)),this.ducks=[];let n=gp();for(let s=0;s<3;s++){let r=ie(n,!0,!1);this.group.add(r),this.ducks.push({m:r,a:s/3*fn*2,r:1.2+s*.5,s:.25+s*.07})}h.colliders.push({c:[e.pad[0],e.pad[1],3.2]})}else this.kind==="windmill"?(this.group.add(Gt(Vr(),!0,!0)),this.blades=ie(Hr(),!0,!1),this.blades.position.set(0,4.7,1.4),this.group.add(this.blades),h.colliders.push({c:[e.pad[0],e.pad[1],1.6]})):this.buildNew(e);t&&nn(this.group)}buildNew(e){let t=this.kind,[n,s]=e.pad,r=(o,a=0,c=0)=>h.colliders.push({c:[n+a,s+c,o]});if(t==="boat"){this.boat=new He,this.boat.add(Gt(us(5214168,!0),!0,!0)),this.sail=ie(qr(),!0,!1),this.sail.position.set(.25,.95,0),this.boat.add(this.sail),this.boat.rotation.y=.5,this.group.add(this.boat);let o=new $;for(let a of[-.8,.8])o.box(.25,.3,1.2,K.woodDark,a,.15,0);this.boat.add(Gt(o.build(),!0,!0)),this.boat.children[0].position.y=.2,this.sail.position.y+=.2,r(1.4);return}if(this.group.add(Gt(fs(t),!0,!0)),t==="umbrellas")for(let[o,a]of[[-1.4,-.6],[.6,.2],[2,-1.2]])r(.25,o,a);else if(t==="lighthouse"){r(1.9),this.beamMat=new Tt({color:16774084,transparent:!0,opacity:0,depthWrite:!1,blending:Fi,side:Qt});let o=new Is(1.6,14,12,1,!0);o.translate(0,-7,0),o.rotateZ(Math.PI/2),this.beam=new He,this.beam.position.y=7.8;for(let c of[1,-1]){let l=new Ge(o,this.beamMat);l.scale.x=c,this.beam.add(l)}this.group.add(this.beam);let a=new Ge(new rs(.55,.55,.7,10),h.lampMat);a.position.y=7.8,this.group.add(a)}else if(t==="snowman")r(.5,-1,0),r(.4,.8,-.4);else if(t==="rink"){r(.4,-3,-2.5),this.skaters=[];for(let o=0;o<2;o++){let a=Un({shirt:[13653823,5214168][o],pants:4020864,hat:"cap",hatColor:[16250092,16174405][o],skin:Vi[o+1],hair:Hi[o*2]});this.group.add(a.group),this.skaters.push({ch:a,a:o*Math.PI,r:1.6+o*.5,s:.55-o*.12})}}else if(t==="cabin"){r(2.3,0,0);let o=new Ge(dh(),h.winMat);this.group.add(o),this.smokeT=0}else if(t==="scarecrow"){r(.35);for(let[o,a]of[[-1.3,.7],[1.2,.5],[.9,-.9]])r(.45,o,a)}else if(t==="lanterns"){this.group.add(new Ge(fh(),h.lampMat));for(let o=0;o<5;o++)r(.15,-3.4+o*1.7,0)}else if(t==="gazebo")for(let o=0;o<6;o++)r(.2,Math.cos(o/6*Math.PI*2)*1.8,Math.sin(o/6*Math.PI*2)*1.8)}update(e){if(this.blades&&(this.blades.rotation.z+=e*.6),this.sail&&(this.sail.rotation.y=Math.sin(h.time*.8)*.15),this.boat&&(this.boat.rotation.z=Math.sin(h.time*1.1)*.015),this.beam&&(this.beam.rotation.y+=e*.7,this.beamMat.opacity=(h.night||0)*.22,this.beam.visible=(h.night||0)>.02),this.skaters)for(let t of this.skaters){t.a+=e*t.s;let n=t.ch;n.group.position.set(Math.cos(t.a)*t.r*1.25,.15,Math.sin(t.a)*t.r),n.group.rotation.y=-t.a+(t.s>0?0:Math.PI);let s=Math.sin(h.time*3+t.a);n.legL.rotation.x=s*.35,n.legR.rotation.x=-s*.35,n.armL.rotation.z=.6,n.armR.rotation.z=-.6,n.root.rotation.z=s*.08}if(this.smokeT!==void 0&&(this.smokeT-=e,this.smokeT<=0)){this.smokeT=.45;let t=this.group.position;h.fx.puff(Bn.set(t.x+1.3,3.9,t.z-.4),1,.28,15263980)}if(this.ducks)for(let t of this.ducks)t.a+=e*t.s,t.m.position.set(Math.cos(t.a)*t.r*1.3,.12+Math.sin(h.time*2+t.a)*.03,Math.sin(t.a)*t.r),t.m.rotation.y=-t.a;if(this.kind==="fountain"&&(this.dropT-=e,this.dropT<=0)){this.dropT=.1;let t=this.group.position;h.fx.burst(Bn.set(t.x,2,t.z),[10476789,14086911],2,1.1,3.2,.07,.75,9)}}};var qh=new C;function tf(i,e,t,n,s,r=!1){let o=n>.2;e.amt=_u(e.amt||0,o?1:0,10,t),e.phase=(e.phase||0)+t*(4+n*1.7)*(o?1:.3);let a=Math.sin(e.phase);if(i.legL.rotation.x=a*.7*e.amt,i.legR.rotation.x=-a*.7*e.amt,r&&s)i.armL.rotation.x=i.armR.rotation.x=-1.1;else{let c=s?.25:.6;i.armL.rotation.x=-a*c*e.amt,i.armR.rotation.x=a*c*e.amt}i.root.position.y=Math.abs(a)*.07*e.amt+(1-e.amt)*Math.sin(h.time*2.2+(e.seed||0))*.012,i.root.rotation.x=e.amt*.06}function Zi(i,e,t,n,s=.15,r=!0){let o=e-i.pos.x,a=t-i.pos.z,c=Math.hypot(o,a);if(c<=s)return i.vel.set(0,0,0),!0;let l=Math.min(i.speed,c/n);return i.vel.set(o/c*l,0,a/c*l),i.pos.x+=i.vel.x*n,i.pos.z+=i.vel.z*n,r&&Bu(i.pos,.3),i.facing=Br(i.facing,Math.atan2(o,a),1-Math.exp(-12*n)),!1}var Xh=class{constructor(){this.ch=Un({overalls:!0,hat:"straw",backpack:!0,shirt:16183780,pants:4160708,skin:Vi[1],hair:Hi[1]}),this.group=this.ch.group,h.scene.add(this.group),this.pos=new C(0,0,-4),this.vel=new C,this.facing=0,this.anim={seed:0};let e=new zt;e.position.set(0,.6,-.5),this.ch.root.add(e),this.stack=new eo(e,this.cap()),this.ring=null}cap(){return 6+2*(h.S.up.cap||0)}get speed(){return 5.4*(1+.07*(h.S.up.speed||0))}update(e,t){this.stack.cap=this.cap();let n=t.x*this.speed,s=t.y*this.speed,r=1-Math.exp(-14*e);this.vel.x+=(n-this.vel.x)*r,this.vel.z+=(s-this.vel.z)*r,this.pos.x+=this.vel.x*e,this.pos.z+=this.vel.z*e,Bu(this.pos,.32);let o=Math.hypot(this.vel.x,this.vel.z);Math.hypot(t.x,t.y)>.05&&(this.facing=Br(this.facing,Math.atan2(t.x,t.y),1-Math.exp(-14*e))),this.group.position.copy(this.pos),this.group.rotation.y=this.facing,tf(this.ch,this.anim,e,o,this.stack.count>0),o>2.2&&(this.dustT=(this.dustT||0)-e,this.dustT<=0&&(this.dustT=.15,h.fx.dust(this.pos)));let a=Math.cos(this.facing),c=Math.sin(this.facing),l=this.vel.x*a-this.vel.z*c,u=this.vel.x*c+this.vel.z*a;this.stack.update(e,l,u)}backWorld(){return this.stack.anchor.getWorldPosition(new C)}};function ef(i){let[e,t]=i.split(":");if(e==="field"){let n=h.fields[t];return n&&{kind:"field",field:n,type:t}}if(e==="shelf"){let n=h.shelves[t];return n&&{kind:"pile",pile:n.pile,type:t,x:n.x,z:-1.35}}if(e==="in"){let n=h.convs[t];return n&&{kind:"pile",pile:n.in,type:n.def.inType,x:n.inPos.x,z:n.inPos.z+1}}if(e==="out"){let n=h.convs[t];return n&&{kind:"pile",pile:n.out,type:n.def.outType,x:n.outPos.x,z:n.outPos.z+1}}if(e==="nest"){let n=h.coop;return n&&{kind:"pile",pile:n.nest,type:"egg",x:Et.nestX-.2,z:Et.nestZ+1}}if(e==="hive"){let n=h.apiary;return n&&{kind:"pile",pile:n.pile,type:"honey",x:n.pos.x,z:n.pos.z}}if(e==="prod"){let n=h.prods[t];return n&&{kind:"pile",pile:n.pile,type:n.def.item,x:n.pos.x,z:n.pos.z}}return null}var $h=class{constructor(e,t){this.def=e;let n=e.look==="chef";this.ch=Un({hat:n?"chef":e.hat||"cap",hatColor:e.shirt,shirt:e.shirt,pants:n?4869737:7041116,apron:n,skin:Fe(Vi),hair:Fe(Hi),backpack:!n}),this.group=this.ch.group,h.scene.add(this.group);let s=ef(e.route[0][0]),r=s.field?s.field.def.cx:s.x,o=s.field?s.field.def.cz+2:s.z;this.pos=new C(e.pad[0],0,e.pad[1]),this.vel=new C,this.facing=0,this.anim={seed:A(0,6)};let a=new zt;a.position.set(0,n?.75:.6,n?.4:-.5),this.ch.root.add(a),this.front=n,this.stack=new eo(a,this.cap()),this.leg=0,this.state="gather",this.cool=0,this.wait=0,this.target=null,this.idleSpot={x:r,z:o},t&&(this.group.scale.setScalar(.01),this.grow=0)}cap(){return 4+(h.F.up.helper||0)}get speed(){return 3.3*(1+.1*(h.F.up.helper||0))*(1+.12*_t("swift"))}update(e){this.stack.cap=this.cap();let t=this.def.route[this.leg],n=ef(t[0]),s=ef(t[1]);if(this.cool-=e,!n||!s)return;if(this.state==="gather"){if(this.stack.full)this.state="deliver";else if(n.kind==="field"){let c=n.field;if(this.target&&(!this.target.ripe||this.target.claimed!==this)&&(this.target=null),this.target||(this.target=c.nearestRipe(this.pos.x,this.pos.z,1e9,this),this.target&&(this.target.claimed=this)),this.target){if(this.wait=0,Zi(this,this.target.x,this.target.z+.35,e,.25,!1)&&this.cool<=0){let l=c.harvest(this.target);l&&(this.stack.add(c.type,un(c.type),l.world),this.cool=.22/(1+.12*_t("swift")),l.golden&&h.game.golden(c.type,l.world)),this.target.ripe||(this.target.claimed=null,this.target=null)}}else this.stack.count>0?this.state="deliver":Zi(this,c.def.cx+c.def.cols*c.def.sp/2+.6,c.def.cz+1.2,e,.3)}else if(Zi(this,n.x,n.z,e,.3))if(n.pile.count>0&&this.cool<=0){let c=n.pile.take();this.stack.add(c.type,c.mesh,c.world),this.cool=.14,this.wait=0}else n.pile.count===0&&(this.wait+=e,this.stack.count>0&&this.wait>1.2&&(this.state="deliver"))}else if(this.state==="deliver"&&(this.target&&(this.target.claimed=null,this.target=null),Zi(this,s.x,s.z,e,.3))){if(this.stack.countOf(s.type)===0){for(;this.stack.count;)xs(this.stack.take().mesh);this.leg=(this.leg+1)%this.def.route.length,this.state="gather",this.wait=0}else if(!s.pile.full&&this.cool<=0){let c=this.stack.take(s.type);s.pile.add(c.type,c.mesh,c.world),this.cool=.12}}if(this.grow!==void 0&&this.grow<1){this.grow=Math.min(1,this.grow+e*2);let c=this.grow;this.group.scale.setScalar(Math.max(.01,1+2.70158*Math.pow(c-1,3)+1.70158*Math.pow(c-1,2)))}this.group.position.copy(this.pos),this.group.rotation.y=this.facing;let r=Math.hypot(this.vel.x,this.vel.z);tf(this.ch,this.anim,e,r,this.stack.count>0,this.front);let o=Math.cos(this.facing),a=Math.sin(this.facing);this.stack.update(e,this.vel.x*o-this.vel.z*a,this.vel.x*a+this.vel.z*o),this.vel.multiplyScalar(.5)}},Yh=class{constructor(e,t,n=0){let r=Fe([null,null,null,"sun","cap"]);this.ch=Un({skin:Fe(Vi),hair:Fe(Hi),shirt:Fe(dp),pants:Fe(pp),hairStyle:Wn(0,3),hat:r,hatColor:Fe([15699886,15320170,2792847,10193876])}),this.group=this.ch.group,h.scene.add(this.group),this.fromLeft=Math.random()<.5,this.pos=new C((this.fromLeft?-1:1)*(n||A(24,27)),0,pa+A(-.35,.35)),this.vel=new C,this.facing=this.fromLeft?Math.PI/2:-Math.PI/2,this.speed=A(2.8,3.3),this.anim={seed:A(0,6)},this.shelf=e,this.type=e.type,this.want=t,this.got=0,this.state="in",this.cool=0;let o=new zt;o.position.set(0,.72,.42),this.ch.root.add(o),this.stack=new eo(o,12),this.dead=!1,this.happy=0,e.queue.push(this),h.ui.addBubble(this)}qIndex(){return this.shelf.queue.indexOf(this)}update(e){let t=this.shelf;if(this.cool-=e,this.state==="in")Zi(this,t.x,pa,e,.3,!1)&&(this.state="queue");else if(this.state==="queue"){let o=this.qIndex(),a=t.spot(o),c=Zi(this,a.x,a.z,e,.12,!1);c&&(this.facing=Br(this.facing,Math.PI,1-Math.exp(-10*e))),c&&o===0&&(this.state="shop")}else if(this.state==="shop"){if(this.facing=Br(this.facing,Math.PI,1-Math.exp(-10*e)),this.got<this.want&&t.pile.count>0&&this.cool<=0){let o=t.pile.take();this.stack.add(o.type,o.mesh,o.world),this.got++,this.cool=.28,h.ui.bubbleDirty(this)}this.got>=this.want&&this.cool<=0&&(h.game.purchase(this),this.state="out1",this.happy=1.4,t.queue.splice(t.queue.indexOf(this),1),this.exitX=Math.random()<.5?-28:28,this.outX=this.pos.x+(this.exitX>0?.7:-.7),h.ui.bubbleDirty(this))}else this.state==="out1"?Zi(this,this.outX,pa+.5,e,.3,!1)&&(this.state="out2"):this.state==="out2"&&Zi(this,this.exitX,pa+.5,e,.5,!1)&&this.remove();this.happy>0&&(this.happy-=e),this.group.position.copy(this.pos),this.group.rotation.y=this.facing;let n=Math.hypot(this.vel.x,this.vel.z);tf(this.ch,this.anim,e,n,this.stack.count>0,!0);let s=Math.cos(this.facing),r=Math.sin(this.facing);this.stack.update(e,(this.vel.x*s-this.vel.z*r)*.5,(this.vel.x*r+this.vel.z*s)*.5),this.vel.multiplyScalar(.5)}remove(){this.dead=!0,this.stack.clear(xs),h.scene.remove(this.group),xp(this.ch),h.ui.removeBubble(this);let e=this.shelf.queue.indexOf(this);e>=0&&this.shelf.queue.splice(e,1)}},bv=Math.PI,Ra=class{constructor(e){this.m=Kl(),this.group=this.m.group,h.scene.add(this.group);let t=ie(Ep(),!0,!0,hn.scene);t.position.set(qn.x,0,qn.z),t.rotation.y=.35,h.scene.add(t),this.kennel=t,h.colliders.push({c:[qn.x,qn.z,.65]}),this.pos=new C(qn.x+.9,0,qn.z+1),this.vel=new C,this.facing=0,this.speed=6,this.state="follow",this.cool=5,this.carry=0,this.idle=0,this.phase=0,this.wag=0,this.barkT=0,this.bill=null,e&&(nn(this.group),nn(t,.15))}mouth(){return this.m.head.localToWorld(qh.set(0,-.05,.36))}setState(e){this.state=e,this.t=0}update(e){let t=h.player.pos,n=this.pos.clone();this.t=(this.t||0)+e,this.cool-=e;let s=null,r=.25,o=!1;if(this.state==="follow"){let d=t.x-this.pos.x,p=t.z-this.pos.z,g=Math.hypot(d,p);if(g>1.9&&(s={x:t.x-d/g*1.4,z:t.z-p/g*1.4}),this.speed=Ye(2.5+g*1.3,3,9),this.cool<=0&&h.started){this.cool=1.5;let b=Math.hypot(t.x-en.x,t.z-en.z),x=h.clovers&&h.clovers.nearest(t.x,t.z,26);h.cash.amount>=1&&b>3.5&&!h.cashier?this.setState("fetch"):x&&!x.sniffed&&Math.random()<.5&&(x.sniffed=!0,this.clover=x,this.setState("sniff"),this.bark())}}else if(this.state==="fetch"){if(s={x:en.x+.6,z:en.z+.7},this.speed=7,o=!0,Math.hypot(s.x-this.pos.x,s.z-this.pos.z)<.35){let d=h.cash.collect(()=>this.mouth(),null);d>0?(this.carry+=d,this.bill=h.fx.bill(),this.m.head.add(this.bill),this.bill.position.set(0,-.1,.36),this.bill.rotation.set(0,bv/2,0),this.setState("return")):this.setState("follow")}this.t>15&&this.setState("follow")}else if(this.state==="return")s={x:t.x,z:t.z},r=1.1,this.speed=7.5,o=!0,Math.hypot(t.x-this.pos.x,t.z-this.pos.z)<1.15&&(h.game.earn(this.carry,qh.set(this.pos.x,1.4,this.pos.z).clone(),"big"),h.game.event("collect",null,1),h.audio.coin(),this.carry=0,this.bill&&(h.fx.freeBill(this.bill),this.bill=null),h.fx.burst(qh.set(this.pos.x,1,this.pos.z),[16743074,16757702],4,1.2,2.4,.09,.8,4),this.cool=6,this.setState("follow"));else if(this.state==="sniff"){let d=this.clover;!d||d.gone||this.t>16?(this.clover=null,this.cool=8,this.setState("follow")):(s={x:d.x+.55,z:d.z+.45},this.speed=6.5,o=!0,Math.hypot(s.x-this.pos.x,s.z-this.pos.z)<.4&&(this.facing=Br(this.facing,Math.atan2(d.x-this.pos.x,d.z-this.pos.z),1-Math.exp(-8*e)),this.barkT-=e,this.barkT<=0&&(this.barkT=1.8,this.bark())))}let a=!1;s?a=!Zi(this,s.x,s.z,e,r):this.vel.set(0,0,0),a&&Math.hypot(this.vel.x,this.vel.z)>3&&(this.dustT=(this.dustT||0)-e,this.dustT<=0&&(this.dustT=.2,h.fx.dust(this.pos))),this.idle=a?0:this.idle+e;let c=this.m,l=n.distanceTo(this.pos)/Math.max(e,1e-4);this.amt=_u(this.amt||0,a?1:0,10,e),this.phase+=e*(6+l*2.2)*(a?1:0);let u=Math.sin(this.phase),f=Ye((this.idle-1.2)*2,0,1)*(o?.6:1);c.legs[0].rotation.x=u*.8*this.amt-f*.2,c.legs[1].rotation.x=-u*.8*this.amt-f*.2,c.legs[2].rotation.x=-u*.8*this.amt-f*1.2,c.legs[3].rotation.x=u*.8*this.amt-f*1.2,c.root.rotation.x=-f*.38,c.root.position.y=Math.abs(u)*.05*this.amt-f*.12,c.root.position.z=-f*.1,this.wag+=e*(o||this.state!=="follow"?22:12),c.tail.rotation.z=Math.sin(this.wag)*.5,c.head.rotation.x=Math.sin(h.time*1.3)*.06+f*.2+(this.barking>0?-.25:0),c.head.rotation.y=!a&&this.state==="follow"?Math.sin(h.time*.6)*.35:0,this.barking=Math.max(0,(this.barking||0)-e),this.group.position.copy(this.pos),this.group.rotation.y=this.facing}bark(){this.barking=.25;let e=h.player.pos;Math.hypot(e.x-this.pos.x,e.z-this.pos.z)<14&&h.audio.bark(),h.ui.floatText("Woof!",qh.set(this.pos.x,1.6,this.pos.z),"woof")}};var Xn=new C,Mi=(i,e,t)=>(i.x-e)**2+(i.z-t)**2,Si=()=>$e.econ,Zh=class{constructor(){this.xferT=0,this.spawnT=.5,this.saveT=5,this.fullHintT=0,this.cashierT=0,this.questTarget=null,this.rainT=A(150,260)*(1-.2*_t("rain")),this.nearSpawn=2,this.rainLeft=0,this.festT=A(...qi.first),this.festLeft=0,h.rainK=0,h.popping=[]}build(){let e=h.S,t=h.F;h.cash=new Fh,h.fields[$e.start.field]=new Ea($e.start.field,!1),h.shelves[$e.start.shelf]=new Aa($e.start.shelf,!1),h.player=new Xh,h.clovers=new kh;for(let n of Fn)t.unlocked[n.id]&&this.applyUnlock(n,!1);for(let n of Fn)t.unlocked[n.id]||this.wildPatch(n);!h.dog&&this.hasDog()&&(h.dog=new Ra(!1)),this.restoreWorld(),this.buildGuides(),this.refreshPads(),this.startQuest(!1),h.ui.setLuck(!1),h.ui.shownCash=e.cash,Ou(0,h.player.pos,!0)}buildGuides(){let e=new Ir;e.moveTo(0,.55),e.lineTo(.42,0),e.lineTo(.2,0),e.lineTo(.2,-.4),e.lineTo(-.2,-.4),e.lineTo(-.2,0),e.lineTo(-.42,0),e.closePath();let t=new $o(e);t.rotateX(-Math.PI/2),this.arrow=new Ge(t,new Tt({color:16777215,transparent:!0,opacity:.9,depthWrite:!1})),this.arrow.renderOrder=3,h.scene.add(this.arrow),this.marker=new Ge(kp(),new Tt({color:16765503})),h.scene.add(this.marker),this.arrow.visible=this.marker.visible=!1}hasDog(){return!!(h.S.farms.hollow&&h.S.farms.hollow.unlocked.dog)}padPos(e){if(e.pad)return e.pad;if(e.kind==="field")return[On[e.type].cx,On[e.type].cz];if(e.kind==="shelf")return[ma[e.type],-.1];if(e.kind==="conv")return[ds[e.conv].x,ds[e.conv].z+.6];if(e.kind==="expand"){let t=h.fields[e.type],n=On[e.type],s=n.cz+(t?t.localZ(t.rows-1):-n.sp)-n.sp-.9;return[n.cx,s]}return[0,0]}wildPatch(e){let t=new $,n,s,r,o;if(e.kind==="field"){let f=On[e.type];n=f.cx,s=f.cz,r=f.cols*f.sp/2+.3,o=f.rows*f.sp/2+.3}else if(e.kind==="conv")n=ds[e.conv].x,s=ds[e.conv].z+.4,r=2.6,o=1.9;else if(e.kind==="coop")n=Et.x,s=Et.z,r=3.2,o=2.6;else if(e.kind==="hive")n=Dt.x,s=Dt.z-.3,r=2.5,o=1.5;else if(e.kind==="prod"){let f=Xi[e.prod];if(f.model==="pier")return;n=f.x,s=f.z,r=f.area[0],o=f.area[1]}else if(e.kind==="decor"){let f=e.decor==="pond"||e.decor==="rink"||e.decor==="lanterns";if(n=e.pad[0],s=e.pad[1],r=f?3.4:2.2,o=f?2.6:2,e.decor==="boat"||e.decor==="umbrellas"||e.decor==="lighthouse")return}else return;let[a,c]=this.padPos(e),l=Math.round(r*o*2.2);for(let f=0;f<l*3&&l>0;f++){let d=n+A(-r,r),p=s+A(-o,o);if(Math.abs(d-a)<1.5&&Math.abs(p-c)<1.5)continue;l--;let g=Math.random();if(g<.55)for(let b=0;b<4;b++)t.cone(A(.07,.11),A(.5,.95),3,Fe([6200383,6991180,7912277,9225822]),d+A(-.2,.2),.3,p+A(-.2,.2),A(-.25,.25),A(0,3),A(-.25,.25));else g<.85?Hs(t,d,p,A(.6,1)):g<.93?_n(t,d,p,A(.5,.9)):Nn(t,d,p,Fe([16777215,16174405,10193876]))}let u=ie(t.build(),!0,!0);h.scene.add(u),h.wild=h.wild||{},h.wild[e.id]=u}clearWild(e){let t=h.wild&&h.wild[e];if(!t)return;h.scene.remove(t),t.geometry.dispose(),delete h.wild[e];let n=t.geometry.boundingBox;if(n)for(let s=0;s<6;s++)h.fx.puff(Xn.set(A(n.min.x,n.max.x),.4,A(n.min.z,n.max.z)),3,.5,15267288)}refreshPads(){for(let e of Fn)h.F.unlocked[e.id]||h.pads[e.id]||e.req.every(t=>h.F.unlocked[t])&&(h.pads[e.id]=new Oh(e,this.padPos(e)))}applyUnlock(e,t){switch(e.kind){case"field":h.fields[e.type]=new Ea(e.type,t);break;case"shelf":h.shelves[e.type]=new Aa(e.type,t);break;case"helper":h.helpers.push(new $h(e,t));break;case"conv":h.convs[e.conv]=new Nh(e.conv,t);break;case"dock":h.truck=new Bh(t),h.ui.addTruckBubble(h.truck);break;case"coop":h.coop=new zh(t);break;case"hive":h.apiary=new Gh(t);break;case"pet":h.dog||(h.dog=new Ra(t));break;case"prod":h.prods[e.prod]=new Vh(e.prod,t);break;case"cashier":{let n=Un({shirt:15167313,pants:3494e3,hat:"cap",hatColor:15167313,skin:Vi[2],hair:Hi[0],apron:!0});n.group.position.set(bi.x-.55,0,bi.z-.85),n.group.rotation.y=Math.PI*.1,h.scene.add(n.group),h.cashier={ch:n,anim:0},t&&nn(n.group);break}case"decor":h.decor[e.id]=new Hh(e,t);break;case"expand":t&&h.fields[e.type]&&h.fields[e.type].expand();break}}unlock(e){let t=h.F,n=$r[e];if(t.unlocked[e])return;t.unlocked[e]=!0,delete t.padPaid[e];let s=h.pads[e];s&&(s.remove(),delete h.pads[e]),this.clearWild(e),this.applyUnlock(n,!0);let[r,o]=this.padPos(n);h.fx.confetti(Xn.set(r,.6,o),50),h.audio.unlock(),h.ui.toast(`${n.name} is ready!`,"good"),this.addXP(Math.round(8+n.cost/Si()*.12)),this.event("unlock",e,1),this.refreshPads(),n.kind==="shelf"&&si();let a=wa($e.id);a&&setTimeout(()=>{h.ui.starToast($e.name,a),h.audio.fanfare(),h.fx.confetti(Xn.set(h.player.pos.x,2,h.player.pos.z),70)},900),this.save()}priceMul(){return(1+.1*(h.F.up.price||0))*pm()}productMul(e){return Ph(e)*Xu(e)*this.goldenHour()}goldenHour(){let e=h.dayT||0;return e>.57&&e<.67?1.1:1}charm(){let e=0;for(let t of Fn)t.charm&&h.F.unlocked[t.id]&&(e+=t.charm);return e}addXP(e){let t=h.S;t.xp+=e;let n=ga(t.level);for(;t.xp>=n;){t.xp-=n,t.level++,n=ga(t.level);let s=Math.round((15*t.level+4*t.level*t.level)*Math.pow(Si(),.8));t.cash+=s;let r=t.level%5===0?3:1;yi(r),h.ui.bumpCash(),h.ui.levelBanner(t.level,s,r),t.level===js&&(si(),setTimeout(()=>h.ui.toast("The market town sends its first orders \xB7 see the Almanac","good"),2800)),h.ui.refreshHud(),h.audio.level(),h.fx.confetti(Xn.set(h.player.pos.x,1.5,h.player.pos.z),60)}}earn(e,t,n=""){h.S.cash+=e,h.S.stats.earned+=e,h.F.earned=(h.F.earned||0)+e,h.ui.bumpCash(),t&&h.ui.floatText("+"+Je(e),t,n)}purchase(e){let t=nt[e.type].price,n=this.festLeft>0?qi.pay:1,s=Math.max(1,Math.round(e.want*t*this.priceMul()*this.productMul(e.type)*(1+this.charm()*.05)*n)),r=Xn.set(e.pos.x,1.6,e.pos.z).clone();h.cash.add(s,r);let o=h.S;o.stats.served++;let a=jr(e.type);o.stats.sold[e.type]=(o.stats.sold[e.type]||0)+e.want,Mi(h.player.pos,e.pos.x,e.pos.z)<200&&h.audio.sold(),this.addXP(Math.max(1,Math.round(s/Si()*.3))),this.event("sell",e.type,e.want);let c=jr(e.type);c>a&&(yi(2),h.ui.toast(`${nt[e.type].name} mastery ${c}! They sell for ${Math.round(c*6)}% more`,"good"));for(let l of Yu(e.type,e.want))this.earn(l.cash,Xn.set(h.player.pos.x,2.4,h.player.pos.z).clone(),"big"),yi(l.seeds),h.ui.toast(`Order for ${l.who} done! +${Je(l.cash)} and ${l.seeds} seeds`,"good"),h.audio.fanfare()}golden(e,t){let n=Math.round(((nt[e].price||4*Si())*5+5*Si())*this.priceMul());this.earn(n,t.clone().setY(1.4),"gold"),h.audio.coin(),h.fx.burst(t,[16769126,16765503,16777215],14,2.5,4,.1,1)}truckDone(e,t){let n=t.clone().setY(2.5);this.earn(e,n,"big"),h.fx.confetti(n,50),h.audio.coin(),h.audio.honk(),h.ui.toast(`Order delivered! +${Je(e)}`,"good"),h.S.stats.trucks++,this.addXP(Math.round(e/Si()*.25)),this.event("truck",null,1)}buyUpgrade(e){let t=Yr.find(o=>o.id===e),n=t.scope==="farm"?h.F.up:h.S.up,s=n[e]||0;if(s>=t.max)return!1;let r=xa(t,s,Si());return h.S.cash<r?!1:(h.S.cash-=r,n[e]=s+1,h.audio.unlock(),h.fx.confetti(Xn.set(h.player.pos.x,1.6,h.player.pos.z),30),this.addXP(Math.round(5+r/(t.scope==="farm"?Si():1)*.1)),this.event("upgrade",e,1),this.save(),!0)}questDef(e){if(e<xh.length)return xh[e];let t=h.S,n=h.F.quest;if(n.gen&&n.gen.i===e)return n.gen;let s,r=Object.values(h.pads).map(c=>c.def).sort((c,l)=>c.cost-l.cost),o=Object.keys(h.shelves),a=e%3;if(r.length&&a!==2)s={t:"unlock",id:r[0].id};else if(h.truck&&a===2&&Math.random()<.5)s={t:"truck",n:Wn(1,2)};else{let c=Fe(o),l=Wn(8,14)+Math.min(30,t.level*2);s={t:"sell",item:c,n:l,text:`Sell ${l} ${nt[c].plural}`}}return s.i=e,n.gen=s,s}questText(e){if(e.text)return e.text;if(e.t==="unlock"){let t=$r[e.id],n=t.name.toLowerCase();return t.kind==="helper"||t.kind==="cashier"?`Hire a ${n}`:t.kind==="shelf"?`Open a ${n}`:t.kind==="expand"?`Make the ${t.type} field bigger`:t.kind==="field"?`Unlock the ${n}`:t.kind==="pet"?"Adopt a farm dog":t.kind==="prod"?`Build the ${n}`:`Build the ${n}`}return e.t==="truck"?e.n>1?`Fill ${e.n} truck orders`:"Fill a truck order":""}questReward(e){let t=1+.2*_t("quester"),n=Si();return e.t==="unlock"?Math.round(($r[e.id].cost*.25+5*n)*t):e.t==="sell"||e.t==="stock"||e.t==="harvest"||e.t==="make"?Math.round((e.n*Math.max(2*n,nt[e.item].price||3*n)*(e.t==="sell"?1.2:.8)+5*n)*t):e.t==="truck"?Math.round((60*e.n+h.S.level*15)*n*t):e.t==="upgrade"?Math.round(40*n*t):Math.round(15*n*t)}questIcon(e){return e.t==="unlock"?Qu($r[e.id]):e.item?e.item:e.t==="truck"?"truck":e.t==="upgrade"?"up_cap":"bill"}startQuest(e=!0){let t=h.F.quest,n=this.questDef(t.i);this.quest={...n,n:n.n||1,text:this.questText(n),reward:this.questReward(n),icon:this.questIcon(n),prog:e?0:t.prog||0,done:!1},t.prog=this.quest.prog,this.quest.t==="unlock"&&h.F.unlocked[this.quest.id]&&(this.quest.prog=1),h.ui.setQuest(this.quest),h.ui.pulseUpgrades(this.quest.t==="upgrade"),this.quest.prog>=this.quest.n&&this.completeQuest()}event(e,t,n){let s=this.quest;e==="harvest"&&(h.S.stats.harvested+=n),!(e==="collect"&&!s)&&(!s||s.done||s.t!==e||e==="unlock"&&s.id!==t||s.item&&s.item!==t||(s.prog+=n,h.F.quest.prog=s.prog,h.ui.setQuestProgress(s.prog,s.n),s.prog>=s.n&&this.completeQuest()))}completeQuest(){let e=this.quest;e.done||(e.done=!0,h.ui.questDone(),h.audio.quest(),this.questWait=.9)}finishQuest(){let e=this.quest;this.earn(e.reward,Xn.set(h.player.pos.x,2.2,h.player.pos.z).clone(),"big"),this.addXP(10+Math.round(e.reward/Si()*.2)),h.F.quest.i%3===2&&yi(1),h.F.quest={i:h.F.quest.i+1,prog:0,gen:null},this.startQuest(!0),this.save()}sourceOf(e){if(h.fields[e])return h.fields[e].pos;for(let t in h.convs){let n=h.convs[t];if(n.def.outType===e)return n.out.count>0||n.busy||n.in.count>0?{...n.outPos,h:1.6}:h.player.stack.countOf(n.def.inType)?{...n.inPos,h:1.6}:this.sourceOf(n.def.inType)}if(e==="egg"&&h.coop)return{x:Et.nestX,z:Et.nestZ,h:1.6};if(e==="honey"&&h.apiary)return{x:Dt.tableX,z:Dt.tableZ,h:1.9};for(let t in h.prods){let n=h.prods[t].def;if(n.item===e)return{x:n.tableX,z:n.tableZ,h:1.9}}return null}findTarget(){let e=this.quest;if(!e||e.done)return null;let t=h.player,n=r=>t.stack.countOf(r)>0,s=r=>h.shelves[r]&&{x:h.shelves[r].x,z:-1.3,h:2.2};switch(e.t){case"harvest":return t.stack.full?s(e.item):this.sourceOf(e.item);case"stock":return n(e.item)?s(e.item):this.sourceOf(e.item);case"sell":{let r=h.shelves[e.item];return r?n(e.item)?s(e.item):r.pile.count>3?h.cash.amount>20?{...en,h:1.6}:null:this.sourceOf(e.item):null}case"make":{let r=Object.values(h.convs).find(o=>o.def.outType===e.item);return r?n(r.def.inType)?{...r.inPos,h:1.6}:this.sourceOf(r.def.inType):null}case"collect":return h.cash.amount>0?{...en,h:1.6}:null;case"unlock":{let r=h.pads[e.id];if(!r)return null;let o=r.cost-r.paid;return h.S.cash>=o?{x:r.x,z:r.z,h:1.4}:h.cash.amount>0&&h.S.cash+h.cash.amount>=o*.5?{...en,h:1.6}:null}case"truck":{let r=h.truck;return!r||r.state!=="waiting"?null:r.order.some(o=>o.have<o.need&&n(o.type))?{x:ni.dropX,z:ni.dropZ,h:1.6}:null}}return null}updateGuides(e){this.targetT=(this.targetT||0)-e,this.targetT<=0&&(this.targetT=.25,this.questTarget=h.started?this.findTarget():null);let t=this.questTarget,n=h.player.pos;if(!t){this.arrow.visible=this.marker.visible=!1;return}this.marker.visible=!0,this.marker.position.set(t.x,(t.h||1.6)+.6+Math.sin(h.time*4)*.18,t.z),this.marker.rotation.y+=e*2;let s=t.x-n.x,r=t.z-n.z,o=Math.hypot(s,r);if(this.arrow.visible=o>2.6,this.arrow.visible){let a=Math.atan2(s,r),c=1.25+Math.sin(h.time*6)*.08;this.arrow.position.set(n.x+s/o*c,.07,n.z+r/o*c),this.arrow.rotation.y=a+Math.PI}}interact(e){let t=h.player,n=h.S,s=t.stack,r=t.pos;if(this.xferT-=e,this.harvT=(this.harvT||0)-e,this.fullHintT-=e,this.harvT<=0)for(let c in h.fields){let l=h.fields[c],u=l.def.tree?1.35:.95,f=l.nearestRipe(r.x,r.z,u);if(!f)continue;if(s.full){this.fullHintT<=0&&(this.fullHintT=2.5,h.ui.floatText("Basket full",Xn.set(r.x,2.4,r.z),"warn"),!this.toldUpgrade&&h.F.quest.i>8&&(this.toldUpgrade=!0,h.ui.toast("Tip: a bigger basket is in the tool shed")));break}let d=l.harvest(f);d&&(s.add(l.type,un(l.type),d.world),h.audio.pop(),this.event("harvest",l.type,1),d.golden&&this.golden(l.type,d.world),this.harvT=.075);break}if(this.xferT>0)return;let o=.07;for(let c in h.shelves){let l=h.shelves[c];if(Mi(r,l.x,0)>1.85*1.85||l.pile.full||!s.countOf(c))continue;let u=s.take(c);l.pile.add(c,u.mesh,u.world),h.audio.drop(),this.event("stock",c,1),this.xferT=o;return}for(let c in h.convs){let l=h.convs[c];if(Mi(r,l.inPos.x,l.inPos.z)<1.5*1.5&&!l.in.full&&s.countOf(l.def.inType)){let u=s.take(l.def.inType);l.in.add(u.type,u.mesh,u.world),h.audio.drop(),this.xferT=o;return}if(Mi(r,l.outPos.x,l.outPos.z)<1.5*1.5&&l.out.count&&!s.full){let u=l.out.take();s.add(u.type,u.mesh,u.world),h.audio.pop(),this.xferT=o;return}}if(h.coop&&Mi(r,Et.nestX,Et.nestZ)<1.5*1.5&&h.coop.nest.count&&!s.full){let c=h.coop.nest.take();s.add(c.type,c.mesh,c.world),h.audio.pop(),this.xferT=o;return}if(h.apiary&&Mi(r,Dt.tableX,Dt.tableZ)<1.6*1.6&&h.apiary.pile.count&&!s.full){let c=h.apiary.pile.take();s.add(c.type,c.mesh,c.world),h.audio.pop(),this.xferT=o;return}for(let c in h.prods){let l=h.prods[c];if(l.pile.count&&!s.full&&Mi(r,l.def.tableX,l.def.tableZ)<1.6*1.6){let u=l.pile.take();s.add(u.type,u.mesh,u.world),h.audio.pop(),this.xferT=o;return}}let a=h.truck;if(a&&a.state==="waiting"&&Mi(r,ni.dropX,ni.dropZ)<4){for(let c of a.order)if(c.have<c.need&&s.countOf(c.type)){let l=s.take(c.type);a.deliver(c.type,l.mesh,l.world),h.audio.drop(),this.xferT=o;return}}if(h.cash.amount>0&&Mi(r,en.x,en.z)<1.5*1.5){let c=h.cash.collect(()=>Xn.set(h.player.pos.x,1.3,h.player.pos.z),()=>h.audio.coin());this.earn(c,Xn.set(en.x,1.2,en.z).clone(),"big"),this.event("collect",null,1),this.xferT=.2;return}if(s.count&&Mi(r,wn.x,wn.z)<1.6*1.6){let c=s.take(null);h.fx.fly(c.mesh,c.world,new C(wn.x,.9,wn.z),.3,.8,l=>xs(l),!0),h.audio.drop(),this.addXP(1),this.xferT=.06}}spawnCustomers(e){if(this.spawnT-=e,this.spawnT>0)return;let t=Object.values(h.shelves),n=t.length,s=this.festLeft>0;if(this.spawnT=Math.max(.65,4.2-.45*n)*(1-.05*this.charm())*(1-.08*_t("crowd"))*A(.7,1.3)*(s?.45:1),h.customers.length>=4+n*3+(s?8:0))return;let r=0,o=t.map(f=>{let d=f.queue.length,p=d>=4?0:(1+f.pile.count/5)/(1+d*.8);return r+=p,p});if(r<=0)return;let a=Math.random()*r,c=t[0];for(let f=0;f<n;f++)if(a-=o[f],a<=0){c=t[f];break}let l=Math.min(6,2+Math.floor(h.S.level/3))+_t("bigbuy"),u=Wn(1,l);h.customers.push(new Yh(c,u,this.nearSpawn?A(6,12):0)),this.nearSpawn=Math.max(0,(this.nearSpawn||0)-1)}update(e){let t=h.S;h.started&&(t.stats.play=(t.stats.play||0)+e);let n=h.started&&!h.ui.modalOpen?h.ui.readInput():{x:0,y:0};h.player.update(e,n),h.started&&this.interact(e);for(let s in h.fields)h.fields[s].update(e);for(let s in h.shelves)h.shelves[s].update(e);for(let s in h.convs)h.convs[s].update(e);h.coop&&h.coop.update(e),h.apiary&&h.apiary.update(e);for(let s in h.prods)h.prods[s].update(e);h.truck&&h.truck.update(e);for(let s in h.decor)h.decor[s].update(e);for(let s of h.helpers)s.update(e);h.dog&&h.dog.update(e),h.clovers.update(e),this.updateFestival(e),this.spawnCustomers(e);for(let s of h.customers)s.update(e);if(h.customers=h.customers.filter(s=>!s.dead),h.started)for(let s in h.pads)h.pads[s]&&h.pads[s].update(e,h.player);this.updateCashier(e),this.updateRain(e),_m(e),this.questWait>0&&(this.questWait-=e,this.questWait<=0&&this.finishQuest()),this.updateGuides(e),lm(e),hm(e),tm(e),bh(e,$e.biome,ii().i),Ou(e,h.player.pos),h.fx.update(e),this.saveT-=e,this.saveT<=0&&(this.saveT=6,this.save())}updateFestival(e){if(h.started){if(this.festLeft>0){if(this.festLeft-=e,this.festK=Math.min(1,(this.festK||0)+e*1.5),this.festPopT=(this.festPopT||0)-e,this.festPopT<=0){this.festPopT=A(1.2,2.4);let t=Fe(Object.values(h.shelves));t&&h.fx.confetti(Xn.set(t.x+A(-.6,.6),2.2,A(.6,1.6)),16)}h.ui.setFestival(!0,Math.max(0,this.festLeft/qi.length),Math.max(0,this.festLeft)),this.festLeft<=0&&(this.festT=A(...qi.every),h.ui.setFestival(!1),h.ui.toast("Market day is over. See you next time!"))}else this.festK=Math.max(0,(this.festK||0)-e*.8),Object.keys(h.shelves).length>=3&&!h.ui.modalOpen&&(this.festT-=e),this.festT<=0&&(this.festLeft=qi.length,this.spawnT=0,h.S.stats.festivals=(h.S.stats.festivals||0)+1,h.ui.toast(`Market day! Visitors pay ${Math.round((qi.pay-1)*100)}% more`,"good"),h.audio.fanfare());this.updateBunting(e)}}updateBunting(e){let t=this.festK||0;if(!this.bunting){if(t<=0)return;let s=new Mt;s.setAttribute("position",new tt([-.2,0,0,.2,0,0,0,-.42,0],3)),s.computeVertexNormals();let r=46,o=new In(s,new Ht({side:Qt}),r),a=[16739179,16765503,5164484,10193876,16752451,8115081],c=new ge;for(let p=0;p<r;p++)o.setColorAt(p,c.set(a[p%a.length]));o.frustumCulled=!1;let l=new $,u=[];for(let p=0;p<=48;p++){let g=p/48,b=-12+24*g;u.push([b,2.3-Math.sin(g*Math.PI)*.75])}for(let p=0;p<u.length-1;p++){let[g,b]=u[p],[x,m]=u[p+1],y=Math.hypot(x-g,m-b);l.box(y,.025,.025,16250092,(g+x)/2,(b+m)/2,4.5,0,0,Math.atan2(m-b,x-g))}let f=ie(l.build(),!1,!1),d=new He;d.add(o,f),h.scene.add(d),this.bunting={group:d,mesh:o,N:r,m:new Qe,q:new qt,e:new Bt,s:new C,p:new C}}let n=this.bunting;if(n.group.visible=t>.001,!!n.group.visible){for(let s=0;s<n.N;s++){let r=(s+.5)/n.N,o=-12+24*r,a=2.3-Math.sin(r*Math.PI)*.75;n.p.set(o,a+(1-t)*.4,4.5),n.q.setFromEuler(n.e.set(Math.sin(h.time*4+s*.9)*.3,0,0)),n.s.setScalar(Math.max(.001,t)),n.m.compose(n.p,n.q,n.s),n.mesh.setMatrixAt(s,n.m)}n.mesh.instanceMatrix.needsUpdate=!0}}updateCashier(e){if(!h.cashier)return;let t=h.cashier.ch;if(t.root.position.y=Math.sin(h.time*2.2)*.012,this.cashierT-=e,this.cashierT<=0&&h.cash.amount>0){this.cashierT=2.5;let n=t.group.position.clone().setY(1.3),s=h.cash.collect(()=>n,null);this.earn(s,n.clone().setY(2.2)),h.audio.coin(),t.armL.rotation.x=-1.2,setTimeout(()=>t.armL.rotation.x=0,250)}}updateRain(e){if(!this.rain){let a=new Float32Array(3e3),c=new Mt;c.setAttribute("position",new Ot(a,3)),this.rain=new ko(c,new Ar({color:13625087,transparent:!0,opacity:0})),this.rain.frustumCulled=!1,this.rainDrops=Array.from({length:500},()=>({x:A(-22,22),y:A(0,18),z:A(-22,22),s:A(14,20)})),h.scene.add(this.rain)}if(this.rainLeft>0?(this.rainLeft-=e,h.rainK=Math.min(1,h.rainK+e*.25),this.rainLeft<=0&&(h.clovers.afterRain(),h.snowy?h.ui.toast("The snow has settled"):(h.rainbowLeft=45,h.ui.toast("A rainbow! Golden crops are more common for a while","good")))):(h.rainK=Math.max(0,h.rainK-e*.25),this.rainT-=e,this.rainT<=0&&h.started&&(this.rainT=A(240,380)*(1-.2*_t("rain")),this.rainLeft=40,h.ui.toast(h.snowy?"A soft snowfall: everything grows faster":"A gentle rain: crops grow faster"))),h.rainbowLeft>0?(h.rainbowLeft-=e,h.rainbowK=Math.min(1,(h.rainbowK||0)+e)):h.rainbowK=Math.max(0,(h.rainbowK||0)-e*.5),this.rain.visible=h.rainK>.01&&!h.snowy,!this.rain.visible)return;this.rain.material.opacity=h.rainK*.55;let t=this.rain.geometry.attributes.position.array,n=h.camTarget.x,s=h.camTarget.z,r=0;for(let o of this.rainDrops)o.y-=o.s*e,o.y<0&&(o.y=A(14,18),o.x=A(-22,22),o.z=A(-22,18)),t[r++]=n+o.x,t[r++]=o.y,t[r++]=s+o.z,t[r++]=n+o.x+.05,t[r++]=o.y+.5,t[r++]=s+o.z+.02;this.rain.geometry.attributes.position.needsUpdate=!0}serialize(){let e=h.S;if(this.resetting)return _i();let t={shelves:{},convs:{},prods:{},nest:0,hive:0,pile:0,stack:[]};for(let n in h.shelves)t.shelves[n]=h.shelves[n].pile.count;for(let n in h.convs)t.convs[n]=[h.convs[n].in.count,h.convs[n].out.count+(h.convs[n].busy?1:0)];h.coop&&(t.nest=h.coop.nest.count),h.apiary&&(t.hive=h.apiary.pile.count);for(let n in h.prods)t.prods[n]=h.prods[n].pile.count;return h.cash&&(t.pile=Math.round(h.cash.amount+(h.dog?h.dog.carry:0))),h.player&&(t.stack=h.player.stack.types()),h.F.world=t,h.F.t=e.t=Date.now(),JSON.parse(JSON.stringify(e))}save(){try{localStorage.setItem(va,JSON.stringify(this.serialize()))}catch{}}restoreWorld(){let e=h.F.world;if(e){for(let t in e.shelves){let n=h.shelves[t];if(n)for(let s=0;s<Math.min(e.shelves[t],n.pile.cap);s++)n.pile.add(t,un(t),null)}for(let t in e.convs){let n=h.convs[t];if(n){for(let s=0;s<Math.min(e.convs[t][0],n.in.cap);s++)n.in.add(n.def.inType,un(n.def.inType),null);for(let s=0;s<Math.min(e.convs[t][1],n.out.cap);s++)n.out.add(n.def.outType,un(n.def.outType),null)}}if(h.coop)for(let t=0;t<Math.min(e.nest||0,12);t++)h.coop.nest.add("egg",un("egg"),null);if(h.apiary)for(let t=0;t<Math.min(e.hive||0,h.apiary.pile.cap);t++)h.apiary.pile.add("honey",un("honey"),null);for(let t in e.prods||{}){let n=h.prods[t];if(n)for(let s=0;s<Math.min(e.prods[t],n.pile.cap);s++)n.pile.add(n.def.item,un(n.def.item),null)}e.pile>0&&h.cash.add(e.pile,new C(en.x,2,en.z));for(let t of e.stack||[])nt[t]&&h.player.stack.add(t,un(t),null)}}offlineEarnings(){let e=(Date.now()-(h.F.t||Date.now()))/1e3;return Hu($e.id,e)}reset(){this.resetting=!0;try{localStorage.setItem(va,JSON.stringify(_i()))}catch{}location.reload()}};var Ji=i=>document.getElementById(i),Ca=Math.PI,to=7.5,St=1.2,Tn={hollow:{x:-6,z:17,top:9425258,side:8022602,crops:[[6142807,15761196],[5221962,14828860]]},bay:{x:7,z:6,top:11065738,side:14271626,crops:[[4168264,15222106],[5221962,4164156]]},ridge:{x:-6,z:-6,top:15660024,side:9081504,crops:[[7314026,13214314],[3108677,4874168]]},grove:{x:7,z:-18,top:13154398,side:9071173,crops:[[6195770,8077199],[5212730,16171309]]}},dn={x:-11,z:5.5},Jh=class{constructor(e){this.renderer=e,this.open=!1,this.sel=null,this.t=0;let t=this.scene=new ki;t.background=new ge(11133175),t.fog=new As(11133175,120,260),this.camera=new Ft(36,1,1,500),t.add(new Ui(16777215,9417924,1.25));let n=new Ni(16773590,2.5);n.position.set(22,45,28),n.castShadow=!0,n.shadow.mapSize.set(1024,1024),Object.assign(n.shadow.camera,{left:-34,right:34,top:34,bottom:-34,near:1,far:120}),n.shadow.bias=-5e-4,t.add(n),this.build(),this.bindUI(),this.resize(window.innerWidth,window.innerHeight)}build(){let e=this.scene,t=Zr(140,.05,1,48);e.add(t);let n=new $;for(let c of Xt)n.cyl(to+2.6,to+2.6,.04,9,9427176,Tn[c].x,.06,Tn[c].z);n.cyl(6,6,.04,9,9427176,dn.x,.06,dn.z),e.add(ie(n.build(),!1,!0));let s=new $;this.spin=[],this.bob=[];for(let c of Xt){let l=Tn[c];s.cyl(to,to+.9,St,7,l.side,l.x,St/2,l.z,0,.3,0),s.cyl(to+.05,to+.05,.12,7,l.top,l.x,St,l.z,0,.3,0),l.crops.forEach(([u,f],d)=>{let p=l.x+(d?1.6:-1.6),g=l.z+2.6;s.box(2.4,.08,1.9,10119749,p,St+.08,g);for(let b=0;b<3;b++)for(let x=0;x<4;x++){let m=p-.85+x*.57,y=g-.6+b*.6;s.ball(.2,0,u,m,St+.24,y,1,.8,1),s.ball(.09,0,f,m+.08,St+.36,y+.05)}}),this.landmarks(c,s,l)}s.cyl(4.2,4.8,St,7,9077880,dn.x,St/2,dn.z),s.cyl(4.25,4.25,.12,7,14274488,dn.x,St,dn.z);let r=[14828860,5214168,16164145,5814599,10193876];for(let c=0;c<6;c++){let l=c/6*Ca*2+.4,u=dn.x+Math.cos(l)*2.6,f=dn.z+Math.sin(l)*2.6;s.box(1.1,.9,1,Fe([16774108,15918276,15324852]),u,St+.5,f,0,-l,0),s.cone(.95,.75,4,r[c%r.length],u,St+1.32,f,0,-l+Ca/4,0)}s.box(.9,2.6,.9,15918276,dn.x,St+1.3,dn.z),s.cone(.85,1.1,4,11096891,dn.x,St+3.15,dn.z,0,Ca/4,0),s.cyl(.32,.32,.05,12,16777215,dn.x,St+2.1,dn.z+.47,Ca/2,0,0);let o=[Tn.hollow,Tn.bay,Tn.ridge,Tn.grove];for(let c=0;c<o.length-1;c++)this.road(s,o[c],o[c+1]);this.road(s,dn,{x:(Tn.bay.x+Tn.ridge.x)/2,z:(Tn.bay.z+Tn.ridge.z)/2},!0);let a=ie(s.build(),!0,!0);e.add(a),this.clouds={};for(let c of Xt){let l=Tn[c],u=new He,f=new $;for(let p=0;p<9;p++){let g=p/9*Ca*2,b=p%2?4.2:2.4;f.ball(A(1.8,2.6),1,p%3?16777215:15857146,Math.cos(g)*b,A(-.3,.6),Math.sin(g)*b,1.3,.8,1.2)}f.ball(3,1,16777215,0,.8,0,1.3,.85,1.3);let d=ie(f.build(),!0,!1);u.add(d),u.position.set(l.x,St+2.6,l.z),e.add(u),this.clouds[c]={g:u,k:1,ph:A(0,6)}}}road(e,t,n,s=!1){let r=Math.hypot(n.x-t.x,n.z-t.z),o=Math.atan2(n.z-t.z,n.x-t.x),a=(t.x+n.x)/2,c=(t.z+n.z)/2;e.box(r,.1,1,15389344,a,St+.1,c,0,-o,0);let l=s?.55:.5,u=t.x+(n.x-t.x)*l,f=t.z+(n.z-t.z)*l;e.box(3.2,.14,1.2,12091466,u,St+.08,f,0,-o,0);for(let d of[-.6,.6]){let p=-Math.sin(o)*d,g=Math.cos(o)*d;e.box(3.2,.08,.08,9132604,u+p,St+.45,f+g,0,-o,0);for(let b of[-1.4,0,1.4])e.box(.1,1.5,.1,9132604,u+p+Math.cos(o)*b,St-.35,f+g+Math.sin(o)*b)}}landmarks(e,t,n){let s=(r,o,a,c,l=0)=>{let u=ie(r,!0,!0);return u.position.set(n.x+o,St+.06,n.z+a),u.scale.setScalar(c),u.rotation.y=l,this.scene.add(u),u};if(e==="hollow"){s(th(),-3,-2.2,.48,.2);let r=s(Vr(),3.4,-2.6,.42,-.3),o=ie(Hr());o.position.set(0,4.7,1.4),r.add(o),this.spin.push(o);for(let[a,c,l]of[[-5.5,1.5,.55],[5.6,1.6,.5],[.4,-5.2,.6],[-1,5.9,.45]])Gr(t,n.x+a,n.z+c,l);t.box(.2,.01,.2,16777215,n.x,St,n.z)}else if(e==="bay"){let r=ca("coast");s(r.body,-3.2,-2.4,.45,.2),s(fs("lighthouse"),4.3,-3.2,.42);for(let[c,l,u]of[[5.8,1.4,.45],[-5.6,1.8,.4],[2.2,-5.2,.42]])la(t,n.x+c,n.z+l,u);t.cyl(3.4,3.6,.1,7,15785120,n.x+4.4,St+.04,n.z+1.8,0,.3,0),t.box(4.4,.12,.8,13210202,n.x+9,St-.1,n.z+3.4);for(let c=0;c<4;c++)t.cyl(.08,.08,1.4,5,7029286,n.x+7.4+c*1.1,.5,n.z+3.4+(c%2?.3:-.3));let o=ie(us(15222106,!0),!0,!1),a=ie(qr());a.position.set(0,.5,0),o.add(a),o.scale.setScalar(.5),o.position.set(n.x+10.5,.05,n.z+5.6),o.rotation.y=.4,this.scene.add(o),this.bob.push({m:o,y:.05,ph:0})}else if(e==="ridge"){qs(t,n.x-3,n.z-4,.42),qs(t,n.x+2.2,n.z-5,.34);for(let[r,o,a]of[[-5.6,.8,.45],[5.6,.2,.5],[4.8,-2.6,.4],[-.5,5.8,.38],[6,3.4,.36]])ha(t,n.x+r,n.z+o,a);s(fs("cabin"),3,-.6,.36,-.4);for(let[r,o]of[[-4.4,4.6],[-3.6,5.4],[-4.9,5.6]]){let a=s(Wr(),r,o,.55,A(0,6));this.bob.push({m:a,y:a.position.y,ph:A(0,6),hop:!0})}for(let r=0;r<8;r++)fa(t,n.x+A(-6,6),n.z+A(-6,6),.5)}else if(e==="grove"){for(let[r,o,a]of[[-5.2,-1,.55],[5.5,1.5,.5],[-1.5,-5.4,.6],[2.6,-5.2,.5],[-5.6,3.4,.45],[6,-2.4,.5]])ua(t,n.x+r,n.z+o,a);s(fs("gazebo"),.6,-1.6,.4);for(let r=0;r<6;r++)Xr(t,n.x+A(-5,5),n.z+A(-5,5),.5);s(ca("autumn").body,-3.8,-3.2,.4,.3)}}resize(e,t){let n=this.camera;n.aspect=e/t;let s=e/t>1.2;this.wide=s,s?n.setViewOffset(e,t,e*.2,0,e,t):n.setViewOffset(e,t,0,t*.13,e,t),n.updateProjectionMatrix();let r=Math.tan(zi.degToRad(n.fov/2)),o=s?n.aspect*.58:n.aspect;this.dist=Ye(Math.max(18.5/(r*o),(s?26:34)/r),46,170)}show(){if(!this.open){Kr(),this.open=!0,document.body.classList.add("mapOn"),Ji("mapUI").hidden=!1,h.ui.closeModal(),h.ui.endJoy();for(let e of Xt)this.clouds[e].k=on(e)?0:1;this.renderPins(),this.select(this.sel&&kt[this.sel]?this.sel:h.S.farm),this.refreshT=1}}close(e=!1){this.open&&(this.open=!1,document.body.classList.remove("mapOn"),Ji("mapUI").hidden=!0,e||h.audio.click())}bindUI(){Ji("mapClose").addEventListener("click",()=>this.close()),Ji("mapPins").addEventListener("click",e=>{let t=e.target.closest(".pin");t&&(h.audio.click(),t.dataset.id==="town"?(this.close(!0),h.ui.openBook("orders")):this.select(t.dataset.id))}),Ji("mapCard").addEventListener("click",e=>{let t=e.target.closest("button");if(!t||!this.sel)return;let n=this.sel,s=t.dataset.act;s==="travel"?h.travel(n):s==="buy"?this.buy(n,t):s==="collect"?this.collect(n):s==="stay"&&this.close()})}buy(e,t){let n=kt[e];if(Js()<n.starsReq||h.S.cash<n.cost){t.classList.remove("shake"),t.offsetWidth,t.classList.add("shake");return}h.S.cash-=n.cost;let s=Ma(e);s.owned=!0,s.t=Date.now(),si(),h.audio.fanfare(),h.ui.toast(`${n.name} is yours! Welcome to the family farm network.`,"good"),h.game.save(),this.renderPins(),this.select(e)}collect(e){let t=h.S.farms[e];Ks(e);let n=Math.round(t.bank||0);n<=0||(t.bank=0,h.game.earn(n,null),h.audio.coin(),h.ui.toast(`Collected ${Je(n)} from ${kt[e].name}`,"good"),h.game.save(),this.renderPins(),this.select(e))}starsHTML(e){let t=Zs(e);return[0,1,2].map(n=>`<i class="${n<t?"on":""}"></i>`).join("")}renderPins(){let e=h.S.farm,t=Xt.map(s=>{let r=kt[s],o=on(s),a=h.S.farms[s],c;return s===e?c="You are here":o?c=a.bank>=1?`<img src="${h.iconURL.bill}" alt="">${Je(a.bank)}`:"Travel":c=`<em>\u2605 ${r.starsReq}</em> \xB7 <img src="${h.iconURL.bill}" alt="">${Je(r.cost)}`,`<button class="pin ${s===e?"here":o?"owned":"locked"}${s===this.sel?" sel":""}" data-id="${s}" style="--c:${r.color}">
        <img class="pic" src="${h.iconURL[r.start.shelf]}" alt=""><span class="pt"><b>${r.name}</b><span class="pst">${o?this.starsHTML(s):'<span class="lock"></span>'}</span><span class="pinfo">${c}</span></span></button>`}),n=(h.S.requests||[]).length;t.push(`<button class="pin town" data-id="town"><img class="pic" src="${h.iconURL.scroll}" alt=""><span class="pt"><b>Market town</b><span class="pinfo">${n} valley orders</span></span></button>`),Ji("mapPins").innerHTML=t.join(""),this.pins=[...Ji("mapPins").children],Ji("mapStars").innerHTML=`<i class="on"></i>${Js()} / ${Xt.length*3}`}select(e){if(this.sel=e,this.pins)for(let u of this.pins)u.classList.toggle("sel",u.dataset.id===e);let t=kt[e],n=on(e),s=e===h.S.farm,r=h.S.farms[e],o=t.unlocks.filter(u=>u.kind==="shelf").map(u=>u.type),c=[t.start.shelf,...o].filter((u,f,d)=>d.indexOf(u)===f&&nt[u]).map(u=>`<img src="${h.iconURL[u]}" alt="${nt[u].name}" title="${nt[u].name}">`).join(""),l="";if(n){let u=Ih(e),f=["Every stall open","Every helper hired","Everything built"];l+=`<div class="starList">${u.map((p,g)=>`<span class="${p?"ok":""}"><i class="${p?"on":""}"></i>${f[g]}</span>`).join("")}</div>`,l+=`<div class="mbar"><b style="width:${Math.round(Sa(e)*100)}%"></b></div>`;let d=Jr(e)*3600;if(s)l+=`<p class="hint">${d>0?`While you are away, this farm's helpers save about <b>${Je(d)}</b> an hour for you.`:"Hire helpers here and they will keep earning while you visit other farms."}</p>`,l+='<div class="mActs"><button class="buy" data-act="stay">Back to the farm</button></div>';else{let p=Math.round(r.bank||0),g=Math.round(Jr(e)*Ta());l+=`<p class="hint">${d>0?`Saving about <b>${Je(d)}</b> an hour, up to ${Je(g)}. Right now: <b>${Je(p)}</b>.`:"No helpers here yet, so nothing is saved while you are away."}</p>`;let b=_t("courier")>0&&p>0;l+=`<div class="mActs"><button class="buy" data-act="travel">Travel here</button>${b?`<button class="buy alt" data-act="collect"><img src="${h.iconURL.bill}" alt="">${Je(p)}</button>`:""}</div>`}}else{let u=Js(),f=u>=t.starsReq,d=h.S.cash>=t.cost;l+=`<p class="hint">${t.tagline}. New goods to grow, cook and sell:</p><div class="goods">${c}</div>
        <div class="reqs"><span class="${f?"ok":""}"><i class="on"></i>${t.starsReq} farm stars <em>(you have ${u})</em></span>
        <span class="${d?"ok":""}"><img src="${h.iconURL.bill}" alt="">${Je(t.cost)}</span></div>
        <div class="mActs"><button class="buy${f&&d?"":" no"}" data-act="buy">Buy this farm</button></div>`}Ji("mapCard").innerHTML=`<div class="mHead" style="--c:${t.color}"><img src="${h.iconURL[t.start.shelf]}" alt=""><div><b>${t.name}</b><span>${s?"You are here":n?t.tagline:"Not yours yet"}</span></div></div>${l}`,this.focus=Tn[e]}update(e){this.t+=e,$t.uTime.value=h.time;let t=this.camera,n=this.focus||{x:0,z:0};this.cx=this.cx===void 0?n.x*.1:this.cx+(n.x*.1-this.cx)*(1-Math.exp(-e*2)),this.cz=this.cz===void 0?n.z*.15:this.cz+(n.z*.15-this.cz)*(1-Math.exp(-e*2));let s=Math.sin(this.t*.12)*.08,r=zi.degToRad(56),o=this.dist;t.position.set(this.cx+Math.sin(s)*Math.cos(r)*o,Math.sin(r)*o,this.cz+2+Math.cos(s)*Math.cos(r)*o),t.lookAt(this.cx,0,this.cz+2);for(let u of this.spin)u.rotation.z+=e*1.2;for(let u of this.bob)u.hop?u.m.position.y=u.y+Math.max(0,Math.sin(this.t*3+u.ph))*.15:(u.m.position.y=u.y+Math.sin(this.t*1.4+u.ph)*.06,u.m.rotation.z=Math.sin(this.t*1.1)*.05);for(let u of Xt){let f=this.clouds[u],d=on(u)?0:1;f.k+=(d-f.k)*(1-Math.exp(-e*1.5)),f.g.visible=f.k>.02,f.g.scale.setScalar(.4+f.k*.6),f.g.position.y=St+2.6+Math.sin(this.t*.5+f.ph)*.3+(1-f.k)*6,f.g.rotation.y+=e*.03}let a=window.innerWidth,c=window.innerHeight,l=new C;if(this.pins)for(let u of this.pins){let f=u.dataset.id==="town"?dn:Tn[u.dataset.id];l.set(f.x,St+(u.dataset.id==="town"?4.2:3.4),f.z).project(t),u.style.transform=`translate(${(l.x*.5+.5)*a|0}px, ${(-l.y*.5+.5)*c|0}px) translate(-50%, -100%)`}this.refreshT-=e,this.refreshT<=0&&(this.refreshT=2,Kr(),this.renderPins())}};var At=i=>document.getElementById(i),oi=Math.PI;function _v(){let i=new $;i.cyl(.42,.32,.42,10,13208139,0,.21,0),i.torus(.42,.05,5,14,10906174,0,.42,0,oi/2,0,0),i.torus(.36,.035,5,14,10906174,0,.42,0,0,0,0),i.ball(.15,1,14828860,-.12,.48,.05),i.ball(.14,1,16174405,.14,.47,-.04),i.cone(.08,.3,6,15761196,.02,.52,.12,1.1,0,.4);let e=new $;e.box(.34,.1,.62,5980211,0,.05,.08),e.box(.3,.55,.32,9132604,0,.37,-.05),e.box(.3,.22,.4,9132604,0,.2,.15),e.box(.32,.08,.34,14828860,0,.62,-.05);let t=new $;t.cyl(.32,.24,.42,10,13661007,0,.21,0),t.cyl(.34,.34,.08,10,12148799,0,.42,0),t.cyl(.3,.3,.03,10,8344373,0,.44,0),t.cyl(.025,.025,.4,4,5221962,0,.62,0),t.ball(.13,0,6142807,.12,.8,0,1.4,.5,.9),t.ball(.13,0,7193694,-.12,.74,0,1.4,.5,.9);let n=new $;for(let b=0;b<4;b++)n.cyl(.3,.3,.08,14,b%2?16174405:15317306,.02*b,.04+b*.085,0);n.cyl(.2,.2,.01,14,16770442,.06,.36,0);let s=new $;s.box(.8,.5,.6,13864023,0,.25,0);for(let b of[.12,.38])s.box(.82,.08,.62,10906174,0,b,0);for(let b=0;b<3;b++)s.ball(.12,1,[14828860,16174405,15761196][b],-.22+b*.22,.58,0);let r=new $;r.box(.5,.5,.26,15686508,0,.42,0,0,0,oi/4),r.ball(.255,1,15686508,-.177,.6,0,1,1,.52),r.ball(.255,1,15686508,.177,.6,0,1,1,.52),r.ball(.07,0,16762060,-.2,.72,.12);let o=new $;o.cyl(.24,.24,.2,10,16171309,0,.5,0,oi/2,0,0);for(let b=0;b<5;b++){let x=oi/2+b*2*oi/5;o.cone(.17,.44,4,16765503,Math.cos(x)*.36,.5+Math.sin(x)*.36,0,0,0,x-oi/2)}let a=new $;for(let b=-4;b<=4;b++){let x=b*.33;a.ball(.19*(1-Math.abs(b)/6.5),1,16179834,.12-Math.cos(x)*.36,.5+Math.sin(x)*.4,0)}for(let[b,x,m]of[[.32,.8,.07],[.42,.42,.05],[.22,.2,.04]])a.ball(m,0,16775108,b,x,0);let c=new $;c.box(.62,.72,.03,16181968,0,.5,0);for(let b of[.14,.86])c.cyl(.07,.07,.74,8,14268286,0,b,0,0,0,oi/2);for(let b=0;b<4;b++)c.box(.4-b%2*.1,.035,.035,12099706,-.02,.68-b*.12,.02);c.cyl(.1,.1,.04,10,14828860,.18,.26,.03,oi/2,0,0);let l=new $;l.ball(.3,1,5220584,0,.4,0),l.cone(.29,.46,12,5220584,0,.63,0),l.ball(.07,0,14086399,-.12,.5,.2);let u=new $;u.cyl(.36,.36,.16,14,10134445,0,.5,0,oi/2,0,0);for(let b=0;b<8;b++){let x=b/8*2*oi;u.box(.16,.16,.16,9081757,Math.cos(x)*.4,.5+Math.sin(x)*.4,0,0,0,x)}u.cyl(.12,.12,.18,10,6054763,0,.5,0,oi/2,0,0);let f=new $;f.box(.5,.66,.08,15916978,0,.42,0),f.box(.52,.14,.09,5814599,0,.68,0),f.box(.36,.3,.09,16777215,0,.38,0),f.cyl(.02,.02,.16,4,5221962,0,.36,.06),f.ball(.07,0,6142807,.05,.45,.06,1.4,.6,.6),f.ball(.07,0,7193694,-.05,.42,.06,1.4,.6,.6);for(let[b,x]of[[-.32,.12],[.34,.1],[.28,.2]])f.ball(.06,0,12093002,b,x,.12,1,1.4,1);let d=new $,p=[9425258,8176219,9425258];for(let b=0;b<3;b++)d.box(.34,.03,.8,p[b],-.34+b*.34,.08+b%2*.05,0,0,0,b%2?-.28:.28);d.box(.12,.035,.5,6269139,.02,.15,.05,0,.5,0),d.cyl(.02,.02,.3,4,9071184,.18,.28,-.12),d.ball(.09,1,14828860,.18,.45,-.12);let g=new $;return g.box(.66,.14,.86,4165427,0,.12,0),g.box(.6,.12,.8,16775920,.03,.14,0),g.box(.66,.03,.86,5814599,0,.215,0),g.ball(.11,1,16765503,.05,.26,.05,1,.3,1),{basket:i,boot:e,sprout:t,tag:n,crate:s,heart:r,star:o,moon:a,scroll:c,drop:l,gear:u,seeds:f,map:d,book:g}}function yv(i){let e=$t.uCloud.value;$t.uCloud.value=0,i.setPixelRatio(1),i.setSize(128,128,!1);let t=(p,g,b,x,m)=>{let y=Up(i,g,128,b,x,m);h.icons[p]=y,h.iconURL[p]=y.toDataURL()};for(let p in nt)t(p,Wl(p),-.6,.55,.95);let n=new Ge(Yl(),hn.vc);n.rotation.set(.3,.5,.2),t("bill",n,0,.9,1);let s=ie(ql());s.add(ie(Xl())),t("appletree",s,-.5,.35,.95);for(let p of["lemon","chestnut"]){let g=ie(oh(p));g.add(ie(ah(p))),t(p+"tree",g,-.5,.35,.95)}t("farmhand",Un({hat:"cap",hatColor:5940329,shirt:5940329,pants:7041116,backpack:!0}).group,.5,.25,.95),t("sunhand",Un({hat:"sun",shirt:15222106,pants:7041116,backpack:!0}).group,.5,.25,.95),t("chef",Un({hat:"chef",apron:!0,shirt:16052714,pants:4869737}).group,.5,.25,.95),t("kitchen",ie(Zl()),-.5,.55,.95),t("oven",ie(Jl()),-.5,.45,.95),t("press",ie(zr()),-.5,.4,.95);for(let p of["kettle","stand","smoker","stewpot","loom","vat","gpress","roaster","griddle"])t(p,ie(ch(p)),-.5,.45,.95);for(let p of["pier","sheep","cows","logs","maple"]){let g=ie(hh(p)),b=uh[p];if(b)for(let x=0;x<2;x++){let m=ie(b[0]==="sheep"?Wr():lh());m.position.set(x?.9:-.8,0,x?.5:-.2),m.rotation.y=x?-.6:.7,g.add(m)}if(p==="pier"){let x=ie(us(15222106,!1));x.position.set(6,0,1.8),g.add(x)}t("p_"+p,g,-.5,p==="pier"?.7:.5,.95)}t("truck",ie(eh()),-2.3,.4,1),t("chicken",ie(oa()),.7,.3,.95),t("register",ie($l()),-.4,.45,.95),t("flowers",ie(rh()),-.4,.6,.95),t("fountain",ie(ih()),-.4,.6,.95),t("pond",ie(sh()),-.4,.8,.95);let r=ie(Vr()),o=ie(Hr());o.position.set(0,4.7,1.4),r.add(o),t("windmill",r,-.4,.3,.95);let a=new Tt({color:16771496});for(let p of["umbrellas","lighthouse","snowman","rink","cabin","scarecrow","lanterns","gazebo"]){let g=ie(fs(p));p==="lanterns"&&g.add(new Ge(fh(),a)),p==="cabin"&&g.add(new Ge(dh(),a)),t(p,g,-.4,p==="rink"?.8:.45,.95)}let c=ie(us()),l=ie(qr());l.position.set(0,.5,0),c.add(l),t("boat",c,-.9,.35,.95);let u=ie(Ql());u.rotation.x=.9,t("clover",u,0,.2,1),t("dog",Kl().group,.7,.3,.95);let f=new He;for(let[p,g]of[[-.55,0],[.55,.15]]){let b=ie(jl());b.position.set(p,0,g),f.add(b)}t("hive",f,-.4,.4,.95);let d=_v();t("basket",ie(d.basket.build()),-.5,.6,.95),t("boot",ie(d.boot.build()),-1.2,.35,.95),t("sprout",ie(d.sprout.build()),-.5,.4,.95),t("tag",ie(d.tag.build()),-.5,.6,.95),t("crate",ie(d.crate.build()),-.5,.6,.95),t("hat",Un({hat:"cap",hatColor:15320170,shirt:15320170,pants:7041116}).group,.4,.2,.95),t("gear",ie(d.gear.build()),-.3,.15,.95),t("heart",ie(d.heart.build()),-.3,.15,.95),t("goldstar",ie(d.star.build()),-.3,.15,.95),t("moon",ie(d.moon.build()),-.2,.1,.95),t("scroll",ie(d.scroll.build()),-.3,.15,.95),t("drop",ie(d.drop.build()),-.3,.25,.95),t("seeds",ie(d.seeds.build()),-.35,.2,.95),t("map",ie(d.map.build()),-.3,.75,.95),t("book",ie(d.book.build()),-.5,.7,.95),h.iconURL.up_cap=h.iconURL.basket,i.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),$t.uCloud.value=e}function vm(){let i=window.innerWidth,e=window.innerHeight;h.renderer.setSize(i,e,!1),h.camera.aspect=i/e,h.camera.updateProjectionMatrix(),h.map&&h.map.resize(i,e)}function vv(){try{let i=document.createElement("canvas");return!!(i.getContext("webgl2")||i.getContext("webgl"))}catch{return!1}}var Mv=new Set([hn.vc,hn.scene,hn.tree]);function Sv(i){let e=new Set;i.traverse(t=>{if(t.geometry&&t.geometry.dispose(),t.material)for(let n of Array.isArray(t.material)?t.material:[t.material])Mv.has(n)||e.add(n);t.isInstancedMesh&&t.dispose()});for(let t of e)t.map&&t.map.dispose(),t.dispose()}function wv(){Object.assign(h,{colliders:[],fields:{},shelves:{},convs:{},pads:{},helpers:[],customers:[],decor:{},prods:{},wild:{},coop:null,apiary:null,truck:null,dog:null,cashier:null,popping:[],cash:null,player:null,clovers:null,rainbowK:0,rainbowLeft:0,seasonSky:null})}function Mm(i){h.scene&&Sv(h.scene),wv(),Yp(i),h.S.farm=i,h.F=Ma(i),rm(),om(),h.fx=new Ah(h.scene),h.game=new Zh,am(h.scene),cm(h.scene),jp(h.scene,(e,t)=>Ys(e,t,.25),Fn.filter(e=>e.pad).map(e=>[e.pad[0],e.pad[1],1.35]),$e.biome),em(h.scene),Qp(h.scene),h.game.build(),bh(0,$e.biome,ii().i,!0),vm()}function Tv(i){if(h.travelling||!on(i))return;h.travelling=!0,h.game.save();let e=At("fade");At("fadeText").textContent=`Off to ${kt[i].name}\u2026`,At("fadeIcon").src=h.iconURL[kt[i].start.shelf]||"",e.hidden=!1,e.classList.remove("out"),e.offsetWidth,e.classList.add("on"),h.audio.travel(),setTimeout(()=>{Ks(i);let t=h.S.farm;h.ui.clearWorldLabels(),h.map&&h.map.close(!0),h.started=!1,Ks(t),Mm(i),h.started=!0;let n=Math.round(h.F.bank||0);h.F.bank=0,h.F.t=Date.now(),h.game.save(),h.ui.arrive($e.name,$e.tagline),e.classList.remove("on"),e.classList.add("out"),setTimeout(()=>{e.hidden=!0,h.travelling=!1},600),n>0&&setTimeout(()=>{h.cash.add(n,new C(0,2.4,-1.7)),h.ui.toast(`${$e.name} saved ${Je(n)} for you \xB7 pick it up at the register`,"good")},900)},520)}async function ym(i){if(!vv()){At("loading").textContent="Clover Hollow needs 3D graphics (WebGL), which this browser has turned off. Try another browser, or switch on hardware acceleration.";return}try{let e=At("c");h.renderer=sm(e),h.camera=new Ft(42,1,.5,220);try{await Promise.race([Promise.all([document.fonts.load("600 24px Fredoka"),document.fonts.load("700 24px Fredoka")]),new Promise(s=>setTimeout(s,1800))])}catch{}h.S=Vu(i&&i.save),h.audio=new Ch,h.audio.sfxOn=h.S.settings.sfx,h.audio.musicOn=h.S.settings.music,yv(h.renderer),At("cashIcon").src=h.iconURL.bill,At("btnUpIcon").src=h.iconURL.basket,At("luckIcon").src=h.iconURL.clover,At("mapIcon").src=h.iconURL.map,At("bookIcon").src=h.iconURL.seeds,Yi(hn.vc),Yi(hn.scene,{season:!0}),Yi(hn.tree,{season:!0,sway:!0}),h.ui=new Dh,h.dayT=.08,si(),Mm(h.S.farm),h.map=new Jh(h.renderer),h.travel=Tv,window.addEventListener("resize",vm),Av(),window.claude&&window.claude.hot&&window.claude.hot.snapshot&&window.claude.hot.snapshot(()=>({save:h.game.serialize()})),Ev();let t=performance.now(),n=s=>{let r=Math.min(.05,Math.max(0,(s-t)/1e3));t=s,h.time+=r,h.dt=r,h.map.open?(h.map.update(r),h.audio.ctx&&h.audio.update(),h.renderer.render(h.map.scene,h.map.camera)):(h.game.update(r),h.audio.ctx&&h.audio.update(),h.ui.update(r),h.renderer.render(h.scene,h.camera)),requestAnimationFrame(n)};requestAnimationFrame(n),h.ready=!0,window.__farm=h,window.__net=Object.assign({FARM_DEFS:kt},Qr)}catch(e){console.error(e),At("loading").textContent="Sorry, the farm could not start on this device. Reloading the page may help."}}function Ev(){let i=!1,e=()=>{if(i)return;i=!0,h.game.save();let n=h.audio.ctx;n&&n.state==="running"&&n.suspend().catch(()=>{})},t=()=>{if(!i||(i=!1,!h.started))return;h.audio.ctx&&h.audio.ctx.resume().catch(()=>{});let n=h.game.offlineEarnings();n>0&&(h.game.earn(n,h.player.pos.clone().setY(2.4),"big"),h.ui.toast(`Your helpers earned ${Je(n)} while you were away`,"good")),h.game.save()};document.addEventListener("visibilitychange",()=>document.hidden?e():t()),window.addEventListener("pagehide",()=>h.game.save()),window.cloverApp={pause:e,resume:t,back(){return h.ui.modalOpen?(h.ui.closeModal(),!0):h.map&&h.map.open?(h.map.close(),!0):!1}}}function Av(){let i=h.S,e=i.seen?h.game.offlineEarnings():0;Kr(),i.seen&&(At("tagline").textContent=i.farm==="hollow"?"Welcome back to your valley":`Welcome back to ${$e.name}`,At("btnPlay").textContent=e>0?"Collect and play":"Back to the farm"),e>0&&(At("away").innerHTML=`Your helpers kept busy while you were away.<b><img src="${h.iconURL.bill}" alt="">${Je(e)}</b>`,At("away").hidden=!1),At("loading").hidden=!0,At("btnPlay").hidden=!1,At("btnPlay").addEventListener("click",()=>{if(h.audio.init(),h.audio.setMusic(i.settings.music),h.audio.setSfx(i.settings.sfx),h.audio.click(),At("title").classList.add("gone"),setTimeout(()=>At("title").hidden=!0,600),h.started=!0,document.body.classList.remove("intro"),h.ui.refreshHud(),i.farm==="hollow"&&h.F.quest.i===0&&(i.stats.harvested||0)===0){At("hint").hidden=!1,matchMedia("(pointer: fine)").matches&&(At("hint").querySelector("span").textContent="Drag or use WASD / arrow keys to walk");let n=h.player.pos.clone(),s=setInterval(()=>{h.player.pos.distanceTo(n)>2.5&&(At("hint").classList.add("off"),clearInterval(s),setTimeout(()=>At("hint").hidden=!0,600))},200)}if(i.seen=!0,e>0&&setTimeout(()=>h.game.earn(e,h.player.pos.clone().setY(2.4),"big"),400),i.migrated)delete i.migrated,setTimeout(()=>h.ui.openWelcome2(),900);else if(i.level>=3){let t=Zu();t&&setTimeout(()=>h.ui.openDaily(t),900)}h.game.save()})}var Ia=window.claude&&window.claude.hot;Ia&&Ia.ready?Ia.ready(ym):ym(Ia&&Ia.data||{});})();
