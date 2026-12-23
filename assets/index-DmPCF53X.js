(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=`attached`,t=1e3,n=1001,r=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,k=1029,A=1030,ee=1031,j=1033,M=33776,N=33777,P=33778,F=33779,I=35840,te=35841,ne=35842,re=35843,ie=36196,ae=37492,oe=37496,se=37488,ce=37489,le=37490,ue=37491,de=37808,fe=37809,pe=37810,me=37811,he=37812,ge=37813,_e=37814,ve=37815,ye=37816,be=37817,xe=37818,Se=37819,Ce=37820,we=37821,Te=36492,Ee=36494,et=36495,tt=36283,nt=36284,rt=36285,it=36286,at=2300,L=2301,ot=2302,st=2303,ct=2400,R=2401,lt=2402,ut=3200,dt=`srgb`,ft=`srgb-linear`,pt=`linear`,mt=`srgb`,ht=7680,gt=35044,_t=2e3;function vt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function yt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function bt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function xt(){let e=bt(`canvas`);return e.style.display=`block`,e}var St={};function Ct(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function wt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=wt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=wt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Tt(...e){let t=e.join(` `);t in St||(St[t]=!0,z(...e))}function Et(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var en={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},tn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},nn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),rn=1234567,an=Math.PI/180,on=180/Math.PI;function sn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(nn[e&255]+nn[e>>8&255]+nn[e>>16&255]+nn[e>>24&255]+`-`+nn[t&255]+nn[t>>8&255]+`-`+nn[t>>16&15|64]+nn[t>>24&255]+`-`+nn[n&63|128]+nn[n>>8&255]+`-`+nn[n>>16&255]+nn[n>>24&255]+nn[r&255]+nn[r>>8&255]+nn[r>>16&255]+nn[r>>24&255]).toLowerCase()}function cn(e,t,n){return Math.max(t,Math.min(n,e))}function ln(e,t){return(e%t+t)%t}function un(e,t,n){return(1-n)*e+n*t}function dn(e){return 2**Math.floor(Math.log2(e))}function fn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function pn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=fn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function mn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=fn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var hn={DEG2RAD:an,RAD2DEG:on,generateUUID:sn,clamp:cn,euclideanModulo:ln,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:un,damp:function(e,t,n,r){return un(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(ln(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(rn=e);let t=rn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*an},radToDeg:function(e){return e*on},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:dn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:z(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:mn,denormalize:pn},V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=cn(this.x,e.x,t.x),this.y=cn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=cn(this.x,e,t),this.y=cn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(cn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(cn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(cn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=cn(this.x,e.x,t.x),this.y=cn(this.y,e.y,t.y),this.z=cn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=cn(this.x,e,t),this.y=cn(this.y,e,t),this.z=cn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(cn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _n.copy(this).projectOnVector(e),this.sub(_n)}reflect(e){return this.sub(_n.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(cn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_n=new H,vn=new gn,yn=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Tt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(bn.makeScale(e,t)),this}rotate(e){return Tt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(bn.makeRotation(-e)),this}translate(e,t){return Tt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(bn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bn=new yn,xn=new yn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sn=new yn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Cn=function(){let e={enabled:!0,workingColorSpace:ft,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=wn(e.r),e.g=wn(e.g),e.b=wn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Tn(e.r),e.g=Tn(e.g),e.b=Tn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?pt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ft]:{primaries:t,whitePoint:r,transfer:pt,toXYZ:xn,fromXYZ:Sn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:dt},outputColorSpaceConfig:{drawingBufferColorSpace:dt}},[dt]:{primaries:t,whitePoint:r,transfer:mt,toXYZ:xn,fromXYZ:Sn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:dt}}}),e}();function wn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Tn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var En,er=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{En===void 0&&(En=bt(`canvas`)),En.width=e.width,En.height=e.height;let t=En.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=En}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=bt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=wn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(wn(t[e]/255)*255):t[e]=wn(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},tr=0,nr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tr++}),this.uuid=sn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(rr(r[t].image)):e.push(rr(r[t]))}else e=rr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function rr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?er.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var ir=0,ar=new H,or=class e extends tn{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,o=s,c=l,d=T,f=u,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ir++}),this.uuid=sn(),this.name=``,this.source=new nr(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ar).x}get height(){return this.source.getSize(ar).y}get depth(){return this.source.getSize(ar).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};or.DEFAULT_IMAGE=null,or.DEFAULT_MAPPING=300,or.DEFAULT_ANISOTROPY=1;var sr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=cn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=cn(this.x,e.x,t.x),this.y=cn(this.y,e.y,t.y),this.z=cn(this.z,e.z,t.z),this.w=cn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=cn(this.x,e,t),this.y=cn(this.y,e,t),this.z=cn(this.z,e,t),this.w=cn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(cn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cr=class extends tn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new sr(0,0,e,t),this.scissorTest=!1,this.viewport=new sr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new or({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new nr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},lr=class extends cr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ur=class extends or{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},dr=class extends or{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},fr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/pr.setFromMatrixColumn(e,0).length(),i=1/pr.setFromMatrixColumn(e,1).length(),a=1/pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hr,e,gr)}lookAt(e,t,n){let r=this.elements;return yr.subVectors(e,t),yr.lengthSq()===0&&(yr.z=1),yr.normalize(),_r.crossVectors(n,yr),_r.lengthSq()===0&&(Math.abs(n.z)===1?yr.x+=1e-4:yr.z+=1e-4,yr.normalize(),_r.crossVectors(n,yr)),_r.normalize(),vr.crossVectors(yr,_r),r[0]=_r.x,r[4]=vr.x,r[8]=yr.x,r[1]=_r.y,r[5]=vr.y,r[9]=yr.y,r[2]=_r.z,r[6]=vr.z,r[10]=yr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],M=r[3],N=r[7],P=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*ee+c*P,i[12]=a*w+o*O+s*j+c*F,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*ee+f*P,i[13]=l*w+u*O+d*j+f*F,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*ee+g*P,i[14]=p*w+m*O+h*j+g*F,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*ee+b*P,i[15]=_*w+v*O+y*j+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=pr.set(r[0],r[1],r[2]).length(),o=pr.set(r[4],r[5],r[6]).length(),s=pr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),mr.copy(this);let c=1/a,l=1/o,u=1/s;return mr.elements[0]*=c,mr.elements[1]*=c,mr.elements[2]*=c,mr.elements[4]*=l,mr.elements[5]*=l,mr.elements[6]*=l,mr.elements[8]*=u,mr.elements[9]*=u,mr.elements[10]*=u,t.setFromRotationMatrix(mr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=_t,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=_t,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pr=new H,mr=new fr,hr=new H(0,0,0),gr=new H(1,1,1),_r=new H,vr=new H,yr=new H,br=new fr,xr=new gn,Sr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(cn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-cn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(cn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-cn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(cn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return br.makeRotationFromQuaternion(e),this.setFromRotationMatrix(br,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xr.setFromEuler(this),this.setFromQuaternion(xr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sr.DEFAULT_ORDER=`XYZ`;var Cr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},wr=0,Tr=new H,Er=new gn,ei=new fr,ti=new H,ni=new H,ri=new H,ii=new gn,ai=new H(1,0,0),oi=new H(0,1,0),si=new H(0,0,1),ci={type:`added`},li={type:`removed`},ui={type:`childadded`,child:null},di={type:`childremoved`,child:null},fi=!0,pi=!0,mi=class e extends tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wr++}),this.uuid=sn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new Sr,r=new gn,i=new H(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fr},normalMatrix:{value:new yn}}),this.matrix=new fr,this.matrixWorld=new fr,this.matrixAutoUpdate=fi,this.matrixWorldAutoUpdate=pi,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(ai,e)}rotateY(e){return this.rotateOnAxis(oi,e)}rotateZ(e){return this.rotateOnAxis(si,e)}translateOnAxis(e,t){return Tr.copy(e).applyQuaternion(this.quaternion),this.position.add(Tr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ai,e)}translateY(e){return this.translateOnAxis(oi,e)}translateZ(e){return this.translateOnAxis(si,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ti.copy(e):ti.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ni.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(ni,ti,this.up):ei.lookAt(ti,ni,this.up),this.quaternion.setFromRotationMatrix(ei),r&&(ei.extractRotation(r.matrixWorld),Er.setFromRotationMatrix(ei),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(B(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ci),ui.child=e,this.dispatchEvent(ui),ui.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(li),di.child=e,this.dispatchEvent(di),di.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ci),ui.child=e,this.dispatchEvent(ui),ui.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ni,e,ri),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ni,ii,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Tt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),fi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Tt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),fi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Tt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),pi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Tt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),pi=e}};mi.DEFAULT_UP=new H(0,1,0);var hi=class extends mi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},gi={type:`move`},_i=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new hi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},vi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},yi={h:0,s:0,l:0},bi={h:0,s:0,l:0};function xi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Cn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Cn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Cn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Cn.workingColorSpace){if(e=ln(e,1),t=cn(t,0,1),n=cn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=xi(i,r,e+1/3),this.g=xi(i,r,e),this.b=xi(i,r,e-1/3)}return Cn.colorSpaceToWorking(this,r),this}setStyle(e,t=dt){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dt){let n=vi[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wn(e.r),this.g=wn(e.g),this.b=wn(e.b),this}copyLinearToSRGB(e){return this.r=Tn(e.r),this.g=Tn(e.g),this.b=Tn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dt){return Cn.workingToColorSpace(Si.copy(this),e),Math.round(cn(Si.r*255,0,255))*65536+Math.round(cn(Si.g*255,0,255))*256+Math.round(cn(Si.b*255,0,255))}getHexString(e=dt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Cn.workingColorSpace){Cn.workingToColorSpace(Si.copy(this),t);let n=Si.r,r=Si.g,i=Si.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Cn.workingColorSpace){return Cn.workingToColorSpace(Si.copy(this),t),e.r=Si.r,e.g=Si.g,e.b=Si.b,e}getStyle(e=dt){Cn.workingToColorSpace(Si.copy(this),e);let t=Si.r,n=Si.g,r=Si.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+t,yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yi),e.getHSL(bi),yi.s===0&&(yi.h=bi.h),bi.s===0&&(bi.h=yi.h);let n=un(yi.h,bi.h,t),r=un(yi.s,bi.s,t),i=un(yi.l,bi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Si=new U;U.NAMES=vi;var Ci=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new U(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},wi=class extends mi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sr,this.environmentIntensity=1,this.environmentRotation=new Sr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ti=new H,Ei=new H,ea=new H,ta=new H,na=new H,ra=new H,ia=new H,aa=new H,oa=new H,sa=new H,ca=new sr,la=new sr,ua=new sr,da=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ti.subVectors(e,t),r.cross(Ti);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ti.subVectors(r,t),Ei.subVectors(n,t),ea.subVectors(e,t);let a=Ti.dot(Ti),o=Ti.dot(Ei),s=Ti.dot(ea),c=Ei.dot(Ei),l=Ei.dot(ea),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ta)!==null&&ta.x>=0&&ta.y>=0&&ta.x+ta.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ta)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ta.x),s.addScaledVector(a,ta.y),s.addScaledVector(o,ta.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ca.setScalar(0),la.setScalar(0),ua.setScalar(0),ca.fromBufferAttribute(e,t),la.fromBufferAttribute(e,n),ua.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ca,i.x),a.addScaledVector(la,i.y),a.addScaledVector(ua,i.z),a}static isFrontFacing(e,t,n,r){return Ti.subVectors(n,t),Ei.subVectors(e,t),Ti.cross(Ei).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Ti.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;na.subVectors(r,n),ra.subVectors(i,n),aa.subVectors(e,n);let s=na.dot(aa),c=ra.dot(aa);if(s<=0&&c<=0)return t.copy(n);oa.subVectors(e,r);let l=na.dot(oa),u=ra.dot(oa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(na,a);sa.subVectors(e,i);let f=na.dot(sa),p=ra.dot(sa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ra,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ia.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ia,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(na,a).addScaledVector(ra,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fa=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ma.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ma.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ma.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ma):ma.fromBufferAttribute(r,t),ma.applyMatrix4(e.matrixWorld),this.expandByPoint(ma);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ha.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ha.copy(e.boundingBox)),ha.applyMatrix4(e.matrixWorld),this.union(ha)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ma),ma.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Sa),Ca.subVectors(this.max,Sa),ga.subVectors(e.a,Sa),_a.subVectors(e.b,Sa),va.subVectors(e.c,Sa),!eo(Ea,ga,_a,va,Ca)))return!1;ya.subVectors(_a,ga),ba.subVectors(va,_a),xa.subVectors(ga,va);let t=[0,-ya.z,ya.y,0,-ba.z,ba.y,0,-xa.z,xa.y,ya.z,0,-ya.x,ba.z,0,-ba.x,xa.z,0,-xa.x,-ya.y,ya.x,0,-ba.y,ba.x,0,-xa.y,xa.x,0];return eo(t,ga,_a,va,Ca)?(wa.crossVectors(ya,ba),t=[wa.x,wa.y,wa.z],eo(t,ga,_a,va,Ca)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ma).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ma).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(pa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pa=[new H,new H,new H,new H,new H,new H,new H,new H],ma=new H,ha=new fa,ga=new H,_a=new H,va=new H,ya=new H,ba=new H,xa=new H,Sa=new H,Ca=new H,wa=new H,Ta=new H,Ea=[1,0,0,0,1,0,0,0,1];function eo(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ta.fromArray(e,a);let o=i.x*Math.abs(Ta.x)+i.y*Math.abs(Ta.y)+i.z*Math.abs(Ta.z),s=t.dot(Ta),c=n.dot(Ta),l=r.dot(Ta);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var to=new H,no=new V,ro=0,io=class extends tn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ro++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=gt,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:fn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXY(t,no.x,no.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXYZ(t,to.x,to.y,to.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix4(e),this.setXYZ(t,to.x,to.y,to.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyNormalMatrix(e),this.setXYZ(t,to.x,to.y,to.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.transformDirection(e),this.setXYZ(t,to.x,to.y,to.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?pn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?mn(e,this.array):Math.round(e*t)}},ao=class extends io{constructor(e,t,n){super(new Uint16Array(e),t,n)}},oo=class extends io{constructor(e,t,n){super(new Uint32Array(e),t,n)}},so=class extends io{constructor(e,t,n){super(new Float32Array(e),t,n)}},co=new fa,lo=new H,uo=new H,fo=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?co.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lo.subVectors(e,this.center);let t=lo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(lo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lo.copy(e.center).add(uo)),this.expandByPoint(lo.copy(e.center).sub(uo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},po=0,mo=new fr,ho=new mi,go=new H,_o=new fa,vo=new fa,yo=new H,bo=new H,xo=new H,So=class e extends tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:po++}),this.uuid=sn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(vt(e)?oo:ao)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new yn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mo.makeRotationFromQuaternion(e),this.applyMatrix4(mo),this}rotateX(e){return mo.makeRotationX(e),this.applyMatrix4(mo),this}rotateY(e){return mo.makeRotationY(e),this.applyMatrix4(mo),this}rotateZ(e){return mo.makeRotationZ(e),this.applyMatrix4(mo),this}translate(e,t,n){return mo.makeTranslation(e,t,n),this.applyMatrix4(mo),this}scale(e,t,n){return mo.makeScale(e,t,n),this.applyMatrix4(mo),this}lookAt(e){return ho.lookAt(e),ho.updateMatrix(),this.applyMatrix4(ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(go).negate(),this.translate(go.x,go.y,go.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new so(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_o.setFromBufferAttribute(n),this.morphTargetsRelative?(bo.addVectors(this.boundingBox.min,_o.min),xo.addVectors(this.boundingBox.max,_o.max),this.boundingBox.expandByPoint(bo),this.boundingBox.expandByPoint(xo)):(this.boundingBox.expandByPoint(_o.min),this.boundingBox.expandByPoint(_o.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(_o.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vo.setFromBufferAttribute(n),this.morphTargetsRelative?(bo.addVectors(_o.min,vo.min),xo.addVectors(_o.max,vo.max),_o.expandByPoint(bo),_o.expandByPoint(xo)):(_o.expandByPoint(vo.min),_o.expandByPoint(vo.max))}_o.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)yo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(yo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)yo.fromBufferAttribute(a,t),o&&(go.fromBufferAttribute(e,t),yo.add(go)),r=Math.max(r,n.distanceToSquared(yo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new io(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new io(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yo.fromBufferAttribute(e,t),yo.normalize(),e.setXYZ(t,yo.x,yo.y,yo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new io(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Co=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=gt,this.updateRanges=[],this.version=0,this.uuid=sn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=wo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=wo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function wo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=sn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var To=new H,Eo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:fn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)To.fromBufferAttribute(this,t),To.applyMatrix4(e),this.setXYZ(t,To.x,To.y,To.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)To.fromBufferAttribute(this,t),To.applyNormalMatrix(e),this.setXYZ(t,To.x,To.y,To.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)To.fromBufferAttribute(this,t),To.transformDirection(e),this.setXYZ(t,To.x,To.y,To.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Ct(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new io(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ct(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?pn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?mn(e,this.data.array):Math.round(e*t)}},es=new H,ts=new H,ns=new yn,rs=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=es.subVectors(n,t).cross(ts.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(es),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ns.getNormalMatrix(e),r=this.coplanarPoint(es).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},is=0,as=class extends tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:is++}),this.uuid=sn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ht,this.stencilZFail=ht,this.stencilZPass=ht,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new rs().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},os=class extends as{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ss,cs=new H,ls=new H,us=new H,ds=new V,fs=new V,ps=new fr,ms=new H,hs=new H,gs=new H,_s=new V,vs=new V,ys=new V,bs=class extends mi{constructor(e=new os){if(super(),this.isSprite=!0,this.type=`Sprite`,ss===void 0){ss=new So;let e=new Co(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);ss.setIndex([0,1,2,0,2,3]),ss.setAttribute(`position`,new Eo(e,3,0,!1)),ss.setAttribute(`uv`,new Eo(e,2,3,!1))}this.geometry=ss,this.material=e,this.center=new V(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&B(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ls.setFromMatrixScale(this.matrixWorld),ps.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),us.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ls.multiplyScalar(-us.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;xs(ms.set(-.5,-.5,0),us,a,ls,r,i),xs(hs.set(.5,-.5,0),us,a,ls,r,i),xs(gs.set(.5,.5,0),us,a,ls,r,i),_s.set(0,0),vs.set(1,0),ys.set(1,1);let o=e.ray.intersectTriangle(ms,hs,gs,!1,cs);if(o===null&&(xs(hs.set(-.5,.5,0),us,a,ls,r,i),vs.set(0,1),(o=e.ray.intersectTriangle(ms,gs,hs,!1,cs))===null))return;let s=e.ray.origin.distanceTo(cs);s<e.near||s>e.far||t.push({distance:s,point:cs.clone(),uv:da.getInterpolation(cs,ms,hs,gs,_s,vs,ys,new V),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function xs(e,t,n,r,i,a){ds.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?fs.copy(ds):(fs.x=a*ds.x-i*ds.y,fs.y=i*ds.x+a*ds.y),e.copy(t),e.x+=fs.x,e.y+=fs.y,e.applyMatrix4(ps)}var Ss=new H,Cs=new H,ws=new H,Ts=new H,Es=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ss)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ss.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ss.copy(this.origin).addScaledVector(this.direction,t),Ss.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Cs.copy(e).add(t).multiplyScalar(.5),ws.copy(t).sub(e).normalize(),Ts.copy(this.origin).sub(Cs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ws),o=Ts.dot(this.direction),s=-Ts.dot(ws),c=Ts.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Cs).addScaledVector(ws,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ss.subVectors(e.center,this.origin);let n=Ss.dot(this.direction),r=Ss.dot(Ss)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ss)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let N=S/w,P=C/w,F=1/w,I=T-N*D,te=E-P*D,ne=O-N*A,re=k-P*A,ie=ee-N*M,ae=j-P*M,oe=ie*re-ae*ne,se=I*ae-te*ie,ce=ne*te-re*I;if(r){if(oe<0||se<0||ce<0)return null}else if((oe<0||se<0||ce<0)&&(oe>0||se>0||ce>0))return null;let le=oe+se+ce;if(le===0)return null;let ue=F*(oe*D+se*A+ce*M);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ec=class extends as{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},tc=new fr,nc=new Es,rc=new fo,ic=new H,ac=new H,oc=new H,sc=new H,cc=new H,lc=new H,uc=new H,dc=new V,fc=new V,pc=new V,mc=new sr,hc=new sr,gc=new H,_c=new H,W=class extends mi{constructor(e=new So,t=new ec){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){hc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(mc.fromBufferAttribute(a[e],t),o?hc.addScaledVector(mc,r):hc.addScaledVector(mc.sub(n),r))}n.add(hc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rc.copy(n.boundingSphere),rc.applyMatrix4(i),nc.copy(e.ray).recast(e.near),rc.containsPoint(nc.origin)===!1&&(nc.intersectSphere(rc,ic)===null||nc.origin.distanceToSquared(ic)>(e.far-e.near)**2)||(tc.copy(i).invert(),nc.copy(e.ray).applyMatrix4(tc),(n.boundingBox===null||nc.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,nc)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=yc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=yc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=yc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=yc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function vc(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;_c.copy(s),_c.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(_c);return c<n.near||c>n.far?null:{distance:c,point:_c.clone(),object:e}}function yc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ac),e.getVertexAttribute(`position`,c,oc),e.getVertexAttribute(`position`,l,sc);let u=vc(e,t,n,r,ac,oc,sc,gc);if(u){let t=new H;da.getBarycoord(gc,ac,oc,sc,t),i&&(e.getVertexAttribute(`uv`,s,dc),e.getVertexAttribute(`uv`,c,fc),e.getVertexAttribute(`uv`,l,pc),u.uv=new V().addScaledVector(dc,t.x).addScaledVector(fc,t.y).addScaledVector(pc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,dc),e.getVertexAttribute(`uv1`,c,fc),e.getVertexAttribute(`uv1`,l,pc),u.uv1=new V().addScaledVector(dc,t.x).addScaledVector(fc,t.y).addScaledVector(pc,t.z)),o&&(e.getVertexAttribute(`normal`,s,cc),e.getVertexAttribute(`normal`,c,lc),e.getVertexAttribute(`normal`,l,uc),u.normal=new H().addScaledVector(cc,t.x).addScaledVector(lc,t.y).addScaledVector(uc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new H,materialIndex:0};da.getNormal(ac,oc,sc,n.normal),u.face=n,u.barycoord=t}return u}var bc=new sr,xc=new sr,Sc=new sr,Cc=new sr,wc=new sr,Tc=new H,Ec=new fo,el=new fr,tl=new Es,nl=class extends W{constructor(t,n){super(t,n),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=e,this.bindMatrix=new fr,this.bindMatrixInverse=new fr,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new fa),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Tc),this.boundingBox.expandByPoint(Tc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fo),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Tc),this.boundingSphere.expandByPoint(Tc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ec.copy(this.boundingSphere),Ec.applyMatrix4(r),e.ray.intersectsSphere(Ec)!==!1&&(el.copy(r).invert(),tl.copy(e.ray).applyMatrix4(el),this.boundingBox===null||tl.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,tl))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(wc.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,wc),n.x=wc.x,n.y=wc.y,n.z=wc.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new sr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():z(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;xc.fromBufferAttribute(r.attributes.skinIndex,e),Sc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(bc.copy(t),t.set(0,0,0,0)):(bc.set(t.x,t.y,t.z,1),t.set(0,0,0)),bc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=Sc.getComponent(e);if(r!==0){let i=xc.getComponent(e);Cc.copy(bc).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(Cc,r)}}return t.isVector4&&(t.w=bc.w),t.applyMatrix4(this.bindMatrixInverse)}},rl=class extends mi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},il=class extends or{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},al=new fr,ol=new fr,sl=class e{constructor(e=[],t=[]){this.uuid=sn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){z(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new fr)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new fr;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:ol;al.multiplyMatrices(i,t[r]),al.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new il(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(z(`Skeleton: No bone found with UUID:`,r),i=new rl),this.bones.push(i),this.boneInverses.push(new fr().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},cl=class extends io{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ll=new fr,ul=new fr,dl=[],fl=new fa,pl=new fr,ml=new W,hl=new fo,gl=class extends W{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,pl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ll),fl.copy(e.boundingBox).applyMatrix4(ll),this.boundingBox.union(fl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ll),hl.copy(e.boundingSphere).applyMatrix4(ll),this.boundingSphere.union(hl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ml.geometry=this.geometry,ml.material=this.material,ml.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hl.copy(this.boundingSphere),hl.applyMatrix4(n),e.ray.intersectsSphere(hl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ll),ul.multiplyMatrices(n,ll),ml.matrixWorld=ul,ml.raycast(e,dl);for(let e=0,n=dl.length;e<n;e++){let n=dl[e];n.instanceId=i,n.object=this,t.push(n)}dl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new cl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new il(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_l=new fo,vl=new V(.5,.5),yl=new H,bl=class{constructor(e=new rs,t=new rs,n=new rs,r=new rs,i=new rs,a=new rs){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_t,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_l.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_l.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_l)}intersectsSprite(e){return _l.center.set(0,0,0),_l.radius=.7071067811865476+vl.distanceTo(e.center),_l.applyMatrix4(e.matrixWorld),this.intersectsSphere(_l)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(yl.x=r.normal.x>0?e.max.x:e.min.x,yl.y=r.normal.y>0?e.max.y:e.min.y,yl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(yl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xl=new fr,Sl=class e{constructor(){this.coordinateSystem=_t,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];xl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new bl),n[e].setFromProjectionMatrix(xl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new bl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Cl=class extends as{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},wl=new H,Tl=new H,El=new fr,eu=new Es,tu=new fo,nu=new H,ru=new H,iu=class extends mi{constructor(e=new So,t=new Cl){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)wl.fromBufferAttribute(t,e-1),Tl.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=wl.distanceTo(Tl);e.setAttribute(`lineDistance`,new so(n,1))}else z(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tu.copy(n.boundingSphere),tu.applyMatrix4(r),tu.radius+=i,e.ray.intersectsSphere(tu)===!1)return;El.copy(r).invert(),eu.copy(e.ray).applyMatrix4(El);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=au(this,e,eu,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=au(this,e,eu,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=au(this,e,eu,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=au(this,e,eu,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function au(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(wl.fromBufferAttribute(s,i),Tl.fromBufferAttribute(s,a),n.distanceSqToSegment(wl,Tl,nu,ru)>r)return;nu.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(nu);if(!(c<t.near||c>t.far))return{distance:c,point:ru.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var ou=new H,su=new H,cu=class extends iu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)ou.fromBufferAttribute(t,e),su.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+ou.distanceTo(su);e.setAttribute(`lineDistance`,new so(n,1))}else z(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},lu=class extends as{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},uu=new fr,du=new Es,fu=new fo,pu=new H,mu=class extends mi{constructor(e=new So,t=new lu){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fu.copy(n.boundingSphere),fu.applyMatrix4(r),fu.radius+=i,e.ray.intersectsSphere(fu)===!1)return;uu.copy(r).invert(),du.copy(e.ray).applyMatrix4(uu);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);pu.fromBufferAttribute(l,n),hu(pu,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)pu.fromBufferAttribute(l,a),hu(pu,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function hu(e,t,n,r,i,a,o){let s=du.distanceSqToPoint(e);if(s<n){let n=new H;du.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var gu=class extends or{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_u=class extends or{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},vu=class extends or{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},yu=class extends vu{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},bu=class extends or{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xu=class e extends So{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new so(c,3)),this.setAttribute(`normal`,new so(l,3)),this.setAttribute(`uv`,new so(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Su=class e extends So{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new V;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new so(a,3)),this.setAttribute(`normal`,new so(o,3)),this.setAttribute(`uv`,new so(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Cu=class e extends So{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new so(u,3)),this.setAttribute(`normal`,new so(d,3)),this.setAttribute(`uv`,new so(f,2));function _(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wu=class e extends Cu{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Tu=class e extends So{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new so(i,3)),this.setAttribute(`normal`,new so(i.slice(),3)),this.setAttribute(`uv`,new so(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Eu=new H,ed=new H,td=new H,nd=new da,rd=class extends So{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=1e4,r=Math.cos(an*t),i=e.getIndex(),a=e.getAttribute(`position`),o=i?i.count:a.count,s=[0,0,0],c=[`a`,`b`,`c`],l=[,,,],u=new Map,d=[];for(let e=0;e<o;e+=3){i?(s[0]=i.getX(e),s[1]=i.getX(e+1),s[2]=i.getX(e+2)):(s[0]=e,s[1]=e+1,s[2]=e+2);let{a:t,b:o,c:f}=nd;if(t.fromBufferAttribute(a,s[0]),o.fromBufferAttribute(a,s[1]),f.fromBufferAttribute(a,s[2]),nd.getNormal(td),l[0]=`${Math.round(t.x*n)},${Math.round(t.y*n)},${Math.round(t.z*n)}`,l[1]=`${Math.round(o.x*n)},${Math.round(o.y*n)},${Math.round(o.z*n)}`,l[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,l[0]!==l[1]&&l[1]!==l[2]&&l[2]!==l[0])for(let e=0;e<3;e++){let t=(e+1)%3,n=l[e],i=l[t],a=nd[c[e]],o=nd[c[t]],f=`${n}_${i}`,p=`${i}_${n}`,m=u.get(p);m?(td.dot(m.normal)<=r&&(d.push(a.x,a.y,a.z),d.push(o.x,o.y,o.z)),u.set(p,null)):u.has(f)||u.set(f,{index0:s[e],index1:s[t],normal:td.clone()})}}for(let e of u.values())if(e){let{index0:t,index1:n}=e;Eu.fromBufferAttribute(a,t),ed.fromBufferAttribute(a,n),d.push(Eu.x,Eu.y,Eu.z),d.push(ed.x,ed.y,ed.z)}this.setAttribute(`position`,new so(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},id=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){z(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new V:new H);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],i=[],a=[],o=new H,s=new fr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new H)}i[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(cn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(cn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ad=class extends id{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new V){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},od=class extends ad{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function sd(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var cd=new H,ld=new H,ud=new sd,dd=new sd,fd=new sd,pd=class extends id{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(ld.subVectors(r[0],r[1]).add(r[0]),c=ld);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(cd.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=cd),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ud.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),dd.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),fd.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ud.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),dd.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),fd.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ud.calc(s),dd.calc(s),fd.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function md(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function hd(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function gd(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var _d=class extends id{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(gd(e,r.x,i.x,a.x,o.x),gd(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vd=class extends id{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(gd(e,r.x,i.x,a.x,o.x),gd(e,r.y,i.y,a.y,o.y),gd(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yd=class extends id{constructor(e=new V,t=new V){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bd=class extends id{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xd=class extends id{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(hd(e,r.x,i.x,a.x),hd(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sd=class extends id{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(hd(e,r.x,i.x,a.x),hd(e,r.y,i.y,a.y),hd(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cd=class extends id{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new V){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(md(o,s.x,c.x,l.x,u.x),md(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this}},wd=Object.freeze({__proto__:null,ArcCurve:od,CatmullRomCurve3:pd,CubicBezierCurve:_d,CubicBezierCurve3:vd,EllipseCurve:ad,LineCurve:yd,LineCurve3:bd,QuadraticBezierCurve:xd,QuadraticBezierCurve3:Sd,SplineCurve:Cd}),Td=class extends id{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new wd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new wd[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Ed=class extends Td{constructor(e){super(),this.type=`Path`,this.currentPoint=new V,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new yd(this.currentPoint.clone(),new V(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new xd(this.currentPoint.clone(),new V(e,t),new V(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new _d(this.currentPoint.clone(),new V(e,t),new V(n,r),new V(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Cd([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new ad(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ef=class extends Ed{constructor(e){super(e),this.uuid=sn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Ed().fromJSON(n))}return this}};function tf(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=nf(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=uf(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return af(a,o,n,s,c,l,0),o}function nf(e,t,n,r,i){let a;if(i===sp(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=ip(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=ip(i/r|0,e[i],e[i+1],a);return a&&Cf(a,a.next)&&(ap(a),a=a.next),a}function rf(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Cf(n,n.next)||Sf(n.prev,n,n.next)===0)){if(ap(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function af(e,t,n,r,i,a,o){if(!e)return;!o&&a&&hf(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?sf(e,r,i,a):of(e))t.push(c.i,e.i,l.i),ap(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=cf(rf(e),t),af(e,t,n,r,i,a,2)):o===2&&lf(e,t,n,r,i,a):af(rf(e),t,n,r,i,a,1);break}}}function of(e){let t=e.prev,n=e,r=e.next;if(Sf(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&bf(i,s,a,c,o,l,m.x,m.y)&&Sf(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function sf(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Sf(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=_f(p,m,t,n,r),v=_f(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&bf(s,u,c,d,l,f,y.x,y.y)&&Sf(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&bf(s,u,c,d,l,f,b.x,b.y)&&Sf(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&bf(s,u,c,d,l,f,y.x,y.y)&&Sf(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&bf(s,u,c,d,l,f,b.x,b.y)&&Sf(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function cf(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Cf(r,i)&&wf(r,n,n.next,i)&&tp(r,i)&&tp(i,r)&&(t.push(r.i,n.i,i.i),ap(n),ap(n.next),n=e=i),n=n.next}while(n!==e);return rf(n)}function lf(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&xf(o,e)){let s=rp(o,e);o=rf(o,o.next),s=rf(s,s.next),af(o,t,n,r,i,a,0),af(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function uf(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=nf(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(vf(o))}i.sort(df);for(let e=0;e<i.length;e++)n=ff(i[e],n);return n}function df(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function ff(e,t){let n=pf(e,t);if(!n)return t;let r=rp(n,e);return rf(r,r.next),rf(n,n.next)}function pf(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Cf(e,n))return n;do{if(Cf(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&yf(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);tp(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&mf(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function mf(e,t){return Sf(e.prev,e,t.prev)<0&&Sf(t.next,e,e.next)<0}function hf(e,t,n,r){let i=e;do i.z===0&&(i.z=_f(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,gf(i)}function gf(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function _f(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function vf(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function yf(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function bf(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&yf(e,t,n,r,i,a,o,s)}function xf(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!ep(e,t)&&(tp(e,t)&&tp(t,e)&&np(e,t)&&(Sf(e.prev,e,t.prev)||Sf(e,t.prev,t))||Cf(e,t)&&Sf(e.prev,e,e.next)>0&&Sf(t.prev,t,t.next)>0)}function Sf(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Cf(e,t){return e.x===t.x&&e.y===t.y}function wf(e,t,n,r){let i=Ef(Sf(e,t,n)),a=Ef(Sf(e,t,r)),o=Ef(Sf(n,r,e)),s=Ef(Sf(n,r,t));return!!(i!==a&&o!==s||i===0&&Tf(e,n,t)||a===0&&Tf(e,r,t)||o===0&&Tf(n,e,r)||s===0&&Tf(n,t,r))}function Tf(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Ef(e){return e>0?1:e<0?-1:0}function ep(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&wf(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function tp(e,t){return Sf(e.prev,e,e.next)<0?Sf(e,t,e.next)>=0&&Sf(e,e.prev,t)>=0:Sf(e,t,e.prev)<0||Sf(e,e.next,t)<0}function np(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function rp(e,t){let n=op(e.i,e.x,e.y),r=op(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function ip(e,t,n,r){let i=op(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ap(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function op(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sp(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var cp=class{static triangulate(e,t,n=2){return tf(e,t,n)}},lp=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];up(e),dp(n,e);let a=e.length;t.forEach(up);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,dp(n,t[e]);let o=cp.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function up(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function dp(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var fp=class e extends So{constructor(e=new ef([new V(.5,.5),new V(-.5,.5),new V(-.5,-.5),new V(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new so(r,3)),this.setAttribute(`uv`,new so(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?pp:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new H,b=new H,x=new H}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;lp.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];lp.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||B(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new V(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new V(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let j=[],M,N=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);j.push(M),N=N.concat(M)}let P;if(p===0)P=lp.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);ne(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=j[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);ne(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}P=lp.triangulateShape(e,t)}let F=P.length,I=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],N[e],I):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ne(x.x,x.y,x.z)):ne(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],N[t],I):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ne(x.x,x.y,x.z)):ne(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);ne(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=j[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?ne(i.x,i.y+g[s-1].y,g[s-1].x+n):ne(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<F;e++){let n=P[e];re(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<F;e++){let n=P[e];re(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<F;e++){let t=P[e];re(t[2],t[1],t[0])}for(let e=0;e<F;e++){let t=P[e];re(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;te(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];te(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function te(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ie(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ne(e,t,n){a.push(e),a.push(t),a.push(n)}function re(e,t,i){ae(e),ae(t),ae(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);oe(o[0]),oe(o[1]),oe(o[2])}function ie(e,t,i,a){ae(e),ae(t),ae(a),ae(t),ae(i),ae(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);oe(s[0]),oe(s[1]),oe(s[3]),oe(s[1]),oe(s[2]),oe(s[3])}function ae(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function oe(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return mp(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new wd[i.type]().fromJSON(i)),new e(r,t.options)}},pp={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new V(a,o),new V(s,c),new V(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new V(o,1-c),new V(l,1-d),new V(f,1-m),new V(h,1-_)]:[new V(s,1-c),new V(u,1-d),new V(p,1-m),new V(g,1-_)]}};function mp(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var hp=class e extends Tu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},gp=class e extends So{constructor(e=[new V(0,-.5),new V(.5,0),new V(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=cn(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new H,d=new V,f=new H,p=new H,m=new H,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new so(a,3)),this.setAttribute(`uv`,new so(o,2)),this.setAttribute(`normal`,new so(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},_p=class e extends So{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new so(p,3)),this.setAttribute(`normal`,new so(m,3)),this.setAttribute(`uv`,new so(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},vp=class e extends So{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new H,p=new V;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new so(s,3)),this.setAttribute(`normal`,new so(c,3)),this.setAttribute(`uv`,new so(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},yp=class e extends So{constructor(e=new ef([new V(0,.5),new V(-.5,-.5),new V(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new so(r,3)),this.setAttribute(`normal`,new so(i,3)),this.setAttribute(`uv`,new so(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;lp.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];lp.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=lp.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return bp(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function bp(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var xp=class e extends So{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new so(p,3)),this.setAttribute(`normal`,new so(m,3)),this.setAttribute(`uv`,new so(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Sp=class e extends So{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new so(c,3)),this.setAttribute(`normal`,new so(l,3)),this.setAttribute(`uv`,new so(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Cp(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Tp(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Tp(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function wp(e){let t={};for(let n=0;n<e.length;n++){let r=Cp(e[n]);for(let e in r)t[e]=r[e]}return t}function Tp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ep(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function em(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Cn.workingColorSpace}var tm={clone:Cp,merge:wp},nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,im=class extends as{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nm,this.fragmentShader=rm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cp(e.uniforms),this.uniformsGroups=Ep(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new sr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new yn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new fr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},am=class extends im{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},om=class extends as{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sm=class extends as{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new U(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cm=class extends as{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},lm=class extends as{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ut,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},um=class extends as{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function dm(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function fm(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var pm=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},mm=class extends pm{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ct,endingEnd:ct}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case R:i=e,o=2*t-n;break;case lt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case R:a=e,s=2*n-t;break;case lt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},hm=class extends pm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},gm=class extends pm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},_m=class extends pm{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=bm(n,t,g,y,r);i[p]=vm(x,o,_,b,m)}return i}};function vm(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ym(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function bm(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=vm(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ym(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var xm=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=dm(t,this.TimeBufferType),this.values=dm(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:dm(e.times,Array),values:dm(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),fm(e.settings)&&(n.settings={inTangents:dm(e.settings.inTangents,Array),outTangents:dm(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _m(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case at:t=this.InterpolantFactoryMethodDiscrete;break;case L:t=this.InterpolantFactoryMethodLinear;break;case ot:t=this.InterpolantFactoryMethodSmooth;break;case st:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return at;case this.InterpolantFactoryMethodLinear:return L;case this.InterpolantFactoryMethodSmooth:return ot;case this.InterpolantFactoryMethodBezier:return st}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;fm(this.settings)&&(Sm(this.settings.inTangents,e),Sm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;fm(this.settings)&&(Cm(this.settings.inTangents,e),Cm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&yt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ot,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,fm(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Sm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Cm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}xm.prototype.ValueTypeName=``,xm.prototype.TimeBufferType=Float32Array,xm.prototype.ValueBufferType=Float32Array,xm.prototype.DefaultInterpolation=L;var wm=class extends xm{constructor(e,t,n){super(e,t,n)}};wm.prototype.ValueTypeName=`bool`,wm.prototype.ValueBufferType=Array,wm.prototype.DefaultInterpolation=at,wm.prototype.InterpolantFactoryMethodLinear=void 0,wm.prototype.InterpolantFactoryMethodSmooth=void 0;var Tm=class extends xm{constructor(e,t,n,r){super(e,t,n,r)}};Tm.prototype.ValueTypeName=`color`;var Em=class extends xm{constructor(e,t,n,r){super(e,t,n,r)}};Em.prototype.ValueTypeName=`number`;var eh=class extends pm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)gn.slerpFlat(i,0,a,c-o,a,c,s);return i}},th=class extends xm{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new eh(this.times,this.values,this.getValueSize(),e)}};th.prototype.ValueTypeName=`quaternion`,th.prototype.InterpolantFactoryMethodSmooth=void 0;var nh=class extends xm{constructor(e,t,n){super(e,t,n)}};nh.prototype.ValueTypeName=`string`,nh.prototype.ValueBufferType=Array,nh.prototype.DefaultInterpolation=at,nh.prototype.InterpolantFactoryMethodLinear=void 0,nh.prototype.InterpolantFactoryMethodSmooth=void 0;var rh=class extends xm{constructor(e,t,n,r){super(e,t,n,r)}};rh.prototype.ValueTypeName=`vector`;var ih={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(ah(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!ah(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function ah(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var oh=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},sh=class{constructor(e){this.manager=e===void 0?oh:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};sh.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var ch=new WeakMap,lh=class extends sh{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=ih.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=ch.get(a);e===void 0&&(e=[],ch.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=bt(`img`);function s(){l(),t&&t(this);let n=ch.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}ch.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),ih.remove(`image:${e}`);let n=ch.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}ch.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ih.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},uh=class extends sh{constructor(e){super(e)}load(e,t,n,r){let i=new or,a=new lh(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},dh=class extends mi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},fh=class extends dh{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(mi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ph=new fr,mh=new H,hh=new H,gh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new fr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bl,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new sr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;mh.setFromMatrixPosition(e.matrixWorld),t.position.copy(mh),hh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ph.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ph,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ph)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},_h=new H,vh=new gn,yh=new H,bh=class extends mi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new fr,this.projectionMatrix=new fr,this.projectionMatrixInverse=new fr,this.coordinateSystem=_t,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_h,vh,yh),yh.x===1&&yh.y===1&&yh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_h,vh,yh.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(_h,vh,yh),yh.x===1&&yh.y===1&&yh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_h,vh,yh.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},xh=new H,Sh=new V,Ch=new V,wh=class extends bh{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=on*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(an*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return on*2*Math.atan(Math.tan(an*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xh.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xh.x,xh.y).multiplyScalar(-e/xh.z),xh.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xh.x,xh.y).multiplyScalar(-e/xh.z)}getViewSize(e,t){return this.getViewBounds(e,Sh,Ch),t.subVectors(Ch,Sh)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(an*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Th=class extends gh{constructor(){super(new wh(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=on*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Eh=class extends dh{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(mi.DEFAULT_UP),this.updateMatrix(),this.target=new mi,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Th}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},eg=class extends gh{constructor(){super(new wh(90,1,.5,500)),this.isPointLightShadow=!0}},tg=class extends dh{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new eg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ng=class extends bh{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rg=class extends gh{constructor(){super(new ng(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ig=class extends dh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(mi.DEFAULT_UP),this.updateMatrix(),this.target=new mi,this.shadow=new rg}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ag=-90,og=1,sg=class extends mi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new wh(ag,og,e,t);r.layers=this.layers,this.add(r);let i=new wh(ag,og,e,t);i.layers=this.layers,this.add(i);let a=new wh(ag,og,e,t);a.layers=this.layers,this.add(a);let o=new wh(ag,og,e,t);o.layers=this.layers,this.add(o);let s=new wh(ag,og,e,t);s.layers=this.layers,this.add(s);let c=new wh(ag,og,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},cg=class extends wh{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},lg=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=ug.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function ug(){this._document.hidden===!1&&this.reset()}var dg=RegExp(`[\\[\\]\\.:\\/]`,`g`),fg=`[^\\[\\]\\.:\\/]`,pg=`((?:WC+[\\/:])*)`.replace(`WC`,fg),mg=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,fg),hg=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,fg),gg=RegExp(`^`+pg+`([^\\[\\]:\\/]+)?`+mg+hg+`$`),_g=[`material`,`materials`,`bones`,`map`],vg=[`__proto__`,`constructor`,`prototype`],yg=class{constructor(e,t,n){let r=n||bg.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bg=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(dg,``)}static parseTrackName(e){let t=gg.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);_g.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(vg.includes(r)||vg.includes(n.objectIndex)||vg.includes(i)||vg.includes(a)){B(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){B(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bg.Composite=yg,bg.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},bg.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},bg.prototype.GetterByBindingType=[bg.prototype._getValue_direct,bg.prototype._getValue_array,bg.prototype._getValue_arrayElement,bg.prototype._getValue_toArray],bg.prototype.SetterByBindingTypeAndVersioning=[[bg.prototype._setValue_direct,bg.prototype._setValue_direct_setNeedsUpdate,bg.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bg.prototype._setValue_array,bg.prototype._setValue_array_setNeedsUpdate,bg.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bg.prototype._setValue_arrayElement,bg.prototype._setValue_arrayElement_setNeedsUpdate,bg.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bg.prototype._setValue_fromArray,bg.prototype._setValue_fromArray_setNeedsUpdate,bg.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function xg(e,t,n,r){let i=Sg(r);switch(n){case C:return e*t;case O:case k:return e*t/i.components*i.byteLength;case A:case ee:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case j:return e*t*4/i.components*i.byteLength;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case P:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case te:case re:return Math.max(e,16)*Math.max(t,8)/4;case I:case ne:return Math.max(e,8)*Math.max(t,8)/2;case ie:case ae:case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case oe:case le:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Te:case Ee:case et:return Math.ceil(e/4)*Math.ceil(t/4)*16;case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Sg(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Cg(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function wg(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var Tg={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Eg=class extends lr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new gu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new xu(5,5,5),i=new im({name:`CubemapFromEquirect`,uniforms:Cp(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new W(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new sg(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},e_=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new sg(1,10,null),this._boxMesh=new W(new xu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=i_(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=r_(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=i_(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=r_(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function t_(e,t,n){return new Eg(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:ft,depthBuffer:n})}function n_(e,t,n){return new im({name:e,uniforms:t,vertexShader:Tg.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function r_(e){return n_(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function i_(e){return n_(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var a_=256,o_=256,s_=512,c_=class{constructor(e){this._cubeMapGenerator=new e_(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(dn(6/i),16),a_),o=Math.min(2*a,o_),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=t_(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=l_());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(dn(n),o_),s_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=t_(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function l_(){return n_(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var G={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new yn},alphaMap:{value:null},alphaMapTransform:{value:new yn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yn}},envmap:{envMap:{value:null},envMapRotation:{value:new yn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yn},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yn},alphaTest:{value:0},uvTransform:{value:new yn}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yn},alphaMap:{value:null},alphaMapTransform:{value:new yn},alphaTest:{value:0}}},u_={basic:{uniforms:wp([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:Tg.meshbasic_vert,fragmentShader:Tg.meshbasic_frag},lambert:{uniforms:wp([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:Tg.meshlambert_vert,fragmentShader:Tg.meshlambert_frag},phong:{uniforms:wp([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Tg.meshphong_vert,fragmentShader:Tg.meshphong_frag},standard:{uniforms:wp([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tg.meshphysical_vert,fragmentShader:Tg.meshphysical_frag},toon:{uniforms:wp([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new U(0)}}]),vertexShader:Tg.meshtoon_vert,fragmentShader:Tg.meshtoon_frag},matcap:{uniforms:wp([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:Tg.meshmatcap_vert,fragmentShader:Tg.meshmatcap_frag},points:{uniforms:wp([G.points,G.fog]),vertexShader:Tg.points_vert,fragmentShader:Tg.points_frag},dashed:{uniforms:wp([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tg.linedashed_vert,fragmentShader:Tg.linedashed_frag},depth:{uniforms:wp([G.common,G.displacementmap]),vertexShader:Tg.depth_vert,fragmentShader:Tg.depth_frag},normal:{uniforms:wp([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:Tg.meshnormal_vert,fragmentShader:Tg.meshnormal_frag},sprite:{uniforms:wp([G.sprite,G.fog]),vertexShader:Tg.sprite_vert,fragmentShader:Tg.sprite_frag},background:{uniforms:{uvTransform:{value:new yn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tg.background_vert,fragmentShader:Tg.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yn}},vertexShader:Tg.backgroundCube_vert,fragmentShader:Tg.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tg.cube_vert,fragmentShader:Tg.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tg.equirect_vert,fragmentShader:Tg.equirect_frag},distance:{uniforms:wp([G.common,G.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tg.distance_vert,fragmentShader:Tg.distance_frag},shadow:{uniforms:wp([G.lights,G.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:Tg.shadow_vert,fragmentShader:Tg.shadow_frag}};u_.physical={uniforms:wp([u_.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yn},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new yn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yn},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yn},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yn},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yn},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yn}}]),vertexShader:Tg.meshphysical_vert,fragmentShader:Tg.meshphysical_frag};var d_={r:0,b:0,g:0},f_=new fr,p_=new yn;p_.set(-1,0,0,0,1,0,0,0,1);function m_(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new c_(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(d_,em(e)),n.buffers.color.setClear(d_.r,d_.g,d_.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new W(new xu(1,1,1),new im({name:`BackgroundCubeMaterial`,uniforms:Cp(u_.backgroundCube.uniforms),vertexShader:u_.backgroundCube.vertexShader,fragmentShader:u_.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(f_.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(p_),l.material.toneMapped=Cn.getTransfer(i.colorSpace)!==mt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new W(new _p(2,2),new im({name:`BackgroundMaterial`,uniforms:Cp(u_.background.uniforms),vertexShader:u_.background.vertexShader,fragmentShader:u_.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Cn.getTransfer(i.colorSpace)!==mt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function h_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function g_(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function __(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(z(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function v_(e){let t=this,n=null,r=0,i=!1,a=!1,o=new rs,s=new yn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var y_=256,b_=3,x_=20,S_=256,C_=16,w_=3,T_=new H,E_=new U,e1=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new e_(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=T_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(E_));let h=new sg(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(y_,dn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?y_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=t_(e,!1,!1),n=Math.log2(e)-b_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=t_(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=t1(),this._integrationMaterial=n1());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/C_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-w_)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(S_*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=r1());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function t1(){return n_(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${S_}u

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
	`)}function n1(){return n_(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:C_}},`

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
	`)}function r1(){return n_(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${x_}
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
	`)}function i1(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Eg(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new e1(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new e1(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function a1(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Tt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function o1(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?oo:ao)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function s1(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function c1(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}}}function l1(e,t,n){let r=new WeakMap,i=new sr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new ur(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new V(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function u1(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var d1={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function f1(e,t,n,r,i,a){let o=new lr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new So;u.setAttribute(`position`,new so([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new so([0,2,0,0,2,0],2));let d=new am({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new W(u,d),p=new ng(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new lr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new lr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new vu(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Cn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=d1[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var p1=new or,m1=new vu(1,1),h1=new yu(1),g1=new ur,_1=new dr,v1=new gu,y1=[],b1=[],x1=new Float32Array(16),S1=new Float32Array(9),C1=new Float32Array(4);function w1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=y1[i];if(a===void 0&&(a=new Float32Array(i),y1[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function T1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function E1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function e0(e,t){let n=b1[t];n===void 0&&(n=new Int32Array(t),b1[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function t0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function n0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(T1(n,t))return;e.uniform2fv(this.addr,t),E1(n,t)}}function r0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(T1(n,t))return;e.uniform3fv(this.addr,t),E1(n,t)}}function i0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(T1(n,t))return;e.uniform4fv(this.addr,t),E1(n,t)}}function a0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(T1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),E1(n,t)}else{if(T1(n,r))return;C1.set(r),e.uniformMatrix2fv(this.addr,!1,C1),E1(n,r)}}function o0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(T1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),E1(n,t)}else{if(T1(n,r))return;S1.set(r),e.uniformMatrix3fv(this.addr,!1,S1),E1(n,r)}}function s0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(T1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),E1(n,t)}else{if(T1(n,r))return;x1.set(r),e.uniformMatrix4fv(this.addr,!1,x1),E1(n,r)}}function c0(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function l0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(T1(n,t))return;e.uniform2iv(this.addr,t),E1(n,t)}}function u0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(T1(n,t))return;e.uniform3iv(this.addr,t),E1(n,t)}}function d0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(T1(n,t))return;e.uniform4iv(this.addr,t),E1(n,t)}}function f0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function p0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(T1(n,t))return;e.uniform2uiv(this.addr,t),E1(n,t)}}function m0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(T1(n,t))return;e.uniform3uiv(this.addr,t),E1(n,t)}}function h0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(T1(n,t))return;e.uniform4uiv(this.addr,t),E1(n,t)}}function g0(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function _0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?g0(m1):p1,n.setTexture2D(t||a,i)}function v0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||_1,i)}function y0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?g0(h1):v1,n.setTextureCube(t||a,i)}function b0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||g1,i)}function x0(e){switch(e){case 5126:return t0;case 35664:return n0;case 35665:return r0;case 35666:return i0;case 35674:return a0;case 35675:return o0;case 35676:return s0;case 5124:case 35670:return c0;case 35667:case 35671:return l0;case 35668:case 35672:return u0;case 35669:case 35673:return d0;case 5125:return f0;case 36294:return p0;case 36295:return m0;case 36296:return h0;case 35678:case 36198:case 36298:case 36306:case 35682:return _0;case 35679:case 36299:case 36307:return v0;case 35680:case 36300:case 36308:case 36293:return y0;case 36289:case 36303:case 36311:case 36292:return b0}}function S0(e,t){e.uniform1fv(this.addr,t)}function C0(e,t){let n=w1(t,this.size,2);e.uniform2fv(this.addr,n)}function w0(e,t){let n=w1(t,this.size,3);e.uniform3fv(this.addr,n)}function T0(e,t){let n=w1(t,this.size,4);e.uniform4fv(this.addr,n)}function E0(e,t){let n=w1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ev(e,t){let n=w1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function tv(e,t){let n=w1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function nv(e,t){e.uniform1iv(this.addr,t)}function rv(e,t){e.uniform2iv(this.addr,t)}function iv(e,t){e.uniform3iv(this.addr,t)}function av(e,t){e.uniform4iv(this.addr,t)}function ov(e,t){e.uniform1uiv(this.addr,t)}function sv(e,t){e.uniform2uiv(this.addr,t)}function cv(e,t){e.uniform3uiv(this.addr,t)}function lv(e,t){e.uniform4uiv(this.addr,t)}function uv(e,t,n){let r=this.cache,i=t.length,a=e0(n,i),o;T1(r,a)||(e.uniform1iv(this.addr,a),E1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?g0(m1):p1;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function dv(e,t,n){let r=this.cache,i=t.length,a=e0(n,i);T1(r,a)||(e.uniform1iv(this.addr,a),E1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||_1,a[e])}function fv(e,t,n){let r=this.cache,i=t.length,a=e0(n,i),o;T1(r,a)||(e.uniform1iv(this.addr,a),E1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?g0(h1):v1;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function pv(e,t,n){let r=this.cache,i=t.length,a=e0(n,i);T1(r,a)||(e.uniform1iv(this.addr,a),E1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||g1,a[e])}function mv(e){switch(e){case 5126:return S0;case 35664:return C0;case 35665:return w0;case 35666:return T0;case 35674:return E0;case 35675:return ev;case 35676:return tv;case 5124:case 35670:return nv;case 35667:case 35671:return rv;case 35668:case 35672:return iv;case 35669:case 35673:return av;case 5125:return ov;case 36294:return sv;case 36295:return cv;case 36296:return lv;case 35678:case 36198:case 36298:case 36306:case 35682:return uv;case 35679:case 36299:case 36307:return dv;case 35680:case 36300:case 36308:case 36293:return fv;case 36289:case 36303:case 36311:case 36292:return pv}}var hv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=x0(t.type)}},gv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=mv(t.type)}},_v=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},vv=/(\w+)(\])?(\[|\.)?/g;function yv(e,t){e.seq.push(t),e.map[t.id]=t}function bv(e,t,n){let r=e.name,i=r.length;for(vv.lastIndex=0;;){let a=vv.exec(r),o=vv.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){yv(n,l===void 0?new hv(s,e,t):new gv(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new _v(s),yv(n,e)),n=e}}}var xv=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);bv(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Sv(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Cv=37297,wv=0;function Tv(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Ev=new yn;function ey(e){Cn._getMatrix(Ev,Cn.workingColorSpace,e);let t=`mat3( ${Ev.elements.map(e=>e.toFixed(4))} )`;switch(Cn.getTransfer(e)){case pt:return[t,`LinearTransferOETF`];case mt:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function ty(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Tv(e.getShaderSource(t),r)}return i}var ny={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},ry=new H;function iy(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ay(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function oy(e){return e!==``}function sy(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cy(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ly=/^[ \t]*#include +<([\w\d./]+)>/gm;function uy(e){return e.replace(ly,dy)}function dy(e,t){let n=Tg[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return uy(n)}var fy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function py(e){return e.replace(fy,my)}function my(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function hy(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var gy={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},_y={302:`ENVMAP_MODE_REFRACTION`},vy={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function yy(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return gy[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:_y[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:vy[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(oy).join(`
`),p=iy(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(oy).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(oy).join(`
`)).length>0&&(g+=`
`)):(h=[hy(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(oy).join(`
`),g=[hy(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Tg.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=ny[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Tg.colorspace_pars_fragment,function(e,t){let n=ey(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Cn.getLuminanceCoefficients(ry),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ry.x.toFixed(4)}, ${ry.y.toFixed(4)}, ${ry.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(oy).join(`
`)),o=uy(o),o=sy(o,n),o=cy(o,n),s=uy(s),s=sy(s,n),s=cy(s,n),o=py(o),s=py(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Sv(i,i.VERTEX_SHADER,v),x=Sv(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ty(i,b,`vertex`),n=ty(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new xv(i,m),w=ay(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Cv)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=wv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var by=0,xy=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Sy(e),t.set(e,n)),n}},Sy=class{constructor(e){this.id=by++,this.code=e,this.usedTimes=0}};function Cy(e,t,n,r,i,a){let o=new Cr,s=new xy,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=u_[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let ee=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,I=!!x,te=I&&x.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,et=!!i.specularMap,tt=!!i.specularColorMap,nt=!!i.specularIntensityMap,rt=_e&&!!i.transmissionMap,it=_e&&!!i.thicknessMap,at=!!i.gradientMap,L=!!i.alphaMap,ot=i.alphaTest>0,st=!!i.alphaHash,ct=!!i.extensions,R=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(R=e.toneMapping);let lt=te?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ut={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Cn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&x.mapping,envMapPMREM:te,envMapMaxLod:te?lt.length-1:null,envMapSize:te?lt[0].width:null,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:ae,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:et,specularColorMap:tt,specularIntensityMap:nt,transmission:_e,transmissionMap:rt,thicknessMap:it,gradientMap:at,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:L,alphaTest:ot,alphaHash:st,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:et&&p(i.specularMap.channel),specularColorMapUv:tt&&p(i.specularColorMap.channel),specularIntensityMapUv:nt&&p(i.specularIntensityMap.channel),transmissionMapUv:rt&&p(i.transmissionMap.channel),thicknessMapUv:it&&p(i.thicknessMap.channel),alphaMapUv:L&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ae||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||L),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:R,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&Cn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&Cn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ct&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ct&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=u_[t];n=tm.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new yy(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function wy(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function Ty(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ey(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function e2(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||Ty),r.length>1&&r.sort(t||Ey),i.length>1&&i.sort(t||Ey)}}}function t2(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new e2,e.set(t,[i])):n>=r.length?(i=new e2,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function n2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new U};break;case`SpotLight`:n={position:new H,direction:new H,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function r2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var i2=0;function a2(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function o2(e){let t=new n2,n=r2(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new H,a=new fr,o=new fr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(a2);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=i2++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function s2(e){let t=new o2(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function c2(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new s2(e),t.set(n,[a])):r>=i.length?(a=new s2(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var l2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u2=`uniform sampler2D shadow_pass;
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
}`,d2=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],f2=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],p2=new fr,m2=new H,h2=new H;function g2(e,t,n){let r=new bl,a=new V,o=new V,c=new sr,l=new lm,u=new um,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new im({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:l2,fragmentShader:u2}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new So;y.setAttribute(`position`,new io(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new W(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){z(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new lr(a.x,a.y,{format:A,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new vu(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new Eg(a.x),p.map.depthTexture=new yu(a.x,h)):(p.map=new lr(a.x,a.y),p.map.depthTexture=new vu(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),m2.setFromMatrixPosition(d.matrixWorld),e.position.copy(m2),h2.copy(e.position),h2.add(d2[t]),e.up.copy(f2[t]),e.lookAt(h2),e.updateMatrixWorld(),n.makeTranslation(-m2.x,-m2.y,-m2.z),p2.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(p2,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new lr(a.x,a.y,{format:A,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function _2(e,t){let n=new function(){let t=!1,n=new sr,r=null,i=new sr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ie(e.DEPTH_TEST):ae(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=en[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ie(e.STENCIL_TEST):ae(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,ee=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),A=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(j)[1]),A=ee>=1);let M=null,N={},P=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),I=new sr().fromArray(P),te=new sr().fromArray(F);function ne(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let re={};re[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),re[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),re[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ie(e.DEPTH_TEST),r.setFunc(3),le(!1),ue(1),ie(e.CULL_FACE),ce(0);function ie(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ae(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let oe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};oe[103]=e.MIN,oe[104]=e.MAX;let se={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ce(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ae(e.BLEND),p=!1);else if(p===!1&&(ie(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(oe[n],oe[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(se[r],se[i],se[o],se[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function le(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ue(t){t===0?ae(e.CULL_FACE):(ie(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function de(t,n,i){t?(ie(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ae(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ie,disable:ae,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ce,setMaterial:function(t,a){t.side===2?ae(e.CULL_FACE):ie(e.CULL_FACE);let o=t.side===1;a&&(o=!o),le(o),t.blending===1&&t.transparent===!1?ce(0):ce(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ie(e.SAMPLE_ALPHA_TO_COVERAGE):ae(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:le,setCullFace:ue,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:de,setScissorTest:function(t){t?ie(e.SCISSOR_TEST):ae(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||re[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},scissor:function(t){I.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),I.copy(t))},viewport:function(t){te.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),te.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,I.set(0,0,e.canvas.width,e.canvas.height),te.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function v2(e,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new V,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):bt(`canvas`)}function O(e,t,n){let r=1,i=tt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.type===1015&&(u.has(`OES_texture_float_linear`)===!1||u.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function A(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(t,n,r,i,a,o=!1){if(t!==null){if(e[t]!==void 0)return e[t];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let s;i&&((s=u.get(`EXT_texture_norm16`))||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let c=n;if(n===e.RED&&(r===e.FLOAT&&(c=e.R32F),r===e.HALF_FLOAT&&(c=e.R16F),r===e.UNSIGNED_BYTE&&(c=e.R8),r===e.UNSIGNED_SHORT&&s&&(c=s.R16_EXT),r===e.SHORT&&s&&(c=s.R16_SNORM_EXT)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.R8UI),r===e.UNSIGNED_SHORT&&(c=e.R16UI),r===e.UNSIGNED_INT&&(c=e.R32UI),r===e.BYTE&&(c=e.R8I),r===e.SHORT&&(c=e.R16I),r===e.INT&&(c=e.R32I)),n===e.RG&&(r===e.FLOAT&&(c=e.RG32F),r===e.HALF_FLOAT&&(c=e.RG16F),r===e.UNSIGNED_BYTE&&(c=e.RG8),r===e.UNSIGNED_SHORT&&s&&(c=s.RG16_EXT),r===e.SHORT&&s&&(c=s.RG16_SNORM_EXT)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RG8UI),r===e.UNSIGNED_SHORT&&(c=e.RG16UI),r===e.UNSIGNED_INT&&(c=e.RG32UI),r===e.BYTE&&(c=e.RG8I),r===e.SHORT&&(c=e.RG16I),r===e.INT&&(c=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGB8UI),r===e.UNSIGNED_SHORT&&(c=e.RGB16UI),r===e.UNSIGNED_INT&&(c=e.RGB32UI),r===e.BYTE&&(c=e.RGB8I),r===e.SHORT&&(c=e.RGB16I),r===e.INT&&(c=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(c=e.RGBA16UI),r===e.UNSIGNED_INT&&(c=e.RGBA32UI),r===e.BYTE&&(c=e.RGBA8I),r===e.SHORT&&(c=e.RGBA16I),r===e.INT&&(c=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_SHORT&&s&&(c=s.RGB16_EXT),r===e.SHORT&&s&&(c=s.RGB16_SNORM_EXT),r===e.UNSIGNED_INT_5_9_9_9_REV&&(c=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(c=e.R11F_G11F_B10F)),n===e.RGBA){let t=o?pt:Cn.getTransfer(a);r===e.FLOAT&&(c=e.RGBA32F),r===e.HALF_FLOAT&&(c=e.RGBA16F),r===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT&&s&&(c=s.RGBA16_EXT),r===e.SHORT&&s&&(c=s.RGBA16_SNORM_EXT),r===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&u.get(`EXT_color_buffer_float`),c}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function P(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function F(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function I(e){ne(e.target)}function te(e){re(e.target)}function ne(e){e.removeEventListener(`dispose`,I),F(e),ie(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function re(e){e.removeEventListener(`dispose`,te),F(e),oe(e)}function ie(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ae(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ae(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function oe(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&ne(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let se=0;function ce(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function le(t,n){let r=f.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ve(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function ue(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?ye(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let de={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},fe={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},pe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function me(t,n){let r=n.magFilter,o=n.minFilter;if(n.type===1015&&n.format!==1026&&n.format!==1027&&u.has(`OES_texture_float_linear`)===!1&&((r!==1003||o!==1003&&o!==1004)&&Tt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),r=i,o=o!==1003&&o!==1006&&n.mipmaps.length>0?a:i),e.texParameteri(t,e.TEXTURE_WRAP_S,de[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,de[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,de[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,fe[r]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,fe[o]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,pe[n.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||f.get(n).__currentAnisotropy){let r=u.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,p.getMaxAnisotropy())),f.get(n).__currentAnisotropy=n.anisotropy}}}function he(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,I),P(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=ce(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ae(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ge(e,t,n){return Math.floor(Math.floor(e/n)/t)}function _e(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=ge(r.start,n.width,4),c=ge(t.start,n.width,4);r.start<=i+1&&s===c&&ge(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function ve(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=he(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=Cn.getPrimaries(Cn.workingColorSpace),r=n.colorSpace===``?null:Cn.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let c=O(n.image,!1,p.maxTextureSize);c=et(n,c);let l=m.convert(n.format,n.colorSpace),u=m.convert(n.type),f=j(n.internalFormat,l,u,n.normalized,n.colorSpace,n.isVideoTexture);me(i,n);let h,g=n.mipmaps,_=n.isVideoTexture!==!0,v=s.__version===void 0||a===!0,y=o.dataReady,x=N(n,c);if(n.isDepthTexture)f=M(n.format===D,n.type),v&&(_?d.texStorage2D(e.TEXTURE_2D,1,f,c.width,c.height):d.texImage2D(e.TEXTURE_2D,0,f,c.width,c.height,0,l,u,null));else if(n.isDataTexture){if(g.length>0){_&&v&&d.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,n=g.length;t<n;t++)h=g[t],_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,u,h.data):d.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,l,u,h.data);n.generateMipmaps=!1}else _?(v&&d.texStorage2D(e.TEXTURE_2D,x,f,c.width,c.height),y&&_e(n,c,l,u)):d.texImage2D(e.TEXTURE_2D,0,f,c.width,c.height,0,l,u,c.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){_&&v&&d.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,c.depth);for(let t=0,r=g.length;t<r;t++)if(h=g[t],n.format!==1023){if(l!==null){if(_){if(y){if(n.layerUpdates.size>0){let r=xg(h.width,h.height,n.format,n.type);for(let i of n.layerUpdates){let n=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,l,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,c.depth,l,h.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,c.depth,0,h.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,c.depth,l,u,h.data):d.texImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,c.depth,0,l,u,h.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{_&&v&&d.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],n.format===1023?_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,u,h.data):d.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,l,u,h.data):l===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,h.data):d.compressedTexImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,h.data)}}else if(n.isDataArrayTexture){if(_){if(v&&d.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,c.width,c.height,c.depth),y){if(n.layerUpdates.size>0){let t=xg(c.width,c.height,n.format,n.type);for(let r of n.layerUpdates){let n=c.data.subarray(r*t/c.data.BYTES_PER_ELEMENT,(r+1)*t/c.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,c.width,c.height,1,l,u,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,c.width,c.height,c.depth,l,u,c.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,f,c.width,c.height,c.depth,0,l,u,c.data)}else if(n.isData3DTexture)_?(v&&d.texStorage3D(e.TEXTURE_3D,x,f,c.width,c.height,c.depth),y&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,c.width,c.height,c.depth,l,u,c.data)):d.texImage3D(e.TEXTURE_3D,0,f,c.width,c.height,c.depth,0,l,u,c.data);else if(n.isFramebufferTexture){if(v){if(_)d.texStorage2D(e.TEXTURE_2D,x,f,c.width,c.height);else{let t=c.width,n=c.height;for(let r=0;r<x;r++)d.texImage2D(e.TEXTURE_2D,r,f,t,n,0,l,u,null),t>>=1,n>>=1}}}else if(n.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let r=e.canvas,i;if(r.getAttribute(`content`)!==`drawable`&&r.setAttribute(`content`,`drawable`),c.hasAttribute(`drawable`)||c.setAttribute(`drawable`,``),c.parentNode!==r){r.appendChild(c),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}try{i=r.getElementImageDefaultSize(c)}catch(e){if(e.name!==`InvalidStateError`)throw e;r.requestPaint();return}let a=Math.ceil(i.width),o=Math.ceil(i.height);if(a===0||o===0)return;(v||t.__width!==a||t.__height!==o)&&(d.texImage2D(e.TEXTURE_2D,0,e.RGBA8,a,o,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=a,t.__height=o),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,c,{width:a,height:o}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=tt(g[0]);d.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}for(let t=0,n=g.length;t<n;t++)h=g[t],_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,l,u,h):d.texImage2D(e.TEXTURE_2D,t,f,l,u,h);n.generateMipmaps=!1}else if(_){if(v){let t=tt(c);d.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}y&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,l,u,c)}else d.texImage2D(e.TEXTURE_2D,0,f,l,u,c);k(n)&&n.mipmapsAutoUpdate===!0&&A(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function ye(t,n,r){if(n.image.length!==6)return;let i=he(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=Cn.getPrimaries(Cn.workingColorSpace),s=n.colorSpace===``?null:Cn.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=O(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=et(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=j(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=N(n,h),C;if(me(e.TEXTURE_CUBE_MAP,n),n.isDepthTexture){if(v=M(n.format===D,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=tt(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}k(n)&&n.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function be(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=j(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),Ee(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,Te(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function xe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ee(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=j(a.internalFormat,o,s,a.normalized,a.colorSpace);Ee(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Se(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?ue(n.depthTexture,0):le(n.depthTexture,0);let s=a.__webglTexture,c=Te(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)Ee(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)Ee(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ce(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)Se(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Se(n.__webglFramebuffer[0],t,0):Se(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),xe(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),xe(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}let we=[];function Te(e){return Math.min(p.maxSamples,e.samples)}function Ee(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function et(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Cn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function tt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=se;return e>=p.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),se+=1,e},this.resetTextureUnits=function(){se=0},this.getTextureUnits=function(){return se},this.setTextureUnits=function(e){se=e},this.setTexture2D=le,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?ve(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?ve(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=ue,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&be(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&Ce(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,te),P(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&Ee(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=j(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=Te(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),xe(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),me(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)be(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else be(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);k(n)?A(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),me(s,i),be(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),k(i)&&A(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),me(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)be(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else be(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);k(n)?A(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&Ce(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ee(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(we.length=0,we.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&we.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,we))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Ee,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):ne(t))}C.clear(),b.clear()}}function y2(e,t){return{convert:function(n,r=``){let i,a=Cn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var b2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x2=`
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

}`,S2=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new bu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new im({vertexShader:b2,fragmentShader:x2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new W(new _p(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},C2=class extends tn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new S2,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new V,k=null,A=null,ee=new wh;ee.viewport=new sr;let j=new wh;j.viewport=new sr;let M=[ee,j],N=new cg,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new _i,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new _i,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new _i,C[e]=t),t.getHandSpace()};function I(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function te(){r.removeEventListener(`select`,I),r.removeEventListener(`selectstart`,I),r.removeEventListener(`selectend`,I),r.removeEventListener(`squeeze`,I),r.removeEventListener(`squeezestart`,I),r.removeEventListener(`squeezeend`,I),r.removeEventListener(`end`,te),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}P=null,F=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,I),r.addEventListener(`selectstart`,I),r.addEventListener(`selectend`,I),r.addEventListener(`squeeze`,I),r.addEventListener(`squeezestart`,I),r.addEventListener(`squeezeend`,I),r.addEventListener(`end`,te),r.addEventListener(`inputsourceschange`,ne),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new lr(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new vu(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new lr(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=j.near=ee.near=t,N.far=j.far=ee.far=n,(P!==N.near||F!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,F=N.far),N.layers.mask=e.layers.mask|6,ee.layers.mask=N.layers.mask&-5,j.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;re(N,i);for(let e=0;e<a.length;e++)re(a[e],i);N.projectionMatrix.copy(ee.projectionMatrix),N.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ie(e,N,i)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=on*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let ae=null,oe=new Cg;oe.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=M[n];o===void 0&&(o=new wh,o.layers.enable(n),o.viewport=new sr,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new bu,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},w2=new fr,T2=new yn;T2.set(-1,0,0,0,1,0,0,0,1);function E2(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(w2.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(T2),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,em(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function e4(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var t4=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),n4=null;function r4(){return n4===null&&(n4=new il(t4,16,16,A,_),n4.name=`DFG_LUT`,n4.minFilter=s,n4.magFilter=s,n4.wrapS=n,n4.wrapT=n,n4.generateMipmaps=!1,n4.needsUpdate=!0),n4}var i4=class{constructor(e={}){let{canvas:t=xt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:g=u}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=g,C=new Set([j,ee,k]),w=new Set([u,h,p,b,v,y]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,A=null,M=[],N=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,I=!1,te=null,ne=null,re=null,ie=null;this._outputColorSpace=dt;let ae=0,oe=0,se=null,ce=-1,le=null,ue=new sr,de=new sr,fe=null,pe=new U(0),me=0,he=t.width,ge=t.height,_e=1,ve=null,ye=null,be=new sr(0,0,he,ge),xe=new sr(0,0,he,ge),Se=!1,Ce=new bl,we=new Sl,Te=!1,Ee=!1,et=new fr,tt=new H,nt=new sr,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function at(){return se===null?_e:1}let L=n;function ot(e,n){return t.getContext(e,n)}let st,ct,R,lt,ut,ft,pt,mt,ht,gt,vt,yt,bt,St,wt,Tt,en,tn,nn,rn,an,on,sn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,un,!1),t.addEventListener(`webglcontextrestored`,dn,!1),t.addEventListener(`webglcontextcreationerror`,fn,!1),L===null){let t=`webgl2`;if((L=ot(t,e))===null)throw ot(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}cn()}catch(e){throw t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),B(`WebGLRenderer: `+e.message),e}function cn(){st=new a1(L),st.init(),an=new y2(L,st),ct=new __(L,st,e,an),R=new _2(L,st),ct.reversedDepthBuffer&&m&&R.buffers.depth.setReversed(!0),ne=L.createFramebuffer(),re=L.createFramebuffer(),ie=L.createFramebuffer(),lt=new c1(L),ut=new wy,ft=new v2(L,st,R,ut,ct,an,lt),pt=new i1(F),mt=new wg(L),on=new h_(L,mt),ht=new o1(L,mt,lt,on),gt=new u1(L,ht,mt,on,lt),tn=new l1(L,ct,ft),wt=new v_(ut),vt=new Cy(F,pt,st,ct,on,wt),yt=new E2(F,ut),bt=new t2,St=new c2(st),en=new m_(F,pt,R,gt,x,s),Tt=new g2(F,gt,ct),sn=new e4(L,lt,ct,R),nn=new g_(L,st,lt),rn=new s1(L,st,lt),lt.programs=vt.programs,F.capabilities=ct,F.extensions=st,F.properties=ut,F.renderLists=bt,F.shadowMap=Tt,F.state=R,F.info=lt}S!==1009&&(P=new f1(S,t.width,t.height,o,r,i));let ln=new C2(F,L);this.xr=ln,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=st.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=st.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(e){e!==void 0&&e!==_e&&(_e=e,this.setSize(he,ge,!1))},this.getSize=function(e){return e.set(he,ge)},this.setSize=function(e,n,r=!0){ln.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(he=e,ge=n,t.width=Math.floor(e*_e),t.height=Math.floor(n*_e),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(he*_e,ge*_e).floor()},this.setDrawingBufferSize=function(e,n,r){he=e,ge=n,_e=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}P.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ue)},this.getViewport=function(e){return e.copy(be)},this.setViewport=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),R.viewport(ue.copy(be).multiplyScalar(at()).round())},this.getScissor=function(e){return e.copy(xe)},this.setScissor=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),R.scissor(de.copy(xe).multiplyScalar(at()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(e){R.setScissorTest(Se=e)},this.setOpaqueSort=function(e){ve=e},this.setTransparentSort=function(e){ye=e},this.getClearColor=function(e){return e.copy(en.getClearColor())},this.setClearColor=function(){en.setClearColor(...arguments)},this.getClearAlpha=function(){return en.getClearAlpha()},this.setClearAlpha=function(){en.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(se!==null){let t=se.texture.format;e=C.has(t)}if(e){let e=se.texture.type,t=w.has(e),n=en.getClearColor(),r=en.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,L.clearBufferuiv(L.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,L.clearBufferiv(L.COLOR,0,E))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),te=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),P!==null&&P.dispose(),en.dispose(),bt.dispose(),St.dispose(),ft.dispose(),ut.dispose(),pt.dispose(),gt.dispose(),ht.dispose(),on.dispose(),sn.dispose(),vt.dispose(),ln.dispose(),ln.removeEventListener(`sessionstart`,V),ln.removeEventListener(`sessionend`,gn),_n.stop()};function un(e){e.preventDefault(),Ct(`WebGLRenderer: Context Lost.`),I=!0}function dn(){Ct(`WebGLRenderer: Context Restored.`),I=!1;let e=lt.autoReset,t=Tt.enabled,n=Tt.autoUpdate,r=Tt.needsUpdate,i=Tt.type;cn(),lt.autoReset=e,Tt.enabled=t,Tt.autoUpdate=n,Tt.needsUpdate=r,Tt.type=i}function fn(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pn(e){let t=e.target;t.removeEventListener(`dispose`,pn),function(e){(function(e){let t=ut.get(e).programs;t!==void 0&&(t.forEach(function(e){vt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&vt.releaseShaderCache(e)})(e),ut.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=rt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=nr(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ht.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;on.setup(i,r,s,n,c);let h,g=nn;if(c!==null&&(h=mt.get(c),(g=rn).setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*at()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*at()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(st.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?mt.get(c).bytesPerElement:1,o=ut.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function mn(e,t,n,r){te!==null&&e.isNodeMaterial&&te.setObject(r,e),Te===!0&&wt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tn(e,t,r),e.side=0,e.needsUpdate=!0,Tn(e,t,r),e.side=2):Tn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),te!==null&&te.renderStart(e,t,n),A=St.get(n),A.init(t),N.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),te!==null&&te.updateLights(A.state.lightsArray),Ee=this.localClippingEnabled,(Te=wt.init(this.clippingPlanes,Ee))===!0&&wt.setGlobalState(this.clippingPlanes,t),te!==null&&Tt.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mn(o,n,t,e),r.add(o)}else mn(i,n,t,e),r.add(i)}}),A=N.pop(),te!==null&&te.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=ut.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}st.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let hn=null;function V(){_n.stop()}function gn(){_n.start()}let _n=new Cg;_n.setAnimationLoop(function(e){hn&&hn(e)}),typeof self<`u`&&_n.setContext(self),this.setAnimationLoop=function(e){hn=e,ln.setAnimationLoop(e),e===null?_n.stop():_n.start()},ln.addEventListener(`sessionstart`,V),ln.addEventListener(`sessionend`,gn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(I===!0)return;te!==null&&te.renderStart(e,t);let n=ln.enabled===!0&&ln.isPresenting===!0,r=P!==null&&(se===null||n)&&P.begin(F,se);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ln.enabled===!0&&ln.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ln.cameraAutoUpdate===!0&&ln.updateCamera(t),t=ln.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,se),A=St.get(e,N.length),A.init(t),A.state.textureUnits=ft.getTextureUnits(),N.push(A),et.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?we.setFromArrayCamera(t):Ce.setFromProjectionMatrix(et,_t,t.reversedDepth),Ee=this.localClippingEnabled,Te=wt.init(this.clippingPlanes,Ee),O=bt.get(e,M.length),O.init(),M.push(O),this.info.render.frame++,ln.enabled===!0&&ln.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&vn(e,t,-1/0,F.sortObjects)}vn(e,t,0,F.sortObjects),O.finish(),te!==null&&te.updateLights(A.state.lightsArray),F.sortObjects===!0&&O.sort(ve,ye),(it=ln.enabled===!1||ln.isPresenting===!1||ln.hasDepthSensing()===!1)&&en.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),Te===!0&&wt.beginShadows();let i=A.state.shadowsArray;if(Tt.render(i,e,t),Te===!0&&wt.endShadows(),(r&&P.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bn(n,r,e,i[t]);it&&en.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yn(O,e,n,n.viewport)}}else r.length>0&&bn(n,r,e,t),it&&en.render(e),yn(O,e,t)}se!==null&&oe===0&&(ft.updateMultisampleRenderTarget(se),ft.updateRenderTargetMipmap(se)),r&&P.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),on.resetDefaultState(),ce=-1,le=null,N.pop(),N.length>0?(A=N[N.length-1],ft.setTextureUnits(A.state.textureUnits),Te===!0&&wt.setGlobalState(F.clippingPlanes,A.state.camera)):A=null,M.pop(),O=M.length>0?M[M.length-1]:null,te!==null&&te.renderEnd()};function vn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&nt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(et);let i=gt.update(e),a=e.material;a.visible&&O.push(e,i,a,n,nt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=gt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),nt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),nt.copy(e.boundingSphere.center)),nt.applyMatrix4(e.matrixWorld).applyMatrix4(et)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,nt.z,s,t)}}else a.visible&&O.push(e,i,a,n,nt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vn(i[e],t,n,r)}function yn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),Te===!0&&wt.setGlobalState(F.clippingPlanes,n),r&&R.viewport(ue.copy(r)),i.length>0&&xn(i,t,n),a.length>0&&xn(a,t,n),o.length>0&&xn(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function bn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=st.has(`EXT_color_buffer_half_float`)||st.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new lr(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,ct.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Cn.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||ue;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),c=F.getActiveCubeFace(),d=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(pe),(me=F.getClearAlpha())<1&&F.setClearColor(0xffffff,.5),F.clear(),it&&en.render(n);let f=F.toneMapping;F.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),Te===!0&&wt.setGlobalState(F.clippingPlanes,r),xn(e,n,r),ft.updateMultisampleRenderTarget(a),ft.updateRenderTargetMipmap(a),st.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Sn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ft.updateMultisampleRenderTarget(a),ft.updateRenderTargetMipmap(a))}F.setRenderTarget(s,c,d),F.setClearColor(pe,me),p!==void 0&&(r.viewport=p),F.toneMapping=f}function xn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Sn(o,t,n,s,l,c)}}function Sn(e,t,n,r,i,a){te!==null&&i.isNodeMaterial&&te.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function wn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tn(e,t,n){t.isScene!==!0&&(t=rt);let r=ut.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=vt.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=vt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=pt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return tr(e,s),d}else s.uniforms=vt.getUniforms(e),te!==null&&e.isNodeMaterial&&te.build(e,n,s),e.onBeforeCompile(s,F),d=vt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=wt.uniform),tr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wn(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function En(e,t,n,r,i){let a=ut.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function er(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=xv.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function tr(e,t){let n=ut.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function nr(e,t,n,r,i){t.isScene!==!0&&(t=rt),ft.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=se===null?F.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Cn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=pt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(h=F.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=ut.get(r),y=A.state.lights;if(Te===!0&&(Ee===!0||e!==le)){let t=e===le&&r.id===ce;wt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==wt.numPlanes||v.numIntersection!==wt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===wn(A.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?En(r,t,i,s,h):Tn(r,t,i),te&&r.isNodeMaterial&&te.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(R.useProgram(S.program)&&(T=w=C=!0),r.id!==ce&&(ce=r.id,w=!0),C||le!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(L,`projectionMatrix`,e.projectionMatrix),E.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(L,tt.setFromMatrixPosition(e.matrixWorld)),ct.logarithmicDepthBuffer&&E.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(L,`sunShadowMap`,y.state.sunShadowMap,ft),y.state.directionalShadowMap.length>0&&E.setValue(L,`directionalShadowMap`,y.state.directionalShadowMap,ft),y.state.spotShadowMap.length>0&&E.setValue(L,`spotShadowMap`,y.state.spotShadowMap,ft),y.state.pointShadowMap.length>0&&E.setValue(L,`pointShadowMap`,y.state.pointShadowMap,ft)),i.isSkinnedMesh){E.setOptional(L,i,`bindMatrix`),E.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(L,`boneTexture`,e.boneTexture,ft))}i.isBatchedMesh&&(E.setOptional(L,i,`batchingTexture`),E.setValue(L,`batchingTexture`,i._matricesTexture,ft),E.setOptional(L,i,`batchingIdTexture`),E.setValue(L,`batchingIdTexture`,i._indirectTexture,ft),E.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(L,`batchingColorTexture`,i._colorsTexture,ft));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&tn.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=r4()),w){if(E.setValue(L,`toneMappingExposure`,F.toneMappingExposure),v.needsLights&&rr(O,T),a&&r.fog===!0&&yt.refreshFogUniforms(O,a),yt.refreshMaterialUniforms(O,r,_e,ge,A.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}xv.upload(L,er(v),O,ft)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(xv.upload(L,er(v),O,ft),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(L,`center`,i.center),E.setValue(L,`modelViewMatrix`,i.modelViewMatrix),E.setValue(L,`normalMatrix`,i.normalMatrix),E.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];sn.update(n,S),sn.bind(n,S)}}return S}function rr(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return oe},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(e,t,n){let r=ut.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),ut.get(e.texture).__webglTexture=t,ut.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=ut.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){se=e,ae=t,oe=n;let r=null,i=!1,a=!1;if(e){let o=ut.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest,R.viewport(ue),R.scissor(de),R.setScissorTest(fe),ce=-1;return}if(o.__webglFramebuffer===void 0)ft.setupRenderTarget(e);else if(o.__hasExternalTextures)ft.rebindTextures(e,ut.get(e.texture).__webglTexture,ut.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&ut.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ft.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=ut.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ft.useMultisampledRTT(e)===!1?ut.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest}else ue.copy(be).multiplyScalar(_e).round(),de.copy(xe).multiplyScalar(_e).round(),fe=Se;if(n!==0&&(r=ne),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(ue),R.scissor(de),R.setScissorTest(fe),i){let r=ut.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=ut.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=ut.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}ce=-1};function ir(e){let t=ut.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ct.textureFormatReadable(e.format),t.__typeReadable=ct.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=ut.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=ir(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,an.convert(c),an.convert(l),a)}finally{R.bindFramebuffer(L.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=ut.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let f=ir(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,an.convert(u),an.convert(d),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),R.bindFramebuffer(L.READ_FRAMEBUFFER,o);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Et(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(p),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ft.setTexture2D(e,0),R.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=an.convert(t.format),_=an.convert(t.type),v;t.isData3DTexture?(ft.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ft.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(ft.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=ut.get(e),r=ut.get(t),h=ut.get(n.__renderTarget),g=ut.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ut.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ut.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||ut.has(e)){let n=ut.get(e),r=ut.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,re),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,ie);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){ut.get(e).__webglFramebuffer===void 0&&ft.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ft.setTextureCube(e,0):e.isData3DTexture?ft.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ft.setTexture2DArray(e,0):ft.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){ae=0,oe=0,se=null,R.reset(),on.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return _t}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Cn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Cn._getUnpackColorSpace()}},a4={tell:0,grace:0,dwell:0,eye:.8},o4=[{name:`Rookie`,skill:{tell:12,grace:32,dwell:32,eye:.15}},{name:`Pro`,skill:{tell:5,grace:14,dwell:15,eye:.4}},{name:`Brutal`,skill:a4}],s4=(e,t)=>t.team===1&&e.active>=0?e.skill:a4,c4=[`Pinball Relay`,`The Guillotine`,`Slingshot Launch`,`Iron Wall Trap`,`Showstopper Finish`],l4={cost:.5,wind:16,reach:6.5,near:13,pace:23,late:14,harm:1.5,down:110,speed:38,bend:85,lasts:110,nerve:.01,wit:4e-4,show:.9,hurl:.9,call:20},u4=(e,t)=>Math.sqrt(e*e+t*t),d4=(e,t,n,r)=>e.role===n&&t.role===r||e.role===r&&t.role===n,f4=(e,t)=>e.links.find(e=>e&&(e.a===t||e.b===t))??void 0,p4=(e,t)=>e.mood&&t===(e.mood.team??0)?l4.cost*e.mood.link:l4.cost;function m4(e,t){if(e.phase!==`play`||e.links[t.team]||t.mode!==`free`||t.stamina<p4(e,t.team))return;let n=e.players.filter(n=>n.team===t.team&&n!==t&&n.id!==e.active&&n.mode===`free`&&n.stamina>=p4(e,t.team)),r=e.players[e.ball.owner];return r?r===t?e3(e,t,n)??h4(e,t,n)??T4(e,t,n):r.team===t.team?void 0:E4(e,t,r,n)??g4(e,t,r,n):void 0}function h4(e,t,n){let r=a8(e,t.team),i,a=1;for(let o of n)d4(t,o,`Striker`,`Playmaker`)&&e.pylons.forEach((n,s)=>{let c=t.x-n.x,l=t.y-n.y,u=u4(c,l),d=u4(o.x-n.x,o.y-n.y);if(u<2.3||u>l4.near*xb(e,t.team)||d<2.6||d>21)return;let f=Math.min(6,(u+d)/l4.speed*9),p=Math.max(-27,Math.min(27,o.x+r*f)),m=Math.max(-15,Math.min(15,o.y+o.vy*.2)),h=p-n.x,g=m-n.y,_=u4(h,g),v=(p-t.x)*r;if(_<2.6||v<=a||(c*h+l*g)/(u*_)<-.8)return;let y=c/u+h/_,b=l/u+g/_,x=u4(y,b),S=f5(n)+y6,C=n.x+y/x*S,w=n.y+b/x*S;m8(e,t.x,t.y,C,w,10)>=0||m8(e,C,w,p,m,25)>=0||m8(e,o.x,o.y,p,m,25)>=0||(a=v,i={kind:0,a:t.id,b:o.id,at:s,age:0,x:C,y:w,bounced:!1,step:0})});return i}function g4(e,t,n,r){if(n.role===`Goalkeeper`||n.mode!==`free`||g8(e)===n.team)return;let i=t.x-n.x,a=t.y-n.y,o=u4(i,a),s=l4.reach*xb(e,t.team);if(o>s||o<1.3)return;let c,l=s;for(let e of r){let r=e.x-n.x,s=e.y-n.y,u=u4(r,s);u<1.3||u>=l||!d4(t,e,`Tank`,`Enforcer`)||(i*r+a*s)/(o*u)>-.25||(l=u,c={kind:1,a:t.id,b:e.id,at:n.id,age:0,x:n.x,y:n.y,bounced:!1,step:0})}return c}function _4(e,t){let n=e.ball,r=e.players[t.b],i=u4(n.vx,n.vy);if(i<1)return;let a=Math.min(.4,u4(r.x-n.x,r.y-n.y)/i),o=r.x+r.vx*a-n.x,s=r.y+r.vy*a-n.y,c=u4(o,s)||1,l=-n.vy/i,u=n.vx/i,d=Math.max(-1,Math.min(1,(o*l+s*u)/c*4));n.vx+=l*d*l4.bend*g6,n.vy+=u*d*l4.bend*g6;let f=i/u4(n.vx,n.vy);n.vx*=f,n.vy*=f}var v4=(e,t)=>{let n=e.players[t.b];return{x:Math.max(-27,Math.min(27,n.x+a8(e,n.team)*6)),y:Math.max(1-_6.halfY,Math.min(_6.halfY-1,n.y))}},y4=(e,t)=>Math.sqrt(e*e+t*t),b4=(e,t,n)=>Math.max(t,Math.min(n,e)),x4={reach:7.5,middle:11,far:13,time:44,high:3.3,land:14,grip:10},S4={reach:7.5,wind:9,close:13,pace:21,stun:34},C4={near:18,speed:30,window:45,power:1.25},w4=(e,t,n,r,i,a)=>({kind:e,a:t.id,b:n.id,at:r,age:0,x:i,y:a,bounced:!1,step:0});function T4(e,t,n){if(t.role!==`Tank`&&t.role!==`Striker`)return;let r=a8(e,t.team),i,a=x4.reach*xb(e,t.team);for(let o of n){if(o.role===t.role||o.role!==`Tank`&&o.role!==`Striker`)continue;let n=t.role===`Tank`?t:o,s=y4(o.x-t.x,o.y-t.y),c=n.x*r;if(s>=a||!(Math.abs(c)<x4.middle||Math.abs(n.y)>12&&c>-14&&c<10))continue;let l=n.x+r*x4.far,u=-1,d=0;for(let r of[0,3.5,-3.5]){let i=b4(n.y*.8+r,-14,14);if(e.pylons.some(e=>y4(e.x-l,e.y-i)<f5(e)+1.2))continue;let a=e.players.reduce((e,n)=>n.team===t.team||n.mode===`down`?e:Math.min(e,y4(n.x-l,n.y-i)),9)-Math.abs(r)*.1;a>u&&(u=a,d=i)}u<0||(a=s,i=w4(2,t,o,n.id,l,d))}return i}function E4(e,t,n,r){let i=a8(e,t.team),a=e=>e.role===`Disruptor`||e.role===`Tank`;if(!a(t)||n.role===`Goalkeeper`||n.mode!==`free`||n.x*i>-8||g8(e)===n.team)return;let o=-i*_6.halfX-n.x,s=-n.y,c=y4(o,s)||1,l=S4.reach*xb(e,t.team),u=e=>{let t=e.x-n.x,r=e.y-n.y,i=y4(t,r);return i>l||i<1||(t*o+r*s)/(i*c)<.1?0:Math.sign(o*r-s*t)||1},d=u(t);if(!d)return;let f,p=l;for(let e of r){if(!a(e)||t.role!==`Disruptor`&&e.role!==`Disruptor`||u(e)!==-d)continue;let r=y4(e.x-n.x,e.y-n.y);r<p&&(p=r,f=w4(3,t,e,n.id,n.x,n.y))}return f}function e3(e,t,n){let r=a8(e,t.team),i=e=>y4(r*_6.halfX-e.x,e.y),a=e=>e.role===`Striker`||e.role===`Playmaker`;if(i(t)>C4.near)return;let o,s=13*xb(e,t.team);for(let r of n){if(!(t.star&&a(r)||r.star&&a(t))||i(r)>C4.near+3)continue;let n=y4(r.x-t.x,r.y-t.y);n<3.5||n>=s||e.pylons.some(e=>{let i=b4(((e.x-t.x)*(r.x-t.x)+(e.y-t.y)*(r.y-t.y))/(n*n),0,1);return y4(t.x+(r.x-t.x)*i-e.x,t.y+(r.y-t.y)*i-e.y)<f5(e)+.6})||(s=n,o=w4(4,t,r,-1,r.x,r.y))}return o}function t3(e,t,n,r){if(t.kind!==4||n!==t.a)return fb;let i={...r,link:!1};if(t.step===2||i.x||i.y)return i;let a=e.players[n],o=a8(e,a.team)*23-a.x,s=a.y*.5-a.y,c=y4(o,s);return c<1?i:{...i,x:o/c,y:s/c,sprint:!0}}var n3=(e,t)=>{for(let n of e)n.mode===`free`&&(n.mode=`recover`,n.timer=t,n.vx*=.5,n.vy*=.5)},r3=(e,t)=>{let n=e.players[e.ball.owner];return!!n&&n.team!==e.players[t.a].team};function i3(e,t){let n=e.players[t.at],r=e.players[t.a===t.at?t.b:t.a],i=a8(e,n.team);if(t.step===1){r.mode!==`air`&&a5(e,t,e.ball.owner===r.id?`made`:`end`);return}if(n.mode===`down`||r.mode===`down`||r3(e,t))return a5(e,t,`broken`);if(e.ball.owner!==n.id&&e.ball.owner!==r.id||t.age>45)return a5(e,t,`end`);n.vx*=.75,n.vy*=.75,n.fx=i,n.fy=0,e.brains[n.id].windup=2;let a=n.x+i*.5-r.x,o=n.y+(r.y>=n.y?1.1:-1.1)-r.y,s=y4(a,o);if(s>.45){let e=Math.min(16,s/(g6*4));r.vx=a/s*e,r.vy=o/s*e,r.fx=a/s,r.fy=o/s}if(s>.7||t.age<x4.grip)return;e.ball.owner=r.id,t.step=1;let c=t.x-r.x,l=t.y-r.y,u=y4(c,l);Object.assign(r,{mode:`air`,timer:x4.time,vx:c/(x4.time*g6),vy:l/(x4.time*g6),fx:c/u,fy:l/u,buffer:0,fireHeld:0}),Object.assign(n,{mode:`recover`,timer:22,vx:0,vy:0}),e.events.push({type:`hurl`,by:n.id,id:r.id,x:r.x,y:r.y,dx:c/u,dy:l/u})}function a3(e,t,n){let r=e.players[t.at],i=[e.players[t.a],e.players[t.b]],a=e.ball,o=a8(e,i[0].team),s=(n,r)=>{n3(i,r),a5(e,t,n)};if(i.some(e=>e.mode===`down`))return s(`broken`,26);let c=s=>{let c=Math.sign(s.y-r.y)||1;for(let t of i)t.stamina=Math.min(rx(t),t.stamina+p4(e,t.team));Object.assign(a,{owner:s.id,shooter:-1,aftertouch:0,chain:0}),Object.assign(s,{mode:`free`,timer:0,fx:o*.8,fy:c*.6,vx:o*7,vy:c*5,noPickup:0}),Object.assign(r,{mode:`recover`,timer:S4.stun,vx:o*4,vy:0,noPickup:40,buffer:0,fireHeld:0}),e.freeze=n.heavyHitstopTicks,e.events.push({type:`pickup`,by:s.id,speed:0}),a5(e,t,`made`)};if(a.owner!==r.id){let n=i.find(e=>e.id===a.owner);if(n)return c(n);let o=a.owner<0&&(a.shooter===r.id||a.shooter<0)&&a.z<2.2?i.find(e=>y4(a.x-e.x,a.y-e.y)<1.1):void 0;if(o)return c(o);if(a.owner>=0&&!r3(e,t))return s(`end`,6);if(a.owner>=0||Math.min(...i.map(e=>y4(a.x-e.x,a.y-e.y)))>5.5||t.age>S4.wind+30)return s(`broken`,26)}let l=-o*_6.halfX-r.x,u=-r.y,d=y4(l,u)||1,f=l/d,p=u/d,m=Math.sign(f*(i[0].y-r.y)-p*(i[0].x-r.x))||1,h=0;if(i.forEach((n,i)=>{let a=(i?-1:1)*m*.68,o=r.x+r.vx*g6*2+f*1.3-p*a,s=r.y+r.vy*g6*2+p*1.3+f*a,c=o-n.x,l=s-n.y,u=y4(c,l);if(n.fx=(r.x-n.x)/(y4(r.x-n.x,r.y-n.y)||1),n.fy=(r.y-n.y)/(y4(r.x-n.x,r.y-n.y)||1),e.brains[n.id].windup=2,t.age<=S4.wind){n.vx*=.85,n.vy*=.85;return}let d=Math.min(S4.pace,u/(Math.max(3,S4.wind+S4.close-t.age)*g6))+.7;u>.05&&(n.vx=c/u*d,n.vy=l/u*d),u<.8&&h++}),h===2&&a.owner===r.id)return c(i.find(e=>e.role===`Disruptor`));t.age>S4.wind+30&&s(`broken`,26)}function o3(e,t){let n=e.ball,r=e.players[t.a],i=e.players[t.b];if(t.step===2){if(n.owner!==r.id)return a5(e,t,r.mode===`down`||r3(e,t)?`broken`:`end`);t.age>C4.window&&a5(e,t,`end`)}else{if(r.mode===`down`||i.mode===`down`||r3(e,t))return a5(e,t,`broken`);if(n.owner>=0)return a5(e,t,`end`);if(n.shooter!==(t.step?i.id:r.id))return a5(e,t,`broken`);if(t.age>80)return a5(e,t,`end`);if(t.step===0&&n.z<2.2&&y4(n.x-i.x,n.y-i.y)<1.35){let a=y4(r.x-n.x,r.y-n.y)/C4.speed,o=r.x+r.vx*a-n.x,s=r.y+r.vy*a-n.y,c=y4(o,s)||1;t.step=1,Object.assign(n,{shooter:i.id,aftertouch:0,vx:o/c*C4.speed,vy:s/c*C4.speed,vz:2}),i.fx=o/c,i.fy=s/c,i.noPickup=20,r.noPickup=0,e.events.push({type:`shot`,x:n.x,y:n.y,lob:!1,by:i.id,speed:C4.speed})}}}function s3(e,t){let n=e.swaps[t.team].find(e=>e.out===t.id),r=n&&e.bench[t.team].find(e=>e.number===n.on);if(r)return r;let i=n=>Object.keys(t.attr).reduce((e,r)=>e+Math.abs(n.attr[r]-t.attr[r]),(n.role===t.role?-1e3:0)+(e.swaps[t.team].some(e=>e.on===n.number)?5e3:0));return e.bench[t.team].reduce((e,t)=>e&&i(e)<=i(t)?e:t,void 0)}var c3=(e,t)=>!t.out&&t.role!==`Goalkeeper`&&e.hurt!==t.id;function l3(e,t,n){let r=e.players[n.out];if(e.phase===`over`||r?.team!==t||!c3(e,r)||!e.bench[t].some(e=>e.number===n.on))return!1;let i=e.players[e.hurt];return i?.team===t&&s3(e,i)?.number===n.on?!1:(e.swaps[t]=[...e.swaps[t].filter(e=>e.out!==n.out&&e.on!==n.on),n],!0)}var u3=(e,t,n)=>{e.swaps[t]=e.swaps[t].filter(e=>e.out!==n)},d3={spent:15,keep:1,each:1},f3=[`Tank`,`Enforcer`,`Disruptor`],p3=[`Striker`,`Playmaker`,`Disruptor`];function m3(e,t){let n=e.score[t]-e.score[1-t],r=e.players.filter(n=>n.team===t&&c3(e,n)&&n.energy<d3.spent&&(e.grudge?.team!==n.team||e.grudge.number!==n.number)).sort((e,t)=>e.energy-t.energy||e.id-t.id);for(let i of r.slice(0,d3.each)){let r=e.bench[t].filter(n=>!e.swaps[t].some(e=>e.on===n.number));if(r.length<=d3.keep)return;let a=(e.half===2&&n?(n>0?f3:p3).map(e=>r.find(t=>t.role===e)).find(Boolean):void 0)??s3(e,i);a&&l3(e,t,{out:i.id,on:a.number})}}var h3=(e,t,n,r,i,a,o,s)=>({AGR:e,ATT:t,DEF:n,SPD:r,THR:i,POW:a,STA:o,INT:s}),g3={Goalkeeper:h3(50,45,82,62,74,66,74,80),Tank:h3(66,66,80,64,60,88,82,62),Enforcer:h3(86,80,60,74,55,72,68,56),Disruptor:h3(64,78,76,75,60,62,70,76),Playmaker:h3(48,56,56,74,82,52,68,86),Striker:h3(54,58,46,84,82,54,66,76)},_3={Goalkeeper:1.1,Tank:1.6,Enforcer:1.3,Disruptor:1,Playmaker:.85,Striker:.85},v3=[[-28.3,0],[-17,-6],[-17,6],[-5,-10.5],[-7,0],[-5,10.5],[11,-9.5],[13,0],[11,9.5]],y3=(e,t,n,r,i={})=>t.map((t,a)=>({role:t,number:a+1,name:n[a],home:v3[a],attr:{...g3[t]},star:a===r,from:i[n[a]]??e})),b3=(e,t,n,r={})=>t.map((t,i)=>({role:t,number:10+i,name:n[i],home:[-5,0],attr:{...g3[t]},from:r[n[i]]??e})),x3={club:`New Sheffield Boilermen`,short:`BOILERMEN`,synergy:`Pack Mentality`,land:`Britain`,members:y3(`Britain`,[`Goalkeeper`,`Tank`,`Enforcer`,`Disruptor`,`Playmaker`,`Disruptor`,`Striker`,`Striker`,`Striker`],[`Stannard`,`Garrick`,`Thackray`,`Boothroyd`,`Quill`,`Ludlam`,`Priestley`,`Mercer`,`Ramsden`],7,{Quill:`Canada`,Ludlam:`Canada`,Priestley:`USA`,Ramsden:`Australia`}),bench:b3(`Britain`,[`Striker`,`Disruptor`,`Enforcer`],[`Wragg`,`Oakes`,`Cinder`],{Wragg:`Canada`,Oakes:`USA`,Cinder:`USA`})},S3={club:`Krasnometal Anvil`,short:`ANVIL`,synergy:`Heavy Impact`,land:`Russia`,members:y3(`Russia`,[`Goalkeeper`,`Tank`,`Disruptor`,`Enforcer`,`Playmaker`,`Enforcer`,`Striker`,`Tank`,`Striker`],[`Zatvorov`,`Gromov`,`Lisenko`,`Volkov`,`Sorokin`,`Drozdov`,`Kasatkin`,`Morozov`,`Ryabin`],7),bench:b3(`Russia`,[`Striker`,`Enforcer`,`Tank`],[`Zimin`,`Kuvaldin`,`Medvedko`])},C3={club:`Ironport Dreadnoughts`,short:`IRONPORT`,synergy:`Iron Grip`,land:`Britain`,members:y3(`Britain`,[`Goalkeeper`,`Tank`,`Tank`,`Disruptor`,`Playmaker`,`Disruptor`,`Striker`,`Disruptor`,`Striker`],[`Reid`,`Galbraith`,`Struthers`,`Tulloch`,`Penhallow`,`Haldane`,`Lockhart`,`Rennick`,`Kinnaird`],0),bench:b3(`Britain`,[`Striker`,`Disruptor`,`Tank`],[`Muir`,`Dunmore`,`Balfour`])},w3={club:`Vespera Nightshift`,short:`VESPERA`,synergy:`Overdrive`,land:`USA`,members:y3(`USA`,[`Goalkeeper`,`Tank`,`Enforcer`,`Enforcer`,`Playmaker`,`Disruptor`,`Striker`,`Striker`,`Striker`],[`Calloway`,`Broussard`,`Vance`,`Rourke`,`Delacroix`,`Montoya`,`Fontaine`,`Escarra`,`Whitlock`],2,{Delacroix:`Canada`,Montoya:`Mexico`,Escarra:`Cuba`}),bench:b3(`USA`,[`Striker`,`Enforcer`,`Disruptor`],[`Ledoux`,`Barragan`,`Pruitt`])},T3={club:`Valkyrion Icebreakers`,short:`VALKYRION`,synergy:`Glass Cannon`,land:`Scandinavia`,members:y3(`Scandinavia`,[`Goalkeeper`,`Enforcer`,`Disruptor`,`Disruptor`,`Playmaker`,`Striker`,`Striker`,`Striker`,`Striker`],[`Halvorsen`,`Brekke`,`Sandvik`,`Kowalczyk`,`Ekstrom`,`Thorsen`,`Dahl`,`Lindqvist`,`Rask`],7,{Kowalczyk:`Poland`}),bench:b3(`Scandinavia`,[`Striker`,`Disruptor`,`Enforcer`],[`Aalto`,`Skov`,`Ravn`])},E3={club:`Tarragona Bastion`,short:`TARRAGONA`,synergy:`Bunker Down`,land:`Spain`,members:y3(`Spain`,[`Goalkeeper`,`Tank`,`Enforcer`,`Disruptor`,`Playmaker`,`Disruptor`,`Striker`,`Enforcer`,`Striker`],[`Ferrer`,`Cruz`,`Bastida`,`Olmos`,`Serrano`,`Vidal`,`Navarro`,`Ibarra`,`Quiroga`],1,{Quiroga:`Argentina`}),bench:b3(`Spain`,[`Striker`,`Disruptor`,`Tank`],[`Prat`,`Soler`,`Carranza`],{Carranza:`Mexico`})},e6={Goalkeeper:{name:`Hydraulic Reach Arms`,gain:{DEF:16,THR:6},loss:{SPD:-8},says:`Stops more and throws further. Slower on his feet.`},Tank:{name:`Titanium Core`,gain:{DEF:14,POW:16},loss:{SPD:-6},says:`Harder to move and to hurt. Slower on his feet.`},Enforcer:{name:`Kinetic Pauldrons`,gain:{POW:18},loss:{STA:-10},says:`Hits harder. Out of breath sooner.`},Disruptor:{name:`Servo-Knee Slides`,gain:{ATT:20,POW:12},loss:{STA:-10},says:`Slides further and hits harder. Out of breath sooner.`},Playmaker:{name:`Neural Predictor`,gain:{INT:14,SPD:12},loss:{DEF:-6},says:`Reads the ball sooner and gets there first. Easier to hurt.`},Striker:{name:`Reflex Boosters`,gain:{SPD:10,POW:12},loss:{DEF:-8},says:`Faster, and harder to stop. Easier to hurt.`}};function t6(e){let{name:t,gain:n,loss:r}=e6[e.role],i={...e.attr};for(let e of[n,r])for(let[t,n]of Object.entries(e))i[t]+=n;return{...e,attr:i,implant:t}}var n6={Goalkeeper:[`DEF`,`INT`],Tank:[`POW`,`DEF`],Enforcer:[`POW`,`AGR`],Disruptor:[`ATT`,`DEF`],Playmaker:[`THR`,`INT`],Striker:[`SPD`,`THR`]},r6=(e,t)=>{let n={...g3[e]};for(let r of n6[e])n[r]+=t;return n},i6=[[`Corrigan`,`Enforcer`,`Britain`],[`Adeyemi`,`Striker`,`Nigeria`],[`Steenkamp`,`Tank`,`South Africa`],[`Quarles`,`Disruptor`,`USA`],[`Moreau`,`Playmaker`,`France`],[`Takeda`,`Striker`,`Japan`],[`Holloway`,`Enforcer`,`Britain`]].map(([e,t,n],r)=>({role:t,number:13+r,name:e,home:[-5,0],attr:r6(t,10),from:n})),a6=[x3,S3,C3,w3,T3,E3],o6=[[2,`Yegorov`],[7,`Sorley`],[5,`Beckett`],[7,`Lund`],[4,`Ortega`]].map(([e,t],n)=>{let r=a6[n+1],i=r.members[e-1],a=21+n;return{was:e,man:{...i,number:a,attr:r6(i.role,10)},boy:{...i,number:a,name:t,attr:r6(i.role,-10),from:r.land}}}),s6=(e,t)=>e.from===t.land,c6=[{name:`Bulwark Plate`,gain:{},says:`Takes the next hit for him`},{name:`Piston Greaves`,gain:{SPD:20,STA:10},says:`Faster until he is hit`},{name:`Ram Gauntlets`,gain:{POW:20},says:`Hits harder until he is hit`}],l6=[{x:-9,y:-13},{x:9,y:13},{x:-9,y:13},{x:9,y:-13},{x:-21,y:0},{x:21,y:0}],u6={arm:40,stay:720,first:[600,240],gap:[2700,1200],vary:600,reach:1},d6=e=>({coins:e,items:[0,1].map(e=>({kind:-1,place:-1,age:0,wait:u6.first[e]}))});function f6(e,t){if(t.piece===void 0)return;let n=t.piece;t.attr=t.bare,t.piece=t.bare=void 0,e.events.push({type:`loot`,move:`lost`,kind:n,x:t.x,y:t.y,team:t.team,by:t.id})}function p6(e,t){let n={...e.attr};for(let[e,r]of Object.entries(c6[t].gain))n[e]+=r;e.bare=e.attr,e.attr=n,e.piece=t}function m6(e,t){let n=e.loot;n&&n.items.forEach((r,i)=>{if(!i&&!n.coins)return;let a=()=>{r.place=-1,r.wait=u6.gap[i]+Math.floor(s8(e)*u6.vary)};if(r.place<0){if(--r.wait>0)return;let t=n.items[1-i].place,a=l6.map((e,t)=>t).filter(e=>e!==t);r.kind=i?Math.floor(s8(e)*c6.length):-1,r.place=a[Math.floor(s8(e)*a.length)],r.age=-u6.arm,e.events.push({type:`loot`,move:`up`,kind:r.kind,...l6[r.place]});return}if(++r.age<0)return;let{x:o,y:s}=l6[r.place];if(r.age>u6.stay){e.events.push({type:`loot`,move:`gone`,kind:r.kind,x:o,y:s}),a();return}let c=t.find(e=>!e.out&&e.mode===`free`&&(!i||e.piece===void 0)&&(e.x-o)**2+(e.y-s)**2<(.6+u6.reach)**2);c&&(i&&p6(c,r.kind),e.events.push({type:`loot`,move:`taken`,kind:r.kind,x:o,y:s,team:c.team,by:c.id}),a())})}var h6={runSpeed:8.5,sprintSpeed:11.5,accel:34,brake:44,slide:46,shotSpeed:34,lobSpeed:23,lobLift:9,ballDrag:.55,wallBounce:.76,pylonBounce:1.02,curve:46,tackleSpeed:17,chargeSpeed:22,knockback:13,heavyKnockback:22,hitstopTicks:2,heavyHitstopTicks:5,downTicks:50,heavyDownTicks:80,goalPoints:10,pylonPoints:2,halfSeconds:90},g6=1/60,_6={halfX:30,halfY:17},v6=.6,y6=.35,b6=1.6,x6=1.1,S6={stand:.3,stretch:1.8,square:.55,chest:1.05,slow:.8,react:20,leap:10,rise:26},C6={half:3.6,height:2.6},w6=[{x:-18,y:-17},{x:0,y:17},{x:18,y:-17}],T6=1.7,E6={holds:720,warn:120,rewind:720},eb=[{y:-6.8},{y:6.8}],tb={half:3,thick:.25,height:2.1,open:390,period:600,warn:70,shift:0},nb=[`Lockdown`,`Surge`,`Dead Weight`],rb=[{y:-11.6},{y:0},{y:11.6}],ib={lasts:300,arm:60,stay:660,first:420,gap:660,vary:300,reach:1.15,slow:.62,shock:85},ab=7,ob=10,sb=40,cb=17,lb=-1e6,ub=18,db={from:8,time:22,servo:1.25,speed:15,drag:17,steer:9,home:26,reach:.65,square:.55,see:2.2,cone:-.25,low:1.3,down:40,up:30,far:6.5,spring:14,harm:.35},fb={x:0,y:0,fire:!1,sprint:!1,curve:!1},pb={full:100,tires:40,slow:.12,weak:.05,soft:.2,breath:.35,rest:20,low:25},mb=e=>e.grudge&&e.players.find(t=>t.team===e.grudge.team&&t.number===e.grudge.number&&!t.out),hb={energy:60,risk:.1},gb=(e,t,n)=>({id:n,team:t,role:e.role,attr:e.attr,number:e.number,name:e.name,home:e.home,mass:_3[e.role],x:0,y:0,vx:0,vy:0,fx:1,fy:0,mode:`free`,timer:0,heavy:!1,stamina:1,energy:Math.min(e.energy??pb.full,e.hurt?hb.energy:pb.full),hurt:!!e.hurt,out:!1,fireHeld:0,strikeHeld:0,buffer:0,first:`pass`,noPickup:0,linkHeld:!1,star:!!e.star,implant:e.implant,lift:0,side:1,reach:0}),_b={pack:.2,impact:.1,fade:1/3,throw:.2,hands:.2,grip:360,drive:.08,run:240,dash:.03,shot:.08,wall:.1},vb={"Iron Grip":_b.grip,Overdrive:_b.run},yb={level:67,pull:1.6,room:.5},bb=(e,t)=>{let n=e.squads[t].chemistry;return n===void 0?0:(n-yb.level)/100*yb.pull},xb=(e,t)=>(1+bb(e,t)*yb.room)*(t===(e.mood?.team??0)?e.mood?.room??1:1);function Sb(e,t){let n=e.squads[t].synergy;return n===`Heavy Impact`||n===`Pack Mentality`&&e.score[t]<e.score[1-t]||n===`Glass Cannon`&&e.half>1&&e.score[t]<=e.score[1-t]||n===`Bunker Down`&&e.ball.x*a8(e,t)<0||e.burst[t]>0?Math.max(0,1-e.lost[t]*_b.fade)*(1+bb(e,t)):0}var Cb=(e,t)=>e.squads[t].synergy===`Pack Mentality`?1+_b.pack*Sb(e,t):1,wb=(e,t)=>e.squads[t].synergy===`Heavy Impact`?1+_b.impact*Sb(e,t):1,Tb=(e,t,n)=>e.squads[t].synergy===`Iron Grip`?1+n*Sb(e,t):1,Eb=(e,t)=>{let n=e.squads[t].synergy;return n===`Overdrive`?1+_b.drive*Sb(e,t):n===`Glass Cannon`?1+_b.dash*Sb(e,t):1},e8=(e,t)=>e.squads[t].synergy===`Glass Cannon`?1+_b.shot*Sb(e,t):1,t8=(e,t)=>e.squads[t].synergy===`Bunker Down`?1+_b.wall*Sb(e,t):1;function n8(e,t,n){e.squads[t].synergy===n&&(!e.burst[t]&&e.lost[t]<3&&e.events.push({type:`rally`,team:t}),e.burst[t]=vb[n])}var r8={base:.12,excess:.005};function i8(e=2075,t=[x3,S3],n=h6){let r=t.flatMap((e,t)=>e.members.map(e=>({q:e,team:t}))).map(({q:e,team:t},n)=>gb(e,t,n)),i={tick:0,freeze:0,rng:e|0,skill:a4,phase:`kickoff`,timer:0,clock:n.halfSeconds*60,half:1,score:[0,0],goals:[0,0],players:r,brains:r.map(()=>({windup:0,cooldown:0,held:0,wait:0,roam:0,alert:!1,legs:!1})),ball:{x:0,y:0,z:0,vx:0,vy:0,vz:0,owner:-1,shooter:-1,aftertouch:0,chain:0},pylons:[[-14,-8,1],[14,-8,-1],[-14,8,-1],[14,8,1]].map(([e,t,n])=>({x:e,y:t,hits:0,twist:n})),breakers:[-1,-1,-1],springs:[0,0,0],overload:{kind:0,spot:-1,age:0,wait:0},power:[[0,0,0],[0,0,0]],gate:0,active:-1,activeFor:0,squads:t,bench:[[...t[0].bench??[]],[...t[1].bench??[]]],hurt:-1,swaps:[[],[]],lost:[0,0],rally:[!1,!1],burst:[0,0],links:[void 0,void 0],events:[]};return o8(i),i}var a8=(e,t)=>t===0==(e.half===1)?1:-1;function o8(e,t=!1){e.links=[void 0,void 0];for(let t of e.players){if(t.out)continue;let n=a8(e,t.team);t.x=Math.min(t.home[0],t.home[0]>0?-7:t.home[0])*n,t.y=t.home[1]*n,Object.assign(t,{vx:0,vy:0,fx:n,fy:0,mode:`free`,timer:0,buffer:0,noPickup:0,fireHeld:0,strikeHeld:0,lift:0,stamina:Math.min(rx(t),t.stamina+.5)})}e.ball={x:0,y:0,z:0,vx:0,vy:0,vz:0,owner:-1,shooter:-1,aftertouch:0,chain:0},t||(e.breakers=[-1,-1,-1],e.springs=[0,0,0],e.gate=0,e.overload={kind:0,spot:-1,age:0,wait:ib.first},e.power=[[0,0,0],[0,0,0]]),e.phase=`kickoff`,e.timer=75}function s8(e){e.rng=e.rng+0x6d2b79f5|0;let t=Math.imul(e.rng^e.rng>>>15,1|e.rng);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296}var K=(e,t)=>Math.sqrt(e*e+t*t),c8=(e,t)=>e.breakers.filter(e=>e===t).length,l8=(e,t)=>[1,1,1.5,2][c8(e,t)],u8=(e,t,n)=>(e.gate+n+t*tb.period*tb.shift)%tb.period,d8=(e,t,n=0)=>u8(e,t,n)>=tb.open;function f8(e,t){let n=u8(e,t,0);return n>=tb.open?1:n>tb.open-12?(n-tb.open+12)/12:e.gate>240&&n<14?1-n/14:0}var p8=(e,t)=>{let n=u8(e,t,0);return n<tb.open&&n>=tb.open-tb.warn};function m8(e,t,n,r,i,a=0,o=.5){if(t*r>=0)return-1;let s=n+(i-n)*-t/(r-t);return eb.findIndex((t,n)=>Math.abs(s-t.y)<tb.half+o&&d8(e,n,a))}var h8=(e,t)=>e.power[+(a8(e,0)===Math.sign(t))][0]>0,g8=e=>e.power[0][1]>0?0:e.power[1][1]>0?1:-1;function _8(e){e.power.forEach((t,n)=>t.forEach((r,i)=>{r>0&&--t[i]===0&&e.events.push({type:`overload`,move:`end`,kind:i,spot:-1,team:n,by:-1})}));let t=e.overload,n=()=>{t.spot=-1,t.wait=ib.gap+Math.floor(s8(e)*ib.vary)};if(t.spot<0){if(--t.wait>0)return;t.kind=Math.floor(s8(e)*3),t.spot=Math.floor(s8(e)*3),t.age=-ib.arm,e.events.push({type:`overload`,move:`warn`,kind:t.kind,spot:t.spot});return}if(++t.age===0&&e.events.push({type:`overload`,move:`up`,kind:t.kind,spot:t.spot}),t.age<0)return;if(t.age>ib.stay){e.events.push({type:`overload`,move:`gone`,kind:t.kind,spot:t.spot}),n();return}let r=x8(e).find(e=>e.mode===`free`&&K(e.x,e.y-rb[t.spot].y)<.6+ib.reach);r&&(e.power[r.team][t.kind]=ib.lasts,t.kind===1&&(e.power[+!r.team][1]=0),e.events.push({type:`overload`,move:`taken`,kind:t.kind,spot:t.spot,team:r.team,by:r.id}),n())}function v8(e,t,n,r,i){let a=g8(e),o=e.active===t.id||e.ball.owner===e.active;e.power[a][1]=0,Object.assign(t,{mode:`down`,timer:ib.shock,heavy:!1,buffer:0,fireHeld:0,strikeHeld:0,noPickup:30,vx:n*11/t.mass,vy:r*11/t.mass,fx:-n,fy:-r}),o&&(e.freeze=i.heavyHitstopTicks),e.events.push({type:`shock`,victim:t.id,team:a,x:t.x,y:t.y,dx:n,dy:r,frozen:o})}function y8(e,t,n){let r=e.ball,i=K(r.vx,r.vy),a=K(t.x-r.x,t.y-r.y)||1,o=i>3?r.vx/i:(t.x-r.x)/a,s=i>3?r.vy/i:(t.y-r.y)/a,c=s8(e)<.5?-1:1;return v8(e,t,o,s,n),r.vx=-o*5-s*c*4,r.vy=-s*5+o*c*4,r.vz=5,r.aftertouch=0,r.shooter=-1,r.chain=0,!1}function b8(e,t,n=h6){if(e.events=[],e.phase===`over`)return;let r=e.phase===`play`,i=n=>{if(e.phase===`kickoff`||e.phase===`goal`||e.phase===`injury`)return fb;let r=f4(e,n);if(!r)return t[n]??fb;if(r.kind!==0)return r.kind===1?fb:t3(e,r,n,t[n]??fb);if(r.a===n)return{...t[n]??fb,link:!1};let i=e.players[n],a=v4(e,r),o=K(a.x-i.x,a.y-i.y)||1;return{...fb,x:(a.x-i.x)/o,y:(a.y-i.y)/o,sprint:!0}};if(r&&e.players.forEach((t,r)=>sx(e,t,r,i(r),n)),e.freeze>0){e.freeze--;return}if(e.tick++,!r&&--e.timer<=0)return w8(e,n);if(r){e.gate++;for(let t of[0,1])e.burst[t]>0&&e.burst[t]--;_8(e),e.loot&&m6(e,x8(e)),function(e){e.breakers.forEach((t,n)=>{t<0||--e.springs[n]>0||(e.breakers[n]=-1,e.events.push({type:`spring`,index:n,x:w6[n].x,y:w6[n].y}))})}(e),o5(e,n);for(let t of[0,1]){let n=e.squads[t].synergy,r=(n===`Pack Mentality`||n===`Glass Cannon`)&&Sb(e,t)>0;r&&!e.rally[t]&&e.events.push({type:`rally`,team:t}),e.rally[t]=r}eb.forEach((t,n)=>{let r=u8(e,n,0);r===tb.open-tb.warn&&e.events.push({type:`shutter`,index:n,move:`warn`}),r===tb.open&&e.events.push({type:`shutter`,index:n,move:`shut`}),r===0&&e.events.push({type:`shutter`,index:n,move:`open`})})}let a=[Cb(e,0),Cb(e,1)],o=[Eb(e,0),Eb(e,1)];e.players.forEach((t,r)=>Cx(t,i(r),e.ball.owner===r,n,(e.power[+!t.team][2]>0?ib.slow:1)*o[t.team],a[t.team],t.team===(e.mood?.team??0)?e.mood?.breath??1:1));for(let t of e.players)if(t.role===`Goalkeeper`&&t.mode===`free`&&e.ball.owner!==t.id){let n=e.ball.x-t.x,r=e.ball.y-t.y,i=K(n,r);i>1&&(t.fx=n/i,t.fy=r/i)}e5(e.players),x8(e).forEach(t=>d5(e,t.id,n,i(t.id))),e.phase!==`kickoff`&&(p5(e,t,n),r&&e.phase===`play`&&(S8(e)?C8(e,`over`,200):--e.clock<=0&&C8(e,e.half===1||e.half===2&&e.golden&&e.score[0]===e.score[1]?`half`:`over`,200)))}var x8=e=>e.tick%2?e.players:[...e.players].reverse(),S8=e=>e.half===3&&e.score[0]!==e.score[1];function C8(e,t,n){e.phase=t,e.timer=n,e.events.push({type:`whistle`,phase:t})}function w8(e,t){if(e.phase===`kickoff`)e.ball.vy=(s8(e)-.5)*16,e.ball.vz=5,C8(e,`play`,0);else{if(S8(e))return C8(e,`over`,200);if(e.phase===`injury`){let t=e.players[e.hurt];return e.squads[t.team].members.some(e=>e.number===t.number)&&e.lost[t.team]++,T8(e,t),e.hurt=-1,E8(e),o8(e,!0)}e.phase===`half`&&e.half===2?(e.half=3,e.clock=t.halfSeconds*60):e.phase===`half`&&(e.half=2,e.clock=t.halfSeconds*60,e.pylons.forEach(e=>{e.hits=0}),e.players.forEach(e=>{e.energy=Math.min(pb.full,e.energy+pb.rest)})),E8(e),o8(e)}}function T8(e,t){let n=s3(e,t);if(e.swaps[t.team]=e.swaps[t.team].filter(e=>e.out!==t.id&&e.on!==n?.number),e.brains[t.id]={windup:0,cooldown:0,held:0,wait:0,roam:0,alert:!1,legs:!1},!n){Object.assign(t,{out:!0,mode:`down`,timer:0,x:0,y:-80,vx:0,vy:0});return}e.bench[t.team]=e.bench[t.team].filter(e=>e!==n);let r=t.role===`Goalkeeper`?t.role:n.role;f6(e,t),Object.assign(t,{...gb({...n,home:t.home},t.team,t.id),role:r})}function E8(e){for(let t of[0,1]){(t||e.active<0)&&m3(e,t);for(let n of[...e.swaps[t]]){let r=e.players[n.out],i=e.bench[t].find(e=>e.number===n.on);i&&!r.out&&(e.events.push({type:`swap`,team:t,id:r.id,off:{number:r.number,role:r.role},on:i}),T8(e,r))}e.swaps[t]=[]}}function ex(e,t,n,r){let i=Math.round(r.goalPoints/2*l8(e,n.team));e.score[n.team]+=i,e.events.push({type:`injury`,victim:t.id,by:n.id,team:n.team,points:i,x:t.x,y:t.y,on:s3(e,t)}),e.phase=`injury`,e.timer=200,e.hurt=t.id,t.mode=`down`,t.timer=9999,Object.assign(e.ball,{owner:-1,shooter:-1,aftertouch:0,vx:e.ball.vx*.2,vy:e.ball.vy*.2})}function tx(e,t,n,r){let i=Math.round(r.goalPoints*l8(e,t));e.score[t]+=i,e.goals[t]++,e.events.push({type:`goal`,team:t,by:n,x:e.ball.x,points:i}),e.phase=`goal`,e.timer=210,e.ball.owner=-1,e.ball.aftertouch=0,e.ball.vx*=.1,e.ball.vy*=.1;let a=_6.halfX-y6;e.ball.x=Math.max(-a,Math.min(a,e.ball.x))}var nx=e=>Math.max(0,1-e.energy/pb.tires),rx=e=>Math.max(pb.breath,e.energy/pb.full),ix=(e,t)=>Math.max(5,e.POW*.45+e.AGR*.15-(t.DEF*.35+t.STA*.1)),ax=e=>(1+(e.attr.SPD-70)*.004)*(1-pb.slow*nx(e)),ox=e=>1+(e.attr.THR-70)*.005;function sx(e,t,n,r,i){t.buffer>0&&t.buffer--;let a=r.fire&&t.fireHeld===0,o=!r.fire&&t.fireHeld>0,s=t.fireHeld,c=t.strikeHeld,l=!!r.strike&&c===0,u=!r.strike&&c>0,d=e.ball;if(ux(e,n)){t.fireHeld=r.fire?lb:0,t.strikeHeld=r.strike?lb:0;return}let f=e.ball.owner===n,p=!!r.link&&!t.linkHeld;if(t.linkHeld=!!r.link,!(p&&i5(e,t,i))){if(t.mode===`free`){if(!f&&r.dive&&t.role===`Goalkeeper`){r.dive.feet?bx(e,t,r):Sx(e,t,r.dive);return}if(f&&r.kick){hx(e,t,n,r.kick);return}if(f&&u)hx(e,t,n,px(e,t,r,i,lx(c)));else if(f&&o)hx(e,t,n,e.active===n?mx(e,t,s>=ob,i):fx(e,t,s>=ob,r,i));else if(!f&&(a||l)){let a=d.owner<0&&t.noPickup===0&&K(d.x-t.x,d.y-t.y)<2.6,o=e.links[t.team],s=o?.kind===4&&o.a===n;if(a||s)t.buffer=s?40:ab,t.first=l||s?`shot`:`pass`;else if(l){bx(e,t,r);return}else gx(e,t,n,i)}}t.fireHeld=r.fire?s+1:0,t.strikeHeld=r.strike?f?c+1:lb:0}}var cx={tap:1,full:1.3,late:5,time:28,legs:.4},lx=e=>Math.max(0,Math.min(1,(e-cx.late)/cx.time)),ux=(e,t)=>e.active===t&&e.ball.shooter===t&&e.ball.owner<0&&e.ball.aftertouch>0;function dx(e,t,n,r,i=!1){let a=a8(e,t.team)*_6.halfX-t.x,o=n.y?Math.sign(n.y)*2.8:Math.max(-2.7,Math.min(2.7,t.y+t.fy/Math.max(.2,Math.abs(t.fx))*Math.abs(a))),s=e.players.find(e=>e.team!==t.team&&e.role===`Goalkeeper`),c=s?(s.x-t.x)/a:0;if(s&&!n.y&&c>0&&c<1){let e=e=>Math.abs(t.y+(e-t.y)*c-s.y);e(o)<1.4&&(o=e(2.4)>=e(-2.4)?2.4:-2.4)}let l=K(a,o-t.y);return{x:a/l,y:(o-t.y)/l,speed:r,lob:i}}function fx(e,t,n,r,i){let a=(n?i.lobSpeed:i.shotSpeed)*ox(t)*e8(e,t.team),o=a8(e,t.team)*_6.halfX-t.x,s=K(o,t.y);if(s<25&&(o*t.fx-t.y*t.fy)/s>.8)return dx(e,t,r,a,n);let c=.88,l={x:t.fx,y:t.fy,speed:a,lob:n};for(let r of e.players){if(r.team!==t.team||r===t||r.mode===`down`)continue;let e=K(r.x-t.x,r.y-t.y);if(e<3||e>26)continue;let i=n?a:Math.min(a,17+e*.8),o=e/i,s=r.x+r.vx*o-t.x,u=r.y+r.vy*o-t.y,d=K(s,u),f=(s*t.fx+u*t.fy)/d;f>c&&(c=f,l={x:s/d,y:u/d,speed:i,lob:n})}return w6.forEach((n,r)=>{let i=n.x-t.x,o=n.y-t.y,s=K(i,o),u=(i*t.fx+o*t.fy)/s;e.breakers[r]!==t.team&&s<13&&u>.93&&u>c-.03&&(c=u,l={x:i/s,y:o/s,speed:a,lob:!1})}),l}function px(e,t,n,r,i=0){let a=r.shotSpeed*ox(t)*e8(e,t.team)*(cx.tap+(cx.full-cx.tap)*i),o=a8(e,t.team)*_6.halfX-t.x,s=K(o,t.y);if(s<27&&(o*t.fx-t.y*t.fy)/s>.75)return dx(e,t,n,a);let c=.9,l={x:t.fx,y:t.fy,speed:a,lob:!1};return w6.forEach((n,r)=>{let i=n.x-t.x,o=n.y-t.y,s=K(i,o),u=(i*t.fx+o*t.fy)/s;e.breakers[r]!==t.team&&s<14&&u>c&&(c=u,l={x:i/s,y:o/s,speed:a,lob:!1,breaker:r})}),l}function mx(e,t,n,r){let i=Tb(e,t.team,_b.throw),a=(n?r.lobSpeed:r.shotSpeed)*ox(t)*i,o=.55,s={x:t.fx,y:t.fy,speed:n?a:Math.min(a,26*i),lob:n};for(let r of e.players){if(r.team!==t.team||r===t||r.mode===`down`||r.out)continue;let e=K(r.x-t.x,r.y-t.y);if(e<3||e>28)continue;let c=n?a:Math.min(a,(17+e*.8)*i),l=e/c,u=r.x+r.vx*l-t.x,d=r.y+r.vy*l-t.y,f=K(u,d),p=(u*t.fx+d*t.fy)/f,m=p-e*.008;p>(r.role===`Goalkeeper`?.93:.6)&&m>o-.2&&(o=m+.2,s={x:u/f,y:d/f,speed:c,lob:n})}return s}function hx(e,t,n,r){let i=e.links[t.team];if(i?.kind===4&&i.step===2&&i.a===n){let n=r.x*a8(e,t.team)>.3;n&&(r={...r,speed:r.speed*C4.power}),a5(e,i,n?`made`:`end`)}let a=e.ball;a.owner=-1,a.shooter=n,a.chain=0,a.aftertouch=sb,a.vx=r.x*r.speed,a.vy=r.y*r.speed,a.vz=r.lob?9:0,a.z=r.lob?1.2:.6,t.fx=r.x,t.fy=r.y,t.noPickup=15,t.buffer=0,e.events.push({type:`shot`,x:a.x,y:a.y,lob:r.lob,by:n,speed:r.speed})}function gx(e,t,n,r){let i=5,a=t.fx,o=t.fy;for(let n of e.players){if(n.team===t.team||n.mode===`down`||n.mode===`air`)continue;let r=n.x-t.x,s=n.y-t.y,c=K(r,s);if(c===0||c>=5||(r*t.fx+s*t.fy)/c<=.6)continue;let l=e.ball.owner===n.id?c-2.5:c;l<i&&(i=l,a=r/c,o=s/c)}t.fx=a,t.fy=o,t.heavy=K(t.vx,t.vy)*Math.sqrt(t.mass)>8.9;let s=t.heavy?r.chargeSpeed:r.tackleSpeed;t.vx=t.fx*s,t.vy=t.fy*s,t.mode=`tackle`,t.timer=cb,e.events.push({type:`lunge`,by:n,heavy:t.heavy})}function _x(e,t){return e.players.some(e=>{if(e.team===t.team||e.mode===`down`||e.mode===`air`)return!1;let n=e.x-t.x,r=e.y-t.y,i=n*t.fx+r*t.fy,a=Math.abs(n*t.fy-r*t.fx),o=(t.vx-e.vx)*t.fx+(t.vy-e.vy)*t.fy;return i>0&&a<1.2&&i-1.2<=o*t.timer*.016666666666666666+.6})}function vx(e){let t=(db.speed+(e.attr.SPD-70)*.12)/e.mass**.35*(1-pb.slow*nx(e)),n=Math.round((db.time+((e.attr.ATT+e.attr.AGR)/2-70)*.25)*(e.role===`Disruptor`?db.servo:1)),r=n*g6;return{speed:t,time:n,length:t*r-db.drag*r*r/2,up:e.role===`Disruptor`?db.spring:Math.round(db.up*Math.sqrt(e.mass))}}function yx(e,t){let n=e.players[e.ball.owner];if(n&&(n.team===t.team||n.mode===`air`))return;let r=n??e.ball,i=vx(t),a=Math.min(.4,K(r.x-t.x,r.y-t.y)/i.speed),o=r.x+r.vx*a-t.x,s=r.y+r.vy*a-t.y,c=K(o,s);return c>.2&&c<i.length+db.see?{x:o/c,y:s/c,d:c}:void 0}function bx(e,t,n){let r=K(n.x,n.y);r>.15&&(t.fx=n.x/r,t.fy=n.y/r);let i=yx(e,t);i&&i.x*t.fx+i.y*t.fy>db.cone&&(t.fx=i.x,t.fy=i.y);let a=vx(t);t.vx=t.fx*a.speed,t.vy=t.fy*a.speed,t.mode=`slide`,t.heavy=!1,t.timer=a.time,t.fireHeld=t.strikeHeld=lb,e.events.push({type:`slide`,by:t.id,x:t.x,y:t.y})}function xx(e,t,n){let r=n=>{if(n.team===t.team||n.mode===`down`||n.mode===`air`)return!1;let r=n.x-t.x,i=n.y-t.y,a=K(r,i),o=e.ball.owner===n.id;return a<=1.2+(o?db.reach:.1)&&r*t.fx+i*t.fy>=-.2*a&&(o||Math.abs(r*t.fy-i*t.fx)<db.square)},i=e.players[e.ball.owner],a=i&&r(i)?i:e.players.find(r);if(!a)return;let o=e.ball,s=i===a;if(s&&g8(e)===a.team){v8(e,t,-t.fx,-t.fy,n);return}Object.assign(a,{mode:`down`,timer:db.down,buffer:0,fireHeld:0,strikeHeld:0,noPickup:30,vx:a.vx*.5+t.fx*4,vy:a.vy*.5+t.fy*4}),n5(e,t,a,db.harm);let c=s&&(t.role===`Disruptor`||t.role===`Goalkeeper`),l=e.active===t.id||e.active===a.id;s&&Object.assign(o,{owner:c?t.id:-1,shooter:-1,aftertouch:0,chain:0,x:t.x+t.fx,y:t.y+t.fy,vx:t.fx*5,vy:t.fy*5,vz:2,z:.5}),t.mode=`recover`,t.timer=c&&t.role===`Goalkeeper`?S6.rise:s?8:db.spring,t.vx*=.5,t.vy*=.5,l&&(e.freeze=Math.ceil(n.hitstopTicks*.7)),e.events.push({type:`trip`,by:t.id,victim:a.id,x:a.x,y:a.y,dx:t.fx,dy:t.fy,stripped:s,clean:c,frozen:l})}function Sx(e,t,n){t.mode=`dive`,t.timer=58,t.side=Math.sign(n.vy)||1,t.reach=Math.max(.2,Math.min(2.3,n.z)),t.vy=n.vy,t.vx*=.2,e.events.push({type:`dive`,by:t.id})}function Cx(e,t,n,r,i=1,a=1,o=1){if(e.out)return;e.noPickup>0&&e.noPickup--;let s=K(t.x,t.y),c=s>.15,l=n?lx(e.strikeHeld):0,u=e.mode===`free`&&t.sprint&&c&&e.stamina>0&&!l;if(e.stamina=Math.max(0,Math.min(rx(e),e.stamina+(u?-.45*(1.7-e.attr.STA/100)/a:.22*a*o)*g6)),e.mode===`free`){let a=c?t.x/Math.max(1,s):0,o=c?t.y/Math.max(1,s):0,d=(u?r.sprintSpeed:r.runSpeed)*(n?.94:1)*(1-cx.legs*l)*ax(e)*i,f=a*d-e.vx,p=o*d-e.vy,m=K(f,p),h=(a*e.vx+o*e.vy<0||!c?r.brake:r.accel)*(e.role===`Goalkeeper`?1.7:1)*g6/e.mass,g=m>h?h/m:1;e.vx+=f*g,e.vy+=p*g,c&&(e.fx=t.x/s,e.fy=t.y/s)}else{if(e.mode!==`tackle`&&e.mode!==`slide`&&e.mode!==`air`&&!(e.mode===`dive`&&e.timer>36)){let t=K(e.vx,e.vy),n=t>0?Math.max(0,1-r.slide*g6/t):0;e.vx*=n,e.vy*=n}if(e.mode===`slide`){let n=K(e.vx,e.vy),r=n>0?Math.max(0,1-db.drag*g6/n):0,i=Math.max(0,t.x*e.fx+t.y*e.fy);e.vx=e.vx*r+(t.x-i*e.fx)*db.steer*g6,e.vy=e.vy*r+(t.y-i*e.fy)*db.steer*g6}--e.timer<=0&&(e.mode===`slide`?(e.mode=`recover`,e.timer=vx(e).up,e.vx*=.6,e.vy*=.6):e.mode===`tackle`?(e.mode=`recover`,e.timer=ub):e.mode===`air`?(e.mode=`recover`,e.timer=x4.land):e.mode=`free`);let n=e.mode===`air`?e.timer/x4.time:0;e.lift=4*x4.high*n*(1-n)}e.x+=e.vx*g6,e.y+=e.vy*g6;let d=_6.halfX-v6,f=_6.halfY-v6;(e.x<-d||e.x>d)&&(e.x=Math.max(-d,Math.min(d,e.x)),e.vx*=e.mode===`down`?-.5:0),(e.y<-f||e.y>f)&&(e.y=Math.max(-f,Math.min(f,e.y)),e.vy*=e.mode===`down`?-.5:0)}function wx(e,t){for(let n of e.pylons){let e=t.x-n.x,r=t.y-n.y,i=K(e,r),a=f5(n)+v6;i<a&&i>0&&(t.x=n.x+e/i*a,t.y=n.y+r/i*a)}}function Tx(e,t){let n=tb.thick+v6;Math.abs(t.x)>=n||eb.forEach((r,i)=>{let a=t.y-r.y,o=tb.half+v6-Math.abs(a);if(o<=0||!d8(e,i))return;let s=Math.sign(t.x-t.vx*.016666666666666666)||(t.team?1:-1);if(o<n-Math.abs(t.x)){t.y+=(Math.sign(a)||1)*o;return}let c=Math.abs(t.vx);t.x=s*n,t.vx*s<0&&(c>9&&e.events.push({type:`clang`,x:0,y:t.y,z:1,speed:c,body:!0}),t.vx*=t.mode===`down`?-.45:0)})}function Ex(e){let t=e.ball,n=tb.thick+y6;Math.abs(t.x)>=n||t.z>tb.height||eb.forEach((r,i)=>{if(Math.abs(t.y-r.y)>=tb.half+.35||!d8(e,i))return;let a=Math.sign(t.x-t.vx*.016666666666666666)||1;if(t.x=a*n,t.vx*a>=0)return;let o=K(t.vx,t.vy);t.vx*=-.8,t.aftertouch=0,o>5&&e.events.push({type:`clang`,x:t.x,y:t.y,z:t.z,speed:o,body:!1})})}function e5(e){for(let t=0;t<e.length;t++)for(let n=t+1;n<e.length;n++){let r=e[t],i=e[n];if(r.mode===`air`||i.mode===`air`||r.mode===`down`||i.mode===`down`||r.mode===`tackle`||i.mode===`tackle`||r.mode===`slide`||i.mode===`slide`)continue;let a=i.x-r.x,o=i.y-r.y,s=v6*2-K(a,o);if(s<=0||s===1.2)continue;let c=v6*2-s,l=a/c,u=o/c,d=i.mass/(r.mass+i.mass);r.x-=l*s*d,r.y-=u*s*d,i.x+=l*s*(1-d),i.y+=u*s*(1-d);let f=(r.vx-i.vx)*l+(r.vy-i.vy)*u;if(f>0){let e=f*.55;r.vx-=l*e*d,r.vy-=u*e*d,i.vx+=l*e*(1-d),i.vy+=u*e*(1-d)}}}var t5=-1/0;function n5(e,t,n,r=1){if(n.piece!==void 0){let t=n.piece===0;if(f6(e,n),t)return t5}let i=ix({...t.attr,POW:t.attr.POW*Cb(e,t.team)},n.attr)*wb(e,t.team)*r/Cb(e,n.team)/t8(e,n.team),a=n.energy;return n.energy=Math.max(0,a-i),a>0&&n.energy===0&&e.events.push({type:`spent`,by:t.id,victim:n.id,x:n.x,y:n.y}),i-a}function r5(e,t,n,r,i){r!==t5&&n.energy===0&&e.phase===`play`&&s8(e)<r8.base+r*r8.excess+(n.hurt?hb.risk:0)+(e.mood?.risk??0)&&ex(e,n,t,i)}function i5(e,t,n){let r=m4(e,t);if(!r)return!1;e.links[t.team]=r;for(let n of[t,e.players[r.b]])n.stamina-=p4(e,t.team),n.buffer=0,n.fireHeld=n.strikeHeld=0;if(e.events.push({type:`link`,move:`start`,kind:r.kind,team:t.team,a:r.a,b:r.b,x:r.x,y:r.y}),r.kind===4){let n=e.players[r.b],i=n.x+n.vx*.12-t.x,a=n.y+n.vy*.12-t.y,o=K(i,a)||1;hx(e,t,t.id,{x:i/o,y:a/o,speed:C4.speed,lob:!1}),e.ball.aftertouch=0,t.noPickup=6}if(r.kind===0){let i=r.x-t.x,a=r.y-t.y,o=K(i,a);e.ball.x=t.x+i/o*.75,e.ball.y=t.y+a/o*.75,hx(e,t,t.id,{x:i/o,y:a/o,speed:n.shotSpeed*ox(t)*e8(e,t.team),lob:!1}),e.ball.aftertouch=0}return!0}function a5(e,t,n){let r=e.players[t.a],i=e.players[t.b];e.links[r.team]=void 0,n===`broken`&&(r.stamina=i.stamina=0),e.events.push({type:`link`,move:n,kind:t.kind,team:r.team,a:t.a,b:t.b,x:e.ball.x,y:e.ball.y})}function o5(e,t){for(let n of e.links)n&&(n.age++,n.kind===0?s5(e,n):n.kind===1?c5(e,n,t):n.kind===2?i3(e,n):n.kind===3?a3(e,n,t):o3(e,n))}function s5(e,t){let n=e.ball,r=e.players[t.b],i=e.players[n.owner];if(n.owner===t.b)return a5(e,t,`made`);if(i&&i.team!==r.team)return a5(e,t,`broken`);if(i)return a5(e,t,`end`);if(n.shooter!==t.a||r.mode===`down`)return a5(e,t,`broken`);if(t.age>l4.lasts)return a5(e,t,`end`);t.bounced&&_4(e,t)}function c5(e,t,n){let r=e.players[t.at],i=[e.players[t.a],e.players[t.b]],a=e.players[e.ball.owner],o=(n,r)=>{for(let e of i)e.mode!==`down`&&(e.mode=`recover`,e.timer=r,e.vx*=.5,e.vy*=.5);a5(e,t,n)};if(i.some(e=>e.mode===`down`))return o(`broken`,34);if(r.mode===`down`||a&&a.team!==r.team)return o(`end`,8);if(a!==r||t.age>l4.wind+40)return o(`broken`,34);let s=Math.max(4,l4.wind+l4.late-t.age),c=0;for(let n of i){let i=r.x+r.vx*g6*2-n.x,a=r.y+r.vy*g6*2-n.y,o=K(i,a)||1;if(n.fx=i/o,n.fy=a/o,t.age<=l4.wind){n.vx*=.8,n.vy*=.8,e.brains[n.id].windup=2;continue}n.mode!==`tackle`&&(n.mode=`tackle`,n.heavy=!0,e.brains[n.id].windup=0,e.events.push({type:`lunge`,by:n.id,heavy:!0}));let l=Math.min(l4.pace,o/(s*g6));n.timer=10,n.vx=n.fx*l,n.vy=n.fy*l,o<1.75&&c++}c===2&&l5(e,t,r,i,n)}function l5(e,t,n,r,i){let a=ix(r[0].attr,n.attr)>=ix(r[1].attr,n.attr)?r[0]:r[1],o=e.ball,s=s8(e)<.5?-1:1;for(let e of r)e.mode=`recover`,e.timer=14,e.vx*=.15,e.vy*=.15;Object.assign(n,{mode:`down`,timer:l4.down,buffer:0,fireHeld:0,strikeHeld:0,noPickup:30,vx:a.fx*3,vy:a.fy*3,fx:-a.fx,fy:-a.fy}),Object.assign(o,{owner:-1,shooter:-1,aftertouch:0,chain:0,vx:-a.fy*s*6,vy:a.fx*s*6,vz:6,z:1});let c=n5(e,a,n,l4.harm);e.freeze=i.heavyHitstopTicks+3,a5(e,t,`made`),e.events.push({type:`tackle`,by:a.id,frozen:!0,x:n.x,y:n.y,dx:a.fx,dy:a.fy,heavy:!0,power:1,mass:(r[0].mass+r[1].mass)/2,victim:n.id,stripped:!0}),r5(e,a,n,c,i)}function u5(e,t){let n=yx(e,t),r=K(t.vx,t.vy);if(!n||r<6||(t.vx*n.x+t.vy*n.y)/r<.3)return;let i=Math.sign(t.vx*n.y-t.vy*n.x),a=Math.abs(t.vx*n.y-t.vy*n.x),o=Math.min(a,db.home*g6),s=-t.vy/r,c=t.vx/r;t.vx+=s*i*o,t.vy+=c*i*o;let l=K(t.vx,t.vy);t.vx*=r/l,t.vy*=r/l,t.fx=t.vx/r,t.fy=t.vy/r}function d5(e,t,n,r=fb){let i=e.players[t],a=i.attr.POW*Cb(e,i.team);if(i.mode===`air`)return;if(wx(e,i),Tx(e,i),i.mode===`slide`)return u5(e,i),xx(e,i,n);if(i.mode!==`tackle`||f4(e,t))return;let o=e.players.find(e=>{if(e.team===i.team||e.mode===`down`||e.mode===`air`)return!1;let t=e.x-i.x,n=e.y-i.y;return K(t,n)<=1.5499999999999998&&t*i.fx+n*i.fy>=0});if(!o){r.strike&&(r.fire?i.fireHeld>db.from:i.timer<cb-db.from)&&!_x(e,i)&&bx(e,i,r);return}i.fireHeld>0&&(i.fireHeld=lb),i.strikeHeld>0&&(i.strikeHeld=lb);let s=e.ball.owner===o.id;if(s&&g8(e)===o.team){v8(e,i,-i.fx,-i.fy,n);return}let c=(i.vx-o.vx)*i.fx+(i.vy-o.vy)*i.fy,l=Math.max(0,Math.min(1,(c-9)/24)),u=Math.max(0,Math.min(1,l*(.65+a/200)+(a-70)*.004)),d=e.active===i.id||e.active===o.id,f=.2+.2*i.mass;i.mode=`recover`,i.vx*=f,i.vy*=f;let p=l*.5+a*.006+i.attr.AGR*.002+(i.heavy?.12:0)+(i.mass-1)*.12-pb.weak*nx(i)<(o.mass-1)*.12+o.attr.DEF*.005+o.attr.POW*.003;if(i.timer=p?26:8,p)o.vx*=.4,o.vy*=.4;else{let e=(i.heavy?n.heavyKnockback:n.knockback)*Math.max(.7,Math.min(1.35,Math.sqrt(i.mass/o.mass)))*(1-pb.soft*nx(i));o.mode=`down`,o.timer=i.heavy?n.heavyDownTicks:n.downTicks,o.buffer=0,o.fireHeld=o.strikeHeld=0,o.vx=i.fx*e,o.vy=i.fy*e,o.fx=-i.fx,o.fy=-i.fy}let m=n5(e,i,o),h=s&&!p;if(h){let t=e.ball,n=s8(e)<.5?-1:1;t.owner=-1,t.shooter=-1,t.aftertouch=0,t.chain=0,t.vx=i.fx*5-i.fy*n*4,t.vy=i.fy*5+i.fx*n*4,t.vz=4,t.z=1,o.noPickup=30}let g=d||i.heavy&&h;g&&(e.freeze=i.heavy?n.heavyHitstopTicks:n.hitstopTicks),e.events.push({type:`tackle`,by:t,frozen:g,x:o.x,y:o.y,dx:i.fx,dy:i.fy,heavy:i.heavy,power:u,mass:(i.mass+o.mass)/2,victim:o.id,stripped:h}),r5(e,i,o,m,n)}var f5=e=>e.hits>=3?x6:b6;function p5(e,t,n){let r=e.ball;if(r.owner>=0){let t=e.players[r.owner];r.x=t.x+t.fx*.75,r.y=t.y+t.fy*.75,r.z=.75+t.lift,t.mode===`dive`&&(r.x=t.x+t.fx*.35,r.y=t.y+t.side*1.25,r.z=t.timer>36?t.reach:.45),r.vx=t.vx,r.vy=t.vy,r.vz=0;let i=_6.halfX-y6,a=_6.halfY-y6;r.x=Math.max(-i,Math.min(i,r.x)),r.y=Math.max(-a,Math.min(a,r.y)),r.x*t.x<0&&t.mode!==`air`&&eb.forEach((n,i)=>{Math.abs(r.y-n.y)<tb.half&&d8(e,i)&&(r.x=Math.sign(t.x)*(tb.thick+y6))}),e.phase===`play`&&r.x*a8(e,t.team)>=i-.01&&Math.abs(r.y)<C6.half&&!h8(e,r.x)&&tx(e,t.team,t.id,n);return}if(r.aftertouch>0){r.aftertouch--;let i=t[r.shooter],a=K(r.vx,r.vy);if(i&&(i.curve||r.shooter===e.active&&(i.fire||i.strike))&&a>1){let e=-r.vy/a,t=r.vx/a,o=i.x*e+i.y*t;r.vx+=e*o*n.curve*g6,r.vy+=t*o*n.curve*g6;let s=a/K(r.vx,r.vy);r.vx*=s,r.vy*=s}}let i=1-n.ballDrag*g6;r.vx*=i,r.vy*=i,r.vz-=26*g6,r.x+=r.vx*g6,r.y+=r.vy*g6,r.z+=r.vz*g6,r.z<0&&(r.vz<-5&&(e.events.push({type:`bounce`,x:r.x,y:r.y,speed:-r.vz}),r.vx*=.9,r.vy*=.9),r.z=0,r.vz=r.vz<-3?-r.vz*.42:0);let a=_6.halfX-y6,o=_6.halfY-y6;if(r.x<-a||r.x>a){let t=e.phase===`play`&&Math.abs(r.y)<C6.half&&r.z<C6.height&&h8(e,r.x);if(e.phase===`play`&&!t&&Math.abs(r.y)<C6.half&&r.z<C6.height)return tx(e,Math.sign(r.x)===a8(e,0)?0:1,r.shooter,n);if(e.phase===`goal`){r.x=Math.sign(r.x)*a,r.vx=0,r.vy=0;return}let i=Math.abs(Math.abs(r.y)-C6.half)<.55&&r.z<C6.height+.4||Math.abs(r.y)<C6.half&&r.z<C6.height+.6;t?(e.events.push({type:`clang`,x:r.x,y:r.y,z:r.z,speed:K(r.vx,r.vy),body:!1}),r.aftertouch=0):e.events.push({type:`wall`,x:r.x,y:r.y,z:r.z,speed:K(r.vx,r.vy),post:i}),r.x=Math.max(-a,Math.min(a,r.x)),r.vx*=-n.wallBounce}if((r.y<-o||r.y>o)&&(e.events.push({type:`wall`,x:r.x,y:r.y,z:r.z,speed:K(r.vx,r.vy),post:!1}),m5(e),r.y=Math.max(-o,Math.min(o,r.y)),r.vy*=-n.wallBounce),Ex(e),e.pylons.forEach((t,r)=>v5(e,t,r,n)),e.phase===`play`){for(let r of x8(e))if(g5(e,r,t[r.id]??fb,n))break}}function m5(e){let t=e.ball,n=K(t.vx,t.vy);if(e.phase!==`play`||t.shooter<0||n<8||t.z>2.6)return;let r=w6.findIndex(e=>e.y*t.y>0&&Math.abs(t.x-e.x)<2.05),i=e.players[t.shooter].team;r<0||e.breakers[r]===i||(e.breakers[r]=i,e.springs[r]=E6.holds,e.breakers.forEach((t,n)=>{t===i&&(e.springs[n]=Math.max(e.springs[n],E6.rewind))}),e.events.push({type:`breaker`,index:r,team:i,by:t.shooter,held:c8(e,i),speed:n,x:t.x,y:w6[r].y}))}function h5(e,t,n,r,i){let a=e.ball;n>8&&(t.vx+=a.vx*.09/t.mass,t.vy+=a.vy*.09/t.mass),a.shooter>=0&&e.players[a.shooter].team!==t.team&&t.role!==`Goalkeeper`&&n8(e,t.team,`Overdrive`),a.owner=t.id,a.aftertouch=0,a.chain=0;let o=e.links[t.team];return o?.kind===4&&o.a===t.id&&o.step===1&&(o.step=2,o.age=0),e.events.push({type:`pickup`,by:t.id,speed:n}),t.buffer>0&&hx(e,t,t.id,t.first===`shot`?px(e,t,r,i):e.active===t.id?mx(e,t,!1,i):fx(e,t,!1,r,i)),!0}function g5(e,t,n,r){let i=e.ball;if(t.noPickup>0)return!1;let a=e.links[t.team];if(a?.kind===4&&a.b===t.id&&a.step<2)return!1;if(t.role===`Goalkeeper`)return _5(e,t,n,r);let o=t.mode===`slide`;if(t.mode!==`free`&&!o||i.z>(o?db.low:2)||K(i.x-t.x,i.y-t.y)>(.95+(o?.8:.35))*Tb(e,t.team,_b.hands))return!1;if(g8(e)===+!t.team)return y8(e,t,r);let s=K(i.vx,i.vy);if(i.shooter>=0&&e.players[i.shooter].team===t.team||s<=17)return h5(e,t,s,n,r);let c=.3+(t.attr.ATT-70)*.008+(t.attr.INT-70)*.004-(s-26)*.014-(i.z>1.3?.12:0)+(o?.25:0);if(s8(e)<=c)return h5(e,t,s,n,r);if(t.noPickup=24,Math.abs((t.x-i.x)*i.vy-(t.y-i.y)*i.vx)/s>.62)return!1;let l=i.vx/s,u=i.vy/s,d=(s8(e)-.5)*1.6,f=-l-u*d,p=-u+l*d,m=K(f,p),h=e.active===t.id||s>30;return t.vx+=l*s*.3/t.mass,t.vy+=u*s*.3/t.mass,s>24&&t.mass<1.2&&(t.mode=`recover`,t.timer=16),i.vx=f/m*s*.36,i.vy=p/m*s*.36,i.vz=5,i.aftertouch=0,i.shooter=-1,i.chain=0,h&&(e.freeze=r.hitstopTicks),e.events.push({type:`body`,by:t.id,x:i.x,y:i.y,dx:l,dy:u,speed:s,frozen:h}),!1}function _5(e,t,n,r){let i=e.ball,a=t.mode===`dive`,o=a&&t.timer>36;if(t.mode!==`free`&&!a)return!1;let s=(i.y-t.y)*t.side;if(!(a?Math.abs(i.x-t.x)<.95&&s>-.7&&s<S6.stretch&&(o?Math.abs(i.z-t.reach)<1.15:i.z<.9):K(i.x-t.x,i.y-t.y)<.95+S6.stand&&i.z<2.7))return!1;if(g8(e)===+!t.team)return y8(e,t,r);let c=K(i.vx,i.vy);if(i.shooter>=0&&e.players[i.shooter].team===t.team||c<=15)return h5(e,t,c,n,r);let l=(t.attr.DEF-70)*.006+(t.attr.INT-70)*.004,u=s8(e)<=.74+l-(c-26)*.012-(a?.08:0),d=a?Math.abs(s)<S6.chest:Math.abs((t.x-i.x)*i.vy-(t.y-i.y)*i.vx)/c<S6.square,f=u?s8(e)<.62+l-(c-20)*.028?`held`:`beaten`:d?`spilled`:`touched`;if(e.events.push({type:`save`,by:t.id,x:i.x,y:i.y,speed:c,how:f}),e.freeze=r.hitstopTicks,f===`held`&&n8(e,t.team,`Iron Grip`),f===`held`)return h5(e,t,c,n,r);if(f===`touched`){let n=Math.sign(i.y-t.y)||t.side;return t.noPickup=24,i.aftertouch=0,i.vx*=S6.slow,i.vy=i.vy*S6.slow+n*(2+s8(e)*5),i.vz=1+s8(e)*4,!1}if(f===`spilled`)return t.vx+=i.vx*.16/t.mass,t.noPickup=26,i.x=t.x-Math.sign(t.x)*.95,i.vx=-Math.sign(t.x)*(3+s8(e)*5),i.vy=(s8(e)-.5)*9,i.vz=3,i.aftertouch=0,i.shooter=-1,i.chain=0,!1;let p=-Math.sign(t.x),m=Math.abs(i.y-t.y)>.25?Math.sign(i.y-t.y):t.side;return t.vx+=i.vx*.1/t.mass,t.noPickup=20,i.vx=p*(5+s8(e)*5),i.vy=m*(11+s8(e)*5),i.vz=5,i.aftertouch=0,i.shooter=-1,i.chain=0,!1}function v5(e,t,n,r){let i=e.ball,a=i.x-t.x,o=i.y-t.y,s=K(a,o),c=f5(t)+y6;if(s>=c||s===0)return;a/=s,o/=s,i.x=t.x+a*c,i.y=t.y+o*c;let l=t.hits>=3;if(l){let e=.92,n=.392*t.twist;[a,o]=[a*e-o*n,a*n+o*e]}let u=i.vx*a+i.vy*o;if(u>=0)return;let d=K(i.vx,i.vy);i.vx-=2*u*a,i.vy-=2*u*o;let f=Math.min(r.pylonBounce,40/Math.max(d,1));i.vx*=f,i.vy*=f,i.aftertouch=0;let p=e.players[i.shooter]&&e.links[e.players[i.shooter].team];if(p&&p.kind===0&&p.at===n&&!p.bounced){let t=e.players[p.b],n=K(t.x-i.x,t.y-i.y)/l4.speed,r=t.x+t.vx*n-i.x,a=t.y+t.vy*n-i.y,o=K(r,a)||1,s=.3*(a>=0?1:-1)*(r>=0?1:-1),c=r/o-a/o*s,l=a/o+r/o*s,u=K(c,l);i.vx=c/u*l4.speed,i.vy=l/u*l4.speed,i.vz=3,p.bounced=!0}if(d<6)return;i.chain++;let m=!l&&e.phase===`play`&&i.shooter>=0;l||t.hits++;let h=m?Math.round(r.pylonPoints*l8(e,e.players[i.shooter].team)):0;m&&(e.score[e.players[i.shooter].team]+=h),e.events.push({type:`pylon`,x:i.x,y:i.y,index:n,hits:t.hits,scored:m,chain:i.chain,points:h})}var y5=(e,t)=>Math.sqrt(e*e+t*t),b5=(e,t,n)=>Math.max(t,Math.min(n,e));function x5(e,t){let n=e.players.filter(e=>e.team===t),r=e.players.filter(e=>e.team!==t),i=e.ball,a=i.owner>=0?e.players[i.owner]:void 0,o=a?.team===t,s=i.x+i.vx*.3,c=i.y+i.vy*.3,l=n.filter(e=>e.role!==`Goalkeeper`&&e.mode!==`down`).map(e=>({p:e,d:y5(s-e.x,c-e.y)-(e.role===`Enforcer`?3:e.role===`Disruptor`&&!a?1.5:0)+(e.role===`Tank`?1.5:0)})).sort((e,t)=>e.d-t.d||e.p.id-t.p.id),u=a8(e,t),d=l[0]?.p.id??-1,f=l[1]?.p.id??-1,p=-1,m=0,h=0;if(a&&!o){let e=-u*_6.halfX-a.x,t=y5(e,a.y);if(t<23&&t>5){let r=Math.min(4.2,t*.45)/t;m=a.x+e*r+a.vx*.12,h=a.y*(1-r)+a.vy*.12;let i=14;for(let e of n){let t=y5(e.x-m,e.y-h);e.role!==`Goalkeeper`&&e.mode===`free`&&e.id!==d&&t<i&&(i=t,p=e.id)}}}let g=-1,_=e.overload;if(_.spot>=0&&_.age>-40){let e=rb[_.spot].y,t=13;for(let r of n){let n=y5(r.x,r.y-e)-(r.role===`Playmaker`?6:0)-(r.attr.INT-70)*.06;r.role!==`Goalkeeper`&&r.mode===`free`&&r!==a&&r.id!==d&&r.id!==p&&n<t&&(t=n,g=r.id)}}let v=[];return e.loot?.items.forEach((e,t)=>{if(e.place<0||e.age<-20||e.age>u6.stay-40)return;let{x:r,y:i}=l6[e.place],o=9,s=-1;for(let e of n){let n=y5(e.x-r,e.y-i)-(e.role===`Playmaker`?4:0)-(t&&e.role===`Tank`?2:0);e.role!==`Goalkeeper`&&e.mode===`free`&&(!t||e.piece===void 0)&&e!==a&&e.id!==d&&e.id!==f&&e.id!==p&&e.id!==g&&n<o&&(o=n,s=e.id)}s>=0&&v.push({id:s,x:r,y:i})}),{dir:u,mates:n,foes:r,carrier:a,ours:o,first:d,second:f,bx:s,by:c,guard:p,gx:m,gy:h,fetch:g,grab:v}}function S5(e){if(e.freeze>0)return e.players.map(()=>fb);e.ball.owner>=0&&e.brains[e.ball.owner].held++;let t=[x5(e,0),x5(e,1)];return e.grudge&&e.phase===`play`&&e.grudge.wait>0&&e.grudge.wait--,e.players.map(n=>(e.ball.owner!==n.id&&(e.brains[n.id].held=0),w5(e,n,t[n.team])))}function C5(e,t,n,r,i=!1){let a=Math.abs(t.x)<9?m8(e,t.x,t.y,n,r,Math.min(45,Math.abs(t.x)*6),.7):-1;if(a>=0){let e=eb[a].y;r=e+(t.y>=e?1:-1)*(tb.half+1.5),n=t.x*(Math.abs(t.y-r)>1.2?.6:-1),Math.abs(t.x)<1.6&&Math.abs(t.y-r)>1.2&&(n=t.x)}let o=n-t.x,s=r-t.y,c=y5(o,s);if(c<.5)return fb;o/=c,s/=c;for(let r of e.pylons){let e=r.x-t.x,i=r.y-t.y,a=e*o+i*s,l=e*s-i*o;if(a<=0||a>Math.min(c,4.5)||Math.abs(l)>f5(r)+.8)continue;let u=l>=0?1:-1;o-=s*u*.9,s+=(n-t.x)/c*u*.9}let l=y5(o,s),u=Math.min(1,c/1.5);return{...fb,x:o/l*u,y:s/l*u,sprint:i&&t.stamina>.12}}function w5(e,t,n){let r=e.brains[t.id];r.cooldown>0&&r.cooldown--;let i=f4(e,t.id);if(i){if(i.kind!==4||i.step!==2||i.a!==t.id||e.ball.owner!==t.id)return fb;let r=n.foes.find(e=>e.role===`Goalkeeper`);return l7(e,t,n.dir*_6.halfX,(r.y>0?-1:1)*(1.6+s8(e)*1.3),34,!1)}if(t.mode!==`free`)return r.windup=0,t.mode===`tackle`&&r.legs?{...fb,fire:!0,strike:!0}:fb;if(r.legs=!1,e.phase!==`play`)return C5(e,t,Math.min(t.home[0],-3)*n.dir,t.home[1]*n.dir);if(e.ball.owner===t.id)return p7(e,t,n);if(t.role===`Goalkeeper`)return o7(e,t,n);if(e.grudge&&mb(e)===t){let r=e7(e,t,n,e.grudge);if(r)return r}if(t.id===n.fetch)return C5(e,t,0,rb[e.overload.spot].y,!0);let a=n.grab.find(e=>e.id===t.id);if(a)return C5(e,t,a.x,a.y,!0);if(!n.carrier){if(t.id===n.first)return C5(e,t,n.bx,n.by,y5(n.bx-t.x,n.by-t.y)>5);if(t.id===n.second&&(t.role===`Enforcer`||t.role===`Disruptor`))return C5(e,t,n.bx,n.by,!0)}else if(n.ours){let r=T5(e,t,n);if(r)return r}else{if(r.cooldown===0&&(t.role===`Disruptor`||t.role===`Tank`)&&e.brains[n.carrier.id].held>14&&m4(e,t)?.kind===3&&s8(e)<t.attr.INT*l4.wit)return{...fb,link:!0};let i=r7(e,t,n);if(i)return i;if(t.id===n.first)return n7(e,t,n.carrier);if(t.id===n.guard)return C5(e,t,n.gx,n.gy,y5(n.gx-t.x,n.gy-t.y)>1.5);if(t.id===n.second&&t.role===`Enforcer`)return n7(e,t,n.carrier);if(t.id===n.second&&t.role!==`Striker`)return C5(e,t,n.carrier.x-n.dir*6,n.carrier.y*.75,!0);let a=i7(e,t,n);if(a)return a}return a7(e,t,n)}function T5(e,t,n){let r=n.carrier,i=r.x*n.dir,a=y5(t.x-r.x,t.y-r.y),o=t.stamina>p4(e,t.team)+.15;if(e.links[t.team]||t.stamina<p4(e,t.team)||r.stamina<p4(e,t.team)||a>l4.call)return;if(Math.abs(i)<x4.middle+3&&(t.role===`Tank`&&r.role===`Striker`||t.role===`Striker`&&r.role===`Tank`)){let n=t.y>=r.y?1:-1;return C5(e,t,b5(r.x+r.vx*.25,-28,28),b5(r.y+n*2.6,-15.5,15.5),o)}let s=e=>e.role===`Striker`||e.role===`Playmaker`;if(y5(n.dir*_6.halfX-r.x,r.y)<C4.near+4&&(t.star&&s(r)||r.star&&s(t))){let i=t.y>=r.y?1:-1;return C5(e,t,b5(r.x+n.dir*3,-24,24),b5(r.y+i*7,-13,13),o)}}var E5=300;function e7(e,t,n,r){if(r.wait>0)return;let i=e.brains[t.id],a=e.players[e.active]??(n.carrier&&!n.ours?n.carrier:t7(n.foes,t));if(!a||a.role===`Goalkeeper`||a.mode===`down`||++r.chase>E5){r.chase>E5&&(r.wait=r.every,r.chase=0),i.windup=0;return}let o=y5(a.x-t.x,a.y-t.y),s=Math.min(.35,o/30),c=C5(e,t,a.x+a.vx*s,a.y+a.vy*s,!0),l=s4(e,t);return i.windup>0?--i.windup===0?(r.wait=r.every,r.chase=0,i.cooldown=90,{...c,fire:!0}):{...c,x:c.x*.5,y:c.y*.5,sprint:!1}:(o<3.4&&t.fireHeld===0&&(e.ball.owner!==a.id||e.brains[a.id].held>20+l.grace)&&(i.windup=13+l.tell),c)}var t7=(e,t)=>e.filter(e=>e.role!==`Goalkeeper`&&!e.out&&e.mode===`free`).reduce((e,n)=>e&&y5(e.x-t.x,e.y-t.y)<=y5(n.x-t.x,n.y-t.y)?e:n,void 0);function n7(e,t,n){let r=e.brains[t.id],i=y5(n.x-t.x,n.y-t.y),a=Math.min(.35,i/30),o=s4(e,t),s=y5(n.x+a8(e,t.team)*_6.halfX,n.y)<22,c=C5(e,t,n.x+n.vx*a,n.y+n.vy*a,i>3.5||t.role===`Enforcer`);return r.windup>0?--r.windup===0?(r.cooldown=Math.round((200-(t.attr.AGR-50)*1.8)*(s?.4:.8)),{...c,fire:!0}):e.active===n.id&&!c.sprint?{...c,x:c.x*.5,y:c.y*.5}:c:g8(e)===n.team&&t.attr.INT>65&&e.power[n.team][1]>25?i<3?{...c,x:0,y:0,sprint:!1}:c:t.role===`Disruptor`&&i>3.6&&i<db.far&&r.cooldown===0&&t.fireHeld===0&&e.brains[n.id].held>30&&((n.x-t.x)*t.fx+(n.y-t.y)*t.fy)/i>.8?(r.legs=!0,r.cooldown=s?150:260,{...c,fire:!0}):(i<3.4&&r.cooldown===0&&t.fireHeld===0&&e.brains[n.id].held>20+o.grace&&(r.windup=(e.active===n.id?s?10:13:9)+o.tell),c)}function r7(e,t,n){if(t.role!==`Tank`&&t.role!==`Enforcer`)return;let r=n.carrier,i=e.brains[t.id],a=y5(t.x-r.x,t.y-r.y);if(a<l4.reach*xb(e,t.team)&&i.cooldown===0&&e.brains[r.id].held>20&&m4(e,t)?.kind===1&&s8(e)<t.attr.AGR*l4.nerve)return{...fb,link:!0};if(t.id===n.first||a>13||t.stamina<p4(e,t.team)||r.role===`Goalkeeper`)return;let o=n.mates.find(e=>e!==t&&e.mode===`free`&&e.role!==t.role&&(e.role===`Tank`||e.role===`Enforcer`)&&y5(e.x-r.x,e.y-r.y)<6);if(!o)return;let s=r.x-o.x,c=r.y-o.y,l=y5(s,c)||1;return C5(e,t,b5(r.x+s/l*3.6+r.vx*.2,-28,28),b5(r.y+c/l*3.6+r.vy*.2,-16,16),!0)}function i7(e,t,n){if(t.role!==`Enforcer`&&t.role!==`Tank`||e.brains[t.id].cooldown>0)return;let r=n.foes.find(e=>e.mode===`free`&&y5(e.x-t.x,e.y-t.y)<2.8);if(!(!r||s8(e)>t.attr.AGR*3e-4))return e.brains[t.id].cooldown=420,{...C5(e,t,r.x,r.y),fire:!0}}function a7(e,t,n){let r=e.ball,i=r.x*n.dir,[a,o]=t.home,s=e.brains[t.id],c=a*.8+i*.55+(n.ours?5:-5),l=o*n.dir*(n.ours?1.1:.8)+r.y*.22;if(n.ours&&(t.role===`Striker`||t.role===`Playmaker`)&&(--s.roam<-70&&(s.roam=40+Math.floor(s8(e)*60)),l+=s.roam>0?3.2:-3.2,t.role===`Striker`&&(c+=3),w6.forEach((r,i)=>{let a=Math.abs(r.x-c*n.dir);e.breakers[i]!==t.team&&a<9&&r.y*l>0&&(l+=Math.sign(r.y)*2.5*(1-a/9))})),!n.ours&&n.carrier&&(t.role===`Disruptor`||t.role===`Tank`||t.role===`Playmaker`)){let r,i=11;for(let e of n.foes){if(e===n.carrier)continue;let t=y5(e.x-c*n.dir,e.y-l);t<i&&(i=t,r=e)}if(r){let i=t.role===`Disruptor`?.3:0,a=t.role===`Tank`?.22:.06;if(t.role===`Disruptor`&&r.x*n.carrier.x<0){let i=r.y+(n.carrier.y-r.y)*-r.x/(n.carrier.x-r.x);return eb.forEach((t,n)=>{d8(e,n,20)&&Math.abs(i-t.y)<tb.half+.6&&(i=t.y+(i>=t.y?1:-1)*(tb.half+1.2))}),C5(e,t,Math.sign(r.x)*1.8,b5(i,-15.5,15.5),!0)}c=(r.x+(n.carrier.x-r.x)*i)*n.dir,c+=(-_6.halfX-c)*a,l=r.y+(n.carrier.y-r.y)*i-r.y*a}}c=b5(c,-25,25),l=b5(l,-15.5,15.5);let u=y5(c*n.dir-t.x,l-t.y);return C5(e,t,c*n.dir,l,u>8)}function o7(e,t,n){let r=e.ball,i=-n.dir*_6.halfX,a=r.x-i,o=y5(a,r.y);if(!n.carrier&&o<7&&y5(r.vx,r.vy)<14)return C5(e,t,r.x,r.y,!0);if(n.carrier&&!n.ours&&o<8.5){let r=n.carrier,i=y5(r.x-t.x,r.y-t.y),a=C5(e,t,r.x+r.vx*.12,r.y+r.vy*.12,!0);if(i<3&&e.brains[t.id].cooldown===0&&t.fireHeld===0)return e.brains[t.id].cooldown=75,{...a,dive:{vy:0,z:0,feet:!0}};if(i<6)return a}let s=r.aftertouch===0||40-r.aftertouch>=S6.react-t.attr.INT*.12;if(r.owner<0&&r.vx*n.dir<-13){let e=(t.x-r.x)/r.vx;if(!s&&e>0)return fb;if(e>.03&&e<.42){let n=r.y+r.vy*e,i=Math.max(.2,r.z+r.vz*e-13*e*e),a=n-t.y;if(Math.abs(a)>.85&&Math.abs(n)<C6.half+.5&&i<C6.height+.4)return{...fb,dive:{vy:Math.sign(a)*b5((Math.abs(a)-.9)/e,3,S6.leap),z:i}};if(e<.25)return fb}}let c=o>20?3.2:2.4,l=r.y/Math.max(o,1)*c;if(s&&r.owner<0&&r.vx*n.dir<-8){let e=(t.x-r.x)/r.vx;e>0&&e<.35+t.attr.INT*.006&&(l=r.y+r.vy*e)}return C5(e,t,i+n.dir*Math.max(1.1,Math.abs(a)/Math.max(o,1)*c),b5(l,-C6.half-.2,C6.half+.2),!0)}var s7=(e,t,n)=>e.reduce((e,r)=>r.mode===`down`?e:Math.min(e,y5(r.x-t,r.y-n)),99);function c7(e,t,n,r,i){let a=r-t,o=i-n,s=a*a+o*o||1;return e.reduce((e,r)=>{if(r.mode===`down`)return e;let i=b5(((r.x-t)*a+(r.y-n)*o)/s,0,1);return i<.08?e:Math.min(e,y5(r.x-t-a*i,r.y-n-o*i))},99)}function l7(e,t,n,r,i,a,o=!1){let s=(100-t.attr.THR)*.0032,c=n-t.x,l=r-t.y,u=y5(c,l)||1,d=(s8(e)+s8(e)-1)*s,f=c/u-l/u*d,p=l/u+c/u*d,m=y5(f,p),h={x:f/m,y:p/m,speed:i*(1+(t.attr.THR-70)*.005)*(o?Tb(e,t.team,_b.throw):e8(e,t.team)),lob:a};return{...fb,kick:h}}var u7=1.3,d7=12;function f7(e,t,n){let r,i=n;return w6.forEach((n,a)=>{let o=y5(n.x-t.x,n.y-t.y);e.breakers[a]!==t.team&&o<i&&m8(e,t.x,t.y,n.x,n.y)<0&&(i=o,r=n)}),r}function p7(e,t,n){let r=e.brains[t.id],i=n.dir*_6.halfX,a=y5(i-t.x,t.y),o=s7(n.foes,t.x,t.y),s=t.role===`Goalkeeper`,c=h8(e,n.dir)&&e.power[+!t.team][0]>20,l=e.players[e.active],u=!s&&!!l&&l.team!==t.team&&l.mode===`free`&&y5(l.x-t.x,l.y-t.y)<4.5;r.held===1&&(r.alert=s8(e)<.38+(t.attr.INT-50)*.008);let d=s?34:s4(e,t).dwell+(u&&r.alert?9+Math.round((90-t.attr.INT)*.25):24+Math.round((90-t.attr.INT)*.5)),f=e.links[+!t.team],p=(f?.kind===1||f?.kind===3)&&f.at===t.id;if(p&&f.age===(f.kind===3?6:l4.wind-5)&&s8(e)<.25+(t.attr.INT-50)*.01){let r=m7(e,t,n);return r?l7(e,t,r.x,r.y,r.lob?23:32,r.lob,!0):l7(e,t,t.x+n.dir*14,t.y>0?13:-13,23,!0)}if(!p&&r.held>=d&&(r.held-d)%(u&&r.alert?6:10)==0){if(!s&&!c){let r=m4(e,t),i=r&&e.players[r.b];if(r&&i&&r.kind===4&&c7(n.foes,t.x,t.y,i.x,i.y)>1.1&&c7(n.foes,i.x,i.y,t.x+n.dir*3,t.y)>1.1&&s8(e)<l4.show)return{...fb,link:!0}}let l=t.role===`Striker`?1:t.role===`Playmaker`?.75:.6;if(!s&&!c&&a<9+8*l+(g8(e)===t.team?4:0)){let r=n.foes.find(e=>e.role===`Goalkeeper`),s=e=>{let n=(r.x-t.x)/(i-t.x);return n>0&&n<1?Math.abs(t.y+(e-t.y)*n-r.y):9},c=s8(e)<s4(e,t).eye,l=(c?s(2.7)>=s(-2.7)?1:-1:r.y>0?-1:1)*(c?1.9+s8(e)*1.2:1.4+s8(e)*1.5);if((!c||s(l)>u7||o<2||s8(e)<.15)&&c7(n.foes.filter(e=>e!==r),t.x,t.y,i,l)>.8&&s8(e)<.75)return l7(e,t,i,l,34,a>9&&s8(e)<.2)}if(!s&&!c){let r=m4(e,t),i=r&&e.players[r.b];if(r&&i&&r.kind===0&&c7(n.foes,t.x,t.y,r.x,r.y)>1&&c7(n.foes,r.x,r.y,i.x+n.dir*4,i.y)>1.1&&s8(e)<.7||r&&r.kind===2&&o>2&&s7(n.foes,r.x,r.y)>3&&s8(e)<l4.hurl)return{...fb,link:!0}}if((t.role===`Striker`||t.role===`Playmaker`)&&o>4&&s8(e)<.4){let r=e.pylons.find(e=>e.hits<3&&(e.x-t.x)*n.dir>0&&y5(e.x-t.x,e.y-t.y)<9);if(r)return l7(e,t,r.x,r.y,28,!1,!0)}let d=c8(e,t.team)>=1;if(!s&&o>(d?1.8:2.5)&&a>(d?11:15)){let r=c8(e,t.team),i=c8(e,+!t.team),o=(t.role===`Playmaker`?.8:t.role===`Striker`?.5:.4)+(i>=2?.6:r===1?.5:0)-(r===2&&i===0&&a<14?.25:0),s=f7(e,t,i>=2||r===1?21:16);if(s&&c7(n.foes,t.x,t.y,s.x,s.y)>.9&&s8(e)<o)return l7(e,t,s.x,s.y,32,!1,!0)}let f=m7(e,t,n),p=s?-99:u&&r.alert?0:o<3?1:t.role===`Playmaker`?5.5:7.5;if(f&&f.value>p)return l7(e,t,f.x,f.y,f.lob?23:Math.min(34,21+f.d*.6),f.lob,!0);if(s&&r.held>90)return l7(e,t,t.x+n.dir*20,t.y>0?12:-12,23,!0)}if(s)return C5(e,t,i*-.86,0);let m=i*(c?.55:1)-t.x,h=-t.y*.7,g=y5(m,h)||1;m/=g,h/=g;let _=c8(e,t.team),v=a>(_?13:18)&&(t.role===`Playmaker`||_||c8(e,+!t.team)>=2)?f7(e,t,_===2?d7:20):void 0;if(v){let e=y5(v.x-t.x,v.y-t.y);m=m*.7+(v.x-t.x)/e*.4,h=h*.7+(v.y-t.y)/e*.4}let y=e.overload;if(y.spot>=0&&y.age>-25&&a>14){let e=-t.x,n=rb[y.spot].y-t.y,r=y5(e,n);r<7&&r>0&&(m+=e/r*1.3,h+=n/r*1.3)}let b=t.role===`Tank`?.5:t.role===`Striker`?2:1.4;for(let e of n.foes){let r=t.x-e.x,i=t.y-e.y,a=y5(r,i);e.mode===`down`||a>6||a===0||-r*n.dir<-1.5||(m+=r/a*(b/(a+.6))*.6,h+=(i===0?1:i)/a*(b/(a+.6))*1.5)}return C5(e,t,b5(t.x+m*6,-29,29),b5(t.y+h*6,-16,16),o>2.5||a<12)}function m7(e,t,n){let r;for(let i of n.mates){if(i===t||i.mode!==`free`||i.role===`Goalkeeper`)continue;let a=y5(i.x-t.x,i.y-t.y);if(a<4||a>30)continue;let o=a/(20+a*.5),s=b5(i.x+i.vx*o,-28,28),c=b5(i.y+i.vy*o,-15.5,15.5),l=y5(s-t.x,c-t.y),u=c7(n.foes,t.x,t.y,s,c),d=(u<1.3||m8(e,t.x,t.y,s,c,Math.round(o*45))>=0)&&l>12;if((u<1.3||m8(e,t.x,t.y,s,c,Math.round(o*45))>=0)&&!d||e.pylons.some(e=>{let n=l*l,r=b5(((e.x-t.x)*(s-t.x)+(e.y-t.y)*(c-t.y))/n,0,1);return y5(e.x-t.x-(s-t.x)*r,e.y-t.y-(c-t.y)*r)<f5(e)+.7}))continue;let f=(s-t.x)*n.dir,p=Math.min(6,s7(n.foes,s,c)),m=f*.35+p*.9+Math.min(u,3)*.6-(d?3:0)+ +(i.role===`Striker`)+s8(e)*1.5-3;(!r||m>r.value)&&(r={x:s,y:c,d:l,lob:d,value:m})}return r}function h7(e,t,n,r){e.activeFor++;let i=t=>{t!==e.active&&(e.active=t,e.activeFor=0)},a=e.links[t];if(a?.kind===4&&a.a===e.active)return;let o=e.ball,s=e.players[o.owner];if(s?.team===t&&s.role!==`Goalkeeper`)return i(s.id);let c=e.players.filter(e=>e.team===t&&e.role!==`Goalkeeper`),l=e=>Math.hypot(o.x+o.vx*.25-e.x,o.y+o.vy*.25-e.y)+(e.mode===`down`?12:0),u=c.sort((e,t)=>l(e)-l(t)),d=e.players[e.active];if(!d||e.phase===`kickoff`)return i(u[0].id);if(o.aftertouch>0&&o.shooter===e.active)return;if(r)return i((u[0].id===e.active?u[1]:u[0]).id);let f=s?12:7;e.activeFor>45&&!n.fire&&!n.strike&&d.mode!==`tackle`&&d.mode!==`slide`&&l(d)>l(u[0])+f&&i(u[0].id)}function g7(e,t,n=!1,r=h6){t?h7(e,0,t,n):e.active=-1;let i=S5(e);if(t&&e.active>=0){let n=!t.x&&!t.y&&!t.fire&&!t.strike&&e.ball.owner!==e.active&&e.activeFor>20;i[e.active]=n?{...i[e.active],fire:!1,strike:!1,kick:void 0}:t}return b8(e,i,r),i}var _7={Tank:[`hammer`,`stomp`,`flex`],Enforcer:[`pound`,`stomp`,`hammer`],Disruptor:[`stare`,`fist`,`stomp`],Playmaker:[`stare`,`fist`,`flex`],Striker:[`fist`,`pound`,`flex`,`hammer`],Goalkeeper:[`pound`,`hammer`,`stare`]},v7={hammer:{at:[.74],floor:!0},stomp:{at:[.62,1.5],floor:!0},pound:{at:[.42,.78,1.14,1.5],floor:!1},flex:{at:[1.45],floor:!1},stare:{at:[],floor:!1},fist:{at:[],floor:!1}};function y7(e,t,n){let r=[.36,.08,0,-.36,-.06,0],i=(e=13)=>{let i=Math.sin(t*38)*.02;return n(`spine`,-.1),n(`chest`,-.24+i),n(`neck`,-.1),n(`head`,-.24+i),n(`clavL`,0,.16),n(`clavR`,0,-.16),n(`armL`,.2,.62),n(`armR`,.2,-.62),n(`foreL`,-1,.1),n(`foreR`,-1,-.1),{drop:.17,stiff:e,feet:r}};switch(e){case`hammer`:return t<.58?(n(`spine`,-.16),n(`chest`,-.26),n(`head`,-.12),n(`clavL`,0,.25),n(`clavR`,0,-.25),n(`armL`,-2.75,.2),n(`armR`,-2.75,-.2),n(`foreL`,-.7,-.25),n(`foreR`,-.7,.25),{drop:.03,stiff:11,feet:r}):t<1.5?(n(`hips`,.62),n(`spine`,.42),n(`chest`,.36),n(`neck`,-.2),n(`head`,t<1.1?.1:-.55),n(`armL`,-1.15,.12),n(`armR`,-1.15,-.12),n(`foreL`,-.15,-.12),n(`foreR`,-.15,.12),{drop:.45,stiff:34,feet:[.36,.34,0,-.32,-.3,.04]}):i(9);case`stomp`:{let e=t<.95?0:1,a=e?t-.95:t,o=e?-1:1,s=e?.42:.5;if(t>2.05)return i(10);if(a<s){let e=[...r],t=o>0?3:0;return e[t]*=.7,e[t+1]=.34,e[t+2]=.52,n(`hips`,-.05,-o*.1),n(`chest`,-.12,-o*.12),n(`head`,-.05),n(`armL`,.1,.75),n(`armR`,.1,-.75),n(`foreL`,-1.25,0),n(`foreR`,-1.25,0),{drop:.05,stiff:14,feet:e}}return n(`hips`,.3),n(`spine`,.2),n(`chest`,.18),n(`head`,-.42),n(`armL`,.35,.6),n(`armR`,.35,-.6),n(`foreL`,-.5),n(`foreR`,-.5),{drop:.32,stiff:32,feet:[.42,.14,0,-.42,.1,0]}}case`pound`:{if(t>1.72)return i(17);let e=Math.floor((t-.24)/.36)%2==0,a=(t+.12)%.36<.2;n(`chest`,a?.06:-.2,0,e?.34:-.34),n(`head`,-.15),n(`spine`,-.05);let o=r=>{let i=r?1:-1,o=r!==e&&t>.24&&a;n(r?`armL`:`armR`,o?-.62:.1,i*(o?.15:.85)),n(r?`foreL`:`foreR`,o?-1.5:-1.1,-i*(o?1.45:0))};return o(!0),o(!1),{drop:.16,stiff:27,feet:r}}case`flex`:if(t<.35)return n(`chest`,.12),n(`head`,.2),n(`armL`,-.2,.5),n(`armR`,-.2,-.5),n(`foreL`,-.9),n(`foreR`,-.9),{drop:.16,stiff:12,feet:r};if(t<1.4){let e=t<.95?.32:-.32;return n(`chest`,-.16,0,e),n(`spine`,-.06,0,e*.5),n(`head`,-.05,0,e*1.3),n(`clavL`,0,.2),n(`clavR`,0,-.2),n(`armL`,-.1,1.5),n(`armR`,-.1,-1.5),n(`foreL`,-.25,1.95),n(`foreR`,-.25,-1.95),{drop:.12,stiff:10,feet:r}}return n(`hips`,.16),n(`spine`,.16),n(`chest`,.24+Math.sin(t*40)*.015),n(`head`,-.3),n(`clavL`,0,.2,-.25),n(`clavR`,0,-.2,.25),n(`armL`,-.5,.62),n(`armR`,-.5,-.62),n(`foreL`,-1,-1.05),n(`foreR`,-1,1.05),{drop:.27,stiff:24,feet:r};case`stare`:return t<1.35?(n(`chest`,-.1),n(`head`,t<.7?.26:-.16),n(`armL`,-.55,.12),n(`armR`,-.62,-.12),n(`foreL`,-1.15,-1.25),n(`foreR`,-1.05,1.3),{drop:.06,stiff:9,feet:r}):(n(`chest`,-.04,0,.3),n(`head`,-.06,0,-.2),n(`armR`,-1.52,.02),n(`foreR`,-.06),n(`handR`,.05),n(`armL`,.12,.35),n(`foreL`,-.55,-.1),{drop:.1,stiff:12,feet:r});case`fist`:return t<.55?(n(`hips`,.3),n(`spine`,.25),n(`chest`,.2,0,-.35),n(`head`,.15),n(`armR`,.35,-.3),n(`foreR`,-1.9),n(`armL`,-.45,.4),n(`foreL`,-1.2),{drop:.34,stiff:11,feet:r}):(n(`chest`,-.14,.05,.3),n(`spine`,-.05),n(`head`,-.32,0,-.1),n(`clavR`,0,-.35),n(`armR`,-2.95,-.12),n(`foreR`,-.2),n(`armL`,.2,.5),n(`foreL`,-1.15),{drop:.1,stiff:t<.9?30:16,feet:r})}}var b7={Respectful:{now:[0,-20],kept:[8,0],broken:[-5,0],quote:()=>`They play hard. So do we. Everybody walks off.`,promise:()=>`None of your starting nine is carried off`},Cocky:{now:[15,0],kept:[15,8],broken:[-12,0],quote:e=>`Watch ${e}. Bring a second camera.`,promise:e=>`${e} scores twice`},Aggressive:{now:[0,20],kept:[0,20],broken:[-10,0],quote:(e,t)=>`${t??`One of them`} is leaving on the crane.`,promise:(e,t)=>`You put ${t??`one of theirs`} out of the match`}},x7=e=>({name:e.name??`Number ${e.number}`,number:e.number,role:e.role}),S7=()=>({score:[0,0],goals:[0,0],star:0,hurt:[]});function C7(e,t){for(let n of t.events){if(n.type===`goal`){let r=t.players[n.by];n.team===0&&r?.team===0&&r.star&&e.star++}if(n.type===`injury`){let r=t.players[n.victim];e.hurt.push({team:r.team,man:x7(r),by:x7(t.players[n.by]),starter:t.squads[r.team].members.some(e=>e.number===r.number),grave:!1})}}e.score=[...t.score],e.goals=[...t.goals]}var w7=.65;function T7(e){let t=e|0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var E7=(e,t)=>Object.keys(e.attr).reduce((n,r)=>n+Math.abs(e.attr[r]-t.attr[r]),e.role===t.role?-1e3:0);function e9(e,t){let n=e.bench?.find(e=>e.number===t);if(!n)return e;let r=e.members.filter(e=>e.role!==`Goalkeeper`&&!e.star).reduce((e,t)=>E7(n,t)<E7(n,e)?t:e);return{...e,members:e.members.map(e=>e===r?{...n,home:e.home}:e),bench:e.bench.map(e=>e===n?{...r,home:n.home}:e)}}var t9=e=>e.squads[0].members.find(e=>e.star)?.name??`Your striker`;function n9(e,t=e.tone){let{hurt:n}=e.first,r=e.squads[1],i=[...r.members,...r.bench].filter(e=>!e.hurt),a=e=>i.some(t=>t.number===e),o=e=>e.role===`Enforcer`||e.role===`Tank`,s=()=>x7(r.members.find(e=>e.role===`Enforcer`&&(e.number<10||e.number>12)&&!e.hurt)??r.members.find(e=>e.star&&o(e)&&!e.hurt)??i.find(o)??i.find(e=>e.role!==`Striker`&&e.role!==`Goalkeeper`)??r.members[8]),c=n.filter(e=>e.team===0),l=c.filter(e=>e.starter).pop()??c.pop();if(l)return!a(l.by.number)||l.by.role===`Goalkeeper`?{man:s(),why:`heir`,over:l.man,from:l.by}:{man:l.by,why:`guilty`,over:l.man};let u=n.filter(e=>e.team===1).pop();if(u)return{man:s(),why:`avenger`,over:u.man};let d=r.members.find(e=>e.star&&o(e)&&!e.hurt);return t===`Aggressive`?{man:d?x7(d):s(),why:`called`}:void 0}var r9={hype:50,heat:40},i9=e=>Math.max(0,Math.min(100,e)),a9=(e,[t,n])=>({hype:i9(e.hype+t),heat:i9(e.heat+n)}),o9=e=>e?20+10*(e-1):0;function s9(e){let t=e.first;return e.gauges??a9(r9,[(t.score[0]>t.score[1]?15:0)+3*t.goals[0],o9(t.hurt.length)])}var c9=(e,t=e.tone)=>t?a9(s9(e),b7[t].now):s9(e),l9=e=>({breath:e.hype>=75?1.15:1,link:e.hype>=75?.85:1,risk:e.heat>75?.05:0}),u9={any:[840,420],Tank:[2100,1500]};function d9(e){let t=c9(e),n=n9(e);return{squads:[e.squads[0],e9(e.squads[1],n?.man.number)],mood:l9(t),grudge:n&&function(e,t){let[n,r]=u9[e.man.role===`Tank`?`Tank`:`any`],i=Math.max(0,Math.min(1,(t-40)/60));return{team:1,number:e.man.number,every:Math.round(n+(r-n)*i),wait:300,chase:0}}(n,t.heat)}}var f9=e=>{let t=n9(e,`Aggressive`);return t&&t.why!==`called`?t.man:void 0};function p9(e){let t=e.second,n=e.tone,r=f9(e);return n===`Respectful`?!t.hurt.some(e=>e.team===0&&e.starter):n===`Cocky`?t.star>=2:t.hurt.some(e=>e.team===1&&(!r||e.man.number===r.number))}var m9=e=>e.name.toUpperCase();function h9(e){let t=e.second,n=n9(e),r=t9(e).toUpperCase(),[i,a]=t.score,o=i>a,s=p9(e),c=t.hurt.filter(e=>e.team===1),l=c[c.length-1],u=t.hurt.filter(e=>e.team===0&&e.starter).pop(),d=i===a?`NOBODY WINS, ${i} ALL`:`${e.squads[+!o].short} TAKE IT ${Math.max(i,a)}-${Math.min(i,a)}`;return n&&c.some(e=>e.man.number===n.man.number)?e.tone===`Aggressive`?`PROMISE PAID: ${m9(n.man)} LEAVES ON THE CRANE. ${d}`:`${m9(n.man)} CAME LOOKING, LEFT ON THE CRANE. ${d}`:e.tone===`Respectful`?s?`NINE WALKED IN, NINE WALKED OUT. ${d}`:`SO MUCH FOR RESPECT: ${u?m9(u.man):`ONE MAN`} CARRIED OFF. ${d}`:e.tone===`Cocky`?s?`${r} SAID IT, ${r} DID IT. ${d}`:`ALL TALK: ${r} SCORES ${t.star?`ONCE`:`NOTHING`}. ${d}`:s?`PROMISE PAID: ${l?m9(l.man):`ONE OF THEIRS`} IS OUT. ${d}`:`BIG WORDS, ${f9(e)&&n?`${m9(n.man)} STILL STANDS`:`NO BODIES`}. ${d}`}var g9=Math.PI*2,_9=48e3,v9=1,y9=()=>(v9=v9*16807%0x7fffffff)/0x7fffffff,b9=()=>y9()*2-1,x9=e=>new Float32Array(Math.ceil(e*_9));function S9(e,t,n,r,i,a,o){let s=0,c=Math.floor(t*_9);for(let t=0;c+t<e.length;t++){let l=t/_9,u=Math.exp(-l/a);if(u<5e-4)break;s+=(r+(n-r)*Math.exp(-l/i))/_9;let d=s*g9,f=Math.exp(-l/a*.7);e[c+t]+=(Math.sin(d)+(.5*Math.sin(d*2+.6)+.42*Math.sin(d*3+1.1)+.24*Math.sin(d*4+.3)+.12*Math.sin(d*5))*f)*u*o*Math.min(1,l/.0015)}}function C9(e,t,n,r){let i=Math.floor(t*_9);for(let[t,a,o]of n)for(let n of[1,1.004+y9()*.005]){if(t*n>_9*.45)continue;let s=t*n*g9/_9,c=y9()*g9;for(let t=0;i+t<e.length;t++){let n=t/_9,l=Math.exp(-n/o);if(l<5e-4)break;e[i+t]+=Math.sin(t*s+c)*l*a*r*.5*Math.min(1,n/8e-4)}}}function w9(e,t,n,r,i,a,o=8e-4){let s=Math.floor(t*_9),c=1-Math.exp(-g9*r/_9),l=1-Math.exp(-g9*n/_9),u=0,d=0,f=0;for(let t=0;s+t<e.length;t++){let n=t/_9,r=Math.exp(-Math.max(0,n-o)/i)*Math.min(1,n/o);if(n>o&&r<5e-4)break;u+=c*(b9()-u),d+=c*(u-d),f+=l*(d-f),e[s+t]+=(d-f)*r*a*2}}function T9(e,t,n,r,i,a,o,s){let c=Math.floor(t*_9),l=Math.floor(n*_9),u=0,d=0;for(let t=0;t<l&&c+t<e.length;t++){let n=t/l,f=2*Math.sin(Math.PI*Math.min(r*(i/r)**n,_9/7)/_9),p=b9()-u-d/a;d+=f*p,u+=f*d,e[c+t]+=d/Math.sqrt(a)*s(n)*o}}function E9(e,t,n,r){S9(e,t,n*1.55,n,.035,.42,r),S9(e,t,n*2.4,n*1.594,.03,.2,r*.55),C9(e,t,[[n*2.136,.4,.15],[n*2.296,.3,.13],[n*2.653,.26,.1],[n*2.918,.2,.08],[n*3.6,.14,.06],[n*4.23,.1,.05]],r),w9(e,t,180,2600,.012,r*1.3),w9(e,t,60,420,.07,r*.9)}function eS(e,t,n,r,i,a,o,s){let c=Math.floor(t*_9),l=Math.min(e.length-c,Math.floor(n*_9)),u=new Float32Array(l);for(let e=0;e<r;e++){let e=95*2**(y9()*1.5),t=y9()*.16*_9,n=3+y9()*4,r=.012+y9()*.03,i=y9()*g9,a=y9();for(let s=Math.floor(t);s<l;s++)(a+=e*o(s/l)*(1+r*Math.sin(s/_9*n*g9+i))/_9)>=1&&a--,u[s]+=a*2-1}let d=1/Math.sqrt(r);for(let e=0;e<l;e++)u[e]=u[e]*d+b9()*.55;for(let[t,n,r]of i){let i=2*Math.sin(Math.PI*t/_9),o=0,d=0;for(let t=0;t<l;t++){let f=u[t]-o-d/n;d+=i*f,o+=i*d,e[c+t]+=d/n*r*s(t/l)*a}}}function tS(e,t,n,r,i,a,o,s,c){let l=Math.floor(t*_9),u=Math.floor(n*_9),d=1-Math.exp(-g9*a/_9),f=y9(),p=0,m=0,h=.825*(2*o-1);for(let t=0;t<u&&l+t<e.length;t++){let a=t/_9,u=n-a,g=Math.min(1,a/s)*Math.min(1,u/c),_=1-.09*Math.exp(-a/(s*.8))-.07*Math.max(0,1-u/(c*1.4));(f+=r*_/_9)>=1&&f--;let v=f<o?1-2*f/o*.35:-.65-.35*(f-o)/(1-o);p+=d*(v-h-p),m+=d*(p-m),e[l+t]+=m*g*i}}var nS=(e,t)=>{let n=0;for(let t of e)n=Math.max(n,Math.abs(t));let r=t/(n||1);for(let t=0;t<e.length;t++)e[t]=Math.tanh(e[t]*r);return e};function rS(e){let t=1-Math.exp(-g9*22/_9),n=0,r=0;for(let i=0;i<e.length;i++)n+=t*(e[i]-n),e[i]-=n,r=Math.max(r,Math.abs(e[i]));let i=Math.floor(.03*_9);for(let t=0;t<e.length;t++)e[t]*=.98/(r||1)*Math.min(1,(e.length-1-t)/i);return e}var iS=(e,t)=>[[e,.5,t],[e*1.51,.42,t*.8],[e*2.23,.36,t*.62],[e*2.87,.26,t*.5],[e*3.94,.18,t*.36],[e*5.31,.1,t*.25]],aS=(e,t)=>[[e,.5,t],[e*2.756,.5,t*.75],[e*5.404,.3,t*.45],[e*8.933,.13,t*.22]],oS=[[640,5,1],[1080,7,.6],[2500,7,.14],[260,2,.5]],sS=[[430,5,1],[820,7,.45],[2300,7,.07],[220,2,.6]],cS=(e,t)=>n=>n<e?(n/e)**1.5:n<t?1:((1-n)/(1-t))**1.8;function lS(e,t,n,r){let i=.31;for(let a=0;a<n;a++)S9(e,t,a%2?74:62,a%2?52:44,.09,.11,r),S9(e,t,150,104,.06,.06,r*.5),w9(e,t,70,520,.07,r*.8,.03),C9(e,t+.02,iS(163,.12),r*.14),t+=i,i*=.85,r*=.68}var uS={shot:()=>{let e=x9(.6);return C9(e,0,iS(410,.035),.5),w9(e,0,300,3800,.012,.9),T9(e,.004,.13,1500,260,1.2,1.1,e=>(1-e)**2),S9(e,.006,190,58,.03,.075,1.5),T9(e,.05,.42,950,230,2.2,.55,e=>Math.sin(Math.PI*Math.min(1,e*1.6+.25))**2*(1-e)),nS(e,1.7)},lob:()=>{let e=x9(.95);return w9(e,0,200,1800,.014,.6),S9(e,0,130,50,.05,.12,1.4),T9(e,.02,.2,420,300,1.2,.7,e=>(1-e)**2),T9(e,.08,.78,280,1250,3.2,.75,e=>Math.sin(Math.PI*e**.7)**1.5),nS(e,1.4)},catch:()=>{let e=x9(.5);return S9(e,0,135,46,.03,.1,1.6),w9(e,0,90,900,.03,1),C9(e,0,iS(168,.07),.55),w9(e,.055,500,3e3,.008,.6),C9(e,.055,iS(330,.05),.42),nS(e,2)},wall:()=>{let e=x9(1.1);S9(e,0,125,37,.045,.2,1.7),w9(e,0,400,5200,.009,1.2),w9(e,0,70,700,.09,1.3),C9(e,0,iS(690,.12),.3);for(let t=0;t<9;t++)w9(e,.09+y9()*.4,500,3200,.006+y9()*.012,.22*y9());return nS(e,2.4)},chest:()=>{let e=x9(.9);S9(e,0,118,38,.04,.17,1.7),C9(e,0,iS(147,.2),.75),w9(e,0,200,2600,.016,1);for(let t=0;t<7;t++)w9(e,.012+t*.011,250,1700,.009,.5*.8**t);return w9(e,.02,60,380,.1,.9),nS(e,2.3)},post:()=>{let e=x9(3.4);return C9(e,0,aS(152,1.5),1),C9(e,0,aS(203,1.1),.55),C9(e,0,iS(640,.3),.22),S9(e,0,140,60,.03,.09,1.1),w9(e,0,500,5200,.006,.8),nS(e,1.5)},pylon:()=>{let e=x9(1.5);return S9(e,0,150,66,.03,.12,1.3),w9(e,0,90,1100,.03,.9),C9(e,0,[[196,.7,.55],[294,.4,.45],[541,.26,.28],[830,.12,.16]],.9),nS(e,1.6)},step:()=>{let e=x9(.5);return S9(e,0,98,36,.035,.09,1.6),w9(e,0,80,620,.028,1.2),w9(e,.004,700,2600,.014,.22),C9(e,.035,iS(290,.045),.16),nS(e,2.2)},fall:()=>{let e=x9(1.1);S9(e,0,104,33,.05,.17,1.8),w9(e,0,70,800,.06,1.4),C9(e,0,iS(131,.14),.5);for(let t=0;t<8;t++){let n=.05+t*.038+y9()*.03,r=.8**t;C9(e,n,iS(210+y9()*260,.05),.4*r),w9(e,n,300,2400,.008,.5*r)}return S9(e,.17,84,40,.03,.08,.7),nS(e,2.3)},slide:()=>{let e=x9(1),t=x9(1);S9(e,0,110,42,.03,.09,1.2),w9(e,0,100,1200,.025,.9),T9(t,.03,.8,1500,620,3,1,e=>(1-e)**.8),T9(t,.03,.8,760,330,3,1.3,e=>(1-e)**.8),T9(t,.03,.8,2700,1500,4,.35,e=>(1-e)**1.2);let n=0;for(let r=0;r<t.length;r++){let i=r/t.length;n+=(46-30*i)*(1+.25*b9())/_9;let a=1-n%1;e[r]+=t[r]*(.35+.65*a*a)*1.1}return nS(e,1.7)},trip:()=>{let e=x9(.8);return w9(e,0,700,5600,.005,1.3),C9(e,0,iS(262,.09),.9),S9(e,0,170,62,.02,.08,1.2),w9(e,.032,900,4200,.006,.9),C9(e,.032,iS(391,.06),.5),T9(e,.06,.26,700,240,1.6,.5,e=>Math.sin(Math.PI*e)),nS(e,1.9)},quake:()=>{let e=x9(1.9);S9(e,0,92,27,.1,.5,1.8),S9(e,0,175,55,.07,.22,.9),w9(e,0,40,260,.4,1.6);for(let t=0;t<14;t++)w9(e,.05+.06*t*y9()+y9()*.1,300,2200,.01+y9()*.02,.45*y9());return nS(e,2.8)},slam:e=>{let t=x9(2.1);S9(t,0,112,31,.06,.3,2),S9(t,0,210,72,.045,.14,1),w9(t,0,250,4200,.01,1.3),w9(t,0,60,560,.11,1.5),C9(t,0,iS(112,.38),.85),C9(t,.012,iS(173,.2),.4);for(let e=0;e<9;e++)w9(t,.015+e*.013,220,1900,.01,.6*.84**e);return lS(t,.27,3+e%2,.95),nS(t,2.9)},goal:()=>{let e=x9(3.6),t=x9(3.6);for(let[e,n]of[[65.4,1],[98.1,.8],[130.8,.55],[164.8,.4]])tS(t,.2,2.5,e,n,900,.36,.1,.35),tS(t,.2,2.5,e*1.006,n*.7,900,.36,.13,.4);T9(t,.18,2.6,520,420,.8,.5,e=>e<.06?e/.06:1-e),nS(t,1.8),S9(e,0,120,30,.07,.4,1.6),w9(e,0,60,900,.12,1.2),C9(e,0,iS(98,.7),.7),nS(e,2.2);for(let n=0;n<e.length;n++)e[n]=e[n]*.95+t[n]*.72;return e},buzzer:e=>{let t=e%2?.8:1.7,n=x9(t+.05);for(let[e,r]of[[139,1],[175,.85],[208,.6],[69.5,.7]])tS(n,0,t,e,r,2300,.28,.006,.012),tS(n,0,t,e*1.009,r*.6,2300,.28,.006,.012);for(let e=0;e<n.length;e++)n[e]*=.82+.18*Math.sign(Math.sin(e/_9*60*g9));return nS(n,2.6)},second:()=>{let e=x9(.9);return E9(e,0,58,1),C9(e,0,iS(247,.16),.5),w9(e,0,500,3400,.006,.7),nS(e,1.8)},snap:()=>{let e=x9(1.1);for(let[t,n]of[[0,1],[.028,.75],[.047,1.1]])w9(e,t,900,7e3,.004,1.5*n),w9(e,t,250,1500,.014,1.1*n),C9(e,t,[[520+y9()*200,.5,.018],[930+y9()*240,.4,.012]],n);for(let t=0;t<9;t++)w9(e,.06+t*.012,500,3400,.004,.7*y9());return S9(e,.05,100,32,.05,.22,1.7),C9(e,.05,iS(123,.12),.4),nS(e,2.2)},crane:()=>{let e=x9(3.4);tS(e,.1,1,49,.5,260,.4,.25,.15),tS(e,1.45,1.8,43,.6,300,.4,.4,.4),tS(e,1.45,1.8,64.6,.3,300,.4,.5,.4);for(let t=0;t<17;t++){let n=1.5+t*.1;w9(e,n,300,1500,.007,.4),C9(e,n,iS(230,.03),.2)}return w9(e,.1,50,320,.7,.5,.3),S9(e,1.22,130,48,.03,.13,1.5),C9(e,1.22,iS(184,.3),.8),w9(e,1.22,200,2400,.02,1),nS(e,1.6)},drums:()=>{let e=x9(3.2);for(let[t,n,r]of[[0,60,1],[.34,60,.75],[.51,79,.7],[.68,60,1],[1.19,79,.65],[1.36,60,1],[1.53,79,.75],[1.7,60,.85],[1.87,79,.9],[2.04,53,1.35]])for(let i=0;i<3;i++)E9(e,t+y9()*.014,n*(.97+y9()*.06),r*.5);return nS(e,1.6),eS(e,2.03,.55,34,sS,2.2,e=>1.25-.4*e,e=>Math.min(1,e*14)*(1-e)**1.4),e},roar:()=>{let e=x9(4.4);return eS(e,0,4.4,60,oS,1,e=>1.1+.35*Math.sin(Math.min(1,e*3)*1.5)-.25*e,cS(.09,.4)),e},groan:()=>{let e=x9(2.6);return eS(e,0,2.6,46,sS,1,e=>1.35-.55*e,cS(.14,.3)),e}},dS=Object.keys(uS),fS={shot:3,catch:3,wall:3,chest:2,step:4,fall:3,slide:2,trip:2,slam:2,buzzer:2};function pS(e,t=0,n=48e3){return _9=n,v9=7919*(dS.indexOf(e)+1)+t*104729+1,rS(uS[e](t))}function mS(e){return _9=e,v9=4242,[0,1].map(()=>{let e=x9(2.4);for(let t=0;t<9;t++){let n=Math.floor((.011+t*.013+y9()*.012)*_9);e[n]+=(y9()>.5?1:-1)*.75*.82**t}let t=0,n=0;for(let r=0;r<e.length;r++){let i=r/_9,a=1-Math.exp(-g9*(350+3600*Math.exp(-i/.35))/_9);t+=a*(b9()-t),n+=a*(t-n),e[r]+=n*Math.exp(-i/.42)*.55*Math.min(1,i/.03)}return e})}var hS=[[187,.13],[311,.15],[494,.12],[743,.075],[1097,.035]],gS=Float32Array.from({length:1025},(e,t)=>Math.tanh((t/512-1)*2.4)),_S=class{ctx;master;tail;crowd;stand;noise;volume=.8;front;room;echo;waves=new Map;buffers=new Map;last=new Map;weight=1;metal=1;unlock(){this.ctx?.state===`suspended`&&this.ctx.resume()}prepare(e){let t=this.ctx=e??new AudioContext({latencyHint:`interactive`}),n=t.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=6,n.attack.value=.002,n.release.value=.12,this.master=t.createGain(),this.master.gain.value=this.volume;let r=t.createWaveShaper();r.curve=Float32Array.from({length:4097},(e,t)=>{let n=(t/2048-1)*2,r=Math.abs(n);return r<.75?n:Math.sign(n)*(.75+.24*Math.tanh((r-.75)/.24))});let i=t.createGain();i.gain.value=.5,i.connect(r).connect(t.destination),this.master.connect(n).connect(i),this.front=t.createGain(),this.front.gain.value=this.volume,this.front.connect(i),this.echo=t.createConvolver(),this.room=t.createGain(),this.room.connect(this.echo).connect(this.front),this.noise=t.createBuffer(1,t.sampleRate*2,t.sampleRate);let a=this.noise.getChannelData(0);for(let e=0;e<a.length;e++)a[e]=Math.random()*2-1;let o=t.createBuffer(2,t.sampleRate*1.7,t.sampleRate);for(let e=0;e<2;e++){let t=o.getChannelData(e);for(let e=0;e<t.length;e++)t[e]=(Math.random()*2-1)*(1-e/t.length)**3.2}let s=t.createConvolver();s.buffer=o,this.tail=t.createGain(),this.tail.gain.value=.32,this.tail.connect(s).connect(this.master);let c=t.createBufferSource();c.buffer=this.noise,c.loop=!0;let l=t.createBiquadFilter();if(l.type=`bandpass`,l.frequency.value=380,l.Q.value=.7,this.crowd=t.createGain(),this.crowd.gain.value=.022,this.stand=t.createBiquadFilter(),this.stand.type=`lowpass`,this.stand.frequency.value=18e3,this.stand.Q.value=.3,c.connect(l).connect(this.crowd).connect(this.stand).connect(this.master),c.start(),e)this.furnish(mS(t.sampleRate));else{let e=new Worker(new URL(new URL(`foundry.worker-BVzntSSs.js`,import.meta.url).href,``+import.meta.url),{type:`module`});e.onmessage=e=>{e.data.key===`hall`?this.furnish(e.data.waves):this.waves.set(e.data.key,e.data.waves)},e.postMessage(t.sampleRate)}}rolling;hush(e){if(!this.ctx)return;let t=this.stand.frequency,n=this.ctx.currentTime;if(t.cancelScheduledValues(n),t.setValueAtTime(t.value,n),t.exponentialRampToValueAtTime(e?170:18e3,n+(e?.05:.45)),e){let e=this.stone(150,.7*this.weight,.7);this.voice(`sine`,46,27,.9,1.1,e,.02,.1)}}setVolume(e){this.volume=e,this.ctx&&(this.master.gain.value=this.front.gain.value=e)}furnish(e){let t=this.ctx.createBuffer(2,e[0].length,this.ctx.sampleRate);e.forEach((e,n)=>t.copyToChannel(e,n)),this.echo.buffer=t}hit(e,t,n={}){if(!this.ctx||!(t>.004))return;let r=this.ctx,i=fS[e]??1,a=n.take??((this.last.get(e)??-1)+1+Math.floor(Math.random()*Math.max(1,i-1)))%i,o=e+a;this.last.set(e,a);let s=this.buffers.get(o);if(!s){let t=this.waves.get(o)?.[0]??pS(e,a,r.sampleRate);this.waves.delete(o),(s=r.createBuffer(1,t.length,r.sampleRate)).copyToChannel(t,0),this.buffers.set(o,s)}let c=r.createBufferSource(),l=r.createGain(),u=r.createGain();c.buffer=s,c.playbackRate.value=(n.rate??1)*(i>1?.97+Math.random()*.06:1),l.gain.value=t,u.gain.value=n.wet??.25;let d=c;if(n.dull){let e=r.createBiquadFilter();e.type=`lowpass`,e.frequency.value=n.dull,e.Q.value=.3,c.connect(e),d=e}d.connect(l),l.connect(n.crowd?this.stand:this.front),l.connect(u).connect(this.room),c.start(r.currentTime+(n.at??0))}env(e,t,n=1){let r=this.ctx,i=r.createGain(),a=r.currentTime;if(i.gain.setValueAtTime(e,a),i.gain.exponentialRampToValueAtTime(8e-4,a+t),i.connect(this.master),n){let e=r.createGain();e.gain.value=n,i.connect(e).connect(this.tail)}return i}hiss(e,t,n,r,i=1,a=`bandpass`){let o=this.ctx,s=o.createBufferSource(),c=o.createBiquadFilter();s.buffer=this.noise,c.type=a,c.frequency.value=e,c.Q.value=t,s.connect(c).connect(this.env(n,r,i)),s.start(0,Math.random()),s.stop(o.currentTime+r)}tackle(e,t,n=1){if(!this.ctx)return;if(n<.6){this.strike((e?.42:.26)*n,.2);return}let r=.36+.24*t;e?(this.hit(`slam`,.62+.38*t,{rate:1.1-.14*t,wet:.3,take:+(t>.6)}),this.cheer(.1+.14*t)):this.strike(r,.32)}strike(e,t){let n=this.stone(840-330*e,.6*this.weight,.25+.35*e);this.voice(`sine`,112-28*e,36,.9*e,.2+.26*e,n),this.voice(`triangle`,290-75*e,125-30*e,1.6*e,.14+.18*e,n),this.thud(420-140*e,2.4*e,.07+.1*e,n);let r=this.ctx.createBiquadFilter();r.type=`lowpass`,r.frequency.value=1500,r.Q.value=.5,this.send(r,this.metal,.9),hS.forEach(([n,i],a)=>{for(let o of[1,1.011])this.voice(`sine`,n*o*(1.05-.18*e),n*o*(1.04-.18*e),i*e,t/(1+a*.28),r,.007)})}wobble(e,t){let n=this.stone(430,.62*this.weight,.7),r=.24,i=.25+.05*e,a=.62*e;for(let e=0;e<t;e++){let t=e%2?78:66;this.voice(`sine`,t,t*.72,a,i*.95,n,.045,r),this.voice(`triangle`,t*2.6,t*2,a*.8,i*.85,n,.04,r),this.thud(210,a*1.5,i*.7,n,r),hS.slice(0,3).forEach(([e,t])=>this.voice(`sine`,e*.87,e*.86,t*a*.5*this.metal,i,n,.03,r)),r+=i,i*=.86,a*=.66}}stone(e,t,n){let r=this.ctx,i=r.createGain(),a=r.createWaveShaper(),o=r.createBiquadFilter();return a.curve=gS,a.oversample=`2x`,o.type=`lowpass`,o.frequency.value=e,o.Q.value=.4,i.connect(a).connect(o),this.send(o,t,n),i}gong(e,t,n){let r=this.ctx,i=r.createBiquadFilter();i.type=`lowpass`,i.Q.value=.3,i.frequency.setValueAtTime(1100,r.currentTime),i.frequency.exponentialRampToValueAtTime(240,r.currentTime+t*.7),this.send(i,e*(.6+.4*this.metal),.7),[[1,.5],[1.52,.26],[2.09,.3],[2.74,.16],[3.61,.1],[4.83,.05]].forEach(([e,r],a)=>{for(let o of[1,1.006])this.voice(`sine`,n*e*o,n*e*o*.995,r*.5,t/(1+a*.22),i,.012)})}breaker(e,t){if(!this.ctx)return;let n=.45+.55*t,r=this.stone(900,.6*this.weight,.5);this.strike(.42*n,.35),this.thud(1300,1.3*n,.05,r),this.thud(700,1.1*n,.09,r,.07);for(let[t,i]of[55,82.5,110].slice(0,e).entries())this.voice(`sawtooth`,i,i*.99,.28*n,.7+.2*e,r,.03,.08+t*.04);e===3?(this.gong(.7,2.6,110),this.gong(.5,2.6,165),this.cheer(.2,1.4)):e===2&&this.cheer(.12,.6)}spring(e){if(!this.ctx||e<.08)return;let t=this.stone(620,.5*this.weight,.5);this.voice(`triangle`,165,82,.4*e,.22,t,.004),this.thud(420,1.1*e,.09,t,.14),this.strike(.18*e,.3)}injury(){this.hit(`snap`,1,{wet:.35}),this.hit(`groan`,.42,{at:.35,crowd:!0,wet:.5}),this.hit(`crane`,.62,{at:.75,wet:.45})}spent(e){if(!this.ctx||e<.08)return;let t=this.stone(480,.6*this.weight,.5);this.strike(.4*e,.25),this.voice(`sine`,92,38,.8*e,.7,t,.01,.05),this.thud(520,1.2*e,.55,t,.12),this.cheer(.14*e,.9)}shutter(e,t){if(!this.ctx||t<.08)return;let n=this.stone(e===`warn`?620:380,.5*this.weight,.45);if(e===`warn`){for(let e of[0,.3])this.voice(`triangle`,196,150,.4*t,.12,n,.005,e);this.thud(240,.5*t,.7,n,.1)}else e===`shut`?(this.strike(.4*t,.4),this.voice(`sine`,64,38,.9*t,.35,n)):this.thud(260,.9*t,.35,n)}overload(e,t,n){if(!this.ctx)return;let r=.35+.65*n,i=this.stone(t===`taken`?760:460,.5*this.weight,.5);if(t===`warn`)this.thud(220,.8*r,.8,i),this.voice(`triangle`,82,123,.4*r,.9,i,.3);else if(t===`up`)this.voice(`triangle`,147,146,.55*r,.3,i,.01),this.voice(`triangle`,220,219,.5*r,.5,i,.01,.13);else if(t!==`taken`)this.thud(240,.6*r,.3,i);else if(this.cheer(.12,.6),e===0)this.strike(.75,.7),this.gong(.5,1.6,87);else if(e===1){this.voice(`sawtooth`,55,110,.4,.7,i,.1);for(let e=0;e<6;e++)this.thud(2200,.7,.03,i,e*.07+Math.random()*.04)}else{this.strike(.6,.3),this.voice(`sine`,70,34,.9,.6,i);for(let e=0;e<7;e++)this.voice(`triangle`,420-e*24,300-e*18,.22,.09,i,.002,.08+e*.055)}}loot(e,t,n){if(!this.ctx||n<.08||t===`gone`)return;let r=.3+.7*n,i=this.stone(e?2400:1200,.35*this.weight,.4);if(t===`up`)this.voice(`triangle`,e?740:330,e?738:328,.16*r,.25,i,.01);else if(e)[988,1319,1976].forEach((e,t)=>this.voice(`triangle`,e,e*.995,.3*r*.8**t,.28,i,.002,t*.06));else if(t===`taken`)this.strike(.45*r,.35),this.thud(900,.6*r,.05,i,.09),this.thud(700,.6*r,.06,i,.17);else{this.strike(.6*r,.6);for(let e=0;e<4;e++)this.thud(1500-e*220,.45*r*.8**e,.04,i,.07+e*.06)}}spark(e){this.ctx&&e>.1&&this.hiss(1500+Math.random()*1500,2.5,.16*e,.03+Math.random()*.03,.4)}shock(e){if(!this.ctx)return;let t=.4+.6*e,n=this.stone(1100,.55*this.weight,.5);this.strike(.65*t,.4);for(let e=0;e<9;e++)this.thud(2600,.95*t*.9**e,.035,n,e*.042),this.voice(`sawtooth`,98,92,.42*t*.88**e,.036,n,.002,e*.042);this.cheer(.18,.8)}clang(e,t){this.ctx&&t>.08&&(this.strike((.3+.35*e)*t,.55),this.gong(.35*e*t,.9,123))}clock(e){this.ctx&&(e?(this.hit(`buzzer`,.88,{take:0,wet:.5}),this.cheer(.16,1.4)):this.hit(`second`,.6,{rate:.8,wet:.5}))}second(e){this.hit(`second`,.42+.07*(5-e),{rate:1+.035*(5-e),wet:.3})}goal(){this.ctx&&(this.hit(`goal`,1,{wet:.4}),this.hit(`roar`,.5,{at:.25,crowd:!0,wet:.4}),this.cheer(.16,2.4))}link(e,t){if(!this.ctx||t<.08)return;let n=this.stone(1100,.5*this.weight,.4);for(let e of[0,.085])this.voice(`triangle`,330+e*1200,210,.55*t,.09,n,.002,e),this.thud(1500,.5*t,.04,n,e);(e===1||e===3)&&this.voice(`sawtooth`,52,88,.3*t,.42,this.stone(320,.6*this.weight,.4),.05,.08)}linked(e,t){if(!(!this.ctx||t<.08)){if(e===2){let e=this.stone(460,.75*this.weight,.7);this.voice(`sine`,78,30,.7*t,.5,e,.003),this.thud(260,1.5*t,.35,e),this.cheer(.19,1.3)}else if(e===3){let e=this.stone(520,.8*this.weight,.8);this.strike(.8*t,.7),this.gong(.4*t,1.3,104),this.thud(300,1.3*t,.3,e,.02),this.cheer(.16,1)}else if(e===4){let e=this.stone(700,.8*this.weight,.7);this.strike(.9*t,.5),this.voice(`sine`,96,34,+t,.5,e,.003),this.gong(.34*t,1,196),this.gong(.3*t,1.2,247),this.cheer(.22,1.8)}else if(e){let e=this.stone(420,.9*this.weight,.8);this.strike(1,.5),this.voice(`sine`,70,26,1.1*t,.7,e,.003),this.thud(240,1.6*t,.4,e,.03),this.cheer(.2,1.4)}else this.gong(.85*t,.7,196),this.gong(.65*t,.8,294),this.cheer(.12,.8)}}slide(e){e>=.08&&this.hit(`slide`,.62*e,{wet:.18})}trip(e,t){!this.ctx||e<.08||(this.hit(`trip`,.72*e,{rate:t?.94:1.04}),this.hit(`fall`,.6*e,{at:.26,rate:1.06}),this.cheer(.1*e,.5))}hurl(e){if(!this.ctx||e<.08)return;let t=this.stone(520,.7*this.weight,.4);this.voice(`sawtooth`,112,58,.5*e,.3,t,.02),this.thud(300,1.2*e,.16,t),this.hiss(520,.9,.3*e,.65,.5),this.cheer(.13*e,.7)}snapped(e){if(!this.ctx||e<.08)return;let t=this.stone(760,.6*this.weight,.5);this.thud(2e3,1.1*e,.03,t);for(let[n,r]of[.05,.11,.2].entries())this.voice(`triangle`,250-n*45,120,.4*e,.08,t,.002,r);this.voice(`sine`,120,52,.6*e,.6,t,.02,.08),this.thud(330,.6*e,.9,t,.1)}packed(){this.ctx&&(this.hit(`roar`,.45,{crowd:!0,wet:.4}),this.cheer(.2,3))}rally(){this.ctx&&(this.hit(`drums`,.85,{wet:.4}),this.cheer(.14,2.4))}press(e){e>=.08&&this.hit(`quake`,.95*e,{at:.05,wet:.35})}save(e,t){if(!this.ctx)return;let n=e===`held`;if(e===`touched`){this.hiss(2100,2,.4,.09,.4),this.strike(.3*t,.12),this.cheer(.13,.4);return}e===`spilled`&&(this.strike(.55+.3*t,.4),this.gong(.12,.5,130),this.cheer(.17,.9));let r=this.stone(n?900:620,.55*this.weight,.35);this.voice(`triangle`,n?230:170,70,.9+t,.16,r),this.thud(n?1500:800,1.8*(.5+t),n?.06:.1,r),this.strike(.25+.3*t,.25),this.cheer(.15,.7)}roll(e){if(!this.ctx)return;let t=this.ctx.currentTime;if(!this.rolling){if(e<=0)return;let t=this.ctx.createBufferSource(),n=this.ctx.createBiquadFilter();t.buffer=this.noise,t.loop=!0,t.playbackRate.value=.35,n.type=`lowpass`,n.frequency.value=230,n.Q.value=3,this.rolling=this.ctx.createGain(),this.rolling.gain.value=0,t.connect(n).connect(this.rolling).connect(this.master),t.start()}this.rolling.gain.setTargetAtTime(e*.5,t,.04)}step(e,t){t>=.12&&this.hit(`step`,t*Math.max(0,e-.55)*.34,{rate:1.42-.3*e,wet:.12})}land(e,t){t>=.1&&this.hit(`fall`,t*(.34+.32*e),{rate:1.24-.2*e,dull:1200+9e3*t,wet:.3})}body(e,t){t>.1&&this.hit(`chest`,(.35+.5*e)*t,{rate:1.12-.14*e,dull:1500+9e3*e})}post(e){this.ctx&&(this.hit(`post`,.4+.45*e,{dull:2200+9e3*e,wet:.4}),this.cheer(.16,.6))}bounce(e,t){if(this.ctx&&t>.1){let n=this.stone(620,1.1*this.weight,.3),r=e*t;this.voice(`triangle`,160,62,r,.12,n),this.thud(480,r*1.4,.06,n)}}send(e,t,n){let r=this.ctx,i=r.createGain(),a=r.createGain();i.gain.value=t,a.gain.value=t*n,e.connect(i).connect(this.master),e.connect(a).connect(this.tail)}voice(e,t,n,r,i,a,o=.002,s=0){if(!(r>.001))return;let c=this.ctx,l=c.createOscillator(),u=c.createGain(),d=c.currentTime+s;l.type=e,l.frequency.setValueAtTime(t,d),l.frequency.exponentialRampToValueAtTime(n,d+i*.5),u.gain.setValueAtTime(8e-4,d),u.gain.exponentialRampToValueAtTime(r,d+o),u.gain.exponentialRampToValueAtTime(8e-4,d+i),l.connect(u).connect(a),l.start(d),l.stop(d+i)}thud(e,t,n,r,i=0){let a=this.ctx,o=a.createBufferSource(),s=a.createBiquadFilter(),c=a.createGain(),l=a.currentTime+i;o.buffer=this.noise,s.type=`lowpass`,s.frequency.value=e,c.gain.setValueAtTime(t,l),c.gain.exponentialRampToValueAtTime(8e-4,l+n),o.connect(s).connect(c).connect(r),o.start(l,Math.random()),o.stop(l+n)}pylon(e,t){this.ctx&&(this.hit(`pylon`,t?.5:.62,{rate:2**(Math.min(e-1,5)/12)}),t&&this.collapse())}collapse(){this.strike(1,1.2),this.wobble(1,2),this.cheer(.16);let e=this.stone(560,.5*this.weight,.6);for(let t=0;t<11;t++)this.thud(180+Math.random()*380,1.5*.86**t,.09+Math.random()*.12,e,.3+t*.075+Math.random()*.05)}wall(e){if(e<=5)return;let t=Math.min(1,e/34);this.hit(`wall`,.14+.72*t,{rate:1.16-.18*t,dull:900+1e4*t*t,wet:.35})}shot(e){this.hit(e?`lob`:`shot`,e?.6:.66,{wet:.18})}pickup(e){this.hit(`catch`,.22+.42*e,{rate:1.18-.2*e,dull:1100+7e3*e,wet:.12})}lunge(){this.ctx&&this.hiss(700,.6,.32,.18,.2)}cheer(e,t=.45){let n=this.crowd.gain,r=this.ctx.currentTime;n.cancelScheduledValues(r),n.setValueAtTime(n.value,r),n.linearRampToValueAtTime(e,r+.18+t*.25),n.setTargetAtTime(.022,r+.2+t,.7)}},vS=class{keys=new Set;tapped=new Set;touch;constructor(e){addEventListener(`keydown`,t=>{t.target instanceof HTMLInputElement&&t.code!==`KeyT`||([`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`].includes(t.code)&&t.preventDefault(),t.repeat||this.tapped.add(t.code),this.keys.add(t.code),e())}),addEventListener(`keyup`,e=>this.keys.delete(e.code)),addEventListener(`blur`,()=>{this.keys.clear(),this.tapped.clear()})}drop(){this.keys.clear(),this.tapped.clear(),this.let=!0,this.touch?.drop()}let=!1;pad(){return[...navigator.getGamepads()].find(e=>e?.connected)??void 0}read(){let e=(...e)=>e.some(e=>this.keys.has(e)||this.tapped.has(e)),t=this.pad();t?.buttons[0]?.pressed||(this.let=!1);let n={...fb,x:Number(e(`KeyD`,`ArrowRight`))-Number(e(`KeyA`,`ArrowLeft`)),y:Number(e(`KeyS`,`ArrowDown`))-Number(e(`KeyW`,`ArrowUp`)),fire:e(`Space`)||!!t?.buttons[0]?.pressed&&!this.let,strike:e(`KeyJ`,`KeyF`)||!!t?.buttons[2]?.pressed,sprint:e(`ShiftLeft`,`ShiftRight`)||!!t?.buttons[1]?.pressed||!!t?.buttons[7]?.pressed,link:e(`KeyE`)||!!t?.buttons[3]?.pressed,curve:e(`KeyQ`)||!!t?.buttons[4]?.pressed||!!t?.buttons[6]?.pressed};t&&Math.hypot(t.axes[0],t.axes[1])>.2&&(n.x=t.axes[0],n.y=t.axes[1]);let r=this.touch?.read();return r&&((r.x||r.y)&&(n.x=r.x,n.y=r.y),n.sprint||=!!r.sprint,n.fire||=!!r.fire,n.strike||=!!r.strike,n.curve||=!!r.curve,n.link||=!!r.link),this.tapped.clear(),n}rumble(e,t,n){this.touch?.on&&navigator.vibrate?.(Math.round(Math.min(220,n*Math.max(e,t)*.45))),this.pad()?.vibrationActuator?.playEffect(`dual-rumble`,{duration:n,strongMagnitude:e,weakMagnitude:t}).catch(()=>{})}};function yS(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new So;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=bS(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=bS(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function bS(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?g:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new io(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var xS=new Float64Array(1),SS=new Int32Array(xS.buffer);function CS(e,t=1e-4){t=Math.max(t,2**-52);let n=e.getIndex(),r=Object.values(e.attributes),i=0;for(let e of r)i+=e.itemSize;let a=r.length>0?r[0].count:0,o=n?n.count:a,s=t*.5,c=10**Math.log10(1/t),l=s*c,u=new Float64Array(a*i),d=0;for(let e of r){let t=e.itemSize;for(let n=0;n<a;n++)for(let r=0;r<t;r++){let t=Math.trunc(e.getComponent(n,r)*c+l)+0;u[n*i+d+r]=t===t?t:.5}d+=t}let f=1;for(;f<a*2;)f<<=1;let p=f-1,m=new Uint32Array(f).fill(0xffffffff),h=new Uint32Array(a).fill(0xffffffff),g=new Uint32Array(a),_=new Uint32Array(o),v=0;for(let e=0;e<o;e++){let t=n?n.getX(e):e,r=h[t];if(r===0xffffffff){let e=t*i,n=-0x7ee3623b;for(let t=0;t<i;t++)xS[0]=u[e+t],n^=SS[0]^SS[1],n=Math.imul(n,0x9e3779b1),n^=n>>>16;n=Math.imul(n,0x85ebca6b),n^=n>>>13,n=Math.imul(n,0xc2b2ae35),n^=n>>>16;let a=n&p;for(;;){let n=m[a];if(n===0xffffffff){g[v]=t,r=v++,m[a]=t;break}let o=n*i,s=!0;for(let t=0;t<i;t++)if(u[o+t]!==u[e+t]){s=!1;break}if(s){r=h[n];break}a=a+1&p}h[t]=r}_[e]=r}let y=g.subarray(0,v),b=new Map,x=e.clone();for(let t in e.attributes)x.setAttribute(t,wS(e.attributes[t],y,b));for(let t in e.morphAttributes)x.morphAttributes[t]=e.morphAttributes[t].map(e=>wS(e,y,b));return x.setIndex(v>65535?new oo(_.buffer,1):new ao(_,1)),x}function wS(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];(o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute)).setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}var TS=new il(new Uint8Array([70,135,215,255]),4,1,O);TS.minFilter=TS.magFilter=i,TS.needsUpdate=!0;var ES=21;function eC({rim:e,rimPower:t=1,crowd:n,map:r}){let i=new sm({vertexColors:!0,gradientMap:TS,map:r??null}),a={value:new U(e).multiplyScalar(t)},o={value:new Float32Array(ES)};return i.userData.lit=o,i.onBeforeCompile=e=>{e.uniforms.rimColor=a,n||(e.uniforms.lit=o),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float glow; varying float vGlow; varying vec3 vRest;${n?`
attribute float seat; uniform float time; uniform float roar;`:`
varying float vLit; uniform float lit[${ES}];`}`).replace(`#include <color_vertex>`,n?`vGlow = 0.0; vColor = vec4(color * mix(vec3(1.0), instanceColor, glow), 1.0);`:`#include <color_vertex>
vGlow = glow; vRest = position; vLit = 0.0;
#ifdef USE_SKINNING
vLit = dot(skinWeight, vec4(lit[int(skinIndex.x)], lit[int(skinIndex.y)], lit[int(skinIndex.z)], lit[int(skinIndex.w)]));
#endif`),n&&(e.uniforms.time=n[0],e.uniforms.roar=n[1],e.vertexShader=e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
        transformed.y += abs(sin(time * (2.2 + fract(seat * 7.0) * 1.6 + roar * 5.0) + seat * 40.0)) * (0.04 + roar * 0.42);
        transformed.x += sin(time * 1.3 + seat * 60.0) * 0.05 * position.y;`)),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 rimColor; varying float vGlow; varying vec3 vRest;${n?``:` varying float vLit; uniform float lit[${ES}];`}
        float hash(vec3 p) { p = fract(p * 0.3183 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        float cloud(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z); }`).replace(`#include <color_fragment>`,`#include <color_fragment>
        ${n?``:`if (vGlow < -0.1) {
          // Seven years of matches: grime in broad stains, chips where the paint went, long scratches.
          float grime = cloud(vRest * 13.0), chip = cloud(vRest * vec3(80.0, 48.0, 80.0) + 9.0), cut = cloud(vec3(vRest.x * 60.0 + vRest.y * 46.0, vRest.y * 7.0 - vRest.x * 5.0, vRest.z * 9.0));
          diffuseColor.rgb *= 0.72 + 0.46 * grime;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.15, 0.075, 0.04), 0.6 * smoothstep(0.76, 0.82, chip) * smoothstep(0.45, 0.6, grime));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.06, 0.05, 0.05), 0.75 * smoothstep(0.82, 0.86, cut));
        }`}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        vec3 eye = normalize(vViewPosition); float edge = 1.0 - max(dot(normal, eye), 0.0);
        float side = smoothstep(-0.25, 0.5, normal.y * 0.8 + abs(normal.x) * 0.55);
        totalEmissiveRadiance += rimColor * smoothstep(0.62, 0.74, edge) * side;
        totalEmissiveRadiance += diffuseColor.rgb * max(vGlow, 0.0) * 2.6;
        ${n?``:`float crest = max(lit[19] * step(1.8, vRest.y) * smoothstep(0.075, 0.062, abs(vRest.x)), lit[20] * smoothstep(0.045, 0.036, abs(vRest.y - 1.95))); diffuseColor.rgb *= 1.0 - 0.9 * max(crest, min(1.0, vLit) * 0.6);
        totalEmissiveRadiance = mix(totalEmissiveRadiance, vec3(1.0, 0.36, 0.0) * 1.15, crest);
        if (vLit > 0.01) { float band = smoothstep(0.30, 0.40, abs(fract(vRest.y * 9.0) - 0.5)); totalEmissiveRadiance = mix(totalEmissiveRadiance, vec3(1.0, 0.34, 0.0) * (0.22 + 0.85 * band), min(1.0, vLit) * (0.35 + 0.6 * band)); }`}
        // One hard highlight, as a brush would leave it: wide on bare steel, thin on paint.
        float hit = dot(normal, normalize(vec3(-0.38, 0.6, 0.7)));
        totalEmissiveRadiance += (vGlow < -0.75 ? vec3(0.3, 0.31, 0.32) * smoothstep(0.86, 0.9, hit) : vGlow < -0.1 ? diffuseColor.rgb * 0.5 * smoothstep(0.93, 0.95, hit) : vec3(0.0));`)},i.customProgramCacheKey=()=>n?`crowd`:`toon`,i}function tC(e){let t=new ec({color:329224,side:1});return t.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 hull;`).replace(`#include <begin_vertex>`,`vec3 transformed = position + hull.xyz * hull.w * ${e.toFixed(4)};`)},t.customProgramCacheKey=()=>`contour${e}`,t}var nC={value:1},rC=e=>Math.max(4,Math.round(e*nC.value));function q(e,t,n,r=3,i=0,a=Math.max(e,t,n)<.03?5:Math.max(e,t,n)<.06?6:Math.max(e,t,n)<.14?9:14){a=rC(a);let o=new xp(1,a,Math.max(3,Math.round(a*.7))),s=o.attributes.position;for(let a=0;a<s.count;a++){let o=s.getX(a),c=s.getY(a),l=s.getZ(a),u=1/(Math.abs(o)**r+Math.abs(c)**r+Math.abs(l)**r)**(1/r),d=1+i*c*u;s.setXYZ(a,o*u*e*d,c*u*t,l*u*n*d)}return o}function iC(e,t=14,n=3){t=Math.max(6,Math.round(t*.85*nC.value)),n=nC.value<1?1:Math.min(3,n);let r=(t,n)=>{let r=n=>e[Math.max(0,Math.min(e.length-1,n))][t],i=Math.floor(n),a=n-i,o=r(i-1),s=r(i),c=r(i+1),l=r(i+2);return .5*(2*s+(c-o)*a+(2*o-5*s+4*c-l)*a*a+(3*s-o-3*c+l)*a**3)},i=(e.length-1)*n+1,a=[],o=[];for(let o=0;o<i;o++){let i=Math.min(e.length-1,o/n);for(let e=0;e<t;e++){let n=e/t*Math.PI*2;a.push(r(1,i)+Math.cos(n)*r(3,i),r(0,i),r(2,i)+Math.sin(n)*r(4,i))}}for(let e=0;e<i-1;e++)for(let n=0;n<t;n++){let r=(n+1)%t,i=e*t+n,a=e*t+r;o.push(i,a,i+t,a,a+t,i+t)}let s=new So;return s.setAttribute(`position`,new so(a,3)),s.setIndex(o),s}function aC(e,t){let n=e.clone();t.uv||n.deleteAttribute(`uv`),n.deleteAttribute(`normal`),n=CS(n,1e-4),t.rot&&n.applyMatrix4(new fr().makeRotationFromEuler(new Sr(...t.rot))),n.translate(...t.at),n.computeVertexNormals();let r=n.attributes.position.count,i=new U(t.color),a=n.attributes.normal.array.slice(),o=new Float32Array(r*3),s=new Float32Array(r*2).fill(.045),c=new Uint16Array(r*4),l=new Float32Array(r*4),u=n.attributes.uv;for(let e=0;e<r;e++){i.toArray(o,e*3);let r=(t.glow??0)>0||t.uv?1:.9+.16*a[e*3+1];o[e*3]*=r,o[e*3+1]*=r,o[e*3+2]*=r;let d=n.attributes.position,f=t.skin?.(d.getX(e),d.getY(e),d.getZ(e));if(c[e*4]=f?f[0]:t.bone??0,l[e*4]=f?1-f[2]:1,f&&(c[e*4+1]=f[1],l[e*4+1]=f[2]),t.wrap){let[n,r]=t.wrap(d.getX(e),d.getY(e),d.getZ(e));s[e*2]=n,s[e*2+1]=r}t.uv&&u&&(s[e*2]=t.uv[0]+u.getX(e)*t.uv[2],s[e*2+1]=t.uv[1]+u.getY(e)*t.uv[3])}let d=(e,t,r)=>n.setAttribute(e,new io(t,r));return d(`color`,o,3),d(`uv`,s,2),d(`skinIndex`,c,4),d(`skinWeight`,l,4),d(`hull`,a,3),d(`glow`,new Float32Array(r).fill(t.glow??0),1),n}var oC=e=>yS(e),sC=[`hips`,`spine`,`chest`,`neck`,`head`,`clavL`,`armL`,`foreL`,`handL`,`clavR`,`armR`,`foreR`,`handR`,`legL`,`shinL`,`footL`,`legR`,`shinR`,`footR`],cC={hips:null,spine:`hips`,chest:`spine`,neck:`chest`,head:`neck`,clavL:`chest`,armL:`clavL`,foreL:`armL`,handL:`foreL`,clavR:`chest`,armR:`clavR`,foreR:`armR`,handR:`foreR`,legL:`hips`,shinL:`legL`,footL:`shinL`,legR:`hips`,shinR:`legR`,footR:`shinR`},lC=.98,uC=.43,dC=.41,fC=.11,pC=.17,mC=e=>{let t=e===1?`L`:`R`;return{[`clav${t}`]:[.12*e,1.6,0],[`arm${t}`]:[.41*e,1.6,0],[`fore${t}`]:[.51*e,1.24,0],[`hand${t}`]:[.555*e,.93,0],[`leg${t}`]:[pC*e,.95,0],[`shin${t}`]:[pC*e,.52,0],[`foot${t}`]:[pC*e,.11,0]}},hC={hips:[0,lC,0],spine:[0,1.14,0],chest:[0,1.34,0],neck:[0,1.7,-.01],head:[0,1.8,.01],...mC(1),...mC(-1)},gC=2369071,_C=4863015,vC=3024418,yC=4601388,bC=9733740,xC=723983,SC=0xd9d0ba,CC=[0xb0724c,0x9d623f,0xb9805a,7029034,9066293],wC=[1709330,3809556,2759958,4866104],TC={1:{cage:!0,stripe:2,arms:`tape`,mouth:`roar`,chain:!0},2:{cage:!0,horns:.2,stripe:2,arms:`tape`,mouth:`roar`},3:{cage:!0,spikes:!0,arms:`steel`,mouth:`teeth`},4:{eye:-1,arms:`bracer`,mouth:`teeth`,servo:!0},5:{stripe:1,arms:`bracer`,mouth:`shut`,band:!0},6:{eye:1,arms:`bracer`,mouth:`teeth`,braid:!0,strap:!0,wrapped:!0},7:{eye:-1,fins:!0,arms:`bracer`,mouth:`teeth`},8:{eye:-1,arms:`bracer`,mouth:`teeth`,strap:!0},9:{arms:`tape`,mouth:`teeth`,strap:!0},10:{arms:`tape`,mouth:`shut`,stripe:1},11:{eye:1,arms:`steel`,mouth:`teeth`,strap:!0},12:{cage:!0,arms:`steel`,mouth:`roar`}},EC={Morozov:{cage:!0,horns:.32,stripe:2,arms:`steel`,mouth:`roar`,chain:!0},Drozdov:{cage:!0,spikes:!0,arms:`tape`,mouth:`teeth`},Medvedko:{cage:!0,horns:.18,arms:`tape`,mouth:`roar`},Gromov:{cage:!0,spikes:!0,arms:`steel`,mouth:`roar`,chain:!0},Lisenko:{eye:1,arms:`steel`,mouth:`shut`,strap:!0}},ew=-1,tw=-.5,nw=e=>sC.indexOf(e),rw=(e,t)=>(n,r)=>{let i=0;for(;i<e.length-1&&r<e[i+1][1]-t;)i++;if(i===e.length-1)return[nw(e[i][0]),0,0];let a=e[i+1][1],o=Math.max(0,Math.min(1,(a+t-r)/(2*t)));return[nw(e[i][0]),nw(e[i+1][0]),o*o*(3-2*o)]};function iw({role:e,number:t,name:n,kit:r,seed:i}){let a=[],{main:o,dark:s,trim:c,steel:l}=r,u=EC[n??``]??TC[t]??TC[9],d=!!u.braid,f=CC[(i*7+2)%CC.length],p=wC[i*3%wC.length],m=!!u.cage,h=m?l:c,g=e===`Tank`?1.3:m?1.2:e===`Enforcer`?1.14:d?.98:1.08,_=m?1.12:d?.94:1.03,v=e=>e===l?ew:e===o||e===c?tw:0,y=(e,t,n,r,i,o,s,c=v(o))=>a.push(aC(t,{at:[n,r,i],color:o,rot:s,glow:c,bone:nw(e)})),b=(e,t,n,r=[0,0,0],i)=>a.push(aC(e,{at:r,color:t,rot:i,skin:n,glow:v(t)})),x=(e,t,n=7)=>new wu(e,t,n),S=(e,t,n=12)=>new Cu(e,e,t,n),C=(e=.013)=>q(e,e,e,2.1,0,5),w=rw([[`chest`,9],[`spine`,1.33],[`hips`,1.14]],.07);if(b(iC([[1.74,0,-.01,.12,.11],[1.66,0,-.01,.27,.155],[1.56,0,0,.36,.2],[1.44,0,.005,.34,.21],[1.3,0,0,.275*_,.19*_],[1.16,0,0,.245*_,.178*_],[1.03,0,-.005,.28,.2],[.93,0,-.01,.27,.195],[.85,0,0,.16,.13]],22,4),gC,w),m)for(let e of[1,-1]){for(let[t,n]of[[1.26,.083],[1.175,.076]])b(q(n,.041,.036,2.6),l,w,[.082*e,t,.186]);b(q(.05,.1,.12,2.6),o,w,[.235*e,1.2,.02])}else for(let e of[1,-1])b(q(.012,.1,.014,3),xC,w,[.13*e,1.2,.16*_],[0,0,.1*e]);let T=(e,t)=>a.push(aC(e,{at:[0,t,0],color:0xffffff,bone:nw(`chest`),glow:tw,wrap:(e,t,n)=>[(n>=0?.34:.79)+(n>=0?e:-e)*.5,.5+(t-1.49)*1.02]}));{let e=iC([[.235,0,-.01,.16*_,.12],[.2,0,-.005,.3*_,.185*_],[.12,0,0,.392*_,.24*_],[.02,0,.004,.4*_,.258*_],[-.07,0,.004,.368*_,.246*_],[-.13,0,0,.33*_,.226*_],[-.15,0,0,.25*_,.17*_]],26,3),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e);i>0&&t.setZ(e,i+.034*Math.exp(-(((Math.abs(n)-.17)/.13)**2)-((r-.03)/.085)**2))}T(e,1.49)}y(`chest`,q(.318*_,.062,.224*_,3.2,.12),0,1.325,0,l);for(let e of[1,-1])y(`chest`,C(.016),.27*e*_,1.335,.2*_,l),y(`chest`,q(.022,.05,.12,4),.335*e*_,1.36,0,_C);if(m){let e=new Sp(.19,.036,6,16);e.rotateX(Math.PI/2-.2),e.scale(1.08,1,.98),y(`chest`,e,0,1.735,.015,l);for(let e of[1,-1])for(let t of[.12,.19])y(`chest`,C(.014),(t>.15?.09:.17)*e,1.75,t+.02,c)}else for(let e of[1,-1])y(`chest`,q(.042,.1,.2,4),.185*e,1.675,.02,_C,[0,0,-.12*e]),y(`chest`,q(.045,.045,.02,4),.19*e,1.655,.236,l,[-.35,0,0]),y(`chest`,C(.011),.19*e,1.665,.258,c);if(y(`hips`,q(.292*_,.042,.212*_,5),0,1.075,0,_C),y(`hips`,q(.082,.052,.03,5),0,1.075,.215*_,h),u.chain)for(let e=0;e<9;e++){let t=(e/8-.5)*2.5;Math.abs(t)>.35&&y(`hips`,q(.034,.024,.016,2.4,0,8),Math.sin(t)*.3*_,1.08,Math.cos(t)*.225*_,l,[e%2?.9:0,t,0])}else for(let e of[1,-1])for(let t of[.15,.235])y(`hips`,q(.015,.054,.03,4),t*e*_,1.075,(t>.2?.14:.19)*_,m?vC:o,[0,.5*e,0]);y(`hips`,q(.092,.115,.034,3.4,.34),0,.945,.2,o),y(`hips`,q(.13,.11,.03,4,.2),0,.96,-.2,o);for(let e of[1,-1])y(`hips`,C(),.082*e,1,.228,h);b(iC([[1.86,0,0,.082,.085],[1.77,0,-.01,.094*g,.095],[1.69,0,-.02,.17*g,.115]],14,3),f,rw([[`head`,9],[`neck`,1.83],[`chest`,1.72]],.04)),m||y(`chest`,q(.17,.035,.135,3),0,1.71,-.015,gC);let E=e===`Tank`?1.3:m?1.2:d?.96:1.06;for(let[t,n]of[[1,`L`],[-1,`R`]]){let r=e=>`${e}${n}`,i=!!u.spikes&&t===1,a=i?1.1:1,p=rw([[r(`arm`),9],[r(`fore`),1.24],[r(`hand`),.93]],.06),_=rw([[r(`leg`),9],[r(`shin`),.52],[r(`foot`),.11]],.07),v=g*(m?1.08:1),w=e=>(.41+(1.6-e)*.235)*t;b(iC([[1.7,w(1.68),0,.05,.05],[1.65,w(1.65),0,.1*v,.11*v],[1.55,w(1.55),0,.118*v,.126*v],[1.42,w(1.42),.014,.106*v,.126*v],[1.31,w(1.31),.004,.077*v,.09*v],[1.24,w(1.24),-.006,.075*v,.08*v],[1.15,w(1.15),0,.096*v,.098*v],[1.05,w(1.05),0,.08*v,.082*v],[.95,w(.95),0,.052*v,.058*v],[.9,w(.92),0,.045,.05]],14,4),f,p),e!==`Tank`&&b(iC([[1.7,w(1.68),0,.06,.06],[1.64,w(1.64),0,.115*v,.125*v],[1.54,w(1.54),0,.131*v,.139*v],[1.45,w(1.45),.01,.124*v,.139*v],[1.42,w(1.42),.012,.09*v,.1*v]],14,3),gC,p);let T=()=>[nw(r(`clav`)),nw(r(`arm`)),.5],D=E*a,O=-.36*t;b(q(.142*D,.085*D,.176*D,3,.1),o,T,[.568*t,1.53,0],[0,0,O*1.4]),b(q(.15*D,.018,.185*D,3.4),h,T,[.545*t,1.462,0],[0,0,O*1.4]),b(q(.19*D,.172*D,.212*D,2.5),o,T,[.47*t,1.662,0],[0,0,O]),b(q(.196*D,.024,.22*D,3.1),h,T,[.5*t,1.582,0],[0,0,O]);{let e=new Sp(.172*D,.022,5,14,Math.PI);e.rotateY(Math.PI/2),b(e,h,T,[.345*t,1.665,0],[0,0,.12*t])}(u.stripe===2||u.stripe===1&&t===1)&&b(q(.052*D,.176*D,.216*D,2.5),c,T,[.495*t,1.662,0],[0,0,O]);for(let e of[.13,-.13])b(C(.018),h,T,[.55*t,1.665,e*D*1.2]);if(i){b(q(.078,.18*D,.22*D,2.5),l,T,[.485*t,1.68,0],[0,0,O]);for(let[e,n,r,i]of[[.52,1.88,0,0],[.5,1.83,.14,.6],[.5,1.83,-.14,-.6],[.65,1.77,.06,.25],[.65,1.77,-.08,-.25]])b(x(.034,.13),l,T,[e*t,n,r],[i,0,(e>.6?-1:-.3)*t])}if(u.fins&&b(q(.022,.1,.12,2.6,-.5),o,T,[.52*t,1.845,-.05],[-.45,0,-.3*t]),u.arms===`tape`){for(let e=0;e<5;e++){let n=1.17-e*.045,i=(.116-Math.abs(e-.6)*.0095)*v;y(r(`fore`),q(i,.029,i*1.03,3.2),w(n),n,0,m?_C:bC,[.12*(e%2?1:-1),0,.16*t])}y(r(`fore`),q(.071*g,.03,.074*g,4),w(.965),.965,0,m?l:o)}else{let e=u.arms===`steel`?l:o,n=u.arms===`steel`?_C:c;y(r(`fore`),q(.094*g,.09,.096*g,3.4,.12),w(1.07),1.07,0,u.arms===`steel`?_C:u.wrapped?bC:gC),y(r(`fore`),q(.05*g,.13,.096*g,3.8,.22),w(1.08)+.066*t*g,1.085,.012,e,[0,0,.22*t]),y(r(`fore`),q(.054*g,.016,.12*g,4),w(1.2)+.056*t*g,1.21,.012,n,[0,0,.22*t]),y(r(`fore`),q(.047*g,.014,.088*g,4),w(.96)+.05*t*g,.962,.012,n,[0,0,.22*t])}if(u.band&&t===-1&&b(q(.128*v,.034,.142*v,3),c,p,[w(1.42),1.42,.012],[0,0,.2*t]),i)for(let e of[-.05,.05])for(let n of[1.14,1.05])y(r(`fore`),x(.02,.075,5),w(n)+.14*t*g,n,e,l,[0,0,-1.4*t]);let k=e===`Goalkeeper`,A=k?1.7:m?1.26:d?1.02:1.12,ee=k?l:f,j=.562*t,M=.93-.075*A;y(r(`hand`),q(.036*A,.06*A,.056*A,3),j,M,.006,vC),y(r(`hand`),q(.014*A,.036*A,.044*A,4),j+.036*t*A,M+.018*A,.006,m?l:o);for(let e=0;e<4;e++){let n=(-.042+e*.028)*A+.006;y(r(`hand`),q(.015*A,.034*A,.014*A,2.6,0,6),j-.004*t,M-.078*A,n,k?l:vC,[0,0,-.3*t]),y(r(`hand`),q(.014*A,.026*A,.013*A,2.6,0,6),j-.027*t*A,M-.112*A,n,ee,[0,0,-1*t]),k||y(r(`hand`),C(.0095*A),j+.02*t*A,M-.056*A,n,l)}y(r(`hand`),q(.016*A,.042*A,.017*A,2.6,0,6),j-.02*t*A,M-.012*A,.066*A,ee,[-.55,0,-.3*t]);let N=pC*t,P=g*.98;if(b(iC([[1,N*.95,0,.1,.1],[.93,N,0,.138*P,.16*P],[.8,N*1.04,.012,.138*P,.16*P],[.66,N*1.02,.012,.11*P,.126*P],[.56,N,.006,.086*P,.096*P],[.5,N,0,.083*P,.09*P],[.4,N*1.03,-.024,.098*P,.11*P],[.28,N*1.01,-.012,.078*P,.086*P],[.16,N,0,.055*P,.062*P],[.09,N,0,.055,.06]],16,4),m?3090468:gC,_),y(r(`leg`),q(.094*P,.135,.036,4.4,.1),N+.028*t,.81,.152*P,o,[-.05,.22*t,0]),y(r(`leg`),q(.034,.15,.092*P,4.4,.08),N+.138*t*P,.83,0,o,[0,0,.06*t]),y(r(`leg`),q(.122*P,.024,.138*P,4),N*1.02,.665,.012,_C),y(r(`leg`),C(),N+.085*t,.74,.17*P,h),b(q(.086*P,.086,.056,2.7),h,_,[N,.535,.076*P]),b(S(.03,.02,10),s,_,[N,.53,.126*P],[Math.PI/2,0,0]),b(C(.017),h,_,[N,.53,.137*P]),m||u.servo){for(let e of u.servo?[1,-1]:[1])if(b(S(.05,.03,12),l,_,[N+.1*P*t*e,.535,.01],[0,0,Math.PI/2]),u.servo)for(let n of[.66,.42])b(S(.014,.2,6),l,_,[N+.118*P*t*e,n,.01])}y(r(`shin`),q(.096*P,.158,.066,3.4,.2),N,.33,.056*P,o),y(r(`shin`),q(.03,.15,.03,3.6,.2),N,.332,.113*P,c);for(let e of[.4,.25])y(r(`shin`),q(.1*P,.02,.108*P,4),N,e,-.014,_C);y(r(`foot`),q(.076*P,.036,.06,3.4),N,.158,.072,o,[.5,0,0]);let F=m?l:yC;y(r(`foot`),q(.084*P,.085,.094,3),N,.1,-.03,yC),y(r(`foot`),q(.092*P,.055,.155,3),N,.068,.085,yC),y(r(`foot`),q(.09*P,.05,.075,2.6),N,.068,.198,F),y(r(`foot`),q(.102*P,.026,.192,4.5),N,.022,.062,xC)}let D=(e,t,n,r,i,a,o=v(i))=>y(`head`,e,t,1.96+n,r,i,a,o),O=d?.9:m?1.1:1.03;D(iC([[.19,0,-.02,.02,.02],[.17,0,-.015,.08,.1],[.11,0,-.005,.135,.165],[.03,0,.005,.142,.17],[-.05,0,.012,.134*O,.155],[-.12,0,.034,.112*O,.124],[-.18,0,.055,.08*O,.09],[-.205,0,.055,.02,.03]],22,4),0,0,0,f),D(iC([[.045,0,.158,.014,.016],[0,0,.178,.019,.024],[-.036,0,.19,.03,.031],[-.054,0,.176,.021,.018]],10,3),0,0,0,f);for(let e of[1,-1])D(q(.052,.02,.03,2.8),.056*e,.05,.156,f,[.1,.2*e,.3*e]),D(q(.048,.0125,.014,3),.06*e,.05,.184,p,[0,.2*e,.36*e]),D(q(.047,.03,.03,2.3),.084*e,-.045,.13,f,[0,.5*e,-.25*e]),D(q(.036,.019,.012,2.4),.058*e,.014,.156,xC),D(q(.026,.0115,.012,2.2,0,10),.058*e,.012,.164,0xf2ede2),D(q(.0095,.0115,.008,2.1,0,8),.055*e,.013,.1755,xC),D(q(.0045,.036,.008,3),.066*e,-.082,.156,xC,[.1,0,.5*e]),D(q(.004,.017,.008,3),.012*e,.056,.181,xC,[0,0,.15*e]);if(u.mouth===`roar`)D(q(.054,.047,.03,2.7),0,-.118,.145,xC),D(q(.043,.011,.014,4),0,-.088,.17,SC),D(q(.037,.01,.014,4),0,-.146,.164,SC),D(q(.028,.012,.014,2.3),0,-.127,.166,9056042);else if(u.mouth===`teeth`){D(q(.05,.026,.02,3),0,-.108,.151,xC),D(q(.043,.0165,.014,4),0,-.107,.163,SC),D(q(.044,.0022,.005,4),0,-.107,.177,xC);for(let e of[-.024,-.008,.008,.024])D(q(.0014,.015,.004,4),e,-.107,.1765,xC)}else D(q(.044,.006,.01,3),0,-.1,.16,xC),D(q(.034,.012,.014,2.4),0,-.117,.156,f);D(q(.186,.142,.212,2.3,0,20),0,.112,-.018,l),D(q(.18,.17,.105,2.6),0,-.01,-.105,l),D(q(.163,.013,.05,3.2),0,.083,.148,s);for(let e of[1,-1])D(q(.021,.105,.078,3.4),.163*e,-.045,.034,l,[.1,0,0]),D(S(.052,.03,14),.187*e,-.005,-.03,l,[0,0,Math.PI/2]),D(S(.027,.036,10),.19*e,-.005,-.03,s,[0,0,Math.PI/2]),D(C(.011),.105*e,.112,.168,c);if(u.strap){D(q(.055,.03,.045,3),0,-.192,.1,s);for(let e of[1,-1])D(q(.01,.06,.014,3),.105*e,-.155,.075,s,[.2,0,-.75*e])}if(m){D(q(.034,.05,.215,3.4),0,.212,-.012,l),D(q(.055,.03,.03,4),0,.118,.198,l);for(let[e,t]of[[.062,.19],[-.062,.186],[-.108,.18],[-.172,.155]]){let n=new Sp(t,.0105,4,9,Math.PI);n.rotateX(Math.PI/2),D(n,0,e,.045,l)}for(let e of[-.066,.066])D(S(.0095,.125,6),e,-.115,.214,l,[.14,0,0]);D(x(.02,.07),0,.29,0,l);for(let e of[1,-1])D(x(.015,.05),.09*e,.24,0,l,[0,0,-.5*e]);if(u.horns)for(let e of[1,-1])D(x(u.horns*.22,u.horns,9),(.17+u.horns*.25)*e,.17+u.horns*.33,.01,l,[0,0,-.72*e])}else for(let e of[-.07,0,.07])D(q(.005,.006,.13,3),e,.24-Math.abs(e)*.32,.02,s,[.08,0,0]);if(u.eye){let e=.06*u.eye;D(S(.043,.055,14),e,.014,.19,l,[Math.PI/2,0,0]),D(S(.032,.012,14),e,.014,.219,s,[Math.PI/2,0,0]),D(q(.024,.024,.014,2.1),e,.014,.222,r.rim,void 0,.35),D(q(.05,.017,.024,4),e*2.05,.014,.15,l,[0,.8*u.eye,0])}if(d)for(let e=0;e<6;e++)D(q(.036-e*.003,.034,.036-e*.003,2.2,0,8),.03*(e%2?1:-1)*.3,-.15-e*.048,-.165-e*.012,p);return oC(a)}var aw=`./`,ow=matchMedia(`(pointer: coarse)`).matches?`.s`:``;async function sw(e){let t=await new uh().loadAsync(`${aw}sculpt/${e}${ow}.webp`);return t.colorSpace=dt,t.anisotropy=8,t}async function cw(e){let t=await fetch(`${aw}sculpt/${e}.bin`).then(t=>{if(!t.ok||!t.body)throw Error(`${e}: ${t.status}`);return new Response(t.body.pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()}),{vertices:n,body:r,shade:i,min:a,size:o}=JSON.parse(new TextDecoder().decode(new Uint8Array(t,0,256))),s=256,c=e=>{let n=new Uint16Array(t,s,e);return s+=e*2,n},l=()=>{let e=new Uint8Array(t,s,n*4);return s+=n*4,e},u=Float32Array.from(c(n*3),(e,t)=>a[t%3]+e/65535*o[t%3]),d=c(n*2),f=c(r),p=c(i),m=new Int8Array(l().slice().buffer),h=l(),g=l(),_={position:new io(u,3),normal:new io(m,4,!0),hull:new io(m,4,!0),uv:new io(d,2,!0),skinWeight:new io(h,4,!0),skinIndex:new io(g,4),color:new io(new Float32Array(n*3).fill(1),3),glow:new io(new Float32Array(n),1)},v=e=>{let t=new So;for(let[e,n]of Object.entries(_))t.setAttribute(e,n);return t.setIndex(new io(e,1)),t};return{geometry:v(f),shade:v(p)}}var lw={Stannard:`one`,Garrick:`two`,Thackray:`three`,Boothroyd:`four`,Quill:`five`,Ludlam:`six`,Priestley:`seven`,Mercer:`eight`,Ramsden:`nine`,Wragg:`ten`,Oakes:`eleven`,Cinder:`twelve`,Zatvorov:`anvil_one`,Gromov:`anvil_two`,Lisenko:`anvil_three`,Volkov:`anvil_four`,Sorokin:`anvil_five`,Drozdov:`anvil_six`,Kasatkin:`anvil_seven`,Morozov:`anvil_eight`,Ryabin:`anvil_nine`,Zimin:`anvil_ten`,Kuvaldin:`anvil_eleven`,Medvedko:`anvil_twelve`,Reid:`iron_one`,Galbraith:`iron_two:anvil_twelve`,Struthers:`iron_three:anvil_six`,Tulloch:`iron_four:eleven`,Penhallow:`iron_five:ten`,Haldane:`iron_six:anvil_three`,Lockhart:`iron_seven:four`,Rennick:`iron_eight:five`,Kinnaird:`iron_nine:nine`,Muir:`iron_ten:anvil_ten`,Dunmore:`iron_eleven:anvil_five`,Balfour:`iron_twelve:twelve`,Calloway:`night_one:one`,Broussard:`night_two:two`,Vance:`night_three`,Rourke:`night_four:twelve`,Delacroix:`night_five:six`,Montoya:`night_six:anvil_five`,Fontaine:`night_seven:seven`,Escarra:`night_eight:anvil_three`,Whitlock:`night_nine:anvil_nine`,Ledoux:`night_ten:anvil_seven`,Barragan:`night_eleven:anvil_eleven`,Pruitt:`night_twelve:eleven`,Halvorsen:`frost_one:one`,Brekke:`frost_two:anvil_eleven`,Sandvik:`frost_three:anvil_three`,Kowalczyk:`frost_four:four`,Ekstrom:`frost_five:five`,Thorsen:`frost_six:anvil_ten`,Dahl:`frost_seven:seven`,Lindqvist:`frost_eight:anvil_five`,Rask:`frost_nine:ten`,Aalto:`frost_ten:anvil_seven`,Skov:`frost_eleven:eleven`,Ravn:`frost_twelve:twelve`,Ferrer:`forge_one:anvil_one`,Cruz:`forge_two:anvil_eight`,Bastida:`forge_three:anvil_six`,Olmos:`forge_four:six`,Serrano:`forge_five:five`,Vidal:`forge_six:anvil_three`,Navarro:`forge_seven:anvil_seven`,Ibarra:`forge_eight:anvil_four`,Quiroga:`forge_nine:anvil_nine`,Prat:`forge_ten:ten`,Soler:`forge_eleven:eleven`,Carranza:`forge_twelve:anvil_twelve`,Gromov_BOILERMEN:`free_twentyone:anvil_twelve`,Yegorov:`anvil_twentyone:anvil_eight`,Lockhart_BOILERMEN:`free_twentytwo:four`,Sorley:`iron_twentytwo:anvil_ten`,Delacroix_BOILERMEN:`free_twentythree:six`,Beckett:`night_twentythree:five`,Dahl_BOILERMEN:`free_twentyfour:seven`,Lund:`frost_twentyfour:anvil_ten`,Olmos_BOILERMEN:`free_twentyfive:six`,Ortega:`forge_twentyfive:anvil_five`,Corrigan:`free_thirteen:anvil_four`,Corrigan_ANVIL:`anvil_thirteen:anvil_four`,Adeyemi:`free_fourteen:anvil_nine`,Adeyemi_IRONPORT:`iron_fourteen:anvil_nine`,Steenkamp:`free_fifteen:anvil_twelve`,Steenkamp_VESPERA:`night_fifteen:anvil_twelve`,Quarles:`free_sixteen:anvil_five`,Quarles_ANVIL:`anvil_sixteen:anvil_five`,Moreau:`free_seventeen:anvil_seven`,Moreau_IRONPORT:`iron_seventeen:anvil_seven`,Takeda:`free_eighteen:anvil_three`,Takeda_VESPERA:`night_eighteen:anvil_three`,Holloway:`free_nineteen:anvil_eleven`},uw=/_?(ten|eleven|twelve)$/,dw=[],fw=new Map,pw=new Map,mw=async(e,t=e)=>{uw.test(e)&&(await null,await Promise.all(dw));try{let n=pw.get(t);n||pw.set(t,n=cw(t));let[r,i]=await Promise.all([n,sw(e)]);return{...r,map:i}}catch(e){pw.delete(t),console.warn(`sculpt`,e)}};function hw(e){if(!e||!_w(e))return Promise.resolve(void 0);let t=fw.get(e);if(!t){let[n,r]=lw[e].split(`:`);fw.set(e,t=mw(n,r)),uw.test(n)||dw.push(t)}return t}var gw=(e,t)=>e&&`${e}_${t}`in lw?`${e}_${t}`:e,_w=e=>!!e&&e in lw;function vw(e,t,n=``){let r=document.createElement(`canvas`);r.width=768,r.height=384;let i=r.getContext(`2d`),a=e=>`#${e.toString(16).padStart(6,`0`)}`,o=e*977+n.length*131+7,s=()=>(o=o*16807%0x7fffffff)/0x7fffffff;i.fillStyle=a(t.steel),i.fillRect(0,0,768,384),i.fillStyle=`#fff`,i.fillRect(0,0,80,384),i.save(),i.beginPath(),i.rect(80,0,688,384),i.clip(),i.strokeStyle=`rgba(12, 13, 16, .8)`,i.lineWidth=5;for(let e of[261,607])i.beginPath(),i.moveTo(e-130,236),i.quadraticCurveTo(e-60,300,e,262),i.quadraticCurveTo(e+60,300,e+130,236),i.stroke(),i.lineWidth=3,i.beginPath(),i.moveTo(e,262),i.lineTo(e,330),i.stroke(),i.lineWidth=5;i.fillStyle=a(t.trim),i.textAlign=`center`,i.textBaseline=`middle`;let c=(n,r,o)=>{i.font=`900 ${o}px "Bahnschrift", "Arial Black", Impact, sans-serif`;let s=String(e);i.save(),i.translate(n,r),i.scale(s.length>1?.8:1.05,1.12),i.fillText(s,0,0),i.restore(),i.fillStyle=a(t.steel),i.fillRect(n-3,r-o*.55,6,o*1.1),i.fillStyle=a(t.trim)};c(261,188,196),c(607,n?206:200,n?112:170),n&&(i.font=`900 42px Impact, "Arial Black", sans-serif`,i.fillText(n.toUpperCase(),607,128,180));for(let e=0;e<150;e++)i.globalAlpha=.35+.4*s(),i.fillStyle=a(t.steel),i.fillRect(80+s()*688,s()*384,1+s()*5,1+s()*3);for(let e=0;e<26;e++){let t=90+s()*670,n=60+s()*280,r=8+s()*34,a=s()<.75?-1:1;i.globalAlpha=.85,i.strokeStyle=e%6?`#1a1a1d`:`#6b211b`,i.lineWidth=1+s()*(e%6?1.6:3),i.beginPath(),i.moveTo(t,n),i.lineTo(t+r,n+r*.7*a),i.stroke(),i.globalAlpha=.4,i.strokeStyle=`#fff`,i.lineWidth=1,i.beginPath(),i.moveTo(t+1,n+3),i.lineTo(t+r+1,n+r*.7*a+3),i.stroke()}i.restore();let l=new _u(r);return l.colorSpace=dt,l.anisotropy=4,l}var yw=new Map,bw=new ec({colorWrite:!1,depthWrite:!1}),xw=e=>{nC.value=.45;let t=iw(e);return nC.value=1,t},Sw={throw:{drop:.1,feet:[.24,.5,-.22,-.4],turns:{hips:[.24,0,.3],spine:[.12,0,.2],chest:[.2,0,.42],head:[-.24,0,-.5],armL:[.5,.5],foreL:[-1.1,0],armR:[-1.75,-.25],foreR:[-.12,0],handR:[.4,0]}},punch:{drop:.02,feet:[.26,.26,-.26,-.26],turns:{hips:[.1,0],spine:[-.06,0],chest:[-.06,0],head:[-.2,0],clavL:[0,0,-.3],clavR:[0,0,.3],armL:[-1.85,.05],armR:[-1.85,-.05],foreL:[-.2,-.15],foreR:[-.2,.15]}},grip:{drop:.26,feet:[.36,.16,-.36,-.2],turns:{hips:[.42,0],spine:[.16,0],chest:[.1,0],head:[-.4,0],armL:[-.7,.5],armR:[-.7,-.5],foreL:[-.7,-.2],foreR:[-.7,.2],handL:[-.4,0],handR:[-.4,0]}},hurl:{drop:.02,feet:[.3,.42,-.3,-.4],turns:{hips:[.12,0],spine:[-.16,0],chest:[-.22,0],head:[-.2,0],clavL:[0,.2],clavR:[0,-.2],armL:[-2.5,.25],armR:[-2.5,-.25],foreL:[-.2,0],foreR:[-.2,0]}},wall:{drop:.3,feet:[.42,.1,-.42,-.06],turns:{hips:[.34,0],spine:[.12,0],chest:[.08,0],neck:[-.2,0],head:[-.3,0],armL:[-.5,1.15],armR:[-.5,-1.15],foreL:[-.75,.1],foreR:[-.75,-.1],handL:[-.4,0],handR:[-.4,0]}},proud:{drop:.05,feet:[.3,.05,-.3,-.06],turns:{chest:[-.06,0],head:[.05,0,.12],clavL:[0,.1],clavR:[0,-.1],armL:[.12,.28],armR:[.12,-.28],foreL:[-.4,-.15],foreR:[-.4,.15]}},fists:{drop:.13,feet:[.26,.24,-.26,-.26],turns:{hips:[.08,0,-.3],chest:[.12,0],head:[-.08,0,.25],armL:[-.75,.3],armR:[-.55,-.35],foreL:[-1.65,-.45],foreR:[-1.75,.5]}},folded:{drop:.04,feet:[.28,.02,-.28,.02],turns:{chest:[-.08,0],head:[.12,0],armL:[-.55,.12],armR:[-.62,-.12],foreL:[-1.15,-1.25],foreR:[-1.05,1.3]}},ball:{drop:.07,feet:[.3,.12,-.2,-.1],turns:{hips:[0,-.05,-.2],spine:[0,.06],chest:[-.03,.04],head:[.04,0,.22],armL:[.1,.4],foreL:[-.4,-.25],armR:[-.5,-.24],foreR:[-1.25,.1],handR:[-.2,0]}}},Cw=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},ww=(e,t,n)=>Math.max(t,Math.min(n,e)),Tw={x:.38,y:-.06,z:.2,above:{x:.45,z:.5}},Ew={[e6.Goalkeeper.name]:{arm:.5,fore:1,hand:1},[e6.Tank.name]:{spine:1,hips:.8},[e6.Enforcer.name]:{clav:1,arm:1},[e6.Disruptor.name]:{leg:.4,shin:1},[e6.Playmaker.name]:{visor:1},[e6.Striker.name]:{leg:.5,shin:1,foot:1}},eT=class{mass;root=new hi;material;bones={};onStep;onLand;onStrike;line;skin=new hi;spring={};scale;phase;clock;since=0;was=`run`;landed=!1;foot=-1;y=0;yv=0;lx=0;lz=0;ax=0;az=0;planted=1;feet=[pC,fC,0,0,-pC,fC,0,0];constructor(e,t=1,n=1){this.mass=n,this.clock=e.seed*1.7,this.phase=e.seed*.37%1;let r=sC.map(e=>{let t=new rl,n=cC[e],r=hC[e],i=n?hC[n]:[0,0,0];return t.position.set(r[0]-i[0],r[1]-i[1],r[2]-i[2]),e.startsWith(`leg`)&&(t.rotation.order=`ZXY`),n&&this.bones[n].add(t),this.bones[e]=t,this.spring[e]=new Float64Array(6),t});this.material=eC({rim:e.kit.rim,rimPower:_w(e.paint??e.name)?.1:.4});let i=new nl(new So,this.material);i.frustumCulled=!1,i.add(this.bones.hips),i.updateMatrixWorld(!0);let a=new sl(r);i.bind(a),this.line=new nl(i.geometry,tC(.014)),this.line.frustumCulled=!1,this.line.bind(a,i.bindMatrix);let o=new nl(i.geometry,bw);o.castShadow=!0,o.frustumCulled=!1,o.bind(a,i.bindMatrix),i.visible=this.line.visible=o.visible=!1;let s=(e,t,n)=>{this.bare=!1,i.visible=this.line.visible=o.visible=!0,i.geometry=this.line.geometry=e,o.geometry=t,this.material.map=n,this.material.needsUpdate=!0};this.make=()=>{let t=`${e.role}|${e.number}|${e.kit.main}|${e.name??``}`,n=yw.get(t);n||yw.set(t,n={geometry:iw(e),shade:xw(e),map:vw(e.number,e.kit,e.name)}),s(n.geometry,n.shade,n.map)},_w(e.paint??e.name)?hw(e.paint??e.name).then(e=>{e?(s(e.geometry,e.shade,e.map),this.material.color.setScalar(.62),this.material.emissive.setScalar(.3),this.material.emissiveMap=e.map):this.cover()}):this.make(),this.skin.add(i,this.line,o),this.root.add(this.skin),this.scale=1.45*(1+(t-1)*.6),this.root.scale.set(1.45*t,this.scale,1.45*t)}bare=!0;make;cover(){this.bare&&this.make()}wear(e){let t=this.material.userData.lit.value,n=e?Ew[e]:void 0;sC.forEach((e,r)=>{t[r]=n?.[e.replace(/[LR]$/,``)]??0}),t[sC.length]=+!!n,t[sC.length+1]=n?.visor??0}cradle(e,t,n=0){let r=Tw.x+(Tw.above.x-Tw.x)*n,i=Tw.z+(Tw.above.z-Tw.z)*n;return this.root.updateMatrixWorld(!0),this.bones.chest.localToWorld(t.set(e*r,Tw.y,i+(1-e*e)*Math.max(0,.6-i)))}get cheering(){return this.was===`cheer`}rest(){this.material.map?.dispose(),this.skin.visible=!1}wake(){this.skin.visible=!0}get resting(){return!this.skin.visible}set outlined(e){this.line.visible=e}update(e,t){if(e<=0)return;let{pose:n}=t;this.clock+=e,this.since+=e,n!==this.was&&(this.was=n,this.since=0,this.landed=!1);let r={},i=(e,t,n=0,i=0)=>{r[e]=[t,n,i]},a=this.root.rotation.y,o=t.vx??0,s=t.vz??0,c=Math.sin(a),l=Math.cos(a),u=o*l-s*c,d=o*c+s*l,f=Math.hypot(u,d),p=1-Math.exp(-e*9),m=(o-this.lx)/e,h=(s-this.lz)/e;this.lx=o,this.lz=s,this.ax+=(ww(m*l-h*c,-60,60)-this.ax)*p,this.az+=(ww(m*c+h*l,-60,60)-this.az)*p;let g=Math.min(1,f/8.5),_=Cw(.4,1.8,f),v=Math.sin(this.clock*(2+g*2))*.022,y=this.mass,b=.05,x=!0,S=70,C=21/Math.sqrt(y),w=.72,T=[.25,.04,0],E=[-.25,-.04,0],D=[0,0],O=Sw[n];if(O){Object.assign(r,O.turns),b=O.drop;let e=O.feet;T=[e[0],e[1],0],E=[e[2],e[3],0],r.chest=[(r.chest?.[0]??0)+v,r.chest?.[1]??0,r.chest?.[2]]}else if(n===`cheer`){let n=t.act??`fist`,r=y7(n,this.since,i);b=r.drop,C=r.stiff/Math.sqrt(y),S=24,T=r.feet.slice(0,3),E=r.feet.slice(3),v7[n].at.some(t=>this.since>=t&&this.since-e<t)&&(this.yv-=v7[n].floor?1.2*y:.35,this.onStrike?.(v7[n].floor))}else if(n===`hung`)b=0,x=!1,C=6.5/Math.sqrt(y),w=.22,i(`hips`,.1),i(`spine`,.22),i(`chest`,.3),i(`neck`,.45),i(`head`,.5,.12,.2),i(`armL`,-.3,.2),i(`armR`,-.22,-.16),i(`foreL`,-.3),i(`foreR`,-.2),i(`legL`,-.3,.07),i(`legR`,-.12,-.08),i(`shinL`,.45),i(`shinR`,.25),i(`footL`,.55),i(`footR`,.6);else if(n===`air`){let e=Cw(16,4,t.left??0),n=Math.sin(this.clock*15)*.07;x=!1,b=.1*e,C=17,w=.66,i(`hips`,1.2*(1-e)+.15*e),i(`spine`,-.08*(1-e)+.2*e),i(`chest`,-.12*(1-e)+.15*e),i(`neck`,-.4*(1-e)),i(`head`,-.55*(1-e)-.1),i(`armL`,-1,.1),i(`armR`,-1,-.1),i(`foreL`,-1.25,-.5),i(`foreR`,-1.25,.5),i(`legL`,.12+n-+e,.12),i(`legR`,.28-n-.7*e,-.12),i(`shinL`,.35+.5*e),i(`shinR`,.6+.3*e),i(`footL`,.7*(1-e)),i(`footR`,.7*(1-e))}else if(n===`slide`)x=!1,b=.86,C=26,w=.8,i(`hips`,-.62,.22,.3),i(`spine`,.1,0,-.08),i(`chest`,.18,0,-.1),i(`neck`,.2),i(`head`,.24,0,-.1),i(`legL`,-.98,.1),i(`shinL`,.12),i(`footL`,-.35),i(`legR`,-.9,-.42),i(`shinR`,1.75),i(`footR`,.5),i(`armL`,-.85,.75),i(`foreL`,-.5),i(`armR`,.95,-.6),i(`foreR`,-.35),i(`handR`,-.6);else if(n===`down`)[b,x,C,w]=this.fallen(t.left??60,i,T,E);else if(n===`dive`)[b,x,C,w]=this.diving(t,i,T,E);else if(n===`tackle`)b=.27,S=C=34,T=[.2,.52,.05],E=[-.17,-.66,.16],D=[0,.9],i(`hips`,.52,0,-.25),i(`spine`,.22,0,-.18),i(`chest`,.2,-.12,-.32),i(`neck`,-.35),i(`head`,-.4,0,.55),i(`clavL`,0,0,-.3),i(`armL`,-.95,.2),i(`foreL`,-2,-.3),i(`armR`,.85,-.35),i(`foreR`,-1.1),i(`handR`,-.3);else{let a=(2+f*.33+(y-1)*.3)/this.scale,o=.62-.33*g,s=Math.min(1.08,o*a);this.phase=(this.phase+f/this.scale*e/a)%1;let c=f>.1?u/f:0,l=f>.1?d/f:1,p=(e,t)=>{let n=.1+.2*g,r,i=0,a=0;if(e<o){let t=e/o;r=s*(.5-t),a=.75*Cw(.62,1,t)*g,i=a*.13}else{let t=(e-o)/(1-o),c=t*t*(3-2*t);r=s*(c-.5),i=Math.sin(t*Math.PI)**.8*n+.1*g*(1-t)*Cw(0,.2,t),a=.75*g*(1-Cw(0,.6,t))-.3*g*Cw(.55,.95,t)}return[t*(.25-.12*g)+c*r,l*r,i,a]},m=this.phase,h=p(m,1),x=p((m+.5)%1,-1),C=(e,t)=>[e[0]+(t[0]-e[0])*_,e[1]+(t[1]-e[1])*_,t[2]*_];T=C(T,h),E=C(E,x),D=[h[3]*_,x[3]*_];let w=m<o?0:(m+.5)%1<o?1:-1;w!==this.foot&&(w>=0&&_>.6&&(this.yv-=(.5+.75*(y-.6))*g,this.onStep?.(f)),this.foot=w);let O=n===`windup`?.17:n===`recover`?.13:0,k=Math.cos(m*Math.PI*2)*g*_,A=Math.cos((m-o/2)*Math.PI*4)*.035*g*_,ee=+(n===`run`&&t.gaze!==void 0);b=.07+.05*g+(1-g)*.05+O+A+ee*(.1+.14*(t.set??0));let j=ww(this.az*.011,-.36,.38)+.13*g*Math.sign(d||1)+O*1.5,M=ww(-this.ax*.0105,-.34,.34);i(`hips`,j*.55,M*.6+.05*Math.sin(m*Math.PI*2)*g,-.24*k),i(`spine`,j*.3+.06,M*.25,.2*k),i(`chest`,j*.25+v+.05,M*.15,.36*k),i(`neck`,-j*.35,-M*.4,-.14*k),i(`head`,-j*.45-.05,-M*.4,-.16*k+ww(t.gaze??0,-.9,.9));let N=(t.tired??0)*(1-ee),P=N*Math.max(0,Math.cos((m-o/2)*Math.PI*2))*_;if(N>0){b+=N*.05+P*.13;for(let[e,t,n]of[[`hips`,.08,-.2*P],[`spine`,.16,-.12*P],[`chest`,.18,.1*P],[`head`,.2+.18*P,0]]){let i=r[e];r[e]=[i[0]+t*N,i[1]+n,i[2]]}}if(t.carrying&&t.hug)i(`armL`,-.72,.02),i(`armR`,-.86,-.02),i(`foreL`,-1.5,-.72),i(`foreR`,-1.38,.72),i(`handL`,-.5,-.3),i(`handR`,-.5,.3),i(`clavL`,0,0,-.28),i(`clavR`,0,0,.28);else if(t.carrying&&t.tuck){let e=t.tuck>0?1:-1,n=t.above??0,r=e>0?`L`:`R`,a=e>0?`R`:`L`;i(`arm${r}`,.3-.4*n+.08*k*e,(.5-.05*n)*e),i(`fore${r}`,-1.5+.2*n,-.15*e),i(`hand${r}`,-.35,-.35*e),i(`clav${r}`,0,0,.1*e),t.fend===void 0?(i(`arm${a}`,.12-.95*k*e,-(.16+(1-g)*.14)*e),i(`fore${a}`,-.45-.95*g-.25*k*e,.12*e),i(`hand${a}`,-.15)):(i(`arm${a}`,-1.35-.1*k*e,-(.12+t.fend)*e),i(`fore${a}`,-.35,.1*e),i(`hand${a}`,-.95),i(`clav${a}`,0,0,.3*e))}else if(t.carrying)i(`armL`,-.62+.1*k,.12),i(`armR`,-.62-.1*k,-.12),i(`foreL`,-1.05,-.42),i(`foreR`,-1.05,.42),i(`handL`,-.2,-.3),i(`handR`,-.2,.3),i(`clavL`,0,0,-.15),i(`clavR`,0,0,.15);else if(ee){let e=.62+.24*(t.set??0);i(`armL`,-.62,e),i(`armR`,-.62,-e),i(`foreL`,-.85,.1),i(`foreR`,-.85,-.1),i(`handL`,-.5,.2),i(`handR`,-.5,-.2)}else{let e=.16+(1-g)*.14+(y-.85)*.12,t=n===`windup`?.75:0;i(`armL`,.12+.95*k+t,e),i(`armR`,.12-.95*k*(1-N*.8)+t-.35*N,-e*(1-N*.5)),i(`foreL`,-.45-.95*g+.25*k,-.12),i(`foreR`,-.45-.95*g*(1-N)-.25*k*(1-N)-1.15*N,.12+.75*N),i(`handL`,-.15+.2*k),i(`handR`,-.15-.2*k),i(`clavL`,0,0,.16*k),i(`clavR`,0,0,.16*k)}this.since<.25&&(S=22)}let k=Math.max(1,Math.ceil(e*120)),A=e/k,ee=lC-b,j=(15/Math.sqrt(y))**2;for(let e=0;e<k;e++)this.yv+=((ee-this.y)*j-this.yv*2*.62*Math.sqrt(j))*A,this.y+=this.yv*A;for(let e of sC){if(/^(leg|shin|foot)/.test(e)&&x)continue;let t=r[e]??[0,0,0],n=this.spring[e],i=[t[0],t[2]??0,t[1]],a=e.startsWith(`hand`)||e===`head`?C*.85:C;for(let e=0;e<3;e++)for(let t=0;t<k;t++)n[e+3]+=((i[e]-n[e])*a*a-n[e+3]*2*w*a)*A,n[e]+=n[e+3]*A;this.bones[e].rotation.set(n[0],n[1],n[2])}let M=this.bones.hips;if(M.position.y=Math.max(.17,this.y),this.planted+=(+!!x-this.planted)*(1-Math.exp(-e*13)),x){let t=1-Math.exp(-e*S),n=this.feet,r=[...T,D[0],...E,D[1]];for(let e=0;e<8;e+=4)n[e]+=(r[e]-n[e])*t,n[e+2]+=(r[e+1]-n[e+2])*t,n[e+1]+=(fC+r[e+2]-n[e+1])*t,n[e+3]+=(r[e+3]-n[e+3])*t;M.updateMatrix(),this.leg(`L`,pC,0),this.leg(`R`,-pC,4)}}target=new H;inverse=new fr;leg(e,t,n){let r=this.target.set(this.feet[n],this.feet[n+1],this.feet[n+2]).applyMatrix4(this.inverse.copy(this.bones.hips.matrix).invert());r.x-=t,r.y+=lC-.95;let i=ww(r.length(),.25,uC+dC-.004),a=Math.hypot(r.x,r.y),o=Math.atan2(r.x,-r.y),s=-Math.atan2(r.z,a),c=Math.PI-Math.acos(ww((uC**2+dC**2-i*i)/(2*uC*dC),-1,1)),l=Math.acos(ww((uC**2+i*i-dC**2)/(2*uC*i),-1,1)),u=this.bones[`leg${e}`],d=this.bones[`shin${e}`],f=this.bones[`foot${e}`],p=this.planted,m=this.bones.hips.rotation.x,h=this.bones.hips.rotation.z,g=(e,t,n)=>{e.rotation.x+=(t-e.rotation.x)*p,e.rotation.z+=(n-e.rotation.z)*p,e.rotation.y*=1-p};g(u,s-l,o),g(d,c,0),g(f,-(m+s-l+c)+this.feet[n+3],-(h+o)*.8);for(let t of[`leg${e}`,`shin${e}`,`foot${e}`]){let e=this.bones[t].rotation,n=this.spring[t];n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=n[4]=n[5]=0}}land(){this.landed||(this.landed=!0,this.yv=-1.4*this.mass,this.onLand?.())}fallen(e,t,n,r){let i=this.since,a=.2+.05/this.mass,o=Math.sin(this.clock*3+this.mass*9)>0?1:-1;if(e<26){let i=Cw(.25,1,1-e/26);return n[0]=.24,n[1]=.22,r[0]=-.24,r[1]=-.3*(1-i)-.05,t(`hips`,.55*(1-i)+.1),t(`spine`,.35*(1-i)),t(`chest`,.25*(1-i)),t(`head`,.3*(1-i)-.1),t(`armL`,-.75*(1-i),.25),t(`foreL`,-.8),t(`armR`,-.5*(1-i),-.3),t(`foreR`,-.25-.4*i),[.5*(1-i)+.09,!0,12/Math.sqrt(this.mass),.95]}if(i<a){let e=i/a;return t(`hips`,-.5-.95*e,.12*o),t(`spine`,.4*(1-e)),t(`chest`,.35*(1-e)),t(`neck`,.3),t(`head`,.45),t(`armL`,-1.5,.55),t(`armR`,-1.35,-.6),t(`foreL`,-.4),t(`foreR`,-.5),t(`legL`,-1,.12),t(`legR`,-.7,-.14),t(`shinL`,.55),t(`shinR`,.8),[-.1*Math.sin(e*Math.PI)+.62*e*e,!1,26,.7]}this.land();let s=Math.exp(-(i-a)*7);return t(`hips`,-1.48,.1*o),t(`spine`,-.05+.2*s),t(`chest`,-.1+.25*s),t(`neck`,.12),t(`head`,.12+.5*s,0,.35*o*(1-s)),t(`armL`,-.35-.8*s,1.05),t(`armR`,-.2-.9*s,-1.15),t(`foreL`,-.45),t(`foreR`,-.55),t(`legL`,-.35-.5*s,.22),t(`legR`,-.05-.55*s,-.26),t(`shinL`,.65),t(`shinR`,.2+.3*s),t(`footL`,.35),t(`footR`,.4),[lC-.21-.1*Math.abs(Math.sin((i-a)*13))*s,!1,19,.6]}diving(e,t,n,r){let i=e.left??0,a=e.side??1,o=e.carrying,s=ww((e.reach??1)/2.3,0,1);if(i<20){let e=Cw(.2,1,1-i/20);return n[0]=.26,n[1]=.12,r[0]=-.26,r[1]=-.12,t(`hips`,.4*(1-e)+.1),t(`spine`,.25*(1-e)),t(`armL`,-.7,.3),t(`armR`,-.7,-.3),t(`foreL`,-1,o?-.4:0),t(`foreR`,-1,o?.4:0),[.42*(1-e)+.12,!0,14,.9]}let c=i>36,l=c?1-(i-36)/22:1;c||this.land();let u=-a*(.45+.95*Cw(0,.6,l)),d=o&&!c?1:0;return t(`hips`,.05,u),t(`spine`,0,-a*.12),t(`chest`,-.05,-a*.12,0),t(`neck`,0,a*.25),t(`head`,-.05,a*.3),t(`armL`,d?-.9:-.15,d?.1:a>0?2.5:2.85),t(`armR`,d?-.9:-.15,d?-.1:a>0?-2.85:-2.5),t(`foreL`,d?-1.7:-.12,d?-.5:0),t(`foreR`,d?-1.7:-.12,d?.5:0),t(`legL`,a>0?-.75*l:.1,a>0?.05:.18),t(`legR`,a>0?.1:-.75*l,a>0?-.18:-.05),t(`shinL`,a>0?1.15*l:.2),t(`shinR`,a>0?.2:1.15*l),t(`footL`,.5),t(`footR`,.5),[lC-(c?lC-.12+(.05+.3*s)*Math.sin(l*Math.PI)-.45*l*l*(1-.35*s):.24),!1,27,.75]}},tT=260,nT=class{mesh;p=Array.from({length:tT},()=>({x:0,y:-9,z:0,vx:0,vy:0,vz:0,life:0,size:0,spin:0}));next=0;o=new mi;constructor(e){this.mesh=new gl(new xu(1,1,1),new ec,tT),this.mesh.frustumCulled=!1;let t=new U(0);for(let e=0;e<tT;e++)this.mesh.setColorAt(e,t);e.add(this.mesh)}burst(e,t,n,r,i,a,o=.12,s=0,c=0){let l=new U(a);for(let a=0;a<r;a++){let r=this.p[this.next],a=Math.random()*6.283,u=i*(.3+Math.random()*.7);Object.assign(r,{x:e,y:t,z:n,vx:Math.cos(a)*u+s,vy:2+Math.random()*i*.7,vz:Math.sin(a)*u+c,life:.5+Math.random()*.5,size:o*(.5+Math.random()),spin:Math.random()*9}),this.mesh.setColorAt(this.next,l),this.next=(this.next+1)%tT}this.mesh.instanceColor.needsUpdate=!0}update(e){this.p.forEach((t,n)=>{t.life>0&&(t.life-=e,t.vy-=26*e,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,t.y<.06&&(t.y=.06,t.vy*=-.35,t.vx*=.7,t.vz*=.7)),this.o.position.set(t.x,t.y,t.z),this.o.rotation.set(t.spin+t.x,t.spin,t.z),this.o.scale.setScalar(t.life>0?t.size*Math.min(1,t.life*4):0),this.o.updateMatrix(),this.mesh.setMatrixAt(n,this.o.matrix)}),this.mesh.instanceMatrix.needsUpdate=!0}},rT=`#a9a493`,iT=`#1a1b1c`,aT=`#b98a2c`,oT=`#151617`,sT=e=>(t,n)=>{t.beginPath(),e.forEach(([e,r])=>t.lineTo(e*n,r*n)),t.closePath(),t.fill()},cT={BOILERMEN:{hall:`THE IRON BOILER`,ends:[`NEW SHEFFIELD`,`IRON BOILER`],caps:[`NEW SHEFFIELD BOILERMEN`,`BUILT HERE. BROKEN HERE.`],boards:[[`MIND THE STEAM`,rT,`#1b3138`],[`NEW SHEFFIELD BOILERMEN`,aT,iT],[`BUILT HERE. BROKEN HERE.`,iT,`#96702a`],[`FORGED ON SHIFT`,rT,`#4a1f1b`],[`THE IRON BOILER`,aT,iT]],banners:[[`BOILERMEN`,`#a9a493`,`#164451`],[`STEAM`,oT,`#7d5a20`],[`PRESSURE`,oT,`#7d5a20`],[`BOILERMEN`,`#a9a493`,`#164451`]],wash:`#2b7f92`,wheel:`#1d5b6b`,mark:`#b87a26`,coat:1195852,share:.2,scarf:1196623,cap:1261387,emblem:(e,t)=>{e.beginPath(),e.moveTo(-1.9*t,2.9*t),e.bezierCurveTo(-4.2*t,-.4*t,-.9*t,-1*t,-.6*t,-4.4*t),e.bezierCurveTo(1.6*t,-2.6*t,1.2*t,-1.1*t,1.7*t,-.7*t),e.bezierCurveTo(2*t,-1.2*t,2*t,-1.6*t,2*t,-2*t),e.bezierCurveTo(4*t,.4*t,3*t,2.4*t,1.8*t,2.9*t),e.closePath(),e.fill()}},ANVIL:{hall:`THE ANVIL DOME`,ends:[`KRASNOMETAL`,`ANVIL DOME`],caps:[`KRASNOMETAL ANVIL`,`EVERYTHING BENDS HERE.`],boards:[[`STAND CLEAR OF THE HAMMER`,rT,`#3a1513`],[`KRASNOMETAL ANVIL`,`#b5463a`,iT],[`EVERYTHING BENDS HERE.`,rT,`#6b211c`],[`STRIKE WHILE COLD`,iT,`#8d8a82`],[`THE ANVIL DOME`,`#b5463a`,iT]],banners:[[`ANVIL`,rT,`#5e1b18`],[`HAMMER`,oT,`#8d8a82`],[`WEIGHT`,oT,`#8d8a82`],[`ANVIL`,rT,`#5e1b18`]],wash:`#8c3a30`,wheel:`#6b1f1b`,mark:`#b3ad9c`,coat:6036247,share:.34,scarf:6561819,cap:5511703,emblem:sT([[-4,-2.4],[-1.6,-2.7],[3.2,-2.7],[3.2,-1.1],[1.5,-.7],[1.1,1.1],[2.5,1.9],[2.5,2.9],[-2.5,2.9],[-2.5,1.9],[-1.1,1.1],[-1.4,-.6],[-2.8,-1]])},IRONPORT:{hall:`THE SHIPYARD VAULT`,ends:[`IRONPORT`,`SHIPYARD VAULT`],caps:[`IRONPORT DREADNOUGHTS`,`NOTHING GETS PAST.`],boards:[[`WET DECK`,rT,`#2b2f31`],[`IRONPORT DREADNOUGHTS`,`#cf9226`,iT],[`NOTHING GETS PAST.`,iT,`#a8751d`],[`HOLD THE LINE`,rT,`#3c2c12`],[`THE SHIPYARD VAULT`,`#cf9226`,iT]],banners:[[`IRONPORT`,iT,`#a26d17`],[`FOGHORN`,rT,`#2b2f31`],[`HOLD FAST`,rT,`#2b2f31`],[`IRONPORT`,iT,`#a26d17`]],wash:`#a5731f`,wheel:`#85570f`,mark:`#c4bda9`,coat:5716494,share:.32,scarf:6570765,cap:5256717,emblem:(e,t)=>{e.strokeStyle=e.fillStyle,e.lineWidth=.75*t,e.lineCap=`butt`,e.beginPath(),e.arc(0,-3.3*t,.7*t,0,7),e.stroke(),e.beginPath(),e.moveTo(0,-2.7*t),e.lineTo(0,2.6*t),e.moveTo(-1.6*t,-1.6*t),e.lineTo(1.6*t,-1.6*t),e.stroke(),e.beginPath(),e.arc(0,-.2*t,2.8*t,.12*Math.PI,.88*Math.PI),e.stroke();for(let n of[-1,1])sT([[n*3.6,1.5],[n*1.75,1.05],[n*3,-.55]])(e,t)}},VESPERA:{hall:`THE VAULT`,ends:[`VESPERA`,`THE VAULT`],caps:[`VESPERA NIGHTSHIFT`,`NOBODY CLOCKS OUT.`],boards:[[`LIGHTS OUT`,rT,`#1d1a26`],[`VESPERA NIGHTSHIFT`,`#9b78d6`,iT],[`NOBODY CLOCKS OUT.`,rT,`#432a70`],[`PAID IN BRUISES`,iT,`#8d8a94`],[`THE VAULT`,`#9b78d6`,iT]],banners:[[`VESPERA`,`#b9b2c4`,`#3f2769`],[`MIDNIGHT`,`#9b78d6`,`#17151d`],[`OVERTIME`,`#9b78d6`,`#17151d`],[`VESPERA`,`#b9b2c4`,`#3f2769`]],wash:`#6a4a9c`,wheel:`#452a78`,mark:`#b7adc9`,coat:4138857,share:.34,scarf:4729976,cap:3678816,emblem:(e,t)=>{e.beginPath(),e.arc(0,-.8*t,3*t,Math.PI/3,Math.PI*5/3),e.arc(1.7*t,-.8*t,2.606*t,-1.647,1.647,!0),e.closePath(),e.fill()}},VALKYRION:{hall:`FROSTFORGE DOME`,ends:[`VALKYRION`,`FROSTFORGE DOME`],caps:[`VALKYRION ICEBREAKERS`,`NO ICE HOLDS US.`],boards:[[`NOBODY LIGHTS A FIRE`,rT,`#1c2833`],[`VALKYRION ICEBREAKERS`,`#cfdde6`,iT],[`NO ICE HOLDS US.`,iT,`#9fb0bc`],[`COLD HANDS, FAST FEET`,rT,`#33485a`],[`FROSTFORGE DOME`,`#cfdde6`,iT]],banners:[[`VALKYRION`,iT,`#a7b6c0`],[`FROST`,`#cfdde6`,`#1c2833`],[`BREAK THROUGH`,`#cfdde6`,`#1c2833`],[`VALKYRION`,iT,`#a7b6c0`]],wash:`#7f97a6`,wheel:`#465d6e`,mark:`#d3dde2`,coat:8227733,share:.3,scarf:9544108,cap:7306888,emblem:(e,t)=>{for(let n=0;n<6;n++)e.save(),e.rotate(n*Math.PI/3),sT([[-.32,.55],[.32,.55],[.32,1.7],[1.25,1],[1.25,1.75],[.32,2.5],[.32,3.2],[0,4],[-.32,3.2],[-.32,2.5],[-1.25,1.75],[-1.25,1],[-.32,1.7]])(e,t),e.restore()}},TARRAGONA:{hall:`LA FUNDICIÓN`,ends:[`TARRAGONA`,`LA FUNDICIÓN`],caps:[`TARRAGONA BASTION`,`THE WALL WAITS.`],boards:[[`MOLTEN METAL. KEEP BACK`,rT,`#4a1d0b`],[`TARRAGONA BASTION`,`#a9b84a`,iT],[`THE WALL WAITS.`,iT,`#808f33`],[`POURED, NOT BUILT`,rT,`#2f3714`],[`LA FUNDICIÓN`,`#e0742a`,iT]],banners:[[`TARRAGONA`,`#c9cfa4`,`#434f18`],[`BASTION`,`#e0742a`,`#191a14`],[`HOLD`,`#e0742a`,`#191a14`],[`TARRAGONA`,`#c9cfa4`,`#434f18`]],wash:`#76863a`,wheel:`#4c5a1c`,mark:`#c67a35`,coat:4411160,share:.32,scarf:5200928,cap:3884565,emblem:sT([[-3,-3.4],[-1.7,-3.4],[-1.7,-2.3],[-.65,-2.3],[-.65,-3.4],[.65,-3.4],[.65,-2.3],[1.7,-2.3],[1.7,-3.4],[3,-3.4],[3,-1.1],[2.3,-.5],[2.7,3],[1,3],[1,1.2],[.6,.5],[0,.25],[-.6,.5],[-1,1.2],[-1,3],[-2.7,3],[-2.3,-.5],[-3,-1.1]])}},lT=class e{static W=64;static H=36;map=new Float32Array(e.W*e.H);bytes=new Uint8Array(e.W*e.H);stale=0;texture=new il(this.bytes,e.W,e.H,O);constructor(){this.texture.magFilter=this.texture.minFilter=s,this.texture.unpackAlignment=1}hit(t,n,r,i){let a=_6.halfX*2/e.W,o=_6.halfY*2/e.H,s=Math.max(0,Math.floor((t-i+_6.halfX)/a)),c=Math.min(e.W-1,Math.floor((t+i+_6.halfX)/a)),l=Math.max(0,Math.floor((_6.halfY-n-i)/o)),u=Math.min(e.H-1,Math.floor((_6.halfY-n+i)/o));for(let d=l;d<=u;d++)for(let l=s;l<=c;l++){let s=Math.hypot((l+.5)*a-_6.halfX-t,_6.halfY-(d+.5)*o-n)/i;if(s<1){let t=d*e.W+l;this.map[t]=Math.min(1,this.map[t]+r*(1-s*s))}}}tread(e){for(let e=0;e<this.map.length;e++)this.map[e]=Math.min(1,this.map[e]+uT);for(let t of e)t.out||this.hit(t.x,t.y,dT*Math.min(1,Math.hypot(t.vx,t.vy)/8),1.6);++this.stale>=15&&this.show()}reset(e=0){this.map.fill(e),this.show()}show(){this.stale=0;for(let e=0;e<this.map.length;e++)this.bytes[e]=Math.round(this.map[e]*255);this.texture.needsUpdate=!0}},uT=.32/10800,dT=.0015;function fT(e,t,n){e.onBeforeCompile=e=>{e.uniforms.wornMap=n,e.uniforms.wearMap={value:t.texture},e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      uniform sampler2D wornMap, wearMap; float worn = 0.0;
      float wHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float wCloud(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(wHash(i), wHash(i + vec2(1, 0)), f.x), mix(wHash(i + vec2(0, 1)), wHash(i + vec2(1, 1)), f.x), f.y); }`).replace(`#include <map_fragment>`,`#include <map_fragment>
      { vec2 at = vMapUv * vec2(60.0, 34.0); float grain = 0.55 * wCloud(at * 0.55) + 0.3 * wCloud(at * 1.9) + 0.15 * wCloud(at * 7.0);
        worn = smoothstep(grain - 0.02, grain + 0.16, texture2D(wearMap, vMapUv).r * 1.12 - 0.08);
        diffuseColor.rgb = mix(diffuseColor.rgb, texture2D(wornMap, vMapUv).rgb, worn); }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
      roughnessFactor -= 0.14 * worn;`)}}var pT={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},mT=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},hT=new ng(-1,1,1,-1,0,1),gT=new class extends So{constructor(){super(),this.setAttribute(`position`,new so([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new so([0,2,0,0,2,0],2))}},_T=class{constructor(e){this._mesh=new W(gT,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,hT)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},vT=class extends mT{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof im?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=tm.clone(e.uniforms),this.material=new im({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new _T(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},yT=class extends mT{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},bT=class extends mT{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},xT=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new V);this._width=n.width,this._height=n.height,t=new lr(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new vT(pT),this.copyPass.material.blending=0,this.timer=new lg}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}yT!==void 0&&(r instanceof yT?n=!0:r instanceof bT&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new V);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},ST={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},CT=class extends mT{constructor(){super(),this.isOutputPass=!0,this.uniforms=tm.clone(ST.uniforms),this.material=new am({name:ST.name,uniforms:this.uniforms,vertexShader:ST.vertexShader,fragmentShader:ST.fragmentShader}),this._fsQuad=new _T(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Cn.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},wT=class extends mT{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new U}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},TT=class extends wi{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new xu;e.deleteAttribute(`uv`);let t=new om({side:1}),n=new om,r=new tg(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new W(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new gl(e,n,6),o=new mi;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new W(e,ET(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new W(e,ET(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new W(e,ET(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new W(e,ET(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new W(e,ET(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new W(e,ET(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ET(e){return new cm({color:0,emissive:0xffffff,emissiveIntensity:e})}var eE={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new U(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},tE=class e extends mT{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new V(256,256):new V(e.x,e.y),this.clearColor=new U(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new lr(i,a,{type:_,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new lr(i,a,{type:_,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new lr(i,a,{type:_,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=eE;this.highPassUniforms=tm.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new im({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new V(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=tm.clone(pT.uniforms),this.blendMaterial=new im({uniforms:this.copyUniforms,vertexShader:pT.vertexShader,fragmentShader:pT.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new U,this._oldClearAlpha=1,this._basic=new ec,this._fsQuad=new _T(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new V(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new im({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new V(.5,.5)},direction:{value:new V(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new im({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};tE.BlurDirectionX=new V(1,0),tE.BlurDirectionY=new V(0,1);var nE=[7229504,4861988,8151116,3547930],rE=[1844523,2498332,1515044,3155488,1712935,3681571,2170918];function iE(e,t,n){let r=nE[e%4],i=e%2==1,a=[],o=(e,t,n,r,i,o=0,s)=>a.push(aC(e,{at:[t,n,r],color:i,glow:o,rot:s}));o(q(.34,.52,.24,2.8,.14,8),0,.95,0,0xffffff,1),o(q(.17,.2,.18,2.4,0,7),0,1.68,0,r),o(q(.2,.06,.2,3,0,7),0,1.47,0,e%3?t:5723212),e===0&&o(q(.19,.1,.2,2.6,0,7),0,1.82,-.01,1842207),e===1&&(o(q(.2,.09,.2,3,0,7),0,1.83,0,6047522),o(q(.2,.02,.26,3,0,7),0,1.77,.05,6047522)),e===2&&o(q(.185,.12,.19,2.4,0,7),0,1.81,-.02,n),e===3&&o(q(.19,.16,.18,2.2,0,7),0,1.76,-.05,2759186);for(let e of[1,-1])i?(o(q(.1,.34,.1,2.4,0,6),.42*e,1.68,.04,0xffffff,1,[0,0,-.22*e]),o(q(.09,.1,.09,2.2,0,6),.5*e,2.05,.05,r)):(o(q(.1,.34,.1,2.4,0,6),.38*e,1.05,.12,0xffffff,1,[-.5,0,.1*e]),o(q(.09,.09,.09,2.2,0,6),.28*e,.82,.36,r));return oC(a)}var aE=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5;return n-Math.floor(n)},oE=class{time={value:0};roar={value:0};want=0;blocks=[];flashes;power;constructor(e,t){let n=new mi,r=t.filter((e,t)=>aE(t,1)>.09);for(let t=0;t<4;t++){let i=r.map((e,t)=>({s:e,i:t})).filter(({i:e})=>Math.floor(aE(e,2)*4)===t),a=iE(t,0,0),o=new Float32Array(i.length),s=new gl(a,eC({rim:0xff9a2e,rimPower:.12,crowd:[this.time,this.roar]}),i.length);i.forEach(({s:e,i:t},r)=>{n.position.set(e.x+(aE(t,3)-.5)*.4,e.y,e.z+(aE(t,4)-.5)*.3),n.rotation.y=e.face+(aE(t,5)-.5)*.5,n.scale.setScalar(1.12+aE(t,6)*.22),n.updateMatrix(),s.setMatrixAt(r,n.matrix),o[r]=aE(t,7)}),a.setAttribute(`seat`,new cl(o,1)),s.frustumCulled=!1,e.add(s),this.blocks.push({mesh:s,kind:t,seats:i.map(({s:e,i:t})=>({i:t,x:e.x}))})}this.wear(cT.BOILERMEN);let i=r.filter((e,t)=>aE(t,10)<.14),a=new Float32Array(i.length*3);this.power=new Float32Array(i.length*3),i.forEach((e,t)=>a.set([e.x,e.y+2.5,e.z+.2],t*3));let o=new So;o.setAttribute(`position`,new io(a,3)),o.setAttribute(`color`,new io(this.power,3));let s=document.createElement(`canvas`);s.width=s.height=32;let c=s.getContext(`2d`),l=c.createRadialGradient(16,16,0,16,16,16);l.addColorStop(0,`#fff`),l.addColorStop(.25,`rgba(255,255,255,.5)`),l.addColorStop(1,`rgba(255,255,255,0)`),c.fillStyle=l,c.fillRect(0,0,32,32),this.flashes=new mu(o,new lu({size:1.5,map:new _u(s),vertexColors:!0,transparent:!0,depthWrite:!1,blending:2})),this.flashes.frustumCulled=!1,e.add(this.flashes)}wear(e,t){let n=new U;for(let{mesh:r,kind:i,seats:a}of this.blocks){let o=iE(i,t?5723212:e.scarf,t?2762532:e.cap),s=r.geometry.attributes.color;s.array.set(o.attributes.color.array),s.needsUpdate=!0,o.dispose(),a.forEach(({i,x:a},o)=>{let s=t&&a>0?t:e;r.setColorAt(o,n.setHex(aE(i,8)<(t?.5:s.share)?s.coat:rE[Math.floor(aE(i,9)*rE.length)]))}),r.instanceColor.needsUpdate=!0}}excite(e){this.want=Math.max(this.want,e)}get mood(){return this.want}update(e){this.want=Math.max(0,this.want-e*.42),this.roar.value+=(Math.min(1,this.want)-this.roar.value)*(1-Math.exp(-e*5)),this.time.value+=e;let t=e*(.12+this.roar.value*2.6);for(let n=0;n<this.power.length;n+=3){let r=Math.random()<t?1:this.power[n]*Math.exp(-e*9);this.power[n]=r,this.power[n+1]=r,this.power[n+2]=r}this.flashes.geometry.attributes.color.needsUpdate=!0}};function sE(e,t=.3){let n=new sm({color:e.color,map:e.map,gradientMap:TS});return n.onBeforeCompile=e=>{e.uniforms.shine={value:t},e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float shine;`),e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        float hit = dot(normal, normalize(vec3(-0.38, 0.6, 0.7)));
        totalEmissiveRadiance += diffuseColor.rgb * shine * (smoothstep(0.86, 0.875, hit) + 0.5 * smoothstep(0.7, 0.715, hit) * smoothstep(0.8, 0.785, hit) + 0.12);`)},n.customProgramCacheKey=()=>`enamel`,n}var cE=e=>{let t=e.index?e.toNonIndexed():e,n=new So;return n.setAttribute(`position`,t.attributes.position.clone()),n.setAttribute(`normal`,t.attributes.normal.clone()),n};function lE(e){let t=e.attributes.position,n=e.attributes.normal,r=new Map,i=new H,a=new Float32Array(t.count*3),o=e=>[t.getX(e),t.getY(e),t.getZ(e)].map(e=>Math.round(e*1e4)).join();for(let e=0;e<t.count;e++){i.fromBufferAttribute(n,e);let t=r.get(o(e));t?t.every(e=>e.dot(i)<.99)&&t.push(i.clone()):r.set(o(e),[i.clone()])}for(let e=0;e<t.count;e++){i.set(0,0,0);for(let t of r.get(o(e)))i.add(t);i.clampLength(0,1.75).toArray(a,e*3)}return e.setAttribute(`hull`,new io(a,3)),e}var uE=new Cl({color:329224});function dE(e,t,n=24){let r=e.map(e=>lE(cE(e))),i=e.map(e=>new rd(e,n)),a=new hi;a.add(new W(yS(r),tC(t)),new cu(yS(i),uE));for(let e of[...r,...i])e.dispose();return a}var fE=(e,t,n)=>dE(e.map(e=>(e.updateMatrix(),e.geometry.clone().applyMatrix4(e.matrix))),t,n),J={amber:0xffae00,cyan:58879,red:0xff2a2a},pE={boilermen:{main:1202290,dark:1316893,trim:0xb9b3a4,rim:3139327,steel:6250852},boilermenKeeper:{main:1202290,dark:1316893,trim:0xb9b3a4,rim:3139327,steel:6250852},anvil:{main:8132374,dark:1445648,trim:0xb3a996,rim:0xff5a32,steel:5592410},anvilKeeper:{main:8132374,dark:1445648,trim:0xb3a996,rim:0xff5a32,steel:5592410}},mE={IRONPORT:{main:9067028,dark:1512205,trim:0xb3a996,rim:0xffb648,steel:5920850},VESPERA:{main:4860544,dark:1249050,trim:0xb0a8b4,rim:0xb48cff,steel:5592156},VALKYRION:{main:0xdfe6ea,dark:1120288,trim:3754330,rim:0xe4f6ff,steel:6975605},TARRAGONA:{main:5925660,dark:1184781,trim:0xb3a996,rim:0xb9ef3a,steel:5724239}};function hE(e,n){let r=document.createElement(`canvas`);r.width=r.height=512;let i=r.getContext(`2d`),a=e,o=()=>(a=a*16807%0x7fffffff)/0x7fffffff;i.fillStyle=`#6a6f76`,i.fillRect(0,0,512,512);for(let e=0;e<5200;e++){let e=70+o()*70;i.fillStyle=`rgba(${e},${e+3},${e+8},${o()*.32})`;let t=1+o()*3;i.fillRect(o()*512,o()*512,t,t)}for(let e=0;e<26;e++){let e=o()*512,t=o()*512,n=30+o()*90,r=i.createRadialGradient(e,t,0,e,t,n);r.addColorStop(0,`rgba(25,28,34,${.08+o()*.16})`),r.addColorStop(1,`rgba(25,28,34,0)`),i.fillStyle=r,i.fillRect(e-n,t-n,n*2,n*2)}if(n){i.strokeStyle=`rgba(18,20,24,.85)`,i.lineWidth=3,i.strokeRect(0,0,512,512),i.fillStyle=`rgba(18,20,24,.8)`;for(let e of[60,452])for(let t of[60,452])i.beginPath(),i.arc(e,t,6,0,7),i.fill()}let s=new _u(r);return s.wrapS=s.wrapT=t,s.colorSpace=dt,s.anisotropy=4,s}function gE(e){let t=e;return()=>(t=t*16807%0x7fffffff)/0x7fffffff}function _E(e,n,r,i){let a=document.createElement(`canvas`);a.width=e,a.height=n,r(a.getContext(`2d`));let o=new _u(a);return o.colorSpace=dt,o.anisotropy=8,i&&(o.wrapS=o.wrapT=t,o.repeat.set(...i)),o}var vE=`Impact, Haettenschweiler, "Arial Black", sans-serif`;function yE(e,t,n,r,i){e.beginPath();for(let a=0;a<i*4;a++){let o=(a-.5)/(i*4)*Math.PI*2,s=a%4<2?r:r*.86;e.lineTo(t+Math.cos(o)*s,n+Math.sin(o)*s)}e.closePath(),e.fill()}var bE=`#aaa99c`,xE=`#a8822a`;function SE(e,t,n){let r=n.wash,i=matchMedia(`(pointer: coarse)`).matches?24:34,a=(e,n)=>Math.round(t?e:e*n),o=_6.halfX*2*i,s=_6.halfY*2*i,c=gE(77),l=s/7;return _E(o,s,u=>{u.fillStyle=`#4c4d4c`,u.fillRect(0,0,o,s);for(let e=0;e<o;e+=5*i)for(let t=0;t<s-2;t+=l){let n=68+c()*20,r=c()<.2;if(u.fillStyle=`rgb(${n+1},${n+1},${n})`,u.fillRect(e,t,5*i,l),r){u.lineWidth=2.5;for(let n=8;n<5*i;n+=15)for(let r=8;r<l;r+=15){let i=(n+r)/15&1;u.strokeStyle=`rgba(150,152,150,.34)`,u.beginPath(),u.moveTo(e+n-4,t+r-(i?4:-4)),u.lineTo(e+n+4,t+r+(i?4:-4)),u.stroke()}}}let d=(e,t,n)=>{u.strokeStyle=e,u.lineWidth=t*i,u.beginPath(),n(),u.stroke()};u.save(),u.translate(o/2,s/2),e&&u.rotate(Math.PI/2),u.globalAlpha=t?.5:.85,u.fillStyle=n.wheel,yE(u,0,0,7.6*i,18),u.globalAlpha=1,u.fillStyle=`#454645`,u.beginPath(),u.arc(0,0,5.7*i,0,7),u.fill(),u.globalAlpha=t?.55:.9,u.fillStyle=n.mark,n.emblem(u,i),u.globalAlpha=.8,u.fillStyle=bE,u.font=`${1.5*i}px ${vE}`,u.textAlign=`center`,u.textBaseline=`middle`,u.fillText(`2075`,0,4.1*i),u.restore(),u.globalAlpha=t?.85:1,d(bE,.16,()=>u.arc(o/2,s/2,5.7*i,0,7)),d(xE,.18,()=>u.arc(o/2,s/2,8.1*i,0,7)),d(bE,.18,()=>{u.moveTo(o/2,0),u.lineTo(o/2,s/2-8.1*i),u.moveTo(o/2,s/2+8.1*i),u.lineTo(o/2,s)});for(let t of[-1,1]){let a=e=>t<0?e*i:o-e*i,c=a(0);u.save(),u.translate(o/2+t*18.2*i,s/2),u.rotate((e?-1:t)*-Math.PI/2),u.fillStyle=`rgba(200,198,186,.12)`,u.font=`${5.6*i}px ${vE}`,u.textAlign=`center`,u.textBaseline=`middle`,u.fillText(n.ends[t<0?0:1],0,0,s*.94),u.restore(),d(r,.3,()=>{u.moveTo(a(0),s/2-8.6*i),u.lineTo(a(9.4),s/2-8.6*i),u.lineTo(a(9.4),s/2+8.6*i),u.lineTo(a(0),s/2+8.6*i)}),d(bE,.2,()=>{u.moveTo(a(0),s/2-7.6*i),u.lineTo(a(8.2),s/2-5.6*i),u.lineTo(a(8.2),s/2+5.6*i),u.lineTo(a(0),s/2+7.6*i)}),d(bE,.16,()=>u.arc(a(8.2),s/2,2.7*i,t<0?-Math.PI/2:Math.PI/2,t<0?Math.PI/2:Math.PI*1.5));for(let e of[-1,1]){let t=t=>e<0?t*i:s-t*i;d(xE,.24,()=>{u.moveTo(a(.9),t(8)),u.lineTo(a(.9),t(3.2)),u.lineTo(a(3.2),t(.9)),u.lineTo(a(15),t(.9))})}u.save(),u.beginPath(),u.rect(t<0?0:o-.7*i,0,.7*i,s),u.clip();for(let e=-4*i;e<s+4*i;e+=1.5*i)u.fillStyle=xE,u.beginPath(),u.moveTo(c-2*i,e+1.4*i),u.lineTo(c+2*i,e-1.4*i),u.lineTo(c+2*i,e-.6*i),u.lineTo(c-2*i,e+2.2*i),u.fill();u.restore()}for(let e=0;e<a(46,0);e++){u.globalAlpha=.1+c()*.22,u.strokeStyle=r,u.lineWidth=5+c()*16;let e=c()*o,t=c()*s,n=c()<.5,i=30+c()*120;u.beginPath(),u.moveTo(e,t),u.lineTo(e+(n?c()*12:i),t+(n?i:c()*12)),u.stroke()}u.globalAlpha=1;for(let e=0;e<a(9e3,.06);e++){let e=66+c()*20;u.fillStyle=`rgba(${e},${e},${e-2},${.4+c()*.5})`;let t=1+c()*6;u.fillRect(c()*o,c()*s,t*(.5+c()*2),t*.6)}for(let[e,t]of[[0,`rgba(8,9,11,.75)`],[2.5,`rgba(170,172,168,.16)`]]){u.strokeStyle=t,u.lineWidth=e?1.5:3.5;for(let t=0;t<=o;t+=5*i)u.beginPath(),u.moveTo(t+e,0),u.lineTo(t+e,s),u.stroke();for(let t=0;t<=s+1;t+=l)u.beginPath(),u.moveTo(0,t+e),u.lineTo(o,t+e),u.stroke()}for(let e=0;e<=o;e+=5*i)for(let t=0;t<=s;t+=l/6)for(let n of[-8,9])u.fillStyle=`rgba(10,11,13,.6)`,u.beginPath(),u.arc(e+n,t,2.6,0,7),u.fill(),u.fillStyle=`rgba(190,192,188,.3)`,u.fillRect(e+n-1.5,t-2,1.6,1.6);let f=(e,t,n,r,i)=>{let a=u.createRadialGradient(e,t,0,e,t,n);a.addColorStop(0,`rgba(${r},${i})`),a.addColorStop(.65,`rgba(${r},${i*.6})`),a.addColorStop(1,`rgba(${r},0)`),u.fillStyle=a,u.fillRect(e-n,t-n,n*2,n*2)};for(let e=0;e<a(60,.05);e++){let e=c()*o,t=c()*s;for(let n=0;n<4;n++)f(e+(c()-.5)*70,t+(c()-.5)*50,12+c()*46,`14,14,15`,.14+c()*.2)}for(let e=0;e<a(70,.15);e++)f(Math.round(c()*o/(5*i))*5*i,c()*s,12+c()*34,`104,58,30`,.1+c()*.18);for(let e=0;e<a(9e3,.3);e++){u.fillStyle=c()>.45?`rgba(14,15,17,${c()*.3})`:`rgba(190,190,184,${c()*.12})`;let e=1+c()*4;u.fillRect(c()*o,c()*s,e,e*(.4+c()))}for(let e=0;e<a(120,.04);e++){u.strokeStyle=`rgba(12,13,15,${.1+c()*.26})`,u.lineWidth=1+c()*6;let e=c()*o,t=c()*s,n=c()*7,r=30+c()*190;u.beginPath(),u.moveTo(e,t),u.quadraticCurveTo(e+Math.cos(n)*r*.5+20,t+Math.sin(n)*r*.5,e+Math.cos(n)*r,t+Math.sin(n)*r),u.stroke()}for(let e=0;e<a(26,0);e++){let e=c()*o,t=c()*s;for(let n=0;n<3+c()*4;n++){let n=e,r=t,i=c()*7,a=4+Math.floor(c()*7);for(let e=0;e<a;e++)u.strokeStyle=`rgba(8,9,10,.8)`,u.lineWidth=3*(1-e/a)+.6,u.beginPath(),u.moveTo(n,r),i+=(c()-.5)*1.3,n+=Math.cos(i)*15,r+=Math.sin(i)*15,u.lineTo(n,r),u.stroke()}}if(u.globalCompositeOperation=`multiply`,u.fillStyle=e?`#aeb2b6`:`#989b9e`,u.fillRect(0,0,o,s),e)for(let[e,t]of[[0,.2],[1,.8]]){let n=u.createLinearGradient(0,s*e,0,s*t);n.addColorStop(0,`#62666c`),n.addColorStop(1,`#ffffff`),u.fillStyle=n,u.fillRect(0,0,o,s)}u.globalCompositeOperation=`color-dodge`;for(let t of[.1,.37,.63,.9])for(let n of[.24,.76]){let r=u.createRadialGradient(o*t,s*n,0,o*t,s*n,11*i);r.addColorStop(0,e?`rgba(120,124,118,.62)`:`rgba(124,128,122,.6)`),r.addColorStop(1,`rgba(0,0,0,0)`),u.fillStyle=r,u.fillRect(0,0,o,s)}})}var CE=()=>_E(1024,256,e=>{let t=gE(23);for(let n=0;n<1024;n+=256){let r=92+t()*22;e.fillStyle=`rgb(${r-4},${r},${r+1})`,e.fillRect(n,0,256,256)}for(let n=0;n<1500;n++)e.fillStyle=t()<.5?`rgba(24,26,28,${t()*.3})`:`rgba(170,176,176,${t()*.14})`,e.fillRect(t()*1024,t()*256,2+t()*30,1+t()*3);for(let n=0;n<150;n++){let n=t()<.6?Math.round(t()*4)*256+(t()-.5)*40:t()*1024,r=t()<.7?18:t()*160,i=30+t()*170,a=e.createLinearGradient(0,r,0,r+i);a.addColorStop(0,`rgba(122,62,30,${.25+t()*.45})`),a.addColorStop(1,`rgba(96,48,26,0)`),e.fillStyle=a,e.fillRect(n,r,3+t()*16,i)}let n=e.createLinearGradient(0,170,0,256);n.addColorStop(0,`rgba(12,12,13,0)`),n.addColorStop(1,`rgba(12,12,13,.75)`),e.fillStyle=n,e.fillRect(0,0,1024,256);for(let t=0;t<=1024;t+=256)e.fillStyle=`rgba(10,11,12,.85)`,e.fillRect(t-3,0,6,256),e.fillStyle=`rgba(200,204,200,.18)`,e.fillRect(t+3,0,2,256);e.fillStyle=`rgba(10,11,12,.7)`,e.fillRect(0,14,1024,4);for(let t=0;t<=1024;t+=256)for(let n=34;n<256;n+=34)for(let r of[-18,18])e.fillStyle=`rgba(12,12,13,.8)`,e.beginPath(),e.arc(t+r,n,5,0,7),e.fill(),e.fillStyle=`rgba(190,194,190,.6)`,e.beginPath(),e.arc(t+r-1,n-1.5,2.6,0,7),e.fill()}),wE=(e,t)=>new om({map:_E(64,64,e=>{e.clearRect(0,0,64,64),e.strokeStyle=`#8b8f90`,e.lineWidth=7,e.beginPath();for(let t of[-64,0,64])e.moveTo(t,0),e.lineTo(t+64,64),e.moveTo(t+64,0),e.lineTo(t,64);e.stroke()},[e*1.7,t*1.7]),transparent:!0,side:2,roughness:.6,metalness:.5,depthWrite:!1}),TE=()=>_E(512,512,e=>{let t=gE(5);e.fillStyle=`#0c0c0e`,e.fillRect(0,0,512,512);for(let n=0;n<16;n++)for(let r=-1;r<8;r++){let i=22+t()*22;e.fillStyle=`rgb(${i+9*t()},${i},${i})`,e.fillRect(r*64+n%2*32+2,n*32+2,60,28)}},[13,3]),EE=(e,t,n,r=1024,i=100)=>_E(r,128,a=>{a.fillStyle=n,a.fillRect(0,0,r,128),a.fillStyle=t,a.font=`${i}px ${vE}`,a.textAlign=`center`,a.textBaseline=`middle`,a.fillText(e,r/2,68,r*.94);let o=gE(e.length*91+7);a.fillStyle=n;for(let e=0;e<90;e++)a.fillRect(o()*r,o()*128,o()*16,1+o()*3)}),eD=new U(J.amber),tD=class{renderer;scene=new wi;camera=new wh(34,1,.5,200);pylons=[];crowd;near=new hi;gallery;breakers=[];shutters=[];wear=new lT;ruin=[];under;dress=[];home=`BOILERMEN`;split;paint=[];ground;roof=[];sun;composer;bloom;steam=[];fires=[];clock=0;marks=[];nextMark=0;puffs=[];nextPuff=0;quality=`high`;lost=!1;goals=[];constructor(e,t){this.renderer=new i4({canvas:e,antialias:!0,powerPreference:`high-performance`}),this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.15,this.renderer.shadowMap.enabled=!0,e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.lost=!0}),e.addEventListener(`webglcontextrestored`,()=>{this.lost=!1});let n=this.scene;n.background=new U(460811),n.fog=new Ci(854796,45,120),n.add(new fh(0x9aa9b4,2893346,1.1));let r=this.sun=new ig(0xfff0da,3.1);r.position.set(-15,34,17),r.castShadow=!0,r.shadow.mapSize.set(2048,2048),Object.assign(r.shadow.camera,{left:-36,right:36,top:26,bottom:-26,near:5,far:80}),r.shadow.bias=-6e-4,r.shadow.normalBias=.03;let i=new ig(7976134,.7);i.position.set(14,12,-30),n.add(r,i);let a=new e1(this.renderer);n.environment=a.fromScene(new TT,.04).texture,n.environmentIntensity=.32,a.dispose(),this.buildArena(),this.crowd=new oE(n,this.buildStands());let o=new Set(n.children);this.buildHall(),this.roof=n.children.filter(e=>!o.has(e)&&e!==this.sign&&!(e instanceof bs)&&e.position.y>9),this.buildGallery(),t.forEach(e=>this.buildPylon(e)),this.buildMarks(),this.buildMachines(),this.ink();let s=new lr(4,4,{type:_,samples:4});this.composer=new xT(this.renderer,s),this.bloom=new tE(new V(4,4),.34,.5,.95),this.composer.addPass(new wT(n,this.camera)),this.composer.addPass(this.bloom),this.composer.addPass(new CT),this.resize(),addEventListener(`resize`,()=>this.resize())}beams=[];bare={wall:[],rail:[],hall:[],copper:[]};ink(){let e=(e,t)=>{e.material=t,e.receiveShadow=!1};for(let e of this.pylons)for(let t of[e.whole,e.core])t.add(dE([t.geometry],.05));for(let t of this.beams){let n=sE(t[0].material,.8);for(let r of t)e(r,n);this.scene.add(fE(t,.045))}for(let{slab:t}of this.shutters)e(t,sE(t.material)),t.add(dE([t.geometry],.045));let t=(e,t)=>e.children.filter(e=>e instanceof W&&!(e instanceof gl)&&t.includes(e.material)),n=new Map,r=(t,r)=>{for(let i of t){let t=i.material;n.has(t)||n.set(t,sE(t,r)),e(i,n.get(t))}};for(let{lever:e,glow:t}of this.breakers)for(let n of[e.parent,e]){let e=n.children.filter(e=>e instanceof W&&e.material instanceof om);n.add(fE(e,.045,31)),r(e.filter(e=>e.material!==t),.3)}this.scene.add(fE(t(this.scene,this.bare.wall),.05));let i=t(this.scene,this.bare.rail);this.scene.add(fE(i,.03)),r(i,.2);let a=t(this.scene,this.bare.hall),o=fE([...a,...t(this.scene,this.bare.copper).filter(e=>e.geometry.type===`CylinderGeometry`)],.08,31);r(a.filter(e=>e.geometry.type===`BoxGeometry`),.2),this.scene.add(o),this.roof.push(o)}box(e,t,n,r,i,a,o){let s=new W(new xu(e,t,n),o);return s.position.set(r,i,a),s.receiveShadow=!0,this.scene.add(s),s}lay(e){this.paint=[SE(!1,!1,e),SE(!0,!1,e)],this.ruin=[SE(!1,!0,e),SE(!0,!0,e)];for(let e of[...this.paint,...this.ruin])this.renderer.initTexture(e)}todo=[];brush=0;arriving=[];host(e,t){if(e===this.home&&t===this.split)return;let n=cT[e],r=e!==this.home,i=(e,t,r)=>()=>{let i=e[t],a=e[t]=SE(t===1,r,n);this.renderer.initTexture(a),this.ground.map===i&&(this.ground.map=a),this.under.value===i&&(this.under.value=a),i.dispose()};if(this.home=e,this.split=t,r&&(this.todo=[]),r)for(let e of[1,0])this.todo.push(i(this.paint,e,!1),i(this.ruin,e,!0));if(r)for(let[e,t]of this.dress)this.todo.push(()=>{e.map?.dispose(),e.map=t(n)});for(let e of[this.crowd,this.gallery])this.todo.push(()=>e.wear(n,t&&cT[t]));this.work()}work(){clearTimeout(this.brush),this.brush=window.setTimeout(()=>{(this.arriving.shift()??this.todo.shift())?.(),this.arriving.length+this.todo.length&&this.work()},60)}bring(e,t){this.arriving.push(()=>{e&&this.renderer.initTexture(e),t()}),this.work()}dry(){clearTimeout(this.brush);for(let e of[...this.arriving.splice(0),...this.todo.splice(0)])e()}buildArena(){let{halfX:e,halfY:n}=_6,r=this.scene;this.lay(cT.BOILERMEN),this.under={value:this.ruin[0]},this.ground=new om({map:this.paint[0],roughness:.62,metalness:.12}),fT(this.ground,this.wear,this.under);let i=new W(new _p(e*2,n*2),this.ground);i.rotation.x=-Math.PI/2,i.receiveShadow=!0,r.add(i);let a=CE();a.wrapS=t,a.repeat.set(4,1);let o=new om({map:a,color:0xb4b6b6,roughness:.7,metalness:.3});this.bare.wall.push(o);let s=new om({color:1051136,emissive:J.amber,emissiveIntensity:.75}),c=this.box.bind(this);for(let t of[-1,1]){c(e*2+8,2.4,3,0,1.2,t*(n+1.5),o);let r=n-C6.half,i=C6.half+r/2;for(let n of[-1,1])c(4,2.4,r,t*(e+2),1.2,n*i,o),c(.1,.1,r,t*(e-.02),2.2,n*i,s);this.buildGoal(t,c),c(e*2,.1,.1,0,2.2,t*(n-.02),s)}cT.BOILERMEN.boards.forEach(([e,t,i],a)=>{let o=new W(new _p(11.4,1.42),new om({map:EE(e,t,i),roughness:.8}));o.position.set(-24+a*12,1.15,-n+.03),o.receiveShadow=!0,r.add(o),this.dress.push([o.material,e=>EE(...e.boards[a])])});for(let t of[-1,1])for(let n of[-1,1]){let i=new W(new _p(11,1.42),new om({map:EE(n<0?`NO WAY THROUGH`:`PUSH HARDER`,`#15171a`,`#8d8a82`),roughness:.8}));i.position.set(t*(e-.03),1.15,n*10.6),i.rotation.y=-t*Math.PI/2,r.add(i)}}buildStands(){let{halfX:e,halfY:t}=_6,n=[],r=new om({color:2434860,roughness:.95}),i=new om({color:7027234,roughness:.8,metalness:.3});this.bare.rail.push(i);for(let i=0;i<8;i++){let a=1.5+i*1.15,o=-(t+3.7+i*1.55);this.box(e*2+34,1.2,1.55,0,a-.6,o,r);for(let t=-e-14;t<=e+14;t+=1.24)Math.abs((t+60)%20-10)>.9&&n.push({x:t+i%2*.5,y:a,z:o,face:0})}for(let i of[-1,1])for(let a=0;a<7;a++){let o=1.5+a*1.15,s=i*(e+4.8+a*1.55);this.box(1.55,1.2,t*2+8,s,o-.6,2,r);for(let e=-t-1;e<=t+5;e+=1.24)n.push({x:s,y:o,z:e+a%2*.5,face:-i*Math.PI/2})}this.box(e*2+8,.12,.12,0,3.15,-(t+2.7),i);for(let e=-32;e<=32;e+=4)this.box(.12,.8,.12,e,2.75,-(t+2.7),i);for(let n of[-1,1])this.box(.12,.12,t*2+4,n*(e+3.8),3.15,1,i);let a=new W(new _p(e*2+8,2),wE(e*2+8,2));a.position.set(0,3.4,-(t+2.75)),this.scene.add(a);for(let e=-32;e<=32;e+=8)this.box(.14,2.2,.14,e,3.4,-(t+2.7),i);return this.box(e*2+8,.1,.1,0,4.42,-(t+2.7),i),n}buildGallery(){let{halfX:e,halfY:t}=_6,n=[],r=new om({color:2434860,roughness:.95}),i=new om({color:7027234,roughness:.8,metalness:.3}),a=(e,t,n,r,i,a,o)=>{let s=new W(new xu(e,t,n),o);s.position.set(r,i,a),s.receiveShadow=!0,this.near.add(s)};for(let i=0;i<6;i++){let o=1.5+i*1.15,s=t+3.7+i*1.55;a(e*2+34,1.2,1.55,0,o-.6,s,r);for(let t=-e-14;t<=e+14;t+=1.24)Math.abs((t+60)%20-10)>.9&&n.push({x:t+i%2*.5,y:o,z:s,face:Math.PI})}a(e*2+8,.12,.12,0,3.15,t+2.7,i),this.gallery=new oE(this.near,n),this.near.visible=!1,this.scene.add(this.near);let o=(e,t,n,r)=>_E(e*24,72,i=>{let a=e*24,o=gE(e*13+t.length);i.fillStyle=`#34383e`,i.fillRect(0,0,a,72);for(let e=0;e<a;e+=96){let t=46+o()*16;i.fillStyle=`rgb(${t},${t+3},${t+7})`,i.fillRect(e+1,0,94,72),i.fillStyle=`rgba(8,9,11,.75)`;for(let t of[8,88])for(let n of[20,64])i.beginPath(),i.arc(e+t,n,2.6,0,7),i.fill()}for(let e=0;e<a/3;e++)i.fillStyle=o()>.5?`rgba(122,66,36,${o()*.3})`:`rgba(10,11,14,${o()*.35})`,i.fillRect(o()*a,o()*72,2+o()*26,1+o()*3);i.save(),i.beginPath(),i.rect(0,0,a,12),i.clip(),i.fillStyle=`#15171a`,i.fillRect(0,0,a,12),i.fillStyle=`#96702a`;for(let e=-24;e<a+24;e+=32)i.beginPath(),i.moveTo(e,12),i.lineTo(e+16,12),i.lineTo(e+28,0),i.lineTo(e+12,0),i.fill();if(i.restore(),t){i.fillStyle=`rgba(170,166,150,.5)`,i.font=`40px ${vE}`,i.textAlign=`center`,i.textBaseline=`middle`;for(let e=0;e<3;e++)i.save(),i.translate(a*(e+.5)/3,40),r&&i.rotate(Math.PI),i.fillText(t,0,2),i.restore()}n&&(i.fillStyle=`rgba(201,138,30,.5)`,i.fillRect(0,60,a,4))}),s=(e,t,n,r,i,a)=>{let s=t=>o(Math.round(e),a===void 0?``:t.caps[a],a===void 0,i===Math.PI),c=new W(new _p(e,t).rotateX(-Math.PI/2),new om({map:s(cT.BOILERMEN),roughness:.6,metalness:.25}));a!==void 0&&this.dress.push([c.material,s]),c.position.set(n,2.412,r),c.rotation.y=i,c.receiveShadow=!0,this.scene.add(c)};s(e*2+8,3,0,t+1.5,0,0),s(e*2+8,3,0,-t-1.5,Math.PI,1);let c=t-C6.half,l=C6.half+c/2;for(let t of[-1,1])for(let n of[-1,1])s(c,4,t*(e+2),n*l,t*Math.PI/2);let u=new om({color:1513757,roughness:.6,metalness:.5});for(let e of[-32.2,-11.3,11.3,32.2])for(let n of[-1,1]){let r=new ec({color:0xff8a24}),i=new W(new _p(3.4,1.3).rotateX(-Math.PI/2),r);this.fires.push(r),i.position.set(e,2.425,n*(t+1.75)),this.scene.add(i);for(let r=0;r<=8;r++)this.box(.17,.1,1.5,e-1.7+r*.425,2.46,n*(t+1.75),u);for(let r of[-.72,.72])this.box(3.6,.12,.14,e,2.47,n*(t+1.75)+r,u)}}buildHall(){let e=this.scene,t=new om({color:6042144,roughness:.75,metalness:.35}),n=new om({color:3093048,roughness:.6,metalness:.5}),r=new om({color:9063208,roughness:.45,metalness:.6});this.bare.hall.push(t,n),this.bare.copper.push(r);let i=new W(new _p(130,32),new om({map:TE(),color:0xa89a92,roughness:1}));i.position.set(0,14,-34),e.add(i);for(let t of[-1,1]){let n=i.clone();n.position.set(t*50,14,0),n.rotation.y=-t*Math.PI/2,e.add(n)}let a=new ef;a.moveTo(-1.8,0),a.lineTo(1.8,0),a.lineTo(1.8,4),a.absarc(0,4,1.8,0,Math.PI,!1),a.lineTo(-1.8,0);let o=new yp(a,12);for(let r=0;r<9;r++){let i=-40+r*10,a=new ec({color:0xff8a24});this.fires.push(a);let s=new W(o,a);s.position.set(i+5,13,-33.9),e.add(s);for(let e of[-.9,0,.9])this.box(.14,5.9,.1,i+5+e,15.9,-33.8,n);for(let e of[14.6,16.4])this.box(3.7,.14,.1,i+5,e,-33.8,n);this.box(.9,26,.35,i,13,-32.9,t),this.box(.35,26,.9,i,13,-33.1,t)}for(let e of[-31,-20,-8]){this.box(110,.6,.6,0,24,e,t),this.box(110,.3,.3,0,21.6,e,t);for(let n=-50;n<50;n+=5){let r=this.box(.22,5.3,.22,n+2.5,22.8,e,t);r.rotation.z=n/5%2?1.12:-1.12}}let s=new W(new Cu(4.2,4.2,22,28),r);s.rotation.z=Math.PI/2,s.position.set(0,17.2,-30.5),e.add(s);for(let t of[-11,-6,0,6,11]){let r=new W(new Sp(4.25,.24,8,32),n);r.rotation.y=Math.PI/2,r.position.set(t,17.2,-30.5),e.add(r)}let c=e=>_E(1200,184,t=>{t.fillStyle=`#120d08`,t.fillRect(0,0,1200,184),t.fillStyle=`#ffae3a`,t.font=`150px ${vE}`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(e.hall,600,98,1120)}),l=new W(new _p(15,2.3),new ec({map:c(cT.BOILERMEN)}));this.dress.push([l.material,c]),l.position.set(0,13.4,-26),e.add(l),this.sign=l,this.box(15.5,2.8,.2,0,13.4,-26.15,n);for(let[t,i]of[[-24,11.6],[24,11.6],[-24,19.5],[24,19.5]]){let a=new W(new Cu(.55,.55,26,12),i>15?r:n);a.rotation.z=Math.PI/2,a.position.set(t,i,-31.8),e.add(a)}let u=new im({transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying float h; varying vec3 n, v; void main(){ h = uv.y; vec4 p = modelViewMatrix * vec4(position, 1.0); n = normalMatrix * normal; v = -p.xyz; gl_Position = projectionMatrix * p; }`,fragmentShader:`varying float h; varying vec3 n, v; void main(){ float f = pow(abs(dot(normalize(n), normalize(v))), 2.5); gl_FragColor = vec4(vec3(0.8, 0.95, 1.0) * f * h * h * 0.2, 1.0); }`}),d=new ec({color:new U(0xeaf6ff).multiplyScalar(2)}),f=new gl(new Su(.34,12),d,60),p=new mi;f.position.y=19.4,f.frustumCulled=!1,e.add(f),[-25,-9,9,25].forEach((t,r)=>{let i=new W(new Cu(1.6,6,20,28,1,!0),u);i.position.set(t,9.6,-20.5),e.add(i);let a=this.box(4.7,2.9,.3,t,19.4,-21,n);a.rotation.x=.5;for(let e=0;e<15;e++)p.position.set(t+(e%5-2)*.88,(Math.floor(e/5)-1)*.86*Math.cos(.5)-.1,-20.8+(Math.floor(e/5)-1)*.86*Math.sin(.5)),p.rotation.set(.5,0,0),p.updateMatrix(),f.setMatrixAt(r*15+e,p.matrix)});let m=[[-19,9,-19],[-3.5,6,-20],[16,8,-19.5],[31,11,-18],[-31,7,-18]],h=m.reduce((e,t)=>e+Math.floor(t[1]/.42),0),g=new gl(new Sp(.2,.06,5,10).scale(.7,1.25,1),n,h),_=0;g.position.y=21,g.frustumCulled=!1,e.add(g);for(let[e,t,n]of m)for(let r=0;r<Math.floor(t/.42);r++)p.position.set(e,-r*.42,n),p.rotation.set(0,r%2?Math.PI/2:0,0),p.updateMatrix(),g.setMatrixAt(_++,p.matrix);cT.BOILERMEN.banners.forEach((t,n)=>{let r=e=>{let[t,r,i]=e.banners[n];return _E(192,620,e=>{e.fillStyle=i,e.fillRect(0,0,192,620),e.fillStyle=r,e.fillRect(0,0,192,14),e.fillRect(0,606,192,14),e.translate(96,310),e.rotate(-Math.PI/2),e.font=`128px ${vE}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(t,0,6,560)})},i=new W(new _p(2.6,8.4),new om({side:2,roughness:1,map:r(cT.BOILERMEN)}));this.dress.push([i.material,r]),i.position.set([-29,-15,15,29][n],14.6,-27.4),e.add(i)});let v=_E(128,128,e=>{let t=e.createRadialGradient(64,64,4,64,64,62);t.addColorStop(0,`rgba(255,240,220,.5)`),t.addColorStop(1,`rgba(255,240,220,0)`),e.fillStyle=t,e.fillRect(0,0,128,128)});for(let t=0;t<20;t++){let n=new bs(new os({map:v,transparent:!0,opacity:0,depthWrite:!1,color:0xb9c0c2})),r=t%4;this.steam.push({s:n,x:[-33.5,-14,14,33.5][r],y:r%3?10.5:2.6,t:t*.61%3,v:.8+t%5*.12}),n.position.z=r%3?-27:-16,e.add(n)}for(let t=0;t<72;t++){let t=new bs(new os({map:v,transparent:!0,opacity:0,depthWrite:!1,color:0xd6cfc4}));t.visible=!1,e.add(t),this.smokes.push({s:t,t:9})}}buildGoal(e,t){let{halfX:n}=_6,r=C6.half,i=new om({color:328965,emissive:J.amber,emissiveIntensity:1.6}),a=new om({color:1316635,roughness:.8,metalness:.4});t(3,.1,r*2,e*(n+1.5),0,0,a),t(.3,2.4,r*2,e*(n+3),1.2,0,a);for(let a=-4;a<=4;a++)t(3,.05,.06,e*(n+1.5),.07,a/4*r,i);let o=new om({color:7106674,roughness:.5,metalness:.55}),s=C6.height;for(let a of[-1,1]){t(.5,s+.2,.5,e*(n+.1),s/2+.1,a*(r+.22),o),t(.12,s-.5,.12,e*(n-.17),s/2,a*(r+.2),i),t(.3,s,.3,e*(n+3),s/2,a*(r+.2),o),t(3,.22,.22,e*(n+1.5),s+.1,a*(r+.2),o);for(let i=.3;i<s;i+=.55)t(.08,.13,.13,e*(n-.16),i,a*(r+.38),o)}t(.5,.42,r*2+1,e*(n+.1),s+.15,0,o),t(.12,.13,r*2,e*(n-.18),s+.12,0,i),t(.26,.26,r*2+.6,e*(n+3),s+.1,0,o),t(3,.18,.18,e*(n+1.5),s+.12,0,o);for(let a of[-.62,.62])t(.5,.34,.8,e*(n+.1),s+.52,a*r,i);let c=(e,t,n,r,i,a,o)=>{let s=new W(new _p(e,t),wE(e,t));s.position.set(n,r,i),s.rotation.set(a,o,0),this.scene.add(s)};c(3,r*2,e*(n+1.5),s+.1,0,-Math.PI/2,0),c(r*2,s,e*(n+2.82),s/2,0,0,Math.PI/2),this.goals.push(i),this.beams.push(this.scene.children.filter(e=>e instanceof W&&e.material===o))}buildPylon(e){let t=new hi;t.position.set(e.x,0,e.y);let n=hE(97,!1),r=b6,i=new om({map:n,color:0xf2f4f2,roughness:.36,metalness:.45}),a=(e,t=28)=>new gp(e.map(([e,t])=>new V(e,t)),t),o=new W(a([[r,0],[r,.22],[r*.86,.3],[r*.8,.5],[r*.8,1.15],[r*.98,1.3],[r*.98,1.62],[r*.9,1.82],[r*.62,2.1],[r*.58,2.24],[r*.3,2.42],[0,2.48]]),i),s=new W(a([[x6,0],[x6,.2],[x6*.7,.34],[x6*.62,1.2],[x6*.78,1.36],[x6*.3,1.1],[0,.9]],9),i);s.rotation.set(.12,.5,.2*e.twist),s.visible=!1;let c=new om({color:1182720,emissive:J.amber,emissiveIntensity:1}),l=new W(new Sp(r+.03,.08,8,40),c);l.rotation.x=Math.PI/2,l.position.y=.16;let u=new W(new Cu(r*.83,r*.83,.3,28,1,!0),c);u.position.y=.92,o.add(u);let d=new W(new Sp(r*.6,.045,6,32),c);d.rotation.x=Math.PI/2,d.position.y=2.17,o.add(d);let f=new Cu(.1,.1,.12,6);for(let e=0;e<8;e++){let t=new W(f,i),n=e/8*Math.PI*2;t.position.set(Math.cos(n)*r*.92,.3,Math.sin(n)*r*.92),o.add(t)}for(let e of[o,s])e.castShadow=e.receiveShadow=!0;t.add(o,s,l),this.scene.add(t),this.pylons.push({group:t,ring:c,whole:o,core:s,glow:0})}buildMachines(){let e=new om({color:3883080,roughness:.5,metalness:.6}),t=new om({color:1382171,roughness:.7,metalness:.4}),n=new om({color:0xe9e2d2,roughness:.6});for(let r of w6){let i=Math.sign(r.y),a=new hi,o=new om({color:657930,emissive:0xe9e2d2,emissiveIntensity:.5}),s=T6*2,c=(e,t,n,r,i,o=a)=>{let s=new W(e,t);return s.position.set(n,r,i),s.castShadow=s.receiveShadow=!0,o.add(s),s};c(new xu(s,2.9,.5),e,0,1.45,-.18),c(new xu(s-.5,2.1,.12),t,0,1.4,.1);for(let e of[-1,1])c(new xu(.22,2.5,.16),o,e*(T6-.14),1.45,.12);c(new xu(s,.24,.75),o,0,3,-.2),c(new xu(s,.03,.42),o,0,.03,.75);let l=new hi;l.position.set(0,1.4,.2),c(new Cu(.3,.3,1.1,12).rotateZ(Math.PI/2),e,0,0,0,l);for(let e of[-1,1])c(new xu(.16,1.05,.16),n,e*.42,.5,.12,l);c(new Cu(.13,.13,1.2,10).rotateZ(Math.PI/2),o,0,1.02,.12,l),a.add(l),a.position.set(r.x,0,r.y),a.rotation.y=i>0?Math.PI:0,this.scene.add(a);let u=new ec({color:0xe9e2d2,transparent:!0,opacity:.4,depthWrite:!1}),d=new ef([[-1.5,0],[0,1],[1.5,0],[1.5,-.5],[0,.5],[-1.5,-.5]].map(([e,t])=>new V(e,t)));for(let e of r.x?[2.1,3.5,4.9]:[1.9,3.1]){let t=new W(new yp(d),u);t.rotation.x=-Math.PI/2,t.position.set(0,.02,e),a.add(t)}this.breakers.push({lever:l,glow:o,flash:0,side:i,path:u,aim:0})}let r=new om({map:_E(1024,384,e=>{e.fillStyle=`#565b63`,e.fillRect(0,0,1024,384);let t=gE(41);for(let n=0;n<700;n++){let n=60+t()*70;e.fillStyle=`rgba(${n},${n},${n+6},.35)`,e.fillRect(t()*1024,t()*384,4+t()*60,1+t()*3)}e.save(),e.beginPath(),e.rect(0,0,1024,96),e.clip(),e.fillStyle=`#15171a`,e.fillRect(0,0,1024,96),e.fillStyle=`#a67c24`;for(let t=-120;t<1100;t+=120)e.beginPath(),e.moveTo(t,96),e.lineTo(t+60,96),e.lineTo(t+120,0),e.lineTo(t+60,0),e.fill();e.restore(),e.fillStyle=`rgba(12,13,16,.8)`;for(let t of[256,512,768])e.fillRect(t-3,96,6,288);for(let t=32;t<1024;t+=64)e.beginPath(),e.arc(t,124,7,0,7),e.arc(t,360,7,0,7),e.fill()}),roughness:.55,metalness:.35});for(let e of eb){let n=new om({color:1182720,emissive:J.amber,emissiveIntensity:.4}),i=tb.half*2;this.box(tb.thick*2+.36,.03,i+.4,0,.012,e.y,t);for(let t of[-1,1])this.box(.11,.05,i+.4,t*(tb.thick+.24),.03,e.y,n);for(let t of[-1,1])this.box(.75,.1,.24,0,.05,e.y+t*(tb.half+.3),n);let a=this.box(tb.thick*2,tb.height,i,0,-tb.height/2-.05,e.y,r);a.castShadow=!0,this.shutters.push({slab:a,lamps:n,shake:0})}}updateBreaker(e,t,n,r=!1,i=!1){let a=this.breakers[e],o=t===0?-.95:t===1?.95:0;a.flash=Math.max(0,a.flash-n*2.2),a.lever.rotation.z+=(o*a.side*-1-a.lever.rotation.z)*(1-Math.exp(-n*26)),a.glow.emissive.setHex(t===0?J.cyan:t===1?J.red:0xe9e2d2),a.glow.emissiveIntensity=(t<0?.35:r&&Math.sin(this.clock*26)<0?.2:1.5)+a.flash*5,a.aim+=(+!!i-a.aim)*(1-Math.exp(-n*18)),a.path.color.copy(a.glow.emissive).lerp(eD,a.aim),a.path.opacity=Math.min(1,(t<0?.3:r&&Math.sin(this.clock*26)<0?.15:.65)+a.flash+a.aim*(.5+.3*Math.sin(this.clock*14)))}updateShutter(e,t,n,r){let i=this.shutters[e];i.shake=Math.max(0,i.shake-r*4),i.slab.position.y=-tb.height/2-.05+t*(tb.height+.05),i.slab.visible=t>0,i.slab.position.x=Math.sin(this.clock*90)*.07*i.shake,i.lamps.emissive.setHex(t>=1?J.red:J.amber),i.lamps.emissiveIntensity=t>=1?1.5:n?Math.sin(this.clock*32)>0?2.6:.2:.4}updatePylon(e,t,n){let r=this.pylons[e],i=t>=3;r.glow=Math.max(0,r.glow-n*2.6),r.whole.visible=!i,r.core.visible=i,r.ring.emissive.setHex(i?J.red:J.amber),r.ring.emissiveIntensity=(i?.6:.7+t*.5)+r.glow*6;let a=r.glow*.12;r.group.scale.set(1+a,1-a,1+a)}setQuality(e){this.quality=e,this.renderer.setPixelRatio(Math.min(devicePixelRatio,e===`high`?1.5:matchMedia(`(pointer: coarse)`).matches?1.2:.8)),this.sun.castShadow!==(e===`high`)&&(this.sun.castShadow=e===`high`,this.scene.traverse(e=>{if(e instanceof W)for(let t of[e.material].flat())t.needsUpdate=!0})),this.resize()}buildMarks(){let e=new ec({map:_E(256,256,e=>{let t=gE(19);e.translate(128,128);let n=e.createRadialGradient(0,0,0,0,0,70);n.addColorStop(0,`rgba(0,0,0,.75)`),n.addColorStop(1,`rgba(0,0,0,0)`),e.fillStyle=n,e.fillRect(-128,-128,256,256),e.strokeStyle=`rgba(0,0,0,.9)`,e.lineCap=`round`;for(let n=0;n<13;n++){let r=n/13*6.28+t()*.4,i=0,a=0,o=4+Math.floor(t()*4);for(let n=0;n<o;n++)e.lineWidth=5.5*(1-n/o)+.8,e.beginPath(),e.moveTo(i,a),r+=(t()-.5)*.9,i+=Math.cos(r)*17,a+=Math.sin(r)*17,e.lineTo(i,a),e.stroke()}}),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,opacity:.8});for(let t=0;t<40;t++){let t=new W(new _p(1,1),e);t.visible=!1,t.renderOrder=1,this.marks.push(t),this.scene.add(t)}for(let e=0;e<12;e++){let e=new W(new vp(.72,1,40),new ec({color:0xc9bda8,transparent:!0,opacity:0,depthWrite:!1}));e.rotation.x=-Math.PI/2,e.position.y=.04,e.visible=!1,this.puffs.push({m:e,t:9,r:1}),this.scene.add(e)}}mark(){let e=this.marks[this.nextMark];return this.nextMark=(this.nextMark+1)%this.marks.length,e.visible=!0,e}crack(e,t,n){this.wear.hit(e,t,.3,n*.8);let r=this.mark();r.position.set(e,.012+this.nextMark*2e-4,t),r.rotation.set(-Math.PI/2,0,e*7+t),r.scale.setScalar(n)}scar(e,t,n,r){let i=this.mark();_6.halfX-Math.abs(e)<_6.halfY-Math.abs(n)?(i.position.set(Math.sign(e)*(_6.halfX-.05),t,n),i.rotation.set(0,-Math.sign(e)*Math.PI/2,0)):(i.position.set(e,t,Math.sign(n)*(_6.halfY-.05)),i.rotation.set(0,n>0?Math.PI:0,0)),i.scale.setScalar(r)}smokes=[];nextSmoke=0;smoke(e,t,n){let r=this.smokes[this.nextSmoke];this.nextSmoke=(this.nextSmoke+1)%this.smokes.length,r.t=0,r.s.position.set(e,t,n),r.s.visible=!0}dust(e,t,n){let r=this.puffs[this.nextPuff];this.nextPuff=(this.nextPuff+1)%this.puffs.length,r.t=0,r.r=n,r.m.position.set(e,.04,t),r.m.visible=!0}clean(){this.smokes.forEach(e=>{e.s.visible=!1}),this.marks.forEach(e=>{e.visible=!1})}sign;animate(e){this.clock+=e,this.crowd.update(e),this.near.visible&&(this.gallery.excite(this.crowd.mood),this.gallery.update(e));for(let t of this.puffs)if(t.m.visible){t.t+=e;let n=t.t/.38;t.m.visible=n<1,t.m.scale.setScalar(.4+t.r*(1-(1-Math.min(1,n))**3)),t.m.material.opacity=.42*(1-n)**2}this.fires.forEach((e,t)=>e.color.setHex(0xc85a1c).multiplyScalar(.45+.12*Math.sin(this.clock*(3+t%3)+t*2)+.12*Math.sin(this.clock*11+t)));for(let t of this.smokes)if(t.s.visible){t.t+=e;let n=t.t/.85;t.s.visible=n<1,t.s.position.y+=e*2.1,t.s.scale.setScalar(.7+n*1.1),t.s.material.opacity=(1-n*.5)*Math.sin(Math.min(1,n+.12)*Math.PI)}for(let t of this.steam){t.t=(t.t+e*t.v)%3;let n=t.t/3;t.s.position.x=t.x+Math.sin(t.t*2+t.x)*.6,t.s.position.y=t.y+n*8,t.s.scale.setScalar(1.5+n*5.5),t.s.material.opacity=.3*Math.sin(n*Math.PI)}}deck=0;get height(){return Math.max(1,innerHeight-this.deck)}resize(){this.renderer.setSize(innerWidth,this.height,!1),this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(innerWidth,this.height),this.camera.aspect=innerWidth/this.height,this.camera.updateProjectionMatrix()}lens(e,t=1.5){let n=this.camera.aspect,r=n>=t?e:Math.min(78,2*Math.atan(Math.tan(e*Math.PI/360)*t/n)*180/Math.PI);Math.abs(this.camera.fov-r)>.01&&(this.camera.fov=r,this.camera.updateProjectionMatrix())}above(e){let t=this.scene.fog,n=e>.2,r=this.paint[+(e>.5)];if(t.near=45+75*e,t.far=120+80*e,this.ground.map!==r&&(this.ground.map=r,this.under.value=this.ruin[+(e>.5)]),this.roof[0].visible===n)for(let e of this.roof)e.visible=!n;this.near.visible=e>.6}render(){this.lost||(this.quality===`high`?this.composer.render():this.renderer.render(this.scene,this.camera))}},nD=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},rD=12.5,iD=4,aD=1.25,oD=e=>7.5*nD(1.35,3.5,e)**1.25,sD=class{bridge=new hi;trolley=new hi;claw=new hi;fingers=[];cables=[];lamp;beam;rest=new H;constructor(e){let t=new om({color:3817029,roughness:.6,metalness:.45,emissive:3817029,emissiveIntensity:.25}),n=new om({color:0xc98a1e,roughness:.7,metalness:.2,emissive:0xc98a1e,emissiveIntensity:.22}),r=new om({color:1382170,roughness:.6,metalness:.5});this.lamp=new om({color:1182720,emissive:J.amber,emissiveIntensity:1});let i=(e,t,n,r,i,a,o,s)=>{let c=new W(new xu(t,n,r),s);return c.position.set(i,a,o),c.castShadow=!0,e.add(c),c};for(let e of[-1.1,1.1])i(this.bridge,.5,1.1,46,e,13.8,-4,n),i(this.bridge,.8,.16,46,e,13.25,-4,t);for(let e=-26;e<=18;e+=4)i(this.bridge,2.4,.3,.3,0,13.8,e,t);i(this.trolley,3.2,.9,2.2,0,12.8,0,t);for(let e of[-1.35,1.35])i(this.trolley,.35,.35,.35,e,12.2,1,this.lamp);for(let e of[-.3,.3]){let t=new W(new Cu(.05,.05,1,6),r);t.position.x=e,this.cables.push(t),this.trolley.add(t)}i(this.claw,1,.5,.7,0,.75,0,n),i(this.claw,.5,.5,.5,0,.35,0,t),i(this.claw,.2,.2,.74,.3,.75,.02,this.lamp);for(let e=0;e<iD;e++){let n=new hi,r=new hi;n.rotation.y=e/iD*Math.PI*2+Math.PI/4,r.position.set(.2,.3,0),n.add(r);let a=i(r,.17,.75,.24,.2,-.28,0,t);a.rotation.z=.5;let o=i(r,.14,.62,.2,.26,-.8,0,t);o.rotation.z=-.45,this.fingers.push(r),this.claw.add(n)}this.beam=new Eh(0xffd9a0,0,26,.42,.6,1),e.add(this.beam,this.beam.target),this.bridge.add(this.trolley,this.claw),this.bridge.visible=!1,e.add(this.bridge)}update(e,t,n,r){let i=t>0?40:-40,a=nD(0,.75,e),o=i+(t-i)*a;this.bridge.visible=!0,this.bridge.position.x=o;let s=nD(.35,1.2,e),c=nD(1.17,1.3,e);e<1.25?this.rest.set(t,10.9+(r.y+.1-rD+1.6)*s,n):this.rest.set(r.x,r.y+.1,r.z),this.trolley.position.z=n,this.claw.position.set(this.rest.x-t+(e<1.25?Math.sin(e*9)*.25*(1-a):0),this.rest.y,this.rest.z),this.fingers.forEach(e=>{e.rotation.z=.75*(1-c)-.12});let l=Math.max(.2,rD-this.rest.y-1);this.cables.forEach(e=>{e.scale.y=l,e.position.y=rD-l/2,e.position.z=this.claw.position.z-n}),this.lamp.emissiveIntensity=Math.sin(e*15)>0?2.6:.25,this.beam.intensity=34*nD(.5,1,e),this.beam.position.set(o,13,n+1.5),this.beam.target.position.set(t,0,n)}park(){this.bridge.visible=!1,this.beam.intensity=0}};function cD(){let e=document.createElement(`canvas`);e.width=512,e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#e6ebf2`,t.fillRect(0,0,512,256),t.fillStyle=`#23262c`,t.fillRect(0,108,512,40),t.fillStyle=`#${new U(J.amber).getHexString()}`,t.fillRect(0,122,512,12),t.fillStyle=`#23262c`;for(let e=0;e<4;e++)t.fillRect(e*128+58,0,12,256);for(let e=0;e<16;e++)for(let n of[92,164])t.beginPath(),t.arc(e*32+16,n,6,0,7),t.fill();let n=new _u(e);return n.colorSpace=dt,n.anisotropy=4,n}var lD=new H,uD=new gn,dD=new H,fD=class{mat=new om({color:0xffffff,map:cD(),metalness:.6,roughness:.32,emissive:4862464});mesh=new W(new xp(y6,28,18),this.mat);spot=new W(new vp(.3,.42,28),new ec({color:J.amber,transparent:!0,opacity:0,depthWrite:!1}));constructor(e){this.mesh.castShadow=!0,this.spot.rotation.x=-Math.PI/2,e.add(this.mesh,this.spot)}update(e,t,n){let r=this.mesh.position,i=r.x-dD.x,a=r.z-dD.z,o=Math.hypot(i,a);dD.copy(r),!e&&o>5e-4&&o<3&&n>0&&(lD.set(a/o,0,-i/o),this.mesh.quaternion.premultiply(uD.setFromAxisAngle(lD,o/y6)));let s=e?0:hn.clamp((t-.9)/1.6,0,1);this.spot.material.opacity=s*.75,this.spot.visible=s>0,this.spot.position.set(r.x,.03,r.z),this.spot.scale.setScalar(1+t*.22)}},pD=e=>document.getElementById(e),mD={ArrowUp:`up`,KeyW:`up`,ArrowDown:`down`,KeyS:`down`,ArrowLeft:`left`,KeyA:`left`,ArrowRight:`right`,KeyD:`right`,Enter:`ok`,NumpadEnter:`ok`,Space:`ok`,Escape:`back`,Backspace:`back`};function hD(e){let t=mD[e.code];if(!(!t||e.repeat&&t===`ok`))return e.preventDefault(),t}var gD=class{held=``;repeat=0;arm(){this.held=`ok`}read(e,t){let n=t=>!!e?.buttons[t]?.pressed,r=e?.axes[0]??0,i=e?.axes[1]??0,a=n(0)?`ok`:n(1)?`back`:n(12)||i<-.6?`up`:n(13)||i>.6?`down`:n(14)||r<-.6?`left`:n(15)||r>.6?`right`:void 0;if(!a)this.held=``;else if(!(a===this.held&&(a===`ok`||a===`back`||t<=this.repeat)))return this.repeat=t+(a===this.held?130:380),this.held=a,a}},_D=class{settings;on;page=`root`;stick=new gD;constructor(e,t){this.settings=e,this.on=t,pD(`settings-list`).replaceChildren(...e.map((e,t)=>{let n=document.createElement(`button`),r=document.createElement(`b`),i=document.createElement(`span`);return r.textContent=e.name,n.append(r,i),n.dataset.setting=String(t),n.onclick=()=>this.change(n,1),n})),pD(`go`).onclick=()=>{t.press(),t.start()},pD(`season-go`).onclick=()=>{t.press(),t.season()},pD(`watch`).onclick=()=>{t.press(),t.watch()},pD(`keys`).onclick=()=>{t.press(),this.open(`controls`)},pD(`setup`).onclick=()=>{t.press(),this.open(`settings`)},document.querySelectorAll(`#title [data-back]`).forEach(e=>{e.onclick=()=>this.back()}),document.querySelectorAll(`#title button`).forEach(e=>{e.onpointermove=()=>this.focus(e,!1),e.onfocus=()=>this.focus(e,!1)}),this.refresh()}get items(){return[...document.querySelectorAll(`#title [data-page="${this.page}"] button:not([hidden])`)]}get current(){return this.items.find(e=>e.classList.contains(`on`))??this.items[0]}refresh(){this.settings.forEach((e,t)=>{document.querySelector(`[data-setting="${t}"] span`).textContent=e.value()})}change(e,t){this.settings[Number(e.dataset.setting)].change(t),this.refresh(),this.on.tick()}focus(e,t=!0){e.classList.contains(`on`)||(this.items.forEach(t=>t.classList.toggle(`on`,t===e)),document.activeElement!==e&&e.focus({preventScroll:!0}),this.page===`root`&&(pD(`about`).textContent=e.dataset.about??``),t&&this.on.tick())}open(e,t){this.page=e,document.querySelectorAll(`#title [data-page]`).forEach(t=>{t.hidden=t.dataset.page!==e}),this.items.forEach(e=>e.classList.remove(`on`)),this.focus(t&&pD(t)||this.items[0],!1)}back(){this.page!==`root`&&(this.on.tick(),this.open(`root`,this.page===`controls`?`keys`:`setup`))}act(e){let t=this.items,n=this.current,r=t.indexOf(n);e===`up`||e===`down`?this.focus(t[(r+(e===`up`?t.length-1:1))%t.length]):e===`back`?this.back():e===`ok`?n.click():n.dataset.setting&&this.change(n,e===`left`?-1:1)}key(e){let t=hD(e);t&&this.act(t)}pad(e,t){let n=this.stick.read(e,t);n&&this.act(n)}arm(){this.stick.arm(),this.open(`root`)}},vD=e=>document.getElementById(e),yD={AGR:`aggression`,ATT:`attack`,DEF:`defence`,SPD:`speed`,THR:`throwing`,POW:`power`,STA:`stamina`,INT:`intelligence`};function bD(e,t){let n=Object.keys(yD).map(n=>({k:n,v:t.attr[n]-e.attr[n]})).sort((e,t)=>t.v-e.v),r=n.filter(e=>e.v>0).slice(0,2),i=n.filter(e=>e.v<0).slice(-2).reverse();return r.length+i.length?[...r,...i].map(e=>`${e.v>0?`+`:`−`}${Math.abs(e.v)} ${yD[e.k]}`).join(`, `):`Same profile, fresh legs`}var xD=class{told;on=!1;m;off=-1;at=0;since=0;stick=new gD;constructor(e){this.told=e,vD(`change-done`).onclick=()=>this.close(),vD(`change-done`).onpointermove=()=>this.go(this.items.length-1)}open(e,t=!1){if(this.on||!e.bench[0].length)return;this.on=!0,this.m=e,this.off=-1,this.since=performance.now(),this.stick.arm(),vD(`change`).hidden=!1,vD(`change-title`).textContent=t?`HALF TIME`:`BENCH`,vD(`change-note`).textContent=t?`The nine get ${pb.rest} energy back. A reserve comes on with ${pb.full}, and stays on.`:`Changes are made at the next stoppage. A reserve comes on with ${pb.full}, and stays on.`;let n=this.men;this.at=t?n.length:n.reduce((e,t,r)=>t.energy<n[e].energy?r:e,0),this.draw()}close(){this.on&&(this.on=!1,vD(`change`).hidden=!0,this.told.press(),this.told.closed())}get men(){return this.m.players.filter(e=>e.team===0&&c3(this.m,e))}get items(){return[...document.querySelectorAll(this.off<0?`#change-off button, #change-done`:`#change-on button`)]}go(e){e!==this.at&&(this.at=e,this.told.tick(),this.draw())}pick(e){if(this.told.press(),this.m.swaps[0].some(t=>t.out===e.id)){u3(this.m,0,e.id),this.draw();return}this.off=e.id;let t=s3(this.m,e);this.at=Math.max(0,this.m.bench[0].findIndex(e=>e===t)),this.draw()}send(e){if(this.off<0)return;let t=l3(this.m,0,{out:this.off,on:e.number});this.told.press(),t&&(this.off=-1,this.at=this.men.length,this.draw())}draw(){let{m:e}=this,t=this.men,n=this.off>=0?e.players[this.off]:t[this.at],r=(e,t,n,r)=>{let i=document.createElement(`button`),a=document.createElement(`b`),o=document.createElement(`span`);return a.textContent=e,o.textContent=t,i.append(a,o),i.onclick=n,i.onpointermove=e=>{e.pointerType===`mouse`&&r()},i};vD(`change-off`).replaceChildren(...t.map((t,n)=>{let i=e.swaps[0].find(e=>e.out===t.id),a=e.bench[0].find(e=>e.number===i?.on),o=r(`${t.number} ${t.name??t.role}`,a?`${a.number} ${a.name??a.role} on`:t.name?t.role:``,()=>{this.off=-1,this.at=n,this.pick(t)},()=>{this.off<0&&this.go(n)}),s=document.createElement(`i`);return s.style.setProperty(`--left`,String(t.energy/pb.full)),s.dataset.state=t.energy<pb.low?`low`:t.energy<pb.tires?`tired`:``,s.title=`Energy ${Math.round(t.energy)}`,o.append(s),o.classList.toggle(`asked`,!!a),o.classList.toggle(`picked`,this.off===t.id),o})),vD(`change-on`).replaceChildren(...e.bench[0].map((t,i)=>{let a=e.swaps[0].find(e=>e.on===t.number),o=r(`${t.number} ${t.name??t.role}`,a?`On for ${e.players[a.out].number}`:n?`${t.role}. ${bD(n,t)}`:t.role,()=>this.send(t),()=>{this.off>=0&&this.go(i)});return o.classList.toggle(`asked`,!!a),o.disabled=this.off<0,o})),vD(`change`).dataset.step=this.off<0?`off`:`on`,vD(`change-ask`).textContent=this.off<0?`Who goes off?`:`Who comes on for ${e.players[this.off].name??e.players[this.off].number}?`;let i=this.items;i.forEach((e,t)=>e.classList.toggle(`on`,t===this.at)),vD(`change-done`).classList.toggle(`on`,this.off<0&&this.at===i.length-1),i[this.at]?.focus({preventScroll:!0})}act(e){let t=this.items.length;if(e===`up`||e===`down`)this.go((this.at+(e===`up`?t-1:1))%t);else if(e===`back`||e===`left`&&this.off>=0){if(this.off<0){this.close();return}this.at=Math.max(0,this.men.findIndex(e=>e.id===this.off)),this.off=-1,this.told.tick(),this.draw()}else e===`ok`&&performance.now()-this.since>450&&this.items[this.at].click()}key(e){if(e.code===`KeyB`){e.repeat||this.close();return}let t=hD(e);t&&this.act(t)}pad(e,t){let n=this.stick.read(e,t);n&&this.act(n)}},SD=e=>e.bench[0].length>e.swaps[0].length&&e.players.some(t=>t.team===0&&c3(e,t)&&t.energy<d3.spent&&!e.swaps[0].some(e=>e.out===t.id)),CD=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},wD=.12,TD=.09,ED=.32,eO={ko:1.25,injury:1.5,goal:1.35},tO=.3,nO=20,rO=10,iO=class{flash;hush;enabled=!0;t=99;shot=`ko`;rest=0;at=new H;eye=new H;look=new H;constructor(e,t){this.flash=e,this.hush=t}get on(){return this.t<eO[this.shot]}start(e,t,n,r,i,a,o){if(!this.enabled||e===`ko`&&(this.rest>0||this.on))return;this.shot=e,this.t=0,this.rest=t.mood?.risk?rO:nO,this.at.set(n,0,r),this.hush(!0);let s=Math.atan2(a,i),c=e===`goal`?7.5:6.7,l=[1.2,-1.2,.75,-.75,1.7,-1.7,2.3,-2.3,.3,2.9].map(e=>({x:n+Math.cos(s+e)*c,z:r+Math.sin(s+e)*c})),u=[...t.pylons.map(e=>({x:e.x,z:e.y,r:2.5})),...t.players.filter(e=>!e.out&&!o.includes(e.id)).map(e=>({x:e.x,z:e.y,r:1.3})),...[-8.3,-6.8,-5.3,5.3,6.8,8.3].map(e=>({x:0,z:e,r:.9}))],d=e=>{let t=Math.min(29-Math.abs(e.x),16-Math.abs(e.z));return t<0?t-5:Math.min(3,...u.map(t=>{let i=e.x-n,a=e.z-r,o=Math.max(.15,Math.min(1.1,((t.x-n)*i+(t.z-r)*a)/(i*i+a*a)));return Math.hypot(n+i*o-t.x,r+a*o-t.z)-t.r}))},f=l.reduce((e,t)=>Math.min(.2,d(t))>Math.min(.2,d(e))?t:e);this.eye.set(Math.max(-29,Math.min(29,f.x)),.42,Math.max(-16,Math.min(16,f.z))),this.flash.classList.add(`on`),requestAnimationFrame(()=>requestAnimationFrame(()=>this.flash.classList.remove(`on`)))}stop(){this.t<99&&this.hush(!1),this.t=99,this.rest=0}pace(e,t){if(this.rest=Math.max(0,this.rest-e),this.t>=99)return 1;this.t+=e;let n=eO[this.shot];return this.t>=n?(this.t=99,this.hush(!1),1):t?1:this.t<wD?0:tO+.7*CD((this.t-n+ED)/ED)}frame(e,t,n){if(!this.on)return 0;let r=eO[this.shot],i=Math.min(CD(this.t/TD),1-CD((this.t-r+ED)/ED));return n&&this.at.lerp(n,.12),this.look.set(this.at.x,this.shot===`goal`?1.5:1.45,this.at.z),e.lerp(this.eye,i),t.lerp(this.look,i),i}},aO={rows:24,fov:20,lean:10,lead:2.5,end:25,phone:1.05},oO=e=>({...e,x:-e.y||0,y:e.x}),sO=150,cO=.62,lO=class{dashes;rings=[];dummy=new mi;tint=new U;clock=0;used=0;ringed=0;constructor(e){this.dashes=new gl(new _p(.36,.17).rotateX(-Math.PI/2),new ec({color:0xffffff}),sO),this.dashes.frustumCulled=!1;for(let e=0;e<sO;e++)this.dashes.setColorAt(e,this.tint.setHex(J.amber));e.add(this.dashes);for(let t=0;t<7;t++){let t=new W(new vp(.98,1.22,6),new ec({color:J.amber}));t.rotation.x=-Math.PI/2,t.visible=!1,e.add(t),this.rings.push(t)}}line(e,t,n,r,i){let a=Math.hypot(n-e,r-t);if(!(a<1.6)){this.dummy.rotation.y=-Math.atan2(r-t,n-e);for(let o=1+this.clock*5%cO;o<a-.8&&this.used<sO;o+=cO)this.dummy.position.set(e+(n-e)*o/a,.05,t+(r-t)*o/a),this.dummy.updateMatrix(),this.dashes.setMatrixAt(this.used,this.dummy.matrix),this.dashes.setColorAt(this.used++,this.tint.setHex(i))}}ring(e,t,n,r=1){let i=this.rings[this.ringed++];i&&(i.visible=!0,i.position.set(e,.055,t),i.rotation.z=this.clock*1.6,i.scale.setScalar(r*(1+Math.sin(this.clock*9)*.06)),i.material.color.setHex(n))}draw(e,t,n,r,i=1){let a=t(e.a),o=t(e.b);if(e.kind===4){if(r&&e.step===2){this.ring(a.x,a.z,J.amber,1.7);return}this.ring(o.x,o.z,n),e.step?this.line(o.x,o.z,a.x,a.z,n):this.line(a.x,a.z,o.x,o.z,n)}else if(this.ring(o.x,o.z,n),e.kind===2){let r=t(e.at);this.line(r.x,r.z,e.x,e.y,n),this.ring(e.x,e.y,n,1.5)}else if(e.kind===3){let s=t(e.at),c=-i*30-s.x,l=Math.hypot(c,s.z)||1,u=s.x+c/l*1.3,d=s.z-s.z/l*1.3;this.line(a.x,a.z,u,d,n),this.line(o.x,o.z,u,d,n),this.ring(s.x,s.z,n,1.25),r&&this.ring(a.x,a.z,n)}else if(e.kind===0)r||this.line(a.x,a.z,e.x,e.y,n),this.line(e.x,e.y,o.x,o.z,n);else{let i=t(e.at);this.line(a.x,a.z,i.x,i.z,n),this.line(o.x,o.z,i.x,i.z,n),r&&this.ring(a.x,a.z,n),this.ring(i.x,i.z,n,r?Math.max(1,1.9-e.age/(l4.wind+l4.late)*.9):1.25)}}update(e,t,n){this.clock+=n,this.used=this.ringed=0;let r=e.players[e.active],i=r&&m4(e,r);return i&&this.draw(i,t,J.amber,!1,a8(e,r.team)),e.links.forEach((n,r)=>{n&&this.draw(n,t,r?J.red:J.cyan,!0,a8(e,r))}),this.dashes.count=this.used,this.dashes.instanceMatrix.needsUpdate=!0,this.dashes.instanceColor&&(this.dashes.instanceColor.needsUpdate=!0),this.rings.forEach((e,t)=>{t>=this.ringed&&(e.visible=!1)}),i}},uO=class{n=0;start=0;worst=0;fps=0;worstMs=0;frame(e,t){return this.start||=e,this.n++,this.worst=Math.max(this.worst,t),e-this.start<1e3?!1:(this.fps=Math.round(this.n*1e3/(e-this.start)),this.worstMs=Math.round(this.worst),this.n=0,this.worst=0,this.start=e,!0)}},dO=[0xffae00,0xa45cff,0x9be22b],fO=5,pO=7,mO=5,hO=(e,t)=>new fp(new ef(e.map(e=>new V(...e))),{depth:t,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:1}).translate(0,0,-t/2),gO=class{hatches=[];icons=[];beam;offer=new hi;gates=[];irons;links;drag;arcs;dummy=new mi;clock=0;jolt=0;struck=new H;constructor(e,t,n){let r=new om({color:1776929,roughness:.55,metalness:.6});for(let t of rb){let n=new om({color:2369324,roughness:.6,metalness:.5}),r=new om({color:789516,emissive:0xe9e2d2,emissiveIntensity:.18}),i=new W(new Cu(1.15,1.15,.05,8),n),a=new W(new vp(1.2,1.42,8),r);i.position.set(0,.03,t.y),i.rotation.y=Math.PI/8,a.position.set(0,.045,t.y),a.rotation.x=-Math.PI/2,a.rotation.z=Math.PI/8,i.receiveShadow=!0,e.add(i,a),this.hatches.push({lid:n,ring:r})}let i=dO.map(e=>new om({color:e,emissive:e,emissiveIntensity:.9,roughness:.5})),a=(...e)=>{let t=new hi;for(let[n,r,i,a,o]of e){let e=new W(n,r);e.position.set(i,a,o),e.castShadow=!0,t.add(e)}this.icons.push(t),this.offer.add(t)};a([new xu(1.3,1.1,.16),r,0,0,0],...[-.4,0,.4].map(e=>[new xu(1.36,.2,.3),i[0],0,e,0]),...[-.72,.72].map(e=>[new xu(.2,1.45,.4),r,e,0,0])),a([hO([[.15,.95],[-.55,-.12],[-.08,-.12],[-.2,-.95],[.55,.18],[.08,.18],[.5,.95]],.22),i[1],0,0,0]),a([hO([[-.75,-.7],[.75,-.7],[.5,.3],[-.5,.3]],.5),r,0,0,0],[new xu(1.3,.16,.66),i[2],0,-.4,0],[new Sp(.3,.1,8,20),i[2],0,.6,0]);let o=new Cu(1.25,1.1,4.2,20,1,!0),s=o.getAttribute(`position`),c=new Float32Array(s.count*3);for(let e=0;e<s.count;e++)c.fill(s.getY(e)>0?0:1,e*3,e*3+3);o.setAttribute(`color`,new io(c,3)),this.beam=new W(o,new ec({vertexColors:!0,fog:!1,transparent:!0,opacity:.3,depthWrite:!1,side:2,blending:2})),this.beam.position.y=2.1,this.offer.add(this.beam),this.offer.visible=!1,e.add(this.offer);let l=t.clone();l.emissive.set(0xffffff),l.emissiveMap=t.map,l.emissiveIntensity=.32;for(let t of[-1,1]){let n=new W(new xu(.3,C6.height,C6.half*2-.1),l);for(let e of[-.75,0,.75]){let t=new W(new xu(.42,.2,C6.half*2-.1),i[0]);t.position.y=e,n.add(t)}n.position.x=t*(_6.halfX-.12),n.castShadow=n.receiveShadow=!0,n.visible=!1,e.add(n),this.gates.push({slab:n,lift:0,shake:0})}let u=new om({color:2303531,roughness:.45,metalness:.6,emissive:dO[2],emissiveIntensity:.22});this.irons=new gl(new hp(.42,2),u,n),this.links=new gl(new Sp(.1,.035,5,8),u,n*fO);for(let t of[this.irons,this.links])t.frustumCulled=!1,t.castShadow=!0,t.visible=!1,e.add(t);this.drag=Array.from({length:n},()=>({x:0,z:0,on:!1}));let d=new So;d.setAttribute(`position`,new io(new Float32Array(210),3)),this.arcs=new cu(d,new Cl({color:0xd9c2ff,transparent:!0})),this.arcs.frustumCulled=!1,this.arcs.visible=!1,e.add(this.arcs)}ring(e,t){this.gates[e<0?0:1].shake=.4+.6*t}strike(e,t){this.jolt=.55,this.struck.set(e,1.1,t)}clear(){this.offer.visible=this.irons.visible=this.links.visible=this.arcs.visible=!1,this.jolt=0;for(let e of this.gates)e.lift=0,e.slab.visible=!1;for(let e of this.hatches)e.ring.emissive.setHex(0xe9e2d2),e.ring.emissiveIntensity=.18}update(e,t,n,r){this.clock+=r;let i=e.overload,a=i.age>=0;this.hatches.forEach((e,t)=>{let n=i.spot===t;e.ring.emissive.setHex(n?dO[i.kind]:0xe9e2d2),e.ring.emissiveIntensity=n?a?1.6:Math.sin(this.clock*26)>0?2.2:.2:.18});let o=i.spot<0?0:Math.min(1,(i.age+ib.arm)/ib.arm,(ib.stay-i.age)/50);this.offer.visible=o>0,o>0&&(this.offer.position.set(0,0,rb[i.spot].y),this.beam.material.color.setHex(dO[i.kind]),this.beam.material.opacity=.34*o*(a?1:.5),this.beam.scale.y=o,this.icons.forEach((e,t)=>{e.visible=t===i.kind,e.position.y=-1+2.7*o+Math.sin(this.clock*3)*.1,e.rotation.set(-.3,Math.sin(this.clock*1.8)*.5,0)})),this.gates.forEach((t,n)=>{let i=n?1:-1,a=+(a8(e,0)===i),o=+(e.power[a][0]>8);t.lift+=Math.sign(o-t.lift)*Math.min(Math.abs(o-t.lift),r*7),t.shake=Math.max(0,t.shake-r*4),t.slab.visible=t.lift>0,t.slab.position.y=-C6.height/2+t.lift*C6.height,t.slab.position.x=i*(_6.halfX-.12)+Math.sin(this.clock*90)*.08*t.shake});let s=!1;this.drag.forEach((n,r)=>{let i=e.players[r],a=!!i&&e.power[+!i.team][2]>0,o=this.dummy;if(a){s=!0;let e=t(r);n.on||(n.x=e.x-i.fx*1.3,n.z=e.z-i.fy*1.3),n.on=!0;let a=n.x-e.x,c=n.z-e.z,l=Math.hypot(a,c)||1,u=Math.max(.95,Math.min(1.45,l));n.x=e.x+a/l*u,n.z=e.z+c/l*u,o.position.set(n.x,.42,n.z),o.rotation.set(n.z*2.4,0,-n.x*2.4),o.scale.setScalar(1),o.updateMatrix(),this.irons.setMatrixAt(r,o.matrix);for(let t=0;t<fO;t++){let i=(t+.5)/fO;o.position.set(e.x+(n.x-e.x)*i*.75,.16+.12*Math.abs(i-.5),e.z+(n.z-e.z)*i*.75),o.rotation.set(t%2?Math.PI/2:0,Math.atan2(a,c)+Math.PI/2,0),o.updateMatrix(),this.links.setMatrixAt(r*fO+t,o.matrix)}}else{n.on=!1,o.position.set(0,-9,0),o.scale.setScalar(0),o.updateMatrix(),this.irons.setMatrixAt(r,o.matrix);for(let e=0;e<fO;e++)this.links.setMatrixAt(r*fO+e,o.matrix)}}),this.irons.visible=this.links.visible=s,s&&(this.irons.instanceMatrix.needsUpdate=this.links.instanceMatrix.needsUpdate=!0),this.jolt=Math.max(0,this.jolt-r);let c=g8(e)>=0;if(this.arcs.visible=c||this.jolt>0,this.arcs.visible&&r>0){let e=this.jolt>0,t=e?this.struck:n,r=e?1.35:.85,i=this.arcs.geometry.getAttribute(`position`),a=0;for(let e=0;e<pO;e++){let e=Math.random()*6.28,n=Math.random()*2-1,o=Math.sqrt(1-n*n),s=t.x,c=t.y,l=t.z;for(let u=1;u<=mO;u++){let d=u/mO*r,f=.16*r,p=t.x+Math.cos(e)*o*d+(Math.random()-.5)*f*2,m=Math.max(.05,t.y+n*d+(Math.random()-.5)*f*2),h=t.z+Math.sin(e)*o*d+(Math.random()-.5)*f*2;i.setXYZ(a++,s,c,l),i.setXYZ(a++,p,m,h),s=p,c=m,l=h}}i.needsUpdate=!0}}},_O={coin:0xffe08a,steel:0xe4ebf2},vO=(e,t=.2)=>new fp(new ef(e.map(e=>new V(...e))),{depth:t,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04,bevelSegments:1}).translate(0,0,-t/2),yO=e=>e.map(([e,t])=>[-e,t]).reverse(),bO=class{items=[];marks=[];clock=0;constructor(e,t){let n=new om({color:_O.coin,emissive:_O.coin,emissiveIntensity:.12,roughness:.4,metalness:.3}),r=new om({color:0xaab4bf,emissive:_O.steel,emissiveIntensity:.08,roughness:.45,metalness:.3}),i=new om({color:1382171,roughness:.6,metalness:.5}),a=(...e)=>{let t=new hi;for(let[n,r]of e){let e=new W(n,r);e.castShadow=!0,t.add(e)}return t},o=()=>a([new Cu(.72,.72,.16,6).rotateX(Math.PI/2),n],[new Cu(.34,.34,.24,6).rotateX(Math.PI/2),i]),s=a([vO([[-.8,.75],[0,.95],[.8,.75],[.7,-.35],[0,-.95],[-.7,-.35]]),r],[new xu(.14,1.35,.36),i]),c=e=>[[-.75,e-.45],[0,e+.3],[.75,e-.45],[.75,e-.05],[0,e+.7],[-.75,e-.05]],l=a([vO(c(.25)),r],[vO(c(-.55)),r]),u=[[.12,-.85],[.75,-.85],[.75,.2],[.95,.75],[.55,.45],[.35,.9],[.12,.45]],d=a([vO(u),r],[vO(yO(u)),r]);for(let t of[[o()],[s,l,d]]){let n=new hi,r=new ec({color:t.length>1?_O.steel:_O.coin,transparent:!0}),i=new W(new vp(1.28,1.42,6),r);i.rotation.x=-Math.PI/2,i.position.y=.04,n.add(i,...t),n.visible=!1,e.add(n),this.items.push({root:n,pad:r,shapes:t})}let f=new ec({color:_O.steel});for(let n=0;n<t;n++){let t=new W(new vp(1.3,1.48,6),f);t.rotation.x=-Math.PI/2,t.visible=!1,e.add(t),this.marks.push(t)}}clear(){for(let e of this.items)e.root.visible=!1;for(let e of this.marks)e.visible=!1}update(e,t,n,r){this.clock+=n,this.items.forEach((t,n)=>{let i=e.loot?.items[n];if(t.root.visible=!!i&&i.place>=0,!i||i.place<0)return;let{x:a,y:o}=l6[i.place],s=Math.min(1,(i.age+u6.arm)/u6.arm),c=u6.stay-i.age;t.root.position.set(a,0,o),t.root.rotation.y=r?-Math.PI/2:0;let l=c<120&&Math.sin(this.clock*22)<0;t.pad.opacity=l?.2:.9*s,t.shapes.forEach((e,t)=>{e.visible=!l&&(i.kind===-1||t===i.kind),e.scale.setScalar(s),e.position.y=.55*s+Math.sin(this.clock*3)*.06,i.kind===-1?e.rotation.set(-Math.PI/2+.5*Math.sin(this.clock*2.4),.5*Math.cos(this.clock*2.4),0):e.rotation.set(-Math.PI/2+.35,0,0)})}),this.marks.forEach((n,r)=>{let i=e.players[r];if(n.visible=!!i&&i.piece!==void 0&&!i.out,n.visible){let e=t(r);n.position.set(e.x,.03,e.z),n.rotation.z=this.clock*.8}})}},xO=class{canvas=document.getElementById(`wall`);size=``;wait=0;constructor(){addEventListener(`resize`,()=>{clearTimeout(this.wait),this.wait=window.setTimeout(()=>{document.body.dataset.screen===`title`&&this.show()},120)})}show(){let e=`${innerWidth}x${innerHeight}`;e!==this.size&&innerWidth&&innerHeight&&(this.size=e,this.paint(innerWidth,innerHeight))}paint(e,t){let n=Math.min(devicePixelRatio||1,1.5),r=e/t<=1.2,i=r?1:t/900,a=this.canvas;a.width=Math.round(e*n),a.height=Math.round(t*n);let o=a.getContext(`2d`,{willReadFrequently:!0});if(!o)return;o.scale(n,n);let s=7,c=()=>(s=s*16807%0x7fffffff)/0x7fffffff,l=r?e/2:e/5,u=r?t/4:t/3;o.fillStyle=`#96928b`,o.fillRect(0,0,e,t);for(let n=0;n*l<e-1;n++)for(let e=0;e*u<t-1;e++)o.fillStyle=`rgba(${c()>.5?`255,250,240`:`20,18,16`},${.03+c()*.07})`,o.fillRect(n*l,e*u,l,u);for(let n=0;n<240;n++){let n=c()*e,r=c()*t,a=(40+c()*190)*i,s=o.createRadialGradient(n,r,0,n,r,a),l=c()>.55?`30,27,24`:`255,250,238`;s.addColorStop(0,`rgba(${l},.05)`),s.addColorStop(1,`rgba(${l},0)`),o.fillStyle=s,o.fillRect(n-a,r-a,2*a,2*a)}for(let n=0;n<70;n++){let n=c()*e,r=80*i+c()*t*.6,a=Math.round(c()*3)*u,s=o.createLinearGradient(0,a,0,a+r);s.addColorStop(0,`rgba(35,30,26,.16)`),s.addColorStop(1,`rgba(35,30,26,0)`),o.fillStyle=s,o.fillRect(n,a,(2+c()*13)*i,r)}o.drawImage(this.coat(e,t,r,i,n,c),0,0,e,t);let d=o.getImageData(0,0,a.width,a.height),f=d.data;for(let e=0;e<f.length;e+=4){let t=(c()-.5)*22;f[e]+=t,f[e+1]+=t,f[e+2]+=t}o.putImageData(d,0,0),o.fillStyle=`rgba(15,13,12,.55)`;for(let n=1;n*l<e-2;n++)o.fillRect(n*l,0,2,t);for(let n=1;n*u<t-2;n++)o.fillRect(0,n*u,e,2);if(!r)for(let n=0;n<5;n++)for(let r=0;r<2;r++)for(let[a,s]of[[.14,.16],[.86,.16],[.14,.84],[.86,.84]]){let c=(n+a)*l,d=(r+s)*u;d>t*.06&&(c<e*.88||d>t*.4)||(o.beginPath(),o.arc(c,d,8*i,0,7),o.fillStyle=`#24211f`,o.fill(),o.beginPath(),o.arc(c,d+1.5*i,8*i,.3,2.8),o.strokeStyle=`rgba(255,250,240,.4)`,o.stroke())}o.fillStyle=`rgba(28,25,23,.5)`;for(let n=0;n<500;n++)o.beginPath(),o.arc(c()*e,c()*t,(.6+c()*2.2)*i,0,7),o.fill()}coat(e,t,n,r,i,a){let o=document.createElement(`canvas`),s=o.getContext(`2d`);o.width=Math.round(e*i),o.height=Math.round(t*i),s.scale(i,i),s.fillStyle=`rgba(255,170,0,.9)`;let c=n?[[0,.36],[1,.29],[1,1],[0,1]]:[[0,.53],[.5,.47],[.62,0],[1,0],[1,1],[0,1]];s.beginPath(),c.forEach(([n,r])=>s.lineTo(n*e,r*t)),s.fill(),s.globalCompositeOperation=`destination-out`;for(let n=0;n<900;n++){let n=a()*e,i=a()*t,o=(a()<.08?4+a()*9:.6+a()*2.4)*r;s.fillStyle=`rgba(0,0,0,${.4+a()*.6})`,s.beginPath();for(let e=0;e<7;e++)s.lineTo(n+Math.cos(e*.9)*o*(.5+a()),i+Math.sin(e*.9)*o*(.5+a()));s.fill()}s.strokeStyle=`rgba(0,0,0,.45)`;for(let n=0;n<46;n++){let n=a()*e,i=a()*t,o=(30+a()*160)*r;s.lineWidth=(.6+a()*1.6)*r,s.beginPath(),s.moveTo(n,i),s.lineTo(n+o,i-o*(.2+a()*.5)),s.stroke()}return o}},SO=matchMedia(`(prefers-reduced-motion: reduce)`),CO=[[7,-3.3,2.3,.4,`proud`],[1,-5.4,-.7,.45,`folded`],[8,-7.3,.9,.55,`fists`],[16,3.5,2.1,-.4,`folded`],[12,6,-.7,-.45,`proud`],[11,7.8,.9,-.55,`fists`]],wO=[[`AGR`,`Aggression`],[`ATT`,`Attack`],[`DEF`,`Defence`],[`SPD`,`Speed`],[`THR`,`Throwing`],[`POW`,`Power`],[`STA`,`Stamina`],[`INT`,`Intelligence`]],TO=class{stage;figures;ball;now=`title`;face=-1;wall=new xO;t=0;constructor(e,t,n){this.stage=e,this.figures=t,this.ball=n}get staged(){return this.now!==`match`}go(e,t){this.now=e,this.t=0,e!==`match`&&(this.stage.clean(),[0,1].forEach(e=>this.stage.updateShutter(e,0,!1,1)),[0,1,2].forEach(e=>this.stage.updateBreaker(e,-1,1))),document.body.dataset.screen=e,e===`title`&&this.wall.show(),this.stage.camera.up.set(0,1,0),this.stage.above(0),this.ball.scale.setScalar(this.staged?.55:1),this.figures.forEach((t,n)=>{t.root.visible=!this.staged||(e===`rival`?n===this.face:CO.some(e=>e[0]===n))}),e===`lineup`&&this.fill(t)}fill(e){let t=(t,n)=>{let r=e.squads[t].members;return Math.round(r.reduce((e,t)=>e+t.attr[n],0)/r.length)};document.getElementById(`stats`).innerHTML=wO.map(([e,n])=>{let r=t(0,e),i=t(1,e),a=e=>`${Math.max(4,(e-40)*2)}%`;return`<div class="${r>i?`win-a`:r<i?`win-b`:``}"><b>${r}</b><i><u style="width:${a(r)}"></u></i><span>${n}</span><i><u style="width:${a(i)}"></u></i><b>${i}</b></div>`}).join(``)}draw(e){if(this.now===`title`)return;this.t+=e;let t=this.stage.camera,n=1-Math.exp(-this.t*1.6),r=t.aspect>=1.2,i=t.aspect<1;if(this.now===`rival`)this.close(e);else{for(let[t,n,r,a,o]of CO){let s=this.figures[t],c=i?n*.44:n;s.root.position.set(c+Math.sign(n)*Math.exp(-this.t*5)*7,0,r),s.root.rotation.y=a,s.update(e,{pose:o})}this.ball.position.set(0,.3,5),this.stage.lens(t.aspect<1.65?39:34,i?.72:1.5),t.position.set(Math.sin(this.t*.25)*(i?.15:.4),2.5,16.6-n*(i?1.6:.4)),t.lookAt(0,r?2.75:i?.1:2.2,0)}this.stage.animate(e),this.stage.render()}close(e){let t=this.stage.camera,n=this.figures[this.face],r=SO.matches?1:1-Math.exp(-this.t*.9);if(!n)return;let i=t.aspect<1;n.root.position.set(i?.15:1.1,0,0),n.root.rotation.y=-.3,n.update(e,{pose:this.t>1.1?`fists`:`folded`}),this.ball.position.set(0,-5,0),this.stage.lens(i?21:34),t.position.set(-.3,1.25,7.4-r*1.9),t.lookAt(.1,i?.95:1.62,0)}},EO=e=>document.getElementById(e),ek=(e,t,n=``)=>{let r=document.createElement(e);return r.textContent=t,r.className=n,r},tk=e=>e.why===`guilty`?`Put ${e.over.name} on the crane, and is not finished.`:e.why===`heir`?`${e.from.name} put ${e.over.name} on the crane. This one takes it from here.`:e.why===`avenger`?`You put ${e.over.name} on the crane. This one wants a word.`:`Heard every word.`,nk=(e,t)=>e?`${t} ${e>0?`+`:`−`}${Math.abs(e)}`:``,rk=([e,t])=>[nk(e,`Hype`),nk(t,`Heat`)].filter(Boolean).join(`, `),ik=class{told;at=0;since=0;peek=!1;s;stick=new gD;constructor(e){this.told=e}show(e){this.s=e,this.since=performance.now(),this.stick.arm(),this.at=0,this.draw(),EO(`tale`).scrollTop=0}get items(){return[...document.querySelectorAll(`#tale-acts button`)]}draw(){let{s:e}=this,{first:t}=e,[n,r]=t.score,i=n9(e),a=t9(e);EO(`tale-title`).textContent=i?`BLOOD FEUD`:`NO BLOOD YET`,EO(`tale-news`).replaceChildren(ek(`p`,`${n===r?`Drawn`:n>r?`Won`:`Lost`} ${n}-${r} last time. ${e.squads[1].club} again.`),...t.hurt.map(e=>ek(`p`,`${e.man.name}, ${e.man.role}, carried off by ${e.by.name}.`,e.team?`theirs`:`ours`)),ek(`p`,i?`${i.man.name}: ${tk(i)}`:`Everybody walked off. Nobody has a score to settle, unless you ask for it.`,`foe`)),EO(`tale-ask`).textContent=`WHAT DO YOU TELL THE PRESS?`,EO(`tale-acts`).replaceChildren(...Object.keys(b7).map(t=>{let n=ek(`button`,``),r=b7[t],i=n9(e,t),o=c9(e,t).heat;return n.dataset.tone=t,n.append(ek(`b`,t),ek(`q`,r.quote(a,f9(e)?.name)),ek(`span`,`Now: ${rk(r.now)}`),ek(`span`,`Promise: ${r.promise(a,f9(e)?.name)}.`),ek(`small`,`Kept: ${rk(r.kept)}. Broken: ${rk(r.broken)}.`),ek(`em`,i?`${i.man.name} comes ${o>75?`again and again`:o>50?`for you`:`now and then`}.`:`Nobody comes for you.`)),n.onclick=()=>{this.peek?(this.peek=!1,this.go(this.items.indexOf(n))):this.ready&&(this.told.press(),this.told.speak(t))},n})),this.items.forEach((e,t)=>{e.onpointerdown=n=>{this.peek=n.pointerType!==`mouse`&&this.at!==t&&!!e.dataset.tone},e.onpointermove=e=>{e.pointerType===`mouse`&&this.go(t)},e.onfocus=()=>this.go(t)}),this.mark()}gauges(){let{s:e}=this,t=this.items[this.at]?.dataset.tone,n=s9(e),r=t?c9(e,t):n,i=(e,t,n,r)=>{let i=ek(`div`,``,e===`HEAT`?`heat`:``),a=ek(`i`,``);return a.style.setProperty(`--now`,`${Math.min(t,n)}%`),a.style.setProperty(`--next`,`${Math.max(t,n)}%`),a.dataset.down=String(n<t),i.append(ek(`b`,e),ek(`strong`,t===n?String(t):`${t} → ${n}`),a,ek(`span`,r)),i},a=r.hype>=75,o=r.heat>75;EO(`tale-gauges`).replaceChildren(i(`CROWD HYPE`,n.hype,r.hype,e.away?`Your crowd, at your next home match`:a?`The crowd carries you: breath back faster, easier Link-Ups`:`From 75, the crowd carries your men`),i(`HEAT`,n.heat,r.heat,o?`Bad blood: men break more easily, on both sides`:`Above 75, men break more easily`))}get ready(){return performance.now()-this.since>450}mark(){this.items.forEach((e,t)=>e.classList.toggle(`on`,t===this.at)),this.items[this.at]?.focus({preventScroll:!0}),this.items[this.at]?.scrollIntoView({block:`nearest`}),this.gauges()}go(e){e===this.at||e<0||e>=this.items.length||(this.at=e,this.told.tick(),this.mark())}act(e){let t=this.items.length;e===`back`?this.told.leave():e===`ok`?this.items[this.at]?.click():this.go((this.at+(e===`up`||e===`left`?t-1:1))%t)}key(e){let t=hD(e);t&&this.act(t)}pad(e,t){let n=this.stick.read(e,t);n&&this.act(n)}},ak={radius:48,dead:.18,sprint:1.25},ok=[`fire`,`strike`,`curve`,`link`];function sk(e,t){let n=Math.hypot(e,t)/ak.radius;if(n<ak.dead)return{x:0,y:0,sprint:!1};let r=Math.min(1,n)/(n*ak.radius);return{x:e*r,y:t*r,sprint:n>=ak.sprint}}function ck(e,t){let n=Object.entries(t),r=([,t])=>Math.hypot(e.x-t.x,e.y-t.y)/t.r;return n.filter(e=>e[0]===`fire`||e[0]===`strike`||r(e)<=1.2).reduce((e,t)=>r(t)<r(e)?t:e)[0]}var lk=class e{known;at=0;done=0;seen=0;was=!1;static LINES=[`Left thumb: slide to run`,`Right thumb: PASS with the ball, TACKLE without`,`Hold SHOOT for power. Without the ball, it slides`];constructor(e=!1){this.known=e}get line(){return this.known?``:e.LINES[this.at]}step(t){if(this.known)return!1;let n=!!t.fire&&!this.was;return this.was=!!t.fire,this.seen++,this.done+=this.at===0?+(!!t.x||!!t.y):this.at===1?30*n:4*!!t.strike,(this.done>=60||this.seen>900)&&(this.done=this.seen=0,++this.at>=e.LINES.length)?this.known=!0:!1}},uk=e=>document.getElementById(e),dk=class{told;on=!1;tapped=new Set;thumbs=new Map;lessons=new lk((()=>{try{return!!localStorage.getItem(`pure-brutalism-taught-2`)}catch{return!1}})());stick=-1;from={x:0,y:0};to={x:0,y:0};shown=``;constructor(e){this.told=e,this.set(matchMedia(`(pointer: coarse)`).matches),addEventListener(`pointerdown`,e=>{e.pointerType===`touch`&&this.set(!0)},!0),addEventListener(`keydown`,()=>this.set(!1),!0);let t=uk(`thumb-left`),n=uk(`thumb-right`);t.addEventListener(`pointerdown`,n=>{this.stick>=0||(n.preventDefault(),t.setPointerCapture(n.pointerId),e.any(),this.stick=n.pointerId,this.from=this.to={x:n.clientX,y:n.clientY},this.show())}),t.addEventListener(`pointermove`,e=>{if(e.pointerId!==this.stick)return;this.to={x:e.clientX,y:e.clientY};let t=this.to.x-this.from.x,n=this.to.y-this.from.y,r=Math.hypot(t,n),i=ak.radius*1.5;r>i&&(this.from={x:this.to.x-t/r*i,y:this.to.y-n/r*i}),this.show()});let r=e=>{e.pointerId===this.stick&&(this.stick=-1,this.show())};t.addEventListener(`pointerup`,r),t.addEventListener(`pointercancel`,r),n.addEventListener(`pointerdown`,t=>{t.preventDefault(),n.setPointerCapture(t.pointerId),e.any(),this.press(t,ck({x:t.clientX,y:t.clientY},this.keys()))});let i=e=>{this.thumbs.delete(e.pointerId),this.light()};n.addEventListener(`pointerup`,i),n.addEventListener(`pointercancel`,i);for(let e of[t,n])e.addEventListener(`contextmenu`,e=>e.preventDefault());addEventListener(`blur`,()=>this.drop())}set(e){this.on!==e&&(this.on=e,document.body.classList.toggle(`touch`,e),e||this.drop(),this.told.mode())}keys(){return Object.fromEntries(ok.filter(e=>e===`fire`||e===`strike`||uk(`t-${e}`).classList.contains(`lit`)).map(e=>{let t=uk(`t-${e}`).getBoundingClientRect();return[e,{x:t.x+t.width/2,y:t.y+t.height/2,r:t.width/2}]}))}press(e,t){this.thumbs.set(e.pointerId,t),this.tapped.add(t),this.light()}light(){let e=[...this.thumbs.values()];for(let t of ok)uk(`t-${t}`).classList.toggle(`down`,e.includes(t))}show(){let e=uk(`stick`),t=this.stick>=0,n=ak.radius,r=this.to.x-this.from.x,i=this.to.y-this.from.y,a=Math.hypot(r,i)||1,o=Math.min(1,n*ak.sprint/a);e.classList.toggle(`live`,t),e.classList.toggle(`sprint`,t&&sk(r,i).sprint),e.style.transform=t?`translate(${this.from.x}px, ${this.from.y}px)`:``,e.style.left=t?`0`:``,e.style.top=t?`0`:``,e.style.bottom=t?`auto`:``,e.firstElementChild.style.transform=t?`translate(${r*o}px, ${i*o}px)`:``}read(){if(!this.on)return;let e=new Set([...this.thumbs.values(),...this.tapped]);this.tapped.clear();let t={...this.stick>=0?sk(this.to.x-this.from.x,this.to.y-this.from.y):{},fire:e.has(`fire`),strike:e.has(`strike`),curve:e.has(`curve`),link:e.has(`link`)};if(!uk(`teach`).hidden&&this.lessons.step(t))try{localStorage.setItem(`pure-brutalism-taught-2`,`1`)}catch{}return t}drop(){this.tapped.clear(),this.thumbs.clear(),this.stick=-1,this.light(),this.show()}teach(e){let t=uk(`teach`),n=e?this.lessons.line:``;t.textContent!==n&&(t.textContent=n),t.hidden=!n}label(e,t,n,r){let i=`${e}|${t}|${n}|${r}`;i!==this.shown&&(this.shown=i,uk(`t-fire`).textContent=e,uk(`t-strike`).textContent=t,uk(`t-curve`).classList.toggle(`lit`,n),uk(`t-link`).textContent=r||`Link-Up`,uk(`t-link`).classList.toggle(`lit`,!!r))}},fk={heal:300,fit:600,sign:900,transfer:1500},pk={door:300,seat:3,rivalry:150,goal:40,hurt:50,late:100,win:200,promise:100,last:30};function mk(e,t,n=r9){let r=e.goals[0]+e.goals[1],i=e.turn,a=[[`door`,1,pk.door+pk.seat*(n.hype-r9.hype)],[`goal`,r,r*pk.goal],[`hurt`,e.hurt.length,e.hurt.length*pk.hurt]];n.heat>75&&a.push([`rivalry`,1,pk.rivalry]),i&&i.half>1&&i.left<=pk.last&&a.push([`late`,1,pk.late]),e.score[t]>e.score[1-t]&&a.push([`win`,1,pk.win]),!t&&e.said?.kept&&a.push([`promise`,1,pk.promise]);let o=e.coins?.[t]??0;return a.push([`coins`,o,o*100]),a.filter(e=>e[2])}var hk=e=>e.reduce((e,t)=>e+t[2],0),gk=e=>[...a6[e].members,...a6[e].bench,...i6,...e?[o6[e-1].boy]:o6.map(e=>e.man)];function _k(e,t){let n=[...a6[t].members,...a6[t].bench],r=o6[t-1];r&&(n[r.was-1]={...r.man,number:r.was});for(let r of e.buys)if(r.club===t&&r.deal===`sign`){let e=n.findIndex(e=>e.number===r.out),t=i6.find(e=>e.number===r.number);e>=0&&t&&(n[e]={...t,home:n[e].home})}else if(r.deal===`transfer`){let e=o6[r.number-21],[i,a]=t?[t===r.number-20?e.was:-1,e.boy]:[r.out,t6(e.man)],o=n.findIndex(e=>e.number===i);o>=0&&(n[o]={...a,home:n[o].home,star:!1})}let i=e.buys.filter(e=>e.club===t&&e.deal===`fit`).map(e=>e.number);return n.map(e=>i.includes(e.number)?t6(e):e)}function vk(e){let t=e.day%5;if(e.day>10||e.day<10&&t>2)return;let n=T7(e.seed+401+t)()<.5,r=e.day<10?t+(e.day>=5===n?0:3):6;return e.buys.some(e=>e.deal===`sign`&&e.number===i6[r].number)?void 0:i6[r]}var yk=[3,4],bk=e=>yk.includes(e.day),xk=e=>bk(e)?o6.map((e,t)=>({club:t+1,man:e.man,was:e.was})).filter(t=>!e.buys.some(e=>e.deal===`transfer`&&e.number===t.man.number)):[];function Sk(e,t,n,r,i){let a=_k(e,t),o=a.find(e=>e.number===r),s=e.men[t][r];if(n===`sign`||n===`transfer`){let o=n===`sign`?vk(e):t?void 0:xk(e).find(e=>e.man.number===r)?.man;if(o?.number!==r)return`gone`;let s=a.findIndex(e=>e.number===i);if(i!==void 0&&s<=0)return s?`gone`:`keeper`;if(s>0&&n===`transfer`&&a[s].star)return`hero`;if(s>0&&a.filter(e=>s6(e===a[s]?o:e,a6[t])).length<ij.twelve)return`quota`}else if(!o)return`gone`;else if(n===`heal`){if(!s.miss)return`needless`;if(s.healed)return`done`}else if(o.implant)return`done`;return e.purse[t]<fk[n]?`money`:void 0}function Ck(e,t,n,r,i){let a=n===`sign`||n===`transfer`;if(Sk(e,t,n,r,i)||a&&i===void 0)return!1;let o=e.men[t];if(e.purse[t]-=fk[n],e.buys.push({day:e.day,club:t,deal:n,number:r,...a&&{out:i}}),n===`heal`){let e=o[r];e.miss--,e.miss?e.healed=!0:(e.grave=!1,delete e.healed)}if(n===`transfer`){let t=r-20,{was:n}=o6[t-1],a=e.men[t];e.purse[0]+=400,e.purse[t]+=fk.transfer,delete o[i],o[r]=a[n],delete a[n],a[r]={energy:100,miss:0,grave:!1}}return n===`sign`&&(delete o[i],o[r]={energy:100,miss:0,grave:!1}),a&&!t&&e.nine&&(e.nine=e.nine.map(e=>e===i?r:e)),!0}function wk(e,t){let n=e.men[t];return _k(e,t).slice(1).filter(e=>!e.star&&e.number!==o6[t-1]?.was).sort((e,t)=>n[t.number].miss-n[e.number].miss||n[e.number].energy-n[t.number].energy)[0].number}function Tk(e,t){let n=()=>_k(e,t).slice(0,9),r=_k(e,t).slice(9).filter(n=>!e.men[t][n.number].miss),i=n().filter(n=>e.men[t][n.number].miss&&(n.star||!r.some(e=>e.role===n.role))).sort((n,r)=>e.men[t][n.number].miss-e.men[t][r.number].miss);for(let n of i)Ck(e,t,`heal`,n.number);for(let r of n().sort((e,t)=>Number(!!t.star)-Number(!!e.star)||Ek.indexOf(e.role)-Ek.indexOf(t.role)||e.number-t.number)){let i=n().filter(e=>e.implant);i.length<3+Math.floor(e.day/3)&&!e.men[t][r.number].miss&&(i.length>=3||!i.some(e=>e.role===r.role))&&Ck(e,t,`fit`,r.number)}}var Ek=[`Striker`,`Enforcer`,`Goalkeeper`,`Disruptor`,`Tank`,`Playmaker`],eA=e=>e.purse===void 0&&e.buys===void 0?{...e,purse:pA.map(()=>0),buys:[]}:e;function tA(e){if(!Array.isArray(e.purse)||e.purse.length!==pA.length||!e.purse.every(e=>Number.isInteger(e)&&e>=0)||!Array.isArray(e.buys))return!1;let t=a6.map(e=>[...e.members,...e.bench].map(e=>e.number)),n=new Set,r=new Set,i=0;return e.buys.every(a=>{if(!a||!Number.isInteger(a.day)||a.day<i||a.day>e.day||!pA.includes(a.club)||!Object.hasOwn(fk,a.deal))return!1;i=a.day;let o=t[a.club],s=`${a.club}/${a.number}`;if(a.deal===`transfer`){let e=o6[a.number-21],r=o.indexOf(a.out),i=e?t[a.number-20].indexOf(e.was):-1;return a.club||!yk.includes(a.day)||r<1||i<0?!1:(o[r]=a.number,t[a.number-20][i]=a.number,n.add(s),!0)}if(a.deal!==`sign`)return!o.includes(a.number)||a.out!==void 0||a.deal===`fit`&&n.has(s)?!1:(a.deal===`fit`&&n.add(s),!0);let c=o.indexOf(a.out);return c<1||r.has(a.number)||!i6.some(e=>e.number===a.number)?!1:(r.add(a.number),o[c]=a.number,!0)})}var nA={first:8,bench:5,signed:0,full:12};function rA(e,t,n,r){let i=Math.max(n,r),a=i>20?nA.bench:i>12?nA.signed:i>a6[t].members.length?nA.bench:nA.first,o=e.results.filter(e=>{let i=e.clubs.indexOf(t);return i>=0&&n in e.spent[i]&&r in e.spent[i]}).length;return Math.min(nA.full,a+o)}function iA(e,t,n){let r=0,i=0;return n.forEach((a,o)=>n.slice(o+1).forEach(n=>{r+=rA(e,t,a,n),i++})),Math.round(r/(i*nA.full)*100)}function aA(e,t,n,r,i=`sign`){let a=structuredClone(e);return a.purse[t]=fk[i],Ck(a,t,i,n,r),cj(a,t,t?void 0:a.nine).chemistry}var oA={keep:.7,win:8,loss:-8,goal:2,move:2,blow:5,goals:5,moves:4,blows:2},sA=(e,t,n)=>t<10?bA(t).find(e=>e.includes(n))[0]:ej(e)[0].club,cA=(e,t,n)=>e.said&&!n?b7[e.said.tone].now[t]+b7[e.said.tone][e.said.kept?`kept`:`broken`][t]:0;function lA(e,t,n,r=e.day){let i=e.results.filter(e=>e.day<r&&e.clubs.includes(t)&&e.clubs.includes(n)).pop();return i?i9(i9(r9.heat+o9(i.hurt.length))+cA(i,1,0)):r9.heat}function uA(e,t,n=e.day){let r=r9.hype;for(let i of e.results)if(i.day<n&&i.clubs.includes(t)){let n=i.clubs[0]===t?0:1,a=i.score[n]-i.score[1-n],o=i9(lA(e,i.clubs[0],i.clubs[1],i.day)+(i.said?b7[i.said.tone].now[1]:0))>75?i.hurt.filter(e=>e.team!==n).length:0;r=i9(r9.hype+(r-r9.hype)*oA.keep+(a>0?oA.win:a<0?oA.loss:0)+oA.goal*Math.min(oA.goals,i.goals[n])+oA.move*Math.min(oA.moves,i.moves?.[n]??0)+oA.blow*Math.min(oA.blows,o)+cA(i,0,n))}return Math.round(r)}function dA(e,t,n=e.day,r){let i=sA(e,n,t[0]),[a,o]=r&&t.includes(0)?b7[r].now:[0,0];return{home:i,hype:i9(uA(e,i,n)+(i?0:a)),heat:i9(lA(e,t[0],t[1],n)+o)}}var fA={breath:1.25,link:.75,room:1.15},pA=[0,1,2,3,4,5],mA=pA.slice(1),hA={played:40,spared:70},gA={light:1,grave:2},_A=()=>({energy:100,miss:0,grave:!1}),vA=e=>({seed:e|0,day:0,results:[],purse:pA.map(()=>600),buys:[],men:pA.map(e=>Object.fromEntries([...a6[e].members,...a6[e].bench].map(e=>[e.number,_A()])))}),yA=e=>{let t=vA(e);for(let e of mA)Tk(t,e);return t};function bA(e){let t=t=>1+(e+t+5)%5,n=e>=5,r=(e,t)=>n?[t,e]:[e,t];return[e%2?[t(0),0]:[0,t(0)],r(t(1),t(-1)),r(t(-2),t(2))]}var xA=e=>{let[t,n]=SA(e)[0];return t||n},SA=e=>{if(e.day<10)return bA(e.day);let[t,n]=ej(e);return[[t.club,n.club]]},CA=e=>e.day===10,wA=e=>e.day>10,TA=e=>!wA(e)&&SA(e)[0].includes(0),EA=e=>{let t=pA.map(e=>({club:e,played:0,won:0,drawn:0,lost:0,scored:0,against:0,points:0}));for(let n of e)for(let e of[0,1]){let r=t[n.clubs[e]],i=n.score[e],a=n.score[1-e];r.played++,r.scored+=i,r.against+=a,i>a?(r.won++,r.points+=3):i===a?(r.drawn++,r.points++):r.lost++}return t};function ej(e){let t=e.results.filter(e=>e.day<10),n=EA(t),r=T7(e.seed^20973),i=pA.map(r),a=(e,t)=>e.points===t.points&&e.scored-e.against===t.scored-t.against&&e.scored===t.scored,o=e=>{let r=n.filter(t=>a(e,t)).map(e=>e.club);return EA(t.filter(e=>e.clubs.every(e=>r.includes(e))))[e.club].points};return[...n].sort((e,t)=>t.points-e.points||t.scored-t.against-(e.scored-e.against)||t.scored-e.scored||o(t)-o(e)||i[t.club]-i[e.club])}function tj(e,t){let n=e.men[t],r=_k(e,t),i=r.filter(e=>n[e.number].miss>0).sort((e,t)=>Number(n[t.number].grave)-Number(n[e.number].grave)||n[t.number].miss-n[e.number].miss||e.number-t.number);return Object.fromEntries(r.map(e=>[e.number,n[e.number].miss?i.indexOf(e)>=3?`forced`:n[e.number].grave?`grave`:`light`:`fit`]))}var nj=(e,t)=>Object.keys(e.attr).reduce((n,r)=>n+Math.abs(e.attr[r]-t.attr[r]),e.role===t.role?-1e3:0);function rj(e,t){let n=tj(e,t),r=e.men[t],i=_k(e,t),a=i.slice(0,9),o=i.filter(e=>n[e.number]===`fit`||n[e.number]===`forced`),s=o.filter(e=>!a.includes(e)),c=e=>s.reduce((t,n)=>t&&nj(e,t)<=nj(e,n)?t:n,void 0),l=e=>(s.splice(s.indexOf(e),1),e),u=a.map(e=>o.includes(e)?e:l(c(e)));for([...u].sort((e,t)=>r[e.number].energy-r[t.number].energy).forEach(e=>{let t=s.filter(t=>t.role===e.role).sort((e,t)=>r[t.number].energy-r[e.number].energy)[0];t&&r[t.number].energy-r[e.number].energy>=25&&(u[u.indexOf(e)]=l(t),s.push(e))});u.filter(e=>s6(e,a6[t])).length<aj(e,t);){let e=s.filter(e=>s6(e,a6[t])),n=u.slice(1).filter(e=>!s6(e,a6[t])).flatMap(t=>e.map(e=>({p:t,q:e,far:nj(t,e)}))).sort((e,t)=>e.far-t.far)[0];if(!n)break;u[u.indexOf(n.p)]=l(n.q),s.push(n.p)}return u.map(e=>e.number)}var ij={twelve:4,nine:2},aj=(e,t)=>{let n=tj(e,t);return Math.min(ij.nine,_k(e,t).filter(e=>s6(e,a6[t])&&(n[e.number]===`fit`||n[e.number]===`forced`)).length)},oj=(e,t,n)=>_k(e,t).filter(e=>s6(e,a6[t])&&(!n||n.includes(e.number))).length,sj=(e,t,n)=>{let r=tj(e,t);return n.length===9&&new Set(n).size===9&&n.every(e=>r[e]&&r[e]!==`grave`)&&oj(e,t,n)>=aj(e,t)};function cj(e,t,n){let r=n&&sj(e,t,n)?n:rj(e,t),i=tj(e,t),a=a6[t],o=_k(e,t),s=n=>({...n,energy:e.men[t][n.number].energy,hurt:i[n.number]!==`fit`}),c=r.map((e,t)=>{let n=o.find(t=>t.number===e);return s({...n,home:a.members[t].home,role:t?n.role:`Goalkeeper`})});if(!c.some(e=>e.star)){let e=c.findIndex(e=>e.role===`Striker`);e>=0&&(c[e]={...c[e],star:!0})}return{...a,chemistry:iA(e,t,r),members:c,bench:o.filter(e=>!r.includes(e.number)&&(i[e.number]===`fit`||i[e.number]===`forced`)).map(s)}}function lj(e,t){let n=t[1]===0?[0,t[0]]:t;return{clubs:n,squads:[cj(e,n[0],n[0]?void 0:e.nine),cj(e,n[1])]}}var uj=(e,t)=>Math.floor(T7(e.seed+e.day*977+t*7919)()*1e9),dj=()=>({...S7(),spent:[{},{}],scorers:[],moves:[0,0],coins:[0,0]});function fj(e,t){let n=Math.sign(e.score[0]-e.score[1]),r=Math.sign(t.score[0]-t.score[1]),i;C7(e,t);for(let n of t.players)n.out||(e.spent[n.team][n.number]=Math.round(n.energy));for(let n of t.events){if(n.type===`goal`){let r=t.players[n.by],a=r?.team===n.team?r:void 0;if(i={how:`goal`,by:a?.number,from:n.team},a){let t=e.scorers.find(e=>e.team===a.team&&e.number===a.number);t?t.goals++:e.scorers.push({team:a.team,number:a.number,goals:1})}}n.type===`link`&&n.move===`made`&&e.moves&&e.moves[n.team]++,n.type===`loot`&&n.move===`taken`&&n.kind===-1&&e.coins&&e.coins[n.team]++,n.type===`injury`&&(i={how:`injury`,by:t.players[n.by].number,from:n.team})}r!==n&&(e.turn={half:t.half,left:Math.ceil(t.clock/60),team:r>0?0:r<0?1:-1,...i??{how:`pylon`,from:r>n?0:1}})}function pj(e,t=e.seed){let n=i8(t,e.squads);return n.mood=e.mood,n.grudge=e.grudge&&{...e.grudge},n.golden=e.golden,e.coins!==void 0&&(n.loot=d6(e.coins)),n}function mj(e){let t=pj(e),n=dj();for(;t.phase!==`over`;)g7(t),fj(n,t);return n}function hj(e,t){let n=t?void 0:gj(e),{clubs:r,squads:i}=lj(e,SA(e)[t]),a=function(e,t,n){let r=dA(e,t,e.day,n);return r.hype>=75||r.heat>75?{...l9(r),...r.hype>=75&&fA,team:r.home===t[0]?0:1}:void 0}(e,r,e.tone),o={seed:uj(e,t),golden:CA(e),coins:!CA(e)};return n?{...o,...d9(n),mood:a}:{...o,squads:i,mood:a}}function gj(e){if(e.day<5||!TA(e))return;let{clubs:t,squads:n}=lj(e,SA(e)[0]),r=e.results.filter(e=>e.clubs[0]===0&&e.clubs[1]===t[1]).pop();if(r)return{first:r,squads:n,tone:e.tone,gauges:{hype:uA(e,0),heat:lA(e,0,t[1])},away:dA(e,t).home!==0}}var _j=e=>!CA(e)&&!e.tone&&!!gj(e),vj=(e,t)=>Math.min(100,e+t),yj=(e,t,n)=>{e.mine={...t,said:function(e,t){let n=gj(e);if(n?.tone)return n.second=t,{tone:n.tone,kept:p9(n),promise:b7[n.tone].promise(t9(n),f9(n)?.name),line:h9(n)}}(e,t),day:e.day,clubs:lj(e,SA(e)[0]).clubs,played:n}};function bj(e,...t){let n=[],r=SA(e),i=T7(e.seed+e.day*31+5);e.mine&&n.push(e.mine),t.forEach((t,i)=>n.push({...t,day:e.day,clubs:r[i+ +!!e.mine],played:!1}));for(let e of n)for(let t of e.hurt)t.grave=i()>=w7;for(let t of pA){let r=n.find(e=>e.clubs.includes(t)),i=r&&(r.clubs[0]===t?0:1);for(let[n,a]of Object.entries(e.men[t])){let e=r&&r.spent[i][+n];a.energy=e===void 0?vj(a.energy,hA.spared):vj(e,hA.played),a.miss=Math.max(0,a.miss-1),a.miss||(a.grave=!1,delete a.healed);let t=r?.hurt.find(e=>e.team===i&&e.man.number===+n);t&&(delete a.healed,a.grave=t.grave||a.grave&&a.miss>0,a.miss=Math.max(a.miss,t.grave?gA.grave:gA.light))}}for(let t of n)for(let n of[0,1])e.purse[t.clubs[n]]+=hk(mk(t,n,dA(e,t.clubs,t.day,t.said?.tone)));if(e.results.push(...n),e.day++,delete e.mine,delete e.nine,delete e.tone,!wA(e))for(let t of mA)Tk(e,t)}function xj(e){let t=e.results[e.results.length-1],[n,r]=t.score;return n===r?ej(e)[0].club:t.clubs[n>r?0:1]}function Sj(e){let t=e.results[e.results.length-1],n=xj(e),r=ej(e).findIndex(e=>!e.club),i=e=>{let t=new Map;for(let n of e){let e=`${n.club}/${n.number}`,r=t.get(e);if(r)r.count+=n.count;else{let r=gk(n.club).find(e=>e.number===n.number);t.set(e,{club:n.club,man:{name:r.name,number:r.number,role:r.role},count:n.count})}}return[...t.values()].sort((e,t)=>t.count-e.count)},a=i(e.results.flatMap(e=>e.scorers.map(t=>({club:e.clubs[t.team],number:t.number,count:t.goals})))),o=i(e.results.flatMap(e=>e.hurt.map(t=>({club:e.clubs[t.team],number:t.man.number,count:1})))),s=a.find(e=>!e.club),c=e=>e?.man.name.toUpperCase()??`NOBODY`,l=e=>`${e} ${e===1?`GOAL`:`GOALS`}`,u=`${Math.max(...t.score)}-${Math.min(...t.score)}`,d=a6[n].short,f=t.score[0]===t.score[1],p=n?t.clubs.includes(0)?`ONE MATCH SHORT: ${d} ${f?`KEEP THE CUP`:`WIN THE FINAL ${u}`}`:s?`${l(s.count)} FROM ${c(s)}, AND STILL ${[`FIRST`,`SECOND`,`THIRD`,`FOURTH`,`FIFTH`,`LAST`][r]}. ${d} ARE CHAMPIONS`:`NOT ONE GOAL ALL SEASON. ${d} ARE CHAMPIONS`:`${c(s)} AND THE BOILERMEN TAKE IT ALL${f?``:`, ${u}`}`;return{champion:n,scorer:a[0],broken:o[0],line:p}}function Cj(e){try{let t=eA(JSON.parse(e??``)),n=e=>Number.isInteger(e),r=(e,t)=>Array.isArray(e)&&e.length===2&&e.every(t),i=e=>n(e)&&e>=0&&e<pA.length,a=(e,t)=>{let n=e;return gk(t).some(e=>e.number===n.number&&e.name===n.name)},o=e=>n(e.day)&&r(e.clubs,i)&&e.clubs[0]!==e.clubs[1]&&r(e.score,n)&&r(e.goals,n)&&n(e.star)&&[e.moves,e.coins].every(e=>e===void 0||r(e,e=>n(e)&&e>=0))&&typeof e.played==`boolean`&&r(e.spent,e=>!!e&&typeof e==`object`&&Object.values(e).every(e=>n(e)&&e>=0&&e<=100))&&Array.isArray(e.scorers)&&e.scorers.every(t=>(t.team===0||t.team===1)&&n(t.goals)&&gk(e.clubs[t.team]).some(e=>e.number===t.number))&&Array.isArray(e.hurt)&&e.hurt.every(t=>(t.team===0||t.team===1)&&typeof t.grave==`boolean`&&typeof t.starter==`boolean`&&a(t.man,e.clubs[t.team])&&a(t.by,e.clubs[1-t.team]))&&(e.turn===void 0||[1,2,3].includes(e.turn.half)&&n(e.turn.left)&&[0,1].includes(e.turn.from)&&[-1,0,1].includes(e.turn.team)&&[`goal`,`injury`,`pylon`].includes(e.turn.how)&&(e.turn.by===void 0||n(e.turn.by)))&&(e.said===void 0||Object.hasOwn(b7,e.said.tone)&&typeof e.said.kept==`boolean`&&typeof e.said.promise==`string`&&typeof e.said.line==`string`);return!(tA(t)&&n(t.seed)&&n(t.day)&&t.day>=0&&t.day<=11&&Array.isArray(t.results)&&t.results.every(o)&&t.results.length===Math.min(t.day,10)*(pA.length/2)+ +(t.day>10)&&Array.isArray(t.men)&&t.men.length===pA.length&&pA.every(e=>_k(t,e).every(r=>{let i=t.men[e][r.number];return n(i.energy)&&i.energy>=0&&i.energy<=100&&n(i.miss)&&i.miss>=0&&i.miss<=gA.grave&&typeof i.grave==`boolean`&&(i.healed===void 0||i.healed===!0)})))||t.mine&&(!o(t.mine)||t.mine.day!==t.day)||t.tone!==void 0&&!(Object.hasOwn(b7,t.tone)&&t.day>=5&&t.day<10)||t.nine&&!(Array.isArray(t.nine)&&sj(t,0,t.nine))?void 0:{seed:t.seed,day:t.day,men:t.men,results:t.results,nine:t.nine,mine:t.mine,tone:t.tone,purse:t.purse,buys:t.buys}}catch{}}var wj={last:0};function Tj(e){let t=performance.now(),n=e=>(wj.last=Math.round(performance.now()-t),e),r=()=>new Promise(t=>setTimeout(()=>t(n(mj(e))),60)),i;try{i=new Worker(new URL(new URL(`simulate.worker-BszANoYS.js`,import.meta.url).href,``+import.meta.url),{type:`module`})}catch{return r()}return new Promise((t,r)=>{i.onmessage=e=>t(n(e.data)),i.onerror=r,i.postMessage(e)}).catch(r).finally(()=>i.terminate())}var Ej=e=>document.getElementById(e),Y=(e,t=``,n=``)=>{let r=document.createElement(e);return r.textContent=t,r.className=n,r},eM=(e,t)=>gk(e).find(e=>e.number===t)?.name??`Number ${t}`,tM=(e,t)=>(e.dataset.club=String(t),e),nM=e=>`${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}`,rM=(e,t)=>e.scorers.filter(e=>e.team===t).sort((e,t)=>t.goals-e.goals).map(n=>`${eM(e.clubs[t],n.number)}${n.goals>1?` ×${n.goals}`:``}`).join(`, `);function iM(e){let t=e.turn;if(!t)return`Nobody ever led.`;let n=t.by===void 0?``:eM(e.clubs[t.from],t.by),r=`${nM(t.left)} left in ${[`the first half`,`the second half`,`overtime`][t.half-1]}`;return`${t.how===`goal`?n?`${n} scores`:`A loose ball goes in`:t.how===`injury`?`${n||`A tackle`} puts a man on the crane`:`${a6[e.clubs[t.from]].short} score off a pylon`}, ${r}: ${t.team<0?`all level`:`${a6[e.clubs[t.team]].short} in front for good`}.`}var aM=e=>e.toLocaleString(`en-US`),oM=(e,t,n)=>`${e} ${e===1?t:n}`,sM={door:()=>`Gate`,goal:e=>oM(e,`goal`,`goals`),hurt:e=>oM(e,`man carried off`,`men carried off`),late:()=>`Decided in the last 30 seconds`,win:()=>`Win`,promise:()=>`Promise kept`,rivalry:()=>`Rivalry Night`,coins:e=>`${oM(e,`coin`,`coins`)} picked up`},cM={money:`Not enough credits`,done:``,needless:`Not hurt`,keeper:`The keeper stays`,gone:`Not available`,hero:`The crowd would riot`,quota:`Too few local men`},lM=e=>Object.entries(e).map(([e,t])=>`${e} ${t>0?`+`:`−`}${Math.abs(t)}`).join(`, `),uM=e=>{if(!e.implant)return[];let t=Y(`em`,``,`fit`);return t.title=e.implant,t.setAttribute(`role`,`img`),t.setAttribute(`aria-label`,e.implant),[t]},dM=class{on;s;view=`table`;since=0;picked=-1;wanted=0;asked;sure=!1;busy=!1;stick=new gD;constructor(e){this.on=e}show(e,t=`table`){this.s=e,this.view=t,this.busy=!1,this.sure=!1,this.leave(),this.since=performance.now(),this.stick.arm(),this.draw(),Ej(`season`).scrollTop=0}leave(){this.picked=-1,this.wanted=0,this.asked=void 0}wait(){this.busy=!0,Ej(`season`).dataset.busy=`true`,Ej(`season-acts`).replaceChildren(Y(`p`,`PLAYING…`,`busy`))}get items(){return[...document.querySelectorAll(`#season button:not([disabled])`)]}button(e,t,n=``){let r=Y(`button`,e,n);return r.onclick=()=>{this.busy||performance.now()-this.since<300||(this.on.press(),t())},r}draw(e){let t=Ej(`season`);t.dataset.view=this.view,t.dataset.busy=`false`,Ej(`season-body`).replaceChildren(),Ej(`season-acts`).replaceChildren(),this.view===`table`?this.table():this.view===`team`?this.team():this.view===`locker`?this.locker():this.view===`signed`?this.signed():this.view===`bill`?this.paid():this.day();let n=this.items;n.forEach(e=>{e.onpointermove=t=>{t.pointerType===`mouse`&&this.mark(e,!1)},e.onfocus=()=>this.mark(e,!1)});let r=n.find(t=>t.dataset.key===e)??Ej(`season-acts`).querySelector(`button:not([disabled])`)??n[0];r&&this.mark(r,!1)}mark(e,t=!0){e.classList.contains(`on`)||(this.items.forEach(t=>t.classList.toggle(`on`,t===e)),document.activeElement!==e&&e.focus({preventScroll:!0}),t&&(e.scrollIntoView({block:`nearest`}),this.on.tick()))}title(e,t){Ej(`season-title`).textContent=e,Ej(`season-line`).textContent=t}table(){let e=this.s,t=ej(e),n=wA(e),r=Ej(`season-body`),i=TA(e)&&dA(e,SA(e)[0]).heat>75;if(n){let t=e.results[e.results.length-1];this.title(`${a6[xj(e)].short} ARE CHAMPIONS`,`The final: ${a6[t.clubs[0]].short} ${t.score[0]}, ${a6[t.clubs[1]].short} ${t.score[1]}.${t.score[0]===t.score[1]?` Nobody scored in overtime: first in the table takes it.`:``}`)}else if(CA(e)){let[n,r]=SA(e)[0];this.title(`THE FINAL`,TA(e)?`One match against ${a6[n||r].club}.`:`${a6[n].short} v ${a6[r].short}. You finished ${[`first`,`second`,`third`,`fourth`,`fifth`,`last`][t.findIndex(e=>!e.club)]}.`)}else this.title(`DAY ${e.day+1} OF 10`,`${SA(e)[0][0]?`Away`:`At home`} against ${i?a6[xA(e)].short:a6[xA(e)].club}.${e.day>=5&&!i?` You have met before.`:``}`);i&&Ej(`season-line`).prepend(Y(`b`,`RIVALRY NIGHT. `,`hot`));let a=Y(`table`),o=Y(`tr`);if([[``,``],[`Club`,`name`],[`Played`,`more`],[`Won`,`more`],[`Drawn`,`more`],[`Lost`,`more`],[`+/−`,``],[`Points`,``]].forEach(([e,t])=>o.append(Y(`th`,e,t))),a.append(o),t.forEach((e,t)=>{let n=e.scored-e.against,r=tM(Y(`tr`,``,e.club?``:`mine`),e.club);[[String(t+1),``],[a6[e.club].short,`name`],[String(e.played),`more`],[String(e.won),`more`],[String(e.drawn),`more`],[String(e.lost),`more`],[`${n>0?`+`:n<0?`−`:``}${Math.abs(n)}`,``],[String(e.points),`pts`]].forEach(([e,t])=>r.append(Y(`td`,e,t))),a.append(r)}),r.append(a),n){let t=Sj(e),n=(e,t,n,r)=>e?tM(Y(`p`,`${t}: ${e.man.name}, ${a6[e.club].short}, ${e.count} ${e.count>1?r:n}.`,`best`),e.club):Y(`p`,`${t}: nobody.`,`best`);r.append(Y(`blockquote`,t.line),n(t.scorer,`Top scorer`,`goal`,`goals`),n(t.broken,`Most often on the crane`,`time`,`times`))}if(n){Ej(`season-acts`).append(this.button(`NEW SEASON`,this.on.fresh,`main`),this.button(`BACK TO THE TITLE`,this.on.leave));return}if(TA(e)){let t=tj(e,0),n=e.nine??rj(e,0),i=_k(e,0),a=i.filter(e=>t[e.number]===`light`||t[e.number]===`grave`),o=i.slice(0,9).filter(e=>!n.includes(e.number)&&!a.includes(e)),s=Y(`p`,`${[a.length?`Hurt: ${a.map(e=>`${e.name}${n.includes(e.number)?` (plays)`:``}`).join(`, `)}.`:`Nobody is hurt.`,o.length?`Rested: ${o.map(t=>`${t.name} (${e.men[0][t.number].energy})`).join(`, `)}.`:``].filter(Boolean).join(` `)} Team Chemistry: ${iA(e,0,n)}. Theirs: ${cj(e,xA(e)).chemistry}.`,`news`);s.append(Y(`span`,` The higher, the stronger ${a6[0].synergy}.`,`why`)),r.append(this.air(),this.scout(),s);let c=this.button(`LOCKER ROOM`,()=>{this.leave(),this.view=`locker`,this.draw()});c.append(Y(`small`,bk(e)?`Transfers open`:`${aM(e.purse[0])} credits`,`purse`)),Ej(`season-acts`).append(this.button(`PLAY`,this.on.play,`main`),this.button(`PICK THE NINE`,()=>{this.view=`team`,this.draw()}),c,this.button(`SIMULATE`,this.on.simulate)),r.append(Y(`p`,`Simulated, nobody goes easy on you, whatever the difficulty.`,`small`))}else Ej(`season-acts`).append(this.button(`SEE THE RESULT`,this.on.simulate,`main`));let s=this.button(this.sure?`SURE? START OVER`:`START OVER`,()=>{this.sure?this.on.fresh():(this.sure=!0,this.draw(`again`))},`quiet`);s.dataset.key=`again`,Ej(`season-acts`).append(s,this.button(`BACK`,this.on.leave,`quiet`))}air(){let e=this.s,t=dA(e,SA(e)[0]),n=Y(`section`,``,`air`),r=t.hype>=75,i=t.heat>75,a=a6[t.home].short,o=(e,t,n,r=``)=>{let i=Y(`div`,``,r),a=Y(`i`);return a.style.setProperty(`--now`,`${t}%`),i.append(Y(`b`,e),Y(`strong`,String(t)),a,Y(`small`,n)),i},s=o(t.home?`${a} CROWD HYPE`:`CROWD HYPE`,t.hype,t.home?`${r?`Their crowd carries them.`:`Too quiet to carry them.`} Yours: ${uA(e,0)}.`:r?`The crowd carries your nine.`:`From 75, it carries your nine.`,r?`on`:``);return t.home&&tM(s,t.home),n.append(s,o(`HEAT`,t.heat,i?`Men break more easily.`:`Above 75, a Rivalry Night.`,i?`heat on`:`heat`)),n}scout(){let e=this.s,t=xA(e),n=_k(e,t),r=e.buys.filter(n=>n.club===t&&n.day===e.day),i=r.reduce((e,t)=>e+fk[t.deal],0),a=e=>n.some(t=>t.number===e),o=tM(Y(`section`,``,`scout`),t),s=[...e.buys.filter(e=>e.club===t&&e.deal===`sign`).map(e=>`${eM(t,e.number)} in, ${eM(t,e.out)} out.`),...e.buys.filter(e=>e.deal===`transfer`&&e.number===20+t).map(()=>`${o6[t-1].man.name} sold to you, ${o6[t-1].boy.name} takes over.`),...n.filter(e=>e.implant).map(e=>`${e.name}: ${e.implant}.`),...r.filter(e=>e.deal===`heal`&&a(e.number)).map(n=>`${eM(t,n.number)} healed${e.men[t][n.number].miss?`, still out`:`, plays`}.`)];return o.append(Y(`b`,i?`${a6[t].short} SPENT ${aM(i)}`:`${a6[t].short} SPENT NOTHING TODAY`),Y(`p`,s.join(` `)||`No implant, no new man.`)),o}signed(){let e=this.s,t=xA(e),n=[...e.buys].reverse().find(e=>e.club===t&&e.deal===`sign`),r=i6.find(e=>e.number===n.number);this.title(`${a6[t].short} SIGN ${r.name.toUpperCase()}`,`You passed on him. ${a6[t].club} did not.`);let i=tM(Y(`section`,``,`scout`),t);i.append(Y(`b`,`${r.number} ${r.name.toUpperCase()}, ${r.role.toUpperCase()}`),Y(`p`,`He takes the place of ${eM(t,n.out)}, and ${rj(e,t).includes(n.number)?`starts today against you`:`waits on their bench today`}.`)),Ej(`season-body`).append(i),Ej(`season-acts`).append(this.button(`GO ON`,this.on.onward,`main`))}paid(){let e=this.s,t=e.results.find(t=>t.day===e.day-1&&t.clubs[0]===0),n=dA(e,t.clubs,t.day,t.said?.tone),r=mk(t,0,n),i=Y(`table`,``,`bill`),a=(e,t)=>{let n=Y(`tr`);n.append(Y(`td`,e),Y(`td`,aM(t))),i.append(n)};this.title(t.score[0]>t.score[1]?`WON`:t.score[0]<t.score[1]?`LOST`:`DRAWN`,iM(t)),r.forEach(e=>a(e[0]===`door`?`Gate, ${n.home?`${a6[n.home].short} crowd`:`your crowd`} at ${n.hype}`:sM[e[0]](e[1]),e[2])),a(`PAID`,hk(r)),Ej(`season-body`).append(i,Y(`p`,`You have ${aM(e.purse[0])} credits.`,`small`)),Ej(`season-acts`).append(this.button(`GO ON`,()=>{this.view=`table`,this.draw()},`main`))}locker(){let e=this.s,t=_k(e,0),n=tj(e,0),r=vk(e),i=xk(e),a=i.find(e=>e.man.number===this.wanted),o=a?.man??(r?.number===this.wanted?r:void 0),s=a?`transfer`:`sign`,c=xA(e),l=e.purse[0],u=t.find(e=>e.number===this.picked),d=Y(`section`,``,`deal`),f=Ej(`season-body`),p=Ej(`season-acts`);if(this.title(`LOCKER ROOM`,``),Ej(`season-line`).append(Y(`b`,`${aM(l)} credits.`,`purse`),` Next: ${CA(e)?`the final`:SA(e)[0][0]?`away`:`at home`} against ${a6[c].short}.`),r){let t=Y(`button`,``,`free`),n=Y(`small`,`Free agent, ${r.role}. Fresh, and better than most.`);CA(e)||n.append(Y(`span`,` Pass, and ${a6[c].short} may sign him.`,`aside`)),t.append(Y(`b`,`${r.number} ${r.name.toUpperCase()}`),Y(`span`,aM(fk.sign),`price`),n),t.dataset.key=`free`,t.setAttribute(`aria-pressed`,String(o===r)),t.onclick=()=>this.look(r.number,`free`),f.append(t)}else{let t=e.buys.find(t=>t.deal===`sign`&&t.day===e.day),n=t&&i6.find(e=>e.number===t.number);t&&n?f.append(Y(`p`,`${n.name} has signed with ${t.club?a6[t.club].short:`you`}. Nobody else today.`,`gone`)):e.day<yk[0]&&f.append(Y(`p`,`The transfer window opens in ${oM(yk[0]-e.day,`day`,`days`)}.`,`gone`))}if(bk(e)){let t=Y(`section`,``,`market`);t.append(Y(`h3`,`TRANSFER WINDOW${e.day===yk[1]?`, LAST DAY`:``}: ${fk.transfer} EACH`));for(let e of i){let n=tM(Y(`button`),e.club),r=Y(`small`,e.man.role);r.append(Y(`span`,`, ${a6[e.club].short}`,`aside`)),n.append(Y(`b`,e.man.name),r),n.dataset.key=`t${e.man.number}`,n.setAttribute(`aria-pressed`,String(o===e.man)),n.onclick=()=>this.look(e.man.number,`t${e.man.number}`),t.append(n)}i.length||t.append(Y(`p`,`You have bought them all.`)),f.append(t)}let m=(e,t)=>d.append(Y(`b`,e),Y(`p`,t)),h=this.asked,g=(t,n,r,i,a=``)=>{let o=Sk(e,0,t,r,i),s=this.button(o===`done`?a:h===t?`SURE? PAY ${fk[t]}`:`${n}, ${fk[t]}`,()=>{this.asked===t?(Ck(e,0,t,r,i)&&(this.on.changed(),i!==void 0&&(this.leave(),this.picked=r),this.asked=void 0),this.since=performance.now(),this.draw(String(r))):(this.asked=t,this.since=performance.now(),this.draw(t))},h===t?`main sure`:`main`);s.dataset.key=t,s.append(Y(`small`,o?o===`done`?t===`heal`?`Once for each injury`:`One for each man`:cM[o]:`leaves ${aM(l-fk[t]+(t===`transfer`?400:0))}`)),s.disabled=!!o,p.append(s)};if(o){let n=a&&e.men[a.club][a.was],r=oj(e,0)-(u&&s6(u,a6[0])?1:0)+ +!!s6(o,a6[0]);u?(m(`${o.name.toUpperCase()} IN, ${u.name.toUpperCase()} OUT`,`${u.name} is ${a?`sold for 400`:`gone for the season`}${u.implant?`, and his ${u.implant} with him`:``}. Team Chemistry: ${cj(e,0,e.nine).chemistry} now${r<ij.twelve?``:`, ${aA(e,0,o.number,u.number,s)} with ${o.name}`}. Local men: ${r}, at least ${ij.twelve}. ${h?`Nothing is ever paid back.`:``}`.trim()),g(s,`${a?`BUY`:`SIGN`} ${o.name.toUpperCase()}`,o.number,u.number)):m(`WHO LEAVES?`,a?`${o.name}, ${o.role}, from ${o.from}. ${n.miss?`Hurt: out for ${oM(n.miss,`match`,`matches`)}`:`Energy: ${n.energy}`}. Comes with ${e6[o.role].name}. Whoever leaves is sold for 400. The keeper and ${t.find(e=>e.star)?.name??`the star`} stay.`:`${o.name} takes his place until the season ends. The keeper stays.`)}else if(u){let t=e.men[0][u.number],n=e6[u.role],r=oM(t.miss,`match`,`matches`),i=u.name.toUpperCase();h===`heal`?m(`${i}, OUT FOR ${r.toUpperCase()}`,t.miss>1?`The clinic takes one match off. The next one is still missed.`:`Back for the next match, as good as new.`):u.implant?m(`${i} WEARS ${u.implant.toUpperCase()}`,`${n.says} ${lM(n.gain)}; ${lM(n.loss)}.`):m(h===`fit`?`${n.name.toUpperCase()} FOR ${i}`:t.miss?`${i}, OUT FOR ${r.toUpperCase()}`:`${i}: ${n.name.toUpperCase()}`,`${t.miss&&h!==`fit`?`${t.healed?`The clinic has done what it can.`:`The clinic takes one match off.`} ${n.name}: `:``}${n.says} ${lM(n.gain)}; ${lM(n.loss)}.${h===`fit`?` For good.`:``}`),t.miss&&g(`heal`,`HEAL`,u.number,void 0,`HEALED`),g(`fit`,`IMPLANT`,u.number,void 0,`FITTED`)}else m(`WHAT DO YOU NEED?`,`Press a man. Heal, ${fk.heal}: one match less to sit out. Implant, ${fk.fit}: something gained, something lost, for the season.`);let _=Y(`div`,``,`men`);_.append(...t.map((e,t)=>{let r=this.card(e,n[e.number],()=>{this.asked=void 0,this.picked=this.picked===e.number?-1:e.number,this.draw(String(e.number))});return r.disabled=!!o&&(!t||!!a&&!!e.star),r})),f.append(d,_),p.append(this.button(`DONE`,()=>{this.leave(),this.view=`table`,this.draw()},p.childElementCount?``:`main`))}look(e,t){if(this.busy||performance.now()-this.since<300)return;this.on.press();let n=this.wanted;this.leave(),this.wanted=n===e?0:e,this.draw(t)}card(e,t,n,r=!1,i=``){let a=s6(e,a6[0])?e.role:`${e.role}, ${e.from}`,o={fit:``,light:r?`Plays hurt`:`Light injury`,grave:``,forced:`Plays hurt, nobody left`},s=this.s.men[0][e.number],c=Y(`button`),l=Y(`i`),u=t===`grave`?`Out, ${oM(s.miss,`match`,`matches`)}`:o[t],d=Y(`b`,`${e.number} ${e.name}`);return d.append(...uM(e)),l.style.setProperty(`--left`,`${s.energy}%`),l.dataset.state=s.energy<40?`low`:s.energy<70?`tired`:`fresh`,c.append(d,Y(`span`,String(s.energy)),Y(`small`,u?`${e.role}. ${u}`:a,u?`hurt`:``),l),i&&c.append(Y(`small`,i,`bond`)),c.dataset.key=String(e.number),c.setAttribute(`aria-pressed`,String(this.picked===e.number)),c.onclick=()=>{this.busy||performance.now()-this.since<300||(this.on.press(),n())},c}team(){let e=this.s,t=tj(e,0),n=e.nine??rj(e,0),r=_k(e,0),i=r.filter(e=>!n.includes(e.number));this.title(`YOUR NINE`,`Chemistry ${iA(e,0,n)}. Local men: ${oj(e,0,n)}, at least ${aj(e,0)}. ${this.picked<0?`Press a man, then who replaces him.`:`Who replaces ${eM(0,this.picked)}?`}`);let a=iA(e,0,n),o=(r,i)=>{let o=this.picked;if(o<0||o===r||n.includes(o)===i||t[r]===`grave`||t[o]===`grave`)return``;let[s,c]=i?[r,o]:[o,r],l=n.map(e=>e===s?c:e);if(oj(e,0,l)<aj(e,0))return`Too few local men`;let u=iA(e,0,l)-a;return`Chemistry ${u>0?`+`:u<0?`−`:`±`}${Math.abs(u)}`},s=(e,i)=>{let a=this.card(r.find(t=>t.number===e),t[e],()=>this.pick(e,n),i,o(e,i));return a.disabled=t[e]===`grave`,a},c=Y(`div`,``,`nine`),l=Y(`div`,``,`rest`);c.append(Y(`h3`,`STARTING`),...n.map(e=>s(e,!0))),l.append(Y(`h3`,`BENCH`),...i.map(e=>s(e.number,!1))),Ej(`season-body`).append(c,l),Ej(`season-acts`).append(this.button(`DONE`,()=>{this.view=`table`,this.draw()},`main`),this.button(`PROPOSED NINE`,()=>{delete e.nine,this.picked=-1,this.on.changed(),this.draw()}))}pick(e,t){let n=this.picked;if(n===e)this.picked=-1;else if(n<0||t.includes(n)===t.includes(e))this.picked=e;else{let[r,i]=t.includes(e)?[e,n]:[n,e],a=t.map(e=>e===r?i:e);this.picked=-1,sj(this.s,0,a)&&(this.s.nine=a,this.on.changed())}this.draw(String(e))}day(){let e=this.s,t=e.day-1,n=e.results.filter(e=>e.day===t),r=Ej(`season-body`),i=n.find(e=>e.clubs.includes(0))??n[0],a=+!!i.clubs[0],[o,s]=[i.score[a],i.score[1-a]];if(this.title(t===10?`THE FINAL`:i.clubs.includes(0)?o>s?`WON`:o<s?`LOST`:`DRAWN`:`RESULT`,`${i.played?`Full time`:`Simulated`}. ${iM(i)}`),i.said){let e=Y(`section`,``,`said`);e.dataset.kept=String(i.said.kept),e.append(Y(`b`,i.said.kept?`PROMISE KEPT`:`PROMISE BROKEN`),Y(`p`,`${i.said.tone}: “${i.said.promise}.”`),Y(`blockquote`,i.said.line)),r.append(e)}if(i.clubs[0]===0&&!wA(e)){let n=uA(e,0),i=n-uA(e,0,t);r.append(Y(`p`,`Your Crowd Hype: ${n} (${i>0?`+`:i<0?`−`:`±`}${Math.abs(i)}).${n>=75?` At home, they carry you.`:``}`,`hype`))}for(let e of n){let t=Y(`section`,``,e===i?`own`:``),n=Y(`div`,``,`score`);if([0,1].forEach(t=>{let r=tM(Y(`div`),e.clubs[t]);r.append(Y(`b`,a6[e.clubs[t]].short),Y(`strong`,String(e.score[t])),Y(`small`,e===i?rM(e,t)||`No goal`:``)),n.append(r)}),t.append(n),e===i)for(let n of e.hurt)t.append(tM(Y(`p`,`${n.man.name} carried off by ${n.by.name}. ${n.grave?`Misses two matches`:`Misses one match, or plays hurt`}.`,`hurt`),e.clubs[n.team]));r.append(t)}wj.last&&r.append(Y(`p`,`Last simulated match: ${(wj.last/1e3).toFixed(1)} s.`,`small`)),Ej(`season-acts`).append(this.button(`GO ON`,()=>{this.view=i.clubs[0]||wA(e)?`table`:`bill`,this.draw()},`main`))}act(e){if(this.busy)return;let t=this.items,n=t.find(e=>e.classList.contains(`on`))??t[0];if(!n)return;if(e===`ok`){n.click();return}if(e===`back`){if(this.view===`table`)this.on.leave();else{if(this.on.press(),this.view===`locker`&&(this.asked||this.picked>=0||this.wanted)){let e=String(this.picked);this.asked?this.asked=void 0:this.leave(),this.draw(e);return}this.leave(),this.view=`table`,this.draw()}return}let r=n.getBoundingClientRect(),i=e===`left`||e===`right`,a=t.filter(e=>e!==n).map(t=>{let n=t.getBoundingClientRect(),a={up:r.top-n.bottom,down:n.top-r.bottom,left:r.left-n.right,right:n.left-r.right}[e],o=Math.max(0,i?Math.max(n.top-r.bottom,r.top-n.bottom):Math.max(n.left-r.right,r.left-n.right)),s=Math.abs(i?n.top+n.height/2-r.top-r.height/2:n.left+n.width/2-r.left-r.width/2);return{b:t,on:a,far:a+o*2+s/100}}).filter(e=>e.on>-4).sort((e,t)=>e.far-t.far)[0];a&&this.mark(a.b)}key(e){let t=hD(e);t&&this.act(t)}pad(e,t){let n=this.stick.read(e,t);n&&this.act(n)}},X=e=>document.getElementById(e),Z=i8(),fM=0,pM,mM=dj(),hM={...h6},gM={shake:1,volume:.8,weight:1,metal:1},_M=`classic`,vM=1,yM=0,bM=-1,xM=`fist`,SM=0,CM,wM=`high`,TM=!1,EM=!1,eN=new URLSearchParams(location.search).has(`demo`),tN=0,nN=1,rN=0,iN=-1,aN=new V,oN=new H,Q=new tD(X(`view`),Z.pylons);Q.setQuality(wM);var $=new _S,sN=new nT(Q.scene),cN=new uO;$.prepare();var lN=new vS(()=>{$.unlock(),X(`hint`).classList.add(`dim`)}),uN=lN.touch=new dk({mode:()=>dN(),any:()=>$.unlock()});function dN(){let e=X(`deck`).offsetHeight;document.body.style.setProperty(`--deck`,`${e}px`),e!==Q.deck&&(Q.deck=e,Q.resize())}addEventListener(`resize`,()=>dN());var fN={Goalkeeper:1.12,Tank:1.24,Enforcer:1.1,Disruptor:1,Playmaker:.93,Striker:.93},pN=(e,t)=>{let n=e.role===`Goalkeeper`,r=e.club in mE?mE[e.club]:e.team?n?pE.anvilKeeper:pE.anvil:n?pE.boilermenKeeper:pE.boilermen;return new eT({role:e.role,number:e.number,name:e.name,paint:gw(e.name,e.club),kit:r,seed:t},fN[e.role],_3[e.role])},mN=new Map,hN=e=>`${Z.squads[e.team].short}|${e.number}`,gN=e=>[...e.players,...e.bench.flatMap((e,t)=>e.map(e=>({...e,team:t})))].map(t=>({...t,club:e.squads[t.team].short})),_N=[],vN=(e,t)=>Math.max(0,1-Math.hypot(e-oN.x,t-oN.z)/26);function yN(e){let t=pN(e,mN.size);mN.set(hN(e),t),t.root.visible=!1,Q.scene.add(t.root),Q.bring(null,()=>t.cover());let n=_3[e.role],r=t.root.position;t.onStep=e=>{let i=vN(r.x,r.z);(n>1.2||t===_N[Z.active])&&$.step(n,i*Math.min(1,e/9)),n>1.5&&(tN=Math.max(tN,.17*i)),e>7&&sN.burst(r.x,.05,r.z,n>1.2?4:1,1.6,7170662,.07*n)},t.onStrike=e=>{cP.staged||(e?($.land(n*1.3,1),tN=Math.min(1,.55+.2*n),Q.crack(r.x,r.z+.3,2.6+n),Q.dust(r.x,r.z,2.4+n),sN.burst(r.x,.1,r.z,34,6,9143936,.16),Q.crowd.excite(1.2),lN.rumble(.8,.4,220)):($.land(n*.7,.8),tN=Math.max(tN,.22)))},t.onLand=()=>{let e=vN(r.x,r.z);$.land(n,e),tN=Math.min(1,Math.max(tN,(.2+.16*n)*e)),sN.burst(r.x,.1,r.z,10+Math.round(n*10),4.5,7828334,.13*n),Q.dust(r.x,r.z,1.5+n),n>1.05&&Q.crack(r.x,r.z,1.3+n*.8)}}var bN=``,xN=e=>Z.squads.some(t=>e.startsWith(t.short+`|`)),SN=()=>{gN(Z).forEach(e=>{mN.has(hN(e))||yN(e),mN.get(hN(e)).wear(e.implant)});let e=Z.squads.map(e=>e.short).join();if(e!==bN){bN=e;for(let[e,t]of mN)xN(e)?t.resting&&Q.bring(t.material.map,()=>{xN(e)&&t.wake()}):(t.root.visible=!1,t.rest())}},CN=()=>{let[e,t]=pM&&!wA(pM)?SA(pM)[0].map(e=>a6[e].short):[`BOILERMEN`];Q.host(e,pM&&CA(pM)?t:void 0)};SN(),Z.players.forEach(e=>_N.push(mN.get(hN(e))));function wN(){SN(),Z.players.forEach((e,t)=>{let n=mN.get(hN(e));_N[t]!==n&&(_N[t].root.visible=!1,_N[t]=n,n.root.rotation.y=Math.atan2(e.fx,e.fy)),n.root.visible=!e.out,n.root.rotation.z=0})}var TN=new sD(Q.scene),EN=new H,eP=new W(new vp(.95,1.1,40),new ec({color:J.cyan}));eP.rotation.x=-Math.PI/2;var tP=new W(new wu(.24,.5,3),eP.material);tP.rotation.set(Math.PI/2,0,0);var nP=new W(new vp(.72,.84,32),new ec({color:J.amber}));nP.rotation.x=-Math.PI/2,Q.scene.add(eP,tP,nP);var rP=new fD(Q.scene),iP=rP.mesh,aP=rP.mat,oP=16,sP=new gl(new xp(y6,8,6),new ec({color:J.amber,transparent:!0,opacity:.32,depthWrite:!1}),oP);sP.frustumCulled=!1,Q.scene.add(sP);var cP=new TO(Q,_N,iP),lP=new H,uP=new H,dP=new H,fP=new bO(Q.scene,Z.players.length),pP=new gO(Q.scene,Q.shutters[0].slab.material,Z.players.length),mP=0,hP=new lO(Q.scene),gP=new iO(X(`flash`),e=>$.hush(e)),_P=new xD({tick:()=>$.step(1.3,.8),press:()=>$.tackle(!1,.7),closed:()=>lN.drop()}),vP=[],yP=new mi,bP=()=>({p:Z.players.map(({x:e,y:t,lift:n})=>({x:e,y:t,lift:n})),b:new H(Z.ball.x,Z.ball.z,Z.ball.y)}),xP=bP(),SP=bP(),CP=new Float32Array(18),wP=new Float32Array(18),TP=new Float32Array(18),EP=0,eF=0,tF=new Float32Array(18),nF=new Float32Array(18),rF=Z.players.map(()=>0),iF=e=>{let t=Z.players[e];return`${t.number} ${t.name?`${t.name} · `:``}${t.role}`};function aF(e,t,n){X(`banner`).hidden=!e,X(`banner-big`).textContent=e,X(`banner-small`).textContent=t,X(`banner`).dataset.team=n===void 0?``:String(n)}function oF(e){switch(e.type){case`tackle`:{let t=Math.max(0,1-Math.hypot(e.x-oN.x,e.y-oN.z)/34),n=e.by===Z.active||e.victim===Z.active,r=e.frozen||n;$.tackle(e.heavy,e.power,r?1:t*.55),tF[e.victim]=e.heavy?1:.55,Q.crowd.excite(e.heavy?.55:.2);let i=Z.events.some(e=>e.type===`link`&&e.kind===1&&e.move===`made`);Z.players[e.victim].mode===`down`&&(i||e.stripped&&e.power>=.9)&&vN(e.x,e.y)>.4&&gP.start(`ko`,Z,e.x,e.y,e.dx,e.dy,[e.by,e.victim]),r&&(tN=Math.min(1,tN+(e.heavy?.65+.35*e.power:.34+.2*e.power)),aN.set(e.dx,e.dy).multiplyScalar(e.heavy?1.3:.5)),sN.burst(e.x,1.3,e.y,e.heavy?40:14,e.heavy?11:7,J.amber,.13,e.dx*7,e.dy*7),sN.burst(e.x,.3,e.y,e.heavy?22:8,6,9147555,.2,e.dx*4,e.dy*4);{let n=Z.players[e.by];Z.squads[n.team].synergy===`Heavy Impact`&&Sb(Z,n.team)>0&&($.press(r?1:t*.55),Q.dust(e.x,e.y,e.heavy?2:1.3),sN.burst(e.x,1,e.y,10,6,J.red,.12,e.dx*5,e.dy*5))}n&&lN.rumble(e.heavy?.7+.3*e.power:.4+.3*e.power,.4,e.heavy?260+400*e.power:130);break}case`goal`:{if($.goal(),tN=1,CM=void 0,iN=1-e.team,iI(e.team),(bM=Z.players[e.by]?.team===e.team?e.by:-1)>=0){let e=_7[Z.players[bM].role].filter(e=>e!==xM);xM=e[SM++%e.length]}e.points>hM.goalPoints&&gP.start(`goal`,Z,e.x,Z.ball.y,Math.sign(e.x),0,[]),Q.crowd.excite(2.1),sN.burst(e.x,1.2,0,120,13,e.team?J.red:J.cyan,.2,-Math.sign(e.x)*9);let t=Z.players[e.by];aF(`GOAL ${Z.squads[e.team].short}`,`${t?t.team===e.team?iF(t.id):`Own goal`:`Loose ball`} · ${e.points} points`,e.team);break}case`save`:{let t=Math.min(1,e.speed/34);$.save(e.how,t),Q.crowd.excite(e.how===`spilled`?1.2:.9),wP[e.by]=e.how===`beaten`?.3:0,tN=Math.min(1,tN+.35*t),sN.burst(e.x,1.2,e.y,16,7,0xf0e6d0,.1),Q.dust(e.x,e.y,1.4);break}case`breaker`:{let t=vN(e.x,e.y),n=e.team?J.red:J.cyan;$.breaker(e.held,t),Q.breakers[e.index].flash=1,Q.crowd.excite(.3+.35*e.held),sN.burst(e.x,1.7,e.y*.97,34+14*e.held,10,n,.11,0,-Math.sign(e.y)*5),tN=Math.min(1,tN+.2+.1*e.held),Z.players[e.by].team===0&&lN.rumble(.1,.9,80),X(`power`).animate([{transform:`translateX(-50%) scale(1.22)`},{transform:`translateX(-50%) scale(1)`}],{duration:260,easing:`ease-out`});break}case`link`:{let t=vN(e.x,e.y),n=e.a===Z.active||e.b===Z.active,r=n?1:t;if(e.move===`start`&&($.link(e.kind,r),rF[e.a]=rF[e.b]=.62,n&&lN.rumble(.1,.6,90)),e.move===`made`&&($.linked(e.kind,r),Q.crowd.excite([1.2,1.7,1.5,1.4,2.1][e.kind]),bF(e.team,c4[e.kind]),e.kind===2&&(Q.dust(e.x,e.y,2.6),Q.crack(e.x,e.y,2.2),sN.burst(e.x,.1,e.y,24,6,9143936,.14),tN=Math.min(1,tN+.5*r),n&&lN.rumble(.8,.3,240)),e.kind===3&&(Q.dust(e.x,e.y,2),sN.burst(e.x,1.2,e.y,26,7,e.team?J.red:J.cyan,.1),tN=Math.min(1,tN+.55*r),n&&lN.rumble(.9,.5,260)),e.kind===4&&(EP=1,eF=e.team,sN.burst(e.x,1,e.y,34,9,J.amber,.11),tN=Math.min(1,tN+.4*r),n&&lN.rumble(.7,.7,220))),e.move===`broken`){$.snapped(r),Q.crowd.excite(.7);for(let t of[e.a,e.b])for(let e=0;e<3;e++)Q.smoke(Z.players[t].x,1.5+e*.3,Z.players[t].y);bF(e.team,`Broken Link`,!0),n&&lN.rumble(.7,.2,260)}break}case`slide`:{let t=vN(e.x,e.y);$.slide(Math.max(t*.7,+(e.by===Z.active))),e.by===Z.active&&lN.rumble(.25,.5,300);break}case`trip`:{let t=vN(e.x,e.y),n=e.by===Z.active||e.victim===Z.active;$.trip(n?1:t*.6,e.clean),tF[e.victim]=.6,Q.crowd.excite(e.stripped?.5:.2),Q.dust(e.x,e.y,1.7),sN.burst(e.x,.3,e.y,22,7,J.amber,.09,e.dx*7,e.dy*7),n&&(tN=Math.min(1,tN+.35),lN.rumble(.6,.5,170));break}case`hurl`:{let t=vN(e.x,e.y);CP[e.by]=.4,$.hurl(Math.max(t,+(e.id===Z.active||e.by===Z.active))),Q.dust(e.x,e.y,2),tN=Math.min(1,tN+.3*t);break}case`rally`:$.rally(),Q.crowd.excite(1.1),Z.players.forEach(t=>{t.team===e.team&&!t.out&&(rF[t.id]=1,Q.dust(t.x,t.y,1))}),e.team===0&&lN.rumble(.5,.2,380);break;case`injury`:{let t=Z.players[e.by],n=Math.hypot(e.x-t.x,e.y-t.y)||1;gP.start(`injury`,Z,e.x,e.y,(e.x-t.x)/n,(e.y-t.y)/n,[e.by,e.victim])}$.injury(),tN=1,CM=void 0,Q.crowd.excite(2.2),tF[e.victim]=1,sN.burst(e.x,1.2,e.y,46,9,J.amber,.12),lN.rumble(1,1,700),aF(`${(Z.players[e.victim].name??iF(e.victim)).toUpperCase()} IS OUT`,`+${e.points} points ${Z.squads[e.team].short} · ${e.on?`${e.on.number} ${e.on.name??e.on.role} comes on`:`Bench empty`}`,e.team);break;case`spent`:{let t=vN(e.x,e.y);$.spent(t),sN.burst(e.x,1.5,e.y,26,8,J.amber,.09);for(let t=0;t<4;t++)Q.smoke(e.x+Math.random()-.5,1+t*.3,e.y+Math.random()-.5);e.victim===Z.active&&lN.rumble(1,.5,420);break}case`spring`:$.spring(vN(e.x,e.y)),sN.burst(e.x,1.7,e.y*.97,8,5,0xe9e2d2,.08);break;case`shutter`:{let t=eb[e.index].y,n=vN(0,t);e.index===0&&$.shutter(e.move,Math.max(n,vN(0,-t))),e.move===`shut`&&(tN=Math.max(tN,.3*n),Q.dust(0,t-2,1.6),Q.dust(0,t+2,1.6),sN.burst(0,.2,t,14,4,7828334,.12));break}case`clang`:{let t=Math.min(1,e.speed/30),n=vN(e.x,e.y);$.clang(t,n),Math.abs(e.x)>20?pP.ring(e.x,t):Q.shutters[e.y<0?0:1].shake=.4+.6*t,tN=Math.min(1,tN+(e.body?.5:.3)*t*n),sN.burst(e.x,e.z+.3,e.y,16,7,0xffe2a0,.1);break}case`loot`:{let t=vN(e.x,e.y),n=e.by!==void 0&&e.by===Z.active,r=e.kind===-1?_O.coin:_O.steel;$.loot(e.kind===-1,e.move,n?1:t),e.move===`taken`&&(sN.burst(e.x,.8,e.y,18,6,r,.1),(e.team===0||e.kind===-1)&&bF(e.team,e.kind===-1?`+100 credits`:c6[e.kind].name),n&&lN.rumble(.2,.5,90)),e.move===`lost`&&(sN.burst(e.x,1.2,e.y,26,8,r,.16),n&&bF(0,`${c6[e.kind].name} lost`,!0));break}case`overload`:{let t=e.spot>=0?rb[e.spot].y:oN.z,n=vN(0,t);$.overload(e.kind,e.move,n),e.move===`taken`&&(sN.burst(0,1.4,t,46,9,dO[e.kind],.12),Q.dust(0,t,2.2),tN=Math.min(1,tN+.3*n),Q.crowd.excite(.6),e.by===Z.active&&lN.rumble(.3,.7,120));break}case`shock`:{let t=vN(e.x,e.y);$.shock(t),pP.strike(e.x,e.y),tF[e.victim]=1,Q.crowd.excite(.9),tN=Math.min(1,tN+.55*t),sN.burst(e.x,1.2,e.y,44,10,dO[1],.1,e.dx*3,e.dy*3),e.victim===Z.active&&lN.rumble(1,1,320);break}case`dive`:$.lunge();break;case`body`:{let t=e.frozen?1:vN(e.x,e.y),n=Math.min(1,e.speed/34);$.body(n,t),tF[e.by]=.7,tN=Math.min(1,tN+.45*n*t),e.by===Z.active&&(aN.set(e.dx,e.dy).multiplyScalar(.5),lN.rumble(.5,.5,120)),sN.burst(e.x,1.2,e.y,18,8,J.amber,.1,e.dx*4,e.dy*4);break}case`bounce`:{let t=Math.min(1,e.speed/14);$.bounce(t,vN(e.x,e.y)),sN.burst(e.x,.1,e.y,5,3,7828334,.08),t>.6&&Q.dust(e.x,e.y,.9);break}case`whistle`:if(e.phase===`play`&&($.clock(!1),aF(``,``)),e.phase===`half`&&($.clock(!0),Z.half===1?aF(`HALF TIME`,`Teams change sides`):aF(`ALL LEVEL`,`Overtime: the next point wins`)),e.phase===`over`){fM=performance.now(),$.clock(!0);let[e,t]=Z.score;aF(`FULL TIME`,`${e===t?`Draw`:`${Z.squads[e>t?0:1].club} win`}. ${uN.on?`Tap`:`Press ${pM?`Space`:`R`}`} to ${pM?`go on`:`play again`}`,e===t?void 0:e>t?0:1)}break;case`pylon`:{let t=e.hits===3&&Q.pylons[e.index].whole.visible;$.pylon(e.chain,t),Q.pylons[e.index].glow=1,tN=Math.min(1,tN+(t?.6:.16)),Q.crowd.excite(t?.8:.25),sN.burst(e.x,1,e.y,12,8,J.amber,.09),t&&sN.burst(Z.pylons[e.index].x,1.6,Z.pylons[e.index].y,90,10,0xa6abb3,.42),lN.rumble(t?.8:0,.9,t?200:60);break}case`wall`:{let t=Math.min(1,e.speed/34);e.post?$.post(t):$.wall(e.speed),e.speed>10&&(tN=Math.min(1,tN+(e.post?.5:.28)*t),sN.burst(e.x,e.z+.4,e.y,Math.round(26*t),8,e.post?0xffe2a0:0xa6abb3,.14,-Math.sign(e.x)*3*(Math.abs(e.x)>29),-Math.sign(e.y)*3*(Math.abs(e.y)>16)),e.post||Q.scar(e.x,Math.min(2,e.z+.35),e.y,.5+t));break}case`swap`:{let t=Z.events.filter(t=>t.type===`swap`&&t.team===e.team);if(t[0]!==e)break;bF(e.team,t.length>1?`${t.length} changes`:`${e.on.number} ${e.on.name??e.on.role} on`),$.land(1.2,.6);break}case`shot`:{let t=Z.active===e.by?hn.clamp((e.speed/hM.shotSpeed-1)/(cx.full-1),0,1):0;t>.3&&(tN=Math.min(1,tN+.3*t),lN.rumble(.7*t,.5,110),sN.burst(e.x,.8,e.y,Math.round(16*t),6,0xffe2a0,.12)),$.shot(e.lob),Z.players[e.by].role===`Goalkeeper`&&(TP[e.by]=.38);break}case`pickup`:$.pickup(Math.min(1,e.speed/34));break;case`lunge`:$.lunge()}}function sF(){let e=lN.read(),t=_M===`classic`?oO(e):e,n=t.curve&&!EM;EM=t.curve;let r=Z.phase;xP=SP,g7(Z,eN?void 0:t,n,hM),SP=bP(),pM&&!eN&&(fj(mM,Z),Z.phase===`over`&&!pM.mine&&(yj(pM,mM,!0),uI())),Z.phase===`kickoff`&&r!==`kickoff`&&(xP=SP,vP.length=0,tF.fill(0),rF.fill(0),yM=0,iN=bM=-1,wN(),r===`injury`&&TN.park(),r===`half`?aF(Z.half===3?`OVERTIME`:`SECOND HALF`,Z.half===3?`Next point wins`:``,void 0):aF(``,``)),Z.events.forEach(oF),Z.phase===`play`&&Q.wear.tread(Z.players),Z.phase===`half`&&Z.half===1&&Z.timer===130&&!eN&&_P.open(Z,!0)}function cF(e,t,n){let r=t.x-e.x,i=t.z-e.z,a=Math.hypot(r,i)||1,o=((n.x-e.x)*r+(n.z-e.z)*i)/a,s=Math.abs((n.x-e.x)*i-(n.z-e.z)*r)/a;return o>-1.5&&(o<a*.65?s<1.3+Math.max(0,o)*.62:o<a-.6?s<2.4:o<a+1.4&&s<1.5)}var lF=(e,t,n)=>Z.pylons.filter(n=>cF(t,e,{x:n.x,z:n.y})).length*5+Z.players.filter(r=>!r.out&&r.id!==n&&cF(t,e,{x:r.x,z:r.y})).length,uF=0,dF={fend:void 0,by:-1,side:1,at:1,hold:0,wait:0,off:new H,slack:new H},fF=new H,pF=new H,mF={near:3.5,far:4.5,widest:1.1};function hF(e,t){let n=Z.players[e];dF.wait-=t;let r=8,i=0,a=dF.fend===void 0?mF.near:mF.far;dF.fend=void 0;for(let e of Z.players)if(e.team!==n.team&&!e.out&&e.mode!==`down`){let t=e.x-n.x,o=e.y-n.y,s=Math.hypot(t,o),c=t*n.fy-o*n.fx,l=t*n.fx+o*n.fy;s<r&&(r=s,i=c),s<a&&l>-.35*s&&(a=s,dF.fend=Math.atan2(c,l))}dF.wait<=0&&Math.abs(i)>.8&&Math.sign(i)===dF.side&&(dF.side=-dF.side,dF.wait=1),dF.fend!==void 0&&(dF.fend=hn.clamp(-dF.fend*dF.side,0,mF.widest));let o=Z.brains[e].windup>0||n.strikeHeld>0||n.fireHeld>0;return n.role===`Goalkeeper`||n.mode!==`free`||o?0:dF.side}function gF(e,t,n=1){let r=Z.freeze>0,i=r?0:e*n*vI[yI.speed].rate,a=Z.phase===`injury`?(200-Z.timer+t)/60:-1,o=Z.ball.owner>=0?hF(Z.ball.owner,i):0,s=!1;Z.players.forEach((r,c)=>{if(r.out)return;let l=_N[c],u=xP.p[c],d=SP.p[c];l.root.position.set(u.x+(d.x-u.x)*t,u.lift+(d.lift-u.lift)*t,u.y+(d.y-u.y)*t);let f=r.mode===`down`?void 0:f4(Z,c);CP[c]=Math.max(0,CP[c]-i),wP[c]=Math.max(0,wP[c]-i),TP[c]=Math.max(0,TP[c]-i),r.mode===`slide`&&Math.random()<i*50&&sN.burst(r.x-r.fx*.3,.08,r.y-r.fy*.3,3,2.5,J.amber,.07,r.vx*.25,r.vy*.25);let p=r.mode===`air`?`air`:CP[c]>0&&r.mode!==`down`?`hurl`:f?.kind===3?`wall`:f?.kind===2&&f.at===c&&!f.step?`grip`:r.mode===`free`&&TP[c]>0?`throw`:r.mode===`free`&&wP[c]>0?`punch`:void 0,m=r.role===`Goalkeeper`&&(r.mode===`slide`||r.mode===`recover`&&Z.ball.owner===c),h=a>=0&&c===Z.hurt;h&&a>1.25&&(l.root.position.y=oD(a),l.root.rotation.z=Math.sin((a-aD)*3.2)*.09*Math.exp(-(a-aD)*.4));let g=Math.atan2(r.fx,r.fy),_=Math.atan2(Math.sin(g-l.root.rotation.y),Math.cos(g-l.root.rotation.y));(Z.phase!==`goal`||c!==bM)&&(l.root.rotation.y+=_*(1-Math.exp(-i*17/r.mass)));let v=m?`dive`:h?a>1.25?`hung`:`down`:p||(Z.phase===`goal`&&c===bM&&r.mode===`free`&&(Math.hypot(r.vx,r.vy)<.6||l.cheering)?`cheer`:Z.phase===`goal`&&iN>=0&&r.team!==iN&&r.mode===`free`&&Math.hypot(r.vx,r.vy)<.6?`fists`:r.mode===`free`||r.mode===`air`?Z.brains[c].windup>0?`windup`:`run`:r.mode),y=r.role===`Goalkeeper`&&Z.ball.owner!==c&&Z.phase===`play`,b=Math.atan2(Z.ball.x-r.x,Z.ball.y-r.y)-l.root.rotation.y,x=Z.ball.owner===c&&v===`run`?o:0;x&&(s=!0),l.update(i,{pose:v,vx:r.vx,vz:r.vy,carrying:Z.ball.owner===c,tuck:x,above:vM,fend:dF.fend,left:m?30:r.timer,side:m?1:r.side*(Math.sin(l.root.rotation.y)>0?-1:1),reach:m?0:r.reach,hug:r.role===`Goalkeeper`,set:y?hn.clamp((17-Math.hypot(Z.ball.x-r.x,Z.ball.y-r.y))/8,0,1):0,act:xM,tired:Z.phase===`over`?0:Z.phase===`goal`&&r.team===iN?.85:hn.clamp(1.3-r.energy/pb.low,0,1)*+(r.energy<pb.low),gaze:y?Math.atan2(Math.sin(b),Math.cos(b)):void 0}),h&&(l.root.updateMatrixWorld(!0),l.bones.chest.getWorldPosition(EN),a<1.25?EN.y=.9:EN.y+=.35,TN.update(a,d.x,d.y,EN)),r.energy<pb.low&&(nF[c]-=i)<=0&&(nF[c]=.07+.16*(r.energy/pb.low)+Math.random()*.04,Q.smoke(l.root.position.x+(Math.random()-.5)*.25,l.root.position.y+(r.mode===`down`&&!h?.6:1.8),l.root.position.z+(Math.random()-.5)*.25)),tF[c]=Math.max(0,tF[c]-(n<1?e:i)*7),rF[c]=Math.max(0,rF[c]-i/1.7);let S=rF[c]*Math.abs(Math.cos((1-rF[c])*Math.PI*2))*.36;tF[c]>=S?l.material.emissive.setRGB(1,.85,.6):l.material.emissive.setHex(r.team?J.red:J.cyan),l.material.emissiveIntensity=Math.max(tF[c],S)}),Z.ball.owner>=0&&(uF=Z.ball.owner);let c=Z.active>=0?Z.active:uF,l=_N[c].root.position,u=Z.players[c],d=Z.players[Z.ball.owner],f=d&&d.id===Z.active&&Z.phase===`play`?px(Z,d,fb,hM).breaker:void 0;Z.breakers.forEach((e,t)=>Q.updateBreaker(t,e,i,Z.springs[t]<E6.warn,f===t)),eb.forEach((e,t)=>Q.updateShutter(t,f8(Z,t),p8(Z,t),i)),eP.visible=tP.visible=Z.active>=0,nP.visible=!!d,d&&nP.position.set(_N[d.id].root.position.x,.025,_N[d.id].root.position.z),eP.position.set(l.x,.03,l.z),tP.position.set(l.x+u.fx*1.5,.12,l.z+u.fy*1.5),tP.rotation.z=-Math.atan2(u.fx,u.fy);let p=Z.ball.owner===Z.active&&Z.active>=0&&Z.phase===`play`?lx(u.strikeHeld):0;tP.scale.set(1+p*.6,1+p*2.4,1),document.body.style.setProperty(`--wind`,`${Math.round(p*100)}%`),document.body.classList.toggle(`winding`,p>0),document.body.classList.toggle(`full`,p===1),fF.lerpVectors(xP.b,SP.b,t),fF.y+=y6,dF.by!==Z.ball.owner&&(dF.by=Z.ball.owner,dF.slack.copy(dF.off),dF.hold=0,dF.at=dF.side),dF.hold+=(+s-dF.hold)*(1-Math.exp(-i*(s?12:26))),dF.at+=(dF.side-dF.at)*(1-Math.exp(-i*11)),dF.slack.multiplyScalar(Math.exp(-i*24)),dF.off.copy(dF.slack),d&&dF.off.addScaledVector(_N[d.id].cradle(dF.at,pF,vM).sub(fF),dF.hold),iP.position.copy(fF).add(dF.off),rP.update(!!d,Z.ball.z,i),$.roll(!r&&!TM&&!d&&Z.phase===`play`&&Z.ball.z<.12?Math.min(1,Math.hypot(Z.ball.vx,Z.ball.vy)/26)*vN(Z.ball.x,Z.ball.y):0),r||(vP.unshift(iP.position.clone()),vP.length=Math.min(vP.length,oP));for(let e=0;e<oP;e++){let t=vP[e];yP.position.copy(t??iP.position),yP.scale.setScalar(Z.ball.owner<0&&t?1-e/oP:0),yP.updateMatrix(),sP.setMatrixAt(e,yP.matrix)}sP.instanceMatrix.needsUpdate=!0;let m=g8(Z)>=0,h=Z.links.findIndex(e=>e&&(!e.kind&&e.bounced||e.kind===4&&e.step===1)),g=h<0&&EP>0?eF:h;EP=Z.phase===`play`&&Z.ball.owner<0?Math.max(0,EP-i):0,aP.emissive.setHex(m?dO[1]:4862464),aP.emissiveIntensity=m?1.6:1,sP.material.color.setHex(m?dO[1]:g>=0?g?J.red:J.cyan:J.amber),nP.material.color.setHex(m?dO[1]:J.amber),m&&(mP-=i)<=0&&(mP=.05+Math.random()*.09,$.spark(vN(iP.position.x,iP.position.z)));let _=hP.update(Z,e=>_N[e].root.position,i);pP.update(Z,e=>_N[e].root.position,iP.position,i),fP.update(Z,e=>_N[e].root.position,i,Q.camera.up.x>.5),Z.pylons.forEach((t,n)=>Q.updatePylon(n,t.hits,e)),sN.update(i),tN=Math.max(0,tN-e*2.4),aN.multiplyScalar(Math.exp(-e*11));let v=uN.on&&innerHeight>innerWidth?aO.phone:1.5,y=Z.active>=0?l:fF,b=1-Math.exp(-e*5),x=_M===`classic`,{clamp:S,lerp:C}=hn,w=hn.clamp(hn.clamp(y.x*.42+fF.x*.58,y.x-14,y.x+14),-18,18),T=hn.clamp(hn.clamp(y.z*.42+fF.z*.58,y.z-6,y.z+6),-9,8);if(x){let e=Math.max(0,_6.halfY+1.5-aO.rows*Math.max(v,Q.camera.aspect)/2);w=S(S(y.x*.42+fF.x*.58+(d?a8(Z,d.team)*aO.lead:0),y.x-8,y.x+8),-aO.end,aO.end),T=S(T,-e,e)}oN.x+=(w-oN.x)*b,oN.z+=(T-oN.z)*b;let E=Math.abs(y.x-fF.x),D=Math.abs(y.z-fF.z),O=x?Math.max(E,D/1.8):Math.max(E/1.8,D);nN+=(hn.clamp(1.08+(O-6)*.045,1.08,1.6)-nN)*(1-Math.exp(-e*3));let k=tN*tN*.8*gM.shake,A=()=>(Math.random()*2-1)*k,ee=oN.x+aN.x*gM.shake+A(),j=oN.z+aN.y*gM.shake+A();vM+=(+(_M===`classic`)-vM)*(1-Math.exp(-e*6));let M=.84+(nN-1.08)*1.15,N=aO.rows*S(M/.84,1,1.3)/2/Math.tan(aO.fov*Math.PI/360),P=aO.lean*Math.PI/180;lP.set(ee-Math.sin(P)*N*vM,C(17.5*M,Math.cos(P)*N,vM),j+22.5*M*(1-vM)),uP.set(ee,.8*(1-vM),j-.6*(1-vM));let F=Z.phase===`goal`&&Z.timer<186?bM:a>.22?Z.hurt:-1,I=F>=0?_N[F].root.position:void 0;if(yM=I?yM+(1-yM)*(1-Math.exp(-e*7)):0,document.body.classList.toggle(`goal`,!!I),I){let t=yM,n=-Math.sign(I.x)||1,r=[.6,.95,.25,1.3,-.2,1.7,-.6,2.1].map(e=>({x:I.x+n*Math.sin(e)*7.4,z:Math.min(16,I.z+Math.cos(e)*7.4)})),i=CM??=r.find(e=>[...Z.pylons.map(e=>({x:e.x,y:e.y,r:2.9})),...Z.players.filter(e=>e.id!==F).map(e=>({x:e.x,y:e.y,r:1.5}))].every(t=>{let n=e.x-I.x,r=e.z-I.z,i=hn.clamp(((t.x-I.x)*n+(t.y-I.z)*r)/(n*n+r*r),0,1);return Math.hypot(I.x+n*i-t.x,I.z+r*i-t.y)>t.r||i===0&&t.r<2}))??r.reduce((e,t)=>lF(I,t,F)<lF(I,e,F)?t:e),o=_N[F].root,s=Math.atan2(i.x-I.x,i.z-I.z)-o.rotation.y;(a<0||a>1.25)&&(o.rotation.y+=Math.atan2(Math.sin(s),Math.cos(s))*(1-Math.exp(-e*9))),lP.lerp(dP.set(i.x,1.15,i.z),t),uP.lerp(dP.set(I.x,1.55+(I.y>0?Math.min(1.7,I.y*.9):0)+I.y*.86,I.z),t)}Q.goals.forEach(e=>{e.emissiveIntensity=1.6-1.05*yM}),_N.forEach((e,t)=>{e.root.visible=!Z.players[t].out&&!(I&&t!==F&&cF(lP,I,e.root.position))});let te=gP.frame(lP,uP,gP.on&&Z.phase!==`goal`&&Z.hurt>=0?dP.set(Z.players[Z.hurt].x,0,Z.players[Z.hurt].y):void 0),ne=!!I||te>.3;te&&document.body.classList.add(`goal`);let re=vM*(1-Math.max(te,I?yM:0));Q.above(re),Q.camera.up.set(re,1-re,0).normalize(),Q.lens(34+14*te-(34-aO.fov)*re,hn.lerp(1.5,v,re)),Q.camera.position.copy(lP),Q.camera.lookAt(uP),Q.camera.updateMatrixWorld(),eP.visible&&=!ne,tP.visible&&=!ne,nP.visible&&=!ne;let ie=X(`tag`);ie.hidden=ne||Z.active<0,dP.set(l.x+1.5*re,3.75*(1-re)+l.y*.9,l.z).project(Q.camera),ie.style.transform=`translate(${((dP.x+1)/2*innerWidth).toFixed(1)}px, ${((1-dP.y)/2*Q.height).toFixed(1)}px) translate(-50%, -100%)`;let ae=Z.links[0];if(SF(`tag`,ae?.kind===4&&ae.a===Z.active?`Strike it!`:_?`${uN.on?``:`E · `}${c4[_.kind]}`:u.name??u.role),ie.classList.toggle(`offer`,!!_||ae?.kind===4&&ae.a===Z.active),rI(ne),uN.on){let e=d&&d.id===Z.active,t=ux(Z,Z.active);uN.label(e?`Pass`:t?`Curve`:`Tackle`,e?`Shoot`:t?`Curve`:`Slide`,!e&&!t,_?c4[_.kind]:``),uN.teach((Z.phase===`play`||Z.phase===`kickoff`)&&!ne&&!eN)}let oe=u.energy/pb.full;X(`energy`).style.transform=`scaleX(${oe})`,X(`stamina`).style.transform=`scaleX(${oe*Math.min(1,u.stamina/rx(u))})`,X(`energy`).parentElement.dataset.state=u.energy<pb.low?`low`:u.energy<pb.tires?`tired`:``,X(`who`).textContent=iF(c),X(`worn`).textContent=u.piece===void 0?``:`${c6[u.piece].name}: ${c6[u.piece].says.toLowerCase()}`,CF(),Q.animate(i),Q.render()}var _F=[`boost-a`,`boost-b`].map(e=>nb.map((t,n)=>{let r=document.createElement(`span`);return r.textContent=t,r.style.setProperty(`--tint`,`#${dO[n].toString(16)}`),r.hidden=!0,X(e).append(r),r})),vF=[`boost-a`,`boost-b`].map((e,t)=>{let n=document.createElement(`span`);return n.className=`synergy`,n.textContent=Z.squads[t].synergy??``,n.style.setProperty(`--tint`,`var(--${t?`red`:`cyan`})`),n.hidden=!0,X(e).prepend(n),n}),yF=[`boost-a`,`boost-b`].map(e=>{let t=document.createElement(`span`);return t.className=`link`,t.hidden=!0,X(e).append(t),{el:t,until:0}});function bF(e,t,n=!1){let r=yF[e];r.el.hidden=!0,r.el.offsetWidth,r.el.textContent=t,r.el.classList.toggle(`bad`,n),r.el.hidden=!1,r.until=performance.now()+1500}var xF={};function SF(e,t){xF[e]!==t&&(xF[e]=t,X(e).textContent=t)}function CF(){let e=Math.ceil(Z.clock/60);e!==rN&&(rN=e,e>0&&e<=5&&Z.phase===`play`&&$.second(e));let t=a8(Z,0)===1;SF(`score-a`,String(Z.score[0])),SF(`score-b`,String(Z.score[1])),SF(`clock`,`${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}`),SF(`half`,[`1st half`,`2nd half`,`Overtime`][Z.half-1]),Z.breakers.forEach((e,t)=>{let n=X(`br${t}`);n.dataset.team=String(e),n.style.setProperty(`--left`,e<0?`1`:(Z.springs[t]/E6.holds).toFixed(2))});for(let[e,t]of[[`mult-a`,0],[`mult-b`,1]])SF(e,c8(Z,t)>1?`×${l8(Z,t)}`:``);Z.power.forEach((e,t)=>e.forEach((e,n)=>{let r=_F[t][n];r.hidden!==e<=0&&(r.hidden=e<=0),e>0&&r.style.setProperty(`--left`,String(e/ib.lasts))})),[`bench-a`,`bench-b`].forEach((e,t)=>{let n=String(Z.bench[t].length);X(e).dataset.n!==n&&(X(e).dataset.n=n)});let n=String(Z.swaps[0].length),r=String(!eN&&SD(Z));X(`bench-a`).dataset.asked!==n&&(X(`bench-a`).dataset.asked=n),document.body.dataset.call!==r&&(document.body.dataset.call=r),yF.forEach(e=>{!e.el.hidden&&performance.now()>e.until&&(e.el.hidden=!0)}),vF.forEach((e,t)=>{let n=Sb(Z,t);e.hidden!==n<=0&&(e.hidden=n<=0),n>0&&e.style.setProperty(`--left`,Math.min(1,n).toFixed(2))});let[i,a]=_M===`classic`?[`▲`,`▼`]:[`▶`,`◀`];SF(`arrow-a`,t?i:a),SF(`arrow-b`,t?a:i),document.body.classList.toggle(`classic`,_M===`classic`),Q.goals.forEach((e,n)=>e.emissive.setHex(n===1===t?J.cyan:J.red))}var wF=0,TF=0,EF=0,eI=0,tI=!1;function nI(e){requestAnimationFrame(nI);let t=wF?e-wF:16.7,n=Math.min(t/1e3,.1);if(wF=e,cN.frame(e,t)&&(X(`fps`).textContent=`${cN.fps} fps · worst ${cN.worstMs} ms`),X(`lost`).hidden=!Q.lost,iL(e),cP.staged&&!Q.lost){cP.draw(n),cP.now===`rival`&&e-sI>3600&&_I(`match`);return}if(TM||_P.on||Q.lost){Q.render();return}{let e=t;uN.on&&!tI&&wM!==`low`&&(EF++,e>24&&eI++,EF>=150&&(eI>60&&xI(`low`),EF=eI=0))}let r=gP.pace(n,Z.freeze>0);TF+=n*r*vI[yI.speed].rate;let i=0;for(;TF>=.016666666666666666&&i++<6;)sF(),TF-=g6;i>6&&(TF=0),gF(n,TF/g6,r)}function rI(e){let t=mb(Z),n=X(`rival`);if(n.hidden=!t||e,!t||e)return;let r=_N[t.id].root.position;dP.set(r.x+1.5*vM,3.6*(1-vM)+r.y*.9,r.z).project(Q.camera);let i=Math.max(-.92,Math.min(.92,dP.x)),a=Math.max(-.88,Math.min(.9,dP.y));n.style.transform=`translate(${((i+1)/2*innerWidth).toFixed(1)}px, ${((1-a)/2*Q.height).toFixed(1)}px) translate(-50%, -100%)`,SF(`rival`,t.name??t.role),n.classList.toggle(`near`,Z.phase===`play`&&Z.grudge.wait===0)}function iI(e){let t=X(e?`score-b`:`score-a`);t.classList.remove(`up`),t.offsetWidth,t.classList.add(`up`)}function aI(){CN(),Q.wear.reset(),CP.fill(0),iN=-1,EP=0,_P.close(),gP.stop();{let e=Math.random()*1e9|0;Z=pM&&!wA(pM)&&TA(pM)?pj(hj(pM,0),e):i8(e)}Z.skill=o4[yI.level].skill,mM=dj(),vF.forEach((e,t)=>{e.textContent=Z.squads[t].synergy??``}),SF(`name-a`,Z.squads[0].short),SF(`name-b`,Z.squads[1].short),xP=SP=bP(),vP.length=0,tF.fill(0),rF.fill(0),aF(``,``),bM=-1,TF=0,Q.clean(),TN.park(),wN()}function oI(){let e=pM&&gj(pM),t=e&&n9(e);t?(X(`foe-name`).textContent=t.man.name.toUpperCase(),X(`foe-role`).textContent=`${t.man.role}, number ${t.man.number}, ${e.squads[1].club}`,X(`foe-why`).textContent=tk(t),_I(`rival`)):_I(`match`)}var sI=0,cI=()=>{cP.now===`rival`&&performance.now()-sI>450&&_I(`match`)},lI=`pure-brutalism-season`,uI=()=>{try{pM&&localStorage.setItem(lI,JSON.stringify(pM))}catch{}},dI=()=>{try{return Cj(localStorage.getItem(lI))}catch{}};async function fI(){let e=pM;eL.wait();let t=CA(e)?[]:await Promise.all([Tj(hj(e,1)),Tj(hj(e,2))]);pM===e&&(bj(e,...t),uI(),eL.show(e,`day`))}async function pI(){let e=pM;eL.wait();let t=await Tj(hj(e,0));pM===e&&(TA(e)?(yj(e,t,!1),uI(),await fI()):(bj(e,t),uI(),eL.show(e,`day`)))}var mI=`play`;function hI(e){mI=e,!CA(pM)&&function(e,t){let n=vk(e);return e.day<10&&n&&Ck(e,t,`sign`,n.number,wk(e,t))?e.buys[e.buys.length-1]:void 0}(pM,xA(pM))?(uI(),_I(`season`),eL.show(pM,`signed`)):_j(pM)?_I(`tale`):e===`play`?(aL(),oI()):(_I(`season`),pI())}function gI(){!pM||eN||Z.phase!==`over`||performance.now()-fM<900||(_I(`season`),fI())}function _I(e,t=!1){if(e===`title`&&(pM=void 0),TM=!1,X(`paused`).hidden=!0,e!==`title`&&$.unlock(),e===`match`&&(eN=t,aI(),Q.dry(),Q.crowd.excite(1),$.clock(!0),_N.forEach((e,t)=>{e.root.rotation.y=Math.atan2(Z.players[t].fx,Z.players[t].fy)})),eP.visible=tP.visible=nP.visible=sP.visible=e===`match`,X(`tag`).hidden=!0,e!==`match`&&(pP.clear(),fP.clear(),TN.park(),aI(),Q.wear.reset(.5),_N.forEach(e=>{e.root.position.y=0})),(e===`rival`||e===`lineup`)&&_N.forEach(e=>e.cover()),e===`rival`&&(sI=performance.now(),cP.face=Z.players.findIndex(e=>e.team===1&&e.number===Z.grudge?.number),$.land(1.6,1)),e===`match`&&Z.mood){let{breath:e,risk:t,team:n=0}=Z.mood;e>1&&(Q.crowd.excite(2.2),$.packed()),t?aF(`RIVALRY NIGHT`,e>1?`The crowd carries ${Z.squads[n].short}`:`Men break more easily`):aF(`FULL HOUSE`,`The crowd carries ${Z.squads[n].short}`,n)}cP.go(e,Z),document.body.classList.toggle(`demo`,eN),lN.drop(),dN(),e===`season`&&eL.show(pM),e===`tale`&&EI.show(gj(pM)),e===`title`&&TI.arm(),e===`lineup`&&X(`kick`).focus()}var vI=[{name:`Slow`,rate:.8},{name:`Medium`,rate:.9},{name:`Fast`,rate:1}],yI={level:0,speed:1,volume:.8,shake:1,view:`classic`,quality:`high`,slow:!matchMedia(`(prefers-reduced-motion: reduce)`).matches};try{let e=JSON.parse(localStorage.getItem(`pure-brutalism`)??`{}`);o4[e.level]&&(yI.level=e.level),vI[e.speed]&&(yI.speed=e.speed),e.volume>=0&&e.volume<=1&&(yI.volume=e.volume),e.shake>=0&&e.shake<=1.5&&(yI.shake=e.shake),e.view===`classic`&&(yI.view=`classic`),e.quality===`low`&&(yI.quality=`low`),typeof e.slow==`boolean`&&(yI.slow=e.slow)}catch{}var bI=()=>{try{localStorage.setItem(`pure-brutalism`,JSON.stringify(yI))}catch{}},xI=e=>{wM=e,Q.setQuality(e),X(`quality`).textContent=`Qualité : ${e===`high`?`haute`:`basse`}`};gM.volume=yI.volume,$.setVolume(yI.volume),gM.shake=yI.shake,_M=yI.view,gP.enabled=yI.slow,yI.quality!==wM&&xI(yI.quality);var SI=(e,t,n)=>(e+t+n+1)%(n+1),CI=()=>{X(`go`).dataset.about=`Boilermen v Anvil at The Iron Boiler. Two halves of 90 seconds. Difficulty: ${o4[yI.level].name}.`};CI();var wI=[[0,`Off`],[.5,`Low`],[1,`Full`],[1.5,`Brutal`]],TI=new _D([{name:`Difficulty`,value:()=>o4[yI.level].name,change:e=>{yI.level=SI(yI.level,e,o4.length-1),CI(),bI()}},{name:`Game speed`,value:()=>vI[yI.speed].name,change:e=>{yI.speed=SI(yI.speed,e,vI.length-1),bI()}},{name:`Volume`,value:()=>`${Math.round(yI.volume*10)} / 10`,change:e=>{yI.volume=SI(Math.round(yI.volume*10),e,10)/10,gM.volume=yI.volume,$.setVolume(yI.volume),bI()}},{name:`Screen shake`,value:()=>wI.find(([e])=>e===yI.shake)?.[1]??`Full`,change:e=>{yI.shake=wI[SI(Math.max(0,wI.findIndex(([e])=>e===yI.shake)),e,3)][0],gM.shake=yI.shake,bI()}},{name:`Camera`,value:()=>yI.view===`classic`?`Classic`:`Broadcast`,change:()=>{_M=yI.view=yI.view===`classic`?`broadcast`:`classic`,bI()}},{name:`Impact Cam`,value:()=>yI.slow?`On`:`Off`,change:()=>{gP.enabled=yI.slow=!yI.slow,bI()}},{name:`Graphics`,value:()=>wM===`high`?`High`:`Low`,change:()=>{tI=!0,yI.quality=wM===`high`?`low`:`high`,xI(yI.quality),bI()}}],{start:()=>_I(`lineup`),season:()=>{pM=dI()??yA(Math.random()*1e9|0),uI(),pM.mine?(_I(`season`),fI()):_I(`season`)},watch:()=>_I(`match`,!0),tick:()=>{$.unlock(),$.step(1.3,.8)},press:()=>{$.unlock(),$.tackle(!1,.7)}}),EI=new ik({tick:()=>$.step(1.3,.8),press:()=>$.tackle(!1,.7),speak:e=>{pM.tone=e,uI(),hI(mI)},leave:()=>_I(`season`)}),eL=new dM({tick:()=>$.step(1.3,.8),press:()=>$.tackle(!1,.7),changed:()=>uI(),play:()=>hI(`play`),simulate:()=>{TA(pM)?hI(`simulate`):pI()},onward:()=>hI(mI),fresh:()=>{pM=yA(Math.random()*1e9|0),uI(),_I(`season`)},leave:()=>_I(`title`)});X(`foe`).parentElement.addEventListener(`pointerdown`,cI);var tL=!0,nL=!0,rL=!0;function iL(e){let t=[...navigator.getGamepads()].find(e=>e?.connected)??void 0,n=!!t?.buttons[0]?.pressed,r=!!t?.buttons[1]?.pressed;cP.now===`title`?TI.pad(t,e):cP.now===`lineup`?n&&!tL?_I(`match`):r&&!nL&&_I(`title`):cP.now===`tale`?EI.pad(t,e):cP.now===`season`?eL.pad(t,e):cP.now===`rival`?n&&!tL&&cI():pM&&Z.phase===`over`?n&&!tL&&gI():_P.on?_P.pad(t,e):t?.buttons[8]?.pressed&&!rL&&!eN&&!TM&&Z.phase!==`over`&&_P.open(Z),tL=n,nL=r,rL=!!t?.buttons[8]?.pressed}var aL=()=>{uN.on&&!document.fullscreenElement&&document.documentElement.requestFullscreen?.({navigationUI:`hide`}).catch(()=>{})};X(`kick`).onclick=()=>{aL(),_I(`match`)},X(`back`).onclick=()=>_I(`title`),addEventListener(`keydown`,e=>{cP.now===`title`?TI.key(e):cP.now===`tale`?EI.key(e):cP.now===`season`?eL.key(e):cP.now===`rival`?e.code===`Escape`?_I(`title`):e.repeat||e.code!==`Space`&&e.code!==`Enter`||(e.preventDefault(),cI()):_P.on?_P.key(e):e.repeat||(e.code===`Escape`?_I(`title`):cP.staged?(e.code===`Enter`||e.code===`Space`)&&(e.preventDefault(),_I(document.activeElement===X(`back`)?`title`:`match`)):pM&&Z.phase===`over`&&(e.code===`Space`||e.code===`Enter`)?(e.preventDefault(),gI()):(e.code===`KeyR`&&!(pM&&Z.phase===`over`)&&(aI(),yM=0),e.code===`KeyB`&&!eN&&!TM&&Z.phase!==`over`&&_P.open(Z),e.code===`KeyC`&&(_M=yI.view=_M===`classic`?`broadcast`:`classic`,bI()),e.code===`KeyT`&&(X(`fps`).hidden=X(`panel`).hidden=!X(`panel`).hidden),e.code===`KeyP`&&oL(!TM)))});function oL(e){TM=e,X(`paused`).hidden=!e,e||lN.drop()}X(`go-on`).onclick=()=>oL(!1),X(`quit`).onclick=()=>_I(`title`),X(`t-pause`).onclick=()=>{_P.on||oL(!TM)},X(`t-bench`).onclick=()=>{!eN&&!TM&&Z.phase!==`over`&&_P.open(Z)},document.addEventListener(`pointerup`,e=>{!uN.on||e.target.closest(`button`)||TM||cP.now!==`match`||Z.phase!==`over`||performance.now()-fM<900||(pM?gI():(aI(),yM=0,lN.drop()))}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&uN.on&&cP.now===`match`&&!_P.on&&Z.phase!==`over`&&oL(!0)});var sL=[[`Vitesse de course`,`runSpeed`,5,14,.5],[`Vitesse du sprint`,`sprintSpeed`,7,18,.5],[`Vitesse du tir`,`shotSpeed`,18,50,1],[`Force de la courbe`,`curve`,0,120,2],[`Freinage de la balle`,`ballDrag`,0,2,.05],[`Recul du plaquage`,`knockback`,4,30,1],[`Recul du plaquage lourd`,`heavyKnockback`,8,45,1],[`Gel d’image (images)`,`hitstopTicks`,0,12,1],[`Gel d’image lourd (images)`,`heavyHitstopTicks`,0,18,1]];function cL(){let e=X(`sliders`);e.replaceChildren();let t=(t,n,r,i,a,o,s)=>{let c=document.createElement(`label`),l=document.createElement(`output`),u=document.createElement(`input`);Object.assign(u,{type:`range`,min:String(r),max:String(i),step:String(a)}),u.value=String(n),l.textContent=u.value,u.oninput=()=>{l.textContent=u.value,o(Number(u.value))},u.onchange=()=>{u.blur(),s?.()},c.append(t,l,u),e.append(c)};sL.forEach(([e,n,r,i,a])=>t(e,hM[n],r,i,a,e=>{hM[n]=e})),t(`Secousse de caméra`,gM.shake,0,2.5,.1,e=>{gM.shake=e});let n=()=>{$.unlock(),$.tackle(!0,1)};t(`Impact : masse sourde`,gM.weight,0,2,.1,e=>{gM.weight=$.weight=e},n),t(`Impact : teinte métallique`,gM.metal,0,3,.1,e=>{gM.metal=$.metal=e},n),t(`Volume`,gM.volume,0,1,.05,e=>{gM.volume=e,$.setVolume(e)})}X(`defaults`).onclick=()=>{hM={...h6},gM.shake=1,gM.weight=$.weight=1,gM.metal=$.metal=1,cL()},X(`copy`).onclick=async()=>{await navigator.clipboard.writeText(JSON.stringify({...hM,...gM},null,1)),X(`copy`).textContent=`Copié`,setTimeout(()=>X(`copy`).textContent=`Copier mes réglages`,1500)},X(`quality`).onclick=()=>xI(wM===`high`?`low`:`high`),cL(),TN.update(1,0,0,EN.set(0,1,0)),Q.updatePylon(0,3,0),gF(0,0),TN.park(),eN?_I(`match`,!0):_I(`title`),requestAnimationFrame(nI);