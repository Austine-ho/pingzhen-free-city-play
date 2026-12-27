var f0=0,wd=1,d0=2;var kc=1,Ih=2,Ki=3,Ui=0,Ln=1,Ve=2,Ni=0,Cr=1,tr=2,Sd=3,Td=4,p0=5,Ys=100,m0=101,g0=102,x0=103,y0=104,v0=200,_0=201,M0=202,b0=203,ch=204,lh=205,w0=206,S0=207,T0=208,A0=209,E0=210,C0=211,R0=212,P0=213,I0=214,Lh=0,zh=1,Dh=2,Rr=3,Uh=4,Fh=5,Nh=6,Oh=7,Ad=0,L0=1,z0=2,Cs=0,D0=1,U0=2,F0=3,kh=4,N0=5,O0=6,k0=7,ld="attached",B0="detached",Ed=300,kr=301,Br=302,Bh=303,Vh=304,Bc=306,Zi=1e3,$i=1001,hh=1002,Qn=1003,V0=1004;var Vc=1005;var je=1006,Hh=1007;var yi=1008;var Oi=1009,Cd=1010,Rd=1011,na=1012,Gh=1013,ji=1014,vi=1015,er=1016,Wh=1017,Xh=1018,ia=1020,Pd=35902,Id=35899,Ld=1021,zd=1022,Yn=1023,Go=1026,sa=1027,qh=1028,Yh=1029,Dd=1030,$h=1031;var Zh=1033,Hc=33776,Gc=33777,Wc=33778,Xc=33779,Jh=35840,Kh=35841,jh=35842,Qh=35843,tu=36196,eu=37492,nu=37496,iu=37808,su=37809,ru=37810,ou=37811,au=37812,cu=37813,lu=37814,hu=37815,uu=37816,fu=37817,du=37818,pu=37819,mu=37820,gu=37821,xu=36492,yu=36494,vu=36495,_u=36283,Mu=36284,bu=36285,wu=36286;var lc=2300,uh=2301,oh=2302,hd=2400,ud=2401,fd=2402;var H0=3200,Su=3201;var Ud=0,G0=1,Rs="",Be="srgb",Pr="srgb-linear",hc="linear",Ee="srgb";var Er=7680;var dd=519,W0=512,X0=513,q0=514,Fd=515,Y0=516,$0=517,Z0=518,J0=519,pd=35044,Nd=35048;var Od="300 es",Di=2e3,uc=2001;var bs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Uf=Math.PI/180,fc=180/Math.PI;function ra(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]+"-"+Nn[t&255]+Nn[t>>8&255]+"-"+Nn[t>>16&15|64]+Nn[t>>24&255]+"-"+Nn[e&63|128]+Nn[e>>8&255]+"-"+Nn[e>>16&255]+Nn[e>>24&255]+Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]).toLowerCase()}function me(n,t,e){return Math.max(t,Math.min(e,n))}function j1(n,t){return(n%t+t)%t}function Ff(n,t,e){return(1-e)*n+e*t}function Qa(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function jn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Bt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],f=i[s+3],p=r[o+0],h=r[o+1],m=r[o+2],g=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=p,t[e+1]=h,t[e+2]=m,t[e+3]=g;return}if(f!==g||c!==p||l!==h||u!==m){let x=1-a,d=c*p+l*h+u*m+f*g,v=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){let w=Math.sqrt(_),M=Math.atan2(w,d*v);x=Math.sin(x*M)/w,a=Math.sin(a*M)/w}let y=a*v;if(c=c*x+p*y,l=l*x+h*y,u=u*x+m*y,f=f*x+g*y,x===1-a){let w=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=w,l*=w,u*=w,f*=w}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],f=r[o],p=r[o+1],h=r[o+2],m=r[o+3];return t[e]=a*m+u*f+c*h-l*p,t[e+1]=c*m+u*p+l*f-a*h,t[e+2]=l*m+u*h+a*p-c*f,t[e+3]=u*m-a*f-c*p-l*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),f=a(r/2),p=c(i/2),h=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=p*u*f+l*h*m,this._y=l*h*f-p*u*m,this._z=l*u*m+p*h*f,this._w=l*u*f-p*h*m;break;case"YXZ":this._x=p*u*f+l*h*m,this._y=l*h*f-p*u*m,this._z=l*u*m-p*h*f,this._w=l*u*f+p*h*m;break;case"ZXY":this._x=p*u*f-l*h*m,this._y=l*h*f+p*u*m,this._z=l*u*m+p*h*f,this._w=l*u*f-p*h*m;break;case"ZYX":this._x=p*u*f-l*h*m,this._y=l*h*f+p*u*m,this._z=l*u*m-p*h*f,this._w=l*u*f+p*h*m;break;case"YZX":this._x=p*u*f+l*h*m,this._y=l*h*f+p*u*m,this._z=l*u*m-p*h*f,this._w=l*u*f-p*h*m;break;case"XZY":this._x=p*u*f-l*h*m,this._y=l*h*f-p*u*m,this._z=l*u*m+p*h*f,this._w=l*u*f+p*h*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],f=e[10],p=i+a+f;if(p>0){let h=.5/Math.sqrt(p+1);this._w=.25/h,this._x=(u-c)*h,this._y=(r-l)*h,this._z=(o-s)*h}else if(i>a&&i>f){let h=2*Math.sqrt(1+i-a-f);this._w=(u-c)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+l)/h}else if(a>f){let h=2*Math.sqrt(1+a-i-f);this._w=(r-l)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(c+u)/h}else{let h=2*Math.sqrt(1+f-i-a);this._w=(o-s)/h,this._x=(r+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let h=1-e;return this._w=h*o+e*this._w,this._x=h*i+e*this._x,this._y=h*s+e*this._y,this._z=h*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-e)*u)/l,p=Math.sin(e*u)/l;return this._w=o*f+this._w*p,this._x=i*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),u=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+c*l+o*f-a*u,this.y=i+c*u+a*l-r*f,this.z=s+c*f+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Nf.copy(this).projectOnVector(t),this.sub(Nf)}reflect(t){return this.sub(Nf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nf=new F,Rm=new pn,ae=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],f=i[7],p=i[2],h=i[5],m=i[8],g=s[0],x=s[3],d=s[6],v=s[1],_=s[4],y=s[7],w=s[2],M=s[5],b=s[8];return r[0]=o*g+a*v+c*w,r[3]=o*x+a*_+c*M,r[6]=o*d+a*y+c*b,r[1]=l*g+u*v+f*w,r[4]=l*x+u*_+f*M,r[7]=l*d+u*y+f*b,r[2]=p*g+h*v+m*w,r[5]=p*x+h*_+m*M,r[8]=p*d+h*y+m*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*o-a*l,p=a*c-u*r,h=l*r-o*c,m=e*f+i*p+s*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=f*g,t[1]=(s*l-u*i)*g,t[2]=(a*i-s*o)*g,t[3]=p*g,t[4]=(u*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=h*g,t[7]=(i*c-l*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Of.makeScale(t,e)),this}rotate(t){return this.premultiply(Of.makeRotation(-t)),this}translate(t,e){return this.premultiply(Of.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Of=new ae;function kd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Wo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function K0(){let n=Wo("canvas");return n.style.display="block",n}var Pm={};function Xo(n){n in Pm||(Pm[n]=!0,console.warn(n))}function j0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Im=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lm=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Q1(){let n={enabled:!0,workingColorSpace:Pr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ee&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ee&&(s.r=Ho(s.r),s.g=Ho(s.g),s.b=Ho(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rs?hc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Xo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Xo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Pr]:{primaries:t,whitePoint:i,transfer:hc,toXYZ:Im,fromXYZ:Lm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:i,transfer:Ee,toXYZ:Im,fromXYZ:Lm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),n}var ve=Q1();function Ms(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ho(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Co,fh=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Co===void 0&&(Co=Wo("canvas")),Co.width=t.width,Co.height=t.height;let s=Co.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Co}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ms(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ms(e[i]/255)*255):e[i]=Ms(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ty=0,qo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ty++}),this.uuid=ra(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(kf(s[o].image)):r.push(kf(s[o]))}else r=kf(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function kf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?fh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ey=0,Bf=new F,Tn=class n extends bs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=$i,s=$i,r=je,o=yi,a=Yn,c=Oi,l=n.DEFAULT_ANISOTROPY,u=Rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ey++}),this.uuid=ra(),this.name="",this.source=new qo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Bf).x}get height(){return this.source.getSize(Bf).y}get depth(){return this.source.getSize(Bf).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ed)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zi:t.x=t.x-Math.floor(t.x);break;case $i:t.x=t.x<0?0:1;break;case hh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zi:t.y=t.y-Math.floor(t.y);break;case $i:t.y=t.y<0?0:1;break;case hh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Ed;Tn.DEFAULT_ANISOTROPY=1;var xe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],u=c[4],f=c[8],p=c[1],h=c[5],m=c[9],g=c[2],x=c[6],d=c[10];if(Math.abs(u-p)<.01&&Math.abs(f-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+g)<.1&&Math.abs(m+x)<.1&&Math.abs(l+h+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,y=(h+1)/2,w=(d+1)/2,M=(u+p)/4,b=(f+g)/4,E=(m+x)/4;return _>y&&_>w?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=M/i,r=b/i):y>w?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=M/s,r=E/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=b/r,s=E/r),this.set(i,s,r,e),this}let v=Math.sqrt((x-m)*(x-m)+(f-g)*(f-g)+(p-u)*(p-u));return Math.abs(v)<.001&&(v=1),this.x=(x-m)/v,this.y=(f-g)/v,this.z=(p-u)/v,this.w=Math.acos((l+h+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dh=class extends bs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Tn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new qo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends dh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ir=class extends Tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ph=class extends Tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fi=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ii):Ii.fromBufferAttribute(r,o),Ii.applyMatrix4(t.matrixWorld),this.expandByPoint(Ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Dl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Dl.copy(i.boundingBox)),Dl.applyMatrix4(t.matrixWorld),this.union(Dl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ii),Ii.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(tc),Ul.subVectors(this.max,tc),Ro.subVectors(t.a,tc),Po.subVectors(t.b,tc),Io.subVectors(t.c,tc),Bs.subVectors(Po,Ro),Vs.subVectors(Io,Po),wr.subVectors(Ro,Io);let e=[0,-Bs.z,Bs.y,0,-Vs.z,Vs.y,0,-wr.z,wr.y,Bs.z,0,-Bs.x,Vs.z,0,-Vs.x,wr.z,0,-wr.x,-Bs.y,Bs.x,0,-Vs.y,Vs.x,0,-wr.y,wr.x,0];return!Vf(e,Ro,Po,Io,Ul)||(e=[1,0,0,0,1,0,0,0,1],!Vf(e,Ro,Po,Io,Ul))?!1:(Fl.crossVectors(Bs,Vs),e=[Fl.x,Fl.y,Fl.z],Vf(e,Ro,Po,Io,Ul))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ms),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ms=[new F,new F,new F,new F,new F,new F,new F,new F],Ii=new F,Dl=new Fi,Ro=new F,Po=new F,Io=new F,Bs=new F,Vs=new F,wr=new F,tc=new F,Ul=new F,Fl=new F,Sr=new F;function Vf(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Sr.fromArray(n,r);let a=s.x*Math.abs(Sr.x)+s.y*Math.abs(Sr.y)+s.z*Math.abs(Sr.z),c=t.dot(Sr),l=e.dot(Sr),u=i.dot(Sr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var ny=new Fi,ec=new F,Hf=new F,Xn=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):ny.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ec.subVectors(t,this.center);let e=ec.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ec,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ec.copy(t.center).add(Hf)),this.expandByPoint(ec.copy(t.center).sub(Hf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},gs=new F,Gf=new F,Nl=new F,Hs=new F,Wf=new F,Ol=new F,Xf=new F,Lr=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gs.copy(this.origin).addScaledVector(this.direction,e),gs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Gf.copy(t).add(e).multiplyScalar(.5),Nl.copy(e).sub(t).normalize(),Hs.copy(this.origin).sub(Gf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Nl),a=Hs.dot(this.direction),c=-Hs.dot(Nl),l=Hs.lengthSq(),u=Math.abs(1-o*o),f,p,h,m;if(u>0)if(f=o*c-a,p=o*a-c,m=r*u,f>=0)if(p>=-m)if(p<=m){let g=1/u;f*=g,p*=g,h=f*(f+o*p+2*a)+p*(o*f+p+2*c)+l}else p=r,f=Math.max(0,-(o*p+a)),h=-f*f+p*(p+2*c)+l;else p=-r,f=Math.max(0,-(o*p+a)),h=-f*f+p*(p+2*c)+l;else p<=-m?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-c),r),h=-f*f+p*(p+2*c)+l):p<=m?(f=0,p=Math.min(Math.max(-r,-c),r),h=p*(p+2*c)+l):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-c),r),h=-f*f+p*(p+2*c)+l);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),h=-f*f+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Gf).addScaledVector(Nl,p),h}intersectSphere(t,e){gs.subVectors(t.center,this.origin);let i=gs.dot(this.direction),s=gs.dot(gs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(i=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(i=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),u>=0?(r=(t.min.y-p.y)*u,o=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,o=(t.min.y-p.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-p.z)*f,c=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,c=(t.min.z-p.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,gs)!==null}intersectTriangle(t,e,i,s,r){Wf.subVectors(e,t),Ol.subVectors(i,t),Xf.crossVectors(Wf,Ol);let o=this.direction.dot(Xf),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Hs.subVectors(this.origin,t);let c=a*this.direction.dot(Ol.crossVectors(Hs,Ol));if(c<0)return null;let l=a*this.direction.dot(Wf.cross(Hs));if(l<0||c+l>o)return null;let u=-a*Hs.dot(Xf);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class n{constructor(t,e,i,s,r,o,a,c,l,u,f,p,h,m,g,x){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,u,f,p,h,m,g,x)}set(t,e,i,s,r,o,a,c,l,u,f,p,h,m,g,x){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=f,d[14]=p,d[3]=h,d[7]=m,d[11]=g,d[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Lo.setFromMatrixColumn(t,0).length(),r=1/Lo.setFromMatrixColumn(t,1).length(),o=1/Lo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=o*u,h=o*f,m=a*u,g=a*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=h+m*l,e[5]=p-g*l,e[9]=-a*c,e[2]=g-p*l,e[6]=m+h*l,e[10]=o*c}else if(t.order==="YXZ"){let p=c*u,h=c*f,m=l*u,g=l*f;e[0]=p+g*a,e[4]=m*a-h,e[8]=o*l,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=h*a-m,e[6]=g+p*a,e[10]=o*c}else if(t.order==="ZXY"){let p=c*u,h=c*f,m=l*u,g=l*f;e[0]=p-g*a,e[4]=-o*f,e[8]=m+h*a,e[1]=h+m*a,e[5]=o*u,e[9]=g-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let p=o*u,h=o*f,m=a*u,g=a*f;e[0]=c*u,e[4]=m*l-h,e[8]=p*l+g,e[1]=c*f,e[5]=g*l+p,e[9]=h*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let p=o*c,h=o*l,m=a*c,g=a*l;e[0]=c*u,e[4]=g-p*f,e[8]=m*f+h,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=h*f+m,e[10]=p-g*f}else if(t.order==="XZY"){let p=o*c,h=o*l,m=a*c,g=a*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=p*f+g,e[5]=o*u,e[9]=h*f-m,e[2]=m*f-h,e[6]=a*u,e[10]=g*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(iy,t,sy)}lookAt(t,e,i){let s=this.elements;return ci.subVectors(t,e),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),Gs.crossVectors(i,ci),Gs.lengthSq()===0&&(Math.abs(i.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),Gs.crossVectors(i,ci)),Gs.normalize(),kl.crossVectors(ci,Gs),s[0]=Gs.x,s[4]=kl.x,s[8]=ci.x,s[1]=Gs.y,s[5]=kl.y,s[9]=ci.y,s[2]=Gs.z,s[6]=kl.z,s[10]=ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],f=i[5],p=i[9],h=i[13],m=i[2],g=i[6],x=i[10],d=i[14],v=i[3],_=i[7],y=i[11],w=i[15],M=s[0],b=s[4],E=s[8],S=s[12],T=s[1],R=s[5],L=s[9],N=s[13],B=s[2],k=s[6],G=s[10],j=s[14],q=s[3],st=s[7],ft=s[11],Y=s[15];return r[0]=o*M+a*T+c*B+l*q,r[4]=o*b+a*R+c*k+l*st,r[8]=o*E+a*L+c*G+l*ft,r[12]=o*S+a*N+c*j+l*Y,r[1]=u*M+f*T+p*B+h*q,r[5]=u*b+f*R+p*k+h*st,r[9]=u*E+f*L+p*G+h*ft,r[13]=u*S+f*N+p*j+h*Y,r[2]=m*M+g*T+x*B+d*q,r[6]=m*b+g*R+x*k+d*st,r[10]=m*E+g*L+x*G+d*ft,r[14]=m*S+g*N+x*j+d*Y,r[3]=v*M+_*T+y*B+w*q,r[7]=v*b+_*R+y*k+w*st,r[11]=v*E+_*L+y*G+w*ft,r[15]=v*S+_*N+y*j+w*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],p=t[10],h=t[14],m=t[3],g=t[7],x=t[11],d=t[15];return m*(+r*c*f-s*l*f-r*a*p+i*l*p+s*a*h-i*c*h)+g*(+e*c*h-e*l*p+r*o*p-s*o*h+s*l*u-r*c*u)+x*(+e*l*f-e*a*h-r*o*f+i*o*h+r*a*u-i*l*u)+d*(-s*a*u-e*c*f+e*a*p+s*o*f-i*o*p+i*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],p=t[10],h=t[11],m=t[12],g=t[13],x=t[14],d=t[15],v=f*x*l-g*p*l+g*c*h-a*x*h-f*c*d+a*p*d,_=m*p*l-u*x*l-m*c*h+o*x*h+u*c*d-o*p*d,y=u*g*l-m*f*l+m*a*h-o*g*h-u*a*d+o*f*d,w=m*f*c-u*g*c-m*a*p+o*g*p+u*a*x-o*f*x,M=e*v+i*_+s*y+r*w;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/M;return t[0]=v*b,t[1]=(g*p*r-f*x*r-g*s*h+i*x*h+f*s*d-i*p*d)*b,t[2]=(a*x*r-g*c*r+g*s*l-i*x*l-a*s*d+i*c*d)*b,t[3]=(f*c*r-a*p*r-f*s*l+i*p*l+a*s*h-i*c*h)*b,t[4]=_*b,t[5]=(u*x*r-m*p*r+m*s*h-e*x*h-u*s*d+e*p*d)*b,t[6]=(m*c*r-o*x*r-m*s*l+e*x*l+o*s*d-e*c*d)*b,t[7]=(o*p*r-u*c*r+u*s*l-e*p*l-o*s*h+e*c*h)*b,t[8]=y*b,t[9]=(m*f*r-u*g*r-m*i*h+e*g*h+u*i*d-e*f*d)*b,t[10]=(o*g*r-m*a*r+m*i*l-e*g*l-o*i*d+e*a*d)*b,t[11]=(u*a*r-o*f*r-u*i*l+e*f*l+o*i*h-e*a*h)*b,t[12]=w*b,t[13]=(u*g*s-m*f*s+m*i*p-e*g*p-u*i*x+e*f*x)*b,t[14]=(m*a*s-o*g*s-m*i*c+e*g*c+o*i*x-e*a*x)*b,t[15]=(o*f*s-u*a*s+u*i*c-e*f*c-o*i*p+e*a*p)*b,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,f=a+a,p=r*l,h=r*u,m=r*f,g=o*u,x=o*f,d=a*f,v=c*l,_=c*u,y=c*f,w=i.x,M=i.y,b=i.z;return s[0]=(1-(g+d))*w,s[1]=(h+y)*w,s[2]=(m-_)*w,s[3]=0,s[4]=(h-y)*M,s[5]=(1-(p+d))*M,s[6]=(x+v)*M,s[7]=0,s[8]=(m+_)*b,s[9]=(x-v)*b,s[10]=(1-(p+g))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Lo.set(s[0],s[1],s[2]).length(),o=Lo.set(s[4],s[5],s[6]).length(),a=Lo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Li.copy(this);let l=1/r,u=1/o,f=1/a;return Li.elements[0]*=l,Li.elements[1]*=l,Li.elements[2]*=l,Li.elements[4]*=u,Li.elements[5]*=u,Li.elements[6]*=u,Li.elements[8]*=f,Li.elements[9]*=f,Li.elements[10]*=f,e.setFromRotationMatrix(Li),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Di,c=!1){let l=this.elements,u=2*r/(e-t),f=2*r/(i-s),p=(e+t)/(e-t),h=(i+s)/(i-s),m,g;if(c)m=r/(o-r),g=o*r/(o-r);else if(a===Di)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===uc)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Di,c=!1){let l=this.elements,u=2/(e-t),f=2/(i-s),p=-(e+t)/(e-t),h=-(i+s)/(i-s),m,g;if(c)m=1/(o-r),g=o/(o-r);else if(a===Di)m=-2/(o-r),g=-(o+r)/(o-r);else if(a===uc)m=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=f,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Lo=new F,Li=new qt,iy=new F(0,0,0),sy=new F(1,1,1),Gs=new F,kl=new F,ci=new F,zm=new qt,Dm=new pn,qn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],p=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-me(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(me(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return zm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zm,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dm.setFromEuler(this),this.setFromQuaternion(Dm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var dc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ry=0,Um=new F,zo=new pn,xs=new qt,Bl=new F,nc=new F,oy=new F,ay=new pn,Fm=new F(1,0,0),Nm=new F(0,1,0),Om=new F(0,0,1),km={type:"added"},cy={type:"removed"},Do={type:"childadded",child:null},qf={type:"childremoved",child:null},rn=class n extends bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ry++}),this.uuid=ra(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new F,e=new qn,i=new pn,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qt},normalMatrix:{value:new ae}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zo.setFromAxisAngle(t,e),this.quaternion.multiply(zo),this}rotateOnWorldAxis(t,e){return zo.setFromAxisAngle(t,e),this.quaternion.premultiply(zo),this}rotateX(t){return this.rotateOnAxis(Fm,t)}rotateY(t){return this.rotateOnAxis(Nm,t)}rotateZ(t){return this.rotateOnAxis(Om,t)}translateOnAxis(t,e){return Um.copy(t).applyQuaternion(this.quaternion),this.position.add(Um.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fm,t)}translateY(t){return this.translateOnAxis(Nm,t)}translateZ(t){return this.translateOnAxis(Om,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Bl.copy(t):Bl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),nc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xs.lookAt(nc,Bl,this.up):xs.lookAt(Bl,nc,this.up),this.quaternion.setFromRotationMatrix(xs),s&&(xs.extractRotation(s.matrixWorld),zo.setFromRotationMatrix(xs),this.quaternion.premultiply(zo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(km),Do.child=t,this.dispatchEvent(Do),Do.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cy),qf.child=t,this.dispatchEvent(qf),qf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xs.multiply(t.parent.matrixWorld)),t.applyMatrix4(xs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(km),Do.child=t,this.dispatchEvent(Do),Do.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nc,t,oy),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nc,ay,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),f=o(t.shapes),p=o(t.skeletons),h=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),h.length>0&&(i.animations=h),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};rn.DEFAULT_UP=new F(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zi=new F,ys=new F,Yf=new F,vs=new F,Uo=new F,Fo=new F,Bm=new F,$f=new F,Zf=new F,Jf=new F,Kf=new xe,jf=new xe,Qf=new xe,qs=class n{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),zi.subVectors(t,e),s.cross(zi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){zi.subVectors(s,e),ys.subVectors(i,e),Yf.subVectors(t,e);let o=zi.dot(zi),a=zi.dot(ys),c=zi.dot(Yf),l=ys.dot(ys),u=ys.dot(Yf),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,h=(l*c-a*u)*p,m=(o*u-a*c)*p;return r.set(1-h-m,m,h)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,vs)===null?!1:vs.x>=0&&vs.y>=0&&vs.x+vs.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,vs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,vs.x),c.addScaledVector(o,vs.y),c.addScaledVector(a,vs.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Kf.setScalar(0),jf.setScalar(0),Qf.setScalar(0),Kf.fromBufferAttribute(t,e),jf.fromBufferAttribute(t,i),Qf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Kf,r.x),o.addScaledVector(jf,r.y),o.addScaledVector(Qf,r.z),o}static isFrontFacing(t,e,i,s){return zi.subVectors(i,e),ys.subVectors(t,e),zi.cross(ys).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zi.subVectors(this.c,this.b),ys.subVectors(this.a,this.b),zi.cross(ys).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Uo.subVectors(s,i),Fo.subVectors(r,i),$f.subVectors(t,i);let c=Uo.dot($f),l=Fo.dot($f);if(c<=0&&l<=0)return e.copy(i);Zf.subVectors(t,s);let u=Uo.dot(Zf),f=Fo.dot(Zf);if(u>=0&&f<=u)return e.copy(s);let p=c*f-u*l;if(p<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(i).addScaledVector(Uo,o);Jf.subVectors(t,r);let h=Uo.dot(Jf),m=Fo.dot(Jf);if(m>=0&&h<=m)return e.copy(r);let g=h*l-c*m;if(g<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(i).addScaledVector(Fo,a);let x=u*m-h*f;if(x<=0&&f-u>=0&&h-m>=0)return Bm.subVectors(r,s),a=(f-u)/(f-u+(h-m)),e.copy(s).addScaledVector(Bm,a);let d=1/(x+g+p);return o=g*d,a=p*d,e.copy(i).addScaledVector(Uo,o).addScaledVector(Fo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Q0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ws={h:0,s:0,l:0},Vl={h:0,s:0,l:0};function td(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ht=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=i,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ve.workingColorSpace){if(t=j1(t,1),e=me(e,0,1),i=me(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=td(o,r,t+1/3),this.g=td(o,r,t),this.b=td(o,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=Be){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let i=Q0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}copyLinearToSRGB(t){return this.r=Ho(t.r),this.g=Ho(t.g),this.b=Ho(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return ve.workingToColorSpace(On.copy(this),t),Math.round(me(On.r*255,0,255))*65536+Math.round(me(On.g*255,0,255))*256+Math.round(me(On.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(On.copy(this),e);let i=On.r,s=On.g,r=On.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(On.copy(this),e),t.r=On.r,t.g=On.g,t.b=On.b,t}getStyle(t=Be){ve.workingToColorSpace(On.copy(this),t);let e=On.r,i=On.g,s=On.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ws),this.setHSL(Ws.h+t,Ws.s+e,Ws.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ws),t.getHSL(Vl);let i=Ff(Ws.h,Vl.h,e),s=Ff(Ws.s,Vl.s,e),r=Ff(Ws.l,Vl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},On=new Ht;Ht.NAMES=Q0;var ly=0,Ji=class extends bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ly++}),this.uuid=ra(),this.name="",this.type="Material",this.blending=Cr,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ch,this.blendDst=lh,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Er,this.stencilZFail=Er,this.stencilZPass=Er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Cr&&(i.blending=this.blending),this.side!==Ui&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ch&&(i.blendSrc=this.blendSrc),this.blendDst!==lh&&(i.blendDst=this.blendDst),this.blendEquation!==Ys&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Rr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Er&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Er&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Er&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ws=class extends Ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Ad,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var cn=new F,Hl=new Bt,hy=0,ye=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hy++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=pd,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Hl.fromBufferAttribute(this,e),Hl.applyMatrix3(t),this.setXY(e,Hl.x,Hl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix3(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Qa(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=jn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qa(e,this.array)),e}setX(t,e){return this.normalized&&(e=jn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qa(e,this.array)),e}setY(t,e){return this.normalized&&(e=jn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qa(e,this.array)),e}setZ(t,e){return this.normalized&&(e=jn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qa(e,this.array)),e}setW(t,e){return this.normalized&&(e=jn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=jn(e,this.array),i=jn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=jn(e,this.array),i=jn(i,this.array),s=jn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=jn(e,this.array),i=jn(i,this.array),s=jn(s,this.array),r=jn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==pd&&(t.usage=this.usage),t}},pc=class extends ye{constructor(t,e,i){super(new Int8Array(t),e,i)}};var mc=class extends ye{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var gc=class extends ye{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Pt=class extends ye{constructor(t,e,i){super(new Float32Array(t),e,i)}},uy=0,xi=new qt,ed=new rn,No=new F,li=new Fi,ic=new Fi,wn=new F,de=class n extends bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uy++}),this.uuid=ra(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kd(t)?gc:mc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ae().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xi.makeRotationFromQuaternion(t),this.applyMatrix4(xi),this}rotateX(t){return xi.makeRotationX(t),this.applyMatrix4(xi),this}rotateY(t){return xi.makeRotationY(t),this.applyMatrix4(xi),this}rotateZ(t){return xi.makeRotationZ(t),this.applyMatrix4(xi),this}translate(t,e,i){return xi.makeTranslation(t,e,i),this.applyMatrix4(xi),this}scale(t,e,i){return xi.makeScale(t,e,i),this.applyMatrix4(xi),this}lookAt(t){return ed.lookAt(t),ed.updateMatrix(),this.applyMatrix4(ed.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(No).negate(),this.translate(No.x,No.y,No.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Pt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];li.setFromBufferAttribute(r),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(li.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ic.setFromBufferAttribute(a),this.morphTargetsRelative?(wn.addVectors(li.min,ic.min),li.expandByPoint(wn),wn.addVectors(li.max,ic.max),li.expandByPoint(wn)):(li.expandByPoint(ic.min),li.expandByPoint(ic.max))}li.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)wn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(wn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)wn.fromBufferAttribute(a,l),c&&(No.fromBufferAttribute(t,l),wn.add(No)),s=Math.max(s,i.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ye(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<i.count;E++)a[E]=new F,c[E]=new F;let l=new F,u=new F,f=new F,p=new Bt,h=new Bt,m=new Bt,g=new F,x=new F;function d(E,S,T){l.fromBufferAttribute(i,E),u.fromBufferAttribute(i,S),f.fromBufferAttribute(i,T),p.fromBufferAttribute(r,E),h.fromBufferAttribute(r,S),m.fromBufferAttribute(r,T),u.sub(l),f.sub(l),h.sub(p),m.sub(p);let R=1/(h.x*m.y-m.x*h.y);isFinite(R)&&(g.copy(u).multiplyScalar(m.y).addScaledVector(f,-h.y).multiplyScalar(R),x.copy(f).multiplyScalar(h.x).addScaledVector(u,-m.x).multiplyScalar(R),a[E].add(g),a[S].add(g),a[T].add(g),c[E].add(x),c[S].add(x),c[T].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let E=0,S=v.length;E<S;++E){let T=v[E],R=T.start,L=T.count;for(let N=R,B=R+L;N<B;N+=3)d(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let _=new F,y=new F,w=new F,M=new F;function b(E){w.fromBufferAttribute(s,E),M.copy(w);let S=a[E];_.copy(S),_.sub(w.multiplyScalar(w.dot(S))).normalize(),y.crossVectors(M,S);let R=y.dot(c[E])<0?-1:1;o.setXYZW(E,_.x,_.y,_.z,R)}for(let E=0,S=v.length;E<S;++E){let T=v[E],R=T.start,L=T.count;for(let N=R,B=R+L;N<B;N+=3)b(t.getX(N+0)),b(t.getX(N+1)),b(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,h=i.count;p<h;p++)i.setXYZ(p,0,0,0);let s=new F,r=new F,o=new F,a=new F,c=new F,l=new F,u=new F,f=new F;if(t)for(let p=0,h=t.count;p<h;p+=3){let m=t.getX(p+0),g=t.getX(p+1),x=t.getX(p+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),a.add(u),c.add(u),l.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(x,l.x,l.y,l.z)}else for(let p=0,h=e.count;p<h;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)wn.fromBufferAttribute(t,e),wn.normalize(),t.setXYZ(e,wn.x,wn.y,wn.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,f=a.normalized,p=new l.constructor(c.length*u),h=0,m=0;for(let g=0,x=c.length;g<x;g++){a.isInterleavedBufferAttribute?h=c[g]*a.data.stride+a.offset:h=c[g]*u;for(let d=0;d<u;d++)p[m++]=l[h++]}return new ye(p,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let p=l[u],h=t(p,i);c.push(h)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,p=l.length;f<p;f++){let h=l[f];u.push(h.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],f=r[l];for(let p=0,h=f.length;p<h;p++)u.push(f[p].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vm=new qt,Tr=new Lr,Gl=new Xn,Hm=new F,Wl=new F,Xl=new F,ql=new F,nd=new F,Yl=new F,Gm=new F,$l=new F,ie=class extends rn{constructor(t=new de,e=new ws){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Yl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],f=r[c];u!==0&&(nd.fromBufferAttribute(f,t),o?Yl.addScaledVector(nd,u):Yl.addScaledVector(nd.sub(e),u))}e.add(Yl)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Gl.copy(i.boundingSphere),Gl.applyMatrix4(r),Tr.copy(t.ray).recast(t.near),!(Gl.containsPoint(Tr.origin)===!1&&(Tr.intersectSphere(Gl,Hm)===null||Tr.origin.distanceToSquared(Hm)>(t.far-t.near)**2))&&(Vm.copy(r).invert(),Tr.copy(t.ray).applyMatrix4(Vm),!(i.boundingBox!==null&&Tr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Tr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,p=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=p.length;m<g;m++){let x=p[m],d=o[x.materialIndex],v=Math.max(x.start,h.start),_=Math.min(a.count,Math.min(x.start+x.count,h.start+h.count));for(let y=v,w=_;y<w;y+=3){let M=a.getX(y),b=a.getX(y+1),E=a.getX(y+2);s=Zl(this,d,t,i,l,u,f,M,b,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,h.start),g=Math.min(a.count,h.start+h.count);for(let x=m,d=g;x<d;x+=3){let v=a.getX(x),_=a.getX(x+1),y=a.getX(x+2);s=Zl(this,o,t,i,l,u,f,v,_,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,g=p.length;m<g;m++){let x=p[m],d=o[x.materialIndex],v=Math.max(x.start,h.start),_=Math.min(c.count,Math.min(x.start+x.count,h.start+h.count));for(let y=v,w=_;y<w;y+=3){let M=y,b=y+1,E=y+2;s=Zl(this,d,t,i,l,u,f,M,b,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,h.start),g=Math.min(c.count,h.start+h.count);for(let x=m,d=g;x<d;x+=3){let v=x,_=x+1,y=x+2;s=Zl(this,o,t,i,l,u,f,v,_,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function fy(n,t,e,i,s,r,o,a){let c;if(t.side===Ln?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Ui,a),c===null)return null;$l.copy(a),$l.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo($l);return l<e.near||l>e.far?null:{distance:l,point:$l.clone(),object:n}}function Zl(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Wl),n.getVertexPosition(c,Xl),n.getVertexPosition(l,ql);let u=fy(n,t,e,i,Wl,Xl,ql,Gm);if(u){let f=new F;qs.getBarycoord(Gm,Wl,Xl,ql,f),s&&(u.uv=qs.getInterpolatedAttribute(s,a,c,l,f,new Bt)),r&&(u.uv1=qs.getInterpolatedAttribute(r,a,c,l,f,new Bt)),o&&(u.normal=qs.getInterpolatedAttribute(o,a,c,l,f,new F),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new F,materialIndex:0};qs.getNormal(Wl,Xl,ql,p.normal),u.face=p,u.barycoord=f}return u}var $s=class n extends de{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],f=[],p=0,h=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Pt(l,3)),this.setAttribute("normal",new Pt(u,3)),this.setAttribute("uv",new Pt(f,2));function m(g,x,d,v,_,y,w,M,b,E,S){let T=y/b,R=w/E,L=y/2,N=w/2,B=M/2,k=b+1,G=E+1,j=0,q=0,st=new F;for(let ft=0;ft<G;ft++){let Y=ft*R-N;for(let rt=0;rt<k;rt++){let at=rt*T-L;st[g]=at*v,st[x]=Y*_,st[d]=B,l.push(st.x,st.y,st.z),st[g]=0,st[x]=0,st[d]=M>0?1:-1,u.push(st.x,st.y,st.z),f.push(rt/b),f.push(1-ft/E),j+=1}}for(let ft=0;ft<E;ft++)for(let Y=0;Y<b;Y++){let rt=p+Y+k*ft,at=p+Y+k*(ft+1),zt=p+(Y+1)+k*(ft+1),Nt=p+(Y+1)+k*ft;c.push(rt,at,Nt),c.push(at,zt,Nt),q+=6}a.addGroup(h,q,S),h+=q,p+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Vr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Bn(n){let t={};for(let e=0;e<n.length;e++){let i=Vr(n[e]);for(let s in i)t[s]=i[s]}return t}function dy(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Bd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var tg={clone:Vr,merge:Bn},py=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,my=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends Ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=py,this.fragmentShader=my,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vr(t.uniforms),this.uniformsGroups=dy(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},xc=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xs=new F,Wm=new Bt,Xm=new Bt,Sn=class extends xc{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Uf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fc*2*Math.atan(Math.tan(Uf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xs.x,Xs.y).multiplyScalar(-t/Xs.z),Xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xs.x,Xs.y).multiplyScalar(-t/Xs.z)}getViewSize(t,e){return this.getViewBounds(t,Wm,Xm),e.subVectors(Xm,Wm)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Uf*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Oo=-90,ko=1,mh=class extends rn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Sn(Oo,ko,t,e);s.layers=this.layers,this.add(s);let r=new Sn(Oo,ko,t,e);r.layers=this.layers,this.add(r);let o=new Sn(Oo,ko,t,e);o.layers=this.layers,this.add(o);let a=new Sn(Oo,ko,t,e);a.layers=this.layers,this.add(a);let c=new Sn(Oo,ko,t,e);c.layers=this.layers,this.add(c);let l=new Sn(Oo,ko,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===uc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(f,p,h),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},yc=class extends Tn{constructor(t=[],e=kr,i,s,r,o,a,c,l,u){super(t,e,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},gh=class extends ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new yc(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $s(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:Vr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ln,blending:Ni});r.uniforms.tEquirect.value=e;let o=new ie(s,r),a=e.minFilter;return e.minFilter===yi&&(e.minFilter=je),new mh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},_s=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},gy={type:"move"},Yo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _s,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _s,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _s,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,i),d=this._getHandJoint(l,g);x!==null&&(d.matrix.fromArray(x.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=x.radius),d.visible=x!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=u.position.distanceTo(f.position),h=.02,m=.005;l.inputState.pinching&&p>h+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=h-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gy)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new _s;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var vc=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ht(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ss=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var qm=new F,Ym=new xe,$m=new xe,xy=new F,Zm=new qt,Jl=new F,id=new Xn,Jm=new qt,sd=new Lr,_c=class extends ie{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ld,this.bindMatrix=new qt,this.bindMatrixInverse=new qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Fi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Jl),this.boundingBox.expandByPoint(Jl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Xn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Jl),this.boundingSphere.expandByPoint(Jl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),id.copy(this.boundingSphere),id.applyMatrix4(s),t.ray.intersectsSphere(id)!==!1&&(Jm.copy(s).invert(),sd.copy(t.ray).applyMatrix4(Jm),!(this.boundingBox!==null&&sd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,sd)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new xe,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===ld?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===B0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Ym.fromBufferAttribute(s.attributes.skinIndex,t),$m.fromBufferAttribute(s.attributes.skinWeight,t),qm.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=$m.getComponent(r);if(o!==0){let a=Ym.getComponent(r);Zm.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(xy.copy(qm).applyMatrix4(Zm),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},$o=class extends rn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ts=class extends Tn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=Qn,u=Qn,f,p){super(null,o,a,c,l,u,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Km=new qt,yy=new qt,Mc=class n{constructor(t=[],e=[]){this.uuid=ra(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new qt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new qt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:yy;Km.multiplyMatrices(a,e[r]),Km.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Ts(e,t,t,Yn,vi);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new $o),this.bones.push(o),this.boneInverses.push(new qt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},Zs=class extends ye{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Bo=new qt,jm=new qt,Kl=[],Qm=new Fi,vy=new qt,sc=new ie,rc=new Xn,kn=class extends ie{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,vy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Bo),Qm.copy(t.boundingBox).applyMatrix4(Bo),this.boundingBox.union(Qm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Bo),rc.copy(t.boundingSphere).applyMatrix4(Bo),this.boundingSphere.union(rc)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(sc.geometry=this.geometry,sc.material=this.material,sc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rc.copy(this.boundingSphere),rc.applyMatrix4(i),t.ray.intersectsSphere(rc)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Bo),jm.multiplyMatrices(i,Bo),sc.matrixWorld=jm,sc.raycast(t,Kl);for(let o=0,a=Kl.length;o<a;o++){let c=Kl[o];c.instanceId=r,c.object=this,e.push(c)}Kl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Zs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ts(new Float32Array(s*this.count),s,this.count,qh,vi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},rd=new F,_y=new F,My=new ae,Yi=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=rd.subVectors(i,e).cross(_y.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(rd),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||My.getNormalMatrix(t),s=this.coplanarPoint(rd).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ar=new Xn,by=new Bt(.5,.5),jl=new F,Zo=class{constructor(t=new Yi,e=new Yi,i=new Yi,s=new Yi,r=new Yi,o=new Yi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Di,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],f=r[5],p=r[6],h=r[7],m=r[8],g=r[9],x=r[10],d=r[11],v=r[12],_=r[13],y=r[14],w=r[15];if(s[0].setComponents(l-o,h-u,d-m,w-v).normalize(),s[1].setComponents(l+o,h+u,d+m,w+v).normalize(),s[2].setComponents(l+a,h+f,d+g,w+_).normalize(),s[3].setComponents(l-a,h-f,d-g,w-_).normalize(),i)s[4].setComponents(c,p,x,y).normalize(),s[5].setComponents(l-c,h-p,d-x,w-y).normalize();else if(s[4].setComponents(l-c,h-p,d-x,w-y).normalize(),e===Di)s[5].setComponents(l+c,h+p,d+x,w+y).normalize();else if(e===uc)s[5].setComponents(c,p,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ar.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ar.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ar)}intersectsSprite(t){Ar.center.set(0,0,0);let e=by.distanceTo(t.center);return Ar.radius=.7071067811865476+e,Ar.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ar)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(jl.x=s.normal.x>0?t.max.x:t.min.x,jl.y=s.normal.y>0?t.max.y:t.min.y,jl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(jl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var zr=class extends Ji{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},xh=new F,yh=new F,t0=new qt,oc=new Lr,Ql=new Xn,od=new F,e0=new F,vh=class extends rn{constructor(t=new de,e=new zr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)xh.fromBufferAttribute(e,s-1),yh.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=xh.distanceTo(yh);t.setAttribute("lineDistance",new Pt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ql.copy(i.boundingSphere),Ql.applyMatrix4(s),Ql.radius+=r,t.ray.intersectsSphere(Ql)===!1)return;t0.copy(s).invert(),oc.copy(t.ray).applyMatrix4(t0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,p=i.attributes.position;if(u!==null){let h=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let g=h,x=m-1;g<x;g+=l){let d=u.getX(g),v=u.getX(g+1),_=th(this,t,oc,c,d,v,g);_&&e.push(_)}if(this.isLineLoop){let g=u.getX(m-1),x=u.getX(h),d=th(this,t,oc,c,g,x,m-1);d&&e.push(d)}}else{let h=Math.max(0,o.start),m=Math.min(p.count,o.start+o.count);for(let g=h,x=m-1;g<x;g+=l){let d=th(this,t,oc,c,g,g+1,g);d&&e.push(d)}if(this.isLineLoop){let g=th(this,t,oc,c,m-1,h,m-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function th(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(xh.fromBufferAttribute(a,s),yh.fromBufferAttribute(a,r),e.distanceSqToSegment(xh,yh,od,e0)>i)return;od.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(od);if(!(l<t.near||l>t.far))return{distance:l,point:e0.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var n0=new F,i0=new F,Js=class extends vh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)n0.fromBufferAttribute(e,s),i0.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+n0.distanceTo(i0);t.setAttribute("lineDistance",new Pt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Jo=class extends Ji{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},s0=new qt,md=new Lr,eh=new Xn,nh=new F,Ko=class extends rn{constructor(t=new de,e=new Jo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),eh.copy(i.boundingSphere),eh.applyMatrix4(s),eh.radius+=r,t.ray.intersectsSphere(eh)===!1)return;s0.copy(s).invert(),md.copy(t.ray).applyMatrix4(s0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){let p=Math.max(0,o.start),h=Math.min(l.count,o.start+o.count);for(let m=p,g=h;m<g;m++){let x=l.getX(m);nh.fromBufferAttribute(f,x),r0(nh,x,c,s,t,e,this)}}else{let p=Math.max(0,o.start),h=Math.min(f.count,o.start+o.count);for(let m=p,g=h;m<g;m++)nh.fromBufferAttribute(f,m),r0(nh,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function r0(n,t,e,i,s,r,o){let a=md.distanceSqToPoint(n);if(a<e){let c=new F;md.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ei=class extends Tn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Dr=class extends Tn{constructor(t,e,i=ji,s,r,o,a=Qn,c=Qn,l,u=Go,f=1){if(u!==Go&&u!==sa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},bc=class extends Tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var wc=class n extends de{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new F,u=new Bt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){let h=i+f/e*s;l.x=t*Math.cos(h),l.y=t*Math.sin(h),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[p]/t+1)/2,u.y=(o[p+1]/t+1)/2,c.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Pt(o,3)),this.setAttribute("normal",new Pt(a,3)),this.setAttribute("uv",new Pt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ks=class n extends de{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],p=[],h=[],m=0,g=[],x=i/2,d=0;v(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Pt(f,3)),this.setAttribute("normal",new Pt(p,3)),this.setAttribute("uv",new Pt(h,2));function v(){let y=new F,w=new F,M=0,b=(e-t)/i;for(let E=0;E<=r;E++){let S=[],T=E/r,R=T*(e-t)+t;for(let L=0;L<=s;L++){let N=L/s,B=N*c+a,k=Math.sin(B),G=Math.cos(B);w.x=R*k,w.y=-T*i+x,w.z=R*G,f.push(w.x,w.y,w.z),y.set(k,b,G).normalize(),p.push(y.x,y.y,y.z),h.push(N,1-T),S.push(m++)}g.push(S)}for(let E=0;E<s;E++)for(let S=0;S<r;S++){let T=g[S][E],R=g[S+1][E],L=g[S+1][E+1],N=g[S][E+1];(t>0||S!==0)&&(u.push(T,R,N),M+=3),(e>0||S!==r-1)&&(u.push(R,L,N),M+=3)}l.addGroup(d,M,0),d+=M}function _(y){let w=m,M=new Bt,b=new F,E=0,S=y===!0?t:e,T=y===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,x*T,0),p.push(0,T,0),h.push(.5,.5),m++;let R=m;for(let L=0;L<=s;L++){let B=L/s*c+a,k=Math.cos(B),G=Math.sin(B);b.x=S*G,b.y=x*T,b.z=S*k,f.push(b.x,b.y,b.z),p.push(0,T,0),M.x=k*.5+.5,M.y=G*.5*T+.5,h.push(M.x,M.y),m++}for(let L=0;L<s;L++){let N=w+L,B=R+L;y===!0?u.push(B,B+1,N):u.push(B+1,B,N),E+=3}l.addGroup(d,E,y===!0?1:2),d+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sc=class n extends Ks{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};function wy(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=eg(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=Cy(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let u=-1/0,f=-1/0;for(let p=e;p<s;p+=e){let h=n[p],m=n[p+1];h<a&&(a=h),m<c&&(c=m),h>u&&(u=h),m>f&&(f=m)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return Tc(r,o,e,a,c,l,0),o}function eg(n,t,e,i,s){let r;if(s===ky(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=o0(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=o0(o/i|0,n[o],n[o+1],r);return r&&jo(r,r.next)&&(Ec(r),r=r.next),r}function Ur(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(jo(e,e.next)||Ye(e.prev,e,e.next)===0)){if(Ec(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Tc(n,t,e,i,s,r,o){if(!n)return;!o&&r&&zy(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?Ty(n,i,s,r):Sy(n)){t.push(c.i,n.i,l.i),Ec(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Ay(Ur(n),t),Tc(n,t,e,i,s,r,2)):o===2&&Ey(n,t,e,i,s,r):Tc(Ur(n),t,e,i,s,r,1);break}}}function Sy(n){let t=n.prev,e=n,i=n.next;if(Ye(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,u=Math.min(s,r,o),f=Math.min(a,c,l),p=Math.max(s,r,o),h=Math.max(a,c,l),m=i.next;for(;m!==t;){if(m.x>=u&&m.x<=p&&m.y>=f&&m.y<=h&&cc(s,a,r,c,o,l,m.x,m.y)&&Ye(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ty(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ye(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,f=r.y,p=o.y,h=Math.min(a,c,l),m=Math.min(u,f,p),g=Math.max(a,c,l),x=Math.max(u,f,p),d=gd(h,m,t,e,i),v=gd(g,x,t,e,i),_=n.prevZ,y=n.nextZ;for(;_&&_.z>=d&&y&&y.z<=v;){if(_.x>=h&&_.x<=g&&_.y>=m&&_.y<=x&&_!==s&&_!==o&&cc(a,u,c,f,l,p,_.x,_.y)&&Ye(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=h&&y.x<=g&&y.y>=m&&y.y<=x&&y!==s&&y!==o&&cc(a,u,c,f,l,p,y.x,y.y)&&Ye(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=d;){if(_.x>=h&&_.x<=g&&_.y>=m&&_.y<=x&&_!==s&&_!==o&&cc(a,u,c,f,l,p,_.x,_.y)&&Ye(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=v;){if(y.x>=h&&y.x<=g&&y.y>=m&&y.y<=x&&y!==s&&y!==o&&cc(a,u,c,f,l,p,y.x,y.y)&&Ye(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Ay(n,t){let e=n;do{let i=e.prev,s=e.next.next;!jo(i,s)&&ig(i,e,e.next,s)&&Ac(i,s)&&Ac(s,i)&&(t.push(i.i,e.i,s.i),Ec(e),Ec(e.next),e=n=s),e=e.next}while(e!==n);return Ur(e)}function Ey(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Fy(o,a)){let c=sg(o,a);o=Ur(o,o.next),c=Ur(c,c.next),Tc(o,t,e,i,s,r,0),Tc(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Cy(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=eg(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Uy(l))}s.sort(Ry);for(let r=0;r<s.length;r++)e=Py(s[r],e);return e}function Ry(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Py(n,t){let e=Iy(n,t);if(!e)return t;let i=sg(e,n);return Ur(i,i.next),Ur(e,e.next)}function Iy(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(jo(n,e))return e;do{if(jo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&ng(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);Ac(e,n)&&(f<u||f===u&&(e.x>o.x||e.x===o.x&&Ly(o,e)))&&(o=e,u=f)}e=e.next}while(e!==a);return o}function Ly(n,t){return Ye(n.prev,n,t.prev)<0&&Ye(t.next,n,n.next)<0}function zy(n,t,e,i){let s=n;do s.z===0&&(s.z=gd(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Dy(s)}function Dy(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function gd(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Uy(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ng(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function cc(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&ng(n,t,e,i,s,r,o,a)}function Fy(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Ny(n,t)&&(Ac(n,t)&&Ac(t,n)&&Oy(n,t)&&(Ye(n.prev,n,t.prev)||Ye(n,t.prev,t))||jo(n,t)&&Ye(n.prev,n,n.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function jo(n,t){return n.x===t.x&&n.y===t.y}function ig(n,t,e,i){let s=sh(Ye(n,t,e)),r=sh(Ye(n,t,i)),o=sh(Ye(e,i,n)),a=sh(Ye(e,i,t));return!!(s!==r&&o!==a||s===0&&ih(n,e,t)||r===0&&ih(n,i,t)||o===0&&ih(e,n,i)||a===0&&ih(e,t,i))}function ih(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function sh(n){return n>0?1:n<0?-1:0}function Ny(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&ig(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ac(n,t){return Ye(n.prev,n,n.next)<0?Ye(n,t,n.next)>=0&&Ye(n,n.prev,t)>=0:Ye(n,t,n.prev)<0||Ye(n,n.next,t)<0}function Oy(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function sg(n,t){let e=xd(n.i,n.x,n.y),i=xd(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function o0(n,t,e,i){let s=xd(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ec(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function xd(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ky(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var yd=class{static triangulate(t,e,i=2){return wy(t,e,i)}},As=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];a0(t),c0(i,t);let o=t.length;e.forEach(a0);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,c0(i,e[c]);let a=yd.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function a0(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function c0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Cc=class n extends de{constructor(t=[new Bt(0,-.5),new Bt(.5,0),new Bt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=me(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/e,f=new F,p=new Bt,h=new F,m=new F,g=new F,x=0,d=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:x=t[v+1].x-t[v].x,d=t[v+1].y-t[v].y,h.x=d*1,h.y=-x,h.z=d*0,g.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case t.length-1:c.push(g.x,g.y,g.z);break;default:x=t[v+1].x-t[v].x,d=t[v+1].y-t[v].y,h.x=d*1,h.y=-x,h.z=d*0,m.copy(h),h.x+=g.x,h.y+=g.y,h.z+=g.z,h.normalize(),c.push(h.x,h.y,h.z),g.copy(m)}for(let v=0;v<=e;v++){let _=i+v*u*s,y=Math.sin(_),w=Math.cos(_);for(let M=0;M<=t.length-1;M++){f.x=t[M].x*y,f.y=t[M].y,f.z=t[M].x*w,o.push(f.x,f.y,f.z),p.x=v/e,p.y=M/(t.length-1),a.push(p.x,p.y);let b=c[3*M+0]*y,E=c[3*M+1],S=c[3*M+0]*w;l.push(b,E,S)}}for(let v=0;v<e;v++)for(let _=0;_<t.length-1;_++){let y=_+v*t.length,w=y,M=y+t.length,b=y+t.length+1,E=y+1;r.push(w,M,E),r.push(b,E,M)}this.setIndex(r),this.setAttribute("position",new Pt(o,3)),this.setAttribute("uv",new Pt(a,2)),this.setAttribute("normal",new Pt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Es=class n extends de{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,f=t/a,p=e/c,h=[],m=[],g=[],x=[];for(let d=0;d<u;d++){let v=d*p-o;for(let _=0;_<l;_++){let y=_*f-r;m.push(y,-v,0),g.push(0,0,1),x.push(_/a),x.push(1-d/c)}}for(let d=0;d<c;d++)for(let v=0;v<a;v++){let _=v+l*d,y=v+l*(d+1),w=v+1+l*(d+1),M=v+1+l*d;h.push(_,y,M),h.push(y,w,M)}this.setIndex(h),this.setAttribute("position",new Pt(m,3)),this.setAttribute("normal",new Pt(g,3)),this.setAttribute("uv",new Pt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Rc=class n extends de{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],u=[],f=t,p=(e-t)/s,h=new F,m=new Bt;for(let g=0;g<=s;g++){for(let x=0;x<=i;x++){let d=r+x/i*o;h.x=f*Math.cos(d),h.y=f*Math.sin(d),c.push(h.x,h.y,h.z),l.push(0,0,1),m.x=(h.x/e+1)/2,m.y=(h.y/e+1)/2,u.push(m.x,m.y)}f+=p}for(let g=0;g<s;g++){let x=g*(i+1);for(let d=0;d<i;d++){let v=d+x,_=v,y=v+i+1,w=v+i+2,M=v+1;a.push(_,y,M),a.push(y,w,M)}}this.setIndex(a),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(l,3)),this.setAttribute("uv",new Pt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Pc=class n extends de{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new F,p=new F,h=[],m=[],g=[],x=[];for(let d=0;d<=i;d++){let v=[],_=d/i,y=0;d===0&&o===0?y=.5/e:d===i&&c===Math.PI&&(y=-.5/e);for(let w=0;w<=e;w++){let M=w/e;f.x=-t*Math.cos(s+M*r)*Math.sin(o+_*a),f.y=t*Math.cos(o+_*a),f.z=t*Math.sin(s+M*r)*Math.sin(o+_*a),m.push(f.x,f.y,f.z),p.copy(f).normalize(),g.push(p.x,p.y,p.z),x.push(M+y,1-_),v.push(l++)}u.push(v)}for(let d=0;d<i;d++)for(let v=0;v<e;v++){let _=u[d][v+1],y=u[d][v],w=u[d+1][v],M=u[d+1][v+1];(d!==0||o>0)&&h.push(_,y,M),(d!==i-1||c<Math.PI)&&h.push(y,w,M)}this.setIndex(h),this.setAttribute("position",new Pt(m,3)),this.setAttribute("normal",new Pt(g,3)),this.setAttribute("uv",new Pt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var be=class extends Ji{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ud,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ic=class extends be{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Bt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return me(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Qo=class extends Ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=H0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_h=class extends Ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function rh(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function By(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Fr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mh=class extends Fr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hd,endingEnd:hd}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ud:r=t,a=2*e-i;break;case fd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case ud:o=t,c=2*i-e;break;case fd:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,h=this._weightNext,m=(i-e)/(s-e),g=m*m,x=g*m,d=-p*x+2*p*g-p*m,v=(1+p)*x+(-1.5-2*p)*g+(-.5+p)*m+1,_=(-1-h)*x+(1.5+h)*g+.5*m,y=h*x-h*g;for(let w=0;w!==a;++w)r[w]=d*o[u+w]+v*o[l+w]+_*o[c+w]+y*o[f+w];return r}},bh=class extends Fr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(i-e)/(s-e),f=1-u;for(let p=0;p!==a;++p)r[p]=o[l+p]*f+o[c+p]*u;return r}},wh=class extends Fr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},hi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=rh(e,this.TimeBufferType),this.values=rh(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:rh(t.times,Array),values:rh(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new wh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Mh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case lc:e=this.InterpolantFactoryMethodDiscrete;break;case uh:e=this.InterpolantFactoryMethodLinear;break;case oh:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lc;case this.InterpolantFactoryMethodLinear:return uh;case this.InterpolantFactoryMethodSmooth:return oh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&By(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===oh,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*i,p=f-i,h=f+i;for(let m=0;m!==i;++m){let g=e[f+m];if(g!==e[p+m]||g!==e[h+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*i,p=o*i;for(let h=0;h!==i;++h)e[p+h]=e[f+h]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=uh;var js=class extends hi{constructor(t,e,i){super(t,e,i)}};js.prototype.ValueTypeName="bool";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=lc;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;var Sh=class extends hi{constructor(t,e,i,s){super(t,e,i,s)}};Sh.prototype.ValueTypeName="color";var Th=class extends hi{constructor(t,e,i,s){super(t,e,i,s)}};Th.prototype.ValueTypeName="number";var Ah=class extends Fr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)pn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Lc=class extends hi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ah(this.times,this.values,this.getValueSize(),t)}};Lc.prototype.ValueTypeName="quaternion";Lc.prototype.InterpolantFactoryMethodSmooth=void 0;var Qs=class extends hi{constructor(t,e,i){super(t,e,i)}};Qs.prototype.ValueTypeName="string";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=lc;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Eh=class extends hi{constructor(t,e,i,s){super(t,e,i,s)}};Eh.prototype.ValueTypeName="vector";var ah={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Ch=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=l.length;f<p;f+=2){let h=l[f],m=l[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},rg=new Ch,ta=class{constructor(t){this.manager=t!==void 0?t:rg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ta.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vo=new WeakMap,Rh=class extends ta{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=ah.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=Vo.get(o);f===void 0&&(f=[],Vo.set(o,f)),f.push({onLoad:e,onError:s})}return o}let a=Wo("img");function c(){u(),e&&e(this);let f=Vo.get(this)||[];for(let p=0;p<f.length;p++){let h=f[p];h.onLoad&&h.onLoad(this)}Vo.delete(this),r.manager.itemEnd(t)}function l(f){u(),s&&s(f),ah.remove(`image:${t}`);let p=Vo.get(this)||[];for(let h=0;h<p.length;h++){let m=p[h];m.onError&&m.onError(f)}Vo.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ah.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var zc=class extends ta{constructor(t){super(t)}load(t,e,i,s){let r=new Tn,o=new Rh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},Nr=class extends rn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Dc=class extends Nr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ad=new qt,l0=new F,h0=new F,Uc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.mapType=Oi,this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zo,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;l0.setFromMatrixPosition(t.matrixWorld),e.position.copy(l0),h0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(h0),e.updateMatrixWorld(),ad.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ad,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ad)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},vd=class extends Uc{constructor(){super(new Sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=fc*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Fc=class extends Nr{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new vd}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},u0=new qt,ac=new F,cd=new F,_d=class extends Uc{constructor(){super(new Sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Bt(4,2),this._viewportCount=6,this._viewports=[new xe(2,1,1,1),new xe(0,1,1,1),new xe(3,1,1,1),new xe(1,1,1,1),new xe(3,0,1,1),new xe(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),ac.setFromMatrixPosition(t.matrixWorld),i.position.copy(ac),cd.copy(i.position),cd.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(cd),i.updateMatrixWorld(),s.makeTranslation(-ac.x,-ac.y,-ac.z),u0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(u0,i.coordinateSystem,i.reversedDepth)}},ea=class extends Nr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new _d}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Or=class extends xc{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Md=class extends Uc{constructor(){super(new Or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Nc=class extends Nr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new Md}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Oc=class extends de{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ph=class extends Sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Vd="\\[\\]\\.:\\/",Vy=new RegExp("["+Vd+"]","g"),Hd="[^"+Vd+"]",Hy="[^"+Vd.replace("\\.","")+"]",Gy=/((?:WC+[\/:])*)/.source.replace("WC",Hd),Wy=/(WCOD+)?/.source.replace("WCOD",Hy),Xy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hd),qy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hd),Yy=new RegExp("^"+Gy+Wy+Xy+qy+"$"),$y=["material","materials","bones","map"],bd=class{constructor(t,e,i){let s=i||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ke=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vy,"")}static parseTrackName(t){let e=Yy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);$y.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=bd;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var PS=new Float32Array(1);function Gd(n,t,e,i){let s=Zy(i);switch(e){case Ld:return n*t;case qh:return n*t/s.components*s.byteLength;case Yh:return n*t/s.components*s.byteLength;case Dd:return n*t*2/s.components*s.byteLength;case $h:return n*t*2/s.components*s.byteLength;case zd:return n*t*3/s.components*s.byteLength;case Yn:return n*t*4/s.components*s.byteLength;case Zh:return n*t*4/s.components*s.byteLength;case Hc:case Gc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wc:case Xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Kh:case Qh:return Math.max(n,16)*Math.max(t,8)/4;case Jh:case jh:return Math.max(n,8)*Math.max(t,8)/2;case tu:case eu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case nu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case iu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case su:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ru:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ou:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case au:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case cu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case lu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case hu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case uu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case fu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case du:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case pu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case mu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case gu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case xu:case yu:case vu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case _u:case Mu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case bu:case wu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zy(n){switch(n){case Oi:case Cd:return{byteLength:1,components:1};case na:case Rd:case er:return{byteLength:2,components:1};case Wh:case Xh:return{byteLength:2,components:4};case ji:case Gh:case vi:return{byteLength:4,components:1};case Pd:case Id:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Rg(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Ky(n){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,f=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,u),a.onUploadCallback();let h;if(l instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=n.SHORT;else if(l instanceof Uint32Array)h=n.UNSIGNED_INT;else if(l instanceof Int32Array)h=n.INT;else if(l instanceof Int8Array)h=n.BYTE;else if(l instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let u=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,u);else{f.sort((h,m)=>h.start-m.start);let p=0;for(let h=1;h<f.length;h++){let m=f[p],g=f[h];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++p,f[p]=g)}f.length=p+1;for(let h=0,m=f.length;h<m;h++){let g=f[h];n.bufferSubData(l,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var jy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qy=`#ifdef USE_ALPHAHASH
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
#endif`,tv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ev=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,iv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sv=`#ifdef USE_AOMAP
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
#endif`,rv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ov=`#ifdef USE_BATCHING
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
#endif`,av=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uv=`#ifdef USE_IRIDESCENCE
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
#endif`,fv=`#ifdef USE_BUMPMAP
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
#endif`,dv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_v=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Mv=`#define PI 3.141592653589793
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
} // validated`,bv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wv=`vec3 transformedNormal = objectNormal;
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
#endif`,Sv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Av=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ev=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pv=`#ifdef USE_ENVMAP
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
#endif`,Iv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lv=`#ifdef USE_ENVMAP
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
#endif`,zv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dv=`#ifdef USE_ENVMAP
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
#endif`,Uv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ov=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kv=`#ifdef USE_GRADIENTMAP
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
}`,Bv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gv=`uniform bool receiveShadow;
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
#endif`,Wv=`#ifdef USE_ENVMAP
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
#endif`,Xv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$v=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zv=`PhysicalMaterial material;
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
#endif`,Jv=`struct PhysicalMaterial {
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
}`,Kv=`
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
#endif`,Qv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,e_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,o_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,a_=`#if defined( USE_POINTS_UV )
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
#endif`,c_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,f_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d_=`#ifdef USE_MORPHTARGETS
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
#endif`,p_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,g_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,x_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,__=`#ifdef USE_NORMALMAP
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
#endif`,M_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,b_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,S_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,T_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,C_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,R_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,L_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,F_=`float getShadowMask() {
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
}`,N_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O_=`#ifdef USE_SKINNING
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
#endif`,k_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B_=`#ifdef USE_SKINNING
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
#endif`,V_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,G_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,X_=`#ifdef USE_TRANSMISSION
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
#endif`,q_=`#ifdef USE_TRANSMISSION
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
#endif`,Y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,K_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,j_=`uniform sampler2D t2D;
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
}`,Q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,eM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iM=`#include <common>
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
}`,sM=`#if DEPTH_PACKING == 3200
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
}`,rM=`#define DISTANCE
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
}`,oM=`#define DISTANCE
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
}`,aM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lM=`uniform float scale;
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
}`,hM=`uniform vec3 diffuse;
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
}`,uM=`#include <common>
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
}`,fM=`uniform vec3 diffuse;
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
}`,dM=`#define LAMBERT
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
}`,pM=`#define LAMBERT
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
}`,mM=`#define MATCAP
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
}`,gM=`#define MATCAP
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
}`,xM=`#define NORMAL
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
}`,yM=`#define NORMAL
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
}`,vM=`#define PHONG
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
}`,_M=`#define PHONG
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
}`,MM=`#define STANDARD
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
}`,bM=`#define STANDARD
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
}`,wM=`#define TOON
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
}`,SM=`#define TOON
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
}`,TM=`uniform float size;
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
}`,AM=`uniform vec3 diffuse;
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
}`,EM=`#include <common>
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
}`,CM=`uniform vec3 color;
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
}`,RM=`uniform float rotation;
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
}`,PM=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:jy,alphahash_pars_fragment:Qy,alphamap_fragment:tv,alphamap_pars_fragment:ev,alphatest_fragment:nv,alphatest_pars_fragment:iv,aomap_fragment:sv,aomap_pars_fragment:rv,batching_pars_vertex:ov,batching_vertex:av,begin_vertex:cv,beginnormal_vertex:lv,bsdfs:hv,iridescence_fragment:uv,bumpmap_pars_fragment:fv,clipping_planes_fragment:dv,clipping_planes_pars_fragment:pv,clipping_planes_pars_vertex:mv,clipping_planes_vertex:gv,color_fragment:xv,color_pars_fragment:yv,color_pars_vertex:vv,color_vertex:_v,common:Mv,cube_uv_reflection_fragment:bv,defaultnormal_vertex:wv,displacementmap_pars_vertex:Sv,displacementmap_vertex:Tv,emissivemap_fragment:Av,emissivemap_pars_fragment:Ev,colorspace_fragment:Cv,colorspace_pars_fragment:Rv,envmap_fragment:Pv,envmap_common_pars_fragment:Iv,envmap_pars_fragment:Lv,envmap_pars_vertex:zv,envmap_physical_pars_fragment:Wv,envmap_vertex:Dv,fog_vertex:Uv,fog_pars_vertex:Fv,fog_fragment:Nv,fog_pars_fragment:Ov,gradientmap_pars_fragment:kv,lightmap_pars_fragment:Bv,lights_lambert_fragment:Vv,lights_lambert_pars_fragment:Hv,lights_pars_begin:Gv,lights_toon_fragment:Xv,lights_toon_pars_fragment:qv,lights_phong_fragment:Yv,lights_phong_pars_fragment:$v,lights_physical_fragment:Zv,lights_physical_pars_fragment:Jv,lights_fragment_begin:Kv,lights_fragment_maps:jv,lights_fragment_end:Qv,logdepthbuf_fragment:t_,logdepthbuf_pars_fragment:e_,logdepthbuf_pars_vertex:n_,logdepthbuf_vertex:i_,map_fragment:s_,map_pars_fragment:r_,map_particle_fragment:o_,map_particle_pars_fragment:a_,metalnessmap_fragment:c_,metalnessmap_pars_fragment:l_,morphinstance_vertex:h_,morphcolor_vertex:u_,morphnormal_vertex:f_,morphtarget_pars_vertex:d_,morphtarget_vertex:p_,normal_fragment_begin:m_,normal_fragment_maps:g_,normal_pars_fragment:x_,normal_pars_vertex:y_,normal_vertex:v_,normalmap_pars_fragment:__,clearcoat_normal_fragment_begin:M_,clearcoat_normal_fragment_maps:b_,clearcoat_pars_fragment:w_,iridescence_pars_fragment:S_,opaque_fragment:T_,packing:A_,premultiplied_alpha_fragment:E_,project_vertex:C_,dithering_fragment:R_,dithering_pars_fragment:P_,roughnessmap_fragment:I_,roughnessmap_pars_fragment:L_,shadowmap_pars_fragment:z_,shadowmap_pars_vertex:D_,shadowmap_vertex:U_,shadowmask_pars_fragment:F_,skinbase_vertex:N_,skinning_pars_vertex:O_,skinning_vertex:k_,skinnormal_vertex:B_,specularmap_fragment:V_,specularmap_pars_fragment:H_,tonemapping_fragment:G_,tonemapping_pars_fragment:W_,transmission_fragment:X_,transmission_pars_fragment:q_,uv_pars_fragment:Y_,uv_pars_vertex:$_,uv_vertex:Z_,worldpos_vertex:J_,background_vert:K_,background_frag:j_,backgroundCube_vert:Q_,backgroundCube_frag:tM,cube_vert:eM,cube_frag:nM,depth_vert:iM,depth_frag:sM,distanceRGBA_vert:rM,distanceRGBA_frag:oM,equirect_vert:aM,equirect_frag:cM,linedashed_vert:lM,linedashed_frag:hM,meshbasic_vert:uM,meshbasic_frag:fM,meshlambert_vert:dM,meshlambert_frag:pM,meshmatcap_vert:mM,meshmatcap_frag:gM,meshnormal_vert:xM,meshnormal_frag:yM,meshphong_vert:vM,meshphong_frag:_M,meshphysical_vert:MM,meshphysical_frag:bM,meshtoon_vert:wM,meshtoon_frag:SM,points_vert:TM,points_frag:AM,shadow_vert:EM,shadow_frag:CM,sprite_vert:RM,sprite_frag:PM},xt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Qi={basic:{uniforms:Bn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:Bn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:Bn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:Bn([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:Bn([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:Bn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:Bn([xt.points,xt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:Bn([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:Bn([xt.common,xt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:Bn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:Bn([xt.sprite,xt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:Bn([xt.common,xt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:Bn([xt.lights,xt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Qi.physical={uniforms:Bn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Tu={r:0,b:0,g:0},Hr=new qn,IM=new qt;function LM(n,t,e,i,s,r,o){let a=new Ht(0),c=r===!0?0:1,l,u,f=null,p=0,h=null;function m(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function g(_){let y=!1,w=m(_);w===null?d(a,c):w&&w.isColor&&(d(w,1),y=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(_,y){let w=m(y);w&&(w.isCubeTexture||w.mapping===Bc)?(u===void 0&&(u=new ie(new $s(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:Vr(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,b,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Hr.copy(y.backgroundRotation),Hr.x*=-1,Hr.y*=-1,Hr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Hr.y*=-1,Hr.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(IM.makeRotationFromEuler(Hr)),u.material.toneMapped=ve.getTransfer(w.colorSpace)!==Ee,(f!==w||p!==w.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,f=w,p=w.version,h=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new ie(new Es(2,2),new mn({name:"BackgroundMaterial",uniforms:Vr(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ve.getTransfer(w.colorSpace)!==Ee,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(f!==w||p!==w.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,f=w,p=w.version,h=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function d(_,y){_.getRGB(Tu,Bd(n)),i.buffers.color.setClear(Tu.r,Tu.g,Tu.b,y,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),c=y,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,d(a,c)},render:g,addToRenderList:x,dispose:v}}function zM(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(T,R,L,N,B){let k=!1,G=f(N,L,R);r!==G&&(r=G,l(r.object)),k=h(T,N,L,B),k&&m(T,N,L,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,y(T,R,L,N),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return n.createVertexArray()}function l(T){return n.bindVertexArray(T)}function u(T){return n.deleteVertexArray(T)}function f(T,R,L){let N=L.wireframe===!0,B=i[T.id];B===void 0&&(B={},i[T.id]=B);let k=B[R.id];k===void 0&&(k={},B[R.id]=k);let G=k[N];return G===void 0&&(G=p(c()),k[N]=G),G}function p(T){let R=[],L=[],N=[];for(let B=0;B<e;B++)R[B]=0,L[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:N,object:T,attributes:{},index:null}}function h(T,R,L,N){let B=r.attributes,k=R.attributes,G=0,j=L.getAttributes();for(let q in j)if(j[q].location>=0){let ft=B[q],Y=k[q];if(Y===void 0&&(q==="instanceMatrix"&&T.instanceMatrix&&(Y=T.instanceMatrix),q==="instanceColor"&&T.instanceColor&&(Y=T.instanceColor)),ft===void 0||ft.attribute!==Y||Y&&ft.data!==Y.data)return!0;G++}return r.attributesNum!==G||r.index!==N}function m(T,R,L,N){let B={},k=R.attributes,G=0,j=L.getAttributes();for(let q in j)if(j[q].location>=0){let ft=k[q];ft===void 0&&(q==="instanceMatrix"&&T.instanceMatrix&&(ft=T.instanceMatrix),q==="instanceColor"&&T.instanceColor&&(ft=T.instanceColor));let Y={};Y.attribute=ft,ft&&ft.data&&(Y.data=ft.data),B[q]=Y,G++}r.attributes=B,r.attributesNum=G,r.index=N}function g(){let T=r.newAttributes;for(let R=0,L=T.length;R<L;R++)T[R]=0}function x(T){d(T,0)}function d(T,R){let L=r.newAttributes,N=r.enabledAttributes,B=r.attributeDivisors;L[T]=1,N[T]===0&&(n.enableVertexAttribArray(T),N[T]=1),B[T]!==R&&(n.vertexAttribDivisor(T,R),B[T]=R)}function v(){let T=r.newAttributes,R=r.enabledAttributes;for(let L=0,N=R.length;L<N;L++)R[L]!==T[L]&&(n.disableVertexAttribArray(L),R[L]=0)}function _(T,R,L,N,B,k,G){G===!0?n.vertexAttribIPointer(T,R,L,B,k):n.vertexAttribPointer(T,R,L,N,B,k)}function y(T,R,L,N){g();let B=N.attributes,k=L.getAttributes(),G=R.defaultAttributeValues;for(let j in k){let q=k[j];if(q.location>=0){let st=B[j];if(st===void 0&&(j==="instanceMatrix"&&T.instanceMatrix&&(st=T.instanceMatrix),j==="instanceColor"&&T.instanceColor&&(st=T.instanceColor)),st!==void 0){let ft=st.normalized,Y=st.itemSize,rt=t.get(st);if(rt===void 0)continue;let at=rt.buffer,zt=rt.type,Nt=rt.bytesPerElement,J=zt===n.INT||zt===n.UNSIGNED_INT||st.gpuType===Gh;if(st.isInterleavedBufferAttribute){let Q=st.data,yt=Q.stride,Ut=st.offset;if(Q.isInstancedInterleavedBuffer){for(let Rt=0;Rt<q.locationSize;Rt++)d(q.location+Rt,Q.meshPerAttribute);T.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Rt=0;Rt<q.locationSize;Rt++)x(q.location+Rt);n.bindBuffer(n.ARRAY_BUFFER,at);for(let Rt=0;Rt<q.locationSize;Rt++)_(q.location+Rt,Y/q.locationSize,zt,ft,yt*Nt,(Ut+Y/q.locationSize*Rt)*Nt,J)}else{if(st.isInstancedBufferAttribute){for(let Q=0;Q<q.locationSize;Q++)d(q.location+Q,st.meshPerAttribute);T.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Q=0;Q<q.locationSize;Q++)x(q.location+Q);n.bindBuffer(n.ARRAY_BUFFER,at);for(let Q=0;Q<q.locationSize;Q++)_(q.location+Q,Y/q.locationSize,zt,ft,Y*Nt,Y/q.locationSize*Q*Nt,J)}}else if(G!==void 0){let ft=G[j];if(ft!==void 0)switch(ft.length){case 2:n.vertexAttrib2fv(q.location,ft);break;case 3:n.vertexAttrib3fv(q.location,ft);break;case 4:n.vertexAttrib4fv(q.location,ft);break;default:n.vertexAttrib1fv(q.location,ft)}}}}v()}function w(){E();for(let T in i){let R=i[T];for(let L in R){let N=R[L];for(let B in N)u(N[B].object),delete N[B];delete R[L]}delete i[T]}}function M(T){if(i[T.id]===void 0)return;let R=i[T.id];for(let L in R){let N=R[L];for(let B in N)u(N[B].object),delete N[B];delete R[L]}delete i[T.id]}function b(T){for(let R in i){let L=i[R];if(L[T.id]===void 0)continue;let N=L[T.id];for(let B in N)u(N[B].object),delete N[B];delete L[T.id]}}function E(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfProgram:b,initAttributes:g,enableAttribute:x,disableUnusedAttributes:v}}function DM(n,t,e){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function o(l,u,f){f!==0&&(n.drawArraysInstanced(i,l,u,f),e.update(u,i,f))}function a(l,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let h=0;for(let m=0;m<f;m++)h+=u[m];e.update(h,i,1)}function c(l,u,f,p){if(f===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let m=0;m<l.length;m++)o(l[m],u[m],p[m]);else{h.multiDrawArraysInstancedWEBGL(i,l,0,u,0,p,0,f);let m=0;for(let g=0;g<f;g++)m+=u[g]*p[g];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function UM(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==Yn&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let E=b===er&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Oi&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==vi&&!E)}function c(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:d,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:w,maxSamples:M}}function FM(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Yi,a=new ae,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let h=f.length!==0||p||i!==0||s;return s=p,i=f.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=u(f,p,0)},this.setState=function(f,p,h){let m=f.clippingPlanes,g=f.clipIntersection,x=f.clipShadows,d=n.get(f);if(!s||m===null||m.length===0||r&&!x)r?u(null):l();else{let v=r?0:i,_=v*4,y=d.clippingState||null;c.value=y,y=u(m,p,_,h);for(let w=0;w!==_;++w)y[w]=e[w];d.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,p,h,m){let g=f!==null?f.length:0,x=null;if(g!==0){if(x=c.value,m!==!0||x===null){let d=h+g*4,v=p.matrixWorldInverse;a.getNormalMatrix(v),(x===null||x.length<d)&&(x=new Float32Array(d));for(let _=0,y=h;_!==g;++_,y+=4)o.copy(f[_]).applyMatrix4(v,a),o.normal.toArray(x,y),x[y+3]=o.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}function NM(n){let t=new WeakMap;function e(o,a){return a===Bh?o.mapping=kr:a===Vh&&(o.mapping=Br),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Bh||a===Vh)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new gh(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var aa=4,og=[.125,.215,.35,.446,.526,.582],Xr=20,Wd=new Or,ag=new Ht,Xd=null,qd=0,Yd=0,$d=!1,Wr=(1+Math.sqrt(5))/2,oa=1/Wr,cg=[new F(-Wr,oa,0),new F(Wr,oa,0),new F(-oa,0,Wr),new F(oa,0,Wr),new F(0,Wr,-oa),new F(0,Wr,oa),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],OM=new F,la=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=OM}=r;Xd=this._renderer.getRenderTarget(),qd=this._renderer.getActiveCubeFace(),Yd=this._renderer.getActiveMipmapLevel(),$d=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ug(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xd,qd,Yd),this._renderer.xr.enabled=$d,t.scissorTest=!1,Au(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===kr||t.mapping===Br?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xd=this._renderer.getRenderTarget(),qd=this._renderer.getActiveCubeFace(),Yd=this._renderer.getActiveMipmapLevel(),$d=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:je,minFilter:je,generateMipmaps:!1,type:er,format:Yn,colorSpace:Pr,depthBuffer:!1},s=lg(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lg(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=kM(r)),this._blurMaterial=BM(r,t,e)}return s}_compileMaterial(t){let e=new ie(this._lodPlanes[0],t);this._renderer.compile(e,Wd)}_sceneToCubeUV(t,e,i,s,r){let c=new Sn(90,1,e,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,h=f.toneMapping;f.getClearColor(ag),f.toneMapping=Cs,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let g=new ws({name:"PMREM.Background",side:Ln,depthWrite:!1,depthTest:!1}),x=new ie(new $s,g),d=!1,v=t.background;v?v.isColor&&(g.color.copy(v),t.background=null,d=!0):(g.color.copy(ag),d=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[_],r.y,r.z)):y===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[_]));let w=this._cubeSize;Au(s,y*w,_>2?w:0,w,w),f.setRenderTarget(s),d&&f.render(x,c),f.render(t,c)}x.geometry.dispose(),x.material.dispose(),f.toneMapping=h,f.autoClear=p,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===kr||t.mapping===Br;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ug()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hg());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ie(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Au(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Wd)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=cg[(s-r-1)%cg.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new ie(this._lodPlanes[s],l),p=l.uniforms,h=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*Xr-1),g=r/m,x=isFinite(r)?1+Math.floor(u*g):Xr;x>Xr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Xr}`);let d=[],v=0;for(let b=0;b<Xr;++b){let E=b/g,S=Math.exp(-E*E/2);d.push(S),b===0?v+=S:b<x&&(v+=2*S)}for(let b=0;b<d.length;b++)d[b]=d[b]/v;p.envMap.value=t.texture,p.samples.value=x,p.weights.value=d,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:_}=this;p.dTheta.value=m,p.mipInt.value=_-i;let y=this._sizeLods[s],w=3*y*(s>_-aa?s-_+aa:0),M=4*(this._cubeSize-y);Au(e,w,M,3*y,2*y),c.setRenderTarget(e),c.render(f,Wd)}};function kM(n){let t=[],e=[],i=[],s=n,r=n-aa+1+og.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-aa?c=og[o-n+aa-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,f=1+l,p=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,m=6,g=3,x=2,d=1,v=new Float32Array(g*m*h),_=new Float32Array(x*m*h),y=new Float32Array(d*m*h);for(let M=0;M<h;M++){let b=M%3*2/3-1,E=M>2?0:-1,S=[b,E,0,b+2/3,E,0,b+2/3,E+1,0,b,E,0,b+2/3,E+1,0,b,E+1,0];v.set(S,g*m*M),_.set(p,x*m*M);let T=[M,M,M,M,M,M];y.set(T,d*m*M)}let w=new de;w.setAttribute("position",new ye(v,g)),w.setAttribute("uv",new ye(_,x)),w.setAttribute("faceIndex",new ye(y,d)),t.push(w),s>aa&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function lg(n,t,e){let i=new ti(n,t,e);return i.texture.mapping=Bc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Au(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function BM(n,t,e){let i=new Float32Array(Xr),s=new F(0,1,0);return new mn({name:"SphericalGaussianBlur",defines:{n:Xr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sp(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function hg(){return new mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sp(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function ug(){return new mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function sp(){return`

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
	`}function VM(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Bh||c===Vh,u=c===kr||c===Br;if(l||u){let f=t.get(a),p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new la(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let h=a.image;return l&&h&&h.height>0||u&&h&&s(h)?(e===null&&(e=new la(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function HM(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Xo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function GM(n,t,e,i){let s={},r=new WeakMap;function o(f){let p=f.target;p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id];let h=r.get(p);h&&(t.remove(h),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function c(f){let p=f.attributes;for(let h in p)t.update(p[h],n.ARRAY_BUFFER)}function l(f){let p=[],h=f.index,m=f.attributes.position,g=0;if(h!==null){let v=h.array;g=h.version;for(let _=0,y=v.length;_<y;_+=3){let w=v[_+0],M=v[_+1],b=v[_+2];p.push(w,M,M,b,b,w)}}else if(m!==void 0){let v=m.array;g=m.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let w=_+0,M=_+1,b=_+2;p.push(w,M,M,b,b,w)}}else return;let x=new(kd(p)?gc:mc)(p,1);x.version=g;let d=r.get(f);d&&t.remove(d),r.set(f,x)}function u(f){let p=r.get(f);if(p){let h=f.index;h!==null&&p.version<h.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function WM(n,t,e){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,h){n.drawElements(i,h,r,p*o),e.update(h,i,1)}function l(p,h,m){m!==0&&(n.drawElementsInstanced(i,h,r,p*o,m),e.update(h,i,m))}function u(p,h,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,p,0,m);let x=0;for(let d=0;d<m;d++)x+=h[d];e.update(x,i,1)}function f(p,h,m,g){if(m===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let d=0;d<p.length;d++)l(p[d]/o,h[d],g[d]);else{x.multiDrawElementsInstancedWEBGL(i,h,0,r,p,0,g,0,m);let d=0;for(let v=0;v<m;v++)d+=h[v]*g[v];e.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function XM(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function qM(n,t,e){let i=new WeakMap,s=new xe;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,p=i.get(a);if(p===void 0||p.count!==f){let S=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();let h=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;h===!0&&(_=1),m===!0&&(_=2),g===!0&&(_=3);let y=a.attributes.position.count*_,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*w*4*f),b=new Ir(M,y,w,f);b.type=vi,b.needsUpdate=!0;let E=_*4;for(let T=0;T<f;T++){let R=x[T],L=d[T],N=v[T],B=y*w*4*T;for(let k=0;k<R.count;k++){let G=k*E;h===!0&&(s.fromBufferAttribute(R,k),M[B+G+0]=s.x,M[B+G+1]=s.y,M[B+G+2]=s.z,M[B+G+3]=0),m===!0&&(s.fromBufferAttribute(L,k),M[B+G+4]=s.x,M[B+G+5]=s.y,M[B+G+6]=s.z,M[B+G+7]=0),g===!0&&(s.fromBufferAttribute(N,k),M[B+G+8]=s.x,M[B+G+9]=s.y,M[B+G+10]=s.z,M[B+G+11]=N.itemSize===4?s.w:1)}}p={count:f,texture:b,size:new Bt(y,w)},i.set(a,p),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let h=0;for(let g=0;g<l.length;g++)h+=l[g];let m=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function YM(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,f=t.get(c,u);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Pg=new Tn,fg=new Dr(1,1),Ig=new Ir,Lg=new ph,zg=new yc,dg=[],pg=[],mg=new Float32Array(16),gg=new Float32Array(9),xg=new Float32Array(4);function ha(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=dg[s];if(r===void 0&&(r=new Float32Array(s),dg[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function gn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function xn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ru(n,t){let e=pg[t];e===void 0&&(e=new Int32Array(t),pg[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function $M(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ZM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2fv(this.addr,t),xn(e,t)}}function JM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;n.uniform3fv(this.addr,t),xn(e,t)}}function KM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4fv(this.addr,t),xn(e,t)}}function jM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,i))return;xg.set(i),n.uniformMatrix2fv(this.addr,!1,xg),xn(e,i)}}function QM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,i))return;gg.set(i),n.uniformMatrix3fv(this.addr,!1,gg),xn(e,i)}}function tb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,i))return;mg.set(i),n.uniformMatrix4fv(this.addr,!1,mg),xn(e,i)}}function eb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function nb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2iv(this.addr,t),xn(e,t)}}function ib(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;n.uniform3iv(this.addr,t),xn(e,t)}}function sb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4iv(this.addr,t),xn(e,t)}}function rb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function ob(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2uiv(this.addr,t),xn(e,t)}}function ab(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;n.uniform3uiv(this.addr,t),xn(e,t)}}function cb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4uiv(this.addr,t),xn(e,t)}}function lb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(fg.compareFunction=Fd,r=fg):r=Pg,e.setTexture2D(t||r,s)}function hb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Lg,s)}function ub(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||zg,s)}function fb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Ig,s)}function db(n){switch(n){case 5126:return $M;case 35664:return ZM;case 35665:return JM;case 35666:return KM;case 35674:return jM;case 35675:return QM;case 35676:return tb;case 5124:case 35670:return eb;case 35667:case 35671:return nb;case 35668:case 35672:return ib;case 35669:case 35673:return sb;case 5125:return rb;case 36294:return ob;case 36295:return ab;case 36296:return cb;case 35678:case 36198:case 36298:case 36306:case 35682:return lb;case 35679:case 36299:case 36307:return hb;case 35680:case 36300:case 36308:case 36293:return ub;case 36289:case 36303:case 36311:case 36292:return fb}}function pb(n,t){n.uniform1fv(this.addr,t)}function mb(n,t){let e=ha(t,this.size,2);n.uniform2fv(this.addr,e)}function gb(n,t){let e=ha(t,this.size,3);n.uniform3fv(this.addr,e)}function xb(n,t){let e=ha(t,this.size,4);n.uniform4fv(this.addr,e)}function yb(n,t){let e=ha(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function vb(n,t){let e=ha(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function _b(n,t){let e=ha(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Mb(n,t){n.uniform1iv(this.addr,t)}function bb(n,t){n.uniform2iv(this.addr,t)}function wb(n,t){n.uniform3iv(this.addr,t)}function Sb(n,t){n.uniform4iv(this.addr,t)}function Tb(n,t){n.uniform1uiv(this.addr,t)}function Ab(n,t){n.uniform2uiv(this.addr,t)}function Eb(n,t){n.uniform3uiv(this.addr,t)}function Cb(n,t){n.uniform4uiv(this.addr,t)}function Rb(n,t,e){let i=this.cache,s=t.length,r=Ru(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Pg,r[o])}function Pb(n,t,e){let i=this.cache,s=t.length,r=Ru(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Lg,r[o])}function Ib(n,t,e){let i=this.cache,s=t.length,r=Ru(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||zg,r[o])}function Lb(n,t,e){let i=this.cache,s=t.length,r=Ru(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ig,r[o])}function zb(n){switch(n){case 5126:return pb;case 35664:return mb;case 35665:return gb;case 35666:return xb;case 35674:return yb;case 35675:return vb;case 35676:return _b;case 5124:case 35670:return Mb;case 35667:case 35671:return bb;case 35668:case 35672:return wb;case 35669:case 35673:return Sb;case 5125:return Tb;case 36294:return Ab;case 36295:return Eb;case 36296:return Cb;case 35678:case 36198:case 36298:case 36306:case 35682:return Rb;case 35679:case 36299:case 36307:return Pb;case 35680:case 36300:case 36308:case 36293:return Ib;case 36289:case 36303:case 36311:case 36292:return Lb}}var Jd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=db(e.type)}},Kd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zb(e.type)}},jd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Zd=/(\w+)(\])?(\[|\.)?/g;function yg(n,t){n.seq.push(t),n.map[t.id]=t}function Db(n,t,e){let i=n.name,s=i.length;for(Zd.lastIndex=0;;){let r=Zd.exec(i),o=Zd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){yg(e,l===void 0?new Jd(a,n,t):new Kd(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new jd(a),yg(e,f)),e=f}}}var ca=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Db(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function vg(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Ub=37297,Fb=0;function Nb(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var _g=new ae;function Ob(n){ve._getMatrix(_g,ve.workingColorSpace,n);let t=`mat3( ${_g.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(n)){case hc:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Mg(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Nb(n.getShaderSource(t),a)}else return r}function kb(n,t){let e=Ob(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Bb(n,t){let e;switch(t){case D0:e="Linear";break;case U0:e="Reinhard";break;case F0:e="Cineon";break;case kh:e="ACESFilmic";break;case O0:e="AgX";break;case k0:e="Neutral";break;case N0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Eu=new F;function Vb(){ve.getLuminanceCoefficients(Eu);let n=Eu.x.toFixed(4),t=Eu.y.toFixed(4),e=Eu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qc).join(`
`)}function Gb(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Wb(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function qc(n){return n!==""}function bg(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wg(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Xb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qd(n){return n.replace(Xb,Yb)}var qb=new Map;function Yb(n,t){let e=ce[t];if(e===void 0){let i=qb.get(t);if(i!==void 0)e=ce[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Qd(e)}var $b=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sg(n){return n.replace($b,Zb)}function Zb(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tg(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Jb(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===kc?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ih?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ki&&(t="SHADOWMAP_TYPE_VSM"),t}function Kb(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case kr:case Br:t="ENVMAP_TYPE_CUBE";break;case Bc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function jb(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Br&&(t="ENVMAP_MODE_REFRACTION"),t}function Qb(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ad:t="ENVMAP_BLENDING_MULTIPLY";break;case L0:t="ENVMAP_BLENDING_MIX";break;case z0:t="ENVMAP_BLENDING_ADD";break}return t}function tw(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function ew(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Jb(e),l=Kb(e),u=jb(e),f=Qb(e),p=tw(e),h=Hb(e),m=Gb(r),g=s.createProgram(),x,d,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(qc).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(qc).join(`
`),d.length>0&&(d+=`
`)):(x=[Tg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qc).join(`
`),d=[Tg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Cs?"#define TONE_MAPPING":"",e.toneMapping!==Cs?ce.tonemapping_pars_fragment:"",e.toneMapping!==Cs?Bb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,kb("linearToOutputTexel",e.outputColorSpace),Vb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qc).join(`
`)),o=Qd(o),o=bg(o,e),o=wg(o,e),a=Qd(a),a=bg(a,e),a=wg(a,e),o=Sg(o),a=Sg(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",e.glslVersion===Od?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Od?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=v+x+o,y=v+d+a,w=vg(s,s.VERTEX_SHADER,_),M=vg(s,s.FRAGMENT_SHADER,y);s.attachShader(g,w),s.attachShader(g,M),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(R){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(w)||"",B=s.getShaderInfoLog(M)||"",k=L.trim(),G=N.trim(),j=B.trim(),q=!0,st=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,w,M);else{let ft=Mg(s,w,"vertex"),Y=Mg(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+ft+`
`+Y)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(G===""||j==="")&&(st=!1);st&&(R.diagnostics={runnable:q,programLog:k,vertexShader:{log:G,prefix:x},fragmentShader:{log:j,prefix:d}})}s.deleteShader(w),s.deleteShader(M),E=new ca(s,g),S=Wb(s,g)}let E;this.getUniforms=function(){return E===void 0&&b(this),E};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(g,Ub)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fb++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=M,this}var nw=0,tp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ep(t),e.set(t,i)),i}},ep=class{constructor(t){this.id=nw++,this.code=t,this.usedTimes=0}};function iw(n,t,e,i,s,r,o){let a=new dc,c=new tp,l=new Set,u=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,h=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return l.add(S),S===0?"uv":`uv${S}`}function x(S,T,R,L,N){let B=L.fog,k=N.geometry,G=S.isMeshStandardMaterial?L.environment:null,j=(S.isMeshStandardMaterial?e:t).get(S.envMap||G),q=j&&j.mapping===Bc?j.image.height:null,st=m[S.type];S.precision!==null&&(h=s.getMaxPrecision(S.precision),h!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",h,"instead."));let ft=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Y=ft!==void 0?ft.length:0,rt=0;k.morphAttributes.position!==void 0&&(rt=1),k.morphAttributes.normal!==void 0&&(rt=2),k.morphAttributes.color!==void 0&&(rt=3);let at,zt,Nt,J;if(st){let Se=Qi[st];at=Se.vertexShader,zt=Se.fragmentShader}else at=S.vertexShader,zt=S.fragmentShader,c.update(S),Nt=c.getVertexShaderID(S),J=c.getFragmentShaderID(S);let Q=n.getRenderTarget(),yt=n.state.buffers.depth.getReversed(),Ut=N.isInstancedMesh===!0,Rt=N.isBatchedMesh===!0,pe=!!S.map,an=!!S.matcap,D=!!j,Ue=!!S.aoMap,ne=!!S.lightMap,Kt=!!S.bumpMap,At=!!S.normalMap,Ae=!!S.displacementMap,Tt=!!S.emissiveMap,se=!!S.metalnessMap,Je=!!S.roughnessMap,sn=S.anisotropy>0,z=S.clearcoat>0,C=S.dispersion>0,W=S.iridescence>0,tt=S.sheen>0,ot=S.transmission>0,K=sn&&!!S.anisotropyMap,Vt=z&&!!S.clearcoatMap,dt=z&&!!S.clearcoatNormalMap,Ft=z&&!!S.clearcoatRoughnessMap,Ot=W&&!!S.iridescenceMap,ht=W&&!!S.iridescenceThicknessMap,bt=tt&&!!S.sheenColorMap,Qt=tt&&!!S.sheenRoughnessMap,kt=!!S.specularMap,vt=!!S.specularColorMap,le=!!S.specularIntensityMap,O=ot&&!!S.transmissionMap,ut=ot&&!!S.thicknessMap,mt=!!S.gradientMap,Et=!!S.alphaMap,ct=S.alphaTest>0,nt=!!S.alphaHash,Dt=!!S.extensions,oe=Cs;S.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(oe=n.toneMapping);let Fe={shaderID:st,shaderType:S.type,shaderName:S.name,vertexShader:at,fragmentShader:zt,defines:S.defines,customVertexShaderID:Nt,customFragmentShaderID:J,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:h,batching:Rt,batchingColor:Rt&&N._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&N.instanceColor!==null,instancingMorph:Ut&&N.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Pr,alphaToCoverage:!!S.alphaToCoverage,map:pe,matcap:an,envMap:D,envMapMode:D&&j.mapping,envMapCubeUVHeight:q,aoMap:Ue,lightMap:ne,bumpMap:Kt,normalMap:At,displacementMap:p&&Ae,emissiveMap:Tt,normalMapObjectSpace:At&&S.normalMapType===G0,normalMapTangentSpace:At&&S.normalMapType===Ud,metalnessMap:se,roughnessMap:Je,anisotropy:sn,anisotropyMap:K,clearcoat:z,clearcoatMap:Vt,clearcoatNormalMap:dt,clearcoatRoughnessMap:Ft,dispersion:C,iridescence:W,iridescenceMap:Ot,iridescenceThicknessMap:ht,sheen:tt,sheenColorMap:bt,sheenRoughnessMap:Qt,specularMap:kt,specularColorMap:vt,specularIntensityMap:le,transmission:ot,transmissionMap:O,thicknessMap:ut,gradientMap:mt,opaque:S.transparent===!1&&S.blending===Cr&&S.alphaToCoverage===!1,alphaMap:Et,alphaTest:ct,alphaHash:nt,combine:S.combine,mapUv:pe&&g(S.map.channel),aoMapUv:Ue&&g(S.aoMap.channel),lightMapUv:ne&&g(S.lightMap.channel),bumpMapUv:Kt&&g(S.bumpMap.channel),normalMapUv:At&&g(S.normalMap.channel),displacementMapUv:Ae&&g(S.displacementMap.channel),emissiveMapUv:Tt&&g(S.emissiveMap.channel),metalnessMapUv:se&&g(S.metalnessMap.channel),roughnessMapUv:Je&&g(S.roughnessMap.channel),anisotropyMapUv:K&&g(S.anisotropyMap.channel),clearcoatMapUv:Vt&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:dt&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ft&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:Qt&&g(S.sheenRoughnessMap.channel),specularMapUv:kt&&g(S.specularMap.channel),specularColorMapUv:vt&&g(S.specularColorMap.channel),specularIntensityMapUv:le&&g(S.specularIntensityMap.channel),transmissionMapUv:O&&g(S.transmissionMap.channel),thicknessMapUv:ut&&g(S.thicknessMap.channel),alphaMapUv:Et&&g(S.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(At||sn),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!k.attributes.uv&&(pe||Et),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:yt,skinning:N.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:rt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:pe&&S.map.isVideoTexture===!0&&ve.getTransfer(S.map.colorSpace)===Ee,decodeVideoTextureEmissive:Tt&&S.emissiveMap.isVideoTexture===!0&&ve.getTransfer(S.emissiveMap.colorSpace)===Ee,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ve,flipSided:S.side===Ln,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Dt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&S.extensions.multiDraw===!0||Rt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function d(S){let T=[];if(S.shaderID?T.push(S.shaderID):(T.push(S.customVertexShaderID),T.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)T.push(R),T.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(v(T,S),_(T,S),T.push(n.outputColorSpace)),T.push(S.customProgramCacheKey),T.join()}function v(S,T){S.push(T.precision),S.push(T.outputColorSpace),S.push(T.envMapMode),S.push(T.envMapCubeUVHeight),S.push(T.mapUv),S.push(T.alphaMapUv),S.push(T.lightMapUv),S.push(T.aoMapUv),S.push(T.bumpMapUv),S.push(T.normalMapUv),S.push(T.displacementMapUv),S.push(T.emissiveMapUv),S.push(T.metalnessMapUv),S.push(T.roughnessMapUv),S.push(T.anisotropyMapUv),S.push(T.clearcoatMapUv),S.push(T.clearcoatNormalMapUv),S.push(T.clearcoatRoughnessMapUv),S.push(T.iridescenceMapUv),S.push(T.iridescenceThicknessMapUv),S.push(T.sheenColorMapUv),S.push(T.sheenRoughnessMapUv),S.push(T.specularMapUv),S.push(T.specularColorMapUv),S.push(T.specularIntensityMapUv),S.push(T.transmissionMapUv),S.push(T.thicknessMapUv),S.push(T.combine),S.push(T.fogExp2),S.push(T.sizeAttenuation),S.push(T.morphTargetsCount),S.push(T.morphAttributeCount),S.push(T.numDirLights),S.push(T.numPointLights),S.push(T.numSpotLights),S.push(T.numSpotLightMaps),S.push(T.numHemiLights),S.push(T.numRectAreaLights),S.push(T.numDirLightShadows),S.push(T.numPointLightShadows),S.push(T.numSpotLightShadows),S.push(T.numSpotLightShadowsWithMaps),S.push(T.numLightProbes),S.push(T.shadowMapType),S.push(T.toneMapping),S.push(T.numClippingPlanes),S.push(T.numClipIntersection),S.push(T.depthPacking)}function _(S,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let T=m[S.type],R;if(T){let L=Qi[T];R=tg.clone(L.uniforms)}else R=S.uniforms;return R}function w(S,T){let R;for(let L=0,N=u.length;L<N;L++){let B=u[L];if(B.cacheKey===T){R=B,++R.usedTimes;break}}return R===void 0&&(R=new ew(n,T,S,r),u.push(R)),R}function M(S){if(--S.usedTimes===0){let T=u.indexOf(S);u[T]=u[u.length-1],u.pop(),S.destroy()}}function b(S){c.remove(S)}function E(){c.dispose()}return{getParameters:x,getProgramCacheKey:d,getUniforms:y,acquireProgram:w,releaseProgram:M,releaseShaderCache:b,programs:u,dispose:E}}function sw(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function rw(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Ag(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Eg(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,p,h,m,g,x){let d=n[t];return d===void 0?(d={id:f.id,object:f,geometry:p,material:h,groupOrder:m,renderOrder:f.renderOrder,z:g,group:x},n[t]=d):(d.id=f.id,d.object=f,d.geometry=p,d.material=h,d.groupOrder=m,d.renderOrder=f.renderOrder,d.z=g,d.group=x),t++,d}function a(f,p,h,m,g,x){let d=o(f,p,h,m,g,x);h.transmission>0?i.push(d):h.transparent===!0?s.push(d):e.push(d)}function c(f,p,h,m,g,x){let d=o(f,p,h,m,g,x);h.transmission>0?i.unshift(d):h.transparent===!0?s.unshift(d):e.unshift(d)}function l(f,p){e.length>1&&e.sort(f||rw),i.length>1&&i.sort(p||Ag),s.length>1&&s.sort(p||Ag)}function u(){for(let f=t,p=n.length;f<p;f++){let h=n[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function ow(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Eg,n.set(i,[o])):s>=r.length?(o=new Eg,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function aw(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Ht};break;case"SpotLight":e={position:new F,direction:new F,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function cw(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var lw=0;function hw(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function uw(n){let t=new aw,e=cw(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new F);let s=new F,r=new qt,o=new qt;function a(l){let u=0,f=0,p=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let h=0,m=0,g=0,x=0,d=0,v=0,_=0,y=0,w=0,M=0,b=0;l.sort(hw);for(let S=0,T=l.length;S<T;S++){let R=l[S],L=R.color,N=R.intensity,B=R.distance,k=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=L.r*N,f+=L.g*N,p+=L.b*N;else if(R.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(R.sh.coefficients[G],N);b++}else if(R.isDirectionalLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let j=R.shadow,q=e.get(R);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,i.directionalShadow[h]=q,i.directionalShadowMap[h]=k,i.directionalShadowMatrix[h]=R.shadow.matrix,v++}i.directional[h]=G,h++}else if(R.isSpotLight){let G=t.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(L).multiplyScalar(N),G.distance=B,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,i.spot[g]=G;let j=R.shadow;if(R.map&&(i.spotLightMap[w]=R.map,w++,j.updateMatrices(R),R.castShadow&&M++),i.spotLightMatrix[g]=j.matrix,R.castShadow){let q=e.get(R);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,i.spotShadow[g]=q,i.spotShadowMap[g]=k,y++}g++}else if(R.isRectAreaLight){let G=t.get(R);G.color.copy(L).multiplyScalar(N),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),i.rectArea[x]=G,x++}else if(R.isPointLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){let j=R.shadow,q=e.get(R);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,q.shadowCameraNear=j.camera.near,q.shadowCameraFar=j.camera.far,i.pointShadow[m]=q,i.pointShadowMap[m]=k,i.pointShadowMatrix[m]=R.shadow.matrix,_++}i.point[m]=G,m++}else if(R.isHemisphereLight){let G=t.get(R);G.skyColor.copy(R.color).multiplyScalar(N),G.groundColor.copy(R.groundColor).multiplyScalar(N),i.hemi[d]=G,d++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=p;let E=i.hash;(E.directionalLength!==h||E.pointLength!==m||E.spotLength!==g||E.rectAreaLength!==x||E.hemiLength!==d||E.numDirectionalShadows!==v||E.numPointShadows!==_||E.numSpotShadows!==y||E.numSpotMaps!==w||E.numLightProbes!==b)&&(i.directional.length=h,i.spot.length=g,i.rectArea.length=x,i.point.length=m,i.hemi.length=d,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+w-M,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=b,E.directionalLength=h,E.pointLength=m,E.spotLength=g,E.rectAreaLength=x,E.hemiLength=d,E.numDirectionalShadows=v,E.numPointShadows=_,E.numSpotShadows=y,E.numSpotMaps=w,E.numLightProbes=b,i.version=lw++)}function c(l,u){let f=0,p=0,h=0,m=0,g=0,x=u.matrixWorldInverse;for(let d=0,v=l.length;d<v;d++){let _=l[d];if(_.isDirectionalLight){let y=i.directional[f];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),f++}else if(_.isSpotLight){let y=i.spot[h];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),h++}else if(_.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(x),o.identity(),r.copy(_.matrixWorld),r.premultiply(x),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let y=i.point[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(x),p++}else if(_.isHemisphereLight){let y=i.hemi[g];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(x),g++}}}return{setup:a,setupView:c,state:i}}function Cg(n){let t=new uw(n),e=[],i=[];function s(u){l.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function fw(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Cg(n),t.set(s,[a])):r>=o.length?(a=new Cg(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var dw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pw=`uniform sampler2D shadow_pass;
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
}`;function mw(n,t,e){let i=new Zo,s=new Bt,r=new Bt,o=new xe,a=new Qo({depthPacking:Su}),c=new _h,l={},u=e.maxTextureSize,f={[Ui]:Ln,[Ln]:Ui,[Ve]:Ve},p=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:dw,fragmentShader:pw}),h=p.clone();h.defines.HORIZONTAL_PASS=1;let m=new de;m.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ie(m,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kc;let d=this.type;this.render=function(M,b,E){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||M.length===0)return;let S=n.getRenderTarget(),T=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Ni),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=d!==Ki&&this.type===Ki,B=d===Ki&&this.type!==Ki;for(let k=0,G=M.length;k<G;k++){let j=M[k],q=j.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let st=q.getFrameExtents();if(s.multiply(st),r.copy(q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/st.x),s.x=r.x*st.x,q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/st.y),s.y=r.y*st.y,q.mapSize.y=r.y)),q.map===null||N===!0||B===!0){let Y=this.type!==Ki?{minFilter:Qn,magFilter:Qn}:{};q.map!==null&&q.map.dispose(),q.map=new ti(s.x,s.y,Y),q.map.texture.name=j.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();let ft=q.getViewportCount();for(let Y=0;Y<ft;Y++){let rt=q.getViewport(Y);o.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),L.viewport(o),q.updateMatrices(j,Y),i=q.getFrustum(),y(b,E,q.camera,j,this.type)}q.isPointLightShadow!==!0&&this.type===Ki&&v(q,E),q.needsUpdate=!1}d=this.type,x.needsUpdate=!1,n.setRenderTarget(S,T,R)};function v(M,b){let E=t.update(g);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,h.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new ti(s.x,s.y)),p.uniforms.shadow_pass.value=M.map.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(b,null,E,p,g,null),h.uniforms.shadow_pass.value=M.mapPass.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(b,null,E,h,g,null)}function _(M,b,E,S){let T=null,R=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)T=R;else if(T=E.isPointLight===!0?c:a,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let L=T.uuid,N=b.uuid,B=l[L];B===void 0&&(B={},l[L]=B);let k=B[N];k===void 0&&(k=T.clone(),B[N]=k,b.addEventListener("dispose",w)),T=k}if(T.visible=b.visible,T.wireframe=b.wireframe,S===Ki?T.side=b.shadowSide!==null?b.shadowSide:b.side:T.side=b.shadowSide!==null?b.shadowSide:f[b.side],T.alphaMap=b.alphaMap,T.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,T.map=b.map,T.clipShadows=b.clipShadows,T.clippingPlanes=b.clippingPlanes,T.clipIntersection=b.clipIntersection,T.displacementMap=b.displacementMap,T.displacementScale=b.displacementScale,T.displacementBias=b.displacementBias,T.wireframeLinewidth=b.wireframeLinewidth,T.linewidth=b.linewidth,E.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let L=n.properties.get(T);L.light=E}return T}function y(M,b,E,S,T){if(M.visible===!1)return;if(M.layers.test(b.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&T===Ki)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let N=t.update(M),B=M.material;if(Array.isArray(B)){let k=N.groups;for(let G=0,j=k.length;G<j;G++){let q=k[G],st=B[q.materialIndex];if(st&&st.visible){let ft=_(M,st,S,T);M.onBeforeShadow(n,M,b,E,N,ft,q),n.renderBufferDirect(E,null,N,ft,M,q),M.onAfterShadow(n,M,b,E,N,ft,q)}}}else if(B.visible){let k=_(M,B,S,T);M.onBeforeShadow(n,M,b,E,N,k,null),n.renderBufferDirect(E,null,N,k,M,null),M.onAfterShadow(n,M,b,E,N,k,null)}}let L=M.children;for(let N=0,B=L.length;N<B;N++)y(L[N],b,E,S,T)}function w(M){M.target.removeEventListener("dispose",w);for(let E in l){let S=l[E],T=M.target.uuid;T in S&&(S[T].dispose(),delete S[T])}}}var gw={[Lh]:zh,[Dh]:Nh,[Uh]:Oh,[Rr]:Fh,[zh]:Lh,[Nh]:Dh,[Oh]:Uh,[Fh]:Rr};function xw(n,t){function e(){let O=!1,ut=new xe,mt=null,Et=new xe(0,0,0,0);return{setMask:function(ct){mt!==ct&&!O&&(n.colorMask(ct,ct,ct,ct),mt=ct)},setLocked:function(ct){O=ct},setClear:function(ct,nt,Dt,oe,Fe){Fe===!0&&(ct*=oe,nt*=oe,Dt*=oe),ut.set(ct,nt,Dt,oe),Et.equals(ut)===!1&&(n.clearColor(ct,nt,Dt,oe),Et.copy(ut))},reset:function(){O=!1,mt=null,Et.set(-1,0,0,0)}}}function i(){let O=!1,ut=!1,mt=null,Et=null,ct=null;return{setReversed:function(nt){if(ut!==nt){let Dt=t.get("EXT_clip_control");nt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),ut=nt;let oe=ct;ct=null,this.setClear(oe)}},getReversed:function(){return ut},setTest:function(nt){nt?Q(n.DEPTH_TEST):yt(n.DEPTH_TEST)},setMask:function(nt){mt!==nt&&!O&&(n.depthMask(nt),mt=nt)},setFunc:function(nt){if(ut&&(nt=gw[nt]),Et!==nt){switch(nt){case Lh:n.depthFunc(n.NEVER);break;case zh:n.depthFunc(n.ALWAYS);break;case Dh:n.depthFunc(n.LESS);break;case Rr:n.depthFunc(n.LEQUAL);break;case Uh:n.depthFunc(n.EQUAL);break;case Fh:n.depthFunc(n.GEQUAL);break;case Nh:n.depthFunc(n.GREATER);break;case Oh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Et=nt}},setLocked:function(nt){O=nt},setClear:function(nt){ct!==nt&&(ut&&(nt=1-nt),n.clearDepth(nt),ct=nt)},reset:function(){O=!1,mt=null,Et=null,ct=null,ut=!1}}}function s(){let O=!1,ut=null,mt=null,Et=null,ct=null,nt=null,Dt=null,oe=null,Fe=null;return{setTest:function(Se){O||(Se?Q(n.STENCIL_TEST):yt(n.STENCIL_TEST))},setMask:function(Se){ut!==Se&&!O&&(n.stencilMask(Se),ut=Se)},setFunc:function(Se,ps,qi){(mt!==Se||Et!==ps||ct!==qi)&&(n.stencilFunc(Se,ps,qi),mt=Se,Et=ps,ct=qi)},setOp:function(Se,ps,qi){(nt!==Se||Dt!==ps||oe!==qi)&&(n.stencilOp(Se,ps,qi),nt=Se,Dt=ps,oe=qi)},setLocked:function(Se){O=Se},setClear:function(Se){Fe!==Se&&(n.clearStencil(Se),Fe=Se)},reset:function(){O=!1,ut=null,mt=null,Et=null,ct=null,nt=null,Dt=null,oe=null,Fe=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},f={},p=new WeakMap,h=[],m=null,g=!1,x=null,d=null,v=null,_=null,y=null,w=null,M=null,b=new Ht(0,0,0),E=0,S=!1,T=null,R=null,L=null,N=null,B=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,j=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=j>=1):q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=j>=2);let st=null,ft={},Y=n.getParameter(n.SCISSOR_BOX),rt=n.getParameter(n.VIEWPORT),at=new xe().fromArray(Y),zt=new xe().fromArray(rt);function Nt(O,ut,mt,Et){let ct=new Uint8Array(4),nt=n.createTexture();n.bindTexture(O,nt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Dt=0;Dt<mt;Dt++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(ut,0,n.RGBA,1,1,Et,0,n.RGBA,n.UNSIGNED_BYTE,ct):n.texImage2D(ut+Dt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ct);return nt}let J={};J[n.TEXTURE_2D]=Nt(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=Nt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=Nt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=Nt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(n.DEPTH_TEST),o.setFunc(Rr),Kt(!1),At(wd),Q(n.CULL_FACE),Ue(Ni);function Q(O){u[O]!==!0&&(n.enable(O),u[O]=!0)}function yt(O){u[O]!==!1&&(n.disable(O),u[O]=!1)}function Ut(O,ut){return f[O]!==ut?(n.bindFramebuffer(O,ut),f[O]=ut,O===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ut),O===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ut),!0):!1}function Rt(O,ut){let mt=h,Et=!1;if(O){mt=p.get(ut),mt===void 0&&(mt=[],p.set(ut,mt));let ct=O.textures;if(mt.length!==ct.length||mt[0]!==n.COLOR_ATTACHMENT0){for(let nt=0,Dt=ct.length;nt<Dt;nt++)mt[nt]=n.COLOR_ATTACHMENT0+nt;mt.length=ct.length,Et=!0}}else mt[0]!==n.BACK&&(mt[0]=n.BACK,Et=!0);Et&&n.drawBuffers(mt)}function pe(O){return m!==O?(n.useProgram(O),m=O,!0):!1}let an={[Ys]:n.FUNC_ADD,[m0]:n.FUNC_SUBTRACT,[g0]:n.FUNC_REVERSE_SUBTRACT};an[x0]=n.MIN,an[y0]=n.MAX;let D={[v0]:n.ZERO,[_0]:n.ONE,[M0]:n.SRC_COLOR,[ch]:n.SRC_ALPHA,[E0]:n.SRC_ALPHA_SATURATE,[T0]:n.DST_COLOR,[w0]:n.DST_ALPHA,[b0]:n.ONE_MINUS_SRC_COLOR,[lh]:n.ONE_MINUS_SRC_ALPHA,[A0]:n.ONE_MINUS_DST_COLOR,[S0]:n.ONE_MINUS_DST_ALPHA,[C0]:n.CONSTANT_COLOR,[R0]:n.ONE_MINUS_CONSTANT_COLOR,[P0]:n.CONSTANT_ALPHA,[I0]:n.ONE_MINUS_CONSTANT_ALPHA};function Ue(O,ut,mt,Et,ct,nt,Dt,oe,Fe,Se){if(O===Ni){g===!0&&(yt(n.BLEND),g=!1);return}if(g===!1&&(Q(n.BLEND),g=!0),O!==p0){if(O!==x||Se!==S){if((d!==Ys||y!==Ys)&&(n.blendEquation(n.FUNC_ADD),d=Ys,y=Ys),Se)switch(O){case Cr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case tr:n.blendFunc(n.ONE,n.ONE);break;case Sd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Td:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Cr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case tr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Sd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Td:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}v=null,_=null,w=null,M=null,b.set(0,0,0),E=0,x=O,S=Se}return}ct=ct||ut,nt=nt||mt,Dt=Dt||Et,(ut!==d||ct!==y)&&(n.blendEquationSeparate(an[ut],an[ct]),d=ut,y=ct),(mt!==v||Et!==_||nt!==w||Dt!==M)&&(n.blendFuncSeparate(D[mt],D[Et],D[nt],D[Dt]),v=mt,_=Et,w=nt,M=Dt),(oe.equals(b)===!1||Fe!==E)&&(n.blendColor(oe.r,oe.g,oe.b,Fe),b.copy(oe),E=Fe),x=O,S=!1}function ne(O,ut){O.side===Ve?yt(n.CULL_FACE):Q(n.CULL_FACE);let mt=O.side===Ln;ut&&(mt=!mt),Kt(mt),O.blending===Cr&&O.transparent===!1?Ue(Ni):Ue(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Et=O.stencilWrite;a.setTest(Et),Et&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Tt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):yt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(O){T!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),T=O)}function At(O){O!==f0?(Q(n.CULL_FACE),O!==R&&(O===wd?n.cullFace(n.BACK):O===d0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):yt(n.CULL_FACE),R=O}function Ae(O){O!==L&&(G&&n.lineWidth(O),L=O)}function Tt(O,ut,mt){O?(Q(n.POLYGON_OFFSET_FILL),(N!==ut||B!==mt)&&(n.polygonOffset(ut,mt),N=ut,B=mt)):yt(n.POLYGON_OFFSET_FILL)}function se(O){O?Q(n.SCISSOR_TEST):yt(n.SCISSOR_TEST)}function Je(O){O===void 0&&(O=n.TEXTURE0+k-1),st!==O&&(n.activeTexture(O),st=O)}function sn(O,ut,mt){mt===void 0&&(st===null?mt=n.TEXTURE0+k-1:mt=st);let Et=ft[mt];Et===void 0&&(Et={type:void 0,texture:void 0},ft[mt]=Et),(Et.type!==O||Et.texture!==ut)&&(st!==mt&&(n.activeTexture(mt),st=mt),n.bindTexture(O,ut||J[O]),Et.type=O,Et.texture=ut)}function z(){let O=ft[st];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function C(){try{n.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function W(){try{n.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function tt(){try{n.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ot(){try{n.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Vt(){try{n.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function dt(){try{n.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ft(){try{n.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ot(){try{n.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ht(){try{n.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function bt(O){at.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),at.copy(O))}function Qt(O){zt.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),zt.copy(O))}function kt(O,ut){let mt=l.get(ut);mt===void 0&&(mt=new WeakMap,l.set(ut,mt));let Et=mt.get(O);Et===void 0&&(Et=n.getUniformBlockIndex(ut,O.name),mt.set(O,Et))}function vt(O,ut){let Et=l.get(ut).get(O);c.get(ut)!==Et&&(n.uniformBlockBinding(ut,Et,O.__bindingPointIndex),c.set(ut,Et))}function le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},st=null,ft={},f={},p=new WeakMap,h=[],m=null,g=!1,x=null,d=null,v=null,_=null,y=null,w=null,M=null,b=new Ht(0,0,0),E=0,S=!1,T=null,R=null,L=null,N=null,B=null,at.set(0,0,n.canvas.width,n.canvas.height),zt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:yt,bindFramebuffer:Ut,drawBuffers:Rt,useProgram:pe,setBlending:Ue,setMaterial:ne,setFlipSided:Kt,setCullFace:At,setLineWidth:Ae,setPolygonOffset:Tt,setScissorTest:se,activeTexture:Je,bindTexture:sn,unbindTexture:z,compressedTexImage2D:C,compressedTexImage3D:W,texImage2D:Ot,texImage3D:ht,updateUBOMapping:kt,uniformBlockBinding:vt,texStorage2D:dt,texStorage3D:Ft,texSubImage2D:tt,texSubImage3D:ot,compressedTexSubImage2D:K,compressedTexSubImage3D:Vt,scissor:bt,viewport:Qt,reset:le}}function yw(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Bt,u=new WeakMap,f,p=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(z,C){return h?new OffscreenCanvas(z,C):Wo("canvas")}function g(z,C,W){let tt=1,ot=sn(z);if((ot.width>W||ot.height>W)&&(tt=W/Math.max(ot.width,ot.height)),tt<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let K=Math.floor(tt*ot.width),Vt=Math.floor(tt*ot.height);f===void 0&&(f=m(K,Vt));let dt=C?m(K,Vt):f;return dt.width=K,dt.height=Vt,dt.getContext("2d").drawImage(z,0,0,K,Vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+K+"x"+Vt+")."),dt}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),z;return z}function x(z){return z.generateMipmaps}function d(z){n.generateMipmap(z)}function v(z){return z.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?n.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(z,C,W,tt,ot=!1){if(z!==null){if(n[z]!==void 0)return n[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let K=C;if(C===n.RED&&(W===n.FLOAT&&(K=n.R32F),W===n.HALF_FLOAT&&(K=n.R16F),W===n.UNSIGNED_BYTE&&(K=n.R8)),C===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.R8UI),W===n.UNSIGNED_SHORT&&(K=n.R16UI),W===n.UNSIGNED_INT&&(K=n.R32UI),W===n.BYTE&&(K=n.R8I),W===n.SHORT&&(K=n.R16I),W===n.INT&&(K=n.R32I)),C===n.RG&&(W===n.FLOAT&&(K=n.RG32F),W===n.HALF_FLOAT&&(K=n.RG16F),W===n.UNSIGNED_BYTE&&(K=n.RG8)),C===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.RG8UI),W===n.UNSIGNED_SHORT&&(K=n.RG16UI),W===n.UNSIGNED_INT&&(K=n.RG32UI),W===n.BYTE&&(K=n.RG8I),W===n.SHORT&&(K=n.RG16I),W===n.INT&&(K=n.RG32I)),C===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.RGB8UI),W===n.UNSIGNED_SHORT&&(K=n.RGB16UI),W===n.UNSIGNED_INT&&(K=n.RGB32UI),W===n.BYTE&&(K=n.RGB8I),W===n.SHORT&&(K=n.RGB16I),W===n.INT&&(K=n.RGB32I)),C===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),W===n.UNSIGNED_INT&&(K=n.RGBA32UI),W===n.BYTE&&(K=n.RGBA8I),W===n.SHORT&&(K=n.RGBA16I),W===n.INT&&(K=n.RGBA32I)),C===n.RGB&&(W===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),C===n.RGBA){let Vt=ot?hc:ve.getTransfer(tt);W===n.FLOAT&&(K=n.RGBA32F),W===n.HALF_FLOAT&&(K=n.RGBA16F),W===n.UNSIGNED_BYTE&&(K=Vt===Ee?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function y(z,C){let W;return z?C===null||C===ji||C===ia?W=n.DEPTH24_STENCIL8:C===vi?W=n.DEPTH32F_STENCIL8:C===na&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ji||C===ia?W=n.DEPTH_COMPONENT24:C===vi?W=n.DEPTH_COMPONENT32F:C===na&&(W=n.DEPTH_COMPONENT16),W}function w(z,C){return x(z)===!0||z.isFramebufferTexture&&z.minFilter!==Qn&&z.minFilter!==je?Math.log2(Math.max(C.width,C.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?C.mipmaps.length:1}function M(z){let C=z.target;C.removeEventListener("dispose",M),E(C),C.isVideoTexture&&u.delete(C)}function b(z){let C=z.target;C.removeEventListener("dispose",b),T(C)}function E(z){let C=i.get(z);if(C.__webglInit===void 0)return;let W=z.source,tt=p.get(W);if(tt){let ot=tt[C.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&S(z),Object.keys(tt).length===0&&p.delete(W)}i.remove(z)}function S(z){let C=i.get(z);n.deleteTexture(C.__webglTexture);let W=z.source,tt=p.get(W);delete tt[C.__cacheKey],o.memory.textures--}function T(z){let C=i.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),i.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(C.__webglFramebuffer[tt]))for(let ot=0;ot<C.__webglFramebuffer[tt].length;ot++)n.deleteFramebuffer(C.__webglFramebuffer[tt][ot]);else n.deleteFramebuffer(C.__webglFramebuffer[tt]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[tt])}else{if(Array.isArray(C.__webglFramebuffer))for(let tt=0;tt<C.__webglFramebuffer.length;tt++)n.deleteFramebuffer(C.__webglFramebuffer[tt]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let tt=0;tt<C.__webglColorRenderbuffer.length;tt++)C.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[tt]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let W=z.textures;for(let tt=0,ot=W.length;tt<ot;tt++){let K=i.get(W[tt]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(W[tt])}i.remove(z)}let R=0;function L(){R=0}function N(){let z=R;return z>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+s.maxTextures),R+=1,z}function B(z){let C=[];return C.push(z.wrapS),C.push(z.wrapT),C.push(z.wrapR||0),C.push(z.magFilter),C.push(z.minFilter),C.push(z.anisotropy),C.push(z.internalFormat),C.push(z.format),C.push(z.type),C.push(z.generateMipmaps),C.push(z.premultiplyAlpha),C.push(z.flipY),C.push(z.unpackAlignment),C.push(z.colorSpace),C.join()}function k(z,C){let W=i.get(z);if(z.isVideoTexture&&se(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&W.__version!==z.version){let tt=z.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(W,z,C);return}}else z.isExternalTexture&&(W.__webglTexture=z.sourceTexture?z.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+C)}function G(z,C){let W=i.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&W.__version!==z.version){J(W,z,C);return}e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+C)}function j(z,C){let W=i.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&W.__version!==z.version){J(W,z,C);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+C)}function q(z,C){let W=i.get(z);if(z.version>0&&W.__version!==z.version){Q(W,z,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+C)}let st={[Zi]:n.REPEAT,[$i]:n.CLAMP_TO_EDGE,[hh]:n.MIRRORED_REPEAT},ft={[Qn]:n.NEAREST,[V0]:n.NEAREST_MIPMAP_NEAREST,[Vc]:n.NEAREST_MIPMAP_LINEAR,[je]:n.LINEAR,[Hh]:n.LINEAR_MIPMAP_NEAREST,[yi]:n.LINEAR_MIPMAP_LINEAR},Y={[W0]:n.NEVER,[J0]:n.ALWAYS,[X0]:n.LESS,[Fd]:n.LEQUAL,[q0]:n.EQUAL,[Z0]:n.GEQUAL,[Y0]:n.GREATER,[$0]:n.NOTEQUAL};function rt(z,C){if(C.type===vi&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===je||C.magFilter===Hh||C.magFilter===Vc||C.magFilter===yi||C.minFilter===je||C.minFilter===Hh||C.minFilter===Vc||C.minFilter===yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(z,n.TEXTURE_WRAP_S,st[C.wrapS]),n.texParameteri(z,n.TEXTURE_WRAP_T,st[C.wrapT]),(z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY)&&n.texParameteri(z,n.TEXTURE_WRAP_R,st[C.wrapR]),n.texParameteri(z,n.TEXTURE_MAG_FILTER,ft[C.magFilter]),n.texParameteri(z,n.TEXTURE_MIN_FILTER,ft[C.minFilter]),C.compareFunction&&(n.texParameteri(z,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(z,n.TEXTURE_COMPARE_FUNC,Y[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Qn||C.minFilter!==Vc&&C.minFilter!==yi||C.type===vi&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");n.texParameterf(z,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function at(z,C){let W=!1;z.__webglInit===void 0&&(z.__webglInit=!0,C.addEventListener("dispose",M));let tt=C.source,ot=p.get(tt);ot===void 0&&(ot={},p.set(tt,ot));let K=B(C);if(K!==z.__cacheKey){ot[K]===void 0&&(ot[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ot[K].usedTimes++;let Vt=ot[z.__cacheKey];Vt!==void 0&&(ot[z.__cacheKey].usedTimes--,Vt.usedTimes===0&&S(C)),z.__cacheKey=K,z.__webglTexture=ot[K].texture}return W}function zt(z,C,W){return Math.floor(Math.floor(z/W)/C)}function Nt(z,C,W,tt){let K=z.updateRanges;if(K.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,W,tt,C.data);else{K.sort((ht,bt)=>ht.start-bt.start);let Vt=0;for(let ht=1;ht<K.length;ht++){let bt=K[Vt],Qt=K[ht],kt=bt.start+bt.count,vt=zt(Qt.start,C.width,4),le=zt(bt.start,C.width,4);Qt.start<=kt+1&&vt===le&&zt(Qt.start+Qt.count-1,C.width,4)===vt?bt.count=Math.max(bt.count,Qt.start+Qt.count-bt.start):(++Vt,K[Vt]=Qt)}K.length=Vt+1;let dt=n.getParameter(n.UNPACK_ROW_LENGTH),Ft=n.getParameter(n.UNPACK_SKIP_PIXELS),Ot=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let ht=0,bt=K.length;ht<bt;ht++){let Qt=K[ht],kt=Math.floor(Qt.start/4),vt=Math.ceil(Qt.count/4),le=kt%C.width,O=Math.floor(kt/C.width),ut=vt,mt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,le),n.pixelStorei(n.UNPACK_SKIP_ROWS,O),e.texSubImage2D(n.TEXTURE_2D,0,le,O,ut,mt,W,tt,C.data)}z.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,dt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ft),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ot)}}function J(z,C,W){let tt=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(tt=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(tt=n.TEXTURE_3D);let ot=at(z,C),K=C.source;e.bindTexture(tt,z.__webglTexture,n.TEXTURE0+W);let Vt=i.get(K);if(K.version!==Vt.__version||ot===!0){e.activeTexture(n.TEXTURE0+W);let dt=ve.getPrimaries(ve.workingColorSpace),Ft=C.colorSpace===Rs?null:ve.getPrimaries(C.colorSpace),Ot=C.colorSpace===Rs||dt===Ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let ht=g(C.image,!1,s.maxTextureSize);ht=Je(C,ht);let bt=r.convert(C.format,C.colorSpace),Qt=r.convert(C.type),kt=_(C.internalFormat,bt,Qt,C.colorSpace,C.isVideoTexture);rt(tt,C);let vt,le=C.mipmaps,O=C.isVideoTexture!==!0,ut=Vt.__version===void 0||ot===!0,mt=K.dataReady,Et=w(C,ht);if(C.isDepthTexture)kt=y(C.format===sa,C.type),ut&&(O?e.texStorage2D(n.TEXTURE_2D,1,kt,ht.width,ht.height):e.texImage2D(n.TEXTURE_2D,0,kt,ht.width,ht.height,0,bt,Qt,null));else if(C.isDataTexture)if(le.length>0){O&&ut&&e.texStorage2D(n.TEXTURE_2D,Et,kt,le[0].width,le[0].height);for(let ct=0,nt=le.length;ct<nt;ct++)vt=le[ct],O?mt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,vt.width,vt.height,bt,Qt,vt.data):e.texImage2D(n.TEXTURE_2D,ct,kt,vt.width,vt.height,0,bt,Qt,vt.data);C.generateMipmaps=!1}else O?(ut&&e.texStorage2D(n.TEXTURE_2D,Et,kt,ht.width,ht.height),mt&&Nt(C,ht,bt,Qt)):e.texImage2D(n.TEXTURE_2D,0,kt,ht.width,ht.height,0,bt,Qt,ht.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){O&&ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,kt,le[0].width,le[0].height,ht.depth);for(let ct=0,nt=le.length;ct<nt;ct++)if(vt=le[ct],C.format!==Yn)if(bt!==null)if(O){if(mt)if(C.layerUpdates.size>0){let Dt=Gd(vt.width,vt.height,C.format,C.type);for(let oe of C.layerUpdates){let Fe=vt.data.subarray(oe*Dt/vt.data.BYTES_PER_ELEMENT,(oe+1)*Dt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,oe,vt.width,vt.height,1,bt,Fe)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,vt.width,vt.height,ht.depth,bt,vt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ct,kt,vt.width,vt.height,ht.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?mt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,vt.width,vt.height,ht.depth,bt,Qt,vt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ct,kt,vt.width,vt.height,ht.depth,0,bt,Qt,vt.data)}else{O&&ut&&e.texStorage2D(n.TEXTURE_2D,Et,kt,le[0].width,le[0].height);for(let ct=0,nt=le.length;ct<nt;ct++)vt=le[ct],C.format!==Yn?bt!==null?O?mt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ct,0,0,vt.width,vt.height,bt,vt.data):e.compressedTexImage2D(n.TEXTURE_2D,ct,kt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?mt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,vt.width,vt.height,bt,Qt,vt.data):e.texImage2D(n.TEXTURE_2D,ct,kt,vt.width,vt.height,0,bt,Qt,vt.data)}else if(C.isDataArrayTexture)if(O){if(ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,kt,ht.width,ht.height,ht.depth),mt)if(C.layerUpdates.size>0){let ct=Gd(ht.width,ht.height,C.format,C.type);for(let nt of C.layerUpdates){let Dt=ht.data.subarray(nt*ct/ht.data.BYTES_PER_ELEMENT,(nt+1)*ct/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,nt,ht.width,ht.height,1,bt,Qt,Dt)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,bt,Qt,ht.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,kt,ht.width,ht.height,ht.depth,0,bt,Qt,ht.data);else if(C.isData3DTexture)O?(ut&&e.texStorage3D(n.TEXTURE_3D,Et,kt,ht.width,ht.height,ht.depth),mt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,bt,Qt,ht.data)):e.texImage3D(n.TEXTURE_3D,0,kt,ht.width,ht.height,ht.depth,0,bt,Qt,ht.data);else if(C.isFramebufferTexture){if(ut)if(O)e.texStorage2D(n.TEXTURE_2D,Et,kt,ht.width,ht.height);else{let ct=ht.width,nt=ht.height;for(let Dt=0;Dt<Et;Dt++)e.texImage2D(n.TEXTURE_2D,Dt,kt,ct,nt,0,bt,Qt,null),ct>>=1,nt>>=1}}else if(le.length>0){if(O&&ut){let ct=sn(le[0]);e.texStorage2D(n.TEXTURE_2D,Et,kt,ct.width,ct.height)}for(let ct=0,nt=le.length;ct<nt;ct++)vt=le[ct],O?mt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,bt,Qt,vt):e.texImage2D(n.TEXTURE_2D,ct,kt,bt,Qt,vt);C.generateMipmaps=!1}else if(O){if(ut){let ct=sn(ht);e.texStorage2D(n.TEXTURE_2D,Et,kt,ct.width,ct.height)}mt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,bt,Qt,ht)}else e.texImage2D(n.TEXTURE_2D,0,kt,bt,Qt,ht);x(C)&&d(tt),Vt.__version=K.version,C.onUpdate&&C.onUpdate(C)}z.__version=C.version}function Q(z,C,W){if(C.image.length!==6)return;let tt=at(z,C),ot=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+W);let K=i.get(ot);if(ot.version!==K.__version||tt===!0){e.activeTexture(n.TEXTURE0+W);let Vt=ve.getPrimaries(ve.workingColorSpace),dt=C.colorSpace===Rs?null:ve.getPrimaries(C.colorSpace),Ft=C.colorSpace===Rs||Vt===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let Ot=C.isCompressedTexture||C.image[0].isCompressedTexture,ht=C.image[0]&&C.image[0].isDataTexture,bt=[];for(let nt=0;nt<6;nt++)!Ot&&!ht?bt[nt]=g(C.image[nt],!0,s.maxCubemapSize):bt[nt]=ht?C.image[nt].image:C.image[nt],bt[nt]=Je(C,bt[nt]);let Qt=bt[0],kt=r.convert(C.format,C.colorSpace),vt=r.convert(C.type),le=_(C.internalFormat,kt,vt,C.colorSpace),O=C.isVideoTexture!==!0,ut=K.__version===void 0||tt===!0,mt=ot.dataReady,Et=w(C,Qt);rt(n.TEXTURE_CUBE_MAP,C);let ct;if(Ot){O&&ut&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,le,Qt.width,Qt.height);for(let nt=0;nt<6;nt++){ct=bt[nt].mipmaps;for(let Dt=0;Dt<ct.length;Dt++){let oe=ct[Dt];C.format!==Yn?kt!==null?O?mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt,0,0,oe.width,oe.height,kt,oe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt,le,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt,0,0,oe.width,oe.height,kt,vt,oe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt,le,oe.width,oe.height,0,kt,vt,oe.data)}}}else{if(ct=C.mipmaps,O&&ut){ct.length>0&&Et++;let nt=sn(bt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,le,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(ht){O?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,bt[nt].width,bt[nt].height,kt,vt,bt[nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,le,bt[nt].width,bt[nt].height,0,kt,vt,bt[nt].data);for(let Dt=0;Dt<ct.length;Dt++){let Fe=ct[Dt].image[nt].image;O?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt+1,0,0,Fe.width,Fe.height,kt,vt,Fe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt+1,le,Fe.width,Fe.height,0,kt,vt,Fe.data)}}else{O?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,kt,vt,bt[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,le,kt,vt,bt[nt]);for(let Dt=0;Dt<ct.length;Dt++){let oe=ct[Dt];O?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt+1,0,0,kt,vt,oe.image[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Dt+1,le,kt,vt,oe.image[nt])}}}x(C)&&d(n.TEXTURE_CUBE_MAP),K.__version=ot.version,C.onUpdate&&C.onUpdate(C)}z.__version=C.version}function yt(z,C,W,tt,ot,K){let Vt=r.convert(W.format,W.colorSpace),dt=r.convert(W.type),Ft=_(W.internalFormat,Vt,dt,W.colorSpace),Ot=i.get(C),ht=i.get(W);if(ht.__renderTarget=C,!Ot.__hasExternalTextures){let bt=Math.max(1,C.width>>K),Qt=Math.max(1,C.height>>K);ot===n.TEXTURE_3D||ot===n.TEXTURE_2D_ARRAY?e.texImage3D(ot,K,Ft,bt,Qt,C.depth,0,Vt,dt,null):e.texImage2D(ot,K,Ft,bt,Qt,0,Vt,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,z),Tt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,tt,ot,ht.__webglTexture,0,Ae(C)):(ot===n.TEXTURE_2D||ot>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,tt,ot,ht.__webglTexture,K),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ut(z,C,W){if(n.bindRenderbuffer(n.RENDERBUFFER,z),C.depthBuffer){let tt=C.depthTexture,ot=tt&&tt.isDepthTexture?tt.type:null,K=y(C.stencilBuffer,ot),Vt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=Ae(C);Tt(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt,K,C.width,C.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,K,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,K,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Vt,n.RENDERBUFFER,z)}else{let tt=C.textures;for(let ot=0;ot<tt.length;ot++){let K=tt[ot],Vt=r.convert(K.format,K.colorSpace),dt=r.convert(K.type),Ft=_(K.internalFormat,Vt,dt,K.colorSpace),Ot=Ae(C);W&&Tt(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot,Ft,C.width,C.height):Tt(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ot,Ft,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Ft,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Rt(z,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,z),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=i.get(C.depthTexture);tt.__renderTarget=C,(!tt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),k(C.depthTexture,0);let ot=tt.__webglTexture,K=Ae(C);if(C.depthTexture.format===Go)Tt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ot,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ot,0);else if(C.depthTexture.format===sa)Tt(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ot,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function pe(z){let C=i.get(z),W=z.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==z.depthTexture){let tt=z.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),tt){let ot=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,tt.removeEventListener("dispose",ot)};tt.addEventListener("dispose",ot),C.__depthDisposeCallback=ot}C.__boundDepthTexture=tt}if(z.depthTexture&&!C.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let tt=z.texture.mipmaps;tt&&tt.length>0?Rt(C.__webglFramebuffer[0],z):Rt(C.__webglFramebuffer,z)}else if(W){C.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[tt]),C.__webglDepthbuffer[tt]===void 0)C.__webglDepthbuffer[tt]=n.createRenderbuffer(),Ut(C.__webglDepthbuffer[tt],z,!1);else{let ot=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=C.__webglDepthbuffer[tt];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,K)}}else{let tt=z.texture.mipmaps;if(tt&&tt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),Ut(C.__webglDepthbuffer,z,!1);else{let ot=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,K)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function an(z,C,W){let tt=i.get(z);C!==void 0&&yt(tt.__webglFramebuffer,z,z.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&pe(z)}function D(z){let C=z.texture,W=i.get(z),tt=i.get(C);z.addEventListener("dispose",b);let ot=z.textures,K=z.isWebGLCubeRenderTarget===!0,Vt=ot.length>1;if(Vt||(tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture()),tt.__version=C.version,o.memory.textures++),K){W.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(C.mipmaps&&C.mipmaps.length>0){W.__webglFramebuffer[dt]=[];for(let Ft=0;Ft<C.mipmaps.length;Ft++)W.__webglFramebuffer[dt][Ft]=n.createFramebuffer()}else W.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){W.__webglFramebuffer=[];for(let dt=0;dt<C.mipmaps.length;dt++)W.__webglFramebuffer[dt]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Vt)for(let dt=0,Ft=ot.length;dt<Ft;dt++){let Ot=i.get(ot[dt]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=n.createTexture(),o.memory.textures++)}if(z.samples>0&&Tt(z)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let dt=0;dt<ot.length;dt++){let Ft=ot[dt];W.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[dt]);let Ot=r.convert(Ft.format,Ft.colorSpace),ht=r.convert(Ft.type),bt=_(Ft.internalFormat,Ot,ht,Ft.colorSpace,z.isXRRenderTarget===!0),Qt=Ae(z);n.renderbufferStorageMultisample(n.RENDERBUFFER,Qt,bt,z.width,z.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,W.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),z.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Ut(W.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture),rt(n.TEXTURE_CUBE_MAP,C);for(let dt=0;dt<6;dt++)if(C.mipmaps&&C.mipmaps.length>0)for(let Ft=0;Ft<C.mipmaps.length;Ft++)yt(W.__webglFramebuffer[dt][Ft],z,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ft);else yt(W.__webglFramebuffer[dt],z,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);x(C)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Vt){for(let dt=0,Ft=ot.length;dt<Ft;dt++){let Ot=ot[dt],ht=i.get(Ot),bt=n.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(bt=z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(bt,ht.__webglTexture),rt(bt,Ot),yt(W.__webglFramebuffer,z,Ot,n.COLOR_ATTACHMENT0+dt,bt,0),x(Ot)&&d(bt)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(dt=z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,tt.__webglTexture),rt(dt,C),C.mipmaps&&C.mipmaps.length>0)for(let Ft=0;Ft<C.mipmaps.length;Ft++)yt(W.__webglFramebuffer[Ft],z,C,n.COLOR_ATTACHMENT0,dt,Ft);else yt(W.__webglFramebuffer,z,C,n.COLOR_ATTACHMENT0,dt,0);x(C)&&d(dt),e.unbindTexture()}z.depthBuffer&&pe(z)}function Ue(z){let C=z.textures;for(let W=0,tt=C.length;W<tt;W++){let ot=C[W];if(x(ot)){let K=v(z),Vt=i.get(ot).__webglTexture;e.bindTexture(K,Vt),d(K),e.unbindTexture()}}}let ne=[],Kt=[];function At(z){if(z.samples>0){if(Tt(z)===!1){let C=z.textures,W=z.width,tt=z.height,ot=n.COLOR_BUFFER_BIT,K=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Vt=i.get(z),dt=C.length>1;if(dt)for(let Ot=0;Ot<C.length;Ot++)e.bindFramebuffer(n.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer);let Ft=z.texture.mipmaps;Ft&&Ft.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let Ot=0;Ot<C.length;Ot++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(ot|=n.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(ot|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Vt.__webglColorRenderbuffer[Ot]);let ht=i.get(C[Ot]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ht,0)}n.blitFramebuffer(0,0,W,tt,0,0,W,tt,ot,n.NEAREST),c===!0&&(ne.length=0,Kt.length=0,ne.push(n.COLOR_ATTACHMENT0+Ot),z.depthBuffer&&z.resolveDepthBuffer===!1&&(ne.push(K),Kt.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Kt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ne))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let Ot=0;Ot<C.length;Ot++){e.bindFramebuffer(n.FRAMEBUFFER,Vt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.RENDERBUFFER,Vt.__webglColorRenderbuffer[Ot]);let ht=i.get(C[Ot]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Vt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ot,n.TEXTURE_2D,ht,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Vt.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&c){let C=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function Ae(z){return Math.min(s.maxSamples,z.samples)}function Tt(z){let C=i.get(z);return z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function se(z){let C=o.render.frame;u.get(z)!==C&&(u.set(z,C),z.update())}function Je(z,C){let W=z.colorSpace,tt=z.format,ot=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||W!==Pr&&W!==Rs&&(ve.getTransfer(W)===Ee?(tt!==Yn||ot!==Oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),C}function sn(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(l.width=z.naturalWidth||z.width,l.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(l.width=z.displayWidth,l.height=z.displayHeight):(l.width=z.width,l.height=z.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=L,this.setTexture2D=k,this.setTexture2DArray=G,this.setTexture3D=j,this.setTextureCube=q,this.rebindTextures=an,this.setupRenderTarget=D,this.updateRenderTargetMipmap=Ue,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Tt}function vw(n,t){function e(i,s=Rs){let r,o=ve.getTransfer(s);if(i===Oi)return n.UNSIGNED_BYTE;if(i===Wh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Xh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Pd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Id)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Cd)return n.BYTE;if(i===Rd)return n.SHORT;if(i===na)return n.UNSIGNED_SHORT;if(i===Gh)return n.INT;if(i===ji)return n.UNSIGNED_INT;if(i===vi)return n.FLOAT;if(i===er)return n.HALF_FLOAT;if(i===Ld)return n.ALPHA;if(i===zd)return n.RGB;if(i===Yn)return n.RGBA;if(i===Go)return n.DEPTH_COMPONENT;if(i===sa)return n.DEPTH_STENCIL;if(i===qh)return n.RED;if(i===Yh)return n.RED_INTEGER;if(i===Dd)return n.RG;if(i===$h)return n.RG_INTEGER;if(i===Zh)return n.RGBA_INTEGER;if(i===Hc||i===Gc||i===Wc||i===Xc)if(o===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Hc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Gc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Hc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Gc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jh||i===Kh||i===jh||i===Qh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Jh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Kh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Qh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===tu||i===eu||i===nu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===tu||i===eu)return o===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===nu)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===iu||i===su||i===ru||i===ou||i===au||i===cu||i===lu||i===hu||i===uu||i===fu||i===du||i===pu||i===mu||i===gu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===iu)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===su)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ru)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ou)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===au)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===cu)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lu)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hu)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===uu)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fu)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===du)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===pu)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===mu)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===gu)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xu||i===yu||i===vu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===xu)return o===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===vu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_u||i===Mu||i===bu||i===wu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===_u)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Mu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ia?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var _w=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mw=`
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

}`,np=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new bc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new mn({vertexShader:_w,fragmentShader:Mw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new Es(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ip=class extends bs{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,p=null,h=null,m=null,g=typeof XRWebGLBinding<"u",x=new np,d={},v=e.getContextAttributes(),_=null,y=null,w=[],M=[],b=new Bt,E=null,S=new Sn;S.viewport=new xe;let T=new Sn;T.viewport=new xe;let R=[S,T],L=new Ph,N=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let Q=w[J];return Q===void 0&&(Q=new Yo,w[J]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(J){let Q=w[J];return Q===void 0&&(Q=new Yo,w[J]=Q),Q.getGripSpace()},this.getHand=function(J){let Q=w[J];return Q===void 0&&(Q=new Yo,w[J]=Q),Q.getHandSpace()};function k(J){let Q=M.indexOf(J.inputSource);if(Q===-1)return;let yt=w[Q];yt!==void 0&&(yt.update(J.inputSource,J.frame,l||o),yt.dispatchEvent({type:J.type,data:J.inputSource}))}function G(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",j);for(let J=0;J<w.length;J++){let Q=M[J];Q!==null&&(M[J]=null,w[J].disconnect(Q))}N=null,B=null,x.reset();for(let J in d)delete d[J];t.setRenderTarget(_),h=null,p=null,f=null,s=null,y=null,Nt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return p!==null?p:h},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",G),s.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(b),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Ut=null,Rt=null;v.depth&&(Rt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=v.stencil?sa:Go,Ut=v.stencil?ia:ji);let pe={colorFormat:e.RGBA8,depthFormat:Rt,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(pe),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new ti(p.textureWidth,p.textureHeight,{format:Yn,type:Oi,depthTexture:new Dr(p.textureWidth,p.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let yt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new ti(h.framebufferWidth,h.framebufferHeight,{format:Yn,type:Oi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Nt.setContext(s),Nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function j(J){for(let Q=0;Q<J.removed.length;Q++){let yt=J.removed[Q],Ut=M.indexOf(yt);Ut>=0&&(M[Ut]=null,w[Ut].disconnect(yt))}for(let Q=0;Q<J.added.length;Q++){let yt=J.added[Q],Ut=M.indexOf(yt);if(Ut===-1){for(let pe=0;pe<w.length;pe++)if(pe>=M.length){M.push(yt),Ut=pe;break}else if(M[pe]===null){M[pe]=yt,Ut=pe;break}if(Ut===-1)break}let Rt=w[Ut];Rt&&Rt.connect(yt)}}let q=new F,st=new F;function ft(J,Q,yt){q.setFromMatrixPosition(Q.matrixWorld),st.setFromMatrixPosition(yt.matrixWorld);let Ut=q.distanceTo(st),Rt=Q.projectionMatrix.elements,pe=yt.projectionMatrix.elements,an=Rt[14]/(Rt[10]-1),D=Rt[14]/(Rt[10]+1),Ue=(Rt[9]+1)/Rt[5],ne=(Rt[9]-1)/Rt[5],Kt=(Rt[8]-1)/Rt[0],At=(pe[8]+1)/pe[0],Ae=an*Kt,Tt=an*At,se=Ut/(-Kt+At),Je=se*-Kt;if(Q.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Je),J.translateZ(se),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Rt[10]===-1)J.projectionMatrix.copy(Q.projectionMatrix),J.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let sn=an+se,z=D+se,C=Ae-Je,W=Tt+(Ut-Je),tt=Ue*D/z*sn,ot=ne*D/z*sn;J.projectionMatrix.makePerspective(C,W,tt,ot,sn,z),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function Y(J,Q){Q===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(Q.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let Q=J.near,yt=J.far;x.texture!==null&&(x.depthNear>0&&(Q=x.depthNear),x.depthFar>0&&(yt=x.depthFar)),L.near=T.near=S.near=Q,L.far=T.far=S.far=yt,(N!==L.near||B!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,B=L.far),L.layers.mask=J.layers.mask|6,S.layers.mask=L.layers.mask&3,T.layers.mask=L.layers.mask&5;let Ut=J.parent,Rt=L.cameras;Y(L,Ut);for(let pe=0;pe<Rt.length;pe++)Y(Rt[pe],Ut);Rt.length===2?ft(L,S,T):L.projectionMatrix.copy(S.projectionMatrix),rt(J,L,Ut)};function rt(J,Q,yt){yt===null?J.matrix.copy(Q.matrixWorld):(J.matrix.copy(yt.matrixWorld),J.matrix.invert(),J.matrix.multiply(Q.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(Q.projectionMatrix),J.projectionMatrixInverse.copy(Q.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=fc*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(p===null&&h===null))return c},this.setFoveation=function(J){c=J,p!==null&&(p.fixedFoveation=J),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(L)},this.getCameraTexture=function(J){return d[J]};let at=null;function zt(J,Q){if(u=Q.getViewerPose(l||o),m=Q,u!==null){let yt=u.views;h!==null&&(t.setRenderTargetFramebuffer(y,h.framebuffer),t.setRenderTarget(y));let Ut=!1;yt.length!==L.cameras.length&&(L.cameras.length=0,Ut=!0);for(let D=0;D<yt.length;D++){let Ue=yt[D],ne=null;if(h!==null)ne=h.getViewport(Ue);else{let At=f.getViewSubImage(p,Ue);ne=At.viewport,D===0&&(t.setRenderTargetTextures(y,At.colorTexture,At.depthStencilTexture),t.setRenderTarget(y))}let Kt=R[D];Kt===void 0&&(Kt=new Sn,Kt.layers.enable(D),Kt.viewport=new xe,R[D]=Kt),Kt.matrix.fromArray(Ue.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(Ue.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(ne.x,ne.y,ne.width,ne.height),D===0&&(L.matrix.copy(Kt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ut===!0&&L.cameras.push(Kt)}let Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){f=i.getBinding();let D=f.getDepthInformation(yt[0]);D&&D.isValid&&D.texture&&x.init(D,s.renderState)}if(Rt&&Rt.includes("camera-access")&&g){t.state.unbindTexture(),f=i.getBinding();for(let D=0;D<yt.length;D++){let Ue=yt[D].camera;if(Ue){let ne=d[Ue];ne||(ne=new bc,d[Ue]=ne);let Kt=f.getCameraImage(Ue);ne.sourceTexture=Kt}}}}for(let yt=0;yt<w.length;yt++){let Ut=M[yt],Rt=w[yt];Ut!==null&&Rt!==void 0&&Rt.update(Ut,Q,l||o)}at&&at(J,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),m=null}let Nt=new Rg;Nt.setAnimationLoop(zt),this.setAnimationLoop=function(J){at=J},this.dispose=function(){}}},Gr=new qn,bw=new qt;function ww(n,t){function e(x,d){x.matrixAutoUpdate===!0&&x.updateMatrix(),d.value.copy(x.matrix)}function i(x,d){d.color.getRGB(x.fogColor.value,Bd(n)),d.isFog?(x.fogNear.value=d.near,x.fogFar.value=d.far):d.isFogExp2&&(x.fogDensity.value=d.density)}function s(x,d,v,_,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(x,d):d.isMeshToonMaterial?(r(x,d),f(x,d)):d.isMeshPhongMaterial?(r(x,d),u(x,d)):d.isMeshStandardMaterial?(r(x,d),p(x,d),d.isMeshPhysicalMaterial&&h(x,d,y)):d.isMeshMatcapMaterial?(r(x,d),m(x,d)):d.isMeshDepthMaterial?r(x,d):d.isMeshDistanceMaterial?(r(x,d),g(x,d)):d.isMeshNormalMaterial?r(x,d):d.isLineBasicMaterial?(o(x,d),d.isLineDashedMaterial&&a(x,d)):d.isPointsMaterial?c(x,d,v,_):d.isSpriteMaterial?l(x,d):d.isShadowMaterial?(x.color.value.copy(d.color),x.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(x,d){x.opacity.value=d.opacity,d.color&&x.diffuse.value.copy(d.color),d.emissive&&x.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(x.map.value=d.map,e(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,e(d.alphaMap,x.alphaMapTransform)),d.bumpMap&&(x.bumpMap.value=d.bumpMap,e(d.bumpMap,x.bumpMapTransform),x.bumpScale.value=d.bumpScale,d.side===Ln&&(x.bumpScale.value*=-1)),d.normalMap&&(x.normalMap.value=d.normalMap,e(d.normalMap,x.normalMapTransform),x.normalScale.value.copy(d.normalScale),d.side===Ln&&x.normalScale.value.negate()),d.displacementMap&&(x.displacementMap.value=d.displacementMap,e(d.displacementMap,x.displacementMapTransform),x.displacementScale.value=d.displacementScale,x.displacementBias.value=d.displacementBias),d.emissiveMap&&(x.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,x.emissiveMapTransform)),d.specularMap&&(x.specularMap.value=d.specularMap,e(d.specularMap,x.specularMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest);let v=t.get(d),_=v.envMap,y=v.envMapRotation;_&&(x.envMap.value=_,Gr.copy(y),Gr.x*=-1,Gr.y*=-1,Gr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Gr.y*=-1,Gr.z*=-1),x.envMapRotation.value.setFromMatrix4(bw.makeRotationFromEuler(Gr)),x.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=d.reflectivity,x.ior.value=d.ior,x.refractionRatio.value=d.refractionRatio),d.lightMap&&(x.lightMap.value=d.lightMap,x.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,x.lightMapTransform)),d.aoMap&&(x.aoMap.value=d.aoMap,x.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,x.aoMapTransform))}function o(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,d.map&&(x.map.value=d.map,e(d.map,x.mapTransform))}function a(x,d){x.dashSize.value=d.dashSize,x.totalSize.value=d.dashSize+d.gapSize,x.scale.value=d.scale}function c(x,d,v,_){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.size.value=d.size*v,x.scale.value=_*.5,d.map&&(x.map.value=d.map,e(d.map,x.uvTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,e(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function l(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.rotation.value=d.rotation,d.map&&(x.map.value=d.map,e(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,e(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function u(x,d){x.specular.value.copy(d.specular),x.shininess.value=Math.max(d.shininess,1e-4)}function f(x,d){d.gradientMap&&(x.gradientMap.value=d.gradientMap)}function p(x,d){x.metalness.value=d.metalness,d.metalnessMap&&(x.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,x.metalnessMapTransform)),x.roughness.value=d.roughness,d.roughnessMap&&(x.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,x.roughnessMapTransform)),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)}function h(x,d,v){x.ior.value=d.ior,d.sheen>0&&(x.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),x.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(x.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,x.sheenColorMapTransform)),d.sheenRoughnessMap&&(x.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,x.sheenRoughnessMapTransform))),d.clearcoat>0&&(x.clearcoat.value=d.clearcoat,x.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(x.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,x.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(x.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ln&&x.clearcoatNormalScale.value.negate())),d.dispersion>0&&(x.dispersion.value=d.dispersion),d.iridescence>0&&(x.iridescence.value=d.iridescence,x.iridescenceIOR.value=d.iridescenceIOR,x.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(x.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,x.iridescenceMapTransform)),d.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),d.transmission>0&&(x.transmission.value=d.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(x.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,x.transmissionMapTransform)),x.thickness.value=d.thickness,d.thicknessMap&&(x.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=d.attenuationDistance,x.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(x.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(x.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=d.specularIntensity,x.specularColor.value.copy(d.specularColor),d.specularColorMap&&(x.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,x.specularColorMapTransform)),d.specularIntensityMap&&(x.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,d){d.matcap&&(x.matcap.value=d.matcap)}function g(x,d){let v=t.get(d).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Sw(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,_){let y=_.program;i.uniformBlockBinding(v,y)}function l(v,_){let y=s[v.id];y===void 0&&(m(v),y=u(v),s[v.id]=y,v.addEventListener("dispose",x));let w=_.program;i.updateUBOMapping(v,w);let M=t.render.frame;r[v.id]!==M&&(p(v),r[v.id]=M)}function u(v){let _=f();v.__bindingPointIndex=_;let y=n.createBuffer(),w=v.__size,M=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,w,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,y),y}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(v){let _=s[v.id],y=v.uniforms,w=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let M=0,b=y.length;M<b;M++){let E=Array.isArray(y[M])?y[M]:[y[M]];for(let S=0,T=E.length;S<T;S++){let R=E[S];if(h(R,M,S,w)===!0){let L=R.__offset,N=Array.isArray(R.value)?R.value:[R.value],B=0;for(let k=0;k<N.length;k++){let G=N[k],j=g(G);typeof G=="number"||typeof G=="boolean"?(R.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,L+B,R.__data)):G.isMatrix3?(R.__data[0]=G.elements[0],R.__data[1]=G.elements[1],R.__data[2]=G.elements[2],R.__data[3]=0,R.__data[4]=G.elements[3],R.__data[5]=G.elements[4],R.__data[6]=G.elements[5],R.__data[7]=0,R.__data[8]=G.elements[6],R.__data[9]=G.elements[7],R.__data[10]=G.elements[8],R.__data[11]=0):(G.toArray(R.__data,B),B+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,_,y,w){let M=v.value,b=_+"_"+y;if(w[b]===void 0)return typeof M=="number"||typeof M=="boolean"?w[b]=M:w[b]=M.clone(),!0;{let E=w[b];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return w[b]=M,!0}else if(E.equals(M)===!1)return E.copy(M),!0}return!1}function m(v){let _=v.uniforms,y=0,w=16;for(let b=0,E=_.length;b<E;b++){let S=Array.isArray(_[b])?_[b]:[_[b]];for(let T=0,R=S.length;T<R;T++){let L=S[T],N=Array.isArray(L.value)?L.value:[L.value];for(let B=0,k=N.length;B<k;B++){let G=N[B],j=g(G),q=y%w,st=q%j.boundary,ft=q+st;y+=st,ft!==0&&w-ft<j.storage&&(y+=w-ft),L.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=j.storage}}}let M=y%w;return M>0&&(y+=w-M),v.__size=y,v.__cache={},this}function g(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function x(v){let _=v.target;_.removeEventListener("dispose",x);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function d(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Cu=class{constructor(t={}){let{canvas:e=K0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;let m=new Uint32Array(4),g=new Int32Array(4),x=null,d=null,v=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,w=!1;this._outputColorSpace=Be;let M=0,b=0,E=null,S=-1,T=null,R=new xe,L=new xe,N=null,B=new Ht(0),k=0,G=e.width,j=e.height,q=1,st=null,ft=null,Y=new xe(0,0,G,j),rt=new xe(0,0,G,j),at=!1,zt=new Zo,Nt=!1,J=!1,Q=new qt,yt=new F,Ut=new xe,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function an(){return E===null?q:1}let D=i;function Ue(P,V){return e.getContext(P,V)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",ct,!1),D===null){let V="webgl2";if(D=Ue(V,P),D===null)throw Ue(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let ne,Kt,At,Ae,Tt,se,Je,sn,z,C,W,tt,ot,K,Vt,dt,Ft,Ot,ht,bt,Qt,kt,vt,le;function O(){ne=new HM(D),ne.init(),kt=new vw(D,ne),Kt=new UM(D,ne,t,kt),At=new xw(D,ne),Kt.reversedDepthBuffer&&p&&At.buffers.depth.setReversed(!0),Ae=new XM(D),Tt=new sw,se=new yw(D,ne,At,Tt,Kt,kt,Ae),Je=new NM(y),sn=new VM(y),z=new Ky(D),vt=new zM(D,z),C=new GM(D,z,Ae,vt),W=new YM(D,C,z,Ae),ht=new qM(D,Kt,se),dt=new FM(Tt),tt=new iw(y,Je,sn,ne,Kt,vt,dt),ot=new ww(y,Tt),K=new ow,Vt=new fw(ne),Ot=new LM(y,Je,sn,At,W,h,c),Ft=new mw(y,W,Kt),le=new Sw(D,Ae,Kt,At),bt=new DM(D,ne,Ae),Qt=new WM(D,ne,Ae),Ae.programs=tt.programs,y.capabilities=Kt,y.extensions=ne,y.properties=Tt,y.renderLists=K,y.shadowMap=Ft,y.state=At,y.info=Ae}O();let ut=new ip(y,D);this.xr=ut,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let P=ne.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ne.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(P){P!==void 0&&(q=P,this.setSize(G,j,!1))},this.getSize=function(P){return P.set(G,j)},this.setSize=function(P,V,$=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=P,j=V,e.width=Math.floor(P*q),e.height=Math.floor(V*q),$===!0&&(e.style.width=P+"px",e.style.height=V+"px"),this.setViewport(0,0,P,V)},this.getDrawingBufferSize=function(P){return P.set(G*q,j*q).floor()},this.setDrawingBufferSize=function(P,V,$){G=P,j=V,q=$,e.width=Math.floor(P*$),e.height=Math.floor(V*$),this.setViewport(0,0,P,V)},this.getCurrentViewport=function(P){return P.copy(R)},this.getViewport=function(P){return P.copy(Y)},this.setViewport=function(P,V,$,Z){P.isVector4?Y.set(P.x,P.y,P.z,P.w):Y.set(P,V,$,Z),At.viewport(R.copy(Y).multiplyScalar(q).round())},this.getScissor=function(P){return P.copy(rt)},this.setScissor=function(P,V,$,Z){P.isVector4?rt.set(P.x,P.y,P.z,P.w):rt.set(P,V,$,Z),At.scissor(L.copy(rt).multiplyScalar(q).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(P){At.setScissorTest(at=P)},this.setOpaqueSort=function(P){st=P},this.setTransparentSort=function(P){ft=P},this.getClearColor=function(P){return P.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(P=!0,V=!0,$=!0){let Z=0;if(P){let H=!1;if(E!==null){let lt=E.texture.format;H=lt===Zh||lt===$h||lt===Yh}if(H){let lt=E.texture.type,_t=lt===Oi||lt===ji||lt===na||lt===ia||lt===Wh||lt===Xh,It=Ot.getClearColor(),wt=Ot.getClearAlpha(),jt=It.r,ee=It.g,Gt=It.b;_t?(m[0]=jt,m[1]=ee,m[2]=Gt,m[3]=wt,D.clearBufferuiv(D.COLOR,0,m)):(g[0]=jt,g[1]=ee,g[2]=Gt,g[3]=wt,D.clearBufferiv(D.COLOR,0,g))}else Z|=D.COLOR_BUFFER_BIT}V&&(Z|=D.DEPTH_BUFFER_BIT),$&&(Z|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),Ot.dispose(),K.dispose(),Vt.dispose(),Tt.dispose(),Je.dispose(),sn.dispose(),W.dispose(),vt.dispose(),le.dispose(),tt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",qi),ut.removeEventListener("sessionend",wm),Mr.stop()};function mt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let P=Ae.autoReset,V=Ft.enabled,$=Ft.autoUpdate,Z=Ft.needsUpdate,H=Ft.type;O(),Ae.autoReset=P,Ft.enabled=V,Ft.autoUpdate=$,Ft.needsUpdate=Z,Ft.type=H}function ct(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function nt(P){let V=P.target;V.removeEventListener("dispose",nt),Dt(V)}function Dt(P){oe(P),Tt.remove(P)}function oe(P){let V=Tt.get(P).programs;V!==void 0&&(V.forEach(function($){tt.releaseProgram($)}),P.isShaderMaterial&&tt.releaseShaderCache(P))}this.renderBufferDirect=function(P,V,$,Z,H,lt){V===null&&(V=Rt);let _t=H.isMesh&&H.matrixWorld.determinant()<0,It=q1(P,V,$,Z,H);At.setMaterial(Z,_t);let wt=$.index,jt=1;if(Z.wireframe===!0){if(wt=C.getWireframeAttribute($),wt===void 0)return;jt=2}let ee=$.drawRange,Gt=$.attributes.position,ge=ee.start*jt,Re=(ee.start+ee.count)*jt;lt!==null&&(ge=Math.max(ge,lt.start*jt),Re=Math.min(Re,(lt.start+lt.count)*jt)),wt!==null?(ge=Math.max(ge,0),Re=Math.min(Re,wt.count)):Gt!=null&&(ge=Math.max(ge,0),Re=Math.min(Re,Gt.count));let Ke=Re-ge;if(Ke<0||Ke===1/0)return;vt.setup(H,Z,It,$,wt);let Oe,ze=bt;if(wt!==null&&(Oe=z.get(wt),ze=Qt,ze.setIndex(Oe)),H.isMesh)Z.wireframe===!0?(At.setLineWidth(Z.wireframeLinewidth*an()),ze.setMode(D.LINES)):ze.setMode(D.TRIANGLES);else if(H.isLine){let Yt=Z.linewidth;Yt===void 0&&(Yt=1),At.setLineWidth(Yt*an()),H.isLineSegments?ze.setMode(D.LINES):H.isLineLoop?ze.setMode(D.LINE_LOOP):ze.setMode(D.LINE_STRIP)}else H.isPoints?ze.setMode(D.POINTS):H.isSprite&&ze.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Xo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ze.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))ze.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Yt=H._multiDrawStarts,Xe=H._multiDrawCounts,Me=H._multiDrawCount,oi=wt?z.get(wt).bytesPerElement:1,Eo=Tt.get(Z).currentProgram.getUniforms();for(let ai=0;ai<Me;ai++)Eo.setValue(D,"_gl_DrawID",ai),ze.render(Yt[ai]/oi,Xe[ai])}else if(H.isInstancedMesh)ze.renderInstances(ge,Ke,H.count);else if($.isInstancedBufferGeometry){let Yt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Xe=Math.min($.instanceCount,Yt);ze.renderInstances(ge,Ke,Xe)}else ze.render(ge,Ke)};function Fe(P,V,$){P.transparent===!0&&P.side===Ve&&P.forceSinglePass===!1?(P.side=Ln,P.needsUpdate=!0,zl(P,V,$),P.side=Ui,P.needsUpdate=!0,zl(P,V,$),P.side=Ve):zl(P,V,$)}this.compile=function(P,V,$=null){$===null&&($=P),d=Vt.get($),d.init(V),_.push(d),$.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(d.pushLight(H),H.castShadow&&d.pushShadow(H))}),P!==$&&P.traverseVisible(function(H){H.isLight&&H.layers.test(V.layers)&&(d.pushLight(H),H.castShadow&&d.pushShadow(H))}),d.setupLights();let Z=new Set;return P.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let lt=H.material;if(lt)if(Array.isArray(lt))for(let _t=0;_t<lt.length;_t++){let It=lt[_t];Fe(It,$,H),Z.add(It)}else Fe(lt,$,H),Z.add(lt)}),d=_.pop(),Z},this.compileAsync=function(P,V,$=null){let Z=this.compile(P,V,$);return new Promise(H=>{function lt(){if(Z.forEach(function(_t){Tt.get(_t).currentProgram.isReady()&&Z.delete(_t)}),Z.size===0){H(P);return}setTimeout(lt,10)}ne.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let Se=null;function ps(P){Se&&Se(P)}function qi(){Mr.stop()}function wm(){Mr.start()}let Mr=new Rg;Mr.setAnimationLoop(ps),typeof self<"u"&&Mr.setContext(self),this.setAnimationLoop=function(P){Se=P,ut.setAnimationLoop(P),P===null?Mr.stop():Mr.start()},ut.addEventListener("sessionstart",qi),ut.addEventListener("sessionend",wm),this.render=function(P,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(V),V=ut.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,V,E),d=Vt.get(P,_.length),d.init(V),_.push(d),Q.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),zt.setFromProjectionMatrix(Q,Di,V.reversedDepth),J=this.localClippingEnabled,Nt=dt.init(this.clippingPlanes,J),x=K.get(P,v.length),x.init(),v.push(x),ut.enabled===!0&&ut.isPresenting===!0){let lt=y.xr.getDepthSensingMesh();lt!==null&&zf(lt,V,-1/0,y.sortObjects)}zf(P,V,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(st,ft),pe=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,pe&&Ot.addToRenderList(x,P),this.info.render.frame++,Nt===!0&&dt.beginShadows();let $=d.state.shadowsArray;Ft.render($,P,V),Nt===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=x.opaque,H=x.transmissive;if(d.setupLights(),V.isArrayCamera){let lt=V.cameras;if(H.length>0)for(let _t=0,It=lt.length;_t<It;_t++){let wt=lt[_t];Tm(Z,H,P,wt)}pe&&Ot.render(P);for(let _t=0,It=lt.length;_t<It;_t++){let wt=lt[_t];Sm(x,P,wt,wt.viewport)}}else H.length>0&&Tm(Z,H,P,V),pe&&Ot.render(P),Sm(x,P,V);E!==null&&b===0&&(se.updateMultisampleRenderTarget(E),se.updateRenderTargetMipmap(E)),P.isScene===!0&&P.onAfterRender(y,P,V),vt.resetDefaultState(),S=-1,T=null,_.pop(),_.length>0?(d=_[_.length-1],Nt===!0&&dt.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?x=v[v.length-1]:x=null};function zf(P,V,$,Z){if(P.visible===!1)return;if(P.layers.test(V.layers)){if(P.isGroup)$=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(V);else if(P.isLight)d.pushLight(P),P.castShadow&&d.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||zt.intersectsSprite(P)){Z&&Ut.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Q);let _t=W.update(P),It=P.material;It.visible&&x.push(P,_t,It,$,Ut.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||zt.intersectsObject(P))){let _t=W.update(P),It=P.material;if(Z&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ut.copy(P.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Ut.copy(_t.boundingSphere.center)),Ut.applyMatrix4(P.matrixWorld).applyMatrix4(Q)),Array.isArray(It)){let wt=_t.groups;for(let jt=0,ee=wt.length;jt<ee;jt++){let Gt=wt[jt],ge=It[Gt.materialIndex];ge&&ge.visible&&x.push(P,_t,ge,$,Ut.z,Gt)}}else It.visible&&x.push(P,_t,It,$,Ut.z,null)}}let lt=P.children;for(let _t=0,It=lt.length;_t<It;_t++)zf(lt[_t],V,$,Z)}function Sm(P,V,$,Z){let H=P.opaque,lt=P.transmissive,_t=P.transparent;d.setupLightsView($),Nt===!0&&dt.setGlobalState(y.clippingPlanes,$),Z&&At.viewport(R.copy(Z)),H.length>0&&Ll(H,V,$),lt.length>0&&Ll(lt,V,$),_t.length>0&&Ll(_t,V,$),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function Tm(P,V,$,Z){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Z.id]===void 0&&(d.state.transmissionRenderTarget[Z.id]=new ti(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?er:Oi,minFilter:yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ve.workingColorSpace}));let lt=d.state.transmissionRenderTarget[Z.id],_t=Z.viewport||R;lt.setSize(_t.z*y.transmissionResolutionScale,_t.w*y.transmissionResolutionScale);let It=y.getRenderTarget(),wt=y.getActiveCubeFace(),jt=y.getActiveMipmapLevel();y.setRenderTarget(lt),y.getClearColor(B),k=y.getClearAlpha(),k<1&&y.setClearColor(16777215,.5),y.clear(),pe&&Ot.render($);let ee=y.toneMapping;y.toneMapping=Cs;let Gt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),d.setupLightsView(Z),Nt===!0&&dt.setGlobalState(y.clippingPlanes,Z),Ll(P,$,Z),se.updateMultisampleRenderTarget(lt),se.updateRenderTargetMipmap(lt),ne.has("WEBGL_multisampled_render_to_texture")===!1){let ge=!1;for(let Re=0,Ke=V.length;Re<Ke;Re++){let Oe=V[Re],ze=Oe.object,Yt=Oe.geometry,Xe=Oe.material,Me=Oe.group;if(Xe.side===Ve&&ze.layers.test(Z.layers)){let oi=Xe.side;Xe.side=Ln,Xe.needsUpdate=!0,Am(ze,$,Z,Yt,Xe,Me),Xe.side=oi,Xe.needsUpdate=!0,ge=!0}}ge===!0&&(se.updateMultisampleRenderTarget(lt),se.updateRenderTargetMipmap(lt))}y.setRenderTarget(It,wt,jt),y.setClearColor(B,k),Gt!==void 0&&(Z.viewport=Gt),y.toneMapping=ee}function Ll(P,V,$){let Z=V.isScene===!0?V.overrideMaterial:null;for(let H=0,lt=P.length;H<lt;H++){let _t=P[H],It=_t.object,wt=_t.geometry,jt=_t.group,ee=_t.material;ee.allowOverride===!0&&Z!==null&&(ee=Z),It.layers.test($.layers)&&Am(It,V,$,wt,ee,jt)}}function Am(P,V,$,Z,H,lt){P.onBeforeRender(y,V,$,Z,H,lt),P.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),H.onBeforeRender(y,V,$,Z,P,lt),H.transparent===!0&&H.side===Ve&&H.forceSinglePass===!1?(H.side=Ln,H.needsUpdate=!0,y.renderBufferDirect($,V,Z,H,P,lt),H.side=Ui,H.needsUpdate=!0,y.renderBufferDirect($,V,Z,H,P,lt),H.side=Ve):y.renderBufferDirect($,V,Z,H,P,lt),P.onAfterRender(y,V,$,Z,H,lt)}function zl(P,V,$){V.isScene!==!0&&(V=Rt);let Z=Tt.get(P),H=d.state.lights,lt=d.state.shadowsArray,_t=H.state.version,It=tt.getParameters(P,H.state,lt,V,$),wt=tt.getProgramCacheKey(It),jt=Z.programs;Z.environment=P.isMeshStandardMaterial?V.environment:null,Z.fog=V.fog,Z.envMap=(P.isMeshStandardMaterial?sn:Je).get(P.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&P.envMap===null?V.environmentRotation:P.envMapRotation,jt===void 0&&(P.addEventListener("dispose",nt),jt=new Map,Z.programs=jt);let ee=jt.get(wt);if(ee!==void 0){if(Z.currentProgram===ee&&Z.lightsStateVersion===_t)return Cm(P,It),ee}else It.uniforms=tt.getUniforms(P),P.onBeforeCompile(It,y),ee=tt.acquireProgram(It,wt),jt.set(wt,ee),Z.uniforms=It.uniforms;let Gt=Z.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Gt.clippingPlanes=dt.uniform),Cm(P,It),Z.needsLights=$1(P),Z.lightsStateVersion=_t,Z.needsLights&&(Gt.ambientLightColor.value=H.state.ambient,Gt.lightProbe.value=H.state.probe,Gt.directionalLights.value=H.state.directional,Gt.directionalLightShadows.value=H.state.directionalShadow,Gt.spotLights.value=H.state.spot,Gt.spotLightShadows.value=H.state.spotShadow,Gt.rectAreaLights.value=H.state.rectArea,Gt.ltc_1.value=H.state.rectAreaLTC1,Gt.ltc_2.value=H.state.rectAreaLTC2,Gt.pointLights.value=H.state.point,Gt.pointLightShadows.value=H.state.pointShadow,Gt.hemisphereLights.value=H.state.hemi,Gt.directionalShadowMap.value=H.state.directionalShadowMap,Gt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Gt.spotShadowMap.value=H.state.spotShadowMap,Gt.spotLightMatrix.value=H.state.spotLightMatrix,Gt.spotLightMap.value=H.state.spotLightMap,Gt.pointShadowMap.value=H.state.pointShadowMap,Gt.pointShadowMatrix.value=H.state.pointShadowMatrix),Z.currentProgram=ee,Z.uniformsList=null,ee}function Em(P){if(P.uniformsList===null){let V=P.currentProgram.getUniforms();P.uniformsList=ca.seqWithValue(V.seq,P.uniforms)}return P.uniformsList}function Cm(P,V){let $=Tt.get(P);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function q1(P,V,$,Z,H){V.isScene!==!0&&(V=Rt),se.resetTextureUnits();let lt=V.fog,_t=Z.isMeshStandardMaterial?V.environment:null,It=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Pr,wt=(Z.isMeshStandardMaterial?sn:Je).get(Z.envMap||_t),jt=Z.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ee=!!$.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Gt=!!$.morphAttributes.position,ge=!!$.morphAttributes.normal,Re=!!$.morphAttributes.color,Ke=Cs;Z.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ke=y.toneMapping);let Oe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ze=Oe!==void 0?Oe.length:0,Yt=Tt.get(Z),Xe=d.state.lights;if(Nt===!0&&(J===!0||P!==T)){let Wn=P===T&&Z.id===S;dt.setState(Z,P,Wn)}let Me=!1;Z.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==Xe.state.version||Yt.outputColorSpace!==It||H.isBatchedMesh&&Yt.batching===!1||!H.isBatchedMesh&&Yt.batching===!0||H.isBatchedMesh&&Yt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Yt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Yt.instancing===!1||!H.isInstancedMesh&&Yt.instancing===!0||H.isSkinnedMesh&&Yt.skinning===!1||!H.isSkinnedMesh&&Yt.skinning===!0||H.isInstancedMesh&&Yt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Yt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Yt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Yt.instancingMorph===!1&&H.morphTexture!==null||Yt.envMap!==wt||Z.fog===!0&&Yt.fog!==lt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==dt.numPlanes||Yt.numIntersection!==dt.numIntersection)||Yt.vertexAlphas!==jt||Yt.vertexTangents!==ee||Yt.morphTargets!==Gt||Yt.morphNormals!==ge||Yt.morphColors!==Re||Yt.toneMapping!==Ke||Yt.morphTargetsCount!==ze)&&(Me=!0):(Me=!0,Yt.__version=Z.version);let oi=Yt.currentProgram;Me===!0&&(oi=zl(Z,V,H));let Eo=!1,ai=!1,ja=!1,qe=oi.getUniforms(),mi=Yt.uniforms;if(At.useProgram(oi.program)&&(Eo=!0,ai=!0,ja=!0),Z.id!==S&&(S=Z.id,ai=!0),Eo||T!==P){At.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),qe.setValue(D,"projectionMatrix",P.projectionMatrix),qe.setValue(D,"viewMatrix",P.matrixWorldInverse);let Kn=qe.map.cameraPosition;Kn!==void 0&&Kn.setValue(D,yt.setFromMatrixPosition(P.matrixWorld)),Kt.logarithmicDepthBuffer&&qe.setValue(D,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&qe.setValue(D,"isOrthographic",P.isOrthographicCamera===!0),T!==P&&(T=P,ai=!0,ja=!0)}if(H.isSkinnedMesh){qe.setOptional(D,H,"bindMatrix"),qe.setOptional(D,H,"bindMatrixInverse");let Wn=H.skeleton;Wn&&(Wn.boneTexture===null&&Wn.computeBoneTexture(),qe.setValue(D,"boneTexture",Wn.boneTexture,se))}H.isBatchedMesh&&(qe.setOptional(D,H,"batchingTexture"),qe.setValue(D,"batchingTexture",H._matricesTexture,se),qe.setOptional(D,H,"batchingIdTexture"),qe.setValue(D,"batchingIdTexture",H._indirectTexture,se),qe.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&qe.setValue(D,"batchingColorTexture",H._colorsTexture,se));let gi=$.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&ht.update(H,$,oi),(ai||Yt.receiveShadow!==H.receiveShadow)&&(Yt.receiveShadow=H.receiveShadow,qe.setValue(D,"receiveShadow",H.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(mi.envMap.value=wt,mi.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&V.environment!==null&&(mi.envMapIntensity.value=V.environmentIntensity),ai&&(qe.setValue(D,"toneMappingExposure",y.toneMappingExposure),Yt.needsLights&&Y1(mi,ja),lt&&Z.fog===!0&&ot.refreshFogUniforms(mi,lt),ot.refreshMaterialUniforms(mi,Z,q,j,d.state.transmissionRenderTarget[P.id]),ca.upload(D,Em(Yt),mi,se)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(ca.upload(D,Em(Yt),mi,se),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&qe.setValue(D,"center",H.center),qe.setValue(D,"modelViewMatrix",H.modelViewMatrix),qe.setValue(D,"normalMatrix",H.normalMatrix),qe.setValue(D,"modelMatrix",H.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let Wn=Z.uniformsGroups;for(let Kn=0,Df=Wn.length;Kn<Df;Kn++){let br=Wn[Kn];le.update(br,oi),le.bind(br,oi)}}return oi}function Y1(P,V){P.ambientLightColor.needsUpdate=V,P.lightProbe.needsUpdate=V,P.directionalLights.needsUpdate=V,P.directionalLightShadows.needsUpdate=V,P.pointLights.needsUpdate=V,P.pointLightShadows.needsUpdate=V,P.spotLights.needsUpdate=V,P.spotLightShadows.needsUpdate=V,P.rectAreaLights.needsUpdate=V,P.hemisphereLights.needsUpdate=V}function $1(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(P,V,$){let Z=Tt.get(P);Z.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Tt.get(P.texture).__webglTexture=V,Tt.get(P.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:$,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,V){let $=Tt.get(P);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0};let Z1=D.createFramebuffer();this.setRenderTarget=function(P,V=0,$=0){E=P,M=V,b=$;let Z=!0,H=null,lt=!1,_t=!1;if(P){let wt=Tt.get(P);if(wt.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(D.FRAMEBUFFER,null),Z=!1;else if(wt.__webglFramebuffer===void 0)se.setupRenderTarget(P);else if(wt.__hasExternalTextures)se.rebindTextures(P,Tt.get(P.texture).__webglTexture,Tt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Gt=P.depthTexture;if(wt.__boundDepthTexture!==Gt){if(Gt!==null&&Tt.has(Gt)&&(P.width!==Gt.image.width||P.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(P)}}let jt=P.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(_t=!0);let ee=Tt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ee[V])?H=ee[V][$]:H=ee[V],lt=!0):P.samples>0&&se.useMultisampledRTT(P)===!1?H=Tt.get(P).__webglMultisampledFramebuffer:Array.isArray(ee)?H=ee[$]:H=ee,R.copy(P.viewport),L.copy(P.scissor),N=P.scissorTest}else R.copy(Y).multiplyScalar(q).floor(),L.copy(rt).multiplyScalar(q).floor(),N=at;if($!==0&&(H=Z1),At.bindFramebuffer(D.FRAMEBUFFER,H)&&Z&&At.drawBuffers(P,H),At.viewport(R),At.scissor(L),At.setScissorTest(N),lt){let wt=Tt.get(P.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+V,wt.__webglTexture,$)}else if(_t){let wt=V;for(let jt=0;jt<P.textures.length;jt++){let ee=Tt.get(P.textures[jt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+jt,ee.__webglTexture,$,wt)}}else if(P!==null&&$!==0){let wt=Tt.get(P.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,wt.__webglTexture,$)}S=-1},this.readRenderTargetPixels=function(P,V,$,Z,H,lt,_t,It=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Tt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&_t!==void 0&&(wt=wt[_t]),wt){At.bindFramebuffer(D.FRAMEBUFFER,wt);try{let jt=P.textures[It],ee=jt.format,Gt=jt.type;if(!Kt.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Kt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=P.width-Z&&$>=0&&$<=P.height-H&&(P.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+It),D.readPixels(V,$,Z,H,kt.convert(ee),kt.convert(Gt),lt))}finally{let jt=E!==null?Tt.get(E).__webglFramebuffer:null;At.bindFramebuffer(D.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(P,V,$,Z,H,lt,_t,It=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Tt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&_t!==void 0&&(wt=wt[_t]),wt)if(V>=0&&V<=P.width-Z&&$>=0&&$<=P.height-H){At.bindFramebuffer(D.FRAMEBUFFER,wt);let jt=P.textures[It],ee=jt.format,Gt=jt.type;if(!Kt.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Kt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ge=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ge),D.bufferData(D.PIXEL_PACK_BUFFER,lt.byteLength,D.STREAM_READ),P.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+It),D.readPixels(V,$,Z,H,kt.convert(ee),kt.convert(Gt),0);let Re=E!==null?Tt.get(E).__webglFramebuffer:null;At.bindFramebuffer(D.FRAMEBUFFER,Re);let Ke=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await j0(D,Ke,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ge),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,lt),D.deleteBuffer(ge),D.deleteSync(Ke),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,V=null,$=0){let Z=Math.pow(2,-$),H=Math.floor(P.image.width*Z),lt=Math.floor(P.image.height*Z),_t=V!==null?V.x:0,It=V!==null?V.y:0;se.setTexture2D(P,0),D.copyTexSubImage2D(D.TEXTURE_2D,$,0,0,_t,It,H,lt),At.unbindTexture()};let J1=D.createFramebuffer(),K1=D.createFramebuffer();this.copyTextureToTexture=function(P,V,$=null,Z=null,H=0,lt=null){lt===null&&(H!==0?(Xo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),lt=H,H=0):lt=0);let _t,It,wt,jt,ee,Gt,ge,Re,Ke,Oe=P.isCompressedTexture?P.mipmaps[lt]:P.image;if($!==null)_t=$.max.x-$.min.x,It=$.max.y-$.min.y,wt=$.isBox3?$.max.z-$.min.z:1,jt=$.min.x,ee=$.min.y,Gt=$.isBox3?$.min.z:0;else{let gi=Math.pow(2,-H);_t=Math.floor(Oe.width*gi),It=Math.floor(Oe.height*gi),P.isDataArrayTexture?wt=Oe.depth:P.isData3DTexture?wt=Math.floor(Oe.depth*gi):wt=1,jt=0,ee=0,Gt=0}Z!==null?(ge=Z.x,Re=Z.y,Ke=Z.z):(ge=0,Re=0,Ke=0);let ze=kt.convert(V.format),Yt=kt.convert(V.type),Xe;V.isData3DTexture?(se.setTexture3D(V,0),Xe=D.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(se.setTexture2DArray(V,0),Xe=D.TEXTURE_2D_ARRAY):(se.setTexture2D(V,0),Xe=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,V.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,V.unpackAlignment);let Me=D.getParameter(D.UNPACK_ROW_LENGTH),oi=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Eo=D.getParameter(D.UNPACK_SKIP_PIXELS),ai=D.getParameter(D.UNPACK_SKIP_ROWS),ja=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Oe.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Oe.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,jt),D.pixelStorei(D.UNPACK_SKIP_ROWS,ee),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Gt);let qe=P.isDataArrayTexture||P.isData3DTexture,mi=V.isDataArrayTexture||V.isData3DTexture;if(P.isDepthTexture){let gi=Tt.get(P),Wn=Tt.get(V),Kn=Tt.get(gi.__renderTarget),Df=Tt.get(Wn.__renderTarget);At.bindFramebuffer(D.READ_FRAMEBUFFER,Kn.__webglFramebuffer),At.bindFramebuffer(D.DRAW_FRAMEBUFFER,Df.__webglFramebuffer);for(let br=0;br<wt;br++)qe&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Tt.get(P).__webglTexture,H,Gt+br),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Tt.get(V).__webglTexture,lt,Ke+br)),D.blitFramebuffer(jt,ee,_t,It,ge,Re,_t,It,D.DEPTH_BUFFER_BIT,D.NEAREST);At.bindFramebuffer(D.READ_FRAMEBUFFER,null),At.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(H!==0||P.isRenderTargetTexture||Tt.has(P)){let gi=Tt.get(P),Wn=Tt.get(V);At.bindFramebuffer(D.READ_FRAMEBUFFER,J1),At.bindFramebuffer(D.DRAW_FRAMEBUFFER,K1);for(let Kn=0;Kn<wt;Kn++)qe?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,gi.__webglTexture,H,Gt+Kn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,gi.__webglTexture,H),mi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Wn.__webglTexture,lt,Ke+Kn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Wn.__webglTexture,lt),H!==0?D.blitFramebuffer(jt,ee,_t,It,ge,Re,_t,It,D.COLOR_BUFFER_BIT,D.NEAREST):mi?D.copyTexSubImage3D(Xe,lt,ge,Re,Ke+Kn,jt,ee,_t,It):D.copyTexSubImage2D(Xe,lt,ge,Re,jt,ee,_t,It);At.bindFramebuffer(D.READ_FRAMEBUFFER,null),At.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else mi?P.isDataTexture||P.isData3DTexture?D.texSubImage3D(Xe,lt,ge,Re,Ke,_t,It,wt,ze,Yt,Oe.data):V.isCompressedArrayTexture?D.compressedTexSubImage3D(Xe,lt,ge,Re,Ke,_t,It,wt,ze,Oe.data):D.texSubImage3D(Xe,lt,ge,Re,Ke,_t,It,wt,ze,Yt,Oe):P.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,lt,ge,Re,_t,It,ze,Yt,Oe.data):P.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,lt,ge,Re,Oe.width,Oe.height,ze,Oe.data):D.texSubImage2D(D.TEXTURE_2D,lt,ge,Re,_t,It,ze,Yt,Oe);D.pixelStorei(D.UNPACK_ROW_LENGTH,Me),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,oi),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Eo),D.pixelStorei(D.UNPACK_SKIP_ROWS,ai),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ja),lt===0&&V.generateMipmaps&&D.generateMipmap(Xe),At.unbindTexture()},this.initRenderTarget=function(P){Tt.get(P).__webglFramebuffer===void 0&&se.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?se.setTextureCube(P,0):P.isData3DTexture?se.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?se.setTexture2DArray(P,0):se.setTexture2D(P,0),At.unbindTexture()},this.resetState=function(){M=0,b=0,E=null,At.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var U={},Pu=async n=>{let t=await fetch(n);if(!t.ok)throw new Error(n+" "+t.status);return t.arrayBuffer()};async function Fg(n){let t=0,e=l=>l.then(u=>(n(++t/5),u)),[i,s,r,o,a]=await Promise.all([e(fetch("data/meta.json").then(l=>l.json())),e(Pu("data/terrain.bin")),e(Pu("data/roads.bin")),e(Pu("data/buildings.bin")),e(Pu("data/trees.bin"))]);Object.assign(U,i),U.ng=U.nc*U.g+1;let c=new Int16Array(s);U.H=new Float32Array(c.length);for(let l=0;l<c.length;l++)U.H[l]=c[l]/50;Tw(r),Ew(o),Cw(a),Rw()}var Ng=(n,t)=>{let e=n/U.C+U.OX,i=t/U.C+U.OY;return[Math.atan(Math.sinh(Math.PI*(1-2*i)))*180/Math.PI,e*360-180]};function $t(n,t){let e=U.ng,i=Math.min(Math.max((n-U.x0)/U.cell,0),e-1.001),s=Math.min(Math.max((t-U.z0)/U.cell,0),e-1.001),r=i|0,o=s|0,a=i-r,c=s-o,l=U.H,u=o*e+r,f=l[u],p=l[u+1],h=l[u+e],m=l[u+e+1];return a+c<=1?f+(p-f)*a+(h-f)*c:m+(h-m)*(1-a)+(p-m)*(1-c)}function Tw(n){let[t,e,i]=new Uint32Array(n,0,3),s=12,r=h=>{let m=new Float32Array(n,s,h);return s+=h*4,m},o=h=>{let m=new Uint32Array(n,s,h);return s+=h*4,m},a=r(t*2),c=r(t),l=o(t),u=o(e*8),f=r(e*4),p=r(i*3);U.nodes=Array.from({length:t},(h,m)=>({i:m,x:a[m*2],z:a[m*2+1],off:c[m],sig:l[m],e:[]})),U.edges=[],U.edgeCells=new Map,U.deckCells=new Map,U.sigs=new Map;for(let h=0;h<e;h++){let m=h*8,g=h*4,x=u[m+2]*3,d=u[m+3],v={i:h,a:u[m],b:u[m+1],n:d,k:u[m+4],ln:u[m+5],one:u[m+6]&1,br:u[m+6]>>1,name:u[m+7],w:f[g],ta:f[g+1],tb:f[g+2],len:f[g+3],P:p.subarray(x,x+d*3)},_=v.S=new Float32Array(d);for(let w=1;w<d;w++)_[w]=_[w-1]+Math.hypot(v.P[w*3]-v.P[w*3-3],v.P[w*3+1]-v.P[w*3-2]);v.len=_[d-1];let y=v.len*.45;v.ta=Math.min(v.ta,y),v.tb=Math.min(v.tb,y),U.edges.push(v),v.k<10&&(U.nodes[v.a].e.push(v),U.nodes[v.b].e.push(v));for(let w=0;w<d-1;w++){let M=w*3,b={e:v,j:w,x:v.P[M],z:v.P[M+1],o:v.P[M+2],X:v.P[M+3],Z:v.P[M+4],O:v.P[M+5]};Dg(U.edgeCells,50,b,0),(b.o>.25||b.O>.25)&&Dg(U.deckCells,24,b,v.w/2)}}for(let h of U.nodes)if(h.sig){let m=U.sigs.get(h.sig);m||U.sigs.set(h.sig,m={id:h.sig,nodes:[],ax:0,best:99,x:0,z:0}),m.nodes.push(h),m.x+=h.x,m.z+=h.z;for(let g of h.e)if(g.k<m.best){let x=qr(g,g.a===h.i?0:g.len);m.best=g.k,m.ax=Math.atan2(x[1],x[0])}}for(let h of U.sigs.values())h.x/=h.nodes.length,h.z/=h.nodes.length}function Dg(n,t,e,i){let s=Math.floor((Math.min(e.x,e.X)-i)/t),r=Math.floor((Math.max(e.x,e.X)+i)/t),o=Math.floor((Math.min(e.z,e.Z)-i)/t),a=Math.floor((Math.max(e.z,e.Z)+i)/t);for(let c=s;c<=r;c++)for(let l=o;l<=a;l++){let u=c*4096+l,f=n.get(u);f||n.set(u,f=[]),f.push(e)}}var Og=(n,t,e,i)=>n.get(Math.floor(e/t)*4096+Math.floor(i/t));function qr(n,t){let e=kg(n,t),i=e*3,s=n.P,r=s[i+3]-s[i],o=s[i+4]-s[i+1],a=Math.hypot(r,o)||1;return[r/a,o/a]}function kg(n,t){let e=0,i=n.n-2;for(;e<i;){let s=e+i+1>>1;n.S[s]<=t?e=s:i=s-1}return e}function Qe(n,t,e,i){let s=kg(n,t),r=s*3,o=n.P,a=n.S[s+1]-n.S[s]||1,c=Math.min(Math.max((t-n.S[s])/a,0),1),l=(o[r+3]-o[r])/a,u=(o[r+4]-o[r+1])/a;return i.x=o[r]+l*a*c-u*e,i.z=o[r+1]+u*a*c+l*e,i.o=o[r+2]+(o[r+5]-o[r+2])*c,i.dx=l,i.dz=u,i}function Ne(n,t,e=9,i=2){let s=null,r=1e9,o=Math.floor(n/50),a=Math.floor(t/50);for(let c=0;c<=i;c++){for(let l=-c;l<=c;l++)for(let u=-c;u<=c;u++)if(Math.max(Math.abs(l),Math.abs(u))===c)for(let f of U.edgeCells.get((o+l)*4096+a+u)||[]){if(f.e.k>e)continue;let p=f.X-f.x,h=f.Z-f.z,m=p*p+h*h||1,g=Math.min(Math.max(((n-f.x)*p+(t-f.z)*h)/m,0),1),x=Math.hypot(f.x+p*g-n,f.z+h*g-t);x<r&&(r=x,s={e:f.e,s:f.e.S[f.j]+Math.sqrt(m)*g,d:x})}if(s&&r<c*50)break}return s}var Ps=.07;var ap=[.05,.045,.035,.042,.032,.026,.018,.012,.006,0,.055,.05];function Aw(n,t){let e=0,i=U.edgeCells.get(Math.floor(n/50)*4096+Math.floor(t/50));if(i)for(let s of i){if(s.o>.35||s.e.k>9)continue;let r=s.X-s.x,o=s.Z-s.z,a=r*r+o*o||1,c=Math.min(Math.max(((n-s.x)*r+(t-s.z)*o)/a,0),1),l=Math.hypot(s.x+r*c-n,s.z+o*c-t),u=(ap[s.e.k]+Ps)*Math.min(1,(s.e.w/2+.1-l)/.25);u>e&&(e=u)}return e}function tn(n,t,e=1e9,i=.7,s=!0){let r=$t(n,t),o=0;for(let a of Og(U.deckCells,24,n,t)||[]){let c=a.X-a.x,l=a.Z-a.z,u=c*c+l*l||1,f=Math.min(Math.max(((n-a.x)*c+(t-a.z)*l)/u,0),1),p=a.x+c*f,h=a.z+l*f;if(Math.hypot(p-n,h-t)>a.e.w/2+.15)continue;let m=$t(p,h)+a.o+(a.O-a.o)*f+Ps;m>r&&m<=e+i&&(r=m,o=1)}if(o||(r+=Aw(n,t)),s)for(let a of _i(n,t))a.top>r&&a.top<=e+i&&Vn(a,n,t)&&(r=a.top,o=2);return tn.kind=o,r}function Ew(n){let t=new DataView(n),e=0,i=t.getUint32(0,!0);e=4,U.chunks=new Map,U.buildings=[],U.bCells=new Map;for(let s=0;s<i;s++){let r=t.getUint16(e,!0),o=t.getUint16(e+2,!0),a=t.getUint32(e+4,!0);e+=8;let c=U.x0+r*U.ch,l=U.z0+o*U.ch;for(let u=0;u<a;u++){let f=t.getUint8(e),p=t.getUint8(e+1),h=t.getUint16(e+2,!0)/50,m=[t.getUint8(e+4),t.getUint8(e+5),t.getUint8(e+6)],g=t.getUint8(e+7);e+=8;let x=new Float32Array(g*2),d=new Uint8Array(g),v=1e9,_=-1e9,y=1e9,w=-1e9,M=0,b=1e9;for(let T=0;T<g;T++,e+=6){let R=x[T*2]=c+t.getInt16(e,!0)/40,L=x[T*2+1]=l+t.getInt16(e+2,!0)/40;d[T]=t.getUint16(e+4,!0),v=Math.min(v,R),_=Math.max(_,R),y=Math.min(y,L),w=Math.max(w,L);let N=$t(R,L);M+=N,b=Math.min(b,N)}M/=g;let E=h>5&&(f===1||f===2||f===4||f===6||f===7)?.8:0,S={id:U.buildings.length,t:f,seed:p,h,col:m,p:x,f:d,m:g,x0:v,x1:_,z0:y,z1:w,base:M,lo:b-.6,top:M+h-E,wall:M+h,par:E,tri:null};U.buildings.push(S),nr(r,o).b.push(S);for(let T=Math.floor(v/24);T<=Math.floor(_/24);T++)for(let R=Math.floor(y/24);R<=Math.floor(w/24);R++){let L=T*4096+R,N=U.bCells.get(L);N||U.bCells.set(L,N=[]),N.push(S)}for(let T=Math.floor((v-U.x0)/U.ch);T<=Math.floor((_-U.x0)/U.ch);T++)for(let R=Math.floor((y-U.z0)/U.ch);R<=Math.floor((w-U.z0)/U.ch);R++)nr(T,R).r.push(S)}}for(let s of U.edges)for(let r=0;r<s.n-1;r++){let o=(s.P[r*3]+s.P[r*3+3])/2,a=(s.P[r*3+1]+s.P[r*3+4])/2;nr(Math.floor((o-U.x0)/U.ch),Math.floor((a-U.z0)/U.ch)).s.push(s,r)}}function nr(n,t){let e=n*100+t,i=U.chunks.get(e);return i||U.chunks.set(e,i={i:n,j:t,k:e,x:U.x0+(n+.5)*U.ch,z:U.z0+(t+.5)*U.ch,b:[],r:[],s:[],t:[]}),i}var rp=[],_i=(n,t)=>U.bCells.get(Math.floor(n/24)*4096+Math.floor(t/24))||rp;function Vn(n,t,e){if(t<n.x0||t>n.x1||e<n.z0||e>n.z1)return!1;let i=n.p,s=!1;for(let r=0,o=n.m-1;r<n.m;o=r++){let a=i[r*2+1],c=i[o*2+1];a>e!=c>e&&t<(i[o*2]-i[r*2])*(e-a)/(c-a)+i[r*2]&&(s=!s)}return s}function Bg(n){if(n.tri)return n.tri;let t=[];for(let e=0;e<n.m;e++)t.push(new Bt(n.p[e*2],n.p[e*2+1]));return n.tri=As.triangulateShape(t,[]).flat()}var fi={x:0,z:0,d:0};function ki(n,t,e,i=1.7){let s=!1;for(let r=0;r<3;r++){let o=!1,a=Math.floor((n.x-t)/24),c=Math.floor((n.x+t)/24),l=Math.floor((n.z-t)/24),u=Math.floor((n.z+t)/24);for(let f=a;f<=c;f++)for(let p=l;p<=u;p++)for(let h of U.bCells.get(f*4096+p)||rp){if(e>h.top-.5||e+i<h.lo||n.x<h.x0-t||n.x>h.x1+t||n.z<h.z0-t||n.z>h.z1+t)continue;let m=1e9,g=0,x=0,d=h.p;for(let M=h.m-1,b=0;b<h.m;M=b++){let E=d[M*2],S=d[M*2+1],T=d[b*2]-E,R=d[b*2+1]-S,L=Math.min(Math.max(((n.x-E)*T+(n.z-S)*R)/(T*T+R*R||1),0),1),N=n.x-E-T*L,B=n.z-S-R*L,k=N*N+B*B;k<m&&(m=k,g=N,x=B)}let v=Math.sqrt(m),_=Vn(h,n.x,n.z);if(!_&&v>=t)continue;let y=v||1;g/=y,x/=y,_&&(g=-g,x=-x);let w=_?v+t:t-v;n.x+=g*w,n.z+=x*w,fi.x=g,fi.z=x,fi.d=w,o=s=!0}for(let f of Og(op,24,n.x,n.z)||rp){let p=n.x-f.x,h=n.z-f.z,m=Math.hypot(p,h),g=t+f.r;if(m<g&&e<f.y+f.h){let x=m||1;n.x+=p/x*(g-m),n.z+=h/x*(g-m),fi.x=p/x,fi.z=h/x,fi.d=g-m,o=s=!0}}if(!o)break}return s}var op=new Map;function Iu(n,t,e,i,s){let o=Math.floor((n-2)/24),a=Math.floor((n+2)/24),c=Math.floor((t-2)/24),l=Math.floor((t+2)/24),u={x:n,z:t,r:e,y:i,h:s};for(let f=o;f<=a;f++)for(let p=c;p<=l;p++){let h=f*4096+p,m=op.get(h);m||op.set(h,m=[]),m.push(u)}}function Yc(n,t,e,i,s,r){let o=Math.ceil(Math.hypot(i-n,r-e)/.35)||1;for(let a=1;a<=o;a++){let c=a/o,l=n+(i-n)*c,u=e+(r-e)*c,f=t+(s-t)*c;for(let p of _i(l,u))if(f<p.top+.2&&Vn(p,l,u))return Math.max((a-1.2)/o,.05)}return 1}function Cw(n){let t=new Uint16Array(n);for(let e=0;e<t.length;e+=2){let i=U.x0+t[e]/5,s=U.z0+t[e+1]/5;nr(Math.floor((i-U.x0)/U.ch),Math.floor((s-U.z0)/U.ch)).t.push(i,s)}}function Rw(){for(let n of U.water)n.x0=Math.min(...n.r.map(t=>t[0])),n.x1=Math.max(...n.r.map(t=>t[0])),n.z0=Math.min(...n.r.map(t=>t[1])),n.z1=Math.max(...n.r.map(t=>t[1]))}function ua(n,t){for(let e of U.water){if(n<e.x0||n>e.x1||t<e.z0||t>e.z1)continue;let i=!1,s=e.r;for(let r=0,o=s.length-1;r<s.length;o=r++)s[r][1]>t!=s[o][1]>t&&n<(s[o][0]-s[r][0])*(t-s[r][1])/(s[o][1]-s[r][1])+s[r][0]&&(i=!i);if(i)return e}return null}var Ug=[30,26,16,17,15,13,11,8,5,4.5];function fa(n,t,e,i){let s=Ne(n,t,9,8),r=Ne(e,i,9,8);if(!s||!r)return null;let o=U.nodes[r.s<r.e.len/2?r.e.a:r.e.b],a=new Map,c=new Map,l=[],u=(y,w)=>{l.push([y,w]);let M=l.length-1;for(;M;){let b=M-1>>1;if(l[b][0]<=l[M][0])break;[l[b],l[M]]=[l[M],l[b]],M=b}},f=()=>{let y=l[0],w=l.pop();if(l.length){l[0]=w;let M=0;for(;;){let b=M*2+1;if(b>=l.length||(b+1<l.length&&l[b+1][0]<l[b][0]&&b++,l[M][0]<=l[b][0]))break;[l[b],l[M]]=[l[M],l[b]],M=b}}return y},p=y=>Math.hypot(y.x-o.x,y.z-o.z)/30;for(let[y,w]of[[s.e.a,s.s],[s.e.b,s.e.len-s.s]]){if(s.e.one&&y===s.e.a)continue;let M=w/Ug[s.e.k];a.set(y,M),u(M+p(U.nodes[y]),y)}let h=new Set,m=!1;for(;l.length;){let y=f()[1];if(h.has(y))continue;if(h.add(y),y===o.i){m=!0;break}let w=a.get(y);for(let M of U.nodes[y].e){if(M.one&&M.a!==y)continue;let b=M.a===y?M.b:M.a,E=w+M.len/Ug[M.k]+(U.nodes[b].sig?3:0);E<(a.get(b)??1e9)&&(a.set(b,E),c.set(b,[y,M]),u(E+p(U.nodes[b]),b))}}if(!m)return null;let g=[],x=o.i;for(;c.has(x);){let[y,w]=c.get(x);g.unshift([w,y]),x=y}let d=[[n,t]],v=0,_=(y,w)=>{let M=d[d.length-1];v+=Math.hypot(y-M[0],w-M[1]),d.push([y,w])};for(let[y,w]of g)for(let M=0;M<y.n;M++){let b=(y.a===w?M:y.n-1-M)*3;_(y.P[b],y.P[b+1])}return _(e,i),{pts:d,len:v,seq:g}}function da(n,t,e,i){let s=U.sigs.get(n);if(!s)return 0;let r=Math.abs(Math.cos(Math.atan2(e,t)-s.ax))>.72,o=(i+n*7.3)%44,a=r?o:(o+22)%44;return a<18?0:a<20.5?1:2}var zu=n=>{let t=n|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},Pe={TILE_A:0,TILE_B:1,WASH:2,BALC:3,APT:4,GLASS:5,METAL_W:6,METAL:7,SCHOOL:8,PLAIN:9,SHUT:10,SHOP:11,HOUSE:12,GRILLE:13,FDOOR:14,TEMPLE:15,APTG:16,OLD:17,TILE_C:18,SHOP_B:19,SHOP_C:20,SHUT_B:21,PLAIN_T:22,MODERN:23};function Vg(){let t=new Uint8Array(262144),e=zu(9),i=l=>{let u=Float32Array.from({length:l*l},e),f=new Float32Array(256*256);for(let p=0;p<256;p++)for(let h=0;h<256;h++){let m=h/256*l,g=p/256*l,x=m|0,d=g|0,v=(m-x)**2*(3-2*(m-x)),_=(g-d)**2*(3-2*(g-d)),y=(w,M)=>u[M%l*l+w%l];f[p*256+h]=(y(x,d)*(1-v)+y(x+1,d)*v)*(1-_)+(y(x,d+1)*(1-v)+y(x+1,d+1)*v)*_}return f},s=i(128),r=i(32),o=i(8),a=i(16);for(let l=0;l<256*256;l++)t[l*4]=e()*120+s[l]*135,t[l*4+1]=(r[l]*.7+s[l]*.3)*255,t[l*4+2]=(o[l]*.6+r[l]*.4)*255,t[l*4+3]=Math.min(255,Math.abs(a[l]*.6+r[l]*.4-.5)*2600);let c=new Ts(t,256,256);return c.wrapS=c.wrapT=Zi,c.minFilter=yi,c.magFilter=je,c.generateMipmaps=!0,c.anisotropy=8,c.needsUpdate=!0,c}var Hg=(n,t={})=>{let e=new ei(n);return e.colorSpace=Be,e.anisotropy=8,Object.assign(e,t),e},Lu=[["#c8201e","#fff"],["#f3c613","#b3150f"],["#0f5fae","#fff"],["#fff","#c21a17"],["#0a7a47","#fff"],["#e8650f","#fff"],["#fff","#14458c"],["#2b2b2e","#f4d06a"],["#b1147a","#fff"],["#fbe9b7","#6d2a11"]],pa=["\u6AB3\u6994 \u83F8\u9152","\u65E9\u9910 \u86CB\u9905 \u8C46\u6F3F","\u6A5F\u8ECA\u884C","\u4E94\u91D1\u884C","\u81EA\u52A9\u6D17\u8863","\u5C0F\u5403\u90E8","\u725B\u8089\u9EB5","\u6EF7\u8089\u98EF","\u5BB6\u5EAD\u7406\u9AEE","\u6C7D\u8ECA\u4FDD\u990A","\u8F2A\u80CE\u884C","\u6C34\u96FB\u884C","\u4FBF\u7576","\u9E79\u9165\u96DE","\u624B\u6416\u98F2\u6599","\u4E2D\u91AB\u8A3A\u6240","\u7259\u91AB\u8A3A\u6240","\u88DC\u7FD2\u73ED","\u5F69\u5238\u884C","\u5370\u5237\u8A2D\u8A08","\u623F\u5C4B\u4EF2\u4ECB","\u96FB\u52D5\u6A5F\u8ECA","\u773C\u93E1\u884C","\u6587\u5177\u884C","\u9396\u5319\u523B\u5370","\u9EB5\u5305\u5E97","\u6C34\u679C\u884C","\u96DC\u8CA8\u5E97","\u8D8A\u5357\u5C0F\u5403","\u5BA2\u5BB6\u5C0F\u7092","\u7092\u98EF\u7092\u9EB5","\u9D5D\u8089","\u706B\u934B","\u6DBC\u9EB5","\u9418\u9336\u884C","\u5F71\u5370","\u51B7\u6C23\u7A7A\u8ABF","\u92C1\u9580\u7A97","\u5BA4\u5167\u88DD\u6F62","\u7CBE\u5BC6\u6A5F\u68B0","\u6A21\u5177\u52A0\u5DE5","\u5851\u81A0\u5C04\u51FA","\u96FB\u5B50\u79D1\u6280","\u5806\u9AD8\u6A5F","\u79DF\u8ECA","\u6D17\u8ECA","\u82B1\u5E97","\u5BF5\u7269\u5E97","\u85E5\u5C40","\u5065\u8EAB\u623F","\u4F5B\u5177\u5E97","\u91D1\u7D19","\u5BB5\u591C","\u8C46\u82B1","\u71D2\u81D8","\u7F8A\u8089\u7210","\u5361\u62C9OK","\u8336\u884C","\u88C1\u7E2B\u4FEE\u6539","\u56DE\u6536\u5834"],Pw=[[/7-?eleven/i,["#fff","#0b7a43"]],[/全家/,["#0f8a4b","#fff"]],[/萊爾富/,["#d5202a","#fff"]],[/OK/,["#e1251b","#fff"]],[/中油/,["#fff","#1b4aa0"]],[/全聯/,["#1d5fb8","#fff"]],[/郵局/,["#0b7a4b","#fff"]],[/銀行/,["#14407f","#fff"]],[/麥當勞/,["#b3150f","#f7c948"]]];function Gg(n){let t=document.createElement("canvas");t.width=t.height=4096;let e=t.getContext("2d"),i=341,s=85,r=new Map;return[...pa,...n].slice(0,576).forEach((a,c)=>{let l=c%12*i,u=(c/12|0)*s,f=7;for(let g of a)f=f*31+g.codePointAt(0)>>>0;let p=(Pw.find(g=>g[0].test(a))||[0,Lu[f%Lu.length]])[1];e.fillStyle=p[0],e.fillRect(l,u,i,s),e.fillStyle=p[1],f%3===0?e.fillRect(l,u+s-9,i,5):f%3===1&&(e.strokeStyle=p[1],e.lineWidth=4,e.strokeRect(l+6,u+6,i-12,s-12));let h=58;e.font=`900 ${h}px "PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif`;let m=e.measureText(a).width;m>i-34&&(h=Math.max(20,h*(i-34)/m),e.font=`900 ${h}px "PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif`),e.textAlign="center",e.textBaseline="middle",e.fillText(a,l+i/2,u+s/2+2,i-24),r.set(a,[l/4096,1-(u+s)/4096,(l+i)/4096,1-u/4096])}),[Hg(t),r]}function Wg(){let n=document.createElement("canvas");n.width=2048,n.height=2048;let t=n.getContext("2d"),e=[];for(let i=0;i<64;i++){let s=[...pa[i%pa.length].replace(/ /g,"")].slice(0,5),r=i%16*128,o=(i/16|0)*512,a=Lu[i*7%Lu.length];t.fillStyle=a[0],t.fillRect(r,o,128,512),t.strokeStyle=a[1],t.lineWidth=5,t.strokeRect(r+8,o+8,112,496),t.fillStyle=a[1];let c=Math.min(96,470/s.length);t.font=`900 ${c}px "PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif`,t.textAlign="center",t.textBaseline="middle",s.forEach((l,u)=>t.fillText(l,r+64,o+20+(u+.5)*472/s.length)),e.push([r/2048,1-(o+512)/2048,(r+128)/2048,1-o/2048])}return[Hg(n),e]}var An=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[],this.u=null}v(t,e,i,s,r,o,a,c,l){return this.p.push(t,e,i),this.n.push(s,r,o),this.c.push(a,c,l),this.p.length/3-1}quad(t,e,i,s,r){let o=e[0]-t[0],a=e[1]-t[1],c=e[2]-t[2],l=s[0]-t[0],u=s[1]-t[1],f=s[2]-t[2],p=a*f-c*u,h=c*l-o*f,m=o*u-a*l,g=Math.hypot(p,h,m)||1;p/=g,h/=g,m/=g;let x=this.v(...t,p,h,m,...r);this.v(...e,p,h,m,...r),this.v(...i,p,h,m,...r),this.v(...s,p,h,m,...r),this.i.push(x,x+1,x+2,x,x+2,x+3),this.u&&this.u.push(0,0,1,0,1,1,0,1)}box(t,e,i,s,r,o,a,c,l){let u=Math.cos(a),f=Math.sin(a),p=(b,E,S)=>[t+b*u+S*f,e+E,i-b*f+S*u],h=s/2,m=o/2,g=p(-h,0,m),x=p(h,0,m),d=p(h,0,-m),v=p(-h,0,-m),_=p(-h,r,m),y=p(h,r,m),w=p(h,r,-m),M=p(-h,r,-m);this.quad(g,x,y,_,c),this.quad(x,d,w,y,c),this.quad(d,v,M,w,c),this.quad(v,g,_,M,c),this.quad(_,y,w,M,l||c),this.quad(v,d,x,g,c)}cyl(t,e,i,s,r,o,a,c,l=!0){for(let u=0;u<a;u++){let f=u/a*6.2832,p=(u+1)/a*6.2832,h=[t+Math.sin(f)*s,e,i+Math.cos(f)*s],m=[t+Math.sin(p)*s,e,i+Math.cos(p)*s],g=[t+Math.sin(p)*r,e+o,i+Math.cos(p)*r],x=[t+Math.sin(f)*r,e+o,i+Math.cos(f)*r];this.quad(h,m,g,x,c),l&&this.quad(x,g,[t,e+o,i],[t,e+o,i],c)}}geo(){let t=new de;return t.setAttribute("position",new Pt(this.p,3)),t.setAttribute("normal",new pc(this.n.map(e=>Math.round(e*127)),3,!0)),t.setAttribute("color",new Pt(this.c,3)),this.u&&t.setAttribute("uv",new Pt(this.u,2)),t.setIndex(this.i),t}get empty(){return!this.i.length}},Ie=n=>{let t=new Ht(n);return[t.r,t.g,t.b]};var ue={tier:2,tex:"",max:0},cp=async n=>{for(let t=0;;t++)try{let e=await fetch(n);if(!e.ok)throw new Error(n+" "+e.status);return e}catch(e){if(t>2)throw e;await new Promise(i=>setTimeout(i,400*(t+1)))}};async function Xg(n){return createImageBitmap(await(await cp(n)).blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none"})}async function lp(n,t,e,i,s){let r=n.length,o=i.map(()=>new Uint8Array(t*t*4*r)),a=document.createElement("canvas");a.width=t,a.height=t*e;let c=a.getContext("2d",{willReadFrequently:!0}),l=0,u=n.map(f=>Xg(f));for(let f of u)f.catch(()=>{});for(let f=0;f<r;f++){let p=await u[f];c.drawImage(p,0,0,t,t*e),p.close();let h=new Uint32Array(c.getImageData(0,0,t,t*e).data.buffer),m=t*t;i.forEach(([g,x,d],v)=>{let _=new Uint32Array(o[v].buffer,f*m*4,m),y=d*8;for(let w=0;w<t;w++){let M=(t-1-w)*t,b=g*m+M,E=x*m+M,S=w*t;if(x<0)for(let T=0;T<t;T++)_[S+T]=h[b+T]|4278190080;else for(let T=0;T<t;T++)_[S+T]=h[b+T]&16777215|(h[E+T]>>>y&255)<<24}}),s?.(++l/r),f%3===2&&await new Promise(g=>setTimeout(g))}return o.map((f,p)=>{let h=new Ir(f,t,t,r);return h.format=Yn,i[p][3]&&(h.colorSpace=Be),h.wrapS=h.wrapT=Zi,h.minFilter=yi,h.magFilter=je,h.generateMipmaps=!0,h.anisotropy=Math.min(ue.max,ue.tier>1?8:ue.tier?4:2),h.needsUpdate=!0,h.onUpdate=()=>{h.image.data=null,h.onUpdate=null},h})}async function Mi(n,t=!0,e={}){let i=new Tn(await Xg(n));return i.flipY=!0,t&&(i.colorSpace=Be),i.anisotropy=Math.min(ue.max,ue.tier>1?8:4),Object.assign(i,e),i.needsUpdate=!0,i}var Iw=n=>{for(let t=1;t<n.length;t+=2)n[t]=65535-n[t];return n};async function Yr(n){let t=await(await cp(n)).arrayBuffer(),e=new DataView(t).getUint32(0,!0);return{h:JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),b:t,o:4+e}}function $r(n,t,e={}){let i=new de,s=(a,c)=>new c(n.b,n.o+t[a][0],t[a][1]);i.setAttribute("position",new ye(s("p",Float32Array),3)),i.setAttribute("normal",new ye(s("n",Int8Array),4,!0));let r=s("u",Uint16Array);t.fl||(Iw(r),t.fl=1),i.setAttribute("uv",new ye(r,2,!0)),t.c&&i.setAttribute("cls",new ye(s("c",Uint8Array),4,!0)),t.j&&(i.setAttribute("skinIndex",new ye(s("j",Uint8Array),4)),i.setAttribute("skinWeight",new ye(s("w",Uint8Array),4,!0)));let o=e.i32;return i.setIndex(new ye(s("i",o?Uint32Array:Uint16Array),1)),i}var qg=async n=>(await cp(n)).json();var De,ga,ma,Zg,hp,Du,zn,Kr=!1,Jr=(n,t)=>{let e=De.createGain();return e.gain.value=n,e.connect(t||ga),e},Bi={station:0,muted:!1};function Jg(){if(Kr)return;Kr=!0;try{De=new(window.AudioContext||window.webkitAudioContext)}catch{Kr=!1;return}ga=De.createGain(),ga.gain.value=.6;let n=De.createDynamicsCompressor();ga.connect(n),n.connect(De.destination);let t=De.createBuffer(1,De.sampleRate*2,De.sampleRate),e=t.getChannelData(0);for(let l=0;l<e.length;l++)e[l]=Math.random()*2-1;Zg=t;let i=(l,u,f="bandpass")=>{let p=De.createBufferSource();p.buffer=t,p.loop=!0;let h=De.createBiquadFilter();h.type=f,h.frequency.value=l,h.Q.value=u;let m=Jr(0);return p.connect(h),h.connect(m),p.start(),{g:m,f:h}},s=Jr(0),r=De.createBiquadFilter();r.type="lowpass",r.frequency.value=600,r.connect(s);let o=["sawtooth","square","sawtooth"].map((l,u)=>{let f=De.createOscillator();f.type=l;let p=Jr([.5,.28,.3][u],r);return f.connect(p),f.start(),f});ma={g:s,lp:r,o,skid:i(1500,1.2),wind:i(500,.6)};let a=Jr(0),c=De.createOscillator();c.type="triangle",c.connect(a),c.start(),hp={g:a,o:c},Du={city:i(220,.5,"lowpass"),rain:i(5200,.3,"highpass"),rotor:i(140,1,"lowpass")},zn=Jr(.5),Du.city.g.gain.value=.07}var Is=(n,t,e=.06)=>n.setTargetAtTime(t,De.currentTime,e);function Kg(n){if(!Kr||!De)return;let t=Math.abs(n.v||0),e=n.two?1.6:5,i=t/(n.max||40)*e,s=n.two?.25+i*.5:.22+i%1*.62+Math.min(.12,(i|0)*.03),r=(n.two?62:n.big?30:42)+s*(n.two?170:n.big?70:150);ma.o.forEach((o,a)=>Is(o.frequency,r*[1,.5,1.502][a])),Is(ma.lp.frequency,260+s*1300+(n.thr||0)*700),Is(ma.g.gain,n.on?.07+(n.thr||0)*.06:0),Is(ma.skid.g.gain,n.skid?.16:0),Is(ma.wind.g.gain,Math.min(.12,t*t*9e-5)),Is(Du.rain.g.gain,(n.rain||0)*.1),Is(Du.rotor.g.gain,n.heli?.5+.4*Math.sin(De.currentTime*70):0,.01),Is(hp.g.gain,Math.min(.07,n.siren||0)),Is(hp.o.frequency,640+330*Math.sin(De.currentTime*2*(n.siren>.04?2.4:1.1)),.03)}var Te=(n,t,e,i,s="sine",r)=>{let o=De.createOscillator(),a=Jr(0,r);return o.type=s,o.frequency.value=n,a.gain.setValueAtTime(0,t),a.gain.linearRampToValueAtTime(i,t+.012),a.gain.exponentialRampToValueAtTime(8e-4,t+e),o.connect(a),o.start(t),o.stop(t+e+.05),o},_e=(n,t,e,i=De.currentTime,s="lowpass",r)=>{let o=De.createBufferSource(),a=De.createBiquadFilter(),c=Jr(0,r);o.buffer=Zg,a.type=s,a.frequency.value=n,c.gain.setValueAtTime(e,i),c.gain.exponentialRampToValueAtTime(8e-4,i+t),o.connect(a),a.connect(c),o.start(i,Math.random()),o.stop(i+t)};function Mt(n,t=1){if(!Kr||!De||t<.02)return;let e=De.currentTime;if(t=Math.min(1,t),n==="thud")_e(320,.14,.6*t),Te(85,e,.1,.25*t);else if(n==="smack")_e(620,.1,.75*t),_e(2400,.05,.3*t),Te(120,e,.12,.45*t);else if(n==="clang"){_e(2600,.07,.35*t,e,"bandpass");for(let i of[523,1187,1911,2743])Te(i*(.95+Math.random()*.1),e,.28,.055*t,"triangle");_e(500,.1,.3*t)}else if(n==="pan"){for(let i of[410,1130,1790])Te(i,e,.9,.1*t,"sine");_e(900,.08,.5*t)}else if(n==="glass"){for(let i=0;i<7;i++)Te(2200+Math.random()*4200,e+Math.random()*.16,.14,.05*t,"sine");_e(5200,.22,.3*t,e,"highpass")}else n==="gun"?(_e(1600,.28,.95*t),_e(5200,.07,.6*t,e,"highpass"),Te(95,e,.16,.6*t,"triangle"),_e(420,.8,.2*t,e+.05)):n==="boom"?(_e(240,1.7,1*t),_e(1100,.5,.7*t),Te(42,e,.9,.8*t,"sine"),_e(600,2.4,.25*t,e+.2)):n==="click"?_e(3200,.03,.25*t,e,"bandpass"):n==="spray"?_e(4200,.1,.1*t,e,"highpass"):n==="pick"?(_e(1500,.05,.2*t,e,"bandpass"),Te(420,e,.06,.08*t,"triangle")):n==="crash"?(_e(900,.35,.7*t),_e(3500,.2,.3*t),Te(70,e,.25,.5*t,"triangle")):n==="punch"?(_e(500,.12,.6*t),Te(110,e,.1,.4*t)):n==="whoosh"?_e(1200,.12,.14*t,e,"bandpass"):n==="step"?_e(700+Math.random()*300,.06,.09*t):n==="door"?(_e(420,.12,.4*t),_e(1800,.05,.15*t,e+.05)):n==="coin"?(Te(988,e,.1,.16*t,"square"),Te(1319,e+.08,.3,.16*t,"square")):n==="horn"?(Te(420,e,.5,.13*t,"sawtooth"),Te(520,e,.5,.13*t,"sawtooth")):n==="beep"?Te(760,e,.28,.1*t,"square"):n==="ok"?[523,659,784,1047].forEach((i,s)=>Te(i,e+s*.1,.35,.15*t,"triangle")):n==="bad"?[330,277,220].forEach((i,s)=>Te(i,e+s*.16,.4,.15*t,"sawtooth")):n==="train"?(Te(311,e,1.6,.1*t,"sawtooth"),Te(370,e,1.6,.1*t,"sawtooth"),_e(300,1.8,.4*t)):n==="splash"?_e(1500,.6,.4*t):n==="pop"&&Te(660,e,.08,.1*t,"triangle")}var Yg="E5 D#5 E5 D#5 E5 B4 D5 C5 A4 - - C4 E4 A4 B4 - - E4 G#4 B4 C5 - - E4 E5 D#5 E5 D#5 E5 B4 D5 C5 A4 - - C4 E4 A4 B4 - - E4 C5 B4 A4 - - -".split(" "),Lw={C:0,"C#":1,D:2,"D#":3,E:4,F:5,"F#":6,G:7,"G#":8,A:9,"A#":10,B:11},$g=n=>440*2**((Lw[n.slice(0,-1)]+(+n.slice(-1)+1)*12-69)/12),zw=0,Zr=0;function jg(n){if(!Kr||!De)return;if(n<.03){Zr=0;return}let t=De.currentTime;for(Zr<t&&(Zr=t+.05);Zr<t+.25;){let e=Yg[zw++%Yg.length];e!=="-"&&(Te($g(e),Zr,.3,.09*n,"square"),Te($g(e)*2,Zr,.2,.03*n,"square")),Zr+=.21}}var up=["\u95DC\u9589","\u5E73\u93AE\u591C\u884C FM","\u5DE5\u696D\u5340\u7BC0\u594F\u53F0","\u5BA2\u5BB6\u5C71\u6B4C\u96FB\u5B50\u5316"],on=0,Dw=0;function Qg(n){if(!Kr||!De)return;if(!n||!Bi.station){on=0;return}let t=De.currentTime,e=Bi.station,i=[0,84,126,104][e],s=60/i/4;for(on<t&&(on=t+.05);on<t+.2;){let r=Dw++,o=r%16,a=(r>>4)%4,c=[[57,53,60,55],[45,45,48,43],[57,60,62,57]][e-1][a],l=u=>440*2**((u-69)/12);if(e===1)o%8===0&&_e(130,.18,.5,on,"lowpass",zn),o%8===4&&_e(2600,.14,.16,on,"bandpass",zn),o%2===0&&_e(8e3,.03,.06,on,"highpass",zn),o===0&&[0,3,7,10].forEach(u=>Te(l(c+u),on,1.9,.07,"triangle",zn)),o%4===0&&Te(l(c-24),on,.4,.2,"sine",zn),[3,6,11,14].includes(o)&&Math.random()<.7&&Te(l(c+[12,15,19,22][r*7%4]),on,.5,.07,"sine",zn);else if(e===2)o%4===0&&(_e(160,.14,.7,on,"lowpass",zn),Te(50,on,.15,.4,"sine",zn)),o%4===2&&_e(7e3,.05,.14,on,"highpass",zn),o%8===4&&_e(1800,.12,.25,on,"bandpass",zn),Te(l(c+[0,0,12,0,0,7,0,10][o%8]-12),on,.13,.1,"sawtooth",zn),o%16===0&&[12,15,19].forEach(u=>Te(l(c+u),on,.5,.05,"square",zn));else{let u=[57,60,62,64,67,69,72,74];o%8===0&&_e(150,.15,.5,on,"lowpass",zn),o%8===4&&_e(3200,.1,.14,on,"bandpass",zn),o%2===0&&Math.random()<.72&&Te(l(u[(r*5+(r>>3)*3)%8]+12),on,.45,.09,"triangle",zn),o%4===0&&Te(l(c-12),on,.35,.14,"sine",zn)}on+=s}}var tx=()=>(Bi.muted=!Bi.muted,ga&&(ga.gain.value=Bi.muted?0:.6),Bi.muted);var Wt={bat:{n:"\u7403\u68D2",k:"w",d:70,m:1,dmg:34,r:1.5,sw:"bat",g:.16},crowbar:{n:"\u9435\u64AC",k:"w",d:70,m:2,dmg:36,r:1.25,sw:"metal",g:.1},machete:{n:"\u958B\u5C71\u5200",k:"w",d:70,m:1,dmg:46,r:1.35,sw:"metal",g:.1},sledge:{n:"\u5927\u9435\u939A",k:"w",d:70,m:5,dmg:62,r:1.55,sw:"bat",g:.22,slow:1.45},hammer:{n:"\u6728\u69CC",k:"w",d:60,m:1,dmg:26,r:1.05,sw:"bat",g:.07},wrench:{n:"\u7BA1\u9257",k:"w",d:60,m:2,dmg:32,r:1.1,sw:"metal",g:.08},hatchet:{n:"\u624B\u65A7",k:"w",d:60,m:1,dmg:44,r:1.1,sw:"metal",g:.07},broom:{n:"\u6383\u628A",k:"w",d:70,m:1,dmg:12,r:1.8,sw:"bat",g:.3},pan:{n:"\u5E73\u5E95\u934B",k:"w",d:60,m:2,dmg:28,r:1.1,sw:"pan",g:.06},bottle:{n:"\u9152\u74F6",k:"w",d:50,m:.8,dmg:22,r:1,sw:"glass",g:.24,flip:1,brk:1},pistol:{n:"\u624B\u69CD",k:"w",d:60,m:1,dmg:55,gun:1,g:0},ext:{n:"\u6EC5\u706B\u5668",k:"h",d:90,m:6,r:.16,dmg:40,spray:1},chair:{n:"\u5851\u81A0\u6905",k:"h",d:100,m:3,r:.3,dmg:30},stool:{n:"\u9435\u51F3",k:"h",d:90,m:5,r:.22,dmg:38},bag:{n:"\u5783\u573E\u888B",k:"h",d:100,m:4,r:.25,dmg:8,soft:1},can:{n:"\u5783\u573E\u6876",k:"h",d:120,m:14,r:.3,dmg:34},box:{n:"\u7D19\u7BB1",k:"h",d:100,m:3,r:.3,dmg:10,soft:1},crate:{n:"\u5851\u81A0\u7C43",k:"h",d:100,m:2,r:.26,dmg:16},plant1:{n:"\u76C6\u683D",k:"h",d:110,m:16,r:.22,dmg:30,brk:1},plant2:{n:"\u76C6\u683D",k:"h",d:100,m:9,r:.22,dmg:28,brk:1},plant4:{n:"\u5C0F\u76C6\u683D",k:"h",d:60,m:1.5,r:.1,dmg:20,brk:1},wet:{n:"\u8B66\u793A\u724C",k:"h",d:90,m:1,r:.16,dmg:10},lpg:{n:"\u74E6\u65AF\u6876",k:"h",d:100,m:18,r:.2,dmg:50,boom:1},tyre:{n:"\u820A\u8F2A\u80CE",k:"h",d:90,m:9,r:.3,dmg:22,flat:1},rock:{n:"\u77F3\u982D",k:"h",d:50,m:3,r:.12,dmg:40},planter:{n:"\u82B1\u53F0",k:"s",d:120,r:.4},barrier:{n:"\u7D10\u6FA4\u897F\u8B77\u6B04",k:"s",d:260,r:.7},ac:{n:"\u51B7\u6C23",k:"s",d:130,r:0},lamp2:{n:"\u8DEF\u71C8",k:"s",d:260,r:.12},ubox1:{n:"\u96FB\u4FE1\u7BB1",k:"s",d:160,r:.32},ubox2:{n:"\u8B8A\u96FB\u7BB1",k:"s",d:170,r:.5},pbox:{n:"\u96FB\u8868\u7BB1",k:"s",d:90,r:0},phone:{n:"\u516C\u5171\u96FB\u8A71",k:"s",d:90,r:0},hydrant:{n:"\u6D88\u9632\u6813",k:"s",d:130,r:.2},cam:{n:"\u76E3\u8996\u5668",k:"s",d:80,r:0},vend:{n:"\u81EA\u52D5\u8CA9\u8CE3\u6A5F",k:"s",d:130,r:.55}},Uu={},$c=new Map,sx=new Set,Dn=[],dp,Fu,Uw,ex=1e9,nx=1e9,jr=!1,Zc={},Fw=new qt,xa=new F,fp=new pn,Nw=new F(1,1,1),ix=new qn(0,0,0,"YXZ"),rx=()=>Fu;async function ox(n){dp=n;let t=ue.tex,[e,i,s]=await Promise.all([Yr("assets/p/props.bin"),Mi(`assets/p/props${t}.webp`),t?null:Mi("assets/p/props_n.webp",!1)]);Uw=e,Fu=new be({map:i,alphaTest:.4,roughness:.6,metalness:.1,side:Ve}),Fu.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 { vec2 ts=vec2(textureSize(map,0)); vec2 a_=dFdx(vMapUv)*ts,b_=dFdy(vMapUv)*ts; diffuseColor.a=min(1.,diffuseColor.a*(1.+max(0.,.5*log2(max(dot(a_,a_),dot(b_,b_))))*.55)); diffuseColor.rgb=min(diffuseColor.rgb,vec3(.62)); }`),s&&(r.uniforms.uPN={value:s},r.fragmentShader=`uniform sampler2D uPN; vec4 pn;
`+r.fragmentShader.replace("#include <roughnessmap_fragment>","pn=texture2D(uPN,vMapUv); float roughnessFactor=clamp(pn.b,.12,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=smoothstep(.55,.2,pn.b)*.45;").replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 if(!(dot(normal,normal)>.2)) normal=normalize(vViewPosition);`).replace("#include <normal_fragment_maps>","vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition); vec2 s0=dFdx(vMapUv),s1=dFdy(vMapUv); vec3 T_=q0*s1.y-q1*s0.y,B_=-q0*s1.x+q1*s0.x; float dt_=max(dot(T_,T_),dot(B_,B_)); if(dt_>0.){ float k_=inversesqrt(dt_)*sign(s0.x*s1.y-s1.x*s0.y+1e-20); vec2 nn=pn.rg*2.-1.; normal=normalize(normal+(T_*nn.x-B_*nn.y)*k_*.9); }"))};for(let r in e.h)Wt[r]&&(Zc[r]=$r(e,e.h[r]),Zc[r].computeBoundingSphere(),Wt[r].dim=e.h[r].d)}function Ow(n,t){let e=Uu[n];if(e&&e.cap>=t)return e;let i=Math.max(16,Math.ceil(t*1.5));e&&(dp.remove(e.m),e.m.dispose());let s=new kn(Zc[n],Fu,i);return s.frustumCulled=!1,s.castShadow=s.receiveShadow=!0,s.count=0,s.instanceMatrix.setUsage(Nd),dp.add(s),Uu[n]={m:s,cap:i}}function Qr(n,t,e,i,s,r,o=0){(n.items||=[]).push({k:t,x:e,y:i,z:s,yaw:r,p:o,r:0,id:t+(e*10|0)+"_"+(s*10|0)}),jr=!0}var pp=(n,t)=>{t?(n.items=(n.items||[]).filter(e=>!sx.has(e.id)),$c.set(n.k,n)):($c.delete(n.k),n.items=null),jr=!0},kw=n=>{for(let t of $c.values())if(t.items)for(let e of t.items)e.gone||n(e,t)};function Ou(n,t,e,i,s){let r=null,o=i,a=c=>{if(c.held||s&&!s(Wt[c.k]))return;let l=Math.hypot(c.x-n,c.z-t);l<o&&Math.abs(c.y-e)<1.8&&(o=l,r=c)};for(let c of $c.values())if(c.items&&Math.abs(c.x-n)<U.ch&&Math.abs(c.z-t)<U.ch)for(let l of c.items)l.gone||a(l);return Dn.forEach(a),r}function ir(n,t,e,i){for(let s of $c.values())if(s.items&&Math.abs(s.x-n)<U.ch&&Math.abs(s.z-t)<U.ch)for(let r of s.items)!r.gone&&Math.abs(r.x-n)<e&&Math.abs(r.z-t)<e&&i(r);for(let s of Dn)!s.held&&Math.abs(s.x-n)<e&&Math.abs(s.z-t)<e&&i(s)}function mp(n){if(n.dyn)return n;n.gone=!0,sx.add(n.id);let t={k:n.k,x:n.x,y:n.y,z:n.z,yaw:n.yaw,p:n.p,r:0,vx:0,vy:0,vz:0,wy:0,wp:0,dyn:1,t:0,hp:1};if(Dn.push(t),Dn.length>90){let e=Dn.findIndex(i=>!i.held&&i.rest);Dn.splice(Math.max(0,e),1)}return jr=!0,t}function to(n,t,e,i,s=0,r=0,o=0,a={}){let c={k:n,x:t,y:e,z:i,yaw:Math.random()*6,p:0,r:0,vx:s,vy:r,vz:o,wy:(Math.random()-.5)*6,wp:r||s||o?5+Math.random()*6:0,dyn:1,t:0,hp:1,...a};if(Dn.push(c),Dn.length>90){let l=Dn.findIndex(u=>!u.held&&u.rest);l>=0&&Dn.splice(l,1)}return c}function eo(n){let t=Dn.indexOf(n);t>=0&&Dn.splice(t,1),n.dead=!0}function ya(n,t,e,i){let s=mp(n),r=Wt[s.k].m||5,o=Math.min(1,6/r+.25);return s.vx+=t*o,s.vy+=e*o,s.vz+=i*o,s.wy=(Math.random()-.5)*9*o,s.wp=(Math.random()*.7+.3)*9*o,s.rest=!1,s.t=0,s}function ax(n,t){for(let e of[...Dn]){if(e.held||e.rest)continue;let i=Wt[e.k],s=i.k==="w"||i.flat;e.t+=n,e.vy-=13*n;let r=Math.max(1,Math.ceil(Math.hypot(e.vx,e.vz)*n/.35));for(let c=0;c<r;c++){e.x+=e.vx*n/r,e.z+=e.vz*n/r;let l=e.x,u=e.z;if(ki(e,.16,e.y+.15,.5)){let f=e.x-l,p=e.z-u,h=Math.hypot(f,p)||1,m=(e.vx*f+e.vz*p)/h;m<0&&(m<-2.5&&t(e,-m,!0),e.vx-=f/h*m*1.4,e.vz-=p/h*m*1.4)}}e.y+=e.vy*n,e.yaw+=e.wy*n,e.p+=e.wp*n;let o=tn(e.x,e.z,e.y,.5),a=e.p?s?.05:Math.abs(Math.sin(e.p))*(i.r||.2)*.9:0;if(e.y<=o+a){if(e.y=o+a,e.vy<-2.2){if(t(e,-e.vy,!0),e.dead)continue;e.vy*=-.28}else e.vy=0;let c=Math.min(1,n*5);if(e.vx*=1-c,e.vz*=1-c,e.wy*=1-c,e.wp*=1-c*1.4,Math.abs(e.wp)<2.5){let l=Math.PI/2,u=s?l+Math.round((e.p-l)/Math.PI)*Math.PI:Math.round(e.p/l)*l;e.p+=(u-e.p)*Math.min(1,n*9)}Math.hypot(e.vx,e.vz)<.08&&Math.abs(e.vy)<.3&&e.t>.7&&(e.rest=!0)}else e.t<4&&Math.hypot(e.vx,e.vz)>3&&t(e,Math.hypot(e.vx,e.vy,e.vz),!1);e.dead||e.t>25&&(e.rest=!0)}}function Bw(n,t){let e=Wt[n.k],i=e.dim[1]*.5;return ix.set(n.p,n.yaw,n.r),fp.setFromEuler(ix),n.p?(xa.set(0,-i,0).applyQuaternion(fp),xa.x+=n.x,xa.y+=n.y+Math.max(.02,Math.abs(Math.cos(n.p))*i+Math.abs(Math.sin(n.p))*e.dim[2]*.5),xa.z+=n.z):xa.set(n.x,n.y,n.z),t.compose(xa,fp,Nw)}function Nu(n,t){Math.hypot(n-ex,t-nx)>9&&(jr=!0);let e=Dn.some(r=>!r.rest&&!r.held);if(!jr&&!e&&!Nu.d)return;Nu.d=e,ex=n,nx=t,jr=!1;let i={},s=r=>{Math.hypot(r.x-n,r.z-t)<Wt[r.k].d*(ue.tier?1:.6)&&(i[r.k]||=[]).push(r)};kw(s);for(let r of Dn)r.held||s(r);for(let r in Wt){let o=i[r];if(!o){Uu[r]&&(Uu[r].m.count=0);continue}let a=Ow(r,o.length).m;for(let c=0;c<o.length;c++)a.setMatrixAt(c,Bw(o[c],Fw));a.count=o.length,a.instanceMatrix.clearUpdateRanges(),a.instanceMatrix.addUpdateRange(0,o.length*16),a.instanceMatrix.needsUpdate=!0}}var sr=()=>{jr=!0};var He={night:{value:0},wet:{value:0},time:{value:0},noise:{value:null}},yn={view:2400,detail:420,trees:95,treesFar:1100,photo:!0,z19:420,z18:1300},bi,En={},es,yp,fx,io,Hu=[],Jc=new Map,so=(n,t,e)=>(n.onBeforeCompile=i=>{Object.assign(i.uniforms,{uNight:He.night,uWet:He.wet,uTime:He.time,uNoise:He.noise}),t(i)},n.customProgramCacheKey=()=>e,n),ro=`uniform float uNight,uWet,uTime; uniform sampler2D uNoise;
`,dx=`precision highp sampler2DArray; uniform sampler2DArray uGC,uGN;
const vec3 GM[8]=vec3[8](vec3(.245,.229,.216),vec3(.111,.109,.097),vec3(.22,.18,.137),vec3(.327,.24,.105),vec3(.278,.252,.203),vec3(.098,.097,.081),vec3(.14,.099,.033),vec3(.056,.058,.059));
vec3 det(int L,vec2 p){ return texture(uGC,vec3(p,float(L))).rgb/GM[L]; } vec3 dnr(int L,vec2 p){ vec3 t=texture(uGN,vec3(p,float(L))).rgb; return vec3(t.rg*2.-1.,t.b); }
vec3 flatN(vec3 N,vec2 n,float k){ return normalize(N+(viewMatrix*vec4(n.x*k,0.,-n.y*k,0.)).xyz); }
`,cx=n=>{let t=n.image;if(t.width<=2048)return n;let e=document.createElement("canvas");e.width=t.width/2,e.height=t.height/2,e.getContext("2d").drawImage(t,0,0,e.width,e.height);let i=new ei(e);return i.colorSpace=n.colorSpace,i.flipY=n.flipY,i.generateMipmaps=n.generateMipmaps,i.minFilter=n.minFilter,i.anisotropy=4,t.width&&t.getContext&&(t.width=t.height=1),i};async function px(n,t,e=()=>{}){bi=n,ue.max=t,He.noise.value=Vg();let i=ue.tex,s=i?512:1024,[[r,o],[a,c],l,u]=await Promise.all([lp(Array.from({length:24},(M,b)=>`assets/fac/${String(b).padStart(2,"0")}${i}.webp`),s,3,[[0,2,0,1],[1,2,1,0]],M=>e(M,"\u8CBC\u4E0A\u53F0\u7063\u8857\u5C4B\u5916\u7246\u2026")),lp(Array.from({length:8},(M,b)=>`assets/t/${b}${i}.webp`),s,2,[[0,-1,0,1],[1,-1,0,0]]),Mi(`assets/p/tree${i}.webp`),qg("assets/p/tree.json")]),f={value:r},p={value:o},h={value:a},m={value:c};He.gc=h,He.gn=m,En.wall=so(new be({vertexColors:!0,roughness:.8,metalness:0}),M=>{M.uniforms.uAtlas=f,M.uniforms.uNrm=p,M.vertexShader=`attribute vec2 uvw; attribute vec4 dat; varying vec2 vW; varying vec4 vD; varying vec3 vT; varying vec3 vP;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vW=uvw; vD=dat; vP=position; vT=normalize(normalMatrix*cross(normal,vec3(0.,1.,0.)));`),M.fragmentShader=ro+`precision highp sampler2DArray; uniform sampler2DArray uAtlas,uNrm; varying vec2 vW; varying vec4 vD; varying vec3 vT; varying vec3 vP; vec4 gT,gN; float gLit,gGl;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
`+M.fragmentShader.replace("#include <color_fragment>",`float fl=floor(vW.y); float L=fl<1.?vD.y:vD.x; if(L<-.5) L=9.; L=floor(L+.5); vec2 uv=vW; vec2 gx=dFdx(vW),gy=dFdy(vW); float vz=length(vViewPosition); float shd=1.;
#ifdef POM
 if(vz<48.&&abs(L-13.)>.5){ vec3 V=normalize(vViewPosition),Nn=normalize(vNormal),Tn=normalize(vT),Bn=cross(Nn,Tn); vec3 vt=vec3(dot(V,Tn),dot(V,Bn),max(dot(V,Nn),.34)); vec2 sl=vt.xy/vt.z*vec2(.238,.303)*.62*smoothstep(.32,.75,dot(V,Nn))*(1.-smoothstep(30.,48.,vz)); 
  float h=.42,dh=.42/14.; vec2 p=vW; float th=0.,ph=0.,pt=0.; bool hitd=false; vec2 lo=vec2(-1e3,fl+.004),hi=vec2(1e3,fl+.996);
  for(int i=0;i<14;i++){ th=min(textureGrad(uNrm,vec3(p,L),gx,gy).a,.42); if(h<=th){hitd=true;break;} ph=h;pt=th; h-=dh; p=clamp(vW-sl*(.42-h)*1.2,lo,hi); }
  if(hitd&&ph>0.){ float a=ph-pt,b=th-h; float t=a/max(a+b,1e-4); h=mix(ph,h,t); p=clamp(vW-sl*(.42-h)*1.2,lo,hi); } uv=p; }
#endif
 gT=textureGrad(uAtlas,vec3(uv,L),gx,gy); gN=textureGrad(uNrm,vec3(uv,L),gx,gy);
 float r1=h21(vec2(floor(uv.x)+vD.z*3.1,fl+vD.z)); float g=smoothstep(.72,.95,gT.a),ob=smoothstep(.2,.42,gT.a); gGl=g;
 float vl=dot(vColor,vec3(.333)); vec3 vc=mix(vColor*(1.+.55*(1.-smoothstep(.1,.6,vl))),vec3(1.),.14); vec3 tint=mix(vc,vec3(1.),max(ob,step(14.5,L)*step(L,15.5)));
 vec3 c=pow(gT.rgb,vec3(.88))*1.06*tint; vec4 nz=texture2D(uNoise,vec2(vP.x+vP.z,vP.y*.18)*.045); vec4 n2=texture2D(uNoise,vec2(vP.x+vP.z,vP.y)*.011+vD.z);
 float grime=smoothstep(.45,.95,nz.g)*.26+smoothstep(.5,.9,n2.b)*.16; c*=1.-grime*(1.-g)*vD.w*vec3(.85,.95,1.1); c*=mix(.6,1.,smoothstep(0.,.35,vW.y)); c*=mix(1.,.75+.5*r1,g);
 diffuseColor.rgb=c; gLit=g*step(r1,fl<1.?.7:.4)*(fl<1.?1.35:1.);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(clamp(gN.b,.12,1.),.03,gGl); roughnessFactor=mix(roughnessFactor,roughnessFactor*.6,uWet*(1.-gGl));").replace("#include <metalnessmap_fragment>","float metalnessFactor=gGl*.22;").replace("#include <normal_fragment_maps>","vec3 nm=vec3(gN.rg*2.-1.,0.); nm.xy*=1.-gGl*.8; nm.z=sqrt(max(0.,1.-dot(nm.xy,nm.xy))); vec3 vtn=normalize(vT); if(gGl>.5) nm.xy+=(vec2(h21(floor(vW*vec2(2.,1.))+vD.z),h21(floor(vW*vec2(2.,1.))+7.))-.5)*.035; normal=normalize(vtn*nm.x+cross(normal,vtn)*nm.y+normal*nm.z);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=mix(vec3(1.,.7,.36),vec3(.8,.92,1.),step(.55,fract(r1*17.)))*gLit*uNight*(.12+pow(gT.r,.8))*1.35;"),ue.tier>1&&(M.fragmentShader=`#define POM
`+M.fragmentShader)},"wall"+ue.tier),es=await new zc().loadAsync("data/base.jpg"),ue.tier||(es=cx(es)),es.colorSpace=Be,es.anisotropy=t,es.wrapS=es.wrapT=$i,En.road=so(new be({roughness:.92,metalness:0,polygonOffset:!0,polygonOffsetFactor:-.15,polygonOffsetUnits:-4}),M=>{Object.assign(M.uniforms,{uGC:h,uGN:m}),M.vertexShader=`attribute vec4 rA,rB; attribute vec3 rC; varying vec4 vA,vB; varying vec3 vC; varying vec3 vP;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vA=rA; vB=rB; vC=rC; vP=position;`),M.fragmentShader=ro+dx+`varying vec4 vA,vB; varying vec3 vC; varying vec3 vP; float gM; vec3 gR;
float ln(float d,float w){float a=fwidth(d)+.004; return 1.-smoothstep(w-a,w+a,abs(d));}
float bx(float v,float a,float b){float f=fwidth(v)+.004; return smoothstep(a-f,a+f,v)*(1.-smoothstep(b-f,b+f,v));}
`+M.fragmentShader.replace("#include <color_fragment>",`float x=vA.x,v=vA.y,hw=vA.z,len=vA.w,ta=vB.x,tb=vB.y,k=floor(vB.z+.5),lanes=floor(vB.w+.5); float one=vC.x,sa=vC.y,sb=vC.z;
 vec4 n1=texture2D(uNoise,vP.xz*.37),n2=texture2D(uNoise,vP.xz*.021),n3=texture2D(uNoise,vP.xz*.0043+.3);
 float dist=length(vViewPosition); float near=1.-smoothstep(20.,90.,dist);
 vec3 c=mix(vec3(.15,.149,.146),vec3(.205,.2,.19),k>8.5?.85:k>6.5?.55:k<2.5?.45:.15); c*=.8+.3*n2.b+.16*n3.g;
 vec2 q0=vP.xz*.62,q1=(vP.xz*mat2(.8,-.6,.6,.8))*.09; float pt=smoothstep(.42,.58,n3.b*.6+n2.g*.4); float dk=1.-smoothstep(60.,220.,dist); vec3 da=mix(det(0,q0),det(7,q0*1.3),k<6.5?.75*pt+.2:.35*pt); vec3 db=det(1,q1); gR=mix(dnr(0,q0),dnr(7,q0*1.3),k<6.5?.6:.3);
 c*=mix(vec3(1.),da,dk*.5)*mix(vec3(1.),mix(vec3(1.),db,.42),dk);
 float patchE=abs(fract(n3.g*3.+n2.b*.6)-.5); c*=mix(1.,.7,smoothstep(.485,.5,patchE)*step(5.5,k)*dk);
 c*=1.-(1.-smoothstep(0.,40.,n2.a*255.))*.22*step(3.,k);
 float lw=(2.*hw-1.4)/max(lanes,1.); if(k<8.5){float q=abs(fract((x+hw-.7)/lw)-.5); c*=1.-.1*(1.-smoothstep(.12,.3,abs(q-.25)));}
 float gut=0.; if(k>4.5&&k<8.5&&vC.x<1.5){ float ex=hw-abs(x); gut=1.-smoothstep(.42,.45,ex); if(gut>0.&&dist<160.){ vec3 cc=vec3(.3,.29,.265)*det(2,vP.xz*.5)*(.8+.4*n2.g); float ce=fract(v/.6); cc*=mix(1.,.35,(1.-smoothstep(.0,.03,min(ce,1.-ce)))*near); float sl=step(.12,ex)*step(ex,.32)*step(.42,fract(v/.6*5.))*step(.72,fract(v/2.4)); cc*=1.-.75*sl*near; c=mix(c,cc,gut); gR.z=mix(gR.z,.85,gut);} }
 { float mc=floor(v/37.); vec2 mp=vec2(x-(fract(mc*.618+hw)*1.2-.6)*hw*.8,mod(v,37.)-18.); float md=length(mp); if(k<8.5&&k>-.5&&md<.42&&dist<70.){ float rg=step(.37,md)*step(md,.4); float gr=step(.5,fract((mp.x+mp.y)*9.))*step(.5,fract((mp.x-mp.y)*9.)); c=mix(vec3(.075,.07,.066),vec3(.15,.14,.13),gr*step(md,.33)); c*=1.-.6*rg; gR=vec3(gR.xy*.3,.5); } }
 if(k>9.5){ vec2 b=vP.xz*vec2(2.5,5.); c=mix(vec3(.33,.28,.25),vec3(.4,.38,.35),n1.g)*(.8+.2*step(.08,fract(b.x+.5*floor(b.y)))*step(.1,fract(b.y))); }
 float a0=v-ta,b0=len-tb-v; float ins=step(0.,a0)*step(0.,b0); float wh=0.,ye=0.,rd=0.; float wear=.55+.45*smoothstep(.25,.6,n1.g*.5+n2.g*.5);
 if(k<8.5&&k>-.5){
  float cl=max(sa*step(a0,5.2),sb*step(b0,5.2)); float mid=ins*(1.-step(.5,cl));
  if(k<6.5){ wh=max(wh,ln(abs(x)-(hw-(k<2.5?1.2:.55)),.075)*mid); }
  if(k<2.5&&one>.5){ float l=ln(x+(hw-1.2),.09)*mid; ye=max(ye,l); wh*=1.-step(x,0.); }
  if(k>2.5&&k<5.5) rd=ln(abs(x)-(hw-.12),.06)*ins;
  if(one<.5){ if(k<5.5) ye=max(ye,max(ln(x-.14,.055),ln(x+.14,.055))*mid); else if(k<6.5) ye=max(ye,ln(x,.06)*step(fract(v/8.),.5)*mid); }
  for(float i=1.;i<7.;i++){ if(i>=lanes) break; float px=-hw+.7+lw*i; if(one<.5&&abs(i*2.-lanes)<.5) continue; if(k<6.5) wh=max(wh,ln(x-px,.06)*step(fract(v/10.),.4)*mid*step(1.5,lanes)); }
  if(k<7.5){
   float z=step(abs(x),hw-.5)*step(fract(x/.9),.5);
   if(sb>.5&&len>22.){ wh=max(wh,bx(b0,.7,3.5)*z); float side=one>.5?1.:step(.1,x); wh=max(wh,bx(b0,4.5,4.9)*side*step(abs(x),hw-.5)); if(k<5.5&&side>.5){ float bo=max(bx(b0,8.9,9.1),max(ln(x-(one>.5?-hw+.8:.5),.08),ln(x-hw+.8,.08))*bx(b0,4.5,9.1)); wh=max(wh,bo*step(abs(x),hw-.6)); } }
   if(sa>.5&&len>22.){ wh=max(wh,bx(a0,.7,3.5)*z); if(one<.5){ float side=step(x,-.1); wh=max(wh,bx(a0,4.5,4.9)*side*step(abs(x),hw-.5)); if(k<5.5&&side>.5){ float bo=max(bx(a0,8.9,9.1),max(ln(x+.5,.08),ln(x+hw-.8,.08))*bx(a0,4.5,9.1)); wh=max(wh,bo*step(abs(x),hw-.6)); } } }
  }
 }
 c=mix(c,vec3(.72,.71,.68),wh*wear*mix(1.,.72+.4*da.r*.7,.8)); c=mix(c,vec3(.78,.5,.06),ye*wear*(1.-wh)); c=mix(c,vec3(.6,.07,.05),rd*wear); gM=max(wh,ye);
 float pud=smoothstep(.55,.75,n3.b*.6+n2.g*.4)*uWet; c*=mix(1.,.55,uWet); gR.xy*=1.-pud*.96; diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(clamp(gR.z*1.05-.18*gM,.45,1.),mix(.3,.03,pud),uWet);").replace("#include <normal_fragment_maps>","normal=flatN(normal,gR.xy,1.-smoothstep(12.,70.,length(vViewPosition)));")},"road"),En.solid=so(new be({vertexColors:!0,roughness:.78,metalness:.03}),M=>{M.vertexShader=`varying vec3 vP; varying vec3 vN0;
`+M.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vP=position; vN0=abs(normal);`),M.fragmentShader=ro+`varying vec3 vP; varying vec3 vN0;
`+M.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 vec2 qs=vN0.y>.6?vP.xz:vec2(vP.x+vP.z,vP.y); vec4 a1=texture2D(uNoise,qs*.9),a2=texture2D(uNoise,qs*vec2(.35,.08)); diffuseColor.rgb*=(.78+.3*a1.r*.5+.3*a1.g)*(1.-.28*smoothstep(.45,.9,a2.g));`)},"solid"),En.metal=new be({vertexColors:!0,roughness:.4,metalness:.5}),En.wire=new zr({color:1382170,transparent:!0,opacity:.85,depthWrite:!1}),En.wire.onBeforeCompile=M=>{M.vertexShader=`varying float vZ;
`+M.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vZ=-mvPosition.z;`),M.fragmentShader=`varying float vZ;
`+M.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a*=1.-smoothstep(35.,170.,vZ); if(diffuseColor.a<.02) discard;
#include <opaque_fragment>`)};let x=[...new Set(U.pois.filter(M=>M[4]).sort((M,b)=>Math.hypot(M[2],M[3])-Math.hypot(b[2],b[3])).map(M=>M[0]))],[d,v]=Gg(x);yp=v;let[_,y]=Wg();fx=y;let w=M=>{let b=ue.tier?M:cx(M);return so(new be({map:b,roughness:.45,side:Ve}),E=>{E.fragmentShader=ro+E.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*(uNight*.62+.04);")},"sign")};En.sign=w(d),En.blade=w(_),Gw(),Hw(),Ww(l,u),qw(),Yw(),$w();for(let M of U.pois)if(M[4]){let b=nr(Math.floor((M[4][0]-U.x0)/U.ch),Math.floor((M[4][1]-U.z0)/U.ch));(b.poi||=[]).push(M)}}function Vw(n){let t=es.source.version,e=es.clone();e.source.version=t,e.repeat.set(1/U.nc,1/U.nc),e.offset.set(n.i/U.nc,1-(n.j+1)/U.nc);let i=!!U.open,s=so(new be({map:e,roughness:1,metalness:0}),r=>{Object.assign(r.uniforms,{uGC:He.gc,uGN:He.gn}),r.vertexShader=(i?`#define OPN
attribute vec3 rc; varying vec3 vRC;
`:"")+`attribute float rf; varying float vR; varying vec3 vP;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vP=position;vR=rf;`+(i?"vRC=rc;":"")),r.fragmentShader=(i?`#define OPN
varying vec3 vRC;
`:"")+ro+dx+`varying vec3 vP;varying float vR; vec3 gR;
`+r.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 #ifdef OPN
 if(vR>.5) diffuseColor.rgb=vRC;
 #endif
 float lum=dot(diffuseColor.rgb,vec3(.3,.59,.11)); diffuseColor.rgb=mix(vec3(lum),diffuseColor.rgb,1.06)*1.1+.003;
 float dist=length(vViewPosition); float nr=1.-smoothstep(70.,260.,dist),n1=1.-smoothstep(14.,95.,dist); vec4 a=texture2D(uNoise,vP.xz*.43),b=texture2D(uNoise,vP.xz*.061); vec3 ph=mix(diffuseColor.rgb,texture2D(map,vMapUv,3.2).rgb*1.1,nr);
 #ifdef OPN
 if(vR>.5) ph=diffuseColor.rgb;
 #endif
 float pl=dot(ph,vec3(.3,.59,.11)); { float hi=vR>.5?.17:.3, sp=vR>.5?.17:.24; /* \u4EAE\u5C4B\u9802\u58D3\u9AD8\u5149\uFF0C\u907F\u514D\u904E\u66DD\u6210\u767D\u584A */ float l0=max(dot(diffuseColor.rgb,vec3(.3,.59,.11)),.001); diffuseColor.rgb*=l0<hi?1.:(hi+sp*(1.-exp(-(l0-hi)/.32)))/l0; ph*=pl<hi?1.:(hi+sp*(1.-exp(-(pl-hi)/.32)))/pl; pl=dot(ph,vec3(.3,.59,.11)); if(vR>.5){ float gm=.74+.4*b.g+.16*(b.r-.5); diffuseColor.rgb*=gm; ph*=gm; } }
 gR=vec3(0.,0.,.95); vec2 q=vP.xz*.42; if(dist<260.){ if(vR>.5){ bool mt=fract(vR*.37)>.55; vec2 rq=vP.xz*(mt?.3:.24); vec3 d0=mt?det(5,rq):det(4,rq); gR=mt?dnr(5,rq):dnr(4,rq); diffuseColor.rgb=ph*mix(vec3(1.),d0,nr*.62); if(!mt) diffuseColor.rgb*=mix(1.,.75+.5*b.g,nr); }
  else { float gr=smoothstep(.012,.05,ph.g-max(ph.r*1.0,ph.b*1.06)+(a.g-.5)*.015)*(1.-smoothstep(.2,.34,pl)); float so=(1.-gr)*smoothstep(.02,.07,ph.r-ph.b)*smoothstep(.35,.6,b.g); vec3 dg=det(3,q*1.4)*.62*mix(vec3(1.),det(3,q*.31),.5),dp=det(2,q*1.2),dm=det(6,q); dm=mix(vec3(dot(dm,vec3(.45,.45,.1))),min(dm,vec3(1.6)),.2); vec3 gc=vec3(.075,.105,.036)*dg*vec3(.55,1.,.62)*1.5; ph=mix(ph,mix(vec3(pl),ph,.45),nr); vec3 g2=mix(ph*(min(pl,.16)/max(pl,.01))*dg,gc*(.5+pl*4.),.6);
   float hl=clamp(pl,.12,.24); vec3 hard=mix(vec3(hl)*vec3(1.04,1.,.93),ph*(hl/max(pl,.01)),.2)*mix(vec3(1.),dp,.75)*(.78+.44*b.g); vec3 soil=mix(vec3(dot(ph,vec3(.333))),ph,.6)*(clamp(pl,.07,.17)/max(pl,.01))*mix(vec3(1.),dm,.7); vec3 near=mix(mix(hard,soil,so),g2,gr); gR=mix(mix(dnr(2,q*1.2),dnr(6,q),so),dnr(3,q*1.4),gr); diffuseColor.rgb=mix(ph,near,nr*.92); } diffuseColor.rgb*=mix(1.,.8+.4*b.g,n1*.6); }
 diffuseColor.rgb*=mix(1.,.62,uWet);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(clamp(gR.z,.5,1.),.42,uWet);").replace("#include <normal_fragment_maps>","normal=flatN(normal,gR.xy,1.-smoothstep(14.,90.,length(vViewPosition)));")},"ground");return s.userData.base=e,s}function Hw(){let n=U.nc*2,t=[],e=[],i=[],s=U.ch/2,r=[];for(let l=0;l<=n;l++)for(let u=0;u<=n;u++){let f=U.x0+u*s,p=U.z0+l*s,h=1e9;for(let[m,g]of[[0,0],[s*.5,0],[-s*.5,0],[0,s*.5],[0,-s*.5]])h=Math.min(h,$t(f+m,p+g));t.push(f,h-5,p),e.push(u/n,1-l/n)}for(let l=0;l<n;l++)for(let u=0;u<n;u++){let f=l*(n+1)+u;i.push(f,f+n+1,f+1,f+1,f+n+1,f+n+2)}let o=new de;o.setAttribute("position",new Pt(t,3)),o.setAttribute("uv",new Pt(e,2)),o.setIndex(i),o.computeVertexNormals();let a=so(new be({map:es,roughness:1}),l=>{l.fragmentShader=ro+l.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 float lum=dot(diffuseColor.rgb,vec3(.3,.59,.11)); diffuseColor.rgb=mix(vec3(lum),diffuseColor.rgb,1.06)*1.1;`)},"far");bi.add(new ie(o,a));let c=new ie(new Rc(5300,3e4,64,1),new be({color:5070661,roughness:1}));c.rotation.x=-Math.PI/2,c.position.y=-95,bi.add(c)}function Gw(){let n=[],t=[];for(let r of U.water){let o=r.r.map(u=>new Bt(u[0],u[1])),a=r.h.filter(u=>u.length>2).map(u=>u.map(f=>new Bt(f[0],f[1])));As.isClockWise(o)&&o.reverse(),a.forEach(u=>{As.isClockWise(u)||u.reverse()});let c=n.length/3,l=[...o,...a.flat()];for(let u of l)n.push(u.x,r.y,u.y);for(let u of As.triangulateShape(o,a))t.push(c+u[0],c+u[2],c+u[1])}let e=new de;e.setAttribute("position",new Pt(n,3)),e.setAttribute("normal",new Pt(n.map((r,o)=>o%3===1?1:0),3)),e.setIndex(t);let i=so(new be({color:2769464,roughness:.07,metalness:.1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),r=>{r.vertexShader=`varying vec3 vP;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vP=position;`),r.fragmentShader=ro+`varying vec3 vP;
`+r.fragmentShader.replace("#include <normal_fragment_maps>","vec2 q=vP.xz*.035; vec3 wn=texture2D(uNoise,q+uTime*.006).rgb+texture2D(uNoise,q*1.7-uTime*.009).rgb-1.; float fd=1.-smoothstep(60.,700.,length(vViewPosition)); normal=normalize(normal+(viewMatrix*vec4(wn.g*.16*fd,0.,wn.b*.16*fd,0.)).xyz);")},"water"),s=new ie(e,i);s.receiveShadow=!0,bi.add(s)}var Gu=[],vp=[420,420,420],mx=9e3;function Ww(n,t){let e=(l,u,f)=>[(l%4+.004+u*.992)/4,(Math.floor(l/4)+1-(.004+f*.992))/5],i=l=>{l.fragmentShader=l.fragmentShader.replace("#include <normal_fragment_begin>","float faceDirection=1.; vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;").replace("#include <map_fragment>","vec4 lc=texture2D(map,vMapUv); vec2 ts=vec2(textureSize(map,0)); vec2 dx_=dFdx(vMapUv)*ts,dy_=dFdy(vMapUv)*ts; float ml=max(0.,.5*log2(max(dot(dx_,dx_),dot(dy_,dy_)))); lc.a*=1.+ml*.28; lc.rgb=pow(lc.rgb,vec3(.8))*vec3(1.35,1.42,1.15); diffuseColor*=lc;")},s=l=>new be({map:n,roughness:.72,side:Ve,alphaTest:.42,vertexColors:!0,...l}),r=s({alphaToCoverage:ue.tier>0}),o=s({alphaToCoverage:ue.tier>0}),a=new be({map:n,roughness:.92});r.onBeforeCompile=l=>{l.uniforms.uTime=He.time,l.vertexShader=`uniform float uTime;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float ph=instanceMatrix[3].x*.3+instanceMatrix[3].z*.2; float hh=max(0.,position.y-2.); transformed.x+=(sin(uTime*1.3+ph+position.y)*.035+sin(uTime*3.7+position.x*3.+ph)*.012)*hh; transformed.z+=(cos(uTime*1.1+ph)*.03+cos(uTime*4.1+position.z*3.)*.012)*hh;`),i(l),l.fragmentShader=l.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS > 0
 reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(.9,1.05,.45)*directionalLights[0].color*pow(max(dot(-geometryViewDir,directionalLights[0].direction),0.),3.)*.16+diffuseColor.rgb*vec3(.8,1.,.4)*directionalLights[0].color*.05;
#endif`)},o.onBeforeCompile=i,o.customProgramCacheKey=()=>"treef",r.customProgramCacheKey=()=>"treen";let c=(l,u,f,p,h)=>{let m=new de;return m.setAttribute("position",new Pt(l,3)),m.setAttribute("normal",new Pt(u,3)),m.setAttribute("uv",new Pt(f,2)),p&&m.setAttribute("color",new Pt(p,3)),m.setIndex(h),m};t.forEach((l,u)=>{let f=zu(11+u),p=[],h=[],m=[],g=[],x=[],[d,v,_]=l.c,y=l.cs*.56,w=1e9,M=0;for(let Y of l.cards)w=Math.min(w,Y[1]),M=Math.max(M,Y[1]);l.cards.forEach(([Y,rt,at],zt)=>{let Nt=Y-d,J=(rt-v)*1.1,Q=at-_,yt=Math.hypot(Nt,J,Q)||1,Ut=Math.atan2(Nt,Q)+(f()-.5)*1.9,Rt=(f()-.5)*.9-J/yt*.5,pe=[Math.cos(Ut)*y,0,-Math.sin(Ut)*y],an=[Math.sin(Ut)*Math.sin(Rt)*y,Math.cos(Rt)*y,Math.cos(Ut)*Math.sin(Rt)*y],D=p.length/3,Ue=6*u+2+zt%3,ne=.62+.38*Math.min(1,yt/(M-w)*1.5)*(.6+.4*(rt-w)/(M-w+.01)),Kt=f()<.5?-1:1;for(let[At,Ae]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let Tt=[Y+pe[0]*At+an[0]*Ae,rt+an[1]*Ae,at+pe[2]*At+an[2]*Ae];p.push(...Tt);let se=[Tt[0]-d,Tt[1]-v+1.2,Tt[2]-_],Je=Math.hypot(...se)||1;h.push(se[0]/Je,se[1]/Je,se[2]/Je),m.push(...e(Ue,(At*Kt+1)/2,(Ae+1)/2)),g.push(ne,ne,ne)}x.push(D,D+1,D+2,D,D+2,D+3)});let b=c(p,h,m,g,x),E=[],S=[],T=[];for(let Y of l.V)E.push(Y[0],Y[1],Y[2]),S.push(Y[3],Y[4],Y[5]),T.push(...e(6*u+5,Y[6],Y[7]));let R=c(E,S,T,null,l.I),L=[],N=[],B=[],k=[],G=[],j=l.far/2;for(let[Y,rt]of[[0,6*u],[Math.PI/2,6*u+1]]){let at=L.length/3;for(let[zt,Nt]of[[-1,0],[1,0],[1,1],[-1,1]]){L.push(Math.cos(Y)*zt*j,Nt*l.far-.01*l.far,-Math.sin(Y)*zt*j),N.push(Math.cos(Y)*zt*.45,.75,-Math.sin(Y)*zt*.45),B.push(...e(rt,(zt+1)/2,Nt));let J=.7+.3*Nt;k.push(J,J,J)}G.push(at,at+1,at+2,at,at+2,at+3)}let q=new kn(b,r,vp[u]),st=new kn(R,a,vp[u]),ft=new kn(c(L,N,B,k,G),o,mx);q.customDepthMaterial=new Qo({depthPacking:Su,map:n,alphaTest:.4,side:Ve}),q.castShadow=q.receiveShadow=st.castShadow=st.receiveShadow=!0;for(let Y of[q,st,ft])Y.frustumCulled=!1,Y.count=0,bi.add(Y);Gu.push({near:q,trunk:st,far:ft,a:0,b:0})})}var lx=1e9,hx=1e9,va=new qt,Xu=new pn,qu=new F,Yu=new F,gx=new F(0,1,0),Kc=new Ht;function Xw(n,t){if(Math.hypot(n-lx,t-hx)<10)return;lx=n,hx=t;let e=yn.trees,i=yn.treesFar,s=Math.ceil(i/U.ch),r=Math.floor((n-U.x0)/U.ch),o=Math.floor((t-U.z0)/U.ch),a=[];for(let c of Gu)c.a=c.b=0;for(let c=r-s;c<=r+s;c++)for(let l=o-s;l<=o+s;l++){let u=U.chunks.get(c*100+l);u&&u.t.length&&a.push([Math.hypot(u.x-n,u.z-t),u])}a.sort((c,l)=>c[0]-l[0]);for(let[,c]of a)for(let l=0;l<c.t.length;l+=2){let u=c.t[l],f=c.t[l+1],p=Math.hypot(u-n,f-t);if(p>i)continue;let h=((u*73.1+f*37.7)%1+1)%1,m=.62+h*.6;if(p>450&&h>.42)continue;let g=Gu[(h*977|0)%3];qu.set(u,$t(u,f)-.06,f),Xu.setFromAxisAngle(gx,h*40),Yu.set(m*(.9+h*.3),m,m*(.9+h*.3)),va.compose(qu,Xu,Yu);let x=.8+h*7.3%1*.4;Kc.setRGB(x*(.95+h*.15),x,x*.92),p<e&&g.a<vp[0]?(g.near.setMatrixAt(g.a,va),g.trunk.setMatrixAt(g.a,va),g.near.setColorAt(g.a++,Kc)):g.b<mx&&(g.far.setMatrixAt(g.b,va),g.far.setColorAt(g.b++,Kc))}for(let c of Gu){c.near.count=c.trunk.count=c.a,c.far.count=c.b;for(let l of[c.near,c.trunk,c.far])l.instanceMatrix.clearUpdateRanges(),l.instanceMatrix.addUpdateRange(0,l.count*16),l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.clearUpdateRanges(),l.instanceColor.addUpdateRange(0,l.count*3),l.instanceColor.needsUpdate=!0)}}function qw(){let n=new An,t=Ie("#6a645c"),e=Ie("#8d8a86"),i=Ie("#4c4843"),s=0;for(let o of U.rails)for(let a=0;a<o.length-1;a++){let[c,l]=o[a],[u,f]=o[a+1],p=Math.hypot(u-c,f-l)||1,h=(u-c)/p,m=(f-l)/p,g=$t(c,l)+.16,x=$t(u,f)+.16,d=(v,_,y,w)=>n.quad([c-m*(v+_),g+y,l+h*(v+_)],[u-m*(v+_),x+y,f+h*(v+_)],[u-m*(v-_),x+y,f+h*(v-_)],[c-m*(v-_),g+y,l+h*(v-_)],w);d(0,1.9,0,t),d(.53,.05,.16,e),d(-.53,.05,.16,e);for(let v=0;v<p;v+=1.4)n.box(c+h*v,g+(x-g)*v/p+.02,l+m*v,2.1,.05,.22,Math.atan2(h,m),i);if(s+=p,s>45){s=0;let v=c-m*2.8,_=l+h*2.8;n.box(v,g-.3,_,.22,7.2,.22,0,Ie("#7d8486")),n.box(c-m*1.4,g+6,l+h*1.4,3,.1,.1,Math.atan2(-h,-m),Ie("#7d8486"))}}let r=new ie(n.geo(),En.solid);r.receiveShadow=!0,bi.add(r)}function Yw(){let n=new An,t=Ie("#9aa0a2"),e=38;for(let[a,c]of U.towers){if(Math.hypot(a,c)>5300)continue;let l=$t(a,c)-.5,u=f=>3.6*(1-f/e*.82);for(let f=0;f<6;f++){let p=f*e/6,h=(f+1)*e/6,m=u(p),g=u(h);for(let[x,d]of[[1,1],[-1,1],[-1,-1],[1,-1]]){let v=x===d?-x:x,_=x===d?d:-d,y=(w,M,b)=>{n.quad([w[0]-b,w[1],w[2]],[w[0]+b,w[1],w[2]],[M[0]+b,M[1],M[2]],[M[0]-b,M[1],M[2]],t),n.quad([w[0],w[1],w[2]+b],[w[0],w[1],w[2]-b],[M[0],M[1],M[2]-b],[M[0],M[1],M[2]+b],t)};y([a+x*m,l+p,c+d*m],[a+x*g,l+h,c+d*g],.13),y([a+x*m,l+p,c+d*m],[a+v*g,l+h,c+_*g],.06)}}for(let f of[25,30,35])n.box(a,l+f,c,13,.3,.5,0,t)}let i=En.solid.clone();i.side=Ve,bi.add(new ie(n.geo(),i));let s=[];for(let a of U.plines)for(let c=0;c<a.length-1;c++){let[l,u]=a[c],[f,p]=a[c+1],h=Math.hypot(f-l,p-u);if(h>900)continue;let m=$t(l,u),g=$t(f,p);for(let x of[25,30,35])for(let d of[-6,6])for(let v=0;v<8;v++){let _=y=>[l+(f-l)*y+d,m+(g-m)*y+x-4*y*(1-y)*h*.03,u+(p-u)*y];s.push(..._(v/8),..._((v+1)/8))}}let r=new de;r.setAttribute("position",new Pt(s,3));let o=new zr({color:3159098,transparent:!0,opacity:.55});bi.add(new Js(r,o))}function $w(){let n=new An,t=Ie("#70787a"),e=Ie("#1c1f20"),i={};for(let r of U.sigs.values())for(let o of r.nodes)for(let a of o.e){let c=U.nodes[a.a===o.i?a.b:a.a];if(a.k>7||a.len<22||c.sig===o.sig)continue;let l=a.b===o.i;if(a.one&&!l)continue;let u=l?a.len-Math.max(a.tb,2)-.2:Math.max(a.ta,2)+.2,f=l?1:-1;Qe(a,u,f*(a.w/2+.6),i);let p=i.dx*f,h=i.dz*f,m=$t(i.x,i.z)+i.o,g=a.w>8,x=g?Math.min(a.w*.42,5.5):1.2,d=Math.atan2(p,h);n.cyl(i.x,m-.3,i.z,.11,.08,6.3,6,t),n.box(i.x+h*x/2,m+5.8,i.z-p*x/2,x,.1,.1,d,t);let v=i.x+h*x,_=i.z-p*x;n.box(v,m+5.45,_,1.25,.46,.24,d,e),Iu(i.x,i.z,.15,m,6),Hu.push({id:r.id,dx:p,dz:h,x:v-p*.15,y:m+5.68,z:_-h*.15,yaw:d+Math.PI,rx:h,rz:-p,st:-1})}let s=new ie(n.geo(),En.solid);s.castShadow=!0,bi.add(s),io=new kn(new wc(.16,12),new ws({toneMapped:!1}),Hu.length*3),io.frustumCulled=!1,Hu.forEach((r,o)=>{for(let a=0;a<3;a++)qu.set(r.x+r.rx*(a-1)*.39,r.y,r.z+r.rz*(a-1)*.39),Xu.setFromAxisAngle(gx,r.yaw),Yu.set(1,1,1),va.compose(qu,Xu,Yu),io.setMatrixAt(o*3+a,va),io.setColorAt(o*3+a,Kc.set(1118481))}),bi.add(io)}var Zw=[[663312,2760967,2754823],[1638266,16761370,16722460]],gp=0;function Jw(n){if(n-gp<.25&&n>gp)return;gp=n;let t=!1;Hu.forEach((e,i)=>{let s=da(e.id,e.dx,e.dz,n);if(s!==e.st){e.st=s,t=!0;for(let r=0;r<3;r++)io.setColorAt(i*3+r,Kc.set(Zw[s===r?1:0][r]))}}),t&&(io.instanceColor.needsUpdate=!0)}function Kw(n,t,e,i,s){for(let[r,o,a]of[[0,t,1],[0,i,-1],[2,e,1],[2,s,-1]]){let c=[];for(let l=0;l<n.length;l++){let u=n[l],f=n[(l+1)%n.length],p=(u[r]-o)*a,h=(f[r]-o)*a;if(p>=0&&c.push(u),p>=0!=h>=0){let m=p/(p-h);c.push([u[0]+(f[0]-u[0])*m,u[1],u[2]+(f[2]-u[2])*m])}}if(n=c,!n.length)break}return n}function jw(n){let t=U.g,e=U.nc*t+1,i=U.x0+n.i*U.ch,s=U.z0+n.j*U.ch,r=i+U.ch,o=s+U.ch,a=[],c=[],l=[],u=[],f=[],p=[],h=d=>((d/255+.055)/1.055)**2.4,m=(d,v)=>U.H[Math.min(Math.max(v,0),e-1)*e+Math.min(Math.max(d,0),e-1)];for(let d=0;d<=t;d++)for(let v=0;v<=t;v++){let _=n.i*t+v,y=n.j*t+d,w=m(_-1,y)-m(_+1,y),M=m(_,y-1)-m(_,y+1),b=Math.hypot(w,2*U.cell,M);a.push(i+v*U.cell,m(_,y),s+d*U.cell),c.push(w/b,2*U.cell/b,M/b),l.push(v/t,1-d/t),f.push(0),U.open&&p.push(0,0,0)}for(let d=0;d<t;d++)for(let v=0;v<t;v++){let _=d*(t+1)+v;u.push(_,_+t+1,_+1,_+1,_+t+1,_+t+2)}for(let d of n.r){let v=Bg(d),_=U.open&&d.col.map(h),y=d.x0<i||d.x1>r||d.z0<s||d.z1>o;for(let w=0;w<v.length;w+=3){let M=[0,1,2].map(E=>[d.p[v[w+E]*2],d.top,d.p[v[w+E]*2+1]]);if((M[1][2]-M[0][2])*(M[2][0]-M[0][0])-(M[1][0]-M[0][0])*(M[2][2]-M[0][2])<0&&M.reverse(),y&&(M=Kw(M,i,s,r,o),M.length<3))continue;let b=a.length/3;for(let E of M)a.push(...E),c.push(0,1,0),l.push((E[0]-i)/U.ch,1-(E[2]-s)/U.ch),f.push(1+d.seed%50),_&&p.push(..._);for(let E=1;E<M.length-1;E++)u.push(b,b+E,b+E+1)}}let g=new de;g.setAttribute("position",new Pt(a,3)),g.setAttribute("normal",new Pt(c,3)),g.setAttribute("uv",new Pt(l,2)),g.setAttribute("rf",new Pt(f,1)),U.open&&g.setAttribute("rc",new Pt(p,3)),g.setIndex(u),n.gm=Vw(n);let x=new ie(g,n.gm);return x.receiveShadow=!0,x.castShadow=!0,x}var Wu={1:["#f3f0e8","#efe6d4","#e2d6c4","#d9dcdc","#e9d3c2","#cfd8d6","#dcc7b0","#f0ead8","#c9c4ba","#d8b9a6","#e6e3dc"],2:["#efe7da","#dccab6","#d3d6d6","#e2cdbb","#c8b8a6","#eceae4"],4:["#e8ddcc","#d8c4ae","#cdd0d0","#e4d6c6","#b9a694","#dcd8d0"],3:["#f0f2f2","#dfe8ec","#cfdde4","#e6e6de","#c9d8cc","#d8d2c4"],8:["#cfd6d6","#bcc9c4","#c9c2b4","#b7c3cc","#d8d4ca","#c2a890"],6:["#f4ead8","#efe0d0","#e4e6e0"],7:["#e6eaec","#d6dde0"],5:["#ffffff"]};for(let n in Wu)Wu[n]=Wu[n].map(Ie);function Qw(n){let t=n.seed,e=Pe;switch(n.t){case 1:return[[e.TILE_A,e.TILE_B,e.WASH,e.BALC,e.TILE_C,e.OLD,e.TILE_C,e.MODERN][t%8],e.PLAIN];case 2:return[[e.BALC,e.APT,e.TILE_A,e.TILE_C,e.MODERN][t%5],e.PLAIN];case 4:return[[e.APT,e.APT,e.BALC][t%3],e.APTG];case 3:return[e.METAL,e.METAL_W];case 8:return[e.METAL,e.METAL];case 6:return[e.SCHOOL,e.SCHOOL];case 7:return[e.GLASS,e.SHOP];default:return[e.TEMPLE,e.TEMPLE]}}function t2(n){let t=0;for(let h of n.b)t+=h.m*(h.par?2:1);let e=new Float32Array(t*12),i=new Int8Array(t*12),s=new Float32Array(t*8),r=new Float32Array(t*16),o=new Uint8Array(t*12),a=new Uint32Array(t*6),c=0,l=(h,m,g,x,d,v,_,y,w,M,b,E,S,T,R,L,N,B)=>{let k=c*12,G=c*4;e.set([h,d,m,g,d,x,g,v,x,h,v,m],k);for(let j=0;j<4;j++)i[k+j*3]=_*127,i[k+j*3+2]=y*127,o[k+j*3]=N[0]*255,o[k+j*3+1]=N[1]*255,o[k+j*3+2]=N[2]*255,r.set([S,T,R,L],c*16+j*4);s.set([w,b,M,b,M,E,w,E],c*8),a.set(B?[G,G+1,G+2,G,G+2,G+3]:[G,G+2,G+1,G,G+3,G+2],c*6),c++};for(let h of n.b){let[m,g]=Qw(h),x=Wu[h.t],d=x[(h.seed*7+h.id)%x.length],v=h.t===3?Math.max(4,h.h/Math.max(1,Math.round(h.h/5))):3.3,_=Math.max(1,Math.round((h.h-h.par)/v)),y=h.h-h.par,w=_*(h.h/y),M=h.t===4?5.2:h.t===3?6:4.2;for(let b=0;b<h.m;b++){let E=(b+1)%h.m,S=h.p[b*2],T=h.p[b*2+1],R=h.p[E*2],L=h.p[E*2+1],N=R-S,B=L-T,k=Math.hypot(N,B);if(k<.05)continue;let G=B/k,j=-N/k,q=h.f[b],st=(h.id*31+b*17)%100,ft=m,Y=g,rt=Math.max(1,Math.round(k/M));k<1.8?(ft=h.t===3||h.t===8?Pe.METAL:Pe.PLAIN,Y=ft,rt=k/M):h.t===1||h.t===2?q===2?Y=st<24?Pe.SHOP:st<42?Pe.SHOP_B:st<58?Pe.SHOP_C:st<72?Pe.SHUT:st<86?Pe.SHUT_B:Pe.GRILLE:q===1?Y=st<12?Pe.SHUT_B:st<24?Pe.SHUT:st<60?Pe.HOUSE:st<88?Pe.GRILLE:Pe.SHOP:st<(k>9?48:20)?(ft=h.seed%2?Pe.PLAIN_T:Pe.PLAIN,st%2&&(Y=ft)):Y=st%3?Pe.HOUSE:ft:h.t===3?(Y=q&&k>6?Pe.FDOOR:st<45?Pe.METAL:Pe.METAL_W,st>60&&(ft=Pe.METAL_W)):h.t===8&&q?Y=st<30?Pe.SHUT:st<60?Pe.SHUT_B:Pe.HOUSE:h.t===5&&!q&&st<60&&(ft=Y=Pe.PLAIN);let at=(h.lo-h.base)/y*_;l(S,T,R,L,h.lo,h.wall,G,j,0,rt,at,w,ft,Y,h.seed,h.t===5?.4:1,d,!1),h.par&&l(S-G*.18,T-j*.18,R-G*.18,L-j*.18,h.top,h.wall,-G,-j,0,k/4,2.2,2.45,Pe.PLAIN,Pe.PLAIN,h.seed,1,d,!0)}}let u=new de,f=(h,m,g,x)=>u.setAttribute(h,new ye(m.subarray(0,c*4*g),g,x));f("position",e,3),f("normal",i,3,!0),f("uvw",s,2),f("dat",r,4),f("color",o,3,!0),u.setIndex(new ye(a.subarray(0,c*6),1));let p=new ie(u,En.wall);return p.castShadow=p.receiveShadow=!0,p}function e2(n){let t=[],e=[],i=[],s=[],r=[],o=new An,a=Ie("#a9a7a0"),c=Ie("#8b8982"),l=(p,h)=>{let m=p.P,g=p.n,x=0,d=0;if(h>0){let y=m[h*3]-m[h*3-3],w=m[h*3+1]-m[h*3-2],M=Math.hypot(y,w)||1;x+=y/M,d+=w/M}if(h<g-1){let y=m[h*3+3]-m[h*3],w=m[h*3+4]-m[h*3+1],M=Math.hypot(y,w)||1;x+=y/M,d+=w/M}let v=Math.hypot(x,d)||1,_=h>0&&h<g-1?Math.min(1.5,2/Math.max(v,.8)):1;return[-d/v*_,x/v*_]},u=(p,h)=>U.nodes[h?p.a:p.b].sig&&p.k<8&&U.nodes[p.a].sig!==U.nodes[p.b].sig?1:0;for(let p=0;p<n.s.length;p+=2){let h=n.s[p],m=n.s[p+1],g=h.w/2,x=t.length/3,[d,v]=l(h,m),[_,y]=l(h,m+1),w=m*3,M=ap[h.k]+Ps,b=[],E=g>5?4:2;for(let[S,T,R]of[[w,d,v],[w+3,_,y]])for(let L=0;L<=E;L++){let N=L/E*2-1,B=h.P[S]+T*g*N,k=h.P[S+1]+R*g*N,G=h.P[S+2],j=Math.min(1,G/1.2),q=$t(B,k)*(1-j)+$t(h.P[S],h.P[S+1])*j+G+M;t.push(B,q,k),b.push([B,q,k]),e.push(N*g,h.S[S/3],g,h.len),i.push(h.ta,h.tb,h.k,h.ln),s.push(h.one,u(h,1),u(h,0))}for(let S=0;S<E;S++){let T=x+S,R=T+E+1;r.push(T,T+1,R,T+1,R+1,R)}if(Math.max(h.P[w+2],h.P[w+5])>.35){let S=h.br||Math.min(h.P[w+2],h.P[w+5])>3,T=b[0],R=b[E+1],L=b[E],N=b[2*E+1],B=Y=>[Y[0],S?Y[1]-1.3:$t(Y[0],Y[2])-.6,Y[2]],k=(Y,rt=.95)=>[Y[0],Y[1]+rt,Y[2]];o.quad(B(T),B(R),k(R),k(T),a),o.quad(B(N),B(L),k(L),k(N),a);let G=(Y,rt,at)=>[Y[0]-at[0]*rt*.28,Y[1],Y[2]-at[1]*rt*.28],j=G(T,-1,[d,v]),q=G(R,-1,[_,y]),st=G(L,1,[d,v]),ft=G(N,1,[_,y]);if(o.quad(q,j,k(j),k(q),a),o.quad(st,ft,k(ft),k(st),a),o.quad(k(T),k(R),k(q),k(j),a),o.quad(k(st),k(ft),k(N),k(L),a),S&&(o.quad(B(L),B(N),B(R),B(T),c),m%3===1&&h.P[w+2]>3)){let Y=h.P[w],rt=h.P[w+1],at=$t(Y,rt),zt=T[1]-1.2,Nt=Ne(Y,rt,8,0);if(!Nt||Nt.e===h||U.edgeCells.get(Math.floor(Y/50)*4096+Math.floor(rt/50)).every(Q=>{if(Q.e.i===h.i||Q.o>2||Q.e.k>9)return!0;let yt=Q.X-Q.x,Ut=Q.Z-Q.z,Rt=Math.min(Math.max(((Y-Q.x)*yt+(rt-Q.z)*Ut)/(yt*yt+Ut*Ut||1),0),1);return Math.hypot(Q.x+yt*Rt-Y,Q.z+Ut*Rt-rt)>Q.e.w/2+1.4})){let Q=Math.atan2(-v,d);o.box(Y,at-.5,rt,Math.min(3.2,h.w*.35),zt-at-.6,1.6,Q,a),o.box(Y,zt-1.1,rt,h.w*.85,1.1,1.9,Q,a),Iu(Y,rt,1.3,at,4)}}}}for(let p=0;p<n.s.length;p+=2){let h=n.s[p],m=n.s[p+1];if(!(h.k>9))for(let[g,x]of[[U.nodes[h.a],m===0],[U.nodes[h.b],m===h.n-2]]){if(!x||g.dk||g.e.length<2)continue;g.dk=1;let d=0,v=9;for(let b of g.e)d=Math.max(d,b.w/2),v=Math.min(v,b.k);let _=[...g.e].sort((b,E)=>E.w-b.w);g.e.length>2&&(d=Math.min(d,_[1].w/2+1.5));let y=$t(g.x,g.z)+g.off+Ps-.008,w=t.length/3,M=(b,E)=>{t.push(b,g.off>.5?y:$t(b,E)+g.off+Ps-.008,E),e.push(0,0,d,0),i.push(0,0,Math.max(v,8.6)>8.6?v:v<7?-1:v,1),s.push(1,0,0)};M(g.x,g.z);for(let b=0;b<14;b++)M(g.x+Math.cos(b/14*6.2832)*d,g.z+Math.sin(b/14*6.2832)*d);for(let b=0;b<14;b++)r.push(w,w+1+(b+1)%14,w+1+b)}}for(let p=0;p<n.s.length;p+=2)U.nodes[n.s[p].a].dk=U.nodes[n.s[p].b].dk=0;let f=[];if(r.length){let p=new de;p.setAttribute("position",new Pt(t,3));let h=new Int8Array(t.length);for(let g=1;g<h.length;g+=3)h[g]=127;p.setAttribute("normal",new ye(h,3,!0)),p.setAttribute("rA",new Pt(e,4)),p.setAttribute("rB",new Pt(i,4)),p.setAttribute("rC",new Pt(s,3)),p.setIndex(r);let m=new ie(p,En.road);m.receiveShadow=!0,f.push(m)}if(!o.empty){let p=new ie(o.geo(),En.solid);p.castShadow=p.receiveShadow=!0,f.push(p)}return f}var $e={pole:"#a7a49b",dark:"#2a2d2f",steel:"#c9ced0",tank:"#d5d9da",cone:"#d86a28",wood:"#77604a",trans:"#7f8b8c",aw1:"#4f8f7f",aw2:"#4a6f9a",aw3:"#a24a3a",aw4:"#c9cdcd",white:"#e9e9e4",lamp:"#fff4d8"};for(let n in $e)$e[n]=Ie($e[n]);var ku=(n,t,e,i,s,r,o,a,c,l,u,f,p)=>{let h=n.p.length/3,m=a*r/2,g=c*r/2,x=f*u,d=p*u;for(let[v,_,y,w]of[[-1,0,2,1],[1,0,0,1],[1,1,0,3],[-1,1,2,3]])n.p.push(e+m*v+x,i+o*_,s+g*v+d),n.n.push(f,0,p),n.u.push(l[y],l[w]);n.i.push(h,h+1,h+2,h,h+2,h+3)};function n2(n){let t=new An,e={p:[],n:[],u:[],i:[]},i={p:[],n:[],u:[],i:[]},s=[],r=zu(n.k*77+3),o={};n.lamps=[],n.items=[];let a=!n.propsDone,c=(...m)=>a&&Iu(...m),l=(m,g)=>{for(let d of _i(m,g))if(Vn(d,m,g))return!1;let x=Ne(m,g,9,0);return!x||x.d>x.e.w/2+.1},u=()=>!1,f=new Set;for(let m=0;m<n.s.length;m+=2){let g=n.s[m];if(f.has(g)||g.k<1||g.k>9||g.br||(f.add(g),g.k===9&&g.len<60))continue;let x=g.k<=5,d=x?34:31,v=g.i*7%2?1:-1,_=null;for(let y=6+g.i%9,w=-1;y<g.len-3;y+=d)for(let M of x?g.one?[v]:[1,-1]:[v,-v]){if(!x&&w===y)break;if(Qe(g,y,M*(g.w/2+.45),o),o.o>.4){_=null;continue}if(nr(Math.floor((o.x-U.x0)/U.ch),Math.floor((o.z-U.z0)/U.ch))!==n||!l(o.x,o.z)){!x&&M!==v&&(_=null);continue}w=y;let b=$t(o.x,o.z),E=Math.atan2(o.dx,o.dz),S=o.dz*M,T=-o.dx*M;c(o.x,o.z,.18,b,8);{let R=r(),L={};if(R<.3&&y+3<g.len){Qe(g,y+2.2,M*(g.w/2+.5),L);let N=R<.06?"hydrant":R<.14?"ubox1":R<.2?"ubox2":R<.25?"bag":R<.28?"can":"barrier";l(L.x,L.z)&&L.o<.4&&(Qr(n,N,L.x,$t(L.x,L.z)+.02,L.z,E+(N==="barrier"?Math.PI/2:M>0?-Math.PI/2:Math.PI/2)),Wt[N].k==="s"&&c(L.x,L.z,Wt[N].r,$t(L.x,L.z),1.2))}}if(x)t.cyl(o.x,b-.3,o.z,.12,.07,8.8,12,$e.trans),t.box(o.x+S*1.1,b+8.4,o.z+T*1.1,2.4,.08,.08,E,$e.trans),t.box(o.x+S*2.1,b+8.3,o.z+T*2.1,.9,.1,.28,E,$e.lamp),n.lamps.push(o.x+S*2.1,b+8.2,o.z+T*2.1);else{t.cyl(o.x,b-.3,o.z,.17,.11,9.4,12,$e.pole);for(let L=0;L<4;L++)t.cyl(o.x,b+.5+L*.4,o.z,.178,.176,.2,12,L%2?Ie("#d8b41e"):$e.dark,!1);for(let L of[8.6,7.7])t.box(o.x,b+L,o.z,1.9,.09,.09,E,$e.steel);r()<.4&&(t.cyl(o.x+o.dx*.42,b+6.2,o.z+o.dz*.42,.27,.27,.85,14,$e.trans),r()<.5&&t.cyl(o.x-o.dx*.42,b+6.2,o.z-o.dz*.42,.27,.27,.85,14,$e.trans)),r()<.95&&(t.box(o.x+S*.7,b+5.6,o.z+T*.7,1.4,.06,.06,E,$e.steel),t.box(o.x+S*1.35,b+5.5,o.z+T*1.35,.6,.09,.22,E,$e.lamp),n.lamps.push(o.x+S*1.35,b+5.4,o.z+T*1.35));let R=[o.x,b,o.z,o.dz,-o.dx];if(_)for(let[L,N]of[[8.75,.8],[8.75,.02],[8.75,-.8],[7.85,.6],[7.85,-.6],[6.9,0],[5.9,.1]]){let B=k=>[_[0]+(R[0]-_[0])*k+(_[3]*(1-k)+R[3]*k)*N,_[1]+(R[1]-_[1])*k+L-4*k*(1-k)*.7,_[2]+(R[2]-_[2])*k+(_[4]*(1-k)+R[4]*k)*N];for(let k=0;k<5;k++)s.push(...B(k/5),...B((k+1)/5))}_=R}}}let p=new Set;for(let m of n.poi||[]){let[g,x,,d,,v,_]=m[4],y=yp.get(m[0]);if(!y)continue;let w=$t(g,x)+3.05,M=Math.max(3.2,d*.96);p.add(Math.round(g)+","+Math.round(x)),ku(e,t,g,w,x,M,M*.25,-_,v,y,.22,v,_),t.box(g+v*.1,w-.04,x+_*.1,M+.1,M*.25+.08,.2,Math.atan2(v,_),$e.dark)}for(let m of n.b){let g=m.t===1||m.t===2,x=$e["aw"+(1+m.seed%4)];for(let d=0;d<m.m;d++){let v=m.f[d];if(!v)continue;let _=(d+1)%m.m,y=m.p[d*2],w=m.p[d*2+1],M=m.p[_*2]-y,b=m.p[_*2+1]-w,E=Math.hypot(M,b);if(E<3)continue;let S=M/E,T=b/E,R=T,L=-S,N=y+M/2,B=w+b/2,k=(m.id*31+d*17)%100,G=Math.atan2(R,L),j=m.base;{let Y=(rt,at,zt,Nt=0)=>{let J=y+S*rt+R*at,Q=w+T*rt+L*at,yt=Ne(J,Q,9,0);yt&&yt.d<yt.e.w/2-.5||_i(J,Q).some(Ut=>Ut!==m&&Vn(Ut,J,Q))||Qr(n,zt,J,$t(J,Q)+.02,Q,G+Nt)};if(E>3.2&&!u(y,w)){let rt=r(),at=r()<.5?.55:E-.55;if(rt<.2?(Y(at,.45,"plant1"),r()<.6&&Y(at+(at<1?.75:-.75),.42,"plant2",r()*6),r()<.5&&Y(at+(at<1?1.25:-1.25),.35,"plant4")):rt<.28?Y(at,.4,"planter"):rt<.36?(Y(at,.5,"bag",r()*6),r()<.6&&Y(at+(at<1?.5:-.5),.55,"bag",r()*6),r()<.5&&Y(at,1.05,"box",r()*6)):rt<.43?Y(at,.5,"can",r()*6):rt<.5?(Y(at,.5,"chair",r()-.5),r()<.5&&Y(at+(at<1?.8:-.8),.55,"chair",r()-.5)):rt<.55?Y(at,.45,"crate",r()):rt<.6?(Y(at,.32,"lpg"),r()<.5&&Y(at+(at<1?.45:-.45),.32,"lpg")):rt<.63?Y(at,.35,"stool"):rt<.66?Y(at,.4,"tyre",0):rt<.685?Y(at,.3,"ext"):rt<.71?Y(at,.25,"broom"):rt<.725?Y(at,.25,"bat"):rt<.735?Y(at,.3,["crowbar","wrench","hammer","hatchet","machete","sledge"][r()*6|0]):rt<.75?Y(at,.35,"bottle"):rt<.77?Y(at,.35,"pan"):rt<.79&&Y(at,.6,"wet"),v===2&&r()<.055&&Y(E*.5+(r()-.5)*E*.5,.52,"vend"),r()<.3){let zt=r()<.5?.5:E-.5;Qr(n,"pbox",y+S*zt+R*.18,j+1.35,w+T*zt+L*.18,G)}if(v===2&&r()<.12&&Qr(n,"cam",y+S*.4+R*.3,j+2.85,w+T*.4+L*.3,G),v===2&&r()<.03){let zt=E-.6;Qr(n,"phone",y+S*zt+R*.17,j+1,w+T*zt+L*.17,G)}}}if(!g)continue;let q=v===2?k<86:k>=88||k<10,st=p.has(Math.round(N)+","+Math.round(B));if(q&&!st&&m.h>4.5&&r()<.85){let Y=pa[(m.id*13+d)%pa.length],rt=yp.get(Y),at=Math.min(E*.94,7),zt=Math.min(at*.25,1.25);ku(e,t,N,j+3,B,at,zt,S,T,rt,.2,R,L),t.box(N+R*.08,j+2.95,B+L*.08,at+.1,zt+.1,.2,G,$e.dark)}if(q&&v===2&&m.h>8&&r()<.55){let Y=fx[(m.id*5+d)%64],rt=r()<.5?.4:E-.4,at=y+S*rt+R*.85,zt=w+T*rt+L*.85,Nt=Math.min(4.6,m.h-5.2),J=Nt*.27;Nt>1.6&&(ku(i,t,at,j+4.7,zt,J,Nt,R,L,Y,.07,-S,-T),ku(i,t,at,j+4.7,zt,J,Nt,-R,-L,Y,.07,S,T),t.box(at,j+4.68,zt,.12,Nt+.04,J+.04,G,$e.white))}if(!q&&r()<.4&&v===1){let Y=Math.min(E*.9,5),rt=j+2.95,at=[N-S*Y/2,rt,B-T*Y/2],zt=[N+S*Y/2,rt,B+T*Y/2],Nt=1.15;t.quad([at[0]+R*Nt,rt-.3,at[2]+L*Nt],[at[0],rt,at[2]],[zt[0],rt,zt[2]],[zt[0]+R*Nt,rt-.3,zt[2]+L*Nt],x),t.quad([zt[0]+R*Nt,rt-.34,zt[2]+L*Nt],[zt[0],rt-.04,zt[2]],[at[0],rt-.04,at[2]],[at[0]+R*Nt,rt-.34,at[2]+L*Nt],x)}let ft=Math.round(m.h/3.3);for(let Y=q?2:1;Y<ft&&Y<6;Y++)if(r()<.3){let rt=(.15+r()*.7)*E;Qr(n,"ac",y+S*rt+R*.24,j+Y*3.3+.25,w+T*rt+L*.24,G)}}if(g&&m.h>6){let d=0,v=0;for(let b=0;b<m.m;b++)d+=m.p[b*2],v+=m.p[b*2+1];if(d/=m.m,v/=m.m,!Vn(m,d,v))continue;let _=Math.atan2(m.p[2]-m.p[0],m.p[3]-m.p[1]),y=Math.sin(_),w=Math.cos(_),M=m.top;if(r()<.72){let b=d+y*1.2,E=v+w*1.2;if(Vn(m,b+1,E)&&Vn(m,b-1,E)){for(let[S,T]of[[.4,.4],[-.4,.4],[.4,-.4],[-.4,-.4]])t.box(b+S,M,E+T,.06,1,.06,0,$e.steel);for(let S=0;S<5;S++)t.cyl(b,M+1+S*.27,E,.58-S%2*.015,.565+S%2*.015,.27,16,$e.tank,!1);t.cyl(b,M+2.35,E,.58,.42,.16,16,$e.tank,!1),t.cyl(b,M+2.51,E,.42,.16,.1,16,$e.tank),t.cyl(b,M+2.6,E,.17,.17,.06,12,$e.tank)}}r()<.4&&t.box(d-y*1.4,M,v-w*1.4,2.5,2.4,2.6,_,$e.white,x)}}let h=[];if(!t.empty){let m=new ie(t.geo(),En.solid);m.castShadow=m.receiveShadow=!0,h.push(m)}for(let[m,g]of[[e,En.sign],[i,En.blade]])if(m.i.length){let x=new de;x.setAttribute("position",new Pt(m.p,3)),x.setAttribute("normal",new Pt(m.n,3)),x.setAttribute("uv",new Pt(m.u,2)),x.setIndex(m.i),h.push(new ie(x,g))}if(s.length){let m=new de;m.setAttribute("position",new Pt(s,3)),h.push(new Js(m,En.wire))}return n.propsDone=!0,pp(n,!0),h}var Bu=0,no=[],$u={ok:0,fail:0},i2=(n,t,e)=>`https://wmts.nlsc.gov.tw/wmts/PHOTO2/default/GoogleMapsCompatible/${n}/${e}/${t}`;function _p(){for(;Bu<7&&no.length;){let n=0,t=1e9;for(let r=0;r<no.length;r++){let o=no[r].c.d+(no[r].z>18?130:0);o<t&&(t=o,n=r)}let e=no.splice(n,1)[0];if(e.dead()){e.done(null);continue}Bu++;let i=new Image;i.crossOrigin="anonymous";let s=r=>{Bu--,e.done(r),_p()};i.onload=()=>{$u.ok++,s(i)},i.onerror=()=>{e.n++<3?(Bu--,setTimeout(()=>{no.push(e),_p()},500*e.n)):($u.fail++,s(null))},i.src=i2(e.z,e.x,e.y)}}function s2(n,t){n.pz=t;let e=1<<t-17,i=document.createElement("canvas");i.width=i.height=e*256;let s=i.getContext("2d"),r=e*e,o=0,a=()=>n.pz!==t||!n.gm;for(let c=0;c<e;c++)for(let l=0;l<e;l++)no.push({c:n,z:t,x:(U.tx0+n.i)*e+c,y:(U.ty0+n.j)*e+l,n:0,dead:a,done:u=>{if(u&&(s.drawImage(u,c*256,l*256),o++),--r===0&&o===e*e&&!a()){let f=new ei(i);f.colorSpace=Be,f.anisotropy=8;let p=n.pt;n.gm.map=n.pt=f,p&&p.dispose()}else r===0&&o<e*e&&!a()&&(n.pz=1)}});_p()}var Vu=(n,t,e)=>{n[t]=[].concat(e);for(let i of n[t])i.matrixAutoUpdate=!1,bi.add(i)},ux=(n,t)=>{if(t==="det"&&n.det&&pp(n,!1),n[t]){for(let e of n[t])bi.remove(e),e.geometry.dispose();n[t]=null}},xp=0,ts=[];function xx(n,t,e,i=5){if(He.time.value=e,Xw(n,t),Nu(n,t),Jw(e),e-xp>.35||e<xp){xp=e,ts.length=0;let o=Math.ceil(yn.view/U.ch)+1,a=Math.floor((n-U.x0)/U.ch),c=Math.floor((t-U.z0)/U.ch);for(let l=Math.max(0,a-o);l<=Math.min(U.nc-1,a+o);l++)for(let u=Math.max(0,c-o);u<=Math.min(U.nc-1,c+o);u++){let f=nr(l,u),p=Math.max(0,Math.hypot(f.x-n,f.z-t)-U.ch*.6);if(f.d=p,p<yn.view&&(f.on||ts.push([p,f,0]),p<yn.detail&&!f.det&&ts.push([p+30,f,1])),f.on&&yn.photo&&!U.open){let h=p<yn.z19&&f.pt?19:p<yn.z18?18:0;h&&(f.pz||0)<h?ts.push([p+60,f,2,h]):f.pt&&p>yn.z18+300?(f.pt.dispose(),f.pt=null,f.pz=0,f.gm.map=f.gm.userData.base):f.pz===19&&p>900&&ts.push([p,f,2,18])}}ts.sort((l,u)=>l[0]-u[0]);for(let l of Jc.values()){let u=Math.hypot(l.x-n,l.z-t)-U.ch*.6;if(u>yn.view+350){for(let f of["g","w","rd","det"])ux(l,f);l.pt&&(l.pt.dispose(),l.pt=null),l.gm.dispose(),l.gm=null,l.pz=0,l.on=!1,Jc.delete(l.k)}else l.det&&u>yn.detail+180&&ux(l,"det")}}let s=performance.now(),r=0;for(;ts.length&&performance.now()-s<i;){let[,o,a,c]=ts.shift();r++;let l=performance.now();a===0&&!o.on?(Vu(o,"g",jw(o)),o.b.length&&Vu(o,"w",t2(o)),o.s.length&&Vu(o,"rd",e2(o)),o.on=!0,Jc.set(o.k,o)):a===1&&!o.det?Vu(o,"det",n2(o)):a===2&&o.gm&&s2(o,c),window.__pf&&window.__pf.push([a,+(performance.now()-l).toFixed(0),o.b.length,o.s.length])}return ts.length}var yx=()=>ts.length,vx=Jc,_x=(n,t,e)=>{let i=[];for(let s of Jc.values())if(s.det&&s.lamps&&Math.hypot(s.x-n,s.z-t)<290)for(let r=0;r<s.lamps.length;r+=3){let o=Math.hypot(s.lamps[r]-n,s.lamps[r+2]-t);o<70&&i.push([o,s.lamps[r],s.lamps[r+1],s.lamps[r+2]])}return i.sort((s,r)=>s[0]-r[0]).slice(0,e)};var vn=22,[_a,r2,Zu,oo,Ma,is,o2,ba,Ea,Aa,wa,el,tf,,a2,Sa,Ca,wi,Ta,nl,ef]=Array.from({length:22},(n,t)=>t),c2={[ba]:Ea,[Ea]:Aa,[Sa]:Ca,[Ca]:wi,[wa]:el,[el]:tf,[Ta]:nl,[nl]:ef,[Ma]:is,[tf]:13,[ef]:21},l2=["Male_Adult_09","Female_Adult_02","Male_Adult_01","Female_Adult_08","Male_Adult_10","Police_Male_03","Female_Adult_05","Male_Adult_14","Female_Adult_12","Construction_Male_08","Male_Adult_11","Female_Adult_17","Business_Male_06","Female_Adult_03","Male_Adult_08"],Ds=[],Ls,h2,il=5,u2=9;var rr=(n,t,e,i,s,r)=>{let o=e[i],a=e[i+1],c=e[i+2],l=e[i+3],u=s[r],f=s[r+1],p=s[r+2],h=s[r+3];n[t]=o*h+l*u+a*p-c*f,n[t+1]=a*h+l*f+c*u-o*p,n[t+2]=c*h+l*p+o*f-a*u,n[t+3]=l*h-o*u-a*f-c*p},Vi=(n,t,e,i,s,r,o)=>{let a=e[i],c=e[i+1],l=e[i+2],u=e[i+3],f=2*(c*o-l*r),p=2*(l*s-a*o),h=2*(a*r-c*s);n[t]=s+u*f+c*h-l*p,n[t+1]=r+u*p+l*f-a*h,n[t+2]=o+u*h+a*p-c*f},Ra=(n,t)=>{let e=1/(Math.hypot(n[t],n[t+1],n[t+2],n[t+3])||1);n[t]*=e,n[t+1]*=e,n[t+2]*=e,n[t+3]*=e},Sx=(n,t,e,i)=>{n[t]=-e[i],n[t+1]=-e[i+1],n[t+2]=-e[i+2],n[t+3]=e[i+3]},f2=(n,t,e,i,s)=>{let r=n[t]*e[i]+n[t+1]*e[i+1]+n[t+2]*e[i+2]+n[t+3]*e[i+3]<0?-s:s,o=1-s;for(let a=0;a<4;a++)n[t+a]=n[t+a]*o+e[i+a]*r;Ra(n,t)},we=new Float32Array(8),Cn=new Float32Array(6);async function Tx(n=15,t){let e=ue.tex,i=l2.slice(0,n),s=0,r=Yr("assets/char/anims.bin"),o=await Promise.all(i.map(async c=>{let[l,u,f]=await Promise.all([Yr(`assets/char/${c}.bin`),Mi(`assets/char/${c}${e}.webp`),ue.tier>1?Mi(`assets/char/${c}_n.webp`,!1):null]);return t?.(++s/n),[c,l,u,f]})),a=await r;Ls=a.h.clips;for(let c in Ls){let l=Ls[c],u=(f,p,h)=>{let m=Array.isArray(l[f])?l[f][0]:l[f];return new p(a.b.slice(a.o+m,a.o+m+l.n*h*p.BYTES_PER_ELEMENT))};l.H=u("h",Float32Array,3),l.R=u("q",Int16Array,vn*4)}h2=1;for(let[c,l,u,f]of o){let p=l.h.bones,h={nm:c,fem:c.startsWith("Female"),qb:new Float32Array(vn*4),iq:new Float32Array(vn*4),tb:new Float32Array(vn*3),off:new Float32Array(vn*3),ax:new Float32Array(vn*3),par:p.map(m=>m.p)};p.forEach((m,g)=>{h.qb.set(m.q,g*4),Ra(h.qb,g*4),Sx(h.iq,g*4,h.qb,g*4),h.tb.set(m.t,g*3)}),p.forEach((m,g)=>{m.p>=0&&Vi(h.off,g*3,h.iq,m.p*4,h.tb[g*3]-h.tb[m.p*3],h.tb[g*3+1]-h.tb[m.p*3+1],h.tb[g*3+2]-h.tb[m.p*3+2]);let x=c2[g];if(x){let d=[0,1,2].map(_=>h.tb[x*3+_]-h.tb[g*3+_]),v=Math.hypot(...d);Vi(h.ax,g*3,h.iq,g*4,d[0]/v,d[1]/v,d[2]/v)}});for(let[m,g]of[[Aa,Ea],[wi,Ca]])Vi(Cn,0,h.qb,g*4,h.ax[g*3],h.ax[g*3+1],h.ax[g*3+2]),Vi(h.ax,m*3,h.iq,m*4,Cn[0],Cn[1],Cn[2]);h.sc=h.tb[4]/1.02,h.leg=h.tb[1]/.895,h.geo=l.h.lods.map(m=>{let g=$r(l,m);return g.boundingSphere=new Xn(new F(0,1,0),1.4),g}),h.mat=new be({map:u,alphaTest:.42,roughness:.72,metalness:0,normalMap:f,side:Ve,shadowSide:Ui,normalScale:new Bt(.8,.8)}),h.mat.envMapIntensity=.9,h.mat.onBeforeCompile=m=>{m.fragmentShader=m.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.a=min(1.,diffuseColor.a*1.35);`)},Ds.push(h)}}function Mp(n,t,e,i,s=0,r=vn){let o=Ls[n],a=(t*o.fps%o.n+o.n)%o.n,c=a|0,l=(c+1)%o.n,u=a-c,f=o.R,p=1/32767;for(let h=s;h<r;h++){let m=(c*vn+h)*4,g=(l*vn+h)*4,x=h*4,d=f[m]*f[g]+f[m+1]*f[g+1]+f[m+2]*f[g+2]+f[m+3]*f[g+3]<0?-u:u;for(let v=0;v<4;v++)e[x+v]=(f[m+v]*(1-u)+f[g+v]*d)*p;Ra(e,x)}if(i)for(let h=0;h<3;h++)i[h]=o.H[c*3+h]*(1-u)+o.H[l*3+h]*u}var ns=[[-.17,1.36,.3],[.15,1.42,.36]],or={punchR:{d:.4,hit:.38,K:[[0,...ns,0,0,.05],[.2,[-.27,1.34,.04],[.14,1.45,.36],0,-.55,.02],[.42,[0,1.5,.74],[.22,1.36,.18],0,.6,.16],[.58,[.02,1.48,.68],[.22,1.36,.18],0,.55,.14],[1,...ns,0,0,.05]]},punchL:{d:.38,hit:.38,K:[[0,...ns,0,0,.05],[.2,[-.15,1.44,.34],[.36,1.38,.1],0,.5,0],[.42,[-.2,1.36,.2],[-.06,1.52,.66],0,-.65,.12],[.56,[-.2,1.36,.2],[-.14,1.5,.55],0,-.6,.1],[1,...ns,0,0,.05]]},upper:{d:.52,hit:.4,K:[[0,...ns,0,0,.05],[.24,[-.3,.98,.1],[.14,1.45,.34],0,-.5,.28],[.44,[-.02,1.72,.5],[.22,1.3,.15],0,.55,-.1],[.62,[0,1.76,.42],[.22,1.3,.15],0,.5,-.12],[1,...ns,0,0,.05]]},kick:{d:.62,hit:.42,K:[[0,...ns,0,0,.05,null],[.22,[-.25,1.2,.1],[.2,1.35,.3],0,-.2,-.1,[-.12,.55,.3]],[.44,[-.42,1.15,-.1],[.25,1.3,.3],0,.3,-.34,[-.02,1.02,.94]],[.58,[-.42,1.15,-.1],[.25,1.3,.3],0,.3,-.32,[-.02,.98,.9]],[1,...ns,0,0,.05,null]]},slash:{d:.5,hit:.42,K:[[0,[-.24,1.15,.28],0,[.1,.75,.65],0,.02],[.26,[-.48,1.52,-.12],[.1,1.3,.3],[-.25,.75,-.6],-.85,0],[.44,[-.06,1.32,.64],[.3,1.2,.1],[.35,.12,.93],.25,.14],[.62,[.34,1.1,.4],[.35,1.1,.05],[.93,-.2,.1],.8,.16],[1,[-.24,1.15,.28],0,[.1,.75,.65],0,.02]]},back:{d:.48,hit:.4,K:[[0,[-.24,1.15,.28],0,[.1,.75,.65],0,.02],[.24,[.3,1.45,.22],[.3,1.2,.1],[.75,.6,-.2],.8,.04],[.42,[-.12,1.32,.64],[.3,1.15,.1],[-.2,.1,.96],-.1,.12],[.6,[-.5,1.15,.3],[.25,1.15,.1],[-.95,-.1,.1],-.7,.1],[1,[-.24,1.15,.28],0,[.1,.75,.65],0,.02]]},over:{d:.62,hit:.48,K:[[0,[-.24,1.15,.28],0,[.1,.75,.65],0,.02],[.3,[-.16,1.92,-.06],[.15,1.4,.3],[.05,.35,-.93],-.25,-.16],[.5,[-.06,1.2,.62],[.2,1.1,.2],[.03,-.1,1],.15,.34],[.64,[-.05,.95,.5],[.2,1,.2],[.03,-.6,.8],.2,.42],[1,[-.24,1.15,.28],0,[.1,.75,.65],0,.02]]},throw:{d:.55,hit:.45,K:[[0,[-.24,1.15,.28],0,[0,.9,.4],0,0],[.3,[-.42,1.72,-.34],[.2,1.5,.5],[0,.8,-.6],-.7,-.14],[.47,[-.12,1.78,.52],[.3,1.2,.1],[0,.4,.9],.35,.2],[.66,[.06,1.1,.5],[.32,1.1,0],[0,-.4,.9],.5,.28],[1,[-.2,1.1,.2],0,[0,.7,.7],0,0]]},aim:{d:1,hold:1,K:[[0,[-.07,1.5,.62],[0,1.45,.58],[0,0,1],.12,0],[1,[-.07,1.5,.62],[0,1.45,.58],[0,0,1],.12,0]]},guard:{d:1,hold:1,K:[[0,...ns,0,0,.06],[1,...ns,0,0,.06]]},carry:{d:1,hold:1,K:[[0,[-.23,1.08,.4],[.23,1.08,.4],0,0,-.06],[1,[-.23,1.08,.4],[.23,1.08,.4],0,0,-.06]]},lift:{d:1,hold:1,K:[[0,[-.23,1.75,.12],[.23,1.75,.12],0,0,-.1],[1,[-.23,1.75,.12],[.23,1.75,.12],0,0,-.1]]},heave:{d:.55,hit:.45,K:[[0,[-.23,1.08,.4],[.23,1.08,.4],0,0,-.05],[.3,[-.22,1.72,-.05],[.22,1.72,-.05],0,0,-.28],[.48,[-.2,1.62,.62],[.2,1.62,.62],0,0,.25],[1,[-.2,1.1,.3],[.2,1.1,.3],0,0,0]]},pick:{d:.5,hit:.45,K:[[0,[-.24,.95,.15],0,0,0,.1],[.45,[-.18,.32,.42],[.2,.7,.3],0,0,.95],[1,[-.24,.95,.15],0,0,0,.05]],crouch:1},arms:{d:1,hold:1,K:[[0,[-.3,1.9,.1],[.3,1.9,.1],0,0,0],[1,[-.3,1.9,.1],[.3,1.9,.1],0,0,0]]}},Ju=(n,t,e)=>!n&&!t?null:n?t?[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e,n[2]+(t[2]-n[2])*e]:n:t;function d2(n,t){let e=n.K,i=0;for(;i<e.length-2&&e[i+1][0]<t;)i++;let s=e[i],r=e[i+1],o=Math.min(1,Math.max(0,(t-s[0])/(r[0]-s[0])));return o=o*o*(3-2*o),{R:Ju(s[1],r[1],o),L:s[2]||r[2]?Ju(s[2],r[2],o):null,Lw:(s[2]?1-o:0)+(r[2]?o:0),d:s[3]&&r[3]?Ju(s[3],r[3],o):null,tw:s[4]+(r[4]-s[4])*o,ln:s[5]+(r[5]-s[5])*o,F:s[6]||r[6]?Ju(s[6],r[6],o):null,Fw:(s[6]?1-o:0)+(r[6]?o:0)}}var Sp=class extends Mc{update(){this.boneTexture&&(this.boneTexture.needsUpdate=!0)}},Mx=Array.from({length:vn},()=>new $o),bp=new Map,bx=new qt,p2=new qt,jc,Qc,tl;function m2(n){if(!jc){let t=[];for(let i=0;i<=12;i++){let s=i/12*1.95;t.push(new Bt(Math.sin(s)*.137,Math.cos(s)*.137))}t.push(new Bt(.118,-.045)),jc=new Cc(t,28);let e=jc.attributes.position;for(let i=0;i<e.count;i++){let s=e.getZ(i),r=e.getY(i);e.setZ(i,s*1.16),s>.06&&r<.02&&e.setY(i,.02+(r-.02)*.2)}jc.computeVertexNormals()}return bp.has(n)||bp.set(n,new be({color:n,roughness:.22,metalness:.05,side:Ve})),new ie(jc,bp.get(n))}function g2(n){if(!Qc){Qc=new Sc(.56,.24,8,3,!0);let i=Qc.attributes.position;for(let s=0;s<i.count;s++){let r=Math.hypot(i.getX(s),i.getZ(s));i.setY(s,.86-r*r*.75)}Qc.computeVertexNormals(),tl=new Map}tl.has(n)||tl.set(n,new be({color:n,roughness:.6,side:Ve}));let t=new ie(Qc,tl.get(n)),e=new ie(new Ks(.008,.008,.95,6),tl.get(n));return e.position.y=.4,t.add(e),t.castShadow=!0,t}var zs={x:0,y:0,z:0};function sl(n){let t=Ds.length||15,e=(n*7+(n>>2))%t;return e===il&&(e=7%t),e===u2&&n%3&&(e=2),e===0&&(e=(1+n%Math.max(1,t-1))%t),e===il&&(e=4),{c:e,h:.95+n*37%100/1e3,w:n%4}}var ao=class{constructor(t){this.o=t;let e=this.c=Ds[t.c||0];this.sk=new Sp(Mx,Mx.map(()=>p2)),this.m=new _c(e.geo[0],e.mat),this.m.bindMode="detached",this.m.bind(this.sk,new qt),this.m.boundingSphere=new Xn(new F(0,.95,0),1.7),this.m.castShadow=!0,this.m.receiveShadow=!0,this.g=new _s,this.g.add(this.m),this.hh=t.h||1,this.g.scale.setScalar(this.hh),this.q=new Float32Array(vn*4),this.h=new Float32Array(3),this.fq=new Float32Array(vn*4),this.fh=new Float32Array(3),this.wr=new Float32Array(vn*4),this.ps=new Float32Array(vn*3),this.tm=Math.random()*10,this.ph=Math.random(),this.cl="",this.fd=0,this.aw=0,this.add={},this.st=[0,0,0],this.sway=Math.random()*9,this.n=Math.random()*4|0,t.hel&&(this.hel=m2(t.hel),this.hel.castShadow=!0,this.hel.matrixAutoUpdate=!1,this.g.add(this.hel))}free(){this.g.removeFromParent(),this.sk.dispose()}hold(t){this.ik!==t&&(this.ik=t,this.it&&(this.it.removeFromParent(),this.it=null),t&&(this.it=new ie(Zc[t],rx()),this.it.matrixAutoUpdate=!1,this.it.castShadow=!0,this.g.add(this.it)))}umb(t){!!this.um!=!!t&&(this.um?(this.um.removeFromParent(),this.um=null):(this.um=g2(["#1d2b4a","#7a1d24","#222","#2f5d50","#c9c2b0"][(this.o.c*3+(this.o.w||0))%5]),this.um.matrixAutoUpdate=!1,this.g.add(this.um)))}jolt(t,e,i){this.st=[t,e,i]}clip(t,e,i,s){this.cl!==t&&(this.fq.set(this.q),this.fh.set(this.h),this.fd=this.cl?1:0,this.fs=1/(this.fT||.24),this.fT=0,this.cl=t);let r=Ls[t];s?(this.ph=(this.ph+i*e/r.dur)%1,Mp(t,this.ph*r.n/r.fps,this.q,this.h)):(this.tm+=i*e,Mp(t,this.tm,this.q,this.h));for(let o=0;o<3;o++)this.h[o]*=this.c.leg;if(this.fd>0){this.fd=Math.max(0,this.fd-i*this.fs);let o=this.fd*this.fd*(3-2*this.fd);for(let a=0;a<vn;a++)f2(this.q,a*4,this.fq,a*4,o);for(let a=0;a<3;a++)this.h[a]+=(this.fh[a]-this.h[a])*o}}pose(t,e,i,s,r,o){let a=Math.hypot(this.g.position.x-zs.x,this.g.position.z-zs.z),c=a>34;if(t!=="ride"){let v=a>(ue.tier>1?16:ue.tier?9:5)?1:0;this.m.geometry=this.c.geo[v],this.m.castShadow=a<55}if(this.vis=a,c&&t!=="rag"){if(this.skd=(this.skd||0)+i,++this.n%(a>70?4:2)&&!o?.force)return;i=this.skd,this.skd=0}let l=this.c.fem?"f_":"m_",u=this.o.w||0;this.dy=0;let f=1;if(this.rag&&t!=="rag"&&this.rise(),t==="move"||t==="air")if(e>.25){let v=t==="air"?.25:1;if(e<2.3){let _=l+(e>1.45?"walk_fast_01":l==="f_"?["walk_neutral_01","walk_neutral_03","walk_cool_01","walk_stroll_01"][u]:["walk_neutral_01","walk_neutral_03","walk_cool_01","walk_neutral_01"][u]);this.clip(_,Math.min(1.75,Math.max(.6,e/Ls[_].speed/this.hh))*v,i,1)}else if(e<4.1){let _=l+"run_neutral_01";this.clip(_,Math.min(1.5,e/Ls[_].speed)*v,i,1)}else this.clip("m_run_fast_01",Math.min(1.35,e/5.84)*v,i,1)}else this.clip(o?.idle||l+(u%2?"idle_neutral_02":"idle_neutral_01"),1,i);else if(t==="swim")this.clip("m_run_fast_01",.55,i,1);else if(t==="ride"||t==="sit")this.clip("m_sit_chair_breathe_01",.6,i);else if(t==="crouch")this.clip("m_crouch_idle",1,i);else{if(t==="rag")return this.ragStep(i);this.clip(Ls[t]?t:Ls[l+t]?l+t:"m_"+t,1,i)}this.um&&t!=="rag"&&Mp(l+"umbrella_idle_01",this.tm,this.q,null,14,18);let p=this.D={},h=this.K={},m=this.add={},g=(v,_,y,w)=>{let M=Math.hypot(_,y,w);if(M<1e-4)return;let b=Math.sin(M/2)/M,E=[_*b,y*b,w*b,Math.cos(M/2)];m[v]?(rr(we,0,E,0,m[v],0),m[v]=[we[0],we[1],we[2],we[3]]):m[v]=E},x=null;if(r){let v=d2(or[r.k],r.u),_=this.c.sc,y=r.w??1;if(v.tw||v.ln){let M=v.tw*y*.5,b=v.ln*y*.5;g(Zu,b,M,0),g(oo,b,M,0),g(is,-b*.9,-M*1.1,0),r.k!=="aim"&&g(_a,0,M*.35,0)}let w=M=>[M[0]*_,M[1]*_-(or[r.k].crouch,0),M[2]*_];if(h.R=[w(v.R),y],v.L&&(h.L=[w(v.L),y*v.Lw]),v.d){let M=Math.hypot(...v.d);if(x=v.d.map(b=>b/M),r.two){let b=r.two*_;if(h.L=[[h.R[0][0]-x[0]*b+0,h.R[0][1]-x[1]*b,h.R[0][2]-x[2]*b],y],r.top){let E=h.L;h.L=[h.R[0],y],h.R=E}}}v.F&&(h.F=[w(v.F),v.Fw*y]),or[r.k].crouch&&(this.dy=-.42*Math.sin(Math.PI*r.u)*y,f=2),r.pt&&(g(oo,-r.pt*.7,0,0),h.R[0][1]+=Math.sin(r.pt)*.5,h.R[0][2]*=Math.cos(r.pt),h.L&&(h.L[0][1]+=Math.sin(r.pt)*.47,h.L[0][2]*=Math.cos(r.pt)),x=[0,Math.sin(r.pt),Math.cos(r.pt)]),r.dir&&(x=r.dir)}if(t==="air"&&(h.F=[[-.12,.42,.25],.7],h.G=[[.12,.2,-.12],.7],r||(h.R=[[-.55,1.35,.15],.7],h.L=[[.55,1.4,.1],.7])),t==="swim"){g(_a,1.25,0,0),g(Ma,-.5,0,0),g(is,-.4,0,0);let v=s*3.2;h.R=[[-.25-Math.max(0,Math.sin(v))*.2,.95+Math.sin(v)*.25,.75+Math.cos(v)*.5],1],h.L=[[.25+Math.max(0,-Math.sin(v))*.2,.95-Math.sin(v)*.25,.75-Math.cos(v)*.5],1],this.dy=-.2}if(t==="ride"&&o){this.h[0]=o.seat[0],this.h[1]=o.seat[1],this.h[2]=o.seat[2];let v=o.lean||0;g(Zu,v*.5,0,0),g(oo,v*.5,0,0),g(is,-v*.8,o.turn||0,0);let _=o.steer||0,y=o.hand[0],w=Math.cos(_),M=Math.sin(_),b=o.hand[2]-o.sz;h.R=[[-y*w+b*M,o.hand[1],o.sz+y*M+b*w],1],h.L=[[y*w+b*M,o.hand[1],o.sz-y*M+b*w],1];let E=o.stop||0,S=o.foot[1];h.F=[[-o.foot[0],S,o.foot[2]],1],h.G=[[o.foot[0]+E*.16,S+(.09-S)*E,o.foot[2]-E*.1],1],r&&o.free&&(h.R=o.free)}let d=this.st;if(d[2]>.01){let v=d[2];g(Zu,d[1]*v*.6,0,-d[0]*v*.6),g(oo,d[1]*v*.5,0,-d[0]*v*.5),g(is,d[1]*v*.7,d[0]*v*.5,-d[0]*v*.6),d[2]*=Math.exp(-i*5.5)}if(f===2){let v=or[r.k];h.F||=[[-.13,.1,-.1],1],h.G||=[[.13,.1,.12],1]}this.wd=x,this.fk()}aim(t,e,i){let s=this.c,r=t*4;Vi(Cn,0,this.wr,r,s.ax[t*3],s.ax[t*3+1],s.ax[t*3+2]);let o=Math.hypot(e[0],e[1],e[2])||1,a=e[0]/o,c=e[1]/o,l=e[2]/o,u=Cn[0]*a+Cn[1]*c+Cn[2]*l;we[4]=Cn[1]*l-Cn[2]*c,we[5]=Cn[2]*a-Cn[0]*l,we[6]=Cn[0]*c-Cn[1]*a,we[7]=1+u,we[7]<.001&&(we[4]=1,we[7]=0),Ra(we,4),i<1&&(we[4]*=i,we[5]*=i,we[6]*=i,we[7]=we[7]*i+1-i,Ra(we,4)),rr(we,0,we,4,this.wr,r),this.wr.set(we.subarray(0,4),r)}limb(t,e,i,s,r){let o=this.ps,a=this.c.off,c=t*3,l=c+3,u=c+6,f=Math.hypot(a[l],a[l+1],a[l+2]),p=Math.hypot(a[u],a[u+1],a[u+2]),h=e[0],m=h[0]-o[c],g=h[1]-o[c+1],x=h[2]-o[c+2],d=Math.hypot(m,g,x)||.001,v=Math.min(d,(f+p)*.995);m/=d,g/=d,x/=d;let _=(f*f-p*p+v*v)/(2*v),y=Math.sqrt(Math.max(0,f*f-_*_)),w=i*m+s*g+r*x;i-=m*w,s-=g*w,r-=x*w;let M=Math.hypot(i,s,r)||1,b=m*_+i/M*y,E=g*_+s/M*y,S=x*_+r/M*y;this.aim(t,[b,E,S],e[1]),this.D[t+1]=[m*v-b,g*v-E,x*v-S,e[1]]}fk(){let t=this.c,e=this.q,i=this.wr,s=this.ps,r=this.K,o=this.D,a=this.add,c=this.sk.boneMatrices,l=this.G;for(let u=0;u<vn;u++){let f=t.par[u],p=u*4,h=u*3;f<0?(i.set(e.subarray(0,4),0),s[0]=this.h[0],s[1]=this.h[1]+this.dy,s[2]=this.h[2]):(rr(i,p,i,f*4,e,p),Vi(s,h,i,f*4,t.off[h],t.off[h+1],t.off[h+2]),s[h]+=s[f*3],s[h+1]+=s[f*3+1],s[h+2]+=s[f*3+2]),l?.[u]&&i.set(l[u],p),a[u]&&(rr(we,0,a[u],0,i,p),i.set(we.subarray(0,4),p)),u===Sa&&r.R&&r.R[1]>.01?this.limb(u,r.R,-.7,-.75,-.25):u===ba&&r.L&&r.L[1]>.01?this.limb(u,r.L,.7,-.75,-.25):u===Ta&&r.F&&r.F[1]>.01?this.limb(u,r.F,-.12,.3,1):u===wa&&r.G&&r.G[1]>.01?this.limb(u,r.G,.12,.3,1):o[u]&&this.aim(u,o[u],o[u][3]??1),Ra(i,p),rr(we,0,i,p,t.iq,p);let m=we[0],g=we[1],x=we[2],d=we[3],v=u*16;c[v]=1-2*(g*g+x*x),c[v+1]=2*(m*g+x*d),c[v+2]=2*(m*x-g*d),c[v+4]=2*(m*g-x*d),c[v+5]=1-2*(m*m+x*x),c[v+6]=2*(g*x+m*d),c[v+8]=2*(m*x+g*d),c[v+9]=2*(g*x-m*d),c[v+10]=1-2*(m*m+g*g),c[v+3]=c[v+7]=c[v+11]=0,c[v+15]=1;let _=t.tb[h],y=t.tb[h+1],w=t.tb[h+2];c[v+12]=s[h]-(c[v]*_+c[v+4]*y+c[v+8]*w),c[v+13]=s[h+1]-(c[v+1]*_+c[v+5]*y+c[v+9]*w),c[v+14]=s[h+2]-(c[v+2]*_+c[v+6]*y+c[v+10]*w)}if(this.hel&&(bx.fromArray(c,is*16),this.hel.matrix.makeTranslation(0,t.tb[is*3+1]+.125,t.tb[is*3+2]+.015).premultiply(bx)),this.it&&this.item(),this.um){let u=wi*3;this.um.matrix.makeRotationX(.06).setPosition(s[u]+.02,s[u+1]-.02,s[u+2]+.05)}}item(){let t=this.ps,e=Wt[this.ik],i=wi*3,s=Aa*3,r=this.it.matrix;if(e.k==="h"){let m=(t[i]+t[s])/2,g=(t[i+1]+t[s+1])/2,x=(t[i+2]+t[s+2])/2;r.makeTranslation(m,g-e.dim[1]*.42,x+Math.min(.2,e.dim[2]*.35));return}Vi(Cn,0,this.wr,wi*4,this.c.ax[i],this.c.ax[i+1],this.c.ax[i+2]);let o=t[i]+Cn[0]*.085,a=t[i+1]+Cn[1]*.085,c=t[i+2]+Cn[2]*.085,l=this.wd;if(!l){let m=this.c.grip||=(()=>{let d=[0,0,0],v=x2(this.c,wi),_=[0-v[2]*v[0],0-v[2]*v[1],1-v[2]*v[2]];return Vi(d,0,this.c.iq,wi*4,_[0]+v[0]*.45,_[1]+v[1]*.45,_[2]+v[2]*.45),d})(),g=[0,0,0];Vi(g,0,this.wr,wi*4,m[0],m[1],m[2]);let x=Math.hypot(...g);l=g.map(d=>d/x)}let u=new F(...l),f=Math.abs(u.y)>.92?new F(0,0,1):new F(0,1,0);if(e.gun){let m=u,g=new F().crossVectors(f,m).normalize(),d=new F().crossVectors(m,g).negate();r.makeBasis(d,m,g.crossVectors(d,m)).setPosition(o+m.x*.015,a+m.y*.015,c+m.z*.015);return}let p=new F().crossVectors(u,f).normalize(),h=new F().crossVectors(p,u);e.flip&&(u.negate(),p.negate()),r.makeBasis(p,u,h).setPosition(o-u.x*e.g,a-u.y*e.g,c-u.z*e.g)}hand(t){let e=wi*3,i=Math.sin(this.g.rotation.y),s=Math.cos(this.g.rotation.y),r=this.ps,o=this.hh;return t.x=this.g.position.x+(r[e]*s+r[e+2]*i)*o,t.y=this.g.position.y+r[e+1]*o,t.z=this.g.position.z+(-r[e]*i+r[e+2]*s)*o,t}knock(t,e,i,s=0,r=1.3,o=0,a=0){let c=Math.sin(this.g.rotation.y),l=Math.cos(this.g.rotation.y),u=this.g.position,f=this.hh;if(!this.rag){let h=[_a,oo,Ma,is,ba,Ea,Aa,Sa,Ca,wi,wa,el,tf,Ta,nl,ef],m=this.ps,g=h.map((v,_)=>{let y=m[v*3],w=m[v*3+1],M=m[v*3+2];return _===3&&(w+=.14),[u.x+(y*l+M*c)*f,u.y+w*f,u.z+(-y*c+M*l)*f]});this.rag={p:g,o:g.map(v=>[...v]),L:null,t:0,slow:0};let x=[],d=[[0,1],[1,2],[0,2],[2,3],[1,3],[4,7],[4,2],[7,2],[4,0],[7,0],[4,1],[7,1],[10,13],[10,0],[13,0],[10,1],[13,1],[10,4],[13,7],[10,7],[13,4],[4,5],[5,6],[7,8],[8,9],[10,11],[11,12],[13,14],[14,15]];for(let[v,_]of d)x.push([v,_,Math.hypot(g[v][0]-g[_][0],g[v][1]-g[_][1],g[v][2]-g[_][2]),0]);for(let[v,_,y]of[[4,6,.3],[7,9,.3],[10,12,.45],[13,15,.45],[11,14,.16],[12,15,.14],[3,4,.2],[3,7,.2],[5,0,.22],[8,0,.22],[6,0,.2],[9,0,.2],[11,1,.4],[14,1,.4]])x.push([v,_,y*f,1]);this.rag.L=x,this.g.rotation.y=0}let p=this.rag;p.t=0,p.slow=0,p.p.forEach((h,m)=>{let g=1+(h[1]-u.y-r)*.35*(a||1)+(Math.random()-.5)*.3;p.o[m]=[h[0]-t*g/60,h[1]-e*(.8+Math.random()*.4)/60,h[2]-i*g/60]})}push(t,e,i,s){let r=this.rag;r&&(r.o[t][0]-=e/60,r.o[t][1]-=i/60,r.o[t][2]-=s/60,r.slow=0,r.t=Math.min(r.t,.6))}ragStep(t){let e=this.rag;if(!e)return;e.t+=t,e.ac=Math.min(.05,(e.ac||0)+t);let i=0;for(;e.ac>=1/60;){e.ac-=1/60,i=0;for(let g=0;g<16;g++){let x=e.p[g],d=e.o[g],v=(x[0]-d[0])*.992,_=(x[1]-d[1])*.995,y=(x[2]-d[2])*.992;d[0]=x[0],d[1]=x[1],d[2]=x[2],x[0]+=Math.max(-.6,Math.min(.6,v)),x[1]+=Math.max(-.6,Math.min(.6,_))-11.5/3600,x[2]+=Math.max(-.6,Math.min(.6,y)),i+=Math.abs(v)+Math.abs(_)+Math.abs(y)}for(let g=0;g<5;g++)for(let[x,d,v,_]of e.L){let y=e.p[x],w=e.p[d],M=w[0]-y[0],b=w[1]-y[1],E=w[2]-y[2],S=Math.hypot(M,b,E)||.001;if(_&&S>v)continue;let T=(S-v)/S*.5;y[0]+=M*T,y[1]+=b*T,y[2]+=E*T,w[0]-=M*T,w[1]-=b*T,w[2]-=E*T}if(!e.gy||e.n++%3===0){e.n||=1,e.gy=e.p.map(_=>tn(_[0],_[2],_[1]+.3,.6));let g={x:e.p[0][0],z:e.p[0][2]},x={x:e.p[3][0],z:e.p[3][2]},d={...g},v={...x};if(ki(g,.24,e.p[0][1]-.1,.6))for(let _ of[0,1,10,13])e.p[_][0]+=g.x-d.x,e.p[_][2]+=g.z-d.z,e.o[_][0]+=(g.x-d.x)*.8,e.o[_][2]+=(g.z-d.z)*.8;ki(x,.14,e.p[3][1]-.1,.4)&&(e.p[3][0]+=x.x-v.x,e.p[3][2]+=x.z-v.z)}for(let g=0;g<16;g++){let x=e.p[g],d=e.gy[g]+(g===0||g===1?.12:g===3?.11:g===12||g===15?.07:.06);if(x[1]<d){let v=x[1]-e.o[g][1];x[1]=d,e.o[g][1]=d+v*.25,e.o[g][0]+=(x[0]-e.o[g][0])*.28,e.o[g][2]+=(x[2]-e.o[g][2])*.28,v<-.06&&!e.th&&(e.th=1)}}}e.mv=i,i<.06&&e.t>.5&&(e.slow+=t);let s=e.p,r=1/this.hh,o=s[0][0],a=s[0][2];this.g.position.set(o,s[0][1],a),this.g.rotation.y=0;let c=(g,x)=>[s[x][0]-s[g][0],s[x][1]-s[g][1],s[x][2]-s[g][2]],l=this.c;if(!l.fp){let g=l.tb,x=(d,v)=>[g[v*3]-g[d*3],g[v*3+1]-g[d*3+1],g[v*3+2]-g[d*3+2]];l.fp=Qu(x(Ta,wa),x(_a,oo)).invert(),l.fc=Qu(x(Sa,ba),x(_a,Ma)).invert()}let u=Qu(c(13,10),c(0,1)).multiply(l.fp),f=Qu(c(7,4),c(0,2)).multiply(l.fc),p=u.clone().slerp(f,.5),h={},m=(g,x)=>{h[g]=new Float32Array(4),rr(h[g],0,[x.x,x.y,x.z,x.w],0,l.qb,g*4)};m(_a,u),m(r2,u),m(Zu,p),m(oo,f),m(Ma,f),m(is,f),m(o2,f),m(a2,f);for(let g of[wa,el,tf,13,Ta,nl,ef,21])m(g,u);for(let g of[ba,Ea,Aa,Sa,Ca,wi])m(g,f);this.G=h,this.h[0]=0,this.h[1]=0,this.h[2]=0,this.dy=0,this.K={},this.add={},this.D={[Ma]:c(2,3),[ba]:c(4,5),[Ea]:c(5,6),[Aa]:c(5,6),[Sa]:c(7,8),[Ca]:c(8,9),[wi]:c(8,9),[wa]:c(10,11),[el]:c(11,12),[Ta]:c(13,14),[nl]:c(14,15)},this.wd=null,this.fk(),this.G=null,e.y=s[0][1],this.m.boundingSphere.center.set(0,0,0)}rise(){let t=this.rag,e=t.p,i=Math.atan2(e[1][0]-e[0][0],e[1][2]-e[0][2]),s=this.c;Vi([0,0,0],0,[...this.wr.subarray(0,4)],0,0,0,0),t.yaw!=null&&(i=t.yaw);let o=Math.sin(-i/2),a=Math.cos(-i/2),c=new Float32Array(vn*4);for(let u=0;u<vn;u++)rr(c,u*4,[0,o,0,a],0,this.wr,u*4);for(let u=0;u<vn;u++){let f=s.par[u];f<0?this.q.set(c.subarray(0,4),0):(Sx(we,4,c,f*4),rr(this.q,u*4,we,4,c,u*4))}let l=tn(e[0][0],e[0][2],e[0][1]+.3,.6);return this.h[0]=this.h[2]=0,this.h[1]=(e[0][1]-l)/this.hh,this.rag=null,this.cl="rag",this.fT=.75,this.m.boundingSphere.center.set(0,.95,0),i}},x2=(n,t)=>{let e=[0,0,0];return Vi(e,0,n.qb,t*4,n.ax[t*3],n.ax[t*3+1],n.ax[t*3+2]),e},Ku=new F,ju=new F,wp=new F,wx=new qt;function Qu(n,t){return ju.set(...t).normalize(),Ku.set(...n),wp.crossVectors(Ku,ju).normalize(),Ku.crossVectors(ju,wp),wx.makeBasis(Ku,ju,wp),new pn().setFromRotationMatrix(wx)}var Si={sedan:{n:"\u8F4E\u8ECA",l:4.6,w:1.8,h:1.5,max:46,acc:8.5,grip:7.5,cars:1},sedan2:{n:"\u623F\u8ECA",l:4.66,w:1.9,h:1.46,max:50,acc:9.4,grip:8,cars:1},hatch:{n:"\u6380\u80CC\u8ECA",l:4.05,w:1.78,h:1.5,max:43,acc:8,grip:7.6,cars:1},suv:{n:"\u4F11\u65C5\u8ECA",l:4.67,w:1.95,h:1.63,max:42,acc:7.6,grip:6.6,cars:1},taxi:{n:"\u8A08\u7A0B\u8ECA",f:"sedan",l:4.6,w:1.8,h:1.5,max:44,acc:8,grip:7.4,paint:"#f0b000",cars:1,x:"taxi"},sport:{n:"\u8D85\u7D1A\u8DD1\u8ECA",l:4.38,w:1.92,h:1.3,max:78,acc:17,grip:11,cars:1},truck:{n:"\u5C0F\u8CA8\u8ECA",l:5.3,w:2,h:1.95,max:33,acc:6,grip:5.6,paint:"#2a5fae"},bus:{n:"\u516C\u8ECA",l:11.2,w:2.6,h:2.77,max:27,acc:3.6,grip:4.6,paint:"#e7ece9"},garbage:{n:"\u5783\u573E\u8ECA",f:"truck",k:1.22,l:6.9,w:2.45,h:2.9,max:24,acc:4,grip:4.6,paint:"#f0c419",x:"garbage"},police:{n:"\u8B66\u8ECA",f:"sedan2",l:4.66,w:1.9,h:1.46,max:55,acc:11,grip:8.6,paint:"#f4f5f5",x:"police"},scooter:{n:"\u6A5F\u8ECA",l:1.82,w:.7,h:1.1,wb:1.13,r:.235,max:30,acc:7.5,grip:6.4,two:1,seat:[0,.8,-.36],hand:[.3,.99,.27],foot:[.13,.34,.12],sz:.3,lean:.08},bigbike:{n:"\u91CD\u6A5F",l:2.15,w:.75,h:1.2,max:66,acc:15,grip:9,two:1,seat:[0,.86,-.34],hand:[.31,1,.42],foot:[.19,.4,-.18],sz:.5,lean:.5},heli:{n:"\u76F4\u5347\u6A5F",l:11,w:2.2,h:3.1,wb:2,r:.1,max:60,acc:14,grip:3,fly:1,paint:"#a01a24"}},co=["#e9ebeb","#e4e6e6","#b9bdc0","#8d9296","#1b1e21","#1b1e21","#4a5058","#7e1f22","#1d3557","#a8997c","#31443a","#cfd2d4"],lo={value:0},Ia={},cr={},Hi={},al;function y2(n,t){let e={roughness:.5,metalness:0,map:t},i=ue.tier>1?new Ic({...e,clearcoat:1,clearcoatRoughness:.04}):new be(e);return i.defines={...i.defines,USE_UV:""},i.onBeforeCompile=s=>{s.uniforms.uL=lo,s.vertexShader=`attribute vec4 cls; attribute vec4 st; attribute vec3 pc; flat varying float vK; varying vec3 vC,vPc; varying vec4 vS; varying vec3 vO;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vK=floor(cls.a*255./20.+.5); vC=pow(cls.rgb,vec3(2.2)); vPc=pc; vS=st; vO=position;`),s.fragmentShader=`uniform float uL; flat varying float vK; varying vec3 vC,vPc; varying vec4 vS; varying vec3 vO; float gCC,gR0,gM0; vec3 gE;
`+s.fragmentShader.replace("#include <map_fragment>",`gCC=0.; gR0=.6; gM0=0.; gE=vec3(0.); vec4 tx=texture2D(map,vMapUv); float msk=smoothstep(.6,.95,tx.a); vec3 dc=vC;
 if(vK<.5){ dc=vPc; gR0=.32; gM0=.12; gCC=1.; } else if(vK<1.5){ dc=vec3(.012,.015,.017); gR0=.04; gM0=0.; gCC=.6; } else if(vK<2.5){ dc=min(vC,vec3(.5))*.8; gR0=.68; } else if(vK<3.5){ dc=clamp(vC,vec3(.3),vec3(.56)); gR0=.27; gM0=.9; } else if(vK<4.5){ dc=vec3(.75); gR0=.1; gCC=1.; gE=vec3(1.,.95,.84)*(vS.y*uL*7.+.12); } else if(vK<5.5){ dc=vec3(.32,.008,.006); gR0=.14; gCC=1.; gE=vec3(1.,.02,.012)*(vS.y*uL*1.1+vS.x*5.); } else if(vK<6.5){ dc=tx.rgb; gR0=.45; gM0=.05; } else if(vK<7.5){ vec3 tb=tx.rgb; float rr=tb.r-max(tb.g,tb.b); tb=mix(tb,vPc*(.2+dot(tb,vec3(.33))*1.6),smoothstep(.006,.05,rr)); dc=mix(tb,vPc*(.25+dot(tx.rgb,vec3(.33))*1.05),msk); gR0=mix(.42,.3,msk); gM0=.06; gCC=msk; } else if(vK<8.5){ dc=vec3(.8,.28,.03); gR0=.16; gCC=1.; gE=vec3(1.,.38,.02)*vS.z*4.; } else { dc=vec3(.012,.26,.1); gR0=.3; gCC=1.; }
 float dust=smoothstep(.75,.1,vO.y)*vS.w; dc=mix(dc,vec3(.16,.14,.115),dust*.5); gR0=mix(gR0,.85,dust*.6); gCC*=1.-dust; diffuseColor.rgb=dc;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=gR0;").replace("#include <metalnessmap_fragment>","float metalnessFactor=gM0;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=gE;").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
 material.clearcoat=gCC;
#endif`)},i.customProgramCacheKey=()=>"veh"+ue.tier,i}var v2=n=>{let t=n.attributes.cls.array,e=n.attributes.position.array;for(let i=0,s=0;i<t.length;i+=4,s+=3){let r=Math.round(t[i+3]/20);r===4&&e[s+2]<-.6?t[i+3]=100:r===5&&e[s+2]<0&&Math.abs(e[s])<.34&&e[s+1]<.75&&(t[i]=t[i+1]=t[i+2]=235,t[i+3]=40)}return n},_2=n=>{let t=n.attributes.cls.array;for(let e=0;e<t.length;e+=4)(t[e+3]<10||t[e+3]===100)&&(t[e]=t[e+1]=168,t[e+2]=172,t[e+3]=60);return n},M2=(n,t)=>{if(t)for(let e of["position","normal"]){let i=n.attributes[e].array,s=n.attributes[e].itemSize;for(let r=0;r<i.length;r+=s)i[r]=e==="normal"?Math.max(-127,-i[r]):-i[r],i[r+2]=e==="normal"?Math.max(-127,-i[r+2]):-i[r+2]}return n};async function Cx(n,t){al=n;let e=["sedan","sedan2","hatch","suv","sport","truck","bus","heli","bigbike","scooter"],i=ue.tex,s=0,r=new Ts(new Uint8Array([255,255,255,255]),1,1);r.needsUpdate=!0,await Promise.all(e.map(async o=>{let a=await Yr(`assets/veh/${o}.bin`),c=a.h.tex.length?await Mi(`assets/veh/${o}${i}.webp`):r,l=o==="sedan"||o==="hatch";if(l){let u=a.h.zf;a.h.zf=-a.h.zr,a.h.zr=-u}Ia[o]={h:a.h,mat:y2(o,c),lod:a.h.lods.map(u=>[(o==="heli"||o==="bigbike"||o==="scooter"?f=>f:v2)(M2($r(a,u.body),l)),u.wheel?_2($r(a,u.wheel)):null])},t?.(++s/e.length)}));for(let o in Si){let a=Si[o],c=Ia[a.f||o].h,l=a.k||1;a.mk=a.f||o,c.r?(a.r=c.r*l,a.zf=c.zf*l,a.zr=c.zr*l,a.wb=a.zf-a.zr,a.xw=(c.x||0)*l):(a.r||=.3,a.zf=a.wb/2,a.zr=-a.wb/2,a.xw=0)}b2()}function b2(){let n=(u,f,p={})=>{let h=new kn(f.geo(),new be({vertexColors:!0,roughness:.4,metalness:.1,...p}),u);return h.count=0,h.frustumCulled=!1,h.castShadow=!0,al.add(h),h},t=u=>Ie(u),e=new An;e.box(0,1.5,-.25,.62,.17,.2,0,t("#fff2b0")),e.box(0,1.48,-.25,.7,.04,.24,0,t("#1a1a1a")),Hi.taxi=n(40,e,{emissive:16766826,emissiveIntensity:.15}),e=new An,e.box(0,1.45,-.3,1.15,.05,.26,0,t("#15171a")),e.box(0,1.5,-.3,.28,.1,.24,0,t("#dfe4ea"));for(let u of[-1,1])e.box(u*.94,.86,-.3,.012,.075,2.5,0,t("#17398f")),e.box(u*.945,.825,-.3,.012,.026,2.5,0,t("#b3161b"));Hi.police=n(12,e);{let u=document.createElement("canvas");u.width=256,u.height=128;let f=u.getContext("2d");f.font='900 104px "PingFang TC","Microsoft JhengHei",sans-serif',f.textAlign="center",f.textBaseline="middle",f.fillStyle="#17398f",f.fillText("\u8B66\u5BDF",128,68);let p=new ei(u);p.colorSpace=Be,p.anisotropy=8;let h=new de,m=[],g=[],x=[];for(let v of[-1,1])for(let[_,y]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])m.push(v*.962,.46+y*.3,-.12+(v>0?.3-_*.6:_*.6-.3)),g.push(v,0,0),x.push(_,y);h.setAttribute("position",new Pt(m,3)),h.setAttribute("normal",new Pt(g,3)),h.setAttribute("uv",new Pt(x,2));let d=new kn(h,new be({map:p,transparent:!0,roughness:.4,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8}),12);d.count=0,d.frustumCulled=!1,al.add(d),Hi.ptx=d}for(let[u,f,p]of[["pr",16718352,-1],["pb",1853695,1]])e=new An,e.box(p*.36,1.5,-.3,.42,.12,.25,0,[1,1,1]),Hi[u]=n(12,e,{color:f,emissive:f,emissiveIntensity:6,roughness:.2});e=new An;let i=t("#e9b90f"),s=t("#caa00c"),r=t("#1b7a4a"),o=t("#1c1d1f"),a=[[-1.13,.72],[-1.22,1.3],[-1.22,2.35],[-1.06,2.72],[-.7,2.88],[.7,2.88],[1.06,2.72],[1.22,2.35],[1.22,1.3],[1.13,.72]],c=-2.55,l=.72;for(let u=0;u<a.length-1;u++){let[f,p]=a[u],[h,m]=a[u+1];e.quad([f,p,l],[h,m,l],[h,m,c],[f,p,c],i)}for(let[u,f]of[[l,1],[c,-1]])for(let p=1;p<a.length-1;p++){let h=[...a[0],u],m=[...a[p],u],g=[...a[p+1],u];f>0?e.quad(h,g,m,m,i):e.quad(h,m,g,g,i)}for(let u=c+.3;u<l;u+=.55)for(let f of[-1,1])e.box(f*1.235,1.32,u,.05,1,.09,0,s);for(let u of[-1,1])e.box(u*1.24,1,-.9,.012,.26,2.9,0,r),e.box(u*1.05,.55,-3,.14,2.1,.85,0,i),e.box(u*.98,.74,-3.46,.16,.3,.04,0,t("#a3130f")),e.cyl(u*.9,1.7,-3.3,.05,.05,.9,10,t("#b9bfc2"));e.box(0,.5,-3,2,.7,.85,0,s),e.box(0,1.9,-2.95,2.1,.85,.8,0,i),e.box(0,1.2,-2.75,1.96,.7,.3,0,o),e.box(0,.42,-3.45,1.9,.06,.3,0,o);for(let u of[-1,1])e.cyl(u*.75,2.4,1.6,.09,.07,.2,12,t("#ff9a1a"));Hi.garbage=n(3,e,{roughness:.5}),e=new An,e.box(0,.84,-.92,.44,.42,.42,0,[1,1,1]),e.box(0,1.24,-.92,.46,.05,.44,0,[.82,.82,.82]),e.box(0,1,-1.133,.3,.12,.01,0,[.95,.95,.95]),Hi.box=n(24,e,{roughness:.55})}var w2=(n,t,e)=>{let i=n+t,s=cr[i];if(s&&s.cap>=e)return s;let r=Math.max(8,Math.ceil(e*1.6)),[o,a]=Ia[n].lod[Math.min(t,Ia[n].lod.length-1)];if(s)for(let l of[s.b,s.w])l&&(al.remove(l),l.dispose(),l.geometry.dispose());let c=(l,u)=>{if(!l)return null;let f=new Oc;for(let g in l.attributes)f.setAttribute(g,l.attributes[g]);f.setIndex(l.index);let p=new Zs(new Float32Array(r*u*4),4),h=new Zs(new Float32Array(r*u*3),3);f.setAttribute("st",p),f.setAttribute("pc",h);let m=new kn(f,Ia[n].mat,r*u);return m.frustumCulled=!1,m.castShadow=m.receiveShadow=!0,m.count=0,al.add(m),m};return s=cr[i]={cap:r,b:c(o,1),w:c(a,Si[n].two||Si[n].fly?2:4),n:0,k:0},s},ss=new qt,ar=new qt,rs=new qt,Ax=new pn,Pa=new qn(0,0,0,"YXZ"),S2=new F,T2=new F(1,1,1),Tp=new F,Ex=new Map,A2=n=>{let t=Ex.get(n);if(!t){let e=new Ht(n);Ex.set(n,t=[e.r,e.g,e.b])}return t};function Ap(n,t){return Pa.set(n.pitch||0,n.yaw,n.roll||0),Ax.setFromEuler(Pa),t.compose(S2.set(n.x,n.y,n.z),Ax,T2),(n.bz||n.bx)&&(Pa.set(n.bx||0,0,n.bz||0),rs.makeRotationFromEuler(Pa),t.multiply(rs)),t}var rl=(n,t,e,i,s)=>{e.toArray(n.instanceMatrix.array,t*16);let r=n.geometry.attributes;r.st.array.set(i,t*4),r.pc.array.set(s,t*3)},Us=[0,0,0,0],ol={},nf={near:0,far:0},sf=(n,t,e)=>{let i=Hi[n],s=ol[n]||0;s>=i.instanceMatrix.count||(i.setMatrixAt(s,t),e&&i.setColorAt(s,new Ht(e)),ol[n]=s+1)};function Rx(n,t,e){let i={};for(let c in cr)cr[c].n=cr[c].k=0;for(let c in Hi)ol[c]=0;let s=[28,24,14][2-ue.tier]??20,r=ue.tier?420:240,o=[];nf.near=nf.far=0;for(let c of n)for(let l of c){let u=l.x-zs.x,f=l.z-zs.z,p=Math.hypot(u,f);if(p>r||p>26&&u*t.x+f*t.z<-p*.25)continue;let h=Si[l.t],m=p<s*(h.two?.7:h.l>6?1.5:1)?0:1,g=h.mk+m;i[g]=(i[g]||0)+1,o.push(l,m),m?nf.far++:nf.near++}for(let c in i)w2(c.slice(0,-1),+c.slice(-1),i[c]);for(let c=0;c<o.length;c+=2){let l=o[c],u=Si[l.t],f=cr[u.mk+o[c+1]],p=l.mode==="ai"||l.mode==="player"||l.mode==="chase",h=A2(u.paint||l.c||l.color||"#dddddd");if(Ap(l,ss),Us[0]=p&&(l.accA<-2.2||l.mode==="ai"&&l.cv<.4)?1:0,Us[1]=p?1:0,Us[2]=p&&Math.abs(l.steer||0)>.16&&e*2.8%1<.5?1:0,Us[3]=l.dirt??=u.x==="police"||l.t==="sport"?.05:((l.x*13.7+l.z*7.3)%1+1)%1*.8,u.k?(ar.copy(ss).scale(Tp.setScalar(u.k)),rl(f.b,f.n,ar,Us,h)):rl(f.b,f.n,ss,Us,h),f.n++,f.w)if(u.fly){let m=Ia.heli.h,g=l.ra=(l.ra||0)+(l.rot||0)*.016;rs.makeRotationY(g).setPosition(0,m.ry,m.zf),ar.multiplyMatrices(ss,rs),rl(f.w,f.k++,ar,Us,h),rs.makeRotationZ(Math.PI/2).premultiply(new qt().makeRotationX(g*3)).scale(Tp.setScalar(.19)).setPosition(m.trx,m.try_,m.trz),ar.multiplyMatrices(ss,rs),rl(f.w,f.k++,ar,Us,h)}else{let m=l.wa||0;for(let g of[u.zf,u.zr])for(let x of u.two?[0]:[1,-1])Pa.set(x<0?-m:m,(g>0&&l.steer||0)+(x<0?Math.PI:0),0),rs.makeRotationFromEuler(Pa),u.k&&rs.scale(Tp.setScalar(u.k)),rs.setPosition(x*u.xw,u.r,g),ar.multiplyMatrices(ss,rs),rl(f.w,f.k++,ar,Us,h)}u.x&&(sf(u.x,ss),u.x==="police"&&sf("ptx",ss),u.x==="police"&&l.mode==="chase"&&sf((e*7|0)%2?"pr":"pb",ss)),l.box&&sf("box",ss,l.box)}let a=(c,l)=>{if(c.count=l,!l)return;let u=c.geometry.attributes;for(let[f,p]of[[c.instanceMatrix,16],[u.st,4],[u.pc,3]])f&&(f.clearUpdateRanges(),f.addUpdateRange(0,l*p),f.needsUpdate=!0)};for(let c in cr){let l=cr[c];a(l.b,l.n),l.w&&a(l.w,l.k)}for(let c in Hi){let l=Hi[c];l.count=ol[c],ol[c]&&(l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0))}Hi.taxi.material.emissiveIntensity=.15+lo.value*1.6}var Zt={hour:14.6,speed:1/60,rain:0,rainT:0,cloud:.45,sunDir:new F,night:0},af=[],La,po,cl,di,zp,ll,Lx,zx,Ep,Dp,Cp,fo,os,ni,hr,Px=-9,ur=95,fr={day:[.595,47.9],sunset:[.6013,4.1],dusk:[.6086,3],kl:[.613,8],misty:[.47,28.6]},za={},Up=n=>new Ht(n),Rp=[[0,"kl",.035,[.6,.78,1.3],46,"#9fb6e8",.5,1.5,2.7,2600],[4.9,"kl",.04,[.6,.78,1.3],40,"#9fb6e8",.5,1.5,2.6,2600],[5.6,"dusk",.3,[1,.95,1.05],6,"#ffb58a",.3,1.2,1.7,2600],[6.5,"sunset",.8,[1,1,1],9,"#ffc08a",2.6,1.25,1.75,2700],[8,"day",.92,[1.02,1,.98],27,"#ffe4c0",5,1.3,1.85,3800],[10,"day",1.02,[1,1,1],46,"#fff2e2",6,1.4,1.85,4600],[14.2,"day",1.02,[1,1,1],44,"#fff0dc",6,1.4,1.85,4600],[16.3,"day",.95,[1.05,1,.94],24,"#ffdcb0",5,1.3,1.85,3800],[17.5,"sunset",1,[1,1,1],8,"#ffb173",3.1,1.25,1.75,2800],[18.3,"dusk",.55,[1,.95,1],5,"#ff9c70",.5,1.2,1.7,2800],[18.95,"kl",.15,[.8,.88,1.15],30,"#8fa6d8",.3,1.4,2.4,2600],[19.8,"kl",.04,[.62,.78,1.28],40,"#9fb6e8",.5,1.5,2.7,2600],[24,"kl",.035,[.6,.78,1.3],46,"#9fb6e8",.5,1.5,2.7,2600]].map(n=>(n[5]=Up(n[5]),n)),E2=`uniform sampler2D tA,tB,tM; uniform vec4 uA,uB,uM; uniform vec3 cA,cB,uF,uD,uS; uniform float uX,uN,uR,uGl; varying vec3 vd; float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec3 smp(sampler2D t,vec3 d,vec4 k){ float az=atan(d.z,d.x)-atan(uD.z,uD.x); vec2 u=vec2(k.x+az/6.28318,acos(clamp(d.y,0.,1.))/1.570796); return pow(texture2D(t,u).rgb,vec3(2.2))*4.; }
void main(){ vec3 d=normalize(vd); vec3 q=normalize(vec3(d.x,max(d.y,.004),d.z)); vec3 c=mix(smp(tA,q,uA)*cA,smp(tB,q,uB)*cB,uX); if(uR>.01) c=mix(c,smp(tM,q,uM)*uGl*vec3(.62,.66,.7),uR);
 float s=max(dot(d,uD),0.); c+=uS*(pow(s,900.)*2.+pow(s,60.)*.05)*(1.-uR)*(1.-uN);
 if(uN>.3&&d.y>0.){ vec2 g=floor(d.xz/(d.y+.35)*420.); c+=vec3(step(.9985,h(g)))*.12*uN*smoothstep(.08,.4,d.y)*(1.-uR); c+=vec3(.9,.95,1.)*smoothstep(.99985,.99993,s)*.6*uN*(1.-uR); }
 { float hz=exp(-max(d.y,0.)*5.5)*.55+.1; vec3 hc=uF*1.02; c=mix(c,hc,hz*(1.-uN*.7)); } c=mix(uF,c,smoothstep(-.01,.12,d.y));
#ifdef RAW
 if(d.y<0.) c=mix(uF*.45,(uS*max(uD.y,0.)*.032+uF*.2)*vec3(1.,.95,.86),smoothstep(0.,-.12,d.y)); gl_FragColor=vec4(min(c,vec3(12.)),1.);
#else
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
#endif
}`;async function Dx(){await Promise.all(Object.keys(fr).map(async n=>{za[n]=await Mi(`assets/sky/${n}${ue.tex}.webp`,!1,{wrapS:Zi,generateMipmaps:!1,minFilter:je})}))}function Ux(n,t){let e=ue.tier===0;ll=n,Lx=t,ce.fog_fragment=`#ifdef USE_FOG
 float fogFactor=1.-exp(-pow(vFogDepth/fogFar,1.25)); gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,fogFactor*.96);
#endif`;let i=()=>({value:new xe}),s=()=>({value:new F}),r={tA:{value:null},tB:{value:null},tM:{value:za.misty},uA:i(),uB:i(),uM:{value:new xe(fr.misty[0])},cA:s(),cB:s(),uF:{value:Up("#fff")},uD:{value:Zt.sunDir},uS:{value:Up("#fff")},uX:{value:0},uN:{value:0},uR:{value:0},uGl:{value:1}},o=M=>new mn({uniforms:r,side:Ln,depthWrite:!1,depthTest:!M,fog:!1,defines:M?{RAW:1}:{},vertexShader:"varying vec3 vd; void main(){ vd=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:E2}),a=new Pc(1e3,48,32);cl=new ie(a,o(!1)),cl.frustumCulled=!1,cl.renderOrder=5,n.add(cl),Dp=new Ss,Cp=new ie(a,o(!0)),Cp.frustumCulled=!1,Dp.add(Cp),zx=new la(t);for(let M in za){let b=document.createElement("canvas");b.width=16,b.height=16;let E=b.getContext("2d",{willReadFrequently:!0});E.drawImage(za[M].image,0,0,16,16);let S=E.getImageData(0,12,16,2).data,T=[0,0,0];for(let R=0;R<S.length;R+=4)for(let L=0;L<3;L++)T[L]+=(S[R+L]/255)**2.2*4/32;fr[M][2]=T}di=new Nc(16777215,3),di.castShadow=!0;let c=[1024,2048,4096][ue.tier];di.shadow.mapSize.set(c,c),ur=[48,85,120][ue.tier],Object.assign(di.shadow.camera,{left:-ur,right:ur,top:ur,bottom:-ur,near:10,far:700}),di.shadow.bias=-4e-4,di.shadow.normalBias=[.1,.06,.045][ue.tier],n.add(di,di.target),zp=new Dc(16777215,7301724,0),n.add(zp),n.fog=new vc(16777215,1,5e3);for(let M=0;M<[1,3,5][ue.tier];M++){let b=new ea(16763018,0,26,1.6);af.push(b),n.add(b)}La=new Fc(16773584,0,70,.5,.7,1.1),n.add(La,La.target),po=new ea(16756816,0,40,1.4),n.add(po);let l=e?2500:8e3,u=new Float32Array(l*6),f=new Float32Array(l*2);for(let M=0;M<l;M++){let b=Math.random()*40,E=Math.random()*24,S=Math.random()*40;u.set([b,E,S,b,E,S],M*6),f[M*2+1]=1}let p=new de;p.setAttribute("position",new ye(u,3)),p.setAttribute("e",new ye(f,1)),fo=new Js(p,new mn({transparent:!0,depthWrite:!1,uniforms:{uT:He.time,uC:{value:new F},uA:{value:0}},vertexShader:"attribute float e; uniform float uT; uniform vec3 uC; varying float a; void main(){ vec3 p=position; p.y-=uT*17.; p.x+=uT*1.5; p=mod(p-uC,vec3(40.,24.,40.))-vec3(20.,9.,20.)+uC; p.y+=e*.55; p.x-=e*.05; a=e; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:"uniform float uA; varying float a; void main(){ gl_FragColor=vec4(.6,.66,.72,uA*.22*a); }"})),fo.frustumCulled=!1,fo.visible=!1,n.add(fo);let h=500;os={i:0,N:h,P:new Float32Array(h*3).fill(-999),C:new Float32Array(h*4),S:new Float32Array(h),V:Array.from({length:h},()=>[0,0,0]),L:new Float32Array(h),M:new Float32Array(h),G:new Float32Array(h),GR:new Float32Array(h)};let m=new de;m.setAttribute("position",new ye(os.P,3)),m.setAttribute("c",new ye(os.C,4)),m.setAttribute("s",new ye(os.S,1)),os.m=new Ko(m,new mn({transparent:!0,depthWrite:!1,uniforms:{h:{value:700}},vertexShader:"attribute vec4 c; attribute float s; uniform float h; varying vec4 v; void main(){ v=c; vec4 p=modelViewMatrix*vec4(position,1.); gl_PointSize=clamp(s*h/-p.z,0.,260.); gl_Position=projectionMatrix*p; }",fragmentShader:"varying vec4 v; void main(){ float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(v.rgb,v.a*smoothstep(1.,.2,d)); }"})),os.m.frustumCulled=!1,n.add(os.m);let g=document.createElement("canvas");g.width=g.height=128;let x=g.getContext("2d"),d=x.createRadialGradient(64,64,0,64,64,64);d.addColorStop(0,"rgba(255,255,255,1)"),d.addColorStop(.35,"rgba(255,255,255,.42)"),d.addColorStop(1,"rgba(255,255,255,0)"),x.fillStyle=d,x.fillRect(0,0,128,128);let v=new ei(g),_=new Es(1,1);_.rotateX(-Math.PI/2);let y=()=>new ws({map:v,transparent:!0,blending:tr,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-12,fog:!1});ni=new kn(_,y(),160),ni.frustumCulled=!1,ni.count=0,n.add(ni);let w=new de;w.setAttribute("position",new ye(new Float32Array(400*3),3)),w.setAttribute("color",new ye(new Float32Array(400*3),3)),hr=new Ko(w,new Jo({map:v,size:1.7,vertexColors:!0,transparent:!0,blending:tr,depthWrite:!1,fog:!1})),hr.frustumCulled=!1,n.add(hr)}function Ge(n,t,e,i,s={}){let r=os;for(let o=0;o<i;o++){let a=r.i=(r.i+1)%r.N,c=s.sp??4;r.P.set([n,t,e],a*3),r.V[a][0]=(Math.random()-.5)*c+(s.vx||0),r.V[a][1]=Math.random()*c*.7+(s.vy||0),r.V[a][2]=(Math.random()-.5)*c+(s.vz||0),r.L[a]=r.M[a]=(s.life??.5)*(.6+Math.random()*.7),r.G[a]=s.g??9,r.S[a]=s.size??.08,r.GR[a]=s.grow??0;let l=s.c||[1,.75,.3,1];r.C.set(l,a*4),r.C[a*4+3]=l[3]}}var Pp=new Ht,ho=[0,0,0],hl=(n,t,e,i)=>{po.position.set(n,t,e),po.intensity=i},rf=new qt,of=new pn,lr=new F,uo=new F,C2=new F(0,1,0),Ix=new Ht,Ip=0;var Lp=[];function cf(n,t,e,i,s){let r=s&&lo.value>.05;if(La.intensity=r?34*lo.value:0,r){let b=Math.sin(s.yaw),E=Math.cos(s.yaw);La.position.set(s.x+b*s.l,s.y+.8,s.z+E*s.l),La.target.position.set(s.x+b*20,s.y-.4,s.z+E*20)}Zt.hour=(Zt.hour+n*Zt.speed)%24,Zt.rain+=((Zt.rainT?1:0)-Zt.rain)*Math.min(1,n*.5),He.wet.value+=(Zt.rain-He.wet.value)*Math.min(1,n*(Zt.rainT?.25:.03));let o=Zt.hour,a=0;for(;Rp[a+1][0]<o;)a++;let c=Rp[a],l=Rp[a+1],u=(o-c[0])/(l[0]-c[0]),f=Zt.rain,p=b=>c[b]+(l[b]-c[b])*u,h=cl.material.uniforms,m=1-Math.min(1,Math.max(0,(Math.abs(o-12.1)-5.7)/1.2));Zt.night=1-m;let g=o>18.6||o<5.2;h.tA.value=za[c[1]],h.tB.value=za[l[1]],h.uA.value.x=fr[c[1]][0],h.uB.value.x=fr[l[1]][0],h.cA.value.set(...c[3]).multiplyScalar(c[2]),h.cB.value.set(...l[3]).multiplyScalar(l[2]),h.uX.value=u,h.uR.value=f*.96,h.uN.value=g?Math.min(1,Zt.night):0,h.uGl.value=p(2);let x=g?1.15:.15+(o-5.6)/12.7*(Math.PI-.3),d=p(4)*Math.PI/180;Zt.sunDir.set(Math.cos(x)*Math.cos(d),Math.sin(d),Math.sin(x)*Math.cos(d)).normalize();for(let b=0;b<3;b++)ho[b]=fr[c[1]][2][b]*c[3][b]*c[2]*(1-u)+fr[l[1]][2][b]*l[3][b]*l[2]*u;let v=p(2);for(let b=0;b<3;b++)ho[b]+=(fr.misty[2][b]*v*[.62,.66,.7][b]-ho[b])*f*.96;if(Zt.night>.3&&(ho[0]+=.012*Zt.night,ho[1]+=.008*Zt.night),h.uF.value.setRGB(...ho),ll.fog.color.setRGB(...ho),ll.fog.far=p(9)*(1-f*.72),Pp.lerpColors(c[5],l[5],u),di.color.copy(Pp),di.intensity=p(6)*(1-f*.93),h.uS.value.copy(Pp).multiplyScalar(p(6)*(g?.1:1)),Zt.exp=p(8)*(1+f*.12),Lx.toneMappingExposure=Zt.exp*.42,zp.intensity=Zt.night*.1,ll.environmentIntensity=p(7),He.night.value=Math.max(0,(Zt.night-.25)/.75),lo.value=Math.max(He.night.value,f*.6),Math.abs(o-Px)>(ue.tier?.15:.5)||Math.abs(f-(cf.r||0))>.2){Px=o,cf.r=f;let b=zx.fromScene(Dp,0,.1,2e3);Ep&&Ep.dispose(),Ep=b,ll.environment=b.texture}po.intensity>0&&(po.intensity=Math.max(0,po.intensity-n*900));let _=ur*2/di.shadow.mapSize.x*4;t.getWorldDirection(uo),lr.set(Math.round((e.x+uo.x*ur*.55)/_)*_,Math.round(e.y/_)*_,Math.round((e.z+uo.z*ur*.55)/_)*_),di.target.position.copy(lr),di.position.copy(lr).addScaledVector(Zt.sunDir,330),fo.visible=f>.02,fo.material.uniforms.uC.value.copy(t.position),fo.material.uniforms.uA.value=f;let y=os;for(let b=0;b<y.N;b++){if(y.L[b]<=0)continue;if(y.L[b]-=n,y.L[b]<=0){y.P[b*3+1]=-999;continue}let E=y.V[b];E[1]-=y.G[b]*n;for(let S=0;S<3;S++)y.P[b*3+S]+=E[S]*n;y.S[b]+=y.GR[b]*n,y.C[b*4+3]*=1-n*1.2/y.M[b]}let w=os.m.geometry.attributes;w.position.needsUpdate=w.c.needsUpdate=w.s.needsUpdate=!0,Ip+=n;let M=lo.value;if(M>.03){Ip>.3&&(Ip=0,Lp=_x(e.x,e.z,60),af.forEach((R,L)=>{let N=Lp[L];N&&R.position.set(N[1],N[2]-.3,N[3]),R.userData.on=N?Math.max(0,1-N[0]/55):0}));let b=0,E=0,S=hr.geometry.attributes.position,T=hr.geometry.attributes.color;if(of.identity(),af.forEach(R=>{R.intensity=46*He.night.value*(R.userData.on||0)}),He.night.value>.03)for(let R of Lp){let L=1-R[0]/72;lr.set(R[1],$t(R[1],R[3])+.16,R[3]),!(R[2]-lr.y>12)&&(uo.set(15,1,15),rf.compose(lr,of,uo),ni.setMatrixAt(b,rf),ni.setColorAt(b++,Ix.setRGB(.5,.38,.22).multiplyScalar(He.night.value*L*.3)),S.setXYZ(E,R[1],R[2],R[3]),T.setXYZ(E++,1.6*M,1.2*M,.7*M))}for(let R of i){if(b>155||E>390)break;let L=Math.sin(R.yaw),N=Math.cos(R.yaw),B=R.big?7.5:5.5;if(lr.set(R.x+L*(R.l+B*.8),R.y+.13,R.z+N*(R.l+B*.8)),of.setFromAxisAngle(C2,R.yaw),uo.set(R.big?5:3,1,B*2),rf.compose(lr,of,uo),ni.setMatrixAt(b,rf),ni.setColorAt(b++,Ix.setRGB(.5,.47,.4).multiplyScalar(M*.14)),(t.position.x-R.x)*L+(t.position.z-R.z)*N>R.l)for(let k of R.big?[-.6,.6]:[0])S.setXYZ(E,R.x+L*R.l+N*k,R.y+.72,R.z+N*R.l-L*k),T.setXYZ(E++,M*.8,M*.76,M*.62)}ni.count=b,ni.instanceMatrix.needsUpdate=!0,ni.instanceColor&&(ni.instanceColor.needsUpdate=!0),hr.geometry.setDrawRange(0,E),S.needsUpdate=T.needsUpdate=!0,ni.visible=hr.visible=!0}else{ni.visible=hr.visible=!1;for(let b of af)b.intensity=0}}var R2="varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }",ul=(n,t,e={})=>new mn({vertexShader:R2,fragmentShader:n,uniforms:Object.fromEntries(Object.entries(t).map(([i,s])=>[i,{value:s}])),depthTest:!1,depthWrite:!1,toneMapped:!1,defines:e,blending:Ni}),P2=new Or(-1,1,1,-1,0,1),Fp=new ie(new Es(2,2)),Fx=new Ss;Fp.frustumCulled=!1;Fx.add(Fp);var I2="vec3 aces(vec3 c){ c*=.62; const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); c=A*c; c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081); return clamp(B*c,0.,1.); }",lf=class{constructor(t,e){this.R=t,this.tier=e,this.exp=1,this.sc=1,this.w=this.h=0}size(t,e){if(t===this.w&&e===this.h)return;this.w=t,this.h=e;let i={type:er,magFilter:je,minFilter:je,depthBuffer:!1},s=r=>[Math.max(1,t/r|0),Math.max(1,e/r|0)];this.main?(this.main.setSize(t,e),this.ao.setSize(...s(2)),this.ao2.setSize(...s(2)),this.b.forEach((r,o)=>r.setSize(...s(2<<o)))):(this.main=new ti(t,e,{...i,depthBuffer:!0,samples:this.tier>1?4:2}),this.main.depthTexture=new Dr(t,e,ji),this.ao=new ti(...s(2),{magFilter:je,minFilter:je,depthBuffer:!1}),this.ao2=this.ao.clone(),this.b=[2,4,8,16,32].map(r=>new ti(...s(r),i)),this.mAO=ul(`uniform sampler2D d; uniform vec2 px; uniform mat4 P,iP; varying vec2 u; vec3 vp(vec2 c){ c=(floor(c/px+.001)+.5)*px; vec4 q=iP*vec4(vec3(c,texture2D(d,c).r)*2.-1.,1.); return q.xyz/q.w; }
void main(){ float z=texture2D(d,u).r; if(z>.99999){ gl_FragColor=vec4(1.); return; } vec3 p=vp(u); vec3 a=vp(u+vec2(px.x,0.))-p,b=p-vp(u-vec2(px.x,0.)),c=vp(u+vec2(0.,px.y))-p,e=p-vp(u-vec2(0.,px.y)); vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(e.z)?c:e)); float D=-p.z; if(D>160.){ gl_FragColor=vec4(1.); return; }
 vec2 f=mod(floor(gl_FragCoord.xy),4.); float ns=fract(dot(f,vec2(.25,.0625))+.03); float th=ns*6.2832; float o=0.,W=0.; for(int k=0;k<2;k++){ float R=(k==0?.45:2.1); float sr=clamp(R*P[1][1]*.5/D,px.y*2.,.22); for(int i=0;i<S;i++){ float t=(float(i)+.35+ns*.65)/float(S),g=th+float(i)*2.4+float(k); vec2 q=u+vec2(cos(g)*P[0][0]/P[1][1],sin(g))*sr*sqrt(t); vec3 v=vp(q)-p; float l=dot(v,v); float h=max(dot(v,n)/sqrt(l+1e-4)-.09,0.)*(R*R/(R*R+l*1.6)); o+=h; W+=1.; } } float r=1.-o/W*1.9; gl_FragColor=vec4(mix(clamp(r,0.,1.),1.,smoothstep(90.,160.,D)),0.,0.,1.); }`,{d:null,px:new Bt,P:null,iP:null},{S:this.tier>1?7:5}),this.mBl=ul("uniform sampler2D t,d; uniform vec2 px; uniform vec2 nf; varying vec2 u; float lz(vec2 c){ float z=texture2D(d,c).r; return nf.x*nf.y/(nf.y-z*(nf.y-nf.x)); } void main(){ float z=lz(u),s=0.,w=0.; for(int i=-2;i<2;i++) for(int j=-2;j<2;j++){ vec2 q=u+vec2(i,j)*px; float k=max(1e-3,1.-abs(lz(q)-z)/(z*.03+.05)); s+=texture2D(t,q).r*k; w+=k; } gl_FragColor=vec4(s/w,0.,0.,1.); }",{t:null,d:null,px:new Bt,nf:new Bt}),this.mDn=ul("uniform sampler2D t; uniform vec2 px; uniform float th,ex; varying vec2 u; vec3 s(vec2 o){ vec3 c=min(texture2D(t,u+o*px).rgb,vec3(40.)); if(!(dot(c,vec3(1.))>=0.)) c=vec3(0.); if(th>0.){ float l=max(c.r,max(c.g,c.b))*ex; c*=max(0.,l-th)/(l+.01); c/=1.+l*.06; } return c; } void main(){ gl_FragColor=vec4((s(vec2(-1.))+s(vec2(1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.)))*.25,1.); }",{t:null,px:new Bt,th:0,ex:1}),this.mUp=ul("uniform sampler2D t; uniform vec2 px; uniform float k; varying vec2 u; void main(){ vec3 c=texture2D(t,u).rgb*4.; for(int i=0;i<4;i++){ vec2 o=i==0?vec2(1.,0.):i==1?vec2(-1.,0.):i==2?vec2(0.,1.):vec2(0.,-1.); c+=texture2D(t,u+o*px).rgb*2.; } for(int i=0;i<4;i++){ vec2 o=vec2(i<2?1.:-1.,(i&1)==0?1.:-1.); c+=texture2D(t,u+o*px).rgb; } gl_FragColor=vec4(c/16.*k,1.); }",{t:null,px:new Bt,k:1}),this.mUp.blending=tr,this.mUp.transparent=!0,this.mFin=ul(`uniform sampler2D t,a,b; uniform vec2 px; uniform float ex,time,hit; varying vec2 u; ${I2}
vec3 tm(vec3 c){ return aces(c*ex); } void main(){ vec3 h=texture2D(t,u).rgb; float o=texture2D(a,u).r; float L=dot(h,vec3(.3,.59,.11))*ex; o=mix(o,1.,smoothstep(.5,2.2,L)*.55); h=h*mix(vec3(o),vec3(1.),vec3(.03,.0,.02)*(1.-o))+texture2D(b,u).rgb*.055; vec3 c=tm(h);
 vec3 n=(tm(texture2D(t,u+vec2(px.x,0.)).rgb)+tm(texture2D(t,u-vec2(px.x,0.)).rgb)+tm(texture2D(t,u+vec2(0.,px.y)).rgb)+tm(texture2D(t,u-vec2(0.,px.y)).rgb))*.25; c=max(c+clamp((c-n*(.35+.65*o))*.32,-.04,.04),0.);
 float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,1.06); c=mix(c*vec3(1.02,1.,.965),c*vec3(1.025,1.,.965),smoothstep(.1,.75,l)); vec2 q=u-.5; c*=1.-dot(q,q)*.42; c=pow(max(c,0.),vec3(1./2.2)); c+=(fract(sin(dot(gl_FragCoord.xy+time,vec2(12.9898,78.233)))*43758.5453)-.5)*.014; c=mix(c,vec3(dot(c,vec3(.33))),hit); gl_FragColor=vec4(c,1.); }`,{t:null,a:null,b:null,px:new Bt,ex:1,time:0,hit:0}))}pass(t,e,i=!1){Fp.material=t,this.R.setRenderTarget(e),i&&this.R.clear(),this.R.render(Fx,P2)}render(t,e,i){let s=this.R,r=this.main,o=this.w,a=this.h;s.setRenderTarget(r),s.clear(),s.render(t,e);let c=r.depthTexture,l=s.autoClear;s.autoClear=!1;let u=s.shadowMap.autoUpdate;s.shadowMap.autoUpdate=!1;let f=this.mAO.uniforms;f.d.value=c,f.px.value.set(1/o,1/a),f.P.value=e.projectionMatrix,f.iP.value=e.projectionMatrixInverse,this.pass(this.mAO,this.ao);let p=this.mBl.uniforms;p.t.value=this.ao.texture,p.d.value=c,p.px.value.set(1/this.ao.width,1/this.ao.height),p.nf.value.set(e.near,e.far),this.pass(this.mBl,this.ao2);let h=this.mDn.uniforms,m=r;h.ex.value=this.exp,this.b.forEach((d,v)=>{h.t.value=m.texture,h.px.value.set(.5/m.width*(v?2:1.4),.5/m.height*(v?2:1.4)),h.th.value=v?0:1.15,this.pass(this.mDn,d),m=d});let g=this.mUp.uniforms;for(let d=4;d>0;d--){let v=this.b[d];g.t.value=v.texture,g.px.value.set(1/v.width,1/v.height),g.k.value=1.15,this.pass(this.mUp,this.b[d-1])}let x=this.mFin.uniforms;x.t.value=r.texture,x.a.value=this.ao2.texture,x.b.value=this.b[0].texture,x.px.value.set(1/o,1/a),x.ex.value=this.exp,x.time.value=(i*60|0)%997,x.hit.value=this.grey||0,this.pass(this.mFin,null),s.autoClear=l,s.shadowMap.autoUpdate=u}};var I={cars:[],peds:[],player:null,t:0,scene:null,heat:0,calm:0,events:[],rain:0,limit:{cars:26,bikes:20,peds:26},cam:null},Hn=(n,t)=>{let e=(n-t)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e},Rn=(n,t,e)=>n<t?t:n>e?e:n,he=Math.random,dr=n=>n[he()*n.length|0],pr=class{constructor(t,e,i,s,r,o){this.t=t,this.s=Si[t],this.x=e,this.z=i,this.yaw=s,this.y=o??tn(e,i,1e9,0,!1),this.vx=this.vz=this.vy=0,this.steer=0,this.pitch=this.roll=0,this.mode="idle",this.hp=100,this.color=r||dr(co),this.wa=0,this.bz=this.bx=0,this.air=!1,this.age=0,this.sync(0),I.cars.push(this)}get v(){return this.vx*Math.sin(this.yaw)+this.vz*Math.cos(this.yaw)}setV(t){this.vx=Math.sin(this.yaw)*t,this.vz=Math.cos(this.yaw)*t}rider(t){if(this.man&&this.man.free(),!t){this.man=null;return}this.man=new ao({...t,h:1}),this.man.g.matrixAutoUpdate=!1,I.scene.add(this.man.g),this.pr=0,this.sync(0)}remove(){this.man&&(this.man.free(),this.man=null);let t=I.cars.indexOf(this);t>=0&&I.cars.splice(t,1),this.dead=!0}sync(t){let e=this.s;if(e.fly||(this.wa=(this.wa+this.v*t/e.r)%6.2832),e.two){let i=Rn(-this.steer*Math.abs(this.v)*.16,-.62,.62),s=this.man&&Math.abs(this.v)<.6?.05:0;this.bz+=((this.fall?1.32:this.man?i+s:.13)-this.bz)*Math.min(1,t*7||1)}else e.fly||(this.bz+=(Rn((this.latA||0)*.006,-.07,.07)-this.bz)*Math.min(1,t*8),this.bx+=(Rn(-(this.accA||0)*.0035,-.05,.05)-this.bx)*Math.min(1,t*7));if(this.man){let i=this.man.g;i.position.set(this.x,this.y,this.z);let s=this.X||={...e,sz:e.sz};s.steer=Rn(-this.steer,-.5,.5),s.turn=Rn(-this.steer*.8,-.5,.5),s.stop+=((Math.abs(this.v)<.7?1:0)-(s.stop||0))*Math.min(1,t*6),s.stop>=0||(s.stop=0),s.lean=e.lean+(e.two?Math.min(.25,Math.abs(this.v)*.006):0),this.man.pose("ride",0,t||.001,I.t,this.act||null,s),Ap(this,i.matrix),i.matrixWorldNeedsUpdate=!0}}drive(t,e,i,s){let r=this.s;if(r.fly)return this.fly(t,e,i,s);let o=Math.sin(this.yaw),a=Math.cos(this.yaw),c=-a,l=o,u=this.vx*o+this.vz*a,f=this.vx*c+this.vz*l,p=ua(this.x,this.z);p&&this.y<p.y+.3&&(e*=.25,u*=1-t*1.8),this.hp<=0&&(e=0);let m=u;if(!this.air){e&&Math.sign(e)!==Math.sign(u)&&Math.abs(u)>.6?u+=Math.sign(e)*19*t:e>0?u+=r.acc*e*Math.max(0,1-(u/r.max)**2)*t:e<0?u+=r.acc*.6*e*Math.max(0,1+u/9)*t:u-=Math.sign(u)*Math.min(Math.abs(u),(1.3+Math.abs(u)*.035)*t),s&&(u-=Math.sign(u)*Math.min(Math.abs(u),7*t));let d=Math.sin(this.pitch);u+=d*6*t;let v=.62/(1+Math.abs(u)*.055);this.steer+=(i*v-this.steer)*Math.min(1,t*(i?7:11));let _=u/r.wb*Math.tan(this.steer),y=r.grip*(s?1.5:1.15),w=y/Math.max(3,Math.abs(u));_=Rn(_,-w,w),this.yaw-=_*t*(s?1.35:1),this.latA=_*u,f*=Math.exp(-(s?1.3:r.grip*1.05)*t)}this.accA=(u-m)/Math.max(t,.001),this.skid=!this.air&&(Math.abs(f)>2.6||s&&Math.abs(u)>5);let g=Math.sin(this.yaw),x=Math.cos(this.yaw);if(this.vx=o*u+c*f,this.vz=a*u+l*f,!this.air&&!s){let d=this.vx*g+this.vz*x,v=this.vx*-x+this.vz*g,_=Math.exp(-r.grip*t*1.3);this.vx=g*d-x*v*_,this.vz=x*d+g*v*_}this.move(t)}fly(t,e,i,s){let r=this.lift??0;this.rot=Math.min(34,(this.rot||0)+t*14);let o=this.rot>20,a=tn(this.x,this.z,this.y+.5,.8);if(o){this.vy+=(r*9-this.vy)*Math.min(1,t*1.8);let c=Math.sin(this.yaw),l=Math.cos(this.yaw),u=Math.min(1,Math.max(0,(this.y-a)/3));this.yaw-=i*1.3*t;let f=this.s.max*e*u;this.vx+=(c*f-this.vx)*Math.min(1,t*.9),this.vz+=(l*f-this.vz)*Math.min(1,t*.9)}this.y+=this.vy*t,this.x+=this.vx*t,this.z+=this.vz*t,this.y<=a&&(this.vy<-7&&this.hurt(-this.vy*3),this.y=a,this.vy=Math.max(0,this.vy),this.vx*=1-t*4,this.vz*=1-t*4),this.y=Math.min(this.y,900),ki(this,2.2,this.y+.4,2.4)&&this.bounce(),this.pitch+=(Rn(e*.28,-.28,.28)-this.pitch)*t*2,this.roll+=(i*.22-this.roll)*t*2}bounce(){let t=this.vx*fi.x+this.vz*fi.z;return t<0?(this.vx-=fi.x*t*1.22,this.vz-=fi.z*t*1.22,t<-3&&(this.hurt(-t*1.1),this.fxHit(-t,fi.x,fi.z)),-t):0}fxHit(t,e,i){let s=I.player?Math.hypot(this.x-I.player.x,this.z-I.player.z):0;Mt("crash",Math.min(1,t/14)*Math.max(0,1-s/90)),Ge(this.x-e*this.s.w*.5,this.y+.6,this.z-i*this.s.w*.5,Math.min(26,4+t),{sp:6})}hurt(t){this.hp=Math.max(0,this.hp-t*(this.s.two?.8:.55)),this.mode==="player"&&I.events.push(["hit",t])}move(t){let e=this.s.l/2-this.s.w*.5,i=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*t/.8)),s=0;for(let d=0;d<i;d++){this.x+=this.vx*t/i,this.z+=this.vz*t/i;let v=Math.sin(this.yaw),_=Math.cos(this.yaw);for(let y of this.s.l>6?[e,0,-e]:this.s.two?[0]:[e,-e]){let w={x:this.x+v*y,z:this.z+_*y},M=w.x,b=w.z;if(ki(w,this.s.w*.5,this.y+.3,1.2)){let E=w.x-M,S=w.z-b;this.x+=E,this.z+=S,y&&(this.yaw+=Rn((E*_-S*v)/(Math.abs(y)+1)*Math.sign(y),-.12,.12)*.6),s=Math.max(s,this.bounce())}}}let r=Math.hypot(this.x,this.z);r>U.R+60&&(this.x*=(U.R+60)/r,this.z*=(U.R+60)/r,this.vx*=.5,this.vz*=.5,I.events.push(["edge"]));let o=Math.sin(this.yaw),a=Math.cos(this.yaw),c=this.s.wb/2,l=(d,v)=>tn(this.x+o*d+a*v,this.z+a*d-o*v,this.y,.9),u=l(c,0),f=l(-c,0),p=l(0,this.s.w/2),h=l(0,-this.s.w/2),m=this.s.two?(u+f)/2:(u+f+p+h)/4;if(this.air)this.vy-=15*t,this.y+=this.vy*t,this.y<=m&&(this.y=m,this.air=!1,this.vy<-7&&(this.hurt((-this.vy-6)*3),Mt("crash",.5),Ge(this.x,this.y+.1,this.z,12,{c:[.5,.48,.44,.5],size:.5,grow:1.5,g:0,life:.8})),this.vy=0);else{let d=(m-this.y)/t;d<this.vy-15*t-.8&&Math.abs(this.v)>7?this.air=!0:(this.vy=Rn(d,-12,12),this.y+=(m-this.y)*Math.min(1,t*22))}let g=this.air?this.pitch+Rn(-this.vy*.02-this.pitch,-.3,.3)*t*2:Math.atan2(f-u,this.s.wb),x=this.air?this.roll:Math.atan2(p-h,this.s.w);return this.pitch+=(Rn(g,-.5,.5)-this.pitch)*Math.min(1,t*11),this.roll+=(Rn(this.s.two?0:-x*-1,-.4,.4)-this.roll)*Math.min(1,t*10),s}},L2=[27,23,14,15,14,12.5,10,7.5,5,4.2],Jt={};function z2(n,t){let e=t.w/2;if(t.one){let r=(t.w-1.4)/t.ln,o=n.s.two&&t.k>2?t.ln-1:n.lane%t.ln;return-e+.7+r*(o+.5)+(n.s.two?r*.2:0)}let i=Math.max(1,t.ln>>1),s=(e-.7)/i;return t.k>=7?n.s.two?Math.max(.9,e-1.5):Math.max(.7,Math.min(e*.42,e-1.8)):s*((n.s.two?i-1:n.lane%i)+(n.s.two?.72:.5))}function kx(n){let t=n.e,e=n.dir,i=U.nodes[e>0?t.b:t.a],s=i.e.filter(f=>f!==t&&!(f.one&&f.a!==i.i)&&f.k<(n.s.l>6?8:10)&&!(n.s.two&&f.k<3)&&(f.k<9||t.k>=8));s.length||(s=i.e.filter(f=>f!==t&&!(f.one&&f.a!==i.i)));let r,o=!1;if(s.length){let f=qr(t,e>0?t.len:0),p=f[0]*e,h=f[1]*e,m=0,g=s.map(v=>{let _=qr(v,v.a===i.i?0:v.len),y=v.a===i.i?1:-1,w=(_[0]*p+_[1]*h)*y,M=(w<-.75?.02:.35+Math.max(0,w)*1.6)*[5,5,1.4,4,3.4,2.6,1.6,.8,.5,.15][v.k];return m+=M,M}),x=he()*m,d=0;for(;d<g.length-1&&(x-=g[d])>0;)d++;r=s[d]}else{if(t.one){n.end=!0;return}r=t,o=!0}let a=o?-e:r.a===i.i?1:-1,c=Math.max(...i.e.map(f=>f===t?0:f.w)),l=i.sig&&n.sig!==i.sig;n.sig=i.sig;let u=n.pts[n.pts.length-1];if(u&&l){let f=qr(t,e>0?t.len:0);u.st=[i.sig,f[0]*e,f[1]*e]}else u&&i.e.length>2&&t.k>6&&r.k<t.k&&(u.v=Math.min(u.v,3));Bx(n,r,a,i.e.length>2?c/2+1.5:0)}function D2(n,t){let e=U.nodes[t>0?n.b:n.a];if(e.e.length<3)return e.e.length<2?2:0;let i=0;for(let s of e.e)s!==n&&(i=Math.max(i,s.w));return i/2+(e.sig?4.5:1.5)}function Bx(n,t,e,i,s){let r=z2(n,t)*e,o=t.len*.42,a=s??Math.min(i,o),c=Math.min(D2(t,e),o),l=L2[t.k]*(n.sp||1),u=[],f=t.len-a-c,p=Math.max(1,Math.ceil(f/7));for(let m=0;m<=p;m++){let g=a+f*m/p;Qe(t,e>0?g:t.len-g,r,Jt),u.push({x:Jt.x,z:Jt.z,o:Jt.o,v:l,e:t})}let h=n.pts[n.pts.length-1];if(h&&n.pts.length>1){let m=n.pts[n.pts.length-2],g=u[0],x=u[1]||u[0],d=Math.hypot(g.x-h.x,g.z-h.z),v=Math.hypot(h.x-m.x,h.z-m.z)||1,_=Math.hypot(x.x-g.x,x.z-g.z)||1,y=(h.x-m.x)/v,w=(h.z-m.z)/v,M=(x.x-g.x)/_,b=(x.z-g.z)/_,E=y*M+w*b,S=E>.9?l:E>.5?7:4.6;if(E<.9&&(h.v=Math.min(h.v,S+1.5)),d>2.5){let T=Math.max(2,Math.ceil(d/2.2));for(let R=1;R<T;R++){let L=R/T,N=1-L,B=d*.42,k=N*N*N*h.x+3*N*N*L*(h.x+y*B)+3*N*L*L*(g.x-M*B)+L*L*L*g.x,G=N*N*N*h.z+3*N*N*L*(h.z+w*B)+3*N*L*L*(g.z-b*B)+L*L*L*g.z;n.pts.push({x:k,z:G,o:h.o+(g.o-h.o)*L,v:Math.min(l,S),e:t})}}}n.pts.push(...u),n.e=t,n.dir=e}function mo(n,t,e,i,s){for(let r=0;r<8;r++){let o=he()*6.28,a=i?40+he()*220:130+he()*150,c=Ne(n+Math.cos(o)*a,t+Math.sin(o)*a,8,1);if(!c)continue;let l=c.e;if(l.len<14||s==="garbage"&&(l.k<5||l.k>8)||e&&l.k<3||l.k>=7&&he()<(e?.35:.6))continue;let u=l.one||he()<.5?1:-1,f=Rn(u>0?c.s:l.len-c.s,1,l.len*.5);if(Qe(l,u>0?f:l.len-f,0,Jt),Math.hypot(Jt.x-n,Jt.z-t)<(i?25:95)||I.cars.some(d=>Math.hypot(d.x-Jt.x,d.z-Jt.z)<12))continue;let h=s||(e?he()<.94?"scooter":"bigbike":l.k<3?dr(["sedan","suv","sedan2","truck","hatch","bus"]):dr(["sedan","sedan2","suv","suv","hatch","hatch","sedan2","taxi","truck","truck",l.k<7?"bus":"sedan",l.k>4?"garbage":"sedan",he()<.2?"sport":"sedan"]));if(h==="garbage"&&I.cars.some(d=>d.t==="garbage"))continue;let m=new pr(h,Jt.x,Jt.z,0);if(m.mode="ai",m.lane=he()*4|0,m.sp=(h==="bus"?.78:h==="garbage"?.5:.86)+he()*.3,m.pts=[],m.i=0,m.f=0,m.cv=6,m.wait=0,m.ign=0,Bx(m,l,u,0,f),m.pts.length<2&&kx(m),m.pts.length<2){m.remove();continue}let g=m.pts[1],x=m.pts[0];if(m.x=x.x,m.z=x.z,m.yaw=Math.atan2(g.x-x.x,g.z-x.z),e){let d=sl(he()*141|0);d.hel=dr(["#eeeeee","#1c1c20","#8c241c","#28508c","#caa0ac","#c0a030","#1c1c20","#d8d8d8"]),he()<.16&&h==="scooter"&&(m.box=he()<.5?"#d9417e":"#22964a"),m.rider(d)}return m.sync(0),m}return null}function U2(n,t){for(;n.pts.length-n.i<9&&!n.end;)kx(n);if(n.i>30&&(n.pts.splice(0,n.i-2),n.i=2),n.i>=n.pts.length-1){n.remove();return}let e=99,i=0,s=n.i,r=n.cv,o=r*r/9+6;{let _=-n.f;for(let y=n.i;y<n.pts.length-1;y++){let w=n.pts[y],M=n.pts[y+1],b=Math.hypot(M.x-w.x,M.z-w.z);if(_>o+12)break;let E=Math.max(0,_);if(e=Math.min(e,Math.sqrt(w.v*w.v+2*3.5*E)),w.st&&y>n.i){let S=da(w.st[0],w.st[1],w.st[2],I.t);if(S===2||S===1&&_>r*1.2){let T=_-n.s.l/2-.5;e=Math.min(e,T<.8?0:Math.sqrt(8*T)),n.red=I.t}}_+=b}}n.hold>I.t&&(e=0);let a=Math.sin(n.yaw),c=Math.cos(n.yaw),l=(_,y,w,M)=>{let b=_.x-n.x,E=_.z-n.z,S=b*a+E*c;if(S<.2||S>o+14||Math.abs(b*-c+E*a)>n.s.w/2+w+.3||Math.abs((_.y??n.y)-n.y)>3)return;let R=S-n.s.l/2-y-1.6,L=R<.2?0:Math.sqrt(10*R);L<e&&(e=L,n.blk=_,L<.5&&(n.stuck=1))};if(n.stuck=0,n.blk=null,n.ign<I.t)for(let _ of I.cars){if(_===n)continue;let y=Math.sin(_.yaw)*a+Math.cos(_.yaw)*c;y<-.4&&_.mode==="ai"||l(_,y*y>.5?_.s.l/2:_.s.w/2,y*y>.5?_.s.w/2:_.s.l/2*.7)}for(let _ of I.peds)l(_,.3,.35);I.player&&!I.player.car&&l(I.player,.4,.4),n.stuck&&I.t-(n.red||-9)>2?(n.wait+=t,n.wait>2.5&&!n.hk&&n.blk&&(n.blk===I.player||n.blk===I.player?.car)&&(n.hk=1,Mt(n.s.two?"beep":"horn",Math.max(0,.7-Math.hypot(n.x-I.player.x,n.z-I.player.z)/60))),n.wait>7&&(n.ign=I.t+3,n.wait=0,n.hk=0)):n.wait=Math.max(0,n.wait-t);let u=e>r?2.8:-9;for(n.cv=Math.max(0,u>0?Math.min(e,r+u*t):Math.max(e,r+u*t)),n.accA=(n.cv-r)/Math.max(t,.001),n.f+=n.cv*t;;){let _=n.pts[n.i],y=n.pts[n.i+1];if(!y)return;let w=Math.hypot(y.x-_.x,y.z-_.z);if(n.f<w)break;n.f-=w,n.i++}let f=_=>{let y=n.i,w=n.f+_;for(;y<n.pts.length-2;y++){let T=Math.hypot(n.pts[y+1].x-n.pts[y].x,n.pts[y+1].z-n.pts[y].z);if(w<=T)break;w-=T}let M=n.pts[y],b=n.pts[y+1],E=Math.hypot(b.x-M.x,b.z-M.z)||1,S=Math.min(1,w/E);return[M.x+(b.x-M.x)*S,M.z+(b.z-M.z)*S,M.o+(b.o-M.o)*S]},p=f(0),h=f(n.s.wb*.9+.6+n.cv*.1);n.x=p[0],n.z=p[1];let m=$t(p[0],p[1])+p[2]+Ps+.03,g=$t(h[0],h[1])+h[2]+Ps+.03;n.y+=(m-n.y)*Math.min(1,t*14);let x=Math.atan2(h[0]-p[0],h[1]-p[1]),d=Hn(x,n.yaw),v=n.yaw;n.yaw+=d*Math.min(1,t*(2+n.cv*.75)),n.steer+=(Rn(-d*1.3,-.5,.5)-n.steer)*Math.min(1,t*6),n.pitch+=(Rn(-Math.atan2(g-m,Math.hypot(h[0]-p[0],h[1]-p[1])||1),-.3,.3)-n.pitch)*Math.min(1,t*5),n.latA=-(n.yaw-v)/Math.max(t,.001)*n.cv,n.setV(n.cv)}function ff(n,t,e){if(n.vx=t,n.vz=e,n.mode="loose",n.lt=0,n.man&&Math.hypot(t,e)>3){let i=n.man.o;n.rider(null),n.fall=!0,Ti(n.x,n.z,i).knock(t*.7,e*.7,4)}}function F2(n,t){let e=n.s.w*.5,i=t.s.w*.5,s=Math.max(0,n.s.l/2-e),r=Math.max(0,t.s.l/2-i);if(Math.hypot(n.x-t.x,n.z-t.z)>s+r+e+i||Math.abs(n.y-t.y)>2)return;let a=(x,d)=>d>.3?x.s.l>6?[d,d/3,-d/3,-d]:[d,0,-d]:[0],c=0,l,u;for(let x of a(n,s))for(let d of a(t,r)){let v=n.x+Math.sin(n.yaw)*x-t.x-Math.sin(t.yaw)*d,_=n.z+Math.cos(n.yaw)*x-t.z-Math.cos(t.yaw)*d,y=Math.hypot(v,_),w=e+i-y;w>c&&(c=w,l=v/(y||1),u=_/(y||1))}if(!c)return;let f=n.s.l*n.s.w*n.s.h,p=t.s.l*t.s.w*t.s.h,h=p/(f+p),m=(n.vx-t.vx)*l+(n.vz-t.vz)*u,g=t.mode==="ai"&&m>-1.5;if(n.x+=l*c*(g?1:h),n.z+=u*c*(g?1:h),g||(t.x-=l*c*(1-h),t.z-=u*c*(1-h)),m<0){let x=-m*1.25,d=t.vx-l*x*(1-h),v=t.vz-u*x*(1-h);if(n.vx+=l*x*h,n.vz+=u*x*h,m<-1.5&&t.mode!=="player"&&t.mode!=="chase"?(ff(t,d,v),t.yr=Rn((l*Math.cos(t.yaw)-u*Math.sin(t.yaw))*m*.16,-2.2,2.2)):g||(t.vx=d,t.vz=v),m<-3&&(n.hurt(-m*h),t.hurt(-m*(1-h)),n.fxHit(-m,l,u),n.mode==="player"||t.mode==="player")){let _=n.mode==="player"?t:n;I.events.push(["ram",_,-m])}}}var Vx=["cell_phone_textmessage","cell_phone_textmessage","cell_phone_listen_01","idle_neutral_01","drink_drinking","gestic_talk_neutral_01"],hf=class{constructor(t,e,i){this.o=i,this.man=new ao(i),this.x=t,this.z=e,this.y=$t(t,e),this.yaw=he()*6,this.v=0,this.sp=.95+he()*.55,this.hp=70,this.brave=he()<(this.man.c.fem?.14:.4)?1:0,I.scene.add(this.man.g),I.peds.push(this),this.st="walk",this.gt=0,this.rk=he()}knock(t,e,i,s=1.3){this.npc||(this.st==="go"&&this.man.hold(null),this.sync(),this.man.wrOk||(this.man.pose("move",0,.02,I.t,null,{force:1}),this.man.wrOk=1),this.man.knock(t,i,e,0,s),this.act=null,this.down=1,this.st="rag",this.kt=I.t)}hit(t,e,i,s,r,o=1.4){if(this.npc)return this.man.jolt(0,.4,.5),I.events.push(["npc",this]),!1;if(this.st==="rag")return this.hp-=t*.6,this.man.push(1,e*s*1.6,1.2,i*s*1.6),!0;this.hp-=t,this.by=r,this.idle=0,this.act=null;let a=Math.cos(this.yaw),c=Math.sin(this.yaw);return this.man.jolt(e*a-i*c,e*c+i*a,Math.min(1.1,.35+t*.02)),this.vx=e*s*.5,this.vz=i*s*.5,this.sg=I.t+.34,this.hp<=0||s>5.2||t>24&&he()<.45?(this.knock(e*s*.75,i*s*.75,1+s*.22,o),!0):(this.st!=="cop"&&(this.st=this.brave&&this.hp>18?"fight":"flee",this.ft=I.t+14),!1)}remove(){this.man.free();let t=I.peds.indexOf(this);t>=0&&I.peds.splice(t,1),this.dead=!0}sync(){this.man.rag||(this.man.g.position.set(this.x,this.y,this.z),this.man.g.rotation.y=this.yaw)}scare(t=7){!this.down&&this.st!=="cop"&&this.st!=="fight"&&this.st!=="npc"&&this.st!=="go"&&(this.st="flee",this.ft=I.t+t,this.idle=0)}step(t){let e=I.player,i=this.man;if(this.st==="rag"){i.pose("rag",0,t,I.t);let p=i.g.position;this.x=p.x,this.z=p.z,this.y=p.y-.1;let h=i.rag;this.hp<=0?this.ko||(this.ko=I.t):h&&h.slow>.9+this.rk&&(this.yaw=i.rise(),this.y=tn(this.x,this.z,this.y+.5,.6),this.st="up",this.gt=0,this.down=0);return}if(this.st==="up"){this.gt+=t,this.sync(),i.pose(this.gt<.7?"crouch":"move",0,t,I.t),this.gt>1.15&&(this.st=this.man.o.c===il?"cop":this.brave&&this.hp>30?"fight":"flee",this.ft=I.t+12);return}let s,r,o=this.sp,a="move",c=null,l=null,u=Math.hypot(e.x-this.x,e.z-this.z);if(this.st==="fight"||this.st==="cop"){let p=this.st==="cop",h=this.foe&&!this.foe.down&&!this.foe.dead?this.foe:e,m=h.x-this.x,g=h.z-this.z,x=Math.hypot(m,g);s=h.x,r=h.z,!p&&(I.t>this.ft||x>22||h===e&&e.car)||p&&!(I.stars>0)?(this.st="walk",this.e=null,o=0):h.down||h.dead?(o=x<2.2?0:1.2,!p&&I.t>this.ft-9&&(this.st="walk",this.e=null)):x>1.15?o=x>3?5.2:2:o=0,x<2.6&&!this.act&&!h.down&&(c={k:"guard",u:0,w:1},x<1.45&&I.t>(this.na||0)&&!(this.sg>I.t)&&(this.na=I.t+.9+he()*1.1,this.act={k:dr(p?["punchR","punchL","kick"]:["punchR","punchL","punchR","upper","kick"]),u:0}))}else if(this.st==="flee"){I.t>this.ft&&(this.st="walk",this.e=null);let p=this.from||e,h=Math.atan2(this.x-p.x,this.z-p.z)+Math.sin(this.rk*90)*.7;s=this.x+Math.sin(h)*5,r=this.z+Math.cos(h)*5,o=4.6+this.rk}if(this.st==="npc"){o=0;let p=u<9?Math.atan2(e.x-this.x,e.z-this.z):this.fy;s=this.x+Math.sin(p),r=this.z+Math.cos(p),this.ic&&(l={idle:this.ic})}if(this.st==="go"&&(s=this.gx,r=this.gz,o=this.gv||3.2,Math.hypot(s-this.x,r-this.z)<1.1||I.t>this.gt0)){let p=this.on;this.on=null,this.st="walk",this.e=null,p?.(),o=0}if(this.st==="walk"){if(!this.e){let h=Ne(this.x,this.z,9,1);if(!h)return this.remove();this.e=h.e,this.s=h.s,this.d=he()<.5?1:-1,this.sd=he()<.5?1:-1}let p=e.car;if(p&&Math.hypot(p.vx,p.vz)>6){let h=this.x-p.x,m=this.z-p.z,g=Math.hypot(h,m),x=(h*p.vx+m*p.vz)/(g*Math.hypot(p.vx,p.vz)+.01);g<16&&x>.9&&this.scare(3)}if(this.idle>I.t)o=0,s=this.x+Math.sin(this.fy??this.yaw),r=this.z+Math.cos(this.fy??this.yaw),l={idle:this.ic};else{if(this.s+=this.d*o*t,this.s<1||this.s>this.e.len-1){let h=U.nodes[this.d>0?this.e.b:this.e.a],m=h.e.filter(g=>g!==this.e&&g.k>2);m.length?(this.e=dr(m),this.d=this.e.a===h.i?1:-1,this.s=this.d>0?1:this.e.len-1):this.d*=-1}Qe(this.e,Rn(this.s+this.d*1.5,0,this.e.len),this.sd*(this.e.w/2-.15),Jt),s=Jt.x,r=Jt.z,Math.hypot(s-this.x,r-this.z)>7&&(o=1.8,this.s-=this.d*o*t),he()<t*.012&&(this.idle=I.t+8+he()*14,this.fy=this.yaw+(he()-.5)*2,this.ic=this.clipOf(dr(Vx)))}}this.sg>I.t&&(this.x+=(this.vx||0)*t,this.z+=(this.vz||0)*t,o=0);let f=Math.atan2(s-this.x,r-this.z);if(this.yaw+=Hn(f,this.yaw)*Math.min(1,t*7),this.v+=(o-this.v)*Math.min(1,t*6),this.x+=Math.sin(this.yaw)*this.v*t,this.z+=Math.cos(this.yaw)*this.v*t,ki(this,.28,this.y),u<.8&&!e.car&&!e.down){let p=(.8-u)/(u||.1);this.x-=(e.x-this.x)*p,this.z-=(e.z-this.z)*p}if(this.y+=(tn(this.x,this.z,this.y,.8,!1)-this.y)*Math.min(1,t*12),this.act){let p=or[this.act.k],h=this.act.u;if(this.act.u+=t/p.d,c=this.act,c.w=Math.min(1,c.u*9,(1-c.u)*7),h<p.hit&&c.u>=p.hit){let m=this.foe&&!this.foe.down&&!this.foe.dead?this.foe:e,g=m.x-this.x,x=m.z-this.z,d=Math.hypot(g,x)||1;d<1.6&&Math.abs(Hn(Math.atan2(g,x),this.yaw))<.9&&(m===e?I.events.push(["struck",this.act.k==="kick"?11:7,g/d,x/d,this]):(m.hit(16,g/d,x/d,3,this),m.foe=this),Mt("punch",Math.max(0,1-u/25)))}this.act.u>=1&&(this.act=null),c=c.u<1?c:null}this.gw=(this.gw||0)+((c?.k==="guard"?1:0)-(this.gw||0))*Math.min(1,t*8),c?.k==="guard"&&(c.w=this.gw),this.wv>I.t&&(a="wave_01"),i.umb(I.rain>.35&&this.rk<.6&&this.st==="walk"&&!l&&this.wv<=I.t),this.sync(),i.pose(a,this.v,t,I.t,c,l),i.wrOk=1}clipOf(t){return(this.man.c.fem&&!/listen_01|drink/.test(t)?"f_":"m_")+t}};function Ti(n,t,e){return new hf(n,t,e||sl(he()*131|0))}function Nx(n,t,e){for(let i=0;i<6;i++){let s=he()*6.28,r=e?12+he()*80:60+he()*45,o=Ne(n+Math.cos(s)*r,t+Math.sin(s)*r,9,0);if(!o||o.e.k<4||o.e.br||o.e.len<8)continue;let a=he()<.5?1:-1;if(Qe(o.e,o.s,a*(o.e.w/2-.15),Jt),Jt.o>.3)continue;let c=Ti(Jt.x,Jt.z);c.e=o.e,c.s=o.s,c.d=he()<.5?1:-1,c.sd=a;let l=he();if(l<.18)c.idle=I.t+20+he()*40,c.fy=Math.atan2(-Jt.dz*a,Jt.dx*a)+Math.PI+(he()-.5),c.yaw=c.fy,c.ic=c.clipOf(dr(Vx));else if(l<.34){let u=he()*6.28,f=Ti(Jt.x+Math.sin(u)*1.05,Jt.z+Math.cos(u)*1.05);f.e=c.e,f.s=c.s,f.d=c.d,f.sd=a,c.fy=c.yaw=u,f.fy=f.yaw=u+Math.PI,c.idle=f.idle=I.t+25+he()*50,c.ic=c.clipOf(he()<.25?"gestic_talk_angry_01":"gestic_talk_neutral_01"),f.ic=f.man.c.fem?"f_gestic_listen_neutral_01":"m_gestic_listen_neutral_02"}return}}var Hx=new Set,uf=[],Op=1e9,kp=1e9,Gx=()=>uf;function Wx(n,t,e){if(!e&&Math.hypot(n-Op,t-kp)<22)return;Op=n,kp=t,uf=[];let i=new Set,s=I.parkR||170;for(let r=Math.floor((n-s)/50);r<=Math.floor((n+s)/50);r++)for(let o=Math.floor((t-s)/50);o<=Math.floor((t+s)/50);o++)for(let a of U.edgeCells.get(r*4096+o)||[]){let c=a.e;if(i.has(c)||c.k<5||c.k>9||c.br)continue;i.add(c);let l=9,u=c.i*7919,f=()=>(u=u*1103515245+12345&2147483647,u/2147483647);for(;l<c.len-9;){for(let p of[1,-1]){let h=f(),m=c.i*4e3+(l|0)*2+(p>0?1:0),g=h<(c.w>6?.2:c.w>5.2?.09:0)&&c.k>5,x=!g&&h>(c.k>8?.8:.52),d=f(),v=x?1+(f()*3|0):1;if(!(!g&&!x))for(let _=0;_<v;_++){let y=m*4+_;if(Hx.has(y)||(Qe(c,l+(x?_*.85:0),p*(c.w/2-(g?.75:-.35)),Jt),Jt.o>.2||Math.hypot(Jt.x-n,Jt.z-t)>s))continue;let w=g?Math.atan2(Jt.dx*p,Jt.dz*p):Math.atan2(-Jt.dz*p,Jt.dx*p)+(d-.5)*.35+Math.PI,M=(b,E)=>_i(b,E).some(S=>Vn(S,b,E));M(Jt.x,Jt.z)||M(Jt.x+Math.sin(w)*(g?2:.8),Jt.z+Math.cos(w)*(g?2:.8))||M(Jt.x-Math.sin(w)*(g?2:.8),Jt.z-Math.cos(w)*(g?2:.8))||uf.push({id:y,t:g?["sedan","suv","hatch","sedan2","suv","sedan","truck","hatch","sedan2","taxi"][d*10|0]:"scooter",bz:g?0:.13,x:Jt.x,y:$t(Jt.x,Jt.z)+.03,z:Jt.z,yaw:w,c:co[(d*1e4+_*5|0)%co.length]})}}l+=5.4+f()*3}}}var go=(n,t,e)=>{let i=null,s=e;for(let r of uf){let o=Math.hypot(r.x-n,r.z-t);o<s&&(s=o,i=r)}return i};function Da(n){Hx.add(n.id);let t=new pr(n.t,n.x,n.z,n.yaw,n.c,n.y);return Wx(Op,kp,!0),t}function N2(n){let t=I.player,e=I.stars=Math.min(5,Math.ceil(I.heat-.001)),i=I.cars.filter(c=>c.mode==="chase");if(!e){for(let c of i)c.mode="idle",c.bye=I.t;I.near=1e9;return}let s=[0,1,2,3,4,6][e];if(i.length<s&&I.t>(I.nc||0)){I.nc=I.t+2.5;for(let c=0;c<8;c++){let l=he()*6.28,u=90+he()*80,f=Ne(t.x+Math.cos(l)*u,t.z+Math.sin(l)*u,7,1);if(!f||(Qe(f.e,f.s,0,Jt),Math.hypot(Jt.x-t.x,Jt.z-t.z)<60))continue;let p=new pr("police",Jt.x,Jt.z,Math.atan2(Jt.dx,Jt.dz));p.mode="chase",p.y=$t(Jt.x,Jt.z)+Jt.o,p.crew=2;break}}let r=1e9;for(let c of i){let l=t.x-c.x,u=t.z-c.z,f=Math.hypot(l,u);if(r=Math.min(r,f),f>420){c.remove();continue}if(f>38&&I.t>(c.rt||0)){c.rt=I.t+2+he();let y=fa(c.x,c.z,t.x,t.z);c.path=y?y.pts:null,c.pi=1}let p=t.x,h=t.z;if(f>38&&c.path){for(;c.pi<c.path.length-1&&Math.hypot(c.path[c.pi][0]-c.x,c.path[c.pi][1]-c.z)<7+Math.abs(c.v)*.28;)c.pi++;[p,h]=c.path[c.pi]}else t.car&&(p+=t.car.vx*.35,h+=t.car.vz*.35);let m=Hn(Math.atan2(p-c.x,h-c.z),c.yaw),g=c.v,x=Math.abs(m)>1?.45:1,d=Rn(-m*2.2,-1,1),v=Math.abs(m)>1.2&&g>12,_=f<14&&!t.car?3:Math.max(9,34-Math.abs(m)*30);if(g>_&&(x=-.7),f<6&&!t.car&&(x=g>.5?-1:0),Math.abs(g)<1&&f>8?c.sk=(c.sk||0)+n:c.sk=Math.max(0,(c.sk||0)-n*2),c.sk>1.4&&(c.rv=I.t+1.1,c.sk=0),c.rv>I.t&&(x=-1,d=-d),c.drive(n,x,d,v),c.crew&&!t.car&&f<15&&Math.abs(c.v)<3){let y=c.crew-- >1?1:-1,w=new hf(c.x+Math.cos(c.yaw)*1.4*y,c.z-Math.sin(c.yaw)*1.4*y,{c:il,h:1});w.y=c.y,w.st="cop",w.hp=110,w.brave=1,w.yaw=c.yaw}}I.near=r,I.siren=r<160?.06*(1-r/160)+.008:0,r>130?(I.calm+=n,I.calm>9&&(I.heat=Math.max(0,I.heat-1),I.calm=4,I.heat<.5&&(I.heat=0,I.events.push(["clear"])))):I.calm=0;let o=t.car?Math.abs(t.car.v)<1.6:!0,a=I.peds.some(c=>c.st==="cop"&&!c.down&&Math.hypot(c.x-t.x,c.z-t.z)<2.2);(t.car&&r<6||a||t.down)&&r<40&&o&&!(t.fight>I.t)?(I.bust=(I.bust||0)+n,I.bust>3.2&&(I.bust=0,I.events.push(["busted"]))):I.bust=Math.max(0,(I.bust||0)-n)}var en;function Xx(){let n=[0],t=U.train;for(let e=1;e<t.length;e++)n.push(n[e-1]+Math.hypot(t[e][0]-t[e-1][0],t[e][1]-t[e-1][1]));en={L:n,len:n[n.length-1],s:2e3,v:24,c:[],n:6};for(let e=0;e<6;e++){let i=new An,s=Ie("#dfe3e4"),r=Ie("#e8a51e"),o=Ie("#20262a"),a=Ie("#1c4f94");i.box(0,.9,0,2.9,2.9,19.4,0,s,Ie("#a9b0b3")),i.box(0,1.9,0,2.94,1,18,0,o),i.box(0,1.25,0,2.93,.3,19.4,0,a),i.box(0,.4,0,2.3,.55,17,0,Ie("#33383b")),e===0&&(i.box(0,.8,9.75,2.7,1.4,.3,0,r),i.box(0,2.1,9.75,2.5,1.2,.2,0,o)),e===5&&(i.box(0,.8,-9.75,2.7,1.4,.3,0,r),i.box(0,2.1,-9.75,2.5,1.2,.2,0,o));let c=new ie(i.geo(),new be({vertexColors:!0,roughness:.35,metalness:.4}));c.castShadow=!0,I.scene.add(c),en.c.push(c)}I.train=en}var Ox=n=>{let t=0,e=en.L.length-2;for(;t<e;){let o=t+e+1>>1;en.L[o]<=n?t=o:e=o-1}let i=(n-en.L[t])/(en.L[t+1]-en.L[t]||1),s=U.train[t],r=U.train[t+1];return[s[0]+(r[0]-s[0])*i,s[1]+(r[1]-s[1])*i]};function O2(n){en.s+=en.v*n,en.s>en.len-5&&(en.s=130);let t=I.player;en.c.forEach((i,s)=>{let r=en.s-s*20,o=Ox(Math.max(0,r+8)),a=Ox(Math.max(0,r-8)),c=(o[0]+a[0])/2,l=(o[1]+a[1])/2,u=$t(o[0],o[1]),f=$t(a[0],a[1]);i.position.set(c,(u+f)/2+.1,l),i.rotation.set(-Math.atan2(u-f,16),Math.atan2(o[0]-a[0],o[1]-a[1]),0,"YXZ"),s===0&&(en.x=c,en.z=l);let p=(o[0]-a[0])/16,h=(o[1]-a[1])/16,m=(g,x,d)=>{let v=g.x-c,_=g.z-l;Math.abs(v*p+_*h)<10+x&&Math.abs(v*-h+_*p)<1.6+x&&Math.abs(g.y-i.position.y)<4&&d(p,h,Math.sign(v*-h+_*p)||1)};if(Math.hypot(t.x-c,t.z-l)<200){for(let g of I.cars)m(g,g.s.w/2,(x,d,v)=>{g.x+=-d*v*.5,g.z+=x*v*.5,g.mode==="ai"&&ff(g,0,0),g.vx=x*20-d*v*8,g.vz=d*20+x*v*8,g.hurt(40),g.fxHit(18,-d*v,x*v)});!t.car&&!t.down&&m(t,.4,(g,x,d)=>I.events.push(["train",g*16-x*d*6,x*16+g*d*6]))}});let e=Math.hypot(en.x-t.x,en.z-t.z);e<170&&I.t>(en.h||0)&&(en.h=I.t+14,Mt("train",1-e/200))}var Np=0;function qx(n,t){let e=I.player;if(I.t+=n,I.siren=0,t){for(let s=0;s<I.limit.cars;s++)mo(e.x,e.z,!1,!0);for(let s=0;s<I.limit.bikes;s++)mo(e.x,e.z,!0,!0);for(let s=0;s<I.limit.peds;s++)Nx(e.x,e.z,!0)}if(Np+=n,Np>.22){Np=0;let s=0,r=0;for(let a of[...I.cars]){let c=Math.hypot(a.x-e.x,a.z-e.z);if(a!==e.car&&a.mode!=="chase"&&(c>330||a.mode==="loose"&&a.lt>40&&c>70||a.bye&&I.t-a.bye>12&&c>40)){(!a.keep||c>600)&&a.remove();continue}a.mode==="ai"&&(a.s.two?r++:s++)}let o=e.y-$t(e.x,e.z)>120?.3:1;s<I.limit.cars*o&&mo(e.x,e.z,!1),r<I.limit.bikes*o&&mo(e.x,e.z,!0);for(let a of[...I.peds])Math.hypot(a.x-e.x,a.z-e.z)>130&&a.remove();I.peds.length<I.limit.peds&&Nx(e.x,e.z)}Wx(e.x,e.z),N2(n),O2(n);for(let s of[...I.cars]){if(s.mode==="ai")U2(s,n);else if(s.mode==="loose"||s.mode==="idle")if(Math.abs(s.vx)+Math.abs(s.vz)>.15||s.air){s.yaw+=(s.yr||0)*n,s.yr=(s.yr||0)*(1-Math.min(1,n*2));let o=s.v;s.s.fly?s.fly(n,0,0):s.drive(n,0,0,!0)}else s.vx=s.vz=0,s.lt=(s.lt||0)+n,s.s.fly&&(s.rot=Math.max(0,(s.rot||0)-n*8));s.hp<35&&!s.dead&&he()<n*14&&Ge(s.x+Math.sin(s.yaw)*s.s.l*.4,s.y+.9,s.z+Math.cos(s.yaw)*s.s.l*.4,1,{sp:.5,vy:1.4,g:-.6,life:1.6,size:.4,grow:.9,c:s.hp<1?[.06,.06,.06,.6]:[.55,.55,.55,.35]})}let i=I.cars.filter(s=>s.mode!=="ai"&&(Math.abs(s.vx)+Math.abs(s.vz)>.3||s===e.car));for(let s of i)if(!(s.s.fly&&s.y-$t(s.x,s.z)>3)){for(let r of[...I.cars])s!==r&&!r.dead&&!(i.includes(r)&&I.cars.indexOf(r)<I.cars.indexOf(s))&&F2(s,r);if(s===e.car||s.mode==="chase"){let r=go(s.x,s.z,s.s.l/2+2.4);if(r&&Math.hypot(s.vx,s.vz)>1){let o=Math.sin(s.yaw),a=Math.cos(s.yaw),c=r.x-s.x,l=r.z-s.z;Math.abs(c*-a+l*o)<s.s.w/2+.75&&Math.abs(c*o+l*a)<s.s.l/2+1.2&&Da(r)}}}for(let s of[...I.peds])if(s.step(n),!(s.dead||s.down&&I.t-s.kt<.5))for(let r of I.cars){let o=s.x-r.x,a=s.z-r.z;if(Math.abs(o)>7||Math.abs(a)>7||Math.abs(s.y-r.y)>2)continue;let c=Math.sin(r.yaw),l=Math.cos(r.yaw),u=o*c+a*l,f=o*-l+a*c;if(Math.abs(u)<r.s.l/2+.25&&Math.abs(f)<r.s.w/2+.25){let p=Math.hypot(r.vx,r.vz);if(p>3.5){if(s.down){s.kt=I.t,s.man.push(0,r.vx*.35,.8,r.vz*.35);continue}s.hp-=p*5,s.knock(r.vx*.8-l*f*1.5,r.vz*.8+c*f*1.5,1.6+Math.min(4.5,p*.22),.7),Mt("punch",1),Mt("crash",Math.min(.5,p/30)),r===e.car&&I.events.push(["ped",p,s.hp<=0])}else{if(s.down)continue;{let h=Math.sign(f)||1;s.x+=-l*h*.06,s.z+=c*h*.06}}}}for(let s of i){let r=Math.hypot(s.vx,s.vz);if(r<1.5||s.s.fly)continue;let o=Math.sin(s.yaw),a=Math.cos(s.yaw);ir(s.x,s.z,s.s.l/2+1,c=>{let l=Wt[c.k];if(l.k==="s"||Math.abs(c.y-s.y)>1.2||c.kt>I.t)return;let u=c.x-s.x,f=c.z-s.z;if(Math.abs(u*o+f*a)<s.s.l/2+.25&&Math.abs(u*-a+f*o)<s.s.w/2+.2){let p=ya(c,s.vx*1.15+(Math.random()-.5)*2,1.5+r*.16,s.vz*1.15+(Math.random()-.5)*2);p.kt=I.t+.5,Mt(l.sw==="metal"||c.k==="can"||c.k==="lpg"?"clang":"thud",Math.min(1,r/12)),l.boom&&r>9&&I.events.push(["boom",p])}})}for(let s of I.cars)s.sync(n)}var Bp=()=>en;var ln=matchMedia("(pointer:coarse)").matches||new URLSearchParams(location.search).has("touch"),Ua=!1,Yx=[],Gn=()=>Ua?innerHeight:innerWidth,ii=()=>Ua?innerWidth:innerHeight,hn=n=>Ua?n.clientY:n.clientX,_n=n=>Ua?innerWidth-n.clientX:n.clientY,$x=n=>Yx.push(n),Vp=()=>{Ua=ln&&innerHeight>innerWidth,document.documentElement.classList.toggle("rot",Ua);let n=document.getElementById("root");n.style.width=Gn()+"px",n.style.height=ii()+"px";for(let t of Yx)t()};addEventListener("resize",Vp);addEventListener("orientationchange",()=>setTimeout(Vp,250));Vp();async function Hp(){let n=document.documentElement;try{await(n.requestFullscreen?.({navigationUI:"hide"})||n.webkitRequestFullscreen?.())}catch{}try{await screen.orientation?.lock?.("landscape")}catch{}}var Gp=()=>!!(document.fullscreenElement||document.webkitFullscreenElement||navigator.standalone||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches);var fn=Math.random,dn=n=>n[fn()*n.length|0],Xt=Math.hypot,t1=(n,t,e)=>n<t?t:n>e?e:n,k2=n=>document.getElementById(n),Gi=n=>"NT$"+Math.round(n).toLocaleString(),gt,X,Zp,te={fines:[],charms:new Set,ch:0,luck:0,coffee:0,inv:0},e1=()=>({f:te.fines,a:[...te.charms],h:te.ch,i:te.inv});function n1(n){n&&(te.fines=Array.isArray(n.f)?n.f:[],te.charms=new Set(n.a||[]),te.ch=n.h|0,te.inv=n.i|0)}var Wp=(n,t,e)=>{let i=document.createElement("div");return i.id=n,i.style.cssText=t,e.append(i),i},ka,gl,df,yl=[];function B2(){let n=k2("hud"),t=document.createElement("style");t.textContent='.bub{position:absolute;left:0;top:0;max-width:230px;background:#fffffff2;color:#15191b;font-size:14px;font-weight:700;line-height:1.35;padding:6px 11px;border-radius:12px;text-shadow:none;opacity:0;transition:opacity .15s;will-change:transform;text-align:center}.bub:after{content:"";position:absolute;left:50%;bottom:-6px;margin-left:-6px;border:6px solid #0000;border-top-color:#fffffff2;border-bottom:0}.bub.cop{background:#16407ff2;color:#fff}.bub.cop:after{border-top-color:#16407ff2}.touch .bub{font-size:12.5px;max-width:190px}#dlg b{color:#ffd97a;margin-right:8px}',document.head.append(t);for(let e=0;e<5;e++){let i=document.createElement("div");i.className="bub",n.append(i),yl.push({e:i,o:null,t:0})}ka=Wp("dlg","position:absolute;left:50%;bottom:27%;transform:translateX(-50%);background:#000c;border-radius:10px;padding:10px 18px;font-size:17px;font-weight:600;line-height:1.45;max-width:min(620px,74vw);display:none;text-align:center",n),df=Wp("plog","position:absolute;left:50%;top:max(10px,env(safe-area-inset-top));transform:translateX(-50%);background:#0b2347d9;border-radius:8px;padding:6px 13px;font-size:13px;font-weight:600;opacity:0;transition:opacity .3s;white-space:nowrap;max-width:60vw;overflow:hidden;text-overflow:ellipsis",n),gl=Wp("sflash","position:fixed;inset:0;background:#fff;opacity:0;pointer-events:none;transition:opacity .45s",n)}function un(n,t,e=3.2,i){let s=yl.find(r=>r.o===n)||yl.find(r=>!r.o);s||(s=yl.reduce((r,o)=>o.t<r.t?o:r)),s.o=n,s.t=I.t+e,s.e.textContent=t,s.e.className=i?"bub cop":"bub",n.said=I.t}var Fa=new F;function V2(){for(let n of yl){if(!n.o)continue;let t=n.o,e=Xt(t.x-X.x,t.z-X.z);if(I.t>n.t||t.dead||e>32){n.o=null,n.e.style.opacity=0;continue}Fa.set(t.x,t.y+(t.s?.h?t.s.h+.35:t.down?.8:2.02),t.z).project(I.cam);let i=Fa.z<1&&Math.abs(Fa.x)<1.05&&Math.abs(Fa.y)<1.1;n.e.style.opacity=i?1:0,i&&(n.e.style.transform=`translate(${((Fa.x*.5+.5)*Gn()).toFixed(1)}px,${((.5-Fa.y*.5)*ii()-8).toFixed(1)}px) translate(-50%,-100%)`)}}var vl=n=>{df.textContent="\u{1F4FB} \u52E4\u52D9\u4E2D\u5FC3\uFF1A"+n,df.style.opacity=1,clearTimeout(vl.t),vl.t=setTimeout(()=>{df.style.opacity=0},5500)},yo=(n,t)=>{let e=Ne(n,t,9,2);return e&&U.names[e.e.name]||"\u5DE5\u696D\u5340"},Fn={walk:["\u4ECA\u5929\u4E2D\u5348\u5403\u4EC0\u9EBC\u597D\uFF1F","\u505C\u8ECA\u4F4D\u600E\u9EBC\u9019\u9EBC\u96E3\u627E","\u7B49\u4E00\u4E0B\u8981\u53BB\u5168\u806F\u55CE\uFF1F","\u5EE0\u88E1\u53C8\u8981\u52A0\u73ED\u4E86\u5566","66 \u5FEB\u901F\u9053\u8DEF\u53C8\u585E\u8ECA\u4E86","\u6B38\u4F60\u6709\u5E36\u767C\u7968\u55CE\uFF1F","\u9019\u6524\u725B\u8089\u9EB5\u4E0D\u932F\u5403\u5594","\u6211\u5148\u53BB\u90F5\u5C40\u9818\u500B\u5305\u88F9","\u665A\u9EDE\u53BB\u57D4\u5FC3\u8CB7\u98F2\u6599","\u963F\u5B24\u53EB\u6211\u65E9\u9EDE\u56DE\u5BB6","\u6700\u8FD1\u96FB\u8CBB\u6F32\u597D\u591A","\u4F60\u770B\u90A3\u53F0\u8ECA\u958B\u8D85\u5FEB","\u4E0B\u79AE\u62DC\u8981\u8F2A\u591C\u73ED","\u6A5F\u8ECA\u53C8\u8A72\u63DB\u6A5F\u6CB9\u4E86"],rain:["\u96E8\u600E\u9EBC\u8AAA\u4E0B\u5C31\u4E0B","\u5FEB\u8EB2\u5230\u9A0E\u6A13\u4E0B\u9762","\u6211\u7684\u8863\u670D\u9084\u667E\u5728\u5916\u9762\uFF01","\u65E9\u77E5\u9053\u5C31\u9A0E\u8ECA\u7A7F\u96E8\u8863","\u9019\u96E8\u4E0B\u6574\u5929\u4E86\u5427"],night:["\u5BB5\u591C\u5403\u9E7D\u9165\u96DE\u597D\u4E0D\u597D\uFF1F","\u9019\u9EBC\u665A\u9084\u5728\u4E0A\u73ED\u5594","\u65E9\u9EDE\u56DE\u5BB6\u5566\uFF0C\u5F88\u665A\u4E86","\u9644\u8FD1\u90A3\u9593\u9EB5\u5E97\u9084\u6709\u958B\u55CE"],hi:["\u4F60\u597D\u554A\uFF01","\u6B38\uFF0C\u4F60\u597D\u4F60\u597D","\u54C8\u56C9\uFF5E","\u5403\u98FD\u6C92\uFF1F"],chat:["\u6211\u5728\u5DE5\u696D\u5340\u4E0A\u73ED\u5341\u5E7E\u5E74\u4E86\uFF0C\u9019\u88E1\u8B8A\u597D\u591A\u3002","\u524D\u9762\u90A3\u689D\u8DEF\u665A\u4E0A\u5225\u9A0E\u592A\u5FEB\uFF0C\u6709\u6E2C\u901F\u7167\u76F8\u5594\u3002","\u7D05\u55AE\u53EF\u4EE5\u53BB\u8D85\u5546\u7E73\uFF0C\u5F88\u65B9\u4FBF\u3002","\u807D\u8AAA\u5EDF\u53E3\u7684\u7C64\u5F88\u6E96\uFF0C\u4F60\u53EF\u4EE5\u53BB\u62BD\u770B\u770B\u3002","\u5783\u573E\u8ECA\u4F86\u7684\u6642\u5019\uFF0C\u6574\u689D\u8857\u90FD\u6703\u885D\u51FA\u4F86\u3002","\u4F60\u4E5F\u4F4F\u9644\u8FD1\u55CE\uFF1F\u4EE5\u524D\u6C92\u770B\u904E\u4F60\u6B38\u3002","\u6709\u4EBA\u8AAA\u5728\u516C\u5712\u8DDF\u5EDF\u65C1\u908A\u64BF\u5230\u5E73\u5B89\u7B26\uFF0C\u6536\u96C6\u6EFF\u6703\u6709\u597D\u904B\u3002","\u5982\u679C\u8ECA\u58DE\u4E86\uFF0C\u958B\u9032\u52A0\u6CB9\u7AD9\u5C31\u80FD\u4FEE\u3002","\u4E0D\u8981\u96A8\u4FBF\u6436\u4EBA\u5BB6\u7684\u8ECA\u5566\uFF0C\u8B66\u5BDF\u5F88\u5147\u7684\u3002","\u9A0E\u8ECA\u8981\u6234\u5B89\u5168\u5E3D\uFF0C\u4E0D\u7136\u6703\u88AB\u958B\u55AE\u5594\u3002"],no:["\u4F60\u60F3\u5E79\u561B\uFF1F\u8D70\u958B\u5566\uFF01","\u795E\u7D93\u75C5\u5594\uFF01","\u6211\u8981\u53EB\u8B66\u5BDF\u4E86\u5594\uFF01"],rob:["\u597D\u597D\u597D\uFF0C\u90FD\u7D66\u4F60\uFF01","\u62FF\u53BB\u5566\uFF01\u4E0D\u8981\u6253\u6211\uFF01","\u6551\u547D\u554A\uFF01\u6436\u52AB\uFF01"],scared:["\u4E0D\u8981\u958B\u69CD\uFF01","\u6551\u547D\u554A\uFF01","\u54C7\u554A\u2014\u2014\u5FEB\u8DD1\uFF01","\u5225\u6BBA\u6211\uFF01"],car:["\u6703\u4E0D\u6703\u958B\u8ECA\u554A\uFF01","\u5582\uFF01\u6211\u7684\u8ECA\uFF01","\u4F60\u7D66\u6211\u4E0B\u4F86\uFF01","\u99D5\u7167\u7528\u96DE\u817F\u63DB\u7684\u5594\uFF01","\u8CE0\u9322\u5566\uFF01"],steal:["\u6211\u7684\u8ECA\uFF01\u6436\u8ECA\u554A\uFF01","\u5582\uFF01\u9084\u6211\u8ECA\uFF01","\u6709\u4EBA\u6436\u8ECA\uFF01\u5FEB\u5831\u8B66\uFF01"],horn:["\u53ED\u4EC0\u9EBC\u53ED\u5566\uFF01","\u5728\u8D70\u4E86\u5566\uFF01","\u5435\u6B7B\u4EBA\u4E86"],trash:["\u5783\u573E\u8ECA\u4F86\u4E86\uFF01\u5FEB\uFF01","\u7B49\u7B49\u6211\uFF01","\u554A\uFF0C\u56DE\u6536\u5FD8\u4E86\u62FF","\u8001\u95C6\u7B49\u4E00\u4E0B\uFF01","\u7D42\u65BC\u8D95\u4E0A\u4E86"],cop:["\u4E0B\u8ECA\uFF01\u624B\u653E\u982D\u4E0A\uFF01","\u4E0D\u8981\u52D5\uFF01\u8B66\u5BDF\uFF01","\u7AD9\u4F4F\uFF01\u5225\u8DD1\uFF01","\u8DB4\u4E0B\uFF01\u96D9\u624B\u62B1\u982D\uFF01","\u8ACB\u6C42\u652F\u63F4\uFF01"]},H2=[["\u5927\u5409","\u8CB4\u4EBA\u5728\u524D\uFF0C\u51FA\u9580\u9047\u597D\u4E8B\u3002"],["\u4E2D\u5409","\u6162\u6162\u4F86\uFF0C\u6BD4\u8F03\u5FEB\u3002"],["\u5C0F\u5409","\u4ECA\u5929\u9069\u5408\u5403\u725B\u8089\u9EB5\u3002"],["\u5409","\u5931\u7269\u5728\u6771\u908A\uFF0C\u4ED4\u7D30\u627E\u5C31\u6709\u3002"],["\u672B\u5409","\u5FCD\u4E00\u6642\u98A8\u5E73\u6D6A\u975C\u3002"],["\u51F6","\u9A0E\u8ECA\u6162\u4E00\u9EDE\uFF0C\u5C0F\u5FC3\u6E2C\u901F\u3002"]],Zx={0:100,1:80,2:60,3:60,4:50,5:50},Ba=[],as=[],yf=[],pf;function G2(){let n=document.createElement("canvas");n.width=1024,n.height=256;let t=n.getContext("2d"),e='"PingFang TC","Noto Sans TC",sans-serif';t.textAlign="center",t.textBaseline="middle",[100,80,60,50].forEach((s,r)=>{let o=r*192;t.fillStyle="#f5f5f0",t.fillRect(o,0,192,256),t.strokeStyle="#c8202a",t.lineWidth=15,t.beginPath(),t.arc(o+96,92,72,0,7),t.stroke(),t.fillStyle="#14171a",t.font=`900 ${s>99?66:82}px ${e}`,t.fillText(s,o+96,96),t.font=`800 28px ${e}`,t.fillText("\u524D\u6709\u6E2C\u901F",o+96,196),t.fillText("\u7167\u76F8",o+96,230)}),t.fillStyle="#1b56a5",t.fillRect(768,0,128,256),t.fillStyle="#fff",t.font=`900 52px ${e}`,t.fillText("\u516C\u8ECA",832,64),t.font=`800 28px ${e}`,t.fillText("BUS",832,122),t.fillText("STOP",832,156),t.fillRect(784,190,96,46),t.fillStyle="#b3161c",t.fillRect(896,0,128,256),t.strokeStyle="#e9b93a",t.lineWidth=9,t.strokeRect(906,10,108,236),t.fillStyle="#ffd45c",t.font=`900 62px ${e}`,t.fillText("\u5E73",960,82),t.fillText("\u5B89",960,168);let i=new ei(n);return i.colorSpace=Be,i.anisotropy=4,i}function W2(){let n=new An,t=Ie("#a9aeb0"),e=Ie("#3a4044"),i=Ie("#e8eaea"),s={},r=[],o=[],a=[],c=[],l=G2(),u=(y,w,M,b,E,S,T,R)=>{let L=r.length/3,N=Math.cos(S)*b/2,B=-Math.sin(S)*b/2,k=Math.sin(S),G=Math.cos(S);r.push(y-N,w,M-B,y+N,w,M+B,y+N,w+E,M+B,y-N,w+E,M-B);for(let j=0;j<4;j++)o.push(k,0,G);a.push(T,0,R,0,R,1,T,1),c.push(L,L+1,L+2,L,L+2,L+3)},f=(y,w)=>!_i(y,w).some(M=>Vn(M,y,w)),p=U.edges.filter(y=>y.k in Zx&&y.k!==2&&y.len>70&&U.names[y.name]).sort((y,w)=>y.i*7919%1009-w.i*7919%1009);for(let y of p){if(Ba.length>=42)break;let w=y.len*.62;if(Qe(y,w,y.w/2+.7,s),Xt(s.x,s.z)>U.R-150||s.o>1||!f(s.x,s.z)||Ba.some(S=>Xt(S.x-s.x,S.z-s.z)<520))continue;let M={x:s.x,z:s.z,y:$t(s.x,s.z),dx:s.dx,dz:s.dz,w:y.w,lim:Zx[y.k],n:U.names[y.name],nx:0};Ba.push(M);let b=Math.atan2(-s.dx,-s.dz),E=Math.atan2(s.dx,s.dz);if(n.cyl(M.x,M.y-.3,M.z,.07,.07,2.9,10,t),n.box(M.x,M.y+2.5,M.z,.46,.56,.4,b,i,t),n.box(M.x-s.dx*.21,M.y+2.62,M.z-s.dz*.21,.3,.16,.03,b,e),n.box(M.x-s.dx*.21,M.y+2.86,M.z-s.dz*.21,.3,.1,.03,b,Ie("#c23a2c")),Qe(y,Math.max(3,w-60),y.w/2+.6,s),f(s.x,s.z)){let S=$t(s.x,s.z),T=[100,80,60,50].indexOf(M.lim),R=Math.atan2(-s.dx,-s.dz);n.cyl(s.x,S-.3,s.z,.035,.035,3,8,t),u(s.x-s.dx*.05,S+1.75,s.z-s.dz*.05,.78,1.04,R,T*.1875,(T+1)*.1875),n.box(s.x,S+1.74,s.z,.8,1.06,.03,R,t)}}for(let y of U.bus){let w=Ne(y[0],y[1],8,1);if(!w||w.d>25)continue;Qe(w.e,w.s,0,s);let M=(y[0]-s.x)*-s.dz+(y[1]-s.z)*s.dx<0?-1:1;if(Qe(w.e,w.s,M*(w.e.w/2+.55),s),s.o>.6||!f(s.x,s.z))continue;let b=$t(s.x,s.z),E={x:s.x,z:s.z,y:b,n:y[2]};yf.push(E);let S=Math.atan2(s.dx*M,s.dz*M);n.cyl(E.x,b-.2,E.z,.04,.04,2.85,8,t);for(let T of[0,Math.PI])u(E.x+Math.sin(S+T)*.03,b+1.7,E.z+Math.cos(S+T)*.03,.46,.9,S+T,.751,.874)}let h=new ie(n.geo(),new be({vertexColors:!0,roughness:.5,metalness:.35}));h.frustumCulled=!1,pf.add(h);let m=new de;m.setAttribute("position",new Pt(r,3)),m.setAttribute("normal",new Pt(o,3)),m.setAttribute("uv",new Pt(a,2)),m.setIndex(c);let g=new ie(m,new be({map:l,roughness:.5,side:Ve,emissive:16777215,emissiveMap:l,emissiveIntensity:.06}));g.frustumCulled=!1,pf.add(g);let x=new be({map:l,emissive:16777215,emissiveMap:l,emissiveIntensity:.55,roughness:.55}),d=new $s(.26,.42,.05),v=d.attributes.uv;for(let y=0;y<v.count;y++)v.setXY(y,.876+v.getX(y)*.123,v.getY(y));let _=U.pois.filter(y=>["\u5EDF\u5B87","\u516C\u5712","\u5B78\u6821","\u666F\u9EDE","\u8ECA\u7AD9","\u52A0\u6CB9\u7AD9"].includes(y[1])&&Xt(y[2],y[3])<U.R-250).sort((y,w)=>Xt(y[2],y[3])-Xt(w[2],w[3]));for(let y of _){if(as.length>=30)break;let w=Ne(y[2],y[3],9,2);if(!w||(Qe(w.e,t1(w.s,1,w.e.len-1),w.e.w/2+.3,s),s.o>.3||!f(s.x,s.z)||ua(s.x,s.z)||as.some(b=>Xt(b.x-s.x,b.z-s.z)<260)))continue;let M=new ie(d,x);M.position.set(s.x,$t(s.x,s.z)+1.1,s.z),M.visible=!1,pf.add(M),as.push({id:y[0],x:s.x,z:s.z,y:M.position.y,m:M,n:y[0]})}}var Un=(n,t,e,i)=>[`${n}\u3000${Gi(t)}`,()=>{if(X.money<t)return Mt("bad"),Ct("\u9322\u4E0D\u5920","\u627E\u8DEF\u4EBA\u554F\u5DE5\u4F5C\uFF0C\u6216\u6253\u958B\u624B\u6A5F\u63A5\u4EFB\u52D9");X.money-=t,e&&(X.hp=Math.min(100,X.hp+e)),te.inv++,Mt("coin"),Ct(n,(e?`\u9AD4\u529B +${e}\u3000`:"")+"\u62FF\u5230\u4E00\u5F35\u767C\u7968",2.2),i?.(),xf("buy",n)}],mf=()=>te.fines.reduce((n,t)=>n+t[1],0),i1=()=>te.fines.length?[[`\u7E73\u7F70\u55AE\uFF08${te.fines.length} \u5F35\uFF0C\u5171 ${Gi(mf())}\uFF09`,()=>{let n=mf();if(X.money<n)return Mt("bad"),Ct("\u9322\u4E0D\u5920",`\u9084\u5DEE ${Gi(n-X.money)}`);X.money-=n,te.fines=[],Mt("ok"),Ct("\u7F70\u55AE\u7E73\u6E05\u4E86","\u4EE5\u5F8C\u6162\u6162\u958B",2.6)}]]:[],X2=()=>[`\u5C0D\u767C\u7968\uFF08\u624B\u4E0A ${te.inv} \u5F35\uFF09`,()=>{if(!te.inv)return Ct("\u6C92\u6709\u767C\u7968","\u8CB7\u6771\u897F\u5C31\u6703\u62FF\u5230");let n=0;for(let e=0;e<te.inv;e++){let i=fn();n+=i<.004?1e4:i<.03?1e3:i<.16?200:0}let t=te.inv;te.inv=0,n?(gt.cash(n,`${t} \u5F35\u767C\u7968\u4E2D\u734E\u4E86\uFF01`),Mt("ok")):(Mt("bad"),Ct("\u5168\u90E8\u69D3\u9F9C",`${t} \u5F35\u90FD\u6C92\u4E2D\uFF0C\u4E0B\u6B21\u518D\u4F86`))}];function s1(n){let t=n[1];t==="\u4FBF\u5229\u5546\u5E97"||t==="\u8D85\u5E02"?gt.sheet(n[0],[Un("\u8336\u8449\u86CB",13,12),Un("\u5FA1\u98EF\u7CF0",35,22),Un("\u5FAE\u6CE2\u4FBF\u7576",89,55),Un("\u71B1\u7F8E\u5F0F",45,8,()=>{te.coffee=I.t+60,Ct("\u71B1\u7F8E\u5F0F","\u7CBE\u795E\u767E\u500D\uFF1A60 \u79D2\u5167\u8DD1\u66F4\u5FEB",2.4)}),Un("\u7403\u68D2",390,0,()=>gt.give("bat")),...i1(),X2()]):t==="\u5496\u5561\u98F2\u6599"?gt.sheet(n[0],[Un("\u73CD\u73E0\u5976\u8336 \u534A\u7CD6\u5C11\u51B0",60,25),Un("\u56DB\u5B63\u6625\u8336",35,14),Un("\u9ED1\u5496\u5561",50,8,()=>{te.coffee=I.t+60}),Un("\u51AC\u74DC\u6AB8\u6AAC",45,18)]):gt.sheet(n[0],[Un("\u6EF7\u8089\u98EF",40,30),Un("\u7D05\u71D2\u725B\u8089\u9EB5",150,100),Un("\u934B\u8CBC\u5341\u9846",65,45),Un("\u71D9\u9752\u83DC",40,15),Un("\u8CA2\u4E38\u6E6F",35,18)])}var q2=n=>gt.sheet(n[0],[["\u62DC\u62DC\uFF0C\u6DFB\u9999\u6CB9\u9322\u3000NT$50",()=>{if(X.money<50)return Ct("\u9322\u4E0D\u5920","");X.money-=50,X.hp=100,te.luck=I.t+300,Mt("ok"),Ct("\u795E\u660E\u4FDD\u4F51","\u9AD4\u529B\u88DC\u6EFF\uFF0C5 \u5206\u9418\u5167\u88AB\u902E\u6355\u53EA\u7F70\u4E00\u534A",3.4),xf("pray")}],["\u62BD\u7C64",()=>{let t=dn(H2);Mt("pop"),Ct(`\u7C64\u8A69\uFF1A${t[0]}`,t[1],4.5),t[0]==="\u5927\u5409"&&setTimeout(()=>gt.cash(200,"\u5728\u5730\u4E0A\u64BF\u5230\u9322"),2500),xf("lot")}]]),Y2=n=>gt.sheet(n[0],[["\u639B\u865F\u770B\u8A3A\u3000NT$150",()=>{if(X.money<150)return Ct("\u9322\u4E0D\u5920","");X.money-=150,X.hp=100,Mt("ok"),Ct("\u770B\u5B8C\u8A3A\u4E86","\u9AD4\u529B\u88DC\u6EFF",2.4)}]]),$2=n=>gt.sheet(n[0],[...i1(),...I.stars?[[`\u81EA\u9996\uFF0C\u7E73\u4FDD\u91CB\u91D1\u3000${Gi(600*I.stars)}`,()=>{let t=600*I.stars;if(X.money<t)return Ct("\u9322\u4E0D\u5920","");X.money-=t,I.heat=0,Mt("ok"),Ct("\u5DF2\u92B7\u6848","\u8B66\u65B9\u4E0D\u518D\u8FFD\u6355\u4F60",3)}]]:[],["\u554F\u8DEF",()=>Ct("\u54E1\u8B66\uFF1A","\u9A0E\u8ECA\u8A18\u5F97\u6234\u5B89\u5168\u5E3D\uFF0C\u7D05\u71C8\u4E0D\u8981\u786C\u95D6",3.5)],["\u6AA2\u8209\u9054\u4EBA\u734E\u91D1",()=>{if(I.t<(te.rep||0))return Ct("\u4ECA\u5929\u6AA2\u8209\u904E\u4E86","\u665A\u9EDE\u518D\u4F86");te.rep=I.t+240,gt.cash(120,"\u6AA2\u8209\u9055\u898F\u505C\u8ECA\u6210\u529F")}]]),Z2=()=>gt.sheet("\u81EA\u52D5\u8CA9\u8CE3\u6A5F",[Un("\u8212\u8DD1",25,12),Un("\u9EA5\u9999\u5976\u8336",20,10),Un("\u7F50\u88DD\u5496\u5561",25,6,()=>{te.coffee=I.t+40}),["\u62CD\u5B83\u4E00\u4E0B",()=>{Mt("clang"),fn()<.3?(Mt("coin"),X.hp=Math.min(100,X.hp+10),Ct("\u6389\u51FA\u4E00\u74F6\u98F2\u6599\uFF01","\u9AD4\u529B +10",2.4)):fn()<.25?(Ct("\u8B66\u5831\u97FF\u4E86",""),gt.crime(.6)):Ct("\u6C92\u53CD\u61C9","\u624B\u6709\u9EDE\u75DB")}]]),J2=()=>gt.sheet("\u516C\u5171\u96FB\u8A71",[["\u53EB\u8A08\u7A0B\u8ECA",()=>{let n=gt.spawnNear("taxi");n.mode="idle",n.called=1,Ct("\u8A08\u7A0B\u8ECA\u5230\u4E86","\u4E0A\u524D\u6309\u300C\u4E92\u52D5\u300D\u642D\u8ECA\u6216\u958B\u8D70",3)}],["\u6253\u7D66\u5DE5\u982D\u627E\u5DE5\u4F5C",()=>gt.start(dn(["food","taxi","race"]))],["\u5831\u5047\u8B66",()=>{gt.crime(1)}],["\u9EDE\u6B4C\u7D66\u96FB\u53F0",()=>Ct("\u5E73\u93AE\u591C\u884C FM","\u300C\u9019\u9996\u6B4C\u9001\u7D66\u9084\u5728\u52A0\u73ED\u7684\u4F60\u300D",3.5)]]);function Jp(n,t,e,i,s){if(X.money<i)return Mt("bad"),Ct("\u9322\u4E0D\u5920",`\u8ECA\u8CC7 ${Gi(i)}`);X.money-=i,gt.fade(()=>{Zt.hour=(Zt.hour+.2)%24,gt.teleport(n,t,e),Ct(s,`${e}\u3000\u8ECA\u8CC7 ${Gi(i)}`,3)})}function K2(){let n=[],t=(e,i)=>{let s=U.pois.filter(r=>r[1]===e).sort((r,o)=>Xt(r[2]-X.x,r[3]-X.z)-Xt(o[2]-X.x,o[3]-X.z)).slice(0,i);for(let r of s)Xt(r[2]-X.x,r[3]-X.z)>120&&n.push(r)};return t("\u8ECA\u7AD9",1),t("\u666F\u9EDE",2),t("\u516C\u5712",2),t("\u5EDF\u5B87",1),t("\u91AB\u9662",1),t("\u8B66\u5BDF",1),n}function r1(n){let t=(e,i)=>Math.round(85+Xt(e-X.x,i-X.z)*.025);un(n,dn(["\u8981\u53BB\u54EA\u88E1\uFF1F","\u4E0A\u8ECA\u5427\uFF0C\u51B7\u6C23\u6709\u958B","\u4ECA\u5929\u8DEF\u4E0A\u8ECA\u6709\u9EDE\u591A\u5594"]),4),gt.sheet("\u8A08\u7A0B\u8ECA",[...pt.wp?[[`\u5730\u5716\u6A19\u8A18\uFF1A${pt.wp.n}\u3000${Gi(t(pt.wp.x,pt.wp.z))}`,()=>Jp(pt.wp.x,pt.wp.z,pt.wp.n,t(pt.wp.x,pt.wp.z),"\u53F8\u6A5F\uFF1A\u5230\u4E86\uFF0C\u6162\u8D70")]]:[],...K2().map(e=>[`${e[0]}\u3000${Gi(t(e[2],e[3]))}`,()=>Jp(e[2],e[3],e[0],t(e[2],e[3]),"\u53F8\u6A5F\uFF1A\u5230\u4E86\uFF0C\u6162\u8D70")]),["\u628A\u53F8\u6A5F\u62C9\u4E0B\u4F86\uFF0C\u958B\u8D70",()=>gt.enter()]]),n.hold=I.t+12}function o1(n){let t=[],e=new Set([n.n]);for(let i of[...yf].sort((s,r)=>Xt(s.x-n.x,s.z-n.z)-Xt(r.x-n.x,r.z-n.z))){let s=Xt(i.x-n.x,i.z-n.z);if(!(e.has(i.n)||s<450*(t.length+1))&&(e.add(i.n),t.push(i),t.length>7))break}gt.sheet(`\u516C\u8ECA\u7AD9\uFF1A${n.n}`,t.map(i=>[`\u642D\u5230\u300C${i.n}\u300D\u3000NT$15`,()=>Jp(i.x,i.z,i.n,15,"\u516C\u8ECA\u5230\u7AD9")]))}var xl=null,a1=n=>{xl=[Math.atan2(n.x-X.x,n.z-X.z)-.32,I.t+.7]},fl=(n,t=6)=>{if(n.idle=I.t+t,n.fy=Math.atan2(X.x-n.x,X.z-n.z),n.ic=n.clipOf("gestic_talk_neutral_01"),!n.e){let e=Ne(n.x,n.z,9,1);e&&(n.e=e.e,n.s=e.s,n.d=1,n.sd=1)}};function c1(n){if(n.st==="fight")return un(n,dn(Fn.no));fl(n,14),X.yaw=Math.atan2(n.x-X.x,n.z-X.z),a1(n),un(n,dn(Fn.hi),2.5);let t=!!gt.held();gt.sheet("\u8DEF\u4EBA",[["\u804A\u5929",()=>{fl(n),un(n,dn(Fn.chat),5),n.nice=1}],["\u554F\u9644\u8FD1\u6709\u4EC0\u9EBC",()=>{let e=U.pois.filter(s=>["\u4FBF\u5229\u5546\u5E97","\u9910\u5EF3","\u5EDF\u5B87","\u52A0\u6CB9\u7AD9","\u5496\u5561\u98F2\u6599"].includes(s[1])).sort((s,r)=>Xt(s[2]-X.x,s[3]-X.z)-Xt(r[2]-X.x,r[3]-X.z)).slice(0,5),i=dn(e);fl(n),i&&(gt.setWp(i[2],i[3],i[0]),un(n,`\u300C${i[0]}\u300D\u4E0D\u932F\uFF0C\u8D70\u8DEF ${Math.max(1,Math.round(Xt(i[2]-X.x,i[3]-X.z)/80))} \u5206\u9418\u5C31\u5230`,5))}],["\u6709\u6C92\u6709\u5DE5\u4F5C\uFF1F",()=>{if(fl(n),fn()<.3)return un(n,"\u6C92\u6709\u6B38\uFF0C\u4F60\u53BB\u554F\u5225\u4EBA",3);un(n,"\u6709\u554A\uFF0C\u5E6B\u6211\u8DD1\u4E00\u8D9F",3),gt.start(dn(["food","food","taxi"]))}],["\u4E00\u8D77\u8DF3\u821E",()=>{fl(n,10),n.ic="m_dancing_cool",un(n,"\u597D\u554A\uFF0C\u4F86\u554A\uFF01",3),gt.dance(8)}],[t?"\u4EAE\u51FA\u6B66\u5668\uFF1A\u9322\u62FF\u51FA\u4F86":"\u628A\u9322\u4EA4\u51FA\u4F86",()=>{let e=fn()<(t?.92:n.brave?.3:.6);if(gt.crime(t?1:.7),e){let i=60+fn()*540|0;un(n,dn(Fn.rob),3),n.poor||gt.cash(i,"\u6436\u5230\u7684\u73FE\u91D1"),n.poor=1,n.from=X,n.scare(12)}else un(n,dn(Fn.no),3),n.from=X,n.idle=0,n.brave?(n.st="fight",n.ft=I.t+14):n.scare(9)}]])}var l1=n=>/[宮廟寺堂祠壇殿庵佛]|福德|土地公|觀音|伯公/.test(n)&&!/教[會堂]|紀念|聚會|基督|天主/.test(n),h1=()=>!!Le?.say;function u1(n){let t=X.x,e=X.z;for(let s of I.peds){if(s.down||s.dead||s.st==="cop"||s.st==="flee"||s.st==="go")continue;let r=Xt(s.x-t,s.z-e);r<2.3&&Math.abs(s.y-X.y)<1.5&&(s.npc?s.npc.on&&n(r-3,`\u8DDF${s.npc.n}\u8AAA\u8A71`,"\u8AAA\u8A71",s.npc.on):s.st!=="fight"&&n(r+.5,"\u8DDF\u8DEF\u4EBA\u8AAA\u8A71","\u8AAA\u8A71",()=>c1(s)))}for(let s of I.cars)s.t==="taxi"&&(s.mode==="ai"||s.called)&&s.mode!=="player"&&Xt(s.x-t,s.z-e)<4.2&&Xt(s.vx,s.vz)<5&&n(.3,"\u642D\u8A08\u7A0B\u8ECA","\u642D\u8ECA",()=>r1(s));let i=Ou(t,e,X.y,1.9,s=>s===Wt.vend||s===Wt.phone);i&&n(1.1,i.k==="vend"?"\u4F7F\u7528\u81EA\u52D5\u8CA9\u8CE3\u6A5F":"\u4F7F\u7528\u516C\u5171\u96FB\u8A71","\u4F7F\u7528",i.k==="vend"?Z2:J2);for(let s of yf)Math.abs(s.x-t)<3&&Math.abs(s.z-e)<3&&n(Xt(s.x-t,s.z-e)+.3,`\u5728\u300C${s.n}\u300D\u642D\u516C\u8ECA`,"\u642D\u516C\u8ECA",()=>o1(s));for(let s of U.pois){let r=s[1];if(s[4]&&["\u4FBF\u5229\u5546\u5E97","\u8D85\u5E02","\u5496\u5561\u98F2\u6599","\u9910\u5EF3"].includes(r)){let o=Xt(s[4][0]-t,s[4][1]-e);o<5&&n(o*.8,`\u9032\u300C${s[0]}\u300D`,"\u9032\u5E97",()=>s1(s))}else if(["\u5EDF\u5B87","\u91AB\u9662","\u8A3A\u6240","\u8B66\u5BDF"].includes(r)&&(r!=="\u5EDF\u5B87"||l1(s[0]))){let o=s[4]?Xt(s[4][0]-t,s[4][1]-e):99,a=Math.min(o,Xt(s[2]-t,s[3]-e)-(r==="\u5EDF\u5B87"?10:16));a<6&&n(Math.max(2.6,a),r==="\u5EDF\u5B87"?`\u5230\u300C${s[0]}\u300D\u62DC\u62DC`:r==="\u8B66\u5BDF"?`\u9032\u300C${s[0]}\u300D`:`\u5230\u300C${s[0]}\u300D\u770B\u91AB\u751F`,r==="\u5EDF\u5B87"?"\u62DC\u62DC":"\u9032\u5165",()=>(r==="\u5EDF\u5B87"?q2:r==="\u8B66\u5BDF"?$2:Y2)(s))}}}function Kp(n,t,e){te.fines.push([n,t]),gl.style.transition="none",gl.style.opacity=.85,requestAnimationFrame(()=>requestAnimationFrame(()=>{gl.style.transition="opacity .45s",gl.style.opacity=0})),Mt("click"),Ct(n,`${e}\u3000\u7F70\u55AE ${Gi(t)}\uFF0C\u53EF\u5230\u8D85\u5546\u6216\u8B66\u5C40\u7E73`,4),mf()>12e3&&!te.warn&&(te.warn=1,setTimeout(()=>{vl(`\u6B20\u7E73\u7F70\u55AE\u8ECA\u8F1B\u51FA\u73FE\u5728${yo(X.x,X.z)}\uFF0C\u8ACB\u6514\u67E5`),gt.crime(1)},2600))}var Na=null,Xp=0;function j2(n){let t=X.car;if(!t||t.s.fly){Na=null;return}let e=Xt(t.vx,t.vz),i=e*3.6;Xp-=n;for(let h of Ba){if(Math.abs(h.x-t.x)>22||Math.abs(h.z-t.z)>22||I.t<h.nx)continue;let m=t.x-h.x,g=t.z-h.z,x=m*h.dx+g*h.dz;if(!(Math.abs(x)>9||Math.abs(m*-h.dz+g*h.dx)>h.w+2||t.vx*h.dx+t.vz*h.dz<2||Math.abs(t.y-h.y)>4)&&i>h.lim+10){h.nx=I.t+20;let d=Math.round(i-h.lim);hl(h.x,h.y+2.6,h.z,400),Kp("\u8D85\u901F\u88AB\u62CD\u4E86\uFF01",d>60?12e3:d>40?6e3:d>20?2400:1600,`${h.n}\u3000\u9650\u901F ${h.lim}\uFF0C\u6642\u901F ${Math.round(i)}`)}}if(t.t==="police")return;let s=Ne(t.x,t.z,8,0);if(!s||s.d>s.e.w/2+1||e<1.5){s||(Na=null);return}let r=qr(s.e,s.s),o=t.vx*r[0]+t.vz*r[1]>0?1:-1,a=U.nodes[o>0?s.e.b:s.e.a],c=U.nodes[o>0?s.e.a:s.e.b],l=o>0?s.e.len-s.s:s.s,u=s.e.i*2+(o>0?1:0),f=0;for(let h of a.e)h!==s.e&&(f=Math.max(f,h.w));let p=Math.min(f/2+1.8,s.e.len*.45);a.sig&&a.sig!==c.sig&&a.e.length>2&&Na&&Na.key===u&&Na.D>p&&l<=p&&e>2.5&&Xp<=0&&da(a.sig,r[0]*o,r[1]*o,I.t)===2&&(Xp=12,(I.cars.some(m=>m.t==="police"&&m.mode!=="player"&&Xt(m.x-t.x,m.z-t.z)<70)||I.stars)&&gt.crime(.7),Kp("\u95D6\u7D05\u71C8\uFF01",t.s.two?1800:2700,yo(t.x,t.z))),Na={key:u,D:l}}var dl=0,Oa=null;function Q2(n){let t=pt.lastCar;if(t&&!t.dead&&t!==X.car&&!t.s.fly&&t.mode==="idle"&&Xt(t.x-X.x,t.z-X.z)>45){let e=Ne(t.x,t.z,5,0);dl=e&&e.d<e.e.w/2+1?dl+n:0,dl>75&&(dl=0,t.remove(),pt.lastCar=null,Kp("\u4F60\u7684\u8ECA\u88AB\u62D6\u540A\u4E86",1200,`\u9055\u505C\u5728${yo(X.x,X.z)}\u9644\u8FD1`))}else dl=0;if(X.car&&!X.car.s.fly&&Xt(X.car.vx,X.car.vz)<1){let e=U.pois.find(i=>i[1]==="\u52A0\u6CB9\u7AD9"&&Xt(i[2]-X.x,i[3]-X.z)<26);if(e&&Oa!==e){Oa=e;let i=X.car;gt.sheet(e[0],[["95 \u52A0\u6EFF\uFF0B\u6D17\u8ECA\u3000NT$180",()=>{if(X.money<180)return Ct("\u9322\u4E0D\u5920","");X.money-=180,i.dirt=0,Mt("ok"),Ct("\u52A0\u6EFF\u4E86","\u8ECA\u5B50\u6D17\u5F97\u4EAE\u6676\u6676",2.4)}],["\u4FEE\u8ECA\u3000NT$400",()=>{if(X.money<400)return Ct("\u9322\u4E0D\u5920","");X.money-=400,i.hp=100,i.br=0,Mt("ok"),Ct("\u4FEE\u597D\u4E86","\u8DDF\u65B0\u7684\u4E00\u6A23",2.4)}]])}}else Oa&&Xt(Oa[2]-X.x,Oa[3]-X.z)>40&&(Oa=null)}var vo=40;function tS(n){vo-=n;let t=I.cars.find(r=>r.t==="garbage"&&r.mode==="ai");if(!t&&vo<0&&(vo=150+fn()*90,t=mo(X.x,X.z,!1,!0,"garbage"),t&&(t.keep=!1,t.tn=I.t+3)),!t)return;let e=Xt(t.x-X.x,t.z-X.z),i=t.x-Math.sin(t.yaw)*(t.s.l/2+.5),s=t.z-Math.cos(t.yaw)*(t.s.l/2+.5);if(e<60&&I.t>(t.tn||0)&&$t(t.x,t.z)+1>t.y){t.tn=I.t+45,t.hold=I.t+16;let r=0,o=[2,4,6][gt.qual],a=l=>{l.st="go",l.idle=0,l.gv=4.4+fn(),l.man.hold("bag"),l.gx=i+(fn()-.5)*1.8,l.gz=s+(fn()-.5)*1.4,l.gt0=I.t+14,fn()<.6&&un(l,dn(Fn.trash),3),l.on=()=>{l.man.hold(null);let u=Math.atan2(t.x-l.x,t.z-l.z),f=to("bag",l.x,l.y+1.1,l.z,Math.sin(u)*2.6,2.4,Math.cos(u)*2.6);setTimeout(()=>{eo(f),sr()},700),Mt("thud",.4*Math.max(0,1-e/60)),l.idle=I.t+1.2},r++};for(let l of I.peds)r<o&&l.st==="walk"&&!l.npc&&Xt(l.x-t.x,l.z-t.z)<45&&a(l);let c={};for(let l=0;l<12&&r<o;l++){let u=fn()*6.28,f=Ne(i+Math.cos(u)*14,s+Math.sin(u)*14,9,0);!f||f.e.br||(Qe(f.e,f.s,(fn()<.5?1:-1)*(f.e.w/2+.3),c),!(_i(c.x,c.z).some(p=>Vn(p,c.x,c.z))||Xt(c.x-X.x,c.z-X.z)<14)&&a(Ti(c.x,c.z)))}}(t.hold>I.t||e<14)&&ir(i,s,2.6,r=>{r.k==="bag"&&r.dyn&&!r.paid&&r.by===X&&(r.paid=1,setTimeout(()=>{eo(r),sr()},400),gt.cash(20,"\u5783\u573E\u4E0D\u843D\u5730"),xf("trash"))})}var Le=null,Fs,_l=[],Va=(n,t,e=1)=>{let i=Ne(n,t,9,3),s={};return Qe(i.e,t1(i.s,2,Math.max(2,i.e.len-2)),e*(i.e.w/2+.45),s),{x:s.x,z:s.z,yaw:Math.atan2(s.dz*e,-s.dx*e),n:U.names[i.e.name]||""}},Jx=(n,t=0,e=0,i)=>U.pois.filter(s=>s[1]===n&&(!i||s[4])&&(n!=="\u5EDF\u5B87"||l1(s[0]))).sort((s,r)=>Xt(s[2]-t,s[3]-e)-Xt(r[2]-t,r[3]-e)),gf={aunt:["\u623F\u6771\u6625\u59E8",1],boss:["\u5DE5\u982D\u963F\u8C6A",9],ming:["\u540C\u4E8B\u5C0F\u660E",4],thug:["\u8A0E\u50B5\u7684",7]};function eS(n,t,e){let i=_l.find(s=>s.npc.k===n&&!s.dead);return!i&&Xt(t.x-X.x,t.z-X.z)<110&&(i=Ti(t.x,t.z,{c:Math.min(gf[n][1],Ds.length-1),h:n==="aunt"?.95:1}),i.st="npc",i.yaw=i.fy=t.yaw,i.y=tn(t.x,t.z,1e9,0,!1),i.npc={k:n,n:gf[n][0]},_l.push(i)),i&&(i.npc.on=e),i}var nS=(n,t)=>{let e=0,i=()=>{if(!Le&&t)return;if(e>=n.length)return ka.style.display="none",Le&&(Le.say=0),t?.();let[s,r]=n[e++];ka.textContent="";let o=document.createElement("b");o.textContent=s,ka.append(o,r),ka.style.display="block",Le&&(Le.say=I.t+1.4+r.length*.11)};Le&&(Le.nx=i),i()},Ai=(n,t,e,i)=>({h:i||`\u627E${gf[n][0]}\u8AAA\u8A71`,i(){gt.goal(t().x,t().z,gf[n][0],"#ffd45c",3),this.d=0},t(){let s=eS(n,t(),this.d?null:()=>{this.d=1,X.yaw=Math.atan2(r().x-X.x,r().z-X.z),a1(r()),nS(e,()=>{this.d=2})}),r=()=>_l.find(o=>o.npc.k===n&&!o.dead)||X;return s&&(s.ic=this.d===1?s.clipOf("gestic_talk_neutral_01"):void 0),this.d===2}}),pl=(n,t,e={})=>({h:t,i(){let i=n();this.p=i,e.veh&&X.car?.t!==e.veh&&(X.car&&gt.leave(!0),gt.mount(gt.spawnNear(e.veh,e.col))),gt.goal(i.x,i.z,i.n||t,"#3ddc84",e.r||6),e.lim&&(this.l=Math.max(e.lim,(pt.route?pt.route.len:1e3)/8+25))},t(i){return this.l&&(this.l-=i,this.x=`\u23F1 ${Math.ceil(this.l)} \u79D2`,this.l<=0)?"fail":Xt(X.x-this.p.x,X.z-this.p.z)<(e.r||6)&&(!e.slow||(X.car?Xt(X.car.vx,X.car.vz):0)<3)&&X.y-$t(X.x,X.z)<6}}),Kx=(n,t,e,i=70)=>({h:e,i(){let s=t();this.p=s,gt.goal(s.x,s.z,"\u6DF7\u6DF7","#ff5a4a",8),this.a=null},t(){if(!this.a){if(Xt(X.x-this.p.x,X.z-this.p.z)>26)return;this.a=[];for(let r=0;r<n;r++){let o=Ti(this.p.x+(fn()-.5)*5,this.p.z+(fn()-.5)*5,{c:Math.min([7,10,2,14,8][r%5],Ds.length-1),h:1});o.hp=i,o.brave=1,o.foeQ=1,r%2&&o.man.hold(dn(["bat","broom","wrench"])),this.a.push(o)}un(this.a[0],"\u5C31\u662F\u4ED6\uFF01\u7D66\u6211\u6253\uFF01",3.5)}let s=0;for(let r of this.a)r.dead||r.hp<=0||(s++,(r.st==="walk"||r.st==="flee")&&(r.st="fight",r.from=X),r.ft=I.t+20);return this.x=`\u5269 ${s} \u4EBA`,s===0}}),iS=n=>({h:n,i(){this.c=null,gt.goal(X.x,X.z,"\u5C0F\u5077","#ff5a4a",4),pt.route=null,X.car||gt.mount(gt.spawnNear("scooter","#28508c"))},t(t){let e=this.c;if(!e||e.dead){if(this.k)return!0;if(e=this.c=mo(X.x,X.z,!0,!0,"bigbike"),!e)return;e.sp=1.55,e.keep=!0,e.story=1,un(e,"\u4F86\u8FFD\u6211\u554A\uFF01",4)}e.ign=I.t+1;let i=Xt(e.x-X.x,e.z-X.z);if(this.x=`\u8DDD\u96E2 ${Math.round(i)} m`,gt.mark(e.x,e.z,"\u5C0F\u5077","#ff5a4a"),e.mode!=="ai"||e.hp<70)return e.keep=!1,this.k=1,!0;if(i<11&&!X.car?.s?.fly){if(this.n=(this.n||0)+t,this.x+=`\u3000\u8CBC\u8FD1 ${Math.max(0,5-this.n).toFixed(1)} \u79D2`,this.n>5)return e.sp=0,e.hold=I.t+60,un(e,"\u597D\u5566\u597D\u5566\uFF0C\u9084\u4F60\u5C31\u662F\u4E86\uFF01",4),e.keep=!1,!0}else this.n=Math.max(0,(this.n||0)-t*.5);if(i>330)return"fail"}}),jx=(n,t)=>({h:t,i(){pt.mission=null,pt.marks=[],gt.beam(!1),I.heat=n,vl(`\u53EF\u7591\u4EBA\u58EB\u5F80${yo(X.x,X.z)}\u9003\u9038\uFF0C\u8ACB\u5404\u55AE\u4F4D\u6514\u622A`),this.s=I.t},t(){return I.t-this.s>3&&I.heat<=0}}),qp=(n,t,e,i)=>({h:t,i(){if(this.d=0,Le.want=[n,()=>{this.d=1}],e){let s=e();gt.goal(s.x,s.z,i||s.n,"#ffb020",6)}else pt.mission=null,pt.marks=[],pt.route=null,gt.beam(!1)},t(){return!!this.d}}),sS=(n,t,e)=>({h:e,i(){this.k=0,this.l=t,this.p=n(),(!X.car||X.car.s.fly)&&(X.car&&gt.leave(!0),gt.mount(gt.spawnNear("sport","#d4231f"))),gt.goal(...this.p[0],"\u6AA2\u67E5\u9EDE 1","#35d0ff",11)},t(i){if(this.l-=i,this.x=`\u23F1 ${Math.ceil(this.l)} \u79D2\u3000${this.k}/${this.p.length}`,this.l<=0)return"fail";let s=gt.g();if(s&&Xt(X.x-s.x,X.z-s.z)<12){if(Mt("pop"),++this.k>=this.p.length)return!0;gt.goal(...this.p[this.k],`\u6AA2\u67E5\u9EDE ${this.k+1}`,"#35d0ff",11)}}}),rS=(n,t)=>({h:t,i(){X.car&&gt.leave(!0),gt.mount(gt.spawnNear("heli")),pt.mission=null,pt.marks=[],pt.route=null,gt.beam(!1)},t(){let e=X.y-$t(X.x,X.z);return this.x=`\u9AD8\u5EA6 ${Math.max(0,Math.round(e))} / ${n} m`,e>n}}),xo=()=>Fs,ml=(n,t)=>()=>{let e=Jx(n)[t]||Jx("\u516C\u5712")[0],i=Va(e[2],e[3]);return i.n=e[0],i},mr=(n,t)=>()=>Va(n,t),gr=[{t:"\u6B20\u4E86\u4E09\u500B\u6708\u623F\u79DF",m:500,s:()=>[Ai("aunt",xo,[["\u6625\u59E8","\u5C11\u5E74\u4ED4\uFF0C\u623F\u79DF\u6B20\u4E09\u500B\u6708\u4E86\u5594\uFF01"],["\u4F60","\u6625\u59E8\u62CD\u8B1D\uFF0C\u6211\u6B63\u5728\u627E\u5DE5\u4F5C\u2026\u2026"],["\u6625\u59E8","\u6211\u809A\u5B50\u9913\uFF0C\u5148\u5E6B\u6211\u8CB7\u500B\u5403\u7684\uFF0C\u623F\u79DF\u665A\u9EDE\u518D\u8AAA\u3002"]]),qp("buy","\u5230\u9644\u8FD1\u8D85\u5546\u8CB7\u6771\u897F\u7D66\u6625\u59E8",ml("\u4FBF\u5229\u5546\u5E97",0)),Ai("aunt",xo,[["\u6625\u59E8","\u9084\u77E5\u9053\u5B5D\u9806\uFF0C\u4E0D\u932F\u4E0D\u932F\u3002"],["\u6625\u59E8","\u5DE5\u696D\u5340\u7684\u963F\u8C6A\u5728\u627E\u4EBA\uFF0C\u4F60\u53BB\u554F\u554F\u770B\u3002"]],"\u628A\u6771\u897F\u62FF\u7D66\u6625\u59E8")]},{t:"\u7B2C\u4E00\u4EFD\u5DE5\u4F5C",m:1200,s:()=>[Ai("boss",mr(-150,260),[["\u963F\u8C6A","\u6703\u958B\u8CA8\u8ECA\u55CE\uFF1F\u9019\u6279\u96F6\u4EF6\u5F88\u6025\u3002"],["\u963F\u8C6A","\u4E00\u500B\u5C0F\u6642\u2026\u2026\u4E0D\u5C0D\uFF0C\u73FE\u5728\u5C31\u8981\u9001\u5230\uFF01"]]),pl(mr(980,-700),"\u628A\u96F6\u4EF6\u9001\u5230\u5BA2\u6236\u5DE5\u5EE0",{veh:"truck",lim:95,slow:1,r:8}),pl(mr(-150,260),"\u628A\u8CA8\u8ECA\u958B\u56DE\u4F86\u4EA4\u5DEE",{lim:95,slow:1,r:8})]},{t:"\u5783\u573E\u8ECA\u4F86\u4E86",m:600,s:()=>[Ai("aunt",xo,[["\u6625\u59E8","\u554A\uFF01\u5783\u573E\u8ECA\u5FEB\u4F86\u4E86\uFF01"],["\u6625\u59E8","\u9580\u53E3\u90A3\u5305\u5783\u573E\u5E6B\u6211\u4E1F\u4E00\u4E0B\uFF0C\u8981\u4E1F\u9032\u8ECA\u6597\u5594\uFF01"]]),{h:"\u64BF\u8D77\u5783\u573E\u888B\uFF08\u767C\u4EAE\u7684\u4F4D\u7F6E\uFF09",i(){let n=Va(Fs.x+6,Fs.z+5);this.b=to("bag",n.x,$t(n.x,n.z)+.1,n.z),sr(),gt.goal(n.x,n.z,"\u5783\u573E\u888B","#ffb020",3),this.g=0},t(n){if(gt.held()==="bag")return!0;this.b.dead&&(this.g+=n)>2&&this.i();let t=gt.g();t&&!this.b.dead&&(t.x=this.b.x,t.z=this.b.z)}},{h:"\u8FFD\u4E0A\u5783\u573E\u8ECA\uFF0C\u628A\u5783\u573E\u4E1F\u9032\u8ECA\u5C3E",i(){Le.want=["trash",()=>{this.d=1}],this.d=0,vo=0,gt.beam(!1)},t(){let n=I.cars.find(t=>t.t==="garbage"&&t.mode==="ai");return n?(gt.mark(n.x,n.z,"\u5783\u573E\u8ECA","#f0c419"),this.x=`${Math.round(Xt(n.x-X.x,n.z-X.z))} m`,Xt(n.x-X.x,n.z-X.z)<45&&(n.hold=I.t+3)):vo=Math.min(vo,1),!!this.d}}]},{t:"\u6A5F\u8ECA\u88AB\u5077\u4E86",m:1800,s:()=>[Ai("ming",mr(120,60),[["\u5C0F\u660E","\u6211\u7684\u91CD\u6A5F\u525B\u525B\u88AB\u9A0E\u8D70\u4E86\uFF01"],["\u5C0F\u660E","\u5C31\u5728\u524D\u9762\uFF0C\u5FEB\u5E6B\u6211\u8FFD\uFF01\u649E\u4E0B\u4F86\u4E5F\u6C92\u95DC\u4FC2\uFF01"]]),iS("\u8FFD\u4E0A\u5077\u8ECA\u8CCA\uFF1A\u8CBC\u8FD1 5 \u79D2\uFF0C\u6216\u628A\u4ED6\u649E\u4E0B\u4F86"),Ai("ming",mr(120,60),[["\u5C0F\u660E","\u592A\u795E\u5566\uFF01\u665A\u4E0A\u8ACB\u4F60\u5403\u725B\u8089\u9EB5\uFF01"]],"\u56DE\u53BB\u627E\u5C0F\u660E")]},{t:"\u8A0E\u50B5\u7684\u4E0A\u9580",m:2200,s:()=>[Ai("aunt",xo,[["\u6625\u59E8","\u6709\u5E7E\u500B\u6DF7\u6DF7\u5728\u8DEF\u53E3\u9B27\u4E8B\uFF0C\u8AAA\u8981\u6536\u4FDD\u8B77\u8CBB\u2026\u2026"],["\u4F60","\u4EA4\u7D66\u6211\u8655\u7406\u3002"]]),Kx(3,()=>Va(Fs.x-45,Fs.z+20),"\u8D95\u8D70\u6DF7\u6DF7\uFF08\u53EF\u4EE5\u64BF\u6771\u897F\u7576\u6B66\u5668\uFF09"),Ai("aunt",xo,[["\u6625\u59E8","\u4F60\u6C92\u53D7\u50B7\u5427\uFF1F\u9019\u500B\u6708\u623F\u79DF\u7B97\u4F60\u534A\u50F9\uFF01"]],"\u56DE\u5831\u6625\u59E8")]},{t:"\u5EDF\u53E3\u554F\u4E8B",m:800,s:()=>[pl(ml("\u5EDF\u5B87",0),"\u5230\u5EDF\u88E1\u8D70\u8D70",{r:14}),qp("pray","\u5728\u5EDF\u88E1\u62DC\u62DC\uFF08\u9760\u8FD1\u5EDF\u6309\u4E92\u52D5\uFF09",ml("\u5EDF\u5B87",0)),qp("lot","\u62BD\u4E00\u652F\u7C64",ml("\u5EDF\u5B87",0))]},{t:"\u4E0D\u8A72\u8F09\u7684\u8CA8",m:3e3,s:()=>[Ai("boss",mr(-150,260),[["\u963F\u8C6A","\u9019\u7BB1\u5E6B\u6211\u8F09\u8D70\uFF0C\u4EC0\u9EBC\u90FD\u5225\u554F\u3002"],["\u4F60","\u2026\u2026\u9019\u7BB1\u5B50\u600E\u9EBC\u6703\u52D5\uFF1F"],["\u963F\u8C6A","\u8B66\u5BDF\u4F86\u4E86\uFF01\u5FEB\u8D70\uFF01"]]),jx(2,"\u7529\u958B\u8B66\u5BDF"),pl(mr(-420,-760),"\u628A\u7BB1\u5B50\u9001\u5230\u5009\u5EAB",{r:8}),Ai("ming",mr(-420,-760),[["\u5C0F\u660E","\u54C8\u54C8\uFF0C\u88E1\u9762\u662F\u8D70\u5931\u7684\u8C93\u5566\uFF01"],["\u4F60","\u65E9\u8AAA\u561B\uFF01"]],"\u8DDF\u5C0F\u660E\u8AAA\u8A71")]},{t:"\u53F0 66 \u591C\u8DD1",m:3500,s:()=>[{h:"\u7B49\u5F85\u5929\u9ED1",i(){Zt.hour=21,gt.beam(!1)},t:()=>!0},sS(()=>{let n=[];for(let e=1;e<=8;e++){let i=e/8*6.28,s=gt.free(Math.cos(i)*760+140,Math.sin(i)*620);n.push([s.x,s.z])}return n},330,"\u6642\u9593\u5167\u901A\u904E\u6240\u6709\u6AA2\u67E5\u9EDE")]},{t:"\u5F9E\u5929\u4E0A\u770B\u5E73\u93AE",m:4e3,s:()=>[rS(160,"\u958B\u76F4\u5347\u6A5F\u722C\u5347"),pl(ml("\u516C\u5712",1),"\u964D\u843D\u5728\u516C\u5712\u9644\u8FD1",{r:45})]},{t:"\u5B88\u4F4F\u5BB6\u5712",m:1e4,s:()=>[Ai("aunt",xo,[["\u6625\u59E8","\u4ED6\u5011\u5E36\u66F4\u591A\u4EBA\u4F86\u4E86\uFF0C\u9084\u8AAA\u8981\u62C6\u623F\u5B50\uFF01"],["\u4F60","\u9019\u88E1\u662F\u6211\u5BB6\uFF0C\u8AB0\u90FD\u5225\u60F3\u52D5\u3002"]]),Kx(5,()=>Va(Fs.x+40,Fs.z-25),"\u64CA\u9000\u6DF7\u6DF7",85),jx(1,"\u8B66\u5BDF\u8AA4\u6703\u4E86\uFF0C\u5148\u96E2\u958B\u73FE\u5834"),Ai("aunt",xo,[["\u6625\u59E8","\u4EE5\u5F8C\u9019\u88E1\u5C31\u662F\u4F60\u5BB6\uFF0C\u623F\u79DF\u4E0D\u7528\u7D66\u4E86\uFF01"],["\u4F60","\u90A3\u2026\u2026\u665A\u9910\u5403\u4EC0\u9EBC\uFF1F"],["\u6625\u59E8","\u5148\u53BB\u5012\u5783\u573E\u5566\uFF01"]],"\u56DE\u5BB6")]}];function xf(n){if(Le?.want?.[0]===n){let t=Le.want[1];Le.want=null,t()}}function f1(n=te.ch){let t=gr[n%gr.length];gt.fail(!0),Le={c:t,i:n%gr.length,steps:t.s(),k:-1,say:0},gt.begin("story"),Ct(`\u7B2C ${Le.i+1} \u7AE0`,t.t,3.4),jp()}function jp(){let n=Le;if(n.want=null,n.k++,n.k>=n.steps.length){let t=n.c,e=n.i;Qp(),gt.fail(!0),gt.cash(t.m,`\u5B8C\u6210\u300C${t.t}\u300D`),Mt("ok"),e===te.ch&&te.ch++,gt.persist(),te.ch<gr.length?setTimeout(()=>Ct("\u4E3B\u7DDA\u6709\u65B0\u9032\u5EA6","\u6253\u958B\u624B\u6A5F \u2192\u300C\u4E3B\u7DDA\u4EFB\u52D9\u300D\u7E7C\u7E8C\u4E0B\u4E00\u7AE0",4),3800):e===gr.length-1&&setTimeout(()=>Ct("\u4E3B\u7DDA\u5168\u90E8\u5B8C\u6210\uFF01","\u611F\u8B1D\u904A\u73A9\uFF0C\u5E73\u93AE\u6C38\u9060\u662F\u4F60\u5BB6",6),3800);return}n.steps[n.k].i?.()}function Qp(){Le=null,ka.style.display="none";for(let n of _l)n.npc.on=null,n.npc=null,n.dead||(n.st="walk",n.e=null);_l=[]}function d1(n){if(!Le)return;let t=Le.steps[Le.k];if(Le.say&&I.t>Le.say&&(Le.say=0,Le.nx?.(),!Le))return;let e=t.t(n);if(e==="fail")return Qp(),gt.fail(!0),Mt("bad"),Ct("\u4EFB\u52D9\u5931\u6557","\u6253\u958B\u624B\u6A5F\u53EF\u4EE5\u91CD\u65B0\u6311\u6230",4);if(e)return Mt("pop"),jp();let i=pt.mission;gt.mis(`${Le.c.t}\uFF1A${t.h}`,[i?`${Math.round(Xt(X.x-i.x,X.z-i.z))} m`:"",t.x||""].filter(Boolean).join("\u3000"))}function p1(n){gt=n,X=n.P,Zp=n.C,pf=I.scene,B2(),W2(),Fs=Va(4,6),Fs.n="\u6625\u59E8\u5BB6"}function m1(){Le&&Qp()}function g1(n){un(n,dn(Fn.steal),3.5)}function x1(n,t,e){n==="ram"&&t&&!t.dead&&e>2.5&&I.t-(t.said||-9)>4&&(t.mode==="chase"?un(t,dn(Fn.cop),2.5,1):!t.s.two&&t.color&&fn()<.85&&(un(t,dn(Fn.car),3.2),e>4&&fn()<.4&&!I.stars&&gt.angry(t)))}function y1(){let n=0;for(let t of I.peds)!t.down&&Xt(t.x-X.x,t.z-X.z)<15&&n++<1&&un(t,dn(Fn.horn),2.4)}var Yp=0,Qx=0,$p=0;function v1(n){xl&&(Zp.yaw+=Hn(xl[0],Zp.yaw)*(1-Math.exp(-n*9)),I.t>xl[1]&&(xl=null)),V2(),j2(n),tS(n),Q2(n);for(let e of as){let i=Xt(e.x-X.x,e.z-X.z),s=i<140&&!te.charms.has(e.id);if(e.m.visible=s,!!s&&(e.m.rotation.y=I.t*1.8,e.m.position.y=e.y+Math.sin(I.t*2.2)*.08,i<(X.car?3.2:1.5)&&Math.abs(X.y+1-e.y)<3)){te.charms.add(e.id),Mt("ok"),Ge(e.x,e.y,e.z,26,{sp:3,c:[1,.8,.3,1],g:2,life:.9});let r=te.charms.size;gt.cash(300,`\u5E73\u5B89\u7B26 ${r}/${as.length}\u3000${e.n}`),r===as.length&&setTimeout(()=>gt.cash(5e4,"\u96C6\u6EFF\u5E73\u5B89\u7B26\uFF0C\u597D\u904B\u9023\u9023\uFF01"),3500),gt.persist()}}let t=I.stars||0;if(t>Qx&&vl(dn([`${yo(X.x,X.z)}\u6709\u4EBA\u9B27\u4E8B\uFF0C\u8ACB\u7DDA\u4E0A\u8B66\u7DB2\u652F\u63F4`,`\u76EE\u6A19\u5728${yo(X.x,X.z)}\uFF0C\u8ACB\u6C42\u6514\u622A\u570D\u6355`,`${X.car?X.car.s.n+"\u4E00\u8F1B":"\u4E00\u540D\u5ACC\u72AF"}\u5F80${yo(X.x,X.z)}\u65B9\u5411\u79FB\u52D5`])),Qx=t,$p-=n,$p<0&&t){$p=3.5+fn()*2.5;let e=I.peds.find(i=>i.st==="cop"&&!i.down&&Xt(i.x-X.x,i.z-X.z)<20)||I.cars.find(i=>i.mode==="chase"&&Xt(i.x-X.x,i.z-X.z)<26);e&&un(e,dn(X.car?Fn.cop:Fn.cop.slice(1)),2.4,1)}if(Yp-=n,Yp<0){Yp=2.6+fn()*3.4;let e=Wt[gt.held()]?.gun&&!X.car,i=I.peds.filter(r=>!r.down&&!r.npc&&r.st!=="cop"&&I.t-(r.said||-20)>12&&Xt(r.x-X.x,r.z-X.z)<(X.car?11:15)),s=dn(i);s&&un(s,dn(s.st==="flee"||e&&s.st==="walk"?Fn.scared:s.st==="fight"?Fn.no:I.rain>.3?Fn.rain:Zt.hour>21||Zt.hour<5?Fn.night:Fn.walk),3.2)}}var _1=(n,t)=>{for(let e of Ba)Xt(e.x-X.x,e.z-X.z)<t&&n(e.x,e.z,"#ff4d4d",4,"\u{1F4F7}");for(let e of as)!te.charms.has(e.id)&&Xt(e.x-X.x,e.z-X.z)<Math.min(t,160)&&n(e.x,e.z,"#ffcf40",5)},tm={story:()=>gr.map((n,t)=>[t<te.ch?`\u2713 \u7B2C ${t+1} \u7AE0\u3000${n.t}`:t===te.ch?`\u25B6 \u7B2C ${t+1} \u7AE0\u3000${n.t}`:`\u{1F512} \u7B2C ${t+1} \u7AE0`,t<=te.ch?()=>{gt.close(),f1(t)}:null]),record:()=>[[`\u5E73\u5B89\u7B26\u3000${te.charms.size} / ${as.length}`,null],["\u6A19\u51FA\u6700\u8FD1\u7684\u5E73\u5B89\u7B26",()=>{let n=as.filter(t=>!te.charms.has(t.id)).sort((t,e)=>Xt(t.x-X.x,t.z-X.z)-Xt(e.x-X.x,e.z-X.z))[0];gt.close(),n?(gt.setWp(n.x,n.z,"\u5E73\u5B89\u7B26"),Ct("\u5DF2\u6A19\u8A18\u6700\u8FD1\u7684\u5E73\u5B89\u7B26",n.n)):Ct("\u5168\u90E8\u6536\u96C6\u5B8C\u4E86","")}],[`\u767C\u73FE\u5730\u6A19\u3000${X.visited.size} \u8655`,null],[`\u4E3B\u7DDA\u9032\u5EA6\u3000${Math.min(te.ch,gr.length)} / ${gr.length} \u7AE0`,null],[`\u672A\u7E73\u7F70\u55AE\u3000${te.fines.length} \u5F35\u3000${Gi(mf())}`,null],...te.fines.slice(-5).map(n=>[`\u30FB${n[0]}\u3000${Gi(n[1])}`,null]),[`\u767C\u7968\u3000${te.inv} \u5F35\uFF08\u5230\u8D85\u5546\u514C\u734E\uFF09`,null]]},M1={cams:Ba,charms:as,stops:yf,get run(){return Le},talk:c1,shopSheet:s1,taxi:r1,bus:o1,storyStart:f1,garbageSoon:()=>{vo=0},skip:()=>jp(),ep:Qe};var $n=n=>document.getElementById(n),pt={wp:null,route:null,marks:[]},b1=["#f6c667","#f6c667","#e9b55c","#ffffff","#f2f2f2","#e4e4e4","#c9cdd1","#aeb4b9","#9aa1a7","#7e858b"],Mf=(n,t,e)=>{let[i,s]=Ng(n,t);window.open(`https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${i.toFixed(6)},${s.toFixed(6)}&heading=${((180-e*180/Math.PI)%360+360)%360|0}`,"_blank","noopener")};function Ct(n,t="",e=3.2){let i=$n("toast");i.innerHTML="<b></b><i></i>",i.firstChild.textContent=n,i.lastChild.textContent=t,i.className="on",clearTimeout(Ct.t),Ct.t=setTimeout(()=>{i.className=""},e*1e3)}var _f=n=>{let t=$n("prompt");_f.v!==n&&(_f.v=n,t.textContent=n||"",t.style.opacity=n?1:0)};function bf(n,t,e){pt.wp={x:n,z:t,n:e||"\u81EA\u8A02\u6A19\u8A18"},xr()}function im(){pt.wp=null,pt.route=null}function xr(){let n=pt.mission||pt.wp,t=I.player;pt.route=n?fa(t.x,t.z,n.x,n.z):null,pt.rt=I.t}var em=$n("mini"),oS=em.getContext("2d");function w1(n,t){let e=I.player,i=em.width,s=em.height,r=e.car?Math.abs(e.car.v):0,o=i/(e.car?.s.fly?900:230+r*7),a=oS;a.setTransform(1,0,0,1,0,0),a.fillStyle="#3d4a44",a.fillRect(0,0,i,s),a.translate(i/2,s*.62),a.rotate(n+Math.PI),a.scale(o,o),a.translate(-e.x,-e.z);let c=s/o,l=pt.base;if(l){a.globalAlpha=.5;let d=U.nc*U.ch,v=l.width/d,_=Math.max(0,(e.x-c-U.x0)*v),y=Math.max(0,(e.z-c-U.z0)*v),w=2*c*v;a.drawImage(l,_,y,w,w,_/v+U.x0,y/v+U.z0,2*c,2*c),a.globalAlpha=1}let u=new Set,f=[],p=Math.floor((e.x-c)/50),h=Math.floor((e.x+c)/50),m=Math.floor((e.z-c)/50),g=Math.floor((e.z+c)/50);for(let d=p;d<=h;d++)for(let v=m;v<=g;v++)for(let _ of U.edgeCells.get(d*4096+v)||[])!u.has(_.e)&&_.e.k<10&&(u.add(_.e),f.push(_.e));f.sort((d,v)=>v.k-d.k),a.lineCap=a.lineJoin="round";for(let d of f){a.strokeStyle=b1[d.k],a.lineWidth=Math.max(d.w*.85,2.4/o),a.beginPath(),a.moveTo(d.P[0],d.P[1]);for(let v=1;v<d.n;v++)a.lineTo(d.P[v*3],d.P[v*3+1]);a.stroke()}pt.route&&(a.strokeStyle="#b05cff",a.lineWidth=Math.max(6,5/o),a.beginPath(),pt.route.pts.forEach((d,v)=>v?a.lineTo(...d):a.moveTo(...d)),a.stroke());let x=(d,v,_,y=5,w)=>{let M=(d-e.x)*o,b=(v-e.z)*o,E=n+Math.PI,S=M*Math.cos(E)-b*Math.sin(E)+i/2,T=M*Math.sin(E)+b*Math.cos(E)+s*.62;a.setTransform(1,0,0,1,0,0);let R=Math.min(i-9,Math.max(9,S)),L=Math.min(s-9,Math.max(9,T));a.fillStyle=_,a.strokeStyle="#000a",a.lineWidth=2,a.beginPath(),a.arc(R,L,y,0,7),a.fill(),a.stroke(),w&&(a.fillStyle="#fff",a.font="bold 11px sans-serif",a.textAlign="center",a.fillText(w,R,L+4))};for(let d of U.pois)d[4]&&(d[1]==="\u4FBF\u5229\u5546\u5E97"||d[1]==="\u9910\u5EF3")&&Math.hypot(d[2]-e.x,d[3]-e.z)<c*.7&&x(d[4][0],d[4][1],d[1]==="\u4FBF\u5229\u5546\u5E97"?"#1f9d58":"#e07b28",4);_1(x,c);for(let d of t)d.mode==="chase"&&x(d.x,d.z,(I.t*6|0)%2?"#ff3b30":"#2f7bff",6);pt.wp&&x(pt.wp.x,pt.wp.z,"#b05cff",7);for(let d of pt.marks)x(d.x,d.z,d.c,8,d.t);pt.lastCar&&!pt.lastCar.dead&&pt.lastCar!==e.car&&x(pt.lastCar.x,pt.lastCar.z,"#4fc3f7",5),a.setTransform(1,0,0,1,i/2,s*.62),a.rotate(n-(e.car?e.car.yaw:e.yaw)),a.fillStyle="#fff",a.strokeStyle="#0a84ff",a.lineWidth=2.5,a.beginPath(),a.moveTo(0,-11),a.lineTo(8,9),a.lineTo(0,4.5),a.lineTo(-8,9),a.closePath(),a.fill(),a.stroke()}var wf=$n("bigmap"),Zn=$n("bmc"),aS=Zn.getContext("2d"),fe={x:0,z:0,s:.12},nn=null,Ha=()=>wf.classList.contains("on");function _o(n){return wf.classList.toggle("on"),Ha()?(_o.tele=n,document.exitPointerLock?.(),fe.x=I.player.x,fe.z=I.player.z,fe.s=Math.max(.12,Math.min(Gn(),ii())/2600),nn=pt.wp,S1(),T1(""),am(),!0):!1}function S1(){let n=Math.min(2,devicePixelRatio);Zn.width=Gn()*n,Zn.height=ii()*n,Ga()}addEventListener("resize",()=>Ha()&&S1());var cs=n=>(n-fe.x)*fe.s*sm()+Zn.width/2,ls=n=>(n-fe.z)*fe.s*sm()+Zn.height/2,sm=()=>Zn.width/Gn(),rm={\u4FBF\u5229\u5546\u5E97:"\u{1F3EA}",\u9910\u5EF3:"\u{1F35C}",\u5496\u5561\u98F2\u6599:"\u{1F9CB}",\u52A0\u6CB9\u7AD9:"\u26FD",\u5EDF\u5B87:"\u{1F6D5}",\u5B78\u6821:"\u{1F3EB}",\u516C\u5712:"\u{1F333}",\u8ECA\u7AD9:"\u{1F689}",\u8B66\u5BDF:"\u{1F46E}",\u91AB\u9662:"\u{1F3E5}",\u9280\u884C:"\u{1F3E6}",\u90F5\u5C40:"\u{1F4EE}",\u8D85\u5E02:"\u{1F6D2}",\u5DE5\u5EE0:"\u{1F3ED}",\u666F\u9EDE:"\u{1F4F7}"};function Ga(){let n=aS,t=Zn.width,e=Zn.height,i=sm(),s=fe.s*i;n.setTransform(1,0,0,1,0,0),n.fillStyle="#26312c",n.fillRect(0,0,t,e),pt.base&&(n.globalAlpha=.82,n.drawImage(pt.base,cs(U.x0),ls(U.z0),U.nc*U.ch*s,U.nc*U.ch*s),n.globalAlpha=1),n.lineCap=n.lineJoin="round";let r=fe.s>.5?9:fe.s>.22?7:5;for(let c=r;c>=0;c--){n.beginPath();for(let l of U.edges)if(l.k===c){let u=cs(l.P[0]),f=ls(l.P[1]);if(u<-900||u>t+900||f<-900||f>e+900)continue;n.moveTo(u,f);for(let p=1;p<l.n;p++)n.lineTo(cs(l.P[p*3]),ls(l.P[p*3+1]))}n.strokeStyle=b1[c],n.lineWidth=Math.max((c<3?3.4:c<6?2.4:1.1)*i,[13,10,6,11,9,8,7,6,5,4][c]*s*.8),n.stroke()}n.strokeStyle="#ffffff88",n.setLineDash([10,8]),n.lineWidth=2*i,n.beginPath(),n.arc(cs(0),ls(0),U.R*s,0,7),n.stroke(),n.setLineDash([]),pt.route&&(n.strokeStyle="#b05cff",n.lineWidth=5*i,n.beginPath(),pt.route.pts.forEach((c,l)=>l?n.lineTo(cs(c[0]),ls(c[1])):n.moveTo(cs(c[0]),ls(c[1]))),n.stroke()),n.textAlign="center",n.textBaseline="middle";let o=[];for(let c of U.pois){let l=rm[c[1]];if(!l&&!(c[1]==="\u5730\u540D"&&fe.s>.15)||fe.s<.3&&!["\u8ECA\u7AD9","\u516C\u5712","\u666F\u9EDE","\u5730\u540D"].includes(c[1]))continue;let u=cs(c[2]),f=ls(c[3]);u<0||f<0||u>t||f>e||o.some(p=>Math.abs(p[0]-u)<46*i&&Math.abs(p[1]-f)<26*i)||(o.push([u,f]),l&&(n.font=`${16*i}px sans-serif`,n.fillText(l,u,f)),(fe.s>.55||c[1]==="\u5730\u540D"||fe.s<.3)&&(n.font=`bold ${12*i}px "PingFang TC",sans-serif`,n.strokeStyle="#000c",n.lineWidth=3*i,n.strokeText(c[0],u,f+(l?16*i:0)),n.fillStyle="#fff",n.fillText(c[0],u,f+(l?16*i:0))))}let a=(c,l,u,f)=>{n.fillStyle=u,n.strokeStyle="#fff",n.lineWidth=2.5*i,n.beginPath(),n.arc(cs(c),ls(l),9*i,0,7),n.fill(),n.stroke(),f&&(n.font=`bold ${13*i}px "PingFang TC",sans-serif`,n.strokeStyle="#000c",n.lineWidth=3*i,n.strokeText(f,cs(c),ls(l)-19*i),n.fillStyle="#fff",n.fillText(f,cs(c),ls(l)-19*i))};a(0,0,"#ff7043",U.home||"\u8D77\u9EDE");for(let c of pt.marks)a(c.x,c.z,c.c,c.n);nn&&a(nn.x,nn.z,"#b05cff",nn.n),a(I.player.x,I.player.z,"#0a84ff","\u4F60")}var Ei=null,om=0;Zn.addEventListener("pointerdown",n=>{Zn.setPointerCapture(n.pointerId),Ei={x:hn(n),y:_n(n),m:0,vx:fe.x,vz:fe.z}});Zn.addEventListener("pointermove",n=>{if(!Ei||om)return;let t=hn(n)-Ei.x,e=_n(n)-Ei.y;Ei.m=Math.max(Ei.m,Math.hypot(t,e)),Ei.m>5&&(fe.x=Ei.vx-t/fe.s,fe.z=Ei.vz-e/fe.s,Ga())});Zn.addEventListener("pointerup",n=>{if(Ei&&Ei.m<=5){let t=fe.x+(hn(n)-Gn()/2)/fe.s,e=fe.z+(_n(n)-ii()/2)/fe.s,i=null,s=22/fe.s;for(let o of U.pois){let a=Math.hypot(o[2]-t,o[3]-e);a<s&&rm[o[1]]&&(s=a,i=o)}let r=Ne(t,e,9,1);nn=i?{x:i[2],z:i[3],n:i[0]}:{x:t,z:e,n:r&&r.d<60&&U.names[r.e.name]||"\u81EA\u8A02\u6A19\u8A18"},am(),Ga()}Ei=null});var Sf=(n,t,e)=>{let i=fe.x+(t-Gn()/2)/fe.s,s=fe.z+(e-ii()/2)/fe.s;fe.s=Math.min(4,Math.max(.05,fe.s*n)),fe.x=i-(t-Gn()/2)/fe.s,fe.z=s-(e-ii()/2)/fe.s,Ga()};Zn.addEventListener("wheel",n=>{n.preventDefault(),Sf(Math.exp(-n.deltaY*.0016),hn(n),_n(n))},{passive:!1});var vf=0;Zn.addEventListener("touchmove",n=>{if(n.touches.length===2){n.preventDefault();let[t,e]=n.touches,i=Math.hypot(hn(t)-hn(e),_n(t)-_n(e));vf&&Sf(i/vf,(hn(t)+hn(e))/2,(_n(t)+_n(e))/2),vf=i,om=1}},{passive:!1});Zn.addEventListener("touchend",n=>{n.touches.length<2&&(vf=0),n.touches.length||(om=0)});function am(){$n("bmi").style.display=nn?"flex":"none",nn&&($n("bmn").textContent=nn.n)}$n("bmgo").onclick=()=>{nn&&(bf(nn.x,nn.z,nn.n),Ct("\u5DF2\u8A2D\u5B9A\u5C0E\u822A",nn.n),Ga())};$n("bmtp").onclick=()=>{nn&&(_o.tele(nn.x,nn.z,nn.n),wf.classList.remove("on"))};$n("bmsv").onclick=()=>nn&&Mf(nn.x,nn.z,0);$n("bmx").onclick=()=>wf.classList.remove("on");$n("bmzi").onclick=()=>Sf(1.5,Gn()/2,ii()/2);$n("bmzo").onclick=()=>Sf(1/1.5,Gn()/2,ii()/2);var nm=$n("bms");nm.oninput=()=>T1(nm.value.trim());nm.onkeydown=n=>n.stopPropagation();function T1(n){let t=$n("bml");if(t.innerHTML="",!n){t.style.display="none";return}let e=[],i=new Set;U.names.forEach((r,o)=>{if(r&&r.includes(n)&&e.length<12){let a=U.edges.find(c=>c.name===o);if(a&&!i.has(r)){i.add(r);let c=(a.n>>1)*3;e.push([r,"\u9053\u8DEF",a.P[c],a.P[c+1]])}}});let s=[...U.pois.filter(r=>r[0].includes(n)||r[1].includes(n)),...e].sort((r,o)=>Math.hypot(r[2]-I.player.x,r[3]-I.player.z)-Math.hypot(o[2]-I.player.x,o[3]-I.player.z)).slice(0,30);t.style.display="block";for(let r of s){let o=document.createElement("button");o.textContent=`${rm[r[1]]||"\u{1F4CD}"} ${r[0]}\u3000${(Math.hypot(r[2]-I.player.x,r[3]-I.player.z)/1e3).toFixed(1)} km`,o.onclick=()=>{nn={x:r[2],z:r[3],n:r[0]},fe.x=r[2],fe.z=r[3],fe.s=Math.max(fe.s,.7),t.style.display="none",am(),Ga()},t.append(o)}s.length||(t.textContent="\u627E\u4E0D\u5230")}var et={inv:["fist"],cur:0,carry:null,act:null,combo:0,ct:0,ammo:0,aim:!1,stop:0,gw:0,next:0},it,Pn,pi,Ci={},cS=new F;function E1(n,t,e){it=n,Pn=t,pi=e}var si=()=>et.carry||(et.inv[et.cur]==="fist"?null:et.inv[et.cur]),Ri=()=>{it.man.hold(si()),pi.hud()},Tf=()=>it.car||it.down||it.dead||it.sw,hm=()=>[Math.sin(it.yaw),Math.cos(it.yaw)];function Wa(n){et.carry&&R1(),Wt[n].k==="h"?et.carry=n:(et.inv.includes(n)||et.inv.push(n),et.cur=et.inv.indexOf(n),Wt[n].gun&&(et.ammo+=24)),Ri(),Ct(Wt[n].n,Wt[n].gun?`\u5B50\u5F48 ${et.ammo}`:"",1.4)}function um(n=1){et.carry||(et.cur=(et.cur+n+et.inv.length)%et.inv.length,Ri())}var C1=n=>{!et.carry&&n<et.inv.length&&(et.cur=n,Ri())};function R1(){let[n,t]=hm(),e=et.carry;et.carry=null,to(e,it.x+n*.75,it.y+.5,it.z+t*.75,n*.6,0,t*.6,{yaw:it.yaw,wp:0,wy:0}),Mt("thud",.4),Ri()}var fm=()=>Tf()||et.carry?null:Ou(it.x,it.z,it.y,1.7,n=>n.k!=="s");function dm(){if(Tf()||et.act)return;if(et.carry)return R1();let n=fm();n&&(it.yaw=Math.atan2(n.x-it.x,n.z-it.z),et.act={k:"pick",u:0,done:()=>{if(n.gone||n.dead)return;let t=n.ammo;eo(mp(n)),sr(),Wa(n.k),t&&(et.ammo+=t-24),Mt("pick")}})}function Ml(){let n=si();Tf()||et.act||!n||(it.yaw=Pn.yaw,et.carry?et.act={k:"heave",u:0,done:()=>A1(n,9.5,3.4)}:et.act={k:"throw",u:0,done:()=>A1(n,16,2.6)},Mt("whoosh"),it.fight=I.t+4)}function A1(n,t,e){let i=Pn.yaw,s=Math.max(-.3,-Pn.pitch+.12);it.man.hand(Ci);let r=Wt[n].m||1,o=t*Math.min(1,1.25-r*.02);to(n,Ci.x,Ci.y,Ci.z,Math.sin(i)*Math.cos(s)*o+it.vxw,e+Math.sin(s)*o,Math.cos(i)*Math.cos(s)*o+it.vzw,{by:it,yaw:i,ammo:Wt[n].gun?et.ammo:0}),Wt[n].gun&&(et.ammo=0),et.carry?et.carry=null:(et.inv.splice(et.cur,1),et.cur=0),Ri()}function Af(){et.carry&&(to(et.carry,it.x,it.y+1,it.z,0,1,0),et.carry=null),et.act=null,it.man&&Ri()}var pm=(n,t=8)=>{for(let e of I.peds)Math.hypot(e.x-it.x,e.z-it.z)<n&&(e.from=it,e.scare(t+Math.random()*4))};function bl(){if(Tf()||et.act||et.next>I.t)return;let n=si(),t=Wt[n];if(it.fight=I.t+5,t?.gun)return fS();if(n&&t.k==="h")return t.spray?void 0:Ml();let e=null,i=2.6;for(let o of I.peds){if(o.down&&o.st==="rag"&&o.hp<=0)continue;let a=o.x-it.x,c=o.z-it.z,l=Math.hypot(a,c)+Math.abs(Hn(Math.atan2(a,c),Pn.yaw))*1.1;l<i&&(i=l,e=o)}it.yaw=e?Math.atan2(e.x-it.x,e.z-it.z):Pn.yaw,et.tg=e,I.t-et.ct>1.1&&(et.combo=0),et.ct=I.t;let s=et.combo++%(n?3:4),r=n?["slash","back","over"][s]:["punchR","punchL","upper","kick"][s];et.act={k:r,u:0,rate:1/(t?.slow||1),two:["bat","sledge","broom"].includes(n)?.13:0,done:()=>lS(n,r)},setTimeout(()=>Mt("whoosh",n?1:.7),90)}function lS(n,t){let e=Wt[n]||{},[i,s]=hm(),r=n?e.r+.45:t==="kick"?1.65:1.45,o=n?e.dmg:{punchR:14,punchL:13,upper:22,kick:24}[t],a=n?3+o*.055:{punchR:2.2,punchL:2.2,upper:4.6,kick:6}[t],c=0;for(let m of[...I.peds]){let g=m.x-it.x,x=m.z-it.z,d=Math.hypot(g,x)||.1;if(d>r||Math.abs(m.y-it.y)>1.6||d>.6&&Math.abs(Hn(Math.atan2(g,x),it.yaw))>(n?1.05:.7))continue;let v=m.down;m.from=it;let _=m.hit(o*(.85+Math.random()*.3),g/d,x/d,t==="over"?a*.6:a,it);c=1;let y=m.y+(v?.3:1.45);if(Ge(m.x-g/d*.2,y,m.z-x/d*.2,5,{sp:1.6,c:[.8,.74,.66,.4],size:.12,grow:.5,g:1,life:.3}),pi.crime(m.o.c===5?1.2:_?.8:.45),!n)break}if(c){Mt(n?e.sw==="pan"?"pan":e.sw==="glass"?"glass":"smack":"punch"),et.stop=n?.075:.05,Pn.shake=Math.max(Pn.shake,n?.34:.22),pm(24),e.brk&&cm(n);return}let l=null;for(let m of I.cars){let g=it.x+i*r*.62-m.x,x=it.z+s*r*.62-m.z,d=Math.sin(m.yaw),v=Math.cos(m.yaw);if(Math.abs(g*d+x*v)<m.s.l/2+.2&&Math.abs(g*-v+x*d)<m.s.w/2+.2&&Math.abs(m.y-it.y)<2){l=m;break}}if(!l){let m=go(it.x+i,it.z+s,1.9);if(m){let g=it.x+i*r*.6-m.x,x=it.z+s*r*.6-m.z;Math.hypot(g,x)<1.6&&(l=Da(m))}}let u=it.x+i*r*.7,f=it.z+s*r*.7,p=it.y+1.05;if(l){l.hurt(o*.45),l.s.two&&!l.man&&o>20?(l.fall=!0,l.vx+=i*2,l.vz+=s*2):(l.vx+=i*a*.12,l.vz+=s*a*.12),Ge(u,p,f,n?14:4,{sp:3.4}),n&&Ge(u,p+.2,f,10,{sp:2.6,c:[.75,.85,.9,.9],size:.05}),Mt(n?"clang":"thud"),n&&Math.random()<.4&&Mt("glass",.6),Pn.shake=.3,et.stop=.05,pi.crime(.35),l.mode==="ai"&&wl(l),e.brk&&cm(n);return}let h=0;if(ir(it.x+i*r*.55,it.z+s*r*.55,.75,m=>{if(h>2||Wt[m.k].k==="s"||Math.abs(m.y-it.y)>1)return;h++;let g=ya(m,i*a*1.7,2.2,s*a*1.7);Wt[m.k].boom&&o>40&&Ns(g)}),h){Mt("thud"),et.stop=.04;return}Yc(it.x,it.y+1.2,it.z,u,it.y+1.2,f)<1&&(Ge(u-i*.2,p+.15,f-s*.2,n?10:3,n?{sp:3}:{sp:1,c:[.7,.68,.62,.4],size:.2,g:1}),Mt(n?"clang":"thud",.8),e.brk&&cm(n))}var wl=n=>{let t=n.man,e=t?t.o:sl(Math.random()*131|0);n.rider(null),n.mode="idle",n.setV(0);let i=n.x+Math.cos(n.yaw)*(n.s.w/2+.6),s=n.z-Math.sin(n.yaw)*(n.s.w/2+.6),r=Ti(i,s,e);r.brave=Math.random()<.65?1:0,r.st=r.brave?"fight":"flee",r.ft=I.t+16,r.from=it,Mt("door")};function cm(n){it.man.hand(Ci),Ge(Ci.x,Ci.y,Ci.z,18,{sp:3.5,c:[.35,.55,.4,.9],size:.05}),Mt("glass"),et.inv=et.inv.filter(t=>t!==n),et.cur=0,Ri()}function hS(n,t,e,i){let s=n.down?n.y+.25:n.y+.95,r=n.down?.3:.95,o=n.down?.5:.32,a=n.x-t.x,c=n.z-t.z,l=e.x*e.x+e.z*e.z,u=(a*e.x+c*e.z)/(l||1);if(u<0||u>i)return 0;let f=t.x+e.x*u-n.x,p=t.z+e.z*u-n.z,h=t.y+e.y*u;return Math.hypot(f,p)<o&&Math.abs(h-s)<r?u:0}function uS(n,t,e,i){let s=Math.sin(n.yaw),r=Math.cos(n.yaw),o=t.x-n.x,a=t.z-n.z,c=[o*-r+a*s,t.y-n.y,o*s+a*r],l=[e.x*-r+e.z*s,e.y,e.x*s+e.z*r],u=[-n.s.w/2,0,-n.s.l/2],f=[n.s.w/2,n.s.h,n.s.l/2],p=0,h=i;for(let m=0;m<3;m++){let g=1/(l[m]||1e-6),x=(u[m]-c[m])*g,d=(f[m]-c[m])*g;x>d&&([x,d]=[d,x]),p=Math.max(p,x),h=Math.min(h,d)}return p<h?p:0}function fS(){if(et.ammo<=0)return Mt("click"),Ct("\u6C92\u5B50\u5F48\u4E86","\u8B66\u5BDF\u8EAB\u4E0A\u6703\u6389\u3001\u624B\u6A5F\u9078\u55AE\u300C\u88DD\u5099\u300D\u53EF\u88DC\u5145",1.8);et.ammo--,et.next=I.t+.19,it.yaw=Pn.yaw,it.fight=I.t+3;let n=I.cam,t=n.position,e=n.getWorldDirection(cS);e.x+=(Math.random()-.5)*.012,e.y+=(Math.random()-.5)*.012;let i=Math.hypot(t.x-it.x,t.z-it.z),s=140,r=null,o=0,a=Yc(t.x,t.y,t.z,t.x+e.x*s,t.y+e.y*s,t.z+e.z*s);s*=Math.min(1,a);for(let d=1;d<60;d++){let v=s*d/60;if(t.y+e.y*v<tn(t.x+e.x*v,t.z+e.z*v,t.y+e.y*v+1,.6)){s=v;break}}for(let d of I.peds){let v=hS(d,t,e,s);v>i*.7&&(s=v,r=d,o=1)}for(let d of I.cars){if(Math.hypot(d.x-t.x,d.z-t.z)>s+8)continue;let v=uS(d,t,e,s);v>i*.7&&(s=v,r=d,o=2)}let c=null;for(let d of Dn){let v=d.x-t.x,_=d.z-t.z,y=v*e.x+_*e.z;y>i&&y<s&&Math.hypot(t.x+e.x*y-d.x,t.z+e.z*y-d.z)<.35&&Math.abs(t.y+e.y*y-d.y-.4)<.5&&(s=y,c=d,o=3)}ir(t.x+e.x*Math.min(s,25),t.z+e.z*Math.min(s,25),25,d=>{let v=d.x-t.x,_=d.z-t.z,y=v*e.x+_*e.z;y>i&&y<s+.4&&Math.hypot(t.x+e.x*y-d.x,t.z+e.z*y-d.z)<.32&&Math.abs(t.y+e.y*y-d.y-.4)<.45&&(s=y,c=d,o=3)});let l=t.x+e.x*s,u=t.y+e.y*s,f=t.z+e.z*s,p=Math.hypot(e.x,e.z)||1;it.man.hand(Ci);let h=Ci.x+e.x*.3,m=Ci.y+.06,g=Ci.z+e.z*.3;hl(h,m,g,60),Ge(h,m,g,5,{sp:2,vx:e.x*7,vy:e.y*7,vz:e.z*7,c:[1,.75,.35,1],size:.12,life:.07,g:0}),Ge(h,m,g,3,{sp:.4,c:[.7,.7,.7,.25],size:.15,grow:1,g:-.4,life:.7});let x=Math.hypot(l-h,u-m,f-g);for(let d=1;d<7;d++)Ge(h+(l-h)*d/7,m+(u-m)*d/7,g+(f-g)*d/7,1,{sp:0,c:[1,.9,.6,.5],size:.035,life:.05,g:0});if(Mt("gun"),Pn.shake=Math.max(Pn.shake,.16),Pn.pitch-=.012,o===1){r.from=it;let d=u>r.y+1.55;r.hit(d?90:42,e.x/p,e.z/p,3.4,it,u-r.y),Ge(l,u,f,6,{sp:1.6,c:[.45,.1,.08,.6],size:.07,life:.3}),Mt("punch",.8),pi.crime(r.hp<=0?1.4:.9)}else if(o===2)r.hurt(16),Ge(l,u,f,12,{sp:3.5}),Mt("clang",.8),r.mode==="ai"&&(Math.random()<.5?wl(r):(r.sp*=1.4,r.ign=I.t+9)),pi.crime(.5);else if(o===3){let d=ya(c,e.x*6,2.4,e.z*6);Wt[d.k].boom?Ns(d):Mt("thud")}else Ge(l,u,f,8,{sp:2.2,c:[.7,.67,.6,.6],size:.12,grow:.5,g:3}),pi.crime(.25);pm(50,12)}function Ns(n){let{x:t,y:e,z:i}=n;eo(n),sr(),Mt("boom",Math.max(.25,1-Math.hypot(t-it.x,i-it.z)/160)),hl(t,e+1.5,i,900);for(let[r,o]of[[46,{sp:13,c:[1,.62,.18,1],size:1.1,grow:1.6,g:1,life:.5}],[30,{sp:7,c:[1,.85,.5,1],size:1.7,grow:2.4,g:-1,life:.28}],[34,{sp:6,vy:2,c:[.08,.075,.07,.75],size:1.5,grow:2.2,g:-1.6,life:2.4}],[30,{sp:20,c:[1,.7,.3,1],size:.08,g:12,life:1.1}]])Ge(t,e+.6,i,r,o);let s=Math.hypot(t-it.x,i-it.z);Pn.shake=Math.max(Pn.shake,Math.min(1,9/(s+3)));for(let r of[...I.peds]){let o=r.x-t,a=r.z-i,c=Math.hypot(o,a)||.2;if(c>9)continue;let l=1-c/9;r.from=n,r.hp-=100*l,r.knock(o/c*13*l,a/c*13*l,2+7*l,.6)}for(let r of[...I.cars]){let o=r.x-t,a=r.z-i,c=Math.hypot(o,a)||.2;if(c>9)continue;let l=1-c/9;r.hurt(130*l),r!==it.car&&ff(r,o/c*9*l,a/c*9*l),r.air=!0,r.vy=6*l,r.yr=(Math.random()-.5)*3*l}for(let r=0;r<6;r++){let o=go(t,i,6);if(!o)break;let a=Da(o),c=a.x-t,l=a.z-i,u=Math.hypot(c,l)||.2;a.hurt(80),a.vx=c/u*6,a.vz=l/u*6,a.air=!0,a.vy=4,a.lt=0,a.mode="loose"}if(ir(t,i,7,r=>{if(Wt[r.k].k==="s")return;let o=r.x-t,a=r.z-i,c=Math.hypot(o,a)||.3,l=ya(r,o/c*9,6,a/c*9);Wt[l.k].boom&&!l.fuse&&(l.fuse=1,setTimeout(()=>!l.dead&&Ns(l),260+Math.random()*300))}),s<8&&!it.car){let r=1-s/8;pi.fall((it.x-t)/(s||1)*11*r,3+5*r,(it.z-i)/(s||1)*11*r),pi.hurt(70*r)}pi.crime(1.6),pm(90,14)}function lm(n,t,e){let i=Wt[n.k],s=Math.hypot(n.x-it.x,n.z-it.z);if(e){let r=Math.min(1,t/9)*Math.max(0,1-s/45);if(i.boom&&t>6.5&&n.by)return Ns(n);if(i.brk&&t>5){Ge(n.x,n.y+.15,n.z,16,{sp:3.4,c:n.k==="bottle"?[.3,.5,.36,.9]:[.45,.24,.14,.9],size:.07}),Mt("glass",r),eo(n),sr();return}Mt(i.sw==="metal"||["can","lpg","stool","ext","pan","pistol"].includes(n.k)?"clang":"thud",r*.7);return}if(!(n.t<.05||!n.by&&t<7)){for(let r of I.peds){if(r===n.lh||Math.abs(r.x-n.x)>.75||Math.abs(r.z-n.z)>.75||n.y<r.y-.2||n.y>r.y+2)continue;let o=Math.hypot(n.vx,n.vz)||1;n.lh=r,r.from=it;let a=(i.dmg||10)*(i.soft?1:1.25);if(r.hit(a,n.vx/o,n.vz/o,2+Math.min(6,(i.m||1)*.5+t*.15),it,n.y-r.y),n.by===it&&pi.crime(r.hp<=0?.9:.5),Mt(i.soft?"thud":"smack",Math.max(.2,1-s/40)),i.boom)return Ns(n);if(i.brk)return lm(n,9,!0);n.vx*=-.2,n.vz*=-.2,n.vy=1.5;return}for(let r of I.cars){if(r===n.lh||r===it.car)continue;let o=n.x-r.x,a=n.z-r.z,c=Math.sin(r.yaw),l=Math.cos(r.yaw);if(Math.abs(o*c+a*l)<r.s.l/2&&Math.abs(o*-l+a*c)<r.s.w/2&&n.y<r.y+r.s.h&&n.y>r.y-.3){if(n.lh=r,r.hurt((i.dmg||10)*.35),Mt(i.soft?"thud":"clang",Math.max(.2,1-s/50)),Ge(n.x,n.y,n.z,i.soft?3:10,{sp:3}),i.boom&&t>6)return Ns(n);if(r.mode==="ai"&&n.by===it&&(pi.crime(.35),i.soft||wl(r)),i.brk)return lm(n,9,!0);n.vx*=-.3,n.vz*=-.3;return}}}}function mm(n,t){ax(n,lm);let e=et.act;if((it.down||it.car)&&(et.act=e=null),e){let r=or[e.k],o=e.u;if(e.u+=n/r.d*(e.rate||1),o<r.hit&&e.u>=r.hit&&e.done?.(),e.w=Math.min(1,e.u*9,Math.max(0,1-e.u)*6),et.tg&&!et.tg.down&&e.u<r.hit){let a=et.tg.x-it.x,c=et.tg.z-it.z,l=Math.hypot(a,c);l>1.05&&l<2.8&&(it.x+=a/l*n*5,it.z+=c/l*n*5)}e.u>=1&&(et.act=e=null)}let i=si(),s=Wt[i];if(s?.gun&&!it.car&&!it.down){let r=et.aim||it.fight-I.t>1.8;et.gw+=((r?1:0)-et.gw)*Math.min(1,n*12),r&&(it.yaw+=Hn(Pn.yaw,it.yaw)*Math.min(1,n*14)),et.gw>.02&&!e&&(e={k:"aim",u:0,w:et.gw,pt:-Pn.pitch}),t.Mouse&&et.gw>.8&&bl()}else if(et.carry&&!e){if(e={k:"carry",u:0,w:1},s.spray&&t.Mouse&&!it.car){it.yaw+=Hn(Pn.yaw,it.yaw)*Math.min(1,n*12);let[r,o]=hm();Ge(it.x+r*.8,it.y+1.25,it.z+o*.8,3,{sp:1.6,vx:r*9,vy:-.4,vz:o*9,c:[.93,.94,.95,.5],size:.25,grow:2.4,g:.4,life:.8}),Mt("spray",.5);for(let a of I.peds){let c=a.x-it.x,l=a.z-it.z,u=Math.hypot(c,l);u<5&&!a.down&&Math.abs(Hn(Math.atan2(c,l),it.yaw))<.4&&(a.x+=c/u*n*3,a.z+=l/u*n*3,a.man.jolt(0,.4,.5),a.from=it,Math.random()<n*1.5&&pi.crime(.2),a.scare(6))}}}else if(!i&&!e){let r=it.fight>I.t&&it.spd<3;et.gw+=((r?1:0)-et.gw)*Math.min(1,n*9),et.gw>.02&&(e={k:"guard",u:0,w:et.gw})}else e||(et.gw=0);return e}function gm(n,t){let r=new TextEncoder().encode(t).slice(0,53),o=[],a=(b,E)=>{for(let S=E-1;S>=0;S--)o.push(b>>S&1)};a(4,4),a(r.length,8);for(let b of r)a(b,8);for(a(0,Math.min(4,440-o.length));o.length%8;)o.push(0);let c=[];for(let b=0;b<o.length;b+=8)c.push(parseInt(o.slice(b,b+8).join(""),2));for(let b=0;c.length<55;b++)c.push(b%2?17:236);let l=[],u=[],f=1;for(let b=0;b<255;b++)l[b]=f,u[f]=b,f<<=1,f>255&&(f^=285);let p=(b,E)=>b&&E?l[(u[b]+u[E])%255]:0,h=[1];for(let b=0;b<15;b++){let E=Array(h.length+1).fill(0);h.forEach((S,T)=>{E[T]^=S,E[T+1]^=p(S,l[b])}),h=E}let m=Array(15).fill(0);for(let b of c){let E=b^m.shift();m.push(0);for(let S=0;S<15;S++)m[S]^=p(h[S+1],E)}let g=[...c,...m],x=Array.from({length:29},()=>Array(29).fill(null)),d=(b,E)=>{for(let S=-1;S<8;S++)for(let T=-1;T<8;T++){let R=b+S,L=E+T;R<0||L<0||R>=29||L>=29||(x[L][R]=+(S>=0&&S<7&&T>=0&&T<7&&(S===0||S===6||T===0||T===6||S>1&&S<5&&T>1&&T<5)))}};d(0,0),d(22,0),d(0,22);for(let b=-2;b<3;b++)for(let E=-2;E<3;E++)x[22+E][22+b]=+(Math.max(Math.abs(b),Math.abs(E))!==1);for(let b=8;b<21;b++)x[6][b]=x[b][6]=+(b%2===0);x[21][8]=1;let v="111011111000100";for(let b=0;b<15;b++){let E=+v[b];b<6?x[8][b]=E:b===6?x[8][7]=E:b===7?x[8][8]=E:b===8?x[7][8]=E:x[14-b][8]=E,b<7?x[28-b][8]=E:x[8][14+b]=E}let _=0,y=!0;for(let b=28;b>0;b-=2){b===6&&b--;for(let E=0;E<29;E++){let S=y?28-E:E;for(let T of[b,b-1])if(x[S][T]===null){let R=_<560?g[_>>3]>>7-_%8&1:0;_++,x[S][T]=R^+((S+T)%2===0)}}y=!y}let w=6;n.width=n.height=37*w;let M=n.getContext("2d");M.fillStyle="#fff",M.fillRect(0,0,n.width,n.height),M.fillStyle="#000",x.forEach((b,E)=>b.forEach((S,T)=>S&&M.fillRect((T+4)*w,(E+4)*w,w,w)))}var St=n=>document.getElementById(n),El=(n,t,e)=>n<t?t:n>e?e:n,_m=new URLSearchParams(location.search),Cl=(()=>{try{return JSON.parse(localStorage.getItem("pz-save")||"{}")}catch{return{}}})(),We=_m.has("q")?+_m.get("q"):Cl.q2??(ln?0:2),dS=["\u6D41\u66A2\uFF08\u624B\u6A5F\u5EFA\u8B70\uFF09","\u7CBE\u7DFB","\u7167\u7247\u7D1A"];ue.tier=We;ue.tex=We===0||ln&&We<2?"_s":"";Object.assign(yn,[{view:800,detail:190,trees:45,treesFar:420,z19:170,z18:520},{view:1900,detail:330,trees:75,treesFar:850,z19:330,z18:1100},{view:3600,detail:460,trees:110,treesFar:1400,z19:480,z18:1700}][We]);I.limit=[{cars:10,bikes:8,peds:11},{cars:20,bikes:16,peds:24},{cars:30,bikes:24,peds:36}][We];I.parkR=[90,140,190][We];var Ze=new Cu({antialias:We===0,powerPreference:"high-performance",stencil:!1});Ze.shadowMap.enabled=!0;Ze.shadowMap.type=We?Ih:kc;Ze.toneMapping=kh;Ze.info.autoReset=!1;St("app").append(Ze.domElement);var bo=We?new lf(Ze,We):null,Jn=1,pS=()=>{let n=Math.min(devicePixelRatio,[1.5,1.6,2][We]),t=Gn()*ii()*n*n,e=[13e5,26e5,42e5][We];return t>e?n*Math.sqrt(e/t):n};function wo(){let n=Gn(),t=ii(),e=pS();bo?(Ze.setPixelRatio(e),Ze.setSize(n,t),bo.size(Math.max(2,Math.round(n*e*Jn)),Math.max(2,Math.round(t*e*Jn)))):(Ze.setPixelRatio(e*Jn),Ze.setSize(n,t)),bn.aspect=n/t,bn.updateProjectionMatrix()}var us=new Ss,bn=new Sn(62,1.6,.18,9e3);I.scene=us;I.cam=bn;wo();$x(wo);var Ef=(n,t)=>{St("load")&&(St("bar").style.width=n*100+"%",t&&(St("lt").textContent=t))},A=I.player={x:0,y:0,z:0,vy:0,vx:0,vz:0,yaw:Math.PI,hp:100,money:Cl.m??1e3,car:null,ground:!0,spd:0,down:0,man:null,fight:0,vxw:0,vzw:0,visited:new Set(Cl.v||[])},Lt={yaw:Math.PI,pitch:.16,mode:0,last:-9,dist:4,shake:0,fov:62},re={},fs={x:0,y:0},ds=!0,Ya=!1,Cf=!0,Lf=()=>{try{localStorage.setItem("pz-save",JSON.stringify({m:A.money|0,q2:We,c:A.man?.o.c,v:[...A.visited],l:e1()}))}catch{}};setInterval(Lf,1e4);var Rf=(n,t)=>{A.money=Math.max(0,A.money+n),Mt(n>0?"coin":"bad"),t&&Ct((n>0?"+":"\u2212")+" NT$ "+Math.abs(n),t)};function Ao(n,t){let e=Ne(n,t,9,3);if(!e)return{x:n,z:t,yaw:0};let i={};return Qe(e.e,El(e.s,.5,e.e.len-.5),0,i),{x:i.x,z:i.z,yaw:Math.atan2(i.dx,i.dz)}}function Ka(n,t,e,i=!0){A.car&&A.car.s.fly&&Xi(!0);let s=i?Ao(n,t):{x:n,z:t,yaw:A.yaw};A.x=s.x,A.z=s.z,A.y=tn(s.x,s.z,1e9,0,!1)+.05,A.vx=A.vz=A.vy=0,A.car&&Object.assign(A.car,{x:s.x,z:s.z,y:A.y,yaw:s.yaw,vx:0,vz:0,vy:0,air:!1}),Lt.yaw=s.yaw,A.yaw=s.yaw,Cf=!0;for(let r of[...I.cars])r!==A.car&&!r.keep&&r.remove();for(let r of[...I.peds])r.remove();e&&Ct("\u62B5\u9054",e),(pt.wp||pt.mission)&&xr()}function bm(){let n=null,t=3.4;for(let i of I.cars){if(i.fall&&i.mode==="ai")continue;let s=Math.hypot(i.x-A.x,i.z-A.z)-i.s.l*.32;s<t&&Math.abs(i.y-A.y)<2.5&&(t=s,n=i)}let e=go(A.x,A.z,3);if(e&&(!n||Math.hypot(e.x-A.x,e.z-A.z)<t+1)&&(n=Da(e)),!!n){if(n.mode==="ai"||n.mode==="chase"){$a(n.mode==="chase"?2:.8);let i={x:Math.cos(n.yaw),z:-Math.sin(n.yaw)},s=Ti(n.x+i.x*(n.s.w/2+.7),n.z+i.z*(n.s.w/2+.7),n.man?n.man.o:n.mode==="chase"?{c:5,h:1}:void 0);s.y=n.y,s.brave=Math.random()<.35?1:0,s.from=A,s.knock(i.x*3,i.z*3,1.2),g1(s)}So(n),Mt("door")}}function So(n){if(n.mode="player",n.fall=!1,n.yr=0,n.bye=0,n.keep=!0,pt.lastCar&&pt.lastCar!==n&&(pt.lastCar.keep=!1),pt.lastCar=n,A.car=n,A.x=n.x,A.z=n.z,A.man.g.visible=!1,n.crew=0,et.act=null,et.carry&&Af(),n.s.two){let t={...A.man.o,hel:"#e9e9e6"};n.rider(t)}Lt.yaw=n.yaw,Lt.last=-9,Ct(n.s.n,ln?"":n.s.fly?"W/S \u524D\u5F8C\u30FBA/D \u8F49\u5411\u30FB\u7A7A\u767D\u9375\u4E0A\u5347\u30FBShift \u4E0B\u964D":"E \u4E0B\u8ECA\u30FB\u7A7A\u767D\u9375\u624B\u715E\u8ECA\u30FBH \u5587\u53ED\u30FBQ \u96FB\u53F0")}function Xi(n){let t=A.car;if(!t)return;let e=0;!n&&Math.hypot(t.vx,t.vz)>9&&!t.s.fly&&(To(12),e=1),t.mode=t.s.fly||Math.hypot(t.vx,t.vz)<2?"idle":"loose",t.lt=0,t.rider(null);let i={x:Math.cos(t.yaw),z:-Math.sin(t.yaw)},s=!1;for(let[r,o]of[[1,0],[-1,0],[0,-1],[0,1]]){let a=r?t.s.w/2+.6:t.s.l/2+.6,c=t.x+i.x*r*a+Math.sin(t.yaw)*o*a,l=t.z+i.z*r*a+Math.cos(t.yaw)*o*a;if(!_i(c,l).some(u=>u.top>t.y+.5&&Vn(u,c,l))){A.x=c,A.z=l,s=!0;break}}s||(A.x=t.x,A.z=t.z),A.y=t.y+.1,A.yaw=t.yaw,A.car=null,A.man.g.visible=!0,Ri(),e?_r(t.vx*.8,2,t.vz*.8):Mt("door")}function _r(n,t,e,i=1){if(A.car||A.dead)return;let s=A.man.g;A.man.rag||(s.position.set(A.x,A.y,A.z),s.rotation.y=A.yaw,A.man.pose("move",A.spd,.016,I.t,null,{force:1})),A.man.knock(n,t,e,0,i),A.down=1,A.dt=0,A.spd=0,A.vx=A.vz=0,et.carry&&Af(),et.act=null}function $a(n){let t=Math.ceil(I.heat);I.heat=Math.min(5,I.heat+n),I.calm=0,Math.ceil(I.heat)>t&&Ct("\u8B66\u65B9\u6B63\u5728\u8FFD\u6355\u4F60","\u2605".repeat(Math.ceil(I.heat))+"\u3000\u7529\u958B\u8B66\u8ECA\u6216\u8EB2\u9060\u4E00\u9EDE",2.6)}function To(n){A.hp-=n,!A.dead&&(St("dmg").style.opacity=Math.min(.85,n/40),setTimeout(()=>{St("dmg").style.opacity=0},140),Lt.shake=Math.min(1,Lt.shake+n/40),A.hp<=0&&U1("\u91AB\u9662","\u4F60\u53D7\u50B7\u660F\u5012\u4E86"))}var D1=n=>{St("fade").style.opacity=1,setTimeout(()=>{n(),setTimeout(()=>{St("fade").style.opacity=0},350)},700)};function U1(n,t){A.dead||(A.dead=!0,Za(),D1(()=>{A.car&&(A.car.setV(0),Xi(!0));let e=U.pois.filter(s=>s[1]===n).sort((s,r)=>Math.hypot(s[2]-A.x,s[3]-A.z)-Math.hypot(r[2]-A.x,r[3]-A.z))[0],i=Math.min(A.money,n==="\u8B66\u5BDF"?500:300);A.money-=i,n==="\u8B66\u5BDF"&&te.luck>I.t&&(A.money+=i/2|0),I.heat=0,I.bust=0;for(let s of I.cars.filter(r=>r.mode==="chase"))s.remove();A.hp=100,A.man.rag&&A.man.rise(),A.down=0,A.dead=!1,Af(),n==="\u8B66\u5BDF"&&(et.inv=["fist"],et.cur=0,et.ammo=0,Ri()),Ka(e?e[2]:0,e?e[3]:0),Ct(t,`\u5728\u300C${e?e[0]:"\u8D77\u9EDE"}\u300D\u9192\u4F86\u3000\u2212NT$ ${i}`,5)}))}var In={cur:null},F1=n=>U.pois.filter(t=>t[4]&&n.includes(t[1])),ks=new ie(new Ks(1.6,1.6,40,24,1,!0),new mn({transparent:!0,depthWrite:!1,side:Ve,uniforms:{c:{value:new Ht("#ffc53d")}},vertexShader:"varying float y; varying float d; void main(){ y=uv.y; vec4 p=modelViewMatrix*vec4(position,1.); d=length(p.xz); gl_Position=projectionMatrix*p; }",fragmentShader:"uniform vec3 c; varying float y; varying float d; void main(){ gl_FragColor=vec4(c,pow(1.-y,3.)*.55*smoothstep(6.,20.,d)); }"}));ks.visible=!1;us.add(ks);function yr(n,t,e,i,s=5){let r=Ao(n,t);In.cur.g={x:r.x,z:r.z,n:e,r:s},pt.mission=In.cur.g,pt.marks=[{x:r.x,z:r.z,c:i,t:"!",n:e}],ks.visible=!0,ks.material.uniforms.c.value.set(i),ks.position.set(r.x,$t(r.x,r.z)+20,r.z),ks.scale.set(s/2.5,1,s/2.5),xr()}function qa(n,t){let e=Ao(A.x+Math.sin(Lt.yaw)*5,A.z+Math.cos(Lt.yaw)*5),i=new pr(n,e.x,e.z,e.yaw,t,A.y);return i.dirt=0,i.keep=!0,pt.lastCar&&pt.lastCar!==A.car&&(pt.lastCar.keep=!1),pt.lastCar=i,i}function Al(n){if(Za(!0),n==="food"){A.car||So(qa("scooter","#d9417e"));let t=F1(["\u9910\u5EF3","\u5496\u5561\u98F2\u6599","\u4FBF\u5229\u5546\u5E97"]).sort((e,i)=>Math.hypot(e[2]-A.x,e[3]-A.z)-Math.hypot(i[2]-A.x,i[3]-A.z))[Math.random()*6|0];In.cur={k:n,st:0,n:0,s:t},yr(t[2],t[3],t[0],"#ffb020"),Ct("\u5916\u9001\u4EFB\u52D9",`\u5148\u5230\u300C${t[0]}\u300D\u53D6\u9910`,4.5)}else if(n==="taxi"){A.car?.t!=="taxi"&&(A.car&&Xi(!0),So(qa("taxi"))),In.cur={k:n,st:0,n:0};let t=Math.random()*6.28;yr(A.x+Math.cos(t)*260,A.z+Math.sin(t)*260,"\u4E58\u5BA2","#ffd400"),Ct("\u8A08\u7A0B\u8ECA\u4EFB\u52D9","\u53BB\u63A5\u4E58\u5BA2",4)}else{(!A.car||A.car.s.fly)&&(A.car&&Xi(!0),So(qa("sport","#d4231f")));let t=[],e=U.race||[[-591,440],[277,744],[392,1500],[1100,900],[980,-99],[330,-183],[-300,-600],[-769,-62],[0,0]];In.cur={k:n,st:0,n:0,L:e,t:0},yr(...e[0],"\u6AA2\u67E5\u9EDE 1","#35d0ff",9),In.cur.t=0,Ct("\u5DE5\u696D\u5340\u8A08\u6642\u8CFD",`\u901A\u904E ${e.length} \u500B\u6AA2\u67E5\u9EDE\uFF0C\u8D8A\u5FEB\u734E\u91D1\u8D8A\u9AD8`,4.5)}}function Za(n){In.cur&&(In.cur.k==="story"&&m1(),In.cur=null,pt.mission=null,pt.marks=[],pt.route=null,ks.visible=!1,St("mis").style.display="none",pt.wp&&xr(),n||Ct("\u4EFB\u52D9\u7D50\u675F",""))}function mS(n){let t=In.cur;if(!t)return;if(t.k==="story")return d1(n);let e=t.g,i=Math.hypot(A.x-e.x,A.z-e.z),s=A.car?Math.hypot(A.car.vx,A.car.vz):A.spd;if(t.lim&&(t.lim-=n,t.lim<=0)){Ct("\u8D85\u6642\u4E86\uFF01","\u5BA2\u4EBA\u53D6\u6D88\u8A02\u55AE"),Mt("bad"),Za(!0);return}if(t.k==="race"&&(t.t+=n),i<e.r&&(t.k==="race"||s<6))if(t.k==="race"){if(t.n++,Mt("pop"),t.n>=t.L.length){let r=t.t,o=Math.max(300,Math.round((420-r)*10));Za(!0),Rf(o,`\u5B8C\u8CFD ${r.toFixed(1)} \u79D2`),Mt("ok");return}yr(...t.L[t.n],`\u6AA2\u67E5\u9EDE ${t.n+1}`,"#35d0ff",9)}else if(t.st===0){let r,o,a;for(let c=0;c<40;c++){let l=Math.random()*6.28,u=450+Math.random()*1100,f=Ao(A.x+Math.cos(l)*u,A.z+Math.sin(l)*u),p=Ne(f.x,f.z,9,1);if(Math.hypot(f.x,f.z)<U.R-200&&p&&U.names[p.e.name]&&p.e.k>3){r=f.x,o=f.z,a=U.names[p.e.name];break}}if(r==null)return;t.st=1,yr(r,o,a,"#3ddc84"),t.len=pt.route?pt.route.len:1e3,t.lim=t.k==="food"?t.len/7.2+28:t.len/7+40,Mt("coin"),Ct(t.k==="food"?"\u5DF2\u53D6\u9910":"\u4E58\u5BA2\u5DF2\u4E0A\u8ECA",`\u9001\u5230\u300C${a}\u300D\u3000${(t.len/1e3).toFixed(1)} km`,4)}else{let r=Math.round(60+t.len*.16+t.lim*2.2);if(t.n++,Rf(r,t.k==="food"?"\u9001\u9054\uFF01\u5BA2\u4EBA\u7D66\u4F60\u4E94\u9846\u661F":"\u8B1D\u8B1D\u53F8\u6A5F\u5927\u54E5"),Mt("ok"),t.st=0,t.lim=0,t.k==="food"){let o=F1(["\u9910\u5EF3","\u5496\u5561\u98F2\u6599","\u4FBF\u5229\u5546\u5E97"]).sort((a,c)=>Math.hypot(a[2]-A.x,a[3]-A.z)-Math.hypot(c[2]-A.x,c[3]-A.z))[Math.random()*6|0];t.s=o,yr(o[2],o[3],o[0],"#ffb020")}else{let o=Math.random()*6.28;yr(A.x+Math.cos(o)*300,A.z+Math.sin(o)*300,"\u4E0B\u4E00\u4F4D\u4E58\u5BA2","#ffd400")}}if(In.cur){St("mis").style.display="block",St("mis").innerHTML="";let r=document.createElement("b"),o=document.createElement("span");r.textContent={food:["\u53D6\u9910\uFF1A","\u9001\u9910\u5230\uFF1A"][t.st],taxi:["\u63A5\u5BA2\uFF1A","\u8F09\u5BA2\u5230\uFF1A"][t.st],race:"\u8A08\u6642\u8CFD\u3000"}[t.k]+In.cur.g.n,o.textContent=`${Math.round(Math.hypot(A.x-In.cur.g.x,A.z-In.cur.g.z))} m`+(t.lim?`\u3000\u23F1 ${Math.ceil(t.lim)} \u79D2`:t.k==="race"?`\u3000\u23F1 ${t.t.toFixed(1)} \u79D2\u3000${t.n}/${t.L.length}`:""),St("mis").append(r,o)}}var gS=()=>{let n=si(),t=St("wpn");t.innerHTML="<b></b><i></i>",t.firstChild.textContent=n?Wt[n].n:"\u5F92\u624B",t.lastChild.textContent=n&&Wt[n].gun?`${et.ammo} \u767C`:et.carry?Wt[n].spray?ln?"\u6309\u4F4F\u653B\u64CA\uFF1D\u5674\u7051":"\u6309\u4F4F\u5DE6\u9375\u5674\u7051\u30FBT \u4E1F\u51FA":ln?"\u653B\u64CA\uFF1D\u4E1F\u51FA":"F \u653E\u4E0B\u30FB\u5DE6\u9375\u4E1F\u51FA":et.inv.length>1?`${et.cur+1}/${et.inv.length}`:""},xm=[["\u4E3B\u7DDA\u4EFB\u52D9",()=>tm.story()],["\u53EB\u8ECA",()=>Object.keys(Si).map(n=>[Si[n].n,()=>{A.car&&Xi(!0);let t=qa(n,co[Math.random()*co.length|0]);n==="police"&&(t.keep=!0),So(t),Ce()}])],["\u4EFB\u52D9",()=>[["\u{1F6F5} \u5916\u9001\u54E1",()=>{Ce(),Al("food")}],["\u{1F695} \u8A08\u7A0B\u8ECA\u53F8\u6A5F",()=>{Ce(),Al("taxi")}],["\u{1F3C1} \u5DE5\u696D\u5340\u8A08\u6642\u8CFD",()=>{Ce(),Al("race")}],["\u7D50\u675F\u76EE\u524D\u4EFB\u52D9",()=>{Ce(),Za()}]]],["\u6642\u9593",()=>[["\u6E05\u6668 6:00",6],["\u4E0A\u5348 9:00",9],["\u6B63\u5348 12:00",12],["\u9EC3\u660F 17:30",17.5],["\u591C\u665A 20:00",20],["\u6DF1\u591C 0:30",.5]].map(([n,t])=>[n,()=>{Zt.hour=t,Ce()}]).concat([[Zt.speed?"\u23F8 \u6642\u9593\u66AB\u505C":"\u25B6 \u6642\u9593\u6D41\u52D5",()=>{Zt.speed=Zt.speed?0:1/60,Ce()}],["\u{1F552} \u540C\u6B65\u73FE\u5728\u6642\u9593",()=>{let n=new Date;Zt.hour=n.getHours()+n.getMinutes()/60,Ce()}]])],["\u5929\u6C23",()=>[["\u2600\uFE0F \u6674\u5929",()=>{Zt.rainT=0,Zt.cloud=0,Ce()}],["\u26C5 \u591A\u96F2",()=>{Zt.rainT=0,Zt.cloud=1,Ce()}],["\u{1F327}\uFE0F \u4E0B\u96E8",()=>{Zt.rainT=1,Ce()}]]],["\u50B3\u9001",()=>[["\u{1F3E0} "+(U.home||"\u8D77\u9EDE"),0,0],...["\u8ECA\u7AD9","\u8B66\u5BDF","\u91AB\u9662","\u666F\u9EDE","\u516C\u5712","\u5B78\u6821","\u5EDF\u5B87"].flatMap(n=>U.pois.filter(t=>t[1]===n).sort((t,e)=>Math.hypot(t[2],t[3])-Math.hypot(e[2],e[3])).slice(0,n==="\u8ECA\u7AD9"?1:3).map(t=>[t[0],t[2],t[3]])),...U.spots||[["\u{1F6E3}\uFE0F \u53F066\uFF0F\u5E73\u93AE\u7CFB\u7D71\u4EA4\u6D41\u9053",2756,-1557],["\u{1F6E3}\uFE0F \u570B\u90531\u865F\u9AD8\u67B6\u6BB5",-3718,-1486]]].map(([n,t,e])=>[n,()=>{Ce(),Ka(t,e,n)}])],["\u756B\u8CEA",()=>dS.map((n,t)=>[(t===We?"\u2713 ":"")+n,()=>{if(t===We)return Ce();We=t,Lf();try{sessionStorage.setItem("pz-pos",JSON.stringify([A.x,A.z,Lt.yaw,Zt.hour,Zt.rainT]))}catch{}location.replace(location.pathname+(_m.has("touch")?"?touch":""))}]).concat([...U.open?[]:[[(yn.photo?"\u2713 ":"")+"\u9AD8\u89E3\u6790\u7A7A\u7167\u5716\u5730\u9762",()=>{yn.photo=!yn.photo,Ce()}]],[Bi.muted?"\u{1F507} \u958B\u555F\u8072\u97F3":"\u{1F50A} \u975C\u97F3",()=>{tx(),Ce()}]])],["\u88DD\u5099",()=>[["\u88DC\u6EFF\u5B50\u5F48",()=>{et.ammo=Math.max(et.ammo,60),Wa("pistol"),Ce()}],...Object.keys(Wt).filter(n=>Wt[n].k!=="s").map(n=>[Wt[n].n,()=>{A.car&&Xi(!0),Ce(),Wa(n)}])]],["\u63DB\u89D2\u8272",()=>Ds.map((n,t)=>[{Male_Adult_09:"\u4E3B\u89D2",Police_Male_03:"\u8B66\u5BDF",Construction_Male_08:"\u5DE5\u4EBA",Business_Male_06:"\u4E0A\u73ED\u65CF"}[n.nm]||(n.fem?"\u5973\u751F ":"\u7537\u751F ")+(t+1),()=>{A.car&&Xi(!0),N1(t),Ce()}])],["\u6211\u7684\u7D00\u9304",()=>tm.record()],["\u62CD\u7167",null],["Google \u8857\u666F",null],["\u5927\u5730\u5716",null],...location.protocol==="http:"?[["\u7528\u624B\u6A5F\u73A9",()=>vS()]]:[],["\u7D20\u6750\u6388\u6B0A",()=>yS().map(n=>[n,null])],["\u64CD\u4F5C\u8AAA\u660E",()=>xS.map(n=>[n,null])]],xS=ln?["\u5DE6\u4E0B\u6416\u687F\uFF1A\u79FB\u52D5\uFF0F\u8F49\u5411\uFF08\u63A8\u5230\u5E95\u6703\u8DD1\uFF09","\u53F3\u534A\u908A\u6ED1\u52D5\uFF1A\u8F49\u8996\u89D2","\u653B\u64CA\uFF1A\u63EE\u62F3\u3001\u63EE\u6B66\u5668\u3001\u958B\u69CD","\u64BF\uFF0F\u653E\uFF1A\u64BF\u8D77\u5730\u4E0A\u7684\u6771\u897F","\u4E1F\uFF1A\u628A\u624B\u4E0A\u7684\u6771\u897F\u4E1F\u51FA\u53BB","\u63DB\uFF1A\u5207\u63DB\u8EAB\u4E0A\u7684\u6B66\u5668","\u4E92\u52D5\uFF1A\u4E0A\u4E0B\u8ECA\u3001\u8AAA\u8A71\u3001\u8CB7\u6771\u897F\u3001\u642D\u8ECA\u3001\u62DC\u62DC","\u624B\u6A5F\uFF1A\u53EB\u8ECA\u3001\u88DD\u5099\u3001\u4EFB\u52D9\u3001\u5929\u6C23\u3001\u756B\u8CEA"]:["WASD\uFF0F\u65B9\u5411\u9375\uFF1A\u79FB\u52D5\u3001\u958B\u8ECA","\u6ED1\u9F20\uFF1A\u8F49\u8996\u89D2\uFF08\u9EDE\u756B\u9762\u9396\u5B9A\u6E38\u6A19\uFF09","\u5DE6\u9375\uFF1A\u653B\u64CA\uFF08\u9023\u6309\u6709\u9023\u62DB\uFF09\u3000\u53F3\u9375\uFF1A\u7784\u6E96\uFF0F\u4E1F\u51FA\u624B\u4E0A\u7269\u54C1","F\uFF1A\u64BF\u8D77\uFF0F\u653E\u4E0B\u6771\u897F\u3000T\uFF1A\u4E1F\u51FA","X \u6216\u6578\u5B57\u9375\uFF1A\u5207\u63DB\u6B66\u5668","E\uFF1A\u4E0A\u4E0B\u8ECA\u3001\u8DDF\u4EBA\u8AAA\u8A71\u3001\u9032\u5E97\u3001\u642D\u8ECA\u3001\u62DC\u62DC","Shift\uFF1A\u5954\u8DD1\u3000\u7A7A\u767D\u9375\uFF1A\u8DF3\uFF0F\u624B\u715E\u8ECA","V\uFF1A\u5207\u63DB\u8996\u89D2\u3000Q\uFF1A\u96FB\u53F0\u3000H\uFF1A\u5587\u53ED\u3000R\uFF1A\u8ECA\u8F1B\u7FFB\u6B63","M\uFF1A\u5927\u5730\u5716\uFF08\u5C0E\u822A\u3001\u50B3\u9001\u3001\u641C\u5C0B\uFF09","G\uFF1A\u958B\u555F\u6B64\u8655\u771F\u5BE6 Google \u8857\u666F","Tab \u6216 P\uFF1A\u624B\u6A5F\u9078\u55AE"],yS=()=>[U.open?"\u5EFA\u7269\uFF1A\xA9 OpenStreetMap contributors\uFF0C\u5176\u9918\u6CBF\u9053\u8DEF\u7531\u7A0B\u5F0F\u751F\u6210":"\u7A7A\u7167\u5716\u3001\u5EFA\u7269\uFF1A\u5167\u653F\u90E8\u570B\u571F\u6E2C\u7E6A\u4E2D\u5FC3","\u5730\u5F62\uFF1ATerrain Tiles\uFF08Mapzen\uFF0FAWS Open Data\uFF09","\u9053\u8DEF\u3001\u5730\u6A19\uFF1A\xA9 OpenStreetMap contributors\uFF08ODbL\uFF09","\u4EBA\u7269\u8207\u52D5\u4F5C\uFF1AMicrosoft Rocketbox\uFF08MIT\uFF09","\u6750\u8CEA\u3001\u9053\u5177\u3001\u6A39\u6728\u3001\u5929\u7A7A\uFF1APoly Haven\uFF08CC0\uFF09","\u8ECA\u8F1B\u8207\u8CA9\u8CE3\u6A5F\uFF08Sketchfab\uFF0CCC BY 4.0\uFF0C\u7D93\u4FEE\u6539\uFF09\uFF1AGeneric sedan 2010 - Low poly model \u2014 Daniel Zhabotinsky\u3001Mazda 3 Sedan  (.fbx) \u2014 Bandit.545\u3001Modern Hatchback - Low Poly model \u2014 Daniel Zhabotinsky\u3001*FREE* Lowpoly Generic SUV \u2014 mk2design\u30012020 Toyota Supra GR \u2014 Christopher_Gaming\u3001Chevrolet Jumbo Truck \u2014 Medhatelo\u3001Generic Town Bus \u2014 own.guest\u3001Bell 429 Helicopter \u2014 agreene\u3001Motorcycle \u2014 Silas6\u3001Pink Vespa \u2014 alban\u3001Japanese Vending Machine \u2014 filadog","\u5B8C\u6574\u540D\u55AE\u8207\u9023\u7D50\u898B README.md","\u5F15\u64CE\uFF1Athree.js\uFF08MIT\uFF09"],vS=()=>vr.length?[...vr.map(n=>[n,null]),["\u986F\u793A QR Code",()=>{Ce(),_S()}],["\u624B\u6A5F\u8981\u9023\u540C\u4E00\u500B Wi-Fi",null]]:[["\u8ACB\u7528\u300C\u555F\u52D5\u904A\u6232.command\u300D\u958B\u555F\uFF0C\u9019\u88E1\u5C31\u6703\u51FA\u73FE\u624B\u6A5F\u7DB2\u5740",null]],vr=[];fetch("lan.json").then(n=>n.ok?n.json():[]).then(n=>{vr=Array.isArray(n)?n:[],vr[0]&&!ln&&St("qrs")&&(gm(St("qrc"),vr[0]),St("qru").textContent=vr[0],St("qrs").style.display="flex")}).catch(()=>{});var _S=()=>{document.exitPointerLock?.(),gm(St("qrc2"),vr[0]),St("qru2").textContent=vr[0],St("qrb").style.display="flex"};St("qrb").onclick=()=>{St("qrb").style.display="none"};var N1=n=>{let t=A.man;A.man=new ao({c:Math.min(n,Ds.length-1),h:1}),us.add(A.man.g),t?.free(),Ri(),Lf()},MS=-1;function Ce(){Ya=!1,Ja=null,St("phone").classList.remove("on")}function Il(n=-1){Ya=!0,Ja=null,MS=n,document.exitPointerLock?.(),St("phone").classList.add("on");let t=St("pl");t.innerHTML="",St("pt").textContent=n<0?"\u5E73\u93AE\u624B\u6A5F":xm[n][0],St("pb").style.visibility=n<0?"hidden":"visible";let e=(i,s)=>{let r=document.createElement(s?"button":"p");r.textContent=i,s&&(r.onclick=s),t.append(r)};n<0?xm.forEach(([i,s],r)=>e(i,()=>{i==="Google \u8857\u666F"?(Ce(),O1()):i==="\u62CD\u7167"?(Ce(),V1()):i==="\u5927\u5730\u5716"?(Ce(),_o(Ka)):Il(r)})):xm[n][1]().forEach(([i,s])=>e(i,s)),t.scrollTop=0}St("pb").onclick=()=>Il();St("px").onclick=Ce;var O1=()=>{document.exitPointerLock?.(),Mf(A.x,A.z,Lt.yaw)},Os=null,Ja=null;function k1(){if(Os=null,A.car||A.down||A.dead||h1())return;let n=9,t=(s,r,o,a)=>{s<n&&(n=s,Os={t:r,s:o,f:a})},e=go(A.x,A.z,3),i=I.cars.find(s=>s.mode!=="chase"&&Math.hypot(s.x-A.x,s.z-A.z)-s.s.l*.32<3.4&&Math.abs(s.y-A.y)<2.5);if(e||i){let s=i?i.s:Si[e.t],r=i?Math.hypot(i.x-A.x,i.z-A.z)-i.s.l*.32:Math.hypot(e.x-A.x,e.z-A.z);t(Math.max(.4,r),(s.two?"\u9A0E":"\u958B")+s.n,"\u4E0A\u8ECA",bm)}u1(t)}function B1(){if(!(A.down||A.dead)){if(A.car)return Xi();k1(),Os?.f()}}function Rl(n,t){Il(-1),St("pt").textContent=n,St("pb").style.visibility="hidden";let e=St("pl");e.innerHTML="";let i=t.map(([,s])=>()=>{Ce(),ln||Pi.requestPointerLock?.()?.catch?.(()=>{}),s?.()});t.forEach(([s],r)=>{let o=document.createElement("button");o.textContent=(ln||r>8?"":`${r+1}\u3000`)+s,o.onclick=i[r],e.append(o)}),e.scrollTop=0,Ja=i,Rl.at=[A.x,A.z]}function V1(){If(Pl+16),Ze.domElement.toBlob(async n=>{if(!n)return;Mt("click");let t=`pingzhen-${Date.now()}.jpg`,e=new File([n],t,{type:"image/jpeg"});try{if(ln&&navigator.canShare?.({files:[e]}))return await navigator.share({files:[e]})}catch{return}let i=document.createElement("a");i.href=URL.createObjectURL(n),i.download=t,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),9e3),Ct("\u5DF2\u62CD\u7167","\u7167\u7247\u5B58\u5230\u4E0B\u8F09\u8CC7\u6599\u593E",2.5)},"image/jpeg",.92)}var bS={P:A,C:Lt,sheet:Rl,cash:Rf,crime:$a,enter:bm,leave:Xi,mount:So,spawnNear:qa,teleport:Ka,start:Al,fade:D1,give:Wa,setWp:bf,angry:wl,persist:Lf,get qual(){return We},held:si,close:()=>Ce(),fail:Za,free:Ao,goal:yr,g:()=>In.cur?.g,begin:n=>{In.cur={k:n}},beam:n=>{ks.visible=n},mark:(n,t,e,i)=>{pt.mission={x:n,z:t,n:e,r:4},pt.marks=[{x:n,z:t,c:i,t:"!",n:e}],ks.visible=!1,(!pt.route||I.t-pt.rt>5)&&xr()},mis:(n,t)=>{let e=St("mis");e.style.display="block",P1!==n+t&&(P1=n+t,e.innerHTML="<b></b><span></span>",e.firstChild.textContent=n,e.lastChild.textContent=t)},dance:n=>{A.dance=I.t+n}},P1="",H1=n=>{if(n==="KeyE"||n==="Enter")B1();else if(n==="KeyF")dm();else if(n==="KeyT")Ml();else if(n==="KeyX")um();else if(/^Digit[1-9]$/.test(n))C1(+n[5]-1);else if(n==="KeyV")Lt.mode=(Lt.mode+1)%3,Ct(["\u7B2C\u4E09\u4EBA\u7A31","\u9060\u666F","\u7B2C\u4E00\u4EBA\u7A31"][Lt.mode],"",1.2);else if(n==="KeyM"){if(_o(Ka))for(let t in re)re[t]=0}else if(n==="KeyG")O1();else if(n==="Tab"||n==="KeyP")Ya?Ce():Il();else if(n==="KeyQ")Bi.station=(Bi.station+1)%up.length,Ct("\u{1F4FB} "+up[Bi.station],"",1.6);else if(n==="KeyH")if(A.car){Mt(A.car.s.two?"beep":"horn");for(let t of I.peds)Math.hypot(t.x-A.x,t.z-A.z)<14&&!t.down&&(t.st="flee",t.ft=I.t+2.5);for(let t of I.cars)t.mode==="ai"&&Math.hypot(t.x-A.x,t.z-A.z)<18&&(t.ign=I.t+2);y1()}else{Mt("pop");for(let t of I.peds)Math.hypot(t.x-A.x,t.z-A.z)<9&&(t.wv=t.idle=I.t+2);A.wv=I.t+1.6}else if(n==="KeyR"&&A.car){A.car.y+=.8,A.car.roll=A.car.pitch=0,A.car.hp=Math.max(A.car.hp,40);let t=Ao(A.x,A.z);A.car.x=t.x,A.car.z=t.z,A.car.setV(0)}else n==="Escape"&&(Ha()?_o():Ya&&Ce())};addEventListener("keydown",n=>{if(n.target.tagName!=="INPUT"){if(Ja&&Ya&&/^Digit[1-9]$/.test(n.code)){let t=Ja[+n.code[5]-1];t&&(n.preventDefault(),t());return}["Tab","Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.preventDefault(),!(ds||n.repeat||n.metaKey||n.ctrlKey)&&(Ha()&&!["KeyM","Escape"].includes(n.code)||(re[n.code]=1,H1(n.code)))}});addEventListener("keyup",n=>{re[n.code]=0});addEventListener("blur",()=>{for(let n in re)re[n]=0});var Pi=Ze.domElement,Xa=null;Pi.addEventListener("mousedown",n=>{ds||ln||(document.pointerLockElement!==Pi?(Pi.requestPointerLock?.()?.catch?.(()=>{}),Xa=[n.clientX,n.clientY],Ya&&Ce()):n.button===0?(re.Mouse=1,bl()):n.button===2&&(Wt[si()]?.gun?et.aim=!0:Ml()))});Pi.addEventListener("contextmenu",n=>n.preventDefault());addEventListener("mouseup",n=>{Xa=null,n.button===0&&(re.Mouse=0),n.button===2&&(et.aim=!1)});var Pf=(n,t)=>{let e=et.gw>.5&&Wt[si()]?.gun?.55:1;Lt.yaw-=n*e,Lt.pitch=El(Lt.pitch+t*e,-.75,1.35),Lt.last=I.t};addEventListener("mousemove",n=>{document.pointerLockElement===Pi?Pf(n.movementX*.0023,n.movementY*.002):Xa&&(Pf((n.clientX-Xa[0])*.005,(n.clientY-Xa[1])*.004),Xa=[n.clientX,n.clientY])});Pi.addEventListener("wheel",n=>{Lt.zoom=El((Lt.zoom||1)*Math.exp(n.deltaY*.001),.5,3)},{passive:!0});if(ln){document.body.classList.add("touch");let n=null,t=null,e,i,s=St("joy"),r=St("nub"),o=c=>{let l=(hn(c)-e[0])/52,u=(_n(c)-e[1])/52,f=Math.hypot(l,u);f>1&&(l/=f,u/=f,f>1.5&&(e[0]=hn(c)-l*78,e[1]=_n(c)-u*78,s.style.left=e[0]-65+"px",s.style.top=e[1]-65+"px")),fs.x=Math.abs(l)<.08?0:l,fs.y=Math.abs(u)<.08?0:u,r.style.transform=`translate(${l*42}px,${u*42}px)`};Pi.addEventListener("touchstart",c=>{c.preventDefault();for(let l of c.changedTouches)hn(l)<Gn()*.42&&n===null?(n=l.identifier,e=[hn(l),_n(l)],s.classList.add("on"),s.style.left=e[0]-65+"px",s.style.top=e[1]-65+"px"):t===null&&(t=l.identifier,i=[hn(l),_n(l)])},{passive:!1}),Pi.addEventListener("touchmove",c=>{c.preventDefault();for(let l of c.changedTouches)l.identifier===n?o(l):l.identifier===t&&(Pf((hn(l)-i[0])*.0062,(_n(l)-i[1])*.0048),i=[hn(l),_n(l)])},{passive:!1});let a=c=>{for(let l of c.changedTouches)l.identifier===n&&(n=null,fs.x=fs.y=0,s.classList.remove("on"),s.style.left=s.style.top="",r.style.transform=""),l.identifier===t&&(t=null)};Pi.addEventListener("touchend",a),Pi.addEventListener("touchcancel",a),document.addEventListener("gesturestart",c=>c.preventDefault()),document.addEventListener("dblclick",c=>c.preventDefault())}for(let n of document.querySelectorAll("[data-k]")){let t=n.dataset.k,e,i,s=o=>{if(o.preventDefault(),!ds){try{n.setPointerCapture(o.pointerId)}catch{}if(n.classList.add("dn"),e=hn(o),i=_n(o),t==="Run"){re.Run=!re.Run,n.classList.toggle("sel",!!re.Run);return}re[t]=1,H1(t),t==="Mouse"&&bl()}},r=()=>{n.classList.remove("dn"),t!=="Run"&&(re[t]=0)};n.addEventListener("pointerdown",s),n.addEventListener("pointerup",r),n.addEventListener("pointercancel",r),t==="Mouse"&&n.addEventListener("pointermove",o=>{re.Mouse&&(Pf((hn(o)-e)*.0062,(_n(o)-i)*.0048),e=hn(o),i=_n(o))}),n.addEventListener("contextmenu",o=>o.preventDefault())}var wS=!!(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen);St("fs").onclick=()=>wS?Hp():Ct("\u5168\u87A2\u5E55\u73A9\u6CD5","\u9EDE\u700F\u89BD\u5668\u7684\u300C\u5206\u4EAB\u300D\u2192\u300C\u52A0\u5165\u4E3B\u756B\u9762\u300D\uFF0C\u518D\u5F9E\u4E3B\u756B\u9762\u5716\u793A\u958B\u555F",7);for(let n of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(n,()=>{St("fs").style.display=Gp()?"none":""});Gp()&&(St("fs").style.display="none");function SS(n){let t=(re.KeyD||re.ArrowRight?1:0)-(re.KeyA||re.ArrowLeft?1:0)+fs.x,e=(re.KeyW||re.ArrowUp?1:0)-(re.KeyS||re.ArrowDown?1:0)-fs.y,i=Math.min(1,Math.hypot(t,e)),s=ua(A.x,A.z),r=s&&A.y<s.y-.5+(A.sw?.4:0);A.sw=!!r;let o="move";if(A.down){let l=A.man;if(!l.rag)A.down=0;else{l.pose("rag",0,n,I.t);let u=l.g.position;A.x=u.x,A.z=u.z,A.y=tn(u.x,u.z,u.y+.3,.6),A.dt+=n,(l.rag.slow>.35&&A.dt>.9||A.dt>6)&&(A.yaw=l.rise(),A.down=0,A.up=I.t+.75,A.spd=0,A.vy=0,A.ground=!0)}if(A.down)return}else{let l=re.ShiftLeft||re.ShiftRight||ln&&(i>.94||re.Run),u=te.coffee>I.t?1.3:1,f=et.carry?Math.max(.42,1-(Wt[et.carry].m||1)*.035):1,p=A.up>I.t,h=et.act,m=(p||I.t<(A.sg||0)?0:r?1.7:l?6.6*u:1.9)*(ln&&!l?Math.max(.45,i)*1.5:1)*f*(h?.3:et.gw>.5&&Wt[si()]?.gun?.5:1),g=et.gw>.5&&Wt[si()]?.gun;if(I.t<(A.sg||0)&&(A.x+=A.kx*n,A.z+=A.kz*n),i>.1){let w=Lt.yaw-Math.atan2(t,e);g?A.mvA=w:h||(A.yaw+=Hn(w,A.yaw)*Math.min(1,n*11)),A.spd+=(m*i-A.spd)*Math.min(1,n*7)}else A.spd+=-A.spd*Math.min(1,n*10);let x=A.x,d=A.z,v=g?A.mvA??A.yaw:A.yaw;A.vxw=Math.sin(v)*A.spd,A.vzw=Math.cos(v)*A.spd,A.x+=A.vxw*n,A.z+=A.vzw*n,ki(A,.32,A.y+(A.ground?.1:.3));for(let w of I.cars){let M=A.x-w.x,b=A.z-w.z;if(Math.abs(M)>7||Math.abs(b)>7||A.y>w.y+w.s.h-.25||A.y<w.y-2)continue;let E=Math.sin(w.yaw),S=Math.cos(w.yaw),T=M*E+b*S,R=M*-S+b*E,L=w.s.l/2+.3,N=w.s.w/2+.3;if(Math.abs(T)<L&&Math.abs(R)<N){let B=Math.hypot(w.vx,w.vz);if(B>5){To(B*2.2),_r(w.vx*.8,2+B*.15,w.vz*.8,.7),Mt("punch");return}else if(N-Math.abs(R)<L-Math.abs(T)){let k=Math.sign(R)*(N-Math.abs(R));A.x+=-S*k,A.z+=E*k}else{let k=Math.sign(T)*(L-Math.abs(T));A.x+=E*k,A.z+=S*k}}}Math.hypot(A.x,A.z)>U.R+60&&(A.x=x,A.z=d,G1());let y=tn(A.x,A.z,A.y,.55);for(let w of I.cars){if(A.y<w.y+w.s.h-.3||w.s.two)continue;let M=A.x-w.x,b=A.z-w.z,E=M*Math.sin(w.yaw)+b*Math.cos(w.yaw),S=M*-Math.cos(w.yaw)+b*Math.sin(w.yaw);Math.abs(E)<w.s.l*.4&&Math.abs(S)<w.s.w/2&&(y=Math.max(y,w.y+w.s.h))}if(r)A.y+=(s.y-.95-A.y)*Math.min(1,n*4),A.vy=0,o="swim",re.Space&&(A.vy=5,A.y+=.5);else if(A.ground&&re.Space&&(A.vy=5.6,A.ground=!1,Mt("step",2)),!A.ground||A.y>y+.4)if(A.ground=!1,A.vy-=14.5*n,A.y+=A.vy*n,A.y<=y){if(A.y=y,A.ground=!0,A.vy<-11){To((-A.vy-10)*9),Mt("punch"),_r(A.vxw*.6,0,A.vzw*.6);return}A.vy=0}else(A.vy<-1.5||A.vy>0)&&(o="air");else A.vy=0,A.y+=(y-A.y)*Math.min(1,n*18);A.ground&&A.spd>.6&&!r&&(A.stp=(A.stp||0)+A.spd*n,A.stp>(A.spd>4?1.25:.78)&&(A.stp=0,Mt("step",A.spd/4)))}let a=mm(n,re);A.man.g.position.set(A.x,A.y,A.z),A.man.g.rotation.y=A.yaw;let c=A.up-I.t;A.man.pose(c>.25?"crouch":A.wv>I.t&&A.spd<.5?"wave_01":A.dance>I.t&&A.spd<.5&&o==="move"?"dancing_cool":o,A.spd,n,I.t,c>0?null:a,{force:1})}var I1=0,G1=()=>{I.t-I1>4&&(I1=I.t,Ct("\u5DF2\u5230\u9054 5 \u516C\u91CC\u908A\u754C","\u518D\u904E\u53BB\u5C31\u662F\u672A\u88FD\u4F5C\u7684\u5340\u57DF"))};function TS(n){let t=A.car,e=t,i=El((re.KeyD||re.ArrowRight?1:0)-(re.KeyA||re.ArrowLeft?1:0)+fs.x*.9,-1,1),s=El((re.KeyW||re.ArrowUp||re.Gas?1:0)-(re.KeyS||re.ArrowDown||re.Brk?1:0)-(e.s.fly&&Math.abs(fs.y)>.25?Math.sign(fs.y)*Math.min(1,Math.abs(fs.y)*1.3):0),-1,1);Lt.thr=Math.abs(s),t.s.fly&&(t.lift=(re.Space?1:0)-(re.ShiftLeft||re.ShiftRight?1:0)),t.drive(n,s,i,!!re.Space),A.x=t.x,A.y=t.y,A.z=t.z,A.yaw=t.yaw,t.skid&&!t.s.fly&&Math.random()<n*40&&Ge(t.x-Math.sin(t.yaw)*t.s.wb/2,t.y+.15,t.z-Math.cos(t.yaw)*t.s.wb/2,1,{sp:.6,g:-.3,life:.9,size:.5,grow:1.6,c:[.75,.75,.75,.3]}),mm(n,re)}var Wi=new F,Mn=new F;function AS(n){let t=A.car,e=t?Math.hypot(t.vx,t.vz):0,i=Lt.mode===2;if(t&&e>3&&I.t-Lt.last>1.4&&!t.s.fly){let p=t.v<-2?t.yaw+Math.PI*0:t.yaw;Lt.yaw+=Hn(p,Lt.yaw)*Math.min(1,n*3.2),Lt.pitch+=((t.s.two?.2:.17)-Lt.pitch)*Math.min(1,n*1.6)}else t?.s.fly&&I.t-Lt.last>1.4&&(Lt.yaw+=Hn(t.yaw,Lt.yaw)*Math.min(1,n*2));let s=!t&&Wt[si()]?.gun?et.gw:0,r=t?t.s.h*.85+.35:A.down?.7:1.52,o=(t?t.s.l*1.05+2.4+e*.035:3.3-s*1.5)*(Lt.mode===1?2.3:1)*(Lt.zoom||1),a=Math.cos(Lt.pitch),c=Math.sin(Lt.yaw)*a,l=Math.cos(Lt.yaw)*a,u=-Math.sin(Lt.pitch);if(Wi.set(A.x,A.y+r,A.z),i){let p=Math.sin(A.yaw),h=Math.cos(A.yaw);if(t){let m=t.s.two?[0,1.45,.1]:t.t==="bus"?[.7,2.1,4.9]:t.t==="truck"?[.38,1.5,1.75]:t.t==="garbage"?[.5,2,3.65]:t.s.fly?[0,1.5,2.4]:[0,t.s.h+.12,.35];Mn.set(t.x+p*m[2]+h*m[0],t.y+m[1],t.z+h*m[2]-p*m[0])}else Mn.set(A.x+c*.15,A.y+(A.down?.4:1.68),A.z+l*.15);A.man.g.visible=!1,t?.man&&(t.man.g.visible=!1)}else{if(t)t.man&&(t.man.g.visible=!0);else{let h=.42+s*.16;Wi.x+=-Math.cos(Lt.yaw)*h,Wi.z+=Math.sin(Lt.yaw)*h,A.man.g.visible=!0}Mn.set(Wi.x-c*o,Wi.y-u*o,Wi.z-l*o);let p=Yc(Wi.x,Wi.y,Wi.z,Mn.x,Mn.y,Mn.z);Lt.k=p<(Lt.k??1)?p:(Lt.k??1)+(p-(Lt.k??1))*Math.min(1,n*4),Mn.lerpVectors(Wi,Mn,Lt.k),Mn.y=Math.max(Mn.y,tn(Mn.x,Mn.z,Mn.y+1,0,!1)+.28)}if(Lt.shake>0){Lt.shake=Math.max(0,Lt.shake-n*2.2);let p=Lt.shake*.16;Mn.x+=(Math.random()-.5)*p,Mn.y+=(Math.random()-.5)*p}bn.position.copy(Mn),bn.lookAt(Mn.x+c,Mn.y+u,Mn.z+l);let f=58-s*14+Math.min(20,e*.34);Lt.fov+=(f-Lt.fov)*Math.min(1,n*3),Math.abs(bn.fov-Lt.fov)>.05&&(bn.fov=Lt.fov,bn.updateProjectionMatrix())}function ES(n){for(let[t,e,i,s]of I.events.splice(0)){if(x1(t,e,i),t==="npc"){Mt("thud",.4);continue}if(t==="hit"){if(Lt.shake=Math.min(1,Lt.shake+e*.05),e>9&&A.car&&To(e*(A.car.s.two?1.3:.45)),A.car&&A.car.s.two&&e>9&&!A.dead&&!A.down){let r=A.car,o=Math.min(12,e*.7);Xi(!0),r.fall=!0,_r(Math.sin(r.yaw)*o,3,Math.cos(r.yaw)*o)}A.car&&A.car.hp<=0&&!A.car.br&&(A.car.br=1,Ct("\u8ECA\u5B50\u5831\u5EE2\u4E86","\u6309 E \u4E0B\u8ECA\uFF0C\u6216 R \u7DCA\u6025\u4FEE\u7406"))}else if(t==="ram")$a(e.mode==="chase"?.5:.22);else if(t==="ped")$a(i?1.4:1),Lt.shake=Math.max(Lt.shake,.3);else if(t==="edge")G1();else if(t==="clear")Ct("\u5DF2\u64FA\u812B\u8B66\u65B9","");else if(t==="busted")U1("\u8B66\u5BDF","\u4F60\u88AB\u902E\u6355\u4E86");else if(t==="train")To(90),_r(e,6,i);else if(t==="boom")Ns(e);else if(t==="struck"){if(A.down||A.dead||A.car)continue;To(e),A.sg=I.t+.22,A.kx=i*2.4,A.kz=s*2.4,A.fight=I.t+5;let r=Math.sin(A.yaw),o=Math.cos(A.yaw);A.man.jolt(i*o-s*r,i*r+s*o,.6),et.act&&et.act.u<.3&&(et.act=null),Math.random()<.1&&e>9&&_r(i*4.5,1.6,s*4.5,1.4)}}}var ym=0,L1="";function CS(n){if(ym+=n,ym<.08)return;ym=0;let t=document.body.classList;t.toggle("drv",!!A.car),t.toggle("fly",!!A.car?.s.fly),t.toggle("aim",!A.car&&!!Wt[si()]?.gun),t.toggle("hold",!!si());let e=A.car,i=Zt.hour;St("clock").textContent=`${String(i|0).padStart(2,"0")}:${String(i%1*60|0).padStart(2,"0")}`,St("money").textContent="NT$ "+(A.money|0).toLocaleString(),St("hp").style.width=A.hp+"%";let s=I.stars||0;St("stars").innerHTML=s?"<b>"+"\u2605".repeat(s)+"</b>"+"\u2606".repeat(5-s):"",St("stars").className=I.near>130&&s?"bl":"",St("spd").style.display=e?"block":"none",e&&(St("kmh").textContent=Math.round((e.s.fly?Math.hypot(e.vx,e.vz):Math.abs(e.v))*3.6),St("vn").textContent=e.s.n+(e.s.fly?`\u3000\u9AD8\u5EA6 ${Math.round(e.y-$t(e.x,e.z))} m`:""),St("chp").style.width=e.hp+"%");let r=Ne(A.x,A.z,9,1),o=r&&r.d<40?U.names[r.e.name]:"";o&&o!==L1&&(L1=o,St("road").textContent=o,St("road").classList.remove("on"),St("road").offsetWidth,St("road").classList.add("on"));for(let l of U.pois)["\u8ECA\u7AD9","\u666F\u9EDE","\u516C\u5712","\u5EDF\u5B87","\u5B78\u6821"].includes(l[1])&&!A.visited.has(l[0])&&Math.hypot(l[2]-A.x,l[3]-A.z)<45&&A.y-$t(A.x,A.z)<30&&(A.visited.add(l[0]),Rf(100,`\u767C\u73FE\u5730\u6A19\uFF1A${l[0]}\uFF08${A.visited.size}\uFF09`));let a=ln?"":"E\u3000",c="";if(!e&&!A.down){let l=fm();l&&(c=ln?`\u64BF\u8D77 ${Wt[l.k].n}`:`F\u3000\u64BF\u8D77 ${Wt[l.k].n}`),document.body.classList.toggle("pk",!!l||!!et.carry),k1(),Os&&(c=(c?c+"\u3000":"")+a+Os.t,St("kE").textContent!==Os.s&&(St("kE").textContent=Os.s)),document.body.classList.toggle("nv",!!Os)}else e&&St("kE").textContent!=="\u4E0B\u8ECA"&&(St("kE").textContent="\u4E0B\u8ECA");if(Ja&&Math.hypot(A.x-Rl.at[0],A.z-Rl.at[1])>6&&Ce(),I.bust>.4&&(c=`\u26A0 \u5FEB\u8DD1\uFF01\u5373\u5C07\u88AB\u902E\u6355 ${(3.2-I.bust).toFixed(1)}`),_f(c),w1(Lt.yaw,I.cars),pt.route&&I.t-pt.rt>4){let l=pt.route.pts,u=1e9;for(let f=0;f<l.length;f+=2)u=Math.min(u,Math.hypot(l[f][0]-A.x,l[f][1]-A.z));(u>45||I.t-pt.rt>12)&&xr()}pt.wp&&Math.hypot(pt.wp.x-A.x,pt.wp.z-A.z)<18&&(Ct("\u62B5\u9054\u76EE\u7684\u5730",pt.wp.n),im(),In.cur&&xr())}var Pl=performance.now(),Mm=60,hs=16,Sl=0,Mo=0,z1=0,Tl=3,vm=[],RS=new F;function If(n){let t=(n-Pl)/1e3;Pl=n;let e=Math.min(.05,Math.max(.001,t));if(Mm+=(1/Math.max(t,.001)-Mm)*.05,t<.25&&(hs+=(t*1e3-hs)*.06),zs.x=bn.position.x,zs.y=bn.position.y,zs.z=bn.position.z,I.rain=Zt.rain,ds?Lt.yaw+=e*.05:X1(e),AS(e),window.__cam){let[i,s,r,o,a]=window.__cam,c=a||A,l=c.yaw+i;bn.position.set(c.x+Math.sin(l)*r,c.y+s,c.z+Math.cos(l)*r),bn.lookAt(c.x,c.y+o,c.z),bn.updateMatrixWorld()}if(xx(A.x,A.z,He.time.value+e,Cf?14:ds?12:4),vm.length=0,He.night.value>.05||Zt.rain>.1)for(let i of I.cars)!i.s.fly&&(i.mode==="ai"||i.mode==="player"||i.mode==="chase")&&vm.push({x:i.x,y:i.y,z:i.z,yaw:i.yaw,l:i.s.l/2,big:!i.s.two});cf(ds?1e-4:e,bn,Wi,vm,A.car&&!A.car.s.fly?{x:A.car.x,y:A.car.y,z:A.car.z,yaw:A.car.yaw,l:A.car.s.l/2}:null),Rx([I.cars,Gx()],bn.getWorldDirection(RS),I.t),Ze.info.reset(),We<2&&(Ze.shadowMap.autoUpdate=!1,Ze.shadowMap.needsUpdate=!(z1%(We?2:3))),z1++,bo?(bo.exp=Zt.exp,bo.grey=A.dead?.8:0,bo.render(us,bn,I.t)):Ze.render(us,bn),W1(t)}var ri={f0:0,n:0,lock:0,tip:0};function W1(n){if(ds||n>.25||document.hidden||(Tl-=n,ri.lock-=n,hs>18.8?(Mo+=n,Sl=0):hs<17.6?(Sl+=n,Mo=0):Sl=Mo=0,Tl>0))return;let t=[.55,.5,.45][We];Mo>.8&&Jn>t&&ri.lock<=0?(ri.n||(ri.f0=hs),ri.n++,Jn=Math.max(t,Jn-(hs>30?.15:.08)),wo(),Tl=1.2,Mo=0):ri.n>2&&Mo>.8&&hs>ri.f0*.93&&ri.lock<=0?(Jn=Math.min(1,We===2?.8:1),ri.n=0,ri.lock=90,wo(),Tl=3,Mo=0,ri.tip||(ri.tip=1,We?Ct("\u756B\u9762\u6709\u9EDE\u5403\u529B","\u53EF\u5728\u624B\u6A5F\u9078\u55AE\u300C\u756B\u8CEA\u300D\u6539\u6210\u8F03\u6D41\u66A2\u7684\u7B49\u7D1A",5):(I.limit={cars:7,bikes:5,peds:8},yn.view=600))):Sl>6&&Jn<1&&(Jn=Math.min(1,Jn+.06),ri.n=Math.max(0,ri.n-1),wo(),Tl=4,Sl=0)}function X1(n){Ha()&&(n=Math.min(n,.001)),et.stop>0&&(et.stop-=n,n*=.12),A.car&&TS(n),qx(n,Cf),Cf=!1,A.car||SS(n),ES(n),mS(n),v1(n),CS(n),A.hp=Math.min(100,A.hp+n*.6);let t=A.car,e=I.cars.find(i=>i.t==="garbage");jg(e?Math.max(0,1-Math.hypot(e.x-A.x,e.z-A.z)/110):0),Qg(!!t&&!t.s.two),Kg({on:!!t&&!t.s.fly&&t.hp>0,v:t?.v,max:t?.s.max,thr:Lt.thr,two:t?.s.two,big:t?.s.l>5,heli:t?.s.fly,skid:t?.skid&&!t.s.fly,siren:I.siren,rain:Zt.rain})}(async()=>{try{let n={w:0,c:0,p:0,v:0},t=o=>Ef(.02+n.w*.3+n.c*.2+n.p*.2+n.v*.1,o),e=[Tx(We?15:10,o=>{n.p=o,t()}),Cx(us,o=>{n.v=o,t()}),ox(us),Dx()];for(let o of e)o.catch(()=>{});if(await Fg(o=>{n.w=o,t("\u8F09\u5165\u771F\u5BE6\u5730\u5716\u8CC7\u6599\u2026")}),await px(us,Ze.capabilities.getMaxAnisotropy(),(o,a)=>{n.c=o,t(a)}),Ef(.82,"\u8F09\u5165\u4EBA\u7269\u3001\u8ECA\u8F1B\u8207\u8857\u9053\u7269\u54C1\u2026"),await Promise.all(e),Ux(us,Ze),pt.base=await new Promise(o=>{let a=new Image;a.onload=()=>{let c=document.createElement("canvas");c.width=c.height=2048,c.getContext("2d").drawImage(a,0,0,2048,2048),o(c)},a.onerror=()=>o(null),a.src="data/base.jpg"}),E1(A,Lt,{crime:$a,hurt:To,fall:_r,hud:gS}),n1(Cl.l),p1(bS),U.open){yn.photo=!1;let o=St("cr");o&&(o.textContent="\xA9 OpenStreetMap contributors\uFF5C\u5730\u5F62 Mapzen\uFF0FAWS\uFF5C\u7D20\u6750\u6388\u6B0A\u898B\u624B\u6A5F\u9078\u55AE")}N1(Cl.c||0),A.x=0,A.z=0;let i=null;try{i=JSON.parse(sessionStorage.getItem("pz-pos")),sessionStorage.removeItem("pz-pos")}catch{}i&&(Zt.hour=i[3],Zt.rainT=Zt.rain=i[4]);let s=i?{x:i[0],z:i[1]}:Ao(0,0);A.x=s.x,A.z=s.z,A.y=$t(A.x,A.z),Lt.yaw=A.yaw=i?i[2]:Math.PI,A.man.g.position.set(A.x,A.y,A.z),A.man.pose("move",0,1,0,null,{force:1}),Ri(),Xx();for(let o of Bp().c)o.position.y=-500;Ze.setAnimationLoop(If);let r=performance.now();await new Promise(o=>{let a=setInterval(()=>{let c=vx.size;Ef(.85+.15*Math.min(1,c/60),"\u92EA\u8A2D\u8857\u9053\u2026"),(c>60||performance.now()-r>9e3)&&(clearInterval(a),o())},100)}),Ef(1,"\u6E96\u5099\u5B8C\u6210"),St("go")&&(St("load").classList.add("rdy"),St("go").style.display="inline-block",St("go").focus())}catch(n){console.error(n),St("lt").textContent=location.protocol==="file:"?"\u8ACB\u7528\u300C\u555F\u52D5\u904A\u6232.command\u300D\u958B\u555F\uFF0C\u4E0D\u80FD\u76F4\u63A5\u9EDE\u958B HTML":"\u8F09\u5165\u5931\u6557\uFF1A"+n.message}})();St("go").onclick=()=>{St("load").classList.add("off"),setTimeout(()=>St("load").remove(),700),ds=!1,Jg(),document.body.classList.add("play"),ln?Hp():Pi.requestPointerLock?.()?.catch?.(()=>{}),Ct(U.home||"\u5E73\u93AE\u5DE5\u696D\u5340",ln?"\u5DE6\u5074\u6416\u687F\u79FB\u52D5\u30FB\u53F3\u5074\u6ED1\u52D5\u770B\u56DB\u5468\u30FB\u53F3\u4E0B\u6309\u9215\u653B\u64CA\u3001\u64BF\u6771\u897F\u3001\u4E0A\u8ECA":"WASD \u79FB\u52D5\u30FB\u5DE6\u9375\u653B\u64CA\u30FBF \u64BF\u6771\u897F\u30FBE \u4E0A\u8ECA\u30FBTab \u624B\u6A5F",6)};window.__game={life:M1,L:te,sheet:Rl,photo:V1,near:()=>Os,adapt:(n,t)=>{for(let e=0;e<t;e++)hs=n(Jn),W1(hs/1e3);return+Jn.toFixed(2)},tick:(n=1,t=16.667)=>{for(let e=0;e<n;e++)If(Pl+t)},bench:(n=30)=>{let t=Ze.getContext(),e=new Uint8Array(4),i=()=>t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,e);i();let s=0,r=performance.now();for(let o=0;o<n;o++){let a=performance.now();If(Pl+16.667),s+=performance.now()-a,i()}return{ms:+((performance.now()-r)/n).toFixed(1),cpu:+(s/n).toFixed(1),res:Jn,calls:Ze.info.render.calls,tri:+(Ze.info.render.triangles/1e6).toFixed(2)}},B:et,give:Wa,attack:bl,pickup:dm,throwIt:Ml,boom:Ns,addPed:Ti,post:bo,fall:_r,res:()=>Jn,fms:()=>hs,setRes:n=>{Jn=n,wo()},resize:wo,PT:Wt,qual:We,trainPos:Bp,route:fa,setWp:bf,clearWp:im,groundAt:tn,terr:$t,streetView:Mf,P:A,C:Lt,K:re,S:I,W:U,env:Zt,M:In,U:He,R:Ze,cam:bn,scene:us,OPT:yn,ui:pt,tileStat:$u,start:Al,teleport:Ka,spawnNear:qa,mount:So,leave:Xi,enter:bm,interact:B1,crime:$a,pending:yx,step:X1,Car:pr,fps:()=>Mm,pause:n=>{ds=n},openMenu:Il,toggleMap:_o};St("wpn").addEventListener("pointerdown",n=>{n.preventDefault(),ds||um()});export{X1 as step,Ka as teleport};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
