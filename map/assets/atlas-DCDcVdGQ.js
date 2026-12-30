const rn="srgb",ai="srgb-linear",Hr="linear",Qe="srgb";const bo="300 es";class Fi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Pt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ns=Math.PI/180,Ws=180/Math.PI;function Rn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pt[i&255]+Pt[i>>8&255]+Pt[i>>16&255]+Pt[i>>24&255]+"-"+Pt[e&255]+Pt[e>>8&255]+"-"+Pt[e>>16&15|64]+Pt[e>>24&255]+"-"+Pt[t&63|128]+Pt[t>>8&255]+"-"+Pt[t>>16&255]+Pt[t>>24&255]+Pt[n&255]+Pt[n>>8&255]+Pt[n>>16&255]+Pt[n>>24&255]).toLowerCase()}function We(i,e,t){return Math.max(e,Math.min(t,i))}function kl(i,e){return(i%e+e)%e}function is(i,e,t){return(1-t)*i+t*e}function yn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function et(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Re{constructor(e=0,t=0){Re.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class or{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],f=n[r+2],h=n[r+3];const u=s[o+0],p=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=f,e[t+3]=h;return}if(a===1){e[t+0]=u,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(h!==x||c!==u||l!==p||f!==g){let d=1-a;const m=c*u+l*p+f*g+h*x,M=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){const T=Math.sqrt(v),A=Math.atan2(T,m*M);d=Math.sin(d*A)/T,a=Math.sin(a*A)/T}const _=a*M;if(c=c*d+u*_,l=l*d+p*_,f=f*d+g*_,h=h*d+x*_,d===1-a){const T=1/Math.sqrt(c*c+l*l+f*f+h*h);c*=T,l*=T,f*=T,h*=T}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],c=n[r+1],l=n[r+2],f=n[r+3],h=s[o],u=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+f*h+c*p-l*u,e[t+1]=c*g+f*u+l*h-a*p,e[t+2]=l*g+f*p+a*u-c*h,e[t+3]=f*g-a*h-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),f=a(r/2),h=a(s/2),u=c(n/2),p=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=u*f*h+l*p*g,this._y=l*p*h-u*f*g,this._z=l*f*g+u*p*h,this._w=l*f*h-u*p*g;break;case"YXZ":this._x=u*f*h+l*p*g,this._y=l*p*h-u*f*g,this._z=l*f*g-u*p*h,this._w=l*f*h+u*p*g;break;case"ZXY":this._x=u*f*h-l*p*g,this._y=l*p*h+u*f*g,this._z=l*f*g+u*p*h,this._w=l*f*h-u*p*g;break;case"ZYX":this._x=u*f*h-l*p*g,this._y=l*p*h+u*f*g,this._z=l*f*g-u*p*h,this._w=l*f*h+u*p*g;break;case"YZX":this._x=u*f*h+l*p*g,this._y=l*p*h+u*f*g,this._z=l*f*g-u*p*h,this._w=l*f*h-u*p*g;break;case"XZY":this._x=u*f*h-l*p*g,this._y=l*p*h-u*f*g,this._z=l*f*g+u*p*h,this._w=l*f*h+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],f=t[6],h=t[10],u=n+a+h;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-c)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(n>a&&n>h){const p=2*Math.sqrt(1+n-a-h);this._w=(f-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>h){const p=2*Math.sqrt(1+a-n-h);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+f)/p}else{const p=2*Math.sqrt(1+h-n-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,f=t._w;return this._x=n*f+o*a+r*l-s*c,this._y=r*f+o*c+s*a-n*l,this._z=s*f+o*l+n*c-r*a,this._w=o*f-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),f=Math.atan2(l,a),h=Math.sin((1-t)*f)/l,u=Math.sin(t*f)/l;return this._w=o*h+this._w*u,this._x=n*h+this._x*u,this._y=r*h+this._y*u,this._z=s*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(e=0,t=0,n=0){z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ao.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ao.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),f=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+c*l+o*h-a*f,this.y=n+c*f+a*l-s*h,this.z=r+c*h+s*f-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return rs.copy(this).projectOnVector(e),this.sub(rs)}reflect(e){return this.sub(rs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const rs=new z,Ao=new or;class He{constructor(e,t,n,r,s,o,a,c,l){He.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){const f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=t,f[4]=s,f[5]=c,f[6]=n,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],f=n[4],h=n[7],u=n[2],p=n[5],g=n[8],x=r[0],d=r[3],m=r[6],M=r[1],v=r[4],_=r[7],T=r[2],A=r[5],b=r[8];return s[0]=o*x+a*M+c*T,s[3]=o*d+a*v+c*A,s[6]=o*m+a*_+c*b,s[1]=l*x+f*M+h*T,s[4]=l*d+f*v+h*A,s[7]=l*m+f*_+h*b,s[2]=u*x+p*M+g*T,s[5]=u*d+p*v+g*A,s[8]=u*m+p*_+g*b,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8];return t*o*f-t*a*l-n*s*f+n*a*c+r*s*l-r*o*c}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],h=f*o-a*l,u=a*c-f*s,p=l*s-o*c,g=t*h+n*u+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=h*x,e[1]=(r*l-f*n)*x,e[2]=(a*n-r*o)*x,e[3]=u*x,e[4]=(f*t-r*c)*x,e[5]=(r*s-a*t)*x,e[6]=p*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ss.makeScale(e,t)),this}rotate(e){return this.premultiply(ss.makeRotation(-e)),this}translate(e,t){return this.premultiply(ss.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ss=new He;function ka(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gl(){const i=Vr("canvas");return i.style.display="block",i}const Ro={};function tr(i){i in Ro||(Ro[i]=!0,console.warn(i))}function Hl(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Co=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Po=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vl(){const i={enabled:!0,workingColorSpace:ai,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Qe&&(r.r=Cn(r.r),r.g=Cn(r.g),r.b=Cn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Qe&&(r.r=Ci(r.r),r.g=Ci(r.g),r.b=Ci(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?Hr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return tr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return tr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ai]:{primaries:e,whitePoint:n,transfer:Hr,toXYZ:Co,fromXYZ:Po,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:n,transfer:Qe,toXYZ:Co,fromXYZ:Po,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}const Ze=Vl();function Cn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ci(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let fi;class Wl{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fi===void 0&&(fi=Vr("canvas")),fi.width=e.width,fi.height=e.height;const r=fi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=fi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Vr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Cn(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Cn(t[n]/255)*255):t[n]=Cn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Xl=0;class io{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xl++}),this.uuid=Rn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(os(r[o].image)):s.push(os(r[o]))}else s=os(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function os(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ql=0;const as=new z;class Rt extends Fi{constructor(e=Rt.DEFAULT_IMAGE,t=Rt.DEFAULT_MAPPING,n=1001,r=1001,s=1006,o=1008,a=1023,c=1009,l=Rt.DEFAULT_ANISOTROPY,f=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ql++}),this.uuid=Rn(),this.name="",this.source=new io(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(as).x}get height(){return this.source.getSize(as).y}get depth(){return this.source.getSize(as).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rt.DEFAULT_IMAGE=null;Rt.DEFAULT_MAPPING=300;Rt.DEFAULT_ANISOTROPY=1;class at{constructor(e=0,t=0,n=0,r=1){at.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const c=e.elements,l=c[0],f=c[4],h=c[8],u=c[1],p=c[5],g=c[9],x=c[2],d=c[6],m=c[10];if(Math.abs(f-u)<.01&&Math.abs(h-x)<.01&&Math.abs(g-d)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+x)<.1&&Math.abs(g+d)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(l+1)/2,_=(p+1)/2,T=(m+1)/2,A=(f+u)/4,b=(h+x)/4,E=(g+d)/4;return v>_&&v>T?v<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(v),r=A/n,s=b/n):_>T?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=A/r,s=E/r):T<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),n=b/s,r=E/s),this.set(n,r,s,t),this}let M=Math.sqrt((d-g)*(d-g)+(h-x)*(h-x)+(u-f)*(u-f));return Math.abs(M)<.001&&(M=1),this.x=(d-g)/M,this.y=(h-x)/M,this.z=(u-f)/M,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Yl extends Fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);const r={width:e,height:t,depth:n.depth},s=new Rt(r);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new io(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Pn extends Yl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ga extends Rt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Zl extends Rt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vn{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(an.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(an.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=an.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,an):an.fromBufferAttribute(s,o),an.applyMatrix4(e.matrixWorld),this.expandByPoint(an);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hr.copy(n.boundingBox)),hr.applyMatrix4(e.matrixWorld),this.union(hr)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,an),an.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ki),ur.subVectors(this.max,ki),di.subVectors(e.a,ki),pi.subVectors(e.b,ki),mi.subVectors(e.c,ki),Ln.subVectors(pi,di),In.subVectors(mi,pi),qn.subVectors(di,mi);let t=[0,-Ln.z,Ln.y,0,-In.z,In.y,0,-qn.z,qn.y,Ln.z,0,-Ln.x,In.z,0,-In.x,qn.z,0,-qn.x,-Ln.y,Ln.x,0,-In.y,In.x,0,-qn.y,qn.x,0];return!ls(t,di,pi,mi,ur)||(t=[1,0,0,0,1,0,0,0,1],!ls(t,di,pi,mi,ur))?!1:(fr.crossVectors(Ln,In),t=[fr.x,fr.y,fr.z],ls(t,di,pi,mi,ur))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,an).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(an).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(En),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const En=[new z,new z,new z,new z,new z,new z,new z,new z],an=new z,hr=new Vn,di=new z,pi=new z,mi=new z,Ln=new z,In=new z,qn=new z,ki=new z,ur=new z,fr=new z,Yn=new z;function ls(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Yn.fromArray(i,s);const a=r.x*Math.abs(Yn.x)+r.y*Math.abs(Yn.y)+r.z*Math.abs(Yn.z),c=e.dot(Yn),l=t.dot(Yn),f=n.dot(Yn);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}const jl=new Vn,Gi=new z,cs=new z;class Ni{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):jl.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gi.subVectors(e,this.center);const t=Gi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Gi,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gi.copy(e.center).add(cs)),this.expandByPoint(Gi.copy(e.center).sub(cs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const wn=new z,hs=new z,dr=new z,Un=new z,us=new z,pr=new z,fs=new z;class Kl{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wn.copy(this.origin).addScaledVector(this.direction,t),wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){hs.copy(e).add(t).multiplyScalar(.5),dr.copy(t).sub(e).normalize(),Un.copy(this.origin).sub(hs);const s=e.distanceTo(t)*.5,o=-this.direction.dot(dr),a=Un.dot(this.direction),c=-Un.dot(dr),l=Un.lengthSq(),f=Math.abs(1-o*o);let h,u,p,g;if(f>0)if(h=o*c-a,u=o*a-c,g=s*f,h>=0)if(u>=-g)if(u<=g){const x=1/f;h*=x,u*=x,p=h*(h+o*u+2*a)+u*(o*h+u+2*c)+l}else u=s,h=Math.max(0,-(o*u+a)),p=-h*h+u*(u+2*c)+l;else u=-s,h=Math.max(0,-(o*u+a)),p=-h*h+u*(u+2*c)+l;else u<=-g?(h=Math.max(0,-(-o*s+a)),u=h>0?-s:Math.min(Math.max(-s,-c),s),p=-h*h+u*(u+2*c)+l):u<=g?(h=0,u=Math.min(Math.max(-s,-c),s),p=u*(u+2*c)+l):(h=Math.max(0,-(o*s+a)),u=h>0?s:Math.min(Math.max(-s,-c),s),p=-h*h+u*(u+2*c)+l);else u=o>0?-s:s,h=Math.max(0,-(o*u+a)),p=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(hs).addScaledVector(dr,u),p}intersectSphere(e,t){wn.subVectors(e.center,this.origin);const n=wn.dot(this.direction),r=wn.dot(wn)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c;const l=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),f>=0?(s=(e.min.y-u.y)*f,o=(e.max.y-u.y)*f):(s=(e.max.y-u.y)*f,o=(e.min.y-u.y)*f),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-u.z)*h,c=(e.max.z-u.z)*h):(a=(e.max.z-u.z)*h,c=(e.min.z-u.z)*h),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,wn)!==null}intersectTriangle(e,t,n,r,s){us.subVectors(t,e),pr.subVectors(n,e),fs.crossVectors(us,pr);let o=this.direction.dot(fs),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Un.subVectors(this.origin,e);const c=a*this.direction.dot(pr.crossVectors(Un,pr));if(c<0)return null;const l=a*this.direction.dot(us.cross(Un));if(l<0||c+l>o)return null;const f=-a*Un.dot(fs);return f<0?null:this.at(f/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class gt{constructor(e,t,n,r,s,o,a,c,l,f,h,u,p,g,x,d){gt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,f,h,u,p,g,x,d)}set(e,t,n,r,s,o,a,c,l,f,h,u,p,g,x,d){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=f,m[10]=h,m[14]=u,m[3]=p,m[7]=g,m[11]=x,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/gi.setFromMatrixColumn(e,0).length(),s=1/gi.setFromMatrixColumn(e,1).length(),o=1/gi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),f=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const u=o*f,p=o*h,g=a*f,x=a*h;t[0]=c*f,t[4]=-c*h,t[8]=l,t[1]=p+g*l,t[5]=u-x*l,t[9]=-a*c,t[2]=x-u*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){const u=c*f,p=c*h,g=l*f,x=l*h;t[0]=u+x*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*h,t[5]=o*f,t[9]=-a,t[2]=p*a-g,t[6]=x+u*a,t[10]=o*c}else if(e.order==="ZXY"){const u=c*f,p=c*h,g=l*f,x=l*h;t[0]=u-x*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*f,t[9]=x-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const u=o*f,p=o*h,g=a*f,x=a*h;t[0]=c*f,t[4]=g*l-p,t[8]=u*l+x,t[1]=c*h,t[5]=x*l+u,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const u=o*c,p=o*l,g=a*c,x=a*l;t[0]=c*f,t[4]=x-u*h,t[8]=g*h+p,t[1]=h,t[5]=o*f,t[9]=-a*f,t[2]=-l*f,t[6]=p*h+g,t[10]=u-x*h}else if(e.order==="XZY"){const u=o*c,p=o*l,g=a*c,x=a*l;t[0]=c*f,t[4]=-h,t[8]=l*f,t[1]=u*h+x,t[5]=o*f,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*f,t[10]=x*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($l,e,Jl)}lookAt(e,t,n){const r=this.elements;return Wt.subVectors(e,t),Wt.lengthSq()===0&&(Wt.z=1),Wt.normalize(),Fn.crossVectors(n,Wt),Fn.lengthSq()===0&&(Math.abs(n.z)===1?Wt.x+=1e-4:Wt.z+=1e-4,Wt.normalize(),Fn.crossVectors(n,Wt)),Fn.normalize(),mr.crossVectors(Wt,Fn),r[0]=Fn.x,r[4]=mr.x,r[8]=Wt.x,r[1]=Fn.y,r[5]=mr.y,r[9]=Wt.y,r[2]=Fn.z,r[6]=mr.z,r[10]=Wt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],f=n[1],h=n[5],u=n[9],p=n[13],g=n[2],x=n[6],d=n[10],m=n[14],M=n[3],v=n[7],_=n[11],T=n[15],A=r[0],b=r[4],E=r[8],y=r[12],S=r[1],P=r[5],L=r[9],I=r[13],F=r[2],B=r[6],U=r[10],k=r[14],N=r[3],q=r[7],$=r[11],oe=r[15];return s[0]=o*A+a*S+c*F+l*N,s[4]=o*b+a*P+c*B+l*q,s[8]=o*E+a*L+c*U+l*$,s[12]=o*y+a*I+c*k+l*oe,s[1]=f*A+h*S+u*F+p*N,s[5]=f*b+h*P+u*B+p*q,s[9]=f*E+h*L+u*U+p*$,s[13]=f*y+h*I+u*k+p*oe,s[2]=g*A+x*S+d*F+m*N,s[6]=g*b+x*P+d*B+m*q,s[10]=g*E+x*L+d*U+m*$,s[14]=g*y+x*I+d*k+m*oe,s[3]=M*A+v*S+_*F+T*N,s[7]=M*b+v*P+_*B+T*q,s[11]=M*E+v*L+_*U+T*$,s[15]=M*y+v*I+_*k+T*oe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],f=e[2],h=e[6],u=e[10],p=e[14],g=e[3],x=e[7],d=e[11],m=e[15];return g*(+s*c*h-r*l*h-s*a*u+n*l*u+r*a*p-n*c*p)+x*(+t*c*p-t*l*u+s*o*u-r*o*p+r*l*f-s*c*f)+d*(+t*l*h-t*a*p-s*o*h+n*o*p+s*a*f-n*l*f)+m*(-r*a*f-t*c*h+t*a*u+r*o*h-n*o*u+n*c*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],h=e[9],u=e[10],p=e[11],g=e[12],x=e[13],d=e[14],m=e[15],M=h*d*l-x*u*l+x*c*p-a*d*p-h*c*m+a*u*m,v=g*u*l-f*d*l-g*c*p+o*d*p+f*c*m-o*u*m,_=f*x*l-g*h*l+g*a*p-o*x*p-f*a*m+o*h*m,T=g*h*c-f*x*c-g*a*u+o*x*u+f*a*d-o*h*d,A=t*M+n*v+r*_+s*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/A;return e[0]=M*b,e[1]=(x*u*s-h*d*s-x*r*p+n*d*p+h*r*m-n*u*m)*b,e[2]=(a*d*s-x*c*s+x*r*l-n*d*l-a*r*m+n*c*m)*b,e[3]=(h*c*s-a*u*s-h*r*l+n*u*l+a*r*p-n*c*p)*b,e[4]=v*b,e[5]=(f*d*s-g*u*s+g*r*p-t*d*p-f*r*m+t*u*m)*b,e[6]=(g*c*s-o*d*s-g*r*l+t*d*l+o*r*m-t*c*m)*b,e[7]=(o*u*s-f*c*s+f*r*l-t*u*l-o*r*p+t*c*p)*b,e[8]=_*b,e[9]=(g*h*s-f*x*s-g*n*p+t*x*p+f*n*m-t*h*m)*b,e[10]=(o*x*s-g*a*s+g*n*l-t*x*l-o*n*m+t*a*m)*b,e[11]=(f*a*s-o*h*s-f*n*l+t*h*l+o*n*p-t*a*p)*b,e[12]=T*b,e[13]=(f*x*r-g*h*r+g*n*u-t*x*u-f*n*d+t*h*d)*b,e[14]=(g*a*r-o*x*r-g*n*c+t*x*c+o*n*d-t*a*d)*b,e[15]=(o*h*r-f*a*r+f*n*c-t*h*c-o*n*u+t*a*u)*b,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,f=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,f*a+n,f*c-r*o,0,l*c-r*a,f*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,f=o+o,h=a+a,u=s*l,p=s*f,g=s*h,x=o*f,d=o*h,m=a*h,M=c*l,v=c*f,_=c*h,T=n.x,A=n.y,b=n.z;return r[0]=(1-(x+m))*T,r[1]=(p+_)*T,r[2]=(g-v)*T,r[3]=0,r[4]=(p-_)*A,r[5]=(1-(u+m))*A,r[6]=(d+M)*A,r[7]=0,r[8]=(g+v)*b,r[9]=(d-M)*b,r[10]=(1-(u+x))*b,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=gi.set(r[0],r[1],r[2]).length();const o=gi.set(r[4],r[5],r[6]).length(),a=gi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ln.copy(this);const l=1/s,f=1/o,h=1/a;return ln.elements[0]*=l,ln.elements[1]*=l,ln.elements[2]*=l,ln.elements[4]*=f,ln.elements[5]*=f,ln.elements[6]*=f,ln.elements[8]*=h,ln.elements[9]*=h,ln.elements[10]*=h,t.setFromRotationMatrix(ln),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=2e3,c=!1){const l=this.elements,f=2*s/(t-e),h=2*s/(n-r),u=(t+e)/(t-e),p=(n+r)/(n-r);let g,x;if(c)g=s/(o-s),x=o*s/(o-s);else if(a===2e3)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===2001)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=2e3,c=!1){const l=this.elements,f=2/(t-e),h=2/(n-r),u=-(t+e)/(t-e),p=-(n+r)/(n-r);let g,x;if(c)g=1/(o-s),x=o/(o-s);else if(a===2e3)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===2001)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const gi=new z,ln=new gt,$l=new z(0,0,0),Jl=new z(1,1,1),Fn=new z,mr=new z,Wt=new z,Do=new gt,Lo=new or;class Dn{constructor(e=0,t=0,n=0,r=Dn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],f=r[9],h=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-We(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(We(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-We(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(We(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Do.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Do,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lo.setFromEuler(this),this.setFromQuaternion(Lo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Dn.DEFAULT_ORDER="XYZ";class Ha{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ql=0;const Io=new z,vi=new or,Tn=new gt,gr=new z,Hi=new z,ec=new z,tc=new or,Uo=new z(1,0,0),Fo=new z(0,1,0),No=new z(0,0,1),Oo={type:"added"},nc={type:"removed"},_i={type:"childadded",child:null},ds={type:"childremoved",child:null};class jt extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ql++}),this.uuid=Rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=jt.DEFAULT_UP.clone();const e=new z,t=new Dn,n=new or,r=new z(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new gt},normalMatrix:{value:new He}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=jt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vi.setFromAxisAngle(e,t),this.quaternion.multiply(vi),this}rotateOnWorldAxis(e,t){return vi.setFromAxisAngle(e,t),this.quaternion.premultiply(vi),this}rotateX(e){return this.rotateOnAxis(Uo,e)}rotateY(e){return this.rotateOnAxis(Fo,e)}rotateZ(e){return this.rotateOnAxis(No,e)}translateOnAxis(e,t){return Io.copy(e).applyQuaternion(this.quaternion),this.position.add(Io.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Uo,e)}translateY(e){return this.translateOnAxis(Fo,e)}translateZ(e){return this.translateOnAxis(No,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gr.copy(e):gr.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Hi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(Hi,gr,this.up):Tn.lookAt(gr,Hi,this.up),this.quaternion.setFromRotationMatrix(Tn),r&&(Tn.extractRotation(r.matrixWorld),vi.setFromRotationMatrix(Tn),this.quaternion.premultiply(vi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Oo),_i.child=e,this.dispatchEvent(_i),_i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nc),ds.child=e,this.dispatchEvent(ds),ds.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Tn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Tn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Oo),_i.child=e,this.dispatchEvent(_i),_i.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hi,e,ec),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hi,tc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),f=o(e.images),h=o(e.shapes),u=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){const c=[];for(const l in a){const f=a[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}jt.DEFAULT_UP=new z(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const cn=new z,bn=new z,ps=new z,An=new z,xi=new z,yi=new z,Bo=new z,ms=new z,gs=new z,vs=new z,_s=new at,xs=new at,ys=new at;class dn{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),cn.subVectors(e,t),r.cross(cn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){cn.subVectors(r,t),bn.subVectors(n,t),ps.subVectors(e,t);const o=cn.dot(cn),a=cn.dot(bn),c=cn.dot(ps),l=bn.dot(bn),f=bn.dot(ps),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;const u=1/h,p=(l*c-a*f)*u,g=(o*f-a*c)*u;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,An)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,An.x),c.addScaledVector(o,An.y),c.addScaledVector(a,An.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return _s.setScalar(0),xs.setScalar(0),ys.setScalar(0),_s.fromBufferAttribute(e,t),xs.fromBufferAttribute(e,n),ys.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(_s,s.x),o.addScaledVector(xs,s.y),o.addScaledVector(ys,s.z),o}static isFrontFacing(e,t,n,r){return cn.subVectors(n,t),bn.subVectors(e,t),cn.cross(bn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return cn.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),cn.cross(bn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return dn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return dn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return dn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return dn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return dn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,a;xi.subVectors(r,n),yi.subVectors(s,n),ms.subVectors(e,n);const c=xi.dot(ms),l=yi.dot(ms);if(c<=0&&l<=0)return t.copy(n);gs.subVectors(e,r);const f=xi.dot(gs),h=yi.dot(gs);if(f>=0&&h<=f)return t.copy(r);const u=c*h-f*l;if(u<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(xi,o);vs.subVectors(e,s);const p=xi.dot(vs),g=yi.dot(vs);if(g>=0&&p<=g)return t.copy(s);const x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(yi,a);const d=f*g-p*h;if(d<=0&&h-f>=0&&p-g>=0)return Bo.subVectors(s,r),a=(h-f)/(h-f+(p-g)),t.copy(r).addScaledVector(Bo,a);const m=1/(d+x+u);return o=x*m,a=u*m,t.copy(n).addScaledVector(xi,o).addScaledVector(yi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Va={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nn={h:0,s:0,l:0},vr={h:0,s:0,l:0};function Ms(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class nt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ze.workingColorSpace){if(e=kl(e,1),t=We(t,0,1),n=We(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Ms(o,s,e+1/3),this.g=Ms(o,s,e),this.b=Ms(o,s,e-1/3)}return Ze.colorSpaceToWorking(this,r),this}setStyle(e,t=rn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){const n=Va[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cn(e.r),this.g=Cn(e.g),this.b=Cn(e.b),this}copyLinearToSRGB(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return Ze.workingToColorSpace(Dt.copy(this),e),Math.round(We(Dt.r*255,0,255))*65536+Math.round(We(Dt.g*255,0,255))*256+Math.round(We(Dt.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(Dt.copy(this),t);const n=Dt.r,r=Dt.g,s=Dt.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let c,l;const f=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=f<=.5?h/(o+a):h/(2-o-a),o){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(Dt.copy(this),t),e.r=Dt.r,e.g=Dt.g,e.b=Dt.b,e}getStyle(e=rn){Ze.workingToColorSpace(Dt.copy(this),e);const t=Dt.r,n=Dt.g,r=Dt.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Nn),this.setHSL(Nn.h+e,Nn.s+t,Nn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Nn),e.getHSL(vr);const n=is(Nn.h,vr.h,t),r=is(Nn.s,vr.s,t),s=is(Nn.l,vr.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Dt=new nt;nt.NAMES=Va;let ic=0;class Kr extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ic++}),this.uuid=Rn(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Wa extends Kr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const yt=new z,_r=new Re;let rc=0;class pt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rc++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_r.fromBufferAttribute(this,t),_r.applyMatrix3(e),this.setXY(t,_r.x,_r.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=et(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=yn(t,this.array)),t}setX(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=yn(t,this.array)),t}setY(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=yn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=yn(t,this.array)),t}setW(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),n=et(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),n=et(n,this.array),r=et(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),n=et(n,this.array),r=et(r,this.array),s=et(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}}class Xa extends pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class qa extends pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Kt extends pt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let sc=0;const tn=new gt,Ss=new jt,Mi=new z,Xt=new Vn,Vi=new Vn,Tt=new z;class Lt extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sc++}),this.uuid=Rn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ka(e)?qa:Xa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new He().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return tn.makeRotationFromQuaternion(e),this.applyMatrix4(tn),this}rotateX(e){return tn.makeRotationX(e),this.applyMatrix4(tn),this}rotateY(e){return tn.makeRotationY(e),this.applyMatrix4(tn),this}rotateZ(e){return tn.makeRotationZ(e),this.applyMatrix4(tn),this}translate(e,t,n){return tn.makeTranslation(e,t,n),this.applyMatrix4(tn),this}scale(e,t,n){return tn.makeScale(e,t,n),this.applyMatrix4(tn),this}lookAt(e){return Ss.lookAt(e),Ss.updateMatrix(),this.applyMatrix4(Ss.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mi).negate(),this.translate(Mi.x,Mi.y,Mi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];Xt.setFromBufferAttribute(s),this.morphTargetsRelative?(Tt.addVectors(this.boundingBox.min,Xt.min),this.boundingBox.expandByPoint(Tt),Tt.addVectors(this.boundingBox.max,Xt.max),this.boundingBox.expandByPoint(Tt)):(this.boundingBox.expandByPoint(Xt.min),this.boundingBox.expandByPoint(Xt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const n=this.boundingSphere.center;if(Xt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Vi.setFromBufferAttribute(a),this.morphTargetsRelative?(Tt.addVectors(Xt.min,Vi.min),Xt.expandByPoint(Tt),Tt.addVectors(Xt.max,Vi.max),Xt.expandByPoint(Tt)):(Xt.expandByPoint(Vi.min),Xt.expandByPoint(Vi.max))}Xt.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Tt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Tt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)Tt.fromBufferAttribute(a,l),c&&(Mi.fromBufferAttribute(e,l),Tt.add(Mi)),r=Math.max(r,n.distanceToSquared(Tt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new z,c[E]=new z;const l=new z,f=new z,h=new z,u=new Re,p=new Re,g=new Re,x=new z,d=new z;function m(E,y,S){l.fromBufferAttribute(n,E),f.fromBufferAttribute(n,y),h.fromBufferAttribute(n,S),u.fromBufferAttribute(s,E),p.fromBufferAttribute(s,y),g.fromBufferAttribute(s,S),f.sub(l),h.sub(l),p.sub(u),g.sub(u);const P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(x.copy(f).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(P),d.copy(h).multiplyScalar(p.x).addScaledVector(f,-g.x).multiplyScalar(P),a[E].add(x),a[y].add(x),a[S].add(x),c[E].add(d),c[y].add(d),c[S].add(d))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let E=0,y=M.length;E<y;++E){const S=M[E],P=S.start,L=S.count;for(let I=P,F=P+L;I<F;I+=3)m(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const v=new z,_=new z,T=new z,A=new z;function b(E){T.fromBufferAttribute(r,E),A.copy(T);const y=a[E];v.copy(y),v.sub(T.multiplyScalar(T.dot(y))).normalize(),_.crossVectors(A,y);const P=_.dot(c[E])<0?-1:1;o.setXYZW(E,v.x,v.y,v.z,P)}for(let E=0,y=M.length;E<y;++E){const S=M[E],P=S.start,L=S.count;for(let I=P,F=P+L;I<F;I+=3)b(e.getX(I+0)),b(e.getX(I+1)),b(e.getX(I+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const r=new z,s=new z,o=new z,a=new z,c=new z,l=new z,f=new z,h=new z;if(e)for(let u=0,p=e.count;u<p;u+=3){const g=e.getX(u+0),x=e.getX(u+1),d=e.getX(u+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,d),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,d),a.add(f),c.add(f),l.add(f),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(d,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tt.fromBufferAttribute(e,t),Tt.normalize(),e.setXYZ(t,Tt.x,Tt.y,Tt.z)}toNonIndexed(){function e(a,c){const l=a.array,f=a.itemSize,h=a.normalized,u=new l.constructor(c.length*f);let p=0,g=0;for(let x=0,d=c.length;x<d;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*f;for(let m=0;m<f;m++)u[g++]=l[p++]}return new pt(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Lt,n=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,n);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let f=0,h=l.length;f<h;f++){const u=l[f],p=e(u,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let h=0,u=l.length;h<u;h++){const p=l[h];f.push(p.toJSON(e.data))}f.length>0&&(r[c]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const l in r){const f=r[l];this.setAttribute(l,f.clone(t))}const s=e.morphAttributes;for(const l in s){const f=[],h=s[l];for(let u=0,p=h.length;u<p;u++)f.push(h[u].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,f=o.length;l<f;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const zo=new gt,Zn=new Kl,xr=new Ni,ko=new z,yr=new z,Mr=new z,Sr=new z,Es=new z,Er=new z,Go=new z,wr=new z;class _t extends jt{constructor(e=new Lt,t=new Wa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Er.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const f=a[c],h=s[c];f!==0&&(Es.fromBufferAttribute(h,e),o?Er.addScaledVector(Es,f):Er.addScaledVector(Es.sub(t),f))}t.add(Er)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xr.copy(n.boundingSphere),xr.applyMatrix4(s),Zn.copy(e.ray).recast(e.near),!(xr.containsPoint(Zn.origin)===!1&&(Zn.intersectSphere(xr,ko)===null||Zn.origin.distanceToSquared(ko)>(e.far-e.near)**2))&&(zo.copy(s).invert(),Zn.copy(e.ray).applyMatrix4(zo),!(n.boundingBox!==null&&Zn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zn)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,f=s.attributes.uv1,h=s.attributes.normal,u=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){const d=u[g],m=o[d.materialIndex],M=Math.max(d.start,p.start),v=Math.min(a.count,Math.min(d.start+d.count,p.start+p.count));for(let _=M,T=v;_<T;_+=3){const A=a.getX(_),b=a.getX(_+1),E=a.getX(_+2);r=Tr(this,m,e,n,l,f,h,A,b,E),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let d=g,m=x;d<m;d+=3){const M=a.getX(d),v=a.getX(d+1),_=a.getX(d+2);r=Tr(this,o,e,n,l,f,h,M,v,_),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){const d=u[g],m=o[d.materialIndex],M=Math.max(d.start,p.start),v=Math.min(c.count,Math.min(d.start+d.count,p.start+p.count));for(let _=M,T=v;_<T;_+=3){const A=_,b=_+1,E=_+2;r=Tr(this,m,e,n,l,f,h,A,b,E),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=d.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let d=g,m=x;d<m;d+=3){const M=d,v=d+1,_=d+2;r=Tr(this,o,e,n,l,f,h,M,v,_),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}}function oc(i,e,t,n,r,s,o,a){let c;if(e.side===1?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===0,a),c===null)return null;wr.copy(a),wr.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(wr);return l<t.near||l>t.far?null:{distance:l,point:wr.clone(),object:i}}function Tr(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,yr),i.getVertexPosition(c,Mr),i.getVertexPosition(l,Sr);const f=oc(i,e,t,n,yr,Mr,Sr,Go);if(f){const h=new z;dn.getBarycoord(Go,yr,Mr,Sr,h),r&&(f.uv=dn.getInterpolatedAttribute(r,a,c,l,h,new Re)),s&&(f.uv1=dn.getInterpolatedAttribute(s,a,c,l,h,new Re)),o&&(f.normal=dn.getInterpolatedAttribute(o,a,c,l,h,new z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new z,materialIndex:0};dn.getNormal(yr,Mr,Sr,u.normal),f.face=u,f.barycoord=h}return f}class Oi extends Lt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],f=[],h=[];let u=0,p=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(h,2));function g(x,d,m,M,v,_,T,A,b,E,y){const S=_/b,P=T/E,L=_/2,I=T/2,F=A/2,B=b+1,U=E+1;let k=0,N=0;const q=new z;for(let $=0;$<U;$++){const oe=$*P-I;for(let fe=0;fe<B;fe++){const Ce=fe*S-L;q[x]=Ce*M,q[d]=oe*v,q[m]=F,l.push(q.x,q.y,q.z),q[x]=0,q[d]=0,q[m]=A>0?1:-1,f.push(q.x,q.y,q.z),h.push(fe/b),h.push(1-$/E),k+=1}}for(let $=0;$<E;$++)for(let oe=0;oe<b;oe++){const fe=u+oe+B*$,Ce=u+oe+B*($+1),me=u+(oe+1)+B*($+1),de=u+(oe+1)+B*$;c.push(fe,Ce,de),c.push(Ce,me,de),N+=6}a.addGroup(p,N,y),p+=N,u+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ii(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Ft(i){const e={};for(let t=0;t<i.length;t++){const n=Ii(i[t]);for(const r in n)e[r]=n[r]}return e}function ac(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ya(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}const lc={clone:Ii,merge:Ft};var cc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Jt extends Kr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cc,this.fragmentShader=hc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ii(e.uniforms),this.uniformsGroups=ac(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Za extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const On=new z,Ho=new Re,Vo=new Re;class kt extends Za{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ws*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ns*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ws*2*Math.atan(Math.tan(ns*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){On.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(On.x,On.y).multiplyScalar(-e/On.z),On.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(On.x,On.y).multiplyScalar(-e/On.z)}getViewSize(e,t){return this.getViewBounds(e,Ho,Vo),t.subVectors(Vo,Ho)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ns*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Si=-90,Ei=1;class uc extends jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new kt(Si,Ei,e,t);r.layers=this.layers,this.add(r);const s=new kt(Si,Ei,e,t);s.layers=this.layers,this.add(s);const o=new kt(Si,Ei,e,t);o.layers=this.layers,this.add(o);const a=new kt(Si,Ei,e,t);a.layers=this.layers,this.add(a);const c=new kt(Si,Ei,e,t);c.layers=this.layers,this.add(c);const l=new kt(Si,Ei,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(const l of t)this.remove(l);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,f]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,f),e.setRenderTarget(h,u,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ja extends Rt{constructor(e=[],t=301,n,r,s,o,a,c,l,f){super(e,t,n,r,s,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class fc extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ja(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Oi(5,5,5),s=new Jt({name:"CubemapFromEquirect",uniforms:Ii(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;const o=new _t(r,s),a=t.minFilter;return t.minFilter===1008&&(t.minFilter=1006),new uc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}class pn extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const dc={type:"move"};class ws{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const x of e.hand.values()){const d=t.getJointPose(x,n),m=this._getHandJoint(l,x);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}const f=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=f.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&u>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dc)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class ro extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class pc{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Rn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ut=new z;class Wr{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=et(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=yn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=yn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=yn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=yn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=et(t,this.array),n=et(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=et(t,this.array),n=et(n,this.array),r=et(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=et(t,this.array),n=et(n,this.array),r=et(r,this.array),s=et(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Wr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ka extends Rt{constructor(e=null,t=1,n=1,r,s,o,a,c,l=1003,f=1003,h,u){super(null,o,a,c,l,f,r,s,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hn extends pt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ts=new z,mc=new z,gc=new He;class zn{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Ts.subVectors(n,t).cross(mc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ts),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||gc.getNormalMatrix(e),r=this.coplanarPoint(Ts).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const jn=new Ni,vc=new Re(.5,.5),br=new z;class $r{constructor(e=new zn,t=new zn,n=new zn,r=new zn,s=new zn,o=new zn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],f=s[4],h=s[5],u=s[6],p=s[7],g=s[8],x=s[9],d=s[10],m=s[11],M=s[12],v=s[13],_=s[14],T=s[15];if(r[0].setComponents(l-o,p-f,m-g,T-M).normalize(),r[1].setComponents(l+o,p+f,m+g,T+M).normalize(),r[2].setComponents(l+a,p+h,m+x,T+v).normalize(),r[3].setComponents(l-a,p-h,m-x,T-v).normalize(),n)r[4].setComponents(c,u,d,_).normalize(),r[5].setComponents(l-c,p-u,m-d,T-_).normalize();else if(r[4].setComponents(l-c,p-u,m-d,T-_).normalize(),t===2e3)r[5].setComponents(l+c,p+u,m+d,T+_).normalize();else if(t===2001)r[5].setComponents(c,u,d,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),jn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),jn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(jn)}intersectsSprite(e){jn.center.set(0,0,0);const t=vc.distanceTo(e.center);return jn.radius=.7071067811865476+t,jn.applyMatrix4(e.matrixWorld),this.intersectsSphere(jn)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(br.x=r.normal.x>0?e.max.x:e.min.x,br.y=r.normal.y>0?e.max.y:e.min.y,br.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(br)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class _c extends Rt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=1003,this.minFilter=1003,this.generateMipmaps=!1,this.needsUpdate=!0}}class xc extends Rt{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class so extends Rt{constructor(e,t,n=1014,r,s,o,a=1003,c=1003,l,f=1026,h=1){if(f!==1026&&f!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:h};super(u,r,s,o,a,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new io(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class $a extends Rt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Mn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);const f=n[r],u=n[r+1]-f,p=(o-f)/u;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new Re:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new z,r=[],s=[],o=[],a=new z,c=new gt;for(let p=0;p<=e;p++){const g=p/e;r[p]=this.getTangentAt(g,new z)}s[0]=new z,o[0]=new z;let l=Number.MAX_VALUE;const f=Math.abs(r[0].x),h=Math.abs(r[0].y),u=Math.abs(r[0].z);f<=l&&(l=f,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(We(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(We(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],p*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class oo extends Mn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Re){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*f-p*h+this.aX,l=u*h+p*f+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class yc extends oo{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ao(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,f,h){let u=(o-s)/l-(a-s)/(l+f)+(a-o)/f,p=(a-o)/f-(c-o)/(f+h)+(c-a)/h;u*=f,p*=f,r(o,a,u,p)},calc:function(s){const o=s*s,a=o*s;return i+e*s+t*o+n*a}}}const Ar=new z,bs=new ao,As=new ao,Rs=new ao;class Mc extends Mn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new z){const n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,f;this.closed||a>0?l=r[(a-1)%s]:(Ar.subVectors(r[0],r[1]).add(r[0]),l=Ar);const h=r[a%s],u=r[(a+1)%s];if(this.closed||a+2<s?f=r[(a+2)%s]:(Ar.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=Ar),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),p),x=Math.pow(h.distanceToSquared(u),p),d=Math.pow(u.distanceToSquared(f),p);x<1e-4&&(x=1),g<1e-4&&(g=x),d<1e-4&&(d=x),bs.initNonuniformCatmullRom(l.x,h.x,u.x,f.x,g,x,d),As.initNonuniformCatmullRom(l.y,h.y,u.y,f.y,g,x,d),Rs.initNonuniformCatmullRom(l.z,h.z,u.z,f.z,g,x,d)}else this.curveType==="catmullrom"&&(bs.initCatmullRom(l.x,h.x,u.x,f.x,this.tension),As.initCatmullRom(l.y,h.y,u.y,f.y,this.tension),Rs.initCatmullRom(l.z,h.z,u.z,f.z,this.tension));return n.set(bs.calc(c),As.calc(c),Rs.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new z().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Wo(i,e,t,n,r){const s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function Sc(i,e){const t=1-i;return t*t*e}function Ec(i,e){return 2*(1-i)*i*e}function wc(i,e){return i*i*e}function ji(i,e,t,n){return Sc(i,e)+Ec(i,t)+wc(i,n)}function Tc(i,e){const t=1-i;return t*t*t*e}function bc(i,e){const t=1-i;return 3*t*t*i*e}function Ac(i,e){return 3*(1-i)*i*i*e}function Rc(i,e){return i*i*i*e}function Ki(i,e,t,n,r){return Tc(i,e)+bc(i,t)+Ac(i,n)+Rc(i,r)}class Ja extends Mn{constructor(e=new Re,t=new Re,n=new Re,r=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Re){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ki(e,r.x,s.x,o.x,a.x),Ki(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Cc extends Mn{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ki(e,r.x,s.x,o.x,a.x),Ki(e,r.y,s.y,o.y,a.y),Ki(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Qa extends Mn{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pc extends Mn{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class el extends Mn{constructor(e=new Re,t=new Re,n=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Re){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(ji(e,r.x,s.x,o.x),ji(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Dc extends Mn{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(ji(e,r.x,s.x,o.x),ji(e,r.y,s.y,o.y),ji(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tl extends Mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){const n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],f=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(Wo(a,c.x,l.x,f.x,h.x),Wo(a,c.y,l.y,f.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new Re().fromArray(r))}return this}}var Xo=Object.freeze({__proto__:null,ArcCurve:yc,CatmullRomCurve3:Mc,CubicBezierCurve:Ja,CubicBezierCurve3:Cc,EllipseCurve:oo,LineCurve:Qa,LineCurve3:Pc,QuadraticBezierCurve:el,QuadraticBezierCurve3:Dc,SplineCurve:tl});class Lc extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xo[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const f=c[l];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new Xo[r.type]().fromJSON(r))}return this}}class qo extends Lc{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Qa(this.currentPoint.clone(),new Re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new el(this.currentPoint.clone(),new Re(e,t),new Re(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){const a=new Ja(this.currentPoint.clone(),new Re(e,t),new Re(n,r),new Re(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new tl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,c){const l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+l,t+f,n,r,s,o,a,c),this}absellipse(e,t,n,r,s,o,a,c){const l=new oo(e,t,n,r,s,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class nl extends qo{constructor(e){super(e),this.uuid=Rn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new qo().fromJSON(r))}return this}}function Ic(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=il(i,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=Bc(i,e,s,t)),i.length>80*t){a=1/0,c=1/0;let f=-1/0,h=-1/0;for(let u=t;u<r;u+=t){const p=i[u],g=i[u+1];p<a&&(a=p),g<c&&(c=g),p>f&&(f=p),g>h&&(h=g)}l=Math.max(f-a,h-c),l=l!==0?32767/l:0}return nr(s,o,t,a,c,l,0),o}function il(i,e,t,n,r){let s;if(r===jc(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Yo(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Yo(o/n|0,i[o],i[o+1],s);return s&&Ui(s,s.next)&&(rr(s),s=s.next),s}function li(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ui(t,t.next)||mt(t.prev,t,t.next)===0)){if(rr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function nr(i,e,t,n,r,s,o){if(!i)return;!o&&s&&Vc(i,n,r,s);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(s?Fc(i,n,r,s):Uc(i)){e.push(c.i,i.i,l.i),rr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Nc(li(i),e),nr(i,e,t,n,r,s,2)):o===2&&Oc(i,e,t,n,r,s):nr(li(i),e,t,n,r,s,1);break}}}function Uc(i){const e=i.prev,t=i,n=i.next;if(mt(e,t,n)>=0)return!1;const r=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,f=Math.min(r,s,o),h=Math.min(a,c,l),u=Math.max(r,s,o),p=Math.max(a,c,l);let g=n.next;for(;g!==e;){if(g.x>=f&&g.x<=u&&g.y>=h&&g.y<=p&&qi(r,a,s,c,o,l,g.x,g.y)&&mt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Fc(i,e,t,n){const r=i.prev,s=i,o=i.next;if(mt(r,s,o)>=0)return!1;const a=r.x,c=s.x,l=o.x,f=r.y,h=s.y,u=o.y,p=Math.min(a,c,l),g=Math.min(f,h,u),x=Math.max(a,c,l),d=Math.max(f,h,u),m=Xs(p,g,e,t,n),M=Xs(x,d,e,t,n);let v=i.prevZ,_=i.nextZ;for(;v&&v.z>=m&&_&&_.z<=M;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=d&&v!==r&&v!==o&&qi(a,f,c,h,l,u,v.x,v.y)&&mt(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=p&&_.x<=x&&_.y>=g&&_.y<=d&&_!==r&&_!==o&&qi(a,f,c,h,l,u,_.x,_.y)&&mt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=m;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=d&&v!==r&&v!==o&&qi(a,f,c,h,l,u,v.x,v.y)&&mt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=M;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=d&&_!==r&&_!==o&&qi(a,f,c,h,l,u,_.x,_.y)&&mt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Nc(i,e){let t=i;do{const n=t.prev,r=t.next.next;!Ui(n,r)&&sl(n,t,t.next,r)&&ir(n,r)&&ir(r,n)&&(e.push(n.i,t.i,r.i),rr(t),rr(t.next),t=i=r),t=t.next}while(t!==i);return li(t)}function Oc(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&qc(o,a)){let c=ol(o,a);o=li(o,o.next),c=li(c,c.next),nr(o,e,t,n,r,s,0),nr(c,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Bc(i,e,t,n){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*n,c=s<o-1?e[s+1]*n:i.length,l=il(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(Xc(l))}r.sort(zc);for(let s=0;s<r.length;s++)t=kc(r[s],t);return t}function zc(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function kc(i,e){const t=Gc(i,e);if(!t)return e;const n=ol(t,i);return li(n,n.next),li(t,t.next)}function Gc(i,e){let t=e;const n=i.x,r=i.y;let s=-1/0,o;if(Ui(i,t))return t;do{if(Ui(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let f=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&rl(r<l?n:s,r,c,l,r<l?s:n,r,t.x,t.y)){const h=Math.abs(r-t.y)/(n-t.x);ir(t,i)&&(h<f||h===f&&(t.x>o.x||t.x===o.x&&Hc(o,t)))&&(o=t,f=h)}t=t.next}while(t!==a);return o}function Hc(i,e){return mt(i.prev,i,e.prev)<0&&mt(e.next,i,i.next)<0}function Vc(i,e,t,n){let r=i;do r.z===0&&(r.z=Xs(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Wc(r)}function Wc(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function Xs(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Xc(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function rl(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function qi(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&rl(i,e,t,n,r,s,o,a)}function qc(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Yc(i,e)&&(ir(i,e)&&ir(e,i)&&Zc(i,e)&&(mt(i.prev,i,e.prev)||mt(i,e.prev,e))||Ui(i,e)&&mt(i.prev,i,i.next)>0&&mt(e.prev,e,e.next)>0)}function mt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ui(i,e){return i.x===e.x&&i.y===e.y}function sl(i,e,t,n){const r=Cr(mt(i,e,t)),s=Cr(mt(i,e,n)),o=Cr(mt(t,n,i)),a=Cr(mt(t,n,e));return!!(r!==s&&o!==a||r===0&&Rr(i,t,e)||s===0&&Rr(i,n,e)||o===0&&Rr(t,i,n)||a===0&&Rr(t,e,n))}function Rr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Cr(i){return i>0?1:i<0?-1:0}function Yc(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&sl(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ir(i,e){return mt(i.prev,i,i.next)<0?mt(i,e,i.next)>=0&&mt(i,i.prev,e)>=0:mt(i,e,i.prev)<0||mt(i,i.next,e)<0}function Zc(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ol(i,e){const t=qs(i.i,i.x,i.y),n=qs(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Yo(i,e,t,n){const r=qs(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function rr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function qs(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jc(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class Kc{static triangulate(e,t,n=2){return Ic(e,t,n)}}class $i{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return $i.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];Zo(e),jo(n,e);let o=e.length;t.forEach(Zo);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,jo(n,t[c]);const a=Kc.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function Zo(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function jo(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class ci extends Lt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,f=c+1,h=e/a,u=t/c,p=[],g=[],x=[],d=[];for(let m=0;m<f;m++){const M=m*u-o;for(let v=0;v<l;v++){const _=v*h-s;g.push(_,-M,0),x.push(0,0,1),d.push(v/a),d.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<a;M++){const v=M+l*m,_=M+l*(m+1),T=M+1+l*(m+1),A=M+1+l*m;p.push(v,_,A),p.push(_,T,A)}this.setIndex(p),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.width,e.height,e.widthSegments,e.heightSegments)}}class lo extends Lt{constructor(e=new nl([new Re(0,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],r=[],s=[],o=[];let a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let f=0;f<e.length;f++)l(e[f]),this.addGroup(a,c,f),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(s,3)),this.setAttribute("uv",new Kt(o,2));function l(f){const h=r.length/3,u=f.extractPoints(t);let p=u.shape;const g=u.holes;$i.isClockWise(p)===!1&&(p=p.reverse());for(let d=0,m=g.length;d<m;d++){const M=g[d];$i.isClockWise(M)===!0&&(g[d]=M.reverse())}const x=$i.triangulateShape(p,g);for(let d=0,m=g.length;d<m;d++){const M=g[d];p=p.concat(M)}for(let d=0,m=p.length;d<m;d++){const M=p[d];r.push(M.x,M.y,0),s.push(0,0,1),o.push(M.x,M.y)}for(let d=0,m=x.length;d<m;d++){const M=x[d],v=M[0]+h,_=M[1]+h,T=M[2]+h;n.push(v,_,T),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return $c(t,e)}static fromJSON(e,t){const n=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];n.push(o)}return new lo(n,e.curveSegments)}}function $c(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}class Jc extends Kr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Qc extends Kr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class co extends Za{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ho extends Lt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class e1 extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class ot{constructor(e){this.value=e}clone(){return new ot(this.value.clone===void 0?this.value:this.value.clone())}}class Ko extends pc{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}function $o(i,e,t,n){const r=t1(n);switch(t){case 1021:return i*e;case 1028:return i*e/r.components*r.byteLength;case 1029:return i*e/r.components*r.byteLength;case 1030:return i*e*2/r.components*r.byteLength;case 1031:return i*e*2/r.components*r.byteLength;case 1022:return i*e*3/r.components*r.byteLength;case 1023:return i*e*4/r.components*r.byteLength;case 1033:return i*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 37496:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function t1(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function al(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function n1(i){const e=new WeakMap;function t(a,c){const l=a.array,f=a.usage,h=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,f),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const f=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,f);else{h.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<h.length;p++){const g=h[u],x=h[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,h[u]=x)}h.length=u+1;for(let p=0,g=h.length;p<g;p++){const x=h[p];i.bufferSubData(l,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var i1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,r1=`#ifdef USE_ALPHAHASH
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
#endif`,s1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,o1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c1=`#ifdef USE_AOMAP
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
#endif`,h1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u1=`#ifdef USE_BATCHING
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
#endif`,f1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,d1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,g1=`#ifdef USE_IRIDESCENCE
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
#endif`,v1=`#ifdef USE_BUMPMAP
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
#endif`,_1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,x1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,M1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,S1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,E1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,w1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,T1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,b1=`#define PI 3.141592653589793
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
} // validated`,A1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,R1=`vec3 transformedNormal = objectNormal;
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
#endif`,C1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,P1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,L1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,I1="gl_FragColor = linearToOutputTexel( gl_FragColor );",U1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,F1=`#ifdef USE_ENVMAP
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
#endif`,N1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,O1=`#ifdef USE_ENVMAP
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
#endif`,B1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,z1=`#ifdef USE_ENVMAP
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
#endif`,k1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,G1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,H1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W1=`#ifdef USE_GRADIENTMAP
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
}`,X1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,q1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Z1=`uniform bool receiveShadow;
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
#endif`,j1=`#ifdef USE_ENVMAP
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
#endif`,K1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,J1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,eh=`PhysicalMaterial material;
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
#endif`,th=`struct PhysicalMaterial {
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
}`,nh=`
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
#endif`,ih=`#if defined( RE_IndirectDiffuse )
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
#endif`,rh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,oh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ah=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ch=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fh=`#if defined( USE_POINTS_UV )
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
#endif`,dh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ph=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_h=`#ifdef USE_MORPHTARGETS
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
#endif`,xh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Eh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Th=`#ifdef USE_NORMALMAP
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
#endif`,bh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ah=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ch=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ph=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ih=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Uh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Oh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gh=`float getShadowMask() {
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
}`,Hh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vh=`#ifdef USE_SKINNING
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
#endif`,Wh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xh=`#ifdef USE_SKINNING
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
#endif`,qh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kh=`#ifdef USE_TRANSMISSION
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
#endif`,$h=`#ifdef USE_TRANSMISSION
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
#endif`,Jh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const nu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iu=`uniform sampler2D t2D;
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
}`,ru=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,su=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ou=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,au=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lu=`#include <common>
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
}`,cu=`#if DEPTH_PACKING == 3200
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
}`,hu=`#define DISTANCE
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
}`,uu=`#define DISTANCE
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
}`,fu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,du=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pu=`uniform float scale;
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
}`,mu=`uniform vec3 diffuse;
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
}`,gu=`#include <common>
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
}`,vu=`uniform vec3 diffuse;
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
}`,_u=`#define LAMBERT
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
}`,xu=`#define LAMBERT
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
}`,yu=`#define MATCAP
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
}`,Mu=`#define MATCAP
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
}`,Su=`#define NORMAL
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
}`,Eu=`#define NORMAL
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
}`,wu=`#define PHONG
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
}`,Tu=`#define PHONG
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
}`,bu=`#define STANDARD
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
}`,Au=`#define STANDARD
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
}`,Ru=`#define TOON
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
}`,Cu=`#define TOON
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
}`,Pu=`uniform float size;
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
}`,Du=`uniform vec3 diffuse;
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
}`,Lu=`#include <common>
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
}`,Iu=`uniform vec3 color;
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
}`,Uu=`uniform float rotation;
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
}`,Fu=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:i1,alphahash_pars_fragment:r1,alphamap_fragment:s1,alphamap_pars_fragment:o1,alphatest_fragment:a1,alphatest_pars_fragment:l1,aomap_fragment:c1,aomap_pars_fragment:h1,batching_pars_vertex:u1,batching_vertex:f1,begin_vertex:d1,beginnormal_vertex:p1,bsdfs:m1,iridescence_fragment:g1,bumpmap_pars_fragment:v1,clipping_planes_fragment:_1,clipping_planes_pars_fragment:x1,clipping_planes_pars_vertex:y1,clipping_planes_vertex:M1,color_fragment:S1,color_pars_fragment:E1,color_pars_vertex:w1,color_vertex:T1,common:b1,cube_uv_reflection_fragment:A1,defaultnormal_vertex:R1,displacementmap_pars_vertex:C1,displacementmap_vertex:P1,emissivemap_fragment:D1,emissivemap_pars_fragment:L1,colorspace_fragment:I1,colorspace_pars_fragment:U1,envmap_fragment:F1,envmap_common_pars_fragment:N1,envmap_pars_fragment:O1,envmap_pars_vertex:B1,envmap_physical_pars_fragment:j1,envmap_vertex:z1,fog_vertex:k1,fog_pars_vertex:G1,fog_fragment:H1,fog_pars_fragment:V1,gradientmap_pars_fragment:W1,lightmap_pars_fragment:X1,lights_lambert_fragment:q1,lights_lambert_pars_fragment:Y1,lights_pars_begin:Z1,lights_toon_fragment:K1,lights_toon_pars_fragment:$1,lights_phong_fragment:J1,lights_phong_pars_fragment:Q1,lights_physical_fragment:eh,lights_physical_pars_fragment:th,lights_fragment_begin:nh,lights_fragment_maps:ih,lights_fragment_end:rh,logdepthbuf_fragment:sh,logdepthbuf_pars_fragment:oh,logdepthbuf_pars_vertex:ah,logdepthbuf_vertex:lh,map_fragment:ch,map_pars_fragment:hh,map_particle_fragment:uh,map_particle_pars_fragment:fh,metalnessmap_fragment:dh,metalnessmap_pars_fragment:ph,morphinstance_vertex:mh,morphcolor_vertex:gh,morphnormal_vertex:vh,morphtarget_pars_vertex:_h,morphtarget_vertex:xh,normal_fragment_begin:yh,normal_fragment_maps:Mh,normal_pars_fragment:Sh,normal_pars_vertex:Eh,normal_vertex:wh,normalmap_pars_fragment:Th,clearcoat_normal_fragment_begin:bh,clearcoat_normal_fragment_maps:Ah,clearcoat_pars_fragment:Rh,iridescence_pars_fragment:Ch,opaque_fragment:Ph,packing:Dh,premultiplied_alpha_fragment:Lh,project_vertex:Ih,dithering_fragment:Uh,dithering_pars_fragment:Fh,roughnessmap_fragment:Nh,roughnessmap_pars_fragment:Oh,shadowmap_pars_fragment:Bh,shadowmap_pars_vertex:zh,shadowmap_vertex:kh,shadowmask_pars_fragment:Gh,skinbase_vertex:Hh,skinning_pars_vertex:Vh,skinning_vertex:Wh,skinnormal_vertex:Xh,specularmap_fragment:qh,specularmap_pars_fragment:Yh,tonemapping_fragment:Zh,tonemapping_pars_fragment:jh,transmission_fragment:Kh,transmission_pars_fragment:$h,uv_pars_fragment:Jh,uv_pars_vertex:Qh,uv_vertex:eu,worldpos_vertex:tu,background_vert:nu,background_frag:iu,backgroundCube_vert:ru,backgroundCube_frag:su,cube_vert:ou,cube_frag:au,depth_vert:lu,depth_frag:cu,distanceRGBA_vert:hu,distanceRGBA_frag:uu,equirect_vert:fu,equirect_frag:du,linedashed_vert:pu,linedashed_frag:mu,meshbasic_vert:gu,meshbasic_frag:vu,meshlambert_vert:_u,meshlambert_frag:xu,meshmatcap_vert:yu,meshmatcap_frag:Mu,meshnormal_vert:Su,meshnormal_frag:Eu,meshphong_vert:wu,meshphong_frag:Tu,meshphysical_vert:bu,meshphysical_frag:Au,meshtoon_vert:Ru,meshtoon_frag:Cu,points_vert:Pu,points_frag:Du,shadow_vert:Lu,shadow_frag:Iu,sprite_vert:Uu,sprite_frag:Fu},le={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},xn={basic:{uniforms:Ft([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Ft([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new nt(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Ft([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Ft([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Ft([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new nt(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Ft([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Ft([le.points,le.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Ft([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Ft([le.common,le.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Ft([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Ft([le.sprite,le.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:Ft([le.common,le.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:Ft([le.lights,le.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};xn.physical={uniforms:Ft([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};const Pr={r:0,b:0,g:0},Kn=new Dn,Nu=new gt;function Ou(i,e,t,n,r,s,o){const a=new nt(0);let c=s===!0?0:1,l,f,h=null,u=0,p=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function x(v){let _=!1;const T=g(v);T===null?m(a,c):T&&T.isColor&&(m(T,1),_=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(v,_){const T=g(_);T&&(T.isCubeTexture||T.mapping===306)?(f===void 0&&(f=new _t(new Oi(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:Ii(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(A,b,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),Kn.copy(_.backgroundRotation),Kn.x*=-1,Kn.y*=-1,Kn.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Kn.y*=-1,Kn.z*=-1),f.material.uniforms.envMap.value=T,f.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Nu.makeRotationFromEuler(Kn)),f.material.toneMapped=Ze.getTransfer(T.colorSpace)!==Qe,(h!==T||u!==T.version||p!==i.toneMapping)&&(f.material.needsUpdate=!0,h=T,u=T.version,p=i.toneMapping),f.layers.enableAll(),v.unshift(f,f.geometry,f.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new _t(new ci(2,2),new Jt({name:"BackgroundMaterial",uniforms:Ii(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(T.colorSpace)!==Qe,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||u!==T.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=T,u=T.version,p=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,_){v.getRGB(Pr,Ya(i)),n.buffers.color.setClear(Pr.r,Pr.g,Pr.b,_,o)}function M(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),c=_,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(a,c)},render:x,addToRenderList:d,dispose:M}}function Bu(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null);let s=r,o=!1;function a(S,P,L,I,F){let B=!1;const U=h(I,L,P);s!==U&&(s=U,l(s.object)),B=p(S,I,L,F),B&&g(S,I,L,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,_(S,P,L,I),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function f(S){return i.deleteVertexArray(S)}function h(S,P,L){const I=L.wireframe===!0;let F=n[S.id];F===void 0&&(F={},n[S.id]=F);let B=F[P.id];B===void 0&&(B={},F[P.id]=B);let U=B[I];return U===void 0&&(U=u(c()),B[I]=U),U}function u(S){const P=[],L=[],I=[];for(let F=0;F<t;F++)P[F]=0,L[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:I,object:S,attributes:{},index:null}}function p(S,P,L,I){const F=s.attributes,B=P.attributes;let U=0;const k=L.getAttributes();for(const N in k)if(k[N].location>=0){const $=F[N];let oe=B[N];if(oe===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(oe=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(oe=S.instanceColor)),$===void 0||$.attribute!==oe||oe&&$.data!==oe.data)return!0;U++}return s.attributesNum!==U||s.index!==I}function g(S,P,L,I){const F={},B=P.attributes;let U=0;const k=L.getAttributes();for(const N in k)if(k[N].location>=0){let $=B[N];$===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&($=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&($=S.instanceColor));const oe={};oe.attribute=$,$&&$.data&&(oe.data=$.data),F[N]=oe,U++}s.attributes=F,s.attributesNum=U,s.index=I}function x(){const S=s.newAttributes;for(let P=0,L=S.length;P<L;P++)S[P]=0}function d(S){m(S,0)}function m(S,P){const L=s.newAttributes,I=s.enabledAttributes,F=s.attributeDivisors;L[S]=1,I[S]===0&&(i.enableVertexAttribArray(S),I[S]=1),F[S]!==P&&(i.vertexAttribDivisor(S,P),F[S]=P)}function M(){const S=s.newAttributes,P=s.enabledAttributes;for(let L=0,I=P.length;L<I;L++)P[L]!==S[L]&&(i.disableVertexAttribArray(L),P[L]=0)}function v(S,P,L,I,F,B,U){U===!0?i.vertexAttribIPointer(S,P,L,F,B):i.vertexAttribPointer(S,P,L,I,F,B)}function _(S,P,L,I){x();const F=I.attributes,B=L.getAttributes(),U=P.defaultAttributeValues;for(const k in B){const N=B[k];if(N.location>=0){let q=F[k];if(q===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(q=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(q=S.instanceColor)),q!==void 0){const $=q.normalized,oe=q.itemSize,fe=e.get(q);if(fe===void 0)continue;const Ce=fe.buffer,me=fe.type,de=fe.bytesPerElement,W=me===i.INT||me===i.UNSIGNED_INT||q.gpuType===1013;if(q.isInterleavedBufferAttribute){const K=q.data,se=K.stride,Me=q.offset;if(K.isInstancedInterleavedBuffer){for(let pe=0;pe<N.locationSize;pe++)m(N.location+pe,K.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let pe=0;pe<N.locationSize;pe++)d(N.location+pe);i.bindBuffer(i.ARRAY_BUFFER,Ce);for(let pe=0;pe<N.locationSize;pe++)v(N.location+pe,oe/N.locationSize,me,$,se*de,(Me+oe/N.locationSize*pe)*de,W)}else{if(q.isInstancedBufferAttribute){for(let K=0;K<N.locationSize;K++)m(N.location+K,q.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let K=0;K<N.locationSize;K++)d(N.location+K);i.bindBuffer(i.ARRAY_BUFFER,Ce);for(let K=0;K<N.locationSize;K++)v(N.location+K,oe/N.locationSize,me,$,oe*de,oe/N.locationSize*K*de,W)}}else if(U!==void 0){const $=U[k];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(N.location,$);break;case 3:i.vertexAttrib3fv(N.location,$);break;case 4:i.vertexAttrib4fv(N.location,$);break;default:i.vertexAttrib1fv(N.location,$)}}}}M()}function T(){E();for(const S in n){const P=n[S];for(const L in P){const I=P[L];for(const F in I)f(I[F].object),delete I[F];delete P[L]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;const P=n[S.id];for(const L in P){const I=P[L];for(const F in I)f(I[F].object),delete I[F];delete P[L]}delete n[S.id]}function b(S){for(const P in n){const L=n[P];if(L[S.id]===void 0)continue;const I=L[S.id];for(const F in I)f(I[F].object),delete I[F];delete L[S.id]}}function E(){y(),o=!0,s!==r&&(s=r,l(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:y,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:d,disableUnusedAttributes:M}}function zu(i,e,t){let n;function r(l){n=l}function s(l,f){i.drawArrays(n,l,f),t.update(f,n,1)}function o(l,f,h){h!==0&&(i.drawArraysInstanced(n,l,f,h),t.update(f,n,h))}function a(l,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,h);let p=0;for(let g=0;g<h;g++)p+=f[g];t.update(p,n,1)}function c(l,f,h,u){if(h===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],f[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,f,0,u,0,h);let g=0;for(let x=0;x<h;x++)g+=f[x]*u[x];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ku(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(b){return!(b!==1023&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const E=b===1016&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==1009&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==1015&&!E)}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const h=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:T,maxSamples:A}}function Gu(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new zn,a=new He,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const p=h.length!==0||u||n!==0||r;return r=u,n=h.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=f(h,u,0)},this.setState=function(h,u,p){const g=h.clippingPlanes,x=h.clipIntersection,d=h.clipShadows,m=i.get(h);if(!r||g===null||g.length===0||s&&!d)s?f(null):l();else{const M=s?0:n,v=M*4;let _=m.clippingState||null;c.value=_,_=f(g,u,v,p);for(let T=0;T!==v;++T)_[T]=t[T];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(h,u,p,g){const x=h!==null?h.length:0;let d=null;if(x!==0){if(d=c.value,g!==!0||d===null){const m=p+x*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(d===null||d.length<m)&&(d=new Float32Array(m));for(let v=0,_=p;v!==x;++v,_+=4)o.copy(h[v]).applyMatrix4(M,a),o.normal.toArray(d,_),d[_+3]=o.constant}c.value=d,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,d}}function Hu(i){let e=new WeakMap;function t(o,a){return a===303?o.mapping=301:a===304&&(o.mapping=302),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===303||a===304)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new fc(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const Ai=4,Jo=[.125,.215,.35,.446,.526,.582],ri=20,Cs=new co,Qo=new nt;let Ps=null,Ds=0,Ls=0,Is=!1;const ti=(1+Math.sqrt(5))/2,wi=1/ti,ea=[new z(-ti,wi,0),new z(ti,wi,0),new z(-wi,0,ti),new z(wi,0,ti),new z(0,ti,-wi),new z(0,ti,wi),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Vu=new z;class ta{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:o=256,position:a=Vu}=s;Ps=this._renderer.getRenderTarget(),Ds=this._renderer.getActiveCubeFace(),Ls=this._renderer.getActiveMipmapLevel(),Is=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ra(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ia(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ps,Ds,Ls),this._renderer.xr.enabled=Is,e.scissorTest=!1,Dr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ps=this._renderer.getRenderTarget(),Ds=this._renderer.getActiveCubeFace(),Ls=this._renderer.getActiveMipmapLevel(),Is=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:ai,depthBuffer:!1},r=na(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=na(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wu(s)),this._blurMaterial=Xu(s,e,t)}return r}_compileMaterial(e){const t=new _t(this._lodPlanes[0],e);this._renderer.compile(t,Cs)}_sceneToCubeUV(e,t,n,r,s){const c=new kt(90,1,t,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(Qo),h.toneMapping=0,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));const x=new Wa({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),d=new _t(new Oi,x);let m=!1;const M=e.background;M?M.isColor&&(x.color.copy(M),e.background=null,m=!0):(x.color.copy(Qo),m=!0);for(let v=0;v<6;v++){const _=v%3;_===0?(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+f[v],s.y,s.z)):_===1?(c.up.set(0,0,l[v]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+f[v],s.z)):(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+f[v]));const T=this._cubeSize;Dr(r,_*T,v>2?T:0,T,T),h.setRenderTarget(r),m&&h.render(d,c),h.render(e,c)}d.geometry.dispose(),d.material.dispose(),h.toneMapping=p,h.autoClear=u,e.background=M}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ra()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ia());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new _t(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;Dr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Cs)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=ea[(r-s-1)%ea.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,h=new _t(this._lodPlanes[r],l),u=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*ri-1),x=s/g,d=isFinite(s)?1+Math.floor(f*x):ri;d>ri&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${ri}`);const m=[];let M=0;for(let b=0;b<ri;++b){const E=b/x,y=Math.exp(-E*E/2);m.push(y),b===0?M+=y:b<d&&(M+=2*y)}for(let b=0;b<m.length;b++)m[b]=m[b]/M;u.envMap.value=e.texture,u.samples.value=d,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-n;const _=this._sizeLods[r],T=3*_*(r>v-Ai?r-v+Ai:0),A=4*(this._cubeSize-_);Dr(t,T,A,3*_,2*_),c.setRenderTarget(t),c.render(h,Cs)}}function Wu(i){const e=[],t=[],n=[];let r=i;const s=i-Ai+1+Jo.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let c=1/a;o>i-Ai?c=Jo[o-i+Ai-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),f=-l,h=1+l,u=[f,f,h,f,h,h,f,f,h,h,f,h],p=6,g=6,x=3,d=2,m=1,M=new Float32Array(x*g*p),v=new Float32Array(d*g*p),_=new Float32Array(m*g*p);for(let A=0;A<p;A++){const b=A%3*2/3-1,E=A>2?0:-1,y=[b,E,0,b+2/3,E,0,b+2/3,E+1,0,b,E,0,b+2/3,E+1,0,b,E+1,0];M.set(y,x*g*A),v.set(u,d*g*A);const S=[A,A,A,A,A,A];_.set(S,m*g*A)}const T=new Lt;T.setAttribute("position",new pt(M,x)),T.setAttribute("uv",new pt(v,d)),T.setAttribute("faceIndex",new pt(_,m)),e.push(T),r>Ai&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function na(i,e,t){const n=new Pn(i,e,t);return n.texture.mapping=306,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Dr(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Xu(i,e,t){const n=new Float32Array(ri),r=new z(0,1,0);return new Jt({name:"SphericalGaussianBlur",defines:{n:ri,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:uo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function ia(){return new Jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function ra(){return new Jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function uo(){return`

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
	`}function qu(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===303||c===304,f=c===301||c===302;if(l||f){let h=e.get(a);const u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new ta(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const p=a.image;return l&&p&&p.height>0||f&&p&&r(p)?(t===null&&(t=new ta(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0;const l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Yu(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&tr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Zu(i,e,t,n){const r={},s=new WeakMap;function o(h){const u=h.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete r[u.id];const p=s.get(u);p&&(e.remove(p),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(h,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,t.memory.geometries++),u}function c(h){const u=h.attributes;for(const p in u)e.update(u[p],i.ARRAY_BUFFER)}function l(h){const u=[],p=h.index,g=h.attributes.position;let x=0;if(p!==null){const M=p.array;x=p.version;for(let v=0,_=M.length;v<_;v+=3){const T=M[v+0],A=M[v+1],b=M[v+2];u.push(T,A,A,b,b,T)}}else if(g!==void 0){const M=g.array;x=g.version;for(let v=0,_=M.length/3-1;v<_;v+=3){const T=v+0,A=v+1,b=v+2;u.push(T,A,A,b,b,T)}}else return;const d=new(ka(u)?qa:Xa)(u,1);d.version=x;const m=s.get(h);m&&e.remove(m),s.set(h,d)}function f(h){const u=s.get(h);if(u){const p=h.index;p!==null&&u.version<p.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:f}}function ju(i,e,t){let n;function r(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function c(u,p){i.drawElements(n,p,s,u*o),t.update(p,n,1)}function l(u,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,u*o,g),t.update(p,n,g))}function f(u,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,u,0,g);let d=0;for(let m=0;m<g;m++)d+=p[m];t.update(d,n,1)}function h(u,p,g,x){if(g===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<u.length;m++)l(u[m]/o,p[m],x[m]);else{d.multiDrawElementsInstancedWEBGL(n,p,0,s,u,0,x,0,g);let m=0;for(let M=0;M<g;M++)m+=p[M]*x[M];t.update(m,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function Ku(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function $u(i,e,t){const n=new WeakMap,r=new at;function s(o,a,c){const l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0;let u=n.get(a);if(u===void 0||u.count!==h){let y=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",y)};u!==void 0&&u.texture.dispose();const p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let v=0;p===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const A=new Float32Array(_*T*4*h),b=new Ga(A,_,T,h);b.type=1015,b.needsUpdate=!0;const E=v*4;for(let S=0;S<h;S++){const P=d[S],L=m[S],I=M[S],F=_*T*4*S;for(let B=0;B<P.count;B++){const U=B*E;p===!0&&(r.fromBufferAttribute(P,B),A[F+U+0]=r.x,A[F+U+1]=r.y,A[F+U+2]=r.z,A[F+U+3]=0),g===!0&&(r.fromBufferAttribute(L,B),A[F+U+4]=r.x,A[F+U+5]=r.y,A[F+U+6]=r.z,A[F+U+7]=0),x===!0&&(r.fromBufferAttribute(I,B),A[F+U+8]=r.x,A[F+U+9]=r.y,A[F+U+10]=r.z,A[F+U+11]=I.itemSize===4?r.w:1)}}u={count:h,texture:b,size:new Re(_,T)},n.set(a,u),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];const g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function Ju(i,e,t,n){let r=new WeakMap;function s(c){const l=n.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;r.get(u)!==l&&(u.update(),r.set(u,l))}return h}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}const ll=new Rt,sa=new so(1,1),cl=new Ga,hl=new Zl,ul=new ja,oa=[],aa=[],la=new Float32Array(16),ca=new Float32Array(9),ha=new Float32Array(4);function Bi(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=oa[r];if(s===void 0&&(s=new Float32Array(r),oa[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Et(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Jr(i,e){let t=aa[e];t===void 0&&(t=new Int32Array(e),aa[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Qu(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function e0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2fv(this.addr,e),wt(t,e)}}function t0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;i.uniform3fv(this.addr,e),wt(t,e)}}function n0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4fv(this.addr,e),wt(t,e)}}function i0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,n))return;ha.set(n),i.uniformMatrix2fv(this.addr,!1,ha),wt(t,n)}}function r0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,n))return;ca.set(n),i.uniformMatrix3fv(this.addr,!1,ca),wt(t,n)}}function s0(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,n))return;la.set(n),i.uniformMatrix4fv(this.addr,!1,la),wt(t,n)}}function o0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function a0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2iv(this.addr,e),wt(t,e)}}function l0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3iv(this.addr,e),wt(t,e)}}function c0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4iv(this.addr,e),wt(t,e)}}function h0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function u0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2uiv(this.addr,e),wt(t,e)}}function f0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3uiv(this.addr,e),wt(t,e)}}function d0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4uiv(this.addr,e),wt(t,e)}}function p0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(sa.compareFunction=515,s=sa):s=ll,t.setTexture2D(e||s,r)}function m0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||hl,r)}function g0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||ul,r)}function v0(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||cl,r)}function _0(i){switch(i){case 5126:return Qu;case 35664:return e0;case 35665:return t0;case 35666:return n0;case 35674:return i0;case 35675:return r0;case 35676:return s0;case 5124:case 35670:return o0;case 35667:case 35671:return a0;case 35668:case 35672:return l0;case 35669:case 35673:return c0;case 5125:return h0;case 36294:return u0;case 36295:return f0;case 36296:return d0;case 35678:case 36198:case 36298:case 36306:case 35682:return p0;case 35679:case 36299:case 36307:return m0;case 35680:case 36300:case 36308:case 36293:return g0;case 36289:case 36303:case 36311:case 36292:return v0}}function x0(i,e){i.uniform1fv(this.addr,e)}function y0(i,e){const t=Bi(e,this.size,2);i.uniform2fv(this.addr,t)}function M0(i,e){const t=Bi(e,this.size,3);i.uniform3fv(this.addr,t)}function S0(i,e){const t=Bi(e,this.size,4);i.uniform4fv(this.addr,t)}function E0(i,e){const t=Bi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function w0(i,e){const t=Bi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function T0(i,e){const t=Bi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function b0(i,e){i.uniform1iv(this.addr,e)}function A0(i,e){i.uniform2iv(this.addr,e)}function R0(i,e){i.uniform3iv(this.addr,e)}function C0(i,e){i.uniform4iv(this.addr,e)}function P0(i,e){i.uniform1uiv(this.addr,e)}function D0(i,e){i.uniform2uiv(this.addr,e)}function L0(i,e){i.uniform3uiv(this.addr,e)}function I0(i,e){i.uniform4uiv(this.addr,e)}function U0(i,e,t){const n=this.cache,r=e.length,s=Jr(t,r);Et(n,s)||(i.uniform1iv(this.addr,s),wt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||ll,s[o])}function F0(i,e,t){const n=this.cache,r=e.length,s=Jr(t,r);Et(n,s)||(i.uniform1iv(this.addr,s),wt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||hl,s[o])}function N0(i,e,t){const n=this.cache,r=e.length,s=Jr(t,r);Et(n,s)||(i.uniform1iv(this.addr,s),wt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||ul,s[o])}function O0(i,e,t){const n=this.cache,r=e.length,s=Jr(t,r);Et(n,s)||(i.uniform1iv(this.addr,s),wt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||cl,s[o])}function B0(i){switch(i){case 5126:return x0;case 35664:return y0;case 35665:return M0;case 35666:return S0;case 35674:return E0;case 35675:return w0;case 35676:return T0;case 5124:case 35670:return b0;case 35667:case 35671:return A0;case 35668:case 35672:return R0;case 35669:case 35673:return C0;case 5125:return P0;case 36294:return D0;case 36295:return L0;case 36296:return I0;case 35678:case 36198:case 36298:case 36306:case 35682:return U0;case 35679:case 36299:case 36307:return F0;case 35680:case 36300:case 36308:case 36293:return N0;case 36289:case 36303:case 36311:case 36292:return O0}}class z0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_0(t.type)}}class k0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=B0(t.type)}}class G0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],n)}}}const Us=/(\w+)(\])?(\[|\.)?/g;function ua(i,e){i.seq.push(e),i.map[e.id]=e}function H0(i,e,t){const n=i.name,r=n.length;for(Us.lastIndex=0;;){const s=Us.exec(n),o=Us.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){ua(t,l===void 0?new z0(a,i,e):new k0(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new G0(a),ua(t,h)),t=h}}}class Or{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);H0(s,o,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function fa(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const V0=37297;let W0=0;function X0(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const da=new He;function q0(i){Ze._getMatrix(da,Ze.workingColorSpace,i);const e=`mat3( ${da.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(i)){case Hr:return[e,"LinearTransferOETF"];case Qe:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function pa(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+X0(i.getShaderSource(e),a)}else return s}function Y0(i,e){const t=q0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Z0(i,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Lr=new z;function j0(){Ze.getLuminanceCoefficients(Lr);const i=Lr.x.toFixed(4),e=Lr.y.toFixed(4),t=Lr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function K0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yi).join(`
`)}function $0(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function J0(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Yi(i){return i!==""}function ma(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ga(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Q0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ys(i){return i.replace(Q0,tf)}const ef=new Map;function tf(i,e){let t=Ve[e];if(t===void 0){const n=ef.get(e);if(n!==void 0)t=Ve[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ys(t)}const nf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function va(i){return i.replace(nf,rf)}function rf(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function _a(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function sf(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===1?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===2?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===3&&(e="SHADOWMAP_TYPE_VSM"),e}function of(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case 301:case 302:e="ENVMAP_TYPE_CUBE";break;case 306:e="ENVMAP_TYPE_CUBE_UV";break}return e}function af(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case 302:e="ENVMAP_MODE_REFRACTION";break}return e}function lf(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case 0:e="ENVMAP_BLENDING_MULTIPLY";break;case 1:e="ENVMAP_BLENDING_MIX";break;case 2:e="ENVMAP_BLENDING_ADD";break}return e}function cf(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function hf(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=sf(t),l=of(t),f=af(t),h=lf(t),u=cf(t),p=K0(t),g=$0(s),x=r.createProgram();let d,m,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Yi).join(`
`),d.length>0&&(d+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Yi).join(`
`),m.length>0&&(m+=`
`)):(d=[_a(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yi).join(`
`),m=[_a(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?Ve.tonemapping_pars_fragment:"",t.toneMapping!==0?Z0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,Y0("linearToOutputTexel",t.outputColorSpace),j0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yi).join(`
`)),o=Ys(o),o=ma(o,t),o=ga(o,t),a=Ys(a),a=ma(a,t),a=ga(a,t),o=va(o),a=va(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,d=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,m=["#define varying in",t.glslVersion===bo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=M+d+o,_=M+m+a,T=fa(r,r.VERTEX_SHADER,v),A=fa(r,r.FRAGMENT_SHADER,_);r.attachShader(x,T),r.attachShader(x,A),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function b(P){if(i.debug.checkShaderErrors){const L=r.getProgramInfoLog(x)||"",I=r.getShaderInfoLog(T)||"",F=r.getShaderInfoLog(A)||"",B=L.trim(),U=I.trim(),k=F.trim();let N=!0,q=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,T,A);else{const $=pa(r,T,"vertex"),oe=pa(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+B+`
`+$+`
`+oe)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(U===""||k==="")&&(q=!1);q&&(P.diagnostics={runnable:N,programLog:B,vertexShader:{log:U,prefix:d},fragmentShader:{log:k,prefix:m}})}r.deleteShader(T),r.deleteShader(A),E=new Or(r,x),y=J0(r,x)}let E;this.getUniforms=function(){return E===void 0&&b(this),E};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(x,V0)),S},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=W0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=A,this}let uf=0;class ff{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new df(e),t.set(e,n)),n}}class df{constructor(e){this.id=uf++,this.code=e,this.usedTimes=0}}function pf(i,e,t,n,r,s,o){const a=new Ha,c=new ff,l=new Set,f=[],h=r.logarithmicDepthBuffer,u=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return l.add(y),y===0?"uv":`uv${y}`}function d(y,S,P,L,I){const F=L.fog,B=I.geometry,U=y.isMeshStandardMaterial?L.environment:null,k=(y.isMeshStandardMaterial?t:e).get(y.envMap||U),N=k&&k.mapping===306?k.image.height:null,q=g[y.type];y.precision!==null&&(p=r.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));const $=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,oe=$!==void 0?$.length:0;let fe=0;B.morphAttributes.position!==void 0&&(fe=1),B.morphAttributes.normal!==void 0&&(fe=2),B.morphAttributes.color!==void 0&&(fe=3);let Ce,me,de,W;if(q){const je=xn[q];Ce=je.vertexShader,me=je.fragmentShader}else Ce=y.vertexShader,me=y.fragmentShader,c.update(y),de=c.getVertexShaderID(y),W=c.getFragmentShaderID(y);const K=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),Me=I.isInstancedMesh===!0,pe=I.isBatchedMesh===!0,Ne=!!y.map,$e=!!y.matcap,D=!!k,Ke=!!y.aoMap,Ue=!!y.lightMap,Le=!!y.bumpMap,xe=!!y.normalMap,rt=!!y.displacementMap,ye=!!y.emissiveMap,ze=!!y.metalnessMap,ut=!!y.roughnessMap,ve=y.anisotropy>0,C=y.clearcoat>0,w=y.dispersion>0,H=y.iridescence>0,j=y.sheen>0,Q=y.transmission>0,Z=ve&&!!y.anisotropyMap,Pe=C&&!!y.clearcoatMap,re=C&&!!y.clearcoatNormalMap,Te=C&&!!y.clearcoatRoughnessMap,be=H&&!!y.iridescenceMap,ne=H&&!!y.iridescenceThicknessMap,ue=j&&!!y.sheenColorMap,Oe=j&&!!y.sheenRoughnessMap,Ae=!!y.specularMap,ce=!!y.specularColorMap,Ge=!!y.specularIntensityMap,O=Q&&!!y.transmissionMap,ie=Q&&!!y.thicknessMap,ae=!!y.gradientMap,_e=!!y.alphaMap,ee=y.alphaTest>0,J=!!y.alphaHash,Ee=!!y.extensions;let ke=0;y.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ke=i.toneMapping);const st={shaderID:q,shaderType:y.type,shaderName:y.name,vertexShader:Ce,fragmentShader:me,defines:y.defines,customVertexShaderID:de,customFragmentShaderID:W,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:pe,batchingColor:pe&&I._colorsTexture!==null,instancing:Me,instancingColor:Me&&I.instanceColor!==null,instancingMorph:Me&&I.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ai,alphaToCoverage:!!y.alphaToCoverage,map:Ne,matcap:$e,envMap:D,envMapMode:D&&k.mapping,envMapCubeUVHeight:N,aoMap:Ke,lightMap:Ue,bumpMap:Le,normalMap:xe,displacementMap:u&&rt,emissiveMap:ye,normalMapObjectSpace:xe&&y.normalMapType===1,normalMapTangentSpace:xe&&y.normalMapType===0,metalnessMap:ze,roughnessMap:ut,anisotropy:ve,anisotropyMap:Z,clearcoat:C,clearcoatMap:Pe,clearcoatNormalMap:re,clearcoatRoughnessMap:Te,dispersion:w,iridescence:H,iridescenceMap:be,iridescenceThicknessMap:ne,sheen:j,sheenColorMap:ue,sheenRoughnessMap:Oe,specularMap:Ae,specularColorMap:ce,specularIntensityMap:Ge,transmission:Q,transmissionMap:O,thicknessMap:ie,gradientMap:ae,opaque:y.transparent===!1&&y.blending===1&&y.alphaToCoverage===!1,alphaMap:_e,alphaTest:ee,alphaHash:J,combine:y.combine,mapUv:Ne&&x(y.map.channel),aoMapUv:Ke&&x(y.aoMap.channel),lightMapUv:Ue&&x(y.lightMap.channel),bumpMapUv:Le&&x(y.bumpMap.channel),normalMapUv:xe&&x(y.normalMap.channel),displacementMapUv:rt&&x(y.displacementMap.channel),emissiveMapUv:ye&&x(y.emissiveMap.channel),metalnessMapUv:ze&&x(y.metalnessMap.channel),roughnessMapUv:ut&&x(y.roughnessMap.channel),anisotropyMapUv:Z&&x(y.anisotropyMap.channel),clearcoatMapUv:Pe&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:re&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&x(y.sheenRoughnessMap.channel),specularMapUv:Ae&&x(y.specularMap.channel),specularColorMapUv:ce&&x(y.specularColorMap.channel),specularIntensityMapUv:Ge&&x(y.specularIntensityMap.channel),transmissionMapUv:O&&x(y.transmissionMap.channel),thicknessMapUv:ie&&x(y.thicknessMap.channel),alphaMapUv:_e&&x(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(xe||ve),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!B.attributes.uv&&(Ne||_e),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:se,skinning:I.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:fe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ke,decodeVideoTexture:Ne&&y.map.isVideoTexture===!0&&Ze.getTransfer(y.map.colorSpace)===Qe,decodeVideoTextureEmissive:ye&&y.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(y.emissiveMap.colorSpace)===Qe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===2,flipSided:y.side===1,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ee&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&y.extensions.multiDraw===!0||pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return st.vertexUv1s=l.has(1),st.vertexUv2s=l.has(2),st.vertexUv3s=l.has(3),l.clear(),st}function m(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const P in y.defines)S.push(P),S.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(M(S,y),v(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function M(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function v(y,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){const S=g[y.type];let P;if(S){const L=xn[S];P=lc.clone(L.uniforms)}else P=y.uniforms;return P}function T(y,S){let P;for(let L=0,I=f.length;L<I;L++){const F=f[L];if(F.cacheKey===S){P=F,++P.usedTimes;break}}return P===void 0&&(P=new hf(i,S,y,s),f.push(P)),P}function A(y){if(--y.usedTimes===0){const S=f.indexOf(y);f[S]=f[f.length-1],f.pop(),y.destroy()}}function b(y){c.remove(y)}function E(){c.dispose()}return{getParameters:d,getProgramCacheKey:m,getUniforms:_,acquireProgram:T,releaseProgram:A,releaseShaderCache:b,programs:f,dispose:E}}function mf(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function gf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function xa(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ya(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,u,p,g,x,d){let m=i[e];return m===void 0?(m={id:h.id,object:h,geometry:u,material:p,groupOrder:g,renderOrder:h.renderOrder,z:x,group:d},i[e]=m):(m.id=h.id,m.object=h,m.geometry=u,m.material=p,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=x,m.group=d),e++,m}function a(h,u,p,g,x,d){const m=o(h,u,p,g,x,d);p.transmission>0?n.push(m):p.transparent===!0?r.push(m):t.push(m)}function c(h,u,p,g,x,d){const m=o(h,u,p,g,x,d);p.transmission>0?n.unshift(m):p.transparent===!0?r.unshift(m):t.unshift(m)}function l(h,u){t.length>1&&t.sort(h||gf),n.length>1&&n.sort(u||xa),r.length>1&&r.sort(u||xa)}function f(){for(let h=e,u=i.length;h<u;h++){const p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:f,sort:l}}function vf(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new ya,i.set(n,[o])):r>=s.length?(o=new ya,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function _f(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new nt};break;case"SpotLight":t={position:new z,direction:new z,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function xf(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let yf=0;function Mf(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Sf(i){const e=new _f,t=xf(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);const r=new z,s=new gt,o=new gt;function a(l){let f=0,h=0,u=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,g=0,x=0,d=0,m=0,M=0,v=0,_=0,T=0,A=0,b=0;l.sort(Mf);for(let y=0,S=l.length;y<S;y++){const P=l[y],L=P.color,I=P.intensity,F=P.distance,B=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)f+=L.r*I,h+=L.g*I,u+=L.b*I;else if(P.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(P.sh.coefficients[U],I);b++}else if(P.isDirectionalLight){const U=e.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const k=P.shadow,N=t.get(P);N.shadowIntensity=k.intensity,N.shadowBias=k.bias,N.shadowNormalBias=k.normalBias,N.shadowRadius=k.radius,N.shadowMapSize=k.mapSize,n.directionalShadow[p]=N,n.directionalShadowMap[p]=B,n.directionalShadowMatrix[p]=P.shadow.matrix,M++}n.directional[p]=U,p++}else if(P.isSpotLight){const U=e.get(P);U.position.setFromMatrixPosition(P.matrixWorld),U.color.copy(L).multiplyScalar(I),U.distance=F,U.coneCos=Math.cos(P.angle),U.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),U.decay=P.decay,n.spot[x]=U;const k=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,k.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[x]=k.matrix,P.castShadow){const N=t.get(P);N.shadowIntensity=k.intensity,N.shadowBias=k.bias,N.shadowNormalBias=k.normalBias,N.shadowRadius=k.radius,N.shadowMapSize=k.mapSize,n.spotShadow[x]=N,n.spotShadowMap[x]=B,_++}x++}else if(P.isRectAreaLight){const U=e.get(P);U.color.copy(L).multiplyScalar(I),U.halfWidth.set(P.width*.5,0,0),U.halfHeight.set(0,P.height*.5,0),n.rectArea[d]=U,d++}else if(P.isPointLight){const U=e.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),U.distance=P.distance,U.decay=P.decay,P.castShadow){const k=P.shadow,N=t.get(P);N.shadowIntensity=k.intensity,N.shadowBias=k.bias,N.shadowNormalBias=k.normalBias,N.shadowRadius=k.radius,N.shadowMapSize=k.mapSize,N.shadowCameraNear=k.camera.near,N.shadowCameraFar=k.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=P.shadow.matrix,v++}n.point[g]=U,g++}else if(P.isHemisphereLight){const U=e.get(P);U.skyColor.copy(P.color).multiplyScalar(I),U.groundColor.copy(P.groundColor).multiplyScalar(I),n.hemi[m]=U,m++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=le.LTC_FLOAT_1,n.rectAreaLTC2=le.LTC_FLOAT_2):(n.rectAreaLTC1=le.LTC_HALF_1,n.rectAreaLTC2=le.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=u;const E=n.hash;(E.directionalLength!==p||E.pointLength!==g||E.spotLength!==x||E.rectAreaLength!==d||E.hemiLength!==m||E.numDirectionalShadows!==M||E.numPointShadows!==v||E.numSpotShadows!==_||E.numSpotMaps!==T||E.numLightProbes!==b)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=d,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=b,E.directionalLength=p,E.pointLength=g,E.spotLength=x,E.rectAreaLength=d,E.hemiLength=m,E.numDirectionalShadows=M,E.numPointShadows=v,E.numSpotShadows=_,E.numSpotMaps=T,E.numLightProbes=b,n.version=yf++)}function c(l,f){let h=0,u=0,p=0,g=0,x=0;const d=f.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){const v=l[m];if(v.isDirectionalLight){const _=n.directional[h];_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(d),h++}else if(v.isSpotLight){const _=n.spot[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(d),_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(d),p++}else if(v.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(d),o.identity(),s.copy(v.matrixWorld),s.premultiply(d),o.extractRotation(s),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(d),u++}else if(v.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(d),x++}}}return{setup:a,setupView:c,state:n}}function Ma(i){const e=new Sf(i),t=[],n=[];function r(f){l.camera=f,t.length=0,n.length=0}function s(f){t.push(f)}function o(f){n.push(f)}function a(){e.setup(t)}function c(f){e.setupView(t,f)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Ef(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Ma(i),e.set(r,[a])):s>=o.length?(a=new Ma(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const wf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tf=`uniform sampler2D shadow_pass;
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
}`;function bf(i,e,t){let n=new $r;const r=new Re,s=new Re,o=new at,a=new Jc({depthPacking:3201}),c=new Qc,l={},f=t.maxTextureSize,h={0:1,1:0,2:2},u=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:wf,fragmentShader:Tf}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new Lt;g.setAttribute("position",new pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new _t(g,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let m=this.type;this.render=function(A,b,E){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||A.length===0)return;const y=i.getRenderTarget(),S=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),L=i.state;L.setBlending(0),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const I=m!==3&&this.type===3,F=m===3&&this.type!==3;for(let B=0,U=A.length;B<U;B++){const k=A[B],N=k.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);const q=N.getFrameExtents();if(r.multiply(q),s.copy(N.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/q.x),r.x=s.x*q.x,N.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/q.y),r.y=s.y*q.y,N.mapSize.y=s.y)),N.map===null||I===!0||F===!0){const oe=this.type!==3?{minFilter:1003,magFilter:1003}:{};N.map!==null&&N.map.dispose(),N.map=new Pn(r.x,r.y,oe),N.map.texture.name=k.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();const $=N.getViewportCount();for(let oe=0;oe<$;oe++){const fe=N.getViewport(oe);o.set(s.x*fe.x,s.y*fe.y,s.x*fe.z,s.y*fe.w),L.viewport(o),N.updateMatrices(k,oe),n=N.getFrustum(),_(b,E,N.camera,k,this.type)}N.isPointLightShadow!==!0&&this.type===3&&M(N,E),N.needsUpdate=!1}m=this.type,d.needsUpdate=!1,i.setRenderTarget(y,S,P)};function M(A,b){const E=e.update(x);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Pn(r.x,r.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(b,null,E,u,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(b,null,E,p,x,null)}function v(A,b,E,y){let S=null;const P=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)S=P;else if(S=E.isPointLight===!0?c:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const L=S.uuid,I=b.uuid;let F=l[L];F===void 0&&(F={},l[L]=F);let B=F[I];B===void 0&&(B=S.clone(),F[I]=B,b.addEventListener("dispose",T)),S=B}if(S.visible=b.visible,S.wireframe=b.wireframe,y===3?S.side=b.shadowSide!==null?b.shadowSide:b.side:S.side=b.shadowSide!==null?b.shadowSide:h[b.side],S.alphaMap=b.alphaMap,S.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,S.map=b.map,S.clipShadows=b.clipShadows,S.clippingPlanes=b.clippingPlanes,S.clipIntersection=b.clipIntersection,S.displacementMap=b.displacementMap,S.displacementScale=b.displacementScale,S.displacementBias=b.displacementBias,S.wireframeLinewidth=b.wireframeLinewidth,S.linewidth=b.linewidth,E.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const L=i.properties.get(S);L.light=E}return S}function _(A,b,E,y,S){if(A.visible===!1)return;if(A.layers.test(b.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===3)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);const I=e.update(A),F=A.material;if(Array.isArray(F)){const B=I.groups;for(let U=0,k=B.length;U<k;U++){const N=B[U],q=F[N.materialIndex];if(q&&q.visible){const $=v(A,q,y,S);A.onBeforeShadow(i,A,b,E,I,$,N),i.renderBufferDirect(E,null,I,$,A,N),A.onAfterShadow(i,A,b,E,I,$,N)}}}else if(F.visible){const B=v(A,F,y,S);A.onBeforeShadow(i,A,b,E,I,B,null),i.renderBufferDirect(E,null,I,B,A,null),A.onAfterShadow(i,A,b,E,I,B,null)}}const L=A.children;for(let I=0,F=L.length;I<F;I++)_(L[I],b,E,y,S)}function T(A){A.target.removeEventListener("dispose",T);for(const E in l){const y=l[E],S=A.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const Af={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function Rf(i,e){function t(){let O=!1;const ie=new at;let ae=null;const _e=new at(0,0,0,0);return{setMask:function(ee){ae!==ee&&!O&&(i.colorMask(ee,ee,ee,ee),ae=ee)},setLocked:function(ee){O=ee},setClear:function(ee,J,Ee,ke,st){st===!0&&(ee*=ke,J*=ke,Ee*=ke),ie.set(ee,J,Ee,ke),_e.equals(ie)===!1&&(i.clearColor(ee,J,Ee,ke),_e.copy(ie))},reset:function(){O=!1,ae=null,_e.set(-1,0,0,0)}}}function n(){let O=!1,ie=!1,ae=null,_e=null,ee=null;return{setReversed:function(J){if(ie!==J){const Ee=e.get("EXT_clip_control");J?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),ie=J;const ke=ee;ee=null,this.setClear(ke)}},getReversed:function(){return ie},setTest:function(J){J?K(i.DEPTH_TEST):se(i.DEPTH_TEST)},setMask:function(J){ae!==J&&!O&&(i.depthMask(J),ae=J)},setFunc:function(J){if(ie&&(J=Af[J]),_e!==J){switch(J){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=J}},setLocked:function(J){O=J},setClear:function(J){ee!==J&&(ie&&(J=1-J),i.clearDepth(J),ee=J)},reset:function(){O=!1,ae=null,_e=null,ee=null,ie=!1}}}function r(){let O=!1,ie=null,ae=null,_e=null,ee=null,J=null,Ee=null,ke=null,st=null;return{setTest:function(je){O||(je?K(i.STENCIL_TEST):se(i.STENCIL_TEST))},setMask:function(je){ie!==je&&!O&&(i.stencilMask(je),ie=je)},setFunc:function(je,Sn,vn){(ae!==je||_e!==Sn||ee!==vn)&&(i.stencilFunc(je,Sn,vn),ae=je,_e=Sn,ee=vn)},setOp:function(je,Sn,vn){(J!==je||Ee!==Sn||ke!==vn)&&(i.stencilOp(je,Sn,vn),J=je,Ee=Sn,ke=vn)},setLocked:function(je){O=je},setClear:function(je){st!==je&&(i.clearStencil(je),st=je)},reset:function(){O=!1,ie=null,ae=null,_e=null,ee=null,J=null,Ee=null,ke=null,st=null}}}const s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap;let f={},h={},u=new WeakMap,p=[],g=null,x=!1,d=null,m=null,M=null,v=null,_=null,T=null,A=null,b=new nt(0,0,0),E=0,y=!1,S=null,P=null,L=null,I=null,F=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,k=0;const N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(N)[1]),U=k>=1):N.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),U=k>=2);let q=null,$={};const oe=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),Ce=new at().fromArray(oe),me=new at().fromArray(fe);function de(O,ie,ae,_e){const ee=new Uint8Array(4),J=i.createTexture();i.bindTexture(O,J),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ee=0;Ee<ae;Ee++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,ee):i.texImage2D(ie+Ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ee);return J}const W={};W[i.TEXTURE_2D]=de(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=de(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=de(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=de(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(3),Le(!1),xe(1),K(i.CULL_FACE),Ke(0);function K(O){f[O]!==!0&&(i.enable(O),f[O]=!0)}function se(O){f[O]!==!1&&(i.disable(O),f[O]=!1)}function Me(O,ie){return h[O]!==ie?(i.bindFramebuffer(O,ie),h[O]=ie,O===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ie),O===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ie),!0):!1}function pe(O,ie){let ae=p,_e=!1;if(O){ae=u.get(ie),ae===void 0&&(ae=[],u.set(ie,ae));const ee=O.textures;if(ae.length!==ee.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let J=0,Ee=ee.length;J<Ee;J++)ae[J]=i.COLOR_ATTACHMENT0+J;ae.length=ee.length,_e=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,_e=!0);_e&&i.drawBuffers(ae)}function Ne(O){return g!==O?(i.useProgram(O),g=O,!0):!1}const $e={100:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};$e[103]=i.MIN,$e[104]=i.MAX;const D={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,204:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,205:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function Ke(O,ie,ae,_e,ee,J,Ee,ke,st,je){if(O===0){x===!0&&(se(i.BLEND),x=!1);return}if(x===!1&&(K(i.BLEND),x=!0),O!==5){if(O!==d||je!==y){if((m!==100||_!==100)&&(i.blendEquation(i.FUNC_ADD),m=100,_=100),je)switch(O){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case 3:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}M=null,v=null,T=null,A=null,b.set(0,0,0),E=0,d=O,y=je}return}ee=ee||ie,J=J||ae,Ee=Ee||_e,(ie!==m||ee!==_)&&(i.blendEquationSeparate($e[ie],$e[ee]),m=ie,_=ee),(ae!==M||_e!==v||J!==T||Ee!==A)&&(i.blendFuncSeparate(D[ae],D[_e],D[J],D[Ee]),M=ae,v=_e,T=J,A=Ee),(ke.equals(b)===!1||st!==E)&&(i.blendColor(ke.r,ke.g,ke.b,st),b.copy(ke),E=st),d=O,y=!1}function Ue(O,ie){O.side===2?se(i.CULL_FACE):K(i.CULL_FACE);let ae=O.side===1;ie&&(ae=!ae),Le(ae),O.blending===1&&O.transparent===!1?Ke(0):Ke(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);const _e=O.stencilWrite;a.setTest(_e),_e&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ye(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):se(i.SAMPLE_ALPHA_TO_COVERAGE)}function Le(O){S!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),S=O)}function xe(O){O!==0?(K(i.CULL_FACE),O!==P&&(O===1?i.cullFace(i.BACK):O===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):se(i.CULL_FACE),P=O}function rt(O){O!==L&&(U&&i.lineWidth(O),L=O)}function ye(O,ie,ae){O?(K(i.POLYGON_OFFSET_FILL),(I!==ie||F!==ae)&&(i.polygonOffset(ie,ae),I=ie,F=ae)):se(i.POLYGON_OFFSET_FILL)}function ze(O){O?K(i.SCISSOR_TEST):se(i.SCISSOR_TEST)}function ut(O){O===void 0&&(O=i.TEXTURE0+B-1),q!==O&&(i.activeTexture(O),q=O)}function ve(O,ie,ae){ae===void 0&&(q===null?ae=i.TEXTURE0+B-1:ae=q);let _e=$[ae];_e===void 0&&(_e={type:void 0,texture:void 0},$[ae]=_e),(_e.type!==O||_e.texture!==ie)&&(q!==ae&&(i.activeTexture(ae),q=ae),i.bindTexture(O,ie||W[O]),_e.type=O,_e.texture=ie)}function C(){const O=$[q];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function j(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pe(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function re(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Te(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function be(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ne(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ue(O){Ce.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Ce.copy(O))}function Oe(O){me.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),me.copy(O))}function Ae(O,ie){let ae=l.get(ie);ae===void 0&&(ae=new WeakMap,l.set(ie,ae));let _e=ae.get(O);_e===void 0&&(_e=i.getUniformBlockIndex(ie,O.name),ae.set(O,_e))}function ce(O,ie){const _e=l.get(ie).get(O);c.get(ie)!==_e&&(i.uniformBlockBinding(ie,_e,O.__bindingPointIndex),c.set(ie,_e))}function Ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},q=null,$={},h={},u=new WeakMap,p=[],g=null,x=!1,d=null,m=null,M=null,v=null,_=null,T=null,A=null,b=new nt(0,0,0),E=0,y=!1,S=null,P=null,L=null,I=null,F=null,Ce.set(0,0,i.canvas.width,i.canvas.height),me.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:K,disable:se,bindFramebuffer:Me,drawBuffers:pe,useProgram:Ne,setBlending:Ke,setMaterial:Ue,setFlipSided:Le,setCullFace:xe,setLineWidth:rt,setPolygonOffset:ye,setScissorTest:ze,activeTexture:ut,bindTexture:ve,unbindTexture:C,compressedTexImage2D:w,compressedTexImage3D:H,texImage2D:be,texImage3D:ne,updateUBOMapping:Ae,uniformBlockBinding:ce,texStorage2D:re,texStorage3D:Te,texSubImage2D:j,texSubImage3D:Q,compressedTexSubImage2D:Z,compressedTexSubImage3D:Pe,scissor:ue,viewport:Oe,reset:Ge}}function Cf(i,e,t,n,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Re,f=new WeakMap;let h;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return p?new OffscreenCanvas(C,w):Vr("canvas")}function x(C,w,H){let j=1;const Q=ve(C);if((Q.width>H||Q.height>H)&&(j=H/Math.max(Q.width,Q.height)),j<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Z=Math.floor(j*Q.width),Pe=Math.floor(j*Q.height);h===void 0&&(h=g(Z,Pe));const re=w?g(Z,Pe):h;return re.width=Z,re.height=Pe,re.getContext("2d").drawImage(C,0,0,Z,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+Pe+")."),re}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function d(C){return C.generateMipmaps}function m(C){i.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,w,H,j,Q=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=w;if(w===i.RED&&(H===i.FLOAT&&(Z=i.R32F),H===i.HALF_FLOAT&&(Z=i.R16F),H===i.UNSIGNED_BYTE&&(Z=i.R8)),w===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.R8UI),H===i.UNSIGNED_SHORT&&(Z=i.R16UI),H===i.UNSIGNED_INT&&(Z=i.R32UI),H===i.BYTE&&(Z=i.R8I),H===i.SHORT&&(Z=i.R16I),H===i.INT&&(Z=i.R32I)),w===i.RG&&(H===i.FLOAT&&(Z=i.RG32F),H===i.HALF_FLOAT&&(Z=i.RG16F),H===i.UNSIGNED_BYTE&&(Z=i.RG8)),w===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RG8UI),H===i.UNSIGNED_SHORT&&(Z=i.RG16UI),H===i.UNSIGNED_INT&&(Z=i.RG32UI),H===i.BYTE&&(Z=i.RG8I),H===i.SHORT&&(Z=i.RG16I),H===i.INT&&(Z=i.RG32I)),w===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),H===i.UNSIGNED_INT&&(Z=i.RGB32UI),H===i.BYTE&&(Z=i.RGB8I),H===i.SHORT&&(Z=i.RGB16I),H===i.INT&&(Z=i.RGB32I)),w===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),H===i.UNSIGNED_INT&&(Z=i.RGBA32UI),H===i.BYTE&&(Z=i.RGBA8I),H===i.SHORT&&(Z=i.RGBA16I),H===i.INT&&(Z=i.RGBA32I)),w===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),w===i.RGBA){const Pe=Q?Hr:Ze.getTransfer(j);H===i.FLOAT&&(Z=i.RGBA32F),H===i.HALF_FLOAT&&(Z=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Z=Pe===Qe?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function _(C,w){let H;return C?w===null||w===1014||w===1020?H=i.DEPTH24_STENCIL8:w===1015?H=i.DEPTH32F_STENCIL8:w===1012&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===1014||w===1020?H=i.DEPTH_COMPONENT24:w===1015?H=i.DEPTH_COMPONENT32F:w===1012&&(H=i.DEPTH_COMPONENT16),H}function T(C,w){return d(C)===!0||C.isFramebufferTexture&&C.minFilter!==1003&&C.minFilter!==1006?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function A(C){const w=C.target;w.removeEventListener("dispose",A),E(w),w.isVideoTexture&&f.delete(w)}function b(C){const w=C.target;w.removeEventListener("dispose",b),S(w)}function E(C){const w=n.get(C);if(w.__webglInit===void 0)return;const H=C.source,j=u.get(H);if(j){const Q=j[w.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&y(C),Object.keys(j).length===0&&u.delete(H)}n.remove(C)}function y(C){const w=n.get(C);i.deleteTexture(w.__webglTexture);const H=C.source,j=u.get(H);delete j[w.__cacheKey],o.memory.textures--}function S(C){const w=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let Q=0;Q<w.__webglFramebuffer[j].length;Q++)i.deleteFramebuffer(w.__webglFramebuffer[j][Q]);else i.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)i.deleteFramebuffer(w.__webglFramebuffer[j]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const H=C.textures;for(let j=0,Q=H.length;j<Q;j++){const Z=n.get(H[j]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(H[j])}n.remove(C)}let P=0;function L(){P=0}function I(){const C=P;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),P+=1,C}function F(C){const w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function B(C,w){const H=n.get(C);if(C.isVideoTexture&&ze(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){const j=C.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(H,C,w);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+w)}function U(C,w){const H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){W(H,C,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+w)}function k(C,w){const H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){W(H,C,w);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+w)}function N(C,w){const H=n.get(C);if(C.version>0&&H.__version!==C.version){K(H,C,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+w)}const q={1e3:i.REPEAT,1001:i.CLAMP_TO_EDGE,1002:i.MIRRORED_REPEAT},$={1003:i.NEAREST,1004:i.NEAREST_MIPMAP_NEAREST,1005:i.NEAREST_MIPMAP_LINEAR,1006:i.LINEAR,1007:i.LINEAR_MIPMAP_NEAREST,1008:i.LINEAR_MIPMAP_LINEAR},oe={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function fe(C,w){if(w.type===1015&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===1006||w.magFilter===1007||w.magFilter===1005||w.magFilter===1008||w.minFilter===1006||w.minFilter===1007||w.minFilter===1005||w.minFilter===1008)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,q[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,q[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,q[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,$[w.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,$[w.minFilter]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,oe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===1003||w.minFilter!==1005&&w.minFilter!==1008||w.type===1015&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ce(C,w){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",A));const j=w.source;let Q=u.get(j);Q===void 0&&(Q={},u.set(j,Q));const Z=F(w);if(Z!==C.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),Q[Z].usedTimes++;const Pe=Q[C.__cacheKey];Pe!==void 0&&(Q[C.__cacheKey].usedTimes--,Pe.usedTimes===0&&y(w)),C.__cacheKey=Z,C.__webglTexture=Q[Z].texture}return H}function me(C,w,H){return Math.floor(Math.floor(C/H)/w)}function de(C,w,H,j){const Z=C.updateRanges;if(Z.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,H,j,w.data);else{Z.sort((ne,ue)=>ne.start-ue.start);let Pe=0;for(let ne=1;ne<Z.length;ne++){const ue=Z[Pe],Oe=Z[ne],Ae=ue.start+ue.count,ce=me(Oe.start,w.width,4),Ge=me(ue.start,w.width,4);Oe.start<=Ae+1&&ce===Ge&&me(Oe.start+Oe.count-1,w.width,4)===ce?ue.count=Math.max(ue.count,Oe.start+Oe.count-ue.start):(++Pe,Z[Pe]=Oe)}Z.length=Pe+1;const re=i.getParameter(i.UNPACK_ROW_LENGTH),Te=i.getParameter(i.UNPACK_SKIP_PIXELS),be=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let ne=0,ue=Z.length;ne<ue;ne++){const Oe=Z[ne],Ae=Math.floor(Oe.start/4),ce=Math.ceil(Oe.count/4),Ge=Ae%w.width,O=Math.floor(Ae/w.width),ie=ce,ae=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ge),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,Ge,O,ie,ae,H,j,w.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,re),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),i.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function W(C,w,H){let j=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(j=i.TEXTURE_3D);const Q=Ce(C,w),Z=w.source;t.bindTexture(j,C.__webglTexture,i.TEXTURE0+H);const Pe=n.get(Z);if(Z.version!==Pe.__version||Q===!0){t.activeTexture(i.TEXTURE0+H);const re=Ze.getPrimaries(Ze.workingColorSpace),Te=w.colorSpace===""?null:Ze.getPrimaries(w.colorSpace),be=w.colorSpace===""||re===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let ne=x(w.image,!1,r.maxTextureSize);ne=ut(w,ne);const ue=s.convert(w.format,w.colorSpace),Oe=s.convert(w.type);let Ae=v(w.internalFormat,ue,Oe,w.colorSpace,w.isVideoTexture);fe(j,w);let ce;const Ge=w.mipmaps,O=w.isVideoTexture!==!0,ie=Pe.__version===void 0||Q===!0,ae=Z.dataReady,_e=T(w,ne);if(w.isDepthTexture)Ae=_(w.format===1027,w.type),ie&&(O?t.texStorage2D(i.TEXTURE_2D,1,Ae,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,Ae,ne.width,ne.height,0,ue,Oe,null));else if(w.isDataTexture)if(Ge.length>0){O&&ie&&t.texStorage2D(i.TEXTURE_2D,_e,Ae,Ge[0].width,Ge[0].height);for(let ee=0,J=Ge.length;ee<J;ee++)ce=Ge[ee],O?ae&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,ce.width,ce.height,ue,Oe,ce.data):t.texImage2D(i.TEXTURE_2D,ee,Ae,ce.width,ce.height,0,ue,Oe,ce.data);w.generateMipmaps=!1}else O?(ie&&t.texStorage2D(i.TEXTURE_2D,_e,Ae,ne.width,ne.height),ae&&de(w,ne,ue,Oe)):t.texImage2D(i.TEXTURE_2D,0,Ae,ne.width,ne.height,0,ue,Oe,ne.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){O&&ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Ae,Ge[0].width,Ge[0].height,ne.depth);for(let ee=0,J=Ge.length;ee<J;ee++)if(ce=Ge[ee],w.format!==1023)if(ue!==null)if(O){if(ae)if(w.layerUpdates.size>0){const Ee=$o(ce.width,ce.height,w.format,w.type);for(const ke of w.layerUpdates){const st=ce.data.subarray(ke*Ee/ce.data.BYTES_PER_ELEMENT,(ke+1)*Ee/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,ke,ce.width,ce.height,1,ue,st)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,ce.width,ce.height,ne.depth,ue,ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ee,Ae,ce.width,ce.height,ne.depth,0,ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,ce.width,ce.height,ne.depth,ue,Oe,ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ee,Ae,ce.width,ce.height,ne.depth,0,ue,Oe,ce.data)}else{O&&ie&&t.texStorage2D(i.TEXTURE_2D,_e,Ae,Ge[0].width,Ge[0].height);for(let ee=0,J=Ge.length;ee<J;ee++)ce=Ge[ee],w.format!==1023?ue!==null?O?ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,ee,0,0,ce.width,ce.height,ue,ce.data):t.compressedTexImage2D(i.TEXTURE_2D,ee,Ae,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?ae&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,ce.width,ce.height,ue,Oe,ce.data):t.texImage2D(i.TEXTURE_2D,ee,Ae,ce.width,ce.height,0,ue,Oe,ce.data)}else if(w.isDataArrayTexture)if(O){if(ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Ae,ne.width,ne.height,ne.depth),ae)if(w.layerUpdates.size>0){const ee=$o(ne.width,ne.height,w.format,w.type);for(const J of w.layerUpdates){const Ee=ne.data.subarray(J*ee/ne.data.BYTES_PER_ELEMENT,(J+1)*ee/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,ne.width,ne.height,1,ue,Oe,Ee)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ue,Oe,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ae,ne.width,ne.height,ne.depth,0,ue,Oe,ne.data);else if(w.isData3DTexture)O?(ie&&t.texStorage3D(i.TEXTURE_3D,_e,Ae,ne.width,ne.height,ne.depth),ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ue,Oe,ne.data)):t.texImage3D(i.TEXTURE_3D,0,Ae,ne.width,ne.height,ne.depth,0,ue,Oe,ne.data);else if(w.isFramebufferTexture){if(ie)if(O)t.texStorage2D(i.TEXTURE_2D,_e,Ae,ne.width,ne.height);else{let ee=ne.width,J=ne.height;for(let Ee=0;Ee<_e;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,Ae,ee,J,0,ue,Oe,null),ee>>=1,J>>=1}}else if(Ge.length>0){if(O&&ie){const ee=ve(Ge[0]);t.texStorage2D(i.TEXTURE_2D,_e,Ae,ee.width,ee.height)}for(let ee=0,J=Ge.length;ee<J;ee++)ce=Ge[ee],O?ae&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,ue,Oe,ce):t.texImage2D(i.TEXTURE_2D,ee,Ae,ue,Oe,ce);w.generateMipmaps=!1}else if(O){if(ie){const ee=ve(ne);t.texStorage2D(i.TEXTURE_2D,_e,Ae,ee.width,ee.height)}ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,Oe,ne)}else t.texImage2D(i.TEXTURE_2D,0,Ae,ue,Oe,ne);d(w)&&m(j),Pe.__version=Z.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function K(C,w,H){if(w.image.length!==6)return;const j=Ce(C,w),Q=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+H);const Z=n.get(Q);if(Q.version!==Z.__version||j===!0){t.activeTexture(i.TEXTURE0+H);const Pe=Ze.getPrimaries(Ze.workingColorSpace),re=w.colorSpace===""?null:Ze.getPrimaries(w.colorSpace),Te=w.colorSpace===""||Pe===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);const be=w.isCompressedTexture||w.image[0].isCompressedTexture,ne=w.image[0]&&w.image[0].isDataTexture,ue=[];for(let J=0;J<6;J++)!be&&!ne?ue[J]=x(w.image[J],!0,r.maxCubemapSize):ue[J]=ne?w.image[J].image:w.image[J],ue[J]=ut(w,ue[J]);const Oe=ue[0],Ae=s.convert(w.format,w.colorSpace),ce=s.convert(w.type),Ge=v(w.internalFormat,Ae,ce,w.colorSpace),O=w.isVideoTexture!==!0,ie=Z.__version===void 0||j===!0,ae=Q.dataReady;let _e=T(w,Oe);fe(i.TEXTURE_CUBE_MAP,w);let ee;if(be){O&&ie&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Ge,Oe.width,Oe.height);for(let J=0;J<6;J++){ee=ue[J].mipmaps;for(let Ee=0;Ee<ee.length;Ee++){const ke=ee[Ee];w.format!==1023?Ae!==null?O?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ee,0,0,ke.width,ke.height,Ae,ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ee,Ge,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ee,0,0,ke.width,ke.height,Ae,ce,ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ee,Ge,ke.width,ke.height,0,Ae,ce,ke.data)}}}else{if(ee=w.mipmaps,O&&ie){ee.length>0&&_e++;const J=ve(ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Ge,J.width,J.height)}for(let J=0;J<6;J++)if(ne){O?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ue[J].width,ue[J].height,Ae,ce,ue[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ge,ue[J].width,ue[J].height,0,Ae,ce,ue[J].data);for(let Ee=0;Ee<ee.length;Ee++){const st=ee[Ee].image[J].image;O?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ee+1,0,0,st.width,st.height,Ae,ce,st.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ee+1,Ge,st.width,st.height,0,Ae,ce,st.data)}}else{O?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ae,ce,ue[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ge,Ae,ce,ue[J]);for(let Ee=0;Ee<ee.length;Ee++){const ke=ee[Ee];O?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ee+1,0,0,Ae,ce,ke.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ee+1,Ge,Ae,ce,ke.image[J])}}}d(w)&&m(i.TEXTURE_CUBE_MAP),Z.__version=Q.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function se(C,w,H,j,Q,Z){const Pe=s.convert(H.format,H.colorSpace),re=s.convert(H.type),Te=v(H.internalFormat,Pe,re,H.colorSpace),be=n.get(w),ne=n.get(H);if(ne.__renderTarget=w,!be.__hasExternalTextures){const ue=Math.max(1,w.width>>Z),Oe=Math.max(1,w.height>>Z);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,Z,Te,ue,Oe,w.depth,0,Pe,re,null):t.texImage2D(Q,Z,Te,ue,Oe,0,Pe,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ye(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,Q,ne.__webglTexture,0,rt(w)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,Q,ne.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(C,w,H){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){const j=w.depthTexture,Q=j&&j.isDepthTexture?j.type:null,Z=_(w.stencilBuffer,Q),Pe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=rt(w);ye(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,Z,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,Z,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Z,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,C)}else{const j=w.textures;for(let Q=0;Q<j.length;Q++){const Z=j[Q],Pe=s.convert(Z.format,Z.colorSpace),re=s.convert(Z.type),Te=v(Z.internalFormat,Pe,re,Z.colorSpace),be=rt(w);H&&ye(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,Te,w.width,w.height):ye(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,Te,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Te,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pe(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(w.depthTexture);j.__renderTarget=w,(!j.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),B(w.depthTexture,0);const Q=j.__webglTexture,Z=rt(w);if(w.depthTexture.format===1026)ye(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(w.depthTexture.format===1027)ye(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ne(C){const w=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){const j=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),j){const Q=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,j.removeEventListener("dispose",Q)};j.addEventListener("dispose",Q),w.__depthDisposeCallback=Q}w.__boundDepthTexture=j}if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");const j=C.texture.mipmaps;j&&j.length>0?pe(w.__webglFramebuffer[0],C):pe(w.__webglFramebuffer,C)}else if(H){w.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[j]),w.__webglDepthbuffer[j]===void 0)w.__webglDepthbuffer[j]=i.createRenderbuffer(),Me(w.__webglDepthbuffer[j],C,!1);else{const Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Z)}}else{const j=C.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Me(w.__webglDepthbuffer,C,!1);else{const Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Z)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function $e(C,w,H){const j=n.get(C);w!==void 0&&se(j.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Ne(C)}function D(C){const w=C.texture,H=n.get(C),j=n.get(w);C.addEventListener("dispose",b);const Q=C.textures,Z=C.isWebGLCubeRenderTarget===!0,Pe=Q.length>1;if(Pe||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=w.version,o.memory.textures++),Z){H.__webglFramebuffer=[];for(let re=0;re<6;re++)if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer[re]=[];for(let Te=0;Te<w.mipmaps.length;Te++)H.__webglFramebuffer[re][Te]=i.createFramebuffer()}else H.__webglFramebuffer[re]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer=[];for(let re=0;re<w.mipmaps.length;re++)H.__webglFramebuffer[re]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let re=0,Te=Q.length;re<Te;re++){const be=n.get(Q[re]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&ye(C)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let re=0;re<Q.length;re++){const Te=Q[re];H.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[re]);const be=s.convert(Te.format,Te.colorSpace),ne=s.convert(Te.type),ue=v(Te.internalFormat,be,ne,Te.colorSpace,C.isXRRenderTarget===!0),Oe=rt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,ue,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,H.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Me(H.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),fe(i.TEXTURE_CUBE_MAP,w);for(let re=0;re<6;re++)if(w.mipmaps&&w.mipmaps.length>0)for(let Te=0;Te<w.mipmaps.length;Te++)se(H.__webglFramebuffer[re][Te],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Te);else se(H.__webglFramebuffer[re],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);d(w)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let re=0,Te=Q.length;re<Te;re++){const be=Q[re],ne=n.get(be);let ue=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ue=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,ne.__webglTexture),fe(ue,be),se(H.__webglFramebuffer,C,be,i.COLOR_ATTACHMENT0+re,ue,0),d(be)&&m(ue)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(re=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,j.__webglTexture),fe(re,w),w.mipmaps&&w.mipmaps.length>0)for(let Te=0;Te<w.mipmaps.length;Te++)se(H.__webglFramebuffer[Te],C,w,i.COLOR_ATTACHMENT0,re,Te);else se(H.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,re,0);d(w)&&m(re),t.unbindTexture()}C.depthBuffer&&Ne(C)}function Ke(C){const w=C.textures;for(let H=0,j=w.length;H<j;H++){const Q=w[H];if(d(Q)){const Z=M(C),Pe=n.get(Q).__webglTexture;t.bindTexture(Z,Pe),m(Z),t.unbindTexture()}}}const Ue=[],Le=[];function xe(C){if(C.samples>0){if(ye(C)===!1){const w=C.textures,H=C.width,j=C.height;let Q=i.COLOR_BUFFER_BIT;const Z=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(C),re=w.length>1;if(re)for(let be=0;be<w.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);const Te=C.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let be=0;be<w.length;be++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[be]);const ne=n.get(w[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ne,0)}i.blitFramebuffer(0,0,H,j,0,0,H,j,Q,i.NEAREST),c===!0&&(Ue.length=0,Le.length=0,Ue.push(i.COLOR_ATTACHMENT0+be),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ue.push(Z),Le.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Le)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ue))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let be=0;be<w.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[be]);const ne=n.get(w[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function rt(C){return Math.min(r.maxSamples,C.samples)}function ye(C){const w=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ze(C){const w=o.render.frame;f.get(C)!==w&&(f.set(C,w),C.update())}function ut(C,w){const H=C.colorSpace,j=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==ai&&H!==""&&(Ze.getTransfer(H)===Qe?(j!==1023||Q!==1009)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),w}function ve(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=L,this.setTexture2D=B,this.setTexture2DArray=U,this.setTexture3D=k,this.setTextureCube=N,this.rebindTextures=$e,this.setupRenderTarget=D,this.updateRenderTargetMipmap=Ke,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=se,this.useMultisampledRTT=ye}function Pf(i,e){function t(n,r=""){let s;const o=Ze.getTransfer(r);if(n===1009)return i.UNSIGNED_BYTE;if(n===1017)return i.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return i.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return i.BYTE;if(n===1011)return i.SHORT;if(n===1012)return i.UNSIGNED_SHORT;if(n===1013)return i.INT;if(n===1014)return i.UNSIGNED_INT;if(n===1015)return i.FLOAT;if(n===1016)return i.HALF_FLOAT;if(n===1021)return i.ALPHA;if(n===1022)return i.RGB;if(n===1023)return i.RGBA;if(n===1026)return i.DEPTH_COMPONENT;if(n===1027)return i.DEPTH_STENCIL;if(n===1028)return i.RED;if(n===1029)return i.RED_INTEGER;if(n===1030)return i.RG;if(n===1031)return i.RG_INTEGER;if(n===1033)return i.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(o===Qe)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===33776)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===33776)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===35840)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===36196||n===37492)return o===Qe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===37496)return o===Qe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===37808)return o===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return o===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return o===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return o===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return o===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return o===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return o===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return o===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return o===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return o===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return o===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return o===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return o===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return o===Qe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===36492)return o===Qe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===36283)return s.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Df=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lf=`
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

}`;class If{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new $a(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Jt({vertexShader:Df,fragmentShader:Lf,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Uf extends Fi{constructor(e,t){super();const n=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,f=null,h=null,u=null,p=null,g=null;const x=typeof XRWebGLBinding<"u",d=new If,m={},M=t.getContextAttributes();let v=null,_=null;const T=[],A=[],b=new Re;let E=null;const y=new kt;y.viewport=new at;const S=new kt;S.viewport=new at;const P=[y,S],L=new e1;let I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let K=T[W];return K===void 0&&(K=new ws,T[W]=K),K.getTargetRaySpace()},this.getControllerGrip=function(W){let K=T[W];return K===void 0&&(K=new ws,T[W]=K),K.getGripSpace()},this.getHand=function(W){let K=T[W];return K===void 0&&(K=new ws,T[W]=K),K.getHandSpace()};function B(W){const K=A.indexOf(W.inputSource);if(K===-1)return;const se=T[K];se!==void 0&&(se.update(W.inputSource,W.frame,l||o),se.dispatchEvent({type:W.type,data:W.inputSource}))}function U(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",k);for(let W=0;W<T.length;W++){const K=A[W];K!==null&&(A[W]=null,T[W].disconnect(K))}I=null,F=null,d.reset();for(const W in m)delete m[W];e.setRenderTarget(v),p=null,u=null,h=null,r=null,_=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",U),r.addEventListener("inputsourceschange",k),M.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,Me=null,pe=null;M.depth&&(pe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=M.stencil?1027:1026,Me=M.stencil?1020:1014);const Ne={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(Ne),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new Pn(u.textureWidth,u.textureHeight,{format:1023,type:1009,depthTexture:new so(u.textureWidth,u.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const se={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,se),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Pn(p.framebufferWidth,p.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),de.setContext(r),de.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function k(W){for(let K=0;K<W.removed.length;K++){const se=W.removed[K],Me=A.indexOf(se);Me>=0&&(A[Me]=null,T[Me].disconnect(se))}for(let K=0;K<W.added.length;K++){const se=W.added[K];let Me=A.indexOf(se);if(Me===-1){for(let Ne=0;Ne<T.length;Ne++)if(Ne>=A.length){A.push(se),Me=Ne;break}else if(A[Ne]===null){A[Ne]=se,Me=Ne;break}if(Me===-1)break}const pe=T[Me];pe&&pe.connect(se)}}const N=new z,q=new z;function $(W,K,se){N.setFromMatrixPosition(K.matrixWorld),q.setFromMatrixPosition(se.matrixWorld);const Me=N.distanceTo(q),pe=K.projectionMatrix.elements,Ne=se.projectionMatrix.elements,$e=pe[14]/(pe[10]-1),D=pe[14]/(pe[10]+1),Ke=(pe[9]+1)/pe[5],Ue=(pe[9]-1)/pe[5],Le=(pe[8]-1)/pe[0],xe=(Ne[8]+1)/Ne[0],rt=$e*Le,ye=$e*xe,ze=Me/(-Le+xe),ut=ze*-Le;if(K.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(ut),W.translateZ(ze),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),pe[10]===-1)W.projectionMatrix.copy(K.projectionMatrix),W.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const ve=$e+ze,C=D+ze,w=rt-ut,H=ye+(Me-ut),j=Ke*D/C*ve,Q=Ue*D/C*ve;W.projectionMatrix.makePerspective(w,H,j,Q,ve,C),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function oe(W,K){K===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(K.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let K=W.near,se=W.far;d.texture!==null&&(d.depthNear>0&&(K=d.depthNear),d.depthFar>0&&(se=d.depthFar)),L.near=S.near=y.near=K,L.far=S.far=y.far=se,(I!==L.near||F!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),I=L.near,F=L.far),L.layers.mask=W.layers.mask|6,y.layers.mask=L.layers.mask&3,S.layers.mask=L.layers.mask&5;const Me=W.parent,pe=L.cameras;oe(L,Me);for(let Ne=0;Ne<pe.length;Ne++)oe(pe[Ne],Me);pe.length===2?$(L,y,S):L.projectionMatrix.copy(y.projectionMatrix),fe(W,L,Me)};function fe(W,K,se){se===null?W.matrix.copy(K.matrixWorld):(W.matrix.copy(se.matrixWorld),W.matrix.invert(),W.matrix.multiply(K.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(K.projectionMatrix),W.projectionMatrixInverse.copy(K.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ws*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(W){c=W,u!==null&&(u.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(L)},this.getCameraTexture=function(W){return m[W]};let Ce=null;function me(W,K){if(f=K.getViewerPose(l||o),g=K,f!==null){const se=f.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let Me=!1;se.length!==L.cameras.length&&(L.cameras.length=0,Me=!0);for(let D=0;D<se.length;D++){const Ke=se[D];let Ue=null;if(p!==null)Ue=p.getViewport(Ke);else{const xe=h.getViewSubImage(u,Ke);Ue=xe.viewport,D===0&&(e.setRenderTargetTextures(_,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(_))}let Le=P[D];Le===void 0&&(Le=new kt,Le.layers.enable(D),Le.viewport=new at,P[D]=Le),Le.matrix.fromArray(Ke.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(Ke.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),D===0&&(L.matrix.copy(Le.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Me===!0&&L.cameras.push(Le)}const pe=r.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=n.getBinding();const D=h.getDepthInformation(se[0]);D&&D.isValid&&D.texture&&d.init(D,r.renderState)}if(pe&&pe.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let D=0;D<se.length;D++){const Ke=se[D].camera;if(Ke){let Ue=m[Ke];Ue||(Ue=new $a,m[Ke]=Ue);const Le=h.getCameraImage(Ke);Ue.sourceTexture=Le}}}}for(let se=0;se<T.length;se++){const Me=A[se],pe=T[se];Me!==null&&pe!==void 0&&pe.update(Me,K,l||o)}Ce&&Ce(W,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}const de=new al;de.setAnimationLoop(me),this.setAnimationLoop=function(W){Ce=W},this.dispose=function(){}}}const $n=new Dn,Ff=new gt;function Nf(i,e){function t(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,Ya(i)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function r(d,m,M,v,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(d,m):m.isMeshToonMaterial?(s(d,m),h(d,m)):m.isMeshPhongMaterial?(s(d,m),f(d,m)):m.isMeshStandardMaterial?(s(d,m),u(d,m),m.isMeshPhysicalMaterial&&p(d,m,_)):m.isMeshMatcapMaterial?(s(d,m),g(d,m)):m.isMeshDepthMaterial?s(d,m):m.isMeshDistanceMaterial?(s(d,m),x(d,m)):m.isMeshNormalMaterial?s(d,m):m.isLineBasicMaterial?(o(d,m),m.isLineDashedMaterial&&a(d,m)):m.isPointsMaterial?c(d,m,M,v):m.isSpriteMaterial?l(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,t(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===1&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,t(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===1&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,t(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,t(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);const M=e.get(m),v=M.envMap,_=M.envMapRotation;v&&(d.envMap.value=v,$n.copy(_),$n.x*=-1,$n.y*=-1,$n.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&($n.y*=-1,$n.z*=-1),d.envMapRotation.value.setFromMatrix4(Ff.makeRotationFromEuler($n)),d.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,d.aoMapTransform))}function o(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform))}function a(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function c(d,m,M,v){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*M,d.scale.value=v*.5,m.map&&(d.map.value=m.map,t(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function l(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function f(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function h(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function u(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,M){d.ior.value=m.ior,m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===1&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=M.texture,d.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,m){m.matcap&&(d.matcap.value=m.matcap)}function x(d,m){const M=e.get(m).light;d.referencePosition.value.setFromMatrixPosition(M.matrixWorld),d.nearDistance.value=M.shadow.camera.near,d.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Of(i,e,t,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){const _=v.program;n.uniformBlockBinding(M,_)}function l(M,v){let _=r[M.id];_===void 0&&(g(M),_=f(M),r[M.id]=_,M.addEventListener("dispose",d));const T=v.program;n.updateUBOMapping(M,T);const A=e.render.frame;s[M.id]!==A&&(u(M),s[M.id]=A)}function f(M){const v=h();M.__bindingPointIndex=v;const _=i.createBuffer(),T=M.__size,A=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const v=r[M.id],_=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let A=0,b=_.length;A<b;A++){const E=Array.isArray(_[A])?_[A]:[_[A]];for(let y=0,S=E.length;y<S;y++){const P=E[y];if(p(P,A,y,T)===!0){const L=P.__offset,I=Array.isArray(P.value)?P.value:[P.value];let F=0;for(let B=0;B<I.length;B++){const U=I[B],k=x(U);typeof U=="number"||typeof U=="boolean"?(P.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,L+F,P.__data)):U.isMatrix3?(P.__data[0]=U.elements[0],P.__data[1]=U.elements[1],P.__data[2]=U.elements[2],P.__data[3]=0,P.__data[4]=U.elements[3],P.__data[5]=U.elements[4],P.__data[6]=U.elements[5],P.__data[7]=0,P.__data[8]=U.elements[6],P.__data[9]=U.elements[7],P.__data[10]=U.elements[8],P.__data[11]=0):(U.toArray(P.__data,F),F+=k.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,v,_,T){const A=M.value,b=v+"_"+_;if(T[b]===void 0)return typeof A=="number"||typeof A=="boolean"?T[b]=A:T[b]=A.clone(),!0;{const E=T[b];if(typeof A=="number"||typeof A=="boolean"){if(E!==A)return T[b]=A,!0}else if(E.equals(A)===!1)return E.copy(A),!0}return!1}function g(M){const v=M.uniforms;let _=0;const T=16;for(let b=0,E=v.length;b<E;b++){const y=Array.isArray(v[b])?v[b]:[v[b]];for(let S=0,P=y.length;S<P;S++){const L=y[S],I=Array.isArray(L.value)?L.value:[L.value];for(let F=0,B=I.length;F<B;F++){const U=I[F],k=x(U),N=_%T,q=N%k.boundary,$=N+q;_+=q,$!==0&&T-$<k.storage&&(_+=T-$),L.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=k.storage}}}const A=_%T;return A>0&&(_+=T-A),M.__size=_,M.__cache={},this}function x(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function d(M){const v=M.target;v.removeEventListener("dispose",d);const _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function m(){for(const M in r)i.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:c,update:l,dispose:m}}class Bf{constructor(e={}){const{canvas:t=Gl(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),x=new Int32Array(4);let d=null,m=null;const M=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let T=!1;this._outputColorSpace=rn;let A=0,b=0,E=null,y=-1,S=null;const P=new at,L=new at;let I=null;const F=new nt(0);let B=0,U=t.width,k=t.height,N=1,q=null,$=null;const oe=new at(0,0,U,k),fe=new at(0,0,U,k);let Ce=!1;const me=new $r;let de=!1,W=!1;const K=new gt,se=new z,Me=new at,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ne=!1;function $e(){return E===null?N:1}let D=n;function Ke(R,G){return t.getContext(R,G)}try{const R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",ee,!1),D===null){const G="webgl2";if(D=Ke(G,R),D===null)throw Ke(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Ue,Le,xe,rt,ye,ze,ut,ve,C,w,H,j,Q,Z,Pe,re,Te,be,ne,ue,Oe,Ae,ce,Ge;function O(){Ue=new Yu(D),Ue.init(),Ae=new Pf(D,Ue),Le=new ku(D,Ue,e,Ae),xe=new Rf(D,Ue),Le.reversedDepthBuffer&&u&&xe.buffers.depth.setReversed(!0),rt=new Ku(D),ye=new mf,ze=new Cf(D,Ue,xe,ye,Le,Ae,rt),ut=new Hu(_),ve=new qu(_),C=new n1(D),ce=new Bu(D,C),w=new Zu(D,C,rt,ce),H=new Ju(D,w,C,rt),ne=new $u(D,Le,ze),re=new Gu(ye),j=new pf(_,ut,ve,Ue,Le,ce,re),Q=new Nf(_,ye),Z=new vf,Pe=new Ef(Ue),be=new Ou(_,ut,ve,xe,H,p,c),Te=new bf(_,H,Le),Ge=new Of(D,rt,Le,xe),ue=new zu(D,Ue,rt),Oe=new ju(D,Ue,rt),rt.programs=j.programs,_.capabilities=Le,_.extensions=Ue,_.properties=ye,_.renderLists=Z,_.shadowMap=Te,_.state=xe,_.info=rt}O();const ie=new Uf(_,D);this.xr=ie,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const R=Ue.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Ue.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(R){R!==void 0&&(N=R,this.setSize(U,k,!1))},this.getSize=function(R){return R.set(U,k)},this.setSize=function(R,G,X=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=R,k=G,t.width=Math.floor(R*N),t.height=Math.floor(G*N),X===!0&&(t.style.width=R+"px",t.style.height=G+"px"),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(U*N,k*N).floor()},this.setDrawingBufferSize=function(R,G,X){U=R,k=G,N=X,t.width=Math.floor(R*X),t.height=Math.floor(G*X),this.setViewport(0,0,R,G)},this.getCurrentViewport=function(R){return R.copy(P)},this.getViewport=function(R){return R.copy(oe)},this.setViewport=function(R,G,X,Y){R.isVector4?oe.set(R.x,R.y,R.z,R.w):oe.set(R,G,X,Y),xe.viewport(P.copy(oe).multiplyScalar(N).round())},this.getScissor=function(R){return R.copy(fe)},this.setScissor=function(R,G,X,Y){R.isVector4?fe.set(R.x,R.y,R.z,R.w):fe.set(R,G,X,Y),xe.scissor(L.copy(fe).multiplyScalar(N).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(R){xe.setScissorTest(Ce=R)},this.setOpaqueSort=function(R){q=R},this.setTransparentSort=function(R){$=R},this.getClearColor=function(R){return R.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,X=!0){let Y=0;if(R){let V=!1;if(E!==null){const te=E.texture.format;V=te===1033||te===1031||te===1029}if(V){const te=E.texture.type,he=te===1009||te===1014||te===1012||te===1020||te===1017||te===1018,Se=be.getClearColor(),ge=be.getClearAlpha(),Fe=Se.r,Be=Se.g,De=Se.b;he?(g[0]=Fe,g[1]=Be,g[2]=De,g[3]=ge,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=Fe,x[1]=Be,x[2]=De,x[3]=ge,D.clearBufferiv(D.COLOR,0,x))}else Y|=D.COLOR_BUFFER_BIT}G&&(Y|=D.DEPTH_BUFFER_BIT),X&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),be.dispose(),Z.dispose(),Pe.dispose(),ye.dispose(),ut.dispose(),ve.dispose(),H.dispose(),ce.dispose(),Ge.dispose(),j.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",vn),ie.removeEventListener("sessionend",yo),Wn.stop()};function ae(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const R=rt.autoReset,G=Te.enabled,X=Te.autoUpdate,Y=Te.needsUpdate,V=Te.type;O(),rt.autoReset=R,Te.enabled=G,Te.autoUpdate=X,Te.needsUpdate=Y,Te.type=V}function ee(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function J(R){const G=R.target;G.removeEventListener("dispose",J),Ee(G)}function Ee(R){ke(R),ye.remove(R)}function ke(R){const G=ye.get(R).programs;G!==void 0&&(G.forEach(function(X){j.releaseProgram(X)}),R.isShaderMaterial&&j.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,X,Y,V,te){G===null&&(G=pe);const he=V.isMesh&&V.matrixWorld.determinant()<0,Se=Ul(R,G,X,Y,V);xe.setMaterial(Y,he);let ge=X.index,Fe=1;if(Y.wireframe===!0){if(ge=w.getWireframeAttribute(X),ge===void 0)return;Fe=2}const Be=X.drawRange,De=X.attributes.position;let Xe=Be.start*Fe,Je=(Be.start+Be.count)*Fe;te!==null&&(Xe=Math.max(Xe,te.start*Fe),Je=Math.min(Je,(te.start+te.count)*Fe)),ge!==null?(Xe=Math.max(Xe,0),Je=Math.min(Je,ge.count)):De!=null&&(Xe=Math.max(Xe,0),Je=Math.min(Je,De.count));const vt=Je-Xe;if(vt<0||vt===1/0)return;ce.setup(V,Y,Se,X,ge);let lt,it=ue;if(ge!==null&&(lt=C.get(ge),it=Oe,it.setIndex(lt)),V.isMesh)Y.wireframe===!0?(xe.setLineWidth(Y.wireframeLinewidth*$e()),it.setMode(D.LINES)):it.setMode(D.TRIANGLES);else if(V.isLine){let Ie=Y.linewidth;Ie===void 0&&(Ie=1),xe.setLineWidth(Ie*$e()),V.isLineSegments?it.setMode(D.LINES):V.isLineLoop?it.setMode(D.LINE_LOOP):it.setMode(D.LINE_STRIP)}else V.isPoints?it.setMode(D.POINTS):V.isSprite&&it.setMode(D.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)tr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),it.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Ue.get("WEBGL_multi_draw"))it.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Ie=V._multiDrawStarts,ft=V._multiDrawCounts,Ye=V._multiDrawCount,Ht=ge?C.get(ge).bytesPerElement:1,ui=ye.get(Y).currentProgram.getUniforms();for(let Vt=0;Vt<Ye;Vt++)ui.setValue(D,"_gl_DrawID",Vt),it.render(Ie[Vt]/Ht,ft[Vt])}else if(V.isInstancedMesh)it.renderInstances(Xe,vt,V.count);else if(X.isInstancedBufferGeometry){const Ie=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,ft=Math.min(X.instanceCount,Ie);it.renderInstances(Xe,vt,ft)}else it.render(Xe,vt)};function st(R,G,X){R.transparent===!0&&R.side===2&&R.forceSinglePass===!1?(R.side=1,R.needsUpdate=!0,cr(R,G,X),R.side=0,R.needsUpdate=!0,cr(R,G,X),R.side=2):cr(R,G,X)}this.compile=function(R,G,X=null){X===null&&(X=R),m=Pe.get(X),m.init(G),v.push(m),X.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),R!==X&&R.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),m.setupLights();const Y=new Set;return R.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const te=V.material;if(te)if(Array.isArray(te))for(let he=0;he<te.length;he++){const Se=te[he];st(Se,X,V),Y.add(Se)}else st(te,X,V),Y.add(te)}),m=v.pop(),Y},this.compileAsync=function(R,G,X=null){const Y=this.compile(R,G,X);return new Promise(V=>{function te(){if(Y.forEach(function(he){ye.get(he).currentProgram.isReady()&&Y.delete(he)}),Y.size===0){V(R);return}setTimeout(te,10)}Ue.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let je=null;function Sn(R){je&&je(R)}function vn(){Wn.stop()}function yo(){Wn.start()}const Wn=new al;Wn.setAnimationLoop(Sn),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(R){je=R,ie.setAnimationLoop(R),R===null?Wn.stop():Wn.start()},ie.addEventListener("sessionstart",vn),ie.addEventListener("sessionend",yo),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(G),G=ie.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,G,E),m=Pe.get(R,v.length),m.init(G),v.push(m),K.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),me.setFromProjectionMatrix(K,2e3,G.reversedDepth),W=this.localClippingEnabled,de=re.init(this.clippingPlanes,W),d=Z.get(R,M.length),d.init(),M.push(d),ie.enabled===!0&&ie.isPresenting===!0){const te=_.xr.getDepthSensingMesh();te!==null&&es(te,G,-1/0,_.sortObjects)}es(R,G,0,_.sortObjects),d.finish(),_.sortObjects===!0&&d.sort(q,$),Ne=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Ne&&be.addToRenderList(d,R),this.info.render.frame++,de===!0&&re.beginShadows();const X=m.state.shadowsArray;Te.render(X,R,G),de===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=d.opaque,V=d.transmissive;if(m.setupLights(),G.isArrayCamera){const te=G.cameras;if(V.length>0)for(let he=0,Se=te.length;he<Se;he++){const ge=te[he];So(Y,V,R,ge)}Ne&&be.render(R);for(let he=0,Se=te.length;he<Se;he++){const ge=te[he];Mo(d,R,ge,ge.viewport)}}else V.length>0&&So(Y,V,R,G),Ne&&be.render(R),Mo(d,R,G);E!==null&&b===0&&(ze.updateMultisampleRenderTarget(E),ze.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(_,R,G),ce.resetDefaultState(),y=-1,S=null,v.pop(),v.length>0?(m=v[v.length-1],de===!0&&re.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?d=M[M.length-1]:d=null};function es(R,G,X,Y){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)X=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||me.intersectsSprite(R)){Y&&Me.setFromMatrixPosition(R.matrixWorld).applyMatrix4(K);const he=H.update(R),Se=R.material;Se.visible&&d.push(R,he,Se,X,Me.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||me.intersectsObject(R))){const he=H.update(R),Se=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Me.copy(R.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Me.copy(he.boundingSphere.center)),Me.applyMatrix4(R.matrixWorld).applyMatrix4(K)),Array.isArray(Se)){const ge=he.groups;for(let Fe=0,Be=ge.length;Fe<Be;Fe++){const De=ge[Fe],Xe=Se[De.materialIndex];Xe&&Xe.visible&&d.push(R,he,Xe,X,Me.z,De)}}else Se.visible&&d.push(R,he,Se,X,Me.z,null)}}const te=R.children;for(let he=0,Se=te.length;he<Se;he++)es(te[he],G,X,Y)}function Mo(R,G,X,Y){const V=R.opaque,te=R.transmissive,he=R.transparent;m.setupLightsView(X),de===!0&&re.setGlobalState(_.clippingPlanes,X),Y&&xe.viewport(P.copy(Y)),V.length>0&&lr(V,G,X),te.length>0&&lr(te,G,X),he.length>0&&lr(he,G,X),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function So(R,G,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Y.id]===void 0&&(m.state.transmissionRenderTarget[Y.id]=new Pn(1,1,{generateMipmaps:!0,type:Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ze.workingColorSpace}));const te=m.state.transmissionRenderTarget[Y.id],he=Y.viewport||P;te.setSize(he.z*_.transmissionResolutionScale,he.w*_.transmissionResolutionScale);const Se=_.getRenderTarget(),ge=_.getActiveCubeFace(),Fe=_.getActiveMipmapLevel();_.setRenderTarget(te),_.getClearColor(F),B=_.getClearAlpha(),B<1&&_.setClearColor(16777215,.5),_.clear(),Ne&&be.render(X);const Be=_.toneMapping;_.toneMapping=0;const De=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),m.setupLightsView(Y),de===!0&&re.setGlobalState(_.clippingPlanes,Y),lr(R,X,Y),ze.updateMultisampleRenderTarget(te),ze.updateRenderTargetMipmap(te),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let Je=0,vt=G.length;Je<vt;Je++){const lt=G[Je],it=lt.object,Ie=lt.geometry,ft=lt.material,Ye=lt.group;if(ft.side===2&&it.layers.test(Y.layers)){const Ht=ft.side;ft.side=1,ft.needsUpdate=!0,Eo(it,X,Y,Ie,ft,Ye),ft.side=Ht,ft.needsUpdate=!0,Xe=!0}}Xe===!0&&(ze.updateMultisampleRenderTarget(te),ze.updateRenderTargetMipmap(te))}_.setRenderTarget(Se,ge,Fe),_.setClearColor(F,B),De!==void 0&&(Y.viewport=De),_.toneMapping=Be}function lr(R,G,X){const Y=G.isScene===!0?G.overrideMaterial:null;for(let V=0,te=R.length;V<te;V++){const he=R[V],Se=he.object,ge=he.geometry,Fe=he.group;let Be=he.material;Be.allowOverride===!0&&Y!==null&&(Be=Y),Se.layers.test(X.layers)&&Eo(Se,G,X,ge,Be,Fe)}}function Eo(R,G,X,Y,V,te){R.onBeforeRender(_,G,X,Y,V,te),R.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),V.onBeforeRender(_,G,X,Y,R,te),V.transparent===!0&&V.side===2&&V.forceSinglePass===!1?(V.side=1,V.needsUpdate=!0,_.renderBufferDirect(X,G,Y,V,R,te),V.side=0,V.needsUpdate=!0,_.renderBufferDirect(X,G,Y,V,R,te),V.side=2):_.renderBufferDirect(X,G,Y,V,R,te),R.onAfterRender(_,G,X,Y,V,te)}function cr(R,G,X){G.isScene!==!0&&(G=pe);const Y=ye.get(R),V=m.state.lights,te=m.state.shadowsArray,he=V.state.version,Se=j.getParameters(R,V.state,te,G,X),ge=j.getProgramCacheKey(Se);let Fe=Y.programs;Y.environment=R.isMeshStandardMaterial?G.environment:null,Y.fog=G.fog,Y.envMap=(R.isMeshStandardMaterial?ve:ut).get(R.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,Fe===void 0&&(R.addEventListener("dispose",J),Fe=new Map,Y.programs=Fe);let Be=Fe.get(ge);if(Be!==void 0){if(Y.currentProgram===Be&&Y.lightsStateVersion===he)return To(R,Se),Be}else Se.uniforms=j.getUniforms(R),R.onBeforeCompile(Se,_),Be=j.acquireProgram(Se,ge),Fe.set(ge,Be),Y.uniforms=Se.uniforms;const De=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(De.clippingPlanes=re.uniform),To(R,Se),Y.needsLights=Nl(R),Y.lightsStateVersion=he,Y.needsLights&&(De.ambientLightColor.value=V.state.ambient,De.lightProbe.value=V.state.probe,De.directionalLights.value=V.state.directional,De.directionalLightShadows.value=V.state.directionalShadow,De.spotLights.value=V.state.spot,De.spotLightShadows.value=V.state.spotShadow,De.rectAreaLights.value=V.state.rectArea,De.ltc_1.value=V.state.rectAreaLTC1,De.ltc_2.value=V.state.rectAreaLTC2,De.pointLights.value=V.state.point,De.pointLightShadows.value=V.state.pointShadow,De.hemisphereLights.value=V.state.hemi,De.directionalShadowMap.value=V.state.directionalShadowMap,De.directionalShadowMatrix.value=V.state.directionalShadowMatrix,De.spotShadowMap.value=V.state.spotShadowMap,De.spotLightMatrix.value=V.state.spotLightMatrix,De.spotLightMap.value=V.state.spotLightMap,De.pointShadowMap.value=V.state.pointShadowMap,De.pointShadowMatrix.value=V.state.pointShadowMatrix),Y.currentProgram=Be,Y.uniformsList=null,Be}function wo(R){if(R.uniformsList===null){const G=R.currentProgram.getUniforms();R.uniformsList=Or.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function To(R,G){const X=ye.get(R);X.outputColorSpace=G.outputColorSpace,X.batching=G.batching,X.batchingColor=G.batchingColor,X.instancing=G.instancing,X.instancingColor=G.instancingColor,X.instancingMorph=G.instancingMorph,X.skinning=G.skinning,X.morphTargets=G.morphTargets,X.morphNormals=G.morphNormals,X.morphColors=G.morphColors,X.morphTargetsCount=G.morphTargetsCount,X.numClippingPlanes=G.numClippingPlanes,X.numIntersection=G.numClipIntersection,X.vertexAlphas=G.vertexAlphas,X.vertexTangents=G.vertexTangents,X.toneMapping=G.toneMapping}function Ul(R,G,X,Y,V){G.isScene!==!0&&(G=pe),ze.resetTextureUnits();const te=G.fog,he=Y.isMeshStandardMaterial?G.environment:null,Se=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:ai,ge=(Y.isMeshStandardMaterial?ve:ut).get(Y.envMap||he),Fe=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Be=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),De=!!X.morphAttributes.position,Xe=!!X.morphAttributes.normal,Je=!!X.morphAttributes.color;let vt=0;Y.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(vt=_.toneMapping);const lt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,it=lt!==void 0?lt.length:0,Ie=ye.get(Y),ft=m.state.lights;if(de===!0&&(W===!0||R!==S)){const It=R===S&&Y.id===y;re.setState(Y,R,It)}let Ye=!1;Y.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==ft.state.version||Ie.outputColorSpace!==Se||V.isBatchedMesh&&Ie.batching===!1||!V.isBatchedMesh&&Ie.batching===!0||V.isBatchedMesh&&Ie.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ie.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ie.instancing===!1||!V.isInstancedMesh&&Ie.instancing===!0||V.isSkinnedMesh&&Ie.skinning===!1||!V.isSkinnedMesh&&Ie.skinning===!0||V.isInstancedMesh&&Ie.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ie.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ie.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ie.instancingMorph===!1&&V.morphTexture!==null||Ie.envMap!==ge||Y.fog===!0&&Ie.fog!==te||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==re.numPlanes||Ie.numIntersection!==re.numIntersection)||Ie.vertexAlphas!==Fe||Ie.vertexTangents!==Be||Ie.morphTargets!==De||Ie.morphNormals!==Xe||Ie.morphColors!==Je||Ie.toneMapping!==vt||Ie.morphTargetsCount!==it)&&(Ye=!0):(Ye=!0,Ie.__version=Y.version);let Ht=Ie.currentProgram;Ye===!0&&(Ht=cr(Y,G,V));let ui=!1,Vt=!1,zi=!1;const dt=Ht.getUniforms(),Qt=Ie.uniforms;if(xe.useProgram(Ht.program)&&(ui=!0,Vt=!0,zi=!0),Y.id!==y&&(y=Y.id,Vt=!0),ui||S!==R){xe.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),dt.setValue(D,"projectionMatrix",R.projectionMatrix),dt.setValue(D,"viewMatrix",R.matrixWorldInverse);const Bt=dt.map.cameraPosition;Bt!==void 0&&Bt.setValue(D,se.setFromMatrixPosition(R.matrixWorld)),Le.logarithmicDepthBuffer&&dt.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&dt.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,Vt=!0,zi=!0)}if(V.isSkinnedMesh){dt.setOptional(D,V,"bindMatrix"),dt.setOptional(D,V,"bindMatrixInverse");const It=V.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),dt.setValue(D,"boneTexture",It.boneTexture,ze))}V.isBatchedMesh&&(dt.setOptional(D,V,"batchingTexture"),dt.setValue(D,"batchingTexture",V._matricesTexture,ze),dt.setOptional(D,V,"batchingIdTexture"),dt.setValue(D,"batchingIdTexture",V._indirectTexture,ze),dt.setOptional(D,V,"batchingColorTexture"),V._colorsTexture!==null&&dt.setValue(D,"batchingColorTexture",V._colorsTexture,ze));const en=X.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&ne.update(V,X,Ht),(Vt||Ie.receiveShadow!==V.receiveShadow)&&(Ie.receiveShadow=V.receiveShadow,dt.setValue(D,"receiveShadow",V.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Qt.envMap.value=ge,Qt.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&G.environment!==null&&(Qt.envMapIntensity.value=G.environmentIntensity),Vt&&(dt.setValue(D,"toneMappingExposure",_.toneMappingExposure),Ie.needsLights&&Fl(Qt,zi),te&&Y.fog===!0&&Q.refreshFogUniforms(Qt,te),Q.refreshMaterialUniforms(Qt,Y,N,k,m.state.transmissionRenderTarget[R.id]),Or.upload(D,wo(Ie),Qt,ze)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Or.upload(D,wo(Ie),Qt,ze),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&dt.setValue(D,"center",V.center),dt.setValue(D,"modelViewMatrix",V.modelViewMatrix),dt.setValue(D,"normalMatrix",V.normalMatrix),dt.setValue(D,"modelMatrix",V.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const It=Y.uniformsGroups;for(let Bt=0,ts=It.length;Bt<ts;Bt++){const Xn=It[Bt];Ge.update(Xn,Ht),Ge.bind(Xn,Ht)}}return Ht}function Fl(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function Nl(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,G,X){const Y=ye.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),ye.get(R.texture).__webglTexture=G,ye.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:X,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){const X=ye.get(R);X.__webglFramebuffer=G,X.__useDefaultFramebuffer=G===void 0};const Ol=D.createFramebuffer();this.setRenderTarget=function(R,G=0,X=0){E=R,A=G,b=X;let Y=!0,V=null,te=!1,he=!1;if(R){const ge=ye.get(R);if(ge.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(D.FRAMEBUFFER,null),Y=!1;else if(ge.__webglFramebuffer===void 0)ze.setupRenderTarget(R);else if(ge.__hasExternalTextures)ze.rebindTextures(R,ye.get(R.texture).__webglTexture,ye.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const De=R.depthTexture;if(ge.__boundDepthTexture!==De){if(De!==null&&ye.has(De)&&(R.width!==De.image.width||R.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(R)}}const Fe=R.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(he=!0);const Be=ye.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Be[G])?V=Be[G][X]:V=Be[G],te=!0):R.samples>0&&ze.useMultisampledRTT(R)===!1?V=ye.get(R).__webglMultisampledFramebuffer:Array.isArray(Be)?V=Be[X]:V=Be,P.copy(R.viewport),L.copy(R.scissor),I=R.scissorTest}else P.copy(oe).multiplyScalar(N).floor(),L.copy(fe).multiplyScalar(N).floor(),I=Ce;if(X!==0&&(V=Ol),xe.bindFramebuffer(D.FRAMEBUFFER,V)&&Y&&xe.drawBuffers(R,V),xe.viewport(P),xe.scissor(L),xe.setScissorTest(I),te){const ge=ye.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+G,ge.__webglTexture,X)}else if(he){const ge=G;for(let Fe=0;Fe<R.textures.length;Fe++){const Be=ye.get(R.textures[Fe]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Fe,Be.__webglTexture,X,ge)}}else if(R!==null&&X!==0){const ge=ye.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ge.__webglTexture,X)}y=-1},this.readRenderTargetPixels=function(R,G,X,Y,V,te,he,Se=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=ye.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&he!==void 0&&(ge=ge[he]),ge){xe.bindFramebuffer(D.FRAMEBUFFER,ge);try{const Fe=R.textures[Se],Be=Fe.format,De=Fe.type;if(!Le.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-Y&&X>=0&&X<=R.height-V&&(R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Se),D.readPixels(G,X,Y,V,Ae.convert(Be),Ae.convert(De),te))}finally{const Fe=E!==null?ye.get(E).__webglFramebuffer:null;xe.bindFramebuffer(D.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(R,G,X,Y,V,te,he,Se=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=ye.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&he!==void 0&&(ge=ge[he]),ge)if(G>=0&&G<=R.width-Y&&X>=0&&X<=R.height-V){xe.bindFramebuffer(D.FRAMEBUFFER,ge);const Fe=R.textures[Se],Be=Fe.format,De=Fe.type;if(!Le.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Xe=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Xe),D.bufferData(D.PIXEL_PACK_BUFFER,te.byteLength,D.STREAM_READ),R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Se),D.readPixels(G,X,Y,V,Ae.convert(Be),Ae.convert(De),0);const Je=E!==null?ye.get(E).__webglFramebuffer:null;xe.bindFramebuffer(D.FRAMEBUFFER,Je);const vt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Hl(D,vt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Xe),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,te),D.deleteBuffer(Xe),D.deleteSync(vt),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,X=0){const Y=Math.pow(2,-X),V=Math.floor(R.image.width*Y),te=Math.floor(R.image.height*Y),he=G!==null?G.x:0,Se=G!==null?G.y:0;ze.setTexture2D(R,0),D.copyTexSubImage2D(D.TEXTURE_2D,X,0,0,he,Se,V,te),xe.unbindTexture()};const Bl=D.createFramebuffer(),zl=D.createFramebuffer();this.copyTextureToTexture=function(R,G,X=null,Y=null,V=0,te=null){te===null&&(V!==0?(tr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=V,V=0):te=0);let he,Se,ge,Fe,Be,De,Xe,Je,vt;const lt=R.isCompressedTexture?R.mipmaps[te]:R.image;if(X!==null)he=X.max.x-X.min.x,Se=X.max.y-X.min.y,ge=X.isBox3?X.max.z-X.min.z:1,Fe=X.min.x,Be=X.min.y,De=X.isBox3?X.min.z:0;else{const en=Math.pow(2,-V);he=Math.floor(lt.width*en),Se=Math.floor(lt.height*en),R.isDataArrayTexture?ge=lt.depth:R.isData3DTexture?ge=Math.floor(lt.depth*en):ge=1,Fe=0,Be=0,De=0}Y!==null?(Xe=Y.x,Je=Y.y,vt=Y.z):(Xe=0,Je=0,vt=0);const it=Ae.convert(G.format),Ie=Ae.convert(G.type);let ft;G.isData3DTexture?(ze.setTexture3D(G,0),ft=D.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ze.setTexture2DArray(G,0),ft=D.TEXTURE_2D_ARRAY):(ze.setTexture2D(G,0),ft=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,G.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,G.unpackAlignment);const Ye=D.getParameter(D.UNPACK_ROW_LENGTH),Ht=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ui=D.getParameter(D.UNPACK_SKIP_PIXELS),Vt=D.getParameter(D.UNPACK_SKIP_ROWS),zi=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,lt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,lt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Fe),D.pixelStorei(D.UNPACK_SKIP_ROWS,Be),D.pixelStorei(D.UNPACK_SKIP_IMAGES,De);const dt=R.isDataArrayTexture||R.isData3DTexture,Qt=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){const en=ye.get(R),It=ye.get(G),Bt=ye.get(en.__renderTarget),ts=ye.get(It.__renderTarget);xe.bindFramebuffer(D.READ_FRAMEBUFFER,Bt.__webglFramebuffer),xe.bindFramebuffer(D.DRAW_FRAMEBUFFER,ts.__webglFramebuffer);for(let Xn=0;Xn<ge;Xn++)dt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ye.get(R).__webglTexture,V,De+Xn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ye.get(G).__webglTexture,te,vt+Xn)),D.blitFramebuffer(Fe,Be,he,Se,Xe,Je,he,Se,D.DEPTH_BUFFER_BIT,D.NEAREST);xe.bindFramebuffer(D.READ_FRAMEBUFFER,null),xe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(V!==0||R.isRenderTargetTexture||ye.has(R)){const en=ye.get(R),It=ye.get(G);xe.bindFramebuffer(D.READ_FRAMEBUFFER,Bl),xe.bindFramebuffer(D.DRAW_FRAMEBUFFER,zl);for(let Bt=0;Bt<ge;Bt++)dt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,en.__webglTexture,V,De+Bt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,en.__webglTexture,V),Qt?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,It.__webglTexture,te,vt+Bt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,It.__webglTexture,te),V!==0?D.blitFramebuffer(Fe,Be,he,Se,Xe,Je,he,Se,D.COLOR_BUFFER_BIT,D.NEAREST):Qt?D.copyTexSubImage3D(ft,te,Xe,Je,vt+Bt,Fe,Be,he,Se):D.copyTexSubImage2D(ft,te,Xe,Je,Fe,Be,he,Se);xe.bindFramebuffer(D.READ_FRAMEBUFFER,null),xe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Qt?R.isDataTexture||R.isData3DTexture?D.texSubImage3D(ft,te,Xe,Je,vt,he,Se,ge,it,Ie,lt.data):G.isCompressedArrayTexture?D.compressedTexSubImage3D(ft,te,Xe,Je,vt,he,Se,ge,it,lt.data):D.texSubImage3D(ft,te,Xe,Je,vt,he,Se,ge,it,Ie,lt):R.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,te,Xe,Je,he,Se,it,Ie,lt.data):R.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,te,Xe,Je,lt.width,lt.height,it,lt.data):D.texSubImage2D(D.TEXTURE_2D,te,Xe,Je,he,Se,it,Ie,lt);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ye),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ht),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ui),D.pixelStorei(D.UNPACK_SKIP_ROWS,Vt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,zi),te===0&&G.generateMipmaps&&D.generateMipmap(ft),xe.unbindTexture()},this.initRenderTarget=function(R){ye.get(R).__webglFramebuffer===void 0&&ze.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ze.setTextureCube(R,0):R.isData3DTexture?ze.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ze.setTexture2DArray(R,0):ze.setTexture2D(R,0),xe.unbindTexture()},this.resetState=function(){A=0,b=0,E=null,xe.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}}var Zt=Uint8Array,Ri=Uint16Array,zf=Int32Array,fl=new Zt([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),dl=new Zt([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),kf=new Zt([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),pl=function(i,e){for(var t=new Ri(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new zf(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)r[s]=s-t[n]<<5|n;return{b:t,r}},ml=pl(fl,2),gl=ml.b,Gf=ml.r;gl[28]=258,Gf[258]=28;var Hf=pl(dl,0),Vf=Hf.b,Zs=new Ri(32768);for(var ct=0;ct<32768;++ct){var Bn=(ct&43690)>>1|(ct&21845)<<1;Bn=(Bn&52428)>>2|(Bn&13107)<<2,Bn=(Bn&61680)>>4|(Bn&3855)<<4,Zs[ct]=((Bn&65280)>>8|(Bn&255)<<8)>>1}var Ji=(function(i,e,t){for(var n=i.length,r=0,s=new Ri(e);r<n;++r)i[r]&&++s[i[r]-1];var o=new Ri(e);for(r=1;r<e;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(t){a=new Ri(1<<e);var c=15-e;for(r=0;r<n;++r)if(i[r])for(var l=r<<4|i[r],f=e-i[r],h=o[i[r]-1]++<<f,u=h|(1<<f)-1;h<=u;++h)a[Zs[h]>>c]=l}else for(a=new Ri(n),r=0;r<n;++r)i[r]&&(a[r]=Zs[o[i[r]-1]++]>>15-i[r]);return a}),ar=new Zt(288);for(var ct=0;ct<144;++ct)ar[ct]=8;for(var ct=144;ct<256;++ct)ar[ct]=9;for(var ct=256;ct<280;++ct)ar[ct]=7;for(var ct=280;ct<288;++ct)ar[ct]=8;var vl=new Zt(32);for(var ct=0;ct<32;++ct)vl[ct]=5;var Wf=Ji(ar,9,1),Xf=Ji(vl,5,1),Fs=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},hn=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Ns=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},qf=function(i){return(i+7)/8|0},Yf=function(i,e,t){return(t==null||t>i.length)&&(t=i.length),new Zt(i.subarray(e,t))},Zf=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],fn=function(i,e,t){var n=new Error(e||Zf[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,fn),!t)throw n;return n},jf=function(i,e,t,n){var r=i.length,s=0;if(!r||e.f&&!e.l)return t||new Zt(0);var o=!t,a=o||e.i!=2,c=e.i;o&&(t=new Zt(r*3));var l=function(Ne){var $e=t.length;if(Ne>$e){var D=new Zt(Math.max($e*2,Ne));D.set(t),t=D}},f=e.f||0,h=e.p||0,u=e.b||0,p=e.l,g=e.d,x=e.m,d=e.n,m=r*8;do{if(!p){f=hn(i,h,1);var M=hn(i,h+1,3);if(h+=3,M)if(M==1)p=Wf,g=Xf,x=9,d=5;else if(M==2){var A=hn(i,h,31)+257,b=hn(i,h+10,15)+4,E=A+hn(i,h+5,31)+1;h+=14;for(var y=new Zt(E),S=new Zt(19),P=0;P<b;++P)S[kf[P]]=hn(i,h+P*3,7);h+=b*3;for(var L=Fs(S),I=(1<<L)-1,F=Ji(S,L,1),P=0;P<E;){var B=F[hn(i,h,I)];h+=B&15;var v=B>>4;if(v<16)y[P++]=v;else{var U=0,k=0;for(v==16?(k=3+hn(i,h,3),h+=2,U=y[P-1]):v==17?(k=3+hn(i,h,7),h+=3):v==18&&(k=11+hn(i,h,127),h+=7);k--;)y[P++]=U}}var N=y.subarray(0,A),q=y.subarray(A);x=Fs(N),d=Fs(q),p=Ji(N,x,1),g=Ji(q,d,1)}else fn(1);else{var v=qf(h)+4,_=i[v-4]|i[v-3]<<8,T=v+_;if(T>r){c&&fn(0);break}a&&l(u+_),t.set(i.subarray(v,T),u),e.b=u+=_,e.p=h=T*8,e.f=f;continue}if(h>m){c&&fn(0);break}}a&&l(u+131072);for(var $=(1<<x)-1,oe=(1<<d)-1,fe=h;;fe=h){var U=p[Ns(i,h)&$],Ce=U>>4;if(h+=U&15,h>m){c&&fn(0);break}if(U||fn(2),Ce<256)t[u++]=Ce;else if(Ce==256){fe=h,p=null;break}else{var me=Ce-254;if(Ce>264){var P=Ce-257,de=fl[P];me=hn(i,h,(1<<de)-1)+gl[P],h+=de}var W=g[Ns(i,h)&oe],K=W>>4;W||fn(3),h+=W&15;var q=Vf[K];if(K>3){var de=dl[K];q+=Ns(i,h)&(1<<de)-1,h+=de}if(h>m){c&&fn(0);break}a&&l(u+131072);var se=u+me;if(u<q){var Me=s-q,pe=Math.min(q,se);for(Me+u<0&&fn(3);u<pe;++u)t[u]=n[Me+u]}for(;u<se;++u)t[u]=t[u-q]}}e.l=p,e.p=fe,e.b=u,e.f=f,p&&(f=1,e.m=x,e.d=g,e.n=d)}while(!f);return u!=t.length&&o?Yf(t,0,u):t.subarray(0,u)},Kf=new Zt(0),$f=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&fn(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},Jf=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function Qf(i,e){var t=$f(i);return t+8>i.length&&fn(6,"invalid gzip data"),jf(i.subarray(t,-8),{i:2},new Zt(Jf(i)),e)}var ed=typeof TextDecoder<"u"&&new TextDecoder,td=0;try{ed.decode(Kf,{stream:!0}),td=1}catch{}const nd=1262638419,id=3,rd=1/32,sd=1/8,kn=8,od=i=>Math.abs(i)<24e3?i*sd:Math.sign(i)*(3e3+2*(Math.abs(i)-24e3)),_l=i=>i>>>1^-(i&1),Br=i=>i<<16>>16;function Sa(i,e,t){if(i[0]!==225)throw Error("LAND_INDEX_CODEC");const n=e.length/3,r=i.length-16,s=new Uint32Array(16),o=new Uint32Array(16),a=new Uint32Array(16),c=new Uint32Array(16);let l=1,f=1+n,h=0,u=0,p=0,g=0,x=0;const d=(v,_,T)=>{p=p+1&15,s[p]=v,o[p]=_,a[p]=T},m=v=>{g=g+1&15,c[g]=v},M=()=>{let v=0;for(let _=0;;_+=7){const T=i[f++];if(v|=(T&127)<<_,T<128)break}return u+=_l(v)};for(let v=0;v<n;v++){const _=i[l++],T=_>>4,A=_&15;let b,E,y;if(T<15){const S=p-T&15;b=s[S],E=o[S],A===0?(y=h++,t&&(t[y*3]=b+1,t[y*3+1]=E,t[y*3+2]=a[S])):y=A<13?c[g-A&15]:A===13?--u:A===14?++u:M(),(A===0||A>12)&&m(y),d(y,E,b),d(b,y,E)}else{const S=A<14?i[r+A]:i[f++];A>13&&!S&&(h=0),b=A===15?M():h++;const P=S>>4,L=S&15;E=P===0?h++:P===15&&A>13?M():c[g-P+1&15],y=L===0?h++:L===15&&A>13?M():c[g-L+1&15],m(b),(P===0||P===15&&A>13)&&m(E),(L===0||L===15&&A>13)&&m(y),d(E,b,y),d(y,E,b),d(b,y,E)}e[x++]=b,e[x++]=E,e[x++]=y}}function ad(i,e,{x:t,z:n,w:r,h:s}){const o=new Float32Array(r*s).fill(-1e9);for(let a=0;a<e.length;a+=3){const c=e[a]*3,l=e[a+1]*3,f=e[a+2]*3,h=(i[c]-t)/kn,u=(i[c+2]-n)/kn,p=(i[l]-t)/kn,g=(i[l+2]-n)/kn,x=(i[f]-t)/kn,d=(i[f+2]-n)/kn,m=Math.max(0,Math.ceil(Math.min(h,p,x)-1e-6)),M=Math.min(r-1,Math.floor(Math.max(h,p,x)+1e-6));if(m>M)continue;const v=Math.max(0,Math.ceil(Math.min(u,g,d)-1e-6)),_=Math.min(s-1,Math.floor(Math.max(u,g,d)+1e-6));if(v>_)continue;const T=1/((g-d)*(h-x)+(x-p)*(u-d));for(let A=v;A<=_;A++)for(let b=m;b<=M;b++){const E=((g-d)*(b-x)+(x-p)*(A-d))*T,y=((d-u)*(b-x)+(h-x)*(A-d))*T;E<-1e-5||y<-1e-5||E+y>1.00001||(o[A*r+b]=Math.round((E*i[c+1]+y*i[l+1]+(1-E-y)*i[f+1])*32)/32)}}return o}function fo(i,{x:e,z:t,w:n,h:r},s,o){const a=Math.min(n-1.0001,Math.max(0,(s-e)/kn)),c=Math.min(r-1.0001,Math.max(0,(o-t)/kn)),l=a|0,f=c|0,h=a-l,u=c-f,p=l+n*f,g=i[p],x=i[p+n];return(g+(i[p+1]-g)*h)*(1-u)+(x+(i[p+n+1]-x)*h)*u}const Ea=i=>(i=Math.imul(i^i>>>15,739982445),i=Math.imul(i^i>>>12,695872825),(i^i>>>15)>>>0);function ld(i,e,t,n,r,s,o,a){const{sin:c}=Math;let l=a;for(let f=0;f<t.rows;f++)for(let h=0;h<t.cols;h++){const u=f*t.cols+h;if(!(i[e+(u>>3)]>>(u&7)&1))continue;const p=Ea(Math.imul(h+1,2654435761)^Math.imul(f+1,2246822519)),g=Ea(p+1831565813),x=t.x+(h+(p&255)/255)*t.step,d=t.z+(f+(p>>>8&255)/255)*t.step,m=c(x*.03+.52*c(d*.008))+c(d*.042+x*.031)+c(x*.012-d*.01)*.66,M=(p>>>16&255)/255<.3+m*.21,v=(p>>>24)/255,_=(3.4+4.3*(g&255)/255)*(1+m*.08)*(M?.92:1);s[l*3]=x*8,s[l*3+1]=(fo(n,r,x,d)-.12)*32,s[l*3+2]=d*8,o[l*4]=_*30,o[l*4+1]=Math.min(255,_*(1.66+.8*(g>>>8&255)/255)*(M?1.24:1)*10),o[l*4+2]=M?1:v<.56?0:v<.97?2:3,o[l*4+3]=g>>>16&255,l++}return l}class cd{offset;bytes;constructor(e,t){this.bytes=e,this.offset=t}take(e){const{bytes:t,offset:n}=this;return this.offset+=2*e,r=>_l(t[n+r]|t[n+e+r]<<8)}raw(e){return this.bytes.subarray(this.offset,this.offset+=e)}}function hd(i,e,t){const n=new DataView(i.buffer,i.byteOffset,i.byteLength),r=Array.from({length:11},(k,N)=>n.getUint32(N*4,!0));if(r[0]!==nd||r[1]!==id)throw Error("LAND_FORMAT_VERSION");const[,,s,o,a,c,l,f,h,u,p]=r,g=new cd(i,44),x=new Uint32Array(o*3),d=new Uint32Array(a*3),m=new Int32Array(s*3);Sa(g.raw(c),x,m),Sa(g.raw(l),d);const M=[new Int16Array(s),new Int16Array(s),new Int16Array(s)],v=new Float32Array(s*3);for(let k=0;k<3;k++){const N=g.take(s),q=M[k];for(let $=0;$<s;$++)q[$]=ud(q,m,$,k===1)+N($),v[$*3+k]=k===1?q[$]*rd:od(q[$])}const _=ad(v,x,t),T=[],A=g.raw(f),b=g.take(f),E=g.take(f),y=[0,1,2,3].map(()=>g.take(h)),S=[0,0,0,0];for(let k=0,N=0;k<f;k++){const q=E(k),$=y.map(()=>new Int16Array(q));for(let oe=0;oe<q;oe++,N++)for(let fe=0;fe<4;fe++){const Ce=fe===3?$[2][oe]:S[fe];S[fe]=$[fe][oe]=Br(Ce+y[fe](N))}T.push({kind:A[k],width:b(k)/100,x:$[0],z:$[1],left:$[2],right:$[3]})}const P=new Int16Array((u+p)*3),L=new Uint8Array((u+p)*4),I=g.take(u),F=g.take(u),B=g.take(u);for(let k=0,N=0,q=0;k<u;k++)N=Br(N+I(k)),q=Br(q+F(k)),P[k*3]=N,P[k*3+2]=q,P[k*3+1]=Math.round(fo(_,t,N/8,q/8)*32)+B(k);for(let k=0;k<4;k++){const N=g.raw(u);for(let q=0;q<u;q++)L[q*4+k]=N[q]}const U=g.raw(Math.ceil(e.cols*e.rows/8));if(g.offset!==i.length)throw Error("LAND_DATA_LENGTH_INVALID");if(ld(U,0,e,_,t,P,L,u)!==u+p)throw Error("CANOPY_SIZE_INVALID");return{positions:v,indices:x,coarse:d,heights:_,ways:T,origins:P,plants:L,planted:p}}function ud(i,e,t,n){const r=e[t*3]-1;if(r<0)return t?i[t-1]:0;const s=e[t*3+1];return n?i[r]+i[s]>>1:Br(i[r]+i[s]-i[e[t*3+2]])}const fd=[[-1263.28,-585.16],[-1207.28,-549.17],[-1183.56,-583.17],[-1172.8,-602],[-1181.73,-622.83],[-1178.15,-654.16],[-1194.91,-651.97],[-1224.99,-632.58],[-1240.41,-617.04],[-1263.28,-585.16]],dd=[[0,150,-3550,133.5,-3547,270.28],[150,273,-3005.25,172.56,-3549,407.76],[423,273,-3577,153.56,-3034.25,396.46],[696,501,-3008.25,183.44,-3007.5,502.85],[1197,282,-2347.5,177,-3550,413.64],[1479,285,-1684.5,147.19,-3578,423.09],[1764,516,-2345.75,194.03,-3005.5,523.33],[2280,519,-1684.25,204.31,-3006.75,516.83],[2799,273,-1023.25,232.88,-3549,419.08],[3072,270,-336.25,180.94,-3548,387.9],[3342,492,-1023,196.25,-3009.25,510.68],[3834,2778,-336.25,118.83,-3004.75,500.66],[6612,2208,-3547,116.94,-2359,397.81],[8820,3930,-3025,139,-2361.5,494.34],[12750,7896,-3549,113.19,-1686.25,411.04],[20646,16227,-3020,183.88,-1684.25,480.19],[36873,13230,-3548,149.14,-1004.5,391.31],[50103,13296,-3021,196.31,-1007,485.9],[63399,7485,-3549,166.12,-336.75,385.36],[70884,21600,-3020.5,165,-339.31,479.09],[92484,4284,-2345.5,183,-2361.75,503.08],[96768,4491,-1688.75,227.02,-2362,480.64],[101259,12003,-2356.25,233.19,-1684.06,486.08],[113262,11082,-1677.5,208.94,-1686.5,485.97],[124344,3447,-1000.75,216.38,-2360.75,498.99],[127791,8196,-340.5,172.28,-2362,504.01],[135987,9324,-1013.75,309.12,-1686.75,483.68],[145311,12657,-334,178.41,-1685,490.58],[157968,19062,-2355.88,211.28,-1007,485.53],[177030,10581,-1677.56,211.39,-1007.25,487.86],[187611,61362,-2355.25,131.22,-337.5,476.45],[248973,35310,-1677.25,153.02,-336.5,477.34],[284283,11340,-1012.56,230.08,-1007.25,482.96],[295623,12495,-334,183.03,-1007,487.64],[308118,21663,-1012.12,159.42,-339.5,478.55],[329781,47091,-334.06,134.23,-336.5,476.95],[376872,285,354.25,106.19,-3577,425.42],[377157,276,1008,132.94,-3577,420.62],[377433,504,353.5,156.05,-3007.5,510.81],[377937,501,1015.25,155.75,-3007.25,507.6],[378438,285,1667.75,155.38,-3547,423.14],[378723,270,2360.75,158.12,-3549,392.19],[378993,507,1675.25,153.81,-3008.25,518.38],[379500,495,2335,134.19,-3039,493.36],[379995,270,3020.5,136.31,-3551,387.71],[380265,165,3569,129.56,-3551,290.04],[380430,507,3021.75,146.94,-3007.5,499.93],[380937,297,3568,126.94,-3036.5,402.67],[381234,4734,328.75,137.28,-2362.5,491.96],[385968,3966,1011.75,142.22,-2362.5,504.66],[389934,17859,330.5,128.09,-1684.25,483.98],[407793,13866,1005.5,114.84,-1685.12,480.55],[421659,4218,1671.25,145.73,-2366.25,509.55],[425877,825,2348.5,152.39,-2342,503.25],[426702,4194,1690.25,152.73,-1672,502.89],[430896,951,2348.75,193.39,-1686.5,463.22],[431847,17637,333.06,129.53,-1007.25,482.38],[449484,12339,1005,156.59,-1007.5,488.03],[461823,39090,332.81,101.66,-336.5,479.47],[500913,21261,1004.25,97.09,-340.25,488.12],[522174,1794,1690,189.88,-1005,501.24],[523968,945,2349.5,311,-1025,521.19],[524913,1833,1690.25,144.38,-343.5,498.44],[526746,936,2349.5,281.75,-343,493.69],[527682,492,3022.5,166.95,-2343.75,502.37],[528174,315,3569,174.27,-2344,434.21],[528489,507,3019.25,272.09,-1686.25,511.89],[528996,312,3569,320.72,-1689.5,452.83],[529308,492,3021.25,355.38,-1025,495.25],[529800,297,3568,341.12,-995,411.47],[530097,486,3020.25,379.44,-336.5,489.47],[530583,297,3569,346,-336,407.23],[530880,16449,-3547,129.69,336.25,390.28],[547329,33300,-3020.75,121.64,336,481.22],[580629,2682,-3547,116.25,1018,415.66],[583311,10470,-3e3,118.81,1027.31,509.44],[593781,285,-3549,105.31,1670.75,410.57],[594066,516,-3005,107.56,1670.75,510.98],[594582,270,-3548,109.12,2364.25,383.91],[594852,495,-3008.25,118.86,2363.25,486.49],[595347,22284,-2355.44,123.67,336,481.69],[617631,20064,-1677.56,153.92,336,482.1],[637695,5361,-2364.25,117.62,1024.25,497.17],[643056,4773,-1677.5,128.75,1004.56,475.72],[647829,13344,-1012.25,159.86,336,483.5],[661173,13281,-334.25,126.61,336,482.2],[674454,4566,-1001.25,134.06,998.25,481.81],[679020,3792,-338.75,128.5,1014.5,478.49],[682812,996,-2361.75,130,1672.75,497.88],[683808,1785,-1683,155.2,1684.5,488.83],[685593,657,-2345.25,126.94,2347.75,500.52],[686250,924,-1685,184.56,2346,507.4],[687174,1836,-1000.5,140.19,1682.75,495.25],[689010,1800,-337.5,132.94,1685.5,497.47],[690810,936,-1021,165.12,2345,496.68],[691746,930,-338,136.19,2347.25,480.59],[692676,270,-3549,110.56,3020.5,378.79],[692946,486,-3037.25,129.3,3022.25,473.11],[693432,168,-3577,113.73,3571,308.9],[693600,297,-3037.5,121.5,3569,403.41],[693897,513,-2345,129.31,3021.75,491.85],[694410,510,-1687.25,136.06,3021.5,500.43],[694920,312,-2343.75,133.86,3569,423.14],[695232,312,-1682,138.62,3572,416.97],[695544,489,-1021.25,163.12,3021.75,495.52],[696033,486,-335,187.62,3023.5,473.83],[696519,300,-1025.25,182.12,3567,426.87],[696819,297,-335.5,193.19,3570,399.57],[697116,26118,330.81,91.47,336.25,483.64],[723234,12783,1005.25,98.7,336.25,476.7],[736017,6111,325,107.62,999.75,483.91],[742128,3471,1005.25,111.12,1016,486.32],[745599,1770,1689.5,140.91,339.75,485.39],[747369,933,2349.75,217.94,329.5,490.92],[748302,1776,1689,139.06,1018.25,494.34],[750078,948,2348.5,204.81,1014.25,500.57],[751026,1821,326,126.44,1684.75,493.92],[752847,1779,1007.75,122.31,1684.75,487.89],[754626,936,351,137.62,2345.75,500.73],[755562,924,1014,130.88,2344.25,512.82],[756486,1827,1689.5,128.69,1685.25,497.14],[758313,954,2348.75,217.44,1669,507.94],[759267,936,1671,132.75,2345.75,503.46],[760203,642,2335.5,133.06,2347.75,499.34],[760845,492,3021.75,360.69,357,495.62],[761337,303,3567,372.94,351.5,422.42],[761640,507,3023.5,298.12,1014.5,498.67],[762147,309,3569,295.19,1015.75,434.06],[762456,513,3022,258.38,1669.5,497.61],[762969,312,3565,308,1675.5,412.95],[763281,486,3025.25,171.62,2364.75,481.77],[763767,297,3569,220.31,2365.25,421.58],[764064,501,351.25,137.88,3022,496.4],[764565,498,1013.75,129.94,3020.75,493.76],[765063,303,355.25,138.38,3569,425.3],[765366,306,1013.25,119.38,3569,419.36],[765672,513,1670,137.69,3022.5,498.39],[766185,486,2364,110.94,3022.25,469.18],[766671,315,1671.25,119.31,3568,426.31],[766986,297,2363.5,108.06,3570,396.23],[767283,486,3020.25,96.94,3021.75,468.87],[767769,297,3567,168.25,3022,403.85],[768066,297,3020.75,107.31,3569,397.53],[768363,183,3569,168.31,3569,323.04],[768546,654,-7088,198.88,-7579,1713.56],[769200,1278,-4737.75,204.06,-7660,2589.67],[770478,1263,-1696,270.25,-7660,1975.65],[771741,1284,-7661,206.12,-5138,2823.49],[773025,1260,-7662,271.19,-1596.75,2346.64],[774285,2709,-5057,320.06,-5062,2517.06],[776994,3090,-1692.25,240.94,-5281,2339.32],[780084,3081,-5281,263.5,-1696.25,2339.62],[783165,1290,1154.5,281.12,-7660,3060.46],[784455,1251,5111,225.19,-7661,1907.4],[785706,651,7294,270.81,-7588,1515.2],[786357,3123,1666.5,241,-5281,2350.14],[789480,2643,5082,217.56,-5066,2442.22],[792123,2958,5257,287.06,-1690.5,2347.24],[795081,1278,7629,276,-5217,2118.87],[796359,1263,7628,263.81,-1685.25,2590.29],[797622,1284,-7662,292.38,1986,2270.85],[798906,1257,-7660,247.69,4442,2834.78],[800163,3126,-5282,251.44,1663,2359.6],[803289,2643,-5066,333.94,5076,2431.84],[805932,2958,-1691.75,252.12,5259,2358.85],[808890,645,-7336,310.56,7558,1504.51],[809535,1269,-4382.75,399.88,7628,3229.82],[810804,1278,-1522.5,329.75,7628,2911.04],[812082,2994,5257,287.06,1665.5,2334.96],[815076,2991,1665.5,216.69,5256,2341.77],[818067,2586,5083,254,5074,2419.71],[820653,1284,7631,209.56,1249,2360.84],[821937,1263,7628,239.19,5629,2507.52],[823200,1287,2006.25,206.94,7628,3393.16],[824487,1260,2766.25,204.88,7629,4132.3],[825747,645,7627,187.5,7472,1331.84]],pd=[-3480,-1960,1020,640],md=147.19,gd=275464,vd=[90,201,189,309,204,171,282,309,219,144,342,408,324,606,1158,2385,1944,1950,1095,3174,1098,1365,1929,2112,1347,1200,1980,2007,2802,1635,9018,5190,1662,1833,3183,6921,123,174,300,321,207,156,369,207,174,99,357,129,1218,1182,2625,2034,828,651,1434,777,2589,1809,5742,3123,1272,759,1185,606,348,183,309,246,312,219,348,219,2415,4890,390,1536,93,138,84,153,3270,2946,783,753,1956,1947,1110,1254,600,891,453,672,816,1032,552,510,90,210,60,93,201,270,162,144,171,192,114,159,3834,1875,1227,1119,1116,681,1272,720,1107,909,570,486,801,618,498,432,318,207,333,231,351,228,246,183,213,210,153,126,219,186,159,111,126,195,141,111,534,1140,1107,1092,1128,2355,2220,2259,1170,1095,567,2241,1959,2328,1092,1203,1122,753,1848,1989,1542,591,1161,1092,2460,1677,2160,1128,1143,621,606,477],_d=63234,xd=["stream","path","bike","track","minor","park","lane","trail","deck","main"],yd=[[372,9],[372,21],[334,7],[334,90],[334,108],[334,206],[385,3],[385,10],[385,23]],Md=[[34,0,0,-2680.26,128.62,-497.62,-2679.23,128.7,-498.75],[66,0,0,-2506.26,108.57,-137.01,-2508.69,108.55,-136.45],[71,-1,0,-2147.33,112.15,-347.03,-2149.33,112.03,-346.13],[172,0,0,-1682.5,123.19,-458.32,-1678.86,123.29,-456.45],[173,0,0,-1768.79,121.49,-477.47,-1764.17,121.6,-478.17],[174,0,0,-2093.94,112.87,-369.49,-2090.16,113.03,-371.09],[175,0,0,-2053.55,114.11,-387.01,-2049.41,114.33,-388.78],[177,0,0,-2009.65,115.57,-398.68,-2013.45,115.44,-397.11],[177,-1,0,-1977.8,115.68,-310.24,-1981.57,115.66,-308.6],[178,0,0,-1989.91,116.42,-413.7,-1985.85,116.65,-415.49],[179,0,0,-1918.82,118.34,-447.82,-1914.97,118.42,-449.45],[180,0,0,-1831.96,120.21,-465.43,-1827.87,120.27,-465.99],[182,0,0,-2318.07,108.29,-79.41,-2314.62,108.28,-81.63],[183,0,0,-2385.83,107.52,-36.26,-2382.39,107.59,-38.49],[183,-1,0,-2452.63,108.7,-149.5,-2448.55,108.74,-150.54],[184,0,0,-2509.73,108.54,-143.01,-2506.69,108.54,-143.71],[186,0,0,-2409.08,109.05,-176.77,-2405.59,109.14,-178.93],[191,0,1,-2457.14,106.99,10.34,-2453.13,106.97,7.84],[191,-1,1,-2523.69,108.4,-134.17,-2518.99,108.48,-134.92],[194,-1,1,-2635.45,104.06,118.35,-2639.89,104.02,120.76],[196,-1,0,-2699.52,126.55,-464.39,-2696.53,126.9,-467.61],[207,-1,0,-2144.68,112.21,-348.22,-2149.34,112.03,-346.12],[208,-1,0,-2377.56,116.34,-457.56,-2377.82,115.98,-453.45],[210,0,0,-2368.49,112.38,-367.91,-2369.62,112.75,-372.07],[212,-1,0,-2314.63,109.9,-238.73,-2318.07,109.86,-236.47],[235,0,0,-1765.18,121.49,-471.84,-1769.68,121.41,-471.12],[235,-1,0,-1753.68,121.44,-362.96,-1758.09,121.28,-362],[273,0,0,-2523.74,108.74,-140.9,-2520.6,108.54,-141.38],[274,0,0,-2443.03,106.84,1.44,-2440.42,106.91,-.26],[274,-1,0,-2508.72,108.55,-136.44,-2505.7,108.58,-137.14],[294,-1,0,-2040.86,120.21,97.26,-2043.8,120.1,95.36],[300,0,0,-2723.72,124.14,-450.74,-2721.26,124.34,-453.31],[301,0,1,-1732.45,122.35,-359.46,-1736.54,122.07,-358.52],[309,0,1,-2269.38,109.88,-193.74,-2267.17,109.88,-189.58]],Sd=[{edge:[[-2383.7,-723.3],[-2327.9,-769.4],[-2286.5,-813.6],[-2197.8,-851.3],[-2108.6,-947],[-2069,-1000.7],[-2047.3,-1047],[-2031.4,-1081.1],[-2010.9,-1035.5],[-2025.5,-1015],[-2037.8,-992.3],[-2034.7,-962.4],[-2026.3,-941.8],[-2029.8,-913.9],[-2028,-885.6],[-2028,-871.2],[-2033.6,-857.4],[-2049.5,-837.6],[-2065.8,-807.8],[-2068.7,-778.1],[-2075.1,-752.7],[-2094.5,-725],[-2113.6,-690.2],[-2134.3,-661.9],[-2170,-629.8],[-2206.2,-619.7],[-2223.6,-621.6],[-2238.2,-615.8],[-2241.5,-587],[-2252.6,-588.4],[-2261.9,-601],[-2270.3,-617.3],[-2291.6,-623.6],[-2312.7,-625.3],[-2383.7,-723.3]],level:128.45},{edge:[[-1742,380.7],[-1710.8,389],[-1685.9,402.8],[-1671.6,414.7],[-1672,440.4],[-1674.5,454],[-1673.2,461.3],[-1704,515.3],[-1716.1,517.2],[-1728.2,514.1],[-1750.9,495.9],[-1767.2,470.7],[-1778.1,451.8],[-1773.7,400.2],[-1770.5,395.7],[-1742,380.7]],level:118.72},{edge:[[-3569.7,-520],[-3541.3,-518.2],[-3503.7,-520.4],[-3492,-527.9],[-3474,-542.4],[-3462.2,-545.8],[-3447.7,-541.1],[-3452.5,-529.1],[-3469,-510.3],[-3503.3,-485.8],[-3547.2,-459.4],[-3555.6,-456.5],[-3566.3,-466.5],[-3579.1,-482.8],[-3585.4,-489.7],[-3569.7,-520]],level:134.53}],Ed={park:{metres:497,minutes:2,edges:[[332,169,204],[333,0,78],[341,66,6],[157,0,6],[311,0,8]]},poet:{metres:3305,minutes:8,edges:[[332,169,204],[329,0,179],[330,0,56],[339,352,0],[386,193,0],[335,1,13],[385,29,0],[372,57,0],[371,2,0],[370,126,125],[191,48,25],[310,0,9]]},craft:{metres:2931,minutes:6,edges:[[332,169,204],[329,0,179],[330,0,56],[339,352,0],[386,193,0],[335,1,13],[385,29,14],[309,0,13]]},estate:{metres:2531,minutes:6,edges:[[332,169,204],[329,0,179],[330,0,56],[339,352,0],[386,193,183],[334,436,196]]}},wd=[334,370,371,372],Td=JSON.parse("[[-3508.5,657.9,134.3,14.3,-7.5,9,4,1,118.09],[-3554.2,690.7,18.4,16.5,173,9,4,1,117.47],[-3473,618.9,28.2,23.5,-6.5,9,4,1,119.06],[-3516,604.9,42.6,26.4,170.8,9,4,1,122.81],[-2067.2,50.3,70.6,18.9,36.7,22,4,1,113.91],[-2039.6,15.9,70.6,18.9,36.7,22,4,1,113.94],[-2011.4,-18.4,70.6,18.9,36.7,22,4,1,117.97],[-1982.6,-54.1,70.6,18.9,36.7,22,5,1,122.47],[-1959.9,-85.8,70.6,18.9,36.7,22,4,1,127.62],[-1903.1,448.2,146,34.5,93.9,6,1,1,127.84],[-2128.6,392.3,33.7,10,178.6,8,4,0,129.59],[-2018.4,325.4,43.8,17.7,163.8,8.7,2,1,127.78],[-2850.5,3.6,35.9,29.8,-69.5,9,4,1,107.41],[-2807.9,-12.4,50.8,18.7,20.8,9,4,1,108.97],[-2851.6,35.9,97.5,15.6,20,9,1,1,107.12],[-2800.9,75.4,29.9,9.3,-72.3,9,2,1,103.59],[-2927.2,46.7,26.7,22.1,110.7,4.5,4,0,104],[-2866.9,-260,45.5,9.4,134.6,22,1,1,120.88],[-2837.2,-292.3,17.8,13.7,-45.7,4.5,1,0,116.22],[-2757.1,-251,27.7,11.3,44,4.5,2,0,116.25],[-2532,-155,12,8,4,4,4,1,109.13],[-2528,-145,6,5,2,4,0,0,108.84],[-2492,-157,12,9,-12,6,4,1,108.78],[-2471,-157,10.1,5.9,-11,6,5,1,108.99],[-2450,-168,11,10,-14,7,5,0,109.75],[-2526,-124,15,7,69,3.8,2,0,108.25],[-2433,-149,13,8,-18,3.8,4,0,109.44],[-2420,-108,6.8,4.8,-24,5.4,5,1,108.81],[-2414,-133,13,7,-3,4,4,0,109.59],[-2415,-149,13,9,18,5,0,0,109.62],[-2418,-118,12,8,15,4.5,0,0,109.15],[-2458,-56,15,10,-29,5,4,1,107.34],[-2440,-67,12,12,-30,4,3,0,107.47],[-1998,-473,11,7,-20,4,6,0,120.22],[-2019,-463,20,6,-5,4,4,0,120.56],[-2005,-449,11,8,-4,4,7,0,119.56],[-2005,-430,16,7,-6,4.3,0,0,119.39],[-1918,-512,14.3,10.1,-1,5.5,3,0,120.53],[-1903,-512,8,9,0,3.8,4,0,120.69],[-1914,-496,17,9,6,4.2,0,0,119.72],[-1898,-495,8,8,-5,3.8,5,0,119.82],[-1887,-495,9,9,4,4.2,2,0,120.25],[-1916,-481,6.8,5.4,-69,3.7,2,0,119.16],[-1910,-460,10.2,6.1,-17,5,5,1,118.66],[-1892,-481,15,8,-14,4,2,0,119.16],[-1885,-467,17,8,-21,4,0,0,118.44],[-1871,-481,12,9,-4,5,0,0,119.88],[-2290,-266,17,10,-26,4.5,3,0,111.97],[-2286,-285,14,8,-28,4,3,0,113.25],[-2200,-340,11,9,-28,5,1,1,117.16],[-2196,-363,23,10,36,7,5,0,117.94],[-2193,-328,6.7,5,-30,4.1,0,0,113.25],[-2125,-365,23,8,-27,5,5,0,115.56],[-2079,-225,11,7,15,5,4,0,115.44],[-2610,-527,32,21.8,53,14,2,0,130.88],[-2606,-494,38.6,21.8,-39,12,2,0,129.88],[-2548,-153,16,6.6,-8.8,3.15,2,0,109.44],[-2598,-137,14.1,6.8,-16.2,4,1,0,108.91],[-2615,-139,15.1,6.6,-2.8,4,4,1,109.31],[-2633,-135,11.2,8.2,-12,6.5,3,0,109],[-2649,-132,10.2,9.3,-19.5,6.5,3,0,109.22],[-2681,-124,9.5,9.6,-8.6,3.15,2,0,109.31],[-2710,-117,14.1,8.6,-11.6,3.6,7,0,108.09],[-2741,-110,13.2,9.5,-8.1,3.6,5,0,106.66],[-2761,-104,11.8,7.5,-11.4,4,4,1,106.28],[-2794,-92,11,8.3,-16.7,3.15,5,1,105.66],[-2427,-180,12.2,8.8,-8.3,3.6,3,0,109.7],[-2444,-195,9.9,7.3,-11.5,3.15,5,0,109.97],[-2453,-219,13.5,9.7,-12.8,3.15,5,0,110.38],[-2473,-200,11.8,7.7,-20.7,3.15,2,0,110.41],[-2511,-233,12.6,9.2,-15,3.15,4,0,109.59],[-2460,-256,15,6.4,-18.1,5.7,5,0,110.72],[-2450,-276,13.3,9.6,-19.6,3.15,5,0,110.94],[-2521,-333,15.5,7.9,-7,3.15,3,0,111.78],[-2547,-334,8,4.6,-18.7,3.15,4,1,112.47],[-2560,-308,12.6,6.3,-17.8,6.5,4,0,111.68],[-2539,-302,10,8.1,-1.8,3.6,3,0,110.84],[-2555,-120,16,8.3,-24.8,3.15,0,0,108.03],[-2602,-109,14.7,8.8,-16.4,3.6,2,0,108.03],[-2626,-108,9.3,7.9,-32.1,3.6,2,0,108.03],[-2672,-72,10.5,8.9,-22.8,6.5,5,1,107.06],[-2662,-52,13.1,7,-15.7,3.15,4,0,107.02],[-2638,-67,15.5,6.7,-17,4,5,1,107.53],[-2620,-86,9.6,9.2,-16,5.7,4,1,107.58],[-2602,-80,13.4,7.5,-15.9,6.5,3,0,107.22],[-2645,-38,10.5,7.4,-26.6,3.15,6,0,107],[-2630,-15,10.9,8.6,-32,3.6,5,0,107.19],[-2606,-28,14,7.6,-18.4,3.15,5,0,106.5],[-2567,-19,12.9,9.3,-25.4,3.6,5,0,106.62],[-2545,-21,12.1,6.6,-21,3.15,5,0,106.91],[-2572,-51,10,5.7,-32,3.15,5,1,106.91],[-2599,-8,10.1,6.5,-14.6,3.15,4,0,106.19],[-2568,8,12.8,8.1,-20.9,3.15,0,0,106.11],[-2547,17,12.6,7.3,-28.3,3.15,6,1,106.38],[-2537,33,16,8.7,-26.5,3.15,2,0,106.47],[-2550,49,14.3,8.9,-26.3,3.15,1,1,105.72],[-2606,61,8.6,5.5,-22.4,3.15,5,0,104.69],[-2640,50,10.2,7.9,-18.8,4,2,0,104.53],[-2664,77,15.7,8.6,-16.3,4,5,0,102.97],[-2664,94,10.8,9.4,-27.5,3.15,5,1,103.06],[-2694,73,13.3,6.5,-17.9,3.6,3,0,103.62],[-2735,91,9.6,4.9,-25.5,3.15,4,0,103.16],[-2767,64,12.9,8.1,-27.8,5.7,3,0,104.16],[-2741,-39,12.3,9.1,-11,3.15,4,0,106.53],[-2704,4,13.2,6.8,-23.7,3.15,1,0,104.74],[-2726,21,11.2,6.2,-15.8,6.5,2,0,104.95],[-2652,2,9.9,7.3,-20.3,3.6,3,0,106.43],[-2432,-138,14.5,7.9,-23.4,3.6,4,0,109.72],[-2394,-153,10,7.3,-34.9,3.15,5,0,109.44],[-2386,-170,14.9,8.7,-24.9,6.5,0,0,109.62],[-2361,-183,9.3,7.9,-39.6,3.15,4,0,109.81],[-2335,-207,12.6,7.4,-42.2,3.15,5,1,110.28],[-2315,-224,10.5,6.2,-31.9,6.5,3,0,110.11],[-2392,-134,9.9,8.9,-27.4,3.15,5,0,109.34],[-2376,-147,10,6.3,-34.7,6.5,3,0,109.28],[-2352,-160,9.9,6.7,-31.5,4,4,0,108.84],[-2325,-178,15.3,8.7,-29.4,3.6,2,0,108.62],[-2399,-85,14.5,7.1,-37,3.6,3,0,108.53],[-2420,-49,11.2,7.2,-32.1,3.6,6,0,107.34],[-2495,-12,13.1,7.8,-31.5,3.15,2,0,109.06],[-2496,5,15.2,9.7,-36.1,6.5,2,0,108.84],[-2457,26,10.1,6.5,-25.6,4,3,0,107.09],[-2518,18,11.8,7.8,-30.8,4,5,0,107.87],[-2630,71,13.3,7.2,-41.9,4,3,0,103.59],[-2710,123,14.7,8.7,-27.1,3.15,5,1,103.72],[-2725,151,10.9,8.7,-42,5.7,5,0,103.12],[-2754,171,9,6.3,-42.7,3.6,5,0,102.38],[-2795,185,11.9,8.3,-36.9,3.15,5,0,103.47],[-2901,263,12.8,6.4,-26.7,4,2,0,105.16],[-2921,225,15.6,7.7,-38.4,4,6,0,102.03],[-2942,170,12.5,6.6,-35,3.6,1,1,102.03],[-2744,-169,9.2,6.6,11,3.6,5,0,108.94],[-2723,-192,9.5,6.6,5.7,3.15,5,0,111.97],[-2670,-191,12.5,8.9,16.4,3.15,2,0,109.88],[-2640,-194,10.8,8.1,1.8,5.7,0,0,109.72],[-2623,-195,13.4,6.6,17,5.7,5,0,109.88],[-2609,-207,15.3,7.3,13.9,6.5,5,0,110.41],[-2583,-194,10.1,7,-3,3.6,4,1,109.72],[-2562,-189,10.7,6.2,15.7,5.7,4,0,109.62],[-2545,-195,13.1,7.9,13.1,3.6,2,1,109.47],[-2529,-208,11.1,7.9,-0.9,3.6,3,0,109.5],[-2529,-232,11.5,9.7,-2.5,3.6,1,1,109.91],[-2584,-158,12.6,7.2,2.4,3.15,3,0,109],[-2676,-147,13.9,7.6,11.5,4,5,1,109.25],[-2742,-141,14.2,6.5,12.7,3.15,5,0,107.25],[-2771,-140,14.9,9.2,0.3,3.6,1,1,106.31],[-2760,-190,11.3,7.4,13.9,3.6,5,0,109.72],[-2758,-220,13.4,6.8,-2,3.6,5,0,113.03],[-2746,-214,9.5,6.3,5.9,3.6,5,0,114.09],[-2736,-241,12.9,5.7,1.9,3.15,1,0,117.16],[-2706,-248,15.4,9.2,9.5,4,5,0,116.22],[-2695,-218,9.9,8.1,16.2,4,0,0,113.81],[-2649,-225,16,9.5,18.9,4,2,0,110.97],[-2618,-251,15.2,8.2,11.5,4,4,0,112.28],[-2587,-253,14.4,6.1,16.2,4,0,0,111.81],[-2563,-256,12.4,7.2,17.4,4,4,0,111.28],[-2556,-278,11.7,7,5.2,3.15,0,0,111.13],[-2580,-288,15.8,9.3,11.3,3.15,2,1,111.47],[-2605,-272,13.8,8.8,-2.2,5.7,0,0,112.22],[-2651,-279,8.5,7.4,0.2,3.6,5,0,114.56],[-2685,-284,12,8.3,11.9,3.6,5,1,116.94],[-2696,-320,12.5,8.9,17.9,3.6,4,0,119.66],[-2677,-309,15.9,6.9,7.3,3.15,2,0,117.47],[-2659,-330,11.2,6.4,16.2,5.7,4,0,115.75],[-2649,-301,15.7,6.5,-1.3,3.6,3,0,115.58],[-2599,-310,12.8,9.7,18.5,4,5,1,112.16],[-2584,-308,12.3,8.5,16.2,3.15,5,1,111.84],[-2635,-362,15,7.2,14.6,4,6,1,116.28],[-2608,-375,9,6.7,8.5,4,5,0,115.03],[-2578,-375,12.2,9.1,13.2,3.6,7,1,115.09],[-2548,-373,15.2,8,2.9,5.7,1,0,114.97],[-2529,-393,13.3,9.4,13.9,5.7,5,0,114.59],[-2500,-394,15.7,9.4,18.1,3.15,3,0,113.16],[-2532,-416,10.7,7.2,-1.1,3.6,3,0,115.29],[-2520,-449,10.5,7.7,2.1,3.6,5,1,115.03],[-2444,-419,9.5,7.3,12.8,5.7,0,0,111.47],[-2424,-432,15.4,6.6,1.9,3.6,2,0,110.81],[-2441,-388,12.7,9.7,12,3.15,4,0,110.56],[-2462,-404,11.3,7.6,5.8,3.15,5,1,112.28],[-2417,-451,10.4,7,11.8,4,4,0,111.78],[-2358,-276,14.5,7.7,-24.4,4,5,0,113.81],[-2378,-249,11.3,8.2,-40.7,4,3,0,112.47],[-2361,-232,15.9,9,-36.7,3.6,2,0,112.12],[-2399,-280,15,8.5,-19,3.6,3,0,111.88],[-2419,-296,14.1,7.2,-28.9,5.7,5,0,111.22],[-2414,-264,15.7,7.1,-24.7,4,0,0,111.53],[-2418,-314,10.3,7.8,-38.7,3.15,0,0,110.5],[-2400,-318,13,6.7,-28.4,3.6,1,1,109.95],[-2260,-288,14.8,8.4,-28.7,4,6,0,113.12],[-2237,-309,9.6,8.2,-32.8,6.5,2,0,113.88],[-2209,-324,10.9,6.3,-38.5,3.15,4,0,116.06],[-2167,-352,9.6,9.2,-32.8,4,6,0,116.09],[-2118,-386,11.8,7,-26.5,3.6,6,0,117.31],[-2070,-398,11.5,8.9,-35.2,3.6,5,0,116.53],[-2023,-411,9.7,8.8,-30.8,3.6,0,0,117.5],[-2083,-416,11.9,7.9,-27.8,3.6,5,0,118.53],[-2061,-445,8.7,6.4,-34.8,4,5,0,120.66],[-2055,-475,9.7,9.1,-19,3.15,5,1,126.25],[-2042,-484,14.1,6.3,-39.4,3.15,5,1,127.94],[-1997,-509,12.2,9.3,-20.2,3.6,6,0,121.56],[-2041,-420,10.6,5,-22.6,3.6,5,0,117.94],[-2126,-407,14.8,8.2,-38.8,4,0,0,119.03],[-1860,-472,9.8,6.7,-16.6,5.7,4,0,119.75],[-1846,-469,12.6,5.1,-11.8,3.6,5,0,119.86],[-1802,-486,14.2,7.7,-15.6,3.6,5,0,124.81],[-1774,-492,9.4,9.7,-13.7,3.6,3,0,123.25],[-1746,-491,14.6,9.4,-15.8,3.6,1,1,122.8],[-1716,-490,12.1,8.9,-13.2,4,4,0,123.94],[-1685,-473,11.1,8.2,-8.4,3.6,4,0,123.59],[-1650,-463,13.1,7.5,-5,4,6,0,123.19],[-1636,-441,10,6.5,-4.6,3.15,1,0,123.34],[-1593,-419,9.4,9.5,-14,3.15,5,1,124.84],[-1612,-439,12.4,6.8,-17.2,3.6,3,0,124.22],[-1668,-513,14.9,8.4,-8,3.6,5,1,124.88],[-1718,-523,11.1,6.5,-4.7,3.15,0,0,124.59],[-1818,-493,15.5,7.6,-13.5,3.6,0,0,125.72],[-1867,-496,15.5,9.6,0.3,3.15,2,1,121.06],[-1874,-517,10,6.3,-1.9,3.6,3,0,122.34],[-1924,-566,11.3,7.5,-14.3,3.6,5,0,123.38],[-1891,-556,10.8,8.6,-1.7,4,5,0,126.44],[-1857,-545,13.9,9.6,-4,3.6,5,0,126.5],[-1835,-551,14.4,8.6,-19.8,4,5,0,126.88],[-1810,-596,14.5,7,-13.1,3.6,5,0,131.56],[-1982,-583,15.3,6.8,-3.5,5.7,5,0,126],[-1993,-608,13.5,8.5,-0.5,6.5,5,0,129.97],[-1951,-599,13.9,6.3,-18.5,3.15,3,0,126.19],[-1909,-586,15.9,7.8,-19.8,3.15,0,0,129.06],[-2054,-546,13,8.5,-2.6,4,5,0,140.28],[-2014,-542,15.4,8.4,-13.7,3.15,0,0,126.22],[-2976,-359,10.3,9.6,33.2,3.6,0,0,142.88],[-2958,-399,12.2,9.5,38.7,3.6,2,0,131.41],[-2928,-380,14.4,8.2,21,5.7,4,0,125.81],[-2887,-378,15.5,7.3,31.4,3.15,3,0,118.53],[-2850,-401,15.8,6.5,42.1,4,1,0,117.91],[-2686,-403,10.3,6.5,26.7,3.15,4,0,121.78],[-2658,-380,12.5,8.6,25,3.6,6,0,118.03],[-2627,-447,9.1,4.8,38.5,3.6,7,0,125.88],[-2665,-471,13.2,8.4,24.5,3.6,4,0,128.84],[-2707,-509,10.8,9.3,25.2,3.6,5,0,127.69],[-2661,-546,10.2,8.2,27.8,3.15,6,0,132.34],[-2640,-570,12.9,6.5,23.5,4,5,0,133.5],[-2544,-612,15.4,8.9,42.8,3.6,7,0,129.44],[-2786,-555,13,9,31.9,3.6,3,0,137.22],[-2765,-571,15.8,7.4,39.9,5.7,7,1,137.47],[-2734,-591,9.2,6.2,22.3,4,4,1,136.25],[-2688,-616,13.4,7.5,27.2,5.7,5,0,142.03],[-2586,-457,12.4,6.1,25.1,6.5,2,0,127.88],[-2600,-475,11.6,7.4,31.6,3.15,2,0,129.19],[-2570,-431,11.2,6.1,26,3.6,4,0,122.16],[-2531,-465,11,7.2,22,4,4,0,117.03],[-2563,-479,14.1,6.9,33.8,3.15,1,0,126.5],[-2500,-512,12,7.3,42.6,4,5,0,114.66],[-2459,-567,12,6.9,39.3,4,2,1,114.22],[-3000,-13,9.5,6.3,-26.7,4,5,0,105.53],[-2906,-31,9.4,7.6,-14.1,4,1,1,104.84],[-2878,-49,15.9,7.3,-18.5,4,4,0,105.09],[-2903,-75,10.4,9.1,-22.9,6.5,4,1,108.01],[-2920,-106,13.4,7,-14,3.15,0,0,109.91],[-2931,-178,10.4,7.4,-17.4,3.6,5,1,117.62],[-2916,-171,13.5,6.5,-20.7,3.6,0,0,118.12],[-2901,-221,11.8,8.4,-19.9,4,5,1,120.06],[-3108,7,11.8,6.9,-13.5,3.15,4,0,109.16],[-3152,12,10.6,9.3,-26.1,3.15,1,0,118.56],[-3164,-34,14.7,8.1,-26,3.15,1,1,119.03],[-3207,-56,12.5,7.7,-24,6.5,3,0,128.34],[-3231,-49,12.7,9.5,-22.8,3.15,3,0,134.41],[-2980,83,13.5,8.6,-32.7,5.7,5,0,100.91],[-2963,101,13.4,7.2,-30.3,4,4,0,101.41],[-2972,137,14.6,6.2,-27.1,3.15,5,1,102.06],[-2966,156,14.3,7.9,-26.8,3.6,4,0,102.53],[-2968,182,15.4,6.3,-31.5,4,3,0,102.97],[-2880,195,12.4,7.7,-19.1,4,5,0,101.81],[-2850,194,14.1,9.4,-13.4,4,5,0,102.31],[-2866,155,13.8,9.4,-13.2,3.6,5,1,102.19],[-2907,133,9.5,6.3,-20.8,6.5,1,0,101.59],[-2848,142,13.3,7.4,-17.9,6.5,0,0,102.28],[-3005,195,15.8,8.1,-18.4,5.7,2,0,101.5],[-3047,289,9.4,8.5,-26.6,4,1,0,97.44],[-3072,311,12,6.3,-29.8,4,6,0,96.44],[-3058,396,15.2,8.7,-17.7,3.15,4,0,107.56],[-3064,413,12.6,7.3,-24.6,3.6,5,0,108.56],[-2850,399,15.4,9.2,-28,3.15,4,0,130.22],[-2844,427,12.9,6.4,-26.1,3.6,5,1,124.62],[-2730,498,11.6,9.1,-16.6,4,1,0,142.03],[-2676,475,10.8,8.2,-19.1,3.6,5,1,132.09],[-2637,559,10.8,8.1,-18.4,6.5,4,0,138.69],[-2122,-122,15.5,9.7,31.2,4,5,0,126.56],[-2164,-89,9.5,7.9,18.7,3.6,2,0,115.12],[-2073,-168,13.3,6.5,20.7,3.6,5,0,124.25],[-2041,-179,14.9,7.7,29.5,3.15,3,0,123.91],[-2018,-211,9.6,9.5,32.1,3.6,5,1,122.09],[-1995,-136,11.5,8.6,19.6,3.15,2,1,134.53],[-1749,-280,14.5,8.8,16.7,3.6,2,0,144.31],[-1714,-297,12.6,7.2,29.1,3.6,7,0,146.84],[-1665,-284,13.9,6.8,31.5,3.15,3,0,145.56],[-1649,-302,14.6,8,35.9,6.5,4,0,140.53],[-1629,-293,14.5,9.2,21.1,5.7,7,0,147.84],[-1599,-284,9.5,8.7,34.2,3.15,0,0,155.78],[-1577,-279,13.4,9.6,19.2,4,3,0,154.31],[-1578,-208,13.7,7.1,33.8,4,4,0,149.84],[-1581,-179,11.7,7.7,22.2,3.6,5,0,150.69],[-1623,-217,11,8.3,35.5,3.6,0,0,151.91],[-1680,-198,11.7,9.7,15,3.6,3,0,144.5],[-1783,-230,11.5,7.5,36.9,3.15,3,0,128],[-1799,-258,13.2,7.1,35.1,3.15,0,0,123.38],[-2091,127,11.5,6.8,33.4,3.15,2,1,123.03],[-2058,132,13.8,8.2,21.5,3.15,6,0,132.41],[-2051,168,9.4,7.6,36.7,3.6,7,0,136.31],[-2023,176,12.6,8.9,32.5,3.6,6,0,134.91],[-1994,171,13.3,7.4,21.8,3.15,4,0,130.59],[-1895,172,15.1,9.2,16.6,3.6,3,0,122.41],[-1831,183,15.8,7.9,18.3,4,5,0,123.75],[-1809,224,15.8,7,33.9,3.15,5,1,125.69],[-1726,176,15.6,6.4,34.6,3.15,5,0,131.25],[-1699,179,10.3,7.3,21,4,2,0,129.97],[-1607,236,12.8,8.7,20.2,6.5,0,0,131.91],[-1568,213,13.2,9.7,18.5,3.15,4,0,137.03],[-1602,136,11.7,9,19.9,3.15,5,0,143.78],[-1656,121,10,9.4,30.2,3.6,6,0,134.75],[-1703,99,13.8,6.7,16.7,5.7,4,1,132.88],[-1762,81,15.9,6.4,28.6,6.5,2,1,128.25],[-1958,259,12.1,6.9,16.3,5.7,3,0,126.81],[-2021,292,13.9,8.2,30,3.6,6,1,126.84],[-2100,281,10.4,8.2,18.9,3.15,3,0,134.5],[-2098,243,11.4,6.6,22.4,3.15,4,0,126.19],[-1850,295,12.4,9,20.2,3.15,6,0,122.84],[-1793,322,6.5,5.3,16.1,4,4,0,120.94],[-1763,308,11.6,8.3,19.4,3.15,4,0,121.81],[-1722,343,13,8,32.1,3.6,3,0,121.25],[-1628,392,11.3,7.9,28.1,3.15,5,0,124.03],[-1597,424,12.9,8.7,16.4,3.15,4,0,126.19],[-1609,471,15.3,7,19,3.15,3,0,124.12],[-1546,463,10,8.8,35.4,3.15,4,0,133.59],[197,315,12.3,8.2,-18.7,3.15,4,1,94.84],[224,334,14.2,8.2,-19.6,4,1,1,89.38],[248,321,15,9.2,-16.2,3.6,4,1,88.91],[265,350,9.6,6.7,-21.6,3.15,3,0,87.06],[239,370,16,8.6,-12.6,3.6,2,0,87.72],[269,375,14.4,7.2,-8,3.6,0,0,87.25],[304,308,13.7,6.1,-10.5,3.15,0,0,85.78],[233,414,15.2,8.2,-10.4,3.15,4,0,92.47],[275,448,10.7,8.3,-19.1,6.5,7,1,89.09],[212,508,13.7,7.6,-18.3,3.6,1,1,96.88],[260,572,11.3,8.9,-15.7,5.7,3,0,84.06],[201,602,10.8,8.4,-17.7,5.7,2,0,93.5],[765,544,10.7,8.4,-5.3,3.6,4,0,102.03],[795,598,11.9,8.1,-12.5,3.6,1,1,90.44],[840,564,11,7.4,-9.6,4,3,0,86.29],[811,454,13.5,9.7,-3.1,3.15,6,0,95.31],[923,411,16,8.7,-16.5,3.6,0,0,77.72],[977,411,12.8,7.9,-12,5.7,3,0,78.22],[951,360,10.3,8.5,-13.1,5.7,7,0,78.03],[924,350,12.6,7.6,-9.7,3.15,1,1,77.53],[886,329,14.3,9.4,-9.9,3.15,0,0,76.69],[-2423,-524,40,16,2,7,4,0,114.41],[-3070,-46,40,28,-5,8,4,0,110.84],[-2306,-211,21,9.2,61,3.5,5,0,109.69],[-1729,-234,45,13,47,5,5,0,147.88],[-1664,-564,51,9,18,4,5,0,127.84],[-1656,-581,65,10,18,4,5,0,128.47],[-1777,-590,26,10,8,6,0,0,135.12],[-2441,177,47,14,47,7,5,0,109.28],[-3218,-26,32.8,17.6,22,6,7,0,133.84],[-2204,513,110,42,0,7,0,0,129.12],[-2261,606,86,54,0,7,4,0,124.16],[-1882,568,102,22,0,8,4,0,118.16],[-1877,616,102,20,0,8,6,0,114.41],[-1875,649,103,23,0,8,6,0,113.06],[-2032,690,87,38,0,6,4,0,119.84],[-2459,-103,10.9,7.6,-34,4.5,1,1,108.41],[-1913,-468,7.5,8.2,-31,5,5,1,118.83],[-2004,-491,15,11,4,4.5,1,1,121.12],[-2008,-439,9.5,7.5,4,5.3,1,1,119.46],[-2077,-75,56,13,45,14,5,1,131.44],[-1876,-25,54,14,43,19,1,1,135.06],[-2720.9,-65,11.1,7.6,-18.3,6.6,2,0,107.59],[-2595.9,-48.8,10.9,7.6,-5.6,4.2,3,0,106.66],[-2685.7,40.6,9.1,7,-10.9,3.85,0,0,104.62],[-2755.2,4.1,10.4,6.1,-18.7,3.85,4,0,105.19],[-2661.5,-94.6,15.1,5.6,70.1,3.85,5,1,107.72],[-2528.9,-6,14.8,8.5,-5.1,3.3,1,1,107.44],[-2460.6,55.1,8.3,9.4,-8,3.85,1,1,112.25],[-2558.6,-36.2,10.7,5.7,83.9,4.2,5,0,106.62],[-2718.7,-45.2,10.4,8,-8.2,3.85,2,0,107.03],[-2514.9,-26.2,14,9.3,-2.1,3.85,5,0,108.31],[-2472.9,105.4,13.9,7.9,-9.5,3.85,1,1,119.97],[-2770.1,-69.9,9,6.1,-2.6,3.3,5,0,105.25],[-2665.5,30.1,8.3,7.6,-12.4,3.3,2,1,105.31],[-2589.8,-66.2,8.7,8.5,78.2,3.3,1,1,107.19],[-2682.4,112.7,11.4,8.2,-5.5,6.6,5,1,103.66],[-2751,102.1,14.7,6.5,-2.7,4.2,4,1,103.41],[-2557.4,-97.1,14.5,7.8,-5,3.85,5,0,107.12],[-2639.2,-2.8,11.6,8.5,-15.3,4.2,5,0,106.97],[-2609.5,30.9,13.2,9.6,-8.7,4.2,5,0,105.59],[-2730.5,-26.7,8.9,5.8,-13.3,4.2,4,0,106.17],[-2654.2,-14.3,9.8,6.7,86.2,6.6,5,1,106.5],[-2624.6,92.9,12.7,7.9,71.5,6.6,2,0,103.47],[-2657.3,-67.8,13.7,9.1,74.4,3.3,5,1,107.22],[-2416,52.7,12.5,6.6,-15.4,3.85,5,0,121.53],[-2438.9,48.7,9.3,7.7,-8.8,4.2,3,0,115.19],[-2674.9,46.8,10.8,6.9,-13.9,3.3,5,0,104.62],[-2491.5,68.3,8.9,8.7,78.8,3.85,1,0,110.97],[-2579.5,30,8.6,8.9,70.2,3.3,4,1,105.49],[-2670.5,55.7,8.7,5.8,-17.4,6.6,1,1,104.31],[-2647.9,67.6,11.6,8.7,-13.3,7.1,3,0,103.47],[-2715.5,48.6,13.2,6.2,-14.9,6.6,3,0,104.16],[-2489.6,50.1,10.4,8.9,-3.9,3.3,5,1,108],[-2777.1,-29.9,9.9,9.2,-4,7.1,2,0,106.22],[-2541.1,-110.5,9.4,5.9,-12,3.3,0,0,107.79],[-2581,76.4,12.2,9.1,-19.7,3.3,5,0,104.81],[-2774.7,-18,8.3,9.3,84.8,4.2,4,0,105.94],[-2665.4,-5.7,9,5.9,-7,6.6,1,0,105.97],[-2585.7,-147.6,9.2,6.7,-14.9,7.1,5,0,108.88],[-2621.8,-2.2,14.9,8.4,-5.2,3.3,5,0,106.81],[-2743.4,61.3,14.5,5.8,-13.7,3.85,5,1,103.72],[-2717.9,96.5,12.8,7.4,-12.2,6.6,5,0,103.28],[-2437.1,60.4,11.4,8.6,-16.5,4.2,5,1,120.47],[-2739,-72.9,8.6,7,-18.2,3.85,5,0,107],[-2517.8,74,9.6,8.3,-13.1,3.3,3,0,108.41],[-2579.1,108.4,10.6,6.1,-8.2,4.2,4,1,104.45],[-2427.4,30.2,9.1,6.2,84.8,3.3,4,0,110.94],[-2687.9,82,8.8,9.2,-15.6,7.1,3,0,103.16],[-2464.5,39.4,9.3,7.8,-13.1,3.3,6,1,107.88],[-2536.4,90.3,10.4,5.9,-4,6.6,1,0,106.34],[-2636.4,29.5,13,5.7,-15.4,3.85,2,0,105.94],[-2602.6,-92.9,9.7,7.6,-4.4,3.85,4,1,107.56],[-2496.5,97.6,8.3,8.4,-6.6,3.3,4,0,112.53],[-2720.2,10.9,10.6,8.2,-8,3.3,5,1,105.3],[-2435.2,75.9,13.8,7.3,82.5,3.3,7,1,126.31],[-2736.5,-121.2,9,8.7,86.8,4.2,5,1,106.79],[-2653.1,-144.4,12.3,8.1,-15.2,4.2,5,1,109.69],[-2601.9,-68.4,9.9,7.4,-9.4,6.6,3,0,107.19],[-2703.7,27.3,14.7,7.3,-7.1,3.85,5,1,104.53],[-2511,96.6,12.4,7.7,-8.6,6.6,4,0,109.53],[-2499.1,-34.1,11.5,7.1,-18.4,4.2,2,1,108.55],[-2622.6,40,13.1,5.6,84.8,4.2,7,1,105.19],[-2780.6,71.2,8.6,6.6,77.5,3.3,4,0,103.78],[-2692.1,60.8,9.5,6,-15.2,4.2,5,0,104.28],[-2638,-96.9,13.6,7,-14.1,6.6,4,0,107.81],[-2553.7,-2.8,12.5,6.2,-5.2,3.3,5,0,106.5],[-2699.7,38.1,10.2,7.4,-18.2,4.2,5,0,104.56],[-2632.2,-82.4,13.4,5.8,-13.5,3.85,5,0,107.62],[-2744.6,27.9,13.7,8.6,-10,6.6,0,0,104.34],[-2759,75.2,12.8,5.7,-8.5,3.3,6,0,103.88],[-2526.8,80.9,9.9,6.1,81.8,4.2,5,1,107.53],[-2705.6,58.1,10.7,8.1,-11.3,3.3,4,1,104.25],[-2731.4,102.5,12.5,8.1,-18,6.6,4,0,103.41],[-2589.8,-96.9,12.5,8,-7.7,7.1,2,1,107.34],[-2532.5,10.9,12.8,7.6,77.1,3.85,5,0,107.35],[-2758,47.8,9,6.5,-15.8,3.3,5,1,104.31],[-2501.2,58.2,10.4,8.4,-5.8,4.2,3,0,108.41],[-2538.8,79.6,12.1,5.9,-15.5,4.2,6,0,106.12],[-2772.2,96,8.5,6.3,-18.9,6.6,4,0,103.34],[-2701,-89.9,8.7,6.2,-9.2,3.85,5,0,107.32],[-2784.7,9.5,10.1,7.5,-19.3,3.3,5,1,105.69],[-2511.2,113.2,8.9,8.2,-2.7,4.2,4,0,108.25],[-2474.1,70.9,11.7,7.1,-3.3,3.3,4,0,115.06],[-2615.8,-36.1,12.9,8.1,-17.7,3.85,5,0,106.79],[-2765.4,-52.8,9.6,9.2,-13.3,3.3,5,1,105.72],[-2674.6,-22.5,9.7,8,-3.4,4.2,5,0,106.12],[-2629.4,-43.3,13.9,7.2,-8,3.85,5,0,107.12],[-2527.4,97.7,8.4,5.9,-16.7,3.85,5,0,107.19],[-2489,-38.3,14.8,7,71.9,3.85,5,0,108.19],[-2736.1,-59.3,14,6,-6.8,6.6,4,1,106.97],[-2569.7,66.4,15,7.2,85.7,3.3,1,1,105.16],[-2602.9,120.6,10.3,7.8,-3.2,3.3,6,0,104.38],[-2721,63.3,12.3,6.4,-9.6,3.85,5,0,103.41],[-2457.9,75.2,14.7,8.3,-3.2,4.2,3,0,121.81],[-2687.2,-39.3,9.3,8,78.6,7.1,5,0,106.59],[-2494.7,81.4,13.6,7.3,-3.3,3.85,1,1,112.53],[-2738,71.5,14.5,6.6,-9.4,3.85,3,0,103.25],[-2613.2,-71.7,8.3,9.5,-3.5,3.85,7,0,107.19],[-2656.6,40.5,13.7,9.3,75.5,3.3,2,0,105.28],[-2719.4,30,12.7,8.7,-2.1,3.3,5,1,104.62],[-2680.9,28.4,8.5,7.2,76.3,3.3,2,0,104.59],[-2749,-17.7,14.7,5.6,83.8,3.85,5,0,106],[-2699.2,109.4,8.6,8,-17.3,6.6,4,0,103.75],[-2638,81.3,9,5.6,84.7,4.2,4,0,103.28],[-2572.4,38.3,12.3,6.2,-6.2,3.85,4,0,105.38],[-2714.2,-21.6,9.6,7.2,-13.1,4.2,7,0,105.97],[-2558.3,31,13.8,6.3,-11.8,3.3,3,0,105.77],[-2469.6,94.3,15.3,7.2,-16.6,3.3,7,0,121.62],[-2612.3,-58.8,9.7,8.2,-3.8,4.2,5,0,106.97],[-2566.6,-68.7,11.5,9,-2.3,3.85,5,1,107.46],[-2617.5,-148.3,9.8,7.3,84.2,3.3,4,0,109.39],[-2674.5,-94.3,15,7.4,-18.1,3.3,5,1,107.84],[-2683,14.3,11.4,5.8,79.4,3.3,4,0,104.66],[-2620.7,78,14.5,7,-11.6,4.2,2,0,103.69],[-2640.1,-51.7,9.2,8.2,-16.6,3.85,6,0,107.21],[-2645.3,-75.4,12.7,5.9,-14.5,4.2,5,0,107.47],[-2497.7,110.5,13.4,8.2,-5.5,3.3,4,0,111.22],[-2753.9,-117.5,8.5,6.8,-19.4,3.85,1,1,106.28],[-2677.8,-134.8,13.2,6.6,-8.8,3.85,5,1,109.41],[-2475.5,46,11.9,6.6,-17.2,3.3,1,0,108.16],[-2525.4,42.9,11.6,7.3,-4.8,3.3,4,1,106.59],[-2649,86.3,14.3,5.9,77,6.6,5,1,103.03],[-2547.1,129.2,8.6,7.2,-19,3.85,4,0,105.44],[-2630.3,-31.9,14.5,7.7,-19.7,6.6,6,0,107.09],[-2503.8,72.9,10.9,7.6,-10.1,3.3,5,0,110.03],[-2579.6,117.6,15.2,7.6,-13,4.2,4,1,104.38],[-2723.5,-77,10.6,7.6,-5.7,3.3,5,0,107.53],[-2695.4,-72.6,11,8.1,83.9,3.3,5,1,106.94],[-2665.8,-123.6,13.5,8.6,-10.9,4.2,2,1,109.22],[-2792.9,34.9,14.1,8.7,73.1,3.85,4,0,104.75],[-2546.9,-38,12.8,7.7,71.9,3.3,5,0,106.87],[-2536.5,-119.5,10.3,5.8,-5.1,3.85,3,0,107.91],[-2600.5,5.2,12.4,8.1,84.8,6.6,5,0,105.88],[-2690.5,-57.5,10.5,5.7,-18.8,3.85,5,1,106.81],[-2500.2,121.6,12.3,6.4,-4,4.2,5,0,109.5],[-2428.2,14.1,12,7.5,-5.5,3.85,3,0,107.19],[-2572.2,48.4,9.5,8.6,-18.7,3.3,5,0,105.28],[-2561.7,106.2,15.2,6.2,-12.3,3.3,4,0,104.91],[-2609.9,42.4,10.2,6.1,-7.3,3.85,1,0,104.92],[-2511.9,29.8,14.1,6.8,86.5,3.3,5,0,107.72],[-2557.3,-56.4,13.5,7.3,-15.9,3.85,4,0,107.06],[-2642.5,104.1,8.2,7.8,-16.9,6.6,3,0,103.56],[-2619.7,53,14.1,8.3,-12.9,3.85,0,0,104.56],[-2713.4,-9.2,8.3,6.9,76.7,6.6,4,0,105.56],[-2732.5,-1.9,11,9,-3.1,3.85,5,1,105.69],[-2477.4,3.5,8.4,6.7,-2.9,4.2,5,1,108.56],[-2766.7,34.1,9.6,8.9,-5.4,3.85,5,1,104.44],[-2661.6,-27.9,11.4,8,-13.2,7.1,5,0,106.56],[-2665.1,-42.3,9.2,6.8,-12.8,3.85,5,1,106.86],[-2411.6,41,10.8,8,-2.8,3.85,3,0,117.31],[-2547.6,116.1,9.6,8.1,-8.5,3.3,4,0,105.34],[-2562.7,17.4,12,8.6,-16.6,4.2,1,1,105.97],[-2439.3,38.2,14.3,6.1,-14.4,7.1,3,0,111.31],[-2492.7,17.3,12.1,8.4,-15.8,4.2,2,0,108.44],[-2698.8,-128.5,8.7,8.3,81.2,6.6,2,1,109.07],[-2742.3,39,12.3,7.3,-12.5,6.6,3,0,104.2],[-2479.5,-16.5,10.4,8,-18,3.3,5,1,108.69],[-2589.7,-83.3,8.7,5.6,-5.7,4.2,4,1,107.34],[-2661.4,19.5,14.7,7,-18.2,7.1,5,1,105.88],[-2601.1,-16.3,13.2,7.3,-6.1,6.6,6,0,106.23],[-2685.3,-69.9,9.8,8.1,80.7,6.6,3,0,106.95],[-2554.4,-318.1,8.6,7.8,11.5,3.3,4,0,112],[-2727.8,-225.2,10.5,7,14.6,3.85,3,0,117.53],[-2716.4,-282.2,12.9,6.9,99.5,6.6,4,0,118.75],[-2701.2,-137.4,8.4,5.6,-1.8,3.3,3,0,109.09],[-2607.9,-223.4,10.8,6.9,93.8,3.3,6,0,111.06],[-2721.5,-149.7,11.3,5.6,11.5,3.3,2,0,108.81],[-2585.9,-238.1,9.6,7.7,0.3,3.3,3,0,111.12],[-2651.9,-206.2,10.4,7.3,13.4,7.1,1,1,110],[-2661.3,-276.7,8.6,7.6,7.9,4.2,5,1,114.86],[-2624.1,-208.4,10.3,9,5.1,3.3,5,0,110.44],[-2533.8,-283.1,11.9,6.5,6.7,3.3,4,1,110.31],[-2672.2,-294,9,8.5,8.3,6.6,4,0,116.69],[-2587.9,-263.8,14.4,6.4,3.4,4.2,3,0,111.97],[-2610.5,-162.5,10.5,6.9,-2.1,7.1,3,0,109.72],[-2553,-209.6,9.3,7.4,90,3.3,5,1,109.97],[-2643.3,-318.7,13.9,8.9,0.4,6.6,6,0,115.28],[-2586.1,-218.1,10.5,9.5,14.3,3.3,4,1,110.22],[-2543.3,-167.1,9,8.1,7.6,4.2,2,0,109.41],[-2576.7,-271.7,14.2,8.7,13.1,7.1,5,0,111.66],[-2732.6,-266.8,10.4,8.1,1.2,3.3,2,0,118.16],[-2725.8,-170,10.1,7.2,0.6,6.6,5,0,109.81],[-2686.9,-328.1,9.9,5.9,4.9,4.2,1,1,118.72],[-2652.1,-291.5,13.7,8.2,-0.4,7.1,5,0,115.44],[-2677.8,-264.9,8.4,9,6,3.85,0,0,114.28],[-2647.2,-166.7,9.7,6.8,13.4,3.3,5,0,110],[-2699,-306.6,14,6.4,4.5,6.6,5,0,119.69],[-2714,-179.4,14.9,7.6,-1,3.85,5,0,110.25],[-2634.1,-156.5,8.7,8.2,11.8,4.2,4,0,109.5],[-2748.9,-189.8,8.4,6.6,14.7,4.2,5,0,110.44],[-2597.6,-169.1,10.4,7.3,1,3.85,5,0,109.66],[-2736.1,-200.7,14.2,6.7,98.7,4.2,5,0,113.03],[-2623.8,-286.4,8.8,8.2,4.2,3.85,1,0,113.09],[-2724.4,-321.8,13.7,6.4,-2.6,3.3,4,0,120.31],[-2638.9,-255.3,11.6,9.1,-2.3,3.3,1,1,112.47],[-2544.2,-236.8,12.3,8.3,87.3,3.85,0,0,110.41],[-2688.1,-164,13.5,9.2,14.4,4.2,5,0,109],[-2700.2,-147.6,9,9.2,7.5,6.6,5,1,109.12],[-2714.7,-162.9,13.4,6.2,101.8,3.3,1,0,109.44],[-2559.6,-168.6,10.5,9.5,-1.9,3.85,5,0,109.46],[-2693.1,-242,9.6,8.7,10.9,3.3,4,0,114.78],[-2692.3,-272.9,11,9.2,7.8,3.85,3,0,116.62],[-2531.4,-221.6,10.2,5.7,2.2,4.2,2,0,109.81],[-2733.6,-250.1,15.2,8.9,10,3.85,4,0,117.31],[-2590.7,-320.7,13.7,7.5,9.8,3.3,4,1,112.34],[-2678.5,-242.6,13.3,9.4,10.6,4.2,5,0,113.09],[-2699.8,-233.7,13,7.3,13.9,3.85,1,0,115.28],[-2717.6,-294.7,13.9,5.9,1.9,3.85,7,0,119.56],[-2547.8,-291.2,13.3,8.7,5.9,4.2,4,0,110.84],[-2699.3,-284.1,8.3,7.6,14.4,3.85,1,0,118.25],[-2622,-162.9,13,6.3,89.6,3.85,4,1,109.62],[-2664.4,-164.7,11.4,8.5,91.5,4.2,5,0,109.69],[-2622.3,-304.1,12.5,9.2,102.3,4.2,5,0,113.34],[-2626.3,-265.6,12.4,8.8,7.8,3.85,3,0,112.62],[-2539.3,-318,9.2,8,-3,3.85,6,1,111.41],[-2597.6,-290.5,13.9,7.2,4.7,4.2,5,1,112],[-2700.3,-205.2,13.5,9.4,5.7,3.85,4,0,112.75],[-2560,-269.2,14.9,6.6,6,6.6,3,0,111.22],[-2747.7,-203.6,9.5,6.5,5.7,3.3,5,0,112.28],[-2594.6,-194.2,11.8,7.7,92.5,3.3,3,0,109.84],[-2713.8,-213.5,14.1,7,97.6,3.3,5,0,115.28],[-2734.4,-285.2,14.1,8.7,94.7,4.2,4,0,120.03],[-2710.6,-331.6,13.4,7,93.9,3.3,5,0,120.56],[-2623.5,-223,11.4,9.3,9.1,6.6,3,0,111.19],[-2711.3,-263.1,13.3,9.3,-1.1,3.85,5,0,117.25],[-2658.9,-265.9,13.3,9.3,8.7,7.1,4,0,113.78],[-2549.8,-222.8,14.7,5.7,-2.7,3.85,3,0,110.25],[-2584,-207.5,9.6,6.9,6.7,3.85,5,0,110.08],[-2608,-258.4,8.4,7.1,6.7,3.3,5,0,112.25],[-2537.4,-181.7,14.8,8.1,15,3.3,5,0,109.25],[-2531.8,-272.4,8.7,8.1,-2.5,4.2,4,0,110.25],[-2650.3,-184.3,11.7,6.2,-1.6,4.2,5,1,109.68],[-2673.3,-334.6,12,8.2,-2,7.1,5,0,117],[-2600.3,-245.9,8.2,7.6,12,3.3,6,0,111.75],[-2723.1,-311.9,11.3,6.7,12.9,7.1,5,0,120.2],[-2603.4,-235.9,11,8.3,2.1,3.3,2,1,111.5],[-2748.3,-178.2,11.4,6.2,8.5,6.6,5,1,109.41],[-2732.2,-182.7,11.9,7.8,5.2,4.2,5,1,110.69],[-2638,-208.1,12.6,9.5,102.1,7.1,3,0,110.2],[-2700.3,-296,14.2,8.5,11.6,3.85,5,0,119.22],[-2626.7,-235.4,8.5,7.3,14.3,3.85,5,0,111.72],[-2610.7,-300.9,9,7.3,11.5,3.85,4,0,112.5],[-2340.3,-244.7,14.3,8.9,-26.4,7.1,1,0,112.59],[-2392.4,-294.7,10.9,7.1,-37.7,3.3,0,0,111.25],[-2337.4,-234.3,13.9,5.8,-37.5,3.3,1,1,111.94],[-2381.8,-272.1,9.9,7.3,-36.7,3.85,3,0,112.69],[-2389.6,-314.3,13.6,6.5,-34.9,3.3,3,0,110.16],[-2367.7,-241.8,12.4,6.4,-40.2,3.3,4,0,112.33],[-2434.9,-259.8,9.9,5.8,66,3.3,5,1,111.16],[-2371.5,-327,15,9.5,-40.7,4.2,5,1,111.19],[-2400.5,-216.5,12.1,8,52.1,3.85,0,0,111.41],[-2372.7,-305,10.3,9.5,-33.7,3.3,2,0,111.75],[-2359.1,-314.8,11.3,7.7,-36.2,4.2,4,0,113.31],[-2358.5,-290.3,12.6,8.5,-41.9,3.3,6,1,113.91],[-2467.3,-178.4,11.3,6.8,-31.1,3.3,5,1,110.03],[-2402.6,-190.6,8.4,7.9,-34.4,3.3,0,0,110.62],[-2407.5,-202.4,13.7,6,-33.9,3.3,5,1,110.97],[-2446.9,-206.2,9,6.7,55.8,3.3,0,0,110.12],[-2345.1,-302.7,13.6,8.8,48.3,3.3,5,1,114.84],[-2345.6,-282.7,12.7,7.1,51.8,7.1,2,0,114.03],[-2477.1,-171.4,8.7,9.5,-32.2,6.6,5,0,109.69],[-2407.2,-289.4,12.5,6.2,-25.5,6.6,3,0,111.63],[-2445.9,-182.8,13.7,8,-29.5,3.85,7,0,109.81],[-2468.8,-213.8,14.2,6,-28.1,4.2,5,1,110.38],[-2350.8,-195.5,8.2,9,-29.2,4.2,5,1,110.03],[-2422.5,-225.9,14.3,8.7,-31.4,7.1,5,1,110.91],[-2433.3,-283.1,10.3,9.4,-31.5,6.6,1,1,111.06],[-2378.4,-285.7,13.4,6.5,-25.2,3.3,5,1,112.28],[-2399.4,-234.7,11.1,7.8,57.9,3.3,5,0,111.62],[-2428,-268.3,10.8,8.3,-26.6,3.3,5,1,111.27],[-2336.9,-93.9,14.8,5.7,-30.3,3.3,5,0,108.56],[-2373,-78.3,10.8,6.3,67.3,3.3,2,0,107.88],[-2319.7,-106.7,10.8,9.2,-28.9,3.3,6,0,108.16],[-2387.5,-105.2,9.3,9.1,-17.7,6.6,5,0,109.16],[-2351,-97.9,10.8,6.6,-27.9,3.85,5,1,108.66],[-2352.7,-75.2,12.6,9.1,-23.6,3.3,2,1,108.25],[-2385.8,-65.6,11.7,7.8,-24.1,3.85,5,1,107.61],[-2404.7,-121.5,9.7,9.4,61.2,4.2,2,1,109.53],[-2324.9,-120.2,14.5,7.9,-27.2,4.2,0,0,108.09],[-2369.2,-98.3,10.9,7.8,-17.4,4.2,1,1,108.72],[-2385.8,-77,11.8,7.1,-21.1,4.2,5,0,107.85],[-2362.1,-59.5,12.7,9,-30,4.2,4,0,107.75],[-2375,-106.8,8.8,5.6,-27.7,6.6,3,0,108.78],[-2363.6,-120.2,14.2,7,-19.5,3.3,1,1,108.72],[-2404.7,-94.1,15.3,7.4,-24,3.3,2,0,109.03],[-2369.1,-141.9,10.4,8.2,-34.5,6.6,1,0,109.25],[-2332.9,-83.1,9.3,8.5,-26.9,3.85,0,0,108.53],[-2448.3,-33.3,10.1,6.1,-33.6,4.2,5,1,107.12],[-2435,-49.6,9.1,8.2,-25.1,7.1,4,0,107.12],[-2437,-18.8,13.2,6.3,-32.3,3.3,6,0,107.19],[-2413.1,-35.7,14,8.8,54.4,3.3,6,0,107.12],[-2403.7,-50.2,10.7,8.8,-33.2,3.85,5,0,107.4],[-2421.3,-63.2,11.1,9.5,-39.3,6.6,4,0,107.44],[-2421,-22.6,13.2,6.8,-22.9,4.2,4,0,106.94],[-2345.5,-112.9,9,8.9,-26.4,3.85,5,0,108.5],[-2500.7,-470.1,13.8,9.1,9.2,3.85,2,0,113.81],[-2556,-451.6,10,6.6,10.5,3.3,6,0,120.28],[-2560.4,-400.8,9,6.8,90,7.1,1,0,117.88],[-2486.9,-408.5,9.7,9.4,83.5,3.85,3,0,112.81],[-2594.1,-432.4,12.6,9.4,-0.5,4.2,1,0,126.03],[-2447.2,-441,10.2,8.5,7.9,4.2,1,1,111.56],[-2509.4,-415.7,9.2,8.5,4,4.2,5,1,114.19],[-2632,-416.3,9.7,8.8,3.1,3.85,4,1,120.88],[-2536.3,-452.7,12,9.2,9.7,3.3,4,0,116.75],[-2533.2,-382.2,13.4,5.8,-4.4,7.1,2,0,114.62],[-2478.2,-435.4,8.5,7.2,-2.9,7.1,3,0,112.49],[-2592.6,-421.3,9.5,6,-1.6,4.2,3,0,124.06],[-2544.5,-438.2,13.2,8.2,99.7,3.85,1,1,116.69],[-2485.5,-450.4,12.1,6,-6.1,3.3,6,0,112.84],[-2442.9,-364.7,8.6,5.5,3.2,6.6,3,0,109.61],[-2455.6,-384.7,12,7.8,4.6,3.3,5,1,111.25],[-2560.6,-361.7,13.4,8.6,-0.8,3.3,5,0,114.69],[-2572.8,-392.6,12.4,8.7,86.5,3.3,4,0,117.62],[-2461.9,-367.2,14.4,5.9,0.5,3.85,1,1,110.44],[-2559.7,-438.3,9.5,7.8,1.1,3.3,5,1,119.75],[-2427,-412.2,11.1,8.8,-0.6,6.6,1,0,110.03],[-2633.6,-386.2,10,7.9,-3.2,3.3,5,1,117.28],[-2556.7,-413.8,9.4,7.3,-6.8,3.3,5,0,118.25],[-2543.4,-413,12.3,9.4,84,3.85,5,0,116.38],[-2610.1,-410.9,15,6.1,-5.5,4.2,3,0,121.25],[-2574.2,-444.1,13,5.9,1.1,3.85,3,0,124.56],[-2529.7,-407.5,11.2,7.8,-2.3,6.6,2,0,115.03],[-2610,-421.2,11.4,8,-5,7.1,2,1,123.31],[-2596.6,-401.4,10.2,6.8,0.4,6.6,2,0,119.69],[-2503.8,-380.7,8.8,5.8,6.9,3.3,5,0,112.84],[-2507.2,-455.8,12.3,6.4,-2.6,3.3,0,0,114.16],[-2529.9,-363.7,14.3,5.5,6.4,6.6,3,0,113.66],[-2461.4,-420.4,9.9,8.4,-2.6,4.2,5,0,112.19],[-2582.2,-407.4,8.8,8.6,-3.1,3.3,3,0,120.98],[-2574.3,-416.9,15.1,7.2,-0.8,3.3,5,0,121.5],[-2549.4,-392.2,11.7,6.3,8.3,4.2,1,0,116.22],[-2596.3,-387.9,9.2,6.2,-4.9,7.1,5,1,116.62],[-2499.1,-422.9,15.2,6.7,89,3.85,2,1,113.69],[-2522.6,-437.1,12,6.3,5.9,3.3,1,1,114.97],[-2443,-402.6,8.8,6.9,-3.7,3.3,0,0,111.09],[-2480.8,-471.4,10.2,9.5,9.3,3.3,4,1,112.44],[-2432.6,-443.3,13.3,6.7,89.2,3.85,0,0,111.5],[-2427.6,-423,10.4,5.6,0.5,3.85,5,1,110.42],[-2513.5,-471.4,8.2,6.5,0.3,6.6,5,1,115.06],[-2644,-449.7,8.4,5.7,53.8,3.3,3,0,125.31],[-2571.5,-465,14.5,8,-38.7,6.6,6,1,126.25],[-2608.4,-463.9,9.8,6.4,-25.1,4.2,2,0,128.66],[-2636,-476,13.1,8.1,58.2,4.2,5,0,128.91],[-2606.7,-444.3,11.7,6.1,-25.5,3.3,3,0,127.25],[-2670.1,-454.2,14.7,8.5,-40,7.1,0,0,127.06],[-2642.5,-492.1,9.5,8.8,-34.8,3.3,5,0,129.28],[-2662.9,-441.6,10.6,5.8,-32,3.85,2,1,124.12],[-2678.3,-460.2,12.6,6,-39.4,7.1,5,1,128.5],[-2625.8,-406.8,8.3,5.9,-22.4,3.85,3,0,119.78],[-2643.1,-461.8,9,6.1,64.9,3.85,5,1,127.19],[-2602.5,-456.9,10.9,6.1,-35.9,3.3,2,0,128.53],[-2644.9,-436.7,8.3,8.5,-36.4,3.3,3,0,123.12],[-2649.8,-475,13.2,6,-37.5,6.6,5,1,128.36],[-2626.9,-465.4,13.2,8.5,-26.3,4.2,2,1,128.38],[-2582.4,-481.6,11.5,8.3,-22.7,7.1,2,0,128.88],[-2656.9,-480.4,10.6,6.3,-29.8,4.2,5,0,128.5],[-2582.1,-470.9,11.3,5.9,-32.2,6.6,1,0,128.16],[-2746.6,-377,10.4,5.9,16.1,4.2,4,0,120.81],[-2749.9,-274,13.6,8.5,22.5,3.3,5,1,120.97],[-2746.3,-395.9,12.4,5.9,17,6.6,0,0,120.59],[-2787.7,-330.1,10.1,6.8,102.1,3.3,5,1,117.56],[-2801.9,-320.8,10.3,6.6,17.5,3.3,3,0,117.05],[-2823.2,-383.9,15,8.5,99.3,3.85,4,0,117.69],[-2720.9,-370.3,14,7.5,14.1,6.6,5,0,121.06],[-2772.5,-290.9,11.7,7.8,11.5,3.3,5,0,120.31],[-2796.5,-345.7,11.9,9.3,12.4,3.3,4,0,117.09],[-2785.9,-311.7,13.5,8.6,10.3,4.2,5,0,118.19],[-2736.1,-341,11.3,8.9,9.1,3.85,5,0,120.5],[-2760.1,-329.5,13.5,7.9,104.7,3.3,4,0,118.84],[-2788.5,-300.1,9.7,6.9,10,3.3,5,0,117.97],[-2720.6,-380.3,10.1,7.9,7.6,3.3,4,0,121.22],[-2750.4,-325,8.6,6.3,22.3,3.3,4,1,119.24],[-2763.5,-379.1,12.8,6.8,10.9,3.3,4,0,119.89],[-2826.3,-397.6,13.7,7.5,12.9,3.85,5,0,118.53],[-2762.2,-367.5,9.3,7.8,9.3,4.2,5,1,120.12],[-2801.8,-402.2,11.3,6.8,109.3,3.85,0,0,119.25],[-2750.3,-289.1,10.8,7.4,16.7,3.3,5,0,122.28],[-2761.3,-346.7,12.1,6.2,16.2,4.2,5,1,119.53],[-2742.9,-312.8,10.6,8.2,16.9,7.1,5,1,119.81],[-2722,-333.8,12.1,7.1,97.4,4.2,5,0,120.56],[-2786.8,-402.4,8.3,5.6,19.9,7.1,4,1,119.16],[-2820.2,-360.3,13.7,6.9,18.6,3.85,6,1,116.69],[-2771,-334,11.3,8.2,18.4,6.6,5,0,118.41],[-2802.4,-333.2,11.2,9.5,22.4,3.85,2,0,116.94],[-1765.6,-508.8,10.6,6.7,-29.3,7.1,2,0,125.12],[-1862.4,-509.9,13.6,8.3,-34.5,3.3,5,1,122.28],[-1807,-549,12.3,9.3,-30.9,3.85,3,0,130.84],[-1693.1,-516.2,9.4,7.7,-32.1,4.2,5,1,124.25],[-1739.9,-562.6,11.1,7,-24.6,3.3,5,0,127.78],[-1801.5,-528.4,9.7,6.2,-24.1,6.6,2,0,131.44],[-1754.8,-606.6,8.9,7.8,-23.5,3.85,2,1,134.97],[-1803,-539,10.3,7.8,-26.2,4.2,3,0,131.53],[-1795,-553.8,14.7,6,61.7,3.85,5,0,132.8],[-1752.4,-588.9,8.4,6.7,57.2,7.1,5,0,132.97],[-1766.3,-568.9,12.9,5.7,-28.9,3.3,4,0,133.47],[-1793.4,-514.2,13.2,5.7,-22.7,3.3,3,0,129.94],[-1772.6,-550.2,15.2,5.9,-29.4,3.3,4,0,132.56],[-1887.9,-587.7,9.5,8.2,-28,3.85,1,1,132.91],[-1746.5,-503.2,10.3,7.8,72.4,6.6,5,1,123.59],[-1842.8,-482.6,10.6,7.5,70.9,4.2,2,1,121.44],[-1873.8,-562.6,13.8,5.6,-31.7,4.2,5,0,129.38],[-1712.6,-509.6,12.3,8,-28.2,3.3,7,0,124.06],[-1771.6,-530.8,12.6,8.9,-25.9,3.3,4,0,129.89],[-1824.1,-510.4,12,6.4,-29.5,3.85,3,0,127.16],[-1798.8,-576.1,15.1,8.6,-30.6,3.85,5,0,132.19],[-1731.3,-520.7,11,6.9,65.4,4.2,6,0,124.56],[-1724.5,-564.5,8.6,7.4,-18.4,6.6,1,0,126.34],[-1736.2,-552.8,14.4,6.5,-28.4,3.3,3,0,126.41],[-1717,-551.4,12.4,8.4,-18.2,3.3,4,1,125.63],[-1730.5,-575.1,9.7,9.5,-19.6,7.1,3,0,127.47],[-1700.3,-532.1,9.4,5.6,-24.5,3.3,5,0,125.14],[-1780.4,-504.2,14.2,9,-33.1,3.3,5,1,126.31],[-1888.8,-514.6,8.7,8,-19.7,3.85,3,0,121.47],[-1743.7,-580.8,13.4,6.3,-29,3.3,6,0,130.38],[-1887.7,-574.6,8.3,8,-20.5,3.3,3,0,130.28],[-1767.2,-520.6,9.1,5.7,63.7,4.2,4,1,127.44],[-1736.5,-508.6,15.1,6.2,63.5,3.85,6,1,124.03],[-1787.2,-560.3,10,7.6,-26.4,4.2,5,1,133.59],[-1728,-538.8,10.2,8.8,-26.9,7.1,5,1,125.03],[-1843.8,-532.3,9.7,5.5,-22.6,3.85,5,0,125.28],[-2155.8,-376.4,12,6.3,-9.9,3.85,5,0,116.15],[-2065.6,-489.2,10.5,8.6,-14.7,3.3,5,0,128.56],[-2121.7,-473.4,8.6,5.7,-14.8,3.3,5,1,124.56],[-2085.6,-454.3,9.4,6.9,-21.4,3.85,2,1,122.69],[-2121.6,-449.2,9.2,7.6,-22.8,6.6,2,0,122.88],[-2084.4,-480.3,8.2,7.3,77.1,6.6,5,1,126.5],[-2178.7,-382.2,10.9,6.4,-10.2,3.3,5,1,117.62],[-2063.4,-425.1,12.1,8.1,-24.1,4.2,5,1,118.5],[-2115,-420.1,11.9,7.5,81.5,3.3,6,0,120.38],[-2156.3,-388.1,13.3,6.9,-12.6,7.1,1,0,116.41],[-2126.4,-421.3,8.9,8.3,-10.1,3.3,0,0,120.31],[-2131.6,-380.6,11,8.9,-24.2,3.85,2,0,116.56],[-2170.6,-399.9,15,6.7,-15.8,3.3,4,0,117.25],[-2067.5,-465.9,9.8,7.4,-9.7,3.85,0,0,124.5],[-2152.3,-403.5,9.1,8.2,-9.9,7.1,4,1,117.22],[-2178.7,-369.1,8.2,6.8,-8,3.3,5,1,117.44],[-2096.8,-472.1,12.3,8.8,-10.4,3.3,1,1,125.41],[-2158.9,-363.2,8.2,9.6,-18.9,7.1,0,0,116.12],[-2074.4,-447,9.8,9.5,-25.1,6.6,2,0,121.31],[-2155,-420.5,12.4,7.2,-13.3,3.85,4,0,118.03],[-2115.8,-483.3,10.7,6,-16.6,3.3,6,0,125.5],[-2156.1,-433.9,11.7,6.6,-22.5,4.2,1,1,118.56],[-2890.8,-79.5,8.9,7.2,8.2,4.2,4,0,107.97],[-2919.3,-67.5,11.5,8.5,9.1,3.3,1,0,106.47],[-2990.8,-73.4,13.1,9.2,11.5,3.3,4,1,111.91],[-2935.7,-59,13,6,19.9,4.2,5,1,106.84],[-3012.3,-19.7,8.3,8.2,99.2,7.1,5,0,106.34],[-2988.3,-52.8,9.2,9,11.9,3.85,5,0,109.56],[-2952.8,-76.5,10,6,11,6.6,2,0,110.09],[-2972.4,-65.6,8.6,6,7.3,4.2,5,0,110.53],[-2937.2,-93.8,12,9,7.3,3.3,3,0,110.44],[-2948.6,-43.6,13.6,7.6,8.5,3.85,5,0,106.69],[-2907.5,-87.1,12.6,6.2,101,3.85,6,0,108.22],[-2981.1,-37,13.6,6.4,12,6.6,5,0,107.62],[-2922.6,-38.4,10.1,7.9,7,4.2,1,0,105],[-2954.6,-24.8,8.8,5.5,18.1,3.3,1,1,105.66],[-2937.6,-82.9,14.6,6.1,20.6,3.85,4,0,109.38],[-2922.6,-50,8.9,8,10.1,3.85,5,1,105.47],[-2950.1,-55.3,8.2,8.4,16,3.3,3,0,107.78],[-2893.9,135.8,9.5,6.2,-28.5,4.2,3,0,102.09],[-2982.2,104.1,12.6,9.3,-39.6,4.2,3,0,101.03],[-2910.5,109.8,9.6,6.4,-28.4,7.1,5,0,101.03],[-2853.8,126.1,15,6,53.5,4.2,5,1,102.34],[-2956.6,78.3,15.2,7.8,-26.3,6.6,3,0,102.03],[-2871.8,80.5,13.3,6.6,-24.1,6.6,6,0,102.81],[-2907.1,64.8,13.3,8.3,-25.2,3.3,6,0,103.38],[-2960.1,118.6,12,8.9,-35.7,6.6,1,0,101.27],[-2940.6,135.4,14.6,8.3,-32.6,4.2,6,1,101.09],[-2935.7,157.3,13.1,5.6,65.6,6.6,0,0,101.85],[-2853.4,55.3,9.6,6.9,-32,3.3,4,0,105.88],[-2892,172.3,8.8,9.3,-28.7,6.6,4,0,102.19],[-2859.5,113.5,13.3,7.3,-36.1,7.1,5,0,103.03],[-2925.4,90.3,10.2,7.9,-26.5,3.85,3,0,101.28],[-2883.8,108.3,9.3,6.4,-27.8,6.6,5,0,102.16],[-2949.5,103.1,11.1,7.9,-39.7,3.3,4,0,101.5],[-2877.1,142.1,8.5,7.8,-25.9,6.6,3,0,102.12],[-3025.4,163.1,8.2,7.7,-41,3.85,1,0,99.34],[-2906.6,167.6,9.9,5.9,-39.1,3.85,4,0,102.19],[-2894.3,155.2,9.6,8.2,51.4,3.85,5,0,102.03],[-2871.7,120.2,8.6,6.8,-33.6,6.6,5,1,102.73],[-2939,186.6,13,6.6,-30.1,6.6,4,0,102.22],[-2900,39.3,12.5,8.8,-33.2,3.3,6,1,104.63],[-2836.3,121.5,12.4,5.8,-31.5,3.85,4,0,102.53],[-2930.8,142,9.2,6.9,-31.6,4.2,5,0,101.28],[-2885,66.8,10.1,8.3,-39.1,4.2,6,0,103.34],[-2836,95.8,9.8,7.2,-35.2,4.2,6,1,103.63],[-2940.8,82,11.8,9.4,-34.3,3.3,6,1,102.05],[-2908.9,29.6,14,6.2,-33.4,6.6,3,0,104.41],[-2952.2,56.4,9.4,8.6,52.9,3.85,3,0,102.41],[-2870.4,109.4,9.5,7.1,-32.9,3.85,4,0,102.92],[-2891.7,102.3,12.4,7,-36.4,3.85,5,0,101.8],[-2967.9,69.6,9.9,6.1,-27.4,4.2,4,0,101.5],[-2871.4,93.8,9.3,7.2,-39,3.3,6,0,102.53],[-2901.1,145.1,11.9,8.2,51.5,3.85,5,0,102.05],[-2899.5,87.1,11.2,9,-27.4,3.3,6,0,101.81],[-2860.1,138.3,12.6,5.7,-38.5,3.3,2,0,102.21],[-2880.6,129.3,12.5,6.7,-32.3,3.85,5,0,102.55],[-3006.1,148.8,11.8,6.6,-35,3.85,4,1,100.8],[-2873.9,47.7,11.4,7.8,-33.9,3.85,6,0,105.69],[-2851.5,85.6,11.3,9.1,-27.9,6.6,6,0,105.09],[-2924.9,184.4,8.1,6.2,-24.6,3.85,1,0,101.88],[-2897.4,72.9,11.1,7.2,-35,3.3,6,0,102.78],[-2933.5,113.7,9.2,5.6,-29.4,4.2,5,1,100.84],[-3015.9,144.5,9.7,7.2,-24,3.3,2,0,100.19],[-2975.4,120.7,11.7,9.4,-37.4,3.85,1,1,101.25],[-2925.4,73,10.3,6.3,-34.9,6.6,3,0,102.53],[-2959.7,194.2,8.8,8.7,-35.3,3.3,4,0,103.34],[-2939.2,212.7,9.3,6.5,10,4.2,4,0,102.56],[-2991,262.6,15.2,8,17.5,4.2,4,0,105.33],[-3027.4,328.1,9.6,9.1,12.7,3.85,6,0,101.34],[-2935.6,252.5,13,5.7,7.6,6.6,5,1,101.47],[-3028.7,286.9,12.8,8.5,94.2,3.3,1,0,100.47],[-3014.1,276.9,10.8,6.4,107.4,7.1,4,0,103.53],[-3038.2,252.2,12.2,6.7,17.4,3.85,0,0,99.32],[-3016,231.3,9.8,8.4,16.8,3.3,3,0,100.78],[-2884.8,296.1,11.9,9.4,7.2,3.3,1,0,112.62],[-2955.1,269.5,11.5,6.6,4,7.1,0,0,102.5],[-2886.3,245.8,8.8,8.2,13.3,3.3,4,0,104.31],[-2930.4,240.8,8.3,5.6,106.4,6.6,6,0,101.53],[-2916.3,208.6,9.8,7.1,19.3,6.6,3,0,102.28],[-3029.1,299.9,14.1,9.1,4.9,3.85,3,0,100.22],[-3033.8,217.7,9,7.3,7.3,3.85,3,0,98.56],[-3047.7,322.7,11.7,6.7,104.7,3.85,4,0,98.78],[-3000.2,287,14.6,7.3,105.2,4.2,4,1,105.12],[-2891.6,225.4,11.3,7.3,14.6,3.3,1,1,102.47],[-2934,270.3,8.7,6.9,11.9,6.6,3,0,102.56],[-2996.3,272.9,8.7,8.2,10.7,4.2,4,0,105.47],[-2996.9,251.6,10,6.8,14.8,6.6,5,0,104.44],[-3033.1,270.5,14.5,7.5,12.7,3.85,5,0,99.81],[-2932.2,203,11.3,8,3.2,3.3,3,0,102.52],[-3021.1,200.3,11.7,8.8,17.1,3.3,3,0,99.31],[-2989.8,306.1,12.2,5.8,13.3,4.2,3,0,105.34],[-3031.8,177.3,13.4,7.2,3.9,4.2,3,0,98.75],[-2935.6,287.3,8.3,6.9,7.2,3.3,5,0,104.78],[-3031.7,242.3,12.3,9.4,4.2,6.6,1,0,99.78],[-2953.5,291.2,12,8.5,18.5,3.3,4,0,105.16],[-2999.9,240,12.4,6,7.9,4.2,4,0,103.04],[-3010.3,216.3,13,6.1,13.5,3.3,2,0,100.56],[-3013.3,180,12.1,8.7,5.1,3.85,5,0,100.81],[-2876.7,226.8,11,6.7,8.4,3.3,1,1,102.31],[-2913.4,196.3,11.2,6.3,8.8,4.2,1,0,102.12],[-2991.7,324,13.8,7.9,106.1,3.3,6,0,105.38],[-2947.9,222.6,9.8,5.5,11.9,3.85,6,1,102.41],[-2958,239.5,14.4,6,18,4.2,6,0,102.5],[-2952.9,208.3,11.4,8.3,109.5,3.85,5,0,103.25],[-2919.7,259.2,11.9,9,98.7,3.3,6,0,102.72],[-3004.9,314,11.4,7.4,19.8,3.3,6,1,103.69],[-3011,263.5,12.7,6.6,16.4,4.2,3,0,103.78],[-2951.1,254,12.3,7,8.9,3.85,1,1,101.66],[-3047.8,335.5,15.1,7.3,12.3,3.3,4,0,100],[-2982.4,292.7,10.3,8.3,13.9,4.2,4,0,105.53],[-3009.8,247.2,11.7,7.6,10.4,4.2,5,1,102.72],[-2963.9,219.6,10.5,8.9,15.3,6.6,4,0,103.75],[-3014.3,299.6,9.2,6.4,107.2,3.85,4,0,102.88],[-3208.9,99.5,11,5.9,69.9,6.6,5,1,102.69],[-3303.8,161.9,11,5.7,-8.9,3.3,5,0,100.56],[-3180.8,181.8,8.8,8.7,-23.9,3.3,4,0,99.2],[-3245.9,201.1,12.4,7.8,-17.4,6.6,1,0,97.91],[-3190.6,55.1,12.1,8,-20.9,7.1,1,1,115.34],[-3190.7,114.8,11.6,7.8,-12.2,3.85,4,0,99.62],[-3248.4,241.2,8.8,9,68.7,3.3,0,0,97.8],[-3206.6,218.3,12.6,9.6,-15.2,3.3,5,1,98.09],[-3222,70.2,8.3,6,-8.4,4.2,3,0,111.62],[-3163.8,117.5,13,9,-20.9,3.3,3,0,99.5],[-3314.2,94.2,9,9.4,-18.2,7.1,5,1,108.81],[-3262.1,115.8,11.4,8.1,-19.4,3.85,6,0,103.25],[-3278.4,237.3,14.1,7.1,-16.6,3.3,4,0,97.16],[-3148.2,123.4,10.7,7.9,-11.9,3.3,3,0,99.44],[-3161.7,197.3,13.8,5.8,-18.9,3.3,5,0,99.22],[-3138.7,100.5,13,9,-10.8,6.6,2,1,100],[-3219.3,105.4,10.1,9.3,-8.9,6.6,0,0,102.28],[-3234.9,49.4,11,6.7,-20.6,3.3,1,0,120.69],[-3217.2,202.2,9.3,7.9,-13.4,3.85,4,1,97.97],[-3239.7,164.4,10.2,8.2,-12.8,3.3,5,1,97.63],[-3127.1,152.4,9.4,8.4,-20,4.2,5,1,98.42],[-3280.5,117.5,14.1,9.4,-22.6,3.3,6,1,104.78],[-3246.8,222.2,8.1,7.1,75,3.85,0,0,98.07],[-3263.4,233.1,11.9,8.5,-14.3,3.3,0,0,97.44],[-3143.7,145.5,11.6,8.7,-9.1,3.85,5,1,99.09],[-3274.3,140.5,10.8,8.1,-9.3,7.1,6,0,99.62],[-3277.2,73.3,13.1,8.3,-8.5,4.2,4,1,114.72],[-3290.5,213.9,13,6.1,-16.4,4.2,0,0,98],[-3196,154.6,10.7,6.4,-21.3,4.2,4,1,98.72],[-3286,228.7,12.8,6.3,-24.1,4.2,3,0,97.37],[-3158.6,96.6,13.8,7.6,72.4,3.85,7,0,99.81],[-3260.9,155.2,8.3,8.9,-11.1,4.2,1,1,98.38],[-3159.3,182,8.7,9.4,-21,3.85,5,0,99.38],[-3243.4,147.8,11.5,6.5,-15,4.2,2,1,98.16],[-3147.9,45.5,11.8,6.5,-12.6,3.3,1,1,111.59],[-3199.6,174.1,10.9,6.8,-17.7,3.85,4,0,98.31],[-3239.5,114,13.7,5.8,-21.3,3.3,2,0,102.25],[-3292.8,203.7,12.4,6.1,-13,3.85,5,0,98.53],[-3300.8,125.4,11.7,6.5,-21,3.3,6,0,103.56],[-3214.2,139,12.7,8.2,-20.4,3.3,4,0,98.31],[-3131.4,119.2,14.8,6.4,75,7.1,5,0,98.88],[-3249.5,59.4,11,8,77.7,7.1,5,1,116.53],[-3227.3,236.9,15,8.4,-10.7,3.3,4,1,98.19],[-3155.2,164.1,13.2,7.1,-21.7,7.1,4,0,99.5],[-3275.6,172.4,15.2,7.5,-23.9,4.2,3,0,98.66],[-3251.3,187.2,9.9,7.1,-19.7,3.85,5,0,97.84],[-3235.2,215.9,8.6,9.1,-8,3.3,0,0,98.1],[-3129.7,179,13.8,9.3,-15.2,3.85,0,0,98],[-3245.6,132.9,13.4,7.1,-19.2,3.3,6,0,98.53],[-3283.4,156.7,12.2,8.5,-12.1,3.3,5,1,100.06],[-3113.4,68.7,14,8,-18.9,3.3,5,1,103.47],[-3290.6,72.6,8.4,7.2,-8.7,3.85,5,1,113.09],[-3295.1,134.8,14.6,9.1,-12.8,3.3,6,0,102.88],[-3204.2,60.3,12.7,7.8,-13.3,3.85,2,0,114.84],[-3172.3,157,11.7,6.3,80.8,3.3,5,1,99.59],[-3189.3,102.7,11.6,7.2,73.5,3.3,0,0,99.84],[-3257.7,249.7,10.9,6.7,-12.5,7.1,3,0,97.65],[-3277.3,203.9,8.8,8.3,-23.1,3.85,1,1,97.95],[-3127.2,90.7,10.1,9.1,-18.8,3.85,3,0,100.5],[-3206.4,165.8,15.1,6,-11.6,3.3,5,0,97.94],[-3164.9,146.5,9.1,7.6,-18.4,3.85,5,0,99.56],[-3221.2,43.3,14.8,6.5,-21.2,3.85,2,0,123.5],[-3180.2,211.1,11,7.4,-15.3,3.3,1,1,98.69],[-3279.1,188.6,10.5,7.2,-23.6,4.2,1,1,98.25],[-3196.8,182.5,13.9,5.6,-7.1,3.3,5,0,98.62],[-3115.8,59.2,9.1,6.4,-19,3.3,6,1,104.59],[-3250.5,176.7,12,8.2,-24.4,3.3,4,0,97.84],[-3188.3,167.9,9.7,6.3,73.1,3.85,4,0,99.4],[-3156.1,77.2,13,8.7,-17.2,4.2,3,0,104.47],[-3233.1,100.9,10.6,7.5,-20.1,7.1,6,0,103.66],[-3225.4,156,13.3,7,-24.9,6.6,1,1,96.94],[-3262.7,198.2,10.7,9.4,72.1,3.85,1,1,97.88],[-3182.7,199.1,13.8,7.7,-20.2,4.2,4,0,98.91],[-3176.7,44,14.1,6.4,-15.1,3.85,3,0,117.36],[-3187,128.8,14.5,7.7,-15.7,3.3,3,0,99.47],[-3112.8,35.4,12.2,8.6,-21.7,3.3,5,1,107.44]]"),bd=[[-154,-457,16,9,-79,4,"hall",90.55],[-90,-279,13,8,66,1,"hall2",89.48],[-179,-503,14,6,49,0,"home",93.9],[-185,-516,9,7,48,1,"home",94],[-167,-517,11,8,42,5,"home",93.81],[-177.48,-540.85,10,8,-18,1,"home",95.33],[-165,-543,7.7,4.2,26,2,"home",95.33],[-184.25,-564,14,8,9,0,"home",96.21],[-192.88,-572.88,11,7,-15,6,"home",96.22],[-185.23,-584.77,14,9,75,4,"home",96.61],[-170,-583,16,9,62,3,"home",97.94],[-182,-604.25,13.5,8.1,75,1,"home",97.98],[-187.44,-615.46,14,7,-5,1,"home",98.86],[-170,-603,15,8,84,5,"home",98.47],[-173,-619,12.6,6.3,4,6,"home",99.48],[-180.96,-627.31,10,8,-9,0,"home",99.97],[-181,-643,12,7,39,6,"home",101.73],[-198,-658,12,10,30,0,"home",100.88],[-210.31,-662.96,11.7,5.4,51,1,"home",100.38],[-215,-678,14,7,10,7,"home",100.83],[-264.56,-658.46,12,8,-7,3,"home",103.8],[-270,-668.25,18,7,12,2,"home",103.5],[-220,-529,18,6,-24,0,"home",97.64],[-212,-514,8.1,4.5,70,1,"home",97.16],[-205,-507,10,5,-23,2,"home",95.72],[-176,-474,12,7,-78,7,"home",93.39],[-182,-439,15,7,-63,1,"home",92.84],[-190,-413,14,9,-10,6,"home",92.91],[-175.85,-431.52,9,5,35,3,"home",92.66],[-150,-499,11,8,42,1,"home",93.6],[-161,-493.25,10,7,-46,1,"home",93.35],[-151,-527,12,7,37,1,"home",94.84],[-138,-513.25,13,9,40,6,"home",94.45],[-123,-502,16,8,25,3,"home",94.46],[-128.75,-493,10.5,4.2,-51,2,"home",93.52],[-145.5,-490,10,6,-50,1,"home",93.33],[-141,-562,19,9,21,1,"home",98.02],[-97,-530,14,7,36,0,"home",98.15],[-111.52,-512.15,12.6,8.1,32,4,"home",95.04],[-92.48,-498.85,13.5,6.3,-34,4,"home",95.38],[-86.15,-492.52,9.1,6.3,39,0,"home",94.73],[-106,-485,11,6,-45,0,"home",93.31],[-115.44,-477.54,11,6,-48,2,"home",92.97],[-122.09,-481.62,11,7,-43,0,"home",93.02],[-109.77,-467.77,11.2,6.4,31,5,"home",92.7],[-86,-460,14,9,-45,1,"home",93.21],[-71,-467,14,7,-25,0,"home",93.41],[-66,-457,12,6,46,6,"home",92.42],[-58.77,-466.39,10.5,4.9,63,0,"home",94.1],[-40,-461,11,5,46,6,"home",94.19],[-73.48,-482.85,10.8,5.4,-44,2,"home",95.89],[-66,-493.25,7.7,5.6,37,1,"home",97.94],[-92,-439,12,8,42,0,"home",91.87],[-77.5,-428,13,8,28,0,"home",90.76],[-53,-425,13,8,17,0,"home",90.88],[-55,-403,14,8,17,6,"home",89.61],[-66.48,-389.15,16,8,6,5,"home",89.03],[-39,-422,11,6,92,7,"home",90.92],[-22,-422,16,11,-78,0,"home",92.6],[-8.15,-426.52,15.3,7.2,84,6,"home",94.93],[11,-392,13,8,-15,3,"home",93.98],[20,-375,13,7,-22,1,"home",92.05],[-206,-362,21,10,-11,1,"home",94.47],[-223.15,-354.52,14,6,-13,0,"home",95.81],[-181,-335,14,7,-9,6,"home",90.37],[-232.44,-287.46,15,8,82,4,"home",93.15],[-220,-285,14.4,8.1,87,3,"home",92.63],[-208,-284,12,8,-3,0,"home",92.07],[-193,-286,13,6,82,1,"home",91.36],[-182,-286,13,8,-5,6,"home",90.96],[-169,-289,14,8,83,4,"home",90.5],[-154,-290,13,8,-7,1,"home",90.04],[-141.88,-291.88,14,9,84,4,"home",89.8],[-129,-294,12,9,-9,3,"home",89.37],[-114.48,-293.15,11.2,8.8,-4,3,"home",89.13],[-94,-300,15,8,-8,6,"home",88.83],[-232,-266,12,7,15,4,"home",96.96],[-219,-263.5,10,7,-7,2,"home",96.48],[-209.39,-259.23,9.1,5.6,85,0,"home",96.93],[-199.75,-253,11,5,4,0,"home",96.9],[-183.96,-266.31,12,8,84,6,"home",93.35],[-175,-266,9.9,6.3,83,1,"home",92.71],[-154,-269,13,8,88,4,"home",92.22],[-141,-269,12,7,-6,6,"home",91.98],[-124,-270,11,6,-8,6,"home",92.01],[-108,-268,13.5,6.3,-6,1,"home",93.44],[-73.61,-268.23,9,6,-18,0,"home",90.43],[-176,-242,14,7,60,4,"home",96.16],[-163,-244.5,10,7,54,3,"home",96.02],[-147,-243,13,6,-10,6,"home",98.96],[-130,-242,11,8,8,4,"home",102.61],[-16,-342,55,11,22,7,"glass",87.54],[-22,-331,55,10,22,7,"glass",87.58],[-26,-320,54,10,22,1,"solar",87.56],[-12,-299,20,8,30,6,"shed",86.03],[8.77,-297.39,26,8,29,7,"glass",84.57],[16,-282,15,7,29,7,"glass",83.1],[8,-158,44,12,14,3,"inn",99.5],[-9,-172.25,13,6,10,6,"home",99.99],[1,-146.75,10.8,7.2,96,3,"home",98.44],[41,-143,16,7,-78,1,"home",94.96],[80,-143,15,6,69,3,"home",87.48],[89,-130,13.6,5.6,76,0,"home",84.86],[87.88,-221.12,11,7,35,6,"home",83.28],[145,-288,9,5,0,1,"home",83.5],[289,-293,13,5,1,6,"home",79.71],[35,-73,16,9,-34,1,"home",89.22],[20,-69,10,6,55,6,"home",90.8],[153,-74,14,10,-16,4,"home",86.21],[168,-80,13,7,-18,1,"home",85.72],[196.5,-46,13,11,21,6,"home",84.79],[-119.15,-49.48,17,6,-27,7,"glass",103.69],[-166,5,14,7,-46,2,"home",110.37],[-165,24.25,13,7,35,6,"home",112.93],[89,39,12,7,82,7,"home",93.21],[106,30,15,7,-19,1,"home",90.39],[122,29,14,7,-17,1,"home",88.21],[146.39,34.77,13.5,8.1,-39,0,"home",86.48],[154.85,38.48,11,7,-42,1,"home",85.84],[131,47,14,6,-44,0,"home",86.5],[134.77,56.39,11,7,39,0,"home",86.05],[145.65,52.35,11,9,-42,6,"home",85.62],[158.62,55.91,12,8,33,1,"home",84.87],[188.62,38.91,12,7,-64,2,"home",82.01],[122.65,65.35,8.8,5.6,7,0,"home",87.13],[112,79,12,8,86,1,"home",88.52],[124.23,82.77,10,6,31,1,"home",86.44],[124,96,14,7,-66,1,"home",85.99],[99,103,16,7,-34,6,"home",87.96],[118.77,110.23,7,4.9,41,0,"home",85.74],[106.25,125,11.7,5.4,35,6,"home",84.68],[93.7,139.7,12.6,6.3,36,3,"home",84.5],[76.12,158.12,10.8,6.3,60,1,"home",84.31],[48,190,15,9,71,1,"home",84.47],[31,199,14,9,3,0,"home",84.43],[7,201,16,7,-12,1,"home",84.37],[-32,205,16,6,-2,2,"home",84.56],[-210,-641,13,7,55,2,"home",98.94],[-250.46,-716.56,13,8,-20,6,"home",101.05],[-270,-701,13,7,-13,3,"home",101.62],[-240,-664,10.8,6.3,-10,1,"home",100.97],[-278,-1088,12,6,18,1,"home",129.99],[-366,-1475,12,6,39,7,"home",170.23],[-322,-1396,15,6,44,2,"home",154.4],[-407,-1514,15,6,45,7,"home",175.1],[200.13,-651.93,23,12,4,2,"home",96.07],[233,-652,11,8,-78,3,"home",89.02],[765,-692,25,11,61,6,"home",83.01],[781,-701,22,6,60,1,"home",85.77],[820,-612,13,8,8,4,"home",83.5],[846,-606,11,9,-6,1,"home",85.77],[884,-605,14,9,4,5,"home",85.76],[899,-600,14,7,-4,7,"home",83.93],[934.07,-614.87,12.6,7.2,-7,0,"home",86.77],[951,-590,14,9,40,3,"home",82.29],[963,-571,12,7,-45,0,"home",82.36],[954,-557,12.6,6.3,44,4,"home",81.62],[934.77,-572.77,12,9,-19,1,"home",81.62],[950.25,-524,14,8,90,5,"home",81.48],[953,-513,9.9,6.3,-8,4,"home",81.08],[975,-533,15,8,-2,0,"home",81.55],[973.61,-559.77,14,7,29,4,"home",82.18],[986.75,-568,14,7,-37,1,"home",82.71],[1016,-549,20,9,-31,0,"home",82.19],[1034,-522,14,7,-27,6,"home",81.54],[995.25,-591,14,8,36,0,"home",84.12],[999.75,-615,14,9,-5,4,"home",85.24],[979,-609,15,7,38,3,"home",84.84],[965,-619,12,7,-20,0,"home",86.1],[965,-597,13,8,34,6,"home",82.93],[965,-469,22,9,-12,3,"home",80.73],[996,-457,18,9,-30,6,"home",87.74],[932,-377,15,8,21,6,"home",88.17],[753,-1065.75,17.1,11.7,-56,3,"home",85.05],[721,-1036.5,17.1,8.1,21,6,"home",83.74],[718,-1006,13,5,77,7,"glass",84.04],[758,-994,14,9,-6,1,"home",89.09],[814,-1002,14,7,40,4,"home",98.1],[445,-1876,18,7,80,7,"glass",82.5],[387.46,-1932.56,22,9,-37,3,"home",85.3],[-1533,-406,19,13,55,7,"shed",126.97],[-1518,-380,24,9,52,6,"shed",128.16],[-1496,-336,42,14,28,1,"shed",129.79],[-1442,-314,40,16,22,6,"shed",136.49],[-1389.75,-286,26.6,7.7,12,2,"shed",140.13],[-1506,-261,51,18,-6,6,"shed",135.4],[-1515.12,-246.12,53,8,-6,2,"shed",137.42],[-1413,-220,25,11,-14,3,"shed",141.42],[-1381,-201,45.9,14.4,58,5,"shed",141.57],[-1343,-199,42,7,94,6,"shed",143.72],[-1305,-203,38,32,2,6,"shed",146.85],[-1261,-211,33,13,91,6,"shed",148.98],[-1233,-213,41,13,78,0,"shed",149.68],[-1242,-151,46,16,94,6,"shed",156.85],[-1285,-119,54,14,-15,0,"shed",158.72],[-1283,-144,59,12,-15,2,"shed",155.06],[-1335,-121,41,25,-12,7,"shed",152.78],[-1483,-204,35,14,-7,6,"shed",142.38],[-1548,-155,38,16,-2,6,"shed",161.68],[-1481,-128,40,12,-6,1,"shed",164.15],[-1227,-311,40,16,-67,6,"shed",145.55],[-1210.04,-335.31,22,12,7,2,"shed",145.42],[-1186,-308,18,9,-7,6,"home",139.75],[-1130,-348,28,13,-24,0,"shed",137.98],[-1153,-270,31,8,78,1,"solar",137.9],[-1142,-274,31,8,78,1,"solar",136.71],[-1132,-276,31,8,78,7,"glass",135.2],[-1113,-169,54,6,-25,6,"shed",165.58],[-1088.46,-172.46,34,7,-25,6,"shed",165.62],[-1525,-180,32,6,-4,7,"shed",153.77],[-1483,-190,28,7,-6,6,"solar",147.03],[-1483,-176,31,9,-5,1,"solar",152.07],[-1483,-155,28,9,-5,6,"solar",159.43],[-1483,-142,27,8,0,6,"solar",161.39],[-1479.13,-116.07,27,8,0,7,"solar",166.83],[-1481,-105,27,8,2,6,"solar",168.45],[-1541,-375,21,7,-32,6,"shed",127.29],[-1558,-389,11,8,56,7,"shed",126.87],[-1428,-229,16,10,-6,3,"shed",138.96],[-1365,-227,12,7,-4,3,"shed",139.78],[-920,-434,29,14,-22,6,"shed",127.63],[-874,-442,23,14,46,0,"shed",128.78],[-947,-456,29,10,-14,1,"solar",129.29],[-871,-338,18,9,-14,5,"home",124.38],[-1001.62,-579.09,11.7,7.2,15,6,"home",145.4],[-948,-663,19,12,4,6,"shed",143.89],[-924,-718,33,11,90,2,"shed",151.72],[-975,-777,26.6,9.1,-36,7,"glass",163.91],[-978,-789,25.9,7.7,-36,7,"glass",164.72],[-1381,-637,21,10,26,6,"home",149.88],[-1421,-633,17,9,22,0,"home",151.01],[-1307.52,-524.85,13.5,8.1,-7,6,"home",140.51],[-1332,-509,16,8,-7,1,"home",135.55],[-1467,-524,14,7,14,6,"home",135.48],[-770,-25,54,11,-7,7,"glass",121.55],[-772,-10,52,12,-3,7,"glass",122.32],[-760,4,41,10,-8,7,"glass",121.57],[-761,17,36,11,-7,7,"glass",123.9],[-735,-37.25,22.5,7.2,5,1,"solar",117.84],[-728,-22,27.9,8.1,3,1,"solar",116.2],[-728,-9,27.9,8.1,3,1,"solar",116.16],[-791.56,3.46,19,7,-17,2,"home",124.52],[-688,-37,13,6,28,6,"home",115.47],[-672,-30,19,8,23,6,"home",115.77],[-682,25,15,9,-12,2,"home",121.71],[-793,104,41,9,29,1,"solar",133.16],[-795,116,41,9,29,1,"solar",133.28],[-757.12,146.88,22.5,9,-34,7,"glass",130.03],[-359,87,18,7,-51,7,"glass",93.18],[-482,-31,12,6,57,1,"home",100.57],[-377,-253,22,9,-26,1,"solar",104.69],[-424,-253,20,7,-20,1,"solar",106.15],[-398,-263,25,8,-21,1,"solar",104.65],[-439.85,-238.52,26,7,-21,7,"glass",108.84],[707,-1047,13,13,30,1,"home",81.69],[728,-991,15,7,79,7,"glass",86.72],[738,-991,12,7,83,1,"home",87.29],[787,-1001,8,6,-39,2,"home",93.33],[752.77,-634.77,11,7,-8,6,"home",82.86],[774,-628,11,6,17,2,"home",83.05],[857,-607,8,9,7,3,"home",85.99],[897,-592,8,6,15,4,"home",83.02],[575,-1767,13,5,77,1,"home",89.72],[564,-1827,11,6,45,7,"home",97.55],[501.96,-1921.31,19,9,-10,0,"home",94.21],[491,-1935,12,8,14,4,"home",91.17],[375,-1883,17,8,-59,6,"home",79.74],[363,-1894,19,7,-58,7,"glass",81.15]],Ad={x:-3696,z:-2176,cols:608,rows:374,step:8.1},Rd=[2472,5324,2471,1521,1236,761],Cd=[-3700,-2180,4941,3041],Pd={stay:[0,103.75,0],village:[-154,90.5,-457],hallSouth:[-90,89.44,-279],park:[156,82.18,-204],entry:[253,88.19,-332],lake:[261,98.85,-400],waterdeck:[321,77.89,-1165],bridge:[570,76.62,-409],town:[-981,125.5,-391],summit:[-974,409.25,-1488],poet:[-2487,108.56,-132],craft:[-2174,111.34,-277],estate:[-1961,118.84,-469],museum:[-2452,108.56,-126],gueup:[-2215,111.34,-256]},Dd=[618,381],on={pondEdge:fd,ranges:dd,bounds:pd,pond:md,terrain:gd,lod:vd,proxy:_d,roads:xd,crossings:yd,roadEnds:Md,waters:Sd,trips:Ed,stroll:wd,townBuildings:Td,homes:bd,forest:Ad,ground:Rd,texture:Cd,controls:Pd,collision:Dd},Ir=""+new URL("land-Cgnnm80t.bin",import.meta.url).href,Ld=""+new URL("ground-BlKP4h1b.webp",import.meta.url).href,Id=""+new URL("crops-ButkPQyj.webp",import.meta.url).href,Ud=""+new URL("forest-DYkVI1nn.webp",import.meta.url).href,Fd=""+new URL("trees-MOJcfbaZ.webp",import.meta.url).href,Nd=""+new URL("sky-Dwpmp442.webp",import.meta.url).href,Od=""+new URL("materials-CvXh4rQA.webp",import.meta.url).href,Bd=""+new URL("village-ChBV8iDF.webp",import.meta.url).href,zd=""+new URL("hanok-DOnmxP4z.webp",import.meta.url).href,kd=""+new URL("brush-DPR-Zu5x.webp",import.meta.url).href,tt=on,sr=on.controls,Gd=on.homes,Hd=on.texture,St=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Gn=(i,e,t)=>i+(e-i)*t;function hi(i){let e=i|0;return()=>(e=Math.imul(1664525,e)+1013904223|0,(e>>>0)/4294967296)}const xl={ground:Ld,crops:Id,forest:Ud,trees:Fd,sky:Nd,materials:Od,village:Bd,hanok:zd,brush:kd},Os={x:on.texture[0],z:on.texture[1],w:on.collision[0],h:on.collision[1]};async function Vd(){let i;if(Ir.startsWith("data:")){const e=atob(Ir.slice(Ir.indexOf(",")+1)),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);i=new Response(t)}else i=await fetch(Ir);if(!i.ok)throw Error("ELEVATION_HTTP_"+i.status);if(typeof DecompressionStream=="function"&&i.body){const e=i.body.pipeThrough(new DecompressionStream("gzip"));return new Uint8Array(await new Response(e).arrayBuffer())}return Qf(new Uint8Array(await i.arrayBuffer()))}const Wd=navigator.vendor.startsWith("Apple");async function Xd(i){if(Wd){const t=new Image;return t.src=i,await t.decode(),createImageBitmap(t)}const e=await fetch(i);if(!e.ok)throw Error("MATERIAL_HTTP_"+e.status);return createImageBitmap(await e.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none"})}async function qd(i){const e=new Rt(await Xd(xl[i]));return e.flipY=!1,i!=="village"&&(e.format=1028),(i==="forest"||i==="sky")&&(e.wrapS=1e3),i==="forest"&&(e.wrapT=1e3),e.anisotropy=i==="ground"||i==="materials"?4:2,e.needsUpdate=!0,e}function Yd(){const e=new Uint8Array(131072),t=hi(90210);for(let r=0;r<e.length;r++)e[r]=t()*256;const n=new Ka(e,256,256,1030);return n.wrapS=n.wrapT=1e3,n.magFilter=1006,n.minFilter=1008,n.generateMipmaps=!0,n.needsUpdate=!0,n}async function Zd(){const i=Object.keys(xl),[e,t]=await Promise.all([Vd().then(r=>new jd(r)),Promise.all(i.map(qd))]),n={noise:Yd(),relief:e.relief(),...Object.fromEntries(i.map((r,s)=>[r,t[s]]))};return{survey:e,textures:n}}class jd{land;position;normal;fine;coarse;roads;constructor(e){const t=this.land=hd(e,on.forest,Os);if(t.indices.length!==on.terrain*3||t.coarse.length!==on.proxy*3)throw Error("LAND_MESH_INVALID");this.position=new pt(t.positions,3),this.normal=new pt(Kd(t.positions,t.indices),4,!0),this.fine=new pt(t.indices,1),this.coarse=new pt(t.coarse,1),this.roads=t.ways.map(({kind:n,width:r,x:s,z:o,left:a,right:c})=>{const l=Array.from(a,h=>h/32),f=Array.from(c,h=>h/32);return{kind:on.roads[n],width:r,left:l,right:f,line:l.map((h,u)=>[s[u]/8,(h+f[u])/2,o[u]/8])}})}ground(e,t){return fo(this.land.heights,Os,e,t)}relief(){const{w:e,h:t}=Os,n=this.land.heights,r=new Uint8Array(e*t*4),s=wa(n,e,t,10),o=wa(n,e,t,3);for(let c=0,l=0;c<t;c++)for(let f=0;f<e;f++,l++){const h=(n[c*e+Math.min(e-1,f+1)]-n[c*e+Math.max(0,f-1)])/16,u=(n[Math.min(t-1,c+1)*e+f]-n[Math.max(0,c-1)*e+f])/16,p=127/Math.sqrt(1+h*h+u*u);r[l*4]=128-h*p,r[l*4+1]=128-u*p,r[l*4+2]=St(128+(n[l]-s[l])*3.4,0,255),r[l*4+3]=St(128+(n[l]-o[l])*9,0,255)}const a=new Ka(r,e,t);return a.magFilter=1006,a.minFilter=1008,a.generateMipmaps=!0,a.needsUpdate=!0,a}}function wa(i,e,t,n){const r=(s,o,a,c,l)=>{const f=new Float32Array(s.length),h=1/(2*n+1);for(let u=0;u<a;u++){const p=u*l,g=p+(o-1)*c;let x=s[p]*(n+1);for(let d=1;d<=n;d++)x+=s[p+d*c];for(let d=0;d<o;d++)f[p+d*c]=x*h,x+=s[Math.min(g,p+(d+n+1)*c)]-s[Math.max(p,p+(d-n)*c)]}return f};return r(r(i,e,t,1,e),t,e,e,1)}function Kd(i,e){const t=new Float32Array(i.length);for(let r=0;r<e.length;r+=3){const s=e[r]*3,o=e[r+1]*3,a=e[r+2]*3,c=i[a]-i[o],l=i[a+1]-i[o+1],f=i[a+2]-i[o+2],h=i[s]-i[o],u=i[s+1]-i[o+1],p=i[s+2]-i[o+2],g=l*p-f*u,x=f*h-c*p,d=c*u-l*h;t[s]+=g,t[s+1]+=x,t[s+2]+=d,t[o]+=g,t[o+1]+=x,t[o+2]+=d,t[a]+=g,t[a+1]+=x,t[a+2]+=d}const n=new Int16Array(i.length/3*4);for(let r=0,s=0;r<t.length;r+=3,s+=4){const o=32767/(Math.sqrt(t[r]*t[r]+t[r+1]*t[r+1]+t[r+2]*t[r+2])||1);n[s]=t[r]*o,n[s+1]=t[r+1]*o,n[s+2]=t[r+2]*o}return n}const $d=["봄","여름","가을","겨울"],Jd=["맑은 낮","노을","야경"],Qd=["맑음","물안개","구름","비","눈","낙엽"],{PI:ep,sin:Ta,cos:Bs}=Math;function tp(){const i=document.createElement("canvas");i.width=512,i.height=1224;const e=i.getContext("2d");if(!e)throw Error("SIGN_LETTERING_UNAVAILABLE");["북쪽 마을회관","남쪽 마을회관","향수호수길","옥천 선사공원","물비늘전망대","정지용문학관","옥주관","옥천관","교동집","정지용 생가"].forEach((r,s)=>{const o=102*s;e.fillStyle=s<2?"#e5dfc7":s<5?"#2b493b":s===5?"#524f48":"#34251d",e.fillRect(0,o,512,103),e.fillStyle=s<2?"#172b38":"#fff8e9",e.font=s<5?'bold 66px "Apple SD Gothic Neo","Malgun Gothic",sans-serif':'bold 78px "AppleMyungjo","Batang",serif',e.textAlign="center",e.textBaseline="middle",e.fillText(r,256,o+52,461)}),e.translate(0,1020),e.fillStyle="#e4d4af",e.fillRect(0,0,512,204),e.textAlign="left",e.fillStyle="#473a29",e.font='bold 32px "AppleMyungjo","Batang",serif',e.fillText("옥천 육영수 생가",22,59,258),e.fillStyle="#876244",e.fillRect(23,91,239,3),e.font='22px "Apple SD Gothic Neo","Malgun Gothic",sans-serif',e.fillStyle="#514839",e.fillText("교동집",23,123),e.fillText("한옥과 마당",23,157),e.fillStyle="#c6ba90",e.fillRect(286,14,207,176),e.save(),e.translate(384,108),e.scale(2.3,2.05),e.fillStyle="#555752";for(const[r,s,o,a]of[[-28,27,19,6],[-11,15,5,14],[5,29,20,6],[-25,14,5,12],[-10,11,24,6],[-9,-8,17,6],[-9,-3,5,10],[4,-3,5,10],[16,-13,11,5],[11,-36,20,6],[11,-31,5,13],[26,-31,5,13],[13,-21,15,6],[-5,-28,9,6]])e.fillRect(r,s,o,a);e.fillStyle="#6e8f83",e.fillRect(18,0,7,10),e.restore();const n=new xc(i);return n.flipY=!1,n}const ba={sunTint:[[1.66,1.51,1.28],[2.12,1.02,.46],[.25,.355,.52]],skyTint:[[.288,.322,.368],[.29,.272,.432],[.112,.164,.272]],haze:[[.765,.838,.886],[.945,.672,.512],[.176,.262,.372]],zenith:[[.262,.478,.716],[.372,.345,.52],[.016,.03,.092]]},np={sunTint:[.9,.96,1.02],skyTint:[.92,1,1.09],haze:[.7,.745,.772],zenith:[.52,.575,.62]},Aa=["noise","relief","ground","crops","forest","trees","sky","materials","village","hanok","brush"];class ip{u;desired={season:1,time:0,weather:0};moving=!0;onChange=()=>{};constructor(){const e=()=>new ot(new z);this.u={sunDepth:new ot(null),sunClip:new ot(new gt),shadowSize:e(),season:new ot(new at(0,1,0,0)),mood:new ot(new z(1,0,0)),air:new ot(new at(0,0,0,0)),sun:new ot(new z(-.65,.72,-.24).normalize()),seconds:new ot(0),falling:new ot(0),sprout:new ot(1),leaves:new ot(0),overcast:new ot(0),fog:new ot(new Re),sunTint:e(),skyTint:e(),haze:e(),zenith:e(),extent:new ot(new at(...Hd)),reflected:new ot(0),ortho:new ot(0),reflection:new ot(null),mirror:new ot(new gt),resolution:new ot(new Re(1,1)),dpr:new ot(1),signMap:new ot(tp()),...Object.fromEntries(Aa.map(t=>[t+"Map",new ot(null)]))},this.advance(0,1)}attach(e){for(const t of Aa)this.u[`${t}Map`].value=e[t]}change(e,t=!1){this.desired={...e},this.moving=!0,t&&this.advance(0,1),this.onChange()}advance(e,t=1-Math.exp(-e*6.8),n=1){const{u:r,desired:{season:s,time:o,weather:a}}=this;if(r.seconds.value=(r.seconds.value+e*n)%65536,r.falling.value=(r.falling.value+e)%65536,!this.moving)return;let c=!0;const l=(T,A,b)=>{for(let E=0;E<A;E++){const y=T.getComponent(E),S=E===b?1:0;if(y===S)continue;const P=Math.abs(y-S)<.001;T.setComponent(E,P?S:y+(S-y)*t),!P&&t<1&&(c=!1)}};l(r.season.value,4,s),l(r.mood.value,3,o),l(r.air.value,4,a-1);const f=a===5?1:0;Math.abs(r.leaves.value-f)<.001||t===1?r.leaves.value=f:(r.leaves.value+=(f-r.leaves.value)*t,c=!1);const{x:h,y:u,z:p}=r.mood.value,{x:g,y:x,z:d,w:m}=r.air.value,M=ep*(.232-.187*u-.174*p),v=-1.075+.078*u+.422*p;r.sun.value.set(Ta(v)*Bs(M),Ta(M),-Bs(v)*Bs(M));const _=r.overcast.value=x*.69+d*.92+m*.95;for(const T of Object.keys(ba)){const[A,b,E]=ba[T],y=np[T],S=r[T].value;for(let P=0;P<3;P++){const L=A[P]*h+b[P]*u+E[P]*p,I=(A[1]*h+b[1]*u+E[1]*p)*(T==="sunTint"?.2:T==="skyTint"?1.62:1),F=T==="sunTint"||T==="skyTint"?y[P]*I:y[P]*(h+u*.8+p*.3),B=T==="sunTint"||T==="skyTint"?1+m*[-.05,.01,.09][P]:1;S.setComponent(P,(L+(F-L)*_*(T==="sunTint"||T==="skyTint"?1:.82))*B)}}r.fog.value.set(7e-5+6e-5*_+19e-5*d+13e-5*m+1e-5*u,1.02+.5*_+.3*u),this.moving=!c}shader(e,t){return new Jt({uniforms:this.u,vertexShader:Pa+e,fragmentShader:Pa+ap+t})}}const[Ra,zs,rp,Ca,sp,op]=tt.ground,Wi=i=>i.toFixed(7),Pa=`
uniform float seconds, falling, sprout, reflected, ortho, dpr, leaves, overcast;
uniform vec3 sun, mood, sunTint, skyTint, haze, zenith;
uniform vec4 season, air, extent;
uniform vec2 resolution, fog;
uniform sampler2D noiseMap, reliefMap, groundMap, hanokMap, signMap, brushMap, villageMap, forestMap, treesMap, skyMap, materialsMap, cropsMap;
// Some iOS Safari renderers return zero from sampler2DShadow even for a clear depth buffer.
uniform highp sampler2D sunDepth;
uniform mat4 sunClip;
uniform vec3 shadowSize;
#define day mood.x
#define dusk mood.y
#define night mood.z
#define spring season.x
#define summer season.y
#define autumn season.z
#define winter season.w
#define mist air.x
#define cloudy air.y
#define rain air.z
#define snow air.w
float sat(float x){return clamp(x,0.,1.);}
float hash2(vec2 p){
  vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
  p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 x){
  vec2 i=floor(x),f=x-i;
  return textureLod(noiseMap,(i+f*f*(3.-2.*f)+.5)*.00390625,0.).r;
}
float remap(float a,float b,float t){return sat((t-a)/(b-a));}
float lum(vec3 c){return dot(c,vec3(.25,.62,.13));}
vec3 tone(vec3 a,vec3 b,vec3 c){return day*a+dusk*b+night*c;}
vec3 year(vec3 a,vec3 b,vec3 c,vec3 d){return spring*a+summer*b+autumn*c+winter*d;}
vec2 siteUV(vec2 p){return (p-extent.xy+.5)/extent.zw;}
float inland(vec2 uv){return min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));}
vec3 slope(vec4 relief){
  vec2 q=(relief.xy-.50196)*2.008;
  return vec3(q.x,sqrt(max(.04,1.-dot(q,q))),q.y);
}
// Distant slopes use simplified terrain, up to two metres off; pull only the depth forward so roads and ponds stay on top.
float forward(vec3 wp,mat4 view,vec4 clip){
  vec3 toEye=cameraPosition-wp;
  float away=length(toEye);
  float lead=smoothstep(740.,1000.,away)*2.2*(1.-ortho);
  if(lead<=0.)return clip.z;
  vec4 front=view*vec4(wp+toEye*(lead/away),1.);
  return front.z/front.w*clip.w;
}
vec3 sunSpace(vec3 p){return (sunClip*vec4(p,1.)).xyz*.5+.5;}
float shadowBias(float incidence){return (.03+shadowSize.y*(.72+1.37*min(3.14,sqrt(max(0.,1.-incidence*incidence))/max(.1,incidence))))/shadowSize.z;}
float shadowFade(vec3 q,float f){
  float edge=smoothstep(0.,.089,min(min(q.x,1.-q.x),min(q.y,1.-q.y)));
  return mix(1.,f,edge*(1.-overcast*.72)*(1.-night*.62));
}
float sunTap(vec3 p,float incidence){
  vec3 q=sunSpace(p);
  q.z-=shadowBias(incidence);
  float s=shadowSize.x;
  vec2 c=q.xy/s-.5,b=(floor(c)+.5)*s,d=fract(c);
  vec2 low=step(q.zz,vec2(textureLod(sunDepth,b,0.).r,textureLod(sunDepth,b+vec2(s,0.),0.).r));
  vec2 high=step(q.zz,vec2(textureLod(sunDepth,b+vec2(0.,s),0.).r,textureLod(sunDepth,b+s,0.).r));
  vec2 row=mix(low,high,d.y);
  return shadowFade(q,mix(row.x,row.y,d.x));
}
`,ap=`
float sunlight(vec3 p,float incidence){
  vec3 q=sunSpace(p);
  q.z-=shadowBias(incidence);
  float s=shadowSize.x;
  vec2 coord=q.xy/s;
  vec2 base=(floor(coord)+.5)*s;
  vec2 d=fract(coord);
  vec2 a=.5*(1.-d)*(1.-d),b=.5*d*d;
  vec2 mid=1.-a-b;
  vec3 weightX=vec3(a.x,mid.x,b.x);
  vec3 weightY=vec3(a.y,mid.y,b.y);
  float f=0.;
  for(int iy=0;iy<3;iy++){
    for(int ix=0;ix<3;ix++){
      f+=weightX[ix]*weightY[iy]*step(q.z,textureLod(sunDepth,base+vec2(ix-1,iy-1)*s,0.).r);
    }
  }
  return shadowFade(q,f);
}
float halfPlane(float k,vec2 uv){
  return texture2D(groundMap,vec2(uv.x*${Wi(rp/Ra)},(k+clamp(uv.y,.0006,.9994))*${Wi(Ca/zs)})).r;
}
vec2 quarterPlane(float k,vec2 uv){
  return vec2(k*.5+clamp(uv.x,.0008,.9992)*${Wi(sp/Ra)},${Wi(3*Ca/zs)}+clamp(uv.y,.0014,.9986)*${Wi(op/zs)});
}
#define occlusionAt(uv) halfPlane(0.,uv)
#define soilAt(uv) halfPlane(1.,uv)
#define parcelAt(uv) ((halfPlane(2.,uv)-.50196)*21.25)
#define woodsAt(uv) texture2D(groundMap,quarterPlane(1.,uv)).r
// Rayleigh-weighted extinction keeps near slopes crisp and turns far ridges pale blue.
vec3 aerial(vec3 c,vec3 world){
  vec3 ray=world-cameraPosition;
  float dist=length(ray);
  float h=max(0.,world.y-74.);
  float far=smoothstep(1500.,8600.,dist);
  float a=(dist*fog.x+far*far*fog.y)*(.56+.44*exp(-h*.0042));
  a+=mist*min(dist*.0019,1.12)*exp(-h*.0125);
  if(ortho>.5)a=.03;
  vec3 pass=exp(-a*mix(mix(vec3(.74,1.,1.36),vec3(1.10,1.,1.02),dusk),vec3(1.),overcast));
  vec3 veil=haze;
  veil+=dusk*(1.-overcast)*pow(max(0.,dot(ray/dist,sun)),6.)*vec3(.12,.062,.0);
  return c*pass+veil*(1.-pass);
}
vec3 film(vec3 x){return sqrt(clamp(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0.,1.));}
// Albedo and light are combined in linear space so sun and shade separate the way a camera records them.
vec3 lit(vec3 base,float direct,float ambient){
  base=max(base,0.)*(1.-.17*smoothstep(.56,.95,lum(base)));
  vec3 c=film(base*base*(sunTint*direct+skyTint*ambient));
  return mix(lum(c)*(1.+night*vec3(-.22,.03,.42)),c,.94-.12*overcast-.34*night);
}
vec3 sky(vec3 dir){
  float h=max(0.,dir.y);
  float t=pow(sat(h*1.55),.61);
  float glow=sat(dot(dir,sun));
  vec3 col=mix(haze,zenith,t);
  float az=acos(clamp(dir.x/max(length(dir.xz),.001),-1.,1.))*.31831;
  float photo=texture2D(skyMap,vec2(az*1.45+.00042*seconds,clamp(1.-h*1.42,.02,.997))).r;
  float cloud=remap(.56-h*.69,.914,photo);
  cloud*=smoothstep(.008,.16,h)*(1.-smoothstep(.54,.8,h));
  vec3 airy=tone(vec3(.972,.972,.955),mix(vec3(.60,.42,.45),vec3(1.,.79,.55),glow),vec3(.15,.205,.31));
  col=mix(col,airy,cloud*sat(.61+cloudy*.49+rain*.2)*(1.-overcast*.38));
  float clear=1.-overcast;
  col+=(vec3(.93,.54,.194)*dusk*pow(glow,8.)*.33+vec3(1.,.82,.6)*(day*.22+dusk*.6)*pow(glow,48.))*clear;
  col+=vec3(1.,.87,.74)*(1.-smoothstep(.004,.011,length(dir-sun)))*(1.-night)*clear;
  if(night>.01&&h>.02){
    vec2 st=vec2(atan(dir.x,dir.z),asin(clamp(dir.y,-1.,1.)))*218.;
    float sparkle=hash2(floor(st));
    float star=(1.-smoothstep(.04,.26,length(fract(st)-.5)))*smoothstep(.966,1.,sparkle);
    col+=star*(.35+sin(sparkle*879.+seconds*1.55)*.13)*night*smoothstep(.02,.29,h)*clear;
    col+=vec3(.66,.854,1.)*night*(pow(glow,18.)*.099+pow(glow,312.)*.26)*clear;
    col+=vec3(1.,.976,.92)*night*(1.-smoothstep(.010,.012,distance(dir,sun)))*clear;
  }
  return col;
}
vec3 forest(float value,float zone,float r,float pine,float blossom){
  vec3 springC=mix(vec3(.345,.405,.215),vec3(.495,.530,.285),zone);
  springC=mix(springC,vec3(.70,.60,.60),blossom*.85);
  vec3 summerC=mix(vec3(.232,.296,.178),vec3(.408,.440,.232),zone);
  summerC=mix(summerC,vec3(.372,.372,.226),smoothstep(.72,1.,r)*.6);
  vec3 fallC=mix(vec3(.400,.262,.165),vec3(.560,.395,.200),sat(zone*.95+r*.22));
  fallC=mix(fallC,vec3(.500,.215,.135),smoothstep(.62,.93,r)*.78);
  fallC=mix(fallC,vec3(.345,.352,.196),smoothstep(.34,.08,r)*.75);
  vec3 winterC=mix(vec3(.44,.395,.355),vec3(.57,.52,.465),zone);
  vec3 seasonal=year(springC,summerC,fallC,winterC);
  vec3 needle=year(vec3(.236,.290,.190),vec3(.214,.264,.182),vec3(.240,.276,.180),vec3(.226,.262,.208));
  seasonal=mix(seasonal,needle*(.90+.26*zone),pine);
  vec3 col=seasonal*value;
  float cover=sat(snow*.86+winter*.44);
  return mix(col,vec3(.80,.835,.87)*(.44+.50*value),cover*smoothstep(.56,1.3,value));
}
float material(vec2 uv,vec2 quadrant){
  return textureGrad(materialsMap,quadrant*.5+.004+fract(uv)*.492,dFdx(uv)*.49,dFdy(uv)*.49).r;
}
float crop(vec2 uv,vec2 quadrant,vec2 dx,vec2 dy){
  return textureGrad(cropsMap,quadrant*.5+.008+fract(uv)*.482,dx*.48,dy*.48).r;
}
#define TURF vec3(1.04,1.07,.72)
#define DIRT vec3(1.10,1.,.79)
`,lp=new gt,yl=(i,e)=>i.setFromProjectionMatrix(lp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),cp=i=>{const e=i.shader(`
    varying vec3 ray;
    void main(){
      vec3 d=vec3(position.xy,-1.);
      ray=vec3(d.x/projectionMatrix[0][0],d.y/projectionMatrix[1][1],-1.)*mat3(viewMatrix);
      gl_Position=vec4(position,1.);
    }`,`
    varying vec3 ray;
    void main(){gl_FragColor=vec4(sky(normalize(ray)),1.);}
  `);return e.depthWrite=!1,e};function hp(i){const e=new Lt;e.setAttribute("position",new Kt([-1,-1,1,3,-1,1,-1,3,1],3));const t=new _t(e,i);return t.frustumCulled=!1,t.renderOrder=4,t.userData.shadeless=!0,t}const up=i=>i.shader(`
  varying vec3 wp,n;
  varying float zone;
  void main(){
    wp=position;n=normal;
    zone=.06+.42*noise(wp.xz*.008)+.26*noise(wp.xz*.025)+.2*noise(wp.xz*.0021)+.118*sin(dot(wp.xz,vec2(.0031,.0065)));
    gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
  }`,`
  varying vec3 wp,n;
  varying float zone;
  void main(){
    vec2 p=wp.xz,uv=siteUV(p);
    float d=length(wp-cameraPosition);
    float inside=smoothstep(.002,.026,inland(uv));
    vec4 relief=texture2D(reliefMap,uv);
    vec3 N=normalize(n);
    N=normalize(mix(N,slope(relief),inside*smoothstep(420.,950.,d)*(1.-ortho)));
    float ridge=mix(.5,relief.b,inside),dip=mix(.5,relief.a,inside);
    float woods=mix(1.,smoothstep(.06,.94,woodsAt(uv)),inside);
    float occlusion=mix(1.,occlusionAt(uv),inside);
    vec2 q=vec2(.812*p.x+.584*p.y,-.584*p.x+.812*p.y);
    vec2 px=dFdx(p),py=dFdy(p);
    float grain=texture2D(forestMap,p*.025).r;
    vec3 ground=vec3(0.);
    float shelter=1.;
    if(woods>.004){
      float crowns=texture2D(forestMap,q*.0071).r,stands=texture2D(forestMap,p*.0029).r;
      float value=.30+crowns*1.36+stands*.62;
      float mixture=sat(zone*.70+.34*noise(p*.021)+(ridge-.5)*.36);
      float pine=smoothstep(.45,.85,.80*noise(.0105*q)+.26*zone+(ridge-.5)*.7)*.8;
      ground=forest(value,mixture,stands*1.25,pine,0.);
      shelter=.74+.52*crowns;
    }
    if(woods<.996){
      float soil=soilAt(uv),parcel=parcelAt(uv)*inside;
      float tilled=smoothstep(.25,1.35,parcel);
      float hedge=1.-smoothstep(.55,2.05,abs(parcel));
      float isPark=(1.-smoothstep(.88,1.09,length((p-vec2(156.,-220.))/vec2(75.,88.))))*step(p.y,-138.);
      float patches=.27*noise(q*.098)+.22*noise(q*.32)+.28*noise(p*.023)+.23*noise(p*.011);
      vec3 paddy=year(vec3(.42,.43,.31),vec3(.318,.390,.200),vec3(.575,.488,.300),vec3(.505,.455,.365));
      vec3 meadow=year(vec3(.455,.470,.275),vec3(.378,.424,.240),vec3(.470,.395,.258),vec3(.535,.480,.375));
      vec3 bare=vec3(.625,.548,.442);
      vec3 field=mix(paddy,meadow,remap(.23,.56,soil));
      field=mix(field,bare,remap(.575,.82,soil)*.82);
      field=mix(field,vec3(.575,.555,.515),remap(.83,.92,soil));
      float weeds=crop(q*.042+p*.015,vec2(0.,1.),vec2(dot(px,vec2(.812*.042+.015,.584*.042)),dot(px,vec2(-.584*.042,.812*.042+.015))),
        vec2(dot(py,vec2(.812*.042+.015,.584*.042)),dot(py,vec2(-.584*.042,.812*.042+.015))));
      vec3 rough=field*(.56+.52*patches+.46*(grain-.24)+.42*weeds);
      rough=mix(rough,rough*vec3(1.17,1.02,.86),smoothstep(.47,.70,patches)*.5*(1.-winter));
      rough=mix(rough,vec3(.415,.436,.262)*(.72+.24*patches+.42*weeds),isPark*(1.-winter)*(1.-step(.75,soil)));
      if(tilled>.002){
        float angle=texelFetch(groundMap,ivec2(quarterPlane(0.,uv)*vec2(textureSize(groundMap,0))),0).r*3.1415926;
        vec2 u=vec2(cos(angle),sin(angle)),v=vec2(-u.y,u.x);
        vec2 rows=vec2(dot(p,u),dot(p,v));
        vec2 k=vec2(.11,.093);
        float leaf=crop(rows*k,vec2(step(.421,soil),0.),vec2(dot(px,u),dot(px,v))*k,vec2(dot(py,u),dot(py,v))*k);
        float width=length(vec2(dot(px,u),dot(py,u)));
        float ridges=cos(rows.x*2.15)*(1.-smoothstep(.5,1.6,width));
        float near=1.-smoothstep(260.,1100.,d);
        float sown=.80+.30*noise(rows*vec2(.21,.043))+.16*(patches-.5);
        vec3 crops=field*sown*mix(.99,.52+1.36*leaf+.15*ridges,near);
        ground=mix(mix(rough,crops,tilled*(1.-remap(.75,.88,soil))),ground,woods);
      }else ground=mix(rough,ground,woods);
      ground=mix(ground,vec3(.372,.385,.236)*(.62+.72*patches+.42*grain),.86*hedge*(1.-woods));
      if(d<420.){
        float near=1.-smoothstep(40.,420.,d);
        vec2 g=p*.13,e=p*.14;
        float turf=textureGrad(materialsMap,.004+fract(g)*.492,px*.0637,py*.0637).r;
        float dirt=crop(e,vec2(1.),px*.14,py*.14);
        vec3 detail=mix(TURF*turf,DIRT*dirt,smoothstep(.42,.72,soil));
        ground*=mix(vec3(1.),.37+detail*1.26,near*(1.-.5*tilled)*(1.-woods));
      }
      float cover=sat(winter*.62+snow*.88)*(.82+.18*grain);
      ground=mix(ground,vec3(.775,.80,.825),cover*(1.-woods));
    }
    float mud=(1.-smoothstep(69.05,71.4+grain*1.4,wp.y))*(1.-winter*.4);
    ground=mix(ground,vec3(.60,.545,.45)*(.70+grain*.58),mud);
    float incidence=dot(sun,N);
    float direct=max(0.,incidence);
    if(direct>0.)direct*=d<700.?sunlight(wp,incidence):sunTap(wp,incidence);
    direct*=1.-(1.-overcast)*.22*smoothstep(.52,.78,noise(p*.0016+seconds*.006));
    float open=clamp(.30+.82*occlusion,.3,1.06)*(.80+.20*N.y)*(.72+.56*dip)*mix(1.,shelter,woods);
    gl_FragColor=vec4(aerial(lit(ground,direct*mix(1.,shelter,woods),open),wp),1.);
  }`);class fp{constructor(e,t){this.survey=e,this.material=t;let n=0;for(const r of this.chunks)r.low=n,n+=r.lowCount}group=new pn;frustum=new $r;pool=[];chunks=tt.ranges.map(([e,t,n,r,s,o],a)=>({start:e,count:t,sphere:new Ni(new z(n,r,s),o),low:0,lowCount:tt.lod[a]}));show(e,t){yl(this.frustum,e);const n=[];let r=0;for(const{start:s,count:o,low:a,lowCount:c,sphere:l}of this.chunks){if(!this.frustum.intersectsSphere(l)){r+=c;continue}const f=t==="exact"||t==="view"&&e.position.distanceTo(l.center)-l.radius<760,h=n.at(-1);h&&h.fine===f&&(f?h.start+h.count===s:r<2400)?h.count=(f?s+o:a+c)-h.start:n.push({fine:f,start:f?s:a,count:f?o:c}),r=0}for(const s of[!0,!1]){const o=n.filter(c=>c.fine===s),a=this.pool.filter(c=>c.fine===s);for(;a.length<o.length;)a.push(this.add(s));a.forEach(({mesh:c},l)=>{c.visible=l<o.length,c.visible&&c.geometry.setDrawRange(o[l].start,o[l].count)})}}add(e){const{survey:t}=this,n=new Lt;n.setAttribute("position",t.position),n.setAttribute("normal",t.normal),n.setIndex(e?t.fine:t.coarse);const r=new _t(n,this.material);r.name="마성산과 수북리",r.frustumCulled=!1,r.renderOrder=3,r.userData.terrain=!0,this.group.add(r);const s={mesh:r,fine:e};return this.pool.push(s),s}}const dp=i=>St(1.06-(i-420)*285e-6,0,1),pp=i=>{const e=i.shader(`
    attribute vec4 origin,plant;
    varying vec2 st,local;
    varying vec4 spec;
    varying vec3 wp,toSun;
    varying vec3 shade;
    void main(){
      vec3 root=origin.xyz*vec3(.125,.03125,.125);
      float radius=plant.x/30.,h=plant.y*.1,t=plant.z,r=plant.w/255.,rank=origin.w*.0009765;
      vec3 v=cameraPosition-root;
      float away=length(v);
      float keep=mix(clamp(1.06-(away-420.)*.000285,0.,1.),1.,ortho);
      vec2 at=siteUV(root.xz);
      keep*=smoothstep(0.,.071,inland(at));
      if(t>=4.)keep*=1.-smoothstep(185.,390.,away)*(1.-ortho);
      float grown=sat((keep-rank)*11.)*smoothstep(rank*.55,rank*.55+.45,sprout);
      if(grown<=0.||(away>1100.&&radius<1.4&&ortho<.5)){gl_Position=vec4(2.,2.,2.,1.);return;}
      float spread=1.+.42*(1.-keep)*(1.-ortho);
      radius*=grown*spread;h*=grown*mix(1.,spread,.4);
      vec3 east=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);
      vec3 up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
      float altitude=mix(sat(v.y/max(away,.01)),1.,ortho)*(1.-reflected);
      float top=smoothstep(.53,.985,altitude);
      vec3 axis=mix(vec3(0.,1.,0.),up,smoothstep(.34,.974,altitude));
      float size=mix(h,radius*2.21,top);
      wp=root+vec3(0.,h*(.46+.159*top),0.)+east*(position.x*radius*2.1)+axis*position.y*size;
      float wind=sin(seconds*1.22+root.x*.43+root.z*.18)*(t>=6.?.084:.014)*h*(uv.y*uv.y);
      wp.x+=wind*(1.+rain*2.)*(1.-smoothstep(30.,250.,away));
      float p=step(.5,t)*step(t,1.5);
      float blossom=step(2.5,t)*(1.-step(3.5,t));
      vec4 relief=texture2D(reliefMap,at);
      float mixture=sat(.04+.70*r+.30*noise(root.xz*.021)+.16*sin(root.z*.0148+root.x*.0067)+(relief.b-.5)*.36);
      spec=vec4(mixture,r,p,blossom);
      float species=mix(t,2.,blossom);
      if(t<4.&&p<.5&&winter>.51&&r>.34&&radius>1.65)species=3.;
      st=vec2(mod(species,2.),floor(species/2.))*.5+vec2(mix(uv.x,1.-uv.x,step(.55,r)),1.-uv.y)*.492+.004;
      local=vec2(position.x*2.,position.y*2.);
      vec3 N=slope(relief);
      float face=dot(sun,N);
      vec3 probe=root+vec3(0.,h*(.40+.55*uv.y),0.)+east*position.x*radius*1.2+sun*(radius*1.25+.55);
      shade.x=sunTap(probe,.8)*mix(1.,smoothstep(-.10,.62,face),smoothstep(1.4,3.4,radius));
      shade.y=top;
      shade.z=(.72+.56*relief.a)*(.86+.28*r);
      vec3 toward=v/max(away,.01);
      toSun=vec3(dot(sun,east),dot(sun,normalize(axis)),dot(sun,toward));
      gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
    }`,`
    varying vec2 st,local;
    varying vec4 spec;
    varying vec3 wp,toSun;
    varying vec3 shade;
    float cut(float alpha,float limit){return sat((alpha-limit)/max(fwidth(alpha),.02)+.5);}
    void main(){
      float round=max(0.,1.-dot(local,local)*.86);
      float wrap=sat(.32+.70*dot(vec3(local*.92,sqrt(round)),toSun));
      if(st.y>=1.){
        vec2 uv=st-vec2(0.,1.),cell=fract(uv*2.);
        float border=min(min(cell.x,1.-cell.x),min(cell.y,1.-cell.y));
        float mask=cut(texture2D(brushMap,vec2(uv.x,.5+uv.y*.5)).r*smoothstep(.0,.045,border),.38);
        if(mask<mix(.05,.5,reflected))discard;
        float value=texture2D(brushMap,vec2(uv.x,uv.y*.5)).r;
        float tuft=step(.50,uv.y),h=1.-cell.y;
        vec3 hedge=mix(vec3(.248,.300,.184),vec3(.385,.420,.240),spec.y*.62);
        vec3 herb=mix(vec3(.300,.346,.200),vec3(.418,.428,.252),spec.y);
        vec3 autumnC=mix(vec3(.330,.350,.210),vec3(.590,.440,.245),smoothstep(.47,1.,spec.y));
        vec3 leaf=year(mix(hedge,herb,.4)*1.12,mix(hedge,herb,tuft),mix(autumnC,vec3(.500,.395,.240),tuft*.78),vec3(.485,.430,.345));
        leaf*=.54+value*1.02;
        leaf=mix(leaf,vec3(.95,.93,.82),step(.50,uv.x)*tuft*smoothstep(.749,.983,value)*(spring+summer));
        float cover=smoothstep(.34,.84,value)*sat(winter*.66+snow)*smoothstep(.11,.79,h);
        leaf=mix(leaf,vec3(.80,.825,.855)*(.5+value*.6),cover);
        vec3 color=lit(leaf,shade.x*(.30+.70*wrap)*(.45+.62*h),(.44+.62*h)*shade.z);
        gl_FragColor=vec4(aerial(color,wp),mask);
        return;
      }
      float alpha=texture2D(treesMap,vec2(st.x,.5+st.y*.5)).r;
      float h=1.-fract(st.y*2.);
      float top=shade.y*(1.-winter*.77*(1.-spec.z));
      float canopy=0.;
      if(top>.013){
        vec2 q=fract(st*2.)-.5;
        canopy=texture2D(forestMap,wp.xz*.0076).r;
        float rim=length(q)+.12*(.5-noise(wp.xz*.74))+.127*(.31-canopy);
        alpha=mix(alpha,1.-smoothstep(.405,.5,rim),top);
        h=mix(h,.935-.72*rim,top);
      }
      float mask=cut(alpha,.42);
      if(mask<mix(.05,.5,reflected))discard;
      float value=.50+texture2D(treesMap,vec2(st.x,st.y*.5)).r*1.36;
      value=mix(value,.46+canopy*1.52,top*.84);
      float bare=step(.5,st.x)*step(.5,st.y);
      float branches=max(bare,(1.-smoothstep(.02,.17,h))*step(.46,st.x*2.)*.56);
      vec3 col=forest(value,spec.x,spec.y,spec.z,spec.w);
      col=mix(col,vec3(.50,.445,.385)*(.35+.75*value),branches*.77*(1.-top));
      float direct=shade.x*mix(wrap*(.60+.46*h),.44+.60*wrap,top);
      vec3 color=lit(col,direct,(.50+.66*h)*shade.z);
      gl_FragColor=vec4(aerial(color,wp),mask);
    }`);return e.alphaToCoverage=!0,e.forceSinglePass=!0,e},mp=(()=>{const i=new Uint8Array(64);for(let e=0;e<8;e++)for(let t=0;t<8;t++){let n=0;for(let r=0;r<3;r++)n=n<<2|((t^e)>>r&1)<<1|e>>r&1;i[e*8+t]=n}return i})();class gp{group=new pn;constructor({land:{origins:e,plants:t}},n){const r=t.length/4,{x:s,z:o,step:a}=tt.forest,c=Math.ceil(tt.texture[2]/470)+1,l=470*8,f=tt.texture[0]*8,h=tt.texture[1]*8,u=c*(Math.ceil(tt.texture[3]/470)+1)*2,p=new Uint32Array(r),g=new Uint32Array(u*64+1);for(let b=0;b<r;b++){const E=e[b*3],y=e[b*3+2],S=Math.floor((E/8-s)/a),P=Math.floor((y/8-o)/a),L=((y-h)/l|0)*c+((E-f)/l|0),I=p[b]=(L*2+(t[b*4+2]>3?1:0))*64+mp[(P&7)*8+(S&7)];g[I+1]++}for(let b=0;b<u*64;b++)g[b+1]+=g[b];const x=g.slice(),d=new Int16Array(r*4),m=new Uint8Array(r*4);for(let b=0;b<r;b++){const E=x[p[b]]++;for(let y=0;y<3;y++)d[E*4+y]=e[b*3+y];d[E*4+3]=(p[b]&63)*16+(t[b*4+3]>>4);for(let y=0;y<4;y++)m[E*4+y]=t[b*4+y]}const M=new Ko(d,4),v=new Ko(m,4),_=new ci(1,1),T=new Vn,A=new z;for(let b=0;b<u;b++){const E=g[b*64],y=g[b*64+64]-E;if(!y)continue;T.makeEmpty();for(let L=E;L<E+y;L++)T.expandByPoint(A.set(d[L*4]/8,d[L*4+1]/32,d[L*4+2]/8));const S=new ho;S.setAttribute("position",_.attributes.position),S.setAttribute("uv",_.attributes.uv),S.setIndex(_.index),S.setAttribute("origin",new Wr(M,4,E*4)),S.setAttribute("plant",new Wr(v,4,E*4)),S.instanceCount=y,S.boundingSphere=T.expandByScalar(18).getBoundingSphere(new Ni);const P=new _t(S,n);Object.assign(P.userData,{low:b%2===1,count:y,foliage:!0}),P.renderOrder=1,this.group.add(P)}}show(e,t){for(const n of this.group.children){const{low:r,count:s}=n.userData,o=n.geometry.boundingSphere,a=Math.max(0,o.center.distanceTo(e.position)-o.radius),c=t==="exact"?1:r&&(t==="coarse"||a>390)?0:dp(a)*(t==="coarse"?.62:1);n.visible=c>.01,n.geometry.instanceCount=Math.min(s,Math.ceil(c*s*1.04))}}}const vp=i=>i.shader(`
  varying vec3 wp;
  varying vec4 projected;
  uniform mat4 mirror;
  void main(){
    wp=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
    if(wp.y>100.)gl_Position.z=forward(wp,projectionMatrix*viewMatrix,gl_Position);
    projected=mirror*vec4(wp,1.);
  }`,`
  uniform sampler2D reflection;
  varying vec3 wp;
  varying vec4 projected;
  void main(){
    vec2 p=wp.xz;
    float d=distance(wp,cameraPosition),t=seconds;
    vec3 eye=(cameraPosition-wp)/d;
    // Mipmaps average each octave toward a flat surface, so distant water stays calm instead of sparkling.
    vec2 swell=texture2D(noiseMap,p*.00118+vec2(.0016,-.0009)*t).rg-.5;
    vec2 wave=texture2D(noiseMap,vec2(p.x*.83+p.y*.55,p.y*.83-p.x*.55)*.0062+vec2(-.0031,.0042)*t).rg-.5;
    vec2 chop=texture2D(noiseMap,p*.0271+vec2(.0117,.0076)*t).rg-.5;
    float near=1.-smoothstep(90.,900.,d);
    vec2 ripple=(swell*.036+wave*.052+chop*.056*near)*(1.+.7*rain);
    vec3 normal=normalize(vec3(ripple.x,1.,ripple.y));
    float facing=max(.02,dot(eye,normal));
    float fresnel=.024+.976*pow(1.-facing,5.);
    vec3 r=reflect(-eye,normal);
    r.y=abs(r.y);
    vec2 coords=projected.xy/max(.0001,projected.w)*.5+.5;
    coords+=ripple*vec2(.62,1.05)*(.35+.65*near);
    vec3 above=sky(r);
    if(wp.y<100.){
      float vis=smoothstep(.0,.045,inland(coords))*step(.0,projected.w)*(1.-ortho);
      if(vis>.0)above=mix(above,texture2D(reflection,coords).rgb,vis);
    }else above=mix(above,lit(vec3(.36,.43,.27),.45,.8),.42);
    float shoal=remap(.54,.998,texture2D(groundMap,quarterPlane(0.,siteUV(p))).r)*step(0.,inland(siteUV(p)));
    float drift=noise(p*.0062+t*.01)*.6+noise(p*.021)*.4;
    vec3 body=mix(vec3(.255,.335,.375),vec3(.300,.372,.388),drift);
    body=mix(body,vec3(.470,.462,.352),shoal*.72);
    if(wp.y>100.)body=mix(body,vec3(.315,.362,.285),.55);
    vec3 r2=normalize(vec3(-sun.x,sun.y,-sun.z));
    float shadow=d<1600.?sunTap(wp,sun.y):1.;
    vec3 deep=lit(body,.50*shadow*sun.y+.10,.62);
    vec3 color=mix(deep,above,min(.95,fresnel*1.12+.075));
    float glint=sat(dot(r,sun));
    float sparkle=pow(glint,620.)*(.6+2.2*max(0.,chop.x+wave.y));
    float sheen=pow(glint,42.)*(.10*day+.34*dusk);
    float path=pow(abs(dot(normalize(r.xz+.0001),normalize(sun.xz))),60.)*pow(glint,6.);
    color+=((tone(vec3(1.,.97,.9),vec3(1.,.66,.34),vec3(.47,.6,.82))*(sparkle+sheen))
      +vec3(.364,.521,.719)*night*path*(.18+.5*max(0.,wave.x+chop.y+.2)))*(1.-overcast)*mix(.35,1.,shadow);
    if(rain>.02&&d<550.){
      vec2 tc=p*1.74;
      float t0=fract(hash2(floor(tc))*13.51-t*1.37);
      float circle=1.-smoothstep(.012,.069,abs(length(fract(tc)-.5)-.46*(1.-t0)));
      color+=rain*circle*t0*.086*(1.-night*.69)*(1.-smoothstep(55.,324.,d));
    }
    gl_FragColor=vec4(aerial(color,wp),1.);
  }`);class _p{constructor(e,t,n){this.light=e,this.target=new Pn(n?400:704,n?300:440,{depthBuffer:!0,stencilBuffer:!1,type:1009,minFilter:1006,magFilter:1006,generateMipmaps:!1,wrapS:1001,wrapT:1001,samples:0}),e.u.reflection.value=this.target.texture;const r=o=>{o.rotation.x=-Math.PI/2,o.renderOrder=3.5,o.userData.shadeless=!0,this.group.add(o)},s=new _t(new ci(11800,12700),t);s.position.set(1900,69,-1400),r(s);for(const{edge:o,level:a}of[{edge:tt.pondEdge,level:tt.pond},...tt.waters]){const c=new nl;for(const[f,[h,u]]of o.entries())f===0?c.moveTo(h,-u):c.lineTo(h,-u);const l=new _t(new lo(c),t);l.position.y=a,r(l)}}target;group=new pn;camera=new kt;forward=new z;plane=new zn;clip=new at;corner=new at;frustum=new $r;masks=[[380,482,-35,475],[370,815,-466,222],[228,822,-1240,-370],[-76,1180,-1850,-1160],[-433,324,-2970,-1800],[680,1930,-2340,-1210],[-3130,4470,-5790,-2280],[606,3e3,-977,3100]].map(([e,t,n,r])=>new Vn(new z(e,68.9,n),new z(t,69.1,r)));inFrame(e){return yl(this.frustum,e),this.masks.some(t=>this.frustum.intersectsBox(t))}aim(e){const t=this.camera;t.position.copy(e.position),t.position.y=138-e.position.y,t.up.set(e.up.x,-e.up.y,e.up.z),e.getWorldDirection(this.forward),this.forward.y*=-1,t.lookAt(this.forward.add(t.position)),t.projectionMatrix.copy(e.projectionMatrix),t.updateMatrixWorld(),this.light.u.mirror.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);const{normal:n,constant:r}=this.plane.set(new z(0,1,0),-68.96).applyMatrix4(t.matrixWorldInverse),s=t.projectionMatrix.elements,o=this.clip.set(n.x,n.y,n.z,r),a=this.corner.set((Math.sign(o.x)+s[8])/s[0],(Math.sign(o.y)+s[9])/s[5],-1,(1+s[10])/s[14]);return o.multiplyScalar(2/o.dot(a)),s[2]=o.x,s[6]=o.y,s[10]=o.z+1,s[14]=o.w,t}update(e,t){this.group.visible=!1,this.light.u.reflected.value=1,e.setRenderTarget(this.target);try{e.render(t,this.camera)}finally{e.setRenderTarget(null),this.group.visible=!0,this.light.u.reflected.value=0}}}const{PI:Ur,cos:js,sin:Zi,hypot:xp}=Math,yp=i=>[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255],we=(i,e,t,n)=>[i[0]+e,i[1]+t,i[2]+n],Ks=(i,e,t)=>[i[0]*(1-t)+e[0]*t,i[1]*(1-t)+e[1]*t,i[2]*(1-t)+e[2]*t],Pi=(i,e)=>xp(e[0]-i[0],e[1]-i[1],e[2]-i[2]);function xt(i,e,t,n=0){const r=js(n),s=Zi(n);return(o,a,c)=>[i+o*r-c*s,e+a,t+o*s+c*r]}const Xi=(i,e)=>{const t=new i.constructor(e);return t.set(i),t},Xr=60;class nn{position=new Float32Array(3*1024);uv=new Float32Array(2*1024);normal=new Int8Array(4*1024);color=new Uint8Array(4*1024);index=new Uint32Array(2048);vertices=0;indices=0;lamps=[];lamp(e,t,n,r,s=16758357,o){this.lamps.push(o?[e,t,n,r,s,...o]:[e,t,n,r,s])}get triangles(){return this.indices/3}face(e,t,n,r,s,o=0,a=1,c=1,l=0,f=0){const h=this.vertices;if((h+4)*4>this.color.length){const U=this.color.length/2;this.position=Xi(this.position,U*3),this.uv=Xi(this.uv,U*2),this.normal=Xi(this.normal,U*4),this.color=Xi(this.color,U*4)}this.indices+6>this.index.length&&(this.index=Xi(this.index,this.index.length*2));const u=t[0]-e[0],p=t[1]-e[1],g=t[2]-e[2],x=n[0]-e[0],d=n[1]-e[1],m=n[2]-e[2],M=p*m-g*d,v=g*x-u*m,_=u*d-p*x,T=127/(Math.sqrt(M*M+v*v+_*_)||1),A=Math.round(M*T),b=Math.round(v*T),E=Math.round(_*T),{position:y,uv:S,normal:P,color:L,index:I}=this,F=r?4:3;for(let U=0;U<F;U++){const k=U===0?e:U===1?t:U===2?n:r,N=h+U;y[N*3]=k[0],y[N*3+1]=k[1],y[N*3+2]=k[2],P[N*4]=A,P[N*4+1]=b,P[N*4+2]=E,L[N*4]=s>>16,L[N*4+1]=s>>8,L[N*4+2]=s,L[N*4+3]=o,S[N*2]=l+(U===1||U===2?a:0),S[N*2+1]=f+(U>1?c:0)}let B=this.indices;I[B++]=h,I[B++]=h+1,I[B++]=h+2,r&&(I[B++]=h,I[B++]=h+2,I[B++]=h+3),this.indices=B,this.vertices+=F}box(e,t,n,r,s,o,a,c=0,l=0,f=!0){const h=xt(e,t,n,l),u=r*.5,p=s*.5,g=o*.5,x=h(-u,-p,-g),d=h(u,-p,-g),m=h(u,-p,g),M=h(-u,-p,g),v=h(-u,p,-g),_=h(u,p,-g),T=h(u,p,g),A=h(-u,p,g);this.face(d,x,v,_,a,c,r,s),this.face(M,m,T,A,a,c,r,s),this.face(x,M,A,v,a,c,o,s),this.face(m,d,_,T,a,c,o,s),this.face(v,A,T,_,a,c,o,r),f&&this.face(x,d,m,M,a,c,r,o)}slab(e,t,n,r,s,o,a=0,c=0){const l=xt(e,t,n,c),f=r*.5,h=s*.5;this.face(l(f,0,-h),l(-f,0,-h),l(-f,0,h),l(f,0,h),o,a,r,s)}pole(e,t,n,r,s=6,o=n,a=0,c=!0){const l=Pi(e,t);if(l<1e-5)return;const f=new z(t[0]-e[0],t[1]-e[1],t[2]-e[2]).normalize(),h=new z(Math.abs(f.y)<.93?0:1,Math.abs(f.y)<.93?1:0,0).cross(f).normalize(),u=f.clone().cross(h),p=(d,m,M)=>{const v=js(2*Ur*M/s)*m,_=Zi(2*Ur*M/s)*m;return[d[0]+h.x*v+u.x*_,d[1]+h.y*v+u.y*_,d[2]+h.z*v+u.z*_]};let g=p(e,n,0),x=p(t,o,0);for(let d=1;d<=s;d++){const m=p(e,n,d),M=p(t,o,d);this.face(g,m,M,x,r,a,2*Ur*n/s,l),c&&o>.01&&this.face(x,M,t,null,r,a,n,o),g=m,x=M}}rock(e,t,n,r,s,o=10063740){const a=[];for(let l=0;l<4;l++){const f=[];for(let h=0;h<8;h++){const u=h/8*2*Ur+s+l*.065,p=[.72,1,.97,.61][l]*(1+.145*Zi(h*63+s*14));f.push(we(e,t*.5*p*js(u),n*([-.46,-.21,.31,.46][l]+Zi(h*23+l+s)*.074),r*.5*p*Zi(u)))}a.push(f)}for(let l=0;l<8;l++){const f=(l+1)%8;for(let h=0;h<3;h++)this.face(a[h][f],a[h][l],a[h+1][l],a[h+1][f],o,12,t*.32,n*.45);this.face(a[3][l],we(e,0,n*.49,0),a[3][f],null,o,12,t*.34,r*.4),this.face(a[0][f],we(e,0,-n*.45,0),a[0][l],null,o,12,t*.34,r*.4)}}squares(e,t){const{position:n}=this,r=e.geometry.index.array,s=r.length/3,o=new Map,a=new Int32Array(s),c=r instanceof Uint16Array?Uint16Array:Uint32Array,l=new c(0);for(let u=0;u<s;u++){const p=r[u*3]*3,g=a[u]=Math.floor(n[p]/t)*256+Math.floor(n[p+2]/t),x=o.get(g);x?x.count+=3:o.set(g,{count:3,list:l})}if(o.size===1)return[e];for(const u of o.values())u.list=new c(u.count),u.count=0;for(let u=0;u<s;u++){const p=o.get(a[u]);for(let g=0;g<3;g++)p.list[p.count++]=r[u*3+g]}const f=new Vn,h=new z;return Array.from(o.values(),({list:u})=>{const p=new Lt;for(const[x,d]of Object.entries(e.geometry.attributes))p.setAttribute(x,d);p.setIndex(new pt(u,1)),f.makeEmpty();for(let x=0;x<u.length;x+=2)f.expandByPoint(h.fromArray(n,u[x]*3));p.boundingSphere=f.expandByScalar(4).getBoundingSphere(new Ni);const g=new _t(p,e.material);return g.name=e.name,g})}mesh(e,t){const n=new Lt,r=this.vertices;n.setAttribute("position",new pt(this.position.slice(0,r*3),3)),n.setAttribute("normal",new pt(this.normal.slice(0,r*4),4,!0)),n.setAttribute("uv",new pt(this.uv.slice(0,r*2),2)),n.setAttribute("ink",new pt(this.color.slice(0,r*4),4,!0)),n.setIndex(new pt(r<65536?Uint16Array.from(this.index.subarray(0,this.indices)):this.index.slice(0,this.indices),1)),n.computeBoundingSphere();const s=new _t(n,e);return s.name=t,s}}const Mp=`
  attribute vec4 ink;
  varying vec4 shade;
  varying vec3 wp,N;
  varying vec2 tex;
  void main(){
    wp=position;N=normal;tex=uv;shade=ink;
    gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
    gl_Position.z=forward(wp,projectionMatrix*viewMatrix,gl_Position);
  }`;function Ml(i,e){const t=i.shader(Mp,e);return t.side=2,t.forceSinglePass=!0,t.polygonOffset=!0,t.polygonOffsetFactor=-1,t.polygonOffsetUnits=-1,t}const Sp=i=>Ml(i,`
  varying vec4 shade;
  varying vec3 wp,N;
  varying vec2 tex;
  void main(){
    float type=floor(shade.w*255.+.5),emit=0.;
    vec3 n=normalize(N),c=shade.rgb;
    if(!gl_FrontFacing)n=-n;
    if(type>=${Xr}.){
      vec2 bay=abs(fract(tex)-.5);
      float pane=(1.-smoothstep(.2,.34,bay.x))*(1.-smoothstep(.18,.3,bay.y));
      c=mix(c,vec3(.26,.31,.33),.62*pane);
      emit=pane*step(.6,hash2(floor(tex)+floor(wp.xz*.1)))*.42;
    }else if(type==33.)c*=.98;
    else if(type==10.)c=vec3(.16,.22,.27);
    else if(type==51.)c=year(vec3(.36,.43,.20),vec3(.33,.42,.21),vec3(.62,.34,.16),vec3(.48,.31,.21));
    else if(type==7.||type==21.)emit=1.;
    else if(type==8.||type==16.){c=mix(c,haze,.3);emit=.3;}
    else if(type==9.)c=vec3(.72,.70,.67);
    else if(type>=23.&&type<=26.){c=vec3(.52,.51,.48)*(.5+.6*c);emit=.12;}
    if(type==38.)c*=.80;
    else if(type==3.||type==4.||type==5.||type==6.||type==13.||type==20.)c*=.86;
    float cover=sat(snow*.91+winter*.52)*smoothstep(.4,.97,n.y);
    if(type==3.||type==4.)cover*=.38;
    c=mix(c,vec3(.78,.805,.835),cover*.88);
    float diffuse=max(0.,dot(n,sun));
    float direct=diffuse>0.?diffuse*sunTap(wp,diffuse):0.;
    c=lit(c,direct+.045*(1.-n.y)*day*(1.-overcast),.80+.20*n.y);
    c=mix(c,vec3(1.,.713,.366),sat(emit*(dusk*.61+night)));
    gl_FragColor=vec4(aerial(c,wp),1.);
  }`),Ep=i=>Ml(i,`
    varying vec4 shade;
    varying vec3 wp,N;
    varying vec2 tex;
    float periodic(float x,float halfWidth){
      float w=max(fwidth(x)*.64,.002);
      return (1.-smoothstep(halfWidth-w,halfWidth+w,abs(fract(x+.5)-.5)))*(1.-smoothstep(.2,.8,w));
    }
    float line(float x,float halfWidth){
      float w=max(.0001,fwidth(x)*.5);
      return 1.-smoothstep(halfWidth-w,halfWidth+w,abs(x));
    }
    void main(){
      float type=floor(shade.w*255.+.5);
      vec3 n=normalize(N);
      if(!gl_FrontFacing)n=-n;
      vec3 v=normalize(cameraPosition-wp);
      float d=length(wp-cameraPosition);
      vec3 c=shade.rgb;
      float ao=1.,emit=0.,glass=0.,wet=0.;
      float diffuse=max(0.,dot(n,sun));
      float dust=noise(wp.xz*1.21);
      vec3 lightColor=vec3(1.,.713,.366);
      float glow=dusk*.61+night;
      if((type>=27.&&type<=31.)||(type>=40.&&type<=44.)){
        vec2 at=vec2(tex.x,(type-(type>=40.?35.:27.)+.978-tex.y*.95)/12.);
        c=texture2D(signMap,at).rgb;
        ao=1.05;
        emit=lum(c)*.116;
      }else if(type==53.){
        c=texture2D(signMap,vec2(tex.x,(11.984-tex.y*1.96)/12.)).rgb;
        ao=1.05;
      }else if(type==50.){
        vec2 bond=tex/vec2(.306,.187);
        bond.x+=.5*mod(floor(bond.y),2.);
        float t=hash2(floor(bond));
        vec2 spot=(fract(bond)-.5)*vec2(2.3,2.5);
        float stone=1.-smoothstep(.839,.994,length(spot)+.125*noise(tex*29.));
        c=mix(c*(.86+.211*dust),vec3(.39,.348,.302)+.32*t,stone);
        ao=.82+.18*smoothstep(.0,.55,tex.y);
      }else if(type==51.){
        c=year(vec3(.417,.513,.21),vec3(.46,.59,.275),vec3(.965,.426,.132),vec3(.59,.311,.182));
      }else if(type==48.||type==49.){
        float grass=step(48.5,type);
        vec2 ground=wp.xz/(4.51+grass*1.74);
        float turfSample=material(ground,vec2(0.));
        vec2 grit=wp.xz/5.;
        float soil=crop(grit,vec2(1.),dFdx(grit),dFdy(grit));
        float albedo=mix(.704+.67*soil,.493+1.24*turfSample,grass);
        c*=albedo*(.914+.12*noise(wp.xz*.34)+.075*noise(wp.xz*4.8));
        c=mix(c,c*vec3(1.21,.89,.676),autumn*grass*.8);
        wet=.043;
      }else if(type==47.){
        c*=.61+.87*material(wp.xz*.19,vec2(1.,0.));
        float paint=line(abs(tex.x-.5)-.457,.012);
        float repeatMark=abs(mod(tex.y+22.,67.)-33.5);
        paint+=line(abs(tex.x-.5)*7.1+repeatMark-1.52,.085);
        c=mix(c,vec3(.96,.906,.78),sat(paint)*.86);
        wet=.24;
      }else if(type==45.){
        float bed=noise(wp.xz*16.+seconds*.5);
        lightColor=mix(vec3(1.,.192,.032),vec3(1.,.736,.21),bed);
        emit=1.72+bed;
      }else if(type==46.){
        c*=.95+.07*noise(wp.xz*31.);
        c+=vec3(.005,.027,.021);
        wet=.15;
      }else if(type>=32.&&type<=35.){
        vec2 cell=vec2(mod(type,2.),step(33.5,type));
        vec2 repeatSize=type==32.?vec2(1.86,1.41):type==33.?vec2(2.37,2.2):type==34.?vec2(3.55,2.11):vec2(2.,1.5);
        vec2 coord=tex/repeatSize;
        vec2 tileUV=.5*cell+.006+fract(coord)*.488;
        float albedo=textureGrad(hanokMap,tileUV,dFdx(coord)*.488,dFdy(coord)*.488).r;
        if(type==32.){
          c*=.41+albedo*.9+.09*noise(wp.xz*2.5);
          c*=1.-.15*max(periodic(tex.x*1.05,.018),periodic(tex.y*1.74,.023));
        }else if(type==33.){
          c*=.34+1.89*albedo;
          c+=.071*periodic(coord.x*10.+.3,.083);
          c*=.97-.18*periodic(coord.x*10.-.11,.13)-.065*periodic(coord.y*8.,.071);
          wet=.24;
        }else if(type==34.){
          c=mix(c,c*vec3(1.148,.98,.813)*albedo*1.53,.84);
          ao=.73+.27*smoothstep(0.,.64,tex.y);
        }else{
          c*=.61+1.43*albedo;
          ao=.91;
        }
      }else if(type==36.||type==37.){
        vec2 lines=tex*vec2(9.3,6.1);
        float bars=max(periodic(lines.x,.076),periodic(lines.y,.071));
        float edge=max(periodic(tex.x*1.57,.036),periodic(tex.y*1.07,.038));
        float screen=max(bars,edge);
        c=mix(c*(.81+.18*dust),vec3(.279,.162,.097),screen);
        emit=(1.-screen)*(.28+.11*dust)*step(36.5,type);
        ao=.93-.24*smoothstep(1.4,2.25,tex.y);
      }else if(type==38.){
        vec2 grid=tex/vec2(.65,.32);
        vec2 joints=vec2(grid.x+.5*mod(floor(grid.y),2.),grid.y);
        c*=.72+.17*hash2(floor(joints))+.10*(dust-.5)-.27*max(periodic(joints.x,.016),periodic(joints.y,.034));
        wet=.2;
      }else if(type==39.){
        c=mix(c,sky(reflect(-v,n)),.096+.17*noise(wp.xz*3.+seconds*.23));
        wet=.55;
      }else if(type>=23.&&type<=26.){
        vec2 at=vec2(.004+tex.x*.992,(type-23.+.985-.966*tex.y)*.25);
        vec3 real=texture2D(villageMap,at).rgb;
        c=mix(real,vec3(lum(real)),.26)*(.36+.70*c);
        float pane=smoothstep(.002,.051,real.b-real.r)*(1.-smoothstep(.42,.62,lum(real)));
        float seed=hash2(floor(wp.xz*.161+vec2(1.21,3.)));
        float room=smoothstep(.27,.43,seed);
        glass=pane*.48;
        emit=pane*room*(.25+.48*lum(real))*(1.-.69*step(25.5,type));
        ao=(.69+.31*smoothstep(.02,.24,tex.y))*(1.-.23*smoothstep(.81,1.,tex.y));
      }else if(type==1.||type==15.){
        float joint=periodic(tex.x*(type==1.?4.8:2.34),.053);
        float panels=.956+.051*hash2(vec2(floor(tex.x*1.07),1.));
        c*=panels+.053*noise(tex*vec2(3.,.94))+.051*(dust-.5);
        float grain=periodic(tex.y*3.65,.052);
        c*=1.-.21*joint-.10*grain;
        c+=.065*periodic(tex.x*2.34+.066,.028);
        ao=.935+.09*dust;
        wet=.24;
      }else if(type>=${Xr}.){
        float floors=type-${Xr}.,seed=hash2(floor(wp.xz*.045));
        vec2 bay=fract(tex);
        float room=hash2(floor(tex)+vec2(floor(seed*77.),13.));
        float door=(1.-step(.5,abs(floor(tex.x+.0001))))*(1.-step(1.,tex.y));
        float shutter=step(.71,room);
        float width=mix(.27-.07*shutter,.197,door);
        float sill=mix(.34,.056,door);
        vec2 pa=vec2(abs(bay.x-.5)-width,max(sill-bay.y,bay.y-.734));
        float edge=max(pa.x,pa.y);
        float aa=clamp(.52*fwidth(edge),.004,.085);
        float mask=(1.-smoothstep(-aa,aa,edge))*smoothstep(.0,.05,tex.y);
        float trim=line(edge-.014,.017)*step(.05,tex.y);
        float divider=max(periodic(tex.x-.5,.012),periodic(tex.y-.617,.011));
        float rim=periodic(tex.y,.018);
        float apron=1.-smoothstep(.055,.136,tex.y);
        c=mix(c,vec3(.411,.399,.368),apron*.88);
        c*=.93+.06*dust-.16*rim;
        c=mix(c,vec3(.753,.745,.686),trim*.87);
        vec3 pane=mix(vec3(.166,.213,.228),vec3(.344,.405,.426),room);
        pane*=.85+.26*bay.y;
        pane=mix(pane,vec3(.275,.257,.206),door*(1.-step(.34,bay.y)));
        c=mix(c,pane,mask*(1.-divider*.82));
        emit=mask*(1.-divider)*smoothstep(.54,.76,room)*(.23+.316*room);
        float eave=smoothstep(floors-.24,floors,tex.y);
        ao=(.68+.32*smoothstep(.02,.44,tex.y))*(1.-eave*.38);
        c=mix(c,vec3(lum(c)),.24);
      }else if(type==2.){
        vec2 w=vec2(tex.x*.315,tex.y*.297);
        vec2 cell=fract(w);
        vec2 pane=abs(cell-vec2(.5,.55));
        float windowMask=(1.-smoothstep(.264,.28,pane.x))*(1.-smoothstep(.202,.217,pane.y));
        float mullion=periodic(w.x-.5,.014);
        float room=hash2(floor(w)+vec2(.015*floor(wp.x*.29),.035*floor(wp.z*.29)));
        c=mix(c,vec3(.113,.184,.192)+.075*room,windowMask*(1.-mullion));
        emit=windowMask*(1.-mullion)*smoothstep(.49,.66,room)*(.34+.33*room);
        c*=.952+.072*noise(wp.xy*2.3);
        c=mix(c,vec3(lum(c)),.19);
        ao=.66+.34*smoothstep(0.,1.1,tex.y);
      }else if(type==3.||type==4.||type==5.||type==6.||type==13.||type==20.){
        if(d<640.){
          c*=.36+material(wp.xz*.143,vec2(1.,0.))*.96;
          if(type==4.||type==6.){
            vec2 uv=wp.xz*.16;
            c=mix(c,DIRT*crop(uv,vec2(1.),dFdx(uv),dFdy(uv)),.27);
            c*=.934+.106*noise(wp.xz*.475);
          }
        }
        else c*=.84;
        ao=.96+.059*dust;
        wet=.34;
        if(type==3.){
          float lane=tex.x-.5;
          float stripe=line(lane,.0115);
          float edge=line(abs(lane)-.432,.011);
          c=mix(c,vec3(1.,.727,.264),stripe*.96);
          c=mix(c,vec3(.94,.934,.855),edge*.93);
          c*=1.-.06*line(abs(lane)-.24,.1);
        }
        if(type==20.)c=mix(c,vec3(.9,.87,.79),line(abs(tex.x-.5)-.43,.026)*.78);
        if(type==5.)c*=1.-.13*max(periodic(tex.x*7.,.018),periodic(tex.y*2.4,.019));
      }else if(type==7.||type==21.){
        emit=1.25;lightColor=c*1.52;
      }else if(type==8.||type==16.){
        glass=1.;
        vec3 refl=reflect(-v,n);
        c=mix(c,sky(refl),.24+.13*max(0.,refl.y));
        c*=.88+.1*sin(13.*tex.x)+.08*noise(wp.xy*4.);
        emit=.115;
        if(type==16.){
          float drape=.5+.5*sin(tex.x*33.+.62*sin(tex.x*11.));
          float curtain=mix(1.,.61+.15*drape,smoothstep(.26,.75,abs(wp.x-.04))*.62);
          float foot=1.-smoothstep(.0,.85,tex.y);
          float lattice=1.-periodic(tex.x*.86,.021)*.145;
          float level=.72+.28*smoothstep(.15,1.45,tex.y);
          emit=(1.39-.27*foot)*curtain*level*lattice;
          lightColor=mix(vec3(1.05,.524,.194),vec3(1.,.86,.565),.59*level+.25*drape);
          c=c*.82+vec3(.0,.088,.051);
          if(wp.x>5.04)emit*=.518+.1*drape;
        }
      }else if(type==9.){
        float brick=material(tex/2.75,vec2(0.,1.));
        vec2 bed=tex/vec2(.239,.079);
        bed.x+=.5*mod(floor(bed.y),2.);
        float variation=hash2(floor(bed));
        c=vec3(1.150,1.110,1.040)*(.24+brick*.83)*(.93+variation*.11);
        c=mix(c,vec3(.70,.688,.660),.52*max(periodic(bed.x,.027),periodic(bed.y,.065)));
        ao=.87+.13*smoothstep(0.,.64,tex.y);
        ao*=.68+.32*(1.-smoothstep(2.52,3.1,tex.y));
      }else if(type==10.){
        float seams=max(periodic(tex.x,.012),periodic(tex.y*.59,.014));
        c=mix(vec3(.121,.19,.24),vec3(.71,.739,.736),.87*seams);
        wet=.2;
      }else if(type==11.){
        float stripe=periodic(tex.y*5.2,.036);
        c*=.83+.2*hash2(vec2(floor(tex.x*.245),floor(tex.y*5.2)));
        c*=1.-.29*stripe;
      }else if(type==12.){
        vec2 uv=mix(vec2(wp.x+wp.z*.111,wp.y),vec2(wp.z,wp.y),step(abs(n.x),abs(n.z))<.5?1.:0.);
        uv=mix(uv,wp.xz,smoothstep(.6,.94,abs(n.y)));
        c*=vec3(1.05,1.,.93)*material(uv*.515,vec2(1.))*1.53;
      }else if(type==22.){
        vec3 refl=reflect(-v,n);
        float facing=pow(1.-sat(dot(v,n)),3.);
        c=mix(c,sky(refl),.09+facing*.23);
        c*=.882+.171*abs(n.y)+.12*smoothstep(.12,.7,refl.y);
        wet=.47;
      }else if(type==17.){
        c*=.91+.076*dust+.14*periodic(tex.x*.91,.032);
        wet=.23;
      }else if(type==18.){
        vec2 stream=vec2(tex.x*7.,tex.y-seconds*.57);
        float flow=noise(stream*.94)+noise(stream*vec2(2.5,5.1))*.44;
        c=mix(c,vec3(.143,.334,.337),.46)+.079*flow;
        c+=.12*vec3(.76,.927,.918)*smoothstep(.85,1.28,flow);
        c=mix(vec3(.335,.316,.221),c,smoothstep(.0,.23,min(tex.x,1.-tex.x)));
        wet=.41;
      }
      float f=clamp(snow*.91+winter*.52,0.,1.)*smoothstep(.4,.97,n.y);
      if(type==3.||type==4.)f*=.38;
      if(type!=18.&&type!=21.&&type!=45.)c=mix(c,vec3(.78,.805,.835),f*(.81+.15*dust));
      float highlight=pow(sat(dot(reflect(-v,n),sun)),34.)*(1.-overcast);
      float direct=diffuse>0.?(d<420.?sunlight(wp,diffuse):sunTap(wp,diffuse)):0.;
      // Sky light from above, a little warm bounce from the ground below.
      float ambient=ao*(.80+.24*n.y);
      c=lit(c,diffuse*direct*mix(1.,ao,.5)+.045*(1.-n.y)*day*(1.-overcast),ambient);
      c+=vec3(.87,.868,.779)*highlight*((.31*glass+wet+.025)*direct)*(1.-night);
      if(abs(wp.x)<12.&&abs(wp.z)<15.&&d<700.){
        vec3 porch=wp-vec3(-.996,105.31,-3.48);
        vec3 fire=wp-vec3(7.085,104.55,-1.71);
        vec3 steps=wp-vec3(10.56,103.88,-4.2);
        float flicker=.98+.053*sin(seconds*4.9)+.042*sin(seconds*7.8+.34);
        float wash=.72/(1.+dot(porch,porch)*1.45)+flicker*.46/(1.+dot(fire,fire)*1.96);
        wash+=.154/(1.+dot(steps,steps)*.67);
        float sill=exp(-2.38*abs(wp.z+3.3+.035*wp.x))*exp(-1.12*abs(wp.y-105.36));
        wash+=sill*.235;
        if(type==46.)c+=vec3(.009,.157,.119)*(.78-.51*day);
        c+=wash*vec3(1.,.495,.128)*(dusk*.88+night);
      }
      c=mix(c,lightColor,clamp(emit*glow,0.,1.));
      gl_FragColor=vec4(aerial(c,wp),1.);
    }
  `),{cos:wp,sin:Tp,floor:Ti,max:Da}=Math,bp=[5401990,5796453,8212803,4606283,10527390,8027516,9141868,6453880],Ap=[[.34,11973546],[.58,11050894],[.76,10067100],[.9,8412493],[1,10917248]],La=i=>i-Ti(i);function Rp(i,e){const t=new Map,n=-.67;for(const[r,s,o,a,c,l,f,h,u]of tt.townBuildings){const p=Ti(r/620)*64+Ti(s/620);let g=t.get(p);g||t.set(p,g=new nn);const x=c*Math.PI/180,d=wp(x),m=Tp(x),M=La(Math.abs(r*.1391+s*.537)),v=(E,y,S)=>[r+E*o*d-S*a*m,u+y*l,s+E*o*m+S*a*d],_=Ap.find(([E])=>La(M*7.31)<E)[1],T=bp[f],A=Da(1,Ti(l/3.25+.36)),b=(E,y,S,P,L,I)=>{const F=Da(1,Ti(.5+L/(2.91+.84*M)));g.face(E,y,S,P,_,Xr+Math.min(A,8),F,A*(1-n),I?-Ti(M*F):1,n*A)};for(const E of[-1,1])b(v(-.5*E,n,.5*E),v(.5*E,n,.5*E),v(.5*E,1,.5*E),v(-.5*E,1,.5*E),o,!0),b(v(.5*E,n,.5*E),v(.5*E,n,-.5*E),v(.5*E,1,-.5*E),v(.5*E,1,.5*E),a,!1),!h&&(g.face(v(-.545*E,.975,.55*E),v(.545*E,.975,.55*E),v(.545*E,1,.55*E),v(-.545*E,1,.55*E),5263693),g.face(v(.545*E,.975,.55*E),v(.545*E,.975,-.55*E),v(.545*E,1,-.55*E),v(.545*E,1,.55*E),5723730),g.face(v(-.545*E,1,.55*E),v(.545*E,1,.55*E),v(.432*E,1.304,0),v(-.432*E,1.304,0),T,1,o,.54*a),g.face(v(.545*E,1,.55*E),v(.545*E,1,-.55*E),v(.432*E,1.304,0),null,T,1,a,.34*o));h&&(g.box(...v(0,.983,0),1.015*o,.061*l,1.015*a,10723992,0,x,!1),g.slab(...v(0,1.015,0),.945*o,.91*a,T,17,x),g.box(...v(.271,1.105,-.22),.241*o,.195*l,.27*a,9277062,0,x,!1))}for(const r of t.values()){const s=r.mesh(e,"구읍 지붕과 골목");s.renderOrder=2,i.add(s)}}const Di=5065801,zr=7631725,mn=11183254,$s=10378034,Ct=6764580,qt=8342061,Sl=16772033,{PI:sn,sin:Gt,cos:gn,abs:si,hypot:Ia}=Math,bt=sn/180,ht=sn/2,Cp={poet:40},Li=(i,e,t,n)=>{const r=gn(n),s=Gt(n);return(o,a,c)=>i(e+r*o-s*c,a,t+s*o+r*c)};function Qi(i,e,t,n,r,s,o,a,c=0,l=!1){const f=(l?-1:1)*s/2;i.face(e(t-f,n-o/2,r),e(t+f,n-o/2,r),e(t+f,n+o/2,r),e(t-f,n+o/2,r),a,c,s,o)}function qr(i,e,t,n,r,s,o,a,c=1){const l=o*.5*c,f=a*.5;i.face(e(n-l,r-f,s),e(n+l,r-f,s),e(n+l,r+f,s),e(n-l,r+f,s),16774617,t)}class Pp{constructor(e,t){this.key=e,this.near=t,this.angle=bt*{poet:-10,craft:-32.7,estate:-23}[e],this.f=xt(...sr[e],this.angle),this.modern=e==="craft"}b=new nn;f;angle;modern;floor(e,t,n,r,s,o=38,a=.047,c=0){this.b.slab(...this.f(e,a,t),n,r,s,o,this.angle+c)}block(e,t,n,r,s,o,a,c=0,l=0){this.b.box(...this.f(e,t,n),r,s,o,a,c,this.angle+l,!1)}path(e,t,n,r=.114){for(let s=1;s<e.length;s++){const[o,a]=e[s-1],[c,l]=e[s];this.floor((o+c)/2,(a+l)/2,Ia(c-o,l-a)+.35,t,n,38,r+s*.002,Math.atan2(l-a,c-o))}}bench(e,t,n=0){const r=Li(this.f,e,t,n);for(let s=0;s<4;s++)this.b.box(...r(0,.52,(s-1.5)*.14),2.04,.071,.123,9724478,35,this.angle+n,!1);for(const s of[-1,1])this.b.box(...r(s*.79,.28,0),.14,.49,.476,4669497,0,this.angle+n,!1)}fence(e,t=1.55,n=!1){const{b:r,near:s,f:o}=this;for(let a=1;a<e.length;a++){const[c,l]=e[a-1],[f,h]=e[a],u=Ia(f-c,h-l),p=Math.atan2(h-l,f-c),g=Li(o,(c+f)/2,(l+h)/2,p);this.block((c+f)/2,t*.5-.13,(l+h)/2,u+.11,t+.26,.43,n?15123847:11972510,n?50:34,p),!n&&s&&this.block((c+f)/2,t-.3,(l+h)/2,u,.49,.445,14864047,0,p);for(const x of[-1,1])r.face(g(-u/2-.09,t,.37*x),g(u/2+.09,t,.37*x),g(u/2+.09,t+.23,0),g(-u/2-.09,t+.23,0),n?11900775:Di,n?32:33,u,.48),s&&Qi(r,g,0,t-.043,.355*x,u+.16,.129,n?9662789:4210759,n?32:33);s&&r.pole(g(-u/2-.1,t+.223,0),g(u/2+.1,t+.223,0),.087,n?13149810:zr,5)}}roof(e,t,n,r,s){const{b:o,near:a,modern:c}=this,l=t/2,f=n/2,h=s==="gate"?.57:s==="open"?.64:c?.49:.39,u=f*(s==="gate"?.68:s==="barn"?.46:.57),p=s==="hall"||s==="room"||s==="open",g=p?Math.min(l*.77,f*.54):0,x=l-g,d=(E,y)=>r+u*E*(.32+.68*E)+h*(1-.64*E)*y**3,m=.51,M=E=>l-g*Math.min(1,E/m),v=(E,y,S)=>e(y*M(E),d(E,1),S*f*(1-E)),_=(E,y,S)=>e(y*M(E),d(E,si(y)),S*(1-E)*f),T=a?[0,.19,.36,m,.76,1]:[0,m,1],A=a?[-1,-.84,-.55,0,.55,.84,1]:[-1,0,1];for(const E of[-1,1]){for(let I=1;I<A.length;I++){const F=A[I-1],B=A[I];for(let N=1;N<T.length;N++){const q=T[N-1],$=T[N];o.face(_(q,F,E),_(q,B,E),_($,B,E),_($,F,E),Di,33,(B-F)*l,($-q)*f*1.15,F*l,q*f*1.15)}if(!a)continue;const U=_(0,F,E),k=_(0,B,E);o.face(U,k,we(k,0,-.15,0),we(U,0,-.15,0),3420469,33,Pi(U,k),.15),o.face(we(U,0,-.15,0),we(k,0,-.15,0),e(B*l,r-.28,E*(f-1.14)),e(F*l,r-.28,E*(f-1.14)),Ct,35,Pi(U,k),1.14),o.pole(we(U,0,-.153,0),we(k,0,-.153,0),.077,10183233,5,.077,0,!1)}if(a){const I=Math.max(7,Math.round(t/.335));for(let F=0;F<I;F++){const B=(F+.5)/I*2-1,U=_(0,B,E);o.pole(e(B*(l-.64),r-.23,E*(f-1)),we(U,0,-.247,0),.078,c?11565132:8409137,4,.066,0,!0)}}if(p)for(let I=1;T[I]<=m;I++){const F=T[I-1],B=T[I],U=(k,N)=>e(E*M(k),d(k,1)-.135*(1-N*N)*(1-k/m),f*(1-k)*N);for(const k of[-1,1])o.face(U(F,0),U(F,k),U(B,k),U(B,0),Di,33,f*(1-F),f*(B-F),0,f*F),a&&o.pole(v(F,E,k),v(B,E,k),.139,zr,6,.139,0,!1);I===1&&a&&o.face(U(0,-1),U(0,1),we(U(0,1),0,-.19,0),we(U(0,-1),0,-.19,0),5521719,35,n,.19)}const y=p?m:0,S=v(y,E,-1),P=v(y,E,1),L=v(1,E,1);if(o.face(S,P,L,null,c?13212005:14468773,35,n*(1-y),u),a){const I=r-.32;o.face(S,P,e(E*x,I,f*(1-y)),e(E*x,I,-f*(1-y)),$s,35,n,1);for(const F of[-1,1]){let B=v(y,E,F);for(const U of T.filter(k=>k>y)){const k=v(U,E,F);o.pole(B,k,.125,zr,6,.127,0,!1),o.pole(we(B,0,-.155,0),we(k,0,-.155,0),.093,Ct,5,.093,35,!1),B=k}}o.pole(e(E*(x+.012),S[1]-sr[this.key][1],0),L,.084,Ct,5)}}if(!a)return;const b=E=>e(E*x,r+u+.095+h*.36*si(E)**3,0);for(let E=0;E<8;E++)o.pole(b(E/4-1),b((E+1)/4-1),.17,6776681,7,.17,0,!1);for(const E of[-1,1]){const y=b(E);o.pole(we(y,0,-.11,0),we(y,0,.3,0),.205,4934217,7,.111)}}hall(e,t,n,r,s="room",o=0,a=0,c=0){const{near:l,b:f,modern:h}=this,u=Li(this.f,e,t,o),p=this.angle+o,g=h?$s:Ct,x=s==="gate",d=s==="open",m=s==="barn",M=d||x,v=a+(x?.105:d?.83:h?.45:.62),_=v+(x?4.37:d?2.73:m?2.26:h?3.42:s==="wing"?2.57:2.99),T=h?1.15:m?.62:.89,A=r*.5-T,b=n*.5-T,E=(B,U,k,N,q,$,oe,fe=0)=>f.box(...u(B,U,k),N,q,$,oe,fe,p,!1);if(E(0,(v-.33)*.5,0,n-T,v+.33,r-T,mn,34),!l){!m&&s!=="wing"&&f.lamp(...u(.13,v+1.77,A+.35),1.65,16766633),M||E(0,(v+_)/2,0,2*b,_-v,2*A,h?14931649:11899762),this.roof(u,n,r,_,s);return}E(0,v-.053,0,n-T+.07,.135,r-T+.08,d?qt:11839895,d?35:12);const y=b*2,S=Math.max(1,Math.round(y/(h?3.51:3.03))),P=y/S,L=A-(m?.18:.63),I=(_+v)*.5,F=_-v;M||E(0,I,0,y-.08,F,L*2,h?16182231:15982520);for(const B of[-1,1]){const U=B*A,k=B*(L+.02);M||(E(0,v+.095,U,y,.18,T,qt,35),E(0,_-.81,k,y,.114,.116,g,35),E(0,v+.34,k,y,.155,.12,g,35)),E(0,_-.38,U,y+.45,.238,.257,g,35),E(0,_-.135,U,n-.6,.155,.29,h?11497796:8079410,35);for(let N=0;N<=S;N++){const q=-b+N*P;if((!x||N===0||N===S)&&(E(q,I,U,.205,F,.228,g,35),E(q,v+.11,U,.325,.25,.34,mn,12),E(q,_-.573,U,.49,.147,.48,g,35),E(q,_-.454,U,.32,.19,.79,9853240,35)),M||E(q,I,k,.126,F,.088,g,35),N===S||x)continue;const $=q+P*.5;if(d){if(B===1&&N===Math.floor(S/2))continue;E($,v+.73,U,P,.11,.108,qt,35),E($,v+.24,U,P,.09,.1,qt);for(let W=1;W<9;W++)E(q+W*P/9,v+.47,U,.05,.49,.05,qt);continue}const oe=!m&&N%3!==0||S<=2,fe=P*(h?.726:.765),Ce=oe?F-1.015:F*.419,me=_-.862-Ce*.5,de=k+B*.089;Qi(f,u,$,me,de,fe+.13,Ce+.13,g,35),Qi(f,u,$,me,de+B*.016,fe-.07,Ce-.061,m?qt:h?15193520:Sl,m?35:37);for(const W of[-.25,0,.25])E($+W*fe,me,de+B*.038,.047,Ce,.075,qt,35);if(E($,me-.06,de+B*.06,fe,.07,.049,qt),h&&oe)for(const W of[-1,1])E($+W*fe*.37,me-.1,de+B*.076,.047,Ce-.22,.066,9000751,35)}if(x){E(0,_-.81,U,.79*y,.29,.27,7422509,35);for(const N of[-1,1])E(N*(b-.15),I-.19,U,.285,F-.33,.327,7615779,35),E(N*(b-.22),_-.68,U,.68,.37,.64,5321512,35)}if(!x&&!m)for(let N=0;N<3;N++)E(0,v-(N+.5)*(v-a)/3,U+B*(.57+.31*N),Math.min(3.2,n*.48),(v-a)/3+.012,.345,mn,12)}for(const B of[-1,1]){if(E(B*b,_-.37,0,.22,.24,r-.84,g,35),!M){E(B*b,I,0,.125,F,.15,g,35);for(const U of[A,-A])E(B*b,I,U*.53,.125,F,.119,g,35);E(B*b,_-.815,0,.12,.115,A*2,g)}if(d){E(B*b,v+.72,0,.105,.1,2*A,qt);for(let U=1;U<=9;U++)E(B*b,v+.401,(U-5)*A/5,.061,.64,.07,qt)}if(x){E(B*b,I,-.59,.17,F,A*1.25,7419431,35);for(const U of[-1,1])E(B*b,I+U*F*.26,-.59,.19,.113,A*1.36,3483682)}}E(0,_-.19,0,n-1.04,.135,r-1.04,Ct,35),c&&qr(f,u,c,0,_-.59,A+.23,c===43?1.37:2.7,.61),this.roof(u,n,r,_,s)}pot(e,t,n,r){const{b:s,f:o}=this;let a=0,c=r*.63;for(const[l,f]of[[.49,1],[.73,.9],[.87,.69],[.89,.82],[.95,.83],[1,.37]])s.pole(o(e,a,t),o(e,n*l,t),c,l>.88?3417633:5320482,9,r*f,0,l===1),a=n*l,c=r*f}well(e,t){const{b:n,f:r}=this;n.pole(r(e,0,t),r(e,.65,t),.79,10393479,14,.76,34),n.pole(r(e,.646,t),r(e,.662,t),.56,2503728,14,.56,39);for(let s=0;s<12;s++){const o=s*sn/6;this.block(e+.674*gn(o),.704,t+.674*Gt(o),.257,.126,.332,mn,12,o)}}}function ks(i,e,t,n,r,s,o=!1){const{near:a,b:c}=i,l=Li(i.f,e,t,s),f=(M,v,_,T,A,b,E,y=0)=>c.box(...l(M,v,_),T,A,b,E,y,i.angle+s,!1),h=n*.5,u=r*.5,p=o?2.7:2.39;if(f(0,.144,0,n+.92,.331,r+.86,11838604,34),f(0,p*.5,0,n,p,r,14728327),o||f(0,.78,0,n+.04,1.48,r+.047,15190941,50),a){for(const M of[-1,1]){f(0,p-.42,M*u,n,.121,.13,Ct,35),f(0,1.42,M*u,n,.113,.125,Ct,35),f(h*M,1.42,0,.11,.115,r,Ct,35),f(h*M,1.41,0,.14,2.4,.14,Ct,35);const v=Math.round(n/2.24);for(let _=0;_<=v;_++){const T=(_/v-.5)*n;if(f(T,1.46,M*u,.157,2.61,.161,4794654,35),_===v||!o&&M>0)continue;const A=T+n/v/2;if(f(A,1.307,M*(u+.044),n/v-.22,1.95,.122,qt,35),_>0)Qi(c,l,A,1.475,M*(u+.12),n/v-.49,1.37,_===2&&o?4469030:Sl,_===2&&o?35:37),f(A,1.32,M*(u+.14),.073,1.92,.076,Ct);else for(let b=0;b<5;b++)f(A+(b-2)*.352,1.35,M*(u+.129),.03,1.8,.037,Ct)}for(let _=-h;_<h;_+=.278)c.pole(l(_,p-.042,M*(u-.2)),l(_,p-.219,M*(u+.67)),.052,Ct,5,.048)}f(0,.32,u+.36,n,.155,.67,qt,35);for(let M=0;M<3;M++)f(.8+M*.67,.229,u+1.16,.605,.22,.43,mn,12)}const g=o?2.23:1.61,x=a?36:14,d=a?[0,.045,.16,.34,.56,.76,.91,.975,1]:[0,.22,.7,1],m=(M,v)=>{const _=M/x*2*sn,T=Gt(_),A=gn(_),b=Math.sign(A)*si(A)**.44,E=Math.sign(T)*si(T)**.44,y=v<.16?.954+.046*Gt(v/.16*ht):Math.sqrt(1-((v-.16)/.84)**2),S=.035*Gt(_*6+v*1.3)+.046*gn(_*9-v*.92);return l((h+.8-(u+.8)*(1-y))*b,p-.21+g*v+.062*si(b)+S*(1-v*.78),(u+.85)*E*Math.max(.017,y))};for(let M=0;M<x;M++){let v=0;for(let _=1;_<d.length;_++){const T=d[_-1],A=d[_],b=m(M,T),E=m(M+1,T),y=m(M+1,A),S=m(M,A),P=g*(A-T)*1.77,L=(n+r+4)*2/x;c.face(b,E,y,S,_===1?9594688:13146716,32,L,P,L*M,v),a&&M%2===0&&c.pole(we(b,0,.009,0),we(S,0,.009,0),.017,8149810,4,.019,0,!1),a&&[.16,.56,.76].includes(T)&&c.pole(b,E,.022,8018738,4,.022,0,!1),_===1&&c.face(b,E,l(0,p-.16,0),null,7622955,32,L,u),v+=P}}c.pole(l(-h+u-.3,p+g-.284,0),l(h-u+.3,p+g-.284,0),.26,11835231,8,.24,32)}function Yr(i,e,t,n,r,s){const o=Li(e,t,n,0);i.slab(...o(0,.115,.03),1.97,4.44,5263175,0,r),i.box(...o(0,.589,0),1.84,.812,4.19,s,0,r,!1),i.box(...o(0,1.09,-.11),1.67,.673,2.53,2966862,8,r,!1),i.box(...o(0,1.456,-.14),1.639,.109,2.18,s,0,r,!1);for(const a of[-1,1]){for(const c of[-1.33,1.36])i.box(...o(.87*a,.391,c),.215,.58,.647,2631717,0,r,!1);i.box(...o(.566*a,.73,2.102),.436,.17,.04,15786436,0,r,!1),i.box(...o(.624*a,.705,-2.1),.48,.2,.04,10437936,0,r,!1)}}function Dp(i,e){const t=-28*bt,n=xt(-2456,108.415,-91,t);i.slab(...n(0,.025,0),48.3,8.85,9868164,13,t),i.slab(...n(0,.044,-4.11),48.27,.344,12958889,12,t);const r=-21*bt,s=xt(-2529,108.027,-72,r);if(i.slab(...s(-.4,.017,0),37.79,31.5,11184536,13,r),!!e){for(const[o,a]of[[-23.31,6],[-4.53,5],[12.11,4]]){for(let c=0;c<=a;c++)i.slab(...n(o+c*2.59,.062,-1.51),.118,4.95,15789276,0,t);i.slab(...n(o+a*1.295,.064,.953),a*2.59,.112,15789276,0,t)}for(const o of[-12.6,-2.4,2.6]){for(let a=0;a<=10;a++)i.slab(...s(-17.6+a*2.54,.062,o),.115,4.95,15789276,0,r);i.slab(...s(-4.9,.064,o+2.471),25.4,.111,15789276,0,r)}for(const[o,a]of[[-22.01,13816003],[13.4,4607056],[15.99,15196623],[18.59,13487043]])Yr(i,n,o,-1.51,t,a);for(const[o,a,c]of[[-11.25,-2.4,4343626],[-3.63,-2.4,13157817],[4,-12.6,14934237],[6.5,2.6,9080720]])Yr(i,s,o,a,r,c)}}function*Lp(i){const{b:e,f:t,near:n}=i;Dp(e,n),i.floor(0,2.1,21,18,12822393,48,.06),i.floor(-5.7,3.2,5.7,10.5,10197849,49,.076),i.floor(1.9,1.65,12,3.2,13744782,0,.082),i.floor(2,17.1,19,6.42,13875088,38,.077),i.floor(-12,12,3.35,20,12230784,38,.062),i.path([[-5.7,12.8],[-4.2,16.7],[6.56,16.62],[13.6,17.2],[20.5,14.7],[21.64,8.72]],3,13677202,.094),i.path([[-11,7.2],[-11.8,19.35],[-8.9,26.17],[-5.2,36.6],[.36,41.3]],2.96,13677460),yield,i.path([[-6.28,17.74],[-8.6,24.65],[-3.07,28.9],[6.15,22.07],[11.84,18.2]],2.23,12298892),i.floor(12.74,19.81,9.66,7.31,13286302,38,.106),i.floor(20.26,9.87,5.3,5.23,12234908,38,.102),i.floor(4.2,4.21,6.35,3.09,10724694,49,.086),ks(i,.45,-1.62,11.65,5.69,.008,!0),ks(i,-4.8,.265,4.145,3.12,ht,!0),ks(i,1.96,8.61,8.48,3.38,-.112),i.fence([[-10,9],[-11,-2],[-9,-6],[8,-6],[9,10],[3,12],[-3,12]],1.35,!0),i.fence([[-7.15,11],[-10,9]],1.35,!0);const r=xt(-2454,108.56,-124,-31*bt),s=(u,p,g,x,d,m,M,v=0)=>e.box(...r(u,p,g),x,d,m,M,v,-31*bt,!1);yield,s(0,.27,0,15.9,.64,30,11841443,12),s(0,2.85,0,15,5.38,28,9210495,38),s(-1,4.6,-10,14.7,8.2,9.7,8289651,38),s(-1,8.68,-10,15.2,.18,10.45,11511701),s(.6,6,-10,7.4,6.3,8.4,8945270,38),s(.6,9.14,-10,7.8,.164,8.76,12170407),s(-7.61,2.39,-3,4.35,4.16,7,5791580,8),s(-9.44,4.54,-3,4.8,.32,6.88,14933714),s(.12,5.75,4.98,16.11,.42,21.9,5594976,22),yield;for(let u=0;u<18;u++){const p=-5.3+u*1.18;e.face(r(-8.25,5.85,p),r(8.36,5.85,p),r(8.36,6.66,p+.8),r(-8.25,6.66,p+.8),9213846,15,16,.93),Qi(e,r,0,6.23,p+.8,16.6,.878,4409407,8)}if(!n){for(const[u,p]of[[1,1.65],[2,6],[-3.72,7.04]])e.lamp(...t(u,1.39,p),1.31,16762745);for(const u of[-8,-3,6,11])e.lamp(...r(-8.3,3.6,u),1.66,16309410);return}yield,i.bench(-10.46,15.61,ht),i.bench(10.61,23.64,.12),i.bench(16.08,22.81,-.14),i.bench(8.71,15.01),i.well(-7.76,.51);for(const[u,p]of[[-7.01,13.62],[9.64,18.04],[17.48,14.79],[-11.24,23.69]]){e.pole(t(u,.14,p),t(u,3.04,p),.074,6571310,7,.058),e.pole(t(u-.712,2.96,p),t(u+.714,2.96,p),.044,5457971);for(const g of[-1,1])i.block(u+g*.566,2.72,p,.27,.462,.265,15386273,21),i.block(u+g*.566,2.949,p,.35,.085,.341,Ct),i.block(u+g*.566,2.46,p,.29,.052,.295,Ct)}const o=t(-7.1,.08,6.67),a=we(o,-.108,1.85,.041);yield,e.pole(o,a,.15,6443067,8,.104);for(let u=0;u<7;u++){const p=u*.897,g=we(a,.68*gn(p),.5+.37*Gt(19*p),.68*Gt(p));e.pole(a,g,.076,6509113,5,.048);for(let x=0;x<4;x++){const d=p+(x-1.5)*.46,m=we(g,(.65+.13*x)*gn(d),.39+.22*x,(.66+.13*x)*Gt(d));e.pole(g,m,.045,6772032,5,.013),e.pole(we(m,0,-.165,0),m,.06,12872486,6,.073,51)}}yield;for(let u=0;u<8;u++)i.pot(-8.78+.62*(u%4),-2.2-Math.floor(u/4)*.75,.56+.14*(u%3),.267+.033*(u%2));for(const u of[-7.14,-3.04])i.block(u,1.07,11.37,.17,2.16,.17,5846306,35);for(let u=0;u<14;u++)i.block(-7.14+u*.092,.91,10.38,.073,1.64+.154*Gt(u*58),.061,7296569,35);for(const u of[.41,1.46])i.block(-6.54,u,10.38,1.37,.083,.068,5849386);const c=hi(9);for(let u=0;u<31;u++)e.rock(t(-5+c()*1.49,.076,8+c()*11),.48+c()*.35,.109,.32+c()*.34,u*.21,10985355);i.block(-1.22,.628,13.13,3.1,1.08,.42,2699833,12),yield,i.block(-1.22,.155,13.13,3.4,.19,.86,mn,12);for(let u=0;u<12;u++)i.block(-2.38+u*.213,.69,13.35,.032,.41+.08*gn(u*3),.018,12890514);for(let u of[-1,1]){for(let p=0;p<19;p++)s(u*7.51,2.738,-5.24+p*1.016,.132,3.97,.82,3754829,8);for(let p=0;p<10;p++)s(u*7.57,2.66,-5.24+p*2.063,.35,5.12,.217,7894638)}for(let u=0;u<5;u++)s(-8.377,5.14,-13.7+u*1.54,.129,3.85,.86,3427146,8);s(-8.434,1.48,-10.4,.12,1.18,7.94,7695712,38),s(-9.795,2.47,-3,.133,4.03,6.77,4612192,8),yield;for(const u of[-6.27,-4.6,-3,-1.4,.27])s(-9.895,2.47,u,.064,4.08,.098,10195333);s(-11.68,2.41,-3,.255,.63,7.19,10591636,38);for(const u of[-1,1])s(-11.63,2.46,-3+3.26*u,.254,4.15,.22,7107951);const l=Li(r,-11.79,-3,-ht);qr(e,l,Cp.poet,0,4.29,.06,5.12,1.071),qr(e,t,44,-1.22,.759,13.389,2.36,.53);for(let u=0;u<4;u++)s(-10.08-u*.436,.593-u*.133,-3,.57,.16,7.24,13288111,12);e.pole(t(11.6,.116,20.84),t(11.6,.269,20.84),2.46,13485752,24,2.46,12),e.pole(t(11.6,.26,20.84),t(11.6,.464,20.84),1.51,12103318,24,1.51,12),yield,i.block(11.6,.642,20.84,1.87,.51,1.67,9012600,12),e.pole(t(11.6,.91,20.84),t(11.6,2.24,20.84),.46,4538933,8,.375),e.rock(t(11.6,2.62,20.84),.66,.855,.59,2.4,5392184);const f=xt(-2500.5,108.21,-106,-24*bt),h=(u,p,g)=>f(p,1.17+gn(u)*g,Gt(u)*g);for(let u=0;u<18;u++){const p=u*sn/9,g=p+sn/9;for(const x of[-.34,.34])e.pole(h(p,x,1.42),h(g,x,1.42),.083,Ct,5),u%2===0&&e.pole(h(p,x,0),h(p,x,1.39),.058,qt,5);e.face(h(p,-.4,1.56),h(p,.4,1.56),h(p,.4,1.21),h(p,-.4,1.21),$s,35)}yield,e.pole(f(-1.1,1.17,0),f(1.1,1.17,0),.109,5719346);for(const u of[-.82,.82])e.pole(f(u,-.5,0),f(u,1.29,0),.15,Ct,6);for(const u of[-1,1])for(let p=0;p<14;p++){const g=-2512.3+1.445*p+u*2.84,x=-132+p*3.14;e.box(g,108.05-p*.025,x,.49,1.26,3.72,10261118,34,-.431),e.box(g,108.7-p*.025,x,.57,.14,3.7,12499632,12,-.431)}yield;for(let u=0;u<47;u++){const p=-132+u*.9,g=-2512.42+.474*(p+132)+(u%2===0?-1:1)*(1.56+.75*c()),x=.19+.45*c();e.rock([g,108.013-u*.005,p],x,.13+.29*c(),x*.84,u,9470052)}for(const u of[-134,-142]){e.box(-2515,108.91,u,10.4,.12,.209,7106149,0,-.19);for(let p=-4;p<5;p++)e.pole([-2515+p,108.51,u-p*.19],[-2515+p,108.95,u-p*.19],.06,mn)}}function*Ip(i){const{near:e,b:t,f:n}=i;if(i.floor(-43,-12,52,39,13090216,38,.044),i.floor(-40,-15,34,26,9872714,49,.061),i.floor(-10,-6,20,51,12498597,38,.056),i.floor(3,-1,11,16,9675610,49,.08),i.floor(11,-6,21,49,11643542,38,.057),i.floor(22,-18,20,18,9279565,49,.065),i.floor(54,22,46,68,12235682,38,.045),i.floor(61,3.8,9.7,10.94,9215571,49,.06),yield,i.floor(59.5,39.1,19.93,11.4,10922844,49,.065),i.floor(.5,38,35.8,37.4,13744004,48,.08),i.floor(21,21.4,55,3.3,13088931,38,.087),i.floor(26,-4.8,3.4,26.2,13088931,38,.082),i.floor(-20,-2.8,2.35,59,12826791,38,.085),i.floor(-33,-15,24.9,1.9,13549475,38,.095,ht),i.floor(44.1,-23.14,43.15,18.84,11907486,38,.051),i.floor(45.36,-23.92,40.35,14.02,9670272,13,.064),i.floor(-35,-8,7.2,4.1,10329437,49,.067),yield,i.floor(-34.9,11.6,35.21,7.7,12826531,38,.068),i.floor(2.33,-28.1,28.04,7.03,13813677,38,.062),i.path([[-63.2,-28.1],[-48.5,-27.3],[-30.1,-27.7],[-11.14,-27.7]],2.28,12169888),i.path([[-43.1,-26.78],[-43.09,-12.97],[-43.06,-7]],1.81,12497814),i.path([[20,15.72],[20,9.57],[19.86,1.63],[20.21,-12.81]],2,13287597),i.path([[-18.51,20.3],[-21.75,19.64],[-29.26,17.82],[-31.09,9.55]],2.32,11446677),i.path([[7.2,-15.77],[7.02,-22.11],[13.78,-22.12],[22.52,-24.67]],2.28,12169371),i.floor(-69.2,-4.62,3.38,42.9,11839379,38,.113),i.block(-55.65,-.716,15.17,23.3,1.56,.73,11247760,34),yield,i.block(-55.65,.104,15.17,23.36,.16,.78,12629668,12),e)for(let o=0;o<10;o++){const a=.142-o*.161;i.block(-69.2,a-.183,16.42+o*.618,4.07,.366,.65,12893611,12);for(const c of[-1,1])i.block(-69.2+c*2.18,a-.153,16.42+o*.618,.354,.58,.662,9800833,34)}const r=xt(-2219.28,109.865,-197.25,-30*bt);yield,t.slab(...r(-1,.018,4.46),60.56,47.78,11381144,13,-30*bt);for(const o of[-11.94,8.71])for(const a of[-14.86,14.84])t.slab(...r(a,.054,o),21.73,1.4,9605216,49,-30*bt),t.box(...r(a,.09,o),21.68,.12,.97,12696999,12,-30*bt,!1),t.slab(...r(a,.172,o),21.25,.67,7697989,49,-30*bt);t.slab(...r(0,.048,3.1),6.07,44.7,13090728,38,-30*bt),yield,t.slab(...r(-16.9,.053,-.92),29.2,4.4,12169629,38,-30*bt),t.slab(...r(6.6,.071,-20.23),5.46,2.66,12759964,38,-30*bt);for(const o of[-14.4,20])t.box(...r(o,.117,-19.37),o<0?33.51:18.21,.19,.21,11644067,12,-30*bt,!1);for(let o=0;o<4;o++)t.slab(...r(14.4+2.84*o,.091,-16.54),2.7,4.73,7376542,13,-30*bt);i.hall(-63.6,-9.4,35.8,9.4,"hall",-ht),i.hall(-55.8,-22.8,24.1,9.5,"hall",0,0,41),i.hall(-47.4,4.38,42,9.8,"hall",sn),i.hall(-10,-6.4,45.7,10,"hall",-ht,0,42),i.hall(.05,11.5,29.2,10.55,"hall",sn),yield,i.hall(9.78,1.2,24.3,9.84,"hall",ht),i.hall(4.8,-12.1,40.6,8.56,"hall"),i.hall(56.2,-4.4,35.3,9.15,"hall"),i.hall(69,5,27.8,10.32,"hall",ht),i.hall(52.7,13.67,42.4,10.02,"hall",sn),i.hall(53.46,4.5,11.2,6.9,"open",ht),i.hall(61,28.75,27.3,8.49,"hall"),i.hall(70.6,39.3,29.25,8.5,"hall",ht),i.hall(56.6,50,35.3,10.32,"hall",sn),yield,i.hall(53.51,36.75,10.65,7.6,"wing",ht),i.hall(32.45,40,24.4,9.55,"hall",ht),i.hall(27.41,32.07,18.12,8.51,"open"),i.hall(25.16,43.51,14.4,7.44,"wing",ht);const s=[[-21,-19],[-21,4],[-17,-8],[25,17],[21,51],[-17,18]];if(!e){for(const[o,a]of s)t.lamp(...n(o,2.62,a),1.5,16758366);return}yield;for(const[o,a,c,l]of[[-40,-15,34,26],[1,0,9,13],[60,5,10,8],[21,-21,12,8]])for(const f of[-1,1])i.block(o,.162,a+f*l/2,c+.18,.2,.18,mn,12),i.block(o+f*c/2,.162,a,.18,.2,l+.18,mn,12);for(const[o,a]of[[-26,-24],[-24,-5],[-43,-25],[-46,-4],[15,-19],[22,-20],[-15,24]])i.bench(o,a);yield;for(const o of[-42,-39,-36,-33,-30])i.block(o,.17,-2.1,2.42,.13,.19,11576720);for(const o of[-22,-18])i.block(o,.63,-28,1.05,1.23,1.13,mn,34),i.block(o,1.25,-28,1.3,.218,1.31,Di,33);for(const[o,a]of s)t.pole(n(o,.1,a),n(o,2.6,a),.084,4474172),i.block(o,2.68,a,.32,.46,.32,15584930,21),i.block(o,2.94,a,.45,.12,.45,Di);yield;for(const[o,a]of[[-33,-21],[-40,-21],[-31,-4.5],[14.25,-23],[26,3.11],[24,31],[23,43.4],[-18.18,41.5],[-17.63,50.13]])i.bench(o,a,o>22||a>22?ht:0);for(const[o,a]of[[-22.1,-23.2],[24.3,-16.8],[-16.57,16.91],[21,41.65]]){i.block(o,1.45,a,.166,2.79,.163,4796449,35);for(let c=0;c<4;c++){i.block(o+(c%2?-.63:.625),2.58-c*.371,a,1.54,.312,.072,5453349,35);for(let l=0;l<5;l++)i.block(o+(c%2?-.22-l*.175:.16+l*.175),2.58-c*.371,a-.043,.136,.094,.023,15258017)}}yield,i.block(-17.2,.485,-25.55,2.92,.972,1.271,4673621,34),i.block(-17.2,1.004,-25.55,2.805,.125,1.132,3686981);for(const[o,a]of[[-42,-8.1],[-51.2,-17.6],[-17.7,-21.2],[.5,3.2],[57,3.5],[51,41],[54.05,41]]){i.pot(o,a,.754,.49);for(let c=0;c<12;c++){const l=c*sn/6;t.pole(n(o,.636,a),n(o+.415*gn(l),1.015+.177*Gt(1.1*c),a+.414*Gt(l)),.143,7045437,5,.104)}}yield;for(const[o,a,c,l]of[[-12,41,3.7,21.3],[14.24,51.15,5.86,2.56],[5.1,53.9,4,1.8]]){i.floor(o,a,c,l,9345876,49,.094);for(const f of[-1,1])i.block(o+f*c/2,.19,a,.14,.24,l,11116427,12)}for(let o=0;o<4;o++){const a=-5.7+o*2.373;t.pole(n(a,.082,53.22),n(a,3.345,53.22),.078,Ct),i.block(a,3.23,53.22,.29,.16,.29,5520940,35)}yield;for(let o=0;o<5;o++)i.block(-2.14,2.83+o*.094,53.22,8.12,.048,.12+.02*o,9917997,35);for(const o of[-16.62,-7.37,5.21,12.22,24.54])for(let a=0;a<=18;a++){const c=-25+a*2.81;a===9||a===10||t.slab(...r(c,.097,o),.092,5.043,15460559,0,-30*bt)}for(let o=0;o<=13;o++)i.floor(26.9+o*2.624,-27.62,.093,4.7,15919317,0,.09);yield;for(const[o,a,c]of[[-18.1,-7.37,11383985],[-12.37,12.22,4149844],[5.34,24.54,13091501],[8.06,-7.37,6315607]])Yr(t,r,o,a,-30*bt,c);for(const[o,a,c]of[[28.24,-27.52,3621197],[41.33,-27.5,12369588],[49.2,-27.55,6910578],[54.47,-27.54,14869202]])Yr(t,n,o,a,i.angle,c)}function*Up(i){const{b:e,f:t,near:n}=i;if(i.floor(-5,18,43,25,13086342,48,.074),i.floor(-.4,6,31,24,13347193,48,.085),i.floor(14.5,-24.75,27,25,12889481,48,.054),i.floor(8.94,24,2.47,14,13417635,38,.122),i.floor(-8.75,21,1.9,13,12627861,38,.124),i.floor(.5,21.18,19,2,13417635,38,.131),i.floor(17.6,24.6,14,12,11836020,48,.088),i.floor(.45,30.7,10.8,2.61,8881731,49,.092),yield,i.fence([[5.84,33.05],[-29,33.05],[-34,26],[-33,14],[-26,-3],[-9,-25],[8,-45],[36,-42],[31,-13],[26,32],[12.35,32]],1.86),i.fence([[-33,13],[-22,15],[-19,14],[-8.5,14],[-8.5,30]],1.64),i.fence([[-18,8],[-17,-10],[-9,-14],[2,-13],[4,-16],[22,-14],[28,-14]],1.4),i.fence([[15,-6],[21,-8],[24,1],[27,3]],1.22),i.fence([[5,-32],[3,-26],[-4,-23],[-4,-18],[3,-18],[8,-16]],1.32),i.hall(17.68,31.76,11.56,5.27,"wing"),i.hall(8.94,32.02,6.12,5.38,"gate",0,0,43),i.hall(-16.43,30.88,17.58,5.96,"wing"),i.hall(-8.67,21.26,12.95,5.31,"wing",-ht),yield,i.hall(-27.36,17.68,14.88,6.4,"barn",-.46),i.hall(-31.62,22.83,7.5,5.35,"wing",ht-.46),i.hall(-17.42,5.72,12.74,5.5,"wing",-ht),i.hall(-6.59,14.73,15.1,6.41,"wing"),i.hall(5.15,15.01,15.47,7.12,"room"),i.hall(13.43,7.61,12.61,5.84,"wing",-ht),i.hall(-.38,-4.6,15.97,7.6,"room"),i.hall(-7.41,2.11,13.83,5.95,"wing",-ht),i.hall(6.55,1.36,14.71,5.8,"wing",ht),yield,i.hall(22.33,-9.18,13.42,6.16,"open",0,.14),i.hall(13.57,-25.9,14.61,6.39,"wing",ht),i.hall(20.59,-18.77,18.09,5.44,"wing"),i.hall(28.72,-25.58,15.8,5.39,"wing",ht),i.hall(19.81,-32.92,18.75,7.68,"room"),i.hall(33.1,-36.64,10.13,5.49,"barn",ht),i.hall(.43,-24.77,8.7,6.49,"room"),i.hall(-12.74,-4.59,5.96,5.2,"open"),i.floor(21.17,5.31,7.51,11.6,3427904,39,.121),yield,i.floor(21.2,11,7.77,1.05,7635527,12,.14),!n){for(const[s,o]of[[5.64,34],[12.41,34],[3,21.7],[-9,20.1],[24,-12]])e.lamp(...t(s,2.02,o),1.31,16760693);return}for(let s=0;s<7;s++){const o=.116-s*.168,a=34.24+s*.531;i.block(8.94,o-.196,a,4.735,.394,.551,12366490,12);for(const c of[-1,1])i.block(8.94+c*2.43,o-.101,a,.234,.377,.59,9867907,34)}yield;for(const s of[6.15,11.73])i.block(s,.446,34.62,.38,.89,.38,mn,34),i.block(s,.92,34.62,.49,.18,.49,12498593,12);i.block(2.53,1.43,33.81,3.86,1.65,.19,5784110,35),i.block(2.53,1.46,33.921,3.62,1.41,.03,14338465,38),qr(e,t,53,2.53,1.48,33.953,3.37,1.32);for(const s of[14.42,17.68,20.94])i.block(s,1.55,33.485,3.126,2.413,.132,14733750),i.block(s,.411,33.514,3.162,.786,.166,10656653,34);yield;for(const s of[.86,4.2])i.block(s,.94,33.83,.15,2.62,.21,6505259,35);i.block(2.53,2.31,33.82,4.38,.18,1.06,Di,33),i.block(2.53,2.48,33.82,4.44,.16,.44,zr,33),i.path([[8.94,30.24],[8.94,21.2],[.5,20.8]],1.66,12232585,.133),i.path([[1.8,8.2],[1.8,-.26],[-3.65,-.26]],1.27,12034948,.124),i.floor(-23.32,20.82,11.18,10.25,11837561,48,.084),i.floor(-3.45,-20.57,11.47,11.27,12756089,48,.087),i.well(-19.25,20.27);for(let s=0;s<13;s++)i.pot(-15.7+.69*(s%3),-3.5+Math.floor(s/3)*.813,.57+.12*(s%3),.31);const r=hi(73);yield;for(let s=0;s<47;s++){const o=s/47*2*sn,a=.59+r()*.35;e.rock(t(21.17+3.89*Math.sign(gn(o))*si(gn(o))**.54,.19,5.3+5.77*Math.sign(Gt(o))*si(Gt(o))**.54),a,.56+r()*.28,a,s,9537910)}for(let s=0;s<26;s++){const o=19.4+r()*3.6,a=2.38+r()*6.48;e.pole(t(o,.124,a),t(o,.145,a),.084+r()*.269,6784076,7)}i.block(21.14,.44,1.55,8.29,.21,1.71,8868920,35),yield;for(let s=0;s<9;s++)i.block(17.17+s,.509,1.55,.046,.052,1.74,6045230);i.block(-16.8,.87,15.47,1.33,1.6,.729,10122574,35),i.block(-16.8,1.77,15.47,1.66,.23,.93,7097144,35);for(let s=0;s<7;s++)i.block(2+s*3.45,.145,-35.7,2.96,.17,1.82,10589054,12)}const Ua={poet:Lp,craft:Ip,estate:Up};function Fp(i,e,t){const n=new pn;function*r(l,f){const h=new Pp(l,f);yield*Ua[l](h);const u=h.b.mesh(f?i:e,l+(f?"-details":"-roofs"));return u.renderOrder=2,n.add(u),f||t.push(...h.b.lamps),u}const s=l=>{for(;;){const f=l.next();if(f.done)return f.value}},o=Object.keys(Ua).map(l=>({far:s(r(l,!1)),center:new z(...sr[l]),reach:l==="craft"?520:345,work:r(l,!0),near:void 0,fresh:!1}));function a(l){const f=performance.now()+l;for(const h of o)for(;!h.near;){const u=h.work.next();if(u.done&&(h.near=u.value,h.near.geometry.drawRange.count=3,h.fresh=!0),performance.now()>=f)return!0}return!1}function c(l,f,h,u){if(n.visible=!h,!h)for(const p of o){const{center:g,reach:x}=p,d=f?f<1400&&Math.hypot(l.position.x-g.x,l.position.z-g.z)<f+150:l.position.distanceToSquared(g)<x*x;d&&!p.near&&u&&(p.near=s(p.work)),p.far.visible=!d||!p.near,p.near&&(p.near.visible=d||p.fresh,p.fresh=!1,p.near.geometry.drawRange.count=d?1/0:3)}}return{group:n,detail:c,prepare:a}}const{sin:Mt,cos:At,hypot:Js,PI:Ot}=Math,_n=Ot/180,Np=[4619683,4343623,5804950,10442306,7570536,9584448,8685959,12105898],Fa=[14273975,13022622,12042937,11900793,14932412,12103841],Op={main:[7039332,3],minor:[8749688,4],lane:[8947328,4],bike:[9983562,20],park:[12955542,5],trail:[12822656,6],path:[10916977,6],track:[11903101,6],deck:[9658173,11],stream:[3951163,18]};function Qs(i,e){const t=e[0]-i[0],n=e[2]-i[2],r=Js(t,n)||1;return[t/r,n/r]}function Bp(i,e,t,n,r,s){const o=new Map;for(const[c,l,f,h,u,p,g,x,d]of tt.roadEnds)o.set(c*2-l,{skip:f,cut:[[h,u,p],[g,x,d]]});for(const[c,{kind:l,width:f,line:h,left:u,right:p}]of s.roads.entries()){const g=o.get(c*2),x=o.get(c*2+1),d=g?.skip||0,m=h.length-1-(x?.skip||0),M=tt.stroll.includes(c),[v,_]=M&&l==="lane"?[10773853,47]:Op[l],T=l==="main",A=l==="lane"||l==="minor"||T||l==="deck"||l==="park"||l==="trail";let b=[0,0,0],E=b,y=0,S=21;const P=T&&h[0][0]<-1420&&h[0][2]<0;for(let L=d;L<=m;L++){const I=h[L],F=h[Math.max(0,L-1)],B=h[Math.min(h.length-1,L+1)],[U,k]=Qs(F,B),N=L===d?g?.cut:L===m?x?.cut:void 0,q=N?.[0]||[I[0]+k*f*.5,u[L],I[2]-U*f*.5],$=N?.[1]||[I[0]-k*f*.5,p[L],I[2]+U*f*.5],oe=Pi(I,F);if(L>d){const fe=l==="deck"||P&&I[0]>345&&I[0]<842,Ce=fe?t:i;if(Ce.face(E,b,q,$,v,_,1,oe,0,y),M&&I[0]>-2583&&I[0]<-1838)for(const[me,de,W]of[[b,q,1],[E,$,-1]]){const K=(pe,Ne,$e)=>we(pe,k*W*Ne,$e,-U*W*Ne),se=K(me,0,.079),Me=K(de,0,.079);Ce.face(me,de,Me,se,12103582,0),Ce.face(se,Me,K(de,1.176,.08),K(me,1.176,.08),11377541,38,oe,1.2,y),Ce.face(K(me,1.176,.08),K(de,1.176,.08),K(de,1.176,-.51),K(me,1.176,-.51),8419433)}if(A){const me=P&&I[0]>535&&I[0]<610?.94:l==="deck"?.21:l==="park"?.1:T?.83:.51,de=fe?t:n;de.face(b,q,we(q,0,-me,0),we(b,0,-me,0),l==="deck"?7359026:8749169,0),de.face($,E,we(E,0,-me,0),we($,0,-me,0),l==="deck"?7359026:8749169,0)}if(P&&I[0]>355&&I[0]<824)for(const[me,de]of[[b,q],[E,$]])e.face(we(me,0,.35,0),we(de,0,.35,0),we(de,0,.64,0),we(me,0,.64,0),12896193),e.pole(we(me,0,-.02,0),we(me,0,.66,0),.053,9541779,4,.053,0,!1);if(l==="deck"){for(const[me,de]of[[b,q],[E,$]]){t.pole(me,we(me,0,1.11,0),.056,4995113,4,.054,0,!1);for(const W of[.54,1.1])t.face(we(me,0,W-.07,0),we(de,0,W-.07,0),we(de,0,W+.024,0),we(me,0,W+.024,0),7357991)}L%3===1&&t.pole(we(I,0,-12,0),I,.165,5261112,5,.155,0,!1)}y+=oe}if(b=q,E=$,(T||l==="lane"||l==="park")&&y>S&&(Math.abs(I[0])>44||Math.abs(I[2])>39)){const fe=q[0]+k*.3,Ce=q[2]-U*.3,me=T?6.7:l==="park"?3.7:5.1,de=[fe,u[L],Ce],W=we(de,-k*.87,me-.11,U*.87),K=St((B[1]-F[1])/(Pi(B,F)||1),-.21,.21);i.lamp(...W,T?3.7:2.65,l==="park"?16767897:16759397,[I[1],U*K,k*K]);const se=I[0]<-1530?r:e;se.pole(we(de,0,-.75,0),we(de,0,me,0),.083,6318181,4,.048,0,!1),se.pole(we(de,0,me,0),we(W,0,.13,0),.048,7829869,4,.044,0,!1),se.box(...W,.4,.145,.22,16768930,21),S+=T?60:l==="park"?54:43}}}for(const[c,l]of tt.crossings){const{line:f,width:h,left:u,right:p}=s.roads[c],g=f[l-1],x=f[l+1],d=f[l],[m,M]=Qs(g,x),v=(T,A)=>{const b=T<0?l-1:l+1,E=Math.min(1,Math.abs(T)/Pi(f[b],d)),y=Gn(Gn(u[l],u[b],E),Gn(p[l],p[b],E),.5+A/h);return[d[0]+m*T-M*A,y+.036,d[2]+M*T+m*A]},_=Math.floor((h-.45)/.74);for(let T=0;T<_;T++){const A=(T-(_-1)/2)*.74;for(const b of[-1.67,0])r.face(v(b,A-.19),v(b,A+.19),v(b+1.67,A+.19),v(b+1.67,A-.19),15525845)}for(const T of[-1,1]){const A=T*.29,b=T*(h*.5-.37);r.face(v(2.32*T,A),v(2.32*T,b),v(2.66*T,b),v(2.66*T,A),14999502)}}for(const[c,l]of[[554,-403],[586,-414]])t.box(c,71.6,l,1.25,8.47,8.8,9145477,12,-20*_n),t.box(c,75.39,l,2.5,.68,10.1,11250593,0,-20*_n);for(const[c,l,f,h,u]of[[291,-277,78,46,0],[163,-296,106,15,0],[96,-242,16,37,31],[906,-520,46,18,-12]]){const p=c===291?79.81:c===163?83.62:c===96?83.4:s.ground(c,l)+.19,g=xt(c,p,l,u*_n);i.slab(c,p,l,f,h,10921113,13,u*_n);const x=h>28?[-h*.32,-h*.083,h*.28]:[-h*.28,h*.28];if(c===96)for(let d=-15;d<16;d+=2.7)e.slab(...g(3,.024,d),5,.103,15130321,0,u*_n);else for(const d of x){for(let m=-f*.5+2;m<f*.5-2;m+=2.57)e.slab(...g(m,.03,d),.1,5.07,15459798,0,u*_n);e.slab(...g(0,.027,d+2.52),f-4,.1,15262161,0,u*_n)}}const a=(c,l)=>90.48-.022*(l+457)-.006*(c+154);for(const[c,l,f]of[[-146,-464,-.34],[-130,-451,-.705]])po(e,[c,a(c,l)+.07,l],f,14869465);for(let c=0;c<5;c++){const l=-146.77+c*.59,f=-468.24+c*2.61;e.slab(l,a(l,f)+.096,f,4.87,.095,13553341,0,-.31)}for(const[c,l,f]of[[112,-301,7],[251,-302,17],[259,-306,4],[182,-39,10],[171,48,0],[949,-488,18]]){const h=s.ground(c,l)+.26;for(let u=-4;u<=4;u++){const p=(f+90)*_n;e.slab(c+u*.8*Mt(p),h+.02,l-u*.8*At(p),.4,3.9,15919567,0,f*_n)}}}function El(i,e,t,n,r,s,o,a,c=1,l=.43,f=0){const h=t/2+l,u=n/2+l,p=r+s,g=Math.max(0,h-f),x=e(-g,p,0),d=e(g,p,0);i.face(e(-h,r,n/2+l),e(h,r,u),d,x,a,c,t+2*l,Js(u,s)),i.face(e(h,r,-u),e(-h,r,-u),x,d,a,c,t+2*l,Js(u,s));for(const m of[-1,1]){const M=t/2*m;f>0?i.face(e(m*h,r,-u),e(m*h,r,u),e(m*g,p,0),null,a,c,n,s):i.face(e(M,r-.055,-n/2),e(M,r-.055,n/2),e(M,p-.05,0),null,o,0,n,s)}}function zp(i,e,t,n,r,s,o){const a=xt(e,t,n,o);for(let c=0;c<6;c++){const l=c*Ot/6,f=(c+1)*Ot/6,h=(u,p)=>a(u*r/2,.28+Mt(p)*Math.min(3.8,s*.42),At(p)*s*.5);i.face(h(-1,l),h(1,l),h(1,f),h(-1,f),11847357,17,r,s*.32);for(const u of[-1,1])i.face(h(u,l),h(u,f),a(u*r/2,-.36,0),null,8426122,17,r,s)}}function kp(i,e,t){const n=hi(780);for(const[r,s,o,a,c,l,f,h]of Gd){const u=c*_n,p=xt(r,h,s,u);if(f==="glass"){zp(i,r,h,s,o,a,u);continue}if(f==="solar"){i.box(r,h+.75,s,o,.39,a,3625577,10,u);continue}const g=f==="shed",x=f.startsWith("hall"),d=f==="inn",m=g?5.5+n()*2.3:d?6.7:x?3.8:3.15+(n()>.93?2.93:0)+n()*.61,M=x?13281161:Fa[Math.floor(n()*Fa.length)],v=Np[l],_=-2.35,T=(y,S,P,L)=>{i.face(we(y,0,_,0),we(S,0,_,0),S,y,8288880,12,P,-_);const I=Math.max(1,Math.round(P/(g?22:13.8))),F=!g&&m>5.8?2:1;for(let B=0;B<F;B++)for(let U=0;U<I;U++){const k=we(Ks(y,S,U/I),0,m*B/F,0),N=we(Ks(y,S,(U+1)/I),0,m*B/F,0);i.face(k,N,we(N,0,m/F,0),we(k,0,m/F,0),M,B?23:L)}},A=23+Math.round(Math.abs(r*.18+s*.73))%3;for(const y of[-1,1])T(p(-o*.5*y,0,y*a*.5),p(o*.5*y,0,y*a*.5),o,g?26:y>0?24:A),T(p(o*.5*y,0,a*.5*y),p(o*.5*y,0,-a*.5*y),a,g?26:y===1?23:25),e.face(p(-o*.5-.42,m,y*(a*.5+.41)),p(o*.5+.42,m,y*(a*.5+.41)),p(o*.5+.42,m-.116,y*(a*.5+.41)),p(-o*.5-.42,m-.116,y*(a*.5+.41)),5265490,0),!g&&o>9&&e.box(...p(o*.485*y,m*.5,a*.5+.088),.088,m,.096,10526612,0,u);const b=!g&&n()<.53&&!x?Math.min(2.8,o*.23):0,E=St(a*(g?.085:.219),1,2.36);if(El(i,p,o,a,m,E,M,v,1,.41,b),!g&&n()<.76&&i.lamp(...p(-o*.21,1.75,a*.5+.13),3.4,16759657),!g&&n()<.62&&i.lamp(...p(o*.31,1.87,-a*.5-.11),3,16761718),x||n()<.45){const y=p(-o*.245,m*.82,a*.5),S=p(o*.245,m*.82,a*.5);if(e.face(y,S,p(o*.245,m*.76,a*.5+1.2),p(-o*.245,m*.76,a*.5+1.2),x?4746893:5208183,1,o*.5,1),x||d){e.box(...p(-.29,1.14,a*.5+.05),1.56,2.31,.085,3491145,8,u);for(const P of[-1.074,-.29,.495])e.box(...p(P,1.148,a*.5+.103),.055,2.337,.076,12042424,0,u);e.box(...p(-.19,1.05,a*.5+.135),.049,.32,.055,12760730,0,u)}}if(x||n()<.195&&o>10){const y=o*.315,S=a*.39;e.face(p(-y,m+.23,a*.48),p(y,m+.23,a*.48),p(y,m+E+.24,.1),p(-y,m+E+.24,.1),1386036,10,y*2,S)}if(x){for(const y of[-1,1])e.pole(p(y*o*.22,-.16,a*.5+1),p(y*o*.22,m*.78,a*.5+1),.071,11449517,5),e.box(...p(0,.075+y*.074,a*.5+1.35-y*.26),3.38,.17,1.1,10197389,0,u);e.box(...p(0,2.96,a*.5+1.165),3.8,.71,.11,2832695,0,u),e.face(p(-1.84,2.655,a*.5+1.229),p(1.84,2.655,a*.5+1.229),p(1.84,3.265,a*.5+1.229),p(-1.84,3.265,a*.5+1.229),16774878,f==="hall"?27:28);for(const y of[-1,1]){const S=o*.353*y;e.box(...p(S,.535,a*.5+.46),1.55,.112,.56,7230272,11,u),e.box(...p(S,.76,a*.5+.182),1.55,.25,.105,9201996,11,u);for(const P of[-1,1])e.box(...p(S+P*.628,.21,a*.5+.441),.063,.6,.519,4083273,0,u),e.pole(p(S+P*.944,0,a*.5+.636),p(S+P*.944,.31,a*.5+.636),.147,8604210,7,.208);e.lamp(...p(y*1.65,2.474,a*.5+1.11),1.32,16764554,[h,0,0]),e.box(...p(y*1.65,2.474,a*.5+1.11),.14,.16,.14,16768928,21,u)}e.box(...p(o*.461,1.53,a*.5+.088),.46,.264,.13,1396078,0,u),e.box(...p(o*.5+.38,.57,-a*.31),.6,1.18,1.24,13948616,0,u);for(let y=0;y<6;y++)e.box(...p(o*.5+.692,.29+y*.118,-a*.31),.024,.035,.91,6646365,0,u)}if(d)for(let y=-2;y<=2;y++)e.box(...p(y*6.3,m+E-.65,-1),1.52,1.21,1.1,6706759,0,u)}}function po(i,e,t,n,r=!1){const s=xt(...e,t),o=(d,m,M)=>{const v=s(r?d*1.061:d,m,M);return r&&(v[1]-=(v[0]-e[0])*.067),v},a=(d,m,M,v,_=0)=>{const T=(A,b)=>o(A,v+_*(.5-A*.37),b);return[T(d,-.62*M),T(d+.069,-.87*M),T(d+.26,-M),T(-.9,-M*1.016),T(.68,-M*1.018),T(m-.4,-M),T(m-.095,-M*.884),T(m,-M*.59),T(m,M*.59),T(m-.095,M*.884),T(m-.4,M),T(.68,M*1.018),T(-.9,M*1.016),T(d+.26,M),T(d+.069,M*.87),T(d,.62*M)]},c=a(-2.136,2.172,.814,.18),l=a(-2.246,2.288,.877,.33),f=a(-2.234,2.281,.915,.667,.04),h=a(-2.206,2.195,.878,.819,.086),u=a(-2.069,2.041,.767,.886,.088),p=(d,m,M,v)=>{for(let _=0;_<d.length;_++){const T=(_+1)%d.length;i.face(d[_],d[T],m[T],m[_],M,v)}};p(c,l,2369834,0),p(l,f,n,22),p(f,h,n,22),p(h,u,n,22);for(let d=0;d<7;d++)i.face(u[d],u[d+1],u[14-d],u[15-d],n,22);const g=[[-1.864,.988,.696],[-1.133,1.394,.645],[-.875,1.476,.635],[.179,1.487,.64],[.467,1.412,.642],[1.265,.916,.764]],x=(d,m)=>{const[M,v,_]=g[d];return o(M,v,_*m)};for(let d=0;d<5;d++){const m=d===0||d===4;i.face(x(d,1),x(d+1,1),x(d+1,-1),x(d,-1),m?1518390:n,m?8:22)}for(const d of[-1,1]){const m=(v,_,T)=>o(v,_,T*d),M=[-1.826,-1.107,-.872,.185,.473,1.27].map(v=>m(v,.92-.027*v,.799-.052*Math.abs(v)));for(let v=0;v<5;v++)i.face(M[v],M[v+1],x(v+1,d),x(v,d),v===0?n:1584696,v===0?22:8,1,.51),i.pole(x(v,d),x(v+1,d),.04,n,4,.04,22,!1),r&&i.pole(M[v],M[v+1],.02,12239817,4,.018,22,!1);if(i.pole(m(-.398,.925,.803),m(-.431,1.47,.65),.053,1449246,4),i.pole(m(.47,1.414,.652),m(1.27,.879,.771),.044,n,5),i.pole(m(-1.111,1.386,.687),m(-1.368,.961,.763),.051,n,4),i.face(m(2.29,.588,.412),m(2.236,.611,.783),m(2.126,.755,.802),m(2.275,.711,.38),15265769,8),i.face(m(-2.24,.612,.388),m(-2.195,.663,.779),m(-2.122,.856,.811),m(-2.243,.811,.418),9707028),r){i.pole(m(.774,.969,.786),m(.762,1.015,.971),.034,1778731,6),i.pole(m(.746,1.017,.908),m(.736,1.02,1.106),.088,n,7,.06,22);for(const v of[-.966,-.214])i.pole(m(v,.844,.896),m(v+.173,.844,.894),.024,10663095,5);for(const v of[-.349,.87])i.pole(m(v,.86,.888),m(v-.078,.42,.922),.009,1452339,3)}for(const v of[-1.435,1.423]){const _=r?16:9;if(i.pole(m(v,.329,.688),m(v,.329,.93),.344,1382684,_,.34),i.pole(m(v,.329,.926),m(v,.329,.972),.266,2237993,_,.248),i.pole(m(v,.329,.97),m(v,.329,.98),.214,10726064,_),r){i.pole(m(v,.329,.979),m(v,.329,.987),.186,3488576,14);for(let T=0;T<7;T++){const A=T*Ot*2/7;i.pole(m(v,.329,.993),m(v+.19*Mt(A),.329+.19*At(A),.991),.022,12896196,4,.017)}i.pole(m(v,.329,.987),m(v,.329,1),.061,8293266,8)}}}i.face(o(2.294,.604,-.44),o(2.294,.605,.44),o(2.27,.736,.5),o(2.27,.736,-.5),1448219);for(let d=0;d<2;d++){const m=d?2.292:-2.249;i.face(o(m,.413,-.25),o(m,.413,.25),o(m,.524,.25),o(m,.524,-.25),14343124)}if(r){i.face(o(-.556,1.497,.49),o(.153,1.506,.49),o(.153,1.506,-.49),o(-.556,1.497,-.49),1451053,8);for(let d=-6;d<=6;d++)i.pole(o(2.291,.6,d*.058),o(2.274,.717,d*.061),.007,10663863,3)}i.face(o(-2.19,.015,-.81),o(2.19,.015,-.81),o(2.19,.015,.81),o(-2.19,.015,.81),3749937)}function Gp(i){const e=xt(.1,103.75,.06,-.035),t=10.08,n=6.38,r=3.12,s=3357506,o=16775659,a=15197657,c=1406823,l=(d,m,M,v,_,T,A,b=0)=>i.box(...e(d,m,M),v,_,T,A,b,-.035);l(0,-.28,0,10.38,.74,6.64,9209980,12),l(0,1.57,0,t,r,n,o,9),El(i,e,t,n,r,1.95,o,s,15,.43);for(const d of[-1,1]){l(0,3.09,d*(n*.5+.43),11,.15,.125,14933967),l(0,3.05,d*3.41,10.77,.11,.44,a);for(const m of[-1,1])i.pole(e(d*5.47,3.105,m*3.62),e(d*5.47,5.06,0),.084,15525071,5),l(d*4.997,1.49,m*3.23,.071,3.15,.084,12368564);l(d*4.94,1.6,-3.244,.06,3.1,.071,8616304)}l(0,5.068,0,11.04,.14,.17,5660775);for(let d=0;d<26;d++){const m=-5.36+d*.429;for(const M of[-1,1])i.pole(e(m,3.13,M*3.609),e(m,5.085,0),.019,5857642,4,.019,0,!1)}const f=[[3.18,1.59,1.43,1.27],[-3.03,1.77,2.32,1.65],[.03,1.16,1.56,2.22]];for(const[d,m,M,v]of f){l(d,m,-3.204,M+.24,v+.21,.11,a),l(d,m,-3.273,M+.037,v+.05,.06,2635322),l(d,m,-3.318,M-.064,v-.063,.038,d===.03?2702138:1269324,16);for(const _ of[-1,1])l(d+_*(M/2-.025),m,-3.348,.08,v,.069,a),l(d,m+(v*.5-.02)*_,-3.357,M,.056,.05,a);l(d,m,-3.361,.055,v,.052,d===.03?2305584:a),M>2&&l(d+.46,m,-3.355,.045,v,.042,a),d!==.03&&l(d,m-v*.5-.064,-3.351,M+.27,.085,.25,13354933);for(const _ of[-1,1])l(d+_*(M/2+.071),m,-3.333,.041,v+.188,.069,16446429),l(d,m+_*(v/2+.071),-3.333,M+.18,.043,.069,16774099);i.lamp(...e(d,m+.173,-3.44),1.91,16758871)}for(const d of[1.321,1.793])l(-.96,d,-3.385,.29,.071,.285,5719597);l(.15,1.12,-3.397,.078,.284,.058,14271136),l(-.96,1.55,-3.38,.214,.39,.195,15651228,21),l(-1.28,1.46,-3.24,.35,.22,.045,1331321);for(const d of[-1,1]){l(5.09,1.66,d*1.21,.12,1.47,1.52,a),l(5.16,1.66,d*1.21,.047,1.33,1.36,2705472,16),l(5.197,1.66,d*1.21,.056,1.34,.054,a),l(5.176,.921,d*1.21,.226,.084,1.619,13091510,12);for(const m of[-1,1])l(5.192,1.65,d*1.21+m*.69,.072,1.421,.046,a);i.lamp(...e(5.277,1.71,d*1.21),1.08,16166764)}for(let d=0;d<10;d++){const m=d/10,M=(d+1)/10,v=(_,T)=>e(_,2.864-.36*T*T,-3.26-1.19*T);i.face(v(-1.23,m),v(1.23,m),v(1.23,M),v(-1.23,M),c,46)}for(let d=-2;d<=2;d++)i.pole(e(.591*d,2.891,-3.26),e(.591*d,2.51,-4.45),.022,12506824,5);l(0,2.462,-4.432,2.49,.132,.052,c,46),l(0,2.395,-4.453,2.47,.034,.033,a);for(const d of[-1.201,-.432,.422,1.202])l(d,2.463,-4.466,.021,.139,.022,14017753);l(0,.007,-3.981,10.12,.135,1.52,9996920,12),l(0,-.186,-4.803,2.41,.246,.46,8881274,12),l(.01,.089,-3.83,1.53,.046,.67,8546117,35);for(const d of[-1,1]){const m=d*1.52;i.pole(e(m,.083,-3.9),e(m,.47,-3.9),.166,9130043,10,.253),i.pole(e(m,.425,-3.9),e(m,.493,-3.9),.26,10051141,10),i.pole(e(m,.495,-3.9),e(m,.52,-3.9),.214,4601896,10);for(let M=0;M<8;M++){const v=M*Ot/4;i.pole(e(m,.51,-3.9),e(m+.205*Mt(v),.7+.146*(M%2),-3.9+.201*At(v)),.097,M%2?5865545:6453564,5,.028)}}l(-6.26,-.119,.51,2.48,.265,5.96,7951160,11),l(-7.27,1.14,1.44,.1,2.28,3.65,9467996,11);for(const d of[-2.41,.57,3.24])l(-7.38,1.13,d,.128,2.76,.133,7230010);i.face(e(-7.67,2.49,-2.66),e(-5.025,2.995,-2.66),e(-5.02,2.995,3.45),e(-7.67,2.49,3.45),5591627,1,3,6);for(let d=0;d<=22;d++)l(-7.4,.418,-2.46+d*.252,.062,.87,.112,6439729);l(-7.4,.881,.34,.119,.082,5.85,9135937),i.pole(e(3.31,3.8,-2.07),e(3.31,4.39,-2.07),.036,13816262,6),i.pole(e(3.31,4.37,-2.07),e(3.31,4.485,-2.29),.208,13355457,12,.275),l(6.91,-.142,-.825,3.53,.438,4.51,13020559,38);const h=(d,m,M)=>e(7.05+d,.086+m,-1.518+M);for(let d=0;d<3;d++){const m=d*2*Ot/3;i.pole(h(.37*At(m),0,.37*Mt(m)),h(.245*At(m),.336,.245*Mt(m)),.042,2697765)}i.pole(h(0,.234,0),h(0,.49,0),.339,3748139,20,.564),i.pole(h(0,.49,0),h(0,.517,0),.577,2631464,24,.581);for(let d=0;d<18;d++){const m=d*Ot/9,M=(d+1)*Ot/9;i.pole(h(.532*At(m),.538,.532*Mt(m)),h(.532*At(M),.538,.532*Mt(M)),.029,4209719,6,.029,0,!1)}i.pole(h(0,.519,0),h(0,.535,0),.497,3546904,20,.5,45);for(let d=0;d<6;d++){const m=d*1.0472,M=.379+.041*Mt(m*8.84),v=h(M*At(m),.583,M*Mt(m)),_=h(.133*At(m+.58),.662+.157*Math.abs(Mt(m*5.26)),.138*Mt(m+.58));i.pole(v,_,.076,4204827,8,.056,35),i.pole(we(v,.008*At(m),-.004,.008*Mt(m)),v,.057,10640171,8)}for(const d of[-1,1])i.pole(h(d*.536,.539,-.175),h(d*.536,.539,.175),.033,8741697);i.lamp(...h(0,.815,0),1.74,16746280,[103.827,0,0]);for(let d=0;d<15;d++){const m=d/14;if(l(10.67,100.228+m*3.257-103.75,-13.74+m*8.87,1.29,.492,.645,10062453,12),d%4===1){const M=-13.74+m*8.87,v=-3.19+m*3.257;l(11.27,v+.18,M,.105,.342,.109,5259827),l(11.27,v+.38,M,.139,.141,.146,16760436,21),l(11.27,v+.456,M,.164,.033,.161,5586472),i.lamp(...e(11.27,v+.38,M),.78,16756052,[103.75+v,0,.367])}d%3===0&&i.pole(e(10.088,-3.19+m*3.257,-13.74+m*8.87),e(10.088,-2.39+m*3.257,-13.74+m*8.87),.026,7826006,6)}i.pole(e(10.088,-2.39,-13.74),e(10.088,.867,-4.87),.039,7563349),l(10.63,-.193,-3.94,1.97,.332,1.94,12037781,12),l(7.42,-.104,-4.079,4.61,.247,1.425,11578524,12);for(let d=0;d<11;d++)l(11.47,.62,-5+d*.203,.12,1.54,.18,11049852,11);for(let d=0;d<8;d++)l(9.84+d*.208,.68,-3,.176,1.52,.081,9270355,11);l(9.23,.53,-3.21,1.126,1.09,.597,12959922,12),l(9.2,1.103,-3.22,1.231,.087,.647,14276297);const u=hi(7281);for(let d=0;d<23;d++){const m=-7.82+d*.611+u()*.284;i.rock(e(m,-2.042+.19*u()-.062*m,-7.22+.252*u()-.22*m),.85+u()*.46,.41+u()*.387,.862,d*1.17,6841676)}for(let d=0;d<9;d++)i.rock(e(-10.9-d*1.11,-1.96,-5.76+.36*u()),1.56,.66,.86,d*11,6710606);for(const d of[5.57,6.81])l(d,.267,-2.56,.204,.384,.413,9997689,34),l(d,.452,-2.56,.224,.066,.473,3288618);for(let d=0;d<4;d++)l(6.19,.51,-2.746+d*.124,1.646,.071,.109,9658428,35);for(const d of[-1,1])i.pole(e(d*5.33,2.96,-3.49),e(d*5.33,.25,-3.49),.056,10328719,6),i.pole(e(d*5.33,.25,-3.49),e(d*5.33,.051,-3.78),.055,10328719,6);l(-5.83,-1.12,-6.59,1.38,1.1,.77,9869198,12),l(-5.83,-.517,-6.59,1.54,.15,.97,12369072,12);const p=[[25,104.18,-26],[9.05,110.03,-12.77],[-36,113.61,-5.21],[-80,115.22,-1.6]];p.forEach((d,m)=>{if(i.pole(we(d,0,-10.2,0),d,.162,9869198,8,.106),i.pole(we(d,0,-.15,-.59),we(d,0,-.15,.59),.061,6443833,5),m>0)for(const M of[-.18,-.41]){let v=we(p[m-1],0,M,.24);for(let _=1;_<=12;_++){const T=we(Ks(p[m-1],d,_/12),0,M-.69*Mt(_/12*Ot),.24);i.pole(v,T,.0085,4933699,3,.0085,0,!1),v=T}}});const x=[[-9,-8.24],[-2,-11.98],[8,-16.1],[8,-10.45],[-3,-6.64],[-9,-6.9]].map(([d,m])=>[d,101.18-.067*(d+3),m]);for(let d=1;d<x.length-1;d++)i.face(x[0],x[d],x[d+1],null,9011829,4);po(i,[1.02,100.922,-10.84],-.366,743819,!0),i.lamp(...e(-.97,1.56,-3.58),2.36,16757845,[103.72,0,0]),i.lamp(...e(-6.16,2.25,-1.53),1.63,16756321,[103.71,0,0]),l(-6.16,2.256,-1.53,.24,.368,.24,16761459,21),i.pole(e(-6.16,2.712,-1.53),e(-6.16,2.4,-1.53),.022,4666661)}function Hp(i,e,t,n,r){i.rock([e-.78*r,t+.59*r,n],.67*r,1.41*r,1.62*r,.12,9078909),i.rock([e+.72*r,t+.61*r,n],.75*r,1.36*r,1.52*r,3.51,7630434),i.rock([e,t+1.461*r,n],3.59*r,.86*r,2.38*r,4.7,9473149)}function Vp(i){function e(r,s){return 82.15-(s+200)*.008-(r-155)*.008}for(const[r,s,o]of[[146,-241,1.08],[146,-222,.82],[165,-222,1.17],[146,-269,1.04],[169,-210,.76],[139,-266,.67]])Hp(i,r,e(r,s),s,o);for(const[r,s,o]of[[150,-205,1.04],[143,-201,.9],[142,-198,.78],[146,-191,1.22],[149,-189,.94],[148,-185,1.02],[170,-216,.93],[156,-205,1.07]])i.rock([r,e(r,s)+1.35*o,s],1.02*o,2.99*o,.691*o,r*.7,8551788),i.box(r+.81,e(r,s)+.265,s+.3,.47,.448,.308,5851182);for(let r=0;r<3;r++)for(let s=0;s<6;s++){const o=161+s*3.14+r*.67,a=-246+s*.79+4.1*r,c=e(o,a),l=2.86+s%3*.22;if(!(r===2&&s>2||s===5&&r===0))if((s+r)%3===1){i.pole([o,c-.19,a],[o,c+l*1.81,a],.095,6375727,7,.07);for(let f=0;f<2;f++){const h=f?1.4:.82,u=c+l*1.81-.11-f*.28;i.box(o,u,a,.81,.126,.11,7361600,0,h),i.pole([o+.19*At(h),u,a+.19*Mt(h)],[o+.28*At(h),u+.207,a+.28*Mt(h)],.066,6374964,5),i.box(o+.32*At(h),u+.206,a+.32*Mt(h),.203,.089,.105,6308653,0,h)}}else{i.pole([o,c-.2,a],[o,c+l,a],.269,8999727,7,.22,11),i.box(o,c+l+.07,a,.561,.39,.44,s%2?6894373:3156776),i.box(o,c+l+.28,a,.68,.073,.54,3680542);for(const f of[-1,1])i.box(o+f*.107,c+l-.175,a+.212,.142,.116,.065,16769442),i.box(o+f*.097,c+l-.182,a+.245,.053,.068,.047,2431762);i.box(o,c+l-.321,a+.234,.086,.161,.12,8930344),i.box(o,c+l-.484,a+.2,.303,.093,.083,13075789)}}const t=[[121,-266],[137,-275],[144,-261],[129,-256]];for(let r=1;r<3;r++){const s=o=>[t[o][0],e(t[o][0],t[o][1])+.03,t[o][1]];i.face(s(0),s(r),s(r+1),null,12760223,5,17,12)}const n=xt(212,82.31,-271,.948);i.slab(...n(0,.346,0),22,9,9404265,0,.948);for(let r=0;r<16;r++){const s=(a,c)=>n(a,4.6+2.5*At(a/11.1*Ot*.5)+.46*c,c),o=r*1.373-11;i.face(s(o,-4.4),s(o+1.375,-4.4),s(o+1.375,5.3),s(o,5.3),16118235)}for(const r of[-1,1])for(const s of[-1,1])i.pole(n(r*9,0,s*3.71),n(r*9,5.25+1.82*s,s*3.71),.137,10659233);for(const r of[-1,1]){const s=r>0?5.3:-4.4;let o;for(let a=0;a<=20;a++){const c=a*1.1-11,l=n(c,4.55+2.5*At(c/11.1*Ot*.5)+.46*s,s);o&&i.pole(o,l,.106,11447984,6),o=l}i.pole(n(r*10.69,-.22,-3.77),n(r*10.69,2.77,-4.26),.14,11842734,6),i.pole(n(r*10.69,-.22,3.8),n(r*10.69,7.1,5),.14,11842734,6),i.pole(n(r*10.69,2.77,-4.26),n(r*10.69,7.1,5),.11,11842734,6),i.pole(n(r*10.69,.7,3.8),n(r*10.69,2.77,-4.26),.067,9343633,4)}for(let r=0;r<4;r++){let s=null;for(let o=0;o<22;o++){const a=.11+o*.054,c=35+r*.91,l=[212-At(a)*c,82.19+r*.091,-271+Mt(a)*c];s&&i.pole(s,l,.39,12760996,5,.39,0,!1),s=l}}for(const[r,s,o]of[[143,-300,-.04],[189,-300,.08],[213,-298,.099],[302,-263,-.07],[277,-262,.11],[104,-241,.62]])po(i,[r,r===104?83.49:r>240?79.89:83.7,s],o+Ot/2,r===213?4346467:r===277?5001294:14080721);for(let r=0;r<7;r++){const s=xt(145+7.22*r,82.69,-251,.08);i.box(...s(0,.51,.01),2.14,.118,.51,7820597,11,.08);for(const o of[-1,1])i.box(...s(o*.89,.28,0),.1,.645,.317,4997939)}}function Gs(i,e,t,n,r){const s=xt(...e,t),o=2.42,a=o-n*.192;for(const c of[-1,1])i.pole(s(c*n*.398,-1.24,0),s(c*n*.398,o+.04,0),.079,5850936,6);i.box(...s(0,(o+a)*.5,.12),n+.124,o-a+.13,.188,6768430,11,t),i.face(s(-n*.5,a,.218),s(n*.5,a,.218),s(n*.5,o,.218),s(-n*.5,o,.218),16773079,r)}function Wp(i,e){Gs(i,[248,87.49,-326.7],-.217,4.4,29),Gs(i,[199,83.49,-284],Ot,4.91,30),Gs(i,[289,78.14,-1154.07],-1.28,2.91,31);const t=xt(321.1,77.82,-1165.45);i.pole(t(0,-.5,0),t(0,.066,0),5.33,9660489,24,5.33,11);for(let c=0;c<24;c++){const l=c/24*2*Ot;if(c===10||c===11||c===12)continue;const f=(h,u)=>t(At(h)*5.19,u,Mt(h)*5.19);c%4===0&&i.pole(f(l,-12),f(l,-.27),.234,4735030,6),i.pole(f(l,.05),f(l,1.25),.081,6570279,5);for(const h of[.6,1.21])i.pole(f(l,h),f(l+Ot/12,h),.054,6438697,4)}i.pole(t(0,.08,0),t(0,.103,0),2.41,7112835,16,2.41);const n=xt(261,98.85,-400,.73);for(const c of[-2,2])i.pole(n(c,-.9,0),n(c,3,0),.138,6833454);i.box(...n(0,1.68,0),4.15,2.18,.095,6837053,11,.73),i.box(...n(0,1.69,.072),3.84,1.92,.082,14603704,0,.73),i.box(...n(0,3,.01),4.85,.165,.66,4734258,11,.73);for(let c=0;c<7;c++)i.box(...n(-1.51+.17*c,1.87,.123),.076,.96-.074*c,.04,6652517,0,.73);const r=e.roads.find(c=>c.kind==="trail");if(!r)throw Error("TRAIL_APPROACH_NOT_FOUND");const s=r.line;let o;for(let c=0;c<s.length-1;c++){const l=s[c],f=s[c+1];if(l[2]<-521)break;const[h,u]=Qs(l,f),p=we(l,-u*1.29,1.04,h*1.29);i.pole(we(p,0,-1.53,0),p,.083,7754295,6),o&&(i.pole(o,p,.053,10187345,5),i.pole(we(o,0,-.462,0),we(p,0,-.462,0),.037,7754295,4)),o=p}const a=xt(742,69.38,-1244,-.53);i.box(...a(13,0,0),33,.88,21,14080206,11,-.53),i.box(...a(-17,.08,0),2.65,.89,21,12963782,11,-.53),i.box(...a(-30,0,0),2.51,.86,22,13159619,11,-.53);for(const c of[-1,1]){i.box(...a(-17,.02,9.68*c),28.5,.83,2.12,14671055,11,-.53);for(let l=0;l<8;l++)i.box(...a(-29+3.18*l,.6,9.68*c),2.88,.38,1.22,l%3?12759917:6853751,0,-.53);for(let l=0;l<7;l++)i.box(...a(2+3.6*l,2.18,6.03*c),2.95,1.57,.14,4086119,8,-.53)}i.box(...a(13,1.93,0),26,3.4,12,14867907,2,-.53),i.box(...a(13,3.81,0),29,.55,13,11224897,1,-.53),i.box(...a(10,.94,25.34),2.37,.44,31.07,10322257,11,-.53);for(const c of[8.94,11.06])i.pole(a(c,1.93,9.83),a(c,1.93,40.94),.071,12895920,5);for(const[c,l,f,h]of[[439,-1618,23,.59],[464,-1614,11,.06],[482,-1610,22,-.034],[528,-1622,8,-.15]]){const u=xt(c,69.29,l,h);i.box(...u(0,0,0),2.82,.57,f,8484199,11,h),i.box(...u(-2.8,.07,f*.372),2.77,.78,6.43,13622236,0,h)}for(const[c,l,f]of[[687,-1172,.2],[711,-1154,.78],[400,-1618,-.57],[735,-1214,.65]]){const h=xt(c,69.23,l,f);i.box(...h(0,0,0),5.18,.81,1.92,14539466,0,f),i.box(...h(-.21,.5,0),2.21,.61,1.37,5011840,8,f),i.box(...h(-.31,.935,0),2.55,.17,1.72,15853268,0,f)}for(let c=0;c<23;c++){const l=410+c*13,f=-898+74*Mt(c*.15);i.pole([l,68.91,f],[l,69.52,f],.37,c%3?14527812:16379333,7,.21)}}function Xp(i,e,t){const n=new pn,r=new nn,s=new nn,o=new nn,a=new nn,c=new nn,l=new nn,f=new nn,h=new nn,u=new nn,p=new nn;Bp(r,s,h,u,p,i),kp(o,a),Gp(c),Vp(l),Wp(f,i);const g=[[p,"구읍의 건널목과 가로등",980,[-2250,112,-314]],[h,"안터교와 수변 데크",null,null],[u,"길 옆면",null,null],[r,"지용로와 마을길",null,null],[s,"가로등과 난간",1440,[-123,104,-462]],[o,"취락과 농가",null,null],[a,"마을의 세부",1450,[-154,91,-457]],[c,"수북수북",null,[0,104,0]],[l,"선사공원",null,[155,82,-205]],[f,"물비늘전망대",null,[321,78,-1165]]],x=[],d=new Set;for(const[v,_,T,A]of g){const b=v.mesh(e,_),E=v.squares(b,640),y={paved:v===r||v===u,side:v===u,reflect:v===h||v===o||v===f,cutoff:T,center:A&&new z(...A)};for(const S of E.length>1?[b,...E]:E)S.renderOrder=2,Object.assign(S.userData,y,{whole:S===b&&E.length>1?E:void 0}),n.add(S),E.length>1&&S!==b&&d.add(S);x.push(...v.lamps)}Rp(n,e);const m=(v,_)=>v.geometry.boundingSphere.center.distanceTo(_)-v.geometry.boundingSphere.radius;function M(v,_,T,A){let b=!0;for(const E of n.children){const{paved:y,side:S,reflect:P,cutoff:L,center:I,whole:F}=E.userData;let B=v==="mirror"?!!P:T||(!L||_.distanceTo(I)<L)&&(!S||_.y<690);v==="shadow"&&(y||L&&A>1200)&&(B=!1);let U=v==="mirror"||!T&&m(E,_)>900;F?(U=!T&&(v==="mirror"||F.every(k=>m(k,_)>900)),b=!U,B&&=U):d.has(E)&&(B&&=b),E.visible=B,E.material=U?t:e}}return{group:n,lamps:x,show:M,heritage:Fp(e,t,x)}}const wl={side:2,colorWrite:!1,depthWrite:!0,depthTest:!0},qp=()=>new Jt({...wl,vertexShader:`
  void main(){
    gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
  }
`,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"}),Yp=i=>new Jt({...wl,uniforms:{treesMap:i.u.treesMap,brushMap:i.u.brushMap,season:i.u.season},vertexShader:`
  attribute vec4 origin,plant;
  varying vec2 at;
  uniform vec4 season;
  void main(){
    vec3 root=origin.xyz*vec3(.125,.03125,.125);
    float radius=plant.x/30.,h=plant.y*.1,r=plant.w/255.;
    vec3 right=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);
    vec3 yAxis=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
    vec3 world=root+right*position.x*radius*2.03+vec3(0.,h*.45,0.);
    world+=mix(vec3(0.,1.,0.),yAxis,.36)*position.y*h;
    float typ=min(plant.z,2.);
    if(typ!=1.&&season.w>.51&&r>.34&&radius>1.65)typ=3.;
    if(plant.z>=4.)typ=plant.z;
    at=vec2(mod(typ,2.),floor(typ*.5))*.5+vec2(mix(uv.x,1.-uv.x,step(.55,r)),1.-uv.y)*.492+.004;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }
`,fragmentShader:`
  uniform sampler2D treesMap,brushMap;
  varying vec2 at;
  void main(){
    float alpha=at.y>=1.?texture2D(brushMap,vec2(at.x,at.y*.5)).r:texture2D(treesMap,vec2(at.x,.5+at.y*.5)).r;
    if(alpha<.45)discard;
    gl_FragColor=vec4(1.);
  }
`});class Zp{constructor(e,t,n,r){this.light=e,this.solid=t,this.leaves=n,this.size=r?1344:2048;const s=this.size,o=new so(s,s,1012);o.minFilter=1003,o.magFilter=1003,this.target=new Pn(s,s,{format:1028,depthTexture:o,stencilBuffer:!1,samples:0,generateMipmaps:!1}),e.u.sunDepth.value=o}view=new co(-1,1,1,-1,.1,7900);target;half=0;center=new z;last=new z;size;focus=new z;bare=!1;valid=!1;stale(e,t){const n=this.light.u,r=t?Math.max(t.right,t.top)*1.43:e.pose.range*1.01,s=St(r+8,26,2180),o=this.focus;t?o.set(t.position.x,104,t.position.z):o.set(...e.pose.target);const a=n.season.value.w>.51;return this.valid&&a===this.bare&&this.last.distanceToSquared(n.sun.value)<6e-5&&Math.abs(this.half-s)<s*.095&&this.center.distanceTo(o)<s*.135?!1:(this.bare=a,this.half=s,this.center.copy(o),this.last.copy(n.sun.value),!0)}aim(){const e=this.light.u,t=this.view,{half:n,center:r}=this,s=Math.min(3650,n*1.35+390/Math.max(.1,e.sun.value.y));return t.far=s+n*1.4+390,t.position.copy(e.sun.value).multiplyScalar(s).add(r),t.up.set(0,1,0),t.lookAt(r),t.left=-n,t.right=n,t.top=n,t.bottom=-n,t.updateProjectionMatrix(),t.updateMatrixWorld(),e.sunClip.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),e.shadowSize.value.set(1/this.size,n*2/this.size+t.far/65536,t.far),t}prime(e,t,n){e.setRenderTarget(this.target),e.render(t,n),e.setRenderTarget(null)}clear(e){e.setRenderTarget(this.target),e.clear(),e.setRenderTarget(null),this.valid=!1}render(e,t){const n=this.light.u,r=this.view,s=this.half,o=[],a=[],c=s>=1150||n.mood.value.y>=.5;t.traverse(l=>{if(!(l instanceof _t))return;const{terrain:f,shadeless:h,foliage:u}=l.userData;if(h||f&&!c||l.renderOrder>4){a.push([l,l.visible]),l.visible=!1;return}o.push([l,l.material]),l.material=u?this.leaves:this.solid});try{e.setRenderTarget(this.target),e.render(t,r),this.valid=!0}finally{e.setRenderTarget(null);for(const[l,f]of o)l.material=f;for(const[l,f]of a)l.visible=f}}}const{sin:Nt,cos:zt,PI:ni,atan2:mo,hypot:Fr}=Math,Yt=ni/180,go=[{short:"전체 전경",name:"수북수북과 대청호, 구읍 전체 전경",icon:"mountain",target:[-885,115,-310],yaw:17,tilt:37,range:2950,lens:44},{short:"수북수북",name:"수북수북과 진입로",icon:"home",target:[.45,103.45,-3],yaw:171,tilt:18.8,range:27,lens:45},{short:"수북리 마을",name:"수북리 마을과 경로당",icon:"houses",target:[-148,94,-467],yaw:27,tilt:32,range:226,lens:46},{short:"선사공원",name:"옥천 선사공원",icon:"dolmen",target:[158,82.8,-213],yaw:-16,tilt:44,range:158,lens:47},{short:"대청호",name:"대청호와 향수호수길",icon:"waves",target:[411,83,-646],yaw:16,tilt:11,range:533,lens:53},{short:"읍내 방면",name:"옥천읍 방면 지용로",icon:"road",target:[-918,118,-302],yaw:78,tilt:22.6,range:747,lens:46},{short:"구읍 한옥거리",name:"구읍 한옥거리",icon:"hanok",target:[-2240,117,-302],yaw:3,tilt:48,range:715,lens:46}],Zr=[[],[{name:"진입로와 공터",coords:[1,102.4,-9,143,26,62,48],mobile:[1,102,-10,155,31,82,64]},{name:"앞산과 골짜기",coords:[-103,105,-308,-7,12,362,50],mobile:[-94,105,-284,-5,16,421,63]},{name:"사진 구도",coords:[.333,107.56,-2.8,179.07,11.09,55.72,26.06],mobile:[1.63,106.05,-2.8,179.07,11.09,55.72,48]}],[{name:"북쪽 마을회관",coords:[-154,93,-457,78,16,35,47]},{name:"남쪽 마을회관",coords:[-90,91.5,-279,-82,24,24,44]}],[{name:"고인돌과 선돌",coords:[157,83.6,-222,25,17,51,50]},{name:"장승과 솟대",coords:[169,84,-239,-17,8,15,50]}],[{name:"향수호수길 초입",coords:[240,91,-331,-31,21,118,48],mobile:[242,91,-332,-18,31,141,63]},{name:"물비늘전망대",coords:[323,79,-1164,41,11,90,52],mobile:[320,79,-1165,48,12.5,102,62]}],[{name:"지용로 따라",coords:[-1170,132,-308,104,27,513,51]},{name:"마성산 능선",coords:[-734,197,-564,22,26,1390,54],mobile:[-899,231,-1164,3,38,1694,64]}],[{name:"정지용 생가",coords:[-2479,110,-124,-43,36,62,46],mobile:[-2479,110,-123,-42,43,80,64]},{name:"옥천전통문화체험관",coords:[-2177,114,-269,-137,33,149,46],mobile:[-2173,114,-269,-81,47,258,65]},{name:"육영수 생가",coords:[-1961,121,-460,33,39,107,46],mobile:[-1961,122,-466,25,51,147,64]}]],jp=(i,e,t)=>{const n=Zr[i][e-1],[r,s,o,a,c,l,f]=t&&n.mobile?n.mobile:n.coords,h=t&&!n.mobile;return{target:[r,s,o],yaw:a*Yt,tilt:c*Yt,range:h?l*1.36:l,lens:h?62:f}},Na=(i,e)=>{const t=go[i],n=[...t.target];let{range:r,tilt:s,lens:o,yaw:a}=t;if(e&&(o=[64,62,60,63,63,60,63][i],r*=[1.21,1.37,1.3,1.22,1.06,1.13,1.29][i],i===1&&(a=174,s=30,n[2]=-4.15),i===2&&(a=21),i===3&&(a=-9),i===4&&(s=16.5,a=6.5,n[0]=394),i===5&&(s=30)),i===6){const c=innerWidth/innerHeight;c<1.15?(n[0]=-2250,n[2]=-288,s=56,a=-59,r=995,o=63):r=Math.max(715,965/c)}if(i===0){const c=innerWidth/innerHeight;c<.91?(n[0]=-640,n[2]=-470,a=99,s=53,o=64,r=Math.max(3520,1540/c)):(r=St(4610/c,2470,4680),c<1.3&&(s=45,o=46),c>1.94&&(a=7,s=33,n[2]=-364))}return{target:n,range:r,yaw:a*Yt,tilt:s*Yt,lens:o}};function Kp(i,e,t){const{yaw:n,tilt:r,range:s,target:o}=i,a=o[0]+Nt(n)*zt(r)*s,c=o[1]+Nt(r)*s,l=o[2]+zt(n)*zt(r)*s,f=(d,m,M)=>mo(c-m,(a-d)*Nt(n)+(l-M)*zt(n)),h=Math.min(f(-5.45,108.94,.25),f(5.58,108.94,-.14)),u=Math.max(f(3.42,100.74,-12.38),f(-1.3,101,-10.6),f(10.25,100.34,-14.21));let p=0,g=0;for(;i.lens<86;i.lens+=.5){const d=2*Math.tan(i.lens*Yt*.5);if(p=u-Math.atan((t-.5)*d),g=h-Math.atan((e-.5)*d),p<=g)break}const x=St(r,p,g);x!==r&&(i.tilt=x,i.target=[a-Nt(n)*zt(x)*s,c-Nt(x)*s,l-zt(n)*zt(x)*s])}const Jn=i=>({...i,target:[...i.target]}),Tl=(i,e)=>mo(Nt(e-i),zt(e-i)),Oa=(i,e,t)=>({target:i.target.map((n,r)=>Gn(n,e.target[r],t)),yaw:i.yaw+Tl(i.yaw,e.yaw)*t,tilt:Gn(i.tilt,e.tilt,t),range:Gn(i.range,e.range,t),lens:Gn(i.lens,e.lens,t)});class $p{constructor(e,t){this.surface=e,this.s=t,this.pose=Na(0,innerWidth/innerHeight<.79),this.goal=Jn(this.pose),this.resize();const n=r=>e.addEventListener(r,s=>{const o=this.touches.delete(s.pointerId);this.touches.size||(e.classList.remove("drag"),r==="pointerup"&&o&&this.touchTravel<5&&this.onTap())});n("pointerup"),n("pointercancel"),n("lostpointercapture"),e.addEventListener("contextmenu",r=>r.preventDefault()),e.addEventListener("pointerdown",r=>{r.button>2||(this.touches.size||(this.touchTravel=0,this.dragMode=r.shiftKey||r.button>0?1:0),e.setPointerCapture(r.pointerId),this.touches.set(r.pointerId,{x:r.clientX,y:r.clientY}),e.classList.add("drag"))}),e.addEventListener("pointermove",r=>{const s=this.touches.get(r.pointerId);if(!s)return;const o=r.clientX-s.x,a=r.clientY-s.y;if(this.touchTravel+=Fr(o,a),!(this.touchTravel<2)){if(this.interrupt(),this.touches.size>=2){const c=[...this.touches.values()].find(h=>h!==s),l=Fr(c.x-r.clientX,c.y-r.clientY),f=Fr(c.x-s.x,c.y-s.y);f>2&&l>2&&this.zoom(f/l),this.pan(o*.5,a*.5)}else this.dragMode?this.pan(o,a):(this.goal.yaw-=o*ni/Math.max(400,innerWidth)*1.32,this.goal.tilt=St(this.goal.tilt+a*ni/Math.max(490,innerHeight)*.68,4*Yt,87.8*Yt));s.x=r.clientX,s.y=r.clientY}}),e.addEventListener("wheel",r=>{r.preventDefault();const s=r.deltaMode===1?17:1;if(r.shiftKey){this.interrupt(),this.pan(-r.deltaX*s,-r.deltaY*s);return}this.zoom(Math.exp(St(r.deltaY*s*(r.ctrlKey?.008:.00135),-.64,.64)))},{passive:!1})}camera=new kt(47,1,.5,14200);pose;goal;current=0;slot=0;flight;touches=new Map;touchTravel=0;dragMode=0;moved=!0;get changed(){return this.moved}set changed(e){this.moved=e,e&&this.onChange()}onChange=()=>{};free=!1;routeLine;get routeFocus(){return!!this.routeLine}onMove=()=>{};onView=()=>{};framing=()=>{};onTap=()=>{};resize(){const e=this.surface.clientWidth||innerWidth,t=this.surface.clientHeight||innerHeight;this.camera.aspect=e/t,this.changed=!0,this.routeLine&&!this.free&&!document.getElementById("hud")?.hidden?this.route(this.routeLine,!0):this.apply()}interrupt(){this.flight&&(this.flight=void 0,this.goal=Jn(this.pose)),this.free=!0,this.onMove(),this.changed=!0}pan(e,t){const{yaw:n,tilt:r,target:s,range:o,lens:a}=this.goal,c=2*o*Math.tan(a*Yt*.5)/this.surface.clientHeight,l=e*c,f=t*c/Math.max(.35,Nt(r));s[0]=St(s[0]-zt(n)*l-Nt(n)*f,tt.bounds[0],tt.bounds[2]),s[2]=St(s[2]+Nt(n)*l-zt(n)*f,tt.bounds[1],tt.bounds[3]);const h=Math.max(this.s.ground(s[0],s[2]),69);s[1]=Gn(s[1],h+.9,St((Math.abs(l)+Math.abs(f))/25,.08,.7))}zoom(e){this.interrupt(),this.goal.range=St(this.goal.range*e,4.3,5600)}north(){this.interrupt(),this.goal.yaw=0}go(e,t=!1,n=0){if(!Number.isInteger(e)||!go[e]||n&&!Zr[e][n-1])return;this.current=e,this.slot=n,this.free=!1,this.routeLine=void 0;const r=(this.surface.clientWidth||innerWidth)/(this.surface.clientHeight||innerHeight)<.79,s=n?jp(e,n,r):Na(e,r);if(this.onView(),(e===3||e===4||e===6&&n)&&innerWidth<=720&&innerHeight>540&&!document.getElementById("hud")?.hidden){const o=s.range*.126;s.target[0]+=Math.sin(s.yaw)*Math.sin(s.tilt)*o,s.target[1]-=Math.cos(s.tilt)*o,s.target[2]+=Math.cos(s.yaw)*Math.sin(s.tilt)*o}if(e===1&&(n===0||n===3)){const o=this.framing();o&&Kp(s,...o)}this.fly(s,t)}route(e,t=!1){this.routeLine=e,this.free=!1;const[n,,r]=e[0],[s,,o]=e.at(-1),a=document.getElementById("journey"),c=document.getElementById("weather-box").getBoundingClientRect(),l=document.getElementById("dock").getBoundingClientRect(),f=innerWidth,h=innerHeight,u=h<=540&&f>h,p=!u&&f/h<1.13,g=c.bottom+(p?30:Math.min(64,h*.065)),x=p?a.hidden?l.top-105:a.offsetTop-48:l.top-Math.min(42,h*.04),d=u&&!a.hidden?a.getBoundingClientRect().right+10:p?f*.08:f*.126,m=f-(u?74:p?f*.14:f*.11),M=mo(r-o,s-n)+(p?ni*.5:0)-(s<n?ni:0),v=Math.max(120,m-d),_=Math.max(105,x-g),T=(p?55:51)*Yt,A=p?_:v,b=St(2*Math.atan(.46*h/A)/Yt,p?60:43,100),E=zt(M),y=Nt(M),S=Nt(T),P=zt(T),L=e.map(([K,se,Me])=>{const pe=K-n,Ne=Me-r,$e=pe*y+Ne*E,D=se-105,Ke=pe*E-Ne*y,Ue=$e*S-D*P;return[Ke,Ue,$e*P+D*S]}),I=h/(2*Math.tan(b*.5*Yt)),F=(d-f/2)/I,B=(m-f/2)/I,U=(g-h/2)/I,k=(x-h/2)/I;let N=-1/0,q=1/0,$=-1/0,oe=1/0,fe=0;for(const[K,se,Me]of L)N=Math.max(N,K+B*Me),q=Math.min(q,K+F*Me),$=Math.max($,se+k*Me),oe=Math.min(oe,se+U*Me),fe=Math.max(fe,Me);const Ce=Math.max(370,fe+155,(N-q)/(B-F),($-oe)/(k-U)),me=(N+q-(F+B)*Ce)/2,de=($+oe-(U+k)*Ce)/2,W=[n+me*E+de*y*S,105-de*P,r-me*y+de*E*S];this.fly({target:W,range:Ce,tilt:T,yaw:M,lens:b},t)}fly(e,t=!1){const n=Jn(this.pose);this.goal=Jn(e);const r=Fr(e.target[0]-n.target[0],e.target[2]-n.target[2]);t||matchMedia("(prefers-reduced-motion: reduce)").matches?(this.pose=Jn(e),this.flight=void 0,this.apply()):this.flight={start:n,end:e,t:0,duration:St(.88+r*46e-5,1.05,1.82),rise:St(r*.31-Math.min(n.range,e.range)*.11,0,360)},this.changed=!0}update(e){const t=this.flight;if(t){t.t=Math.min(1,t.t+e/t.duration);const n=t.t*t.t*t.t*(10+t.t*(-15+6*t.t));this.pose=Oa(t.start,t.end,n),this.pose.range+=t.rise*Nt(ni*n),this.pose.tilt+=.158*Nt(ni*n),t.t===1&&(this.flight=void 0,this.pose=Jn(t.end)),this.changed=!0}else if(this.free){const n=this.pose,r=this.goal,s=Math.abs(n.range-r.range)+Math.abs(n.tilt-r.tilt)+Math.abs(Tl(n.yaw,r.yaw))+Math.abs(n.target[0]-r.target[0])+Math.abs(n.target[2]-r.target[2])+Math.abs(n.target[1]-r.target[1]);s>0&&(this.pose=s<12e-5?Jn(this.goal):Oa(n,r,1-Math.exp(-e*16.8)),this.changed=!0)}this.changed&&this.apply()}apply(){const{range:e,target:[t,n,r],yaw:s,tilt:o,lens:a}=this.pose,c=zt(o)*e,l=t+Nt(s)*c,f=r+zt(s)*c;let h=n+Nt(o)*e;l>tt.texture[0]+8&&l<tt.texture[0]+tt.texture[2]-8&&f>tt.texture[1]+8&&f<tt.texture[1]+tt.texture[3]-8&&(h=Math.max(h,70.4,this.s.ground(l,f)+1.86));const u=this.camera;u.position.set(l,h,f),u.up.set(0,1,0),u.lookAt(t,n,r),u.near=St(e*.00155,.14,3.5),u.far=15500,u.fov=a,u.updateProjectionMatrix(),u.updateMatrixWorld(!0)}get settled(){const e=this.pose,t=this.goal;return!this.flight&&e.range===t.range&&e.tilt===t.tilt&&e.yaw===t.yaw&&e.target.every((n,r)=>n===t.target[r])}}const bl=["park","poet","craft","estate"],Al=(i,e)=>{if(i===3||i===4)return"park";if(i===6&&e>0)return bl[e]};function eo(i){const e=tt.trips[i];return"차로 약 "+e.minutes+"분 · 약 "+(e.metres/1e3).toFixed(1)+"km"}const Rl=(i,e)=>Math.hypot(e[0]-i[0],e[2]-i[2]);function Jp(i,e){const t=[];let n=0;for(const[o,a,c]of tt.trips[e].edges){const l=i.roads[o];if(!l||!["lane","minor","main"].includes(l.kind))throw Error("DRIVE_ROAD_"+e);const f=a<=c?1:-1;for(let h=a;h!==c+f;h+=f){const u=l.line[h],p=t.at(-1);if(!u)throw Error("DRIVE_RANGE_"+e);if(p){const g=Rl(p,u);if(g>7)throw Error("DRIVE_DISCONNECTED_"+e);if(!g)continue;n+=g}t.push(u)}}const[r,,s]=sr.stay;if(!t.length||Math.hypot(t[0][0]-r,t[0][2]-s)>18)throw Error("DRIVE_ORIGIN_"+e);if(Math.abs(n-tt.trips[e].metres)>.55)throw Error("DRIVE_DISTANCE_"+e);return t}function Qp(i,e){const t=[],n=[],r=[],s=[],o=[];let a=0;for(const[l,f]of i.entries()){const h=i[l-1],u=i[l+1];h&&(a+=Rl(h,f));for(const g of[-1,1])t.push(...f),r.push(...h||f),n.push(...u||f),s.push(g,a);const p=l*2;l>e&&o.push(p-2,p-1,p,p,p-1,p+1)}const c=new Lt;for(const[l,f]of[["position",t],["prior",r],["following",n],["across",s]])c.setAttribute(l,new Kt(f,l==="across"?2:3));return c.setIndex(o),c.computeBoundingSphere(),c}function e2(i){const e=matchMedia("(prefers-reduced-motion: reduce)"),t=new ot(e.matches?0:1);return e.addEventListener("change",()=>{t.value=e.matches?0:1}),new Jt({uniforms:{seconds:i.u.seconds,dpr:i.u.dpr,resolution:i.u.resolution,motion:t,mood:i.u.mood},transparent:!0,depthWrite:!1,depthTest:!1,side:2,forceSinglePass:!0,vertexShader:`
      attribute vec3 prior,following;
      attribute vec2 across;
      uniform vec2 resolution;
      uniform float dpr;
      varying vec2 sampleAt;
      varying float strength;
      vec4 project(vec3 p){return projectionMatrix*viewMatrix*vec4(p+vec3(0.,.37,0.),1.);}
      vec2 onScreen(vec4 p){return p.xy/max(p.w,.01)*resolution;}
      void main(){
        vec4 p=project(position);
        vec2 delta=onScreen(project(following))-onScreen(project(prior));
        vec2 n=vec2(-delta.y,delta.x)/max(.0001,length(delta));
        float far=smoothstep(125.,1630.,p.w);
        float width=(5.5-1.28*far)*dpr;
        p.xy+=2.*width*across.x*n*p.w/resolution;
        strength=smoothstep(32.,124.,p.w);
        sampleAt=across;
        gl_Position=p;
      }`,fragmentShader:`
      uniform float seconds,motion;
      uniform vec3 mood;
      varying vec2 sampleAt;
      varying float strength;
      void main(){
        float x=abs(sampleAt.x);
        float phase=fract((sampleAt.y-43.*seconds*motion)/212.);
        float runner=smoothstep(.69,.96,phase)*(1.-smoothstep(.96,1.,phase));
        float core=1.-smoothstep(.34,.57,x);
        vec3 warm=mix(vec3(.98,.676,.241),vec3(1.,.77,.395),1.-mood.x);
        warm=mix(warm,vec3(1.,.956,.786),.16+.84*runner);
        vec3 c=mix(vec3(.176,.132,.065),warm,core);
        float a=(1.-smoothstep(.61,1.,x))*(.56+.44*core);
        gl_FragColor=vec4(c,strength*a);
      }`})}class t2{group=new pn;traces=new Map;paths=new Map;selected;active=!1;onChange=()=>{};constructor(e,t){const n=new Set;for(const r of bl){const s=Jp(e,r),o=this.traces.get("park")?.[0];if(o&&s[0]!==o)throw Error("DRIVE_START_MISMATCH_"+r);this.traces.set(r,s);const a=h=>{const u=new _t(Qp(s,h),t);return u.name="수북수북 출발 · "+r,u.renderOrder=12,u.frustumCulled=!1,this.group.add(u),u},c=s.findIndex(h=>!n.has(h)),l=a(0),f=c>1?a(c-1):l;this.paths.set(r,{full:l,branch:f}),s.forEach(h=>n.add(h))}}show(e,t,n){this.selected=Al(e,t);const r=e===0||e===6&&!t;if(this.active=n&&(!!this.selected||r),this.group.visible=this.active,this.onChange(),!!this.active)for(const[s,{full:o,branch:a}]of this.paths)o.visible=a.visible=!1,e===6&&!t?s==="poet"?o.visible=!0:s!=="park"&&(a.visible=!0):r?a.visible=!0:this.selected===s&&(o.visible=!0)}inset(e){const t=this.traces.get(e),n=t.map(d=>d[0]),r=t.map(d=>d[2]),s=Math.min(...n),o=Math.min(...r),a=Math.max(...n)-s,c=Math.max(...r)-o,l=Math.min(126/a,39/c),f=t.map(([d,,m])=>[(74+(d-s-a/2)*l).toFixed(2),(29+(m-o-c/2)*l).toFixed(2)]),h="M"+f.map(d=>d.join(",")).join("L"),[u,p]=f[0],[g,x]=f.at(-1);return'<svg class="drive-map" viewBox="0 0 148 58" fill="none" aria-hidden="true"><path d="'+h+'" stroke="#84623a" stroke-width="5" opacity=".56"/><path d="'+h+'" stroke="#ffd289" stroke-width="2.4"/><path class="moving" d="'+h+'" stroke="#fff9db" stroke-width="2.6" stroke-dasharray="8 34"/><circle cx="'+g+'" cy="'+x+'" r="4.2" fill="#27433e" stroke="#f7f4de" stroke-width="2"/><g transform="translate('+u+" "+p+')"><circle r="8" fill="#ffe8b5"/><path d="m-5 0 5-4 5 4M-3 0v4h6V0" stroke-width="1.45" stroke="#18392e" stroke-linecap="round" stroke-linejoin="round"/></g></svg>'}}const n2={hanok:"M2 9q6 1 10,-5 4 6 10 5M3 9l2.6 2h12.8L21 9M6 11v8m12-8v8M4 19h16M2 21h20M10 19v-5h4v5M9 5h6",calendar:"M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM8 3v4m8-4v4M3 10h18m-13 5 2.7 2.6L16 13",external:"M6 18 18 6M7 6h11v11",mountain:"M2 18.5 9 6.5l5.6 8.7M12.4 11.8l3.4-5.1L22 18.5H2M7 10l2.1 1.6 1.8-1.7M3 21h18",home:"m2 11 10,-8 10 8M5 9v11h14V9m-9 11v-7h4v7m2-14V4h2v3",houses:"M2 11 8 6l6 5M4 10v10h8V10M7 20v-5h2v5M11 6l4.5-3L22 8M15 10h2v2m-2 3h2v2m-2 3h5V7",dolmen:"M2.3 10.5 4.5 6l9.7-1.2 5.9 1.1 1.6 4.1-6.7 1.1-8-.6zM6 11l-1.7 8h4.4l.9-7.4m4.6-.6 1.2 7.9h4.2l-1.8-8M2 20.3h20",waves:"M2 9c3.3 0 3.3-3 6.6-3s3.5 3 6.8 3S19 6 22 6M2 14.5c3.3 0 3.3-3 6.6-3s3.5 3 6.8 3 3.6-3 6.6-3M2 20c3.3 0 3.3-3 6.6-3s3.5 3 6.8 3 3.6-3 6.6-3",road:"M3 20 9.4 4h5.2L21 20m-9-2v3m0-8v1.6m0-6.1v1M4 5h1.5m13 0H20",drop:"m6.5 9.5 5.5 5.6 5.5-5.6",check:"m4.1 12.3 5 5 10.2-11",leaf:"M20 3C17 6 10 2 5 8c-4.6 5.3.2 11.7 6.5 10.7C19 17.6 20 11 20 3ZM4 21l4.4-6.1 6.9-5.2",bloom:"M10 8C5-1 19,-1 14 8c9-5 12 6 3.4 5.4 7.4 7.1-4.6 12.7-5.4 3.2-1.4 9.5-12.7 2.8-5.4-3.2C-1.7 14.5 1.1 3 10 8Zm3.6 3.5a1.6 1.6 0 1 1-3.2 0 1.6 1.6 0 0 1 3.2 0Z",maple:"m12 2 2.4 6.3 4.1-2.6-.9 5.1 4.3.8-6.2 5.2.8 2.7-4.5-1.9-4.5 1.9.8-2.7-6.2-5.2 4.3-.8-.9-5.1 4.1 2.6L12 2Zm0 20v-8",flake:"M12 2v20M3.34 7l17.32 10M3.34 17 20.66 7M9 4l3 3 3-3m0 16-3-3-3 3M4 10l3.8-.4-.3-4m12.5 8.4-3.8.4.3 4M4 14l3.8.4-.3 4M20 10l-3.8-.4.3-4",sun:"M16.9 12a4.9 4.9 0 1 1-9.8 0 4.9 4.9 0 0 1 9.8 0M12 1.6v2.7M12 19.7v2.7M1.6 12h2.7m15.4 0h2.7M4.65 4.65l1.91 1.91m10.88 10.88 1.91 1.91m0-14.7-1.91 1.91M6.56 17.44l-1.91 1.91",dusk:"M2 15.7h20M5.3 20h13.4M6.5 15.4a5.5 5.5 0 0 1 11 0M12 3v3.1m-8.5.8 2.1 2.2m14.9-2.2-2.1 2.2",moon:"M20.8 14.4A9.25 9.25 0 0 1 9.6 3.2 9 9 0 1 0 20.8 14.4ZM18 2.8v5.7M15.2 5.7h5.6",clear:"M6.7 12c-.3-4.5 3-7.1 6.1-6.7 3.8.1 5.7 3.3 5.7 6.4 4.9-.2 5.5 7.5-.4 7.5H6.2c-5.7 0-5.5-7.5.5-7.2ZM6 12h3.4",wind:"M3 8.2h10a3 3 0 1 0-2.96-3.4M2.1 12H19a2.48 2.48 0 1 0-2.5-2.7M5 16h10a2.8 2.8 0 1 1-2.8 3.2",mist:"M3 9h11m4 0h3M6 5h12m-16 8h5m4 0h11M4 17h16M8 21h8",rain:"M6 14.4a4.2 4.2 0 0 1 .1-8.2 6.2 6.2 0 0 1 12 1.9 3.3 3.3 0 1 1 .4 6.6M8.5 13 6 20m7-5-2.5 7m7-9L15 20",plus:"M12 5v14M5 12h14",minus:"M5 12h14",close:"m5 5 14 14M19 5 5 19",info:"M21.2 12a9.2 9.2 0 1 1-18.4 0 9.2 9.2 0 0 1 18.4 0M12 11v5.6M12 7.1v.55",pin:"M19.7 9.9C19.7 15 12 22 12 22S4.3 15 4.3 9.9a7.7 7.7 0 1 1 15.4 0ZM14.55 10a2.55 2.55 0 1 1-5.1 0 2.55 2.55 0 1 1 5.1 0Z",eye:"M2 12Q6 5 12 5t10 7q-4 7-10 7T2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M3 3l18 18",full:"M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",exit:"M3 9h6V3m6 0v6h6m0 6h-6v6m-6 0v-6H3",travel:"M5 12h14m-6-6 6 6-6 6"};function $t(i,e=20){return'<svg viewBox="0 0 24 24" width="'+e+'" height="'+e+'" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+n2[i]+'"/></svg>'}const vo=`<svg class="crest" viewBox="0 0 48 48" width="45" height="45" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">
  <circle cx="24" cy="24" r="22.6" fill="#173f36" stroke="#ebce91" stroke-width="1.3"/>
  <path d="M9 24.8 19.3 15l4.4 4.3L29 14l10 10.2M13 22v9.3h22V22M21 22l8-8m-11 14.4V24h4v4.4m4 3v-7h5v7M11 31.3h26M15 34.5c5-2.2 12 3 18 0" stroke="#ffe5ac"/>
  <circle cx="23" cy="11" r="2.1" stroke="none" fill="#ffe5ac"/>
</svg>`,i2=`<svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
  <g stroke="currentColor" stroke-width="1.25" opacity=".69">
    `+Array.from({length:24},(i,e)=>'<path d="M32 5v'+(e%6===0?5:2.1)+'" transform="rotate('+15*e+' 32 32)"/>').join("")+`
  </g>
  <g id="needle">
    <text x="32" y="17.7" font-size="11" font-family="Arial,sans-serif" font-weight="700" fill="currentColor" text-anchor="middle">N</text>
    <path d="m32 20,-6 16 6-3 6 3Z" fill="#ff9070"/>
    <path d="m32 48 6-12-6-3-6 3Z" fill="#fcf9ef"/>
  </g>
</svg>`,r2=[{key:"stay",title:"수북수북",view:1,offset:5.1,side:-1,overview:!0,priority:!0},{key:"park",title:"옥천 선사공원",view:3,offset:1.9,side:1,overview:!0,drive:"park"},{key:"parking",title:"선사공원 주차장",view:3,at:[285,79.76,-284],offset:1.2,side:-1},{key:"waterdeck",title:"물비늘전망대",view:4,slot:2,offset:1.5,side:1,overview:!0,drive:"park"},{key:"poet",title:"정지용 생가",view:6,slot:1,offset:3,side:-1,overview:!0,drive:"poet"},{key:"estate",title:"육영수 생가",view:6,slot:3,offset:4,side:1,overview:!0,drive:"estate"},{key:"craft",title:"옥천전통문화체험관",view:6,slot:2,offset:5,side:-1,overview:!0,drive:"craft"},{key:"summit",title:"마성산",view:5,slot:2,offset:4,side:1,overview:!0},{key:"water",title:"대청호",view:4,at:[540,69,-865],offset:1,side:1,overview:!0},{key:"village",title:"북쪽 마을회관",view:2,offset:5.8,side:-1},{key:"town",title:"옥천읍 방면",view:5,offset:1.9,side:-1},{key:"entry",title:"향수호수길",view:4,slot:1,offset:1,side:1},{key:"bridge",title:"안터교",view:4,offset:1,side:1},{key:"bay",title:"진입로",view:1,slot:1,at:[-3,101.24,-11],offset:.21,side:1},{key:"hallSouth",title:"남쪽 마을회관",view:2,slot:2,offset:5.3,side:1},{key:"dolmens",title:"고인돌",view:3,slot:1,at:[146,82.6,-221],offset:1.5,side:-1},{key:"stones",title:"선돌",view:3,slot:1,at:[145,82.4,-191],offset:3.3,side:-1},{key:"poles",title:"장승과 솟대",view:3,slot:2,at:[171,82.5,-238],offset:3.1,side:1},{key:"lake",title:"날망마당 방면",view:4,slot:1,offset:3,side:-1},{key:"ji",title:"지용로",view:5,slot:1,at:[-1345,137,-251],offset:1,side:-1}],s2=(i,e)=>Math.abs(e.x-i.x)<i.hw+e.hw+6&&Math.abs(e.y-i.y)<i.hh+e.hh+6,Qn=new z;class o2{constructor(e,t){this.parent=e,this.rig=t,this.pins=r2.map(n=>this.add(n)),this.resize()}pins;fixed=[];add(e){const t=document.createElement("div");t.className="geo"+(e.priority?" stay":e.drive?" destination":""),t.dataset.pin=e.key;const n=e.key==="waterdeck"?"<strong>주차장까지</strong>":"",r=e.drive?"<small>"+eo(e.drive)+"</small>":"";t.innerHTML='<span class="leader"></span><span class="dot"></span><button type="button" class="label">'+(e.priority?vo:"")+"<span>"+e.title+n+"</span>"+r+"</button>";const s=t.querySelector("button");s.setAttribute("aria-label",e.title+(e.drive?" · 수북수북에서 "+(e.key==="waterdeck"?"선사공원 주차장까지 ":"")+eo(e.drive):""));const o=t.querySelector(".leader");this.parent.append(t);const a=e.at||sr[e.key];if(!a)throw Error("MARK_COORDINATE_MISSING_"+e.key);const c=new z(a[0],a[1]+e.offset,a[2]);return s.onclick=l=>this.rig.go(e.view,l.detail===0,e.key==="village"&&this.rig.current===2?1:e.slot||0),{m:e,node:t,anchor:c,button:s,lead:o,w:96,h:32}}resize(){const e=innerWidth<=720;for(const t of this.pins)t.w=t.button.offsetWidth||92,t.h=t.button.offsetHeight||32;this.fixed=[];for(const t of["identity","tools","weather-box","booking","help","journey","compass","zoom","scale","presets","options","route"]){const n=document.getElementById(t);if(!n||n.hidden)continue;const r=n.getBoundingClientRect();r.width&&this.fixed.push({x:r.left+r.width/2,y:r.top+r.height/2,hw:r.width/2+(e?1:5),hh:r.height/2+4})}}draw(){const{rig:e}=this,t=innerWidth,n=innerHeight,r=t<=720,s=!!e.flight;if(this.parent.classList.toggle("flying",s),s)return;const o=e.pose.range>1090,a=r||n<540,c=[],l=this.pins.filter(({m:h,node:u,anchor:p})=>{const g=e.current,x=e.routeFocus?h.key==="stay"||(g===6?h.view===6&&(!e.slot||h.slot===e.slot):h.key==="parking"):g===6&&e.slot===0?h.view===6:o?h.overview&&(h.drive||h.priority||!a):h.view===g&&(h.key==="stay"?e.pose.range>105:h.key==="parking"||h.view===6?!1:h.key==="park"?e.pose.range>252:h.key==="lake"?e.slot===1:h.key==="water"?e.slot===0&&e.pose.range>670:h.key==="town"?e.slot!==2:h.key==="summit"?e.slot===2:h.key==="bay"?e.slot!==2:h.key==="village"||h.key==="hallSouth"?!0:h.key==="bridge"||h.key==="entry"?e.slot!==2:h.key==="waterdeck"?e.slot!==1:!0);if(u.style.visibility="hidden",!x||(Qn.copy(p).project(e.camera),Qn.z<0||Qn.z>1||Math.abs(Qn.x)>.986||Math.abs(Qn.y)>.947))return!1;const d=(Qn.x+1)*t*.5,m=(1-Qn.y)*n*.5;if(m<17||m>n-38)return!1;const{x:M,y:v,z:_}=e.camera.position,T=Math.min(34,Math.floor(Math.hypot(p.x-M,p.z-_)/27));if(!o&&T>1)for(let A=1;A<T;A++){const b=A/T;if(e.s.ground(M+(p.x-M)*b,_+(p.z-_)*b)>v+(p.y-v)*b+5.2)return!1}return c.push({x:d,y:m,hw:5,hh:5}),!0}),f=[...this.fixed,...c];l.forEach(({node:h,button:u,lead:p,w:g,h:x,m:d},m)=>{const{x:M,y:v}=c[m],_=g/2,T=x/2,A=d.side,b=T+(r?18:27),E=_+(r?15:24),y=d.key==="bay"||d.key==="poet"||d.key==="park"&&o?1:-1,S=[];if(e.routeFocus&&t<=n){const L=d.priority?-Math.min(48,n*.068):b;S.push([A*E,0],[-A*E,0],[A*E,L],[-A*E,L])}if(d.priority){const L=t>n?Math.max(53,Math.min(82,n*.096)):-63;S.push([0,L],[0,-L],[-E,L],[E,L],[-E,-L],[E,-L])}d.key==="waterdeck"&&S.push([0,-b-7]),o&&t/n<.91?(d.key==="poet"&&S.push([-E,-b*.84],[-E-6,b*.25]),d.key==="craft"&&S.push([-E-8,b*.6],[-E-12,b*1.28])):d.key==="craft"&&o&&S.push([-E,-b*.84]),d.key==="estate"&&o&&S.push([0,-b*1.64]);for(const L of[1,1.64,2.42,3.2]){const I=b*y*L;S.push([A*E,I],[0,I],[-A*E,I],[A*E,-I],[0,-I],[-A*E,-I])}function*P(){if(yield*S,!d.drive&&!d.priority)return;const L=[];for(let I=_+9;I<t-_-7;I+=13)for(let F=T+10;F<n-T-9;F+=13)Math.abs(I-M)>204||Math.abs(F-v)>153||L.push([I-M,F-v]);L.sort(([I,F],[B,U])=>I*I+F*F-B*B-U*U),yield*L}for(const[L,I]of P()){const F=Math.max(_+8,Math.min(t-_-8,M+L)),B=v+I,U=F-M,k=B-v,N={x:F,y:B,hw:_,hh:T};if(B-T<9||B+T>n-9||f.some($=>s2($,N)))continue;f.push(N),h.style.transform="translate3d("+M.toFixed(1)+"px,"+v.toFixed(1)+"px,0)",u.style.left=U-_+"px",u.style.top=k-T+"px";const q=Math.hypot(U,k);p.style.transform="rotate("+Math.atan2(k,U)+"rad) scaleX("+q+")",h.style.visibility="visible";break}})}}const a2=[["네이버 예약하기","https://booking.naver.com/booking/3/bizes/1537541"],["Airbnb 예약하기","https://airbnb.co.kr/h/subook"],["Instagram 둘러보기","https://www.instagram.com/subook.stay/"],["한 달 살기 신청","https://www.liveanywhere.me/accommodations/45342?web-mode=true"]],_o="충북 옥천군 옥천읍 수북리",l2='<button id="booking" aria-haspopup="dialog" aria-controls="reservation">'+$t("calendar",19)+"예약 안내</button>",Cl=`
  <div class="facts">
    <p><b>기준 2인</b><span>체크인 15:00 · 체크아웃 11:00</span></p>
    <p>취사·야외 바비큐 가능</p><p>반려동물·실내 흡연 불가</p>
  </div>
  <nav class="channels" aria-label="예약 및 소식">`+a2.map(([i,e])=>'<a href="'+e+'" target="_blank" rel="noopener noreferrer">'+i+$t("external",19)+"</a>").join("")+`</nav>
  <p class="booking-note">예약 가능일과 요금은 각 예약 페이지에서 확인해 주세요.</p>`,c2=`
  <aside id="journey" class="glass" aria-label="수북수북에서 출발하는 길" aria-live="polite" hidden></aside>
  <dialog id="reservation" aria-labelledby="booking-title">
    <div class="booking-wrap">
      <button id="close-booking" aria-label="예약 안내 닫기" autofocus>`+$t("close",20)+`</button>
      <header>`+vo+'<div><h2 id="booking-title">수북수북 예약 안내</h2><p>'+_o+`</p></div></header>
      `+Cl+`
    </div>
  </dialog>`;function h2(i,e){return i===3?["옥천 선사공원","선사공원 주차장까지"]:i===4?[["대청호 · 안터교","향수호수길 초입","향수호수길 물비늘전망대"][e],e===2?"선사공원 주차장까지 · 이후 탐방로 이용":"향수호수길 입구의 선사공원 주차장까지"]:[[],["정지용 생가","초가 마당과 실개천 · 정지용문학관 건너편까지"],["옥천전통문화체험관","전통 체험·한옥 산책"],["육영수 생가","기와 한옥과 연못 · 생가 앞길까지"]][e]}class u2{constructor(e,t,n){this.rig=e,this.drives=t,this.resize=n;const r=document.getElementById("booking");r.onclick=()=>this.book(r),document.getElementById("close-booking").onclick=()=>this.sheet.close(),this.sheet.onclick=s=>{s.target===this.sheet&&this.sheet.close()},this.sheet.onclose=()=>this.opener?.focus({preventScroll:!0})}sheet=document.querySelector("#reservation");card=document.getElementById("journey");opener;book(e){this.opener=e,this.sheet.showModal(),this.sheet.scrollTop=0}get open(){return this.sheet.open}focusDrive(e){const t=document.getElementById("drive-focus");document.getElementById("hud").classList.add("route-focus"),t.setAttribute("aria-pressed","true"),t.setAttribute("aria-label",this.card.querySelector("h2").textContent+" 가까이 보기"),t.querySelector("span").textContent="장소 가까이 보기",this.resize(),this.rig.route(this.drives.traces.get(this.drives.selected),e)}update(){const{current:e,slot:t}=this.rig,n=Al(e,t);this.card.hidden=!n;const r=document.getElementById("hud");if(r.classList.remove("route-focus"),r.classList.toggle("travelling",!this.card.hidden),this.card.hidden){this.card.replaceChildren();return}const[s,o]=h2(e,t);this.card.innerHTML='<div class="trip-copy"><p class="depart">수북수북 출발'+$t("travel",15)+"</p><h2>"+s+"</h2>"+(n?'<p class="distance">'+eo(n)+"</p>":"")+'<p class="caption">'+o+"</p></div>"+(n?'<button id="drive-focus" aria-pressed="false" aria-label="수북수북에서 출발하는 차량 경로 크게 보기">'+this.drives.inset(n)+"<span>경로 크게 보기</span></button>":"")+'<div class="journey-actions"><button id="return-stay" aria-label="수북수북으로 돌아가기">'+$t("home",16)+'수북수북</button><button id="book-here" aria-haspopup="dialog" aria-controls="reservation">예약 안내'+$t("travel",16)+"</button></div>";const a=document.getElementById("drive-focus");a&&n&&(a.onclick=l=>{this.rig.routeFocus?(this.rig.go(e,l.detail===0,t),l.detail||document.getElementById("drive-focus").focus({preventScroll:!0})):this.focusDrive(l.detail===0)}),document.getElementById("return-stay").onclick=l=>{this.rig.go(1,l.detail===0),l.detail||document.querySelector('[data-view="1"]').focus({preventScroll:!0})};const c=document.getElementById("book-here");c.onclick=()=>this.book(c)}}const f2=`수북수북 | 수북리 · 대청호 · 옥천 구읍

도로, 탐방로, 물길과 일부 건물 © OpenStreetMap contributors
https://www.openstreetmap.org/copyright
Open Database License 1.0
https://opendatacommons.org/licenses/odbl/1-0/

Elevation model
Mapzen Terrain Tiles via AWS Open Data
https://registry.opendata.aws/terrain-tiles/
https://github.com/tilezen/joerd/blob/master/docs/attribution.md

Copernicus DEM GLO-30
produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.
https://dataspace.copernicus.eu/explore-data/data-collections/copernicus-contributing-missions/collections-description/COP-DEM

Three.js r180
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

fflate 0.8.2
MIT License

Copyright (c) 2023 Arjun Barrett

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`,qe=i=>document.getElementById(i),ii=["season","time","weather"],Pl=["계절","시간","날씨"],Dl=[$d,Jd,Qd],Ll=[["bloom","leaf","maple","flake"],["sun","dusk","moon"],["wind","mist","clear","rain","flake","maple"]],d2=["전경","숙소","마을","공원","호수","읍내","구읍"],p2=["전체 전경","숙소 정면","마을 전경","공원 전경","안터교","읍내 방면","구읍 전체"],ei=(i,e,t,n="")=>'<button type="button" id="'+i+'" aria-label="'+e+'" title="'+e+'">'+$t(t)+(n?"<span>"+n+"</span>":"")+"</button>",m2=ii.map((i,e)=>'<div class="picker" id="'+i+`">
  <button class="select" aria-haspopup="true" aria-expanded="false" aria-controls="list-`+i+'" id="show-'+i+`"></button>
  <div class="choices sheet" role="group" aria-label="`+Pl[e]+'" id="list-'+i+'" hidden>'+Dl[e].map((t,n)=>'<button data-value="'+n+'" aria-pressed="false">'+$t(Ll[e][n],17)+"<span>"+t+"</span>"+$t("check",15)+"</button>").join("")+"</div></div>").join("");function g2(i){if(location.protocol!=="http:"&&location.protocol!=="https:")return"";if(i!=="en"&&i!=="ko")try{i=localStorage.getItem("subook-lang")}catch{i=null}const e=i==="en";return'<nav id="site-links" class="glass" lang="'+(e?"en":"ko")+'" aria-label="'+(e?"Site navigation":"사이트 이동")+'"><a href="/">'+(e?"Home":"홈으로")+'</a><a href="/stay/">'+(e?"3D Stay":"집·실내 3D")+"</a></nav>"}const v2=`
  <div id="pins" role="group" aria-label="풍경 속 장소"></div>
  <header id="identity">`+vo+"<div><h1>수북수북</h1><p>"+_o+`</p></div></header>
  <div id="tools">
    <div id="weather-box" class="glass">`+m2+`</div>
    `+l2+ei("help","조작 방법과 지형 정보","info")+`
  </div>
  `+c2+`
  <aside id="help-pane" role="dialog" aria-label="조작 방법과 지형 정보" class="sheet" hidden>
    <div class="sheet-header"><h2>풍경 둘러보기</h2>`+ei("help-close","닫기","close")+`</div>
    <p>아래에서 장소를 고르거나 지도 위 핀을 누르세요. 장소마다 다른 각도로 볼 수 있어요.</p>
    <dl>
      <dt>회전</dt><dd>드래그 또는 한 손가락</dd>
      <dt>이동</dt><dd>오른쪽 드래그 또는 두 손가락</dd>
      <dt>확대와 축소</dt><dd>휠 또는 두 손가락 벌리기</dd>
      <dt>북쪽 정렬</dt><dd>나침반 누르기</dd>
    </dl>
    <div class="keylist"><span><kbd>H</kbd>화면 숨김</span><span><kbd>P</kbd>안내 핀</span><span><kbd>F</kbd>전체 화면</span><span><kbd>R</kbd>전체 전경</span></div>
    <p>화면을 숨긴 뒤 풍경을 한 번 누르면 메뉴가 다시 나타나요.</p>
    <div class="source">
      <h3>수북리와 옥천 구읍</h3>
      <p>동서 4.5 km, 남북 2.6 km 구간을 재구성했어요. 눈금은 화면 중심 부근의 가로 거리, 해발은 카메라 높이예요. 물높이와 건물, 수목, 조명은 추정한 모습이에요.</p>
      <p>금빛 선은 수북수북에서 출발하는 차량 경로예요. 거리는 도로를 따라 재고, 시간은 길의 종류와 교차로를 감안해 추정했어요. 교통 상황에 따라 달라질 수 있어요. 물비늘전망대는 선사공원에 주차한 뒤 탐방로로 이어져요.</p>
      <p>지형 · AWS Terrarium, Copernicus DEM GLO-30<br>도로와 탐방로, 물길과 일부 건물 · © OpenStreetMap contributors<br>openstreetmap.org/copyright · ODbL 1.0</p>
      <details id="credits"><summary>자료 출처와 이용 조건</summary><pre id="licenses"></pre></details>
    </div>
  </aside>
  <button type="button" id="compass" class="glass" title="북쪽으로 정렬" aria-label="북쪽으로 정렬">`+i2+`</button>
  <div class="glass" id="zoom">`+ei("in","확대","plus")+ei("out","축소","minus")+`</div>
  <div id="scale" aria-label="거리와 시점 높이"><div><i></i><b></b></div><span id="alt"></span></div>
  <div id="dock">
    <nav id="route" class="glass" aria-label="가까이 보기" hidden></nav>
    <nav class="glass" id="presets" aria-label="장소 선택">`+go.map((i,e)=>'<button type="button" data-view="'+e+'" title="'+i.name+'" aria-label="'+i.name+'" aria-pressed="false">'+$t(i.icon,21)+'<span class="wide">'+i.short+'</span><span class="phone">'+d2[e]+"</span></button>").join("")+`
    </nav>
  </div>
  <div id="options" class="glass">
    `+ei("guides","안내 핀 (P)","pin","안내 핀")+ei("hide","메뉴 숨기기 (H)","eye")+ei("fullscreen","전체 화면 (F)","full")+`
  </div>
  <div id="notice" role="status" hidden></div>
`;class _2{constructor(e,t,n,r,s){this.rig=e,this.light=t,this.drives=n,this.root.innerHTML=v2,qe("identity").insertAdjacentHTML("beforeend",g2(s)),qe("licenses").textContent=f2,this.guest=new u2(e,n,()=>this.resize()),this.markers=new o2(qe("pins"),e),this.bind(),this.showClimate(),this.showView(),this.togglePins(!0),this.setHidden(r),this.syncFull()}root=qe("hud");markers;guest;pop=-1;pins=!0;lastHeight=-1;scaleLimit=87;changed=!0;unmeasured=!0;timed=0;only=!1;native=!1;planned=!1;hidden=!1;onChange;openDrive(e){if(this.rig.go(e==="park"?3:6,!0),e==="park")this.guest.focusDrive(!0);else{const t=this.drives.traces;this.rig.route(t.get("craft").concat(t.get("estate"),t.get("poet")),!0)}}bind(){const{rig:e}=this;e.onTap=()=>{this.hidden?this.setHidden(!1):this.dismiss()},e.onMove=()=>{this.pop!==-1&&this.dismiss()},e.onView=()=>this.showView(),e.framing=()=>{if(this.root.hidden)return;const t=qe("dock").getBoundingClientRect(),n=qe("weather-box").getBoundingClientRect();if(!t.height||!n.height)return;const r=Math.max(9,innerHeight*.023),s=Math.max(.15,(n.bottom+r)/innerHeight),o=(t.top-r)/innerHeight;if(!(o-s<.3))return[s,o]},document.addEventListener("keydown",t=>this.key(t)),document.addEventListener("pointerdown",t=>{if(this.pop===-1)return;t.target.closest(".picker,#help,#help-pane")||this.dismiss()}),document.addEventListener("focusin",t=>{if(this.pop===-1)return;const n=t.target;this.pop===3&&!n.closest("#help-pane,#help")&&this.dismiss(),this.pop!==3&&!n.closest(".picker")&&this.dismiss()}),qe("presets").querySelectorAll("button").forEach((t,n)=>{t.onclick=r=>{this.dismiss(),e.go(n,r.detail===0)}}),qe("compass").onclick=()=>e.north(),qe("in").onclick=()=>e.zoom(.706),qe("out").onclick=()=>e.zoom(1/.706),qe("hide").onclick=()=>this.setHidden(!0),qe("guides").onclick=()=>this.togglePins(!this.pins),qe("fullscreen").onclick=()=>void this.full(),qe("help").onclick=t=>this.open(3,t.detail===0),qe("help-close").onclick=()=>this.dismiss(!0),document.addEventListener("fullscreenchange",()=>this.syncFull()),document.addEventListener("webkitfullscreenchange",()=>this.syncFull()),ii.forEach((t,n)=>{const r=qe("show-"+t),s=qe("list-"+t);r.onclick=a=>this.open(n,a.detail===0),r.onkeydown=a=>{a.key==="ArrowDown"&&(a.preventDefault(),this.pop!==n&&this.open(n,!0))};const o=[...s.querySelectorAll("button")];o.forEach((a,c)=>{a.onclick=l=>{this.choose({...this.light.desired,[t]:c},matchMedia("(prefers-reduced-motion: reduce)").matches),this.dismiss(l.detail===0)},a.onkeydown=l=>{if(!["ArrowDown","ArrowUp","Home","End"].includes(l.key))return;l.preventDefault();const f=l.key==="Home"?0:l.key==="End"?o.length-1:(c+(l.key==="ArrowDown"?1:-1)+o.length)%o.length;o[f].focus({preventScroll:!0})}})})}key(e){if(this.guest.open||e.ctrlKey||e.metaKey||e.altKey||e.repeat||e.defaultPrevented||e.target instanceof HTMLElement&&e.target.closest('input,textarea,select,[contenteditable="true"]'))return;const t={ㅗ:"H",ㅔ:"P",ㅖ:"P",ㄹ:"F",ㄱ:"R",ㄲ:"R"},n=/^Key[HPFR]$/.test(e.code)?e.code.slice(-1):t[e.key]||e.key.toUpperCase();if(n==="ESCAPE"){this.pop!==-1?this.dismiss(!0):this.hidden?this.setHidden(!1):this.only&&this.leaveMinimal();return}!["H","P","F","R"].includes(n)&&!/^[1-7]$/.test(n)||(e.preventDefault(),this.dismiss(),n==="H"?this.setHidden(!this.hidden):n==="P"?this.togglePins(!this.pins):n==="F"?this.full():n==="R"?this.rig.go(0,!0):this.rig.go(Number(n)-1,!0))}open(e,t=!1){const n=this.pop;if(this.dismiss(),n===e)return;this.pop=e;const r=qe(e===3?"help":"show-"+ii[e]),s=qe(e===3?"help-pane":"list-"+ii[e]);r.setAttribute("aria-expanded","true"),s.hidden=!1,e===3&&(qe("credits").open=!1,s.scrollTop=0),t&&s.querySelector('[aria-pressed="true"],#help-close')?.focus({preventScroll:!0})}dismiss(e=!1){if(this.pop<0)return;const t=this.pop;this.pop=-1;const n=qe(t===3?"help":"show-"+ii[t]);n.setAttribute("aria-expanded","false"),qe(t===3?"help-pane":"list-"+ii[t]).hidden=!0,e&&n.focus({preventScroll:!0})}showView(){const e=this.rig.current;this.root.classList.toggle("overview",e===0),this.guest.update(),this.syncDrive(),qe("presets").querySelectorAll("button").forEach((r,s)=>r.setAttribute("aria-pressed",String(e===s)));const t=qe("route");t.hidden=!Zr[e].length,t.classList.toggle("house",e===1||e===6);const n=e===1?["숙소 정면","진입로","골짜기","사진 구도"]:["구읍 전체","정지용 생가","체험관","육영수 생가"];t.innerHTML=t.hidden?"":[p2[e],...Zr[e].map(r=>r.name)].map((r,s)=>'<button type="button" data-slot="'+s+'" aria-label="'+r+'" aria-pressed="'+(this.rig.slot===s)+'">'+(e===1||e===6?'<span class="complete">'+r+'</span><span class="brief">'+n[s]+"</span>":r)+"</button>").join(""),t.querySelectorAll("button").forEach((r,s)=>r.onclick=o=>{this.rig.go(e,o.detail===0,s),o.detail||t.querySelector('[aria-pressed="true"]')?.focus({preventScroll:!0})}),this.resize()}showClimate(){ii.forEach((e,t)=>{const n=this.light.desired[e],r=Dl[t][n],s=qe("show-"+e);s.innerHTML=$t(Ll[t][n],18)+"<span>"+r+"</span>"+$t("drop",14),s.dataset.value=String(n),s.setAttribute("aria-label",Pl[t]+" 선택, "+r),qe("list-"+e).querySelectorAll("button").forEach((o,a)=>o.setAttribute("aria-pressed",String(a===n)))})}choose(e,t=!1){this.light.change(e,t),this.showClimate()}syncDrive(){this.drives.show(this.rig.current,this.rig.slot,!this.root.hidden)}togglePins(e){this.pins=e,qe("guides").setAttribute("aria-pressed",String(e)),qe("pins").hidden=!e,e&&this.resize()}setHidden(e){this.hidden=e,this.dismiss(),this.root.hidden=e||this.planned,this.syncDrive(),this.root.hidden?this.rig.surface.focus({preventScroll:!0}):(this.resize(),this.rig.routeFocus&&this.rig.resize())}plan(e){this.planned=e,this.setHidden(this.hidden)}notice(e){const t=qe("notice");clearTimeout(this.timed),t.textContent=e,t.hidden=!1,this.timed=window.setTimeout(()=>{t.hidden=!0},3700)}leaveMinimal(){this.only=!1,clearTimeout(this.timed),qe("notice").hidden=!0,this.syncFull()}syncFull(){const e=document;this.native=!!(e.fullscreenElement||e.webkitFullscreenElement);const t=this.native||this.only,n=qe("fullscreen");n.innerHTML=$t(t?"exit":"full"),n.setAttribute("aria-pressed",String(t)),n.title=this.only?"메뉴 모두 보기 (F)":t?"전체 화면 끝내기 (F)":"전체 화면 (F)",n.setAttribute("aria-label",n.title),document.documentElement.classList.toggle("immersive",this.only),this.resize(),this.rig.routeFocus&&this.rig.resize()}async full(){const e=document,t=document.documentElement;try{if(this.only)return this.leaveMinimal();this.native?e.exitFullscreen?await e.exitFullscreen():e.webkitExitFullscreen&&await e.webkitExitFullscreen():t.requestFullscreen&&document.fullscreenEnabled!==!1?await t.requestFullscreen():t.webkitRequestFullscreen?await t.webkitRequestFullscreen():(this.only=!0,this.notice("이 브라우저는 전체 화면을 지원하지 않아 최소 메뉴로 표시해요."))}catch{this.notice("브라우저가 전체 화면 전환을 허용하지 않았어요.")}this.syncFull()}resize(){this.changed=this.unmeasured=!0,this.onChange?.()}measure(){this.unmeasured=!1;const e=qe("scale"),t=e.getBoundingClientRect();if(t.width){const n=t.width/Math.max(e.offsetWidth,1);let r=innerWidth<=720?87:110;for(const s of["presets","route"]){const o=qe(s).getBoundingClientRect();o.width&&o.top<t.bottom&&o.bottom>t.top&&(r=Math.min(r,(o.left-t.left-10)/n-54))}this.scaleLimit=Math.max(26,Math.floor(r)),e.style.width=this.scaleLimit+54+"px"}this.pins&&this.markers.resize()}draw(){if(this.root.hidden||!this.changed&&!this.rig.changed)return;this.unmeasured&&this.measure();const{camera:e,pose:t}=this.rig;qe("needle").setAttribute("transform","rotate("+(t.yaw/Yt).toFixed(2)+" 32 32)");const n=Math.round(e.position.y);n!==this.lastHeight&&(qe("alt").textContent="해발 "+n.toLocaleString("ko-KR")+" m",this.lastHeight=n);const s=2*Math.hypot(e.position.x-t.target[0],e.position.y-t.target[1],e.position.z-t.target[2])*Math.tan(t.lens*Yt*.5)/innerHeight,o=this.scaleLimit*s,a=Math.pow(10,Math.floor(Math.log10(o))),c=a*([1,2,5].reverse().find(f=>f*a<=o)||1),l=qe("scale");l.querySelector("i").style.width=(c/s).toFixed(1)+"px",l.querySelector("b").textContent=String(Number(c.toPrecision(2)))+" m",this.pins&&this.markers.draw(),this.changed=!1}state(){return{pins:this.pins,hidden:this.hidden,native:this.native,minimal:this.only,slot:this.rig.slot}}}const Hs=new ci(1,1),Qr=(i,e,t,n)=>{const r=new ho;r.setAttribute("position",Hs.attributes.position),r.setAttribute("uv",Hs.attributes.uv),r.setIndex(Hs.index),r.instanceCount=e,i.transparent=!0,i.depthWrite=!1,i.forceSinglePass=!0;const s=new _t(r,i);return s.frustumCulled=!1,s.name=t,s.renderOrder=n,s};function x2(i,e){const t=Qr(i.shader(`
    attribute vec4 place;
    attribute vec3 tint;
    varying vec2 q;
    varying vec3 col;
    varying float power;
    void main(){
      q=position.xy*2.;
      col=tint*vec3(1.,.88,.739);
      vec3 wp=place.xyz;
      vec4 center=viewMatrix*vec4(wp,1.);
      float d=-center.z;
      float radius=place.w*mix(1.,1.56,smoothstep(25.,145.,d))*(1.+.75*reflected);
      float metersPerPixel=2.*max(1.,d)/(resolution.y*projectionMatrix[1][1]);
      float size=clamp(radius*.94/metersPerPixel,(7.9+.55*radius+4.*reflected)*dpr,134.*dpr);
      power=(night*1.09+dusk*.68)*(1.-smoothstep(1880.,4600.,d));
      power*=mix(1.,1.28,smoothstep(440.,1830.,d))*(1.+(rain+mist)*.36);
      bool home=abs(wp.x)<12.&&abs(wp.z)<15.;
      if(home){
        bool window=abs(wp.x)<4.8&&abs(wp.x+1.)>.38;
        if(window){power*=.37;size*=1.33;}
        if(wp.x>5.&&wp.x<5.5)power*=.34;
        if(wp.x>6.&&wp.x<8.)power*=(.38+.52*smoothstep(4.,18.,d))*(.95+.061*sin(seconds*4.9)+.046*sin(seconds*7.8+.34));
        power*=1.07+smoothstep(420.,2900.,d)*.79;
        size*=1.+smoothstep(400.,2000.,d)*.55;
      }else power*=.68;
      center.z+=min(d*.017,.14+radius*.07+smoothstep(188.,1800.,d)*5.17);
      center.xy+=q*size*metersPerPixel;
      gl_Position=projectionMatrix*center;
    }
  `,`
    varying vec2 q;
    varying vec3 col;
    varying float power;
    void main(){
      float ds=dot(q,q);
      float halo=exp(-ds*5.5)*.163+exp(-ds*21.)*.328+exp(-ds*105.)*1.12;
      vec3 c=mix(col,col*vec3(1.,.72,.41),smoothstep(.001,.42,ds));
      gl_FragColor=vec4(c,power*halo);
    }
  `),e.length,"창가와 가로등 불빛",7);return t.material.blending=2,t.geometry.setAttribute("place",new Hn(new Float32Array(e.flatMap(n=>[n[0],n[1],n[2],n[3]])),4)),t.geometry.setAttribute("tint",new Hn(new Float32Array(e.flatMap(n=>yp(n[4]))),3)),t}function y2(i){const e=i.shader(`
    varying vec3 local,ray;
    void main(){
      local=position;
      vec4 world=modelMatrix*vec4(position,1.);
      ray=world.xyz-cameraPosition;
      gl_Position=projectionMatrix*viewMatrix*world;
    }
  `,`
    varying vec3 local,ray;
    void main(){
      vec3 stepAlong=normalize(ray)*.074;
      vec3 p=local+vec3(0.,.496,0.)+stepAlong*.5;
      float t=seconds*1.73;
      float fuel=0.,core=0.;
      for(int i=0;i<17;i++){
        float y=p.y;
        if(y>0.&&y<.99){
          float wind=.042*sin(4.8*y-t*2.6)+.032*sin(9.3*y-t);
          vec2 delta=p.xz+y*vec2(.058+wind,.067*sin(7.*y-t*1.82));
          float r=length(delta);
          float hot=noise(delta*7.36+vec2(.63*y,3.4*y-t));
          float smoke=noise(delta.yx*14.4+vec2(1.47*y,5.88*y-t*1.81));
          float density=.87-1.67*r-.866*y+.643*(hot-.55)+.338*(smoke-.5);
          float limit=(1.-smoothstep(.21,.45,r))*(1.-smoothstep(.64,.99,y))*smoothstep(0.,.145,y);
          fuel+=smoothstep(.076,.49,density)*limit*.24;
          core+=smoothstep(.34,.73,density)*limit*.24;
        }
        p+=stepAlong;
      }
      vec3 copper=mix(vec3(1.,.227,.025),vec3(1.,.571,.061),smoothstep(.0,.70,fuel));
      vec3 fire=mix(copper,vec3(1.,.958,.635),smoothstep(.04,.66,core));
      gl_FragColor=vec4(fire,smoothstep(.025,.694,fuel)*(night+dusk)*(1.-.9*rain));
    }
  `);e.transparent=!0,e.depthWrite=!1;const t=new _t(new Oi(1.12,1.046,1.12),e);return t.position.set(7.093,104.858,-1.703),t.renderOrder=6,t.name="수북수북 마당 화로",t}function M2(i,e){const t=e.filter(r=>r.length>5),n=Qr(i.shader(`
    attribute vec4 origin;
    attribute vec2 incline;
    varying vec2 q;
    varying float power;
    void main(){
      q=position.xy*2.;
      vec2 uvw=vec2(q.x,-q.y)*origin.w;
      vec3 p=origin.xyz+vec3(uvw.x,.17+dot(uvw,incline),uvw.y);
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      power=(night+dusk*.69)*(.58+.31*rain)*(1.-smoothstep(430.,1840.,distance(p,cameraPosition)));
      if(abs(origin.x)<12.&&abs(origin.z)<15.)power*=1.18;
    }
  `,`
    varying vec2 q;
    varying float power;
    void main(){
      float a=dot(q,q);
      float cone=.35*exp(-3.61*a)+.13*exp(-12.*a);
      gl_FragColor=vec4(1.,.619,.267,cone*power*(1.-smoothstep(.7,1.,a)));
    }
  `),t.length,"길 위의 불빛",5);return n.material.blending=2,n.geometry.setAttribute("origin",new Hn(new Float32Array(t.flatMap(r=>[r[0],r[5],r[2],r[3]*1.97])),4)),n.geometry.setAttribute("incline",new Hn(new Float32Array(t.flatMap(r=>[r[6],r[7]])),2)),n}function S2(i,e){const t=hi(14123),n=[],r=[];for(let a=0;a<104;a++){const c=-2160+Math.pow(t(),.92)*2250,l=c<-1630&&t()<.65?58+150*t():(c<-1330?30:295)+t()*(c<-1300?890:434);e.ground(l,c)>88||(n.push(l,71.5+10.6*t(),c),r.push(108+t()*227,22+t()*61,t(),t()))}for(let a=0;a<65;a++){const c=-1430+t()*1770,l=-670+t()*753,f=e.ground(c,l);f>165||f<71||(n.push(c,f+11+t()*17,l),r.push(122+t()*240,37+t()*57,t(),t()))}const s=i.shader(`
    attribute vec4 shape;
    attribute vec3 origin;
    varying vec2 coord;
    varying vec3 wp;
    varying vec2 drift;
    void main(){
      drift=shape.zw;
      coord=position.xy*2.;
      vec3 x=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);
      vec3 y=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
      float shift=sin(seconds*(.033+.012*shape.z)+shape.w*31.);
      vec3 travel=vec3(52.,1.,14.)*shift;
      wp=origin+travel+x*position.x*shape.x+y*position.y*shape.y;
      gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
    }
  `,`
    varying vec2 coord,drift;
    varying vec3 wp;
    void main(){
      vec2 p=coord*vec2(3.35,1.61)+drift*61.+seconds*vec2(.024,-.012);
      float density=.53*noise(p)+.36*noise(p*2.57)+.18*noise(p*5.8);
      float feather=dot(coord,coord);
      float d=distance(cameraPosition,wp);
      float strength=(mist*.215+rain*.061+snow*.04)*smoothstep(35.,196.,d);
      strength*=(1.-smoothstep(.072,1.,feather))*smoothstep(.093,.811,density);
      strength*=1.-smoothstep(2700.,4720.,d);
      vec3 c=mix(haze,tone(vec3(.974,.978,.958),vec3(1.,.848,.742),vec3(.21,.31,.395)),.67);
      gl_FragColor=vec4(c,strength);
    }
  `),o=Qr(s,n.length/3,"수면 위의 물안개",8);return o.geometry.setAttribute("origin",new Hn(new Float32Array(n),3)),o.geometry.setAttribute("shape",new Hn(new Float32Array(r),4)),o}function E2(i,e){const t=hi(447328),n=new Float32Array(e*4);for(let o=0;o<n.length;o++)n[o]=t();const r=i.shader(`
    attribute vec4 seed;
    varying vec2 q;
    varying vec4 paint;
    void main(){
      float radius=seed.x*seed.x;
      float t=falling;
      float sway=sin(seed.z*53.+t*(1.+2.*seed.w));
      float turn=cos(seed.y*36.+t*(2.+3.*seed.z));
      float kind=seed.w;
      float sum=rain+snow+leaves;
      float speed=.043+.15*radius;
      speed*=rain*5.42+snow*.54+leaves*.705;
      float dx=t*(.013+.025*radius+rain*.036)+(.012*turn+.033*leaves*sway)*(1.-rain);
      float dy=-t*speed+leaves*.024*turn;
      vec2 screen=(fract(seed.yz+vec2(dx,dy))-.5)*2.21;
      float a=rain*(-.152-.113*radius)+leaves*(sway*2.3+turn*1.4);
      float l=1.+radius;
      vec2 size=rain*vec2(.64*l,4.9*l*l)+snow*vec2(.92*l*l)+leaves*vec2(3.1*l*(.26+.82*abs(turn)),5.4*l);
      q=position.xy*2.;
      vec2 offset=q*size;
      offset=mat2(cos(a),sin(a),-sin(a),cos(a))*offset;
      screen+=offset*dpr*2./resolution;
      float depth=1.6+21.*(1.-radius);
      vec3 v=vec3(screen.x/projectionMatrix[0][0],screen.y/projectionMatrix[1][1],-1.)*depth;
      gl_Position=projectionMatrix*vec4(v,1.);
      vec3 autumnLeaf=mix(vec3(.77,.245,.046),vec3(1.,.73,.16),kind);
      vec3 c=rain*vec3(.781,.871,.93)+snow*vec3(.994,.998,1.)+leaves*autumnLeaf*(.78+.22*sway);
      float cloudLight=day+dusk*.85+night*.54;
      float opacity=clamp(rain*.392+snow*.91+leaves*.937,0.,1.)*cloudLight*(.54+.45*seed.z);
      paint=vec4(c,opacity*step(.004,sum));
    }
  `,`
    varying vec2 q;
    varying vec4 paint;
    void main(){
      vec2 uvw=q;
      float side=uvw.x+leaves*.13*sin(uvw.y*3.);
      float mask=side*side+uvw.y*uvw.y;
      float shape=1.-smoothstep(.09,.977,mask);
      if(leaves>.02){
        float edge=abs(side)-(.86-.33*abs(q.y))*(1.-q.y*q.y);
        shape=mix(shape,1.-smoothstep(-.106,.051,edge),leaves);
      }
      gl_FragColor=vec4(paint.rgb*(1.-.23*step(0.,side)*leaves),paint.a*shape);
    }
  `);r.depthTest=!1;const s=Qr(r,e,"빗줄기와 눈송이, 낙엽",9);return s.geometry.setAttribute("seed",new Hn(n,4)),s}class w2{constructor(e){this.light=e;const t=new Lt;t.setAttribute("position",new Kt([-1,-1,0,3,-1,0,-1,3,0],3));const n=new _t(t,new Jt({uniforms:{image:this.image},depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position,1.);}",fragmentShader:"uniform sampler2D image;void main(){gl_FragColor=vec4(texelFetch(image,ivec2(gl_FragCoord.xy),0).rgb,1.);}"}));n.frustumCulled=!1,this.scene.add(n)}picture;image=new ot(null);scene=new ro;get held(){return!!this.picture}capture(e){const{x:t,y:n}=this.light.u.resolution.value,r=this.picture=new _c(t,n);r.format=1022,r.internalFormat="RGB8",r.minFilter=r.magFilter=1003,e.copyFramebufferToTexture(r),this.image.value=r}release(){this.picture?.dispose(),this.picture=void 0,this.image.value=null}draw(e,t,n){const r=n.parent;this.scene.add(n);try{e.render(this.scene,t)}finally{r.add(n)}}}class T2{constructor(e,t,n){this.light=e,this.glows=x2(e,n),this.roads=M2(e,n),this.fire=y2(e),this.vapor=S2(e,t),this.grains=E2(e,2120),this.group.add(this.glows,this.roads,this.fire,this.vapor,this.grains)}group=new pn;glows;roads;fire;vapor;grains;small=innerWidth<700;get materials(){return[this.glows,this.roads,this.fire,this.vapor,this.grains]}get falling(){return this.grains.visible}update(e,t=!1,n=!1){const r=this.light.u,s=r.air.value,o=r.mood.value;this.group.visible=!e,this.glows.visible=o.y+o.z>.004,this.roads.visible=this.glows.visible&&!t,this.fire.visible=this.roads.visible,this.vapor.visible=s.x+s.z+s.w>.006,this.grains.visible=!t&&s.z+s.w+r.leaves.value>.006;const a=Math.max(s.z,s.w,r.leaves.value),c=(2070*s.z+1080*s.w+101*r.leaves.value)/Math.max(.31,a);if(this.grains.geometry.instanceCount=Math.min(2120,Math.floor(c*(this.small?.49:1))),n)for(const l of this.materials)l.visible=!0,l===this.grains&&(this.grains.geometry.instanceCount=1)}}const un=document.querySelector("#view"),er=document.querySelector("#status"),to=document.querySelector("#message"),xo=document.querySelector("#retry"),kr=document.querySelector("#stay-info"),Gr=new URLSearchParams(location.search),Ba=Gr.has("inspect"),Vs=9e3,b2=1800;xo.onclick=()=>location.reload();let bi=!1;function Il(i){to.textContent=i,kr.childElementCount||(kr.innerHTML='<h2>수북수북</h2><p class="place">'+_o+"</p>"+Cl),er.classList.add("unavailable"),er.hidden=!1,xo.hidden=!1,kr.hidden=!1}function no(i){bi=!0,Il("입체 풍경을 표시할 수 없어요. WebGL 2 지원과 파일을 확인해 주세요. "+(i instanceof Error?i.message:"자료를 읽지 못했어요.")),document.documentElement.dataset.ready="error",console.error(i)}function A2(i){return{sky:cp(i),land:up(i),trees:pp(i),water:vp(i),finish:Ep(i),distant:Sp(i),solid:qp(),leaves:Yp(i),route:e2(i)}}const oi={position:[new Float32Array(9),3]},za={...oi,normal:[new Int8Array(12),4,!0],uv:[new Float32Array(6),2],ink:[new Uint8Array(12),4,!0]},R2={...oi,normal:[new Int16Array(12),4,!0]},C2={...oi,prior:[new Float32Array(9),3],following:[new Float32Array(9),3],across:[new Float32Array(6),2]},jr={...oi,uv:[new Float32Array(6),2],origin:[new Int16Array(12),4],plant:[new Uint8Array(12),4]};async function Nr(i,e,t){const n=new ro,r=new kt;for(const[s,o]of e){const a=o===jr?new ho:new Lt;for(const[l,[f,h,u]]of Object.entries(o)){const p=f;a.setAttribute(l,o===jr&&(l==="origin"||l==="plant")?new Hn(p,h,u):new pt(p,h,u))}const c=new _t(a,s);c.frustumCulled=!1,n.add(c)}await i.compileAsync(n,r);for(const[s]of e)i.properties.get(s).currentProgram.getUniforms();t(n,r)}async function P2(){let i=!1,e=0,t=0,n=0,r=!1,s=!0,o=!1;un.addEventListener("webglcontextlost",ve=>{ve.preventDefault(),i=!0,r=!1,cancelAnimationFrame(n),n=0,document.documentElement.dataset.ready="lost",to.textContent="그래픽 연결이 끊어졌어요. 다시 연결하고 있어요.",er.classList.remove("unavailable"),er.hidden=!1,xo.hidden=!0,kr.hidden=!0,clearTimeout(t),t=window.setTimeout(()=>{!bi&&(i||o)&&Il("그래픽 연결이 복구되지 않았어요. 다시 열어 주세요.")},8500)});let a;const c=new Bf({canvas:un,antialias:!0,alpha:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});c.info.autoReset=!1,c.outputColorSpace=ai,c.setClearColor(12703977),c.debug.onShaderError=(ve,C,w,H)=>{throw Error("장면 셰이더 오류 "+[ve.getProgramInfoLog(C),ve.getShaderInfoLog(w),ve.getShaderInfoLog(H)].filter(Boolean).join(" "))},un.addEventListener("webglcontextrestored",()=>{i=!1,o=!0,s=!0,c.info.autoReset=!1,to.textContent="풍경을 다시 그리고 있어요.",a?.()});const l=new ip,f=A2(l),h=innerWidth<700,u=new Zp(l,f.solid,f.leaves,h),p=(ve,C)=>c.render(ve,C),g=Nr(c,[[f.land,R2],[f.water,oi],[f.distant,za],[f.sky,oi]],p);let x=!1;const d=Promise.all([Nr(c,[[f.trees,jr],[f.route,C2]],p),Nr(c,[[f.solid,oi],[f.leaves,jr]],(ve,C)=>u.prime(c,ve,C))]).then(()=>{x=!0}),{survey:m,textures:M}=await Zd();l.attach(M);const v=new ro,_=new $p(un,m),T=new t2(m,f.route);v.add(T.group);const A=new _2(_,l,T,Ba&&Gr.has("bare"),Gr.get("lang")),b=Gr.get("spot");b==="park"||b==="gueup"?A.openDrive(b):location.hash==="#autumn"&&(_.go(1,!0,3),A.choose({season:2,time:0,weather:0},!0));const E=new fp(m,f.land),y=new gp(m,f.trees),S=Xp(m,f.finish,f.distant),P=new _p(l,f.water,h),L=new T2(l,m,S.lamps),I=new w2(l);un.addEventListener("webglcontextlost",()=>I.release()),v.add(y.group,E.group,hp(f.sky),S.group,S.heritage.group,P.group,L.group);let F,B=0,U=0,k=0,N=0,q=0,$=0,oe=0,fe=!1,Ce=!1,me=0,de=0,W=0,K=performance.now(),se=!0,Me=0;const pe=[],Ne=matchMedia("(prefers-reduced-motion: reduce)"),$e=()=>{!n&&a&&!i&&!bi&&!document.hidden&&(n=requestAnimationFrame(rt))},D=()=>{K=performance.now(),$e()},Ke=()=>{s=!0,D()};_.onChange=D,l.onChange=T.onChange=Ke,A.onChange=$e,matchMedia(Ne.media).addEventListener("change",Ke);for(const ve of["pointerdown","pointermove","wheel","keydown","touchstart"])window.addEventListener(ve,D,{capture:!0,passive:!0});const Ue=()=>{const ve=un.clientWidth||innerWidth,C=un.clientHeight||innerHeight,w=Math.min(window.devicePixelRatio||1,ve<730?1.85:1.38,Math.sqrt(245e4/(ve*C)));c.setPixelRatio(w),c.setSize(ve,C,!1),c.setRenderTarget(null),l.u.dpr.value=w,l.u.resolution.value.set(un.width,un.height),_.resize(),A.resize(),s=!0,D()};Ue(),window.addEventListener("resize",Ue),document.addEventListener("fullscreenchange",Ue),window.visualViewport?.addEventListener("resize",Ue);const Le=(ve,C)=>{const w=ve==="mirror",H=ve==="shadow",j=F?"exact":void 0;T.group.visible=ve==="view"&&T.active&&x,y.group.visible=x,S.heritage.detail(C,F?F.right*2:0,w,_.settled),y.show(C,j||(w?"coarse":"view")),S.show(ve,C.position,!!F,_.pose.range),H||E.show(C,j||(w?"coarse":"view"))},xe=(ve=!1)=>{const C=F||_.camera,w=!_.settled||l.moving;if(c.info.reset(),x?u.stale(_,F)&&(Le("shadow",C),L.group.visible=!1,E.show(u.aim(),"coarse"),u.render(c,v)):u.clear(c),$=c.info.render.triangles,q=0,se||=s||_.changed||w,!F&&se&&r&&(s||!w||Me++%2===0)){if(P.inFrame(_.camera)){const H=P.aim(_.camera);Le("mirror",H),L.update(!1,!0),P.update(c,v),q=c.info.render.triangles-$}se=!1}Le("view",C),L.update(!!F,!1,Ce),ve&&(L.grains.visible=!1),c.render(v,C)},rt=ve=>{if(n=0,!(bi||i))try{const C=U?(ve-U)/1e3:.016,w=St(C,0,.08);U=ve,_.update(w),(s||_.changed||!_.settled||l.moving||!r||se&&!F)&&(K=ve);const H=Ne.matches&&K!==ve?Vs:ve-K,j=St((Vs-H)/b2);l.advance(w,void 0,j);const{sprout:Q}=l.u;x&&Q.value<1&&(Q.value=Ne.matches?1:Math.min(1,Q.value+w/.7),K=ve),F&&(l.u.seconds.value=6);const Z=H>=Vs;c.info.reset(),Z&&I.held?I.draw(c,_.camera,L.grains):(Z?!Ne.matches&&!F&&L.falling&&(xe(!0),I.capture(c),L.grains.visible=!0,I.draw(c,_.camera,L.grains)):I.release(),Z||xe(),k=c.info.render.triangles,N=c.info.render.calls,oe=Math.max(oe,k),W=Math.max(W,N)),A.draw(),!i&&!c.getContext().isContextLost()&&(r||(r=!0,me||(me=performance.now()),o&&(e++,o=!1),clearTimeout(t),er.hidden=!0),x&&l.u.sprout.value===1&&document.documentElement.dataset.ready!=="yes"&&(de||=performance.now(),document.documentElement.dataset.ready="yes"),document.documentElement.classList.toggle("resting",Z),s=!1,_.changed=!1,Ce=!1,B++,pe.length>180&&pe.shift(),pe.push(C),!Z||I.held?$e():U=0)}catch(C){i||no(C)}};await g,_.routeFocus&&await d,x||(l.u.sprout.value=0,d.then(()=>{u.valid=!1,s=!0,D()})),a=()=>{cancelAnimationFrame(n),n=0,U=0,u.valid=!1;try{Ue()}catch(ve){i||no(ve)}},document.addEventListener("visibilitychange",()=>{document.hidden?(cancelAnimationFrame(n),n=0,U=0):!i&&!bi&&a?.()}),Ba&&Object.assign(window,{atlas:{go:(ve,C=!0,w=0)=>{F&&A.plan(!1),F=void 0,l.u.ortho.value=0,_.go(ve,C,w),s=!0,D()},climate:(ve,C,w)=>A.choose({season:ve,time:C,weather:w},!0),plan:(ve,C,w,H)=>{F=new co(-w/2,w/2,H/2,-H/2,.5,8e3),F.position.set(ve,3e3,C),F.up.set(0,0,-1),F.lookAt(ve,0,C),F.updateMatrixWorld(),l.u.ortho.value=1,A.plan(!0),s=!0,D()},pose:(ve,C,w,H,j,Q,Z=47)=>{_.fly({target:[ve,C,w],yaw:H*Math.PI/180,tilt:j*Math.PI/180,range:Q,lens:Z},!0),s=!0},state:()=>({ready:r,lost:i,restoreCount:e,frameNo:B,firstFrame:me,complete:de,triangles:k,peak:oe,reflectionTriangles:q,shadowTriangles:$,mainTriangles:k-q-$,draws:N,maxDraws:W,settled:_.settled,view:_.current,resting:!n||I.held,prepared:fe,drive:{fit:_.routeFocus,active:T.active,selected:T.selected,rendered:T.group.children.filter(ve=>ve.visible&&T.active).length},ui:A.state(),climate:{...l.desired},weights:[...l.u.season.value.toArray(),...l.u.mood.value.toArray(),...l.u.air.value.toArray(),l.u.leaves.value],pose:_.pose,eye:_.camera.position.toArray(),samples:[...pe],size:[un.width,un.height],buffers:c.info.memory,gl:c.getContext().getError()})}});let ye=!1,ze=!1;const ut=()=>{if(!bi){if(i||document.documentElement.dataset.ready!=="yes"){setTimeout(ut,60);return}if(ye||(ye=!0,c.compileAsync(L.group,_.camera).then(()=>Nr(c,[[f.finish,za]],()=>{})).then(()=>{ze=!0})),S.heritage.prepare(3.5)||!ze){setTimeout(ut,12);return}if(!_.settled){setTimeout(ut,120);return}Ce=fe=!0,s=!0,D()}};a(),ut()}P2().catch(no);
