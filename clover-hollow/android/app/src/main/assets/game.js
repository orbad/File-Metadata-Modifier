(()=>{var rf=0,mh=1,of=2;var xh=1,Pa=2,Xn=3,li=0,tn=1,en=2,qn=0,Hi=1,ts=2,gh=3,_h=4,af=5,Ai=100,cf=101,lf=102,hf=103,uf=104,ff=200,df=201,pf=202,mf=203,Qo=204,ta=205,xf=206,gf=207,_f=208,yf=209,vf=210,bf=211,Mf=212,Sf=213,wf=214,La=0,Da=1,Ua=2,Wi=3,Na=4,Fa=5,Oa=6,ka=7,Ba=0,Tf=1,Ef=2,fi=0,Af=1,Cf=2,Rf=3,If=4,Pf=5,Lf=6,Df=7;var yh=300,es=301,ns=302,za=303,Va=304,io=306,Ns=1e3,kn=1001,ea=1002,on=1003,Uf=1004;var so=1005;var je=1006,Ga=1007;var Pi=1008;var Ln=1009,vh=1010,bh=1011,$s=1012,Ha=1013,Li=1014,Dn=1015,is=1016,Wa=1017,Xa=1018,Js=1020,Mh=35902,Sh=35899,wh=1021,Th=1022,an=1023,Fs=1026,Ks=1027,qa=1028,Ya=1029,Za=1030,$a=1031;var Ja=1033,ro=33776,oo=33777,ao=33778,co=33779,Ka=35840,ja=35841,Qa=35842,tc=35843,ec=36196,nc=37492,ic=37496,sc=37808,rc=37809,oc=37810,ac=37811,cc=37812,lc=37813,hc=37814,uc=37815,fc=37816,dc=37817,pc=37818,mc=37819,xc=37820,gc=37821,_c=36492,yc=36494,vc=36495,bc=36283,Mc=36284,Sc=36285,wc=36286;var Mr=2300,na=2301,jo=2302,rh=2400,oh=2401,ah=2402;var Nf=3200,Ff=3201;var Eh=0,Of=1,di="",Be="srgb",Xi="srgb-linear",Sr="linear",oe="srgb";var Gi=7680;var ch=519,kf=512,Bf=513,zf=514,Ah=515,Vf=516,Gf=517,Hf=518,Wf=519,ia=35044,Ch=35048;var Rh="300 es",In=2e3,wr=2001;function Ih(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xf(){let i=Tr("canvas");return i.style.display="block",i}var Tu={},Os=null;function Er(...i){let t="THREE."+i.shift();Os?Os("log",t,...i):console.log(t,...i)}function Dt(...i){let t="THREE."+i.shift();Os?Os("warn",t,...i):console.warn(t,...i)}function Wt(...i){let t="THREE."+i.shift();Os?Os("error",t,...i):console.error(t,...i)}function ks(...i){let t=i.join(" ");t in Tu||(Tu[t]=!0,Dt(...i))}function qf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Eu=1234567,_r=Math.PI/180,Bs=180/Math.PI;function Bn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]).toLowerCase()}function Xt(i,t,e){return Math.max(t,Math.min(e,i))}function Ph(i,t){return(i%t+t)%t}function Rp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ip(i,t,e){return i!==t?(e-i)/(t-i):0}function yr(i,t,e){return(1-e)*i+e*t}function Pp(i,t,e,n){return yr(i,t,1-Math.exp(-e*n))}function Lp(i,t=1){return t-Math.abs(Ph(i,t*2)-t)}function Dp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Up(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Np(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Fp(i,t){return i+Math.random()*(t-i)}function Op(i){return i*(.5-Math.random())}function kp(i){i!==void 0&&(Eu=i);let t=Eu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Bp(i){return i*_r}function zp(i){return i*Bs}function Vp(i){return(i&i-1)===0&&i!==0}function Gp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Hp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),p=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*p,a*l);break;case"YXY":i.set(c*p,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*p,a*h,a*l);break;default:Dt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Rn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function re(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var js={DEG2RAD:_r,RAD2DEG:Bs,generateUUID:Bn,clamp:Xt,euclideanModulo:Ph,mapLinear:Rp,inverseLerp:Ip,lerp:yr,damp:Pp,pingpong:Lp,smoothstep:Dp,smootherstep:Up,randInt:Np,randFloat:Fp,randFloatSpread:Op,seededRandom:kp,degToRad:Bp,radToDeg:zp,isPowerOfTwo:Vp,ceilPowerOfTwo:Gp,floorPowerOfTwo:Hp,setQuaternionFromProperEuler:Wp,normalize:re,denormalize:Rn},ct=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},De=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a<=0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a>=1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==f||l!==p||h!==g){let x=c*f+l*p+h*g+u*_;x<0&&(f=-f,p=-p,g=-g,_=-_,x=-x);let m=1-a;if(x<.9995){let b=Math.acos(x),y=Math.sin(b);m=Math.sin(m*b)/y,a=Math.sin(a*b)/y,c=c*m+f*a,l=l*m+p*a,h=h*m+g*a,u=u*m+_*a}else{c=c*m+f*a,l=l*m+p*a,h=h*m+g*a,u=u*m+_*a;let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*p-l*f,t[e+1]=c*g+h*f+l*u-a*p,t[e+2]=l*g+h*p+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"YZX":this._x=f*h*u+l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u-f*p*g;break;case"XZY":this._x=f*h*u-l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u+f*p*g;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e<=0)return this;if(e>=1)return this.copy(t);let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Au.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Au.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ll.copy(this).projectOnVector(t),this.sub(Ll)}reflect(t){return this.sub(Ll.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ll=new C,Au=new De,Vt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],_=s[0],x=s[3],m=s[6],b=s[1],y=s[4],S=s[7],R=s[2],E=s[5],L=s[8];return r[0]=o*_+a*b+c*R,r[3]=o*x+a*y+c*E,r[6]=o*m+a*S+c*L,r[1]=l*_+h*b+u*R,r[4]=l*x+h*y+u*E,r[7]=l*m+h*S+u*L,r[2]=f*_+p*b+g*R,r[5]=f*x+p*y+g*E,r[8]=f*m+p*S+g*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,p=l*r-o*c,g=e*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Dl.makeScale(t,e)),this}rotate(t){return this.premultiply(Dl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Dl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Dl=new Vt,Cu=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ru=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xp(){let i={enabled:!0,workingColorSpace:Xi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===oe&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===oe&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===di?Sr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ks("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ks("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xi]:{primaries:t,whitePoint:n,transfer:Sr,toXYZ:Cu,fromXYZ:Ru,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:n,transfer:oe,toXYZ:Cu,fromXYZ:Ru,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),i}var ie=Xp();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xs,sa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{xs===void 0&&(xs=Tr("canvas")),xs.width=t.width,xs.height=t.height;let s=xs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=xs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Tr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ci(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ci(e[n]/255)*255):e[n]=ci(e[n]);return{data:e,width:t.width,height:t.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qp=0,zs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Bn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ul(s[o].image)):r.push(Ul(s[o]))}else r=Ul(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ul(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}var Yp=0,Nl=new C,Qe=class i extends hi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=kn,s=kn,r=je,o=Pi,a=an,c=Ln,l=i.DEFAULT_ANISOTROPY,h=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Bn(),this.name="",this.source=new zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Nl).x}get height(){return this.source.getSize(Nl).y}get depth(){return this.source.getSize(Nl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Dt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ns:t.x=t.x-Math.floor(t.x);break;case kn:t.x=t.x<0?0:1;break;case ea:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ns:t.y=t.y-Math.floor(t.y);break;case kn:t.y=t.y<0?0:1;break;case ea:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=yh;Qe.DEFAULT_ANISOTROPY=1;var Te=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],g=c[9],_=c[2],x=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+x)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,S=(p+1)/2,R=(m+1)/2,E=(h+f)/4,L=(u+_)/4,F=(g+x)/4;return y>S&&y>R?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=L/n):S>R?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=E/s,r=F/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=L/r,s=F/r),this.set(n,s,r,e),this}let b=Math.sqrt((x-g)*(x-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(x-g)/b,this.y=(u-_)/b,this.z=(f-h)/b,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ra=class extends hi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Qe(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new zs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends ra{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ar=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var oa=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vn=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,En):En.fromBufferAttribute(r,o),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),To.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),To.copy(n.boundingBox)),To.applyMatrix4(t.matrixWorld),this.union(To)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ar),Eo.subVectors(this.max,ar),gs.subVectors(t.a,ar),_s.subVectors(t.b,ar),ys.subVectors(t.c,ar),bi.subVectors(_s,gs),Mi.subVectors(ys,_s),ki.subVectors(gs,ys);let e=[0,-bi.z,bi.y,0,-Mi.z,Mi.y,0,-ki.z,ki.y,bi.z,0,-bi.x,Mi.z,0,-Mi.x,ki.z,0,-ki.x,-bi.y,bi.x,0,-Mi.y,Mi.x,0,-ki.y,ki.x,0];return!Fl(e,gs,_s,ys,Eo)||(e=[1,0,0,0,1,0,0,0,1],!Fl(e,gs,_s,ys,Eo))?!1:(Ao.crossVectors(bi,Mi),e=[Ao.x,Ao.y,Ao.z],Fl(e,gs,_s,ys,Eo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ni=[new C,new C,new C,new C,new C,new C,new C,new C],En=new C,To=new vn,gs=new C,_s=new C,ys=new C,bi=new C,Mi=new C,ki=new C,ar=new C,Eo=new C,Ao=new C,Bi=new C;function Fl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Bi.fromArray(i,r);let a=s.x*Math.abs(Bi.x)+s.y*Math.abs(Bi.y)+s.z*Math.abs(Bi.z),c=t.dot(Bi),l=e.dot(Bi),h=n.dot(Bi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Zp=new vn,cr=new C,Ol=new C,Pn=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Zp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cr.subVectors(t,this.center);let e=cr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(cr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ol.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cr.copy(t.center).add(Ol)),this.expandByPoint(cr.copy(t.center).sub(Ol))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ii=new C,kl=new C,Co=new C,Si=new C,Bl=new C,Ro=new C,zl=new C,Cr=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){kl.copy(t).add(e).multiplyScalar(.5),Co.copy(e).sub(t).normalize(),Si.copy(this.origin).sub(kl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Co),a=Si.dot(this.direction),c=-Si.dot(Co),l=Si.lengthSq(),h=Math.abs(1-o*o),u,f,p,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,p=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(kl).addScaledVector(Co,f),p}intersectSphere(t,e){ii.subVectors(t.center,this.origin);let n=ii.dot(this.direction),s=ii.dot(ii)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,n,s,r){Bl.subVectors(e,t),Ro.subVectors(n,t),zl.crossVectors(Bl,Ro);let o=this.direction.dot(zl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Si.subVectors(this.origin,t);let c=a*this.direction.dot(Ro.crossVectors(Si,Ro));if(c<0)return null;let l=a*this.direction.dot(Bl.cross(Si));if(l<0||c+l>o)return null;let h=-a*Si.dot(zl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zt=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,f,p,g,_,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,p,g,_,x)}set(t,e,n,s,r,o,a,c,l,h,u,f,p,g,_,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=p,m[7]=g,m[11]=_,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/vs.setFromMatrixColumn(t,0).length(),r=1/vs.setFromMatrixColumn(t,1).length(),o=1/vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=g+p*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,p=c*u,g=l*h,_=l*u;e[0]=f+_*a,e[4]=g*a-p,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,p=c*u,g=l*h,_=l*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,p=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-p,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,p=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-f*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*u+g,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*c,p=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($p,t,Jp)}lookAt(t,e,n){let s=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),wi.crossVectors(n,fn),wi.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),wi.crossVectors(n,fn)),wi.normalize(),Io.crossVectors(fn,wi),s[0]=wi.x,s[4]=Io.x,s[8]=fn.x,s[1]=wi.y,s[5]=Io.y,s[9]=fn.y,s[2]=wi.z,s[6]=Io.z,s[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],_=n[6],x=n[10],m=n[14],b=n[3],y=n[7],S=n[11],R=n[15],E=s[0],L=s[4],F=s[8],T=s[12],M=s[1],D=s[5],k=s[9],G=s[13],W=s[2],Z=s[6],q=s[10],st=s[14],X=s[3],it=s[7],at=s[11],Ct=s[15];return r[0]=o*E+a*M+c*W+l*X,r[4]=o*L+a*D+c*Z+l*it,r[8]=o*F+a*k+c*q+l*at,r[12]=o*T+a*G+c*st+l*Ct,r[1]=h*E+u*M+f*W+p*X,r[5]=h*L+u*D+f*Z+p*it,r[9]=h*F+u*k+f*q+p*at,r[13]=h*T+u*G+f*st+p*Ct,r[2]=g*E+_*M+x*W+m*X,r[6]=g*L+_*D+x*Z+m*it,r[10]=g*F+_*k+x*q+m*at,r[14]=g*T+_*G+x*st+m*Ct,r[3]=b*E+y*M+S*W+R*X,r[7]=b*L+y*D+S*Z+R*it,r[11]=b*F+y*k+S*q+R*at,r[15]=b*T+y*G+S*st+R*Ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],_=t[7],x=t[11],m=t[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*p-n*c*p)+_*(+e*c*p-e*l*f+r*o*f-s*o*p+s*l*h-r*c*h)+x*(+e*l*u-e*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+m*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],_=t[13],x=t[14],m=t[15],b=u*x*l-_*f*l+_*c*p-a*x*p-u*c*m+a*f*m,y=g*f*l-h*x*l-g*c*p+o*x*p+h*c*m-o*f*m,S=h*_*l-g*u*l+g*a*p-o*_*p-h*a*m+o*u*m,R=g*u*c-h*_*c-g*a*f+o*_*f+h*a*x-o*u*x,E=e*b+n*y+s*S+r*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/E;return t[0]=b*L,t[1]=(_*f*r-u*x*r-_*s*p+n*x*p+u*s*m-n*f*m)*L,t[2]=(a*x*r-_*c*r+_*s*l-n*x*l-a*s*m+n*c*m)*L,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*p-n*c*p)*L,t[4]=y*L,t[5]=(h*x*r-g*f*r+g*s*p-e*x*p-h*s*m+e*f*m)*L,t[6]=(g*c*r-o*x*r-g*s*l+e*x*l+o*s*m-e*c*m)*L,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*p+e*c*p)*L,t[8]=S*L,t[9]=(g*u*r-h*_*r-g*n*p+e*_*p+h*n*m-e*u*m)*L,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*m+e*a*m)*L,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*p-e*a*p)*L,t[12]=R*L,t[13]=(h*_*s-g*u*s+g*n*f-e*_*f-h*n*x+e*u*x)*L,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*x-e*a*x)*L,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,p=r*h,g=r*u,_=o*h,x=o*u,m=a*u,b=c*l,y=c*h,S=c*u,R=n.x,E=n.y,L=n.z;return s[0]=(1-(_+m))*R,s[1]=(p+S)*R,s[2]=(g-y)*R,s[3]=0,s[4]=(p-S)*E,s[5]=(1-(f+m))*E,s[6]=(x+b)*E,s[7]=0,s[8]=(g+y)*L,s[9]=(x-b)*L,s[10]=(1-(f+_))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=vs.set(s[0],s[1],s[2]).length(),o=vs.set(s[4],s[5],s[6]).length(),a=vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],An.copy(this);let l=1/r,h=1/o,u=1/a;return An.elements[0]*=l,An.elements[1]*=l,An.elements[2]*=l,An.elements[4]*=h,An.elements[5]*=h,An.elements[6]*=h,An.elements[8]*=u,An.elements[9]*=u,An.elements[10]*=u,e.setFromRotationMatrix(An),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=In,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===In)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===wr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=In,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===In)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===wr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},vs=new C,An=new Zt,$p=new C(0,0,0),Jp=new C(1,1,1),wi=new C,Io=new C,fn=new C,Iu=new Zt,Pu=new De,Ie=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Xt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Iu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Iu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pu.setFromEuler(this),this.setFromQuaternion(Pu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ie.DEFAULT_ORDER="XYZ";var Rr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Kp=0,Lu=new C,bs=new De,si=new Zt,Po=new C,lr=new C,jp=new C,Qp=new De,Du=new C(1,0,0),Uu=new C(0,1,0),Nu=new C(0,0,1),Fu={type:"added"},t0={type:"removed"},Ms={type:"childadded",child:null},Vl={type:"childremoved",child:null},Re=class i extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new C,e=new Ie,n=new De,s=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Zt},normalMatrix:{value:new Vt}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(Du,t)}rotateY(t){return this.rotateOnAxis(Uu,t)}rotateZ(t){return this.rotateOnAxis(Nu,t)}translateOnAxis(t,e){return Lu.copy(t).applyQuaternion(this.quaternion),this.position.add(Lu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Du,t)}translateY(t){return this.translateOnAxis(Uu,t)}translateZ(t){return this.translateOnAxis(Nu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Po.copy(t):Po.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(lr,Po,this.up):si.lookAt(Po,lr,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(si),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fu),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(t0),Vl.child=t,this.dispatchEvent(Vl),Vl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fu),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,t,jp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,Qp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Re.DEFAULT_UP=new C(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Cn=new C,ri=new C,Gl=new C,oi=new C,Ss=new C,ws=new C,Ou=new C,Hl=new C,Wl=new C,Xl=new C,ql=new Te,Yl=new Te,Zl=new Te,ai=class i{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Cn.subVectors(t,e),s.cross(Cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Cn.subVectors(s,e),ri.subVectors(n,e),Gl.subVectors(t,e);let o=Cn.dot(Cn),a=Cn.dot(ri),c=Cn.dot(Gl),l=ri.dot(ri),h=ri.dot(Gl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,oi.x),c.addScaledVector(o,oi.y),c.addScaledVector(a,oi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return ql.setScalar(0),Yl.setScalar(0),Zl.setScalar(0),ql.fromBufferAttribute(t,e),Yl.fromBufferAttribute(t,n),Zl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ql,r.x),o.addScaledVector(Yl,r.y),o.addScaledVector(Zl,r.z),o}static isFrontFacing(t,e,n,s){return Cn.subVectors(n,e),ri.subVectors(t,e),Cn.cross(ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Cn.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ss.subVectors(s,n),ws.subVectors(r,n),Hl.subVectors(t,n);let c=Ss.dot(Hl),l=ws.dot(Hl);if(c<=0&&l<=0)return e.copy(n);Wl.subVectors(t,s);let h=Ss.dot(Wl),u=ws.dot(Wl);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ss,o);Xl.subVectors(t,r);let p=Ss.dot(Xl),g=ws.dot(Xl);if(g>=0&&p<=g)return e.copy(r);let _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(ws,a);let x=h*g-p*u;if(x<=0&&u-h>=0&&p-g>=0)return Ou.subVectors(r,s),a=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(Ou,a);let m=1/(x+_+f);return o=_*m,a=f*m,e.copy(n).addScaledVector(Ss,o).addScaledVector(ws,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},Lo={h:0,s:0,l:0};function $l(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Mt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=Ph(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=$l(o,r,t+1/3),this.g=$l(o,r,t),this.b=$l(o,r,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=Be){function n(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Dt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Dt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let n=Yf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Dt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ci(t.r),this.g=ci(t.g),this.b=ci(t.b),this}copyLinearToSRGB(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return ie.workingToColorSpace(qe.copy(this),t),Math.round(Xt(qe.r*255,0,255))*65536+Math.round(Xt(qe.g*255,0,255))*256+Math.round(Xt(qe.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(qe.copy(this),e);let n=qe.r,s=qe.g,r=qe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=Be){ie.workingToColorSpace(qe.copy(this),t);let e=qe.r,n=qe.g,s=qe.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ti),this.setHSL(Ti.h+t,Ti.s+e,Ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ti),t.getHSL(Lo);let n=yr(Ti.h,Lo.h,e),s=yr(Ti.s,Lo.s,e),r=yr(Ti.l,Lo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qe=new Mt;Mt.NAMES=Yf;var e0=0,Vn=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=Bn(),this.name="",this.type="Material",this.blending=Hi,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qo,this.blendDst=ta,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=Wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ch,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gi,this.stencilZFail=Gi,this.stencilZPass=Gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Dt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Dt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(n.blending=this.blending),this.side!==li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qo&&(n.blendSrc=this.blendSrc),this.blendDst!==ta&&(n.blendDst=this.blendDst),this.blendEquation!==Ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Wi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ch&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ve=class extends Vn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ie,this.combine=Ba,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Pe=new C,Do=new ct,n0=0,Ce=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:n0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ia,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Do.fromBufferAttribute(this,e),Do.applyMatrix3(t),this.setXY(e,Do.x,Do.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Rn(e,this.array)),e}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Rn(e,this.array)),e}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Rn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Rn(e,this.array)),e}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array),r=re(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ia&&(t.usage=this.usage),t}};var Ir=class extends Ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Pr=class extends Ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends Ce{constructor(t,e,n){super(new Float32Array(t),e,n)}},i0=0,yn=new Zt,Jl=new Re,Ts=new C,dn=new vn,hr=new vn,ke=new C,_e=class i extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ih(t)?Pr:Ir)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,n){return yn.makeTranslation(t,e,n),this.applyMatrix4(yn),this}scale(t,e,n){return yn.makeScale(t,e,n),this.applyMatrix4(yn),this}lookAt(t){return Jl.lookAt(t),Jl.updateMatrix(),this.applyMatrix4(Jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ts).negate(),this.translate(Ts.x,Ts.y,Ts.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];hr.setFromBufferAttribute(a),this.morphTargetsRelative?(ke.addVectors(dn.min,hr.min),dn.expandByPoint(ke),ke.addVectors(dn.max,hr.max),dn.expandByPoint(ke)):(dn.expandByPoint(hr.min),dn.expandByPoint(hr.max))}dn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ke));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ke.fromBufferAttribute(a,l),c&&(Ts.fromBufferAttribute(t,l),ke.add(Ts)),s=Math.max(s,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ce(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let F=0;F<n.count;F++)a[F]=new C,c[F]=new C;let l=new C,h=new C,u=new C,f=new ct,p=new ct,g=new ct,_=new C,x=new C;function m(F,T,M){l.fromBufferAttribute(n,F),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,F),p.fromBufferAttribute(r,T),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),p.sub(f),g.sub(f);let D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(D),x.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(D),a[F].add(_),a[T].add(_),a[M].add(_),c[F].add(x),c[T].add(x),c[M].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let F=0,T=b.length;F<T;++F){let M=b[F],D=M.start,k=M.count;for(let G=D,W=D+k;G<W;G+=3)m(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let y=new C,S=new C,R=new C,E=new C;function L(F){R.fromBufferAttribute(s,F),E.copy(R);let T=a[F];y.copy(T),y.sub(R.multiplyScalar(R.dot(T))).normalize(),S.crossVectors(E,T);let D=S.dot(c[F])<0?-1:1;o.setXYZW(F,y.x,y.y,y.z,D)}for(let F=0,T=b.length;F<T;++F){let M=b[F],D=M.start,k=M.count;for(let G=D,W=D+k;G<W;G+=3)L(t.getX(G+0)),L(t.getX(G+1)),L(t.getX(G+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new C,r=new C,o=new C,a=new C,c=new C,l=new C,h=new C,u=new C;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),_=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,x),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),p=0,g=0;for(let _=0,x=c.length;_<x;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*h;for(let m=0;m<h;m++)f[g++]=l[p++]}return new Ce(f,h,u)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],p=t(f,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ku=new Zt,zi=new Cr,Uo=new Pn,Bu=new C,No=new C,Fo=new C,Oo=new C,Kl=new C,ko=new C,zu=new C,Bo=new C,Jt=class extends Re{constructor(t=new _e,e=new Ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ko.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Kl.fromBufferAttribute(u,t),o?ko.addScaledVector(Kl,h):ko.addScaledVector(Kl.sub(e),h))}e.add(ko)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(r),zi.copy(t.ray).recast(t.near),!(Uo.containsPoint(zi.origin)===!1&&(zi.intersectSphere(Uo,Bu)===null||zi.origin.distanceToSquared(Bu)>(t.far-t.near)**2))&&(ku.copy(r).invert(),zi.copy(t.ray).applyMatrix4(ku),!(n.boundingBox!==null&&zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let x=f[g],m=o[x.materialIndex],b=Math.max(x.start,p.start),y=Math.min(a.count,Math.min(x.start+x.count,p.start+p.count));for(let S=b,R=y;S<R;S+=3){let E=a.getX(S),L=a.getX(S+1),F=a.getX(S+2);s=zo(this,m,t,n,l,h,u,E,L,F),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let x=g,m=_;x<m;x+=3){let b=a.getX(x),y=a.getX(x+1),S=a.getX(x+2);s=zo(this,o,t,n,l,h,u,b,y,S),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let x=f[g],m=o[x.materialIndex],b=Math.max(x.start,p.start),y=Math.min(c.count,Math.min(x.start+x.count,p.start+p.count));for(let S=b,R=y;S<R;S+=3){let E=S,L=S+1,F=S+2;s=zo(this,m,t,n,l,h,u,E,L,F),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let x=g,m=_;x<m;x+=3){let b=x,y=x+1,S=x+2;s=zo(this,o,t,n,l,h,u,b,y,S),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function s0(i,t,e,n,s,r,o,a){let c;if(t.side===tn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===li,a),c===null)return null;Bo.copy(a),Bo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Bo);return l<e.near||l>e.far?null:{distance:l,point:Bo.clone(),object:i}}function zo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,No),i.getVertexPosition(c,Fo),i.getVertexPosition(l,Oo);let h=s0(i,t,e,n,No,Fo,Oo,zu);if(h){let u=new C;ai.getBarycoord(zu,No,Fo,Oo,u),s&&(h.uv=ai.getInterpolatedAttribute(s,a,c,l,u,new ct)),r&&(h.uv1=ai.getInterpolatedAttribute(r,a,c,l,u,new ct)),o&&(h.normal=ai.getInterpolatedAttribute(o,a,c,l,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new C,materialIndex:0};ai.getNormal(No,Fo,Oo,f.normal),h.face=f,h.barycoord=u}return h}var Gn=class i extends _e{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function g(_,x,m,b,y,S,R,E,L,F,T){let M=S/L,D=R/F,k=S/2,G=R/2,W=E/2,Z=L+1,q=F+1,st=0,X=0,it=new C;for(let at=0;at<q;at++){let Ct=at*D-G;for(let ne=0;ne<Z;ne++){let ce=ne*M-k;it[_]=ce*b,it[x]=Ct*y,it[m]=W,l.push(it.x,it.y,it.z),it[_]=0,it[x]=0,it[m]=E>0?1:-1,h.push(it.x,it.y,it.z),u.push(ne/L),u.push(1-at/F),st+=1}}for(let at=0;at<F;at++)for(let Ct=0;Ct<L;Ct++){let ne=f+Ct+Z*at,ce=f+Ct+Z*(at+1),fe=f+(Ct+1)+Z*(at+1),de=f+(Ct+1)+Z*at;c.push(ne,ce,de),c.push(ce,fe,de),X+=6}a.addGroup(p,X,T),p+=X,f+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ss(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ye(i){let t={};for(let e=0;e<i.length;e++){let n=ss(i[e]);for(let s in n)t[s]=n[s]}return t}function r0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Lh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var Zf={clone:ss,merge:Ye},o0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,a0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends Vn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=o0,this.fragmentShader=a0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ss(t.uniforms),this.uniformsGroups=r0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Lr=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ei=new C,Vu=new ct,Gu=new ct,ze=class extends Lr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Bs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,Vu,Gu),e.subVectors(Gu,Vu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_r*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Es=-90,As=1,aa=class extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ze(Es,As,t,e);s.layers=this.layers,this.add(s);let r=new ze(Es,As,t,e);r.layers=this.layers,this.add(r);let o=new ze(Es,As,t,e);o.layers=this.layers,this.add(o);let a=new ze(Es,As,t,e);a.layers=this.layers,this.add(a);let c=new ze(Es,As,t,e);c.layers=this.layers,this.add(c);let l=new ze(Es,As,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Dr=class extends Qe{constructor(t=[],e=es,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ca=class extends zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Dr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gn(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:qn});r.uniforms.tEquirect.value=e;let o=new Jt(s,r),a=e.minFilter;return e.minFilter===Pi&&(e.minFilter=je),new aa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Yt=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},c0={type:"move"},Vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let x=e.getJointPose(_,n),m=this._getHandJoint(l,_);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(c0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Yt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Ur=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Mt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},qi=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ie,this.environmentIntensity=1,this.environmentRotation=new Ie,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},la=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ia,this.updateRanges=[],this.version=0,this.uuid=Bn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ke=new C,Nr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Rn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Rn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Rn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Rn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Rn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array),r=re(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Er("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ce(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Er("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ci=class extends Vn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Cs,ur=new C,Rs=new C,Is=new C,Ps=new ct,fr=new ct,$f=new Zt,Vo=new C,dr=new C,Go=new C,Hu=new ct,jl=new ct,Wu=new ct,Yi=class extends Re{constructor(t=new Ci){if(super(),this.isSprite=!0,this.type="Sprite",Cs===void 0){Cs=new _e;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new la(e,5);Cs.setIndex([0,1,2,0,2,3]),Cs.setAttribute("position",new Nr(n,3,0,!1)),Cs.setAttribute("uv",new Nr(n,2,3,!1))}this.geometry=Cs,this.material=t,this.center=new ct(.5,.5),this.count=1}raycast(t,e){t.camera===null&&Wt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rs.setFromMatrixScale(this.matrixWorld),$f.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Is.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rs.multiplyScalar(-Is.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ho(Vo.set(-.5,-.5,0),Is,o,Rs,s,r),Ho(dr.set(.5,-.5,0),Is,o,Rs,s,r),Ho(Go.set(.5,.5,0),Is,o,Rs,s,r),Hu.set(0,0),jl.set(1,0),Wu.set(1,1);let a=t.ray.intersectTriangle(Vo,dr,Go,!1,ur);if(a===null&&(Ho(dr.set(-.5,.5,0),Is,o,Rs,s,r),jl.set(0,1),a=t.ray.intersectTriangle(Vo,Go,dr,!1,ur),a===null))return;let c=t.ray.origin.distanceTo(ur);c<t.near||c>t.far||e.push({distance:c,point:ur.clone(),uv:ai.getInterpolation(ur,Vo,dr,Go,Hu,jl,Wu,new ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ho(i,t,e,n,s,r){Ps.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(fr.x=r*Ps.x-s*Ps.y,fr.y=s*Ps.x+r*Ps.y):fr.copy(Ps),i.copy(t),i.x+=fr.x,i.y+=fr.y,i.applyMatrix4($f)}var Zi=class extends Qe{constructor(t=null,e=1,n=1,s,r,o,a,c,l=on,h=on,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fr=class extends Ce{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ls=new Zt,Xu=new Zt,Wo=[],qu=new vn,l0=new Zt,pr=new Jt,mr=new Pn,Mn=class extends Jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,l0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),qu.copy(t.boundingBox).applyMatrix4(Ls),this.boundingBox.union(qu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),mr.copy(t.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(pr.geometry=this.geometry,pr.material=this.material,pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mr.copy(this.boundingSphere),mr.applyMatrix4(n),t.ray.intersectsSphere(mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ls),Xu.multiplyMatrices(n,Ls),pr.matrixWorld=Xu,pr.raycast(t,Wo);for(let o=0,a=Wo.length;o<a;o++){let c=Wo[o];c.instanceId=r,c.object=this,e.push(c)}Wo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zi(new Float32Array(s*this.count),s,this.count,qa,Dn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ql=new C,h0=new C,u0=new Vt,On=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ql.subVectors(n,e).cross(h0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ql),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||u0.getNormalMatrix(t),s=this.coplanarPoint(Ql).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vi=new Pn,f0=new ct(.5,.5),Xo=new C,Gs=class{constructor(t=new On,e=new On,n=new On,s=new On,r=new On,o=new On){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=In,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],p=r[7],g=r[8],_=r[9],x=r[10],m=r[11],b=r[12],y=r[13],S=r[14],R=r[15];if(s[0].setComponents(l-o,p-h,m-g,R-b).normalize(),s[1].setComponents(l+o,p+h,m+g,R+b).normalize(),s[2].setComponents(l+a,p+u,m+_,R+y).normalize(),s[3].setComponents(l-a,p-u,m-_,R-y).normalize(),n)s[4].setComponents(c,f,x,S).normalize(),s[5].setComponents(l-c,p-f,m-x,R-S).normalize();else if(s[4].setComponents(l-c,p-f,m-x,R-S).normalize(),e===In)s[5].setComponents(l+c,p+f,m+x,R+S).normalize();else if(e===wr)s[5].setComponents(c,f,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(t){Vi.center.set(0,0,0);let e=f0.distanceTo(t.center);return Vi.radius=.7071067811865476+e,Vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Xo.x=s.normal.x>0?t.max.x:t.min.x,Xo.y=s.normal.y>0?t.max.y:t.min.y,Xo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Hs=class extends Vn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ha=new C,ua=new C,Yu=new Zt,xr=new Cr,qo=new Pn,th=new C,Zu=new C,fa=class extends Re{constructor(t=new _e,e=new Hs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ha.fromBufferAttribute(e,s-1),ua.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ha.distanceTo(ua);t.setAttribute("lineDistance",new $t(n,1))}else Dt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(s),qo.radius+=r,t.ray.intersectsSphere(qo)===!1)return;Yu.copy(s).invert(),xr.copy(t.ray).applyMatrix4(Yu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=p,x=g-1;_<x;_+=l){let m=h.getX(_),b=h.getX(_+1),y=Yo(this,t,xr,c,m,b,_);y&&e.push(y)}if(this.isLineLoop){let _=h.getX(g-1),x=h.getX(p),m=Yo(this,t,xr,c,_,x,g-1);m&&e.push(m)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=p,x=g-1;_<x;_+=l){let m=Yo(this,t,xr,c,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){let _=Yo(this,t,xr,c,g-1,p,g-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Yo(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(ha.fromBufferAttribute(a,s),ua.fromBufferAttribute(a,r),e.distanceSqToSegment(ha,ua,th,Zu)>n)return;th.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(th);if(!(l<t.near||l>t.far))return{distance:l,point:Zu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var $u=new C,Ju=new C,Or=class extends fa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)$u.fromBufferAttribute(e,s),Ju.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+$u.distanceTo(Ju);t.setAttribute("lineDistance",new $t(n,1))}else Dt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Hn=class extends Qe{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},kr=class extends Qe{constructor(t,e,n=Li,s,r,o,a=on,c=on,l,h=Fs,u=1){if(h!==Fs&&h!==Ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Br=class extends Qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var zr=class i extends _e{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new C,h=new ct;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=n+u/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ws=class i extends _e{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,_=[],x=n/2,m=0;b(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(p,2));function b(){let S=new C,R=new C,E=0,L=(e-t)/n;for(let F=0;F<=r;F++){let T=[],M=F/r,D=M*(e-t)+t;for(let k=0;k<=s;k++){let G=k/s,W=G*c+a,Z=Math.sin(W),q=Math.cos(W);R.x=D*Z,R.y=-M*n+x,R.z=D*q,u.push(R.x,R.y,R.z),S.set(Z,L,q).normalize(),f.push(S.x,S.y,S.z),p.push(G,1-M),T.push(g++)}_.push(T)}for(let F=0;F<s;F++)for(let T=0;T<r;T++){let M=_[T][F],D=_[T+1][F],k=_[T+1][F+1],G=_[T][F+1];(t>0||T!==0)&&(h.push(M,D,G),E+=3),(e>0||T!==r-1)&&(h.push(D,k,G),E+=3)}l.addGroup(m,E,0),m+=E}function y(S){let R=g,E=new ct,L=new C,F=0,T=S===!0?t:e,M=S===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,x*M,0),f.push(0,M,0),p.push(.5,.5),g++;let D=g;for(let k=0;k<=s;k++){let W=k/s*c+a,Z=Math.cos(W),q=Math.sin(W);L.x=T*q,L.y=x*M,L.z=T*Z,u.push(L.x,L.y,L.z),f.push(0,M,0),E.x=Z*.5+.5,E.y=q*.5*M+.5,p.push(E.x,E.y),g++}for(let k=0;k<s;k++){let G=R+k,W=D+k;S===!0?h.push(W,W+1,G):h.push(W+1,W,G),F+=3}l.addGroup(m,F,S===!0?1:2),m+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Vr=class i extends Ws{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xs=class i extends _e{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let y=new C,S=new C,R=new C;for(let E=0;E<e.length;E+=3)p(e[E+0],y),p(e[E+1],S),p(e[E+2],R),c(y,S,R,b)}function c(b,y,S,R){let E=R+1,L=[];for(let F=0;F<=E;F++){L[F]=[];let T=b.clone().lerp(S,F/E),M=y.clone().lerp(S,F/E),D=E-F;for(let k=0;k<=D;k++)k===0&&F===E?L[F][k]=T:L[F][k]=T.clone().lerp(M,k/D)}for(let F=0;F<E;F++)for(let T=0;T<2*(E-F)-1;T++){let M=Math.floor(T/2);T%2===0?(f(L[F][M+1]),f(L[F+1][M]),f(L[F][M])):(f(L[F][M+1]),f(L[F+1][M+1]),f(L[F+1][M]))}}function l(b){let y=new C;for(let S=0;S<r.length;S+=3)y.x=r[S+0],y.y=r[S+1],y.z=r[S+2],y.normalize().multiplyScalar(b),r[S+0]=y.x,r[S+1]=y.y,r[S+2]=y.z}function h(){let b=new C;for(let y=0;y<r.length;y+=3){b.x=r[y+0],b.y=r[y+1],b.z=r[y+2];let S=x(b)/2/Math.PI+.5,R=m(b)/Math.PI+.5;o.push(S,1-R)}g(),u()}function u(){for(let b=0;b<o.length;b+=6){let y=o[b+0],S=o[b+2],R=o[b+4],E=Math.max(y,S,R),L=Math.min(y,S,R);E>.9&&L<.1&&(y<.2&&(o[b+0]+=1),S<.2&&(o[b+2]+=1),R<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function p(b,y){let S=b*3;y.x=t[S+0],y.y=t[S+1],y.z=t[S+2]}function g(){let b=new C,y=new C,S=new C,R=new C,E=new ct,L=new ct,F=new ct;for(let T=0,M=0;T<r.length;T+=9,M+=6){b.set(r[T+0],r[T+1],r[T+2]),y.set(r[T+3],r[T+4],r[T+5]),S.set(r[T+6],r[T+7],r[T+8]),E.set(o[M+0],o[M+1]),L.set(o[M+2],o[M+3]),F.set(o[M+4],o[M+5]),R.copy(b).add(y).add(S).divideScalar(3);let D=x(R);_(E,M+0,b,D),_(L,M+2,y,D),_(F,M+4,S,D)}}function _(b,y,S,R){R<0&&b.x===1&&(o[y]=b.x-1),S.x===0&&S.z===0&&(o[y]=R/2/Math.PI+.5)}function x(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Gr=class i extends Xs{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Dt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ct:new C);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new C,s=[],r=[],o=[],a=new C,c=new Zt;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new C)}r[0]=new C,o[0]=new C;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Xt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Xt(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},qs=class extends pn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ct){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*h-p*u+this.aX,l=f*u+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},da=class extends qs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Dh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Zo=new C,eh=new Dh,nh=new Dh,ih=new Dh,pa=class extends pn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Zo.subVectors(s[0],s[1]).add(s[0]),l=Zo);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Zo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Zo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(f),p),x=Math.pow(f.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),x<1e-4&&(x=_),eh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,_,x),nh.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,_,x),ih.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,_,x)}else this.curveType==="catmullrom"&&(eh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),nh.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),ih.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(eh.calc(c),nh.calc(c),ih.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ku(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function d0(i,t){let e=1-i;return e*e*t}function p0(i,t){return 2*(1-i)*i*t}function m0(i,t){return i*i*t}function vr(i,t,e,n){return d0(i,t)+p0(i,e)+m0(i,n)}function x0(i,t){let e=1-i;return e*e*e*t}function g0(i,t){let e=1-i;return 3*e*e*i*t}function _0(i,t){return 3*(1-i)*i*i*t}function y0(i,t){return i*i*i*t}function br(i,t,e,n,s){return x0(i,t)+g0(i,e)+_0(i,n)+y0(i,s)}var Hr=class extends pn{constructor(t=new ct,e=new ct,n=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(br(t,s.x,r.x,o.x,a.x),br(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ma=class extends pn{constructor(t=new C,e=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(br(t,s.x,r.x,o.x,a.x),br(t,s.y,r.y,o.y,a.y),br(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wr=class extends pn{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xa=class extends pn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xr=class extends pn{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(vr(t,s.x,r.x,o.x),vr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ga=class extends pn{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(vr(t,s.x,r.x,o.x),vr(t,s.y,r.y,o.y),vr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qr=class extends pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Ku(a,c.x,l.x,h.x,u.x),Ku(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ct().fromArray(s))}return this}},ju=Object.freeze({__proto__:null,ArcCurve:da,CatmullRomCurve3:pa,CubicBezierCurve:Hr,CubicBezierCurve3:ma,EllipseCurve:qs,LineCurve:Wr,LineCurve3:xa,QuadraticBezierCurve:Xr,QuadraticBezierCurve3:ga,SplineCurve:qr}),_a=class extends pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ju[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ju[s.type]().fromJSON(s))}return this}},Yr=class extends _a{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Wr(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Xr(this.currentPoint.clone(),new ct(t,e),new ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Hr(this.currentPoint.clone(),new ct(t,e),new ct(n,s),new ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new qr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new qs(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ys=class extends Yr{constructor(t){super(t),this.uuid=Bn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Yr().fromJSON(s))}return this}};function v0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Jf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=T0(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let h=a,u=c;for(let f=e;f<s;f+=e){let p=i[f],g=i[f+1];p<a&&(a=p),g<c&&(c=g),p>h&&(h=p),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Zr(r,o,e,a,c,l,0),o}function Jf(i,t,e,n,s){let r;if(s===F0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Qu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Qu(o/n|0,i[o],i[o+1],r);return r&&Zs(r,r.next)&&(Jr(r),r=r.next),r}function $i(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Zs(e,e.next)||we(e.prev,e,e.next)===0)){if(Jr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Zr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&I0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?M0(i,n,s,r):b0(i)){t.push(c.i,i.i,l.i),Jr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=S0($i(i),t),Zr(i,t,e,n,s,r,2)):o===2&&w0(i,t,e,n,s,r):Zr($i(i),t,e,n,s,r,1);break}}}function b0(i){let t=i.prev,e=i,n=i.next;if(we(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),p=Math.max(a,c,l),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=p&&gr(s,a,r,c,o,l,g.x,g.y)&&we(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function M0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(we(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,p=Math.min(a,c,l),g=Math.min(h,u,f),_=Math.max(a,c,l),x=Math.max(h,u,f),m=lh(p,g,t,e,n),b=lh(_,x,t,e,n),y=i.prevZ,S=i.nextZ;for(;y&&y.z>=m&&S&&S.z<=b;){if(y.x>=p&&y.x<=_&&y.y>=g&&y.y<=x&&y!==s&&y!==o&&gr(a,h,c,u,l,f,y.x,y.y)&&we(y.prev,y,y.next)>=0||(y=y.prevZ,S.x>=p&&S.x<=_&&S.y>=g&&S.y<=x&&S!==s&&S!==o&&gr(a,h,c,u,l,f,S.x,S.y)&&we(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;y&&y.z>=m;){if(y.x>=p&&y.x<=_&&y.y>=g&&y.y<=x&&y!==s&&y!==o&&gr(a,h,c,u,l,f,y.x,y.y)&&we(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;S&&S.z<=b;){if(S.x>=p&&S.x<=_&&S.y>=g&&S.y<=x&&S!==s&&S!==o&&gr(a,h,c,u,l,f,S.x,S.y)&&we(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function S0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Zs(n,s)&&jf(n,e,e.next,s)&&$r(n,s)&&$r(s,n)&&(t.push(n.i,e.i,s.i),Jr(e),Jr(e.next),e=i=s),e=e.next}while(e!==i);return $i(e)}function w0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&D0(o,a)){let c=Qf(o,a);o=$i(o,o.next),c=$i(c,c.next),Zr(o,t,e,n,s,r,0),Zr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function T0(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Jf(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(L0(l))}s.sort(E0);for(let r=0;r<s.length;r++)e=A0(s[r],e);return e}function E0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function A0(i,t){let e=C0(i,t);if(!e)return t;let n=Qf(e,i);return $i(n,n.next),$i(e,e.next)}function C0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Zs(i,e))return e;do{if(Zs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Kf(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);$r(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&R0(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function R0(i,t){return we(i.prev,i,t.prev)<0&&we(t.next,i,i.next)<0}function I0(i,t,e,n){let s=i;do s.z===0&&(s.z=lh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,P0(s)}function P0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function lh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function L0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Kf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function gr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Kf(i,t,e,n,s,r,o,a)}function D0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!U0(i,t)&&($r(i,t)&&$r(t,i)&&N0(i,t)&&(we(i.prev,i,t.prev)||we(i,t.prev,t))||Zs(i,t)&&we(i.prev,i,i.next)>0&&we(t.prev,t,t.next)>0)}function we(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Zs(i,t){return i.x===t.x&&i.y===t.y}function jf(i,t,e,n){let s=Jo(we(i,t,e)),r=Jo(we(i,t,n)),o=Jo(we(e,n,i)),a=Jo(we(e,n,t));return!!(s!==r&&o!==a||s===0&&$o(i,e,t)||r===0&&$o(i,n,t)||o===0&&$o(e,i,n)||a===0&&$o(e,t,n))}function $o(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Jo(i){return i>0?1:i<0?-1:0}function U0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&jf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function $r(i,t){return we(i.prev,i,i.next)<0?we(i,t,i.next)>=0&&we(i,i.prev,t)>=0:we(i,t,i.prev)<0||we(i,i.next,t)<0}function N0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Qf(i,t){let e=hh(i.i,i.x,i.y),n=hh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Qu(i,t,e,n){let s=hh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Jr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function hh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function F0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var uh=class{static triangulate(t,e,n=2){return v0(t,e,n)}},Us=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];tf(t),ef(n,t);let o=t.length;e.forEach(tf);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,ef(n,e[c]);let a=uh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function tf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ef(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ui=class i extends Xs{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Kr=class i extends Xs{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Wn=class i extends _e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,p=[],g=[],_=[],x=[];for(let m=0;m<h;m++){let b=m*f-o;for(let y=0;y<l;y++){let S=y*u-r;g.push(S,-b,0),_.push(0,0,1),x.push(y/a),x.push(1-m/c)}}for(let m=0;m<c;m++)for(let b=0;b<a;b++){let y=b+l*m,S=b+l*(m+1),R=b+1+l*(m+1),E=b+1+l*m;p.push(y,S,E),p.push(S,R,E)}this.setIndex(p),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var jr=class i extends _e{constructor(t=new Ys([new ct(0,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new $t(s,3)),this.setAttribute("normal",new $t(r,3)),this.setAttribute("uv",new $t(o,2));function l(h){let u=s.length/3,f=h.extractPoints(e),p=f.shape,g=f.holes;Us.isClockWise(p)===!1&&(p=p.reverse());for(let x=0,m=g.length;x<m;x++){let b=g[x];Us.isClockWise(b)===!0&&(g[x]=b.reverse())}let _=Us.triangulateShape(p,g);for(let x=0,m=g.length;x<m;x++){let b=g[x];p=p.concat(b)}for(let x=0,m=p.length;x<m;x++){let b=p[x];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let x=0,m=_.length;x<m;x++){let b=_[x],y=b[0]+u,S=b[1]+u,R=b[2]+u;n.push(y,S,R),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return O0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function O0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ji=class i extends _e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new C,f=new C,p=[],g=[],_=[],x=[];for(let m=0;m<=n;m++){let b=[],y=m/n,S=0;m===0&&o===0?S=.5/e:m===n&&c===Math.PI&&(S=-.5/e);for(let R=0;R<=e;R++){let E=R/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),x.push(E+S,1-y),b.push(l++)}h.push(b)}for(let m=0;m<n;m++)for(let b=0;b<e;b++){let y=h[m][b+1],S=h[m][b],R=h[m+1][b],E=h[m+1][b+1];(m!==0||o>0)&&p.push(y,S,E),(m!==n-1||c<Math.PI)&&p.push(S,R,E)}this.setIndex(p),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Qr=class i extends _e{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new C,u=new C,f=new C;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let _=g/s*r,x=p/n*Math.PI*2;u.x=(t+e*Math.cos(x))*Math.cos(_),u.y=(t+e*Math.cos(x))*Math.sin(_),u.z=e*Math.sin(x),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let _=(s+1)*p+g-1,x=(s+1)*(p-1)+g-1,m=(s+1)*(p-1)+g,b=(s+1)*p+g;o.push(_,x,b),o.push(x,m,b)}this.setIndex(o),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ge=class extends Vn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eh,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ie,this.combine=Ba,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ya=class extends Vn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},va=class extends Vn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ko(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function k0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ba=class extends Ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rh,endingEnd:rh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case oh:r=t,a=2*e-n;break;case ah:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case oh:o=t,c=2*n-e;break;case ah:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),_=g*g,x=_*g,m=-f*x+2*f*_-f*g,b=(1+f)*x+(-1.5-2*f)*_+(-.5+f)*g+1,y=(-1-p)*x+(1.5+p)*_+.5*g,S=p*x-p*_;for(let R=0;R!==a;++R)r[R]=m*o[h+R]+b*o[l+R]+y*o[c+R]+S*o[u+R];return r}},Ma=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Sa=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},mn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ko(e,this.TimeBufferType),this.values=Ko(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ko(t.times,Array),values:Ko(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ba(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Mr:e=this.InterpolantFactoryMethodDiscrete;break;case na:e=this.InterpolantFactoryMethodLinear;break;case jo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Dt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mr;case this.InterpolantFactoryMethodLinear:return na;case this.InterpolantFactoryMethodSmooth:return jo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Wt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Wt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&k0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Wt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===jo,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[f+g]||_!==e[p+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=na;var Ri=class extends mn{constructor(t,e,n){super(t,e,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=Mr;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var wa=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}};wa.prototype.ValueTypeName="color";var Ta=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}};Ta.prototype.ValueTypeName="number";var Ea=class extends Ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)De.slerpFlat(r,0,o,l-a,o,l,c);return r}},to=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ea(this.times,this.values,this.getValueSize(),t)}};to.prototype.ValueTypeName="quaternion";to.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends mn{constructor(t,e,n){super(t,e,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=Mr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}};Aa.prototype.ValueTypeName="vector";var Ca=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},td=new Ca,Ra=class{constructor(t){this.manager=t!==void 0?t:td,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ra.DEFAULT_MATERIAL_NAME="__DEFAULT";var eo=class extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ji=class extends eo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},sh=new Zt,nf=new C,sf=new C,fh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gs,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;nf.setFromMatrixPosition(t.matrixWorld),e.position.copy(nf),sf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sf),e.updateMatrixWorld(),sh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var no=class extends Lr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},dh=class extends fh{constructor(){super(new no(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qi=class extends eo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new dh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ia=class extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Uh="\\[\\]\\.:\\/",B0=new RegExp("["+Uh+"]","g"),Nh="[^"+Uh+"]",z0="[^"+Uh.replace("\\.","")+"]",V0=/((?:WC+[\/:])*)/.source.replace("WC",Nh),G0=/(WCOD+)?/.source.replace("WCOD",z0),H0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nh),W0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nh),X0=new RegExp("^"+V0+G0+H0+W0+"$"),q0=["material","materials","bones","map"],ph=class{constructor(t,e,n){let s=n||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(B0,"")}static parseTrackName(t){let e=X0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);q0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=ph;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xy=new Float32Array(1);function Fh(i,t,e,n){let s=Y0(n);switch(e){case wh:return i*t;case qa:return i*t/s.components*s.byteLength;case Ya:return i*t/s.components*s.byteLength;case Za:return i*t*2/s.components*s.byteLength;case $a:return i*t*2/s.components*s.byteLength;case Th:return i*t*3/s.components*s.byteLength;case an:return i*t*4/s.components*s.byteLength;case Ja:return i*t*4/s.components*s.byteLength;case ro:case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ao:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ja:case tc:return Math.max(i,16)*Math.max(t,8)/4;case Ka:case Qa:return Math.max(i,8)*Math.max(t,8)/2;case ec:case nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case oc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case hc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case fc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case pc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case mc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case xc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _c:case yc:case vc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case bc:case Mc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Sc:case wc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Y0(i){switch(i){case Ln:case vh:return{byteLength:1,components:1};case $s:case bh:case is:return{byteLength:2,components:1};case Wa:case Xa:return{byteLength:2,components:4};case Li:case Ha:case Dn:return{byteLength:4,components:1};case Mh:case Sh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");function Sd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $0(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let _=u[p];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var J0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,K0=`#ifdef USE_ALPHAHASH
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
#endif`,j0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Q0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,em=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nm=`#ifdef USE_AOMAP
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
#endif`,im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sm=`#ifdef USE_BATCHING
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
#endif`,rm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,am=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lm=`#ifdef USE_IRIDESCENCE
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
#endif`,hm=`#ifdef USE_BUMPMAP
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
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_m=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ym=`#define PI 3.141592653589793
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
} // validated`,vm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bm=`vec3 transformedNormal = objectNormal;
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
#endif`,Mm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Em="gl_FragColor = linearToOutputTexel( gl_FragColor );",Am=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Im=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Um=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Om=`#ifdef USE_GRADIENTMAP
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
}`,km=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vm=`uniform bool receiveShadow;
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
#endif`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Hm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ym=`PhysicalMaterial material;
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
#endif`,Zm=`uniform sampler2D dfgLUT;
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
}`,$m=`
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
#endif`,Jm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Km=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ix=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rx=`#if defined( USE_POINTS_UV )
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
#endif`,ox=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ax=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ux=`#ifdef USE_MORPHTARGETS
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
#endif`,fx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,px=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_x=`#ifdef USE_NORMALMAP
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
#endif`,yx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ex=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ax=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ix=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Px=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ux=`float getShadowMask() {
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
}`,Nx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fx=`#ifdef USE_SKINNING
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
#endif`,Ox=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kx=`#ifdef USE_SKINNING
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
#endif`,Bx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hx=`#ifdef USE_TRANSMISSION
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
#endif`,Wx=`#ifdef USE_TRANSMISSION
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
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$x=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jx=`uniform sampler2D t2D;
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
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`#include <common>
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
}`,ng=`#if DEPTH_PACKING == 3200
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
}`,ig=`#define DISTANCE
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
}`,sg=`#define DISTANCE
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`uniform float scale;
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
}`,cg=`uniform vec3 diffuse;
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
}`,lg=`#include <common>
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
}`,hg=`uniform vec3 diffuse;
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
}`,ug=`#define LAMBERT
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
}`,fg=`#define LAMBERT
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
}`,dg=`#define MATCAP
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
}`,pg=`#define MATCAP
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
}`,mg=`#define NORMAL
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
}`,xg=`#define NORMAL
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
}`,gg=`#define PHONG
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
}`,_g=`#define PHONG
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
}`,yg=`#define STANDARD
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
}`,vg=`#define STANDARD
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
}`,bg=`#define TOON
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
}`,Mg=`#define TOON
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
}`,Sg=`uniform float size;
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
}`,wg=`uniform vec3 diffuse;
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
}`,Tg=`#include <common>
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
}`,Eg=`uniform vec3 color;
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
}`,Ag=`uniform float rotation;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:J0,alphahash_pars_fragment:K0,alphamap_fragment:j0,alphamap_pars_fragment:Q0,alphatest_fragment:tm,alphatest_pars_fragment:em,aomap_fragment:nm,aomap_pars_fragment:im,batching_pars_vertex:sm,batching_vertex:rm,begin_vertex:om,beginnormal_vertex:am,bsdfs:cm,iridescence_fragment:lm,bumpmap_pars_fragment:hm,clipping_planes_fragment:um,clipping_planes_pars_fragment:fm,clipping_planes_pars_vertex:dm,clipping_planes_vertex:pm,color_fragment:mm,color_pars_fragment:xm,color_pars_vertex:gm,color_vertex:_m,common:ym,cube_uv_reflection_fragment:vm,defaultnormal_vertex:bm,displacementmap_pars_vertex:Mm,displacementmap_vertex:Sm,emissivemap_fragment:wm,emissivemap_pars_fragment:Tm,colorspace_fragment:Em,colorspace_pars_fragment:Am,envmap_fragment:Cm,envmap_common_pars_fragment:Rm,envmap_pars_fragment:Im,envmap_pars_vertex:Pm,envmap_physical_pars_fragment:Gm,envmap_vertex:Lm,fog_vertex:Dm,fog_pars_vertex:Um,fog_fragment:Nm,fog_pars_fragment:Fm,gradientmap_pars_fragment:Om,lightmap_pars_fragment:km,lights_lambert_fragment:Bm,lights_lambert_pars_fragment:zm,lights_pars_begin:Vm,lights_toon_fragment:Hm,lights_toon_pars_fragment:Wm,lights_phong_fragment:Xm,lights_phong_pars_fragment:qm,lights_physical_fragment:Ym,lights_physical_pars_fragment:Zm,lights_fragment_begin:$m,lights_fragment_maps:Jm,lights_fragment_end:Km,logdepthbuf_fragment:jm,logdepthbuf_pars_fragment:Qm,logdepthbuf_pars_vertex:tx,logdepthbuf_vertex:ex,map_fragment:nx,map_pars_fragment:ix,map_particle_fragment:sx,map_particle_pars_fragment:rx,metalnessmap_fragment:ox,metalnessmap_pars_fragment:ax,morphinstance_vertex:cx,morphcolor_vertex:lx,morphnormal_vertex:hx,morphtarget_pars_vertex:ux,morphtarget_vertex:fx,normal_fragment_begin:dx,normal_fragment_maps:px,normal_pars_fragment:mx,normal_pars_vertex:xx,normal_vertex:gx,normalmap_pars_fragment:_x,clearcoat_normal_fragment_begin:yx,clearcoat_normal_fragment_maps:vx,clearcoat_pars_fragment:bx,iridescence_pars_fragment:Mx,opaque_fragment:Sx,packing:wx,premultiplied_alpha_fragment:Tx,project_vertex:Ex,dithering_fragment:Ax,dithering_pars_fragment:Cx,roughnessmap_fragment:Rx,roughnessmap_pars_fragment:Ix,shadowmap_pars_fragment:Px,shadowmap_pars_vertex:Lx,shadowmap_vertex:Dx,shadowmask_pars_fragment:Ux,skinbase_vertex:Nx,skinning_pars_vertex:Fx,skinning_vertex:Ox,skinnormal_vertex:kx,specularmap_fragment:Bx,specularmap_pars_fragment:zx,tonemapping_fragment:Vx,tonemapping_pars_fragment:Gx,transmission_fragment:Hx,transmission_pars_fragment:Wx,uv_pars_fragment:Xx,uv_pars_vertex:qx,uv_vertex:Yx,worldpos_vertex:Zx,background_vert:$x,background_frag:Jx,backgroundCube_vert:Kx,backgroundCube_frag:jx,cube_vert:Qx,cube_frag:tg,depth_vert:eg,depth_frag:ng,distanceRGBA_vert:ig,distanceRGBA_frag:sg,equirect_vert:rg,equirect_frag:og,linedashed_vert:ag,linedashed_frag:cg,meshbasic_vert:lg,meshbasic_frag:hg,meshlambert_vert:ug,meshlambert_frag:fg,meshmatcap_vert:dg,meshmatcap_frag:pg,meshnormal_vert:mg,meshnormal_frag:xg,meshphong_vert:gg,meshphong_frag:_g,meshphysical_vert:yg,meshphysical_frag:vg,meshtoon_vert:bg,meshtoon_frag:Mg,points_vert:Sg,points_frag:wg,shadow_vert:Tg,shadow_frag:Eg,sprite_vert:Ag,sprite_frag:Cg},lt={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Yn={basic:{uniforms:Ye([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:Ye([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:Ye([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:Ye([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:Ye([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:Ye([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:Ye([lt.points,lt.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:Ye([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:Ye([lt.common,lt.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:Ye([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:Ye([lt.sprite,lt.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:Ye([lt.common,lt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:Ye([lt.lights,lt.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};Yn.physical={uniforms:Ye([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var Tc={r:0,b:0,g:0},rs=new Ie,Rg=new Zt;function Ig(i,t,e,n,s,r,o){let a=new Mt(0),c=r===!0?0:1,l,h,u=null,f=0,p=null;function g(y){let S=y.isScene===!0?y.background:null;return S&&S.isTexture&&(S=(y.backgroundBlurriness>0?e:t).get(S)),S}function _(y){let S=!1,R=g(y);R===null?m(a,c):R&&R.isColor&&(m(R,1),S=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,S){let R=g(S);R&&(R.isCubeTexture||R.mapping===io)?(h===void 0&&(h=new Jt(new Gn(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:ss(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,L,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),rs.copy(S.backgroundRotation),rs.x*=-1,rs.y*=-1,rs.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Rg.makeRotationFromEuler(rs)),h.material.toneMapped=ie.getTransfer(R.colorSpace)!==oe,(u!==R||f!==R.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=R,f=R.version,p=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new Jt(new Wn(2,2),new bn({name:"BackgroundMaterial",uniforms:ss(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ie.getTransfer(R.colorSpace)!==oe,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||f!==R.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=R,f=R.version,p=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,S){y.getRGB(Tc,Lh(i)),n.buffers.color.setClear(Tc.r,Tc.g,Tc.b,S,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,S=1){a.set(y),c=S,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,m(a,c)},render:_,addToRenderList:x,dispose:b}}function Pg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,D,k,G,W){let Z=!1,q=u(G,k,D);r!==q&&(r=q,l(r.object)),Z=p(M,G,k,W),Z&&g(M,G,k,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,S(M,D,k,G),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,D,k){let G=k.wireframe===!0,W=n[M.id];W===void 0&&(W={},n[M.id]=W);let Z=W[D.id];Z===void 0&&(Z={},W[D.id]=Z);let q=Z[G];return q===void 0&&(q=f(c()),Z[G]=q),q}function f(M){let D=[],k=[],G=[];for(let W=0;W<e;W++)D[W]=0,k[W]=0,G[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:k,attributeDivisors:G,object:M,attributes:{},index:null}}function p(M,D,k,G){let W=r.attributes,Z=D.attributes,q=0,st=k.getAttributes();for(let X in st)if(st[X].location>=0){let at=W[X],Ct=Z[X];if(Ct===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(Ct=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(Ct=M.instanceColor)),at===void 0||at.attribute!==Ct||Ct&&at.data!==Ct.data)return!0;q++}return r.attributesNum!==q||r.index!==G}function g(M,D,k,G){let W={},Z=D.attributes,q=0,st=k.getAttributes();for(let X in st)if(st[X].location>=0){let at=Z[X];at===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(at=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(at=M.instanceColor));let Ct={};Ct.attribute=at,at&&at.data&&(Ct.data=at.data),W[X]=Ct,q++}r.attributes=W,r.attributesNum=q,r.index=G}function _(){let M=r.newAttributes;for(let D=0,k=M.length;D<k;D++)M[D]=0}function x(M){m(M,0)}function m(M,D){let k=r.newAttributes,G=r.enabledAttributes,W=r.attributeDivisors;k[M]=1,G[M]===0&&(i.enableVertexAttribArray(M),G[M]=1),W[M]!==D&&(i.vertexAttribDivisor(M,D),W[M]=D)}function b(){let M=r.newAttributes,D=r.enabledAttributes;for(let k=0,G=D.length;k<G;k++)D[k]!==M[k]&&(i.disableVertexAttribArray(k),D[k]=0)}function y(M,D,k,G,W,Z,q){q===!0?i.vertexAttribIPointer(M,D,k,W,Z):i.vertexAttribPointer(M,D,k,G,W,Z)}function S(M,D,k,G){_();let W=G.attributes,Z=k.getAttributes(),q=D.defaultAttributeValues;for(let st in Z){let X=Z[st];if(X.location>=0){let it=W[st];if(it===void 0&&(st==="instanceMatrix"&&M.instanceMatrix&&(it=M.instanceMatrix),st==="instanceColor"&&M.instanceColor&&(it=M.instanceColor)),it!==void 0){let at=it.normalized,Ct=it.itemSize,ne=t.get(it);if(ne===void 0)continue;let ce=ne.buffer,fe=ne.type,de=ne.bytesPerElement,$=fe===i.INT||fe===i.UNSIGNED_INT||it.gpuType===Ha;if(it.isInterleavedBufferAttribute){let j=it.data,xt=j.stride,zt=it.offset;if(j.isInstancedInterleavedBuffer){for(let Tt=0;Tt<X.locationSize;Tt++)m(X.location+Tt,j.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Tt=0;Tt<X.locationSize;Tt++)x(X.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let Tt=0;Tt<X.locationSize;Tt++)y(X.location+Tt,Ct/X.locationSize,fe,at,xt*de,(zt+Ct/X.locationSize*Tt)*de,$)}else{if(it.isInstancedBufferAttribute){for(let j=0;j<X.locationSize;j++)m(X.location+j,it.meshPerAttribute);M.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let j=0;j<X.locationSize;j++)x(X.location+j);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let j=0;j<X.locationSize;j++)y(X.location+j,Ct/X.locationSize,fe,at,Ct*de,Ct/X.locationSize*j*de,$)}}else if(q!==void 0){let at=q[st];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(X.location,at);break;case 3:i.vertexAttrib3fv(X.location,at);break;case 4:i.vertexAttrib4fv(X.location,at);break;default:i.vertexAttrib1fv(X.location,at)}}}}b()}function R(){F();for(let M in n){let D=n[M];for(let k in D){let G=D[k];for(let W in G)h(G[W].object),delete G[W];delete D[k]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let D=n[M.id];for(let k in D){let G=D[k];for(let W in G)h(G[W].object),delete G[W];delete D[k]}delete n[M.id]}function L(M){for(let D in n){let k=n[D];if(k[M.id]===void 0)continue;let G=k[M.id];for(let W in G)h(G[W].object),delete G[W];delete k[M.id]}}function F(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:T,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:L,initAttributes:_,enableAttribute:x,disableUnusedAttributes:b}}function Lg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function c(l,h,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Dg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==an&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let F=L===is&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==Ln&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Dn&&!F)}function c(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Dt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:S,vertexTextures:R,maxSamples:E}}function Ug(i){let t=this,e=null,n=0,s=!1,r=!1,o=new On,a=new Vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,_=u.clipIntersection,x=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!x)r?h(null):l();else{let b=r?0:n,y=b*4,S=m.clippingState||null;c.value=S,S=h(g,f,y,p);for(let R=0;R!==y;++R)S[R]=e[R];m.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,g){let _=u!==null?u.length:0,x=null;if(_!==0){if(x=c.value,g!==!0||x===null){let m=p+_*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(x===null||x.length<m)&&(x=new Float32Array(m));for(let y=0,S=p;y!==_;++y,S+=4)o.copy(u[y]).applyMatrix4(b,a),o.normal.toArray(x,S),x[S+3]=o.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,x}}function Ng(i){let t=new WeakMap;function e(o,a){return a===za?o.mapping=es:a===Va&&(o.mapping=ns),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===za||a===Va)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ca(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Di=4,ed=[.125,.215,.35,.446,.526,.582],as=20,Fg=512,lo=new no,nd=new Mt,Oh=null,kh=0,Bh=0,zh=!1,Og=new C,Ac=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Og}=r;Oh=this._renderer.getRenderTarget(),kh=this._renderer.getActiveCubeFace(),Bh=this._renderer.getActiveMipmapLevel(),zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Oh,kh,Bh),this._renderer.xr.enabled=zh,t.scissorTest=!1,Qs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===es||t.mapping===ns?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Oh=this._renderer.getRenderTarget(),kh=this._renderer.getActiveCubeFace(),Bh=this._renderer.getActiveMipmapLevel(),zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:je,minFilter:je,generateMipmaps:!1,type:is,format:an,colorSpace:Xi,depthBuffer:!1},s=id(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=id(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=kg(r)),this._blurMaterial=zg(r,t,e)}return s}_compileMaterial(t){let e=new Jt(new _e,t);this._renderer.compile(e,lo)}_sceneToCubeUV(t,e,n,s,r){let c=new ze(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(nd),u.toneMapping=fi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Jt(new Gn,new Ve({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,x=_.material,m=!1,b=t.background;b?b.isColor&&(x.color.copy(b),t.background=null,m=!0):(x.color.copy(nd),m=!0);for(let y=0;y<6;y++){let S=y%3;S===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):S===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let R=this._cubeSize;Qs(s,S*R,y>2?R:0,R,R),u.setRenderTarget(s),m&&u.render(_,c),u.render(t,c)}u.toneMapping=p,u.autoClear=f,t.background=b}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===es||t.mapping===ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Qs(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,lo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget;if(this._ggxMaterial===null){let b=3*Math.max(this._cubeSize,16),y=4*this._cubeSize;this._ggxMaterial=Bg(this._lodMax,b,y)}let o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let c=o.uniforms,l=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),f=.05+l*.95,p=u*f,{_lodMax:g}=this,_=this._sizeLods[n],x=3*_*(n>g-Di?n-g+Di:0),m=4*(this._cubeSize-_);c.envMap.value=t.texture,c.roughness.value=p,c.mipInt.value=g-e,Qs(r,x,m,3*_,2*_),s.setRenderTarget(r),s.render(a,lo),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=g-n,Qs(t,x,m,3*_,2*_),s.setRenderTarget(t),s.render(a,lo)}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&Wt("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[s];u.material=l;let f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*as-1),_=r/g,x=isFinite(r)?1+Math.floor(h*_):as;x>as&&Dt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${as}`);let m=[],b=0;for(let L=0;L<as;++L){let F=L/_,T=Math.exp(-F*F/2);m.push(T),L===0?b+=T:L<x&&(b+=2*T)}for(let L=0;L<m.length;L++)m[L]=m[L]/b;f.envMap.value=t.texture,f.samples.value=x,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let S=this._sizeLods[s],R=3*S*(s>y-Di?s-y+Di:0),E=4*(this._cubeSize-S);Qs(e,R,E,3*S,2*S),c.setRenderTarget(e),c.render(u,lo)}};function kg(i){let t=[],e=[],n=[],s=i,r=i-Di+1+ed.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Di?c=ed[o-i+Di-1]:o===0&&(c=0),e.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,x=2,m=1,b=new Float32Array(_*g*p),y=new Float32Array(x*g*p),S=new Float32Array(m*g*p);for(let E=0;E<p;E++){let L=E%3*2/3-1,F=E>2?0:-1,T=[L,F,0,L+2/3,F,0,L+2/3,F+1,0,L,F,0,L+2/3,F+1,0,L,F+1,0];b.set(T,_*g*E),y.set(f,x*g*E);let M=[E,E,E,E,E,E];S.set(M,m*g*E)}let R=new _e;R.setAttribute("position",new Ce(b,_)),R.setAttribute("uv",new Ce(y,x)),R.setAttribute("faceIndex",new Ce(S,m)),n.push(new Jt(R,null)),s>Di&&s--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function id(i,t,e){let n=new zn(i,t,e);return n.texture.mapping=io,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qs(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Bg(i,t,e){return new bn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Fg,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function zg(i,t,e){let n=new Float32Array(as),s=new C(0,1,0);return new bn({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function sd(){return new bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function rd(){return new bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Rc(){return`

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
	`}function Vg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===za||c===Va,h=c===es||c===ns;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Ac(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Ac(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Gg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ks("WebGLRenderer: "+n+" extension not supported."),s}}}function Hg(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let p in f)t.update(f[p],i.ARRAY_BUFFER)}function l(u){let f=[],p=u.index,g=u.attributes.position,_=0;if(p!==null){let b=p.array;_=p.version;for(let y=0,S=b.length;y<S;y+=3){let R=b[y+0],E=b[y+1],L=b[y+2];f.push(R,E,E,L,L,R)}}else if(g!==void 0){let b=g.array;_=g.version;for(let y=0,S=b.length/3-1;y<S;y+=3){let R=y+0,E=y+1,L=y+2;f.push(R,E,E,L,L,R)}}else return;let x=new(Ih(f)?Pr:Ir)(f,1);x.version=_;let m=r.get(u);m&&t.remove(m),r.set(u,x)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Wg(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*o),e.update(p,n,1)}function l(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*o,g),e.update(p,n,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let x=0;for(let m=0;m<g;m++)x+=p[m];e.update(x,n,1)}function u(f,p,g,_){if(g===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<f.length;m++)l(f[m]/o,p[m],_[m]);else{x.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,_,0,g);let m=0;for(let b=0;b<g;b++)m+=p[b]*_[b];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Xg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Wt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function qg(i,t,e){let n=new WeakMap,s=new Te;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let T=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],y=0;p===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let S=a.attributes.position.count*y,R=1;S>t.maxTextureSize&&(R=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let E=new Float32Array(S*R*4*u),L=new Ar(E,S,R,u);L.type=Dn,L.needsUpdate=!0;let F=y*4;for(let M=0;M<u;M++){let D=x[M],k=m[M],G=b[M],W=S*R*4*M;for(let Z=0;Z<D.count;Z++){let q=Z*F;p===!0&&(s.fromBufferAttribute(D,Z),E[W+q+0]=s.x,E[W+q+1]=s.y,E[W+q+2]=s.z,E[W+q+3]=0),g===!0&&(s.fromBufferAttribute(k,Z),E[W+q+4]=s.x,E[W+q+5]=s.y,E[W+q+6]=s.z,E[W+q+7]=0),_===!0&&(s.fromBufferAttribute(G,Z),E[W+q+8]=s.x,E[W+q+9]=s.y,E[W+q+10]=s.z,E[W+q+11]=G.itemSize===4?s.w:1)}}f={count:u,texture:L,size:new ct(S,R)},n.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Yg(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var wd=new Qe,od=new kr(1,1),Td=new Ar,Ed=new oa,Ad=new Dr,ad=[],cd=[],ld=new Float32Array(16),hd=new Float32Array(9),ud=new Float32Array(4);function er(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ad[s];if(r===void 0&&(r=new Float32Array(s),ad[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ue(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ne(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ic(i,t){let e=cd[t];e===void 0&&(e=new Int32Array(t),cd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Zg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function $g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2fv(this.addr,t),Ne(e,t)}}function Jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;i.uniform3fv(this.addr,t),Ne(e,t)}}function Kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4fv(this.addr,t),Ne(e,t)}}function jg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;ud.set(n),i.uniformMatrix2fv(this.addr,!1,ud),Ne(e,n)}}function Qg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;hd.set(n),i.uniformMatrix3fv(this.addr,!1,hd),Ne(e,n)}}function t_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;ld.set(n),i.uniformMatrix4fv(this.addr,!1,ld),Ne(e,n)}}function e_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function n_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2iv(this.addr,t),Ne(e,t)}}function i_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3iv(this.addr,t),Ne(e,t)}}function s_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4iv(this.addr,t),Ne(e,t)}}function r_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2uiv(this.addr,t),Ne(e,t)}}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3uiv(this.addr,t),Ne(e,t)}}function c_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4uiv(this.addr,t),Ne(e,t)}}function l_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(od.compareFunction=Ah,r=od):r=wd,e.setTexture2D(t||r,s)}function h_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ed,s)}function u_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ad,s)}function f_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Td,s)}function d_(i){switch(i){case 5126:return Zg;case 35664:return $g;case 35665:return Jg;case 35666:return Kg;case 35674:return jg;case 35675:return Qg;case 35676:return t_;case 5124:case 35670:return e_;case 35667:case 35671:return n_;case 35668:case 35672:return i_;case 35669:case 35673:return s_;case 5125:return r_;case 36294:return o_;case 36295:return a_;case 36296:return c_;case 35678:case 36198:case 36298:case 36306:case 35682:return l_;case 35679:case 36299:case 36307:return h_;case 35680:case 36300:case 36308:case 36293:return u_;case 36289:case 36303:case 36311:case 36292:return f_}}function p_(i,t){i.uniform1fv(this.addr,t)}function m_(i,t){let e=er(t,this.size,2);i.uniform2fv(this.addr,e)}function x_(i,t){let e=er(t,this.size,3);i.uniform3fv(this.addr,e)}function g_(i,t){let e=er(t,this.size,4);i.uniform4fv(this.addr,e)}function __(i,t){let e=er(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function y_(i,t){let e=er(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function v_(i,t){let e=er(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function b_(i,t){i.uniform1iv(this.addr,t)}function M_(i,t){i.uniform2iv(this.addr,t)}function S_(i,t){i.uniform3iv(this.addr,t)}function w_(i,t){i.uniform4iv(this.addr,t)}function T_(i,t){i.uniform1uiv(this.addr,t)}function E_(i,t){i.uniform2uiv(this.addr,t)}function A_(i,t){i.uniform3uiv(this.addr,t)}function C_(i,t){i.uniform4uiv(this.addr,t)}function R_(i,t,e){let n=this.cache,s=t.length,r=Ic(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||wd,r[o])}function I_(i,t,e){let n=this.cache,s=t.length,r=Ic(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ed,r[o])}function P_(i,t,e){let n=this.cache,s=t.length,r=Ic(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ad,r[o])}function L_(i,t,e){let n=this.cache,s=t.length,r=Ic(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Td,r[o])}function D_(i){switch(i){case 5126:return p_;case 35664:return m_;case 35665:return x_;case 35666:return g_;case 35674:return __;case 35675:return y_;case 35676:return v_;case 5124:case 35670:return b_;case 35667:case 35671:return M_;case 35668:case 35672:return S_;case 35669:case 35673:return w_;case 5125:return T_;case 36294:return E_;case 36295:return A_;case 36296:return C_;case 35678:case 36198:case 36298:case 36306:case 35682:return R_;case 35679:case 36299:case 36307:return I_;case 35680:case 36300:case 36308:case 36293:return P_;case 36289:case 36303:case 36311:case 36292:return L_}}var Gh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=d_(e.type)}},Hh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=D_(e.type)}},Wh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Vh=/(\w+)(\])?(\[|\.)?/g;function fd(i,t){i.seq.push(t),i.map[t.id]=t}function U_(i,t,e){let n=i.name,s=n.length;for(Vh.lastIndex=0;;){let r=Vh.exec(n),o=Vh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){fd(e,l===void 0?new Gh(a,i,t):new Hh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Wh(a),fd(e,u)),e=u}}}var tr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);U_(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function dd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var N_=37297,F_=0;function O_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var pd=new Vt;function k_(i){ie._getMatrix(pd,ie.workingColorSpace,i);let t=`mat3( ${pd.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case Sr:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function md(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+O_(i.getShaderSource(t),a)}else return r}function B_(i,t){let e=k_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function z_(i,t){let e;switch(t){case Af:e="Linear";break;case Cf:e="Reinhard";break;case Rf:e="Cineon";break;case If:e="ACESFilmic";break;case Lf:e="AgX";break;case Df:e="Neutral";break;case Pf:e="Custom";break;default:Dt("WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ec=new C;function V_(){ie.getLuminanceCoefficients(Ec);let i=Ec.x.toFixed(4),t=Ec.y.toFixed(4),e=Ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function H_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function W_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ho(i){return i!==""}function xd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var X_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xh(i){return i.replace(X_,Y_)}var q_=new Map;function Y_(i,t){let e=Ht[t];if(e===void 0){let n=q_.get(t);if(n!==void 0)e=Ht[n],Dt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Xh(e)}var Z_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _d(i){return i.replace(Z_,$_)}function $_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function J_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===xh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Pa?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xn&&(t="SHADOWMAP_TYPE_VSM"),t}function K_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case es:case ns:t="ENVMAP_TYPE_CUBE";break;case io:t="ENVMAP_TYPE_CUBE_UV";break}return t}function j_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ns&&(t="ENVMAP_MODE_REFRACTION"),t}function Q_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ba:t="ENVMAP_BLENDING_MULTIPLY";break;case Tf:t="ENVMAP_BLENDING_MIX";break;case Ef:t="ENVMAP_BLENDING_ADD";break}return t}function ty(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ey(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=J_(e),l=K_(e),h=j_(e),u=Q_(e),f=ty(e),p=G_(e),g=H_(r),_=s.createProgram(),x,m,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ho).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ho).join(`
`),m.length>0&&(m+=`
`)):(x=[yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),m=[yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?Ht.tonemapping_pars_fragment:"",e.toneMapping!==fi?z_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,B_("linearToOutputTexel",e.outputColorSpace),V_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ho).join(`
`)),o=Xh(o),o=xd(o,e),o=gd(o,e),a=Xh(a),a=xd(a,e),a=gd(a,e),o=_d(o),a=_d(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,x=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=b+x+o,S=b+m+a,R=dd(s,s.VERTEX_SHADER,y),E=dd(s,s.FRAGMENT_SHADER,S);s.attachShader(_,R),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function L(D){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(_)||"",G=s.getShaderInfoLog(R)||"",W=s.getShaderInfoLog(E)||"",Z=k.trim(),q=G.trim(),st=W.trim(),X=!0,it=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,R,E);else{let at=md(s,R,"vertex"),Ct=md(s,E,"fragment");Wt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Z+`
`+at+`
`+Ct)}else Z!==""?Dt("WebGLProgram: Program Info Log:",Z):(q===""||st==="")&&(it=!1);it&&(D.diagnostics={runnable:X,programLog:Z,vertexShader:{log:q,prefix:x},fragmentShader:{log:st,prefix:m}})}s.deleteShader(R),s.deleteShader(E),F=new tr(s,_),T=W_(s,_)}let F;this.getUniforms=function(){return F===void 0&&L(this),F};let T;this.getAttributes=function(){return T===void 0&&L(this),T};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,N_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=F_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=E,this}var ny=0,qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Yh(t),e.set(t,n)),n}},Yh=class{constructor(t){this.id=ny++,this.code=t,this.usedTimes=0}};function iy(i,t,e,n,s,r,o){let a=new Rr,c=new qh,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return l.add(T),T===0?"uv":`uv${T}`}function x(T,M,D,k,G){let W=k.fog,Z=G.geometry,q=T.isMeshStandardMaterial?k.environment:null,st=(T.isMeshStandardMaterial?e:t).get(T.envMap||q),X=st&&st.mapping===io?st.image.height:null,it=g[T.type];T.precision!==null&&(p=s.getMaxPrecision(T.precision),p!==T.precision&&Dt("WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));let at=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ct=at!==void 0?at.length:0,ne=0;Z.morphAttributes.position!==void 0&&(ne=1),Z.morphAttributes.normal!==void 0&&(ne=2),Z.morphAttributes.color!==void 0&&(ne=3);let ce,fe,de,$;if(it){let le=Yn[it];ce=le.vertexShader,fe=le.fragmentShader}else ce=T.vertexShader,fe=T.fragmentShader,c.update(T),de=c.getVertexShaderID(T),$=c.getFragmentShaderID(T);let j=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),zt=G.isInstancedMesh===!0,Tt=G.isBatchedMesh===!0,Kt=!!T.map,We=!!T.matcap,qt=!!st,ve=!!T.aoMap,I=!!T.lightMap,jt=!!T.bumpMap,Qt=!!T.normalMap,pe=!!T.displacementMap,bt=!!T.emissiveMap,be=!!T.metalnessMap,At=!!T.roughnessMap,Bt=T.anisotropy>0,A=T.clearcoat>0,v=T.dispersion>0,B=T.iridescence>0,Y=T.sheen>0,K=T.transmission>0,H=Bt&&!!T.anisotropyMap,wt=A&&!!T.clearcoatMap,ht=A&&!!T.clearcoatNormalMap,Rt=A&&!!T.clearcoatRoughnessMap,St=B&&!!T.iridescenceMap,Q=B&&!!T.iridescenceThicknessMap,nt=Y&&!!T.sheenColorMap,Ut=Y&&!!T.sheenRoughnessMap,Pt=!!T.specularMap,pt=!!T.specularColorMap,Ot=!!T.specularIntensityMap,P=K&&!!T.transmissionMap,ut=K&&!!T.thicknessMap,rt=!!T.gradientMap,ot=!!T.alphaMap,tt=T.alphaTest>0,J=!!T.alphaHash,yt=!!T.extensions,kt=fi;T.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(kt=i.toneMapping);let xe={shaderID:it,shaderType:T.type,shaderName:T.name,vertexShader:ce,fragmentShader:fe,defines:T.defines,customVertexShaderID:de,customFragmentShaderID:$,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:Tt,batchingColor:Tt&&G._colorsTexture!==null,instancing:zt,instancingColor:zt&&G.instanceColor!==null,instancingMorph:zt&&G.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Xi,alphaToCoverage:!!T.alphaToCoverage,map:Kt,matcap:We,envMap:qt,envMapMode:qt&&st.mapping,envMapCubeUVHeight:X,aoMap:ve,lightMap:I,bumpMap:jt,normalMap:Qt,displacementMap:f&&pe,emissiveMap:bt,normalMapObjectSpace:Qt&&T.normalMapType===Of,normalMapTangentSpace:Qt&&T.normalMapType===Eh,metalnessMap:be,roughnessMap:At,anisotropy:Bt,anisotropyMap:H,clearcoat:A,clearcoatMap:wt,clearcoatNormalMap:ht,clearcoatRoughnessMap:Rt,dispersion:v,iridescence:B,iridescenceMap:St,iridescenceThicknessMap:Q,sheen:Y,sheenColorMap:nt,sheenRoughnessMap:Ut,specularMap:Pt,specularColorMap:pt,specularIntensityMap:Ot,transmission:K,transmissionMap:P,thicknessMap:ut,gradientMap:rt,opaque:T.transparent===!1&&T.blending===Hi&&T.alphaToCoverage===!1,alphaMap:ot,alphaTest:tt,alphaHash:J,combine:T.combine,mapUv:Kt&&_(T.map.channel),aoMapUv:ve&&_(T.aoMap.channel),lightMapUv:I&&_(T.lightMap.channel),bumpMapUv:jt&&_(T.bumpMap.channel),normalMapUv:Qt&&_(T.normalMap.channel),displacementMapUv:pe&&_(T.displacementMap.channel),emissiveMapUv:bt&&_(T.emissiveMap.channel),metalnessMapUv:be&&_(T.metalnessMap.channel),roughnessMapUv:At&&_(T.roughnessMap.channel),anisotropyMapUv:H&&_(T.anisotropyMap.channel),clearcoatMapUv:wt&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:ht&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&_(T.sheenRoughnessMap.channel),specularMapUv:Pt&&_(T.specularMap.channel),specularColorMapUv:pt&&_(T.specularColorMap.channel),specularIntensityMapUv:Ot&&_(T.specularIntensityMap.channel),transmissionMapUv:P&&_(T.transmissionMap.channel),thicknessMapUv:ut&&_(T.thicknessMap.channel),alphaMapUv:ot&&_(T.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Qt||Bt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!Z.attributes.uv&&(Kt||ot),fog:!!W,useFog:T.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xt,skinning:G.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:ne,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:kt,decodeVideoTexture:Kt&&T.map.isVideoTexture===!0&&ie.getTransfer(T.map.colorSpace)===oe,decodeVideoTextureEmissive:bt&&T.emissiveMap.isVideoTexture===!0&&ie.getTransfer(T.emissiveMap.colorSpace)===oe,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===en,flipSided:T.side===tn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:yt&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&T.extensions.multiDraw===!0||Tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return xe.vertexUv1s=l.has(1),xe.vertexUv2s=l.has(2),xe.vertexUv3s=l.has(3),l.clear(),xe}function m(T){let M=[];if(T.shaderID?M.push(T.shaderID):(M.push(T.customVertexShaderID),M.push(T.customFragmentShaderID)),T.defines!==void 0)for(let D in T.defines)M.push(D),M.push(T.defines[D]);return T.isRawShaderMaterial===!1&&(b(M,T),y(M,T),M.push(i.outputColorSpace)),M.push(T.customProgramCacheKey),M.join()}function b(T,M){T.push(M.precision),T.push(M.outputColorSpace),T.push(M.envMapMode),T.push(M.envMapCubeUVHeight),T.push(M.mapUv),T.push(M.alphaMapUv),T.push(M.lightMapUv),T.push(M.aoMapUv),T.push(M.bumpMapUv),T.push(M.normalMapUv),T.push(M.displacementMapUv),T.push(M.emissiveMapUv),T.push(M.metalnessMapUv),T.push(M.roughnessMapUv),T.push(M.anisotropyMapUv),T.push(M.clearcoatMapUv),T.push(M.clearcoatNormalMapUv),T.push(M.clearcoatRoughnessMapUv),T.push(M.iridescenceMapUv),T.push(M.iridescenceThicknessMapUv),T.push(M.sheenColorMapUv),T.push(M.sheenRoughnessMapUv),T.push(M.specularMapUv),T.push(M.specularColorMapUv),T.push(M.specularIntensityMapUv),T.push(M.transmissionMapUv),T.push(M.thicknessMapUv),T.push(M.combine),T.push(M.fogExp2),T.push(M.sizeAttenuation),T.push(M.morphTargetsCount),T.push(M.morphAttributeCount),T.push(M.numDirLights),T.push(M.numPointLights),T.push(M.numSpotLights),T.push(M.numSpotLightMaps),T.push(M.numHemiLights),T.push(M.numRectAreaLights),T.push(M.numDirLightShadows),T.push(M.numPointLightShadows),T.push(M.numSpotLightShadows),T.push(M.numSpotLightShadowsWithMaps),T.push(M.numLightProbes),T.push(M.shadowMapType),T.push(M.toneMapping),T.push(M.numClippingPlanes),T.push(M.numClipIntersection),T.push(M.depthPacking)}function y(T,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),T.push(a.mask)}function S(T){let M=g[T.type],D;if(M){let k=Yn[M];D=Zf.clone(k.uniforms)}else D=T.uniforms;return D}function R(T,M){let D;for(let k=0,G=h.length;k<G;k++){let W=h[k];if(W.cacheKey===M){D=W,++D.usedTimes;break}}return D===void 0&&(D=new ey(i,M,T,r),h.push(D)),D}function E(T){if(--T.usedTimes===0){let M=h.indexOf(T);h[M]=h[h.length-1],h.pop(),T.destroy()}}function L(T){c.remove(T)}function F(){c.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:S,acquireProgram:R,releaseProgram:E,releaseShaderCache:L,programs:h,dispose:F}}function sy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ry(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function vd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function bd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,p,g,_,x){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:x},i[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=p,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=x),t++,m}function a(u,f,p,g,_,x){let m=o(u,f,p,g,_,x);p.transmission>0?n.push(m):p.transparent===!0?s.push(m):e.push(m)}function c(u,f,p,g,_,x){let m=o(u,f,p,g,_,x);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):e.unshift(m)}function l(u,f){e.length>1&&e.sort(u||ry),n.length>1&&n.sort(f||vd),s.length>1&&s.sort(f||vd)}function h(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function oy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new bd,i.set(n,[o])):s>=r.length?(o=new bd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function ay(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new Mt};break;case"SpotLight":e={position:new C,direction:new C,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":e={color:new Mt,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function cy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ly=0;function hy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function uy(i){let t=new ay,e=cy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);let s=new C,r=new Zt,o=new Zt;function a(l){let h=0,u=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let p=0,g=0,_=0,x=0,m=0,b=0,y=0,S=0,R=0,E=0,L=0;l.sort(hy);for(let T=0,M=l.length;T<M;T++){let D=l[T],k=D.color,G=D.intensity,W=D.distance,Z=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=k.r*G,u+=k.g*G,f+=k.b*G;else if(D.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(D.sh.coefficients[q],G);L++}else if(D.isDirectionalLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let st=D.shadow,X=e.get(D);X.shadowIntensity=st.intensity,X.shadowBias=st.bias,X.shadowNormalBias=st.normalBias,X.shadowRadius=st.radius,X.shadowMapSize=st.mapSize,n.directionalShadow[p]=X,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=D.shadow.matrix,b++}n.directional[p]=q,p++}else if(D.isSpotLight){let q=t.get(D);q.position.setFromMatrixPosition(D.matrixWorld),q.color.copy(k).multiplyScalar(G),q.distance=W,q.coneCos=Math.cos(D.angle),q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),q.decay=D.decay,n.spot[_]=q;let st=D.shadow;if(D.map&&(n.spotLightMap[R]=D.map,R++,st.updateMatrices(D),D.castShadow&&E++),n.spotLightMatrix[_]=st.matrix,D.castShadow){let X=e.get(D);X.shadowIntensity=st.intensity,X.shadowBias=st.bias,X.shadowNormalBias=st.normalBias,X.shadowRadius=st.radius,X.shadowMapSize=st.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=Z,S++}_++}else if(D.isRectAreaLight){let q=t.get(D);q.color.copy(k).multiplyScalar(G),q.halfWidth.set(D.width*.5,0,0),q.halfHeight.set(0,D.height*.5,0),n.rectArea[x]=q,x++}else if(D.isPointLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity),q.distance=D.distance,q.decay=D.decay,D.castShadow){let st=D.shadow,X=e.get(D);X.shadowIntensity=st.intensity,X.shadowBias=st.bias,X.shadowNormalBias=st.normalBias,X.shadowRadius=st.radius,X.shadowMapSize=st.mapSize,X.shadowCameraNear=st.camera.near,X.shadowCameraFar=st.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=D.shadow.matrix,y++}n.point[g]=q,g++}else if(D.isHemisphereLight){let q=t.get(D);q.skyColor.copy(D.color).multiplyScalar(G),q.groundColor.copy(D.groundColor).multiplyScalar(G),n.hemi[m]=q,m++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let F=n.hash;(F.directionalLength!==p||F.pointLength!==g||F.spotLength!==_||F.rectAreaLength!==x||F.hemiLength!==m||F.numDirectionalShadows!==b||F.numPointShadows!==y||F.numSpotShadows!==S||F.numSpotMaps!==R||F.numLightProbes!==L)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=x,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=S+R-E,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=L,F.directionalLength=p,F.pointLength=g,F.spotLength=_,F.rectAreaLength=x,F.hemiLength=m,F.numDirectionalShadows=b,F.numPointShadows=y,F.numSpotShadows=S,F.numSpotMaps=R,F.numLightProbes=L,n.version=ly++)}function c(l,h){let u=0,f=0,p=0,g=0,_=0,x=h.matrixWorldInverse;for(let m=0,b=l.length;m<b;m++){let y=l[m];if(y.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),u++}else if(y.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(x),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(x),p++}else if(y.isRectAreaLight){let S=n.rectArea[g];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(x),o.identity(),r.copy(y.matrixWorld),r.premultiply(x),o.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(x),f++}else if(y.isHemisphereLight){let S=n.hemi[_];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(x),_++}}}return{setup:a,setupView:c,state:n}}function Md(i){let t=new uy(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function fy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Md(i),t.set(s,[a])):r>=o.length?(a=new Md(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var dy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,py=`uniform sampler2D shadow_pass;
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
}`;function my(i,t,e){let n=new Gs,s=new ct,r=new ct,o=new Te,a=new ya({depthPacking:Ff}),c=new va,l={},h=e.maxTextureSize,u={[li]:tn,[tn]:li,[en]:en},f=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:dy,fragmentShader:py}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new _e;g.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Jt(g,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xh;let m=this.type;this.render=function(E,L,F){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;let T=i.getRenderTarget(),M=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),k=i.state;k.setBlending(qn),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let G=m!==Xn&&this.type===Xn,W=m===Xn&&this.type!==Xn;for(let Z=0,q=E.length;Z<q;Z++){let st=E[Z],X=st.shadow;if(X===void 0){Dt("WebGLShadowMap:",st,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let it=X.getFrameExtents();if(s.multiply(it),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,X.mapSize.y=r.y)),X.map===null||G===!0||W===!0){let Ct=this.type!==Xn?{minFilter:on,magFilter:on}:{};X.map!==null&&X.map.dispose(),X.map=new zn(s.x,s.y,Ct),X.map.texture.name=st.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let at=X.getViewportCount();for(let Ct=0;Ct<at;Ct++){let ne=X.getViewport(Ct);o.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),k.viewport(o),X.updateMatrices(st,Ct),n=X.getFrustum(),S(L,F,X.camera,st,this.type)}X.isPointLightShadow!==!0&&this.type===Xn&&b(X,F),X.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(T,M,D)};function b(E,L){let F=t.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new zn(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(L,null,F,f,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(L,null,F,p,_,null)}function y(E,L,F,T){let M=null,D=F.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)M=D;else if(M=F.isPointLight===!0?c:a,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let k=M.uuid,G=L.uuid,W=l[k];W===void 0&&(W={},l[k]=W);let Z=W[G];Z===void 0&&(Z=M.clone(),W[G]=Z,L.addEventListener("dispose",R)),M=Z}if(M.visible=L.visible,M.wireframe=L.wireframe,T===Xn?M.side=L.shadowSide!==null?L.shadowSide:L.side:M.side=L.shadowSide!==null?L.shadowSide:u[L.side],M.alphaMap=L.alphaMap,M.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,M.map=L.map,M.clipShadows=L.clipShadows,M.clippingPlanes=L.clippingPlanes,M.clipIntersection=L.clipIntersection,M.displacementMap=L.displacementMap,M.displacementScale=L.displacementScale,M.displacementBias=L.displacementBias,M.wireframeLinewidth=L.wireframeLinewidth,M.linewidth=L.linewidth,F.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let k=i.properties.get(M);k.light=F}return M}function S(E,L,F,T,M){if(E.visible===!1)return;if(E.layers.test(L.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Xn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,E.matrixWorld);let G=t.update(E),W=E.material;if(Array.isArray(W)){let Z=G.groups;for(let q=0,st=Z.length;q<st;q++){let X=Z[q],it=W[X.materialIndex];if(it&&it.visible){let at=y(E,it,T,M);E.onBeforeShadow(i,E,L,F,G,at,X),i.renderBufferDirect(F,null,G,at,E,X),E.onAfterShadow(i,E,L,F,G,at,X)}}}else if(W.visible){let Z=y(E,W,T,M);E.onBeforeShadow(i,E,L,F,G,Z,null),i.renderBufferDirect(F,null,G,Z,E,null),E.onAfterShadow(i,E,L,F,G,Z,null)}}let k=E.children;for(let G=0,W=k.length;G<W;G++)S(k[G],L,F,T,M)}function R(E){E.target.removeEventListener("dispose",R);for(let F in l){let T=l[F],M=E.target.uuid;M in T&&(T[M].dispose(),delete T[M])}}}var xy={[La]:Da,[Ua]:Oa,[Na]:ka,[Wi]:Fa,[Da]:La,[Oa]:Ua,[ka]:Na,[Fa]:Wi};function gy(i,t){function e(){let P=!1,ut=new Te,rt=null,ot=new Te(0,0,0,0);return{setMask:function(tt){rt!==tt&&!P&&(i.colorMask(tt,tt,tt,tt),rt=tt)},setLocked:function(tt){P=tt},setClear:function(tt,J,yt,kt,xe){xe===!0&&(tt*=kt,J*=kt,yt*=kt),ut.set(tt,J,yt,kt),ot.equals(ut)===!1&&(i.clearColor(tt,J,yt,kt),ot.copy(ut))},reset:function(){P=!1,rt=null,ot.set(-1,0,0,0)}}}function n(){let P=!1,ut=!1,rt=null,ot=null,tt=null;return{setReversed:function(J){if(ut!==J){let yt=t.get("EXT_clip_control");J?yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.ZERO_TO_ONE_EXT):yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.NEGATIVE_ONE_TO_ONE_EXT),ut=J;let kt=tt;tt=null,this.setClear(kt)}},getReversed:function(){return ut},setTest:function(J){J?j(i.DEPTH_TEST):xt(i.DEPTH_TEST)},setMask:function(J){rt!==J&&!P&&(i.depthMask(J),rt=J)},setFunc:function(J){if(ut&&(J=xy[J]),ot!==J){switch(J){case La:i.depthFunc(i.NEVER);break;case Da:i.depthFunc(i.ALWAYS);break;case Ua:i.depthFunc(i.LESS);break;case Wi:i.depthFunc(i.LEQUAL);break;case Na:i.depthFunc(i.EQUAL);break;case Fa:i.depthFunc(i.GEQUAL);break;case Oa:i.depthFunc(i.GREATER);break;case ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=J}},setLocked:function(J){P=J},setClear:function(J){tt!==J&&(ut&&(J=1-J),i.clearDepth(J),tt=J)},reset:function(){P=!1,rt=null,ot=null,tt=null,ut=!1}}}function s(){let P=!1,ut=null,rt=null,ot=null,tt=null,J=null,yt=null,kt=null,xe=null;return{setTest:function(le){P||(le?j(i.STENCIL_TEST):xt(i.STENCIL_TEST))},setMask:function(le){ut!==le&&!P&&(i.stencilMask(le),ut=le)},setFunc:function(le,Fn,Tn){(rt!==le||ot!==Fn||tt!==Tn)&&(i.stencilFunc(le,Fn,Tn),rt=le,ot=Fn,tt=Tn)},setOp:function(le,Fn,Tn){(J!==le||yt!==Fn||kt!==Tn)&&(i.stencilOp(le,Fn,Tn),J=le,yt=Fn,kt=Tn)},setLocked:function(le){P=le},setClear:function(le){xe!==le&&(i.clearStencil(le),xe=le)},reset:function(){P=!1,ut=null,rt=null,ot=null,tt=null,J=null,yt=null,kt=null,xe=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,_=!1,x=null,m=null,b=null,y=null,S=null,R=null,E=null,L=new Mt(0,0,0),F=0,T=!1,M=null,D=null,k=null,G=null,W=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,st=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(X)[1]),q=st>=1):X.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),q=st>=2);let it=null,at={},Ct=i.getParameter(i.SCISSOR_BOX),ne=i.getParameter(i.VIEWPORT),ce=new Te().fromArray(Ct),fe=new Te().fromArray(ne);function de(P,ut,rt,ot){let tt=new Uint8Array(4),J=i.createTexture();i.bindTexture(P,J),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let yt=0;yt<rt;yt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,tt):i.texImage2D(ut+yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,tt);return J}let $={};$[i.TEXTURE_2D]=de(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=de(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=de(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=de(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(Wi),jt(!1),Qt(mh),j(i.CULL_FACE),ve(qn);function j(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function xt(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function zt(P,ut){return u[P]!==ut?(i.bindFramebuffer(P,ut),u[P]=ut,P===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ut),P===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function Tt(P,ut){let rt=p,ot=!1;if(P){rt=f.get(ut),rt===void 0&&(rt=[],f.set(ut,rt));let tt=P.textures;if(rt.length!==tt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let J=0,yt=tt.length;J<yt;J++)rt[J]=i.COLOR_ATTACHMENT0+J;rt.length=tt.length,ot=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,ot=!0);ot&&i.drawBuffers(rt)}function Kt(P){return g!==P?(i.useProgram(P),g=P,!0):!1}let We={[Ai]:i.FUNC_ADD,[cf]:i.FUNC_SUBTRACT,[lf]:i.FUNC_REVERSE_SUBTRACT};We[hf]=i.MIN,We[uf]=i.MAX;let qt={[ff]:i.ZERO,[df]:i.ONE,[pf]:i.SRC_COLOR,[Qo]:i.SRC_ALPHA,[vf]:i.SRC_ALPHA_SATURATE,[_f]:i.DST_COLOR,[xf]:i.DST_ALPHA,[mf]:i.ONE_MINUS_SRC_COLOR,[ta]:i.ONE_MINUS_SRC_ALPHA,[yf]:i.ONE_MINUS_DST_COLOR,[gf]:i.ONE_MINUS_DST_ALPHA,[bf]:i.CONSTANT_COLOR,[Mf]:i.ONE_MINUS_CONSTANT_COLOR,[Sf]:i.CONSTANT_ALPHA,[wf]:i.ONE_MINUS_CONSTANT_ALPHA};function ve(P,ut,rt,ot,tt,J,yt,kt,xe,le){if(P===qn){_===!0&&(xt(i.BLEND),_=!1);return}if(_===!1&&(j(i.BLEND),_=!0),P!==af){if(P!==x||le!==T){if((m!==Ai||S!==Ai)&&(i.blendEquation(i.FUNC_ADD),m=Ai,S=Ai),le)switch(P){case Hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ts:i.blendFunc(i.ONE,i.ONE);break;case gh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _h:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Wt("WebGLState: Invalid blending: ",P);break}else switch(P){case Hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case gh:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _h:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",P);break}b=null,y=null,R=null,E=null,L.set(0,0,0),F=0,x=P,T=le}return}tt=tt||ut,J=J||rt,yt=yt||ot,(ut!==m||tt!==S)&&(i.blendEquationSeparate(We[ut],We[tt]),m=ut,S=tt),(rt!==b||ot!==y||J!==R||yt!==E)&&(i.blendFuncSeparate(qt[rt],qt[ot],qt[J],qt[yt]),b=rt,y=ot,R=J,E=yt),(kt.equals(L)===!1||xe!==F)&&(i.blendColor(kt.r,kt.g,kt.b,xe),L.copy(kt),F=xe),x=P,T=!1}function I(P,ut){P.side===en?xt(i.CULL_FACE):j(i.CULL_FACE);let rt=P.side===tn;ut&&(rt=!rt),jt(rt),P.blending===Hi&&P.transparent===!1?ve(qn):ve(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let ot=P.stencilWrite;a.setTest(ot),ot&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),bt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function jt(P){M!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),M=P)}function Qt(P){P!==rf?(j(i.CULL_FACE),P!==D&&(P===mh?i.cullFace(i.BACK):P===of?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xt(i.CULL_FACE),D=P}function pe(P){P!==k&&(q&&i.lineWidth(P),k=P)}function bt(P,ut,rt){P?(j(i.POLYGON_OFFSET_FILL),(G!==ut||W!==rt)&&(i.polygonOffset(ut,rt),G=ut,W=rt)):xt(i.POLYGON_OFFSET_FILL)}function be(P){P?j(i.SCISSOR_TEST):xt(i.SCISSOR_TEST)}function At(P){P===void 0&&(P=i.TEXTURE0+Z-1),it!==P&&(i.activeTexture(P),it=P)}function Bt(P,ut,rt){rt===void 0&&(it===null?rt=i.TEXTURE0+Z-1:rt=it);let ot=at[rt];ot===void 0&&(ot={type:void 0,texture:void 0},at[rt]=ot),(ot.type!==P||ot.texture!==ut)&&(it!==rt&&(i.activeTexture(rt),it=rt),i.bindTexture(P,ut||$[P]),ot.type=P,ot.texture=ut)}function A(){let P=at[it];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(P){P("WebGLState:",P)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(P){P("WebGLState:",P)}}function Y(){try{i.texSubImage2D(...arguments)}catch(P){P("WebGLState:",P)}}function K(){try{i.texSubImage3D(...arguments)}catch(P){P("WebGLState:",P)}}function H(){try{i.compressedTexSubImage2D(...arguments)}catch(P){P("WebGLState:",P)}}function wt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){P("WebGLState:",P)}}function ht(){try{i.texStorage2D(...arguments)}catch(P){P("WebGLState:",P)}}function Rt(){try{i.texStorage3D(...arguments)}catch(P){P("WebGLState:",P)}}function St(){try{i.texImage2D(...arguments)}catch(P){P("WebGLState:",P)}}function Q(){try{i.texImage3D(...arguments)}catch(P){P("WebGLState:",P)}}function nt(P){ce.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),ce.copy(P))}function Ut(P){fe.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),fe.copy(P))}function Pt(P,ut){let rt=l.get(ut);rt===void 0&&(rt=new WeakMap,l.set(ut,rt));let ot=rt.get(P);ot===void 0&&(ot=i.getUniformBlockIndex(ut,P.name),rt.set(P,ot))}function pt(P,ut){let ot=l.get(ut).get(P);c.get(ut)!==ot&&(i.uniformBlockBinding(ut,ot,P.__bindingPointIndex),c.set(ut,ot))}function Ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},it=null,at={},u={},f=new WeakMap,p=[],g=null,_=!1,x=null,m=null,b=null,y=null,S=null,R=null,E=null,L=new Mt(0,0,0),F=0,T=!1,M=null,D=null,k=null,G=null,W=null,ce.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:xt,bindFramebuffer:zt,drawBuffers:Tt,useProgram:Kt,setBlending:ve,setMaterial:I,setFlipSided:jt,setCullFace:Qt,setLineWidth:pe,setPolygonOffset:bt,setScissorTest:be,activeTexture:At,bindTexture:Bt,unbindTexture:A,compressedTexImage2D:v,compressedTexImage3D:B,texImage2D:St,texImage3D:Q,updateUBOMapping:Pt,uniformBlockBinding:pt,texStorage2D:ht,texStorage3D:Rt,texSubImage2D:Y,texSubImage3D:K,compressedTexSubImage2D:H,compressedTexSubImage3D:wt,scissor:nt,viewport:Ut,reset:Ot}}function _y(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ct,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,v){return p?new OffscreenCanvas(A,v):Tr("canvas")}function _(A,v,B){let Y=1,K=Bt(A);if((K.width>B||K.height>B)&&(Y=B/Math.max(K.width,K.height)),Y<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let H=Math.floor(Y*K.width),wt=Math.floor(Y*K.height);u===void 0&&(u=g(H,wt));let ht=v?g(H,wt):u;return ht.width=H,ht.height=wt,ht.getContext("2d").drawImage(A,0,0,H,wt),Dt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+H+"x"+wt+")."),ht}else return"data"in A&&Dt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),A;return A}function x(A){return A.generateMipmaps}function m(A){i.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(A,v,B,Y,K=!1){if(A!==null){if(i[A]!==void 0)return i[A];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let H=v;if(v===i.RED&&(B===i.FLOAT&&(H=i.R32F),B===i.HALF_FLOAT&&(H=i.R16F),B===i.UNSIGNED_BYTE&&(H=i.R8)),v===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(H=i.R8UI),B===i.UNSIGNED_SHORT&&(H=i.R16UI),B===i.UNSIGNED_INT&&(H=i.R32UI),B===i.BYTE&&(H=i.R8I),B===i.SHORT&&(H=i.R16I),B===i.INT&&(H=i.R32I)),v===i.RG&&(B===i.FLOAT&&(H=i.RG32F),B===i.HALF_FLOAT&&(H=i.RG16F),B===i.UNSIGNED_BYTE&&(H=i.RG8)),v===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(H=i.RG8UI),B===i.UNSIGNED_SHORT&&(H=i.RG16UI),B===i.UNSIGNED_INT&&(H=i.RG32UI),B===i.BYTE&&(H=i.RG8I),B===i.SHORT&&(H=i.RG16I),B===i.INT&&(H=i.RG32I)),v===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(H=i.RGB8UI),B===i.UNSIGNED_SHORT&&(H=i.RGB16UI),B===i.UNSIGNED_INT&&(H=i.RGB32UI),B===i.BYTE&&(H=i.RGB8I),B===i.SHORT&&(H=i.RGB16I),B===i.INT&&(H=i.RGB32I)),v===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),B===i.UNSIGNED_INT&&(H=i.RGBA32UI),B===i.BYTE&&(H=i.RGBA8I),B===i.SHORT&&(H=i.RGBA16I),B===i.INT&&(H=i.RGBA32I)),v===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(H=i.R11F_G11F_B10F)),v===i.RGBA){let wt=K?Sr:ie.getTransfer(Y);B===i.FLOAT&&(H=i.RGBA32F),B===i.HALF_FLOAT&&(H=i.RGBA16F),B===i.UNSIGNED_BYTE&&(H=wt===oe?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&t.get("EXT_color_buffer_float"),H}function S(A,v){let B;return A?v===null||v===Li||v===Js?B=i.DEPTH24_STENCIL8:v===Dn?B=i.DEPTH32F_STENCIL8:v===$s&&(B=i.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Li||v===Js?B=i.DEPTH_COMPONENT24:v===Dn?B=i.DEPTH_COMPONENT32F:v===$s&&(B=i.DEPTH_COMPONENT16),B}function R(A,v){return x(A)===!0||A.isFramebufferTexture&&A.minFilter!==on&&A.minFilter!==je?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function E(A){let v=A.target;v.removeEventListener("dispose",E),F(v),v.isVideoTexture&&h.delete(v)}function L(A){let v=A.target;v.removeEventListener("dispose",L),M(v)}function F(A){let v=n.get(A);if(v.__webglInit===void 0)return;let B=A.source,Y=f.get(B);if(Y){let K=Y[v.__cacheKey];K.usedTimes--,K.usedTimes===0&&T(A),Object.keys(Y).length===0&&f.delete(B)}n.remove(A)}function T(A){let v=n.get(A);i.deleteTexture(v.__webglTexture);let B=A.source,Y=f.get(B);delete Y[v.__cacheKey],o.memory.textures--}function M(A){let v=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(v.__webglFramebuffer[Y]))for(let K=0;K<v.__webglFramebuffer[Y].length;K++)i.deleteFramebuffer(v.__webglFramebuffer[Y][K]);else i.deleteFramebuffer(v.__webglFramebuffer[Y]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Y])}else{if(Array.isArray(v.__webglFramebuffer))for(let Y=0;Y<v.__webglFramebuffer.length;Y++)i.deleteFramebuffer(v.__webglFramebuffer[Y]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Y=0;Y<v.__webglColorRenderbuffer.length;Y++)v.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Y]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let B=A.textures;for(let Y=0,K=B.length;Y<K;Y++){let H=n.get(B[Y]);H.__webglTexture&&(i.deleteTexture(H.__webglTexture),o.memory.textures--),n.remove(B[Y])}n.remove(A)}let D=0;function k(){D=0}function G(){let A=D;return A>=s.maxTextures&&Dt("WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),D+=1,A}function W(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function Z(A,v){let B=n.get(A);if(A.isVideoTexture&&be(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){let Y=A.image;if(Y===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{$(B,A,v);return}}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+v)}function q(A,v){let B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){$(B,A,v);return}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+v)}function st(A,v){let B=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){$(B,A,v);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+v)}function X(A,v){let B=n.get(A);if(A.version>0&&B.__version!==A.version){j(B,A,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+v)}let it={[Ns]:i.REPEAT,[kn]:i.CLAMP_TO_EDGE,[ea]:i.MIRRORED_REPEAT},at={[on]:i.NEAREST,[Uf]:i.NEAREST_MIPMAP_NEAREST,[so]:i.NEAREST_MIPMAP_LINEAR,[je]:i.LINEAR,[Ga]:i.LINEAR_MIPMAP_NEAREST,[Pi]:i.LINEAR_MIPMAP_LINEAR},Ct={[kf]:i.NEVER,[Wf]:i.ALWAYS,[Bf]:i.LESS,[Ah]:i.LEQUAL,[zf]:i.EQUAL,[Hf]:i.GEQUAL,[Vf]:i.GREATER,[Gf]:i.NOTEQUAL};function ne(A,v){if(v.type===Dn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===je||v.magFilter===Ga||v.magFilter===so||v.magFilter===Pi||v.minFilter===je||v.minFilter===Ga||v.minFilter===so||v.minFilter===Pi)&&Dt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,it[v.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,it[v.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,it[v.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,at[v.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,at[v.minFilter]),v.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Ct[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===on||v.minFilter!==so&&v.minFilter!==Pi||v.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ce(A,v){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",E));let Y=v.source,K=f.get(Y);K===void 0&&(K={},f.set(Y,K));let H=W(v);if(H!==A.__cacheKey){K[H]===void 0&&(K[H]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),K[H].usedTimes++;let wt=K[A.__cacheKey];wt!==void 0&&(K[A.__cacheKey].usedTimes--,wt.usedTimes===0&&T(v)),A.__cacheKey=H,A.__webglTexture=K[H].texture}return B}function fe(A,v,B){return Math.floor(Math.floor(A/B)/v)}function de(A,v,B,Y){let H=A.updateRanges;if(H.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,B,Y,v.data);else{H.sort((Q,nt)=>Q.start-nt.start);let wt=0;for(let Q=1;Q<H.length;Q++){let nt=H[wt],Ut=H[Q],Pt=nt.start+nt.count,pt=fe(Ut.start,v.width,4),Ot=fe(nt.start,v.width,4);Ut.start<=Pt+1&&pt===Ot&&fe(Ut.start+Ut.count-1,v.width,4)===pt?nt.count=Math.max(nt.count,Ut.start+Ut.count-nt.start):(++wt,H[wt]=Ut)}H.length=wt+1;let ht=i.getParameter(i.UNPACK_ROW_LENGTH),Rt=i.getParameter(i.UNPACK_SKIP_PIXELS),St=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Q=0,nt=H.length;Q<nt;Q++){let Ut=H[Q],Pt=Math.floor(Ut.start/4),pt=Math.ceil(Ut.count/4),Ot=Pt%v.width,P=Math.floor(Pt/v.width),ut=pt,rt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ot),i.pixelStorei(i.UNPACK_SKIP_ROWS,P),e.texSubImage2D(i.TEXTURE_2D,0,Ot,P,ut,rt,B,Y,v.data)}A.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ht),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),i.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function $(A,v,B){let Y=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Y=i.TEXTURE_3D);let K=ce(A,v),H=v.source;e.bindTexture(Y,A.__webglTexture,i.TEXTURE0+B);let wt=n.get(H);if(H.version!==wt.__version||K===!0){e.activeTexture(i.TEXTURE0+B);let ht=ie.getPrimaries(ie.workingColorSpace),Rt=v.colorSpace===di?null:ie.getPrimaries(v.colorSpace),St=v.colorSpace===di||ht===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let Q=_(v.image,!1,s.maxTextureSize);Q=At(v,Q);let nt=r.convert(v.format,v.colorSpace),Ut=r.convert(v.type),Pt=y(v.internalFormat,nt,Ut,v.colorSpace,v.isVideoTexture);ne(Y,v);let pt,Ot=v.mipmaps,P=v.isVideoTexture!==!0,ut=wt.__version===void 0||K===!0,rt=H.dataReady,ot=R(v,Q);if(v.isDepthTexture)Pt=S(v.format===Ks,v.type),ut&&(P?e.texStorage2D(i.TEXTURE_2D,1,Pt,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,Pt,Q.width,Q.height,0,nt,Ut,null));else if(v.isDataTexture)if(Ot.length>0){P&&ut&&e.texStorage2D(i.TEXTURE_2D,ot,Pt,Ot[0].width,Ot[0].height);for(let tt=0,J=Ot.length;tt<J;tt++)pt=Ot[tt],P?rt&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,pt.width,pt.height,nt,Ut,pt.data):e.texImage2D(i.TEXTURE_2D,tt,Pt,pt.width,pt.height,0,nt,Ut,pt.data);v.generateMipmaps=!1}else P?(ut&&e.texStorage2D(i.TEXTURE_2D,ot,Pt,Q.width,Q.height),rt&&de(v,Q,nt,Ut)):e.texImage2D(i.TEXTURE_2D,0,Pt,Q.width,Q.height,0,nt,Ut,Q.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){P&&ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,Pt,Ot[0].width,Ot[0].height,Q.depth);for(let tt=0,J=Ot.length;tt<J;tt++)if(pt=Ot[tt],v.format!==an)if(nt!==null)if(P){if(rt)if(v.layerUpdates.size>0){let yt=Fh(pt.width,pt.height,v.format,v.type);for(let kt of v.layerUpdates){let xe=pt.data.subarray(kt*yt/pt.data.BYTES_PER_ELEMENT,(kt+1)*yt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,kt,pt.width,pt.height,1,nt,xe)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,pt.width,pt.height,Q.depth,nt,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,Pt,pt.width,pt.height,Q.depth,0,pt.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?rt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,pt.width,pt.height,Q.depth,nt,Ut,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,Pt,pt.width,pt.height,Q.depth,0,nt,Ut,pt.data)}else{P&&ut&&e.texStorage2D(i.TEXTURE_2D,ot,Pt,Ot[0].width,Ot[0].height);for(let tt=0,J=Ot.length;tt<J;tt++)pt=Ot[tt],v.format!==an?nt!==null?P?rt&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,pt.width,pt.height,nt,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,Pt,pt.width,pt.height,0,pt.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?rt&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,pt.width,pt.height,nt,Ut,pt.data):e.texImage2D(i.TEXTURE_2D,tt,Pt,pt.width,pt.height,0,nt,Ut,pt.data)}else if(v.isDataArrayTexture)if(P){if(ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,Pt,Q.width,Q.height,Q.depth),rt)if(v.layerUpdates.size>0){let tt=Fh(Q.width,Q.height,v.format,v.type);for(let J of v.layerUpdates){let yt=Q.data.subarray(J*tt/Q.data.BYTES_PER_ELEMENT,(J+1)*tt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,Q.width,Q.height,1,nt,Ut,yt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,nt,Ut,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Pt,Q.width,Q.height,Q.depth,0,nt,Ut,Q.data);else if(v.isData3DTexture)P?(ut&&e.texStorage3D(i.TEXTURE_3D,ot,Pt,Q.width,Q.height,Q.depth),rt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,nt,Ut,Q.data)):e.texImage3D(i.TEXTURE_3D,0,Pt,Q.width,Q.height,Q.depth,0,nt,Ut,Q.data);else if(v.isFramebufferTexture){if(ut)if(P)e.texStorage2D(i.TEXTURE_2D,ot,Pt,Q.width,Q.height);else{let tt=Q.width,J=Q.height;for(let yt=0;yt<ot;yt++)e.texImage2D(i.TEXTURE_2D,yt,Pt,tt,J,0,nt,Ut,null),tt>>=1,J>>=1}}else if(Ot.length>0){if(P&&ut){let tt=Bt(Ot[0]);e.texStorage2D(i.TEXTURE_2D,ot,Pt,tt.width,tt.height)}for(let tt=0,J=Ot.length;tt<J;tt++)pt=Ot[tt],P?rt&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,nt,Ut,pt):e.texImage2D(i.TEXTURE_2D,tt,Pt,nt,Ut,pt);v.generateMipmaps=!1}else if(P){if(ut){let tt=Bt(Q);e.texStorage2D(i.TEXTURE_2D,ot,Pt,tt.width,tt.height)}rt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,nt,Ut,Q)}else e.texImage2D(i.TEXTURE_2D,0,Pt,nt,Ut,Q);x(v)&&m(Y),wt.__version=H.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function j(A,v,B){if(v.image.length!==6)return;let Y=ce(A,v),K=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+B);let H=n.get(K);if(K.version!==H.__version||Y===!0){e.activeTexture(i.TEXTURE0+B);let wt=ie.getPrimaries(ie.workingColorSpace),ht=v.colorSpace===di?null:ie.getPrimaries(v.colorSpace),Rt=v.colorSpace===di||wt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let St=v.isCompressedTexture||v.image[0].isCompressedTexture,Q=v.image[0]&&v.image[0].isDataTexture,nt=[];for(let J=0;J<6;J++)!St&&!Q?nt[J]=_(v.image[J],!0,s.maxCubemapSize):nt[J]=Q?v.image[J].image:v.image[J],nt[J]=At(v,nt[J]);let Ut=nt[0],Pt=r.convert(v.format,v.colorSpace),pt=r.convert(v.type),Ot=y(v.internalFormat,Pt,pt,v.colorSpace),P=v.isVideoTexture!==!0,ut=H.__version===void 0||Y===!0,rt=K.dataReady,ot=R(v,Ut);ne(i.TEXTURE_CUBE_MAP,v);let tt;if(St){P&&ut&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Ot,Ut.width,Ut.height);for(let J=0;J<6;J++){tt=nt[J].mipmaps;for(let yt=0;yt<tt.length;yt++){let kt=tt[yt];v.format!==an?Pt!==null?P?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt,0,0,kt.width,kt.height,Pt,kt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt,Ot,kt.width,kt.height,0,kt.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt,0,0,kt.width,kt.height,Pt,pt,kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt,Ot,kt.width,kt.height,0,Pt,pt,kt.data)}}}else{if(tt=v.mipmaps,P&&ut){tt.length>0&&ot++;let J=Bt(nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Ot,J.width,J.height)}for(let J=0;J<6;J++)if(Q){P?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,nt[J].width,nt[J].height,Pt,pt,nt[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ot,nt[J].width,nt[J].height,0,Pt,pt,nt[J].data);for(let yt=0;yt<tt.length;yt++){let xe=tt[yt].image[J].image;P?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt+1,0,0,xe.width,xe.height,Pt,pt,xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt+1,Ot,xe.width,xe.height,0,Pt,pt,xe.data)}}else{P?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Pt,pt,nt[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ot,Pt,pt,nt[J]);for(let yt=0;yt<tt.length;yt++){let kt=tt[yt];P?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt+1,0,0,Pt,pt,kt.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,yt+1,Ot,Pt,pt,kt.image[J])}}}x(v)&&m(i.TEXTURE_CUBE_MAP),H.__version=K.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function xt(A,v,B,Y,K,H){let wt=r.convert(B.format,B.colorSpace),ht=r.convert(B.type),Rt=y(B.internalFormat,wt,ht,B.colorSpace),St=n.get(v),Q=n.get(B);if(Q.__renderTarget=v,!St.__hasExternalTextures){let nt=Math.max(1,v.width>>H),Ut=Math.max(1,v.height>>H);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,H,Rt,nt,Ut,v.depth,0,wt,ht,null):e.texImage2D(K,H,Rt,nt,Ut,0,wt,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),bt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,K,Q.__webglTexture,0,pe(v)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,K,Q.__webglTexture,H),e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(A,v,B){if(i.bindRenderbuffer(i.RENDERBUFFER,A),v.depthBuffer){let Y=v.depthTexture,K=Y&&Y.isDepthTexture?Y.type:null,H=S(v.stencilBuffer,K),wt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=pe(v);bt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,H,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,H,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,H,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,A)}else{let Y=v.textures;for(let K=0;K<Y.length;K++){let H=Y[K],wt=r.convert(H.format,H.colorSpace),ht=r.convert(H.type),Rt=y(H.internalFormat,wt,ht,H.colorSpace),St=pe(v);B&&bt(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,Rt,v.width,v.height):bt(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,Rt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Tt(A,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(v.depthTexture);Y.__renderTarget=v,(!Y.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Z(v.depthTexture,0);let K=Y.__webglTexture,H=pe(v);if(v.depthTexture.format===Fs)bt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(v.depthTexture.format===Ks)bt(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Kt(A){let v=n.get(A),B=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let Y=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Y){let K=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Y.removeEventListener("dispose",K)};Y.addEventListener("dispose",K),v.__depthDisposeCallback=K}v.__boundDepthTexture=Y}if(A.depthTexture&&!v.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let Y=A.texture.mipmaps;Y&&Y.length>0?Tt(v.__webglFramebuffer[0],A):Tt(v.__webglFramebuffer,A)}else if(B){v.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[Y]),v.__webglDepthbuffer[Y]===void 0)v.__webglDepthbuffer[Y]=i.createRenderbuffer(),zt(v.__webglDepthbuffer[Y],A,!1);else{let K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=v.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,H)}}else{let Y=A.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),zt(v.__webglDepthbuffer,A,!1);else{let K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,H)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function We(A,v,B){let Y=n.get(A);v!==void 0&&xt(Y.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Kt(A)}function qt(A){let v=A.texture,B=n.get(A),Y=n.get(v);A.addEventListener("dispose",L);let K=A.textures,H=A.isWebGLCubeRenderTarget===!0,wt=K.length>1;if(wt||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=v.version,o.memory.textures++),H){B.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(v.mipmaps&&v.mipmaps.length>0){B.__webglFramebuffer[ht]=[];for(let Rt=0;Rt<v.mipmaps.length;Rt++)B.__webglFramebuffer[ht][Rt]=i.createFramebuffer()}else B.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){B.__webglFramebuffer=[];for(let ht=0;ht<v.mipmaps.length;ht++)B.__webglFramebuffer[ht]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(wt)for(let ht=0,Rt=K.length;ht<Rt;ht++){let St=n.get(K[ht]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&bt(A)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ht=0;ht<K.length;ht++){let Rt=K[ht];B.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[ht]);let St=r.convert(Rt.format,Rt.colorSpace),Q=r.convert(Rt.type),nt=y(Rt.internalFormat,St,Q,Rt.colorSpace,A.isXRRenderTarget===!0),Ut=pe(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,nt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,B.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),zt(B.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(H){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),ne(i.TEXTURE_CUBE_MAP,v);for(let ht=0;ht<6;ht++)if(v.mipmaps&&v.mipmaps.length>0)for(let Rt=0;Rt<v.mipmaps.length;Rt++)xt(B.__webglFramebuffer[ht][Rt],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Rt);else xt(B.__webglFramebuffer[ht],A,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);x(v)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let ht=0,Rt=K.length;ht<Rt;ht++){let St=K[ht],Q=n.get(St),nt=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(nt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,Q.__webglTexture),ne(nt,St),xt(B.__webglFramebuffer,A,St,i.COLOR_ATTACHMENT0+ht,nt,0),x(St)&&m(nt)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ht=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,Y.__webglTexture),ne(ht,v),v.mipmaps&&v.mipmaps.length>0)for(let Rt=0;Rt<v.mipmaps.length;Rt++)xt(B.__webglFramebuffer[Rt],A,v,i.COLOR_ATTACHMENT0,ht,Rt);else xt(B.__webglFramebuffer,A,v,i.COLOR_ATTACHMENT0,ht,0);x(v)&&m(ht),e.unbindTexture()}A.depthBuffer&&Kt(A)}function ve(A){let v=A.textures;for(let B=0,Y=v.length;B<Y;B++){let K=v[B];if(x(K)){let H=b(A),wt=n.get(K).__webglTexture;e.bindTexture(H,wt),m(H),e.unbindTexture()}}}let I=[],jt=[];function Qt(A){if(A.samples>0){if(bt(A)===!1){let v=A.textures,B=A.width,Y=A.height,K=i.COLOR_BUFFER_BIT,H=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(A),ht=v.length>1;if(ht)for(let St=0;St<v.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer);let Rt=A.texture.mipmaps;Rt&&Rt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let St=0;St<v.length;St++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[St]);let Q=n.get(v[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Q,0)}i.blitFramebuffer(0,0,B,Y,0,0,B,Y,K,i.NEAREST),c===!0&&(I.length=0,jt.length=0,I.push(i.COLOR_ATTACHMENT0+St),A.depthBuffer&&A.resolveDepthBuffer===!1&&(I.push(H),jt.push(H),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,jt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,I))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let St=0;St<v.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,wt.__webglColorRenderbuffer[St]);let Q=n.get(v[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,Q,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let v=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function pe(A){return Math.min(s.maxSamples,A.samples)}function bt(A){let v=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function be(A){let v=o.render.frame;h.get(A)!==v&&(h.set(A,v),A.update())}function At(A,v){let B=A.colorSpace,Y=A.format,K=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==Xi&&B!==di&&(ie.getTransfer(B)===oe?(Y!==an||K!==Ln)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",B)),v}function Bt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=k,this.setTexture2D=Z,this.setTexture2DArray=q,this.setTexture3D=st,this.setTextureCube=X,this.rebindTextures=We,this.setupRenderTarget=qt,this.updateRenderTargetMipmap=ve,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=bt}function yy(i,t){function e(n,s=di){let r,o=ie.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===Wa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Sh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===vh)return i.BYTE;if(n===bh)return i.SHORT;if(n===$s)return i.UNSIGNED_SHORT;if(n===Ha)return i.INT;if(n===Li)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===is)return i.HALF_FLOAT;if(n===wh)return i.ALPHA;if(n===Th)return i.RGB;if(n===an)return i.RGBA;if(n===Fs)return i.DEPTH_COMPONENT;if(n===Ks)return i.DEPTH_STENCIL;if(n===qa)return i.RED;if(n===Ya)return i.RED_INTEGER;if(n===Za)return i.RG;if(n===$a)return i.RG_INTEGER;if(n===Ja)return i.RGBA_INTEGER;if(n===ro||n===oo||n===ao||n===co)if(o===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ka||n===ja||n===Qa||n===tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ec||n===nc||n===ic)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ec||n===nc)return o===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ic)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sc||n===rc||n===oc||n===ac||n===cc||n===lc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===xc||n===gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ac)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_c||n===yc||n===vc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===_c)return o===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bc||n===Mc||n===Sc||n===wc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===bc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var vy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,by=`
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

}`,Zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Br(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new bn({vertexShader:vy,fragmentShader:by,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new Wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$h=class extends hi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,g=null,_=typeof XRWebGLBinding<"u",x=new Zh,m={},b=e.getContextAttributes(),y=null,S=null,R=[],E=[],L=new ct,F=null,T=new ze;T.viewport=new Te;let M=new ze;M.viewport=new Te;let D=[T,M],k=new Ia,G=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let j=R[$];return j===void 0&&(j=new Vs,R[$]=j),j.getTargetRaySpace()},this.getControllerGrip=function($){let j=R[$];return j===void 0&&(j=new Vs,R[$]=j),j.getGripSpace()},this.getHand=function($){let j=R[$];return j===void 0&&(j=new Vs,R[$]=j),j.getHandSpace()};function Z($){let j=E.indexOf($.inputSource);if(j===-1)return;let xt=R[j];xt!==void 0&&(xt.update($.inputSource,$.frame,l||o),xt.dispatchEvent({type:$.type,data:$.inputSource}))}function q(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",st);for(let $=0;$<R.length;$++){let j=E[$];j!==null&&(E[$]=null,R[$].disconnect(j))}G=null,W=null,x.reset();for(let $ in m)delete m[$];t.setRenderTarget(y),p=null,f=null,u=null,s=null,S=null,de.stop(),n.isPresenting=!1,t.setPixelRatio(F),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",q),s.addEventListener("inputsourceschange",st),b.xrCompatible!==!0&&await e.makeXRCompatible(),F=t.getPixelRatio(),t.getSize(L),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,zt=null,Tt=null;b.depth&&(Tt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=b.stencil?Ks:Fs,zt=b.stencil?Js:Li);let Kt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Kt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new zn(f.textureWidth,f.textureHeight,{format:an,type:Ln,depthTexture:new kr(f.textureWidth,f.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let xt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new zn(p.framebufferWidth,p.framebufferHeight,{format:an,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),de.setContext(s),de.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function st($){for(let j=0;j<$.removed.length;j++){let xt=$.removed[j],zt=E.indexOf(xt);zt>=0&&(E[zt]=null,R[zt].disconnect(xt))}for(let j=0;j<$.added.length;j++){let xt=$.added[j],zt=E.indexOf(xt);if(zt===-1){for(let Kt=0;Kt<R.length;Kt++)if(Kt>=E.length){E.push(xt),zt=Kt;break}else if(E[Kt]===null){E[Kt]=xt,zt=Kt;break}if(zt===-1)break}let Tt=R[zt];Tt&&Tt.connect(xt)}}let X=new C,it=new C;function at($,j,xt){X.setFromMatrixPosition(j.matrixWorld),it.setFromMatrixPosition(xt.matrixWorld);let zt=X.distanceTo(it),Tt=j.projectionMatrix.elements,Kt=xt.projectionMatrix.elements,We=Tt[14]/(Tt[10]-1),qt=Tt[14]/(Tt[10]+1),ve=(Tt[9]+1)/Tt[5],I=(Tt[9]-1)/Tt[5],jt=(Tt[8]-1)/Tt[0],Qt=(Kt[8]+1)/Kt[0],pe=We*jt,bt=We*Qt,be=zt/(-jt+Qt),At=be*-jt;if(j.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(At),$.translateZ(be),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Tt[10]===-1)$.projectionMatrix.copy(j.projectionMatrix),$.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Bt=We+be,A=qt+be,v=pe-At,B=bt+(zt-At),Y=ve*qt/A*Bt,K=I*qt/A*Bt;$.projectionMatrix.makePerspective(v,B,Y,K,Bt,A),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Ct($,j){j===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(j.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let j=$.near,xt=$.far;x.texture!==null&&(x.depthNear>0&&(j=x.depthNear),x.depthFar>0&&(xt=x.depthFar)),k.near=M.near=T.near=j,k.far=M.far=T.far=xt,(G!==k.near||W!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),G=k.near,W=k.far),k.layers.mask=$.layers.mask|6,T.layers.mask=k.layers.mask&3,M.layers.mask=k.layers.mask&5;let zt=$.parent,Tt=k.cameras;Ct(k,zt);for(let Kt=0;Kt<Tt.length;Kt++)Ct(Tt[Kt],zt);Tt.length===2?at(k,T,M):k.projectionMatrix.copy(T.projectionMatrix),ne($,k,zt)};function ne($,j,xt){xt===null?$.matrix.copy(j.matrixWorld):($.matrix.copy(xt.matrixWorld),$.matrix.invert(),$.matrix.multiply(j.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(j.projectionMatrix),$.projectionMatrixInverse.copy(j.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Bs*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(k)},this.getCameraTexture=function($){return m[$]};let ce=null;function fe($,j){if(h=j.getViewerPose(l||o),g=j,h!==null){let xt=h.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let zt=!1;xt.length!==k.cameras.length&&(k.cameras.length=0,zt=!0);for(let qt=0;qt<xt.length;qt++){let ve=xt[qt],I=null;if(p!==null)I=p.getViewport(ve);else{let Qt=u.getViewSubImage(f,ve);I=Qt.viewport,qt===0&&(t.setRenderTargetTextures(S,Qt.colorTexture,Qt.depthStencilTexture),t.setRenderTarget(S))}let jt=D[qt];jt===void 0&&(jt=new ze,jt.layers.enable(qt),jt.viewport=new Te,D[qt]=jt),jt.matrix.fromArray(ve.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(ve.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(I.x,I.y,I.width,I.height),qt===0&&(k.matrix.copy(jt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),zt===!0&&k.cameras.push(jt)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let qt=u.getDepthInformation(xt[0]);qt&&qt.isValid&&qt.texture&&x.init(qt,s.renderState)}if(Tt&&Tt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let qt=0;qt<xt.length;qt++){let ve=xt[qt].camera;if(ve){let I=m[ve];I||(I=new Br,m[ve]=I);let jt=u.getCameraImage(ve);I.sourceTexture=jt}}}}for(let xt=0;xt<R.length;xt++){let zt=E[xt],Tt=R[xt];zt!==null&&Tt!==void 0&&Tt.update(zt,j,l||o)}ce&&ce($,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}let de=new Sd;de.setAnimationLoop(fe),this.setAnimationLoop=function($){ce=$},this.dispose=function(){}}},os=new Ie,My=new Zt;function Sy(i,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,Lh(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,b,y,S){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(x,m):m.isMeshToonMaterial?(r(x,m),u(x,m)):m.isMeshPhongMaterial?(r(x,m),h(x,m)):m.isMeshStandardMaterial?(r(x,m),f(x,m),m.isMeshPhysicalMaterial&&p(x,m,S)):m.isMeshMatcapMaterial?(r(x,m),g(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),_(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&a(x,m)):m.isPointsMaterial?c(x,m,b,y):m.isSpriteMaterial?l(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===tn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===tn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let b=t.get(m),y=b.envMap,S=b.envMapRotation;y&&(x.envMap.value=y,os.copy(S),os.x*=-1,os.y*=-1,os.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),x.envMapRotation.value.setFromMatrix4(My.makeRotationFromEuler(os)),x.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function a(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function c(x,m,b,y){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*b,x.scale.value=y*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function l(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function u(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function f(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function p(x,m,b){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===tn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,m){m.matcap&&(x.matcap.value=m.matcap)}function _(x,m){let b=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function wy(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,y){let S=y.program;n.uniformBlockBinding(b,S)}function l(b,y){let S=s[b.id];S===void 0&&(g(b),S=h(b),s[b.id]=S,b.addEventListener("dispose",x));let R=y.program;n.updateUBOMapping(b,R);let E=t.render.frame;r[b.id]!==E&&(f(b),r[b.id]=E)}function h(b){let y=u();b.__bindingPointIndex=y;let S=i.createBuffer(),R=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,R,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,S),S}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return Wt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let y=s[b.id],S=b.uniforms,R=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,L=S.length;E<L;E++){let F=Array.isArray(S[E])?S[E]:[S[E]];for(let T=0,M=F.length;T<M;T++){let D=F[T];if(p(D,E,T,R)===!0){let k=D.__offset,G=Array.isArray(D.value)?D.value:[D.value],W=0;for(let Z=0;Z<G.length;Z++){let q=G[Z],st=_(q);typeof q=="number"||typeof q=="boolean"?(D.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,k+W,D.__data)):q.isMatrix3?(D.__data[0]=q.elements[0],D.__data[1]=q.elements[1],D.__data[2]=q.elements[2],D.__data[3]=0,D.__data[4]=q.elements[3],D.__data[5]=q.elements[4],D.__data[6]=q.elements[5],D.__data[7]=0,D.__data[8]=q.elements[6],D.__data[9]=q.elements[7],D.__data[10]=q.elements[8],D.__data[11]=0):(q.toArray(D.__data,W),W+=st.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,y,S,R){let E=b.value,L=y+"_"+S;if(R[L]===void 0)return typeof E=="number"||typeof E=="boolean"?R[L]=E:R[L]=E.clone(),!0;{let F=R[L];if(typeof E=="number"||typeof E=="boolean"){if(F!==E)return R[L]=E,!0}else if(F.equals(E)===!1)return F.copy(E),!0}return!1}function g(b){let y=b.uniforms,S=0,R=16;for(let L=0,F=y.length;L<F;L++){let T=Array.isArray(y[L])?y[L]:[y[L]];for(let M=0,D=T.length;M<D;M++){let k=T[M],G=Array.isArray(k.value)?k.value:[k.value];for(let W=0,Z=G.length;W<Z;W++){let q=G[W],st=_(q),X=S%R,it=X%st.boundary,at=X+it;S+=it,at!==0&&R-at<st.storage&&(S+=R-at),k.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=S,S+=st.storage}}}let E=S%R;return E>0&&(S+=R-E),b.__size=S,b.__cache={},this}function _(b){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Dt("WebGLRenderer: Unsupported uniform value type.",b),y}function x(b){let y=b.target;y.removeEventListener("dispose",x);let S=o.indexOf(y.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var Ty=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),pi=null;function Ey(){return pi===null&&(pi=new Zi(Ty,32,32,Za,is),pi.minFilter=je,pi.magFilter=je,pi.wrapS=kn,pi.wrapT=kn,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}var Cc=class{constructor(t={}){let{canvas:e=Xf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Set([Ja,$a,Ya]),_=new Set([Ln,Li,$s,Js,Wa,Xa]),x=new Uint32Array(4),m=new Int32Array(4),b=null,y=null,S=[],R=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,L=!1;this._outputColorSpace=Be;let F=0,T=0,M=null,D=-1,k=null,G=new Te,W=new Te,Z=null,q=new Mt(0),st=0,X=e.width,it=e.height,at=1,Ct=null,ne=null,ce=new Te(0,0,X,it),fe=new Te(0,0,X,it),de=!1,$=new Gs,j=!1,xt=!1,zt=new Zt,Tt=new C,Kt=new Te,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qt=!1;function ve(){return M===null?at:1}let I=n;function jt(w,N){return e.getContext(w,N)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"181"}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",J,!1),e.addEventListener("webglcontextcreationerror",yt,!1),I===null){let N="webgl2";if(I=jt(N,w),I===null)throw jt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw w("WebGLRenderer: "+w.message),w}let Qt,pe,bt,be,At,Bt,A,v,B,Y,K,H,wt,ht,Rt,St,Q,nt,Ut,Pt,pt,Ot,P,ut;function rt(){Qt=new Gg(I),Qt.init(),Ot=new yy(I,Qt),pe=new Dg(I,Qt,t,Ot),bt=new gy(I,Qt),pe.reversedDepthBuffer&&f&&bt.buffers.depth.setReversed(!0),be=new Xg(I),At=new sy,Bt=new _y(I,Qt,bt,At,pe,Ot,be),A=new Ng(E),v=new Vg(E),B=new $0(I),P=new Pg(I,B),Y=new Hg(I,B,be,P),K=new Yg(I,Y,B,be),Ut=new qg(I,pe,Bt),St=new Ug(At),H=new iy(E,A,v,Qt,pe,P,St),wt=new Sy(E,At),ht=new oy,Rt=new fy(Qt),nt=new Ig(E,A,v,bt,K,p,c),Q=new my(E,K,pe),ut=new wy(I,be,pe,bt),Pt=new Lg(I,Qt,be),pt=new Wg(I,Qt,be),be.programs=H.programs,E.capabilities=pe,E.extensions=Qt,E.properties=At,E.renderLists=ht,E.shadowMap=Q,E.state=bt,E.info=be}rt();let ot=new $h(E,I);this.xr=ot,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let w=Qt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Qt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(w){w!==void 0&&(at=w,this.setSize(X,it,!1))},this.getSize=function(w){return w.set(X,it)},this.setSize=function(w,N,z=!0){if(ot.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}X=w,it=N,e.width=Math.floor(w*at),e.height=Math.floor(N*at),z===!0&&(e.style.width=w+"px",e.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(X*at,it*at).floor()},this.setDrawingBufferSize=function(w,N,z){X=w,it=N,at=z,e.width=Math.floor(w*z),e.height=Math.floor(N*z),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(G)},this.getViewport=function(w){return w.copy(ce)},this.setViewport=function(w,N,z,V){w.isVector4?ce.set(w.x,w.y,w.z,w.w):ce.set(w,N,z,V),bt.viewport(G.copy(ce).multiplyScalar(at).round())},this.getScissor=function(w){return w.copy(fe)},this.setScissor=function(w,N,z,V){w.isVector4?fe.set(w.x,w.y,w.z,w.w):fe.set(w,N,z,V),bt.scissor(W.copy(fe).multiplyScalar(at).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(w){bt.setScissorTest(de=w)},this.setOpaqueSort=function(w){Ct=w},this.setTransparentSort=function(w){ne=w},this.getClearColor=function(w){return w.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor(...arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,z=!0){let V=0;if(w){let O=!1;if(M!==null){let et=M.texture.format;O=g.has(et)}if(O){let et=M.texture.type,ft=_.has(et),vt=nt.getClearColor(),mt=nt.getClearAlpha(),Lt=vt.r,Ft=vt.g,Et=vt.b;ft?(x[0]=Lt,x[1]=Ft,x[2]=Et,x[3]=mt,I.clearBufferuiv(I.COLOR,0,x)):(m[0]=Lt,m[1]=Ft,m[2]=Et,m[3]=mt,I.clearBufferiv(I.COLOR,0,m))}else V|=I.COLOR_BUFFER_BIT}N&&(V|=I.DEPTH_BUFFER_BIT),z&&(V|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",J,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),nt.dispose(),ht.dispose(),Rt.dispose(),At.dispose(),A.dispose(),v.dispose(),K.dispose(),P.dispose(),ut.dispose(),H.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",_u),ot.removeEventListener("sessionend",yu),Fi.stop()};function tt(w){w.preventDefault(),Er("WebGLRenderer: Context Lost."),L=!0}function J(){Er("WebGLRenderer: Context Restored."),L=!1;let w=be.autoReset,N=Q.enabled,z=Q.autoUpdate,V=Q.needsUpdate,O=Q.type;rt(),be.autoReset=w,Q.enabled=N,Q.autoUpdate=z,Q.needsUpdate=V,Q.type=O}function yt(w){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function kt(w){let N=w.target;N.removeEventListener("dispose",kt),xe(N)}function xe(w){le(w),At.remove(w)}function le(w){let N=At.get(w).programs;N!==void 0&&(N.forEach(function(z){H.releaseProgram(z)}),w.isShaderMaterial&&H.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,z,V,O,et){N===null&&(N=We);let ft=O.isMesh&&O.matrixWorld.determinant()<0,vt=Sp(w,N,z,V,O);bt.setMaterial(V,ft);let mt=z.index,Lt=1;if(V.wireframe===!0){if(mt=Y.getWireframeAttribute(z),mt===void 0)return;Lt=2}let Ft=z.drawRange,Et=z.attributes.position,te=Ft.start*Lt,he=(Ft.start+Ft.count)*Lt;et!==null&&(te=Math.max(te,et.start*Lt),he=Math.min(he,(et.start+et.count)*Lt)),mt!==null?(te=Math.max(te,0),he=Math.min(he,mt.count)):Et!=null&&(te=Math.max(te,0),he=Math.min(he,Et.count));let Ee=he-te;if(Ee<0||Ee===1/0)return;P.setup(O,V,vt,z,mt);let Ae,ue=Pt;if(mt!==null&&(Ae=B.get(mt),ue=pt,ue.setIndex(Ae)),O.isMesh)V.wireframe===!0?(bt.setLineWidth(V.wireframeLinewidth*ve()),ue.setMode(I.LINES)):ue.setMode(I.TRIANGLES);else if(O.isLine){let It=V.linewidth;It===void 0&&(It=1),bt.setLineWidth(It*ve()),O.isLineSegments?ue.setMode(I.LINES):O.isLineLoop?ue.setMode(I.LINE_LOOP):ue.setMode(I.LINE_STRIP)}else O.isPoints?ue.setMode(I.POINTS):O.isSprite&&ue.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ks("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ue.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Qt.get("WEBGL_multi_draw"))ue.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let It=O._multiDrawStarts,Me=O._multiDrawCounts,se=O._multiDrawCount,hn=mt?B.get(mt).bytesPerElement:1,ms=At.get(V).currentProgram.getUniforms();for(let un=0;un<se;un++)ms.setValue(I,"_gl_DrawID",un),ue.render(It[un]/hn,Me[un])}else if(O.isInstancedMesh)ue.renderInstances(te,Ee,O.count);else if(z.isInstancedBufferGeometry){let It=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Me=Math.min(z.instanceCount,It);ue.renderInstances(te,Ee,Me)}else ue.render(te,Ee)};function Fn(w,N,z){w.transparent===!0&&w.side===en&&w.forceSinglePass===!1?(w.side=tn,w.needsUpdate=!0,wo(w,N,z),w.side=li,w.needsUpdate=!0,wo(w,N,z),w.side=en):wo(w,N,z)}this.compile=function(w,N,z=null){z===null&&(z=w),y=Rt.get(z),y.init(N),R.push(y),z.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(y.pushLight(O),O.castShadow&&y.pushShadow(O))}),w!==z&&w.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(y.pushLight(O),O.castShadow&&y.pushShadow(O))}),y.setupLights();let V=new Set;return w.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let et=O.material;if(et)if(Array.isArray(et))for(let ft=0;ft<et.length;ft++){let vt=et[ft];Fn(vt,z,O),V.add(vt)}else Fn(et,z,O),V.add(et)}),y=R.pop(),V},this.compileAsync=function(w,N,z=null){let V=this.compile(w,N,z);return new Promise(O=>{function et(){if(V.forEach(function(ft){At.get(ft).currentProgram.isReady()&&V.delete(ft)}),V.size===0){O(w);return}setTimeout(et,10)}Qt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let Tn=null;function Mp(w){Tn&&Tn(w)}function _u(){Fi.stop()}function yu(){Fi.start()}let Fi=new Sd;Fi.setAnimationLoop(Mp),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(w){Tn=w,ot.setAnimationLoop(w),w===null?Fi.stop():Fi.start()},ot.addEventListener("sessionstart",_u),ot.addEventListener("sessionend",yu),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(N),N=ot.getCamera()),w.isScene===!0&&w.onBeforeRender(E,w,N,M),y=Rt.get(w,R.length),y.init(N),R.push(y),zt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),$.setFromProjectionMatrix(zt,In,N.reversedDepth),xt=this.localClippingEnabled,j=St.init(this.clippingPlanes,xt),b=ht.get(w,S.length),b.init(),S.push(b),ot.enabled===!0&&ot.isPresenting===!0){let et=E.xr.getDepthSensingMesh();et!==null&&Il(et,N,-1/0,E.sortObjects)}Il(w,N,0,E.sortObjects),b.finish(),E.sortObjects===!0&&b.sort(Ct,ne),qt=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,qt&&nt.addToRenderList(b,w),this.info.render.frame++,j===!0&&St.beginShadows();let z=y.state.shadowsArray;Q.render(z,w,N),j===!0&&St.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=b.opaque,O=b.transmissive;if(y.setupLights(),N.isArrayCamera){let et=N.cameras;if(O.length>0)for(let ft=0,vt=et.length;ft<vt;ft++){let mt=et[ft];bu(V,O,w,mt)}qt&&nt.render(w);for(let ft=0,vt=et.length;ft<vt;ft++){let mt=et[ft];vu(b,w,mt,mt.viewport)}}else O.length>0&&bu(V,O,w,N),qt&&nt.render(w),vu(b,w,N);M!==null&&T===0&&(Bt.updateMultisampleRenderTarget(M),Bt.updateRenderTargetMipmap(M)),w.isScene===!0&&w.onAfterRender(E,w,N),P.resetDefaultState(),D=-1,k=null,R.pop(),R.length>0?(y=R[R.length-1],j===!0&&St.setGlobalState(E.clippingPlanes,y.state.camera)):y=null,S.pop(),S.length>0?b=S[S.length-1]:b=null};function Il(w,N,z,V){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)y.pushLight(w),w.castShadow&&y.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||$.intersectsSprite(w)){V&&Kt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(zt);let ft=K.update(w),vt=w.material;vt.visible&&b.push(w,ft,vt,z,Kt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||$.intersectsObject(w))){let ft=K.update(w),vt=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Kt.copy(w.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Kt.copy(ft.boundingSphere.center)),Kt.applyMatrix4(w.matrixWorld).applyMatrix4(zt)),Array.isArray(vt)){let mt=ft.groups;for(let Lt=0,Ft=mt.length;Lt<Ft;Lt++){let Et=mt[Lt],te=vt[Et.materialIndex];te&&te.visible&&b.push(w,ft,te,z,Kt.z,Et)}}else vt.visible&&b.push(w,ft,vt,z,Kt.z,null)}}let et=w.children;for(let ft=0,vt=et.length;ft<vt;ft++)Il(et[ft],N,z,V)}function vu(w,N,z,V){let{opaque:O,transmissive:et,transparent:ft}=w;y.setupLightsView(z),j===!0&&St.setGlobalState(E.clippingPlanes,z),V&&bt.viewport(G.copy(V)),O.length>0&&So(O,N,z),et.length>0&&So(et,N,z),ft.length>0&&So(ft,N,z),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function bu(w,N,z,V){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[V.id]===void 0&&(y.state.transmissionRenderTarget[V.id]=new zn(1,1,{generateMipmaps:!0,type:Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float")?is:Ln,minFilter:Pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let et=y.state.transmissionRenderTarget[V.id],ft=V.viewport||G;et.setSize(ft.z*E.transmissionResolutionScale,ft.w*E.transmissionResolutionScale);let vt=E.getRenderTarget(),mt=E.getActiveCubeFace(),Lt=E.getActiveMipmapLevel();E.setRenderTarget(et),E.getClearColor(q),st=E.getClearAlpha(),st<1&&E.setClearColor(16777215,.5),E.clear(),qt&&nt.render(z);let Ft=E.toneMapping;E.toneMapping=fi;let Et=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),y.setupLightsView(V),j===!0&&St.setGlobalState(E.clippingPlanes,V),So(w,z,V),Bt.updateMultisampleRenderTarget(et),Bt.updateRenderTargetMipmap(et),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let he=0,Ee=N.length;he<Ee;he++){let Ae=N[he],{object:ue,geometry:It,material:Me,group:se}=Ae;if(Me.side===en&&ue.layers.test(V.layers)){let hn=Me.side;Me.side=tn,Me.needsUpdate=!0,Mu(ue,z,V,It,Me,se),Me.side=hn,Me.needsUpdate=!0,te=!0}}te===!0&&(Bt.updateMultisampleRenderTarget(et),Bt.updateRenderTargetMipmap(et))}E.setRenderTarget(vt,mt,Lt),E.setClearColor(q,st),Et!==void 0&&(V.viewport=Et),E.toneMapping=Ft}function So(w,N,z){let V=N.isScene===!0?N.overrideMaterial:null;for(let O=0,et=w.length;O<et;O++){let ft=w[O],{object:vt,geometry:mt,group:Lt}=ft,Ft=ft.material;Ft.allowOverride===!0&&V!==null&&(Ft=V),vt.layers.test(z.layers)&&Mu(vt,N,z,mt,Ft,Lt)}}function Mu(w,N,z,V,O,et){w.onBeforeRender(E,N,z,V,O,et),w.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),O.onBeforeRender(E,N,z,V,w,et),O.transparent===!0&&O.side===en&&O.forceSinglePass===!1?(O.side=tn,O.needsUpdate=!0,E.renderBufferDirect(z,N,V,O,w,et),O.side=li,O.needsUpdate=!0,E.renderBufferDirect(z,N,V,O,w,et),O.side=en):E.renderBufferDirect(z,N,V,O,w,et),w.onAfterRender(E,N,z,V,O,et)}function wo(w,N,z){N.isScene!==!0&&(N=We);let V=At.get(w),O=y.state.lights,et=y.state.shadowsArray,ft=O.state.version,vt=H.getParameters(w,O.state,et,N,z),mt=H.getProgramCacheKey(vt),Lt=V.programs;V.environment=w.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(w.isMeshStandardMaterial?v:A).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Lt===void 0&&(w.addEventListener("dispose",kt),Lt=new Map,V.programs=Lt);let Ft=Lt.get(mt);if(Ft!==void 0){if(V.currentProgram===Ft&&V.lightsStateVersion===ft)return wu(w,vt),Ft}else vt.uniforms=H.getUniforms(w),w.onBeforeCompile(vt,E),Ft=H.acquireProgram(vt,mt),Lt.set(mt,Ft),V.uniforms=vt.uniforms;let Et=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Et.clippingPlanes=St.uniform),wu(w,vt),V.needsLights=Tp(w),V.lightsStateVersion=ft,V.needsLights&&(Et.ambientLightColor.value=O.state.ambient,Et.lightProbe.value=O.state.probe,Et.directionalLights.value=O.state.directional,Et.directionalLightShadows.value=O.state.directionalShadow,Et.spotLights.value=O.state.spot,Et.spotLightShadows.value=O.state.spotShadow,Et.rectAreaLights.value=O.state.rectArea,Et.ltc_1.value=O.state.rectAreaLTC1,Et.ltc_2.value=O.state.rectAreaLTC2,Et.pointLights.value=O.state.point,Et.pointLightShadows.value=O.state.pointShadow,Et.hemisphereLights.value=O.state.hemi,Et.directionalShadowMap.value=O.state.directionalShadowMap,Et.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Et.spotShadowMap.value=O.state.spotShadowMap,Et.spotLightMatrix.value=O.state.spotLightMatrix,Et.spotLightMap.value=O.state.spotLightMap,Et.pointShadowMap.value=O.state.pointShadowMap,Et.pointShadowMatrix.value=O.state.pointShadowMatrix),V.currentProgram=Ft,V.uniformsList=null,Ft}function Su(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=tr.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function wu(w,N){let z=At.get(w);z.outputColorSpace=N.outputColorSpace,z.batching=N.batching,z.batchingColor=N.batchingColor,z.instancing=N.instancing,z.instancingColor=N.instancingColor,z.instancingMorph=N.instancingMorph,z.skinning=N.skinning,z.morphTargets=N.morphTargets,z.morphNormals=N.morphNormals,z.morphColors=N.morphColors,z.morphTargetsCount=N.morphTargetsCount,z.numClippingPlanes=N.numClippingPlanes,z.numIntersection=N.numClipIntersection,z.vertexAlphas=N.vertexAlphas,z.vertexTangents=N.vertexTangents,z.toneMapping=N.toneMapping}function Sp(w,N,z,V,O){N.isScene!==!0&&(N=We),Bt.resetTextureUnits();let et=N.fog,ft=V.isMeshStandardMaterial?N.environment:null,vt=M===null?E.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Xi,mt=(V.isMeshStandardMaterial?v:A).get(V.envMap||ft),Lt=V.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ft=!!z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Et=!!z.morphAttributes.position,te=!!z.morphAttributes.normal,he=!!z.morphAttributes.color,Ee=fi;V.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(Ee=E.toneMapping);let Ae=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ue=Ae!==void 0?Ae.length:0,It=At.get(V),Me=y.state.lights;if(j===!0&&(xt===!0||w!==k)){let Je=w===k&&V.id===D;St.setState(V,w,Je)}let se=!1;V.version===It.__version?(It.needsLights&&It.lightsStateVersion!==Me.state.version||It.outputColorSpace!==vt||O.isBatchedMesh&&It.batching===!1||!O.isBatchedMesh&&It.batching===!0||O.isBatchedMesh&&It.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&It.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&It.instancing===!1||!O.isInstancedMesh&&It.instancing===!0||O.isSkinnedMesh&&It.skinning===!1||!O.isSkinnedMesh&&It.skinning===!0||O.isInstancedMesh&&It.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&It.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&It.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&It.instancingMorph===!1&&O.morphTexture!==null||It.envMap!==mt||V.fog===!0&&It.fog!==et||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==St.numPlanes||It.numIntersection!==St.numIntersection)||It.vertexAlphas!==Lt||It.vertexTangents!==Ft||It.morphTargets!==Et||It.morphNormals!==te||It.morphColors!==he||It.toneMapping!==Ee||It.morphTargetsCount!==ue)&&(se=!0):(se=!0,It.__version=V.version);let hn=It.currentProgram;se===!0&&(hn=wo(V,N,O));let ms=!1,un=!1,or=!1,Se=hn.getUniforms(),sn=It.uniforms;if(bt.useProgram(hn.program)&&(ms=!0,un=!0,or=!0),V.id!==D&&(D=V.id,un=!0),ms||k!==w){bt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Se.setValue(I,"projectionMatrix",w.projectionMatrix),Se.setValue(I,"viewMatrix",w.matrixWorldInverse);let rn=Se.map.cameraPosition;rn!==void 0&&rn.setValue(I,Tt.setFromMatrixPosition(w.matrixWorld)),pe.logarithmicDepthBuffer&&Se.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Se.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),k!==w&&(k=w,un=!0,or=!0)}if(O.isSkinnedMesh){Se.setOptional(I,O,"bindMatrix"),Se.setOptional(I,O,"bindMatrixInverse");let Je=O.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),Se.setValue(I,"boneTexture",Je.boneTexture,Bt))}O.isBatchedMesh&&(Se.setOptional(I,O,"batchingTexture"),Se.setValue(I,"batchingTexture",O._matricesTexture,Bt),Se.setOptional(I,O,"batchingIdTexture"),Se.setValue(I,"batchingIdTexture",O._indirectTexture,Bt),Se.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&Se.setValue(I,"batchingColorTexture",O._colorsTexture,Bt));let _n=z.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&Ut.update(O,z,hn),(un||It.receiveShadow!==O.receiveShadow)&&(It.receiveShadow=O.receiveShadow,Se.setValue(I,"receiveShadow",O.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(sn.envMap.value=mt,sn.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&(sn.envMapIntensity.value=N.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=Ey()),un&&(Se.setValue(I,"toneMappingExposure",E.toneMappingExposure),It.needsLights&&wp(sn,or),et&&V.fog===!0&&wt.refreshFogUniforms(sn,et),wt.refreshMaterialUniforms(sn,V,at,it,y.state.transmissionRenderTarget[w.id]),tr.upload(I,Su(It),sn,Bt)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(tr.upload(I,Su(It),sn,Bt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Se.setValue(I,"center",O.center),Se.setValue(I,"modelViewMatrix",O.modelViewMatrix),Se.setValue(I,"normalMatrix",O.normalMatrix),Se.setValue(I,"modelMatrix",O.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Je=V.uniformsGroups;for(let rn=0,Pl=Je.length;rn<Pl;rn++){let Oi=Je[rn];ut.update(Oi,hn),ut.bind(Oi,hn)}}return hn}function wp(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function Tp(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(w,N,z){let V=At.get(w);V.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),At.get(w.texture).__webglTexture=N,At.get(w.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){let z=At.get(w);z.__webglFramebuffer=N,z.__useDefaultFramebuffer=N===void 0};let Ep=I.createFramebuffer();this.setRenderTarget=function(w,N=0,z=0){M=w,F=N,T=z;let V=!0,O=null,et=!1,ft=!1;if(w){let mt=At.get(w);if(mt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(I.FRAMEBUFFER,null),V=!1;else if(mt.__webglFramebuffer===void 0)Bt.setupRenderTarget(w);else if(mt.__hasExternalTextures)Bt.rebindTextures(w,At.get(w.texture).__webglTexture,At.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Et=w.depthTexture;if(mt.__boundDepthTexture!==Et){if(Et!==null&&At.has(Et)&&(w.width!==Et.image.width||w.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(w)}}let Lt=w.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(ft=!0);let Ft=At.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ft[N])?O=Ft[N][z]:O=Ft[N],et=!0):w.samples>0&&Bt.useMultisampledRTT(w)===!1?O=At.get(w).__webglMultisampledFramebuffer:Array.isArray(Ft)?O=Ft[z]:O=Ft,G.copy(w.viewport),W.copy(w.scissor),Z=w.scissorTest}else G.copy(ce).multiplyScalar(at).floor(),W.copy(fe).multiplyScalar(at).floor(),Z=de;if(z!==0&&(O=Ep),bt.bindFramebuffer(I.FRAMEBUFFER,O)&&V&&bt.drawBuffers(w,O),bt.viewport(G),bt.scissor(W),bt.setScissorTest(Z),et){let mt=At.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+N,mt.__webglTexture,z)}else if(ft){let mt=N;for(let Lt=0;Lt<w.textures.length;Lt++){let Ft=At.get(w.textures[Lt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Lt,Ft.__webglTexture,z,mt)}}else if(w!==null&&z!==0){let mt=At.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,mt.__webglTexture,z)}D=-1},this.readRenderTargetPixels=function(w,N,z,V,O,et,ft,vt=0){if(!(w&&w.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=At.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ft!==void 0&&(mt=mt[ft]),mt){bt.bindFramebuffer(I.FRAMEBUFFER,mt);try{let Lt=w.textures[vt],Ft=Lt.format,Et=Lt.type;if(!pe.textureFormatReadable(Ft)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pe.textureTypeReadable(Et)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-V&&z>=0&&z<=w.height-O&&(w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+vt),I.readPixels(N,z,V,O,Ot.convert(Ft),Ot.convert(Et),et))}finally{let Lt=M!==null?At.get(M).__webglFramebuffer:null;bt.bindFramebuffer(I.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(w,N,z,V,O,et,ft,vt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=At.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ft!==void 0&&(mt=mt[ft]),mt)if(N>=0&&N<=w.width-V&&z>=0&&z<=w.height-O){bt.bindFramebuffer(I.FRAMEBUFFER,mt);let Lt=w.textures[vt],Ft=Lt.format,Et=Lt.type;if(!pe.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pe.textureTypeReadable(Et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let te=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,te),I.bufferData(I.PIXEL_PACK_BUFFER,et.byteLength,I.STREAM_READ),w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+vt),I.readPixels(N,z,V,O,Ot.convert(Ft),Ot.convert(Et),0);let he=M!==null?At.get(M).__webglFramebuffer:null;bt.bindFramebuffer(I.FRAMEBUFFER,he);let Ee=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await qf(I,Ee,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,te),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,et),I.deleteBuffer(te),I.deleteSync(Ee),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,z=0){let V=Math.pow(2,-z),O=Math.floor(w.image.width*V),et=Math.floor(w.image.height*V),ft=N!==null?N.x:0,vt=N!==null?N.y:0;Bt.setTexture2D(w,0),I.copyTexSubImage2D(I.TEXTURE_2D,z,0,0,ft,vt,O,et),bt.unbindTexture()};let Ap=I.createFramebuffer(),Cp=I.createFramebuffer();this.copyTextureToTexture=function(w,N,z=null,V=null,O=0,et=null){et===null&&(O!==0?(ks("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),et=O,O=0):et=0);let ft,vt,mt,Lt,Ft,Et,te,he,Ee,Ae=w.isCompressedTexture?w.mipmaps[et]:w.image;if(z!==null)ft=z.max.x-z.min.x,vt=z.max.y-z.min.y,mt=z.isBox3?z.max.z-z.min.z:1,Lt=z.min.x,Ft=z.min.y,Et=z.isBox3?z.min.z:0;else{let _n=Math.pow(2,-O);ft=Math.floor(Ae.width*_n),vt=Math.floor(Ae.height*_n),w.isDataArrayTexture?mt=Ae.depth:w.isData3DTexture?mt=Math.floor(Ae.depth*_n):mt=1,Lt=0,Ft=0,Et=0}V!==null?(te=V.x,he=V.y,Ee=V.z):(te=0,he=0,Ee=0);let ue=Ot.convert(N.format),It=Ot.convert(N.type),Me;N.isData3DTexture?(Bt.setTexture3D(N,0),Me=I.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Bt.setTexture2DArray(N,0),Me=I.TEXTURE_2D_ARRAY):(Bt.setTexture2D(N,0),Me=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment);let se=I.getParameter(I.UNPACK_ROW_LENGTH),hn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),ms=I.getParameter(I.UNPACK_SKIP_PIXELS),un=I.getParameter(I.UNPACK_SKIP_ROWS),or=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ae.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ae.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Lt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ft),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Et);let Se=w.isDataArrayTexture||w.isData3DTexture,sn=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){let _n=At.get(w),Je=At.get(N),rn=At.get(_n.__renderTarget),Pl=At.get(Je.__renderTarget);bt.bindFramebuffer(I.READ_FRAMEBUFFER,rn.__webglFramebuffer),bt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Pl.__webglFramebuffer);for(let Oi=0;Oi<mt;Oi++)Se&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,At.get(w).__webglTexture,O,Et+Oi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,At.get(N).__webglTexture,et,Ee+Oi)),I.blitFramebuffer(Lt,Ft,ft,vt,te,he,ft,vt,I.DEPTH_BUFFER_BIT,I.NEAREST);bt.bindFramebuffer(I.READ_FRAMEBUFFER,null),bt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(O!==0||w.isRenderTargetTexture||At.has(w)){let _n=At.get(w),Je=At.get(N);bt.bindFramebuffer(I.READ_FRAMEBUFFER,Ap),bt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Cp);for(let rn=0;rn<mt;rn++)Se?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_n.__webglTexture,O,Et+rn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,_n.__webglTexture,O),sn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Je.__webglTexture,et,Ee+rn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Je.__webglTexture,et),O!==0?I.blitFramebuffer(Lt,Ft,ft,vt,te,he,ft,vt,I.COLOR_BUFFER_BIT,I.NEAREST):sn?I.copyTexSubImage3D(Me,et,te,he,Ee+rn,Lt,Ft,ft,vt):I.copyTexSubImage2D(Me,et,te,he,Lt,Ft,ft,vt);bt.bindFramebuffer(I.READ_FRAMEBUFFER,null),bt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else sn?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(Me,et,te,he,Ee,ft,vt,mt,ue,It,Ae.data):N.isCompressedArrayTexture?I.compressedTexSubImage3D(Me,et,te,he,Ee,ft,vt,mt,ue,Ae.data):I.texSubImage3D(Me,et,te,he,Ee,ft,vt,mt,ue,It,Ae):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,et,te,he,ft,vt,ue,It,Ae.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,et,te,he,Ae.width,Ae.height,ue,Ae.data):I.texSubImage2D(I.TEXTURE_2D,et,te,he,ft,vt,ue,It,Ae);I.pixelStorei(I.UNPACK_ROW_LENGTH,se),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,hn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ms),I.pixelStorei(I.UNPACK_SKIP_ROWS,un),I.pixelStorei(I.UNPACK_SKIP_IMAGES,or),et===0&&N.generateMipmaps&&I.generateMipmap(Me),bt.unbindTexture()},this.initRenderTarget=function(w){At.get(w).__webglFramebuffer===void 0&&Bt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Bt.setTextureCube(w,0):w.isData3DTexture?Bt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Bt.setTexture2DArray(w,0):Bt.setTexture2D(w,0),bt.unbindTexture()},this.resetState=function(){F=0,T=0,M=null,bt.reset(),P.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var d={time:0,dt:0,S:null,colliders:[],fields:{},shelves:{},convs:{},pads:{},helpers:[],customers:[],decor:{},icons:{},iconURL:{}};var ee=(i,t,e)=>i<t?t:i>e?e:i,nr=(i,t,e)=>i+(t-i)*e,jh=(i,t,e,n)=>nr(i,t,1-Math.exp(-e*n)),U=(i=0,t=1)=>i+Math.random()*(t-i),Zn=(i,t)=>Math.floor(U(i,t+1)),ae=i=>i[Math.floor(Math.random()*i.length)];var Cd=i=>1+2.70158*Math.pow(i-1,3)+1.70158*Math.pow(i-1,2);var Uc=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2;function ir(i,t,e){let n=(t-i+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),i+n*e}function Fe(i){return i=Math.floor(i),i<1e3?String(i):i<1e6?(i/1e3).toFixed(i<1e4?1:0).replace(/\.0$/,"")+"k":i<1e9?(i/1e6).toFixed(i<1e7?2:1).replace(/\.?0+$/,"")+"M":(i/1e9).toFixed(2).replace(/\.?0+$/,"")+"B"}var Vb=new Mt;var Pc=new Zt,Lc=new De,Dc=new Ie,Jh=new C,Kh=new C,gt=class{constructor(){this.parts=[]}add(t,e,n=0,s=0,r=0,o=0,a=0,c=0,l=1,h=1,u=1){Dc.set(o,a,c),Lc.setFromEuler(Dc),Jh.set(n,s,r),Kh.set(l,h,u),Pc.compose(Jh,Lc,Kh);let f=t.index?t.toNonIndexed():t.clone();return f.applyMatrix4(Pc),this.parts.push({g:f,c:new Mt(e)}),t.dispose(),this}box(t,e,n,s,r,o,a,c,l,h){return this.add(new Gn(t,e,n),s,r,o,a,c,l,h)}cyl(t,e,n,s,r,o,a,c,l,h,u,f=1,p=1,g=1){return this.add(new Ws(t,e,n,s),r,o,a,c,l,h,u,f,p,g)}cone(t,e,n,s,r,o,a,c,l,h){return this.add(new Vr(t,e,n),s,r,o,a,c,l,h)}ball(t,e,n,s,r,o,a=1,c=1,l=1,h=0,u=0,f=0){return this.add(new ui(t,e),n,s,r,o,h,u,f,a,c,l)}sphere(t,e,n,s,r,o,a,c=1,l=1,h=1){return this.add(new Ji(t,e,n),s,r,o,a,0,0,0,c,l,h)}dodeca(t,e,n,s,r,o=1,a=1,c=1,l=0){return this.add(new Gr(t,0),e,n,s,r,0,l,0,o,a,c)}torus(t,e,n,s,r,o,a,c,l,h,u){return this.add(new Qr(t,e,n,s),r,o,a,c,l,h,u)}merge(t,e=0,n=0,s=0,r=0,o=1){Dc.set(0,r,0),Lc.setFromEuler(Dc),Pc.compose(Jh.set(e,n,s),Lc,Kh.set(o,o,o));for(let a of t.parts){let c=a.g.clone();c.applyMatrix4(Pc),this.parts.push({g:c,c:a.c})}return this}build(){let t=0;for(let o of this.parts)t+=o.g.attributes.position.count;let e=new Float32Array(t*3),n=new Float32Array(t*3),s=0;for(let o of this.parts){let a=o.g.attributes.position;e.set(a.array,s*3);for(let c=0;c<a.count;c++){let l=(s+c)*3;n[l]=o.c.r,n[l+1]=o.c.g,n[l+2]=o.c.b}s+=a.count,o.g.dispose()}this.parts=[];let r=new _e;return r.setAttribute("position",new Ce(e,3)),r.setAttribute("color",new Ce(n,3)),r.computeVertexNormals(),r.computeBoundingSphere(),r.computeBoundingBox(),r}},cs={vc:new Ge({vertexColors:!0})};function dt(i,t=!0,e=!1){let n=new Jt(i,cs.vc);return n.castShadow=t,n.receiveShadow=e,n}function Qh(i,t,e,n,s,r){i.beginPath(),i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}var Nt=Math.PI,_t={grass:9688172,grass2:8833631,sand:15849375,soil:10251078,soilDark:8344373,wood:13864023,woodDark:10906174,woodLight:15380602,leaf:6142807,leafDark:4168264,leafLight:9164395,pine:3119711,pineDark:2325066,trunk:9132604,rock:11776424,white:16250092,red:14828860,orange:15764028,yellow:16174405,cream:16511448,dark:3814192,metal:7107192,brick:13133386,water:6538214},us=[16307640,15645846,13933426,11038538,8015411],fs=[3877408,7029286,14263135,2302755,12080686,15326400,9067067],Rd=[15167313,2792847,15320170,9089405,7183813,16032353,11887990,10193876,15699886,6269139],Id=[4020864,4869737,7041116,6182030,8344889,3494e3],Ay={carrot(i){i.cone(.1,.42,7,15761196,-.02,.1,0,0,0,Nt/2),i.cyl(.1,.1,.03,7,16095818,.19,.1,0,0,0,Nt/2),i.cone(.035,.2,4,5221962,.3,.12,0,0,0,-Nt/2+.25),i.cone(.035,.18,4,6537818,.29,.08,.04,.4,0,-Nt/2-.25),i.cone(.035,.18,4,4168264,.29,.1,-.05,-.5,0,-Nt/2)},tomato(i){i.ball(.15,1,14828860,0,.13,0,1,.85,1),i.cyl(.075,.06,.025,5,4168264,0,.25,0),i.cyl(.015,.015,.06,4,4168264,0,.28,0)},corn(i){i.cyl(.085,.07,.42,8,16174405,0,.1,0,0,0,Nt/2),i.cone(.1,.34,5,8176476,.16,.12,.05,.35,0,-Nt/2),i.cone(.1,.32,5,6138440,.16,.08,-.05,-.35,0,-Nt/2)},wheat(i){for(let t=0;t<5;t++){let e=.05+t%2*.06,n=-.08+t*.04;i.cyl(.018,.018,.44,4,14925936,0,e,n,0,0,Nt/2),i.ball(.045,0,14263363,.25,e,n,1.8,.8,.8)}i.cyl(.095,.095,.05,8,11879471,-.02,.08,0,0,0,Nt/2,1,1,1.05)},egg(i){i.box(.38,.1,.26,14267530,0,.05,0);for(let t of[-.115,0,.115])for(let e of[-.06,.06])i.ball(.055,1,16774886,t,.12,e,1,1.25,1)},apple(i){i.ball(.14,1,14236213,0,.13,0,1,.92,1),i.cyl(.012,.012,.08,4,7029286,0,.28,0),i.ball(.045,0,6142807,.05,.29,0,1.6,.4,.9)},pumpkin(i){for(let t=0;t<6;t++){let e=t/6*Nt*2;i.ball(.15,1,t%2?15895592:15964984,Math.cos(e)*.085,.16,Math.sin(e)*.085,1,1.05,1)}i.cyl(.03,.04,.12,5,5930298,0,.33,0)},soup(i){i.cyl(.13,.13,.22,10,14172975,0,.11,0),i.cyl(.134,.134,.09,10,16511448,0,.11,0),i.cyl(.12,.125,.05,10,13936714,0,.245,0)},bread(i){i.box(.42,.09,.22,13208139,0,.045,0),i.cyl(.11,.11,.42,8,14260821,0,.1,0,0,0,Nt/2,.75,1,1);for(let t of[-.12,0,.12])i.box(.03,.02,.16,15979162,t,.185,0,0,.5,0)},honey(i){i.cyl(.12,.11,.22,9,15770170,0,.11,0),i.cyl(.124,.124,.08,9,16511448,0,.12,0),i.cyl(.09,.12,.04,9,15770170,0,.24,0),i.cyl(.13,.12,.05,8,14828860,0,.27,0),i.cyl(.07,.07,.02,8,16511448,0,.3,0)},juice(i){i.cyl(.1,.1,.24,8,15905076,0,.12,0),i.cyl(.04,.1,.06,8,15905076,0,.27,0),i.cyl(.042,.042,.05,8,15905076,0,.32,0),i.cyl(.048,.048,.03,8,14236213,0,.355,0),i.cyl(.103,.103,.11,8,9225791,0,.12,0)}},tu={};function Cy(i){if(!tu[i]){let t=new gt;Ay[i](t),tu[i]=t.build()}return tu[i]}function Nc(i){let t=dt(Cy(i),!0,!1);return t.userData.type=i,t}function Ry(i){let t=new gt;if(i==="carrot")for(let e=0;e<3;e++)t.cone(.05,.3,4,6142807,Math.cos(e*2.1)*.05,.15,Math.sin(e*2.1)*.05,Math.sin(e*2.1)*.3,0,Math.cos(e*2.1)*.3);else if(i==="tomato")t.ball(.2,0,5221962,0,.2,0,1,1,1);else if(i==="corn")t.cyl(.04,.05,.55,5,7191375,0,.27,0),t.cone(.07,.5,4,6138440,.12,.3,0,0,0,-.7),t.cone(.07,.45,4,8176476,-.1,.3,.05,.2,0,.7);else if(i==="wheat")for(let e=0;e<6;e++)t.cyl(.018,.018,.35,4,8176476,Math.cos(e)*.12,.17,Math.sin(e*1.7)*.12,U(-.15,.15),0,U(-.15,.15));else if(i==="pumpkin")for(let e=0;e<4;e++)t.ball(.16,0,e%2?5221962:7191375,Math.cos(e*1.6)*.18,.1,Math.sin(e*1.6)*.18,1,.45,1);return t.build()}function Iy(i){let t=new gt;if(i==="carrot"){for(let e=0;e<5;e++)t.cone(.06,.42,4,e%2?5221962:7193694,Math.cos(e*1.3)*.06,.24,Math.sin(e*1.3)*.06,Math.sin(e*1.3)*.35,0,Math.cos(e*1.3)*.35);t.cyl(.11,.09,.12,7,15761196,0,.05,0)}else if(i==="tomato"){t.cyl(.025,.025,.9,4,9132604,0,.45,-.05),t.ball(.3,0,5221962,0,.36,0,1,1.1,1),t.ball(.2,0,6142807,.12,.62,-.05,1,1,1);let e=[[.2,.3,.2],[-.2,.38,.18],[.05,.5,.27],[.24,.55,.05],[-.15,.2,.22]];for(let[n,s,r]of e)t.ball(.1,1,14828860,n,s,r,1,.9,1)}else if(i==="corn")t.cyl(.045,.06,1.3,5,7191375,0,.65,0),t.cone(.08,.7,4,6138440,.18,.55,0,0,0,-.8),t.cone(.08,.65,4,8176476,-.16,.7,.05,.2,0,.8),t.cone(.07,.5,4,6138440,.02,.9,-.15,-.8,0,0),t.cyl(.07,.06,.32,6,16174405,.1,.75,.08,.3,0,-.35),t.cyl(.065,.055,.28,6,16174405,-.09,.55,.06,.2,0,.4),t.cone(.05,.25,4,14860400,0,1.4,0);else if(i==="wheat")for(let e=0;e<8;e++){let n=Math.cos(e*2.4)*.14*(e%3/2+.4),s=Math.sin(e*2.4)*.14*(e%3/2+.4),r=U(.55,.75);t.cyl(.018,.018,r,4,14136414,n,r/2,s,U(-.12,.12),0,U(-.12,.12)),t.ball(.05,0,15185996,n,r+.06,s,.8,2,.8)}else if(i==="pumpkin"){for(let e=0;e<4;e++)t.ball(.2,0,e%2?5221962:7191375,Math.cos(e*1.6+.4)*.3,.1,Math.sin(e*1.6+.4)*.3,1,.45,1);for(let e=0;e<6;e++){let n=e/6*Nt*2;t.ball(.24,1,e%2?15895592:15964984,Math.cos(n)*.14,.24,Math.sin(n)*.14,1,1,1)}t.cyl(.04,.06,.16,5,5930298,0,.5,0)}return t.build()}var eu={};function nu(i){return eu[i]||(eu[i]={young:Ry(i),ripe:Iy(i)}),eu[i]}function Fc(){let i=new gt;return i.cyl(.14,.2,1.3,6,_t.trunk,0,.65,0),i.cyl(.05,.07,.6,5,_t.trunk,.25,1.2,0,0,0,-.8),i.ball(.95,1,6142807,0,1.9,0,1,.85,1),i.ball(.6,1,7193694,.5,2.15,.25),i.ball(.55,1,5221962,-.45,2.05,-.2),i.build()}function Oc(){let i=new gt,t=[[.75,1.8,.35],[-.6,1.75,.55],[.15,2.35,.75],[-.3,2.3,-.65],[.55,2,-.55],[-.85,2.05,-.1],[.05,1.55,.85]];for(let[e,n,s]of t)i.ball(.13,1,14236213,e,n,s);return i.build()}function Pd(i,t,e,n=!0){let s=new gt;s.box(i,.14,t,_t.soil,0,.07,0);let r=t/e;for(let o=0;o<e;o++){let a=-t/2+r*(o+.5);s.box(i-.3,.04,r*.55,_t.soilDark,0,.15,a)}for(let o of[-1,1])for(let a of[-1,1])s.box(.12,.3,.12,_t.woodDark,o*i/2,.15,a*t/2);return s.build()}function $n(i={}){let t=i.skin??us[0],e=i.shirt??7183813,n=i.pants??4020864,s=i.hair??fs[0],r=new Yt,o=new Yt;r.add(o);let a=new gt;a.cyl(.25,.28,.5,9,e,0,.72,0),i.overalls?(a.cyl(.285,.29,.24,9,n,0,.58,0),a.box(.3,.24,.06,n,0,.78,.24),a.box(.05,.3,.05,n,.12,.88,.235,.15,0,0),a.box(.05,.3,.05,n,-.12,.88,.235,.15,0,0),a.ball(.025,0,16174405,.12,.86,.27),a.ball(.025,0,16174405,-.12,.86,.27)):(i.apron&&a.box(.42,.42,.04,16777215,0,.62,.27),a.cyl(.285,.29,.14,9,n,0,.53,0)),a.cyl(.09,.1,.1,6,t,0,.99,0),a.ball(.27,1,t,0,1.24,0,1,.95,1),a.ball(.035,0,2827554,.09,1.26,.245,1,1.25,.6),a.ball(.035,0,2827554,-.09,1.26,.245,1,1.25,.6),a.ball(.045,0,15900832,.16,1.17,.2,1,.6,.4),a.ball(.045,0,15900832,-.16,1.17,.2,1,.6,.4),a.ball(.035,0,t,0,1.2,.27);let c=i.hairStyle??0;i.hat!=="straw"&&i.hat!=="chef"?(a.ball(.285,1,s,0,1.31,-.04,1,.82,1),c===1&&a.ball(.16,1,s,0,1.25,-.3),c===2&&(a.box(.12,.4,.12,s,.24,1.08,-.08),a.box(.12,.4,.12,s,-.24,1.08,-.08)),c===3&&a.box(.5,.42,.18,s,0,1.1,-.18)):a.ball(.28,1,s,0,1.24,-.06,1,.75,1),i.hat==="straw"?(a.cyl(.46,.46,.04,14,15781746,0,1.43,0),a.cyl(.21,.25,.2,12,15980420,0,1.54,0),a.cyl(.255,.255,.06,12,14828860,0,1.47,0)):i.hat==="cap"?(a.ball(.28,1,i.hatColor??2792847,0,1.36,0,1,.6,1),a.box(.32,.03,.22,i.hatColor??2792847,0,1.36,.3)):i.hat==="chef"?(a.cyl(.2,.18,.3,10,16777215,0,1.55,0),a.ball(.24,1,16777215,0,1.75,0,1,.7,1)):i.hat==="sun"&&(a.cyl(.4,.4,.03,14,i.hatColor??15699886,0,1.42,0),a.ball(.24,1,i.hatColor??15699886,0,1.48,0,1,.6,1)),i.backpack&&(a.box(.36,.38,.14,10906174,0,.76,-.31),a.box(.04,.9,.04,9132604,.17,.95,-.38),a.box(.04,.9,.04,9132604,-.17,.95,-.38),a.box(.42,.04,.32,9132604,0,.56,-.45));let l=dt(a.build());o.add(l);let h=(_,x,m,b,y)=>{let S=new gt;return S.box(_,x,m,b,0,-x/2,0),y?S.ball(.075,0,t,0,-x-.02,0):S.box(_+.02,.08,m+.08,5980211,0,-x+.02,.04),dt(S.build())},u=h(.15,.42,.17,n,!1),f=h(.15,.42,.17,n,!1);u.position.set(.12,.46,0),f.position.set(-.12,.46,0),r.add(u,f);let p=h(.11,.36,.12,e,!0),g=h(.11,.36,.12,e,!0);return p.position.set(.32,.93,0),g.position.set(-.32,.93,0),p.rotation.z=.12,g.rotation.z=-.12,o.add(p,g),{group:r,root:o,body:l,legL:u,legR:f,armL:p,armR:g}}function Ld(i){for(let t of[i.body,i.legL,i.legR,i.armL,i.armR])t.geometry.dispose()}function uo(i=16777215){let t=new gt;return t.ball(.2,1,i,0,.26,0,1,.85,1.25),t.ball(.12,1,i,0,.45,.17),t.box(.05,.08,.1,14828860,0,.58,.17),t.cone(.04,.09,4,16169275,0,.44,.3,Nt/2,0,0),t.box(.03,.06,.02,14828860,0,.38,.26),t.cone(.1,.2,4,i,0,.36,-.25,-.9,0,0),t.ball(.02,0,2236962,.08,.48,.24),t.ball(.02,0,2236962,-.08,.48,.24),t.cyl(.015,.015,.12,4,16169275,.07,.06,0),t.cyl(.015,.015,.12,4,16169275,-.07,.06,0),t.build()}function Dd(){let i=new gt;return i.ball(.22,1,16448250,0,.1,0,1,.7,1.3),i.ball(.13,1,16448250,0,.32,.18),i.box(.12,.04,.14,15964984,0,.3,.32),i.cone(.08,.16,4,16448250,0,.2,-.28,-1,0,0),i.ball(.02,0,2236962,.08,.36,.26),i.ball(.02,0,2236962,-.08,.36,.26),i.build()}function Ud(i){let t=new gt,e=1.9,n=1.1;for(let r of[-1,1])for(let o of[-1,1])t.box(.1,.7,.1,_t.woodDark,r*(e/2-.08),.35,o*(n/2-.08));t.box(e,.08,n,_t.wood,0,.72,0),t.box(e+.06,.04,n+.06,_t.woodLight,0,.77,0);let s=6;for(let r=0;r<s;r++){let o=r%2?16777215:i;t.box(e/s,.42,.03,o,-e/2+e/s*(r+.5),.5,n/2+.02),t.ball(e/s/2,0,o,-e/2+e/s*(r+.5),.29,n/2+.02,1,.35,.15)}return t.box(.03,.42,n,i,e/2+.02,.5,0),t.box(.03,.42,n,i,-e/2-.02,.5,0),t.box(.06,1.1,.06,_t.woodDark,e/2-.05,.85,n/2-.05),t.build()}function kc(){let i=new gt;i.box(1.5,.82,.85,_t.wood,0,.41,0),i.box(1.6,.06,.95,_t.woodLight,0,.85,0);for(let t=0;t<4;t++)i.box(.03,.7,.02,_t.woodDark,-.6+t*.4,.42,.43);i.box(.5,.26,.4,6122357,-.2,1.01,0),i.box(.42,.18,.06,2765368,-.2,1.23,-.08,-.4,0,0),i.box(.36,.1,.05,10216058,-.2,1.24,-.06,-.4,0,0);for(let t=0;t<3;t++)for(let e=0;e<2;e++)i.box(.08,.03,.08,16250092,-.34+t*.12,1.15,.06+e*.1);return i.cyl(.08,.1,.06,10,13936714,.4,.91,.1),i.ball(.07,1,16174405,.4,.96,.1,1,.8,1),i.cyl(.03,.03,2.2,6,15658734,.85,1.1,.45),i.cone(.62,.28,10,14828860,.85,2.3,.45),i.cone(.34,.15,10,16777215,.85,2.46,.45),i.ball(.05,0,16777215,.85,2.55,.45),i.build()}function Bc(){let i=new gt;return i.box(.36,.035,.18,6076508,0,.0175,0),i.box(.12,.037,.12,9427087,0,.0185,0),i.box(.37,.036,.03,4168264,0,.018,0),i.build()}function Nd(){let i=new gt;return i.box(1.6,.04,1.2,4889690,0,.02,0),i.box(1.45,.045,1.05,6076508,0,.022,0),i.build()}function Fd(i=1.1,t=.9){let e=new gt;for(let n of[-t/2+.06,0,t/2-.06])e.box(i,.06,.12,_t.woodDark,0,.03,n);for(let n=0;n<5;n++)e.box(.16,.04,t,_t.wood,-i/2+.08+n*((i-.16)/4),.08,0);return e.build()}function Od(i=1.2,t=.9){let e=new gt;for(let n of[-1,1])for(let s of[-1,1])e.box(.08,.5,.08,_t.woodDark,n*(i/2-.08),.25,s*(t/2-.08));return e.box(i,.07,t,_t.wood,0,.53,0),e.build()}function zc(){let i=new gt;for(let t=0;t<10;t++){let e=t/10*Nt*2;i.dodeca(.17,10263186,Math.cos(e)*.95,.1,Math.sin(e)*.95,1,.7,1,e)}i.cyl(.07,.07,1.2,5,_t.trunk,0,.1,0,0,.6,Nt/2),i.cyl(.07,.07,1.2,5,_t.trunk,0,.1,0,0,-.6,Nt/2),i.cyl(.62,.45,.45,12,4868687,0,.75,0),i.cyl(.45,.25,.25,12,4868687,0,.42,0),i.cyl(.6,.62,.18,12,4868687,0,1.05,0),i.torus(.62,.05,5,16,3881792,0,1.13,0,Nt/2,0,0),i.cyl(.56,.56,.04,12,14700602,0,1.1,0);for(let t=0;t<3;t++){let e=t/3*Nt*2+.5;i.cyl(.05,.05,.5,5,3881792,Math.cos(e)*.5,.22,Math.sin(e)*.5,Math.sin(e)*.3,0,-Math.cos(e)*.3)}return i.cyl(.025,.025,.9,5,_t.woodDark,.25,1.35,-.1,.2,0,-.5),i.build()}function kd(){let i=new gt;return i.cone(.22,.45,5,16756794,0,.3,0),i.cone(.13,.3,5,16769658,.05,.25,.08),i.cone(.12,.28,5,16742970,-.12,.22,-.05),i.build()}function Vc(){let i=new gt;i.box(2.1,.55,1.9,12170408,0,.275,0),i.ball(1,1,_t.brick,0,.55,0,1,.85,.95);for(let t=0;t<9;t++){let e=t/9*Nt*2;i.box(.25,.12,.08,14254175,Math.cos(e)*.8,1.05+t%2*.2,Math.sin(e)*.8,0,-e,0)}i.box(.7,.55,.3,11096891,0,.85,.86),i.box(.5,.4,.1,2759960,0,.83,1),i.cyl(.16,.18,.9,8,11096891,.3,1.6,-.35),i.cyl(.19,.19,.08,8,9061168,.3,2.06,-.35),i.box(.3,.3,.6,_t.woodDark,-1.2,.15,.4);for(let t=0;t<3;t++)i.cyl(.07,.07,.6,5,_t.trunk,-1.2,.36+t*.1,.4-.12+t*.12,Nt/2,0,0);return i.build()}function Bd(){let i=new gt;return i.box(.46,.36,.05,16751162,0,.83,1.06),i.build()}function Gc(){let i=new gt;i.cyl(.55,.5,.35,12,11038783,0,.18,0),i.cyl(.6,.55,.35,12,12091466,0,.53,0),i.cyl(.55,.6,.3,12,11038783,0,.85,0);for(let t of[.25,.72])i.torus(.6,.035,4,16,5988195,0,t,0,Nt/2,0,0);return i.box(.12,2.1,.12,_t.woodDark,.72,1.05,0),i.box(.12,2.1,.12,_t.woodDark,-.72,1.05,0),i.box(1.6,.16,.18,_t.woodDark,0,2.05,0),i.cyl(.06,.06,1,6,7107192,0,1.5,0),i.cyl(.45,.45,.1,12,_t.woodLight,0,1.05,0),i.box(.9,.05,.05,7107192,0,1.85,0),i.box(.18,.08,.35,7107192,0,.35,.62),i.ball(.2,0,14236213,.2,1.12,.1,1,.5,1),i.build()}function zd(){let i=new gt;i.box(2.4,1.4,2,13653823,0,.9,0),i.box(2.5,.2,2.1,_t.woodDark,0,.1,0),i.box(1.75,.1,2.3,16250092,.64,2.1,0,0,0,-.6435),i.box(1.75,.1,2.3,16250092,-.64,2.1,0,0,0,.6435),i.cyl(1.4,1.4,2,3,13653823,0,1.9,0,-Nt/2,0,0,1,1,.43),i.box(.6,.7,.05,5978666,0,.6,1.02),i.box(.7,.06,1,_t.wood,0,.22,1.4,.35,0,0);for(let t of[-.8,.8])i.box(.4,.4,.05,16643015,t,1.05,1.02),i.box(.46,.06,.06,16250092,t,1.05,1.04),i.box(.06,.46,.06,16250092,t,1.05,1.04);return i.box(.08,1.4,.05,16250092,1.22,.9,0,0,Nt/2,.6),i.box(.08,1.4,.05,16250092,1.22,.9,0,0,Nt/2,-.6),i.build()}function Vd(){let i=new gt;i.box(1.3,.22,1,_t.woodDark,0,.11,0),i.box(1.2,.08,.9,15320170,0,.24,0);for(let t=0;t<10;t++)i.box(.3,.03,.04,16177029,U(-.5,.5),.29,U(-.35,.35),0,U(0,Nt),0);return i.build()}function Hc(){let n=new Yt,s=new Yt;n.add(s);let r=new gt;r.box(.4,.34,.7,14256965,0,.5,0),r.box(.34,.1,.56,16312265,0,.34,.03),r.box(.42,.07,.12,14828860,0,.68,.3),r.ball(.05,0,16174405,0,.62,.37);let o=dt(r.build(),!0,!1);s.add(o);let a=new Yt;a.position.set(0,.78,.4);let c=new gt;c.box(.38,.34,.36,14256965,0,0,0),c.box(.22,.15,.2,16312265,0,-.07,.24),c.box(.08,.06,.05,3814192,0,-.02,.35),c.box(.24,.08,.04,16312265,0,-.12,.17);for(let g of[-1,1])c.cone(.09,.2,4,14256965,g*.12,.24,-.04,0,Nt/4,g*-.2),c.cone(.05,.12,4,16312265,g*.12,.23,-0,0,Nt/4,g*-.2),c.box(.05,.06,.03,3814192,g*.1,.05,.18);a.add(dt(c.build(),!0,!1)),s.add(a);let l=new Yt;l.position.set(0,.62,-.34);let h=new gt;h.torus(.11,.055,5,9,14256965,0,.1,-.02,0,Nt/2,0),h.ball(.06,0,16312265,0,.18,.06),l.add(dt(h.build(),!0,!1)),s.add(l);let u=new gt;u.box(.12,.36,.12,14256965,0,-.18,0),u.box(.13,.07,.15,16312265,0,-.34,.02);let f=u.build(),p=[];for(let[g,_]of[[-.12,.24],[.12,.24],[-.12,-.24],[.12,-.24]]){let x=new Yt;x.position.set(g,.38,_),x.add(dt(f,!0,!1)),s.add(x),p.push(x)}return{group:n,root:s,body:o,head:a,tail:l,legs:p}}function Gd(){let i=new gt;return i.box(1.1,.75,1,13133386,0,.375,0),i.box(1.16,.06,1.06,_t.woodDark,0,.03,0),i.cyl(.62,.62,1.2,3,8215108,0,.94,0,-Nt/2,0,-Nt/2,1,1,.5),i.box(.42,.5,.04,3814192,0,.27,.5),i.cyl(.21,.21,.04,10,3814192,0,.52,.5,Nt/2,0,0),i.box(.36,.12,.03,_t.cream,0,.92,.53),i.cyl(.2,.16,.1,10,5214168,.75,.05,.45),i.cyl(.16,.16,.02,10,13208139,.75,.1,.45),i.build()}function Wc(){let i=new gt;for(let[t,e]of[[-.32,-.25],[.32,-.25],[-.32,.25],[.32,.25]])i.box(.08,.32,.08,_t.woodDark,t,.16,e);return i.box(.85,.06,.75,_t.woodDark,0,.35,0),i.box(.76,.36,.66,15984335,0,.56,0),i.box(.8,.05,.7,15320170,0,.76,0),i.box(.76,.3,.66,15984335,0,.93,0),i.box(.9,.08,.8,13133386,0,1.12,0),i.box(.3,.05,.04,3814192,0,.42,.34),i.build()}function Hd(){let i=new gt;i.box(1.3,.08,.95,_t.wood,0,.62,0);for(let[t,e]of[[-.55,-.38],[.55,-.38],[-.55,.38],[.55,.38]])i.box(.08,.6,.08,_t.woodDark,t,.3,e);return i.box(1.1,.04,.75,15320170,0,.68,0),i.build()}function Wd(){let i=new gt;return i.ball(.06,0,16174405,0,0,0,1,.85,1.25),i.box(.125,.03,.03,3814192,0,.02,.01),i.box(.06,.012,.07,16777215,.05,.05,0,0,0,.4),i.box(.06,.012,.07,16777215,-.05,.05,0,0,0,-.4),i.build()}function Xc(){let i=new gt;i.cyl(.03,.035,.36,5,4168264,0,-.18,0);for(let t=0;t<4;t++){let e=t/4*Nt*2+Nt/4,n=Math.cos(e),s=Math.sin(e),r=t%2?4173388:5620826;i.ball(.15,1,r,n*.21-s*.1,0,s*.21+n*.1,1,.3,1),i.ball(.15,1,r,n*.21+s*.1,0,s*.21-n*.1,1,.3,1),i.ball(.11,1,r,n*.11,0,s*.11,1,.3,1),i.ball(.05,0,13234344,n*.17,.035,s*.17,1,.3,1)}return i.ball(.05,1,4168264,0,.02,0),i.build()}function Jn(i,t,e,n,s,r=15047523,o=0){let a=Math.hypot(n-t,s-e),c=Math.max(1,Math.round(a/1.4)),l=Math.atan2(s-e,n-t);for(let f=0;f<=c;f++){let p=f/c;i.box(.14,.75,.14,r,t+(n-t)*p,.37,e+(s-e)*p,0,-l,0),i.box(.16,.06,.16,15775109,t+(n-t)*p,.76,e+(s-e)*p,0,-l,0)}let h=(t+n)/2,u=(e+s)/2;i.box(a,.1,.06,r,h,.55,u,0,-l,0),i.box(a,.1,.06,r,h,.3,u,0,-l,0)}function qc(){let i=new gt,t=5214168,e=3830453;i.box(4.2,.35,1.7,3817284,0,.55,0),i.box(1.3,1.1,1.7,t,-1.05,1.25,0),i.box(.9,.55,1.68,t,-1.95,.95,0),i.box(.04,.5,1.4,12576511,-1.71,1.45,0),i.box(.9,.45,.04,12576511,-1,1.45,.86),i.box(.9,.45,.04,12576511,-1,1.45,-.86),i.box(1.35,.08,1.75,e,-1.05,1.84,0),i.box(.06,.18,1.5,14278112,-2.42,.8,0),i.box(.05,.12,.25,16773808,-2.41,1,.6),i.box(.05,.12,.25,16773808,-2.41,1,-.6),i.box(2.4,.12,1.7,9132604,.75,.78,0),i.box(2.4,.5,.08,_t.wood,.75,1.05,.81),i.box(2.4,.5,.08,_t.wood,.75,1.05,-.81),i.box(.08,.5,1.7,_t.wood,1.95,1.05,0),i.box(.08,.5,1.7,_t.wood,-.42,1.05,0);for(let n of[-1.6,1.3])for(let s of[-.85,.85])i.cyl(.38,.38,.25,12,2763310,n,.38,s,Nt/2,0,0),i.cyl(.18,.18,.27,8,14278112,n,.38,s,Nt/2,0,0);return i.build()}function Xd(){let i=new gt;i.box(1,.8,.8,5216858,0,.4,0),i.box(1.08,.1,.88,4161352,0,.85,-.05,-.25,0,0),i.ball(.12,0,9164395,0,.45,.41,1.5,1,.3),i.box(.03,.2,.03,4161352,0,.43,.42,0,0,.5);for(let t of[-.42,.42])i.cyl(.08,.08,.05,8,2236962,t,.08,.36,Nt/2,0,0);return i.build()}function qd(){let i=new gt;i.box(4.2,2.4,3.4,16511448,0,1.2,0),i.box(4.4,.25,3.6,12170408,0,.12,0),i.box(4.7,.18,2.6,13653823,0,3.16,.95,-.661,0,0),i.box(4.7,.18,2.6,13653823,0,3.16,-.95,.661,0,0),i.cyl(2.08,2.08,4.2,3,16511448,0,2.867,0,-Nt/2,0,-Nt/2,1,1,.449),i.box(.45,1.1,.45,11096891,1.2,3.6,-.5),i.box(.8,1.3,.06,9132604,0,.75,1.72),i.ball(.05,0,16174405,.25,.75,1.76);for(let t of[-1.4,1.4]){i.box(.8,.7,.05,12576511,t,1.55,1.71),i.box(.9,.08,.08,16777215,t,1.55,1.74),i.box(.08,.8,.08,16777215,t,1.55,1.74),i.box(.95,.12,.3,9132604,t,1.15,1.85);for(let e=0;e<4;e++)i.ball(.09,0,ae([15699886,16174405,15167313,16777215]),t-.33+e*.22,1.27,1.85)}return i.box(2,.12,1.2,_t.wood,0,.3,2.2),i.box(.1,1.6,.1,_t.woodDark,-.9,1.05,2.7),i.box(.1,1.6,.1,_t.woodDark,.9,1.05,2.7),i.box(2.2,.1,1.4,9132604,0,1.9,2.2,.15,0,0),i.build()}function Yd(i,t,e,n=1,s=_t.pine,r=_t.pineDark){i.cyl(.15*n,.22*n,.8*n,5,_t.trunk,t,.4*n,e),i.cone(1.1*n,1.5*n,7,r,t,1.3*n,e,0,U(0,3),0),i.cone(.85*n,1.3*n,7,s,t,2*n,e,0,U(0,3),0),i.cone(.6*n,1.1*n,7,r,t,2.65*n,e,0,U(0,3),0)}function iu(i,t,e,n=1){i.cyl(.14*n,.2*n,1.2*n,5,_t.trunk,t,.6*n,e);let s=ae([6142807,7193694,5221962,8176476]);i.ball(.95*n,1,s,t,1.8*n,e,1,.9,1),i.ball(.6*n,1,8835947,t+.35*n,2.15*n,e+.3*n)}function Yc(i,t,e,n=1){i.ball(.5*n,1,6142807,t,.35*n,e,1.2,.8,1),i.ball(.35*n,1,7193694,t+.3*n,.45*n,e+.1*n)}function mi(i,t,e,n){i.cyl(.015,.015,.25,3,5221962,t,.12,e),i.ball(.07,0,n,t,.27,e,1,.6,1),i.ball(.03,0,16174405,t,.3,e)}function su(i,t,e){for(let n=0;n<3;n++)i.cone(.05,U(.2,.35),3,ae([6991180,7912277,5939523]),t+U(-.08,.08),.1,e+U(-.08,.08),U(-.3,.3),0,U(-.3,.3))}function fo(i,t,e,n=1){i.dodeca(.35*n,ae([11776424,10855322,12763318]),t,.15*n,e,1.2,.7,1,U(0,3))}function Zd(i,t,e){i.cyl(.06,.08,2.2,6,4869717,t,1.1,e),i.box(.3,.06,.3,4869717,t,2.55,e),i.cone(.26,.2,4,4869717,t,2.68,e,0,Nt/4,0),i.box(.14,.05,.14,4869717,t,2.18,e)}function $d(i,t,e){i.box(.2,.3,.2,16777215,t,2.37,e)}function Zc(){let i=new gt;i.cyl(1.4,1.5,.5,14,13223354,0,.25,0),i.cyl(1.2,1.2,.06,14,_t.water,0,.46,0),i.cyl(.2,.28,1,8,13223354,0,.9,0),i.cyl(.6,.25,.25,12,13223354,0,1.45,0),i.cyl(.5,.5,.04,12,_t.water,0,1.56,0),i.cyl(.08,.1,.35,6,13223354,0,1.75,0);for(let t=0;t<8;t++){let e=t/8*Nt*2;mi(i,Math.cos(e)*1.75,Math.sin(e)*1.75,ae([15699886,16174405,16777215,15167313]))}return i.build()}function $c(){let i=new gt;i.cyl(3.1,3.2,.1,18,12170408,0,.05,0,0,0,0,1.3,1,1),i.cyl(2.85,2.85,.12,18,_t.water,0,.08,0,0,0,0,1.3,1,1);for(let t=0;t<14;t++){let e=t/14*Nt*2;fo(i,Math.cos(e)*3.9*1,Math.sin(e)*3,U(.5,.8))}for(let t=0;t<5;t++)i.cyl(.35,.35,.03,8,5221962,U(-2.5,2.5),.15,U(-1.8,1.8));for(let t=0;t<6;t++)i.cyl(.02,.02,.9,3,5930298,-3.3+U(-.3,.3),.45,U(-1,1));return i.build()}function Jc(){let i=new gt;for(let[t,e]of[[-1.4,0],[1.4,0]]){i.box(2,.3,1.4,_t.woodDark,t,.15,e),i.box(1.85,.06,1.25,_t.soil,t,.3,e);for(let n=0;n<14;n++)mi(i,t+U(-.8,.8),e+U(-.5,.5),ae([15699886,16174405,16777215,15167313,10193876]))}i.box(1.6,.08,.5,_t.wood,0,.45,1.6),i.box(1.6,.4,.08,_t.wood,0,.7,1.82);for(let t of[-.7,.7])i.box(.08,.45,.45,_t.woodDark,t,.22,1.6);for(let t of[-.9,.9])i.box(.1,2.2,.1,16250092,t,1.1,-1.2);i.torus(.9,.06,4,12,16250092,0,2.2,-1.2,0,0,0);for(let t=0;t<12;t++){let e=t/12*Nt;i.ball(.12,0,t%3?6142807:15699886,Math.cos(e)*.9,2.2+Math.sin(e)*.9,-1.2)}return i.build()}function Kc(){let i=new gt;return i.cyl(1,1.5,4.6,8,15262160,0,2.3,0),i.cyl(1.6,1.6,.2,8,12170408,0,.1,0),i.cone(1.35,1.6,8,13653823,0,5.4,0),i.box(.7,1.1,.06,9132604,0,.6,1.37,-.08,0,0),i.box(.45,.45,.06,12576511,0,2.8,1.18,-.1,0,0),i.box(.45,.45,.06,12576511,0,3.9,1.05,-.1,0,0),i.cyl(.18,.18,.6,8,5988195,0,4.7,1.05,Nt/2,0,0),i.build()}function jc(){let i=new gt;for(let t=0;t<4;t++){let e=t/4*Nt*2;i.box(.12,3,.08,9132604,Math.sin(e)*1.5,Math.cos(e)*1.5,0,0,0,-e),i.box(.6,2.4,.03,16250092,Math.sin(e)*1.65+Math.cos(e)*.35,Math.cos(e)*1.65-Math.sin(e)*.35,.02,0,0,-e)}return i.cyl(.22,.22,.2,8,5988195,0,0,.05,Nt/2,0,0),i.build()}function Jd(i){let t=new gt;return t.box(.18,.01,.14,i,.1,0,.02),t.box(.12,.01,.1,i,.07,0,-.1),t.build()}function Kd(){let i=new gt;return i.cone(.32,.5,4,16765503,0,0,0,Nt,Nt/4,0),i.cyl(.13,.13,.45,6,16765503,0,.45,0),i.build()}function jd(){return new Kr(.09,0)}var ls,hs;function Qd(i,t,e=128,n=-.6,s=.5,r=.92){if(!ls){ls=new qi,ls.add(new ji(16777215,12175776,2.4));let u=new Qi(16777215,2);u.position.set(2,5,4),ls.add(u),hs=new ze(28,1,.01,200)}ls.add(t),t.updateMatrixWorld(!0);let a=new vn().setFromObject(t).getBoundingSphere(new Pn),c=a.radius/Math.sin(js.degToRad(14))*(1/r),l=a.center;hs.position.set(l.x+Math.sin(n)*Math.cos(s)*c,l.y+Math.sin(s)*c,l.z+Math.cos(n)*Math.cos(s)*c),hs.lookAt(l),hs.near=c*.1,hs.far=c*3,hs.updateProjectionMatrix(),i.setRenderTarget(null),i.setClearColor(0,0),i.clear(),i.render(ls,hs);let h=document.createElement("canvas");return h.width=h.height=e,h.getContext("2d").drawImage(i.domElement,0,0,e,e),ls.remove(t),h}var Ze={carrot:{name:"Carrot",plural:"carrots",price:3,h:.2},tomato:{name:"Tomato",plural:"tomatoes",price:5,h:.25},soup:{name:"Tomato soup",plural:"soups",price:13,h:.27},corn:{name:"Corn",plural:"corn cobs",price:7,h:.2},egg:{name:"Eggs",plural:"egg boxes",price:10,h:.19},wheat:{name:"Wheat",plural:"wheat bundles",price:0,h:.19},bread:{name:"Bread",plural:"loaves",price:18,h:.21},apple:{name:"Apple",plural:"apples",price:0,h:.24},juice:{name:"Apple juice",plural:"juices",price:22,h:.36},pumpkin:{name:"Pumpkin",plural:"pumpkins",price:30,h:.34},honey:{name:"Honey",plural:"honey jars",price:26,h:.3}},tl={carrot:-2.6,tomato:2.6,soup:-4.9,corn:4.9,egg:-7.2,bread:7.2,juice:-9.5,pumpkin:9.5,honey:-11.8},tp={carrot:15764028,tomato:14828860,soup:14242639,corn:15910205,egg:10471144,bread:13208139,juice:9225791,pumpkin:15899182,honey:15905076},Kn={carrot:{cx:-6.2,cz:-7.6,cols:4,rows:3,sp:1.15,grow:5,yield:1},tomato:{cx:6.2,cz:-7.6,cols:4,rows:3,sp:1.2,grow:7,yield:1},corn:{cx:7,cz:-15.2,cols:4,rows:3,sp:1.2,grow:8,yield:1},wheat:{cx:-7,cz:-15.2,cols:5,rows:3,sp:1.05,grow:7,yield:1},apple:{cx:-7,cz:-23.6,cols:3,rows:2,sp:2.6,grow:10,yield:3,tree:!0},pumpkin:{cx:7,cz:-23.6,cols:3,rows:3,sp:1.55,grow:12,yield:1}},ds={kitchen:{name:"Soup kitchen",x:0,z:-8.2,inType:"tomato",outType:"soup",time:2.2},oven:{name:"Bakery oven",x:0,z:-16.2,inType:"wheat",outType:"bread",time:2.8},press:{name:"Juice press",x:0,z:-24.2,inType:"apple",outType:"juice",time:2.5}},He={x:0,z:-1.7},jn={x:0,z:0},cn={x:-12.6,z:-2.4},ye={x:16.5,z:-11,nestX:13.6,nestZ:-6.8},ps={x:-12.6,z:-6.9},me={x:-15.8,z:-18.3,tableX:-12.9,tableZ:-19.8},ln={step:5,bonus:.03,max:12},xi={first:[150,230],every:[270,390],length:45,pay:1.3},xn={x:15.5,z:8.3,dropX:15.5,dropZ:6},po=5.4,gi={minX:-21,maxX:21,minZ:-31,maxZ:10.5},Qn=[{id:"f_tomato",kind:"field",type:"tomato",name:"Tomato patch",cost:30,req:[]},{id:"s_tomato",kind:"shelf",type:"tomato",name:"Tomato stall",cost:20,req:["f_tomato"]},{id:"h_carrot",kind:"helper",name:"Carrot farmhand",cost:80,req:["s_tomato"],pad:[-6.2,-4.7],route:[["field:carrot","shelf:carrot"]],look:"farm",shirt:5940329},{id:"k_soup",kind:"conv",conv:"kitchen",name:"Soup kitchen",cost:150,req:["s_tomato"]},{id:"dog",kind:"pet",name:"Farm dog",cost:240,req:["h_carrot"],pad:[-11.1,-5.25]},{id:"s_soup",kind:"shelf",type:"soup",name:"Soup stall",cost:100,req:["k_soup"]},{id:"d_flowers",kind:"decor",decor:"flowers",name:"Flower garden",cost:450,req:["s_soup"],pad:[-14.5,-12.5],charm:1},{id:"f_corn",kind:"field",type:"corn",name:"Corn field",cost:260,req:["s_soup"]},{id:"s_corn",kind:"shelf",type:"corn",name:"Corn stall",cost:180,req:["f_corn"]},{id:"h_tomato",kind:"helper",name:"Tomato farmhand",cost:320,req:["s_soup"],pad:[6.2,-4.7],route:[["field:tomato","shelf:tomato"]],look:"farm",shirt:14711391},{id:"e_carrot",kind:"expand",type:"carrot",name:"Bigger carrot patch",cost:380,req:["h_carrot","s_corn"]},{id:"dock",kind:"dock",name:"Delivery dock",cost:350,req:["s_corn"],pad:[xn.dropX,xn.dropZ-.2]},{id:"coop",kind:"coop",name:"Chicken coop",cost:550,req:["s_corn"],pad:[ye.x-1,ye.z+1]},{id:"s_egg",kind:"shelf",type:"egg",name:"Egg stall",cost:400,req:["coop"]},{id:"h_soup",kind:"helper",name:"Soup cook",cost:650,req:["s_egg"],pad:[2.4,-10.6],route:[["field:tomato","in:kitchen"],["out:kitchen","shelf:soup"]],look:"chef",shirt:16052714},{id:"f_wheat",kind:"field",type:"wheat",name:"Wheat field",cost:900,req:["s_egg"]},{id:"oven",kind:"conv",conv:"oven",name:"Bakery oven",cost:1100,req:["f_wheat"]},{id:"s_bread",kind:"shelf",type:"bread",name:"Bread stall",cost:800,req:["oven"]},{id:"h_corn",kind:"helper",name:"Corn farmhand",cost:950,req:["s_bread"],pad:[7,-12.2],route:[["field:corn","shelf:corn"]],look:"farm",shirt:15320170},{id:"h_egg",kind:"helper",name:"Egg collector",cost:1100,req:["s_bread"],pad:[12.4,-5.4],route:[["nest","shelf:egg"]],look:"farm",shirt:8370150},{id:"cashier",kind:"cashier",name:"Cashier",cost:1400,req:["s_bread"],pad:[2.2,-3.4]},{id:"e_tomato",kind:"expand",type:"tomato",name:"Bigger tomato patch",cost:700,req:["h_tomato","s_egg"]},{id:"d_fountain",kind:"decor",decor:"fountain",name:"Village fountain",cost:1600,req:["s_bread"],pad:[14.2,1.6],charm:1},{id:"f_apple",kind:"field",type:"apple",name:"Apple orchard",cost:1800,req:["h_corn"]},{id:"press",kind:"conv",conv:"press",name:"Juice press",cost:2100,req:["f_apple"]},{id:"s_juice",kind:"shelf",type:"juice",name:"Juice stall",cost:1500,req:["press"]},{id:"h_bread",kind:"helper",name:"Baker",cost:1900,req:["s_juice"],pad:[-2.4,-18.6],route:[["field:wheat","in:oven"],["out:oven","shelf:bread"]],look:"chef",shirt:16052714},{id:"e_corn",kind:"expand",type:"corn",name:"Bigger corn field",cost:1500,req:["h_corn","s_juice"]},{id:"d_pond",kind:"decor",decor:"pond",name:"Duck pond",cost:2600,req:["s_juice"],pad:[16,-21],charm:1},{id:"hives",kind:"hive",name:"Beehives",cost:2400,req:["d_flowers","s_juice"],pad:[me.x+1.4,me.z+1.9]},{id:"s_honey",kind:"shelf",type:"honey",name:"Honey stall",cost:1900,req:["hives"]},{id:"h_honey",kind:"helper",name:"Beekeeper",cost:3e3,req:["s_honey"],pad:[me.tableX-.2,me.tableZ-2],route:[["hive","shelf:honey"]],look:"farm",shirt:16174405},{id:"f_pumpkin",kind:"field",type:"pumpkin",name:"Pumpkin patch",cost:3200,req:["s_juice"]},{id:"s_pumpkin",kind:"shelf",type:"pumpkin",name:"Pumpkin stall",cost:2400,req:["f_pumpkin"]},{id:"h_juice",kind:"helper",name:"Juicer",cost:2900,req:["s_pumpkin"],pad:[-2.4,-26.8],route:[["field:apple","in:press"],["out:press","shelf:juice"]],look:"chef",shirt:16052714},{id:"h_pumpkin",kind:"helper",name:"Pumpkin farmhand",cost:3600,req:["s_pumpkin"],pad:[7,-20.2],route:[["field:pumpkin","shelf:pumpkin"]],look:"farm",shirt:11887990},{id:"e_wheat",kind:"expand",type:"wheat",name:"Bigger wheat field",cost:2300,req:["h_bread"]},{id:"d_windmill",kind:"decor",decor:"windmill",name:"Old windmill",cost:5200,req:["s_pumpkin"],pad:[-16,-25.5],charm:2}],mo=Object.fromEntries(Qn.map(i=>[i.id,i])),ru=[{t:"harvest",item:"carrot",n:6,text:"Walk through the carrot patch to pick carrots"},{t:"stock",item:"carrot",n:6,text:"Bring the carrots to the carrot stall"},{t:"sell",item:"carrot",n:5,text:"Sell 5 carrots to visitors"},{t:"collect",n:1,text:"Collect your earnings by the register"},{t:"unlock",id:"f_tomato"},{t:"unlock",id:"s_tomato"},{t:"sell",item:"tomato",n:6,text:"Sell 6 tomatoes"},{t:"unlock",id:"h_carrot",text:"Hire a farmhand to look after the carrots"},{t:"unlock",id:"k_soup"},{t:"make",item:"soup",n:4,text:"Drop tomatoes in the pot to cook 4 soups"},{t:"unlock",id:"s_soup"},{t:"upgrade",n:1,text:"Buy any upgrade from the tool shed"},{t:"unlock",id:"f_corn"},{t:"unlock",id:"s_corn"},{t:"unlock",id:"h_tomato"},{t:"unlock",id:"dock"},{t:"truck",n:1,text:"Fill an order on the delivery truck"},{t:"unlock",id:"coop"},{t:"unlock",id:"s_egg"},{t:"sell",item:"egg",n:8,text:"Sell 8 boxes of eggs"},{t:"unlock",id:"h_soup"},{t:"unlock",id:"f_wheat"},{t:"unlock",id:"oven"},{t:"unlock",id:"s_bread"},{t:"make",item:"bread",n:6,text:"Bake 6 loaves of bread"},{t:"unlock",id:"cashier"},{t:"unlock",id:"h_corn"},{t:"unlock",id:"f_apple"},{t:"unlock",id:"press"},{t:"unlock",id:"s_juice"},{t:"unlock",id:"f_pumpkin"},{t:"unlock",id:"s_pumpkin"},{t:"unlock",id:"hives",text:"Set up beehives by the flower garden"},{t:"unlock",id:"s_honey"},{t:"sell",item:"honey",n:6,text:"Sell 6 jars of honey"}],xo=[{id:"cap",name:"Bigger basket",desc:i=>`Carry ${6+2*i} \u2192 ${8+2*i} items`,base:40,mul:1.6,max:12,icon:"basket"},{id:"speed",name:"Comfy boots",desc:i=>`Walk ${7*i}% \u2192 ${7*(i+1)}% faster`,base:60,mul:1.65,max:10,icon:"boot"},{id:"grow",name:"Rich compost",desc:i=>`Crops grow ${Math.round((1-.92**i)*100)}% \u2192 ${Math.round((1-.92**(i+1))*100)}% faster`,base:90,mul:1.7,max:10,icon:"sprout"},{id:"price",name:"Market charm",desc:i=>`Prices +${10*i}% \u2192 +${10*(i+1)}%`,base:120,mul:1.7,max:15,icon:"tag"},{id:"shelf",name:"Bigger stalls",desc:i=>`Stalls hold ${12+4*i} \u2192 ${16+4*i}`,base:150,mul:1.8,max:6,icon:"crate"},{id:"helper",name:"Farmhand training",desc:i=>`Helpers carry ${4+i} \u2192 ${5+i}, walk faster`,base:220,mul:1.75,max:10,icon:"hat"}],go=(i,t)=>Math.round(i.base*Math.pow(i.mul,t)),_o=i=>Math.round(40*Math.pow(1.42,i-1));var Un={uTime:{value:0},uCloud:{value:.3},uDay:{value:1},uCloudTex:{value:null},uPlayer:{value:new ct(0,-4)}};function Py(){let t=new Uint8Array(65536),e=o=>Array.from({length:o*o},()=>Math.random()),n=[[6,e(6),.68],[13,e(13),.32]],s=(o,a,c,l)=>{let h=c*o,u=l*o,f=Math.floor(h),p=Math.floor(u),g=h-f,_=u-p,x=g*g*(3-2*g),m=_*_*(3-2*_),b=(L,F)=>a[F%o*o+L%o],y=b(f,p),S=b(f+1,p),R=b(f,p+1),E=b(f+1,p+1);return y+(S-y)*x+(R-y)*m+(y-S-R+E)*x*m};for(let o=0;o<128;o++)for(let a=0;a<128;a++){let c=0;for(let[h,u,f]of n)c+=s(h,u,a/128,o/128)*f;let l=(o*128+a)*4;t[l]=t[l+1]=t[l+2]=Math.round(ee(c,0,1)*255),t[l+3]=255}let r=new Zi(t,128,128,an);return r.wrapS=r.wrapT=Ns,r.magFilter=r.minFilter=je,r.needsUpdate=!0,r}Un.uCloudTex.value=Py();var Ly=`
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
`;function sr(i,t={}){return i.onBeforeCompile=e=>{Object.assign(e.uniforms,Un),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vWorldXZ;
uniform float uTime;
uniform vec2 uPlayer;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
  vec4 wxz = vec4( transformed, 1.0 );
  #ifdef USE_INSTANCING
    wxz = instanceMatrix * wxz;
  #endif
  vWorldXZ = ( modelMatrix * wxz ).xz;`),t.grass&&(e.vertexShader=e.vertexShader.replace("#include <project_vertex>",Ly)),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vWorldXZ;
uniform float uTime;
uniform float uCloud;
uniform float uDay;
uniform sampler2D uCloudTex;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
  float cloudN = texture( uCloudTex, vWorldXZ * 0.021 + vec2( uTime * 0.0075, uTime * 0.004 ) ).r;
  reflectedLight.directDiffuse *= 1.0 - uCloud * smoothstep( 0.44, 0.7, cloudN );`),t.grass&&(e.fragmentShader=e.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
  normal = normalize( vNormal );`)),t.water&&(e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  float wv = sin( vWorldXZ.x * 2.3 + uTime * 1.2 ) * sin( vWorldXZ.y * 2.9 - uTime * 0.9 )
           + 0.6 * sin( ( vWorldXZ.x - vWorldXZ.y ) * 4.1 + uTime * 1.7 );
  diffuseColor.rgb *= 0.93 + 0.09 * wv;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  totalEmissiveRadiance += vec3( 0.85, 0.95, 1.0 ) * smoothstep( 1.12, 1.42, wv ) * ( 0.12 + 0.4 * uDay );`))},i.customProgramCacheKey=()=>"nature"+(t.grass?"-grass":"")+(t.water?"-water":""),i.needsUpdate=!0,i}function Dy(){let i=[],t=[],e=[],n=new Mt(6793285),s=new Mt(10935416),r=new Mt;for(let a=0;a<3;a++){let c=a/3*Math.PI*2+U(-.4,.4),l=Math.cos(c),h=Math.sin(c),u=l*.05,f=h*.05,p=.075,g=U(.26,.42),_=U(.04,.1),x=-h*p,m=l*p,b=[[u-x,0,f-m,0],[u+x,0,f+m,0],[u-x*.6+l*_*.5,g*.55,f-m*.6+h*_*.5,.55],[u+x*.6+l*_*.5,g*.55,f+m*.6+h*_*.5,.55],[u+l*_*1.3,g,f+h*_*1.3,1]];for(let y of[[0,1,3],[0,3,2],[2,3,4]])for(let S of y){let[R,E,L,F]=b[S];i.push(R,E,L),e.push(0,1,0),r.copy(n).lerp(s,F),t.push(r.r,r.g,r.b)}}let o=new _e;return o.setAttribute("position",new $t(i,3)),o.setAttribute("normal",new $t(e,3)),o.setAttribute("color",new $t(t,3)),o}function ep(i,t,e=[]){let n=[],s=(p,g)=>{if(!t(p,g))return!1;for(let[_,x,m]of e)if((p-_)**2+(g-x)**2<m*m)return!1;return!0};for(let p=0;p<4e3&&n.length<2700;p++){let g=U(-21.7,21.7),_=U(-31.7,4.1);if(!s(g,_))continue;let x=5+Math.floor(Math.random()*9);for(let m=0;m<x;m++){let b=U(0,Math.PI*2),y=Math.sqrt(Math.random())*1.1,S=g+Math.cos(b)*y,R=_+Math.sin(b)*y;s(S,R)&&n.push([S,R])}}for(let p=0;p<26e3&&n.length<5400;p++){let g=U(-21.7,21.7),_=U(-31.7,4.1);s(g,_)&&n.push([g,_])}for(let p=0;p<6e3&&n.length<6600;p++){let g=U(-34,34),_=U(-42,4);Math.abs(g)<22.2&&_>-32.2||n.push([g,_])}for(let p=0;p<900;p++)n.push([U(-40,40),U(11.2,20)]);let r=sr(new Ge({vertexColors:!0,side:en}),{grass:!0}),o=new Mn(Dy(),r,n.length),a=new Zt,c=new De,l=new C,h=new C,u=new Ie,f=new Mt;return n.forEach(([p,g],_)=>{let x=U(.75,1.25);a.compose(h.set(p,0,g),c.setFromEuler(u.set(0,U(0,Math.PI*2),0)),l.set(x,x*U(.8,1.2),x)),o.setMatrixAt(_,a),Math.random()<.07?f.setRGB(1.06,1.03,.8):f.setScalar(U(.86,1.02)),o.setColorAt(_,f)}),o.receiveShadow=!0,o.frustumCulled=!1,i.add(o),d.grass=o,o}function nl(i,t,e=1,n=28){let s=new zr(i,n);s.rotateX(-Math.PI/2),s.scale(e,1,1),s.translate(0,t,0);let r=new Jt(s,Uy());return r.receiveShadow=!0,r}var ou=null;function Uy(){return ou||(ou=sr(new Ge({color:6275302}),{water:!0})),ou}var au=class{constructor(t){let e=new Ji(.13,6,4);e.scale(.8,.7,1.9);let n=new _e;n.setAttribute("position",new $t([0,0,.15,.34,0,.04,0,0,-.12,.34,0,.04,.66,0,-.16,0,0,-.12],3)),n.computeVertexNormals();let s=new Ge({color:15328990,side:en}),r=new Ge({color:5988211});this.group=new Yt,this.birds=[];for(let o=0;o<5;o++){let a=new Yt,c=new Jt(e,r),l=new Jt(n,s),h=new Jt(n,s);h.scale.x=-1;for(let p of[c,l,h])p.castShadow=!0;a.add(c,l,h);let u=o===0?0:o%2?1:-1,f=Math.ceil(o/2);a.userData={l,r:h,ox:u*f*1.1,oz:-f*1,oy:U(-.3,.3),ph:U(0,6)},this.group.add(a),this.birds.push(a)}this.group.visible=!1,t.add(this.group),this.wait=U(18,30)}update(t){if(!this.group.visible){if(this.wait-=t,this.wait>0||d.night>.3||!d.started)return;let n=Math.random()<.5?1:-1;this.dir=n,this.group.position.set(d.camTarget.x-n*34,U(7.5,9.5),d.camTarget.z+U(-12,2)),this.group.rotation.y=n>0?Math.PI/2:-Math.PI/2,this.group.visible=!0,this.speed=U(5,6.5),this.chirped=!1;return}this.group.position.x+=this.dir*this.speed*t,this.group.position.z+=Math.sin(d.time*.4)*t*.6;for(let n of this.birds){let s=n.userData,o=Math.sin(d.time*.7+s.ph)>.55?.12:Math.sin(d.time*11+s.ph)*.75;s.l.rotation.z=o,s.r.rotation.z=-o,n.position.set(s.ox,s.oy+Math.sin(d.time*2+s.ph)*.12,s.oz)}let e=this.group.position.x-d.camTarget.x;!this.chirped&&Math.abs(e)<6&&(this.chirped=!0,d.audio.chirp()),e*this.dir>36&&(this.group.visible=!1,this.wait=U(45,90))}},el=null;function np(i){el=new au(i),d.flock=el,d.natureU=Un}function ip(i){Un.uTime.value=d.time,d.player&&Un.uPlayer.value.set(d.player.pos.x,d.player.pos.z);let t=1-(d.night||0);Un.uDay.value=t,Un.uCloud.value=nr(.12,.36,t)+(d.rainK||0)*.2,el&&el.update(i)}function op(i){let t=new Cc({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"});return t.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),t.shadowMap.enabled=!0,t.shadowMap.type=Pa,t.outputColorSpace=Be,t}function ap(){let i=new qi;i.background=new Mt(12577023),i.fog=new Ur(12577023,70,150);let t=new ji(16777215,9420650,1.15);i.add(t);let e=new Qi(16773590,2.7);e.castShadow=!0,e.shadow.mapSize.set(2048,2048);let n=e.shadow.camera;n.left=-26,n.right=26,n.top=26,n.bottom=-26,n.near=1,n.far=80,e.shadow.bias=-4e-4,e.shadow.normalBias=.03,i.add(e,e.target);let s=new ze(42,1,.5,200);return d.scene=i,d.camera=s,d.sun=e,d.hemi=t,d.camTarget=new C(0,0,0),d.camZoom=1,{scene:i,camera:s}}var cp=[];function nn(i,t,e,n){cp.push([Math.min(i,e),Math.min(t,n),Math.max(i,e),Math.max(t,n)])}function yo(i,t,e=.4){for(let n of cp)if(i>n[0]-e&&i<n[2]+e&&t>n[1]-e&&t<n[3]+e)return!1;return!0}function lp(i){let t=new Wn(170,140,68,56);t.rotateX(-Math.PI/2),t.translate(0,0,-12);let e=new Float32Array(t.attributes.position.count*3),n=new Mt(_t.grass),s=new Mt(_t.grass2),r=new Mt(10738808),o=new Mt;for(let f=0;f<t.attributes.position.count;f++){let p=t.attributes.position.getX(f),g=t.attributes.position.getZ(f),_=Math.sin(p*.21+Math.cos(g*.17)*2)*.5+Math.sin(g*.13-p*.07)*.5;o.copy(n).lerp(_>0?r:s,Math.abs(_)*.7),e[f*3]=o.r,e[f*3+1]=o.g,e[f*3+2]=o.b}t.setAttribute("color",new Ce(e,3));let a=new Jt(t,sr(new Ge({vertexColors:!0})));a.receiveShadow=!0,i.add(a);let c=new gt,l=_t.sand,h=(f,p,g,_,x,m=l,b=.02)=>{let y=Math.hypot(g-f,_-p),S=Math.atan2(_-p,g-f);c.box(y,b,x,m,(f+g)/2,b/2,(p+_)/2,0,-S,0),c.cyl(x/2,x/2,b,12,m,f,b/2,p),c.cyl(x/2,x/2,b,12,m,g,b/2,_),nn(f-(Math.abs(_-p)>.1?x/2:0),p-x/2,g+(Math.abs(_-p)>.1?x/2:0),_+x/2)};h(-13.5,-2.7,14,-2.7,2.4),h(0,-2.7,0,-27.5,2.2),h(-11.5,-11.7,11.5,-11.7,1.7),h(-11.5,-19.8,11.5,-19.8,1.7),h(13.6,-2.7,13.6,-6.6,1.8),h(-40,5.4,40,5.4,1.6,15389344),c.box(26.8,.022,5,14272416,-1.2,.011,2.45),c.box(26.4,.026,4.6,15918276,-1.2,.013,2.45),nn(-14.4,.2,12,4.8),c.box(110,.02,4.2,12103062,0,.01,8.4),c.box(110,.022,.12,10589823,0,.011,6.35),c.box(110,.022,.12,10589823,0,.011,10.45);for(let f=-54;f<54;f+=3)c.box(1.4,.026,.14,16249054,f,.013,8.4);nn(-60,4.4,60,10.6);let u=dt(c.build(),!1,!0);i.add(u);for(let f in Kn){let p=Kn[f],g=p.cols*p.sp,_=(p.rows+1)*p.sp;nn(p.cx-g/2-.6,p.cz-_/2-p.sp-.6,p.cx+g/2+.6,p.cz+_/2+.6)}nn(-13.2,-1.5,11,1.2),nn(-13.6,-7.8,-11.4,-5.6),nn(-18.2,-20.6,-11.9,-16.4),nn(-2.2,-27,2.2,-5.5),nn(12.5,-14,20,-5.8),nn(-19,-9,-13.8,-3.2),nn(-17.5,-14.5,-11.5,-10),nn(11.5,-25,20.5,-17),nn(-18.5,-28,-13.5,-23),nn(11.8,-.8,16.6,4),nn(cn.x-1,cn.z-1,cn.x+1,cn.z+1)}function hp(i){let t=new gt;Jn(t,-22,-32,22,-32),Jn(t,-22,-32,-22,4.3),Jn(t,22,-32,22,-1.5),Jn(t,-22,4.3,-15,4.3),d.colliders.push({box:[-22.3,4.05,-14.8,4.55]});let e=qd(),n=dt(e,!0,!0);n.position.set(-16.5,0,-6.5),i.add(n),d.colliders.push({box:[-18.8,-8.4,-14.2,-3.4]}),t.box(.08,1,.08,_t.woodDark,-13.6,.5,-3.9),t.box(.3,.25,.45,5214168,-13.6,1.1,-3.9);let s=[],r=(m,b,y)=>{for(let S of s)if((S[0]-m)**2+(S[1]-b)**2<y*y)return!1;return s.push([m,b]),!0};for(let m=0;m<900&&s.length<170;m++){let b=Math.random(),y,S;if(b<.3?(y=U(-40,-23.6),S=U(-48,13)):b<.6?(y=U(23.6,40),S=U(-48,13)):b<.88?(y=U(-40,40),S=U(-50,-33.6)):(y=U(-40,40),S=U(12,24)),!r(y,S,2.3))continue;let R=U(.85,1.35);Math.random()<.55?Yd(t,y,S,R):iu(t,y,S,R)}for(let[m,b,y]of[[-19.5,-1.5,1.1],[19.8,-3.5,1],[-19.8,-18.5,1.2],[19.8,-28.5,1.1],[-10.5,-29.5,1],[10.5,-29.8,.95]])iu(t,m,b,y),d.colliders.push({c:[m,b,.5]});for(let m=0;m<40;m++){let b=Math.random(),[y,S]=b<.33?[U(-21,21),-31.2]:b<.66?[-21.2,U(-31,3)]:[21.2,U(-31,-2)];Yc(t,y,S,U(.7,1.2))}for(let m=0;m<400;m++){let b=U(-21,21),y=U(-31,4);if(!yo(b,y))continue;let S=Math.random();S<.12?su(t,b,y):S<.62?mi(t,b,y,ae([16777215,16174405,15699886,10193876,15167313])):S<.9&&fo(t,b,y,U(.4,.8))}for(let m=0;m<160;m++){let b=U(-45,45),y=U(-46,22);Math.abs(b)<22&&y>-32&&y<4.5||y>4&&y<11||(Math.random()<.25?su(t,b,y):mi(t,b,y,ae([16777215,16174405,15699886])))}let o=new gt,a=[[-11.6,-4.2],[11.6,-4.2],[1.5,-12.8],[-1.5,-20.8],[-12,4.5],[12,4.5],[1.5,-4.2]];for(let[m,b]of a)Zd(t,m,b),$d(o,m,b),d.colliders.push({c:[m,b,.2]});let c=dt(t.build(),!0,!0);i.add(c),d.lampMat=new Ve({color:16774084});let l=new Jt(o.build(),d.lampMat);i.add(l),d.lampPositions=a;let h=document.createElement("canvas");h.width=h.height=64;let u=h.getContext("2d"),f=u.createRadialGradient(32,32,0,32,32,32);f.addColorStop(0,"rgba(255,240,190,1)"),f.addColorStop(.35,"rgba(255,220,140,0.45)"),f.addColorStop(1,"rgba(255,210,120,0)"),u.fillStyle=f,u.fillRect(0,0,64,64);let p=new Hn(h);d.glowMat=new Ci({map:p,blending:ts,depthWrite:!1,transparent:!0,opacity:0});for(let[m,b]of a){let y=new Yi(d.glowMat);y.position.set(m,2.37,b),y.scale.set(2.2,2.2,1),i.add(y)}let g=dt(Xd(),!0,!0);g.position.set(cn.x,0,cn.z),g.rotation.y=.3,i.add(g),d.compostMesh=g,d.colliders.push({c:[cn.x,cn.z,.55]}),d.butterflies=[];let _=[16765503,16777215,15699886,10471144,16752451];for(let m=0;m<9;m++){let b=new Yt,y=ae(_),S=Jd(y),R=dt(S,!1),E=dt(S,!1);E.scale.x=-1,b.add(R,E),b.position.set(U(-18,18),U(.8,1.6),U(-28,2)),i.add(b),d.butterflies.push({g:b,l:R,r:E,t:U(0,10),tx:b.position.x,tz:b.position.z,sp:U(.8,1.4)})}let x=new ui(.06,0);d.ffMat=new Ve({color:16774554,transparent:!0,opacity:0}),d.fireflies=[];for(let m=0;m<26;m++){let b=new Jt(x,d.ffMat);b.position.set(U(-20,20),U(.4,1.6),U(-30,4)),i.add(b),d.fireflies.push({m:b,ox:b.position.x,oz:b.position.z,t:U(0,10)})}}var il=[{t:0,sky:12577023,sun:16773590,si:2.7,hi:1.15,hs:16777215,hg:9420650},{t:.5,sky:12577023,sun:16773590,si:2.7,hi:1.15,hs:16777215,hg:9420650},{t:.62,sky:16767400,sun:16762758,si:2.5,hi:1.05,hs:16771276,hg:10469226},{t:.71,sky:11839964,sun:16757658,si:1.7,hi:1.05,hs:14735103,hg:8822908},{t:.79,sky:7636164,sun:12175615,si:1.35,hi:1.05,hs:13161215,hg:7311232},{t:.88,sky:7636164,sun:12175615,si:1.35,hi:1.05,hs:13161215,hg:7311232},{t:.95,sky:16305592,sun:16765608,si:2.2,hi:1.05,hs:16772829,hg:9420650},{t:1,sky:12577023,sun:16773590,si:2.7,hi:1.15,hs:16777215,hg:9420650}],sp=new Mt,rp=new Mt;function sl(i,t,e,n){return sp.set(i),rp.set(t),n.copy(sp).lerp(rp,e)}var Ny=420;function up(i){d.dayT=(d.dayT+i/Ny)%1;let t=d.dayT,e=0;for(;e<il.length-2&&il[e+1].t<=t;)e++;let n=il[e],s=il[e+1],r=ee((t-n.t)/(s.t-n.t||1),0,1),o=r*r*(3-2*r);sl(n.sky,s.sky,o,d.scene.background),d.scene.fog.color.copy(d.scene.background),sl(n.sun,s.sun,o,d.sun.color),d.sun.intensity=nr(n.si,s.si,o),d.hemi.intensity=nr(n.hi,s.hi,o)*(d.rainK?1-d.rainK*.12:1),sl(n.hs,s.hs,o,d.hemi.color),sl(n.hg,s.hg,o,d.hemi.groundColor);let a=t>.68&&t<.95?Math.min(1,Math.min((t-.68)/.06,(.95-t)/.05)):0;d.night=a,d.lampMat.color.setRGB(1,.95,.75).multiplyScalar(.75+a*.6),d.ffMat.opacity=a*.9,d.glowMat.opacity=a*.85,d.onSky&&d.onSky(t,a)}function cu(i,t,e=!1){let n=d.camera,s=n.aspect,r=Math.tan(js.degToRad(n.fov/2)),o=8.4/r,a=5.4/(r*s),c=ee(Math.max(o,a),18,33)*d.camZoom,l=js.degToRad(50),h=e?1:1-Math.exp(-6*i);d.camTarget.x+=(t.x-d.camTarget.x)*h,d.camTarget.z+=(t.z-.8-d.camTarget.z)*h,d.camTarget.x=ee(d.camTarget.x,gi.minX+3,gi.maxX-3),d.camTarget.z=ee(d.camTarget.z,gi.minZ+2,gi.maxZ-4),n.position.set(d.camTarget.x,Math.sin(l)*c,d.camTarget.z+Math.cos(l)*c),n.lookAt(d.camTarget.x,0,d.camTarget.z);let u=d.sun;u.target.position.set(d.camTarget.x,0,d.camTarget.z-4),u.position.set(d.camTarget.x+12,30,d.camTarget.z+4);let f=ee(c*.62,16,30),p=u.shadow.camera;Math.abs(p.right-f)>.5&&(p.left=-f,p.right=f,p.top=f,p.bottom=-f,p.updateProjectionMatrix())}function fp(i){let t=d.time;for(let e of d.butterflies){e.t+=i;let n=e.g.position,s=e.tx-n.x,r=e.tz-n.z,o=Math.hypot(s,r);o<.5?(e.tx=ee(n.x+U(-6,6),-20,20),e.tz=ee(n.z+U(-6,6),-30,3)):(n.x+=s/o*e.sp*i,n.z+=r/o*e.sp*i,e.g.rotation.y=Math.atan2(s,r)-Math.PI/2),n.y=1.1+Math.sin(e.t*2.3)*.35;let a=Math.sin(e.t*22)*.9;e.l.rotation.z=a,e.r.rotation.z=-a,e.g.visible=d.night<.6}if(d.night>.01)for(let e of d.fireflies)e.t+=i,e.m.position.set(e.ox+Math.sin(e.t*.7)*1.2,.8+Math.sin(e.t*1.3)*.4,e.oz+Math.cos(e.t*.5)*1.2)}function lu(i,t){for(let e of d.colliders)if(!e.off){if(e.c){let n=i.x-e.c[0],s=i.z-e.c[1],r=e.c[2]+t,o=n*n+s*s;if(o<r*r){let a=Math.sqrt(o)||.001;i.x=e.c[0]+n/a*r,i.z=e.c[1]+s/a*r}}else if(e.box){let[n,s,r,o]=e.box,a=ee(i.x,n,r),c=ee(i.z,s,o),l=i.x-a,h=i.z-c,u=l*l+h*h;if(u<t*t)if(u>1e-6){let f=Math.sqrt(u);i.x=a+l/f*t,i.z=c+h/f*t}else{let f=i.x-n,p=r-i.x,g=i.z-s,_=o-i.z,x=Math.min(f,p,g,_);x===f?i.x=n-t:x===p?i.x=r+t:x===g?i.z=s-t:i.z=o+t}}}i.x=ee(i.x,gi.minX,gi.maxX),i.z=ee(i.z,gi.minZ,gi.maxZ)}var hu=420,rl=new Zt,ol=new De,dp=new Ie,al=new C,iM=new C,cl=new Mt,ll=class{constructor(t){this.scene=t;let e=new Ge({color:16777215});this.bits=new Mn(new Gn(1,1,1),e,hu),this.bits.instanceMatrix.setUsage(Ch),this.bits.frustumCulled=!1,this.bits.count=0;for(let s=0;s<hu;s++)this.bits.setColorAt(s,cl.set(16777215));t.add(this.bits),this.parts=[];let n=new Ge({color:16777215,transparent:!0,opacity:.85});this.puffs=new Mn(new ui(1,0),n,120),this.puffs.frustumCulled=!1,this.puffs.count=0;for(let s=0;s<120;s++)this.puffs.setColorAt(s,cl.set(16777215));t.add(this.puffs),this.puffList=[],this.flyers=[],this.billGeo=Bc(),this.billMat=new Ge({vertexColors:!0}),this.billPool=[],this.sparkMat=new Ve({color:16769126}),this.sparkGeo=jd()}burst(t,e,n=10,s=3,r=3,o=.09,a=.9,c=9){for(let l=0;l<n;l++){this.parts.length>=hu&&this.parts.shift();let h=Math.random()*Math.PI*2,u=s*U(.4,1);this.parts.push({p:new C(t.x,t.y,t.z),v:new C(Math.cos(h)*u,r*U(.6,1.3),Math.sin(h)*u),r:new C(U(0,6),U(0,6),U(0,6)),rv:new C(U(-8,8),U(-8,8),U(-8,8)),life:a,max:a,size:o*U(.7,1.3),c:Array.isArray(e)?e[l%e.length]:e,g:c,flat:o>=.12?1:0})}}confetti(t,e=40){this.burst(t,[16739179,16765503,5164484,10193876,16752451,8115081],e,5,7,.14,1.6,9)}puff(t,e=6,n=.35,s=16777215){for(let r=0;r<e;r++){this.puffList.length>=120&&this.puffList.shift();let o=Math.random()*Math.PI*2;this.puffList.push({p:new C(t.x+Math.cos(o)*.3,t.y+U(0,.3),t.z+Math.sin(o)*.3),v:new C(Math.cos(o)*U(.5,1.5),U(.6,1.6),Math.sin(o)*U(.5,1.5)),life:.7,max:.7,size:n*U(.7,1.2),c:s})}}dust(t,e=15852223){this.puffList.length>=120&&this.puffList.shift(),this.puffList.push({p:new C(t.x+U(-.12,.12),.08,t.z+U(-.12,.12)),v:new C(U(-.3,.3),U(.25,.5),U(-.3,.3)),life:.45,max:.45,size:U(.13,.2),c:e})}fly(t,e,n,s=.4,r=1.2,o=null,a=!1,c=0){this.scene.add(t),t.position.copy(e),this.flyers.push({mesh:t,from:e.clone(),to:n,t:0,dur:s,h:r,onDone:o,shrink:a,spin:c})}bill(){let t=this.billPool.pop()||new Jt(this.billGeo,this.billMat);return t.scale.setScalar(1),t.rotation.set(0,U(-.4,.4),0),t.visible=!0,t}freeBill(t){t.parent&&t.parent.remove(t),this.billPool.push(t)}sparkle(){return new Jt(this.sparkGeo,this.sparkMat)}update(t){let e=0;for(let n=this.parts.length-1;n>=0;n--){let s=this.parts[n];if(s.life-=t,s.life<=0){this.parts.splice(n,1);continue}s.v.y-=s.g*t,s.v.multiplyScalar(Math.exp(-1.5*t)),s.p.addScaledVector(s.v,t),s.p.y<.05&&(s.p.y=.05,s.v.y*=-.3,s.v.x*=.6,s.v.z*=.6),s.r.addScaledVector(s.rv,t)}for(let n of this.parts){let s=Math.min(1,n.life/(n.max*.35));dp.set(n.r.x,n.r.y,n.r.z),ol.setFromEuler(dp),al.set(n.size*s,n.size*s*(n.flat?.35:1),n.size*s),rl.compose(n.p,ol,al),this.bits.setMatrixAt(e,rl),this.bits.setColorAt(e,cl.set(n.c)),e++}this.bits.count=e,this.bits.instanceMatrix.needsUpdate=!0,this.bits.instanceColor&&(this.bits.instanceColor.needsUpdate=!0),e=0;for(let n=this.puffList.length-1;n>=0;n--){let s=this.puffList[n];if(s.life-=t,s.life<=0){this.puffList.splice(n,1);continue}s.p.addScaledVector(s.v,t),s.v.multiplyScalar(Math.exp(-3*t))}for(let n of this.puffList){let s=1-n.life/n.max,r=n.size*(.6+s*.8)*(1-s*s);ol.identity(),al.set(r,r,r),rl.compose(n.p,ol,al),this.puffs.setMatrixAt(e,rl),this.puffs.setColorAt(e,cl.set(n.c)),e++}this.puffs.count=e,this.puffs.instanceMatrix.needsUpdate=!0,this.puffs.instanceColor&&(this.puffs.instanceColor.needsUpdate=!0);for(let n=this.flyers.length-1;n>=0;n--){let s=this.flyers[n];s.t=Math.min(1,s.t+t/s.dur);let r=typeof s.to=="function"?s.to():s.to,o=Uc(s.t);s.mesh.position.lerpVectors(s.from,r,o),s.mesh.position.y+=Math.sin(Math.PI*s.t)*s.h,s.spin&&(s.mesh.rotation.y+=s.spin*t),s.shrink&&s.mesh.scale.setScalar(Math.max(.05,1-Math.pow(s.t,3)*.9)),s.t>=1&&(this.flyers.splice(n,1),s.onDone?s.onDone(s.mesh):s.mesh.parent&&s.mesh.parent.remove(s.mesh))}}};var hl=[0,2,4,7,9,12,14,16,19,21,24,26,28],Le=i=>440*Math.pow(2,(i-69)/12),ul=class{constructor(){this.ctx=null,this.sfxOn=!0,this.musicOn=!0,this.popStep=0,this.popT=0,this.dropStep=0,this.dropT=0,this.lastCoin=0,this.nextBar=0,this.bar=0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.ctx=new t}catch{return}let e=this.ctx;this.master=e.createGain(),this.master.gain.value=.9;let n=e.createDynamicsCompressor();n.threshold.value=-18,n.ratio.value=3,this.master.connect(n).connect(e.destination),this.sfx=e.createGain(),this.sfx.gain.value=this.sfxOn?.55:0,this.sfx.connect(this.master),this.mus=e.createGain(),this.mus.gain.value=this.musicOn?.32:0,this.mus.connect(this.master),this.verb=e.createConvolver();let s=e.sampleRate*2.2,r=e.createBuffer(2,s,e.sampleRate);for(let o=0;o<2;o++){let a=r.getChannelData(o);for(let c=0;c<s;c++)a[c]=(Math.random()*2-1)*Math.pow(1-c/s,3)}this.verb.buffer=r,this.verbIn=e.createGain(),this.verbIn.gain.value=.35,this.verbIn.connect(this.verb).connect(this.master),e.state==="suspended"&&e.resume().catch(()=>{}),this.nextBar=e.currentTime+.3}setSfx(t){this.sfxOn=t,this.sfx&&this.sfx.gain.setTargetAtTime(t?.55:0,this.ctx.currentTime,.05)}setMusic(t){this.musicOn=t,this.mus&&this.mus.gain.setTargetAtTime(t?.32:0,this.ctx.currentTime,.3)}note(t,e,n,s,r="sine",o=this.sfx,a=.005,c=.3){let l=this.ctx,h=l.createOscillator(),u=l.createGain();if(h.type=r,h.frequency.value=t,u.gain.setValueAtTime(0,e),u.gain.linearRampToValueAtTime(s,e+a),u.gain.exponentialRampToValueAtTime(1e-4,e+n),h.connect(u).connect(o),c>0){let f=l.createGain();f.gain.value=c,u.connect(f).connect(this.verbIn)}h.start(e),h.stop(e+n+.05)}ok(){return this.ctx&&this.ctx.state==="running"}pop(){if(!this.ok()||!this.sfxOn)return;let t=this.ctx.currentTime;t-this.popT>.7&&(this.popStep=0),this.popT=t;let e=72+hl[Math.min(this.popStep,hl.length-1)];this.popStep++,this.note(Le(e),t,.18,.22,"triangle"),this.note(Le(e+12),t,.08,.05,"sine")}drop(){if(!this.ok()||!this.sfxOn)return;let t=this.ctx.currentTime;t-this.dropT>.7&&(this.dropStep=0),this.dropT=t;let e=60+hl[Math.min(this.dropStep,8)];this.dropStep++,this.note(Le(e),t,.14,.2,"sine"),this.note(Le(e)*2.01,t,.05,.05,"triangle",this.sfx,.002,0)}coin(){if(!this.ok()||!this.sfxOn)return;let t=this.ctx.currentTime;if(t-this.lastCoin<.05)return;this.lastCoin=t;let e=1568+Math.random()*120;this.note(e,t,.12,.12,"square",this.sfx,.002,.1),this.note(e*1.5,t+.06,.3,.1,"sine",this.sfx,.002,.3)}sold(){if(!this.ok()||!this.sfxOn)return;let t=this.ctx.currentTime;this.note(Le(84),t,.15,.08,"sine"),this.note(Le(91),t+.07,.25,.08,"sine")}pay(t){if(!this.ok()||!this.sfxOn)return;let e=this.ctx.currentTime,n=67+hl[t%8];this.note(Le(n),e,.08,.1,"triangle",this.sfx,.002,.05)}unlock(){if(!this.ok()||!this.sfxOn)return;let t=this.ctx.currentTime;[60,64,67,72,76,79,84].forEach((e,n)=>this.note(Le(e),t+n*.06,.9,.13,"triangle",this.sfx,.005,.5)),this.whoosh(t)}level(){if(!this.ok()||!this.sfxOn)return;let t=this.ctx.currentTime;[72,76,79,84,79,84,88].forEach((n,s)=>this.note(Le(n),t+s*.09,.6,.14,"triangle",this.sfx,.005,.5)),[60,64,67].forEach(n=>this.note(Le(n),t+.5,1.6,.08,"sine",this.sfx,.05,.6))}lucky(){if(!this.ok()||!this.sfxOn)return;let t=this.ctx.currentTime;[79,83,86,91,95].forEach((e,n)=>this.note(Le(e),t+n*.055,.7,.09,"sine",this.sfx,.003,.7)),this.note(Le(98),t+.3,1.1,.05,"triangle",this.sfx,.01,.8)}bark(){if(!this.ok()||!this.sfxOn)return;let t=this.ctx,e=t.currentTime;for(let n=0;n<2;n++){let s=e+n*.17,r=t.createOscillator(),o=t.createBiquadFilter(),a=t.createGain();r.type="sawtooth",r.frequency.setValueAtTime(380-n*30,s),r.frequency.exponentialRampToValueAtTime(200,s+.1),o.type="lowpass",o.frequency.value=1100,o.Q.value=3,a.gain.setValueAtTime(1e-4,s),a.gain.linearRampToValueAtTime(.07,s+.012),a.gain.exponentialRampToValueAtTime(1e-4,s+.12),r.connect(o).connect(a).connect(this.sfx),r.start(s),r.stop(s+.14)}}fanfare(){if(!this.ok()||!this.sfxOn)return;let t=this.ctx.currentTime;[67,72,76,79,76,79,84].forEach((e,n)=>this.note(Le(e),t+n*.11,n===6?1.1:.3,.12,"square",this.sfx,.004,.35)),[48,55,60].forEach(e=>this.note(Le(e),t+.66,1.4,.08,"triangle",this.sfx,.02,.5))}quest(){if(!this.ok()||!this.sfxOn)return;let t=this.ctx.currentTime;[79,84,88].forEach((e,n)=>this.note(Le(e),t+n*.08,.5,.11,"sine",this.sfx,.004,.5))}click(){!this.ok()||!this.sfxOn||this.note(880,this.ctx.currentTime,.06,.08,"triangle",this.sfx,.002,0)}honk(){if(!this.ok()||!this.sfxOn)return;let t=this.ctx.currentTime;for(let[e,n]of[[0,392],[.22,392]])this.note(n,t+e,.18,.09,"square",this.sfx,.01,.1),this.note(n*1.26,t+e,.18,.06,"square",this.sfx,.01,.1)}cluck(){if(!this.ok()||!this.sfxOn)return;let t=this.ctx,e=t.currentTime,n=t.createOscillator(),s=t.createGain();n.type="triangle",n.frequency.setValueAtTime(700,e),n.frequency.exponentialRampToValueAtTime(380,e+.09),s.gain.setValueAtTime(1e-4,e),s.gain.linearRampToValueAtTime(.05,e+.01),s.gain.exponentialRampToValueAtTime(1e-4,e+.12),n.connect(s).connect(this.sfx),n.start(e),n.stop(e+.15)}whoosh(t){let e=this.ctx,n=e.sampleRate*.5,s=e.createBuffer(1,n,e.sampleRate),r=s.getChannelData(0);for(let l=0;l<n;l++)r[l]=Math.random()*2-1;let o=e.createBufferSource();o.buffer=s;let a=e.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(400,t),a.frequency.exponentialRampToValueAtTime(3e3,t+.4);let c=e.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(.12,t+.1),c.gain.exponentialRampToValueAtTime(1e-4,t+.5),o.connect(a).connect(c).connect(this.sfx),o.start(t)}chirp(){if(!this.ok()||!this.sfxOn)return;let t=this.ctx,e=t.currentTime+Math.random()*.2,n=2+Math.floor(Math.random()*3),s=2600+Math.random()*1400;for(let r=0;r<n;r++){let o=t.createOscillator(),a=t.createGain(),c=e+r*.11;o.type="sine",o.frequency.setValueAtTime(s,c),o.frequency.exponentialRampToValueAtTime(s*1.35,c+.06),a.gain.setValueAtTime(1e-4,c),a.gain.linearRampToValueAtTime(.025,c+.01),a.gain.exponentialRampToValueAtTime(1e-4,c+.08),o.connect(a).connect(this.mus),o.start(c),o.stop(c+.1)}}update(){if(!this.ok())return;let t=this.ctx,e=3.2;for(;this.nextBar<t.currentTime+.5;){let n=this.nextBar,r=[[48,55,64,71],[45,52,60,67],[41,48,57,64],[43,50,59,62]][Math.floor(this.bar/2)%4];for(let a of r.slice(1)){let c=t.createOscillator(),l=t.createGain(),h=t.createBiquadFilter();h.type="lowpass",h.frequency.value=900,c.type="triangle",c.frequency.value=Le(a),c.detune.value=(Math.random()-.5)*8,l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(.045,n+1),l.gain.linearRampToValueAtTime(.03,n+e-.4),l.gain.exponentialRampToValueAtTime(1e-4,n+e+.8),c.connect(h).connect(l).connect(this.mus);let u=t.createGain();u.gain.value=.5,l.connect(u).connect(this.verbIn),c.start(n),c.stop(n+e+1)}this.note(Le(r[0]-12),n,1.4,.09,"sine",this.mus,.02,.1),this.note(Le(r[0]-12),n+e/2,1.2,.06,"sine",this.mus,.02,.1);let o=8;for(let a=0;a<o;a++)if(Math.random()<(a%2===0?.42:.18)){let c=[72,74,76,79,81,84,86],l=c[Math.floor(Math.random()*c.length)];Math.random()<.4&&(l=r[2]+12);let h=n+a*e/o;this.note(Le(l),h,.9,.07,"sine",this.mus,.004,.5),this.note(Le(l)*4,h,.12,.012,"sine",this.mus,.002,.2)}this.nextBar+=e,this.bar++,Math.random()<.3&&setTimeout(()=>this.chirp(),Math.random()*2500)}}};var uu=new C,Fy=3,fl=()=>Math.min(ln.max,Math.floor((d.S.clovers||0)/ln.step)),pp=()=>1+ln.bonus*fl(),dl=class{constructor(){this.list=[],this.t=U(28,45),this.geo=Xc();let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d"),n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,250,190,0.95)"),n.addColorStop(.4,"rgba(210,255,160,0.45)"),n.addColorStop(1,"rgba(200,255,150,0)"),e.fillStyle=n,e.fillRect(0,0,64,64),this.glowMat=new Ci({map:new Hn(t),blending:ts,depthWrite:!1,transparent:!0}),this.avoid=Qn.filter(s=>s.pad).map(s=>s.pad)}spot(){let t=d.player.pos;for(let e=0;e<200;e++){let n=U(-20.5,20.5),s=U(-30.5,3.5),r=Math.hypot(n-t.x,s-t.z);if(!(r<4||r>24)&&yo(n,s,.6)&&!this.avoid.some(([o,a])=>Math.hypot(o-n,a-s)<1.8)&&!this.list.some(o=>Math.hypot(o.x-n,o.z-s)<4))return[n,s]}return null}spawn(){if(this.list.length>=Fy)return!1;let t=this.spot();if(!t)return!1;let[e,n]=t,s=new Yt;s.position.set(e,0,n);let r=dt(this.geo,!0,!1);r.position.y=.5,r.rotation.x=.5,r.scale.setScalar(1.35),s.add(r);let o=new Yi(this.glowMat);return o.scale.set(1.5,1.5,1),o.position.y=.45,s.add(o),s.scale.setScalar(.001),d.scene.add(s),this.list.push({x:e,z:n,group:s,leaf:r,t:U(0,6),grow:0,sparkT:U(.3,1)}),d.S.cloverSeen||(d.S.cloverSeen=!0,d.ui.toast("A lucky clover sprouted somewhere. Can you find it?","good"),d.ui.setLuck(!0)),!0}nearest(t,e,n){let s=null,r=n;for(let o of this.list){let a=Math.hypot(o.x-t,o.z-e);a<r&&(r=a,s=o)}return s}afterRain(){let t=0;for(;t<2&&this.spawn();)t++;t&&d.ui.toast("The rain woke up some lucky clovers","good")}collect(t){t.gone=!0,this.list.splice(this.list.indexOf(t),1);let e=d.S,n=fl();e.clovers=(e.clovers||0)+1;let s=Math.round((12+5*e.level)*d.game.priceMul()),r=uu.set(t.x,1.2,t.z).clone();d.fx.fly(t.group,t.group.position.clone().setY(.4),()=>uu.set(d.player.pos.x,1.6,d.player.pos.z),.45,1.4,a=>{d.scene.remove(a)},!0,8),d.fx.burst(r,[5620826,9166970,16774054,16777215],18,2.6,4.5,.1,1.1,6),d.audio.lucky(),d.game.earn(s,r,"gold"),d.game.addXP(6),d.game.event("clover",null,1);let o=fl();o>n&&(d.ui.toast(`Lucky charm ${o}! Everything sells for ${Math.round(ln.bonus*o*100)}% more`,"good"),d.fx.confetti(r,40)),d.ui.setLuck(!0,!0)}update(t){if(!d.started)return;this.t-=t,this.t<=0&&(this.t=U(40,75),this.spawn());let e=d.player.pos;for(let n=this.list.length-1;n>=0;n--){let s=this.list[n];if(s.t+=t,s.grow<1){s.grow=Math.min(1,s.grow+t/.6);let r=s.grow;s.group.scale.setScalar(Math.max(.001,1+2.70158*(r-1)**3+1.70158*(r-1)**2))}s.leaf.rotation.y+=t*1.4,s.leaf.position.y=.5+Math.sin(s.t*2.4)*.08,s.sparkT-=t,s.sparkT<=0&&(s.sparkT=U(.7,1.4),d.fx.burst(uu.set(s.x,.7,s.z),[16774054,16777215],2,.6,1.6,.05,.7,1)),s.grow>=1&&Math.hypot(e.x-s.x,e.z-s.z)<.9&&this.collect(s)}}};function fu(){let i=d.S.clovers||0,t=fl(),e=t>=ln.max?null:(t+1)*ln.step-i;return{n:i,tier:t,bonus:Math.round(ln.bonus*t*100),next:e,prog:t>=ln.max?1:ee(i%ln.step/ln.step,0,1)}}var Gt=i=>document.getElementById(i),Nn=new C,pl=class{constructor(){this.input={x:0,y:0},this.keys={},this.joy={id:null,ox:0,oy:0,active:!1},this.pointers=new Map,this.pinch=0,this.bubbles=new Map,this.floats=[],this.shownCash=0,this.cashBump=0,this.labels=Gt("labels"),this.bindInput(),this.bindButtons()}bindInput(){let t=Gt("touch");t.addEventListener("pointerdown",n=>{if(d.audio.init(),this.pointers.set(n.pointerId,{x:n.clientX,y:n.clientY}),this.pointers.size===2){this.endJoy();let[s,r]=[...this.pointers.values()];this.pinch=Math.hypot(s.x-r.x,s.y-r.y);return}if(this.joy.id===null){this.joy={id:n.pointerId,ox:n.clientX,oy:n.clientY,active:!0};let s=Gt("joy");s.style.transform=`translate(${n.clientX-60}px, ${n.clientY-60}px)`,s.classList.add("on"),Gt("knob").style.transform="translate(0px, 0px)"}try{t.setPointerCapture(n.pointerId)}catch{}n.preventDefault()}),t.addEventListener("pointermove",n=>{if(!this.pointers.has(n.pointerId))return;if(this.pointers.set(n.pointerId,{x:n.clientX,y:n.clientY}),this.pointers.size===2){let[h,u]=[...this.pointers.values()],f=Math.hypot(h.x-u.x,h.y-u.y);this.pinch>0&&(d.camZoom=ee(d.camZoom*(this.pinch/f),.7,1.35)),this.pinch=f;return}if(n.pointerId!==this.joy.id)return;let s=n.clientX-this.joy.ox,r=n.clientY-this.joy.oy,o=Math.hypot(s,r),a=52;o>a&&(this.joy.ox+=s/o*(o-a),this.joy.oy+=r/o*(o-a),Gt("joy").style.transform=`translate(${this.joy.ox-60}px, ${this.joy.oy-60}px)`,s=s/o*a,r=r/o*a),Gt("knob").style.transform=`translate(${s}px, ${r}px)`;let c=Math.min(1,o/a),l=o>4?c/Math.max(.001,Math.hypot(s,r)):0;this.input.x=s*l,this.input.y=r*l});let e=n=>{this.pointers.delete(n.pointerId),this.pointers.size<2&&(this.pinch=0),n.pointerId===this.joy.id&&this.endJoy()};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e),t.addEventListener("wheel",n=>{d.camZoom=ee(d.camZoom*(1+Math.sign(n.deltaY)*.08),.7,1.35),n.preventDefault()},{passive:!1}),window.addEventListener("keydown",n=>{n.target&&n.target.tagName==="BUTTON"&&(n.key===" "||n.key==="Enter")||(this.keys[n.key.toLowerCase()]=!0,d.audio.init(),["arrowup","arrowdown","arrowleft","arrowright"," "].includes(n.key.toLowerCase())&&n.preventDefault(),n.key==="Escape"&&this.closeModal())}),window.addEventListener("keyup",n=>{this.keys[n.key.toLowerCase()]=!1}),window.addEventListener("blur",()=>{this.keys={},this.endJoy()})}endJoy(){this.joy.id=null,this.joy.active=!1,this.input.x=this.input.y=0,Gt("joy").classList.remove("on")}readInput(){if(this.joy.active)return this.input;let t=this.keys,e=(t.d||t.arrowright?1:0)-(t.a||t.arrowleft?1:0),n=(t.s||t.arrowdown?1:0)-(t.w||t.arrowup?1:0),s=Math.hypot(e,n);return s>0&&(e/=s,n/=s),{x:e,y:n}}bindButtons(){Gt("btnUp").addEventListener("click",()=>{d.audio.init(),d.audio.click(),this.openUpgrades()}),Gt("btnLuck").addEventListener("click",()=>{d.audio.init(),d.audio.click(),this.openLuck()}),Gt("btnSet").addEventListener("click",()=>{d.audio.init(),d.audio.click(),this.openSettings()}),Gt("modalBg").addEventListener("click",t=>{t.target===Gt("modalBg")&&this.closeModal()}),Gt("modalClose").addEventListener("click",()=>this.closeModal())}openModal(t,e,n=""){Gt("modalTitle").textContent=t,Gt("modalBody").innerHTML=e,Gt("modal").className=n,Gt("modalBg").classList.add("on"),this.modalOpen=!0,d.ui.endJoy()}closeModal(){Gt("modalBg").classList.remove("on"),this.modalOpen=!1,this.modalKind=null}openUpgrades(){this.modalKind="up",this.openModal("Tool shed",'<div id="upList"></div>',"sheet"),this.renderUpgrades()}renderUpgrades(){let t=Gt("upList");t&&(t.innerHTML=xo.map(e=>{let n=d.S.up[e.id]||0,s=n>=e.max,r=go(e,n),o=!s&&d.S.cash>=r,a=Array.from({length:Math.min(e.max,15)},(c,l)=>`<i class="${l<n?"f":""}"></i>`).join("");return`<div class="up">
        <img src="${d.iconURL["up_"+e.id]||""}" alt="">
        <div class="upText"><b>${e.name}</b><span>${s?"Fully upgraded":e.desc(n)}</span><div class="dots">${a}</div></div>
        <button class="buy${o?"":" no"}" data-id="${e.id}" ${s?"disabled":""}>${s?"Max":`<img src="${d.iconURL.bill}" alt="">${Fe(r)}`}</button>
      </div>`}).join(""),t.querySelectorAll("button.buy").forEach(e=>e.addEventListener("click",()=>{d.game.buyUpgrade(e.dataset.id)?this.renderUpgrades():(e.classList.remove("shake"),e.offsetWidth,e.classList.add("shake"))})))}openSettings(){this.modalKind="set";let t=d.S,e=t.stats,n=Math.floor((e.play||0)/60),s=`
      <div class="setRow"><span>Music</span><button class="tog${t.settings.music?" on":""}" id="togMusic" aria-pressed="${t.settings.music}"><i></i></button></div>
      <div class="setRow"><span>Sound effects</span><button class="tog${t.settings.sfx?" on":""}" id="togSfx" aria-pressed="${t.settings.sfx}"><i></i></button></div>
      <div class="stats">
        <div><b>${Fe(e.earned||0)}</b><span>earned in total</span></div>
        <div><b>${Fe(e.served||0)}</b><span>happy visitors</span></div>
        <div><b>${Fe(e.harvested||0)}</b><span>crops picked</span></div>
        <div><b>${Fe(e.trucks||0)}</b><span>truck orders</span></div>
        <div><b>${Object.keys(t.unlocked).length}</b><span>places built</span></div>
        <div><b>${n}m</b><span>time on the farm</span></div>
        <div><b>${t.clovers||0}</b><span>lucky clovers</span></div>
        <div><b>${e.festivals||0}</b><span>market days</span></div>
      </div>
      <p class="hint">Move with a finger anywhere on the screen, or with WASD / arrow keys. Walk over crops to pick them, near stalls to stock them, and stand on a price tag to build.</p>
      <button class="danger" id="btnReset">Start a new farm</button>`;this.openModal("Settings",s),Gt("togMusic").addEventListener("click",r=>{t.settings.music=!t.settings.music,d.audio.setMusic(t.settings.music),r.currentTarget.classList.toggle("on",t.settings.music),r.currentTarget.setAttribute("aria-pressed",t.settings.music)}),Gt("togSfx").addEventListener("click",r=>{t.settings.sfx=!t.settings.sfx,d.audio.setSfx(t.settings.sfx),r.currentTarget.classList.toggle("on",t.settings.sfx),r.currentTarget.setAttribute("aria-pressed",t.settings.sfx)}),Gt("btnReset").addEventListener("click",r=>{let o=r.currentTarget;if(!o.dataset.sure){o.dataset.sure="1",o.textContent="Tap again to erase this farm";return}d.game.reset()})}openLuck(){this.modalKind="luck";let t=fu(),e=t.next===null?"Your luck is as high as it goes.":`Find ${t.next} more for the next lucky charm (+${Math.round(ln.bonus*100)}% prices).`,n=`
      <div class="luckBig"><img src="${d.iconURL.clover}" alt=""><div><b>${t.n}</b><span>lucky clovers found</span></div></div>
      <p class="hint">Four-leaf clovers sprout in the grass now and then, and after rain. Walk over one to pick it.</p>
      <p class="hint">Every ${ln.step} clovers make the whole market luckier. Right now everything sells for <b>${t.bonus}%</b> more.</p>
      <p class="hint">${e}${d.dog?" Your dog barks when it finds one.":""}</p>`;this.openModal("Lucky clovers",n)}setLuck(t,e=!1){let n=Gt("btnLuck");if(!t&&!d.S.cloverSeen)return;n.hidden=!1;let s=fu();Gt("luckText").textContent=s.n,n.querySelector("#luckBar b").style.width=Math.round(s.prog*100)+"%",e&&(n.classList.remove("bump"),n.offsetWidth,n.classList.add("bump"))}setFestival(t,e=1,n=0){let s=Gt("fest");if(!t){s.hidden=!0;return}s.hidden=!1,Gt("festText").textContent=`prices +${Math.round((xi.pay-1)*100)}% \xB7 ${Math.ceil(n)}s`,s.querySelector("#festBar b").style.width=Math.round(e*100)+"%"}update(t){let e=d.S,n=e.cash-this.shownCash;Math.abs(n)<.5?this.shownCash=e.cash:this.shownCash+=n*(1-Math.exp(-10*t));let s=Fe(this.shownCash);s!==this._cashTxt&&(Gt("cash").textContent=s,this._cashTxt=s),this.cashBump>0&&(this.cashBump-=t,Gt("cashPill").style.transform=`scale(${1+Math.max(0,this.cashBump)*.5})`);let r=_o(e.level),o=ee(e.xp/r*100,0,100);Math.abs(o-(this._xp||-1))>.2&&(Gt("xpFill").style.width=o+"%",this._xp=o),this._lvl!==e.level&&(Gt("lvl").textContent=e.level,this._lvl=e.level),this.modalKind==="up"&&(this._upT=(this._upT||0)-t,this._upT<=0&&(this._upT=.4,this.refreshBuyButtons())),this.updateLabels(t)}refreshBuyButtons(){document.querySelectorAll("#upList button.buy").forEach(t=>{let e=xo.find(s=>s.id===t.dataset.id),n=d.S.up[e.id]||0;t.classList.toggle("no",n>=e.max||d.S.cash<go(e,n))})}bumpCash(){this.cashBump=.18}setQuest(t){let e=Gt("quest");if(!t){e.classList.add("hide");return}e.classList.remove("hide","done"),Gt("qIcon").src=t.icon&&d.iconURL[t.icon]||"",Gt("qText").textContent=t.text,Gt("qReward").innerHTML=`<img src="${d.iconURL.bill}" alt="">${Fe(t.reward)}`,this.setQuestProgress(t.prog,t.n)}setQuestProgress(t,e){Gt("qBar").style.width=ee(t/e*100,0,100)+"%",Gt("qCount").textContent=`${Math.min(t,e)} / ${e}`}questDone(){Gt("quest").classList.add("done")}pulseUpgrades(t){Gt("btnUp").classList.toggle("pulse",t)}toast(t,e=""){let n=document.createElement("div");n.className="toast "+e,n.textContent=t;let s=Gt("toasts");for(;s.children.length>=2;)s.firstChild.remove();s.appendChild(n),setTimeout(()=>n.classList.add("out"),2300),setTimeout(()=>n.remove(),2800)}levelBanner(t,e){let n=Gt("levelUp");Gt("luNum").textContent=t,Gt("luBonus").innerHTML=`<img src="${d.iconURL.bill}" alt="">+${Fe(e)} bonus`,n.classList.remove("on"),n.offsetWidth,n.classList.add("on"),clearTimeout(this._lu),this._lu=setTimeout(()=>n.classList.remove("on"),2600)}project(t,e){return Nn.copy(t).project(d.camera),e.x=(Nn.x*.5+.5)*this.w,e.y=(-Nn.y*.5+.5)*this.h,e.vis=Nn.z<1&&e.x>-60&&e.x<this.w+60&&e.y>-60&&e.y<this.h+60,e}floatText(t,e,n=""){let s=document.createElement("div");s.className="float "+n,s.textContent=t,this.labels.appendChild(s),this.floats.push({el:s,pos:e.clone(),t:0})}addBubble(t){let e=document.createElement("div");e.className="bubble",e.innerHTML=`<img src="${d.iconURL[t.type]}" alt=""><span></span>`,this.labels.appendChild(e),this.bubbles.set(t,{el:e,span:e.querySelector("span"),dirty:!0,kind:"cust"})}addTruckBubble(t){let e=document.createElement("div");e.className="bubble truck",this.labels.appendChild(e),this.bubbles.set(t,{el:e,dirty:!0,kind:"truck"})}bubbleDirty(t){let e=this.bubbles.get(t);e&&(e.dirty=!0)}removeBubble(t){let e=this.bubbles.get(t);e&&(e.el.remove(),this.bubbles.delete(t))}updateLabels(t){this.w=window.innerWidth,this.h=window.innerHeight;let e={};for(let[n,s]of this.bubbles)if(s.kind==="cust"){Nn.set(n.pos.x,2.05,n.pos.z),this.project(Nn,e);let r=e.vis&&(n.state==="queue"||n.state==="shop"||n.happy>0);if(s.el.style.display=r?"":"none",!r)continue;if(s.el.style.transform=`translate(${e.x|0}px, ${e.y|0}px) translate(-50%, -100%)`,s.dirty){s.dirty=!1;let o=n.want-n.got;n.happy>0?(s.el.classList.add("happy"),s.span.textContent=""):s.span.textContent=String(o)}}else if(s.kind==="truck"){let r=n,o=r.state==="waiting"&&r.order;if(Nn.set(r.group.position.x+.6,2.7,r.group.position.z),this.project(Nn,e),s.el.style.display=o&&e.vis?"":"none",!o||!e.vis)continue;let a=r.order.map(h=>h.have).join(",")+":"+r.order.length;s.key!==a&&(s.key=a,s.el.innerHTML=r.order.map(h=>`<div class="ord${h.have>=h.need?" ok":""}"><img src="${d.iconURL[h.type]}" alt=""><span>${Math.min(h.have,h.need)}/${h.need}</span></div>`).join("")+`<div class="rew"><img src="${d.iconURL.bill}" alt="">${Fe(r.reward())}</div>`,s.w=s.el.offsetWidth);let c=(s.w||200)/2+8,l=ee(e.x,c,Math.max(c,this.w-c));s.el.style.transform=`translate(${l|0}px, ${e.y|0}px) translate(-50%, -100%)`}for(let n=this.floats.length-1;n>=0;n--){let s=this.floats[n];if(s.t+=t,s.t>1.1){s.el.remove(),this.floats.splice(n,1);continue}Nn.copy(s.pos),Nn.y+=s.t*1.4,this.project(Nn,e),s.el.style.transform=`translate(${e.x|0}px, ${e.y|0}px) translate(-50%, -50%) scale(${s.t<.15?.6+s.t*2.7:1})`,s.el.style.opacity=s.t>.75?String(1-(s.t-.75)/.35):"1"}}};var ml={};function gn(i){let e=(ml[i]||(ml[i]=[])).pop()||Nc(i);return e.visible=!0,e.scale.setScalar(1),e.rotation.set(0,0,0),e}function Ni(i){i.parent&&i.parent.remove(i),(ml[i.userData.type]||(ml[i.userData.type]=[])).push(i)}var Ui=new C,mp=.3;function xp(i,t,e,n){if(i.t<1){i.t=Math.min(1,i.t+e/i.dur);let s=Uc(i.t),r=i.mesh;r.position.lerpVectors(i.from,t,s),r.position.y+=Math.sin(Math.PI*i.t)*n;let o=.75+.25*s;return r.scale.setScalar(i.t<1?o:1),i.t>=1&&(i.land=.18),!0}return!1}var rr=class{constructor(t,e=6){this.anchor=t,this.cap=e,this.items=[],this.lean=new ct,this.leanV=new ct}get count(){return this.items.length}get full(){return this.items.length>=this.cap}countOf(t){let e=0;for(let n of this.items)n.type===t&&e++;return e}add(t,e,n){this.anchor.add(e);let s=n?this.anchor.worldToLocal(Ui.copy(n)).clone():new C(0,0,0);e.position.copy(s),this.items.push({type:t,mesh:e,t:0,dur:mp,from:s,land:0,yaw:U(-.12,.12)})}take(t=null){for(let e=this.items.length-1;e>=0;e--){let n=this.items[e];if(t===null||n.type===t){this.items.splice(e,1);let s=n.mesh.getWorldPosition(new C);return{type:n.type,mesh:n.mesh,world:s}}}return null}types(){return this.items.map(t=>t.type)}clear(t){for(let e of this.items)t(e.mesh);this.items=[]}update(t,e=0,n=0){let s=ee(-e*.03,-.25,.25),r=ee(-n*.03,-.25,.25),o=140,a=9;this.leanV.x+=((s-this.lean.x)*o-this.leanV.x*a)*t,this.leanV.y+=((r-this.lean.y)*o-this.leanV.y*a)*t,this.lean.x+=this.leanV.x*t,this.lean.y+=this.leanV.y*t;let c=this.cap>16?2:1,l=[0,0];for(let h=0;h<this.items.length;h++){let u=this.items[h],f=h%c,p=Ze[u.type].h,g=l[f];l[f]+=p;let _=Math.pow(g,1.25)*.55;if(Ui.set((c===2?f?.2:-.2:0)+this.lean.x*_,g,this.lean.y*_),!xp(u,Ui,t,.9))if(u.mesh.position.lerp(Ui,ee(t*22,0,1)),u.land>0){u.land-=t;let x=1+Math.sin(u.land/.18*Math.PI)*.18;u.mesh.scale.set(x,2-x,x)}else u.mesh.scale.setScalar(1);u.mesh.rotation.set(this.lean.y*_*.6,u.yaw,-this.lean.x*_*.6)}}},_i=class{constructor(t,e,{cols:n=3,rows:s=2,sx:r=.42,sz:o=.36,cap:a=12}={}){this.parent=t,this.origin=e.clone(),this.cols=n,this.rows=s,this.sx=r,this.sz=o,this.cap=a,this.items=[],this.incoming=0}get count(){return this.items.length}get full(){return this.items.length>=this.cap}slot(t,e,n){let s=this.cols*this.rows,r=Math.floor(t/s),o=t%s,a=o%this.cols,c=Math.floor(o/this.cols),l=Ze[e].h;return n.set(this.origin.x+(a-(this.cols-1)/2)*this.sx,this.origin.y+r*l*1.02,this.origin.z+(c-(this.rows-1)/2)*this.sz)}add(t,e,n,s=mp){this.parent.add(e);let r=n?this.parent.worldToLocal(Ui.copy(n)).clone():this.slot(this.items.length,t,new C);e.position.copy(r),e.rotation.set(0,U(-.12,.12),0),this.items.push({type:t,mesh:e,t:n?0:1,dur:s,from:r,land:0})}take(){let t=this.items.pop();if(!t)return null;let e=t.mesh.getWorldPosition(new C);return{type:t.type,mesh:t.mesh,world:e}}worldPos(t=new C){return this.parent.localToWorld(t.copy(this.origin))}topWorld(t=new C){let e=Math.max(0,this.items.length-1),n=this.items.length?this.items[e].type:"tomato";return this.slot(e,n,t),this.parent.localToWorld(t)}update(t){for(let e=0;e<this.items.length;e++){let n=this.items[e];if(this.slot(e,n.type,Ui),!xp(n,Ui,t,.8)){if(n.land>0){n.land-=t;let s=1+Math.sin(n.land/.18*Math.PI)*.2;n.mesh.scale.set(s,2-s,s)}else n.mesh.scale.x!==1&&n.mesh.scale.setScalar(1);n.mesh.position.copy(Ui)}}}};var wn=new C,ti=Math.PI;function $e(i,t=0){i.userData.pop=-t,i.scale.setScalar(.001),d.popping.push(i)}function _p(i){for(let t=d.popping.length-1;t>=0;t--){let e=d.popping[t];e.userData.pop+=i/.55;let n=ee(e.userData.pop,0,1);e.scale.setScalar(Math.max(.001,Cd(n))),n>=1&&(e.scale.setScalar(1),d.popping.splice(t,1))}}var Oy={carrot:1.55,tomato:1.2,corn:1.05,wheat:1.25,pumpkin:1.15},du=()=>Math.pow(.92,d.S.up.grow||0)*(d.rainK?1-.3*d.rainK:1),vo=class{constructor(t,e){this.type=t,this.def=Kn[t],this.group=new Yt,this.group.position.set(this.def.cx,0,this.def.cz),d.scene.add(this.group),this.plants=[],this.rows=this.def.rows+(d.S.unlocked["e_"+t]?1:0),this.buildSoil();for(let n=0;n<this.rows;n++)for(let s=0;s<this.def.cols;s++)this.addPlant(n,s,e?(n*this.def.cols+s)*.04:0);e&&$e(this.group)}get pos(){return{x:this.def.cx,z:this.def.cz-(this.rows-this.def.rows)*this.def.sp/2}}localZ(t){return((this.def.rows-1)/2-t)*this.def.sp}buildSoil(){this.soil&&(this.group.remove(this.soil),this.soil.geometry.dispose());let t=this.def;if(t.tree){let e=new gt;for(let n=0;n<this.rows;n++)for(let s=0;s<t.cols;s++)e.cyl(.9,1,.06,10,_t.soil,(s-(t.cols-1)/2)*t.sp,.03,this.localZ(n));this.soil=dt(e.build(),!1,!0)}else{let e=t.cols*t.sp+.3,n=this.rows*t.sp+.3;this.soil=dt(Pd(e,n,this.rows),!1,!0),this.soil.position.z=(this.localZ(0)+this.localZ(this.rows-1))/2}this.group.add(this.soil)}addPlant(t,e,n=0){let s=this.def,r=(e-(s.cols-1)/2)*s.sp,o=this.localZ(t),a={field:this,lx:r,lz:o,x:s.cx+r,z:s.cz+o,ripe:!1,t:U(.6,1),golden:!1,left:0,pop:0,claimed:null};return s.tree?(a.mesh=dt(Fc(),!0,!1),a.fruit=dt(Oc(),!0,!1),a.mesh.add(a.fruit),a.mesh.rotation.y=U(0,ti*2),d.colliders.push({c:[a.x,a.z,.3]})):(a.mesh=dt(nu(this.type).young,!0,!1),a.base=Oy[this.type]||1,a.mesh.position.y=s.tree?0:.14,a.mesh.rotation.y=U(-.4,.4)),a.mesh.position.x=r,a.mesh.position.z=o,s.tree||(a.mesh.position.y=.14),this.group.add(a.mesh),this.plants.push(a),this.setVisual(a),n&&$e(a.mesh,n),a}expand(){this.rows++,this.buildSoil();let t=this.rows-1;for(let e=0;e<this.def.cols;e++)this.addPlant(t,e,e*.06);d.fx.confetti(wn.set(this.def.cx,.5,this.def.cz+this.localZ(t)),30)}setVisual(t){let e=this.def.tree?null:nu(this.type);if(this.def.tree){let n=t.ripe?Math.max(.35,t.left/this.def.yield):ee(t.t,.05,1)*.8;t.fruit.scale.setScalar(Math.max(.001,n))}else t.ripe?t.mesh.geometry!==e.ripe&&(t.mesh.geometry=e.ripe):(t.mesh.geometry!==e.young&&(t.mesh.geometry=e.young),t.mesh.scale.setScalar((.35+.65*ee(t.t,0,1))*t.base))}ripen(t){t.ripe=!0,t.t=1,t.left=this.def.yield,t.pop=.35,t.golden=Math.random()<.035,t.golden&&(t.spark=d.fx.sparkle(),t.spark.position.set(t.lx,this.def.tree?3.2:1.1,t.lz),this.group.add(t.spark)),this.setVisual(t)}harvest(t){if(!t.ripe)return null;let e=t.golden;return t.left--,d.fx.burst(wn.set(t.x,this.def.tree?1.8:.4,t.z),[6142807,9164395,4168264],5,1.6,2.5,.07,.6),t.left<=0&&(t.ripe=!1,t.t=0,t.claimed=null,t.spark&&(this.group.remove(t.spark),t.spark=null),t.golden=!1,t.pop=.25),this.setVisual(t),{golden:e,world:wn.set(t.x,this.def.tree?1.9:.35,t.z).clone()}}nearestRipe(t,e,n=1e9,s=null){let r=null,o=n*n;for(let a of this.plants){if(!a.ripe||s&&a.claimed&&a.claimed!==s)continue;let c=(a.x-t)**2+(a.z-e)**2;c<o&&(o=c,r=a)}return r}ripeCount(){let t=0;for(let e of this.plants)e.ripe&&(t+=e.left);return t}update(t){let e=du(),n=d.time;for(let s of this.plants){if(s.ripe||(s.t+=t/(this.def.grow*e),s.t>=1?this.ripen(s):this.setVisual(s)),s.pop>0){s.pop-=t;let r=Math.sin(Math.max(0,s.pop)/.35*ti)*.22;this.def.tree?s.fruit.scale.setScalar(Math.max(.001,(s.ripe?Math.max(.35,s.left/this.def.yield):ee(s.t,.05,1)*.8)*(1+r*.4))):s.mesh.scale.setScalar((s.ripe?1:.35+.65*s.t)*(1+r)*s.base)}else s.ripe&&!this.def.tree&&s.mesh.scale.x!==s.base&&s.mesh.scale.setScalar(s.base);this.def.tree||(s.mesh.rotation.z=Math.sin(n*1.6+s.x*.7+s.z)*.06),s.spark&&(s.spark.rotation.y+=t*3,s.spark.position.y=(this.def.tree?3.2:1.1)+Math.sin(n*4)*.1)}}};function ky(i,t=!0){let e=document.createElement("canvas");e.width=e.height=128;let n=e.getContext("2d");t&&(n.fillStyle="#fffaf0",n.beginPath(),n.arc(64,64,60,0,ti*2),n.fill(),n.lineWidth=6,n.strokeStyle="#a66a3e",n.stroke()),d.icons[i]&&n.drawImage(d.icons[i],14,14,100,100);let s=new Hn(e);return s.colorSpace=Be,s.anisotropy=4,s}var gp=()=>12+4*(d.S.up.shelf||0),bo=class{constructor(t,e){this.type=t,this.x=tl[t],this.z=0,this.group=new Yt,this.group.position.set(this.x,0,0),d.scene.add(this.group),this.mesh=dt(Ud(tp[t]),!0,!0),this.group.add(this.mesh);let n=new Jt(new Wn(.62,.62),new Ve({map:ky(t),transparent:!0}));n.position.set(.9,1.68,.5),this.group.add(n),this.pile=new _i(this.group,new C(0,.8,.02),{cols:4,rows:3,sx:.42,sz:.31,cap:gp()}),this.queue=[],this.collider={box:[this.x-.98,-.6,this.x+.98,.6]},d.colliders.push(this.collider),e&&$e(this.group)}spot(t){return{x:this.x,z:1.45+t*.95}}update(t){this.pile.cap=gp(),this.pile.update(t)}},xl=class{constructor(t,e){this.id=t,this.def=ds[t],this.x=this.def.x,this.z=this.def.z,this.group=new Yt,this.group.position.set(this.x,0,this.z),d.scene.add(this.group);let n=t==="kitchen"?zc():t==="oven"?Vc():Gc();this.model=dt(n,!0,!0),this.group.add(this.model),t==="kitchen"&&(this.flame=new Jt(kd(),new Ve({vertexColors:!0})),this.flame.position.y=.02,this.group.add(this.flame)),t==="oven"&&(this.glowMat=new Ve({color:5909016}),this.glow=new Jt(Bd(),this.glowMat),this.group.add(this.glow));let s=dt(Fd(1.3,.95),!0,!0);s.position.set(-1.7,0,1.75);let r=dt(Od(1.3,.95),!0,!0);r.position.set(1.7,0,1.75),this.group.add(s,r),this.in=new _i(this.group,new C(-1.7,.11,1.75),{cols:3,rows:2,sx:.4,sz:.4,cap:12}),this.out=new _i(this.group,new C(1.7,.57,1.75),{cols:3,rows:2,sx:.4,sz:.4,cap:12}),this.inPos={x:this.x-1.7,z:this.z+1.75},this.outPos={x:this.x+1.7,z:this.z+1.75},this.busy=!1,this.t=0,this.puffT=0,d.colliders.push({c:[this.x,this.z,t==="oven"?1.25:1.05]}),e&&$e(this.group)}update(t){if(this.in.update(t),this.out.update(t),!this.busy&&this.in.count>0&&this.out.count<this.out.cap){let n=this.in.take();this.busy=!0,this.t=0,d.fx.fly(n.mesh,n.world,wn.set(this.x,1.2,this.z).clone(),.35,.9,s=>Ni(s),!0)}let e=this.id==="oven"?1.4:1.3;if(this.busy){this.t+=t/this.def.time,this.puffT-=t,this.puffT<=0&&(this.puffT=.28,this.id==="oven"?d.fx.puff(wn.set(this.x+.3,2.2,this.z-.35),1,.22,14540253):d.fx.puff(wn.set(this.x+U(-.3,.3),e,this.z+U(-.3,.3)),1,.2,16777215));let n=Math.sin(this.t*ti*6)*.03;if(this.model.scale.set(1-n,1+n,1-n),this.t>=1){this.busy=!1,this.model.scale.setScalar(1);let s=gn(this.def.outType);this.out.add(this.def.outType,s,wn.set(this.x,e+.3,this.z).clone(),.45),d.game.event("make",this.def.outType,1)}}if(this.flame){let n=this.busy?1.15:.75;this.flame.scale.set(n+Math.sin(d.time*17)*.08,n+Math.sin(d.time*23)*.15,n+Math.cos(d.time*19)*.08)}this.glow&&this.glowMat.color.setHex(this.busy?Math.sin(d.time*10)>0?16752704:16747056:5909016)}},gl=class{constructor(){this.group=new Yt,this.group.position.set(He.x,0,He.z),d.scene.add(this.group);let t=dt(Nd(),!1,!0);this.group.add(t),this.amount=0,this.bills=[],this.collectT=0;let e=dt(kc(),!0,!0);e.position.set(jn.x,0,jn.z),d.scene.add(e),d.colliders.push({box:[jn.x-.8,jn.z-.45,jn.x+.8,jn.z+.45]})}slot(t,e){let n=Math.floor(t/6),s=t%6;return e.set((s%2-.5)*.42,.05+n*.04,(Math.floor(s/2)-1)*.24)}add(t,e){this.amount+=t;let n=ee(Math.round(t/8),1,4);for(let s=0;s<n;s++){let r=d.fx.bill(),o=this.bills.length+s,a=this.group.localToWorld(this.slot(Math.min(o,59),new C));setTimeout(()=>{d.fx.fly(r,e,a,.5,1.6,c=>{this.bills.length<60&&this.amount>0?(this.group.add(c),this.slot(this.bills.length,c.position),c.rotation.set(0,U(-.15,.15),0),this.bills.push(c)):d.fx.freeBill(c)},!1,6)},s*70)}}collect(t,e){if(this.amount<=0)return 0;let n=this.amount;this.amount=0;let s=this.bills.splice(0);return s.reverse().forEach((r,o)=>{let a=r.getWorldPosition(new C);setTimeout(()=>{d.fx.fly(r,a,t,.32,.8,c=>{d.fx.freeBill(c),e&&e()},!0)},Math.min(o*18,500))}),!s.length&&e&&e(),n}},_l=class{constructor(t,e){this.def=t,this.id=t.id,this.x=e[0],this.z=e[1],this.cost=t.cost,this.paid=d.S.padPaid[t.id]||0,this.cv=document.createElement("canvas"),this.cv.width=this.cv.height=256,this.tex=new Hn(this.cv),this.tex.colorSpace=Be,this.tex.anisotropy=d.renderer.capabilities.getMaxAnisotropy();let n=new Ve({map:this.tex,transparent:!0,depthWrite:!1});this.mesh=new Jt(new Wn(2.4,2.4),n),this.mesh.rotation.x=-ti/2,this.mesh.position.set(this.x,.06,this.z),this.mesh.renderOrder=2,d.scene.add(this.mesh),this.stand=0,this.billT=0,this.drawT=0,this.affordable=null,this.draw(),$e(this.mesh)}draw(){let t=this.cv.getContext("2d"),e=256;t.clearRect(0,0,e,e);let n=Math.max(0,this.cost-this.paid),s=d.S.cash>=n;t.save(),Qh(t,14,14,e-28,e-28,34),t.fillStyle=s?"rgba(255,255,255,0.34)":"rgba(255,255,255,0.2)",t.fill(),t.clip();let r=this.paid/this.cost;r>0&&(t.fillStyle="rgba(126,217,87,0.75)",t.fillRect(0,e-14-(e-28)*r,e,e)),t.restore(),t.setLineDash([22,14]),t.lineWidth=9,t.strokeStyle=s?"#ffffff":"rgba(255,255,255,0.8)",Qh(t,14,14,e-28,e-28,34),t.stroke(),t.setLineDash([]);let o=pu(this.def);d.icons[o]&&t.drawImage(d.icons[o],68,22,120,120),(this.def.kind==="expand"||this.def.kind==="helper")&&(t.fillStyle="#ffd23f",t.beginPath(),t.arc(176,46,22,0,ti*2),t.fill(),t.fillStyle="#5b3a1a",t.font="700 34px Fredoka, system-ui, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("+",176,47)),t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",t.font="600 25px Fredoka, system-ui, sans-serif",t.lineWidth=6,t.strokeStyle="rgba(40,60,30,0.55)",t.strokeText(this.def.name,e/2,160),t.fillStyle="#ffffff",t.fillText(this.def.name,e/2,160),t.font="700 46px Fredoka, system-ui, sans-serif";let a=Fe(Math.ceil(n)),c=t.measureText(a).width,l=e/2-(c+46)/2;d.icons.bill&&t.drawImage(d.icons.bill,l-6,182,50,50),t.lineWidth=8,t.strokeText(a,l+46+c/2,208),t.fillStyle=s?"#ffffff":"#fff1d0",t.fillText(a,l+46+c/2,208),this.tex.needsUpdate=!0,this.affordable=s}update(t,e){let s=(e.pos.x-this.x)**2+(e.pos.z-this.z)**2<1.25*1.25;if(this.drawT-=t,s&&d.S.cash>0){if(this.stand+=t,this.stand>.25){let o=Math.max(this.cost*.85,25)*(1+this.stand*.6),a=Math.min(o*t,d.S.cash,this.cost-this.paid);if(d.S.cash-=a,this.paid+=a,d.S.padPaid[this.id]=this.paid,this.billT-=t,this.billT<=0){this.billT=.06;let c=d.fx.bill();d.fx.fly(c,wn.set(e.pos.x,1.2,e.pos.z).clone(),new C(this.x+U(-.4,.4),.1,this.z+U(-.4,.4)),.3,.9,l=>d.fx.freeBill(l),!0,8),d.audio.pay(this.step=(this.step||0)+1)}if(this.drawT<=0&&(this.drawT=.05,this.draw()),this.paid>=this.cost-1e-6){d.game.unlock(this.id);return}}}else this.stand=0,this.step=0,d.S.cash>=this.cost-this.paid!==this.affordable&&this.drawT<=0&&(this.draw(),this.drawT=.3);let r=this.affordable?1+Math.sin(d.time*4)*.035:1;d.popping.includes(this.mesh)||this.mesh.scale.set(r,r,r)}remove(){d.scene.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.tex.dispose(),d.fx.puff(wn.set(this.x,.3,this.z),10,.45)}};function pu(i){switch(i.kind){case"field":return i.type==="apple"?"appletree":i.type;case"shelf":return i.type;case"expand":return i.type==="wheat"?"wheat":i.type;case"helper":return i.look==="chef"?"chef":"farmhand";case"conv":return i.conv;case"dock":return"truck";case"coop":return"chicken";case"cashier":return"register";case"decor":return i.decor;case"pet":return"dog";case"hive":return"hive"}return"bill"}var yl=class{constructor(t){this.group=new Yt,this.mesh=dt(qc(),!0,!1),this.group.add(this.mesh),this.group.position.set(48,0,xn.z),d.scene.add(this.group),this.bed=new _i(this.group,new C(.75,.86,0),{cols:5,rows:3,sx:.42,sz:.45,cap:200}),this.state="away",this.timer=t?.5:2,this.order=d.S.truck&&d.S.truck.order?d.S.truck.order:null,this.wheelT=0;let e=new gt;e.box(2.6,.08,1.6,_t.wood,0,.04,0);for(let n=0;n<6;n++)e.box(.04,.085,1.6,_t.woodDark,-1.25+n*.5,.045,0);this.platform=dt(e.build(),!1,!0),this.platform.position.set(xn.dropX,0,xn.dropZ),d.scene.add(this.platform),t&&$e(this.platform)}newOrder(){let t=Object.keys(d.shelves).filter(o=>Ze[o].price>0),e=Math.min(t.length,t.length>=4?Zn(2,3):Zn(1,2)),n=[],s=t.slice();for(let o=0;o<e;o++)n.push(s.splice(Math.floor(Math.random()*s.length),1)[0]);let r=d.S.level;this.order=n.map(o=>({type:o,need:Zn(3,5)+Math.min(6,Math.floor(r/3)),have:0})),d.S.truck={order:this.order}}reward(){let t=0;for(let e of this.order)t+=Ze[e.type].price*e.need;return Math.round(t*1.8*d.game.priceMul())}wants(t){if(this.state!=="waiting"||!this.order)return!1;let e=this.order.find(n=>n.type===t);return e&&e.have<e.need}deliver(t,e,n){let s=this.order.find(r=>r.type===t);s.have++,this.bed.add(t,e,n,.35),d.S.truck={order:this.order},this.order.every(r=>r.have>=r.need)&&this.complete()}complete(){let t=this.reward();this.state="leaving",this.timer=.9,d.S.truck=null,d.game.truckDone(t,this.group.position)}update(t){this.bed.update(t);let e=this.group.position;if(this.state==="away")this.timer-=t,this.timer<=0&&(this.order||this.newOrder(),this.state="arriving",e.x=48);else if(this.state==="arriving"){let s=xn.x-e.x;e.x+=s*(1-Math.exp(-2.2*t))-.02,Math.abs(s)<.08&&(e.x=xn.x,this.state="waiting",d.audio.honk())}else if(this.state==="leaving"&&(this.timer-=t,this.timer<=0&&(this.speed=(this.speed||0)+t*9,e.x-=this.speed*t,e.x<-50)))for(this.state="away",this.speed=0,this.timer=16,this.order=null;this.bed.count;)Ni(this.bed.take().mesh);let n=this.state==="arriving"||this.state==="leaving"&&this.timer<=0;this.mesh.position.y=n?Math.abs(Math.sin(d.time*18))*.03:0,this.mesh.rotation.z=this.state==="waiting"?Math.sin(d.time*2)*.005:0}},vl=class{constructor(t){this.group=new Yt,this.group.position.set(ye.x,0,ye.z),d.scene.add(this.group);let e=dt(zd(),!0,!0);e.position.set(1.6,0,-1.2),e.rotation.y=-.3,this.group.add(e);let n=new gt;Jn(n,-3.2,-2.6,3.2,-2.6,15984335),Jn(n,-3.2,-2.6,-3.2,2.4,15984335),Jn(n,3.2,-2.6,3.2,2.4,15984335),Jn(n,3.2,2.4,-.6,2.4,15984335),n.box(6.2,.02,4.8,14271626,0,.01,-.1);for(let l=0;l<30;l++)n.box(.25,.025,.05,15324314,U(-2.8,2.8),.02,U(-2.3,2.2),0,U(0,ti),0);let s=dt(n.build(),!0,!0);this.group.add(s),d.colliders.push({c:[ye.x+1.6,ye.z-1.2,1.4]});let r=dt(Vd(),!0,!0);r.position.set(ye.nestX,0,ye.nestZ),d.scene.add(r),this.nestMesh=r;let o=new Yt;o.position.set(ye.nestX,0,ye.nestZ),d.scene.add(o),this.nest=new _i(o,new C(0,.3,0),{cols:3,rows:2,sx:.4,sz:.3,cap:12}),this.nestPos={x:ye.nestX,z:ye.nestZ},this.chickens=[];let a=uo(16777215),c=uo(13208139);for(let l=0;l<4;l++){let h=dt(l===2?c:a,!0,!1);h.position.set(U(-2.5,.5),0,U(-1.8,1.8)),this.group.add(h),this.chickens.push({m:h,tx:h.position.x,tz:h.position.z,wait:U(0,2),peck:0})}this.layT=2,t&&($e(this.group),$e(r,.2))}update(t){this.nest.update(t);for(let e of this.chickens){let n=e.m.position;if(e.wait>0)e.wait-=t,e.peck+=t*9,e.m.rotation.x=Math.max(0,Math.sin(e.peck))*.5;else{let s=e.tx-n.x,r=e.tz-n.z,o=Math.hypot(s,r);o<.1?(e.wait=U(.8,3),e.tx=U(-2.7,2.7),e.tz=U(-2.1,1.9),e.tx>.4&&e.tz<-.2&&(e.tx=U(-2.7,0))):(n.x+=s/o*.9*t,n.z+=r/o*.9*t,e.m.rotation.y=Math.atan2(s,r),e.m.rotation.x=0,n.y=Math.abs(Math.sin(d.time*14))*.04)}}if(this.layT-=t,this.layT<=0&&(this.layT=4.5*du(),this.nest.count<this.nest.cap)){let e=ae(this.chickens),n=e.m.getWorldPosition(new C).setY(.5);this.nest.add("egg",gn("egg"),n,.6),e.wait=.6,d.player&&Math.hypot(d.player.pos.x-ye.x,d.player.pos.z-ye.z)<9&&d.audio.cluck()}}},bl=class{constructor(t){this.group=new Yt,this.group.position.set(me.x,0,me.z),d.scene.add(this.group);let e=Wc();this.hives=[];for(let[o,a,c]of[[-1.5,-.5,.15],[0,-.9,-.05],[1.5,-.5,-.2]]){let l=dt(e,!0,!0);l.position.set(o,0,a),l.rotation.y=c,this.group.add(l),this.hives.push(l),d.colliders.push({c:[me.x+o,me.z+a,.55]})}let n=new gt;for(let o=0;o<16;o++)mi(n,U(-2.2,2.2),U(.4,1.4),ae([15699886,16174405,16777215,10193876]));this.group.add(dt(n.build(),!0,!0));let s=dt(Hd(),!0,!0);s.position.set(me.tableX,0,me.tableZ),d.scene.add(s),this.table=s,d.colliders.push({box:[me.tableX-.65,me.tableZ-.48,me.tableX+.65,me.tableZ+.48]});let r=new Yt;r.position.set(me.tableX,0,me.tableZ),d.scene.add(r),this.pile=new _i(r,new C(0,.72,0),{cols:3,rows:2,sx:.36,sz:.3,cap:10}),this.pos={x:me.tableX,z:me.tableZ+.95},this.bees=new Mn(Wd(),cs.vc,14),this.bees.frustumCulled=!1,this.group.add(this.bees),this.beeData=Array.from({length:14},(o,a)=>({h:a%3,a:U(0,ti*2),r:U(.5,1.2),s:U(1.2,2.4)*(Math.random()<.5?-1:1),y:U(.7,1.6)})),this.makeT=3,t&&($e(this.group),$e(s,.2))}update(t){this.pile.update(t);let e=new Zt,n=new De,s=new Ie,r=new C(1,1,1);if(this.beeData.forEach((o,a)=>{o.a+=o.s*t;let c=this.hives[o.h].position;wn.set(c.x+Math.cos(o.a)*o.r,o.y+Math.sin(d.time*3+a)*.15,c.z+Math.sin(o.a)*o.r*.8),n.setFromEuler(s.set(0,-o.a+(o.s>0?0:ti),0)),e.compose(wn,n,r),this.bees.setMatrixAt(a,e)}),this.bees.instanceMatrix.needsUpdate=!0,this.makeT-=t,this.makeT<=0&&(this.makeT=6*du(),this.pile.count<this.pile.cap)){let a=ae(this.hives).getWorldPosition(new C).setY(1.3);this.pile.add("honey",gn("honey"),a,.8)}}},Ml=class{constructor(t,e){if(this.kind=t.decor,this.group=new Yt,this.group.position.set(t.pad[0],0,t.pad[1]),d.scene.add(this.group),this.kind==="flowers")this.group.add(dt(Jc(),!0,!0));else if(this.kind==="fountain")this.group.add(dt(Zc(),!0,!0)),this.group.add(nl(1.17,.497),nl(.47,1.587)),d.colliders.push({c:[t.pad[0],t.pad[1],1.5]}),this.dropT=0;else if(this.kind==="pond"){this.group.add(dt($c(),!1,!0)),this.group.add(nl(2.82,.142,1.3,36)),this.ducks=[];let n=Dd();for(let s=0;s<3;s++){let r=dt(n,!0,!1);this.group.add(r),this.ducks.push({m:r,a:s/3*ti*2,r:1.2+s*.5,s:.25+s*.07})}d.colliders.push({c:[t.pad[0],t.pad[1],3.2]})}else this.kind==="windmill"&&(this.group.add(dt(Kc(),!0,!0)),this.blades=dt(jc(),!0,!1),this.blades.position.set(0,4.7,1.4),this.group.add(this.blades),d.colliders.push({c:[t.pad[0],t.pad[1],1.6]}));e&&$e(this.group)}update(t){if(this.blades&&(this.blades.rotation.z+=t*.6),this.ducks)for(let e of this.ducks)e.a+=t*e.s,e.m.position.set(Math.cos(e.a)*e.r*1.3,.12+Math.sin(d.time*2+e.a)*.03,Math.sin(e.a)*e.r),e.m.rotation.y=-e.a;if(this.kind==="fountain"&&(this.dropT-=t,this.dropT<=0)){this.dropT=.1;let e=this.group.position;d.fx.burst(wn.set(e.x,2,e.z),[10476789,14086911],2,1.1,3.2,.07,.75,9)}}};var Sl=new C;function xu(i,t,e,n,s,r=!1){let o=n>.2;t.amt=jh(t.amt||0,o?1:0,10,e),t.phase=(t.phase||0)+e*(4+n*1.7)*(o?1:.3);let a=Math.sin(t.phase);if(i.legL.rotation.x=a*.7*t.amt,i.legR.rotation.x=-a*.7*t.amt,r&&s)i.armL.rotation.x=i.armR.rotation.x=-1.1;else{let c=s?.25:.6;i.armL.rotation.x=-a*c*t.amt,i.armR.rotation.x=a*c*t.amt}i.root.position.y=Math.abs(a)*.07*t.amt+(1-t.amt)*Math.sin(d.time*2.2+(t.seed||0))*.012,i.root.rotation.x=t.amt*.06}function yi(i,t,e,n,s=.15,r=!0){let o=t-i.pos.x,a=e-i.pos.z,c=Math.hypot(o,a);if(c<=s)return i.vel.set(0,0,0),!0;let l=Math.min(i.speed,c/n);return i.vel.set(o/c*l,0,a/c*l),i.pos.x+=i.vel.x*n,i.pos.z+=i.vel.z*n,r&&lu(i.pos,.3),i.facing=ir(i.facing,Math.atan2(o,a),1-Math.exp(-12*n)),!1}var wl=class{constructor(){this.ch=$n({overalls:!0,hat:"straw",backpack:!0,shirt:16183780,pants:4160708,skin:us[1],hair:fs[1]}),this.group=this.ch.group,d.scene.add(this.group),this.pos=new C(0,0,-4),this.vel=new C,this.facing=0,this.anim={seed:0};let t=new Re;t.position.set(0,.6,-.5),this.ch.root.add(t),this.stack=new rr(t,this.cap()),this.ring=null}cap(){return 6+2*(d.S.up.cap||0)}get speed(){return 5.4*(1+.07*(d.S.up.speed||0))}update(t,e){this.stack.cap=this.cap();let n=e.x*this.speed,s=e.y*this.speed,r=1-Math.exp(-14*t);this.vel.x+=(n-this.vel.x)*r,this.vel.z+=(s-this.vel.z)*r,this.pos.x+=this.vel.x*t,this.pos.z+=this.vel.z*t,lu(this.pos,.32);let o=Math.hypot(this.vel.x,this.vel.z);Math.hypot(e.x,e.y)>.05&&(this.facing=ir(this.facing,Math.atan2(e.x,e.y),1-Math.exp(-14*t))),this.group.position.copy(this.pos),this.group.rotation.y=this.facing,xu(this.ch,this.anim,t,o,this.stack.count>0),o>2.2&&(this.dustT=(this.dustT||0)-t,this.dustT<=0&&(this.dustT=.15,d.fx.dust(this.pos)));let a=Math.cos(this.facing),c=Math.sin(this.facing),l=this.vel.x*a-this.vel.z*c,h=this.vel.x*c+this.vel.z*a;this.stack.update(t,l,h)}backWorld(){return this.stack.anchor.getWorldPosition(new C)}};function mu(i){let[t,e]=i.split(":");if(t==="field"){let n=d.fields[e];return n&&{kind:"field",field:n,type:e}}if(t==="shelf"){let n=d.shelves[e];return n&&{kind:"pile",pile:n.pile,type:e,x:n.x,z:-1.35}}if(t==="in"){let n=d.convs[e];return n&&{kind:"pile",pile:n.in,type:n.def.inType,x:n.inPos.x,z:n.inPos.z+1}}if(t==="out"){let n=d.convs[e];return n&&{kind:"pile",pile:n.out,type:n.def.outType,x:n.outPos.x,z:n.outPos.z+1}}if(t==="nest"){let n=d.coop;return n&&{kind:"pile",pile:n.nest,type:"egg",x:ye.nestX-.2,z:ye.nestZ+1}}if(t==="hive"){let n=d.apiary;return n&&{kind:"pile",pile:n.pile,type:"honey",x:n.pos.x,z:n.pos.z}}return null}var Tl=class{constructor(t,e){this.def=t;let n=t.look==="chef";this.ch=$n({hat:n?"chef":"cap",hatColor:t.shirt,shirt:t.shirt,pants:n?4869737:7041116,apron:n,skin:ae(us),hair:ae(fs),backpack:!n}),this.group=this.ch.group,d.scene.add(this.group);let s=mu(t.route[0][0]),r=s.field?s.field.def.cx:s.x,o=s.field?s.field.def.cz+2:s.z;this.pos=new C(t.pad[0],0,t.pad[1]),this.vel=new C,this.facing=0,this.anim={seed:U(0,6)};let a=new Re;a.position.set(0,n?.75:.6,n?.4:-.5),this.ch.root.add(a),this.front=n,this.stack=new rr(a,this.cap()),this.leg=0,this.state="gather",this.cool=0,this.wait=0,this.target=null,this.idleSpot={x:r,z:o},e&&(this.group.scale.setScalar(.01),this.grow=0)}cap(){return 4+(d.S.up.helper||0)}get speed(){return 3.3*(1+.1*(d.S.up.helper||0))}update(t){this.stack.cap=this.cap();let e=this.def.route[this.leg],n=mu(e[0]),s=mu(e[1]);if(this.cool-=t,!n||!s)return;if(this.state==="gather"){if(this.stack.full)this.state="deliver";else if(n.kind==="field"){let c=n.field;if(this.target&&(!this.target.ripe||this.target.claimed!==this)&&(this.target=null),this.target||(this.target=c.nearestRipe(this.pos.x,this.pos.z,1e9,this),this.target&&(this.target.claimed=this)),this.target){if(this.wait=0,yi(this,this.target.x,this.target.z+.35,t,.25,!1)&&this.cool<=0){let l=c.harvest(this.target);l&&(this.stack.add(c.type,gn(c.type),l.world),this.cool=.22,l.golden&&d.game.golden(c.type,l.world)),this.target.ripe||(this.target.claimed=null,this.target=null)}}else this.stack.count>0?this.state="deliver":yi(this,c.def.cx+c.def.cols*c.def.sp/2+.6,c.def.cz+1.2,t,.3)}else if(yi(this,n.x,n.z,t,.3))if(n.pile.count>0&&this.cool<=0){let c=n.pile.take();this.stack.add(c.type,c.mesh,c.world),this.cool=.14,this.wait=0}else n.pile.count===0&&(this.wait+=t,this.stack.count>0&&this.wait>1.2&&(this.state="deliver"))}else if(this.state==="deliver"&&(this.target&&(this.target.claimed=null,this.target=null),yi(this,s.x,s.z,t,.3))){if(this.stack.countOf(s.type)===0){for(;this.stack.count;)Ni(this.stack.take().mesh);this.leg=(this.leg+1)%this.def.route.length,this.state="gather",this.wait=0}else if(!s.pile.full&&this.cool<=0){let c=this.stack.take(s.type);s.pile.add(c.type,c.mesh,c.world),this.cool=.12}}if(this.grow!==void 0&&this.grow<1){this.grow=Math.min(1,this.grow+t*2);let c=this.grow;this.group.scale.setScalar(Math.max(.01,1+2.70158*Math.pow(c-1,3)+1.70158*Math.pow(c-1,2)))}this.group.position.copy(this.pos),this.group.rotation.y=this.facing;let r=Math.hypot(this.vel.x,this.vel.z);xu(this.ch,this.anim,t,r,this.stack.count>0,this.front);let o=Math.cos(this.facing),a=Math.sin(this.facing);this.stack.update(t,this.vel.x*o-this.vel.z*a,this.vel.x*a+this.vel.z*o),this.vel.multiplyScalar(.5)}},El=class{constructor(t,e,n=0){let r=ae([null,null,null,"sun","cap"]);this.ch=$n({skin:ae(us),hair:ae(fs),shirt:ae(Rd),pants:ae(Id),hairStyle:Zn(0,3),hat:r,hatColor:ae([15699886,15320170,2792847,10193876])}),this.group=this.ch.group,d.scene.add(this.group),this.fromLeft=Math.random()<.5,this.pos=new C((this.fromLeft?-1:1)*(n||U(24,27)),0,po+U(-.35,.35)),this.vel=new C,this.facing=this.fromLeft?Math.PI/2:-Math.PI/2,this.speed=U(2.8,3.3),this.anim={seed:U(0,6)},this.shelf=t,this.type=t.type,this.want=e,this.got=0,this.state="in",this.cool=0;let o=new Re;o.position.set(0,.72,.42),this.ch.root.add(o),this.stack=new rr(o,12),this.dead=!1,this.happy=0,t.queue.push(this),d.ui.addBubble(this)}qIndex(){return this.shelf.queue.indexOf(this)}update(t){let e=this.shelf;if(this.cool-=t,this.state==="in")yi(this,e.x,po,t,.3,!1)&&(this.state="queue");else if(this.state==="queue"){let o=this.qIndex(),a=e.spot(o),c=yi(this,a.x,a.z,t,.12,!1);c&&(this.facing=ir(this.facing,Math.PI,1-Math.exp(-10*t))),c&&o===0&&(this.state="shop")}else if(this.state==="shop"){if(this.facing=ir(this.facing,Math.PI,1-Math.exp(-10*t)),this.got<this.want&&e.pile.count>0&&this.cool<=0){let o=e.pile.take();this.stack.add(o.type,o.mesh,o.world),this.got++,this.cool=.28,d.ui.bubbleDirty(this)}this.got>=this.want&&this.cool<=0&&(d.game.purchase(this),this.state="out1",this.happy=1.4,e.queue.splice(e.queue.indexOf(this),1),this.exitX=Math.random()<.5?-28:28,this.outX=this.pos.x+(this.exitX>0?.7:-.7),d.ui.bubbleDirty(this))}else this.state==="out1"?yi(this,this.outX,po+.5,t,.3,!1)&&(this.state="out2"):this.state==="out2"&&yi(this,this.exitX,po+.5,t,.5,!1)&&this.remove();this.happy>0&&(this.happy-=t),this.group.position.copy(this.pos),this.group.rotation.y=this.facing;let n=Math.hypot(this.vel.x,this.vel.z);xu(this.ch,this.anim,t,n,this.stack.count>0,!0);let s=Math.cos(this.facing),r=Math.sin(this.facing);this.stack.update(t,(this.vel.x*s-this.vel.z*r)*.5,(this.vel.x*r+this.vel.z*s)*.5),this.vel.multiplyScalar(.5)}remove(){this.dead=!0,this.stack.clear(Ni),d.scene.remove(this.group),Ld(this.ch),d.ui.removeBubble(this);let t=this.shelf.queue.indexOf(this);t>=0&&this.shelf.queue.splice(t,1)}},By=Math.PI,Al=class{constructor(t){this.m=Hc(),this.group=this.m.group,d.scene.add(this.group);let e=dt(Gd(),!0,!0);e.position.set(ps.x,0,ps.z),e.rotation.y=.35,d.scene.add(e),this.kennel=e,d.colliders.push({c:[ps.x,ps.z,.65]}),this.pos=new C(ps.x+.9,0,ps.z+1),this.vel=new C,this.facing=0,this.speed=6,this.state="follow",this.cool=5,this.carry=0,this.idle=0,this.phase=0,this.wag=0,this.barkT=0,this.bill=null,t&&($e(this.group),$e(e,.15))}mouth(){return this.m.head.localToWorld(Sl.set(0,-.05,.36))}setState(t){this.state=t,this.t=0}update(t){let e=d.player.pos,n=this.pos.clone();this.t=(this.t||0)+t,this.cool-=t;let s=null,r=.25,o=!1;if(this.state==="follow"){let f=e.x-this.pos.x,p=e.z-this.pos.z,g=Math.hypot(f,p);if(g>1.9&&(s={x:e.x-f/g*1.4,z:e.z-p/g*1.4}),this.speed=ee(2.5+g*1.3,3,9),this.cool<=0&&d.started){this.cool=1.5;let _=Math.hypot(e.x-He.x,e.z-He.z),x=d.clovers&&d.clovers.nearest(e.x,e.z,26);d.cash.amount>=1&&_>3.5&&!d.cashier?this.setState("fetch"):x&&!x.sniffed&&Math.random()<.5&&(x.sniffed=!0,this.clover=x,this.setState("sniff"),this.bark())}}else if(this.state==="fetch"){if(s={x:He.x+.6,z:He.z+.7},this.speed=7,o=!0,Math.hypot(s.x-this.pos.x,s.z-this.pos.z)<.35){let f=d.cash.collect(()=>this.mouth(),null);f>0?(this.carry+=f,this.bill=d.fx.bill(),this.m.head.add(this.bill),this.bill.position.set(0,-.1,.36),this.bill.rotation.set(0,By/2,0),this.setState("return")):this.setState("follow")}this.t>15&&this.setState("follow")}else if(this.state==="return")s={x:e.x,z:e.z},r=1.1,this.speed=7.5,o=!0,Math.hypot(e.x-this.pos.x,e.z-this.pos.z)<1.15&&(d.game.earn(this.carry,Sl.set(this.pos.x,1.4,this.pos.z).clone(),"big"),d.game.event("collect",null,1),d.audio.coin(),this.carry=0,this.bill&&(d.fx.freeBill(this.bill),this.bill=null),d.fx.burst(Sl.set(this.pos.x,1,this.pos.z),[16743074,16757702],4,1.2,2.4,.09,.8,4),this.cool=6,this.setState("follow"));else if(this.state==="sniff"){let f=this.clover;!f||f.gone||this.t>16?(this.clover=null,this.cool=8,this.setState("follow")):(s={x:f.x+.55,z:f.z+.45},this.speed=6.5,o=!0,Math.hypot(s.x-this.pos.x,s.z-this.pos.z)<.4&&(this.facing=ir(this.facing,Math.atan2(f.x-this.pos.x,f.z-this.pos.z),1-Math.exp(-8*t)),this.barkT-=t,this.barkT<=0&&(this.barkT=1.8,this.bark())))}let a=!1;s?a=!yi(this,s.x,s.z,t,r):this.vel.set(0,0,0),a&&Math.hypot(this.vel.x,this.vel.z)>3&&(this.dustT=(this.dustT||0)-t,this.dustT<=0&&(this.dustT=.2,d.fx.dust(this.pos))),this.idle=a?0:this.idle+t;let c=this.m,l=n.distanceTo(this.pos)/Math.max(t,1e-4);this.amt=jh(this.amt||0,a?1:0,10,t),this.phase+=t*(6+l*2.2)*(a?1:0);let h=Math.sin(this.phase),u=ee((this.idle-1.2)*2,0,1)*(o?.6:1);c.legs[0].rotation.x=h*.8*this.amt-u*.2,c.legs[1].rotation.x=-h*.8*this.amt-u*.2,c.legs[2].rotation.x=-h*.8*this.amt-u*1.2,c.legs[3].rotation.x=h*.8*this.amt-u*1.2,c.root.rotation.x=-u*.38,c.root.position.y=Math.abs(h)*.05*this.amt-u*.12,c.root.position.z=-u*.1,this.wag+=t*(o||this.state!=="follow"?22:12),c.tail.rotation.z=Math.sin(this.wag)*.5,c.head.rotation.x=Math.sin(d.time*1.3)*.06+u*.2+(this.barking>0?-.25:0),c.head.rotation.y=!a&&this.state==="follow"?Math.sin(d.time*.6)*.35:0,this.barking=Math.max(0,(this.barking||0)-t),this.group.position.copy(this.pos),this.group.rotation.y=this.facing}bark(){this.barking=.25;let t=d.player.pos;Math.hypot(t.x-this.pos.x,t.z-this.pos.z)<14&&d.audio.bark(),d.ui.floatText("Woof!",Sl.set(this.pos.x,1.6,this.pos.z),"woof")}};var gu="cloverHollow.save.v1",ei=new C,vi=(i,t,e)=>(i.x-t)**2+(i.z-e)**2;function Cl(){return{v:1,cash:0,xp:0,level:1,unlocked:{},padPaid:{},up:{},quest:{i:0,prog:0,gen:null},stats:{earned:0,served:0,harvested:0,trucks:0,sold:{},play:0},world:null,truck:null,settings:{music:!0,sfx:!0},t:Date.now(),seen:!1}}function yp(i){if(i&&i.v===1&&i.unlocked)return i;try{let t=localStorage.getItem(gu);if(t){let e=JSON.parse(t);if(e&&e.v===1)return Object.assign(Cl(),e)}}catch{}return Cl()}var Rl=class{constructor(){this.xferT=0,this.spawnT=.5,this.saveT=5,this.fullHintT=0,this.cashierT=0,this.questTarget=null,this.rainT=U(150,260),this.nearSpawn=2,this.rainLeft=0,this.festT=U(...xi.first),this.festLeft=0,d.rainK=0,d.popping=[]}build(){let t=d.S;d.cash=new gl,d.fields.carrot=new vo("carrot",!1),d.shelves.carrot=new bo("carrot",!1),d.player=new wl,d.clovers=new dl;for(let e of Qn)t.unlocked[e.id]&&this.applyUnlock(e,!1);for(let e of Qn)t.unlocked[e.id]||this.wildPatch(e);this.restoreWorld(),this.buildGuides(),this.refreshPads(),this.startQuest(!1),d.ui.setLuck(!1),d.ui.shownCash=t.cash,cu(0,d.player.pos,!0)}buildGuides(){let t=new Ys;t.moveTo(0,.55),t.lineTo(.42,0),t.lineTo(.2,0),t.lineTo(.2,-.4),t.lineTo(-.2,-.4),t.lineTo(-.2,0),t.lineTo(-.42,0),t.closePath();let e=new jr(t);e.rotateX(-Math.PI/2),this.arrow=new Jt(e,new Ve({color:16777215,transparent:!0,opacity:.9,depthWrite:!1})),this.arrow.renderOrder=3,d.scene.add(this.arrow),this.marker=new Jt(Kd(),new Ve({color:16765503})),d.scene.add(this.marker),this.arrow.visible=this.marker.visible=!1}padPos(t){if(t.pad)return t.pad;if(t.kind==="field")return[Kn[t.type].cx,Kn[t.type].cz];if(t.kind==="shelf")return[tl[t.type],-.1];if(t.kind==="conv")return[ds[t.conv].x,ds[t.conv].z+.6];if(t.kind==="expand"){let e=d.fields[t.type],n=Kn[t.type],s=n.cz+(e?e.localZ(e.rows-1):-n.sp)-n.sp-.9;return[n.cx,s]}return[0,0]}wildPatch(t){let e=new gt,n,s,r,o;if(t.kind==="field"){let u=Kn[t.type];n=u.cx,s=u.cz,r=u.cols*u.sp/2+.3,o=u.rows*u.sp/2+.3}else if(t.kind==="conv")n=ds[t.conv].x,s=ds[t.conv].z+.4,r=2.6,o=1.9;else if(t.kind==="coop")n=ye.x,s=ye.z,r=3.2,o=2.6;else if(t.kind==="hive")n=me.x,s=me.z-.3,r=2.5,o=1.5;else if(t.kind==="decor")n=t.pad[0],s=t.pad[1],r=t.decor==="pond"?3.4:2.2,o=t.decor==="pond"?2.6:2;else return;let[a,c]=this.padPos(t),l=Math.round(r*o*2.2);for(let u=0;u<l*3&&l>0;u++){let f=n+U(-r,r),p=s+U(-o,o);if(Math.abs(f-a)<1.5&&Math.abs(p-c)<1.5)continue;l--;let g=Math.random();if(g<.55)for(let _=0;_<4;_++)e.cone(U(.07,.11),U(.5,.95),3,ae([6200383,6991180,7912277,9225822]),f+U(-.2,.2),.3,p+U(-.2,.2),U(-.25,.25),U(0,3),U(-.25,.25));else g<.85?Yc(e,f,p,U(.6,1)):g<.93?fo(e,f,p,U(.5,.9)):mi(e,f,p,ae([16777215,16174405,10193876]))}let h=dt(e.build(),!0,!0);d.scene.add(h),d.wild=d.wild||{},d.wild[t.id]=h}clearWild(t){let e=d.wild&&d.wild[t];if(!e)return;d.scene.remove(e),e.geometry.dispose(),delete d.wild[t];let n=e.geometry.boundingBox;if(n)for(let s=0;s<6;s++)d.fx.puff(ei.set(U(n.min.x,n.max.x),.4,U(n.min.z,n.max.z)),3,.5,15267288)}refreshPads(){for(let t of Qn)d.S.unlocked[t.id]||d.pads[t.id]||t.req.every(e=>d.S.unlocked[e])&&(d.pads[t.id]=new _l(t,this.padPos(t)))}applyUnlock(t,e){switch(t.kind){case"field":d.fields[t.type]=new vo(t.type,e);break;case"shelf":d.shelves[t.type]=new bo(t.type,e);break;case"helper":d.helpers.push(new Tl(t,e));break;case"conv":d.convs[t.conv]=new xl(t.conv,e);break;case"dock":d.truck=new yl(e),d.ui.addTruckBubble(d.truck);break;case"coop":d.coop=new vl(e);break;case"hive":d.apiary=new bl(e);break;case"pet":d.dog=new Al(e);break;case"cashier":{let n=$n({shirt:15167313,pants:3494e3,hat:"cap",hatColor:15167313,skin:us[2],hair:fs[0],apron:!0});n.group.position.set(jn.x-.55,0,jn.z-.85),n.group.rotation.y=Math.PI*.1,d.scene.add(n.group),d.cashier={ch:n,anim:0},e&&$e(n.group);break}case"decor":d.decor[t.id]=new Ml(t,e);break;case"expand":e&&d.fields[t.type]&&d.fields[t.type].expand();break}}unlock(t){let e=d.S,n=mo[t];if(e.unlocked[t])return;e.unlocked[t]=!0,delete e.padPaid[t];let s=d.pads[t];s&&(s.remove(),delete d.pads[t]),this.clearWild(t),this.applyUnlock(n,!0);let[r,o]=this.padPos(n);d.fx.confetti(ei.set(r,.6,o),50),d.audio.unlock(),d.ui.toast(`${n.name} is ready!`,"good"),this.addXP(Math.round(8+n.cost*.12)),this.event("unlock",t,1),this.refreshPads(),this.save()}priceMul(){return(1+.1*(d.S.up.price||0))*pp()}charm(){let t=0;for(let e of Qn)e.charm&&d.S.unlocked[e.id]&&(t+=e.charm);return t}addXP(t){let e=d.S;e.xp+=t;let n=_o(e.level);for(;e.xp>=n;){e.xp-=n,e.level++,n=_o(e.level);let s=15*e.level+4*e.level*e.level;e.cash+=s,d.ui.bumpCash(),d.ui.levelBanner(e.level,s),d.audio.level(),d.fx.confetti(ei.set(d.player.pos.x,1.5,d.player.pos.z),60)}}earn(t,e,n=""){d.S.cash+=t,d.S.stats.earned+=t,d.ui.bumpCash(),e&&d.ui.floatText("+"+Fe(t),e,n)}purchase(t){let e=Ze[t.type].price,n=this.festLeft>0?xi.pay:1,s=Math.max(1,Math.round(t.want*e*this.priceMul()*(1+this.charm()*.05)*n)),r=ei.set(t.pos.x,1.6,t.pos.z).clone();d.cash.add(s,r);let o=d.S;o.stats.served++,o.stats.sold[t.type]=(o.stats.sold[t.type]||0)+t.want,vi(d.player.pos,t.pos.x,t.pos.z)<200&&d.audio.sold(),this.addXP(Math.max(1,Math.round(s*.3))),this.event("sell",t.type,t.want)}golden(t,e){let n=Math.round(((Ze[t].price||4)*5+5)*this.priceMul());this.earn(n,e.clone().setY(1.4),"gold"),d.audio.coin(),d.fx.burst(e,[16769126,16765503,16777215],14,2.5,4,.1,1)}truckDone(t,e){let n=e.clone().setY(2.5);this.earn(t,n,"big"),d.fx.confetti(n,50),d.audio.coin(),d.audio.honk(),d.ui.toast(`Order delivered! +${Fe(t)}`,"good"),d.S.stats.trucks++,this.addXP(Math.round(t*.25)),this.event("truck",null,1)}buyUpgrade(t){let e=xo.find(r=>r.id===t),n=d.S.up[t]||0;if(n>=e.max)return!1;let s=go(e,n);return d.S.cash<s?!1:(d.S.cash-=s,d.S.up[t]=n+1,d.audio.unlock(),d.fx.confetti(ei.set(d.player.pos.x,1.6,d.player.pos.z),30),this.addXP(Math.round(5+s*.1)),this.event("upgrade",t,1),this.save(),!0)}questDef(t){if(t<ru.length)return ru[t];let e=d.S;if(e.quest.gen&&e.quest.gen.i===t)return e.quest.gen;let n,s=Object.values(d.pads).map(a=>a.def).sort((a,c)=>a.cost-c.cost),r=Object.keys(d.shelves),o=t%3;if(s.length&&o!==2)n={t:"unlock",id:s[0].id};else if(d.truck&&o===2&&Math.random()<.5)n={t:"truck",n:Zn(1,2)};else{let a=ae(r),c=Zn(8,14)+Math.min(30,e.level*2);n={t:"sell",item:a,n:c,text:`Sell ${c} ${Ze[a].plural}`}}return n.i=t,e.quest.gen=n,n}questText(t){if(t.text)return t.text;if(t.t==="unlock"){let e=mo[t.id],n=e.name.toLowerCase();return e.kind==="helper"||e.kind==="cashier"?`Hire a ${n}`:e.kind==="shelf"?`Open a ${n}`:e.kind==="expand"?`Make the ${e.type} field bigger`:e.kind==="field"?`Unlock the ${n}`:e.kind==="pet"?"Adopt a farm dog":`Build the ${n}`}return t.t==="truck"?t.n>1?`Fill ${t.n} truck orders`:"Fill a truck order":""}questReward(t){return t.t==="unlock"?Math.round(mo[t.id].cost*.25+5):t.t==="sell"||t.t==="stock"||t.t==="harvest"||t.t==="make"?Math.round(t.n*Math.max(2,Ze[t.item].price)*(t.t==="sell"?1.2:.8)+5):t.t==="truck"?60*t.n+d.S.level*15:t.t==="upgrade"?40:15}questIcon(t){return t.t==="unlock"?pu(mo[t.id]):t.item?t.item:t.t==="truck"?"truck":t.t==="upgrade"?"up_cap":"bill"}startQuest(t=!0){let e=d.S,n=this.questDef(e.quest.i);this.quest={...n,n:n.n||1,text:this.questText(n),reward:this.questReward(n),icon:this.questIcon(n),prog:t?0:e.quest.prog||0,done:!1},e.quest.prog=this.quest.prog,this.quest.t==="unlock"&&e.unlocked[this.quest.id]&&(this.quest.prog=1),d.ui.setQuest(this.quest),d.ui.pulseUpgrades(this.quest.t==="upgrade"),this.quest.prog>=this.quest.n&&this.completeQuest()}event(t,e,n){let s=this.quest;t==="harvest"&&(d.S.stats.harvested+=n),!(t==="collect"&&!s)&&(!s||s.done||s.t!==t||t==="unlock"&&s.id!==e||s.item&&s.item!==e||(s.prog+=n,d.S.quest.prog=s.prog,d.ui.setQuestProgress(s.prog,s.n),s.prog>=s.n&&this.completeQuest()))}completeQuest(){let t=this.quest;t.done||(t.done=!0,d.ui.questDone(),d.audio.quest(),this.questWait=.9)}finishQuest(){let t=this.quest;this.earn(t.reward,ei.set(d.player.pos.x,2.2,d.player.pos.z).clone(),"big"),this.addXP(10+Math.round(t.reward*.2)),d.S.quest={i:d.S.quest.i+1,prog:0,gen:null},this.startQuest(!0),this.save()}sourceOf(t){if(d.fields[t])return d.fields[t].pos;for(let e in d.convs){let n=d.convs[e];if(n.def.outType===t)return n.out.count>0||n.busy||n.in.count>0?{...n.outPos,h:1.6}:d.player.stack.countOf(n.def.inType)?{...n.inPos,h:1.6}:this.sourceOf(n.def.inType)}return t==="egg"&&d.coop?{x:ye.nestX,z:ye.nestZ,h:1.6}:t==="honey"&&d.apiary?{x:me.tableX,z:me.tableZ,h:1.9}:null}findTarget(){let t=this.quest;if(!t||t.done)return null;let e=d.player,n=r=>e.stack.countOf(r)>0,s=r=>d.shelves[r]&&{x:d.shelves[r].x,z:-1.3,h:2.2};switch(t.t){case"harvest":return e.stack.full?s(t.item):this.sourceOf(t.item);case"stock":return n(t.item)?s(t.item):this.sourceOf(t.item);case"sell":{let r=d.shelves[t.item];return r?n(t.item)?s(t.item):r.pile.count>3?d.cash.amount>20?{...He,h:1.6}:null:this.sourceOf(t.item):null}case"make":{let r=Object.values(d.convs).find(o=>o.def.outType===t.item);return r?n(r.def.inType)?{...r.inPos,h:1.6}:this.sourceOf(r.def.inType):null}case"collect":return d.cash.amount>0?{...He,h:1.6}:null;case"unlock":{let r=d.pads[t.id];if(!r)return null;let o=r.cost-r.paid;return d.S.cash>=o?{x:r.x,z:r.z,h:1.4}:d.cash.amount>0&&d.S.cash+d.cash.amount>=o*.5?{...He,h:1.6}:null}case"truck":{let r=d.truck;return!r||r.state!=="waiting"?null:r.order.some(o=>o.have<o.need&&n(o.type))?{x:xn.dropX,z:xn.dropZ,h:1.6}:null}}return null}updateGuides(t){this.targetT=(this.targetT||0)-t,this.targetT<=0&&(this.targetT=.25,this.questTarget=d.started?this.findTarget():null);let e=this.questTarget,n=d.player.pos;if(!e){this.arrow.visible=this.marker.visible=!1;return}this.marker.visible=!0,this.marker.position.set(e.x,(e.h||1.6)+.6+Math.sin(d.time*4)*.18,e.z),this.marker.rotation.y+=t*2;let s=e.x-n.x,r=e.z-n.z,o=Math.hypot(s,r);if(this.arrow.visible=o>2.6,this.arrow.visible){let a=Math.atan2(s,r),c=1.25+Math.sin(d.time*6)*.08;this.arrow.position.set(n.x+s/o*c,.07,n.z+r/o*c),this.arrow.rotation.y=a+Math.PI}}interact(t){let e=d.player,n=d.S,s=e.stack,r=e.pos;if(this.xferT-=t,this.harvT=(this.harvT||0)-t,this.fullHintT-=t,this.harvT<=0)for(let c in d.fields){let l=d.fields[c],h=l.def.tree?1.35:.95,u=l.nearestRipe(r.x,r.z,h);if(!u)continue;if(s.full){this.fullHintT<=0&&(this.fullHintT=2.5,d.ui.floatText("Basket full",ei.set(r.x,2.4,r.z),"warn"),!this.toldUpgrade&&n.quest.i>8&&(this.toldUpgrade=!0,d.ui.toast("Tip: a bigger basket is in the tool shed")));break}let f=l.harvest(u);f&&(s.add(l.type,gn(l.type),f.world),d.audio.pop(),this.event("harvest",l.type,1),f.golden&&this.golden(l.type,f.world),this.harvT=.075);break}if(this.xferT>0)return;let o=.07;for(let c in d.shelves){let l=d.shelves[c];if(vi(r,l.x,0)>1.85*1.85||l.pile.full||!s.countOf(c))continue;let h=s.take(c);l.pile.add(c,h.mesh,h.world),d.audio.drop(),this.event("stock",c,1),this.xferT=o;return}for(let c in d.convs){let l=d.convs[c];if(vi(r,l.inPos.x,l.inPos.z)<1.5*1.5&&!l.in.full&&s.countOf(l.def.inType)){let h=s.take(l.def.inType);l.in.add(h.type,h.mesh,h.world),d.audio.drop(),this.xferT=o;return}if(vi(r,l.outPos.x,l.outPos.z)<1.5*1.5&&l.out.count&&!s.full){let h=l.out.take();s.add(h.type,h.mesh,h.world),d.audio.pop(),this.xferT=o;return}}if(d.coop&&vi(r,ye.nestX,ye.nestZ)<1.5*1.5&&d.coop.nest.count&&!s.full){let c=d.coop.nest.take();s.add(c.type,c.mesh,c.world),d.audio.pop(),this.xferT=o;return}if(d.apiary&&vi(r,me.tableX,me.tableZ)<1.6*1.6&&d.apiary.pile.count&&!s.full){let c=d.apiary.pile.take();s.add(c.type,c.mesh,c.world),d.audio.pop(),this.xferT=o;return}let a=d.truck;if(a&&a.state==="waiting"&&vi(r,xn.dropX,xn.dropZ)<4){for(let c of a.order)if(c.have<c.need&&s.countOf(c.type)){let l=s.take(c.type);a.deliver(c.type,l.mesh,l.world),d.audio.drop(),this.xferT=o;return}}if(d.cash.amount>0&&vi(r,He.x,He.z)<1.5*1.5){let c=d.cash.collect(()=>ei.set(d.player.pos.x,1.3,d.player.pos.z),()=>d.audio.coin());this.earn(c,ei.set(He.x,1.2,He.z).clone(),"big"),this.event("collect",null,1),this.xferT=.2;return}if(s.count&&vi(r,cn.x,cn.z)<1.6*1.6){let c=s.take(null);d.fx.fly(c.mesh,c.world,new C(cn.x,.9,cn.z),.3,.8,l=>Ni(l),!0),d.audio.drop(),this.addXP(1),this.xferT=.06}}spawnCustomers(t){if(this.spawnT-=t,this.spawnT>0)return;let e=Object.values(d.shelves),n=e.length,s=this.festLeft>0;if(this.spawnT=Math.max(.65,4.2-.45*n)*(1-.05*this.charm())*U(.7,1.3)*(s?.45:1),d.customers.length>=4+n*3+(s?8:0))return;let r=0,o=e.map(u=>{let f=u.queue.length,p=f>=4?0:(1+u.pile.count/5)/(1+f*.8);return r+=p,p});if(r<=0)return;let a=Math.random()*r,c=e[0];for(let u=0;u<n;u++)if(a-=o[u],a<=0){c=e[u];break}let l=Math.min(6,2+Math.floor(d.S.level/3)),h=Zn(1,l);d.customers.push(new El(c,h,this.nearSpawn?U(6,12):0)),this.nearSpawn=Math.max(0,(this.nearSpawn||0)-1)}update(t){let e=d.S;d.started&&(e.stats.play=(e.stats.play||0)+t);let n=d.started&&!d.ui.modalOpen?d.ui.readInput():{x:0,y:0};d.player.update(t,n),d.started&&this.interact(t);for(let s in d.fields)d.fields[s].update(t);for(let s in d.shelves)d.shelves[s].update(t);for(let s in d.convs)d.convs[s].update(t);d.coop&&d.coop.update(t),d.apiary&&d.apiary.update(t),d.truck&&d.truck.update(t);for(let s in d.decor)d.decor[s].update(t);for(let s of d.helpers)s.update(t);d.dog&&d.dog.update(t),d.clovers.update(t),this.updateFestival(t),this.spawnCustomers(t);for(let s of d.customers)s.update(t);if(d.customers=d.customers.filter(s=>!s.dead),d.started)for(let s in d.pads)d.pads[s]&&d.pads[s].update(t,d.player);this.updateCashier(t),this.updateRain(t),_p(t),this.questWait>0&&(this.questWait-=t,this.questWait<=0&&this.finishQuest()),this.updateGuides(t),up(t),fp(t),ip(t),cu(t,d.player.pos),d.fx.update(t),this.saveT-=t,this.saveT<=0&&(this.saveT=6,this.save())}updateFestival(t){if(d.started){if(this.festLeft>0){if(this.festLeft-=t,this.festK=Math.min(1,(this.festK||0)+t*1.5),this.festPopT=(this.festPopT||0)-t,this.festPopT<=0){this.festPopT=U(1.2,2.4);let e=ae(Object.values(d.shelves));e&&d.fx.confetti(ei.set(e.x+U(-.6,.6),2.2,U(.6,1.6)),16)}d.ui.setFestival(!0,Math.max(0,this.festLeft/xi.length),Math.max(0,this.festLeft)),this.festLeft<=0&&(this.festT=U(...xi.every),d.ui.setFestival(!1),d.ui.toast("Market day is over. See you next time!"))}else this.festK=Math.max(0,(this.festK||0)-t*.8),Object.keys(d.shelves).length>=3&&!d.ui.modalOpen&&(this.festT-=t),this.festT<=0&&(this.festLeft=xi.length,this.spawnT=0,d.S.stats.festivals=(d.S.stats.festivals||0)+1,d.ui.toast(`Market day! Visitors pay ${Math.round((xi.pay-1)*100)}% more`,"good"),d.audio.fanfare());this.updateBunting(t)}}updateBunting(t){let e=this.festK||0;if(!this.bunting){if(e<=0)return;let s=new _e;s.setAttribute("position",new $t([-.2,0,0,.2,0,0,0,-.42,0],3)),s.computeVertexNormals();let r=46,o=new Mn(s,new Ge({side:en}),r),a=[16739179,16765503,5164484,10193876,16752451,8115081],c=new Mt;for(let p=0;p<r;p++)o.setColorAt(p,c.set(a[p%a.length]));o.frustumCulled=!1;let l=new gt,h=[];for(let p=0;p<=48;p++){let g=p/48,_=-12+24*g;h.push([_,2.3-Math.sin(g*Math.PI)*.75])}for(let p=0;p<h.length-1;p++){let[g,_]=h[p],[x,m]=h[p+1],b=Math.hypot(x-g,m-_);l.box(b,.025,.025,16250092,(g+x)/2,(_+m)/2,4.5,0,0,Math.atan2(m-_,x-g))}let u=dt(l.build(),!1,!1),f=new Yt;f.add(o,u),d.scene.add(f),this.bunting={group:f,mesh:o,N:r,m:new Zt,q:new De,e:new Ie,s:new C,p:new C}}let n=this.bunting;if(n.group.visible=e>.001,!!n.group.visible){for(let s=0;s<n.N;s++){let r=(s+.5)/n.N,o=-12+24*r,a=2.3-Math.sin(r*Math.PI)*.75;n.p.set(o,a+(1-e)*.4,4.5),n.q.setFromEuler(n.e.set(Math.sin(d.time*4+s*.9)*.3,0,0)),n.s.setScalar(Math.max(.001,e)),n.m.compose(n.p,n.q,n.s),n.mesh.setMatrixAt(s,n.m)}n.mesh.instanceMatrix.needsUpdate=!0}}updateCashier(t){if(!d.cashier)return;let e=d.cashier.ch;if(e.root.position.y=Math.sin(d.time*2.2)*.012,this.cashierT-=t,this.cashierT<=0&&d.cash.amount>0){this.cashierT=2.5;let n=e.group.position.clone().setY(1.3),s=d.cash.collect(()=>n,null);this.earn(s,n.clone().setY(2.2)),d.audio.coin(),e.armL.rotation.x=-1.2,setTimeout(()=>e.armL.rotation.x=0,250)}}updateRain(t){if(!this.rain){let a=new Float32Array(3e3),c=new _e;c.setAttribute("position",new Ce(a,3)),this.rain=new Or(c,new Hs({color:13625087,transparent:!0,opacity:0})),this.rain.frustumCulled=!1,this.rainDrops=Array.from({length:500},()=>({x:U(-22,22),y:U(0,18),z:U(-22,22),s:U(14,20)})),d.scene.add(this.rain)}if(this.rainLeft>0?(this.rainLeft-=t,d.rainK=Math.min(1,d.rainK+t*.25),this.rainLeft<=0&&(d.ui.toast("The sun is back"),d.clovers.afterRain())):(d.rainK=Math.max(0,d.rainK-t*.25),this.rainT-=t,this.rainT<=0&&d.started&&(this.rainT=U(240,380),this.rainLeft=40,d.ui.toast("A gentle rain: crops grow faster"))),this.rain.visible=d.rainK>.01,!this.rain.visible)return;this.rain.material.opacity=d.rainK*.55;let e=this.rain.geometry.attributes.position.array,n=d.camTarget.x,s=d.camTarget.z,r=0;for(let o of this.rainDrops)o.y-=o.s*t,o.y<0&&(o.y=U(14,18),o.x=U(-22,22),o.z=U(-22,18)),e[r++]=n+o.x,e[r++]=o.y,e[r++]=s+o.z,e[r++]=n+o.x+.05,e[r++]=o.y+.5,e[r++]=s+o.z+.02;this.rain.geometry.attributes.position.needsUpdate=!0}serialize(){let t=d.S;if(this.resetting)return Cl();let e={shelves:{},convs:{},nest:0,pile:0,stack:[]};for(let n in d.shelves)e.shelves[n]=d.shelves[n].pile.count;for(let n in d.convs)e.convs[n]=[d.convs[n].in.count,d.convs[n].out.count+(d.convs[n].busy?1:0)];return d.coop&&(e.nest=d.coop.nest.count),d.cash&&(e.pile=Math.round(d.cash.amount+(d.dog?d.dog.carry:0))),d.player&&(e.stack=d.player.stack.types()),t.world=e,t.t=Date.now(),JSON.parse(JSON.stringify(t))}save(){try{localStorage.setItem(gu,JSON.stringify(this.serialize()))}catch{}}restoreWorld(){let t=d.S.world;if(t){for(let e in t.shelves){let n=d.shelves[e];if(n)for(let s=0;s<Math.min(t.shelves[e],n.pile.cap);s++)n.pile.add(e,gn(e),null)}for(let e in t.convs){let n=d.convs[e];if(n){for(let s=0;s<Math.min(t.convs[e][0],n.in.cap);s++)n.in.add(n.def.inType,gn(n.def.inType),null);for(let s=0;s<Math.min(t.convs[e][1],n.out.cap);s++)n.out.add(n.def.outType,gn(n.def.outType),null)}}if(d.coop)for(let e=0;e<Math.min(t.nest||0,12);e++)d.coop.nest.add("egg",gn("egg"),null);t.pile>0&&d.cash.add(t.pile,new C(He.x,2,He.z));for(let e of t.stack||[])Ze[e]&&d.player.stack.add(e,gn(e),null)}}offlineEarnings(){let t=d.S,e=(Date.now()-(t.t||Date.now()))/1e3;if(e<90||!d.helpers.length)return 0;let n=0;for(let s of d.helpers){let r=s.def.route[s.def.route.length-1][1].split(":")[1];n+=(Ze[r]?Ze[r].price:5)*s.cap()/18}return n*=this.priceMul(),Math.round(n*Math.min(e,7200)*.35)}reset(){this.resetting=!0;try{localStorage.setItem(gu,JSON.stringify(Cl()))}catch{}location.reload()}};var Oe=i=>document.getElementById(i);function zy(){let i=new gt;i.cyl(.42,.32,.42,10,13208139,0,.21,0),i.torus(.42,.05,5,14,10906174,0,.42,0,Math.PI/2,0,0),i.torus(.36,.035,5,14,10906174,0,.42,0,0,0,0),i.ball(.15,1,14828860,-.12,.48,.05),i.ball(.14,1,16174405,.14,.47,-.04),i.cone(.08,.3,6,15761196,.02,.52,.12,1.1,0,.4);let t=new gt;t.box(.34,.1,.62,5980211,0,.05,.08),t.box(.3,.55,.32,9132604,0,.37,-.05),t.box(.3,.22,.4,9132604,0,.2,.15),t.box(.32,.08,.34,14828860,0,.62,-.05);let e=new gt;e.cyl(.32,.24,.42,10,13661007,0,.21,0),e.cyl(.34,.34,.08,10,12148799,0,.42,0),e.cyl(.3,.3,.03,10,8344373,0,.44,0),e.cyl(.025,.025,.4,4,5221962,0,.62,0),e.ball(.13,0,6142807,.12,.8,0,1.4,.5,.9),e.ball(.13,0,7193694,-.12,.74,0,1.4,.5,.9);let n=new gt;for(let r=0;r<4;r++)n.cyl(.3,.3,.08,14,r%2?16174405:15317306,.02*r,.04+r*.085,0);n.cyl(.2,.2,.01,14,16770442,.06,.36,0);let s=new gt;s.box(.8,.5,.6,13864023,0,.25,0);for(let r of[.12,.38])s.box(.82,.08,.62,10906174,0,r,0);for(let r=0;r<3;r++)s.ball(.12,1,[14828860,16174405,15761196][r],-.22+r*.22,.58,0);return{basket:i,boot:t,sprout:e,tag:n,crate:s}}function Vy(i){let t=Un.uCloud.value;Un.uCloud.value=0,i.setPixelRatio(1),i.setSize(128,128,!1);let e=(h,u,f,p,g)=>{let _=Qd(i,u,128,f,p,g);d.icons[h]=_,d.iconURL[h]=_.toDataURL()};for(let h in Ze)e(h,Nc(h),-.6,.55,.95);let n=new Jt(Bc(),cs.vc);n.rotation.set(.3,.5,.2),e("bill",n,0,.9,1);let s=dt(Fc());s.add(dt(Oc())),e("appletree",s,-.5,.35,.95),e("farmhand",$n({hat:"cap",hatColor:5940329,shirt:5940329,pants:7041116,backpack:!0}).group,.5,.25,.95),e("chef",$n({hat:"chef",apron:!0,shirt:16052714,pants:4869737}).group,.5,.25,.95),e("kitchen",dt(zc()),-.5,.55,.95),e("oven",dt(Vc()),-.5,.45,.95),e("press",dt(Gc()),-.5,.4,.95),e("truck",dt(qc()),-2.3,.4,1),e("chicken",dt(uo()),.7,.3,.95),e("register",dt(kc()),-.4,.45,.95),e("flowers",dt(Jc()),-.4,.6,.95),e("fountain",dt(Zc()),-.4,.6,.95),e("pond",dt($c()),-.4,.8,.95);let r=dt(Kc()),o=dt(jc());o.position.set(0,4.7,1.4),r.add(o),e("windmill",r,-.4,.3,.95);let a=dt(Xc());a.rotation.x=.9,e("clover",a,0,.2,1),e("dog",Hc().group,.7,.3,.95);let c=new Yt;for(let[h,u]of[[-.55,0],[.55,.15]]){let f=dt(Wc());f.position.set(h,0,u),c.add(f)}e("hive",c,-.4,.4,.95);let l=zy();e("up_cap",dt(l.basket.build()),-.5,.6,.95),e("up_speed",dt(l.boot.build()),-1.2,.35,.95),e("up_grow",dt(l.sprout.build()),-.5,.4,.95),e("up_price",dt(l.tag.build()),-.5,.6,.95),e("up_shelf",dt(l.crate.build()),-.5,.6,.95),e("up_helper",$n({hat:"cap",hatColor:15320170,shirt:15320170,pants:7041116}).group,.4,.2,.95),i.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),Un.uCloud.value=t}function vp(){let i=window.innerWidth,t=window.innerHeight;d.renderer.setSize(i,t,!1),d.camera.aspect=i/t,d.camera.updateProjectionMatrix()}function Gy(){try{let i=document.createElement("canvas");return!!(i.getContext("webgl2")||i.getContext("webgl"))}catch{return!1}}async function bp(i){if(!Gy()){Oe("loading").textContent="Clover Hollow needs 3D graphics (WebGL), which this browser has turned off. Try another browser, or switch on hardware acceleration.";return}try{let t=Oe("c");d.renderer=op(t),ap();try{await Promise.race([Promise.all([document.fonts.load("600 24px Fredoka"),document.fonts.load("700 24px Fredoka")]),new Promise(s=>setTimeout(s,1800))])}catch{}d.S=yp(i&&i.save),d.audio=new ul,d.audio.sfxOn=d.S.settings.sfx,d.audio.musicOn=d.S.settings.music,Vy(d.renderer),Oe("cashIcon").src=d.iconURL.bill,Oe("btnUpIcon").src=d.iconURL.up_cap,Oe("luckIcon").src=d.iconURL.clover,d.fx=new ll(d.scene),d.ui=new pl,d.game=new Rl,d.dayT=.08,sr(cs.vc),lp(d.scene),hp(d.scene),ep(d.scene,(s,r)=>yo(s,r,.25),Qn.filter(s=>s.pad).map(s=>[s.pad[0],s.pad[1],1.35])),np(d.scene),d.game.build(),vp(),window.addEventListener("resize",vp),Wy(),window.claude&&window.claude.hot&&window.claude.hot.snapshot&&window.claude.hot.snapshot(()=>({save:d.game.serialize()})),Hy();let e=performance.now(),n=s=>{let r=Math.min(.05,Math.max(0,(s-e)/1e3));e=s,d.time+=r,d.dt=r,d.game.update(r),d.audio.ctx&&d.audio.update(),d.ui.update(r),d.renderer.render(d.scene,d.camera),requestAnimationFrame(n)};requestAnimationFrame(n),d.ready=!0,window.__farm=d}catch(t){console.error(t),Oe("loading").textContent="Sorry, the farm could not start on this device. Reloading the page may help."}}function Hy(){let i=!1,t=()=>{if(i)return;i=!0,d.game.save();let n=d.audio.ctx;n&&n.state==="running"&&n.suspend().catch(()=>{})},e=()=>{if(!i||(i=!1,!d.started))return;d.audio.ctx&&d.audio.ctx.resume().catch(()=>{});let n=d.game.offlineEarnings();n>0&&(d.game.earn(n,d.player.pos.clone().setY(2.4),"big"),d.ui.toast(`Your helpers earned ${Fe(n)} while you were away`,"good")),d.game.save()};document.addEventListener("visibilitychange",()=>document.hidden?t():e()),window.addEventListener("pagehide",()=>d.game.save()),window.cloverApp={pause:t,resume:e,back(){return d.ui.modalOpen?(d.ui.closeModal(),!0):!1}}}function Wy(){let i=d.S,t=i.seen?d.game.offlineEarnings():0;i.seen&&(Oe("tagline").textContent="Welcome back to your valley",Oe("btnPlay").textContent=t>0?"Collect and play":"Back to the farm"),t>0&&(Oe("away").innerHTML=`Your helpers kept busy while you were away.<b><img src="${d.iconURL.bill}" alt="">${Fe(t)}</b>`,Oe("away").hidden=!1),Oe("loading").hidden=!0,Oe("btnPlay").hidden=!1,Oe("btnPlay").addEventListener("click",()=>{if(d.audio.init(),d.audio.setMusic(i.settings.music),d.audio.setSfx(i.settings.sfx),d.audio.click(),Oe("title").classList.add("gone"),setTimeout(()=>Oe("title").hidden=!0,600),d.started=!0,document.body.classList.remove("intro"),i.quest.i===0&&(i.stats.harvested||0)===0){Oe("hint").hidden=!1,matchMedia("(pointer: fine)").matches&&(Oe("hint").querySelector("span").textContent="Drag or use WASD / arrow keys to walk");let n=d.player.pos.clone(),s=setInterval(()=>{d.player.pos.distanceTo(n)>2.5&&(Oe("hint").classList.add("off"),clearInterval(s),setTimeout(()=>Oe("hint").hidden=!0,600))},200)}i.seen=!0,t>0&&setTimeout(()=>d.game.earn(t,d.player.pos.clone().setY(2.4),"big"),400),d.game.save()})}var Mo=window.claude&&window.claude.hot;Mo&&Mo.ready?Mo.ready(bp):bp(Mo&&Mo.data||{});})();
