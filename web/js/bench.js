(()=>{var cm=0,vf=1,hm=2;var xf=1,Hc=2,Zi=3,yr=0,Tn=1,Si=2,Sr=0,_s=1,sl=2,_f=3,yf=4,um=5,Kr=100,fm=101,dm=102,pm=103,mm=104,gm=200,vm=201,xm=202,_m=203,dc=204,pc=205,ym=206,Mm=207,bm=208,Sm=209,Tm=210,Em=211,Am=212,wm=213,Cm=214,Gc=0,Wc=1,Xc=2,ys=3,qc=4,Yc=5,Kc=6,Zc=7,Mf=0,Rm=1,Im=2,Tr=0,Pm=1,Dm=2,Lm=3,Nm=4,Um=5,Om=6,Fm=7;var bf=300,Is=301,Ps=302,Jc=303,jc=304,ol=306,So=1e3,Yr=1001,mc=1002,_i=1003,Bm=1004;var al=1005;var Ni=1006,$c=1007;var $r=1008;var Ji=1009,Sf=1010,Tf=1011,Fo=1012,Qc=1013,Qr=1014,ji=1015,Bo=1016,th=1017,eh=1018,Ds=1020,Ef=35902,Af=1021,wf=1022,Ti=1023,Cf=1024,Rf=1025,xs=1026,Ms=1027,If=1028,nh=1029,Pf=1030,ih=1031;var rh=1033,ll=33776,cl=33777,hl=33778,ul=33779,sh=35840,oh=35841,ah=35842,lh=35843,ch=36196,hh=37492,uh=37496,fh=37808,dh=37809,ph=37810,mh=37811,gh=37812,vh=37813,xh=37814,_h=37815,yh=37816,Mh=37817,bh=37818,Sh=37819,Th=37820,Eh=37821,fl=36492,Ah=36494,wh=36495,Df=36283,Ch=36284,Rh=36285,Ih=36286;var Ia=2300,gc=2301,fc=2302,of=2400,af=2401,lf=2402;var Vm=3200,km=3201;var Lf=0,zm=1,Er="",Nn="srgb",bs="srgb-linear",Pa="linear",Pe="srgb";var vs=7680;var cf=519,Hm=512,Gm=513,Wm=514,Nf=515,Xm=516,qm=517,Ym=518,Km=519,vc=35044;var Uf="300 es",Xi=2e3,Da=2001;var Mr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Pu=Math.PI/180,xc=180/Math.PI;function xr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]+"-"+Dn[t&255]+Dn[t>>8&255]+"-"+Dn[t>>16&15|64]+Dn[t>>24&255]+"-"+Dn[e&63|128]+Dn[e>>8&255]+"-"+Dn[e>>16&255]+Dn[e>>24&255]+Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]).toLowerCase()}function oe(n,t,e){return Math.max(t,Math.min(e,n))}function c1(n,t){return(n%t+t)%t}function Du(n,t,e){return(1-e)*n+e*t}function Wi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ne(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var dt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class n{constructor(t,e,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c)}set(t,e,i,r,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],p=i[5],g=i[8],v=r[0],m=r[3],d=r[6],T=r[1],x=r[4],_=r[7],E=r[2],w=r[5],A=r[8];return s[0]=o*v+a*T+l*E,s[3]=o*m+a*x+l*w,s[6]=o*d+a*_+l*A,s[1]=c*v+h*T+u*E,s[4]=c*m+h*x+u*w,s[7]=c*d+h*_+u*A,s[2]=f*v+p*T+g*E,s[5]=f*m+p*x+g*w,s[8]=f*d+p*_+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*s,p=c*s-o*l,g=e*u+i*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(r*c-h*i)*v,t[2]=(a*i-r*o)*v,t[3]=f*v,t[4]=(h*e-r*l)*v,t[5]=(r*s-a*e)*v,t[6]=p*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*s)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Lu.makeScale(t,e)),this}rotate(t){return this.premultiply(Lu.makeRotation(-t)),this}translate(t,e){return this.premultiply(Lu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Lu=new $t;function Of(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function La(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Zm(){let n=La("canvas");return n.style.display="block",n}var Up={};function ts(n){n in Up||(Up[n]=!0,console.warn(n))}function Jm(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function jm(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function $m(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Op=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fp=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function h1(){let n={enabled:!0,workingColorSpace:bs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Pe&&(r.r=_r(r.r),r.g=_r(r.g),r.b=_r(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pe&&(r.r=Mo(r.r),r.g=Mo(r.g),r.b=Mo(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Er?Pa:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[bs]:{primaries:t,whitePoint:i,transfer:Pa,toXYZ:Op,fromXYZ:Fp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:t,whitePoint:i,transfer:Pe,toXYZ:Op,fromXYZ:Fp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),n}var me=h1();function _r(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Mo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var io,_c=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{io===void 0&&(io=La("canvas")),io.width=t.width,io.height=t.height;let i=io.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=io}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=La("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=_r(s[o]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(_r(e[i]/255)*255):e[i]=_r(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},u1=0,To=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:u1++}),this.uuid=xr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Nu(r[o].image)):s.push(Nu(r[o]))}else s=Nu(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function Nu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_c.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var f1=0,jn=class n extends Mr{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Yr,r=Yr,s=Ni,o=$r,a=Ti,l=Ji,c=n.DEFAULT_ANISOTROPY,h=Er){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:f1++}),this.uuid=xr(),this.name="",this.source=new To(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case So:t.x=t.x-Math.floor(t.x);break;case Yr:t.x=t.x<0?0:1;break;case mc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case So:t.y=t.y-Math.floor(t.y);break;case Yr:t.y=t.y<0?0:1;break;case mc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=bf;jn.DEFAULT_ANISOTROPY=1;var Ie=class n{constructor(t=0,e=0,i=0,r=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,_=(p+1)/2,E=(d+1)/2,w=(h+f)/4,A=(u+v)/4,I=(g+m)/4;return x>_&&x>E?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=w/i,s=A/i):_>E?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=w/r,s=I/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=A/s,r=I/s),this.set(i,r,s,e),this}let T=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(u-v)/T,this.z=(f-h)/T,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yc=class extends Mr{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e);let r={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new jn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new To(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yi=class extends yc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Na=class extends jn{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=_i,this.minFilter=_i,this.wrapR=Yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mc=class extends jn{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=_i,this.minFilter=_i,this.wrapR=Yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wn=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],f=s[o+0],p=s[o+1],g=s[o+2],v=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==p||h!==g){let m=1-a,d=l*f+c*p+h*g+u*v,T=d>=0?1:-1,x=1-d*d;if(x>Number.EPSILON){let E=Math.sqrt(x),w=Math.atan2(E,d*T);m=Math.sin(m*w)/E,a=Math.sin(a*w)/E}let _=a*T;if(l=l*m+f*_,c=c*m+p*_,h=h*m+g*_,u=u*m+v*_,m===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[o],f=s[o+1],p=s[o+2],g=s[o+3];return t[e]=a*g+h*u+l*p-c*f,t[e+1]=l*g+h*f+c*u-a*p,t[e+2]=c*g+h*p+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),u=a(s/2),f=l(i/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*r+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*i),h=2*(a*e-s*r),u=2*(s*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Uu.copy(this).projectOnVector(t),this.sub(Uu)}reflect(t){return this.sub(Uu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Uu=new N,Bp=new Wn,Zr=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Pi):Pi.fromBufferAttribute(s,o),Pi.applyMatrix4(t.matrixWorld),this.expandByPoint(Pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Hl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Hl.copy(i.boundingBox)),Hl.applyMatrix4(t.matrixWorld),this.union(Hl)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pi),Pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ya),Gl.subVectors(this.max,ya),ro.subVectors(t.a,ya),so.subVectors(t.b,ya),oo.subVectors(t.c,ya),zr.subVectors(so,ro),Hr.subVectors(oo,so),ds.subVectors(ro,oo);let e=[0,-zr.z,zr.y,0,-Hr.z,Hr.y,0,-ds.z,ds.y,zr.z,0,-zr.x,Hr.z,0,-Hr.x,ds.z,0,-ds.x,-zr.y,zr.x,0,-Hr.y,Hr.x,0,-ds.y,ds.x,0];return!Ou(e,ro,so,oo,Gl)||(e=[1,0,0,0,1,0,0,0,1],!Ou(e,ro,so,oo,Gl))?!1:(Wl.crossVectors(zr,Hr),e=[Wl.x,Wl.y,Wl.z],Ou(e,ro,so,oo,Gl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},fr=[new N,new N,new N,new N,new N,new N,new N,new N],Pi=new N,Hl=new Zr,ro=new N,so=new N,oo=new N,zr=new N,Hr=new N,ds=new N,ya=new N,Gl=new N,Wl=new N,ps=new N;function Ou(n,t,e,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){ps.fromArray(n,s);let a=r.x*Math.abs(ps.x)+r.y*Math.abs(ps.y)+r.z*Math.abs(ps.z),l=t.dot(ps),c=e.dot(ps),h=i.dot(ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var d1=new Zr,Ma=new N,Fu=new N,Eo=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):d1.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ma.subVectors(t,this.center);let e=Ma.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Ma,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ma.copy(t.center).add(Fu)),this.expandByPoint(Ma.copy(t.center).sub(Fu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},dr=new N,Bu=new N,Xl=new N,Gr=new N,Vu=new N,ql=new N,ku=new N,Ua=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,dr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=dr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(dr.copy(this.origin).addScaledVector(this.direction,e),dr.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Bu.copy(t).add(e).multiplyScalar(.5),Xl.copy(e).sub(t).normalize(),Gr.copy(this.origin).sub(Bu);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Xl),a=Gr.dot(this.direction),l=-Gr.dot(Xl),c=Gr.lengthSq(),h=Math.abs(1-o*o),u,f,p,g;if(h>0)if(u=o*l-a,f=o*a-l,g=s*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Bu).addScaledVector(Xl,f),p}intersectSphere(t,e){dr.subVectors(t.center,this.origin);let i=dr.dot(this.direction),r=dr.dot(dr)-i*i,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,r=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,r=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,dr)!==null}intersectTriangle(t,e,i,r,s){Vu.subVectors(e,t),ql.subVectors(i,t),ku.crossVectors(Vu,ql);let o=this.direction.dot(ku),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gr.subVectors(this.origin,t);let l=a*this.direction.dot(ql.crossVectors(Gr,ql));if(l<0)return null;let c=a*this.direction.dot(Vu.cross(Gr));if(c<0||l+c>o)return null;let h=-a*Gr.dot(ku);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class n{constructor(t,e,i,r,s,o,a,l,c,h,u,f,p,g,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,o,a,l,c,h,u,f,p,g,v,m)}set(t,e,i,r,s,o,a,l,c,h,u,f,p,g,v,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,r=1/ao.setFromMatrixColumn(t,0).length(),s=1/ao.setFromMatrixColumn(t,1).length(),o=1/ao.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=o*h,p=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,g=c*h,v=c*u;e[0]=f+v*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,g=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,p=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-p,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+g,e[10]=f-v*u}else if(t.order==="XZY"){let f=o*l,p=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(p1,t,m1)}lookAt(t,e,i){let r=this.elements;return ni.subVectors(t,e),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),Wr.crossVectors(i,ni),Wr.lengthSq()===0&&(Math.abs(i.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),Wr.crossVectors(i,ni)),Wr.normalize(),Yl.crossVectors(ni,Wr),r[0]=Wr.x,r[4]=Yl.x,r[8]=ni.x,r[1]=Wr.y,r[5]=Yl.y,r[9]=ni.y,r[2]=Wr.z,r[6]=Yl.z,r[10]=ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],p=i[13],g=i[2],v=i[6],m=i[10],d=i[14],T=i[3],x=i[7],_=i[11],E=i[15],w=r[0],A=r[4],I=r[8],S=r[12],y=r[1],P=r[5],H=r[9],z=r[13],W=r[2],O=r[6],L=r[10],k=r[14],U=r[3],K=r[7],ot=r[11],ht=r[15];return s[0]=o*w+a*y+l*W+c*U,s[4]=o*A+a*P+l*O+c*K,s[8]=o*I+a*H+l*L+c*ot,s[12]=o*S+a*z+l*k+c*ht,s[1]=h*w+u*y+f*W+p*U,s[5]=h*A+u*P+f*O+p*K,s[9]=h*I+u*H+f*L+p*ot,s[13]=h*S+u*z+f*k+p*ht,s[2]=g*w+v*y+m*W+d*U,s[6]=g*A+v*P+m*O+d*K,s[10]=g*I+v*H+m*L+d*ot,s[14]=g*S+v*z+m*k+d*ht,s[3]=T*w+x*y+_*W+E*U,s[7]=T*A+x*P+_*O+E*K,s[11]=T*I+x*H+_*L+E*ot,s[15]=T*S+x*z+_*k+E*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],v=t[7],m=t[11],d=t[15];return g*(+s*l*u-r*c*u-s*a*f+i*c*f+r*a*p-i*l*p)+v*(+e*l*p-e*c*f+s*o*f-r*o*p+r*c*h-s*l*h)+m*(+e*c*u-e*a*p-s*o*u+i*o*p+s*a*h-i*c*h)+d*(-r*a*h-e*l*u+e*a*f+r*o*u-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],v=t[13],m=t[14],d=t[15],T=u*m*c-v*f*c+v*l*p-a*m*p-u*l*d+a*f*d,x=g*f*c-h*m*c-g*l*p+o*m*p+h*l*d-o*f*d,_=h*v*c-g*u*c+g*a*p-o*v*p-h*a*d+o*u*d,E=g*u*l-h*v*l-g*a*f+o*v*f+h*a*m-o*u*m,w=e*T+i*x+r*_+s*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return t[0]=T*A,t[1]=(v*f*s-u*m*s-v*r*p+i*m*p+u*r*d-i*f*d)*A,t[2]=(a*m*s-v*l*s+v*r*c-i*m*c-a*r*d+i*l*d)*A,t[3]=(u*l*s-a*f*s-u*r*c+i*f*c+a*r*p-i*l*p)*A,t[4]=x*A,t[5]=(h*m*s-g*f*s+g*r*p-e*m*p-h*r*d+e*f*d)*A,t[6]=(g*l*s-o*m*s-g*r*c+e*m*c+o*r*d-e*l*d)*A,t[7]=(o*f*s-h*l*s+h*r*c-e*f*c-o*r*p+e*l*p)*A,t[8]=_*A,t[9]=(g*u*s-h*v*s-g*i*p+e*v*p+h*i*d-e*u*d)*A,t[10]=(o*v*s-g*a*s+g*i*c-e*v*c-o*i*d+e*a*d)*A,t[11]=(h*a*s-o*u*s-h*i*c+e*u*c+o*i*p-e*a*p)*A,t[12]=E*A,t[13]=(h*v*r-g*u*r+g*i*f-e*v*f-h*i*m+e*u*m)*A,t[14]=(g*a*r-o*v*r-g*i*l+e*v*l+o*i*m-e*a*m)*A,t[15]=(o*u*r-h*a*r+h*i*l-e*u*l-o*i*f+e*a*f)*A,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,f=s*c,p=s*h,g=s*u,v=o*h,m=o*u,d=a*u,T=l*c,x=l*h,_=l*u,E=i.x,w=i.y,A=i.z;return r[0]=(1-(v+d))*E,r[1]=(p+_)*E,r[2]=(g-x)*E,r[3]=0,r[4]=(p-_)*w,r[5]=(1-(f+d))*w,r[6]=(m+T)*w,r[7]=0,r[8]=(g+x)*A,r[9]=(m-T)*A,r[10]=(1-(f+v))*A,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements,s=ao.set(r[0],r[1],r[2]).length(),o=ao.set(r[4],r[5],r[6]).length(),a=ao.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Di.copy(this);let c=1/s,h=1/o,u=1/a;return Di.elements[0]*=c,Di.elements[1]*=c,Di.elements[2]*=c,Di.elements[4]*=h,Di.elements[5]*=h,Di.elements[6]*=h,Di.elements[8]*=u,Di.elements[9]*=u,Di.elements[10]*=u,e.setFromRotationMatrix(Di),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,r,s,o,a=Xi){let l=this.elements,c=2*s/(e-t),h=2*s/(i-r),u=(e+t)/(e-t),f=(i+r)/(i-r),p,g;if(a===Xi)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Da)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,r,s,o,a=Xi){let l=this.elements,c=1/(e-t),h=1/(i-r),u=1/(o-s),f=(e+t)*c,p=(i+r)*h,g,v;if(a===Xi)g=(o+s)*u,v=-2*u;else if(a===Da)g=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ao=new N,Di=new Ue,p1=new N(0,0,0),m1=new N(1,1,1),Wr=new N,Yl=new N,ni=new N,Vp=new Ue,kp=new Wn,Ui=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],f=r[6],p=r[10];switch(e){case"XYZ":this._y=Math.asin(oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Vp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kp.setFromEuler(this),this.setFromQuaternion(kp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ui.DEFAULT_ORDER="XYZ";var Ao=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},g1=0,zp=new N,lo=new Wn,pr=new Ue,Kl=new N,ba=new N,v1=new N,x1=new Wn,Hp=new N(1,0,0),Gp=new N(0,1,0),Wp=new N(0,0,1),Xp={type:"added"},_1={type:"removed"},co={type:"childadded",child:null},zu={type:"childremoved",child:null},Sn=class n extends Mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:g1++}),this.uuid=xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new N,e=new Ui,i=new Wn,r=new N(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ue},normalMatrix:{value:new $t}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return lo.setFromAxisAngle(t,e),this.quaternion.multiply(lo),this}rotateOnWorldAxis(t,e){return lo.setFromAxisAngle(t,e),this.quaternion.premultiply(lo),this}rotateX(t){return this.rotateOnAxis(Hp,t)}rotateY(t){return this.rotateOnAxis(Gp,t)}rotateZ(t){return this.rotateOnAxis(Wp,t)}translateOnAxis(t,e){return zp.copy(t).applyQuaternion(this.quaternion),this.position.add(zp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hp,t)}translateY(t){return this.translateOnAxis(Gp,t)}translateZ(t){return this.translateOnAxis(Wp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pr.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Kl.copy(t):Kl.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pr.lookAt(ba,Kl,this.up):pr.lookAt(Kl,ba,this.up),this.quaternion.setFromRotationMatrix(pr),r&&(pr.extractRotation(r.matrixWorld),lo.setFromRotationMatrix(pr),this.quaternion.premultiply(lo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xp),co.child=t,this.dispatchEvent(co),co.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_1),zu.child=t,this.dispatchEvent(zu),zu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pr.multiply(t.parent.matrixWorld)),t.applyMatrix4(pr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xp),co.child=t,this.dispatchEvent(co),co.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,t,v1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,x1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};Sn.DEFAULT_UP=new N(0,1,0);Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Li=new N,mr=new N,Hu=new N,gr=new N,ho=new N,uo=new N,qp=new N,Gu=new N,Wu=new N,Xu=new N,qu=new Ie,Yu=new Ie,Ku=new Ie,vr=class n{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Li.subVectors(t,e),r.cross(Li);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){Li.subVectors(r,e),mr.subVectors(i,e),Hu.subVectors(t,e);let o=Li.dot(Li),a=Li.dot(mr),l=Li.dot(Hu),c=mr.dot(mr),h=mr.dot(Hu),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,g=(o*h-a*l)*f;return s.set(1-p-g,g,p)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,gr)===null?!1:gr.x>=0&&gr.y>=0&&gr.x+gr.y<=1}static getInterpolation(t,e,i,r,s,o,a,l){return this.getBarycoord(t,e,i,r,gr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,gr.x),l.addScaledVector(o,gr.y),l.addScaledVector(a,gr.z),l)}static getInterpolatedAttribute(t,e,i,r,s,o){return qu.setScalar(0),Yu.setScalar(0),Ku.setScalar(0),qu.fromBufferAttribute(t,e),Yu.fromBufferAttribute(t,i),Ku.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(qu,s.x),o.addScaledVector(Yu,s.y),o.addScaledVector(Ku,s.z),o}static isFrontFacing(t,e,i,r){return Li.subVectors(i,e),mr.subVectors(t,e),Li.cross(mr).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Li.subVectors(this.c,this.b),mr.subVectors(this.a,this.b),Li.cross(mr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,o,a;ho.subVectors(r,i),uo.subVectors(s,i),Gu.subVectors(t,i);let l=ho.dot(Gu),c=uo.dot(Gu);if(l<=0&&c<=0)return e.copy(i);Wu.subVectors(t,r);let h=ho.dot(Wu),u=uo.dot(Wu);if(h>=0&&u<=h)return e.copy(r);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(ho,o);Xu.subVectors(t,s);let p=ho.dot(Xu),g=uo.dot(Xu);if(g>=0&&p<=g)return e.copy(s);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(uo,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return qp.subVectors(s,r),a=(u-h)/(u-h+(p-g)),e.copy(r).addScaledVector(qp,a);let d=1/(m+v+f);return o=v*d,a=f*d,e.copy(i).addScaledVector(ho,o).addScaledVector(uo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xr={h:0,s:0,l:0},Zl={h:0,s:0,l:0};function Zu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var re=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.toWorkingColorSpace(this,e),this}setRGB(t,e,i,r=me.workingColorSpace){return this.r=t,this.g=e,this.b=i,me.toWorkingColorSpace(this,r),this}setHSL(t,e,i,r=me.workingColorSpace){if(t=c1(t,1),e=oe(e,0,1),i=oe(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Zu(o,s,t+1/3),this.g=Zu(o,s,t),this.b=Zu(o,s,t-1/3)}return me.toWorkingColorSpace(this,r),this}setStyle(t,e=Nn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Nn){let i=Qm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_r(t.r),this.g=_r(t.g),this.b=_r(t.b),this}copyLinearToSRGB(t){return this.r=Mo(t.r),this.g=Mo(t.g),this.b=Mo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Nn){return me.fromWorkingColorSpace(Ln.copy(this),t),Math.round(oe(Ln.r*255,0,255))*65536+Math.round(oe(Ln.g*255,0,255))*256+Math.round(oe(Ln.b*255,0,255))}getHexString(t=Nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.fromWorkingColorSpace(Ln.copy(this),e);let i=Ln.r,r=Ln.g,s=Ln.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.fromWorkingColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=Nn){me.fromWorkingColorSpace(Ln.copy(this),t);let e=Ln.r,i=Ln.g,r=Ln.b;return t!==Nn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Xr),this.setHSL(Xr.h+t,Xr.s+e,Xr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Xr),t.getHSL(Zl);let i=Du(Xr.h,Zl.h,e),r=Du(Xr.s,Zl.s,e),s=Du(Xr.l,Zl.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new re;re.NAMES=Qm;var y1=0,br=class extends Mr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:y1++}),this.uuid=xr(),this.name="",this.type="Material",this.blending=_s,this.side=yr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dc,this.blendDst=pc,this.blendEquation=Kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vs,this.stencilZFail=vs,this.stencilZPass=vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(i.blending=this.blending),this.side!==yr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==dc&&(i.blendSrc=this.blendSrc),this.blendDst!==pc&&(i.blendDst=this.blendDst),this.blendEquation!==Kr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==vs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==vs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ki=class extends br{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=Mf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var on=new N,Jl=new dt,M1=0,Un=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:M1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=vc,this.updateRanges=[],this.gpuType=ji,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Jl.fromBufferAttribute(this,e),Jl.applyMatrix3(t),this.setXY(e,Jl.x,Jl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Wi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ne(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Wi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Wi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Wi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Wi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),r=Ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),r=Ne(r,this.array),s=Ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vc&&(t.usage=this.usage),t}};var Oa=class extends Un{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Fa=class extends Un{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ge=class extends Un{constructor(t,e,i){super(new Float32Array(t),e,i)}},b1=0,vi=new Ue,Ju=new Sn,fo=new N,ii=new Zr,Sa=new Zr,vn=new N,On=class n extends Mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:b1++}),this.uuid=xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Of(t)?Fa:Oa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new $t().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vi.makeRotationFromQuaternion(t),this.applyMatrix4(vi),this}rotateX(t){return vi.makeRotationX(t),this.applyMatrix4(vi),this}rotateY(t){return vi.makeRotationY(t),this.applyMatrix4(vi),this}rotateZ(t){return vi.makeRotationZ(t),this.applyMatrix4(vi),this}translate(t,e,i){return vi.makeTranslation(t,e,i),this.applyMatrix4(vi),this}scale(t,e,i){return vi.makeScale(t,e,i),this.applyMatrix4(vi),this}lookAt(t){return Ju.lookAt(t),Ju.updateMatrix(),this.applyMatrix4(Ju.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fo).negate(),this.translate(fo.x,fo.y,fo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ge(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];ii.setFromBufferAttribute(s),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Eo);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(ii.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Sa.setFromBufferAttribute(a),this.morphTargetsRelative?(vn.addVectors(ii.min,Sa.min),ii.expandByPoint(vn),vn.addVectors(ii.max,Sa.max),ii.expandByPoint(vn)):(ii.expandByPoint(Sa.min),ii.expandByPoint(Sa.max))}ii.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)vn.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(vn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)vn.fromBufferAttribute(a,c),l&&(fo.fromBufferAttribute(t,c),vn.add(fo)),r=Math.max(r,i.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Un(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new N,l[I]=new N;let c=new N,h=new N,u=new N,f=new dt,p=new dt,g=new dt,v=new N,m=new N;function d(I,S,y){c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,y),f.fromBufferAttribute(s,I),p.fromBufferAttribute(s,S),g.fromBufferAttribute(s,y),h.sub(c),u.sub(c),p.sub(f),g.sub(f);let P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(P),a[I].add(v),a[S].add(v),a[y].add(v),l[I].add(m),l[S].add(m),l[y].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let I=0,S=T.length;I<S;++I){let y=T[I],P=y.start,H=y.count;for(let z=P,W=P+H;z<W;z+=3)d(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let x=new N,_=new N,E=new N,w=new N;function A(I){E.fromBufferAttribute(r,I),w.copy(E);let S=a[I];x.copy(S),x.sub(E.multiplyScalar(E.dot(S))).normalize(),_.crossVectors(w,S);let P=_.dot(l[I])<0?-1:1;o.setXYZW(I,x.x,x.y,x.z,P)}for(let I=0,S=T.length;I<S;++I){let y=T[I],P=y.start,H=y.count;for(let z=P,W=P+H;z<W;z+=3)A(t.getX(z+0)),A(t.getX(z+1)),A(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Un(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let r=new N,s=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)vn.fromBufferAttribute(t,e),vn.normalize(),t.setXYZ(e,vn.x,vn.y,vn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new Un(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,i);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let r=t.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yp=new Ue,ms=new Ua,jl=new Eo,Kp=new N,$l=new N,Ql=new N,tc=new N,ju=new N,ec=new N,Zp=new N,nc=new N,Oe=class extends Sn{constructor(t=new On,e=new Ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){ec.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(ju.fromBufferAttribute(u,t),o?ec.addScaledVector(ju,h):ec.addScaledVector(ju.sub(e),h))}e.add(ec)}return e}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),jl.copy(i.boundingSphere),jl.applyMatrix4(s),ms.copy(t.ray).recast(t.near),!(jl.containsPoint(ms.origin)===!1&&(ms.intersectSphere(jl,Kp)===null||ms.origin.distanceToSquared(Kp)>(t.far-t.near)**2))&&(Yp.copy(s).invert(),ms.copy(t.ray).applyMatrix4(Yp),!(i.boundingBox!==null&&ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ms)))}_computeIntersections(t,e,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],d=o[m.materialIndex],T=Math.max(m.start,p.start),x=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=T,E=x;_<E;_+=3){let w=a.getX(_),A=a.getX(_+1),I=a.getX(_+2);r=ic(this,d,t,i,c,h,u,w,A,I),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let T=a.getX(m),x=a.getX(m+1),_=a.getX(m+2);r=ic(this,o,t,i,c,h,u,T,x,_),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],d=o[m.materialIndex],T=Math.max(m.start,p.start),x=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=T,E=x;_<E;_+=3){let w=_,A=_+1,I=_+2;r=ic(this,d,t,i,c,h,u,w,A,I),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let T=m,x=m+1,_=m+2;r=ic(this,o,t,i,c,h,u,T,x,_),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};function S1(n,t,e,i,r,s,o,a){let l;if(t.side===Tn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===yr,a),l===null)return null;nc.copy(a),nc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(nc);return c<e.near||c>e.far?null:{distance:c,point:nc.clone(),object:n}}function ic(n,t,e,i,r,s,o,a,l,c){n.getVertexPosition(a,$l),n.getVertexPosition(l,Ql),n.getVertexPosition(c,tc);let h=S1(n,t,e,i,$l,Ql,tc,Zp);if(h){let u=new N;vr.getBarycoord(Zp,$l,Ql,tc,u),r&&(h.uv=vr.getInterpolatedAttribute(r,a,l,c,u,new dt)),s&&(h.uv1=vr.getInterpolatedAttribute(s,a,l,c,u,new dt)),o&&(h.normal=vr.getInterpolatedAttribute(o,a,l,c,u,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new N,materialIndex:0};vr.getNormal($l,Ql,tc,f.normal),h.face=f,h.barycoord=u}return h}var yi=class n extends On{constructor(t=1,e=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,r,o,2),g("x","z","y",1,-1,t,i,-e,r,o,3),g("x","y","z",1,-1,t,e,i,r,s,4),g("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ge(c,3)),this.setAttribute("normal",new Ge(h,3)),this.setAttribute("uv",new Ge(u,2));function g(v,m,d,T,x,_,E,w,A,I,S){let y=_/A,P=E/I,H=_/2,z=E/2,W=w/2,O=A+1,L=I+1,k=0,U=0,K=new N;for(let ot=0;ot<L;ot++){let ht=ot*P-z;for(let Dt=0;Dt<O;Dt++){let ie=Dt*y-H;K[v]=ie*T,K[m]=ht*x,K[d]=W,c.push(K.x,K.y,K.z),K[v]=0,K[m]=0,K[d]=w>0?1:-1,h.push(K.x,K.y,K.z),u.push(Dt/A),u.push(1-ot/I),k+=1}}for(let ot=0;ot<I;ot++)for(let ht=0;ht<A;ht++){let Dt=f+ht+O*ot,ie=f+ht+O*(ot+1),j=f+(ht+1)+O*(ot+1),mt=f+(ht+1)+O*ot;l.push(Dt,ie,mt),l.push(ie,j,mt),U+=6}a.addGroup(p,U,S),p+=U,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ls(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function Fn(n){let t={};for(let e=0;e<n.length;e++){let i=Ls(n[e]);for(let r in i)t[r]=i[r]}return t}function T1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ff(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var t0={clone:Ls,merge:Fn},E1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,A1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oi=class extends br{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=E1,this.fragmentShader=A1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ls(t.uniforms),this.uniformsGroups=T1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ba=class extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=Xi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qr=new N,Jp=new dt,jp=new dt,bn=class extends Ba{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=xc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Pu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xc*2*Math.atan(Math.tan(Pu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){qr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qr.x,qr.y).multiplyScalar(-t/qr.z),qr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qr.x,qr.y).multiplyScalar(-t/qr.z)}getViewSize(t,e){return this.getViewBounds(t,Jp,jp),e.subVectors(jp,Jp)}setViewOffset(t,e,i,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Pu*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},po=-90,mo=1,bc=class extends Sn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new bn(po,mo,t,e);r.layers=this.layers,this.add(r);let s=new bn(po,mo,t,e);s.layers=this.layers,this.add(s);let o=new bn(po,mo,t,e);o.layers=this.layers,this.add(o);let a=new bn(po,mo,t,e);a.layers=this.layers,this.add(a);let l=new bn(po,mo,t,e);l.layers=this.layers,this.add(l);let c=new bn(po,mo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===Xi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Da)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,o),t.setRenderTarget(i,2,r),t.render(e,a),t.setRenderTarget(i,3,r),t.render(e,l),t.setRenderTarget(i,4,r),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,r),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Va=class extends jn{constructor(t,e,i,r,s,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Is,super(t,e,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Sc=class extends Yi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Va(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ni}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new yi(5,5,5),s=new Oi({name:"CubemapFromEquirect",uniforms:Ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tn,blending:Sr});s.uniforms.tEquirect.value=e;let o=new Oe(r,s),a=e.minFilter;return e.minFilter===$r&&(e.minFilter=Ni),new bc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,r){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,r);t.setRenderTarget(s)}},qi=class extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},w1={type:"move"},wo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(w1)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new qi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var Ss=class extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ka=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=vc,this.updateRanges=[],this.version=0,this.uuid=xr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Gn=new N,Co=class n{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Gn.fromBufferAttribute(this,e),Gn.applyMatrix4(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Gn.fromBufferAttribute(this,e),Gn.applyNormalMatrix(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Gn.fromBufferAttribute(this,e),Gn.transformDirection(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Wi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ne(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Wi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Wi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Wi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Wi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),r=Ne(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),r=Ne(r,this.array),s=Ne(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new Un(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ro=class extends br{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},go,Ta=new N,vo=new N,xo=new N,_o=new dt,Ea=new dt,e0=new Ue,rc=new N,Aa=new N,sc=new N,$p=new dt,$u=new dt,Qp=new dt,za=class extends Sn{constructor(t=new Ro){if(super(),this.isSprite=!0,this.type="Sprite",go===void 0){go=new On;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ka(e,5);go.setIndex([0,1,2,0,2,3]),go.setAttribute("position",new Co(i,3,0,!1)),go.setAttribute("uv",new Co(i,2,3,!1))}this.geometry=go,this.material=t,this.center=new dt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),vo.setFromMatrixScale(this.matrixWorld),e0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),xo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vo.multiplyScalar(-xo.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;oc(rc.set(-.5,-.5,0),xo,o,vo,r,s),oc(Aa.set(.5,-.5,0),xo,o,vo,r,s),oc(sc.set(.5,.5,0),xo,o,vo,r,s),$p.set(0,0),$u.set(1,0),Qp.set(1,1);let a=t.ray.intersectTriangle(rc,Aa,sc,!1,Ta);if(a===null&&(oc(Aa.set(-.5,.5,0),xo,o,vo,r,s),$u.set(0,1),a=t.ray.intersectTriangle(rc,sc,Aa,!1,Ta),a===null))return;let l=t.ray.origin.distanceTo(Ta);l<t.near||l>t.far||e.push({distance:l,point:Ta.clone(),uv:vr.getInterpolation(Ta,rc,Aa,sc,$p,$u,Qp,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function oc(n,t,e,i,r,s){_o.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(Ea.x=s*_o.x-r*_o.y,Ea.y=r*_o.x+s*_o.y):Ea.copy(_o),n.copy(t),n.x+=Ea.x,n.y+=Ea.y,n.applyMatrix4(e0)}var Qu=new N,C1=new N,R1=new $t,xi=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=Qu.subVectors(i,e).cross(C1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Qu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||R1.getNormalMatrix(t),r=this.coplanarPoint(Qu).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},gs=new Eo,ac=new N,Io=class{constructor(t=new xi,e=new xi,i=new xi,r=new xi,s=new xi,o=new xi){this.planes=[t,e,i,r,s,o]}set(t,e,i,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Xi){let i=this.planes,r=t.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],h=r[5],u=r[6],f=r[7],p=r[8],g=r[9],v=r[10],m=r[11],d=r[12],T=r[13],x=r[14],_=r[15];if(i[0].setComponents(l-s,f-c,m-p,_-d).normalize(),i[1].setComponents(l+s,f+c,m+p,_+d).normalize(),i[2].setComponents(l+o,f+h,m+g,_+T).normalize(),i[3].setComponents(l-o,f-h,m-g,_-T).normalize(),i[4].setComponents(l-a,f-u,m-v,_-x).normalize(),e===Xi)i[5].setComponents(l+a,f+u,m+v,_+x).normalize();else if(e===Da)i[5].setComponents(a,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){return gs.center.set(0,0,0),gs.radius=.7071067811865476,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(ac.x=r.normal.x>0?t.max.x:t.min.x,ac.y=r.normal.y>0?t.max.y:t.min.y,ac.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(ac)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Po=class extends jn{constructor(t,e,i,r,s,o,a,l,c){super(t,e,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ha=class extends jn{constructor(t,e,i,r,s,o,a,l,c,h=xs){if(h!==xs&&h!==Ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===xs&&(i=Qr),i===void 0&&h===Ms&&(i=Ds),super(null,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:_i,this.minFilter=l!==void 0?l:_i,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new To(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,s=i.length,o;e?o=e:o=t*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let h=i[r],f=i[r+1]-h,p=(o-h)/f;return(r+p)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=e||(o.isVector2?new dt:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new N,r=[],s=[],o=[],a=new N,l=new Ue;for(let p=0;p<=t;p++){let g=p/t;r[p]=this.getTangentAt(g,new N)}s[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(oe(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(r[p],s[p])}if(e===!0){let p=Math.acos(oe(s[0].dot(s[t]),-1,1));p/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(p=-p);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Do=class extends ri{constructor(t=0,e=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new dt){let i=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Tc=class extends Do{constructor(t,e,i,r,s,o){super(t,e,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Bf(){let n=0,t=0,e=0,i=0;function r(s,o,a,l){n=s,t=a,e=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,p*=h,r(o,a,f,p)},calc:function(s){let o=s*s,a=o*s;return n+t*s+e*o+i*a}}}var lc=new N,tf=new Bf,ef=new Bf,nf=new Bf,Lo=class extends ri{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new N){let i=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(lc.subVectors(r[0],r[1]).add(r[0]),c=lc);let u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(lc.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=lc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),tf.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,m),ef.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,m),nf.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(tf.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ef.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),nf.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(tf.calc(l),ef.calc(l),nf.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new N().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function tm(n,t,e,i,r){let s=(i-t)*.5,o=(r-e)*.5,a=n*n,l=n*a;return(2*e-2*i+s+o)*l+(-3*e+3*i-2*s-o)*a+s*n+e}function I1(n,t){let e=1-n;return e*e*t}function P1(n,t){return 2*(1-n)*n*t}function D1(n,t){return n*n*t}function Ca(n,t,e,i){return I1(n,t)+P1(n,e)+D1(n,i)}function L1(n,t){let e=1-n;return e*e*e*t}function N1(n,t){let e=1-n;return 3*e*e*n*t}function U1(n,t){return 3*(1-n)*n*n*t}function O1(n,t){return n*n*n*t}function Ra(n,t,e,i,r){return L1(n,t)+N1(n,e)+U1(n,i)+O1(n,r)}var Ga=class extends ri{constructor(t=new dt,e=new dt,i=new dt,r=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new dt){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ra(t,r.x,s.x,o.x,a.x),Ra(t,r.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ec=class extends ri{constructor(t=new N,e=new N,i=new N,r=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new N){let i=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ra(t,r.x,s.x,o.x,a.x),Ra(t,r.y,s.y,o.y,a.y),Ra(t,r.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wa=class extends ri{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ac=class extends ri{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xa=class extends ri{constructor(t=new dt,e=new dt,i=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new dt){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(Ca(t,r.x,s.x,o.x),Ca(t,r.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qa=class extends ri{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){let i=e,r=this.v0,s=this.v1,o=this.v2;return i.set(Ca(t,r.x,s.x,o.x),Ca(t,r.y,s.y,o.y),Ca(t,r.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let i=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(tm(a,l.x,c.x,h.x,u.x),tm(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new dt().fromArray(r))}return this}},wc=Object.freeze({__proto__:null,ArcCurve:Tc,CatmullRomCurve3:Lo,CubicBezierCurve:Ga,CubicBezierCurve3:Ec,EllipseCurve:Do,LineCurve:Wa,LineCurve3:Ac,QuadraticBezierCurve:Xa,QuadraticBezierCurve3:qa,SplineCurve:Ya}),Cc=class extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new wc[r.type]().fromJSON(r))}return this}},Ts=class extends Cc{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Wa(this.currentPoint.clone(),new dt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let s=new Xa(this.currentPoint.clone(),new dt(t,e),new dt(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,s,o){let a=new Ga(this.currentPoint.clone(),new dt(t,e),new dt(i,r),new dt(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ya(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,r,s,o),this}absarc(t,e,i,r,s,o){return this.absellipse(t,e,i,i,r,s,o),this}ellipse(t,e,i,r,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,r,s,o,a,l),this}absellipse(t,e,i,r,s,o,a,l){let c=new Do(t,e,i,r,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var No=class n extends On{constructor(t=1,e=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],p=[],g=0,v=[],m=i/2,d=0;T(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Ge(u,3)),this.setAttribute("normal",new Ge(f,3)),this.setAttribute("uv",new Ge(p,2));function T(){let _=new N,E=new N,w=0,A=(e-t)/i;for(let I=0;I<=s;I++){let S=[],y=I/s,P=y*(e-t)+t;for(let H=0;H<=r;H++){let z=H/r,W=z*l+a,O=Math.sin(W),L=Math.cos(W);E.x=P*O,E.y=-y*i+m,E.z=P*L,u.push(E.x,E.y,E.z),_.set(O,A,L).normalize(),f.push(_.x,_.y,_.z),p.push(z,1-y),S.push(g++)}v.push(S)}for(let I=0;I<r;I++)for(let S=0;S<s;S++){let y=v[S][I],P=v[S+1][I],H=v[S+1][I+1],z=v[S][I+1];(t>0||S!==0)&&(h.push(y,P,z),w+=3),(e>0||S!==s-1)&&(h.push(P,H,z),w+=3)}c.addGroup(d,w,0),d+=w}function x(_){let E=g,w=new dt,A=new N,I=0,S=_===!0?t:e,y=_===!0?1:-1;for(let H=1;H<=r;H++)u.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),g++;let P=g;for(let H=0;H<=r;H++){let W=H/r*l+a,O=Math.cos(W),L=Math.sin(W);A.x=S*L,A.y=m*y,A.z=S*O,u.push(A.x,A.y,A.z),f.push(0,y,0),w.x=O*.5+.5,w.y=L*.5*y+.5,p.push(w.x,w.y),g++}for(let H=0;H<r;H++){let z=E+H,W=P+H;_===!0?h.push(W,W+1,z):h.push(W+1,W,z),I+=3}c.addGroup(d,I,_===!0?1:2),d+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Es=class extends Ts{constructor(t){super(t),this.uuid=xr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new Ts().fromJSON(r))}return this}},hf=class{static triangulate(t,e,i=2){let r=e&&e.length,s=r?e[0]*i:t.length,o=n0(t,0,s,i,!0),a=[];if(!o||o.next===o.prev)return a;let l,c,h,u,f,p,g;if(r&&(o=z1(t,e,o,i)),t.length>80*i){l=h=t[0],c=u=t[1];for(let v=i;v<s;v+=i)f=t[v],p=t[v+1],f<l&&(l=f),p<c&&(c=p),f>h&&(h=f),p>u&&(u=p);g=Math.max(h-l,u-c),g=g!==0?32767/g:0}return Ka(o,a,i,l,c,g,0),a}};function n0(n,t,e,i,r){let s,o;if(r===$1(n,t,e,i)>0)for(s=t;s<e;s+=i)o=em(s,n[s],n[s+1],o);else for(s=e-i;s>=t;s-=i)o=em(s,n[s],n[s+1],o);return o&&Ph(o,o.next)&&(Ja(o),o=o.next),o}function As(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ph(e,e.next)||Ke(e.prev,e,e.next)===0)){if(Ja(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ka(n,t,e,i,r,s,o){if(!n)return;!o&&s&&q1(n,i,r,s);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,s?B1(n,i,r,s):F1(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Ja(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=V1(As(n),t,e),Ka(n,t,e,i,r,s,2)):o===2&&k1(n,t,e,i,r,s):Ka(As(n),t,e,i,r,s,1);break}}}function F1(n){let t=n.prev,e=n,i=n.next;if(Ke(t,e,i)>=0)return!1;let r=t.x,s=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=r<s?r<o?r:o:s<o?s:o,u=a<l?a<c?a:c:l<c?l:c,f=r>s?r>o?r:o:s>o?s:o,p=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=p&&yo(r,a,s,l,o,c,g.x,g.y)&&Ke(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function B1(n,t,e,i){let r=n.prev,s=n,o=n.next;if(Ke(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,h=r.y,u=s.y,f=o.y,p=a<l?a<c?a:c:l<c?l:c,g=h<u?h<f?h:f:u<f?u:f,v=a>l?a>c?a:c:l>c?l:c,m=h>u?h>f?h:f:u>f?u:f,d=uf(p,g,t,e,i),T=uf(v,m,t,e,i),x=n.prevZ,_=n.nextZ;for(;x&&x.z>=d&&_&&_.z<=T;){if(x.x>=p&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&yo(a,h,l,u,c,f,x.x,x.y)&&Ke(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&yo(a,h,l,u,c,f,_.x,_.y)&&Ke(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=d;){if(x.x>=p&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&yo(a,h,l,u,c,f,x.x,x.y)&&Ke(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=T;){if(_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&yo(a,h,l,u,c,f,_.x,_.y)&&Ke(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function V1(n,t,e){let i=n;do{let r=i.prev,s=i.next.next;!Ph(r,s)&&i0(r,i,i.next,s)&&Za(r,s)&&Za(s,r)&&(t.push(r.i/e|0),t.push(i.i/e|0),t.push(s.i/e|0),Ja(i),Ja(i.next),i=n=s),i=i.next}while(i!==n);return As(i)}function k1(n,t,e,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Z1(o,a)){let l=r0(o,a);o=As(o,o.next),l=As(l,l.next),Ka(o,t,e,i,r,s,0),Ka(l,t,e,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function z1(n,t,e,i){let r=[],s,o,a,l,c;for(s=0,o=t.length;s<o;s++)a=t[s]*i,l=s<o-1?t[s+1]*i:n.length,c=n0(n,a,l,i,!1),c===c.next&&(c.steiner=!0),r.push(K1(c));for(r.sort(H1),s=0;s<r.length;s++)e=G1(r[s],e);return e}function H1(n,t){return n.x-t.x}function G1(n,t){let e=W1(n,t);if(!e)return t;let i=r0(e,n);return As(i,i.next),As(e,e.next)}function W1(n,t){let e=t,i=-1/0,r,s=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=s&&f>i&&(i=f,r=e.x<e.next.x?e:e.next,f===s))return r}e=e.next}while(e!==t);if(!r)return null;let a=r,l=r.x,c=r.y,h=1/0,u;e=r;do s>=e.x&&e.x>=l&&s!==e.x&&yo(o<c?s:i,o,l,c,o<c?i:s,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(s-e.x),Za(e,n)&&(u<h||u===h&&(e.x>r.x||e.x===r.x&&X1(r,e)))&&(r=e,h=u)),e=e.next;while(e!==a);return r}function X1(n,t){return Ke(n.prev,n,t.prev)<0&&Ke(t.next,n,n.next)<0}function q1(n,t,e,i){let r=n;do r.z===0&&(r.z=uf(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Y1(r)}function Y1(n){let t,e,i,r,s,o,a,l,c=1;do{for(e=n,n=null,s=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(r=e,e=e.nextZ,a--):(r=i,i=i.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;e=i}s.nextZ=null,c*=2}while(o>1);return n}function uf(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function K1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function yo(n,t,e,i,r,s,o,a){return(r-o)*(t-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(i-a)}function Z1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!J1(n,t)&&(Za(n,t)&&Za(t,n)&&j1(n,t)&&(Ke(n.prev,n,t.prev)||Ke(n,t.prev,t))||Ph(n,t)&&Ke(n.prev,n,n.next)>0&&Ke(t.prev,t,t.next)>0)}function Ke(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ph(n,t){return n.x===t.x&&n.y===t.y}function i0(n,t,e,i){let r=hc(Ke(n,t,e)),s=hc(Ke(n,t,i)),o=hc(Ke(e,i,n)),a=hc(Ke(e,i,t));return!!(r!==s&&o!==a||r===0&&cc(n,e,t)||s===0&&cc(n,i,t)||o===0&&cc(e,n,i)||a===0&&cc(e,t,i))}function cc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function hc(n){return n>0?1:n<0?-1:0}function J1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&i0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Za(n,t){return Ke(n.prev,n,n.next)<0?Ke(n,t,n.next)>=0&&Ke(n,n.prev,t)>=0:Ke(n,t,n.prev)<0||Ke(n,n.next,t)<0}function j1(n,t){let e=n,i=!1,r=(n.x+t.x)/2,s=(n.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function r0(n,t){let e=new ff(n.i,n.x,n.y),i=new ff(t.i,t.x,t.y),r=n.next,s=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,s.next=i,i.prev=s,i}function em(n,t,e,i){let r=new ff(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Ja(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ff(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function $1(n,t,e,i){let r=0;for(let s=t,o=e-i;s<e;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var bo=class n{static area(t){let e=t.length,i=0;for(let r=e-1,s=0;s<e;r=s++)i+=t[r].x*t[s].y-t[s].x*t[r].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],r=[],s=[];nm(t),im(i,t);let o=t.length;e.forEach(nm);for(let l=0;l<e.length;l++)r.push(o),o+=e[l].length,im(i,e[l]);let a=hf.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function nm(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function im(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ws=class n extends On{constructor(t=new Es([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,r=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ge(r,3)),this.setAttribute("uv",new Ge(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,T=e.UVGenerator!==void 0?e.UVGenerator:Q1,x,_=!1,E,w,A,I;d&&(x=d.getSpacedPoints(h),_=!0,f=!1,E=d.computeFrenetFrames(h,!1),w=new N,A=new N,I=new N),f||(m=0,p=0,g=0,v=0);let S=a.extractPoints(c),y=S.shape,P=S.holes;if(!bo.isClockWise(y)){y=y.reverse();for(let at=0,st=P.length;at<st;at++){let R=P[at];bo.isClockWise(R)&&(P[at]=R.reverse())}}let z=bo.triangulateShape(y,P),W=y;for(let at=0,st=P.length;at<st;at++){let R=P[at];y=y.concat(R)}function O(at,st,R){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(st,R)}let L=y.length,k=z.length;function U(at,st,R){let Ut,lt,At,pt=at.x-st.x,Wt=at.y-st.y,Mt=R.x-at.x,C=R.y-at.y,M=pt*pt+Wt*Wt,G=pt*C-Wt*Mt;if(Math.abs(G)>Number.EPSILON){let $=Math.sqrt(M),rt=Math.sqrt(Mt*Mt+C*C),Q=st.x-Wt/$,Nt=st.y+pt/$,xt=R.x-C/rt,Et=R.y+Mt/rt,ce=((xt-Q)*C-(Et-Nt)*Mt)/(pt*C-Wt*Mt);Ut=Q+pt*ce-at.x,lt=Nt+Wt*ce-at.y;let ut=Ut*Ut+lt*lt;if(ut<=2)return new dt(Ut,lt);At=Math.sqrt(ut/2)}else{let $=!1;pt>Number.EPSILON?Mt>Number.EPSILON&&($=!0):pt<-Number.EPSILON?Mt<-Number.EPSILON&&($=!0):Math.sign(Wt)===Math.sign(C)&&($=!0),$?(Ut=-Wt,lt=pt,At=Math.sqrt(M)):(Ut=pt,lt=Wt,At=Math.sqrt(M/2))}return new dt(Ut/At,lt/At)}let K=[];for(let at=0,st=W.length,R=st-1,Ut=at+1;at<st;at++,R++,Ut++)R===st&&(R=0),Ut===st&&(Ut=0),K[at]=U(W[at],W[R],W[Ut]);let ot=[],ht,Dt=K.concat();for(let at=0,st=P.length;at<st;at++){let R=P[at];ht=[];for(let Ut=0,lt=R.length,At=lt-1,pt=Ut+1;Ut<lt;Ut++,At++,pt++)At===lt&&(At=0),pt===lt&&(pt=0),ht[Ut]=U(R[Ut],R[At],R[pt]);ot.push(ht),Dt=Dt.concat(ht)}for(let at=0;at<m;at++){let st=at/m,R=p*Math.cos(st*Math.PI/2),Ut=g*Math.sin(st*Math.PI/2)+v;for(let lt=0,At=W.length;lt<At;lt++){let pt=O(W[lt],K[lt],Ut);gt(pt.x,pt.y,-R)}for(let lt=0,At=P.length;lt<At;lt++){let pt=P[lt];ht=ot[lt];for(let Wt=0,Mt=pt.length;Wt<Mt;Wt++){let C=O(pt[Wt],ht[Wt],Ut);gt(C.x,C.y,-R)}}}let ie=g+v;for(let at=0;at<L;at++){let st=f?O(y[at],Dt[at],ie):y[at];_?(A.copy(E.normals[0]).multiplyScalar(st.x),w.copy(E.binormals[0]).multiplyScalar(st.y),I.copy(x[0]).add(A).add(w),gt(I.x,I.y,I.z)):gt(st.x,st.y,0)}for(let at=1;at<=h;at++)for(let st=0;st<L;st++){let R=f?O(y[st],Dt[st],ie):y[st];_?(A.copy(E.normals[at]).multiplyScalar(R.x),w.copy(E.binormals[at]).multiplyScalar(R.y),I.copy(x[at]).add(A).add(w),gt(I.x,I.y,I.z)):gt(R.x,R.y,u/h*at)}for(let at=m-1;at>=0;at--){let st=at/m,R=p*Math.cos(st*Math.PI/2),Ut=g*Math.sin(st*Math.PI/2)+v;for(let lt=0,At=W.length;lt<At;lt++){let pt=O(W[lt],K[lt],Ut);gt(pt.x,pt.y,u+R)}for(let lt=0,At=P.length;lt<At;lt++){let pt=P[lt];ht=ot[lt];for(let Wt=0,Mt=pt.length;Wt<Mt;Wt++){let C=O(pt[Wt],ht[Wt],Ut);_?gt(C.x,C.y+x[h-1].y,x[h-1].x+R):gt(C.x,C.y,u+R)}}}j(),mt();function j(){let at=r.length/3;if(f){let st=0,R=L*st;for(let Ut=0;Ut<k;Ut++){let lt=z[Ut];kt(lt[2]+R,lt[1]+R,lt[0]+R)}st=h+m*2,R=L*st;for(let Ut=0;Ut<k;Ut++){let lt=z[Ut];kt(lt[0]+R,lt[1]+R,lt[2]+R)}}else{for(let st=0;st<k;st++){let R=z[st];kt(R[2],R[1],R[0])}for(let st=0;st<k;st++){let R=z[st];kt(R[0]+L*h,R[1]+L*h,R[2]+L*h)}}i.addGroup(at,r.length/3-at,0)}function mt(){let at=r.length/3,st=0;Pt(W,st),st+=W.length;for(let R=0,Ut=P.length;R<Ut;R++){let lt=P[R];Pt(lt,st),st+=lt.length}i.addGroup(at,r.length/3-at,1)}function Pt(at,st){let R=at.length;for(;--R>=0;){let Ut=R,lt=R-1;lt<0&&(lt=at.length-1);for(let At=0,pt=h+m*2;At<pt;At++){let Wt=L*At,Mt=L*(At+1),C=st+Ut+Wt,M=st+lt+Wt,G=st+lt+Mt,$=st+Ut+Mt;de(C,M,G,$)}}}function gt(at,st,R){l.push(at),l.push(st),l.push(R)}function kt(at,st,R){Ot(at),Ot(st),Ot(R);let Ut=r.length/3,lt=T.generateTopUV(i,r,Ut-3,Ut-2,Ut-1);Me(lt[0]),Me(lt[1]),Me(lt[2])}function de(at,st,R,Ut){Ot(at),Ot(st),Ot(Ut),Ot(st),Ot(R),Ot(Ut);let lt=r.length/3,At=T.generateSideWallUV(i,r,lt-6,lt-3,lt-2,lt-1);Me(At[0]),Me(At[1]),Me(At[3]),Me(At[1]),Me(At[2]),Me(At[3])}function Ot(at){r.push(l[at*3+0]),r.push(l[at*3+1]),r.push(l[at*3+2])}function Me(at){s.push(at.x),s.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return tv(e,i,t)}static fromJSON(t,e){let i=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];i.push(a)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new wc[r.type]().fromJSON(r)),new n(i,t.options)}},Q1={generateTopUV:function(n,t,e,i,r){let s=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[r*3],h=t[r*3+1];return[new dt(s,o),new dt(a,l),new dt(c,h)]},generateSideWallUV:function(n,t,e,i,r,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[r*3],p=t[r*3+1],g=t[r*3+2],v=t[s*3],m=t[s*3+1],d=t[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new dt(o,1-l),new dt(c,1-u),new dt(f,1-g),new dt(v,1-d)]:[new dt(a,1-l),new dt(h,1-u),new dt(p,1-g),new dt(m,1-d)]}};function tv(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Cs=class n extends On{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,u=t/a,f=e/l,p=[],g=[],v=[],m=[];for(let d=0;d<h;d++){let T=d*f-o;for(let x=0;x<c;x++){let _=x*u-s;g.push(_,-T,0),v.push(0,0,1),m.push(x/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let T=0;T<a;T++){let x=T+c*d,_=T+c*(d+1),E=T+1+c*(d+1),w=T+1+c*d;p.push(x,_,w),p.push(_,E,w)}this.setIndex(p),this.setAttribute("position",new Ge(g,3)),this.setAttribute("normal",new Ge(v,3)),this.setAttribute("uv",new Ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var ja=class n extends On{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new N,f=new N,p=[],g=[],v=[],m=[];for(let d=0;d<=i;d++){let T=[],x=d/i,_=0;d===0&&o===0?_=.5/e:d===i&&l===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let w=E/e;u.x=-t*Math.cos(r+w*s)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(r+w*s)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(w+_,1-x),T.push(c++)}h.push(T)}for(let d=0;d<i;d++)for(let T=0;T<e;T++){let x=h[d][T+1],_=h[d][T],E=h[d+1][T],w=h[d+1][T+1];(d!==0||o>0)&&p.push(x,_,w),(d!==i-1||l<Math.PI)&&p.push(_,E,w)}this.setIndex(p),this.setAttribute("position",new Ge(g,3)),this.setAttribute("normal",new Ge(v,3)),this.setAttribute("uv",new Ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var $a=class n extends On{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],l=[],c=[],h=new N,u=new N,f=new N;for(let p=0;p<=i;p++)for(let g=0;g<=r;g++){let v=g/r*s,m=p/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=r;g++){let v=(r+1)*p+g-1,m=(r+1)*(p-1)+g-1,d=(r+1)*(p-1)+g,T=(r+1)*p+g;o.push(v,m,T),o.push(m,d,T)}this.setIndex(o),this.setAttribute("position",new Ge(a,3)),this.setAttribute("normal",new Ge(l,3)),this.setAttribute("uv",new Ge(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Qa=class n extends On{constructor(t=new qa(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:r,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,c=new dt,h=new N,u=[],f=[],p=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Ge(u,3)),this.setAttribute("normal",new Ge(f,3)),this.setAttribute("uv",new Ge(p,2));function v(){for(let x=0;x<e;x++)m(x);m(s===!1?e:0),T(),d()}function m(x){h=t.getPointAt(x/e,h);let _=o.normals[x],E=o.binormals[x];for(let w=0;w<=r;w++){let A=w/r*Math.PI*2,I=Math.sin(A),S=-Math.cos(A);l.x=S*_.x+I*E.x,l.y=S*_.y+I*E.y,l.z=S*_.z+I*E.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function d(){for(let x=1;x<=e;x++)for(let _=1;_<=r;_++){let E=(r+1)*(x-1)+(_-1),w=(r+1)*x+(_-1),A=(r+1)*x+_,I=(r+1)*(x-1)+_;g.push(E,w,I),g.push(w,A,I)}}function T(){for(let x=0;x<=e;x++)for(let _=0;_<=r;_++)c.x=x/e,c.y=_/r,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new wc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Mi=class extends br{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lf,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Rc=class extends br{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ic=class extends br{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function uc(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ev(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Rs=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=e[++i],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Pc=class extends Rs{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:of,endingEnd:of}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case af:s=t,a=2*e-i;break;case lf:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case af:o=t,l=2*i-e;break;case lf:o=1,l=i+r[1]-r[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(i-e)/(r-e),v=g*g,m=v*g,d=-f*m+2*f*v-f*g,T=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,x=(-1-p)*m+(1.5+p)*v+.5*g,_=p*m-p*v;for(let E=0;E!==a;++E)s[E]=d*o[h+E]+T*o[c+E]+x*o[l+E]+_*o[u+E];return s}},Dc=class extends Rs{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(r-e),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}},Lc=class extends Rs{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},bi=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=uc(e,this.TimeBufferType),this.values=uc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:uc(t.times,Array),values:uc(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ia:e=this.InterpolantFactoryMethodDiscrete;break;case gc:e=this.InterpolantFactoryMethodLinear;break;case fc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ia;case this.InterpolantFactoryMethodLinear:return gc;case this.InterpolantFactoryMethodSmooth:return fc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t}return this}trim(t,e){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&ev(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===fc,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(r)l=!0;else{let u=a*i,f=u-i,p=u+i;for(let g=0;g!==i;++g){let v=e[u+g];if(v!==e[f+g]||v!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let p=0;p!==i;++p)e[f+p]=e[u+p]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};bi.prototype.TimeBufferType=Float32Array;bi.prototype.ValueBufferType=Float32Array;bi.prototype.DefaultInterpolation=gc;var Jr=class extends bi{constructor(t,e,i){super(t,e,i)}};Jr.prototype.ValueTypeName="bool";Jr.prototype.ValueBufferType=Array;Jr.prototype.DefaultInterpolation=Ia;Jr.prototype.InterpolantFactoryMethodLinear=void 0;Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Nc=class extends bi{};Nc.prototype.ValueTypeName="color";var Uc=class extends bi{};Uc.prototype.ValueTypeName="number";var Oc=class extends Rs{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(r-e),c=t*a;for(let h=c+a;c!==h;c+=4)Wn.slerpFlat(s,0,o,c-a,o,c,l);return s}},tl=class extends bi{InterpolantFactoryMethodLinear(t){return new Oc(this.times,this.values,this.getValueSize(),t)}};tl.prototype.ValueTypeName="quaternion";tl.prototype.InterpolantFactoryMethodSmooth=void 0;var jr=class extends bi{constructor(t,e,i){super(t,e,i)}};jr.prototype.ValueTypeName="string";jr.prototype.ValueBufferType=Array;jr.prototype.DefaultInterpolation=Ia;jr.prototype.InterpolantFactoryMethodLinear=void 0;jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fc=class extends bi{};Fc.prototype.ValueTypeName="vector";var Bc=class{constructor(t,e,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},s0=new Bc,Vc=class{constructor(t){this.manager=t!==void 0?t:s0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Vc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Uo=class extends Sn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},el=class extends Uo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},rf=new Ue,rm=new N,sm=new N,kc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Io,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;rm.setFromMatrixPosition(t.matrixWorld),e.position.copy(rm),sm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sm),e.updateMatrixWorld(),rf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rf),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(rf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var om=new Ue,wa=new N,sf=new N,df=class extends kc{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new dt(4,2),this._viewportCount=6,this._viewports=[new Ie(2,1,1,1),new Ie(0,1,1,1),new Ie(3,1,1,1),new Ie(1,1,1,1),new Ie(3,0,1,1),new Ie(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),wa.setFromMatrixPosition(t.matrixWorld),i.position.copy(wa),sf.copy(i.position),sf.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(sf),i.updateMatrixWorld(),r.makeTranslation(-wa.x,-wa.y,-wa.z),om.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(om)}},nl=class extends Uo{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new df}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},il=class extends Ba{constructor(t=-1,e=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,o=i+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},pf=class extends kc{constructor(){super(new il(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Oo=class extends Uo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new pf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var zc=class extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}};var Vf="\\[\\]\\.:\\/",nv=new RegExp("["+Vf+"]","g"),kf="[^"+Vf+"]",iv="[^"+Vf.replace("\\.","")+"]",rv=/((?:WC+[\/:])*)/.source.replace("WC",kf),sv=/(WCOD+)?/.source.replace("WCOD",iv),ov=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kf),av=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kf),lv=new RegExp("^"+rv+sv+ov+av+"$"),cv=["material","materials","bones","map"],mf=class{constructor(t,e,i){let r=i||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},He=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nv,"")}static parseTrackName(t){let e=lv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);cv.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=mf;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zb=new Float32Array(1);var am=new Ue,rl=class{constructor(t,e,i=0,r=1/0){this.ray=new Ua(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new Ao,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return am.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(am),this}intersectObject(t,e=!0,i=[]){return gf(t,this,i,e),i.sort(lm),i}intersectObjects(t,e=!0,i=[]){for(let r=0,s=t.length;r<s;r++)gf(t[r],this,i,e);return i.sort(lm),i}};function lm(n,t){return n.distance-t.distance}function gf(n,t,e,i){let r=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)gf(s[o],t,e,!0)}}function zf(n,t,e,i){let r=hv(i);switch(e){case Af:return n*t;case Cf:return n*t;case Rf:return n*t*2;case If:return n*t/r.components*r.byteLength;case nh:return n*t/r.components*r.byteLength;case Pf:return n*t*2/r.components*r.byteLength;case ih:return n*t*2/r.components*r.byteLength;case wf:return n*t*3/r.components*r.byteLength;case Ti:return n*t*4/r.components*r.byteLength;case rh:return n*t*4/r.components*r.byteLength;case ll:case cl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case hl:case ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case oh:case lh:return Math.max(n,16)*Math.max(t,8)/4;case sh:case ah:return Math.max(n,8)*Math.max(t,8)/2;case ch:case hh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case uh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ph:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case mh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case gh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case vh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case xh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case _h:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case yh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Mh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case bh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Sh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Th:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Eh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case fl:case Ah:case wh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Df:case Ch:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Rh:case Ih:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hv(n){switch(n){case Ji:case Sf:return{byteLength:1,components:1};case Fo:case Tf:case Bo:return{byteLength:2,components:1};case th:case eh:return{byteLength:2,components:4};case Qr:case Qc:case ji:return{byteLength:4,components:1};case Ef:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"174"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="174");function R0(){let n=null,t=!1,e=null,i=null;function r(s,o){e(s,o),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function gv(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let v=u[p];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var vv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xv=`#ifdef USE_ALPHAHASH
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
#endif`,_v=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sv=`#ifdef USE_AOMAP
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
#endif`,Tv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ev=`#ifdef USE_BATCHING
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
#endif`,Av=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Iv=`#ifdef USE_IRIDESCENCE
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
#endif`,Pv=`#ifdef USE_BUMPMAP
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
#endif`,Dv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ov=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,kv=`#define PI 3.141592653589793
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
} // validated`,zv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hv=`vec3 transformedNormal = objectNormal;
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
#endif`,Gv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zv=`#ifdef USE_ENVMAP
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
#endif`,Jv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jv=`#ifdef USE_ENVMAP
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
#endif`,$v=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qv=`#ifdef USE_ENVMAP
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
#endif`,tx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ex=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ix=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rx=`#ifdef USE_GRADIENTMAP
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
}`,sx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ox=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lx=`uniform bool receiveShadow;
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
#endif`,cx=`#ifdef USE_ENVMAP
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
#endif`,hx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,px=`PhysicalMaterial material;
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
#endif`,mx=`struct PhysicalMaterial {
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
}`,gx=`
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
#endif`,vx=`#if defined( RE_IndirectDiffuse )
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
#endif`,xx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_x=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ex=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ax=`#if defined( USE_POINTS_UV )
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
#endif`,wx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ix=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Px=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dx=`#ifdef USE_MORPHTARGETS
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
#endif`,Lx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ux=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vx=`#ifdef USE_NORMALMAP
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
#endif`,kx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$x=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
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
#endif`,Qx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,e_=`float getShadowMask() {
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
}`,n_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i_=`#ifdef USE_SKINNING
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
#endif`,r_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,s_=`#ifdef USE_SKINNING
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
#endif`,o_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,h_=`#ifdef USE_TRANSMISSION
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
#endif`,u_=`#ifdef USE_TRANSMISSION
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
#endif`,f_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,g_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v_=`uniform sampler2D t2D;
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
}`,x_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,__=`#ifdef ENVMAP_TYPE_CUBE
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
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b_=`#include <common>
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
}`,S_=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,T_=`#define DISTANCE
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
}`,E_=`#define DISTANCE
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
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,w_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C_=`uniform float scale;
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
}`,R_=`uniform vec3 diffuse;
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
}`,I_=`#include <common>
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
}`,P_=`uniform vec3 diffuse;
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
}`,D_=`#define LAMBERT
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
}`,L_=`#define LAMBERT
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
}`,N_=`#define MATCAP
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
}`,U_=`#define MATCAP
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
}`,O_=`#define NORMAL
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
}`,F_=`#define NORMAL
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
}`,B_=`#define PHONG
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
}`,V_=`#define PHONG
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
}`,k_=`#define STANDARD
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
}`,z_=`#define STANDARD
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
}`,H_=`#define TOON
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
}`,G_=`#define TOON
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
}`,W_=`uniform float size;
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
}`,X_=`uniform vec3 diffuse;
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
}`,q_=`#include <common>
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
}`,Y_=`uniform vec3 color;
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
}`,K_=`uniform float rotation;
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
}`,Z_=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:vv,alphahash_pars_fragment:xv,alphamap_fragment:_v,alphamap_pars_fragment:yv,alphatest_fragment:Mv,alphatest_pars_fragment:bv,aomap_fragment:Sv,aomap_pars_fragment:Tv,batching_pars_vertex:Ev,batching_vertex:Av,begin_vertex:wv,beginnormal_vertex:Cv,bsdfs:Rv,iridescence_fragment:Iv,bumpmap_pars_fragment:Pv,clipping_planes_fragment:Dv,clipping_planes_pars_fragment:Lv,clipping_planes_pars_vertex:Nv,clipping_planes_vertex:Uv,color_fragment:Ov,color_pars_fragment:Fv,color_pars_vertex:Bv,color_vertex:Vv,common:kv,cube_uv_reflection_fragment:zv,defaultnormal_vertex:Hv,displacementmap_pars_vertex:Gv,displacementmap_vertex:Wv,emissivemap_fragment:Xv,emissivemap_pars_fragment:qv,colorspace_fragment:Yv,colorspace_pars_fragment:Kv,envmap_fragment:Zv,envmap_common_pars_fragment:Jv,envmap_pars_fragment:jv,envmap_pars_vertex:$v,envmap_physical_pars_fragment:cx,envmap_vertex:Qv,fog_vertex:tx,fog_pars_vertex:ex,fog_fragment:nx,fog_pars_fragment:ix,gradientmap_pars_fragment:rx,lightmap_pars_fragment:sx,lights_lambert_fragment:ox,lights_lambert_pars_fragment:ax,lights_pars_begin:lx,lights_toon_fragment:hx,lights_toon_pars_fragment:ux,lights_phong_fragment:fx,lights_phong_pars_fragment:dx,lights_physical_fragment:px,lights_physical_pars_fragment:mx,lights_fragment_begin:gx,lights_fragment_maps:vx,lights_fragment_end:xx,logdepthbuf_fragment:_x,logdepthbuf_pars_fragment:yx,logdepthbuf_pars_vertex:Mx,logdepthbuf_vertex:bx,map_fragment:Sx,map_pars_fragment:Tx,map_particle_fragment:Ex,map_particle_pars_fragment:Ax,metalnessmap_fragment:wx,metalnessmap_pars_fragment:Cx,morphinstance_vertex:Rx,morphcolor_vertex:Ix,morphnormal_vertex:Px,morphtarget_pars_vertex:Dx,morphtarget_vertex:Lx,normal_fragment_begin:Nx,normal_fragment_maps:Ux,normal_pars_fragment:Ox,normal_pars_vertex:Fx,normal_vertex:Bx,normalmap_pars_fragment:Vx,clearcoat_normal_fragment_begin:kx,clearcoat_normal_fragment_maps:zx,clearcoat_pars_fragment:Hx,iridescence_pars_fragment:Gx,opaque_fragment:Wx,packing:Xx,premultiplied_alpha_fragment:qx,project_vertex:Yx,dithering_fragment:Kx,dithering_pars_fragment:Zx,roughnessmap_fragment:Jx,roughnessmap_pars_fragment:jx,shadowmap_pars_fragment:$x,shadowmap_pars_vertex:Qx,shadowmap_vertex:t_,shadowmask_pars_fragment:e_,skinbase_vertex:n_,skinning_pars_vertex:i_,skinning_vertex:r_,skinnormal_vertex:s_,specularmap_fragment:o_,specularmap_pars_fragment:a_,tonemapping_fragment:l_,tonemapping_pars_fragment:c_,transmission_fragment:h_,transmission_pars_fragment:u_,uv_pars_fragment:f_,uv_pars_vertex:d_,uv_vertex:p_,worldpos_vertex:m_,background_vert:g_,background_frag:v_,backgroundCube_vert:x_,backgroundCube_frag:__,cube_vert:y_,cube_frag:M_,depth_vert:b_,depth_frag:S_,distanceRGBA_vert:T_,distanceRGBA_frag:E_,equirect_vert:A_,equirect_frag:w_,linedashed_vert:C_,linedashed_frag:R_,meshbasic_vert:I_,meshbasic_frag:P_,meshlambert_vert:D_,meshlambert_frag:L_,meshmatcap_vert:N_,meshmatcap_frag:U_,meshnormal_vert:O_,meshnormal_frag:F_,meshphong_vert:B_,meshphong_frag:V_,meshphysical_vert:k_,meshphysical_frag:z_,meshtoon_vert:H_,meshtoon_frag:G_,points_vert:W_,points_frag:X_,shadow_vert:q_,shadow_frag:Y_,sprite_vert:K_,sprite_frag:Z_},vt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},$i={basic:{uniforms:Fn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:Fn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new re(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:Fn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:Fn([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:Fn([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new re(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:Fn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:Fn([vt.points,vt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:Fn([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:Fn([vt.common,vt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:Fn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:Fn([vt.sprite,vt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:Fn([vt.common,vt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:Fn([vt.lights,vt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};$i.physical={uniforms:Fn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var Dh={r:0,b:0,g:0},Ns=new Ui,J_=new Ue;function j_(n,t,e,i,r,s,o){let a=new re(0),l=s===!0?0:1,c,h,u=null,f=0,p=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function v(x){let _=!1,E=g(x);E===null?d(a,l):E&&E.isColor&&(d(E,1),_=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,_){let E=g(_);E&&(E.isCubeTexture||E.mapping===ol)?(h===void 0&&(h=new Oe(new yi(1,1,1),new Oi({name:"BackgroundCubeMaterial",uniforms:Ls($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Ns.copy(_.backgroundRotation),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(J_.makeRotationFromEuler(Ns)),h.material.toneMapped=me.getTransfer(E.colorSpace)!==Pe,(u!==E||f!==E.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=E,f=E.version,p=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Oe(new Cs(2,2),new Oi({name:"BackgroundMaterial",uniforms:Ls($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:yr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=me.getTransfer(E.colorSpace)!==Pe,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||f!==E.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=E,f=E.version,p=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function d(x,_){x.getRGB(Dh,Ff(n)),i.buffers.color.setClear(Dh.r,Dh.g,Dh.b,_,o)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),l=_,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,d(a,l)},render:v,addToRenderList:m,dispose:T}}function $_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(y,P,H,z,W){let O=!1,L=u(z,H,P);s!==L&&(s=L,c(s.object)),O=p(y,z,H,W),O&&g(y,z,H,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,_(y,P,H,z),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,P,H){let z=H.wireframe===!0,W=i[y.id];W===void 0&&(W={},i[y.id]=W);let O=W[P.id];O===void 0&&(O={},W[P.id]=O);let L=O[z];return L===void 0&&(L=f(l()),O[z]=L),L}function f(y){let P=[],H=[],z=[];for(let W=0;W<e;W++)P[W]=0,H[W]=0,z[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:H,attributeDivisors:z,object:y,attributes:{},index:null}}function p(y,P,H,z){let W=s.attributes,O=P.attributes,L=0,k=H.getAttributes();for(let U in k)if(k[U].location>=0){let ot=W[U],ht=O[U];if(ht===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(ht=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(ht=y.instanceColor)),ot===void 0||ot.attribute!==ht||ht&&ot.data!==ht.data)return!0;L++}return s.attributesNum!==L||s.index!==z}function g(y,P,H,z){let W={},O=P.attributes,L=0,k=H.getAttributes();for(let U in k)if(k[U].location>=0){let ot=O[U];ot===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(ot=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(ot=y.instanceColor));let ht={};ht.attribute=ot,ot&&ot.data&&(ht.data=ot.data),W[U]=ht,L++}s.attributes=W,s.attributesNum=L,s.index=z}function v(){let y=s.newAttributes;for(let P=0,H=y.length;P<H;P++)y[P]=0}function m(y){d(y,0)}function d(y,P){let H=s.newAttributes,z=s.enabledAttributes,W=s.attributeDivisors;H[y]=1,z[y]===0&&(n.enableVertexAttribArray(y),z[y]=1),W[y]!==P&&(n.vertexAttribDivisor(y,P),W[y]=P)}function T(){let y=s.newAttributes,P=s.enabledAttributes;for(let H=0,z=P.length;H<z;H++)P[H]!==y[H]&&(n.disableVertexAttribArray(H),P[H]=0)}function x(y,P,H,z,W,O,L){L===!0?n.vertexAttribIPointer(y,P,H,W,O):n.vertexAttribPointer(y,P,H,z,W,O)}function _(y,P,H,z){v();let W=z.attributes,O=H.getAttributes(),L=P.defaultAttributeValues;for(let k in O){let U=O[k];if(U.location>=0){let K=W[k];if(K===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(K=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(K=y.instanceColor)),K!==void 0){let ot=K.normalized,ht=K.itemSize,Dt=t.get(K);if(Dt===void 0)continue;let ie=Dt.buffer,j=Dt.type,mt=Dt.bytesPerElement,Pt=j===n.INT||j===n.UNSIGNED_INT||K.gpuType===Qc;if(K.isInterleavedBufferAttribute){let gt=K.data,kt=gt.stride,de=K.offset;if(gt.isInstancedInterleavedBuffer){for(let Ot=0;Ot<U.locationSize;Ot++)d(U.location+Ot,gt.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Ot=0;Ot<U.locationSize;Ot++)m(U.location+Ot);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let Ot=0;Ot<U.locationSize;Ot++)x(U.location+Ot,ht/U.locationSize,j,ot,kt*mt,(de+ht/U.locationSize*Ot)*mt,Pt)}else{if(K.isInstancedBufferAttribute){for(let gt=0;gt<U.locationSize;gt++)d(U.location+gt,K.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let gt=0;gt<U.locationSize;gt++)m(U.location+gt);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let gt=0;gt<U.locationSize;gt++)x(U.location+gt,ht/U.locationSize,j,ot,ht*mt,ht/U.locationSize*gt*mt,Pt)}}else if(L!==void 0){let ot=L[k];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(U.location,ot);break;case 3:n.vertexAttrib3fv(U.location,ot);break;case 4:n.vertexAttrib4fv(U.location,ot);break;default:n.vertexAttrib1fv(U.location,ot)}}}}T()}function E(){I();for(let y in i){let P=i[y];for(let H in P){let z=P[H];for(let W in z)h(z[W].object),delete z[W];delete P[H]}delete i[y]}}function w(y){if(i[y.id]===void 0)return;let P=i[y.id];for(let H in P){let z=P[H];for(let W in z)h(z[W].object),delete z[W];delete P[H]}delete i[y.id]}function A(y){for(let P in i){let H=i[P];if(H[y.id]===void 0)continue;let z=H[y.id];for(let W in z)h(z[W].object),delete z[W];delete H[y.id]}}function I(){S(),o=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:I,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:T}}function Q_(n,t,e){let i;function r(c){i=c}function s(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,i,1)}function l(c,h,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ty(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==Ti&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let I=A===Bo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Ji&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ji&&!I)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:T,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:E,maxSamples:w}}function ey(n){let t=this,e=null,i=0,r=!1,s=!1,o=new xi,a=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||r;return r=f,i=u.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,d=n.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{let T=s?0:i,x=T*4,_=d.clippingState||null;l.value=_,_=h(g,f,x,p);for(let E=0;E!==x;++E)_[E]=e[E];d.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,p,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let d=p+v*4,T=f.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<d)&&(m=new Float32Array(d));for(let x=0,_=p;x!==v;++x,_+=4)o.copy(u[x]).applyMatrix4(T,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function ny(n){let t=new WeakMap;function e(o,a){return a===Jc?o.mapping=Is:a===jc&&(o.mapping=Ps),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Jc||a===jc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Sc(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var ko=4,o0=[.125,.215,.35,.446,.526,.582],Fs=20,Hf=new il,a0=new re,Gf=null,Wf=0,Xf=0,qf=!1,Os=(1+Math.sqrt(5))/2,Vo=1/Os,l0=[new N(-Os,Vo,0),new N(Os,Vo,0),new N(-Vo,0,Os),new N(Vo,0,Os),new N(0,Os,-Vo),new N(0,Os,Vo),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],iy=new N,Ho=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,s={}){let{size:o=256,position:a=iy}=s;Gf=this._renderer.getRenderTarget(),Wf=this._renderer.getActiveCubeFace(),Xf=this._renderer.getActiveMipmapLevel(),qf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,r,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=u0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=h0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Gf,Wf,Xf),this._renderer.xr.enabled=qf,t.scissorTest=!1,Lh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Is||t.mapping===Ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Gf=this._renderer.getRenderTarget(),Wf=this._renderer.getActiveCubeFace(),Xf=this._renderer.getActiveMipmapLevel(),qf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ni,minFilter:Ni,generateMipmaps:!1,type:Bo,format:Ti,colorSpace:bs,depthBuffer:!1},r=c0(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=c0(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ry(s)),this._blurMaterial=sy(s,t,e)}return r}_compileMaterial(t){let e=new Oe(this._lodPlanes[0],t);this._renderer.compile(e,Hf)}_sceneToCubeUV(t,e,i,r,s){let l=new bn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(a0),u.toneMapping=Tr,u.autoClear=!1;let g=new Ki({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1}),v=new Oe(new yi,g),m=!1,d=t.background;d?d.isColor&&(g.color.copy(d),t.background=null,m=!0):(g.color.copy(a0),m=!0);for(let T=0;T<6;T++){let x=T%3;x===0?(l.up.set(0,c[T],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[T],s.y,s.z)):x===1?(l.up.set(0,0,c[T]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[T],s.z)):(l.up.set(0,c[T],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[T]));let _=this._cubeSize;Lh(r,x*_,T>2?_:0,_,_),u.setRenderTarget(r),m&&u.render(v,l),u.render(t,l)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=p,u.autoClear=f,t.background=d}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===Is||t.mapping===Ps;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=u0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=h0());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Oe(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;Lh(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Hf)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=l0[(r-s-1)%l0.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Oe(this._lodPlanes[r],c),f=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Fs-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):Fs;m>Fs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Fs}`);let d=[],T=0;for(let A=0;A<Fs;++A){let I=A/v,S=Math.exp(-I*I/2);d.push(S),A===0?T+=S:A<m&&(T+=2*S)}for(let A=0;A<d.length;A++)d[A]=d[A]/T;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-i;let _=this._sizeLods[r],E=3*_*(r>x-ko?r-x+ko:0),w=4*(this._cubeSize-_);Lh(e,E,w,3*_,2*_),l.setRenderTarget(e),l.render(u,Hf)}};function ry(n){let t=[],e=[],i=[],r=n,s=n-ko+1+o0.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let l=1/a;o>n-ko?l=o0[o-n+ko-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,m=2,d=1,T=new Float32Array(v*g*p),x=new Float32Array(m*g*p),_=new Float32Array(d*g*p);for(let w=0;w<p;w++){let A=w%3*2/3-1,I=w>2?0:-1,S=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];T.set(S,v*g*w),x.set(f,m*g*w);let y=[w,w,w,w,w,w];_.set(y,d*g*w)}let E=new On;E.setAttribute("position",new Un(T,v)),E.setAttribute("uv",new Un(x,m)),E.setAttribute("faceIndex",new Un(_,d)),t.push(E),r>ko&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function c0(n,t,e){let i=new Yi(n,t,e);return i.texture.mapping=ol,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Lh(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function sy(n,t,e){let i=new Float32Array(Fs),r=new N(0,1,0);return new Oi({name:"SphericalGaussianBlur",defines:{n:Fs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:nd(),fragmentShader:`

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
		`,blending:Sr,depthTest:!1,depthWrite:!1})}function h0(){return new Oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nd(),fragmentShader:`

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
		`,blending:Sr,depthTest:!1,depthWrite:!1})}function u0(){return new Oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Sr,depthTest:!1,depthWrite:!1})}function nd(){return`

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
	`}function oy(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Jc||l===jc,h=l===Is||l===Ps;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Ho(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&r(p)?(e===null&&(e=new Ho(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function ay(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&ts("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function ly(n,t,e,i){let r={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];let p=s.get(f);p&&(t.remove(p),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let p in f)t.update(f[p],n.ARRAY_BUFFER)}function c(u){let f=[],p=u.index,g=u.attributes.position,v=0;if(p!==null){let T=p.array;v=p.version;for(let x=0,_=T.length;x<_;x+=3){let E=T[x+0],w=T[x+1],A=T[x+2];f.push(E,w,w,A,A,E)}}else if(g!==void 0){let T=g.array;v=g.version;for(let x=0,_=T.length/3-1;x<_;x+=3){let E=x+0,w=x+1,A=x+2;f.push(E,w,w,A,A,E)}}else return;let m=new(Of(f)?Fa:Oa)(f,1);m.version=v;let d=s.get(u);d&&t.remove(d),s.set(u,m)}function h(u){let f=s.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function cy(n,t,e){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,p){n.drawElements(i,p,s,f*o),e.update(p,i,1)}function c(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,s,f*o,g),e.update(p,i,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,i,1)}function u(f,p,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,f,0,v,0,g);let d=0;for(let T=0;T<g;T++)d+=p[T]*v[T];e.update(d,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function hy(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(s/3);break;case n.LINES:e.lines+=a*(s/2);break;case n.LINE_STRIP:e.lines+=a*(s-1);break;case n.LINE_LOOP:e.lines+=a*s;break;case n.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function uy(n,t,e){let i=new WeakMap,r=new Ie;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let S=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],x=0;p===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let _=a.attributes.position.count*x,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*E*4*u),A=new Na(w,_,E,u);A.type=ji,A.needsUpdate=!0;let I=x*4;for(let y=0;y<u;y++){let P=m[y],H=d[y],z=T[y],W=_*E*4*y;for(let O=0;O<P.count;O++){let L=O*I;p===!0&&(r.fromBufferAttribute(P,O),w[W+L+0]=r.x,w[W+L+1]=r.y,w[W+L+2]=r.z,w[W+L+3]=0),g===!0&&(r.fromBufferAttribute(H,O),w[W+L+4]=r.x,w[W+L+5]=r.y,w[W+L+6]=r.z,w[W+L+7]=0),v===!0&&(r.fromBufferAttribute(z,O),w[W+L+8]=r.x,w[W+L+9]=r.y,w[W+L+10]=r.z,w[W+L+11]=z.itemSize===4?r.w:1)}}f={count:u,texture:A,size:new dt(_,E)},i.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function fy(n,t,e,i){let r=new WeakMap;function s(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var I0=new jn,f0=new Ha(1,1),P0=new Na,D0=new Mc,L0=new Va,d0=[],p0=[],m0=new Float32Array(16),g0=new Float32Array(9),v0=new Float32Array(4);function Go(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=d0[r];if(s===void 0&&(s=new Float32Array(r),d0[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(s,a)}return s}function fn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function dn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Oh(n,t){let e=p0[t];e===void 0&&(e=new Int32Array(t),p0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function dy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function py(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;n.uniform2fv(this.addr,t),dn(e,t)}}function my(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;n.uniform3fv(this.addr,t),dn(e,t)}}function gy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;n.uniform4fv(this.addr,t),dn(e,t)}}function vy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,i))return;v0.set(i),n.uniformMatrix2fv(this.addr,!1,v0),dn(e,i)}}function xy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,i))return;g0.set(i),n.uniformMatrix3fv(this.addr,!1,g0),dn(e,i)}}function _y(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,i))return;m0.set(i),n.uniformMatrix4fv(this.addr,!1,m0),dn(e,i)}}function yy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function My(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;n.uniform2iv(this.addr,t),dn(e,t)}}function by(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;n.uniform3iv(this.addr,t),dn(e,t)}}function Sy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;n.uniform4iv(this.addr,t),dn(e,t)}}function Ty(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ey(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;n.uniform2uiv(this.addr,t),dn(e,t)}}function Ay(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;n.uniform3uiv(this.addr,t),dn(e,t)}}function wy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;n.uniform4uiv(this.addr,t),dn(e,t)}}function Cy(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(f0.compareFunction=Nf,s=f0):s=I0,e.setTexture2D(t||s,r)}function Ry(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||D0,r)}function Iy(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||L0,r)}function Py(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||P0,r)}function Dy(n){switch(n){case 5126:return dy;case 35664:return py;case 35665:return my;case 35666:return gy;case 35674:return vy;case 35675:return xy;case 35676:return _y;case 5124:case 35670:return yy;case 35667:case 35671:return My;case 35668:case 35672:return by;case 35669:case 35673:return Sy;case 5125:return Ty;case 36294:return Ey;case 36295:return Ay;case 36296:return wy;case 35678:case 36198:case 36298:case 36306:case 35682:return Cy;case 35679:case 36299:case 36307:return Ry;case 35680:case 36300:case 36308:case 36293:return Iy;case 36289:case 36303:case 36311:case 36292:return Py}}function Ly(n,t){n.uniform1fv(this.addr,t)}function Ny(n,t){let e=Go(t,this.size,2);n.uniform2fv(this.addr,e)}function Uy(n,t){let e=Go(t,this.size,3);n.uniform3fv(this.addr,e)}function Oy(n,t){let e=Go(t,this.size,4);n.uniform4fv(this.addr,e)}function Fy(n,t){let e=Go(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function By(n,t){let e=Go(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Vy(n,t){let e=Go(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function ky(n,t){n.uniform1iv(this.addr,t)}function zy(n,t){n.uniform2iv(this.addr,t)}function Hy(n,t){n.uniform3iv(this.addr,t)}function Gy(n,t){n.uniform4iv(this.addr,t)}function Wy(n,t){n.uniform1uiv(this.addr,t)}function Xy(n,t){n.uniform2uiv(this.addr,t)}function qy(n,t){n.uniform3uiv(this.addr,t)}function Yy(n,t){n.uniform4uiv(this.addr,t)}function Ky(n,t,e){let i=this.cache,r=t.length,s=Oh(e,r);fn(i,s)||(n.uniform1iv(this.addr,s),dn(i,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||I0,s[o])}function Zy(n,t,e){let i=this.cache,r=t.length,s=Oh(e,r);fn(i,s)||(n.uniform1iv(this.addr,s),dn(i,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||D0,s[o])}function Jy(n,t,e){let i=this.cache,r=t.length,s=Oh(e,r);fn(i,s)||(n.uniform1iv(this.addr,s),dn(i,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||L0,s[o])}function jy(n,t,e){let i=this.cache,r=t.length,s=Oh(e,r);fn(i,s)||(n.uniform1iv(this.addr,s),dn(i,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||P0,s[o])}function $y(n){switch(n){case 5126:return Ly;case 35664:return Ny;case 35665:return Uy;case 35666:return Oy;case 35674:return Fy;case 35675:return By;case 35676:return Vy;case 5124:case 35670:return ky;case 35667:case 35671:return zy;case 35668:case 35672:return Hy;case 35669:case 35673:return Gy;case 5125:return Wy;case 36294:return Xy;case 36295:return qy;case 36296:return Yy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ky;case 35679:case 36299:case 36307:return Zy;case 35680:case 36300:case 36308:case 36293:return Jy;case 36289:case 36303:case 36311:case 36292:return jy}}var Kf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Dy(e.type)}},Zf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$y(e.type)}},Jf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],i)}}},Yf=/(\w+)(\])?(\[|\.)?/g;function x0(n,t){n.seq.push(t),n.map[t.id]=t}function Qy(n,t,e){let i=n.name,r=i.length;for(Yf.lastIndex=0;;){let s=Yf.exec(i),o=Yf.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){x0(e,c===void 0?new Kf(a,n,t):new Zf(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Jf(a),x0(e,u)),e=u}}}var zo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);Qy(s,o,this)}}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&i.push(o)}return i}};function _0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var t2=37297,e2=0;function n2(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var y0=new $t;function i2(n){me._getMatrix(y0,me.workingColorSpace,n);let t=`mat3( ${y0.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(n)){case Pa:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function M0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=n.getShaderInfoLog(t).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+n2(n.getShaderSource(t),o)}else return r}function r2(n,t){let e=i2(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function s2(n,t){let e;switch(t){case Pm:e="Linear";break;case Dm:e="Reinhard";break;case Lm:e="Cineon";break;case Nm:e="ACESFilmic";break;case Om:e="AgX";break;case Fm:e="Neutral";break;case Um:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Nh=new N;function o2(){me.getLuminanceCoefficients(Nh);let n=Nh.x.toFixed(4),t=Nh.y.toFixed(4),e=Nh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dl).join(`
`)}function l2(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function c2(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function dl(n){return n!==""}function b0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function S0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var h2=/^[ \t]*#include +<([\w\d./]+)>/gm;function jf(n){return n.replace(h2,f2)}var u2=new Map;function f2(n,t){let e=ne[t];if(e===void 0){let i=u2.get(t);if(i!==void 0)e=ne[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return jf(e)}var d2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function T0(n){return n.replace(d2,p2)}function p2(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function E0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function m2(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===xf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Hc?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Zi&&(t="SHADOWMAP_TYPE_VSM"),t}function g2(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Is:case Ps:t="ENVMAP_TYPE_CUBE";break;case ol:t="ENVMAP_TYPE_CUBE_UV";break}return t}function v2(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ps:t="ENVMAP_MODE_REFRACTION";break}return t}function x2(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Mf:t="ENVMAP_BLENDING_MULTIPLY";break;case Rm:t="ENVMAP_BLENDING_MIX";break;case Im:t="ENVMAP_BLENDING_ADD";break}return t}function _2(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function y2(n,t,e,i){let r=n.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=m2(e),c=g2(e),h=v2(e),u=x2(e),f=_2(e),p=a2(e),g=l2(s),v=r.createProgram(),m,d,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(dl).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(dl).join(`
`),d.length>0&&(d+=`
`)):(m=[E0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dl).join(`
`),d=[E0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Tr?"#define TONE_MAPPING":"",e.toneMapping!==Tr?ne.tonemapping_pars_fragment:"",e.toneMapping!==Tr?s2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,r2("linearToOutputTexel",e.outputColorSpace),o2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(dl).join(`
`)),o=jf(o),o=b0(o,e),o=S0(o,e),a=jf(a),a=b0(a,e),a=S0(a,e),o=T0(o),a=T0(a),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Uf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let x=T+m+o,_=T+d+a,E=_0(r,r.VERTEX_SHADER,x),w=_0(r,r.FRAGMENT_SHADER,_);r.attachShader(v,E),r.attachShader(v,w),e.index0AttributeName!==void 0?r.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function A(P){if(n.debug.checkShaderErrors){let H=r.getProgramInfoLog(v).trim(),z=r.getShaderInfoLog(E).trim(),W=r.getShaderInfoLog(w).trim(),O=!0,L=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,E,w);else{let k=M0(r,E,"vertex"),U=M0(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+H+`
`+k+`
`+U)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(z===""||W==="")&&(L=!1);L&&(P.diagnostics={runnable:O,programLog:H,vertexShader:{log:z,prefix:m},fragmentShader:{log:W,prefix:d}})}r.deleteShader(E),r.deleteShader(w),I=new zo(r,v),S=c2(r,v)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(v,t2)),y},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=e2++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=w,this}var M2=0,$f=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Qf(t),e.set(t,i)),i}},Qf=class{constructor(t){this.id=M2++,this.code=t,this.usedTimes=0}};function b2(n,t,e,i,r,s,o){let a=new Ao,l=new $f,c=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,y,P,H,z){let W=H.fog,O=z.geometry,L=S.isMeshStandardMaterial?H.environment:null,k=(S.isMeshStandardMaterial?e:t).get(S.envMap||L),U=k&&k.mapping===ol?k.image.height:null,K=g[S.type];S.precision!==null&&(p=r.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let ot=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ht=ot!==void 0?ot.length:0,Dt=0;O.morphAttributes.position!==void 0&&(Dt=1),O.morphAttributes.normal!==void 0&&(Dt=2),O.morphAttributes.color!==void 0&&(Dt=3);let ie,j,mt,Pt;if(K){let Re=$i[K];ie=Re.vertexShader,j=Re.fragmentShader}else ie=S.vertexShader,j=S.fragmentShader,l.update(S),mt=l.getVertexShaderID(S),Pt=l.getFragmentShaderID(S);let gt=n.getRenderTarget(),kt=n.state.buffers.depth.getReversed(),de=z.isInstancedMesh===!0,Ot=z.isBatchedMesh===!0,Me=!!S.map,at=!!S.matcap,st=!!k,R=!!S.aoMap,Ut=!!S.lightMap,lt=!!S.bumpMap,At=!!S.normalMap,pt=!!S.displacementMap,Wt=!!S.emissiveMap,Mt=!!S.metalnessMap,C=!!S.roughnessMap,M=S.anisotropy>0,G=S.clearcoat>0,$=S.dispersion>0,rt=S.iridescence>0,Q=S.sheen>0,Nt=S.transmission>0,xt=M&&!!S.anisotropyMap,Et=G&&!!S.clearcoatMap,ce=G&&!!S.clearcoatNormalMap,ut=G&&!!S.clearcoatRoughnessMap,Ct=rt&&!!S.iridescenceMap,qt=rt&&!!S.iridescenceThicknessMap,Yt=Q&&!!S.sheenColorMap,Rt=Q&&!!S.sheenRoughnessMap,fe=!!S.specularMap,ee=!!S.specularColorMap,ke=!!S.specularIntensityMap,F=Nt&&!!S.transmissionMap,_t=Nt&&!!S.thicknessMap,Z=!!S.gradientMap,nt=!!S.alphaMap,St=S.alphaTest>0,bt=!!S.alphaHash,Qt=!!S.extensions,$e=Tr;S.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&($e=n.toneMapping);let Pn={shaderID:K,shaderType:S.type,shaderName:S.name,vertexShader:ie,fragmentShader:j,defines:S.defines,customVertexShaderID:mt,customFragmentShaderID:Pt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Ot,batchingColor:Ot&&z._colorsTexture!==null,instancing:de,instancingColor:de&&z.instanceColor!==null,instancingMorph:de&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:gt===null?n.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:bs,alphaToCoverage:!!S.alphaToCoverage,map:Me,matcap:at,envMap:st,envMapMode:st&&k.mapping,envMapCubeUVHeight:U,aoMap:R,lightMap:Ut,bumpMap:lt,normalMap:At,displacementMap:f&&pt,emissiveMap:Wt,normalMapObjectSpace:At&&S.normalMapType===zm,normalMapTangentSpace:At&&S.normalMapType===Lf,metalnessMap:Mt,roughnessMap:C,anisotropy:M,anisotropyMap:xt,clearcoat:G,clearcoatMap:Et,clearcoatNormalMap:ce,clearcoatRoughnessMap:ut,dispersion:$,iridescence:rt,iridescenceMap:Ct,iridescenceThicknessMap:qt,sheen:Q,sheenColorMap:Yt,sheenRoughnessMap:Rt,specularMap:fe,specularColorMap:ee,specularIntensityMap:ke,transmission:Nt,transmissionMap:F,thicknessMap:_t,gradientMap:Z,opaque:S.transparent===!1&&S.blending===_s&&S.alphaToCoverage===!1,alphaMap:nt,alphaTest:St,alphaHash:bt,combine:S.combine,mapUv:Me&&v(S.map.channel),aoMapUv:R&&v(S.aoMap.channel),lightMapUv:Ut&&v(S.lightMap.channel),bumpMapUv:lt&&v(S.bumpMap.channel),normalMapUv:At&&v(S.normalMap.channel),displacementMapUv:pt&&v(S.displacementMap.channel),emissiveMapUv:Wt&&v(S.emissiveMap.channel),metalnessMapUv:Mt&&v(S.metalnessMap.channel),roughnessMapUv:C&&v(S.roughnessMap.channel),anisotropyMapUv:xt&&v(S.anisotropyMap.channel),clearcoatMapUv:Et&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:ce&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:qt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Yt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&v(S.sheenRoughnessMap.channel),specularMapUv:fe&&v(S.specularMap.channel),specularColorMapUv:ee&&v(S.specularColorMap.channel),specularIntensityMapUv:ke&&v(S.specularIntensityMap.channel),transmissionMapUv:F&&v(S.transmissionMap.channel),thicknessMapUv:_t&&v(S.thicknessMap.channel),alphaMapUv:nt&&v(S.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(At||M),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!O.attributes.uv&&(Me||nt),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:kt,skinning:z.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:Dt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:$e,decodeVideoTexture:Me&&S.map.isVideoTexture===!0&&me.getTransfer(S.map.colorSpace)===Pe,decodeVideoTextureEmissive:Wt&&S.emissiveMap.isVideoTexture===!0&&me.getTransfer(S.emissiveMap.colorSpace)===Pe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Si,flipSided:S.side===Tn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Qt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&S.extensions.multiDraw===!0||Ot)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Pn.vertexUv1s=c.has(1),Pn.vertexUv2s=c.has(2),Pn.vertexUv3s=c.has(3),c.clear(),Pn}function d(S){let y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)y.push(P),y.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(T(y,S),x(y,S),y.push(n.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function T(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function x(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let y=g[S.type],P;if(y){let H=$i[y];P=t0.clone(H.uniforms)}else P=S.uniforms;return P}function E(S,y){let P;for(let H=0,z=h.length;H<z;H++){let W=h[H];if(W.cacheKey===y){P=W,++P.usedTimes;break}}return P===void 0&&(P=new y2(n,y,S,s),h.push(P)),P}function w(S){if(--S.usedTimes===0){let y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function A(S){l.remove(S)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:E,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:I}}function S2(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function T2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function A0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function w0(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function o(u,f,p,g,v,m){let d=n[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=v,d.group=m),t++,d}function a(u,f,p,g,v,m){let d=o(u,f,p,g,v,m);p.transmission>0?i.push(d):p.transparent===!0?r.push(d):e.push(d)}function l(u,f,p,g,v,m){let d=o(u,f,p,g,v,m);p.transmission>0?i.unshift(d):p.transparent===!0?r.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||T2),i.length>1&&i.sort(f||A0),r.length>1&&r.sort(f||A0)}function h(){for(let u=t,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function E2(){let n=new WeakMap;function t(i,r){let s=n.get(i),o;return s===void 0?(o=new w0,n.set(i,[o])):r>=s.length?(o=new w0,s.push(o)):o=s[r],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function A2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new re};break;case"SpotLight":e={position:new N,direction:new N,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function w2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var C2=0;function R2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function I2(n){let t=new A2,e=w2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);let r=new N,s=new Ue,o=new Ue;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,g=0,v=0,m=0,d=0,T=0,x=0,_=0,E=0,w=0,A=0;c.sort(R2);for(let S=0,y=c.length;S<y;S++){let P=c[S],H=P.color,z=P.intensity,W=P.distance,O=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=H.r*z,u+=H.g*z,f+=H.b*z;else if(P.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(P.sh.coefficients[L],z);A++}else if(P.isDirectionalLight){let L=t.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let k=P.shadow,U=e.get(P);U.shadowIntensity=k.intensity,U.shadowBias=k.bias,U.shadowNormalBias=k.normalBias,U.shadowRadius=k.radius,U.shadowMapSize=k.mapSize,i.directionalShadow[p]=U,i.directionalShadowMap[p]=O,i.directionalShadowMatrix[p]=P.shadow.matrix,T++}i.directional[p]=L,p++}else if(P.isSpotLight){let L=t.get(P);L.position.setFromMatrixPosition(P.matrixWorld),L.color.copy(H).multiplyScalar(z),L.distance=W,L.coneCos=Math.cos(P.angle),L.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),L.decay=P.decay,i.spot[v]=L;let k=P.shadow;if(P.map&&(i.spotLightMap[E]=P.map,E++,k.updateMatrices(P),P.castShadow&&w++),i.spotLightMatrix[v]=k.matrix,P.castShadow){let U=e.get(P);U.shadowIntensity=k.intensity,U.shadowBias=k.bias,U.shadowNormalBias=k.normalBias,U.shadowRadius=k.radius,U.shadowMapSize=k.mapSize,i.spotShadow[v]=U,i.spotShadowMap[v]=O,_++}v++}else if(P.isRectAreaLight){let L=t.get(P);L.color.copy(H).multiplyScalar(z),L.halfWidth.set(P.width*.5,0,0),L.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=L,m++}else if(P.isPointLight){let L=t.get(P);if(L.color.copy(P.color).multiplyScalar(P.intensity),L.distance=P.distance,L.decay=P.decay,P.castShadow){let k=P.shadow,U=e.get(P);U.shadowIntensity=k.intensity,U.shadowBias=k.bias,U.shadowNormalBias=k.normalBias,U.shadowRadius=k.radius,U.shadowMapSize=k.mapSize,U.shadowCameraNear=k.camera.near,U.shadowCameraFar=k.camera.far,i.pointShadow[g]=U,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=P.shadow.matrix,x++}i.point[g]=L,g++}else if(P.isHemisphereLight){let L=t.get(P);L.skyColor.copy(P.color).multiplyScalar(z),L.groundColor.copy(P.groundColor).multiplyScalar(z),i.hemi[d]=L,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=vt.LTC_FLOAT_1,i.rectAreaLTC2=vt.LTC_FLOAT_2):(i.rectAreaLTC1=vt.LTC_HALF_1,i.rectAreaLTC2=vt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let I=i.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==m||I.hemiLength!==d||I.numDirectionalShadows!==T||I.numPointShadows!==x||I.numSpotShadows!==_||I.numSpotMaps!==E||I.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=_+E-w,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=A,I.directionalLength=p,I.pointLength=g,I.spotLength=v,I.rectAreaLength=m,I.hemiLength=d,I.numDirectionalShadows=T,I.numPointShadows=x,I.numSpotShadows=_,I.numSpotMaps=E,I.numLightProbes=A,i.version=C2++)}function l(c,h){let u=0,f=0,p=0,g=0,v=0,m=h.matrixWorldInverse;for(let d=0,T=c.length;d<T;d++){let x=c[d];if(x.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),u++}else if(x.isSpotLight){let _=i.spot[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),p++}else if(x.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(x.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){let _=i.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:i}}function C0(n){let t=new I2(n),e=[],i=[];function r(h){c.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function P2(n){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new C0(n),t.set(r,[a])):s>=o.length?(a=new C0(n),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var D2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L2=`uniform sampler2D shadow_pass;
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
}`;function N2(n,t,e){let i=new Io,r=new dt,s=new dt,o=new Ie,a=new Rc({depthPacking:km}),l=new Ic,c={},h=e.maxTextureSize,u={[yr]:Tn,[Tn]:yr,[Si]:Si},f=new Oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:D2,fragmentShader:L2}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new On;g.setAttribute("position",new Un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Oe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xf;let d=this.type;this.render=function(w,A,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let S=n.getRenderTarget(),y=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Sr),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let z=d!==Zi&&this.type===Zi,W=d===Zi&&this.type!==Zi;for(let O=0,L=w.length;O<L;O++){let k=w[O],U=k.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);let K=U.getFrameExtents();if(r.multiply(K),s.copy(U.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/K.x),r.x=s.x*K.x,U.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/K.y),r.y=s.y*K.y,U.mapSize.y=s.y)),U.map===null||z===!0||W===!0){let ht=this.type!==Zi?{minFilter:_i,magFilter:_i}:{};U.map!==null&&U.map.dispose(),U.map=new Yi(r.x,r.y,ht),U.map.texture.name=k.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();let ot=U.getViewportCount();for(let ht=0;ht<ot;ht++){let Dt=U.getViewport(ht);o.set(s.x*Dt.x,s.y*Dt.y,s.x*Dt.z,s.y*Dt.w),H.viewport(o),U.updateMatrices(k,ht),i=U.getFrustum(),_(A,I,U.camera,k,this.type)}U.isPointLightShadow!==!0&&this.type===Zi&&T(U,I),U.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(S,y,P)};function T(w,A){let I=t.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Yi(r.x,r.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(A,null,I,f,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(A,null,I,p,v,null)}function x(w,A,I,S){let y=null,P=I.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)y=P;else if(y=I.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let H=y.uuid,z=A.uuid,W=c[H];W===void 0&&(W={},c[H]=W);let O=W[z];O===void 0&&(O=y.clone(),W[z]=O,A.addEventListener("dispose",E)),y=O}if(y.visible=A.visible,y.wireframe=A.wireframe,S===Zi?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:u[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let H=n.properties.get(y);H.light=I}return y}function _(w,A,I,S,y){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Zi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,w.matrixWorld);let z=t.update(w),W=w.material;if(Array.isArray(W)){let O=z.groups;for(let L=0,k=O.length;L<k;L++){let U=O[L],K=W[U.materialIndex];if(K&&K.visible){let ot=x(w,K,S,y);w.onBeforeShadow(n,w,A,I,z,ot,U),n.renderBufferDirect(I,null,z,ot,w,U),w.onAfterShadow(n,w,A,I,z,ot,U)}}}else if(W.visible){let O=x(w,W,S,y);w.onBeforeShadow(n,w,A,I,z,O,null),n.renderBufferDirect(I,null,z,O,w,null),w.onAfterShadow(n,w,A,I,z,O,null)}}let H=w.children;for(let z=0,W=H.length;z<W;z++)_(H[z],A,I,S,y)}function E(w){w.target.removeEventListener("dispose",E);for(let I in c){let S=c[I],y=w.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}var U2={[Gc]:Wc,[Xc]:Kc,[qc]:Zc,[ys]:Yc,[Wc]:Gc,[Kc]:Xc,[Zc]:qc,[Yc]:ys};function O2(n,t){function e(){let F=!1,_t=new Ie,Z=null,nt=new Ie(0,0,0,0);return{setMask:function(St){Z!==St&&!F&&(n.colorMask(St,St,St,St),Z=St)},setLocked:function(St){F=St},setClear:function(St,bt,Qt,$e,Pn){Pn===!0&&(St*=$e,bt*=$e,Qt*=$e),_t.set(St,bt,Qt,$e),nt.equals(_t)===!1&&(n.clearColor(St,bt,Qt,$e),nt.copy(_t))},reset:function(){F=!1,Z=null,nt.set(-1,0,0,0)}}}function i(){let F=!1,_t=!1,Z=null,nt=null,St=null;return{setReversed:function(bt){if(_t!==bt){let Qt=t.get("EXT_clip_control");_t?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT);let $e=St;St=null,this.setClear($e)}_t=bt},getReversed:function(){return _t},setTest:function(bt){bt?gt(n.DEPTH_TEST):kt(n.DEPTH_TEST)},setMask:function(bt){Z!==bt&&!F&&(n.depthMask(bt),Z=bt)},setFunc:function(bt){if(_t&&(bt=U2[bt]),nt!==bt){switch(bt){case Gc:n.depthFunc(n.NEVER);break;case Wc:n.depthFunc(n.ALWAYS);break;case Xc:n.depthFunc(n.LESS);break;case ys:n.depthFunc(n.LEQUAL);break;case qc:n.depthFunc(n.EQUAL);break;case Yc:n.depthFunc(n.GEQUAL);break;case Kc:n.depthFunc(n.GREATER);break;case Zc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}nt=bt}},setLocked:function(bt){F=bt},setClear:function(bt){St!==bt&&(_t&&(bt=1-bt),n.clearDepth(bt),St=bt)},reset:function(){F=!1,Z=null,nt=null,St=null,_t=!1}}}function r(){let F=!1,_t=null,Z=null,nt=null,St=null,bt=null,Qt=null,$e=null,Pn=null;return{setTest:function(Re){F||(Re?gt(n.STENCIL_TEST):kt(n.STENCIL_TEST))},setMask:function(Re){_t!==Re&&!F&&(n.stencilMask(Re),_t=Re)},setFunc:function(Re,Ri,ur){(Z!==Re||nt!==Ri||St!==ur)&&(n.stencilFunc(Re,Ri,ur),Z=Re,nt=Ri,St=ur)},setOp:function(Re,Ri,ur){(bt!==Re||Qt!==Ri||$e!==ur)&&(n.stencilOp(Re,Ri,ur),bt=Re,Qt=Ri,$e=ur)},setLocked:function(Re){F=Re},setClear:function(Re){Pn!==Re&&(n.clearStencil(Re),Pn=Re)},reset:function(){F=!1,_t=null,Z=null,nt=null,St=null,bt=null,Qt=null,$e=null,Pn=null}}}let s=new e,o=new i,a=new r,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,T=null,x=null,_=null,E=null,w=null,A=new re(0,0,0),I=0,S=!1,y=null,P=null,H=null,z=null,W=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,k=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(U)[1]),L=k>=1):U.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),L=k>=2);let K=null,ot={},ht=n.getParameter(n.SCISSOR_BOX),Dt=n.getParameter(n.VIEWPORT),ie=new Ie().fromArray(ht),j=new Ie().fromArray(Dt);function mt(F,_t,Z,nt){let St=new Uint8Array(4),bt=n.createTexture();n.bindTexture(F,bt),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qt=0;Qt<Z;Qt++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(_t,0,n.RGBA,1,1,nt,0,n.RGBA,n.UNSIGNED_BYTE,St):n.texImage2D(_t+Qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,St);return bt}let Pt={};Pt[n.TEXTURE_2D]=mt(n.TEXTURE_2D,n.TEXTURE_2D,1),Pt[n.TEXTURE_CUBE_MAP]=mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[n.TEXTURE_2D_ARRAY]=mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pt[n.TEXTURE_3D]=mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),gt(n.DEPTH_TEST),o.setFunc(ys),lt(!1),At(vf),gt(n.CULL_FACE),R(Sr);function gt(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function kt(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function de(F,_t){return u[F]!==_t?(n.bindFramebuffer(F,_t),u[F]=_t,F===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=_t),F===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=_t),!0):!1}function Ot(F,_t){let Z=p,nt=!1;if(F){Z=f.get(_t),Z===void 0&&(Z=[],f.set(_t,Z));let St=F.textures;if(Z.length!==St.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let bt=0,Qt=St.length;bt<Qt;bt++)Z[bt]=n.COLOR_ATTACHMENT0+bt;Z.length=St.length,nt=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,nt=!0);nt&&n.drawBuffers(Z)}function Me(F){return g!==F?(n.useProgram(F),g=F,!0):!1}let at={[Kr]:n.FUNC_ADD,[fm]:n.FUNC_SUBTRACT,[dm]:n.FUNC_REVERSE_SUBTRACT};at[pm]=n.MIN,at[mm]=n.MAX;let st={[gm]:n.ZERO,[vm]:n.ONE,[xm]:n.SRC_COLOR,[dc]:n.SRC_ALPHA,[Tm]:n.SRC_ALPHA_SATURATE,[bm]:n.DST_COLOR,[ym]:n.DST_ALPHA,[_m]:n.ONE_MINUS_SRC_COLOR,[pc]:n.ONE_MINUS_SRC_ALPHA,[Sm]:n.ONE_MINUS_DST_COLOR,[Mm]:n.ONE_MINUS_DST_ALPHA,[Em]:n.CONSTANT_COLOR,[Am]:n.ONE_MINUS_CONSTANT_COLOR,[wm]:n.CONSTANT_ALPHA,[Cm]:n.ONE_MINUS_CONSTANT_ALPHA};function R(F,_t,Z,nt,St,bt,Qt,$e,Pn,Re){if(F===Sr){v===!0&&(kt(n.BLEND),v=!1);return}if(v===!1&&(gt(n.BLEND),v=!0),F!==um){if(F!==m||Re!==S){if((d!==Kr||_!==Kr)&&(n.blendEquation(n.FUNC_ADD),d=Kr,_=Kr),Re)switch(F){case _s:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sl:n.blendFunc(n.ONE,n.ONE);break;case _f:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case _s:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sl:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case _f:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}T=null,x=null,E=null,w=null,A.set(0,0,0),I=0,m=F,S=Re}return}St=St||_t,bt=bt||Z,Qt=Qt||nt,(_t!==d||St!==_)&&(n.blendEquationSeparate(at[_t],at[St]),d=_t,_=St),(Z!==T||nt!==x||bt!==E||Qt!==w)&&(n.blendFuncSeparate(st[Z],st[nt],st[bt],st[Qt]),T=Z,x=nt,E=bt,w=Qt),($e.equals(A)===!1||Pn!==I)&&(n.blendColor($e.r,$e.g,$e.b,Pn),A.copy($e),I=Pn),m=F,S=!1}function Ut(F,_t){F.side===Si?kt(n.CULL_FACE):gt(n.CULL_FACE);let Z=F.side===Tn;_t&&(Z=!Z),lt(Z),F.blending===_s&&F.transparent===!1?R(Sr):R(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let nt=F.stencilWrite;a.setTest(nt),nt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Wt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?gt(n.SAMPLE_ALPHA_TO_COVERAGE):kt(n.SAMPLE_ALPHA_TO_COVERAGE)}function lt(F){y!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),y=F)}function At(F){F!==cm?(gt(n.CULL_FACE),F!==P&&(F===vf?n.cullFace(n.BACK):F===hm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):kt(n.CULL_FACE),P=F}function pt(F){F!==H&&(L&&n.lineWidth(F),H=F)}function Wt(F,_t,Z){F?(gt(n.POLYGON_OFFSET_FILL),(z!==_t||W!==Z)&&(n.polygonOffset(_t,Z),z=_t,W=Z)):kt(n.POLYGON_OFFSET_FILL)}function Mt(F){F?gt(n.SCISSOR_TEST):kt(n.SCISSOR_TEST)}function C(F){F===void 0&&(F=n.TEXTURE0+O-1),K!==F&&(n.activeTexture(F),K=F)}function M(F,_t,Z){Z===void 0&&(K===null?Z=n.TEXTURE0+O-1:Z=K);let nt=ot[Z];nt===void 0&&(nt={type:void 0,texture:void 0},ot[Z]=nt),(nt.type!==F||nt.texture!==_t)&&(K!==Z&&(n.activeTexture(Z),K=Z),n.bindTexture(F,_t||Pt[F]),nt.type=F,nt.texture=_t)}function G(){let F=ot[K];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function $(){try{n.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{n.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{n.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Nt(){try{n.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function xt(){try{n.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Et(){try{n.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ce(){try{n.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ut(){try{n.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ct(){try{n.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function qt(){try{n.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Yt(F){ie.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),ie.copy(F))}function Rt(F){j.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),j.copy(F))}function fe(F,_t){let Z=c.get(_t);Z===void 0&&(Z=new WeakMap,c.set(_t,Z));let nt=Z.get(F);nt===void 0&&(nt=n.getUniformBlockIndex(_t,F.name),Z.set(F,nt))}function ee(F,_t){let nt=c.get(_t).get(F);l.get(_t)!==nt&&(n.uniformBlockBinding(_t,nt,F.__bindingPointIndex),l.set(_t,nt))}function ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},K=null,ot={},u={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,T=null,x=null,_=null,E=null,w=null,A=new re(0,0,0),I=0,S=!1,y=null,P=null,H=null,z=null,W=null,ie.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:gt,disable:kt,bindFramebuffer:de,drawBuffers:Ot,useProgram:Me,setBlending:R,setMaterial:Ut,setFlipSided:lt,setCullFace:At,setLineWidth:pt,setPolygonOffset:Wt,setScissorTest:Mt,activeTexture:C,bindTexture:M,unbindTexture:G,compressedTexImage2D:$,compressedTexImage3D:rt,texImage2D:Ct,texImage3D:qt,updateUBOMapping:fe,uniformBlockBinding:ee,texStorage2D:ce,texStorage3D:ut,texSubImage2D:Q,texSubImage3D:Nt,compressedTexSubImage2D:xt,compressedTexSubImage3D:Et,scissor:Yt,viewport:Rt,reset:ke}}function F2(n,t,e,i,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,M){return p?new OffscreenCanvas(C,M):La("canvas")}function v(C,M,G){let $=1,rt=Mt(C);if((rt.width>G||rt.height>G)&&($=G/Math.max(rt.width,rt.height)),$<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Q=Math.floor($*rt.width),Nt=Math.floor($*rt.height);u===void 0&&(u=g(Q,Nt));let xt=M?g(Q,Nt):u;return xt.width=Q,xt.height=Nt,xt.getContext("2d").drawImage(C,0,0,Q,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+Q+"x"+Nt+")."),xt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),C;return C}function m(C){return C.generateMipmaps}function d(C){n.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(C,M,G,$,rt=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Q=M;if(M===n.RED&&(G===n.FLOAT&&(Q=n.R32F),G===n.HALF_FLOAT&&(Q=n.R16F),G===n.UNSIGNED_BYTE&&(Q=n.R8)),M===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.R8UI),G===n.UNSIGNED_SHORT&&(Q=n.R16UI),G===n.UNSIGNED_INT&&(Q=n.R32UI),G===n.BYTE&&(Q=n.R8I),G===n.SHORT&&(Q=n.R16I),G===n.INT&&(Q=n.R32I)),M===n.RG&&(G===n.FLOAT&&(Q=n.RG32F),G===n.HALF_FLOAT&&(Q=n.RG16F),G===n.UNSIGNED_BYTE&&(Q=n.RG8)),M===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RG8UI),G===n.UNSIGNED_SHORT&&(Q=n.RG16UI),G===n.UNSIGNED_INT&&(Q=n.RG32UI),G===n.BYTE&&(Q=n.RG8I),G===n.SHORT&&(Q=n.RG16I),G===n.INT&&(Q=n.RG32I)),M===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),G===n.UNSIGNED_INT&&(Q=n.RGB32UI),G===n.BYTE&&(Q=n.RGB8I),G===n.SHORT&&(Q=n.RGB16I),G===n.INT&&(Q=n.RGB32I)),M===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),G===n.UNSIGNED_INT&&(Q=n.RGBA32UI),G===n.BYTE&&(Q=n.RGBA8I),G===n.SHORT&&(Q=n.RGBA16I),G===n.INT&&(Q=n.RGBA32I)),M===n.RGB&&G===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),M===n.RGBA){let Nt=rt?Pa:me.getTransfer($);G===n.FLOAT&&(Q=n.RGBA32F),G===n.HALF_FLOAT&&(Q=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Q=Nt===Pe?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(C,M){let G;return C?M===null||M===Qr||M===Ds?G=n.DEPTH24_STENCIL8:M===ji?G=n.DEPTH32F_STENCIL8:M===Fo&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Qr||M===Ds?G=n.DEPTH_COMPONENT24:M===ji?G=n.DEPTH_COMPONENT32F:M===Fo&&(G=n.DEPTH_COMPONENT16),G}function E(C,M){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==_i&&C.minFilter!==Ni?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function w(C){let M=C.target;M.removeEventListener("dispose",w),I(M),M.isVideoTexture&&h.delete(M)}function A(C){let M=C.target;M.removeEventListener("dispose",A),y(M)}function I(C){let M=i.get(C);if(M.__webglInit===void 0)return;let G=C.source,$=f.get(G);if($){let rt=$[M.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&S(C),Object.keys($).length===0&&f.delete(G)}i.remove(C)}function S(C){let M=i.get(C);n.deleteTexture(M.__webglTexture);let G=C.source,$=f.get(G);delete $[M.__cacheKey],o.memory.textures--}function y(C){let M=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(M.__webglFramebuffer[$]))for(let rt=0;rt<M.__webglFramebuffer[$].length;rt++)n.deleteFramebuffer(M.__webglFramebuffer[$][rt]);else n.deleteFramebuffer(M.__webglFramebuffer[$]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[$])}else{if(Array.isArray(M.__webglFramebuffer))for(let $=0;$<M.__webglFramebuffer.length;$++)n.deleteFramebuffer(M.__webglFramebuffer[$]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let $=0;$<M.__webglColorRenderbuffer.length;$++)M.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[$]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let G=C.textures;for(let $=0,rt=G.length;$<rt;$++){let Q=i.get(G[$]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(G[$])}i.remove(C)}let P=0;function H(){P=0}function z(){let C=P;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),P+=1,C}function W(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function O(C,M){let G=i.get(C);if(C.isVideoTexture&&pt(C),C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){let $=C.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(G,C,M);return}}e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+M)}function L(C,M){let G=i.get(C);if(C.version>0&&G.__version!==C.version){j(G,C,M);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+M)}function k(C,M){let G=i.get(C);if(C.version>0&&G.__version!==C.version){j(G,C,M);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+M)}function U(C,M){let G=i.get(C);if(C.version>0&&G.__version!==C.version){mt(G,C,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+M)}let K={[So]:n.REPEAT,[Yr]:n.CLAMP_TO_EDGE,[mc]:n.MIRRORED_REPEAT},ot={[_i]:n.NEAREST,[Bm]:n.NEAREST_MIPMAP_NEAREST,[al]:n.NEAREST_MIPMAP_LINEAR,[Ni]:n.LINEAR,[$c]:n.LINEAR_MIPMAP_NEAREST,[$r]:n.LINEAR_MIPMAP_LINEAR},ht={[Hm]:n.NEVER,[Km]:n.ALWAYS,[Gm]:n.LESS,[Nf]:n.LEQUAL,[Wm]:n.EQUAL,[Ym]:n.GEQUAL,[Xm]:n.GREATER,[qm]:n.NOTEQUAL};function Dt(C,M){if(M.type===ji&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Ni||M.magFilter===$c||M.magFilter===al||M.magFilter===$r||M.minFilter===Ni||M.minFilter===$c||M.minFilter===al||M.minFilter===$r)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,K[M.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,K[M.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,K[M.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,ot[M.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,ot[M.minFilter]),M.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ht[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===_i||M.minFilter!==al&&M.minFilter!==$r||M.type===ji&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ie(C,M){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",w));let $=M.source,rt=f.get($);rt===void 0&&(rt={},f.set($,rt));let Q=W(M);if(Q!==C.__cacheKey){rt[Q]===void 0&&(rt[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),rt[Q].usedTimes++;let Nt=rt[C.__cacheKey];Nt!==void 0&&(rt[C.__cacheKey].usedTimes--,Nt.usedTimes===0&&S(M)),C.__cacheKey=Q,C.__webglTexture=rt[Q].texture}return G}function j(C,M,G){let $=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&($=n.TEXTURE_3D);let rt=ie(C,M),Q=M.source;e.bindTexture($,C.__webglTexture,n.TEXTURE0+G);let Nt=i.get(Q);if(Q.version!==Nt.__version||rt===!0){e.activeTexture(n.TEXTURE0+G);let xt=me.getPrimaries(me.workingColorSpace),Et=M.colorSpace===Er?null:me.getPrimaries(M.colorSpace),ce=M.colorSpace===Er||xt===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let ut=v(M.image,!1,r.maxTextureSize);ut=Wt(M,ut);let Ct=s.convert(M.format,M.colorSpace),qt=s.convert(M.type),Yt=x(M.internalFormat,Ct,qt,M.colorSpace,M.isVideoTexture);Dt($,M);let Rt,fe=M.mipmaps,ee=M.isVideoTexture!==!0,ke=Nt.__version===void 0||rt===!0,F=Q.dataReady,_t=E(M,ut);if(M.isDepthTexture)Yt=_(M.format===Ms,M.type),ke&&(ee?e.texStorage2D(n.TEXTURE_2D,1,Yt,ut.width,ut.height):e.texImage2D(n.TEXTURE_2D,0,Yt,ut.width,ut.height,0,Ct,qt,null));else if(M.isDataTexture)if(fe.length>0){ee&&ke&&e.texStorage2D(n.TEXTURE_2D,_t,Yt,fe[0].width,fe[0].height);for(let Z=0,nt=fe.length;Z<nt;Z++)Rt=fe[Z],ee?F&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,Rt.width,Rt.height,Ct,qt,Rt.data):e.texImage2D(n.TEXTURE_2D,Z,Yt,Rt.width,Rt.height,0,Ct,qt,Rt.data);M.generateMipmaps=!1}else ee?(ke&&e.texStorage2D(n.TEXTURE_2D,_t,Yt,ut.width,ut.height),F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ut.width,ut.height,Ct,qt,ut.data)):e.texImage2D(n.TEXTURE_2D,0,Yt,ut.width,ut.height,0,Ct,qt,ut.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ee&&ke&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,Yt,fe[0].width,fe[0].height,ut.depth);for(let Z=0,nt=fe.length;Z<nt;Z++)if(Rt=fe[Z],M.format!==Ti)if(Ct!==null)if(ee){if(F)if(M.layerUpdates.size>0){let St=zf(Rt.width,Rt.height,M.format,M.type);for(let bt of M.layerUpdates){let Qt=Rt.data.subarray(bt*St/Rt.data.BYTES_PER_ELEMENT,(bt+1)*St/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,bt,Rt.width,Rt.height,1,Ct,Qt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,Rt.width,Rt.height,ut.depth,Ct,Rt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Z,Yt,Rt.width,Rt.height,ut.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?F&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,Rt.width,Rt.height,ut.depth,Ct,qt,Rt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Z,Yt,Rt.width,Rt.height,ut.depth,0,Ct,qt,Rt.data)}else{ee&&ke&&e.texStorage2D(n.TEXTURE_2D,_t,Yt,fe[0].width,fe[0].height);for(let Z=0,nt=fe.length;Z<nt;Z++)Rt=fe[Z],M.format!==Ti?Ct!==null?ee?F&&e.compressedTexSubImage2D(n.TEXTURE_2D,Z,0,0,Rt.width,Rt.height,Ct,Rt.data):e.compressedTexImage2D(n.TEXTURE_2D,Z,Yt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?F&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,Rt.width,Rt.height,Ct,qt,Rt.data):e.texImage2D(n.TEXTURE_2D,Z,Yt,Rt.width,Rt.height,0,Ct,qt,Rt.data)}else if(M.isDataArrayTexture)if(ee){if(ke&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,Yt,ut.width,ut.height,ut.depth),F)if(M.layerUpdates.size>0){let Z=zf(ut.width,ut.height,M.format,M.type);for(let nt of M.layerUpdates){let St=ut.data.subarray(nt*Z/ut.data.BYTES_PER_ELEMENT,(nt+1)*Z/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,nt,ut.width,ut.height,1,Ct,qt,St)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Ct,qt,ut.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Yt,ut.width,ut.height,ut.depth,0,Ct,qt,ut.data);else if(M.isData3DTexture)ee?(ke&&e.texStorage3D(n.TEXTURE_3D,_t,Yt,ut.width,ut.height,ut.depth),F&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Ct,qt,ut.data)):e.texImage3D(n.TEXTURE_3D,0,Yt,ut.width,ut.height,ut.depth,0,Ct,qt,ut.data);else if(M.isFramebufferTexture){if(ke)if(ee)e.texStorage2D(n.TEXTURE_2D,_t,Yt,ut.width,ut.height);else{let Z=ut.width,nt=ut.height;for(let St=0;St<_t;St++)e.texImage2D(n.TEXTURE_2D,St,Yt,Z,nt,0,Ct,qt,null),Z>>=1,nt>>=1}}else if(fe.length>0){if(ee&&ke){let Z=Mt(fe[0]);e.texStorage2D(n.TEXTURE_2D,_t,Yt,Z.width,Z.height)}for(let Z=0,nt=fe.length;Z<nt;Z++)Rt=fe[Z],ee?F&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,Ct,qt,Rt):e.texImage2D(n.TEXTURE_2D,Z,Yt,Ct,qt,Rt);M.generateMipmaps=!1}else if(ee){if(ke){let Z=Mt(ut);e.texStorage2D(n.TEXTURE_2D,_t,Yt,Z.width,Z.height)}F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ct,qt,ut)}else e.texImage2D(n.TEXTURE_2D,0,Yt,Ct,qt,ut);m(M)&&d($),Nt.__version=Q.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function mt(C,M,G){if(M.image.length!==6)return;let $=ie(C,M),rt=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+G);let Q=i.get(rt);if(rt.version!==Q.__version||$===!0){e.activeTexture(n.TEXTURE0+G);let Nt=me.getPrimaries(me.workingColorSpace),xt=M.colorSpace===Er?null:me.getPrimaries(M.colorSpace),Et=M.colorSpace===Er||Nt===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let ce=M.isCompressedTexture||M.image[0].isCompressedTexture,ut=M.image[0]&&M.image[0].isDataTexture,Ct=[];for(let nt=0;nt<6;nt++)!ce&&!ut?Ct[nt]=v(M.image[nt],!0,r.maxCubemapSize):Ct[nt]=ut?M.image[nt].image:M.image[nt],Ct[nt]=Wt(M,Ct[nt]);let qt=Ct[0],Yt=s.convert(M.format,M.colorSpace),Rt=s.convert(M.type),fe=x(M.internalFormat,Yt,Rt,M.colorSpace),ee=M.isVideoTexture!==!0,ke=Q.__version===void 0||$===!0,F=rt.dataReady,_t=E(M,qt);Dt(n.TEXTURE_CUBE_MAP,M);let Z;if(ce){ee&&ke&&e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,fe,qt.width,qt.height);for(let nt=0;nt<6;nt++){Z=Ct[nt].mipmaps;for(let St=0;St<Z.length;St++){let bt=Z[St];M.format!==Ti?Yt!==null?ee?F&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,St,0,0,bt.width,bt.height,Yt,bt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,St,fe,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,St,0,0,bt.width,bt.height,Yt,Rt,bt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,St,fe,bt.width,bt.height,0,Yt,Rt,bt.data)}}}else{if(Z=M.mipmaps,ee&&ke){Z.length>0&&_t++;let nt=Mt(Ct[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,fe,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(ut){ee?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ct[nt].width,Ct[nt].height,Yt,Rt,Ct[nt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,fe,Ct[nt].width,Ct[nt].height,0,Yt,Rt,Ct[nt].data);for(let St=0;St<Z.length;St++){let Qt=Z[St].image[nt].image;ee?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,St+1,0,0,Qt.width,Qt.height,Yt,Rt,Qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,St+1,fe,Qt.width,Qt.height,0,Yt,Rt,Qt.data)}}else{ee?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Yt,Rt,Ct[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,fe,Yt,Rt,Ct[nt]);for(let St=0;St<Z.length;St++){let bt=Z[St];ee?F&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,St+1,0,0,Yt,Rt,bt.image[nt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,St+1,fe,Yt,Rt,bt.image[nt])}}}m(M)&&d(n.TEXTURE_CUBE_MAP),Q.__version=rt.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Pt(C,M,G,$,rt,Q){let Nt=s.convert(G.format,G.colorSpace),xt=s.convert(G.type),Et=x(G.internalFormat,Nt,xt,G.colorSpace),ce=i.get(M),ut=i.get(G);if(ut.__renderTarget=M,!ce.__hasExternalTextures){let Ct=Math.max(1,M.width>>Q),qt=Math.max(1,M.height>>Q);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,Q,Et,Ct,qt,M.depth,0,Nt,xt,null):e.texImage2D(rt,Q,Et,Ct,qt,0,Nt,xt,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),At(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,rt,ut.__webglTexture,0,lt(M)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,rt,ut.__webglTexture,Q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function gt(C,M,G){if(n.bindRenderbuffer(n.RENDERBUFFER,C),M.depthBuffer){let $=M.depthTexture,rt=$&&$.isDepthTexture?$.type:null,Q=_(M.stencilBuffer,rt),Nt=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=lt(M);At(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xt,Q,M.width,M.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,xt,Q,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Q,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Nt,n.RENDERBUFFER,C)}else{let $=M.textures;for(let rt=0;rt<$.length;rt++){let Q=$[rt],Nt=s.convert(Q.format,Q.colorSpace),xt=s.convert(Q.type),Et=x(Q.internalFormat,Nt,xt,Q.colorSpace),ce=lt(M);G&&At(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,Et,M.width,M.height):At(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce,Et,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Et,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function kt(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=i.get(M.depthTexture);$.__renderTarget=M,(!$.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),O(M.depthTexture,0);let rt=$.__webglTexture,Q=lt(M);if(M.depthTexture.format===xs)At(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0);else if(M.depthTexture.format===Ms)At(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function de(C){let M=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let $=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),$){let rt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,$.removeEventListener("dispose",rt)};$.addEventListener("dispose",rt),M.__depthDisposeCallback=rt}M.__boundDepthTexture=$}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");kt(M.__webglFramebuffer,C)}else if(G){M.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[$]),M.__webglDepthbuffer[$]===void 0)M.__webglDepthbuffer[$]=n.createRenderbuffer(),gt(M.__webglDepthbuffer[$],C,!1);else{let rt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),gt(M.__webglDepthbuffer,C,!1);else{let $=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ot(C,M,G){let $=i.get(C);M!==void 0&&Pt($.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&de(C)}function Me(C){let M=C.texture,G=i.get(C),$=i.get(M);C.addEventListener("dispose",A);let rt=C.textures,Q=C.isWebGLCubeRenderTarget===!0,Nt=rt.length>1;if(Nt||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=M.version,o.memory.textures++),Q){G.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer[xt]=[];for(let Et=0;Et<M.mipmaps.length;Et++)G.__webglFramebuffer[xt][Et]=n.createFramebuffer()}else G.__webglFramebuffer[xt]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer=[];for(let xt=0;xt<M.mipmaps.length;xt++)G.__webglFramebuffer[xt]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Nt)for(let xt=0,Et=rt.length;xt<Et;xt++){let ce=i.get(rt[xt]);ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&At(C)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let xt=0;xt<rt.length;xt++){let Et=rt[xt];G.__webglColorRenderbuffer[xt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[xt]);let ce=s.convert(Et.format,Et.colorSpace),ut=s.convert(Et.type),Ct=x(Et.internalFormat,ce,ut,Et.colorSpace,C.isXRRenderTarget===!0),qt=lt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,qt,Ct,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,G.__webglColorRenderbuffer[xt])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),gt(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),Dt(n.TEXTURE_CUBE_MAP,M);for(let xt=0;xt<6;xt++)if(M.mipmaps&&M.mipmaps.length>0)for(let Et=0;Et<M.mipmaps.length;Et++)Pt(G.__webglFramebuffer[xt][Et],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Et);else Pt(G.__webglFramebuffer[xt],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);m(M)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let xt=0,Et=rt.length;xt<Et;xt++){let ce=rt[xt],ut=i.get(ce);e.bindTexture(n.TEXTURE_2D,ut.__webglTexture),Dt(n.TEXTURE_2D,ce),Pt(G.__webglFramebuffer,C,ce,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,0),m(ce)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let xt=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(xt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(xt,$.__webglTexture),Dt(xt,M),M.mipmaps&&M.mipmaps.length>0)for(let Et=0;Et<M.mipmaps.length;Et++)Pt(G.__webglFramebuffer[Et],C,M,n.COLOR_ATTACHMENT0,xt,Et);else Pt(G.__webglFramebuffer,C,M,n.COLOR_ATTACHMENT0,xt,0);m(M)&&d(xt),e.unbindTexture()}C.depthBuffer&&de(C)}function at(C){let M=C.textures;for(let G=0,$=M.length;G<$;G++){let rt=M[G];if(m(rt)){let Q=T(C),Nt=i.get(rt).__webglTexture;e.bindTexture(Q,Nt),d(Q),e.unbindTexture()}}}let st=[],R=[];function Ut(C){if(C.samples>0){if(At(C)===!1){let M=C.textures,G=C.width,$=C.height,rt=n.COLOR_BUFFER_BIT,Q=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=i.get(C),xt=M.length>1;if(xt)for(let Et=0;Et<M.length;Et++)e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Et=0;Et<M.length;Et++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),xt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Et]);let ce=i.get(M[Et]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ce,0)}n.blitFramebuffer(0,0,G,$,0,0,G,$,rt,n.NEAREST),l===!0&&(st.length=0,R.length=0,st.push(n.COLOR_ATTACHMENT0+Et),C.depthBuffer&&C.resolveDepthBuffer===!1&&(st.push(Q),R.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,R)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xt)for(let Et=0;Et<M.length;Et++){e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Et]);let ce=i.get(M[Et]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,ce,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let M=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function lt(C){return Math.min(r.maxSamples,C.samples)}function At(C){let M=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function pt(C){let M=o.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function Wt(C,M){let G=C.colorSpace,$=C.format,rt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==bs&&G!==Er&&(me.getTransfer(G)===Pe?($!==Ti||rt!==Ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),M}function Mt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=H,this.setTexture2D=O,this.setTexture2DArray=L,this.setTexture3D=k,this.setTextureCube=U,this.rebindTextures=Ot,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=At}function B2(n,t){function e(i,r=Er){let s,o=me.getTransfer(r);if(i===Ji)return n.UNSIGNED_BYTE;if(i===th)return n.UNSIGNED_SHORT_4_4_4_4;if(i===eh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ef)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Sf)return n.BYTE;if(i===Tf)return n.SHORT;if(i===Fo)return n.UNSIGNED_SHORT;if(i===Qc)return n.INT;if(i===Qr)return n.UNSIGNED_INT;if(i===ji)return n.FLOAT;if(i===Bo)return n.HALF_FLOAT;if(i===Af)return n.ALPHA;if(i===wf)return n.RGB;if(i===Ti)return n.RGBA;if(i===Cf)return n.LUMINANCE;if(i===Rf)return n.LUMINANCE_ALPHA;if(i===xs)return n.DEPTH_COMPONENT;if(i===Ms)return n.DEPTH_STENCIL;if(i===If)return n.RED;if(i===nh)return n.RED_INTEGER;if(i===Pf)return n.RG;if(i===ih)return n.RG_INTEGER;if(i===rh)return n.RGBA_INTEGER;if(i===ll||i===cl||i===hl||i===ul)if(o===Pe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ll)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===cl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===hl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ul)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ll)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===cl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===hl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ul)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sh||i===oh||i===ah||i===lh)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===sh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===oh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ah)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===lh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ch||i===hh||i===uh)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ch||i===hh)return o===Pe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===uh)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===fh||i===dh||i===ph||i===mh||i===gh||i===vh||i===xh||i===_h||i===yh||i===Mh||i===bh||i===Sh||i===Th||i===Eh)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===fh)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dh)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ph)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===mh)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gh)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vh)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xh)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_h)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yh)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mh)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bh)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Sh)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Th)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Eh)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fl||i===Ah||i===wh)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===fl)return o===Pe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ah)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Df||i===Ch||i===Rh||i===Ih)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===fl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ch)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Rh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ih)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ds?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var V2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k2=`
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

}`,td=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let r=new jn,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Oi({vertexShader:V2,fragmentShader:k2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Oe(new Cs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ed=class extends Mr{constructor(t,e){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null,v=new td,m=e.getContextAttributes(),d=null,T=null,x=[],_=[],E=new dt,w=null,A=new bn;A.viewport=new Ie;let I=new bn;I.viewport=new Ie;let S=[A,I],y=new zc,P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let mt=x[j];return mt===void 0&&(mt=new wo,x[j]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(j){let mt=x[j];return mt===void 0&&(mt=new wo,x[j]=mt),mt.getGripSpace()},this.getHand=function(j){let mt=x[j];return mt===void 0&&(mt=new wo,x[j]=mt),mt.getHandSpace()};function z(j){let mt=_.indexOf(j.inputSource);if(mt===-1)return;let Pt=x[mt];Pt!==void 0&&(Pt.update(j.inputSource,j.frame,c||o),Pt.dispatchEvent({type:j.type,data:j.inputSource}))}function W(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",O);for(let j=0;j<x.length;j++){let mt=_[j];mt!==null&&(_[j]=null,x[j].disconnect(mt))}P=null,H=null,v.reset(),t.setRenderTarget(d),p=null,f=null,u=null,r=null,T=null,ie.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(d=t.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",W),r.addEventListener("inputsourceschange",O),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(E),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,gt=null,kt=null;m.depth&&(kt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=m.stencil?Ms:xs,gt=m.stencil?Ds:Qr);let de={colorFormat:e.RGBA8,depthFormat:kt,scaleFactor:s};u=new XRWebGLBinding(r,e),f=u.createProjectionLayer(de),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),T=new Yi(f.textureWidth,f.textureHeight,{format:Ti,type:Ji,depthTexture:new Ha(f.textureWidth,f.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Pt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,e,Pt),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new Yi(p.framebufferWidth,p.framebufferHeight,{format:Ti,type:Ji,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ie.setContext(r),ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function O(j){for(let mt=0;mt<j.removed.length;mt++){let Pt=j.removed[mt],gt=_.indexOf(Pt);gt>=0&&(_[gt]=null,x[gt].disconnect(Pt))}for(let mt=0;mt<j.added.length;mt++){let Pt=j.added[mt],gt=_.indexOf(Pt);if(gt===-1){for(let de=0;de<x.length;de++)if(de>=_.length){_.push(Pt),gt=de;break}else if(_[de]===null){_[de]=Pt,gt=de;break}if(gt===-1)break}let kt=x[gt];kt&&kt.connect(Pt)}}let L=new N,k=new N;function U(j,mt,Pt){L.setFromMatrixPosition(mt.matrixWorld),k.setFromMatrixPosition(Pt.matrixWorld);let gt=L.distanceTo(k),kt=mt.projectionMatrix.elements,de=Pt.projectionMatrix.elements,Ot=kt[14]/(kt[10]-1),Me=kt[14]/(kt[10]+1),at=(kt[9]+1)/kt[5],st=(kt[9]-1)/kt[5],R=(kt[8]-1)/kt[0],Ut=(de[8]+1)/de[0],lt=Ot*R,At=Ot*Ut,pt=gt/(-R+Ut),Wt=pt*-R;if(mt.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Wt),j.translateZ(pt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),kt[10]===-1)j.projectionMatrix.copy(mt.projectionMatrix),j.projectionMatrixInverse.copy(mt.projectionMatrixInverse);else{let Mt=Ot+pt,C=Me+pt,M=lt-Wt,G=At+(gt-Wt),$=at*Me/C*Mt,rt=st*Me/C*Mt;j.projectionMatrix.makePerspective(M,G,$,rt,Mt,C),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function K(j,mt){mt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(mt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let mt=j.near,Pt=j.far;v.texture!==null&&(v.depthNear>0&&(mt=v.depthNear),v.depthFar>0&&(Pt=v.depthFar)),y.near=I.near=A.near=mt,y.far=I.far=A.far=Pt,(P!==y.near||H!==y.far)&&(r.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,H=y.far),A.layers.mask=j.layers.mask|2,I.layers.mask=j.layers.mask|4,y.layers.mask=A.layers.mask|I.layers.mask;let gt=j.parent,kt=y.cameras;K(y,gt);for(let de=0;de<kt.length;de++)K(kt[de],gt);kt.length===2?U(y,A,I):y.projectionMatrix.copy(A.projectionMatrix),ot(j,y,gt)};function ot(j,mt,Pt){Pt===null?j.matrix.copy(mt.matrixWorld):(j.matrix.copy(Pt.matrixWorld),j.matrix.invert(),j.matrix.multiply(mt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(mt.projectionMatrix),j.projectionMatrixInverse.copy(mt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=xc*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let ht=null;function Dt(j,mt){if(h=mt.getViewerPose(c||o),g=mt,h!==null){let Pt=h.views;p!==null&&(t.setRenderTargetFramebuffer(T,p.framebuffer),t.setRenderTarget(T));let gt=!1;Pt.length!==y.cameras.length&&(y.cameras.length=0,gt=!0);for(let Ot=0;Ot<Pt.length;Ot++){let Me=Pt[Ot],at=null;if(p!==null)at=p.getViewport(Me);else{let R=u.getViewSubImage(f,Me);at=R.viewport,Ot===0&&(t.setRenderTargetTextures(T,R.colorTexture,f.ignoreDepthValues?void 0:R.depthStencilTexture),t.setRenderTarget(T))}let st=S[Ot];st===void 0&&(st=new bn,st.layers.enable(Ot),st.viewport=new Ie,S[Ot]=st),st.matrix.fromArray(Me.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(Me.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(at.x,at.y,at.width,at.height),Ot===0&&(y.matrix.copy(st.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),gt===!0&&y.cameras.push(st)}let kt=r.enabledFeatures;if(kt&&kt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&u){let Ot=u.getDepthInformation(Pt[0]);Ot&&Ot.isValid&&Ot.texture&&v.init(t,Ot,r.renderState)}}for(let Pt=0;Pt<x.length;Pt++){let gt=_[Pt],kt=x[Pt];gt!==null&&kt!==void 0&&kt.update(gt,mt,c||o)}ht&&ht(j,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),g=null}let ie=new R0;ie.setAnimationLoop(Dt),this.setAnimationLoop=function(j){ht=j},this.dispose=function(){}}},Us=new Ui,z2=new Ue;function H2(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Ff(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,T,x,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),u(m,d)):d.isMeshPhongMaterial?(s(m,d),h(m,d)):d.isMeshStandardMaterial?(s(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,_)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),v(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,T,x):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Tn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Tn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let T=t.get(d),x=T.envMap,_=T.envMapRotation;x&&(m.envMap.value=x,Us.copy(_),Us.x*=-1,Us.y*=-1,Us.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),m.envMapRotation.value.setFromMatrix4(z2.makeRotationFromEuler(Us)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,T,x){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*T,m.scale.value=x*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,T){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Tn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let T=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function G2(n,t,e,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,x){let _=x.program;i.uniformBlockBinding(T,_)}function c(T,x){let _=r[T.id];_===void 0&&(g(T),_=h(T),r[T.id]=_,T.addEventListener("dispose",m));let E=x.program;i.updateUBOMapping(T,E);let w=t.render.frame;s[T.id]!==w&&(f(T),s[T.id]=w)}function h(T){let x=u();T.__bindingPointIndex=x;let _=n.createBuffer(),E=T.__size,w=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,E,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,_),_}function u(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){let x=r[T.id],_=T.uniforms,E=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let w=0,A=_.length;w<A;w++){let I=Array.isArray(_[w])?_[w]:[_[w]];for(let S=0,y=I.length;S<y;S++){let P=I[S];if(p(P,w,S,E)===!0){let H=P.__offset,z=Array.isArray(P.value)?P.value:[P.value],W=0;for(let O=0;O<z.length;O++){let L=z[O],k=v(L);typeof L=="number"||typeof L=="boolean"?(P.__data[0]=L,n.bufferSubData(n.UNIFORM_BUFFER,H+W,P.__data)):L.isMatrix3?(P.__data[0]=L.elements[0],P.__data[1]=L.elements[1],P.__data[2]=L.elements[2],P.__data[3]=0,P.__data[4]=L.elements[3],P.__data[5]=L.elements[4],P.__data[6]=L.elements[5],P.__data[7]=0,P.__data[8]=L.elements[6],P.__data[9]=L.elements[7],P.__data[10]=L.elements[8],P.__data[11]=0):(L.toArray(P.__data,W),W+=k.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(T,x,_,E){let w=T.value,A=x+"_"+_;if(E[A]===void 0)return typeof w=="number"||typeof w=="boolean"?E[A]=w:E[A]=w.clone(),!0;{let I=E[A];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return E[A]=w,!0}else if(I.equals(w)===!1)return I.copy(w),!0}return!1}function g(T){let x=T.uniforms,_=0,E=16;for(let A=0,I=x.length;A<I;A++){let S=Array.isArray(x[A])?x[A]:[x[A]];for(let y=0,P=S.length;y<P;y++){let H=S[y],z=Array.isArray(H.value)?H.value:[H.value];for(let W=0,O=z.length;W<O;W++){let L=z[W],k=v(L),U=_%E,K=U%k.boundary,ot=U+K;_+=K,ot!==0&&E-ot<k.storage&&(_+=E-ot),H.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=_,_+=k.storage}}}let w=_%E;return w>0&&(_+=E-w),T.__size=_,T.__cache={},this}function v(T){let x={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(x.boundary=4,x.storage=4):T.isVector2?(x.boundary=8,x.storage=8):T.isVector3||T.isColor?(x.boundary=16,x.storage=12):T.isVector4?(x.boundary=16,x.storage=16):T.isMatrix3?(x.boundary=48,x.storage=48):T.isMatrix4?(x.boundary=64,x.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),x}function m(T){let x=T.target;x.removeEventListener("dispose",m);let _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function d(){for(let T in r)n.deleteBuffer(r[T]);o=[],r={},s={}}return{bind:l,update:c,dispose:d}}var Uh=class{constructor(t={}){let{canvas:e=Zm(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,d=null,T=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Nn,this.toneMapping=Tr,this.toneMappingExposure=1;let _=this,E=!1,w=0,A=0,I=null,S=-1,y=null,P=new Ie,H=new Ie,z=null,W=new re(0),O=0,L=e.width,k=e.height,U=1,K=null,ot=null,ht=new Ie(0,0,L,k),Dt=new Ie(0,0,L,k),ie=!1,j=new Io,mt=!1,Pt=!1;this.transmissionResolutionScale=1;let gt=new Ue,kt=new Ue,de=new N,Ot=new Ie,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function st(){return I===null?U:1}let R=i;function Ut(b,B){return e.getContext(b,B)}try{let b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"174"}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",bt,!1),R===null){let B="webgl2";if(R=Ut(B,b),R===null)throw Ut(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let lt,At,pt,Wt,Mt,C,M,G,$,rt,Q,Nt,xt,Et,ce,ut,Ct,qt,Yt,Rt,fe,ee,ke,F;function _t(){lt=new ay(R),lt.init(),ee=new B2(R,lt),At=new ty(R,lt,t,ee),pt=new O2(R,lt),At.reverseDepthBuffer&&f&&pt.buffers.depth.setReversed(!0),Wt=new hy(R),Mt=new S2,C=new F2(R,lt,pt,Mt,At,ee,Wt),M=new ny(_),G=new oy(_),$=new gv(R),ke=new $_(R,$),rt=new ly(R,$,Wt,ke),Q=new fy(R,rt,$,Wt),Yt=new uy(R,At,C),ut=new ey(Mt),Nt=new b2(_,M,G,lt,At,ke,ut),xt=new H2(_,Mt),Et=new E2,ce=new P2(lt),qt=new j_(_,M,G,pt,Q,p,l),Ct=new N2(_,Q,At),F=new G2(R,Wt,At,pt),Rt=new Q_(R,lt,Wt),fe=new cy(R,lt,Wt),Wt.programs=Nt.programs,_.capabilities=At,_.extensions=lt,_.properties=Mt,_.renderLists=Et,_.shadowMap=Ct,_.state=pt,_.info=Wt}_t();let Z=new ed(_,R);this.xr=Z,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let b=lt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=lt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(b){b!==void 0&&(U=b,this.setSize(L,k,!1))},this.getSize=function(b){return b.set(L,k)},this.setSize=function(b,B,X=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=b,k=B,e.width=Math.floor(b*U),e.height=Math.floor(B*U),X===!0&&(e.style.width=b+"px",e.style.height=B+"px"),this.setViewport(0,0,b,B)},this.getDrawingBufferSize=function(b){return b.set(L*U,k*U).floor()},this.setDrawingBufferSize=function(b,B,X){L=b,k=B,U=X,e.width=Math.floor(b*X),e.height=Math.floor(B*X),this.setViewport(0,0,b,B)},this.getCurrentViewport=function(b){return b.copy(P)},this.getViewport=function(b){return b.copy(ht)},this.setViewport=function(b,B,X,q){b.isVector4?ht.set(b.x,b.y,b.z,b.w):ht.set(b,B,X,q),pt.viewport(P.copy(ht).multiplyScalar(U).round())},this.getScissor=function(b){return b.copy(Dt)},this.setScissor=function(b,B,X,q){b.isVector4?Dt.set(b.x,b.y,b.z,b.w):Dt.set(b,B,X,q),pt.scissor(H.copy(Dt).multiplyScalar(U).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(b){pt.setScissorTest(ie=b)},this.setOpaqueSort=function(b){K=b},this.setTransparentSort=function(b){ot=b},this.getClearColor=function(b){return b.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor(...arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha(...arguments)},this.clear=function(b=!0,B=!0,X=!0){let q=0;if(b){let V=!1;if(I!==null){let ct=I.texture.format;V=ct===rh||ct===ih||ct===nh}if(V){let ct=I.texture.type,yt=ct===Ji||ct===Qr||ct===Fo||ct===Ds||ct===th||ct===eh,wt=qt.getClearColor(),It=qt.getClearAlpha(),Kt=wt.r,Jt=wt.g,Ht=wt.b;yt?(g[0]=Kt,g[1]=Jt,g[2]=Ht,g[3]=It,R.clearBufferuiv(R.COLOR,0,g)):(v[0]=Kt,v[1]=Jt,v[2]=Ht,v[3]=It,R.clearBufferiv(R.COLOR,0,v))}else q|=R.COLOR_BUFFER_BIT}B&&(q|=R.DEPTH_BUFFER_BIT),X&&(q|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),qt.dispose(),Et.dispose(),ce.dispose(),Mt.dispose(),M.dispose(),G.dispose(),Q.dispose(),ke.dispose(),F.dispose(),Nt.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Cp),Z.removeEventListener("sessionend",Rp),us.stop()};function nt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let b=Wt.autoReset,B=Ct.enabled,X=Ct.autoUpdate,q=Ct.needsUpdate,V=Ct.type;_t(),Wt.autoReset=b,Ct.enabled=B,Ct.autoUpdate=X,Ct.needsUpdate=q,Ct.type=V}function bt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Qt(b){let B=b.target;B.removeEventListener("dispose",Qt),$e(B)}function $e(b){Pn(b),Mt.remove(b)}function Pn(b){let B=Mt.get(b).programs;B!==void 0&&(B.forEach(function(X){Nt.releaseProgram(X)}),b.isShaderMaterial&&Nt.releaseShaderCache(b))}this.renderBufferDirect=function(b,B,X,q,V,ct){B===null&&(B=Me);let yt=V.isMesh&&V.matrixWorld.determinant()<0,wt=i1(b,B,X,q,V);pt.setMaterial(q,yt);let It=X.index,Kt=1;if(q.wireframe===!0){if(It=rt.getWireframeAttribute(X),It===void 0)return;Kt=2}let Jt=X.drawRange,Ht=X.attributes.position,pe=Jt.start*Kt,Te=(Jt.start+Jt.count)*Kt;ct!==null&&(pe=Math.max(pe,ct.start*Kt),Te=Math.min(Te,(ct.start+ct.count)*Kt)),It!==null?(pe=Math.max(pe,0),Te=Math.min(Te,It.count)):Ht!=null&&(pe=Math.max(pe,0),Te=Math.min(Te,Ht.count));let sn=Te-pe;if(sn<0||sn===1/0)return;ke.setup(V,q,wt,X,It);let Qe,ve=Rt;if(It!==null&&(Qe=$.get(It),ve=fe,ve.setIndex(Qe)),V.isMesh)q.wireframe===!0?(pt.setLineWidth(q.wireframeLinewidth*st()),ve.setMode(R.LINES)):ve.setMode(R.TRIANGLES);else if(V.isLine){let Gt=q.linewidth;Gt===void 0&&(Gt=1),pt.setLineWidth(Gt*st()),V.isLineSegments?ve.setMode(R.LINES):V.isLineLoop?ve.setMode(R.LINE_LOOP):ve.setMode(R.LINE_STRIP)}else V.isPoints?ve.setMode(R.POINTS):V.isSprite&&ve.setMode(R.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)ts("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))ve.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Gt=V._multiDrawStarts,Mn=V._multiDrawCounts,Ee=V._multiDrawCount,Ii=It?$.get(It).bytesPerElement:1,no=Mt.get(q).currentProgram.getUniforms();for(let ei=0;ei<Ee;ei++)no.setValue(R,"_gl_DrawID",ei),ve.render(Gt[ei]/Ii,Mn[ei])}else if(V.isInstancedMesh)ve.renderInstances(pe,sn,V.count);else if(X.isInstancedBufferGeometry){let Gt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Mn=Math.min(X.instanceCount,Gt);ve.renderInstances(pe,sn,Mn)}else ve.render(pe,sn)};function Re(b,B,X){b.transparent===!0&&b.side===Si&&b.forceSinglePass===!1?(b.side=Tn,b.needsUpdate=!0,zl(b,B,X),b.side=yr,b.needsUpdate=!0,zl(b,B,X),b.side=Si):zl(b,B,X)}this.compile=function(b,B,X=null){X===null&&(X=b),d=ce.get(X),d.init(B),x.push(d),X.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(d.pushLight(V),V.castShadow&&d.pushShadow(V))}),b!==X&&b.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(d.pushLight(V),V.castShadow&&d.pushShadow(V))}),d.setupLights();let q=new Set;return b.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ct=V.material;if(ct)if(Array.isArray(ct))for(let yt=0;yt<ct.length;yt++){let wt=ct[yt];Re(wt,X,V),q.add(wt)}else Re(ct,X,V),q.add(ct)}),d=x.pop(),q},this.compileAsync=function(b,B,X=null){let q=this.compile(b,B,X);return new Promise(V=>{function ct(){if(q.forEach(function(yt){Mt.get(yt).currentProgram.isReady()&&q.delete(yt)}),q.size===0){V(b);return}setTimeout(ct,10)}lt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let Ri=null;function ur(b){Ri&&Ri(b)}function Cp(){us.stop()}function Rp(){us.start()}let us=new R0;us.setAnimationLoop(ur),typeof self<"u"&&us.setContext(self),this.setAnimationLoop=function(b){Ri=b,Z.setAnimationLoop(b),b===null?us.stop():us.start()},Z.addEventListener("sessionstart",Cp),Z.addEventListener("sessionend",Rp),this.render=function(b,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(B),B=Z.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,B,I),d=ce.get(b,x.length),d.init(B),x.push(d),kt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),j.setFromProjectionMatrix(kt),Pt=this.localClippingEnabled,mt=ut.init(this.clippingPlanes,Pt),m=Et.get(b,T.length),m.init(),T.push(m),Z.enabled===!0&&Z.isPresenting===!0){let ct=_.xr.getDepthSensingMesh();ct!==null&&Ru(ct,B,-1/0,_.sortObjects)}Ru(b,B,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(K,ot),at=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,at&&qt.addToRenderList(m,b),this.info.render.frame++,mt===!0&&ut.beginShadows();let X=d.state.shadowsArray;Ct.render(X,b,B),mt===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,V=m.transmissive;if(d.setupLights(),B.isArrayCamera){let ct=B.cameras;if(V.length>0)for(let yt=0,wt=ct.length;yt<wt;yt++){let It=ct[yt];Pp(q,V,b,It)}at&&qt.render(b);for(let yt=0,wt=ct.length;yt<wt;yt++){let It=ct[yt];Ip(m,b,It,It.viewport)}}else V.length>0&&Pp(q,V,b,B),at&&qt.render(b),Ip(m,b,B);I!==null&&A===0&&(C.updateMultisampleRenderTarget(I),C.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(_,b,B),ke.resetDefaultState(),S=-1,y=null,x.pop(),x.length>0?(d=x[x.length-1],mt===!0&&ut.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function Ru(b,B,X,q){if(b.visible===!1)return;if(b.layers.test(B.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(B);else if(b.isLight)d.pushLight(b),b.castShadow&&d.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||j.intersectsSprite(b)){q&&Ot.setFromMatrixPosition(b.matrixWorld).applyMatrix4(kt);let yt=Q.update(b),wt=b.material;wt.visible&&m.push(b,yt,wt,X,Ot.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||j.intersectsObject(b))){let yt=Q.update(b),wt=b.material;if(q&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ot.copy(b.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Ot.copy(yt.boundingSphere.center)),Ot.applyMatrix4(b.matrixWorld).applyMatrix4(kt)),Array.isArray(wt)){let It=yt.groups;for(let Kt=0,Jt=It.length;Kt<Jt;Kt++){let Ht=It[Kt],pe=wt[Ht.materialIndex];pe&&pe.visible&&m.push(b,yt,pe,X,Ot.z,Ht)}}else wt.visible&&m.push(b,yt,wt,X,Ot.z,null)}}let ct=b.children;for(let yt=0,wt=ct.length;yt<wt;yt++)Ru(ct[yt],B,X,q)}function Ip(b,B,X,q){let V=b.opaque,ct=b.transmissive,yt=b.transparent;d.setupLightsView(X),mt===!0&&ut.setGlobalState(_.clippingPlanes,X),q&&pt.viewport(P.copy(q)),V.length>0&&kl(V,B,X),ct.length>0&&kl(ct,B,X),yt.length>0&&kl(yt,B,X),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Pp(b,B,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[q.id]===void 0&&(d.state.transmissionRenderTarget[q.id]=new Yi(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?Bo:Ji,minFilter:$r,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace}));let ct=d.state.transmissionRenderTarget[q.id],yt=q.viewport||P;ct.setSize(yt.z*_.transmissionResolutionScale,yt.w*_.transmissionResolutionScale);let wt=_.getRenderTarget();_.setRenderTarget(ct),_.getClearColor(W),O=_.getClearAlpha(),O<1&&_.setClearColor(16777215,.5),_.clear(),at&&qt.render(X);let It=_.toneMapping;_.toneMapping=Tr;let Kt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),d.setupLightsView(q),mt===!0&&ut.setGlobalState(_.clippingPlanes,q),kl(b,X,q),C.updateMultisampleRenderTarget(ct),C.updateRenderTargetMipmap(ct),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Ht=0,pe=B.length;Ht<pe;Ht++){let Te=B[Ht],sn=Te.object,Qe=Te.geometry,ve=Te.material,Gt=Te.group;if(ve.side===Si&&sn.layers.test(q.layers)){let Mn=ve.side;ve.side=Tn,ve.needsUpdate=!0,Dp(sn,X,q,Qe,ve,Gt),ve.side=Mn,ve.needsUpdate=!0,Jt=!0}}Jt===!0&&(C.updateMultisampleRenderTarget(ct),C.updateRenderTargetMipmap(ct))}_.setRenderTarget(wt),_.setClearColor(W,O),Kt!==void 0&&(q.viewport=Kt),_.toneMapping=It}function kl(b,B,X){let q=B.isScene===!0?B.overrideMaterial:null;for(let V=0,ct=b.length;V<ct;V++){let yt=b[V],wt=yt.object,It=yt.geometry,Kt=q===null?yt.material:q,Jt=yt.group;wt.layers.test(X.layers)&&Dp(wt,B,X,It,Kt,Jt)}}function Dp(b,B,X,q,V,ct){b.onBeforeRender(_,B,X,q,V,ct),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),V.onBeforeRender(_,B,X,q,b,ct),V.transparent===!0&&V.side===Si&&V.forceSinglePass===!1?(V.side=Tn,V.needsUpdate=!0,_.renderBufferDirect(X,B,q,V,b,ct),V.side=yr,V.needsUpdate=!0,_.renderBufferDirect(X,B,q,V,b,ct),V.side=Si):_.renderBufferDirect(X,B,q,V,b,ct),b.onAfterRender(_,B,X,q,V,ct)}function zl(b,B,X){B.isScene!==!0&&(B=Me);let q=Mt.get(b),V=d.state.lights,ct=d.state.shadowsArray,yt=V.state.version,wt=Nt.getParameters(b,V.state,ct,B,X),It=Nt.getProgramCacheKey(wt),Kt=q.programs;q.environment=b.isMeshStandardMaterial?B.environment:null,q.fog=B.fog,q.envMap=(b.isMeshStandardMaterial?G:M).get(b.envMap||q.environment),q.envMapRotation=q.environment!==null&&b.envMap===null?B.environmentRotation:b.envMapRotation,Kt===void 0&&(b.addEventListener("dispose",Qt),Kt=new Map,q.programs=Kt);let Jt=Kt.get(It);if(Jt!==void 0){if(q.currentProgram===Jt&&q.lightsStateVersion===yt)return Np(b,wt),Jt}else wt.uniforms=Nt.getUniforms(b),b.onBeforeCompile(wt,_),Jt=Nt.acquireProgram(wt,It),Kt.set(It,Jt),q.uniforms=wt.uniforms;let Ht=q.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ht.clippingPlanes=ut.uniform),Np(b,wt),q.needsLights=s1(b),q.lightsStateVersion=yt,q.needsLights&&(Ht.ambientLightColor.value=V.state.ambient,Ht.lightProbe.value=V.state.probe,Ht.directionalLights.value=V.state.directional,Ht.directionalLightShadows.value=V.state.directionalShadow,Ht.spotLights.value=V.state.spot,Ht.spotLightShadows.value=V.state.spotShadow,Ht.rectAreaLights.value=V.state.rectArea,Ht.ltc_1.value=V.state.rectAreaLTC1,Ht.ltc_2.value=V.state.rectAreaLTC2,Ht.pointLights.value=V.state.point,Ht.pointLightShadows.value=V.state.pointShadow,Ht.hemisphereLights.value=V.state.hemi,Ht.directionalShadowMap.value=V.state.directionalShadowMap,Ht.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ht.spotShadowMap.value=V.state.spotShadowMap,Ht.spotLightMatrix.value=V.state.spotLightMatrix,Ht.spotLightMap.value=V.state.spotLightMap,Ht.pointShadowMap.value=V.state.pointShadowMap,Ht.pointShadowMatrix.value=V.state.pointShadowMatrix),q.currentProgram=Jt,q.uniformsList=null,Jt}function Lp(b){if(b.uniformsList===null){let B=b.currentProgram.getUniforms();b.uniformsList=zo.seqWithValue(B.seq,b.uniforms)}return b.uniformsList}function Np(b,B){let X=Mt.get(b);X.outputColorSpace=B.outputColorSpace,X.batching=B.batching,X.batchingColor=B.batchingColor,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.instancingMorph=B.instancingMorph,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function i1(b,B,X,q,V){B.isScene!==!0&&(B=Me),C.resetTextureUnits();let ct=B.fog,yt=q.isMeshStandardMaterial?B.environment:null,wt=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:bs,It=(q.isMeshStandardMaterial?G:M).get(q.envMap||yt),Kt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Jt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ht=!!X.morphAttributes.position,pe=!!X.morphAttributes.normal,Te=!!X.morphAttributes.color,sn=Tr;q.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(sn=_.toneMapping);let Qe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ve=Qe!==void 0?Qe.length:0,Gt=Mt.get(q),Mn=d.state.lights;if(mt===!0&&(Pt===!0||b!==y)){let Hn=b===y&&q.id===S;ut.setState(q,b,Hn)}let Ee=!1;q.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Mn.state.version||Gt.outputColorSpace!==wt||V.isBatchedMesh&&Gt.batching===!1||!V.isBatchedMesh&&Gt.batching===!0||V.isBatchedMesh&&Gt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Gt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Gt.instancing===!1||!V.isInstancedMesh&&Gt.instancing===!0||V.isSkinnedMesh&&Gt.skinning===!1||!V.isSkinnedMesh&&Gt.skinning===!0||V.isInstancedMesh&&Gt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Gt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Gt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Gt.instancingMorph===!1&&V.morphTexture!==null||Gt.envMap!==It||q.fog===!0&&Gt.fog!==ct||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==ut.numPlanes||Gt.numIntersection!==ut.numIntersection)||Gt.vertexAlphas!==Kt||Gt.vertexTangents!==Jt||Gt.morphTargets!==Ht||Gt.morphNormals!==pe||Gt.morphColors!==Te||Gt.toneMapping!==sn||Gt.morphTargetsCount!==ve)&&(Ee=!0):(Ee=!0,Gt.__version=q.version);let Ii=Gt.currentProgram;Ee===!0&&(Ii=zl(q,B,V));let no=!1,ei=!1,_a=!1,Xe=Ii.getUniforms(),mi=Gt.uniforms;if(pt.useProgram(Ii.program)&&(no=!0,ei=!0,_a=!0),q.id!==S&&(S=q.id,ei=!0),no||y!==b){pt.buffers.depth.getReversed()?(gt.copy(b.projectionMatrix),jm(gt),$m(gt),Xe.setValue(R,"projectionMatrix",gt)):Xe.setValue(R,"projectionMatrix",b.projectionMatrix),Xe.setValue(R,"viewMatrix",b.matrixWorldInverse);let Jn=Xe.map.cameraPosition;Jn!==void 0&&Jn.setValue(R,de.setFromMatrixPosition(b.matrixWorld)),At.logarithmicDepthBuffer&&Xe.setValue(R,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Xe.setValue(R,"isOrthographic",b.isOrthographicCamera===!0),y!==b&&(y=b,ei=!0,_a=!0)}if(V.isSkinnedMesh){Xe.setOptional(R,V,"bindMatrix"),Xe.setOptional(R,V,"bindMatrixInverse");let Hn=V.skeleton;Hn&&(Hn.boneTexture===null&&Hn.computeBoneTexture(),Xe.setValue(R,"boneTexture",Hn.boneTexture,C))}V.isBatchedMesh&&(Xe.setOptional(R,V,"batchingTexture"),Xe.setValue(R,"batchingTexture",V._matricesTexture,C),Xe.setOptional(R,V,"batchingIdTexture"),Xe.setValue(R,"batchingIdTexture",V._indirectTexture,C),Xe.setOptional(R,V,"batchingColorTexture"),V._colorsTexture!==null&&Xe.setValue(R,"batchingColorTexture",V._colorsTexture,C));let gi=X.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&Yt.update(V,X,Ii),(ei||Gt.receiveShadow!==V.receiveShadow)&&(Gt.receiveShadow=V.receiveShadow,Xe.setValue(R,"receiveShadow",V.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(mi.envMap.value=It,mi.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&B.environment!==null&&(mi.envMapIntensity.value=B.environmentIntensity),ei&&(Xe.setValue(R,"toneMappingExposure",_.toneMappingExposure),Gt.needsLights&&r1(mi,_a),ct&&q.fog===!0&&xt.refreshFogUniforms(mi,ct),xt.refreshMaterialUniforms(mi,q,U,k,d.state.transmissionRenderTarget[b.id]),zo.upload(R,Lp(Gt),mi,C)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(zo.upload(R,Lp(Gt),mi,C),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Xe.setValue(R,"center",V.center),Xe.setValue(R,"modelViewMatrix",V.modelViewMatrix),Xe.setValue(R,"normalMatrix",V.normalMatrix),Xe.setValue(R,"modelMatrix",V.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Hn=q.uniformsGroups;for(let Jn=0,Iu=Hn.length;Jn<Iu;Jn++){let fs=Hn[Jn];F.update(fs,Ii),F.bind(fs,Ii)}}return Ii}function r1(b,B){b.ambientLightColor.needsUpdate=B,b.lightProbe.needsUpdate=B,b.directionalLights.needsUpdate=B,b.directionalLightShadows.needsUpdate=B,b.pointLights.needsUpdate=B,b.pointLightShadows.needsUpdate=B,b.spotLights.needsUpdate=B,b.spotLightShadows.needsUpdate=B,b.rectAreaLights.needsUpdate=B,b.hemisphereLights.needsUpdate=B}function s1(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,B,X){Mt.get(b.texture).__webglTexture=B,Mt.get(b.depthTexture).__webglTexture=X;let q=Mt.get(b);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,B){let X=Mt.get(b);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0};let o1=R.createFramebuffer();this.setRenderTarget=function(b,B=0,X=0){I=b,w=B,A=X;let q=!0,V=null,ct=!1,yt=!1;if(b){let It=Mt.get(b);if(It.__useDefaultFramebuffer!==void 0)pt.bindFramebuffer(R.FRAMEBUFFER,null),q=!1;else if(It.__webglFramebuffer===void 0)C.setupRenderTarget(b);else if(It.__hasExternalTextures)C.rebindTextures(b,Mt.get(b.texture).__webglTexture,Mt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ht=b.depthTexture;if(It.__boundDepthTexture!==Ht){if(Ht!==null&&Mt.has(Ht)&&(b.width!==Ht.image.width||b.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(b)}}let Kt=b.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(yt=!0);let Jt=Mt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Jt[B])?V=Jt[B][X]:V=Jt[B],ct=!0):b.samples>0&&C.useMultisampledRTT(b)===!1?V=Mt.get(b).__webglMultisampledFramebuffer:Array.isArray(Jt)?V=Jt[X]:V=Jt,P.copy(b.viewport),H.copy(b.scissor),z=b.scissorTest}else P.copy(ht).multiplyScalar(U).floor(),H.copy(Dt).multiplyScalar(U).floor(),z=ie;if(X!==0&&(V=o1),pt.bindFramebuffer(R.FRAMEBUFFER,V)&&q&&pt.drawBuffers(b,V),pt.viewport(P),pt.scissor(H),pt.setScissorTest(z),ct){let It=Mt.get(b.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+B,It.__webglTexture,X)}else if(yt){let It=Mt.get(b.texture),Kt=B;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,It.__webglTexture,X,Kt)}else if(b!==null&&X!==0){let It=Mt.get(b.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,It.__webglTexture,X)}S=-1},this.readRenderTargetPixels=function(b,B,X,q,V,ct,yt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Mt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&yt!==void 0&&(wt=wt[yt]),wt){pt.bindFramebuffer(R.FRAMEBUFFER,wt);try{let It=b.texture,Kt=It.format,Jt=It.type;if(!At.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!At.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=b.width-q&&X>=0&&X<=b.height-V&&R.readPixels(B,X,q,V,ee.convert(Kt),ee.convert(Jt),ct)}finally{let It=I!==null?Mt.get(I).__webglFramebuffer:null;pt.bindFramebuffer(R.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(b,B,X,q,V,ct,yt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Mt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&yt!==void 0&&(wt=wt[yt]),wt){let It=b.texture,Kt=It.format,Jt=It.type;if(!At.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!At.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=b.width-q&&X>=0&&X<=b.height-V){pt.bindFramebuffer(R.FRAMEBUFFER,wt);let Ht=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Ht),R.bufferData(R.PIXEL_PACK_BUFFER,ct.byteLength,R.STREAM_READ),R.readPixels(B,X,q,V,ee.convert(Kt),ee.convert(Jt),0);let pe=I!==null?Mt.get(I).__webglFramebuffer:null;pt.bindFramebuffer(R.FRAMEBUFFER,pe);let Te=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Jm(R,Te,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Ht),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ct),R.deleteBuffer(Ht),R.deleteSync(Te),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,B=null,X=0){b.isTexture!==!0&&(ts("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,b=arguments[1]);let q=Math.pow(2,-X),V=Math.floor(b.image.width*q),ct=Math.floor(b.image.height*q),yt=B!==null?B.x:0,wt=B!==null?B.y:0;C.setTexture2D(b,0),R.copyTexSubImage2D(R.TEXTURE_2D,X,0,0,yt,wt,V,ct),pt.unbindTexture()};let a1=R.createFramebuffer(),l1=R.createFramebuffer();this.copyTextureToTexture=function(b,B,X=null,q=null,V=0,ct=null){b.isTexture!==!0&&(ts("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,b=arguments[1],B=arguments[2],ct=arguments[3]||0,X=null),ct===null&&(V!==0?(ts("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=V,V=0):ct=0);let yt,wt,It,Kt,Jt,Ht,pe,Te,sn,Qe=b.isCompressedTexture?b.mipmaps[ct]:b.image;if(X!==null)yt=X.max.x-X.min.x,wt=X.max.y-X.min.y,It=X.isBox3?X.max.z-X.min.z:1,Kt=X.min.x,Jt=X.min.y,Ht=X.isBox3?X.min.z:0;else{let gi=Math.pow(2,-V);yt=Math.floor(Qe.width*gi),wt=Math.floor(Qe.height*gi),b.isDataArrayTexture?It=Qe.depth:b.isData3DTexture?It=Math.floor(Qe.depth*gi):It=1,Kt=0,Jt=0,Ht=0}q!==null?(pe=q.x,Te=q.y,sn=q.z):(pe=0,Te=0,sn=0);let ve=ee.convert(B.format),Gt=ee.convert(B.type),Mn;B.isData3DTexture?(C.setTexture3D(B,0),Mn=R.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(C.setTexture2DArray(B,0),Mn=R.TEXTURE_2D_ARRAY):(C.setTexture2D(B,0),Mn=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,B.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,B.unpackAlignment);let Ee=R.getParameter(R.UNPACK_ROW_LENGTH),Ii=R.getParameter(R.UNPACK_IMAGE_HEIGHT),no=R.getParameter(R.UNPACK_SKIP_PIXELS),ei=R.getParameter(R.UNPACK_SKIP_ROWS),_a=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Qe.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Qe.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Kt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Jt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ht);let Xe=b.isDataArrayTexture||b.isData3DTexture,mi=B.isDataArrayTexture||B.isData3DTexture;if(b.isDepthTexture){let gi=Mt.get(b),Hn=Mt.get(B),Jn=Mt.get(gi.__renderTarget),Iu=Mt.get(Hn.__renderTarget);pt.bindFramebuffer(R.READ_FRAMEBUFFER,Jn.__webglFramebuffer),pt.bindFramebuffer(R.DRAW_FRAMEBUFFER,Iu.__webglFramebuffer);for(let fs=0;fs<It;fs++)Xe&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Mt.get(b).__webglTexture,V,Ht+fs),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Mt.get(B).__webglTexture,ct,sn+fs)),R.blitFramebuffer(Kt,Jt,yt,wt,pe,Te,yt,wt,R.DEPTH_BUFFER_BIT,R.NEAREST);pt.bindFramebuffer(R.READ_FRAMEBUFFER,null),pt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(V!==0||b.isRenderTargetTexture||Mt.has(b)){let gi=Mt.get(b),Hn=Mt.get(B);pt.bindFramebuffer(R.READ_FRAMEBUFFER,a1),pt.bindFramebuffer(R.DRAW_FRAMEBUFFER,l1);for(let Jn=0;Jn<It;Jn++)Xe?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,gi.__webglTexture,V,Ht+Jn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,gi.__webglTexture,V),mi?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Hn.__webglTexture,ct,sn+Jn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Hn.__webglTexture,ct),V!==0?R.blitFramebuffer(Kt,Jt,yt,wt,pe,Te,yt,wt,R.COLOR_BUFFER_BIT,R.NEAREST):mi?R.copyTexSubImage3D(Mn,ct,pe,Te,sn+Jn,Kt,Jt,yt,wt):R.copyTexSubImage2D(Mn,ct,pe,Te,Kt,Jt,yt,wt);pt.bindFramebuffer(R.READ_FRAMEBUFFER,null),pt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else mi?b.isDataTexture||b.isData3DTexture?R.texSubImage3D(Mn,ct,pe,Te,sn,yt,wt,It,ve,Gt,Qe.data):B.isCompressedArrayTexture?R.compressedTexSubImage3D(Mn,ct,pe,Te,sn,yt,wt,It,ve,Qe.data):R.texSubImage3D(Mn,ct,pe,Te,sn,yt,wt,It,ve,Gt,Qe):b.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,ct,pe,Te,yt,wt,ve,Gt,Qe.data):b.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,ct,pe,Te,Qe.width,Qe.height,ve,Qe.data):R.texSubImage2D(R.TEXTURE_2D,ct,pe,Te,yt,wt,ve,Gt,Qe);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ee),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ii),R.pixelStorei(R.UNPACK_SKIP_PIXELS,no),R.pixelStorei(R.UNPACK_SKIP_ROWS,ei),R.pixelStorei(R.UNPACK_SKIP_IMAGES,_a),ct===0&&B.generateMipmaps&&R.generateMipmap(Mn),pt.unbindTexture()},this.copyTextureToTexture3D=function(b,B,X=null,q=null,V=0){return b.isTexture!==!0&&(ts("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,b=arguments[2],B=arguments[3],V=arguments[4]||0),ts('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,B,X,q,V)},this.initRenderTarget=function(b){Mt.get(b).__webglFramebuffer===void 0&&C.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?C.setTextureCube(b,0):b.isData3DTexture?C.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?C.setTexture2DArray(b,0):C.setTexture2D(b,0),pt.unbindTexture()},this.resetState=function(){w=0,A=0,I=null,pt.reset(),ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var pl=new N;function Ei(n,t,e,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;pl.copy(t),pl[i]=0,pl.normalize();let c=.5*o/(o+a),h=1-pl.angleTo(n)/l;return Math.sign(pl[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Fh=class extends yi{constructor(t=1,e=1,i=1,r=2,s=.1){if(r=r*2+1,s=Math.min(t/2,e/2,i/2,s),super(1,1,1,r,r,r),r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new N,l=new N,c=new N(t,e,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,g=new N,v=.5/r;for(let m=0,d=0;m<h.length;m+=3,d+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*s,h[m+1]=c.y*Math.sign(a.y)+l.y*s,h[m+2]=c.z*Math.sign(a.z)+l.z*s,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/p)){case 0:g.set(1,0,0),f[d+0]=Ei(g,l,"z","y",s,i),f[d+1]=1-Ei(g,l,"y","z",s,e);break;case 1:g.set(-1,0,0),f[d+0]=1-Ei(g,l,"z","y",s,i),f[d+1]=1-Ei(g,l,"y","z",s,e);break;case 2:g.set(0,1,0),f[d+0]=1-Ei(g,l,"x","z",s,t),f[d+1]=Ei(g,l,"z","x",s,i);break;case 3:g.set(0,-1,0),f[d+0]=1-Ei(g,l,"x","z",s,t),f[d+1]=1-Ei(g,l,"z","x",s,i);break;case 4:g.set(0,0,1),f[d+0]=1-Ei(g,l,"x","y",s,t),f[d+1]=1-Ei(g,l,"y","x",s,e);break;case 5:g.set(0,0,-1),f[d+0]=Ei(g,l,"x","y",s,t),f[d+1]=1-Ei(g,l,"y","x",s,e);break}}};function U0(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new On,c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let p=n[f].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in s){let u=N0(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let v=0;v<o[h].length;++v)p.push(o[h][v][f]);let g=N0(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function N0(n){let t,e,i,r=-1,s=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new Un(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,p=h.count;f<p;f++)for(let g=0;g<e;g++){let v=h.getComponent(f,g);a.setComponent(f+u,g,v)}}else o.set(h.array,l);l+=h.count*e}return r!==void 0&&(a.gpuType=r),a}var Bh=class extends Ss{constructor(){super();let t=new yi;t.deleteAttribute("uv");let e=new Mi({side:Tn}),i=new Mi,r=new nl(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Oe(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new Oe(t,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Oe(t,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new Oe(t,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Oe(t,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new Oe(t,i);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new Oe(t,i);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let f=new Oe(t,Wo(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let p=new Oe(t,Wo(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let g=new Oe(t,Wo(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let v=new Oe(t,Wo(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let m=new Oe(t,Wo(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let d=new Oe(t,Wo(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Wo(n){let t=new Ki;return t.color.setScalar(n),t}var X2=[null,{T:[[193,107],[193,277],[261,107],[261,277],[329,107],[329,277],[397,107],[397,277],[465,107],[465,277],[533,107],[533,277],[284,386],[284,482],[284,577],[382,401],[382,578],[457,401],[457,578],[532,401],[532,578],[76,751],[287,751],[76,858],[287,858],[711,148],[830,112],[830,276],[711,430],[830,397],[830,570],[414,737],[530,701],[530,859],[703,737],[819,701],[819,859]],H:{},J:{},P:[[135,482]],red:[],black:[],white:[]},{T:[[310,169],[284,260],[284,374],[578,169],[552,260],[552,374],[846,169],[820,260],[820,374],[358,490],[516,490],[765,490],[453,672],[453,867],[708,672],[708,867],[597,770],[819,770],[115,672],[191,867],[191,672],[351,672],[115,867],[351,867]],H:{},J:{1:[797,72],2:[115,453],3:[261,72],7:[529,72]},P:[[153,98],[421,98],[689,98],[151,551]],led:[604,548],red:[18,22],black:[17,24],white:[13,14,15,16,19,20,21,23]},{T:[[52,135],[96,404],[428,193],[168,403],[227,403],[244,263],[244,203],[393,389],[393,447],[525,135],[551,497],[880,222],[688,508],[628,508],[677,299],[677,359],[843,520],[843,580],[181,514],[428,514],[525,770],[660,770],[887,770],[56,514],[117,857],[276,857],[152,612],[431,797],[431,857],[431,612],[185,661],[125,661],[322,805],[322,751],[343,661],[403,661]],H:{1:[306,232,1],2:[198,316],3:[306,417,1],4:[658,422],5:[756,328,1],6:[756,550,1],7:[155,712],8:[245,778,1],9:[373,712]},vol:{1:[211,83],2:[657,83],3:[59,823,1]},J:{1:[324,85],2:[408,85],3:[773,85],4:[857,85],5:[59,731,1],6:[59,646,1]},P:[[674,201]],red:[2,3,11,12,26,27],black:[19,20,22,23,28,30],white:[1,10,21,24,25,29]},{T:[[821,155],[365,186],[288,842],[391,842],[821,259],[885,333],[369,264],[592,765],[57,120],[57,432],[664,260],[413,333],[517,153],[110,307],[844,401],[517,333],[379,519],[725,841],[592,395],[118,452],[809,765],[845,841],[759,536],[810,623],[294,620],[885,623],[689,623],[216,684],[413,684],[337,684],[219,150],[680,124]],H:{1:[750,141,1],2:[287,166,1],3:[339,803],4:[613,206,1],5:[750,236,1],6:[170,261,1],7:[287,265,1],8:[578,709],9:[685,399,1],10:[198,452,1],11:[810,486,1],12:[827,709],13:[685,558,1],14:[216,626,1]},J:{1:[877,96],2:[388,103],3:[156,812,1]},P:[[560,535],[108,602]],red:[6,10,12,16,18],black:[22,24,26,29,30],white:[9,13,27,28]}],Wd=[null,{name:"Linh ki\u1EC7n \u0111i\u1EC7n t\u1EED",short:"Linh ki\u1EC7n",sub:"Nh\u1EADn bi\u1EBFt ch\xE2n, ch\u1ECDn thang \u0111o v\xE0 th\u1EED linh ki\u1EC7n b\u1EB1ng VOM.",tag:"R \xB7 C \xB7 Diode \xB7 BJT \xB7 MOSFET"},{name:"Diode v\xE0 ch\u1EC9nh l\u01B0u",short:"Diode",sub:"\u0110o \u0111\u1EB7c tuy\u1EBFn I\u2013V, kh\u1EA3o s\xE1t ch\u1EC9nh l\u01B0u b\xE1n k\u1EF3 v\xE0 c\u1EA7u to\xE0n k\u1EF3.",tag:"Zener \xB7 Schottky \xB7 LED"},{name:"Khu\u1EBFch \u0111\u1EA1i BJT",short:"BJT",sub:"T\xECm \u0111i\u1EC3m t\u0129nh, \u0111o d\xF2ng qua jumper v\xE0 so s\xE1nh \u0111\u1ED9 l\u1EE3i c\xE1c t\u1EA7ng.",tag:"CE1 \xB7 CE2 \xB7 CC"},{name:"JFET v\xE0 MOSFET",short:"FET",sub:"Qu\xE9t \u0111i\u1EC7n \xE1p c\u1ED5ng, t\xECm ng\u01B0\u1EE1ng d\u1EABn v\xE0 quan s\xE1t m\xE9o t\xEDn hi\u1EC7u.",tag:"2N5457 \xB7 IRF540N"},{name:"Khu\u1EBFch \u0111\u1EA1i thu\u1EADt to\xE1n",short:"Op-amp",sub:"\u0110\u1EB7t Rf, ch\u1ECDn offset, \u0111\u1ECDc Pk-Pk v\xE0 ph\xE2n bi\u1EC7t pha hai t\xEDn hi\u1EC7u.",tag:"\u0110\u1EA3o \xB7 Kh\xF4ng \u0111\u1EA3o \xB7 LM358"}],Pr=(n,t=1)=>Array.from({length:n},(e,i)=>i+t),q0=[1.2,220,1e3,1e3,.2,1e4],Y0=[1,10,.02],Hs=(n,t,e=1e4,i={})=>({name:n,type:"ac",pp:t,f:e,...i}),ki=(n,t,e,i,r,s={})=>({name:n,type:t,a:e,b:i,u:r,...s}),Bn=(n,t,e,i)=>ki(n,"dc",t,e,"V",i),hu=(n,t,e)=>ki(n,"amp",t[1],t[2],n==="IB"?"\xB5A":"mA",{open:t[0],...e}),Dr={threshold:2.75,k:185,plateau:3.1},fa=[];function kr(n,t,e,i,r,s,o={}){let a={lab:n,id:t,name:e,subtitle:i,nt:r,panel:s,units:[],hd:[],ground:[],...o};return fa.push(a),a.add=(l,c,h)=>(a.units.push({name:l,note:c,steps:h}),a),a}kr(1,"r","\u0110i\u1EC7n tr\u1EDF","R1 \u2013 R6",Pr(12),[351,185,480,300]).add("\u0110o s\xE1u \u0111i\u1EC7n tr\u1EDF","Ch\u1ECDn \u03A9. M\u1ED7i \u0111i\u1EC7n tr\u1EDF n\u1EB1m gi\u1EEFa hai pad ch\u1EB5n l\u1EBB k\u1EBF nhau. Khi R r\u1EA5t nh\u1ECF, \u0111i\u1EC7n tr\u1EDF c\u1EE7a d\xE2y \u0111o \u1EA3nh h\u01B0\u1EDFng \u0111\xE1ng k\u1EC3.",q0.map((n,t)=>ki("R"+(t+1),"ohm",2*t+1,2*t+2,"\u03A9",{ref:n})));kr(1,"pot","Bi\u1EBFn tr\u1EDF","POT \xB7 10 k\u03A9",[13,14,15],[171,488,319,319],{pot:1,limit:1e4}).add("Ba ch\xE2n POT","T14 l\xE0 con ch\u1EA1y. \u0110o hai \u0111\u1EA7u ngo\xE0i tr\u01B0\u1EDBc, r\u1ED3i so s\xE1nh hai ph\u1EA7n \u1EDF c\xF9ng v\u1ECB tr\xED n\xFAm. T\u1ED5ng hai ph\u1EA7n b\u1EB1ng \u0111i\u1EC7n tr\u1EDF to\xE0n d\u1EA3i.",[ki("Hai \u0111\u1EA7u","ohm",13,15,"\u03A9"),ki("\u0110\u1EA7u tr\xEAn","ohm",13,14,"\u03A9",{pot:3e3}),ki("\u0110\u1EA7u d\u01B0\u1EDBi","ohm",14,15,"\u03A9",{pot:3e3})]);kr(1,"cap","T\u1EE5 \u0111i\u1EC7n","C1 \xB7 C2 \xB7 C3",Pr(6,16),[456,488,275,319]).add("\u0110o \u0111i\u1EC7n dung","C\xE1c t\u1EE5 \u1EA3o \u0111\xE3 \u0111\u01B0\u1EE3c x\u1EA3. Ch\u1ECDn thang \u0111i\u1EC7n dung. \u0110\u1ECDc \u0111\u01A1n v\u1ECB tr\xEAn VOM v\xE0 \u0111\u1ED5i t\u1EEB nF sang \xB5F n\u1EBFu c\u1EA7n.",Y0.map((n,t)=>ki("C"+(t+1),"cap",t===1?19:16+t*2,t===1?18:17+t*2,"\xB5F",{ref:n})));function Xd(n,t,e,i,r,s){let o=kr(1,n,t,s,i,e);for(let[a,l,c]of r){let h=[];for(let[u,f,p]of l)h.push(ki(p+" thu\u1EADn","dio",u,f,"V")),h.push(ki(p+" ng\u01B0\u1EE3c","dio",f,u,"V",{ol:!0}));o.add(a,c+" OL ch\u1EC9 tr\u1EA1ng th\xE1i h\u1EDF \u1EDF thang \u0111o n\xE0y.",h)}return o}Xd("diode","Diode",[178,789,336,295],Pr(4,22),[["D1 \xB7 1N4001",[[23,22,"D1"]],"V\u1EA1ch tr\xEAn th\xE2n l\xE0 K. \u1EDE thang diode, \u0111\u1EB7t \u0111\u1ECF v\xE0o A v\xE0 \u0111en v\xE0o K \u0111\u1EC3 ph\xE2n c\u1EF1c thu\u1EADn."],["D2 \xB7 Zener 1N4728",[[25,24,"D2"]],"VOM ki\u1EC3m tra ti\u1EBFp gi\xE1p thu\u1EADn. Th\xED nghi\u1EC7m Lab 2 d\xF9ng ngu\u1ED3n ngo\xE0i \u0111\u1EC3 kh\u1EA3o s\xE1t v\xF9ng \u0111\xE1nh th\u1EE7ng ng\u01B0\u1EE3c."]],"Ch\u1EC9nh l\u01B0u \xB7 Zener");Xd("bjt","Transistor BJT",[634,780,602,295],Pr(6,32),[["Q4 \xB7 C1815, NPN",[[32,34,"B\u2013E"],[32,33,"B\u2013C"]],"Gi\u1EEF \u0111\u1ECF \u1EDF B, l\u1EA7n l\u01B0\u1EE3t \u0111\u01B0a \u0111en t\u1EDBi E v\xE0 C. \u0110\u1EA3o hai que \u0111\u1EC3 ki\u1EC3m tra chi\u1EC1u ng\u01B0\u1EE3c."],["Q3 \xB7 A1015, PNP",[[37,35,"E\u2013B"],[36,35,"C\u2013B"]],"Gi\u1EEF \u0111en \u1EDF B, l\u1EA7n l\u01B0\u1EE3t \u0111\u01B0a \u0111\u1ECF t\u1EDBi E v\xE0 C. \u0110\u1EA3o hai que \u0111\u1EC3 ki\u1EC3m tra chi\u1EC1u ng\u01B0\u1EE3c."]],"NPN \xB7 PNP");Xd("fet","MOSFET",[769,329,331,626],Pr(6,26),[["Q1 \xB7 IRF540N",[[28,27,"S\u2013D"]],"K\xEAnh N. B\u1EA3n t\u1EADp gi\u1EEF VGS = 0 khi ki\u1EC3m tra diode th\xE2n. G l\xE0 c\u1ED5ng c\xE1ch \u0111i\u1EC7n."],["Q2 \xB7 IRF9540N",[[30,31,"D\u2013S"]],"K\xEAnh P. Chi\u1EC1u diode th\xE2n ng\u01B0\u1EE3c v\u1EDBi k\xEAnh N. M\u1ED9t ph\xE9p \u0111o n\xE0y ch\u01B0a \u0111\u1EE7 k\u1EBFt lu\u1EADn linh ki\u1EC7n t\u1ED1t."]],"Diode th\xE2n v\xE0 c\xE1ch \u0111i\u1EC7n c\u1ED5ng");for(let[n,t]of[["bjt",[[33,34],[36,37]]],["fet",[[26,28,27],[29,31,30]]]]){let e=fa.find(i=>i.id===n);t.forEach(([i,r,s],o)=>{let a=e.units[o],l=(c,h,u)=>a.steps.push(ki(u,"dio",c,h,"V",{ol:!0,isolated:!0}));n==="bjt"?(l(i,r,"C \u2192 E"),l(r,i,"E \u2192 C"),a.note+=" \u0110\u1EC3 h\u1EDF B, ki\u1EC3m tra C v\xE0 E c\u1EA3 hai chi\u1EC1u. \u0110\u1ED3ng h\u1ED3 m\xF4 ph\u1ECFng b\xE1o OL \u1EDF c\u1EA3 hai l\u01B0\u1EE3t n\xE0y."):(l(i,r,"G \u2192 S"),l(r,i,"S \u2192 G"),l(i,s,"G \u2192 D"),l(s,i,"D \u2192 G"),a.note+=" \u0110o th\xEAm G\u2013S v\xE0 G\u2013D c\u1EA3 hai chi\u1EC1u \u0111\u1EC3 ki\u1EC3m tra c\xE1ch \u0111i\u1EC7n c\u1EE7a c\u1ED5ng. M\xF4 h\xECnh t\u0129nh kh\xF4ng l\u01B0u \u0111i\u1EC7n t\xEDch c\u1ED5ng.")})}for(let[n,t,e,i,r,s,o,a]of[[0,"Zener 5,1 V","D1 \xB7 1N4733A",12,3,5.1,100,[207,226,270,412]],[1,"Zener 3,3 V","D2 \xB7 1N4728",5,7,3.3,100,[475,226,270,412]],[2,"Diode Schottky","D3 \xB7 1N5819",5,1,.32,100,[743,226,270,412]],[3,"Diode ph\xE1t s\xE1ng","D4 \xB7 LED",5,2,1.96,220,[475,524,819,200]]]){let l=1+n*3,c=l+1,h=l+2,u=kr(2,"d"+(n+1),t,e,[l,c,h],a,{index:n,ps:i,j:r,ground:[h],pot:n+1,limit:1e4,fixed:o,drop:s});u.add("\u0110o R, ngu\u1ED3n v\xE0 diode","Ng\u1EAFt ngu\u1ED3n, r\xFAt gi\u1EAFc khi \u0111o \u03A9. R g\u1ED3m POT"+(n+1)+" v\xE0 "+o+" \u03A9 n\u1ED1i ti\u1EBFp. C\u1EA5p l\u1EA1i ngu\u1ED3n \u0111\u1EC3 \u0111o V v\xE0 VD. T\xEDnh ID = (V \u2212 VD) / R.",[ki("R t\u1ED5ng","ohm",l,c,"\u03A9",{pot:2e3}),Bn("Ngu\u1ED3n V",l,h,{pot:2e3}),Bn("VD",c,h,{pot:2e3})]),u.add("Qu\xE9t \u0111\u1EB7c tuy\u1EBFn I\u2013V","M\u1ED7i \u0111i\u1EC3m thay \u0111\u1ED5i POT r\u1ED3i \u0111o VD. B\u1EA3ng t\u1EF1 t\xEDnh d\xF2ng t\u1EEB \u0111i\u1EC7n \xE1p r\u01A1i tr\xEAn \u0111i\u1EC7n tr\u1EDF. M\u1EDF Phi\u1EBFu \u0111o \u0111\u1EC3 xem \u0111\u1ED3 th\u1ECB c\xE1c \u0111i\u1EC3m \u0111\xE3 l\u01B0u.",[9e3,6e3,4e3,2e3,1e3,500,300].map((f,p)=>Bn("M\u1EABu "+(p+1),c,h,{pot:f,curve:!0})))}for(let n of[!1,!0]){let e=kr(2,n?"bridge":"half",n?"Ch\u1EC9nh l\u01B0u to\xE0n k\u1EF3":"Ch\u1EC9nh l\u01B0u b\xE1n k\u1EF3",n?"C\u1EA7u D5 \u2013 D8 \xB7 100 \u03A9":"D9 \xB7 100 \u03A9",Pr(6,n?13:19),n?[643,773,475,312]:[227,773,338,312],{ground:n?[14,16]:[20,23,24],circuit:n?[13,14,15,16,18,17]:[19,20,21,24,22,23],full:n});e.add("Quan s\xE1t d\u1EA1ng s\xF3ng",n?"\u0110\u1EA7u ra c\u1EA7u n\u1ED5i gi\u1EEFa T18 (+) v\xE0 T17 (\u2212). B\xE0i t\u1EADp d\xF9ng CH2 vi sai \u1EA3o. Khi \u0111o v\u1EDBi hai \u0111\u1EA7u d\xF2 th\u01B0\u1EDDng, ch\u1ECDn b\xE0i Math \u0111\u1EC3 gi\u1EEF mass chung.":"Ch\u1ECDn sin, offset 0 V. B\u1EA3n t\u1EADp l\u1EA5y 50 Hz v\xE0 nh\u1EADp bi\xEAn \u0111\u1ED9 \u0111\u1EC9nh theo \u0111\u1EC1 d\u01B0\u1EDBi d\u1EA1ng Vpp b\u1EB1ng hai l\u1EA7n Vp.",[6,3].map(i=>Hs(i+" V \u0111\u1EC9nh",2*i,50,{rect:!0,diff:n}))),n&&e.add("Hai \u0111\u1EA7u d\xF2 v\xE0 Math","\u0110o t\u1EEBng \u0111\u1EA7u t\u1EA3i so v\u1EDBi c\xF9ng mass AC r\u1ED3i l\u1EA5y CH1 \u2212 CH2. Kh\xF4ng g\u1EAFn k\u1EB9p mass th\u01B0\u1EDDng v\xE0o T17 ho\u1EB7c T18.",[Hs("CH1 \u2212 CH2",12,50,{rect:!0,math:!0})])}var q2=[100,300,500,1e3,5e3,1e4,15e3,2e4];for(let[n,t,e,i,r]of[["ce1","CE1 \xB7 E chung",Pr(9).concat([19,20,24]),[244,294,474,543],{vH:1,j:1,j5:2,ground:[19,20,24],circuit:[1,19,2,24,3,20],B:5,C:6,E:8,links:[[2,4,5],[1,7,6],[3,8,9]],beta:150,rt:47e3,rb:12e3,rc:3300,re:1e3,rl:1e4,pp:.02}],["ce2","CE2 \xB7 E chung",Pr(10,10).slice(0,9).concat([21,22,23]),[700,430,459,806],{vH:2,j:3,j5:4,ground:[21,22,23],circuit:[10,21,11,23,12,22],B:13,C:16,E:17,links:[[4,14,13],[5,15,16],[6,17,18]],beta:150,rt:47e3,rb:1e4,rc:4700,re:940,rl:47e3,pp:.2,pot:1,limit:1e4}],["cc","CC \xB7 C chung",Pr(12,25),[244,728,472,337],{vH:3,j:6,j5:5,ground:[28,29,30],circuit:[25,28,26,29,27,30],B:34,C:31,E:35,links:[[8,33,34],[7,32,31],[9,35,36]],beta:200,rt:18e3,rb:51e3,rc:0,re:470,rl:470,pp:1}]]){let s=kr(3,n,t,"2SC1815 \xB7 Q"+r.vH,e,i,{ps:12,...r,hd:r.links.map(l=>l[0])}),o=s.ground[0],a=n==="ce2"?{pot:0}:{};s.add("\u0110i\u1EC7n \xE1p t\u0129nh","Ch\u1ECDn ngu\u1ED3n 12 V \u1EDF H"+s.vH+" v\xE0 n\u1ED1i J"+s.j+". Gi\u1EEF c\xE1c jumper d\u1EABn \u0111i\u1EC7n. \u0110\u1EC3 m\xE1y ph\xE1t t\u1EAFt, \u0111o t\u1EEBng c\u1EF1c v\u1EDBi mass r\u1ED3i l\u1EA5y VC \u2212 VE.",[Bn("VB",s.B,o,a),Bn("VC",s.C,o,a),Bn("VE",s.E,o,a),Bn("VCE",s.C,s.E,a)]),s.add("D\xF2ng ph\xE2n c\u1EF1c","Ng\u1EAFt ngu\u1ED3n tr\u01B0\u1EDBc khi th\xE1o c\u1EA7u n\u1ED1i. Chuy\u1EC3n d\xE2y \u0111\u1ECF sang c\u1ED5ng d\xF2ng. \u0110o n\u1ED1i ti\u1EBFp qua \u0111\xFAng c\u1EB7p pad h\u1EDF r\u1ED3i c\u1EA5p ngu\u1ED3n. L\u1EAFp l\u1EA1i jumper tr\u01B0\u1EDBc khi chuy\u1EC3n nh\xE1nh.",s.links.map((l,c)=>hu(["IB","IC","IE"][c],l,a))),s.add("\u0110\u1ED9 l\u1EE3i AC","\u0110\xF3ng \u0111\u1EE7 jumper, \u0111\u1EC3 offset 0. CH1 \u0111o \u0111\u1EA7u v\xE0o v\xE0 CH2 \u0111o \u0111\u1EA7u ra. D\xF9ng Pk-Pk v\xE0 quan h\u1EC7 pha \u0111\u1EC3 x\xE1c \u0111\u1ECBnh d\u1EA5u c\u1EE7a Av.",[Hs("Vin v\xE0 Vout",s.pp,1e4,a)]),n==="ce1"&&s.add("Qu\xE9t t\u1EA7n s\u1ED1","Gi\u1EEF nguy\xEAn bi\xEAn \u0111\u1ED9, thay Frequency r\u1ED3i \u0111o l\u1EA1i. T\u1EE5 gh\xE9p v\xE0 t\u1EE5 bypass l\xE0m thay \u0111\u1ED5i \u0111\u1ED9 l\u1EE3i \u1EDF t\u1EA7n s\u1ED1 th\u1EA5p.",q2.map(l=>Hs(l<1e3?l+" Hz":l/1e3+" kHz",s.pp,l))),n==="ce2"&&s.add("\u1EA2nh h\u01B0\u1EDFng c\u1EE7a POT1 v\xE0 VCC","C\xE1c m\u1ED1c POT1 theo b\u1EA3ng kh\u1EA3o s\xE1t c\u1EE7a nh\xF3m. So s\xE1nh bi\xEAn \u0111\u1ED9 v\xE0 x\xE9n khi \u0111i\u1EC7n \xE1p c\u1EA5p ho\u1EB7c \u0111i\u1EC7n tr\u1EDF collector thay \u0111\u1ED5i.",[12,5].flatMap(l=>[1e3,2500,5e3,7500].map(c=>Hs(l+" V \xB7 "+c/1e3+" k\u03A9",s.pp,1e4,{ps:l,pot:c}))))}for(let n of[!0,!1]){let t=kr(4,n?"jfet":"mos",n?"Q1 \xB7 JFET":"Q3 \xB7 MOSFET ngu\u1ED3n chung",n?"2N5457 \xB7 POT2":"IRF540N \xB7 POT1",n?[2,7,9,10,12,14,17,20,25,28,29,30,31]:[1,5,6,11,13,15,16,19,23,24,26,27,32],n?[231,391,456,703]:[697,347,469,627],n?{ps:12,j:2,hd:[2,6,7,10,14],ground:[28,29,30],pot:2,limit:1e6,D:7,S:17,G:14,top:2,rd:1e4,rs:470,rl:1e6,links:[[2,31,2]],circuit:[9,28,9,30,12,29]}:{ps:12,j:1,hd:[1,4,5,9,11,13],ground:[24,26,27],pot:1,limit:1e6,D:5,S:15,G:11,top:1,rd:1e3,rs:0,rl:1e4,links:[[1,32,1]],circuit:[13,27,13,24,6,26]}),e=Array.from("ABCDE"),i=n?"VDS":"VGS";t.add("Ph\xE2n c\u1EF1c DC","N\u1ED1i J"+t.j+" v\xE0 \u0111\xF3ng \u0111\u1EE7 c\u1EA7u n\u1ED1i. \u0110o l\u1EA7n l\u01B0\u1EE3t c\xE1c hi\u1EC7u \u0111i\u1EC7n th\u1EBF tr\xEAn linh ki\u1EC7n. T\xEDnh ID = VRD / RD v\u1EDBi RD = "+t.rd/1e3+" k\u03A9.",[Bn("VDS",t.D,t.S),Bn("VGS",t.G,t.S),Bn("VRD",t.top,t.D),hu("ID",t.links[0])]),t.add("\u0110\u01B0\u1EDDng t\u1EA3i \xB7 A \u0111\u1EBFn E",n?"\u0110\u1EB7t \u0394 = VDSmax \u2212 VDSmin. A \u1EE9ng v\u1EDBi VDSmin. B, C, D, E l\u1EA7n l\u01B0\u1EE3t b\u1EB1ng \xBC, \xBD, \xBE v\xE0 to\xE0n b\u1ED9 \u0394 theo h\u01B0\u1EDBng d\u1EABn.":"A b\u1EB1ng 0 V, B \u1EDF ng\u01B0\u1EE1ng, C gi\u1EEFa B v\xE0 D, D t\u1EA1i \u0111\u1EA7u v\xF9ng g\u1EA7n nh\u01B0 n\u1EB1m ngang c\u1EE7a \u0111\u01B0\u1EDDng ID v\xE0 E cao h\u01A1n D 1 V. D\xF9ng ng\u01B0\u1EE1ng c\u1EE7a m\xF4 h\xECnh.",e.map(r=>Bn("\u0110i\u1EC3m "+r,n?t.D:t.G,t.S,{point:r,axis:i}))),t.add("S\xF3ng ra \xB7 A \u0111\u1EBFn E","\u0110\u1EB7t \u0111i\u1EC3m t\u0129nh b\u1EB1ng POT tr\u01B0\u1EDBc, sau \u0111\xF3 c\u1EA5p sin 50 mV \u0111\u1EC9nh. \u0110\u1ECDc c\u1EA3 hai k\xEAnh, so \u0111\u1ED9 m\xE9o khi d\u1ECBch \u0111i\u1EC3m Q. \u0110i\u1EC3m ng\u1EAFt c\xF3 th\u1EC3 cho t\xEDn hi\u1EC7u ra g\u1EA7n 0.",e.map(r=>Hs("\u0110i\u1EC3m "+r,.1,1e4,{point:r,axis:i})))}var Y2=[1,1.5,2,2.5,2.6,2.7,2.8,2.9,3,3.5,4],dd=kr(4,"survey","Q2 \xB7 Kh\u1EA3o s\xE1t MOSFET","IRF540N \xB7 \u0111\u1EB7c tuy\u1EBFn ID",[3,4,8,18,21,22],[511,782,854,237],{ps:12,j:3,hd:[3,8,12],ground:[21,22],D:8,S:21,G:18,top:4,rd:1e3,rs:0,links:[[3,3,4]],circuit:[18,22],dcGen:!0});dd.add("Kh\u1EA3o s\xE1t ID theo VGS","\u0110\u1EB7t m\xE1y ph\xE1t \u1EDF ch\u1EBF \u0111\u1ED9 DC t\u1EA1i T18 v\xE0 T22. Trong b\xE0i t\u1EADp, m\u1EE9c cao c\u1EE7a Square 1 Hz, duty 99,09%, offset 0 c\u0169ng \u0111\u01B0\u1EE3c ch\u1EA5p nh\u1EADn. VOM \u0111o VDS. ID = (12 \u2212 VDS) / 1 k\u03A9.",Y2.map(n=>Bn(n+" V",8,21,{gate:n})));dd.add("Ki\u1EC3m tra m\u1ED9t \u0111i\u1EC3m Q","Ch\u1ECDn VDC = 2,9 V. \u0110o VGS, VDS v\xE0 VRD. Khi \u0111o ID, ng\u1EAFt ngu\u1ED3n v\xE0 Output tr\u01B0\u1EDBc khi m\u1EDF HD3.",[Bn("VGS",18,21,{gate:2.9}),Bn("VDS",8,21,{gate:2.9}),Bn("VRD",4,8,{gate:2.9}),hu("ID",dd.links[0],{gate:2.9})]);fa.sort((n,t)=>n.lab-t.lab||(n.lab===4?n.j===t.j?0:[2,3,1].indexOf(n.j)-[2,3,1].indexOf(t.j):0));var da=n=>fa.filter(t=>t.lab===n),$o=n=>fa.find(t=>t.id===n),K0=n=>X2[n];function pa(n,t){let e="";return n.lab===1?e=t<=12?"R"+Math.ceil(t/2):t<=15?["POT \xB7 tr\xEAn","POT \xB7 gi\u1EEFa","POT \xB7 d\u01B0\u1EDBi"][t-13]:t<=21?"C"+(1+Math.floor((t-16)/2))+(t===19?" (+)":t===18?" (\u2212)":""):t<=25?(t<24?"D1":"D2")+(t%2?" \xB7 A":" \xB7 K"):t<=31?(t<29?"Q1":"Q2")+" \xB7 "+"GDS"[(t-26)%3]:(t<35?"Q4":"Q3")+" \xB7 "+"BCE"[(t-32)%3]:n.lab===2?e=t<13?["Ngu\u1ED3n","VD","GND"][(t-1)%3]:["AC v\xE0o","AC chung","AC v\xE0o","AC chung","DC\u2212","DC+","AC v\xE0o","GND","AC v\xE0o","Ra","GND","GND"][t-13]:n.lab===3?e=n.ground.includes(t)?"GND":t===n.B?"Base":t===n.C?"Collector":t===n.E?"Emitter":t===n.circuit[0]?"AC v\xE0o":t===n.circuit[2]?"Sau t\u1EE5 gh\xE9p":t===n.circuit[4]?"AC ra":"HD"+(n.links.find(i=>i.slice(1).includes(t))?.[0]||""):e=n.ground.includes(t)?"GND":t===n.G?"Gate":t===n.D?"Drain":t===n.S?"Source":t===n.top?"\u0110\u1EA7u tr\xEAn RD":t===n.circuit[0]?"AC v\xE0o":t===n.circuit[4]?"AC ra":[10,16].includes(t)?"Sau t\u1EE5 gh\xE9p":[31,32,3].includes(t)?"+12 V":"\u0110i\u1EC3m \u0111o",e}for(let n of da(3)){for(let t of n.units.slice(0,3))t.steps=[12,5].flatMap(e=>t.steps.map(i=>({...i,name:i.name+" \xB7 "+e+" V",ps:e})));n.units[0].note="\u0110\u1EB7t H"+n.vH+" theo \u0111i\u1EC7n \xE1p c\u1EE7a t\u1EEBng h\xE0ng v\xE0 n\u1ED1i gi\u1EAFc t\u01B0\u01A1ng \u1EE9ng. \u0110\xF3ng \u0111\u1EE7 jumper, t\u1EAFt Output, \u0111o t\u1EEBng c\u1EF1c v\u1EDBi mass r\u1ED3i l\u1EA5y VC \u2212 VE."}var bl=[{code:1,id:"ce2",figure:2,pot:5e3,ps:12},{code:2,id:"ce1",figure:1,pot:null,ps:5}];for(let n of bl){let t=$o(n.id),e={ps:n.ps,pot:n.pot},i=t.circuit.slice();i[2]=i[0],i[3]=i[1],n.unit=t.units.length,t.add("Th\u0103m "+n.code+" \xB7 IC, VBE v\xE0 Av","H\xECnh "+n.figure+" theo m\u1EABu th\u0103m n\u0103m 2025\u20132026. "+(n.pot?"Ch\u1EC9nh POT1 khi ch\u01B0a c\u1EA5p ngu\u1ED3n. ":"")+"\u0110o IC n\u1ED1i ti\u1EBFp, ng\u1EAFt ngu\u1ED3n, g\u1EAFn l\u1EA1i jumper r\u1ED3i \u0111o tr\u1EF1c ti\u1EBFp VBE. Sau \u0111\xF3 CH1 \u0111o t\u1EA1i AC IN tr\u01B0\u1EDBc t\u1EE5. T\xEDn hi\u1EC7u 0,01 V \u0111\u1EC9nh t\u01B0\u01A1ng \u1EE9ng 20 mVpp. N\u1EBFu ng\xF5 ra b\u1ECB x\xE9n, ghi t\u1EC9 s\u1ED1 Vpp v\xE0 t\xECnh tr\u1EA1ng d\u1EA1ng s\xF3ng.",[hu("IC",t.links[1],e),Bn("VBE",t.B,t.E,e),Hs("Vin, Vout v\xE0 Av",.02,1e4,{...e,wires:i})]),t.units[n.unit].ticket=n}var ar=(n,t,e)=>Math.max(t,Math.min(n,e)),ns=(n,t)=>n*t/(n+t),O0=(n,t)=>Math.abs(n-t)<1e-7,Qi=(n,t,e,i)=>e===n&&i===t?1:e===t&&i===n?-1:0;function qd(n,t,e,i=38){let r=n(t);if(Math.abs(r)<1e-12)return t;for(let s=0;s<i;s++){let o=(t+e)*.5;n(o)*r>0?t=o:e=o}return(e+t)*.5}function K2(n,t,e,i,r,s,o){if(!e||!i)return null;if(e===i)return 0;if(n===1){if(r==="ohm"){for(let[a,l]of q0.entries())if(Qi(e,i,1+2*a,2+2*a))return l;if(Qi(e,i,13,14))return s;if(Qi(e,i,14,15))return 1e4-s;if(Qi(e,i,13,15))return 1e4}if(r==="cap"){for(let[a,l]of Y0.entries())if(Qi(e,i,16+a*2,17+a*2))return l}if(r==="dio")return{"23/22":.618,"25/24":.711,"32/33":.672,"32/34":.694,"36/35":.684,"37/35":.702,"28/27":.555,"30/31":.573}[e+"/"+i]??null}if(n===2){if(r==="ohm"){if(o.index!=null&&Qi(e,i,o.nt[0],o.nt[1]))return o.fixed+s;if(o.ground.includes(e)&&o.ground.includes(i))return 0;if(Qi(e,i,17,18)||e===22&&o.ground.includes(i)||i===22&&o.ground.includes(e))return 100}if(r==="dio")return{"3/2":.7,"6/5":.71,"8/9":.31,"11/12":1.91,"19/22":.65,"21/22":.65}[e+"/"+i]??null}return null}function Z2(n,t,e){let i=n.fixed+e,r=l=>n.index<2?Math.max(0,n.drop+.085*Math.log(Math.max(l,.001)/.005)):Math.max(0,n.drop+(n.index===2?.037:.067)*Math.log(Math.max(l,1e-13)/.005)),s=t?qd(l=>l*i+r(l)-t,0,t/i):0,o=t-i*s;return{node:{[n.nt[0]]:t,[n.nt[1]]:o,[n.nt[2]]:0},row:{"R (\u03A9)":i,"V (V)":t,"VD (V)":o,"ID (mA)":s*1e3},id:s*1e3}}function J2(n,t){let e=t?Math.abs(n):Math.max(0,n);if(!e)return 0;let i=t?2:1,r=0,s=e;for(let o=0;o<23;o++){let a=(r+s)/2,l=.048*Math.log1p(a/155e-8);a+i*l>e?s=a:r=a}return(s+r)/2}function j2(n,t,e,i){let r=t*n.rb/(n.rt+n.rb),s=ns(n.rt,n.rb),o=n.re,a=n.rc+(n.pot?e:0),l=Math.max((r-.68)/(s+(n.beta+1)*o),0),c=n.beta*l,h=c+l,u=h*o,f=t-c*a,p=l?u+.68:r,g=l?"T\xEDch c\u1EF1c":"Ng\u1EAFt";l&&a>0&&f-u<.2&&(u=((r-.75)/s+(t-.2)/a)/(1/o+1/s+1/a),p=u+.75,f=u+.2,l=Math.max(0,(r-p)/s),c=Math.max(0,(t-f)/a),h=c+l,g="B\xE3o h\xF2a");let v=n.id==="cc",m=n.id==="ce2",d=h?.02585/h:1e9,T=2*Math.PI*i,x=m?470:o,_=T*x*(m?100:10)*1e-6,E=v?d+ns(o,n.rl):d+(m?470:0)+x/(1+_*_),w=v?0:-x*_/(1+_*_),A=Math.hypot(E,w),I=ns(s,(n.beta+1)*A),S=m?560:0,y=1/(T*(v?1:10)*1e-6),P=I/Math.hypot(S+I,y),H=Math.atan2(y,S+I),z=v?ns(o,d+S/(n.beta+1)):a,W=1/(T*(z+n.rl)*1e-5),O=(v?ns(o,n.rl):-ns(a,n.rl)*n.beta/(n.beta+1))/A/Math.hypot(1,W),L=Math.atan2(-w,E)+Math.atan(W),k=v?u:f,U={};for(let K of n.ground)U[K]=0;for(let[K,[,ot,ht]]of n.links.entries())U[ot]=U[ht]=[p,f,u][K];return U[n.circuit[0]]=U[n.circuit[4]]=0,U[n.circuit[2]]=p,{node:U,currents:[l*1e3,c*1e3,h*1e3],av:O,phase:L,vinRatio:P,vinPhase:H,rin:I,Rout:z,base:k,low:v?0:u+.2,high:v?Math.max(0,t-.2):t,region:g,row:{"VB (V)":p,"VC (V)":f,"VE (V)":u,"VCE (V)":f-u,"VBE (V)":p-u,"IB (\xB5A)":l*1e6,"IC (mA)":c*1e3,"IE (mA)":h*1e3,"\u03B2 DC":l?c/l:0,"re (\u03A9)":h?d:0,"Rin(base) (\u03A9)":(n.beta+1)*A,"Zin (\u03A9)":I,"Zout (\u03A9)":z,"Av nh\u1ECF":O,"Ai \u2248":O*I/n.rl,V\u00F9ng:g}}}function Z0(n,t,e){let i=n.id==="jfet",r=i?-1.5:Dr.threshold,s=i?.72:Dr.k,o=a=>{let l=Math.max(0,t-a*(n.rd+n.rs)*.001),c=i?Math.min(.48,e-n.rs*a*.001):e,h=Math.max(c-r,0);return s*(l>=h?h*h:l*(2*h-l))};return!t||!o(0)?0:qd(a=>o(a)-a,0,t*1e3/(n.rd+n.rs),29)}function J0(n,t,e,i,r=0){let s=n.id==="jfet",o=n.dcGen?r:t*e/(1e6+e),a=Z0(n,t,o),l=a*n.rs/1e3,c=t-a*n.rd/1e3,h=c-l,u=s?Math.min(o,l+.48):o,f=u-l,p=f-(s?-1.5:Dr.threshold),g=p<=0||!t?"Ng\u1EAFt":h>=p?"B\xE3o h\xF2a":"Ohmic",v=2*(s?.72:Dr.k)*Math.max(0,Math.min(h,p))*.001,m=h>=p?1e6:1e3/(2*(s?.72:Dr.k)*Math.max(1e-6,p-h)),d=2*Math.PI*i,T=d*1e-5*n.rs,x=v*n.rs,_=-v*ns(ns(n.rd,n.rl||1e9),m)*Math.hypot(1,T)/Math.hypot(1+x,T),E={[n.D]:c,[n.G]:u,[n.S]:l,[n.top]:t,[n.links[0][1]]:t};for(let w of n.ground)E[w]=0;return n.dcGen||(E[n.circuit[0]]=E[n.circuit[4]]=0,E[s?10:16]=E[s?20:19]=u,E[s?25:23]=0),{node:E,currents:[a],av:_,phase:Math.atan(T)-Math.atan(T/(1+x)),vinPhase:0,vinRatio:1,region:g,base:c,low:l,high:t,vg:u,row:{"VGS (V)":f,"VDS (V)":h,"VRD (V)":t-c,"ID (mA)":a,V\u00F9ng:g}}}function j0(n,t,e,i=1e4,r=0){return n.lab===3?j2(n,t,e,i):n.lab===4?J0(n,t,e,i,r):n.lab===2&&n.index!=null?Z2(n,t,e):{node:{},row:{}}}function $2(n){if(n.id==="mos"){let{threshold:s,plateau:o}=Dr;return[0,s,(s+o)/2,o,o+1].map(a=>({value:a,pot:Math.round(a*1e6/(12-a))}))}let t=s=>J0(n,12,s,1e4).row["VDS (V)"],e=t(0),i=t(1e6),r=e-i;return[i,r*.25,r*.5,r*.75,r].map((s,o)=>({value:s,pot:o?Math.round(qd(a=>t(a)-s,0,1e6)):1e6}))}for(let n of fa)if(["mos","jfet"].includes(n.id)){n.q=$2(n);for(let t of n.units)for(let e of t.steps)if(e.point){let i=n.q["ABCDE".indexOf(e.point)];e.pot=i.pot,e.target=i.value}}var Gs=()=>0;function Ks(n,t,e=512){let i=1/0,r=-1/0,s=0,o=0;for(let a=0;a<e;a++){let l=n(a/e);i=Math.min(i,l),r=Math.max(r,l),s+=l,o+=l*l}return{fn:n,mn:i,mx:r,mean:s/e,sq:o/e,f:t,pp:r-i}}function Q2(n,t,e,i,r){let s=e.v*(e.hi?1:2),o=e.o*(e.hi?1:2),a=e.w==="DC"?0:s*.5,l=g=>i?o+a*vd(e.w,g+e.p/360,e.duty):0,c={},h=!1,u="",f=Gs,p=e.f;if(n.lab===2&&n.circuit){c[n.circuit[0]]=c[n.circuit[2]]=l;let g=v=>J2(l(v),n.full);f=g,n.full?(c[18]=v=>(l(v)+g(v))*.5,c[17]=v=>(l(v)-g(v))*.5,Math.abs(o)<1e-6&&e.w==="Sine"&&(p*=2)):c[22]=g,u=n.full?"Hai n\u1EEDa chu k\u1EF3 c\xF9ng chi\u1EC1u tr\xEAn t\u1EA3i.":"Diode ch\u1EB7n n\u1EEDa chu k\u1EF3 \xE2m."}else if(n.circuit&&!n.dcGen){let g=n.circuit[0],v=n.circuit[4],m=n.circuit[2];c[g]=l;let d=_=>i&&r?a*t.vinRatio*vd(e.w,_+e.p/360+t.vinPhase/(Math.PI*2),e.duty):0;g!==m&&(c[m]=_=>(t.node[m]||0)+d(_)),n.lab===4&&(c[n.id==="jfet"?10:16]=_=>t.vg+d(_));let T=_=>{if(!r)return 0;if(n.id==="mos"){let w=Z0(n,12,t.vg+d(_));return t.base+(12-n.rd*w*.001-t.base)*n.rl/(n.rd+n.rl)}let E=t.base+t.av*d(_+t.phase/(2*Math.PI));return ar(E,t.low,t.high)},x=Ks(T,e.f);f=_=>T(_)-x.mean,i&&r&&(h=n.id==="mos"?t.vg-a<=Dr.threshold||t.vg+a>=Dr.threshold+Math.sqrt(12/Dr.k):x.mn<=t.low+1e-4||x.mx>=t.high-1e-4,u=h?"D\u1EA1ng s\xF3ng b\u1ECB gi\u1EDBi h\u1EA1n ho\u1EB7c ng\u1EAFt m\u1ED9t ph\u1EA7n. Xem l\u1EA1i \u0111i\u1EC3m t\u0129nh v\xE0 bi\xEAn \u0111\u1ED9.":t.av>=0?"S\xF3ng ra c\xF9ng chi\u1EC1u v\u1EDBi s\xF3ng v\xE0o.":"S\xF3ng ra \u0111\u1EA3o chi\u1EC1u so v\u1EDBi s\xF3ng v\xE0o."),c[v]=f}for(let[g,v]of Object.entries(t.node))c[g]||(c[g]=()=>v);for(let g of n.ground)c[g]=Gs;return{trace:c,clip:h,notes:u,input:l,out:f,outF:p}}function uu(n){let t=String(n??"").trim().replace(/^[−–]/,"-");if(!/^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:e[+-]?\d+)?$/i.test(t))return NaN;let e=Number(t.replace(",","."));return Number.isFinite(e)?e:NaN}function fu(n,t){return!!n&&[n.f,n.o,n.v,n.p].every(Number.isFinite)&&n.f>=1e-6&&n.f<=2e8&&n.v>0&&typeof n.hi=="boolean"&&typeof n.on=="boolean"&&(["Sine","Harmonic","Pulse","Ramp","Square"].includes(n.w)||t&&n.w==="DC")&&Math.abs(n.o)+(n.w==="DC"?0:n.v/2)<=(n.hi?10:5)+1e-8&&(!t||Number.isFinite(n.duty)&&n.duty>0&&n.duty<100)}var oi=(n,t,e)=>Array.isArray(n)&&n.length===t&&n.every(e),Al=n=>typeof n=="boolean",Zh=(n,t)=>oi(n,t,Al),ir=(n,t)=>Number.isInteger(n)&&n>=0&&n<t,$0=n=>oi(n,4,t=>t===1||t===10);function tM(n){return n&&Zh(n.on,4)&&Zh(n.inv,4)&&Al(n.math)&&Al(n.run)&&oi(n.v,4,t=>Number.isFinite(t)&&t>0&&t<=5)&&oi(n.pos,4,Number.isFinite)&&oi(n.coupling,4,t=>["DC","AC","GND"].includes(t))&&oi(n.probe,4,t=>[1,10,100,1e3].includes(t))&&oi(n.m,5,t=>Array.isArray(t)&&t.length===2&&ir(t[0],4)&&ir(t[1],Cl.length))&&ir(n.op,3)&&ir(n.tr,4)&&[1,-1].includes(n.slope)&&[n.x,n.level,n.time].every(Number.isFinite)&&n.time>0&&n.time<=50}function eM(n,t){let e="ce124.studio.v1.gen"+(t?"14":"5");try{if(n){localStorage.setItem(e,JSON.stringify({...ae(),on:!1})),ft("\u0110\xE3 l\u01B0u c\xE0i \u0111\u1EB7t CH"+(De+1)+".");return}let i=localStorage.getItem(e)||localStorage.getItem("ce124sig");if(!i)return ft("Ch\u01B0a c\xF3 c\u1EA5u h\xECnh \u0111\xE3 l\u01B0u.");let r=JSON.parse(i);if(t&&r&&r.duty==null&&(r.duty=50),!fu(r,t))throw Error();tn[De]={...r,p:r.p%360,on:!1},cn=r.w==="DC"?2:0,Hi=0,le="",ft("\u0110\xE3 n\u1EA1p c\u1EA5u h\xECnh. Output \u0111ang t\u1EAFt.")}catch{ft("Ch\u01B0a th\u1EC3 "+(n?"l\u01B0u":"\u0111\u1ECDc")+" c\u1EA5u h\xECnh. B\u1EA1n v\u1EABn c\xF3 th\u1EC3 ch\u1EC9nh m\xE1y tr\u1EF1c ti\u1EBFp.")}}function nM(n,t,e,i){if(!(n.pp>1e-10&&t>0&&e>0))return null;let r=1536,s=t/e,o=i===9||i===11,a=i<10?o?.9:.1:.5,l=i<10?1-a:.5,c=(n.fn(0)-n.mn)/n.pp,h=-1;for(let u=1;u<=2*r;u++){let f=(n.fn(s*u/r)-n.mn)/n.pp,p=(v,m)=>m?c>v&&f<=v:c<v&&f>=v,g=v=>(u-1+(v-c)/(f-c))/(r*e);if(h<0&&p(a,o)&&(h=g(a)),h>=0&&p(l,i<10?o:!o))return g(l)-h;c=f}return null}function iM(n,t,e){if(!t)return"";let i=ai(n),r=e||Vn.f;if(Ce||!rp()||!it.on[n]||i.out||r*it.time*10<1-1e-9||r*it.time>100||i.pp<1e-10&&[1,2,8,9,10,11].includes(t))return"?";if(t===1)return hs(r);if(t===2)return ss(1/r);if(t>=8){let o=nM(i,Vn.f,r,t);return o==null?"?":ss(o)}let s=[i.mean,i.pp,i.rms,i.mn,i.mx][t-3];return wl(Number(s.toPrecision(4)))}function Q0(n,t,e){return e===2?i=>n.fn(i)*t.fn(i):e===1?i=>n.fn(i)+t.fn(i):i=>n.fn(i)-t.fn(i)}function rM(n){return Be?"B\u1EADt m\xE1y ph\xE1t tr\u01B0\u1EDBc.":n===ae()&&le?"X\xE1c nh\u1EADn s\u1ED1 \u0111ang nh\u1EADp b\u1EB1ng ph\xEDm \u0111\u01A1n v\u1ECB ho\u1EB7c b\u1EA5m Cancel.":""}var pd=new WeakMap;function sM(n){if(!n||!n.a)return;let t=pd.get(n);if(t)return t;let e=n.a.map(r=>({f:r.f??n.f,mn:r.mn,mx:r.mx,mean:r.mean,sq:r.sq,samples:r.mn===r.mx?[r.mn]:Array.from({length:1024},(s,o)=>r.fn(o/1024))})),i={f:n.f,clip:!!n.clip,probes:n.probes||nn.slice(),channels:e};return pd.set(n,i),i}function oM(n){let t=s=>Number.isFinite(s)&&s>0&&s<=4e8,e=s=>Number.isFinite(s)&&Math.abs(s)<=1e6;if(!n||!t(n.f)||!$0(n.probes)||!Al(n.clip)||!oi(n.channels,4,s=>s&&t(s.f)&&[s.mn,s.mx,s.mean,s.sq].every(e)&&s.mn<=s.mx&&s.sq>=0&&(oi(s.samples,1,e)||oi(s.samples,1024,e))))return null;let r={a:n.channels.map(({f:s,mn:o,mx:a,mean:l,sq:c,samples:h})=>{let u=h.length;return{fn:p=>{if(u===1)return h[0];let g=(p-Math.floor(p))*u,v=Math.floor(g)%u;return h[v]+(h[(v+1)%u]-h[v])*(g-Math.floor(g))},mn:o,mx:a,mean:l,sq:c,f:s,pp:a-o}}),f:n.f,clip:n.clip,probes:n.probes};return pd.set(r,n),r}var J=n=>document.getElementById(n),Ws=(n,t,e)=>Math.min(e,Math.max(t,n)),rr=n=>Number(n.toFixed(5))+"",ml=n=>uu(J(n).value),Be=!1,Or=-1,Vh;function ft(n){if(J("dialog")?.open){J("note").style.display="none";let t=J("alertText");t||(t=document.createElement("p"),t.id="alertText",t.className="warn",J("dialog").append(t)),t.hidden=!1,t.textContent=n,clearTimeout(Vh),Vh=setTimeout(()=>{t.hidden=!0},4900);return}J("note").textContent=n,J("note").style.display="block",clearTimeout(Vh),Vh=setTimeout(()=>J("note").style.display="none",3400)}var tg=[1e-4,2e-4,5e-4,.001,.002,.005,.01,.02,.05,.1,.2,.5,1,2,5],du=[1,2.5,5].flatMap(()=>[]);for(let n=-9;n<=1;n++)for(let t of[1,2.5,5])t*10**n>=5e-9&&du.push(+(t*10**n).toPrecision(5));function eg(){it={on:[!0,!0,!1,!1],v:[.5/nn[0],1/nn[1],1,1],pos:[-1.9,1.7,0,0],coupling:["DC","DC","DC","DC"],probe:nn.slice(),inv:[!1,!1,!1,!1],time:.005,x:0,tr:0,level:0,slope:1,run:!0,m:Array.from({length:5},()=>[0,0]),math:!1,op:0},We="measure",Zs=0,si=0}var ng=["Frequency","Amplitude","Offset","Phase","Period","HighLevel","LowLevel","Delay"],ig=[["\u03BCHz","mHz","Hz","kHz","MHz"],["mVpp","Vpp","mVrms","Vrms"],["mVdc","Vdc"],["\xB0"],["ns","\u03BCs","ms","s"],["mV","V"],["mV","V"],["ns","\u03BCs","ms","s"]],aM=[[1e-6,.001,1,1e3,1e6],[.001,1,.002828427,2.828427],[.001,1],[1],[1e-9,1e-6,.001,1],[.001,1],[.001,1],[1e-9,1e-6,.001,1]];function Yd(){let n=ae();return[n.f,n.v,n.o,n.p,1/n.f,n.o+n.v/2,n.o-n.v/2,-n.p/360/n.f]}function Kd(n){Or=-1;let t=ae(),e=Yd();if(Be)return ft("B\u1EADt m\xE1y ph\xE1t tr\u01B0\u1EDBc.");if(!Number.isFinite(n)||[0,1,4].includes(cn)&&n<=0)return ft("Gi\xE1 tr\u1ECB kh\xF4ng h\u1EE3p l\u1EC7. Ki\u1EC3m tra d\u1EA5u v\xE0 \u0111\u01A1n v\u1ECB.");let i={...t};switch(cn){case 0:i.f=n;break;case 1:i.v=n;break;case 2:i.o=n;break;case 3:i.p=n%360;break;case 4:i.f=1/n;break;case 5:i.o=(n+e[6])/2,i.v=n-e[6];break;case 6:i.o=(e[5]+n)/2,i.v=e[5]-n;break;case 7:i.p=-(n*t.f*360)%360}if(xg(i)){if(!fu(i,!0))return ft("V\u01B0\u1EE3t gi\u1EDBi h\u1EA1n c\u1EE7a b\u1EA3n t\u1EADp. Gi\u1EA3m bi\xEAn \u0111\u1ED9 ho\u1EB7c offset.");Object.assign(t,i),le="",be="param",Ft()}}function Zd(n){if(Be)return ft("B\u1EADt m\xE1y ph\xE1t tr\u01B0\u1EDBc.");if(tn[n].on&&D.dcGen)return ft("T\u1EAFt Output tr\u01B0\u1EDBc khi \u0111\u1ED5i t\u1EA3i c\u1EE7a Q2.");let t=tn[n],e=t.hi?.5:2;t.hi=!t.hi,t.v*=e,t.o*=e,le="",be="param",Ft()}function F0(n){if(Or=-1,le="",n==7)De=1-De,be="param";else if(n==6)be="wave";else if(n==3)be="param";else if(n==4)be="utility";else if(n==5)be="store";else return ft("Ch\u1EBF \u0111\u1ED9 n\xE2ng cao n\xE0y n\u1EB1m ngo\xE0i c\xE1c b\xE0i th\xED nghi\u1EC7m. D\xF9ng Waveforms \u2192 Sine.");Ft()}function md(n){be="param",cn=n,le="",Hi=0,Ft()}function gd(n){Be||(Or=-1,be="param",n=="\xB1"?le=le.startsWith("-")?le.slice(1):"-"+le:le.length<13&&!(n=="."&&le.includes("."))&&(le+=n),Ft())}function rg(n){le?n<0&&(le=le.slice(0,-1)):Hi=Ws(Hi-n,-6,7),Ft()}function B0(n){if((be==="wave"||be==="param"&&n===4&&!le)&&ae().on&&D.dcGen)return ft("T\u1EAFt Output tr\u01B0\u1EDBc khi \u0111\u1ED5i d\u1EA1ng ph\xE1t DC.");if(le){n==5?(le="",Ft()):n<ig[cn].length&&Kd(uu(le)*aM[cn][n]);return}if(be=="wave"){if(n===4)ae().w="DC",cn=2;else if(n<4){if(Math.abs(ae().o)+ae().v/2>(ae().hi?10:5)+1e-8)return ft("Gi\u1EA3m Offset ho\u1EB7c bi\xEAn \u0111\u1ED9 tr\u01B0\u1EDBc khi \u0111\u1ED5i d\u1EA1ng s\xF3ng.");ae().w=["Sine","Square","Ramp","Pulse"][n]}be="param"}else if(be=="utility")n===0?be="load":n===1?(tn[De]=_d(),be="param",cn=0,Hi=0):be="param";else if(be=="load")n<2&&ae().hi!=(n==0)&&Zd(De),be="param";else if(be==="store")n<2&&eM(n===0,!0),be="param";else if(n<4){let t=Or==n&&cn==n;return Or=t?-1:n,md(t?n+4:n)}else if(n===4){if(Math.abs(ae().o)+ae().v/2>(ae().hi?10:5)+1e-8)return ft("Gi\u1EA3m Offset ho\u1EB7c bi\xEAn \u0111\u1ED9 tr\u01B0\u1EDBc khi \u0111\u1ED5i d\u1EA1ng s\xF3ng.");ae().w=ae().w=="Sine"?"Harmonic":"Sine",ft("Harmonic trong b\u1EA3n t\u1EADp th\xEAm h\xE0i b\u1EADc 3 \u1EDF m\u1EE9c 10%.")}Ft()}var hs=n=>n>=1e6?rr(n/1e6)+" MHz":n>=1e3?rr(n/1e3)+" kHz":rr(n)+" Hz",ss=n=>n>=1?rr(n)+" s":n>=.001?rr(n*1e3)+" ms":n>=1e-6?rr(n*1e6)+" \u03BCs":rr(n*1e9)+" ns",wl=(n,t="V")=>Math.abs(n)<1&&n?rr(n*1e3)+" m"+t:rr(n)+" "+t;function vd(n,t,e=50){let i=t-Math.floor(t),r=Math.sin(t*2*Math.PI);return n==="DC"?0:n=="Sine"?r:n=="Ramp"?i*2-1:n=="Harmonic"?r+.1*Math.sin(t*6*Math.PI):i<(n=="Pulse"?.3:e/100)?1:-1}var Cl=["None","Freq","Period","Mean","Pk-Pk","Cyc RMS","Min","Max","Rise Time","Fall Time","Pos Width","Neg Width"],lr=null,Vn;var nn=[10,10,1,1];function ai(n){let t=Vn.a[n],e=it,i=e.probe[n]/(Vn.probes||nn)[n]*(e.inv[n]?-1:1),r=e.coupling[n]=="AC"?t.mean:0;e.coupling[n]=="GND"&&(i=0);let s=p=>(t.fn(p)-r)*i,o=(t.mn-r)*i,a=(t.mx-r)*i,l=Math.min(o,a),c=Math.max(o,a),h=c-l,u=e.v[n]*e.probe[n],f=p=>4-e.pos[n]-p/u;return{fn:s,mn:l,mx:c,pp:h,v:u,y:f,mean:(t.mean-r)*i,rms:Math.sqrt(Math.max(0,t.sq-r*r))*Math.abs(i),out:f(c)<0||f(l)>8}}function li(n,t){return iM(n,t,Vn.a[n].f)}function lM(n){(We=="ch"&&si==n||!it.on[n])&&(it.on[n]=!it.on[n]),si=n,Lr("ch")}function Lr(n){We=n,Ft()}function sg(){if(Ce)return ft("B\u1EADt hi\u1EC7n s\xF3ng tr\u01B0\u1EDBc.");it.run=!it.run,Ft()}function cM(){it.run=!1,lr=vu(),Ft(),ft("Single \xB7 \u0110\xE3 gi\u1EEF m\u1ED9t l\u1EA7n thu. Nh\u1EA5n Run/Stop \u0111\u1EC3 ch\u1EA1y ti\u1EBFp.")}function Jd(){let n=ai(it.tr);it.level=(n.mx+n.mn)/2,Ft()}function hM(){ft("Trigger CH"+(it.tr+1)+" \xB7 "+wl(it.level)+" \xB7 "+(it.slope>0?"s\u01B0\u1EDDn l\xEAn":"s\u01B0\u1EDDn xu\u1ED1ng")),Lr("trigger")}function uM(){it.run=!0,Jd(),ft("M\xF4 ph\u1ECFng b\u1EAFt l\u1EA1i t\xEDn hi\u1EC7u \u1EDF gi\u1EEFa bi\xEAn \u0111\u1ED9.")}function Ul(){if(Ce)return ft("B\u1EADt hi\u1EC7n s\xF3ng tr\u01B0\u1EDBc khi d\xF9ng Auto Set.");let n=it;n.run=!0,Vn=vu();let t=[0,1].filter(r=>Vn.a[r].mx-Vn.a[r].mn>1e-8),e=r=>di[r]&&(qo?r===0:!!(Lt[2*r+2]&&Lt[2*r+3])),i=[0,1].filter(r=>t.includes(r)||e(r));if(n.normal=!1,t.length||ft("Ch\u01B0a c\xF3 t\xEDn hi\u1EC7u thay \u0111\u1ED5i. Ki\u1EC3m tra Output, d\xE2y v\xE0 offset."),!i.length)return Ft();n.normal=!1,n.math=n.math&&!!Vt().math,n.x=0,n.tr=t[0]??i[0],n.slope=1,t.length&&(n.time=du.find(r=>r*Vn.f>=.22)||50);for(let r=0;r<4;r++){if(n.on[r]=i.includes(r),!n.on[r])continue;n.coupling[r]="DC";let s=ai(r),o=i.length===1,a=s.pp>1e-8?s.pp/(o?5:3):Math.max(.5,Math.abs(s.mean)/5);n.v[r]=tg.find(l=>l*n.probe[r]>=a)||5,n.pos[r]=(o?0:r?1.95:-1.95)-(s.mx+s.mn)/2/(n.v[r]*n.probe[r])}We="auto",Jd()}function og(n){nn[n]=nn[n]===10?1:10;let t=it.probe[n]===nn[n];Ft(),ft("\u0110\u1EA7u d\xF2 CH"+(n+1)+" \u1EDF \xD7"+nn[n]+(t?". \u0110\xE3 kh\u1EDBp h\u1EC7 s\u1ED1 tr\xEAn m\xE1y.":". M\xE1y \u0111ang \u0111\u1EC3 \xD7"+it.probe[n]+". Ch\u1ECDn CH"+(n+1)+" \u2192 Probe \u0111\u1EC3 ch\u1EC9nh."))}function fM(n){if(Ce)return ft("B\u1EADt hi\u1EC7n s\xF3ng tr\u01B0\u1EDBc.");n==0?Ul():n==2?Lr("measure"):n==4?e1():n==9?(lr=null,eg(),it.on[1]=!1,Ft()):n==1?Lr("save"):n==8?Lr("display"):ft("Ph\xEDm n\xE0y n\u1EB1m ngo\xE0i b\xE0i n\xE0y. D\xF9ng Measure \u0111\u1EC3 \u0111\u1ECDc Pk-Pk.")}function dM(n){let t=it,e=t.m[Zs];We=="measure"?(Zs=n,We="edit"):We=="edit"?n==0?e[0]=(e[0]+1)%4:n==1?e[1]=(e[1]+1)%Cl.length:n==4&&(We="measure"):We=="ch"?(n==0&&(t.coupling[si]=xd(["DC","AC","GND"],t.coupling[si],1)),n==3&&(t.probe[si]=xd([1,10,100,1e3],t.probe[si],1)),n==4&&(t.inv[si]=!t.inv[si]),(n==1||n==2)&&ft("B\u1EA3n t\u1EADp d\xF9ng b\u0103ng th\xF4ng \u0111\u1EA7y \u0111\u1EE7 v\xE0 n\u1EA5c Coarse.")):We=="trigger"?(n==1&&(t.tr=(t.tr+1)%4),n==2&&(t.slope*=-1),n==3&&(t.normal=!t.normal)):We=="display"?n==0?t.dots=!t.dots:n==4&&(t.grid=!t.grid):We=="math"&&n==0?t.op=(t.op+1)%3:We=="save"&&n==4?_p():We=="auto"&&n==1?t.time=du.find(i=>i*Vn.f>=.1)||50:We=="auto"&&n==0?Ul():We=="horiz"&&n==0&&(t.x=0),Ft()}function xd(n,t,e){return n[((n.indexOf(t)+e)%n.length+n.length)%n.length]}function Hh(n,t){let e=null;e&&(e.dataset.turn=Number(e.dataset.turn||0)+t*15,e.style.transform="rotate("+e.dataset.turn+"deg)");let i=it,r=Number(n.slice(-1)),s=(o,a,l)=>o[Ws(o.indexOf(a)+l,0,o.length-1)];if(n==="dial"?Be:Ce)return ft("B\u1EADt m\xE1y tr\u01B0\u1EDBc khi ch\u1EC9nh.");if(n=="dial")return le?ft("Ch\u1ECDn \u0111\u01A1n v\u1ECB ho\u1EB7c Cancel tr\u01B0\u1EDBc khi xoay."):Kd(Yd()[cn]+t*10**Hi);if(n.startsWith("pos")&&(i.pos[r]=Ws(i.pos[r]+.1*t,-100,100)),n[0]=="v"&&(i.v[r]=s(tg,i.v[r],-t)),n=="time"&&(i.time=s(du,i.time,-t)),n=="x"&&(i.x+=t*.1*i.time),n=="level"&&(i.level+=t*.1*ai(i.tr).v),n=="multi")if(We=="edit")i.m[Zs][1]=(i.m[Zs][1]+1200+t)%Cl.length;else return ft("Ch\u1ECDn Measure \u2192 m\u1ED9t \xF4 \u0111\u1EC3 xoay qua c\xE1c ki\u1EC3u \u0111o.");Ft()}function pM(){let n=it;(n.run||!lr)&&(lr=vu()),Vn=lr;let t=n.m[Zs],e=n.tr,i=ai(e),r=n.on[e]&&i.pp>0&&n.level>=i.mn&&n.level<=i.mx,s=We=="measure"?n.m.map(([d,T])=>'<span style="color:'+ks[d]+'">CH'+(d+1)+"<br>"+Cl[T]+"<br>"+li(d,T)+"</span>"):{edit:["Source<br>CH"+(t[0]+1),"Type<br>"+Cl[t[1]],"Value<br>"+li(...t),"","Back"],ch:["Coupling<br>"+n.coupling[si],"BW Limit<br>Off","Volts/Div<br>Coarse","Probe<br>"+n.probe[si]+"X","Invert<br>"+(n.inv[si]?"On":"Off")],auto:["Multi Cycle","Single Cycle","CH1 Pk-Pk<br>"+li(0,4),"CH2 Pk-Pk<br>"+li(1,4),""],trigger:["Type<br>Edge","Source<br>CH"+(e+1),"Slope<br>"+(n.slope>0?"Rising":"Falling"),"Mode<br>"+(n.normal?"Normal":"Auto"),"Coupling<br>DC"],math:["Operation<br>"+["\u2212","+","\xD7"][n.op],"CH1","CH2","",""],horiz:["Main<br>Zero","","","Sec/Div<br>"+ss(n.time),""],save:["Save<br>Image","","","","Save PNG"],display:["Type<br>"+(n.dots?"Dots":"Vectors"),"","","","Grid<br>"+(n.grid?"Off":"On")]}[We];QM(s);let o=J("trace").getContext("2d",{willReadFrequently:!0});o.setTransform(2,0,0,2,0,0),o.fillStyle="#0e1c38",o.fillRect(0,0,292,290),o.font="bold 12px Arial";let a=(d,T,x,_="#ecf3ff")=>{o.fillStyle=_,o.fillText(x,d,T)},l=(d,T,x,_,E)=>{o.strokeStyle=E,o.beginPath(),o.moveTo(d,T),o.lineTo(x,_),o.stroke()};a(5,15,"Tek"),a(53,15,n.run?r?"T Trig\u2019d":n.normal?"Ready":"Auto":"\u25A0 Stop",n.run?"#70f9bc":"#ffa496"),a(145,15,"M Pos: "+(n.x<0?"\u2212":"")+ss(Math.abs(n.x)));let c=19,h=26,u=260,f=216;if(o.lineWidth=.75,o.setLineDash([1,3]),!n.grid){for(let d=0;d<11;d++)l(c+d*26,h,c+d*26,h+f,d==5?"#eee":"#a8b0bf");for(let d=0;d<9;d++)l(c,h+d*27,c+u,h+d*27,d==4?"#eee":"#a8b0bf")}o.setLineDash([]),o.strokeStyle="#8493ab",o.strokeRect(c,h,u,f);let p=0;if(r){let d=i.fn(0);for(let T=1;T<=1500;T++){let x=i.fn(T/1500);if((d-n.level)*n.slope<=0&&(x-n.level)*n.slope>=0&&x!=d){p=(T-1+(n.level-d)/(x-d))/1500;break}d=x}}a(Ws(c+u/2+n.x/n.time*26-6,10,271),27,"\u25BC","#ffb65b"),a(278,Ws(h+i.y(n.level)*27+4,33,244),"\u25C0",ks[e]);let g=ai(0),v=ai(1),m=Q0(g,v,n.op);for(let d=0;d<5;d++){if(d==4?!n.math:!n.on[d])continue;let T=d<4?ai(d):g,x=d==4?"#ff9478":ks[d];if(a(1,Ws(h+T.y(0)*27+4,31,244),(d==4?"M":d+1)+"\u25B8",x),!(!r&&n.normal)){o.save(),o.beginPath(),o.rect(c,h,u,f),o.clip(),o.beginPath(),o.strokeStyle=o.fillStyle=x,o.lineWidth=1.55,o.shadowBlur=3,o.shadowColor=x;for(let _=0;_<=1040;_++){let E=p+((_/1040-.5)*10*n.time-n.x)*Vn.f,w=d<4?T.fn(E):m(E),A=c+_/4,I=h+T.y(w)*27;n.dots?o.fillRect(A,I,1,1):o.lineTo(A,I)}o.stroke(),o.restore()}}o.font="bold 11px Arial";for(let d=0;d<4;d++)n.on[d]&&a(3+d%2*88,d<2?258:274,"CH"+(d+1)+(n.inv[d]?"\u2193":"")+" "+wl(ai(d).v)+(n.coupling[d]==="AC"?"~":n.coupling[d]==="GND"?" \u23DA":""),ks[d]);a(181,258,"M "+ss(n.time)),a(181,273,"CH"+(e+1)+(n.slope>0?" \u2197 ":" \u2198 ")+wl(n.level),ks[e]),a(182,287,r?hs(Vn.a[e].f):"\u2014")}var Tt=1,D,kn=0,Ze=0,qe="free",Gh="",Xs="",ue=-1,je=0,di=[!0,!0],Rn=[!0,!0],In=3,xe=0,Ye=null,jd=!1,Ce=!1,_n=12,un=new Set,$d=[!1,!1,!1,!1],Se=0,se=!1,Lt=Array(8).fill(null),zn=0,qo=!1,pi=!1,De=0,cn=0,le="",Hi=0,be="param",it,tn,Zs,We,si,Zt,Kn={},id=null,Qo=null,gl,hi=[],Js=!0,Nr=!0,Ur="",Qd=0,_d=()=>({f:1e3,v:1,o:0,p:0,w:"Sine",hi:!0,on:!1,duty:50}),ae=()=>tn[De],pu=()=>tn[je<0?0:je],rn=()=>D.units[kn],Vt=()=>rn().steps[Ze],ks=["#ffda63","#64dbff","#ff91bd","#92eda5"],ag=["#fdab86","#b8c8d9","#ffda63","#ffda63","#6bd7ff","#6bd7ff","#ff9487","#c6dbd9"],Fr=n=>["M\xE1y ph\xE1t \xB7 \u0110\u1ECF","M\xE1y ph\xE1t \xB7 \u0110en","CH1 \xB7 Probe","CH1 \xB7 Mass","CH2 \xB7 Probe",pi?"CH2 \xB7 Vi sai \u2212":"CH2 \xB7 Mass","VOM \xB7 \u0110\u1ECF","VOM \xB7 \u0110en"][n],Rl=()=>D.id+"-"+kn,Wh=()=>Rl()+"-"+Ze,wr=()=>qe!=="exam"||Js,Ve=()=>Vt().type==="ac",Il=()=>Ve()||D.dcGen,js=()=>!!D.ps&&!["ohm","cap","dio"].includes(Vt().type),er=()=>Vt().ps??D.ps??0,ta=n=>n===5&&D.j5?D.j5:D.j,Zo=()=>ta(er()),$s=n=>n?Number(n.slice(1)):0,Bi=n=>n?"T"+n:"\u2014",pn=n=>$s(Lt[n]),lg=()=>[pn(6),pn(7)],cr=()=>!!(Lt[6]||Lt[7]),Gi=()=>[6,7,8].includes(xe),tp=()=>[4,5,11].includes(xe),we=()=>!Be&&je>=0&&pu().on,ma=()=>Le===1&&xe===8?3:xe===6?0:Gi()?1:3;function ep(){let[n,t]=lg();return D.links?.find(([,e,i])=>Qi(e,i,n,t))}function mu(){let n=ep();return!!n&&un.has(n[0])&&Rn.every(Boolean)&&Gi()&&ma()===In}function Jh(){if(!D.ps||!se||!Se)return 0;let n=D.j5?_n:D.ps;return Se===ta(n)?n:0}function gu(){let n=Vt(),t=Array(8).fill(0);return Il()&&(n.math?[13,14,18,16,17,16]:n.wires||D.circuit).forEach((i,r)=>t[r]=i),Ve()||(t[6]=n.a,t[7]=n.b),t}function np(n,t,e){return t===e?!0:!t||!e?!1:!!(D.ground.includes(t)&&D.ground.includes(e)||D.id==="bridge"&&[13,15].includes(t)&&[13,15].includes(e)||D.id==="half"&&[19,21].includes(t)&&[19,21].includes(e)||Tt===4&&D.S===15&&[15,24,26,27].includes(t)&&[15,24,26,27].includes(e))}function sr(n){let t=Vt(),e=gu();return n>5&&["ohm","cap"].includes(t.type)&&!(D.id==="cap"&&Ze===1)&&pn(n)===e[13-n]&&pn(13-n)!==e[13-n]?!0:np(n,pn(n),e[n])}function Xh(n){let t=gu(),e=Vt();return n>5&&["ohm","cap"].includes(e.type)&&!(D.id==="cap"&&Ze===1)&&pn(13-n)===t[n]?t[13-n]:t[n]}function yd(){for(let n of[1,3,5])if(pn(n)&&!(n===5&&pi)&&!D.ground.includes(pn(n)))return n;return-1}function Ol(n,t){if(!n&&!t)return"";let e=yd();if(e>=0)return Fr(e)+" \u0111ang \u1EDF "+Lt[e]+". Chuy\u1EC3n v\u1EC1 mass chung "+D.ground.map(Bi).join(" / ")+".";if(cr()&&(tp()||xe===10))return"Nh\u1EA5c que VOM ho\u1EB7c chuy\u1EC3n v\u1EC1 V DC tr\u01B0\u1EDBc khi c\u1EA5p \u0111i\u1EC7n.";if(cr()&&(Gi()||In!==3)&&!mu())return"\u0110o d\xF2ng c\u1EA7n \u0111\xFAng c\u1ED5ng, \u0111\xFAng thang v\xE0 m\u1EAFc n\u1ED1i ti\u1EBFp qua jumper \u0111\xE3 th\xE1o.";if(t&&D.dcGen){let i=pu(),r=i.hi?1:2;if(i.w!=="DC"&&!(i.w==="Square"&&Math.abs(i.f-1)<.01&&Math.abs(i.duty-99.09)<.01&&i.o===0))return"Q2 d\xF9ng DC ho\u1EB7c Square theo HDTH. Ch\u1ECDn C\xE0i m\xE1y ph\xE1t \u0111\u1EC3 thi\u1EBFt l\u1EADp.";if((i.w==="DC"?i.o:i.v/2)*r>7||i.o<0)return"M\u1EE9c DC \u1EDF T18 ch\u1EC9 n\u1EB1m trong kho\u1EA3ng 0 \u0111\u1EBFn 7 V."}return t&&D.ps&&!n?"M\u1EA1ch c\u1EA7n ph\xE2n c\u1EF1c. N\u1ED1i gi\u1EAFc v\xE0 b\u1EADt ngu\u1ED3n KIT tr\u01B0\u1EDBc khi b\u1EADt Output.":t&&(!D.circuit||!np(0,pn(0),D.circuit[0])||!D.ground.includes(pn(1)))?"Ki\u1EC3m tra hai k\u1EB9p m\xE1y ph\xE1t."+(D.circuit?" Ch\u1ECDn \u0111\u1EA7u v\xE0o v\xE0 mass c\u1EE7a m\u1EA1ch \u0111ang t\u1EADp.":" B\xE0i n\xE0y d\xF9ng VOM."):""}function ip(){let n=Jh(),t={...pu()},e=ep(),i=[...un].some(h=>D.hd.includes(h)&&!(mu()&&e[0]===h)),r=!!n&&!i,s=we()&&yd()<0&&D.circuit&&np(0,pn(0),D.circuit[0])&&D.ground.includes(pn(1)),o=s?(t.w==="DC"?t.o:t.v*.5)*(t.hi?1:2):0,a=j0(D,r?n:0,zn,t.f,o),l=Q2(D,a,t,s,r),c=[0,1,2,3].map(h=>{let u=pn(2+2*h),f=pn(3+2*h);if(h>1||!di[h]||!u||!f||yd()>=0)return Ks(Gs,t.f);let p=l.trace[u]||Gs,g=l.trace[f]||Gs;return Ks(v=>p(v)-g(v),D.full&&u===18&&f===17?l.outF:t.f)});return{v:n,g:t,gate:o,b:a,spec:l,powered:r,drv:s,openCircuit:i,channels:c}}function vu(){return{f:Zt.g.f,a:Zt.channels,probes:nn.slice()}}function rp(){if(Ce||!Zt||!Vn)return!1;if(!it.normal)return!0;let n=it.tr,t=ai(n);return it.on[n]&&t.pp>0&&it.level>=t.mn&&it.level<=t.mx}function xu(){let[n,t]=lg(),e=xe;if(!e)return{err:"\u0110\u1ED3ng h\u1ED3 \u0111ang t\u1EAFt."};if(!Rn.every(Boolean))return{err:"G\u1EAFn hai ph\xEDch v\xE0o VOM."};if(In!==ma())return{err:"Ch\u1ECDn l\u1EA1i c\u1ED5ng d\xE2y \u0111\u1ECF cho thang \u0111ang d\xF9ng."};if(!n||!t)return{err:"\u0110\u1EB7t \u0111\u1EE7 hai que l\xEAn KIT."};if(tp()){if(se||we())return{err:"Ng\u1EAFt \u0111i\u1EC7n tr\u01B0\u1EDBc khi \u0111o."};let i=ti===2||e===11?"dio":e===5?"cap":"ohm",r=K2(Tt,D.id,n,t,i,zn,D);return Tt===1&&i==="cap"&&n===18&&t===19?{err:"C2 \u0111ang ng\u01B0\u1EE3c c\u1EF1c. \u0110\u1EB7t que \u0111\u1ECF \u1EDF T19 (+) v\xE0 que \u0111en \u1EDF T18 (\u2212)."}:r==null?{ol:!0,type:i}:{x:r,type:i,u:i==="ohm"?"\u03A9":i==="cap"?"\xB5F":"V"}}if(Gi()){if(!mu())return{err:"M\u1EDF \u0111\xFAng jumper v\xE0 m\u1EAFc VOM n\u1ED1i ti\u1EBFp."};let i=ep(),r=D.links.indexOf(i),s=Zt.b.currents[r]*Qi(n,t,i[1],i[2]);return xe===8&&Math.abs(s)>.6?{err:"V\u01B0\u1EE3t d\u1EA3i \xB5A. Ng\u1EAFt \u0111i\u1EC7n \u0111\u1EC3 ch\u1ECDn thang l\u1EDBn h\u01A1n."}:{type:"amp",x:s,u:"mA"}}if([1,2,3].includes(e)){let i=Zt.spec.trace[n]||Gs,r=Zt.spec.trace[t]||Gs;if(Zt.openCircuit)return{err:"C\xF3 jumper h\u1EDF. Ki\u1EC3m tra m\u1EA1ch tr\u01B0\u1EDBc khi \u0111o."};let s=Ks(o=>i(o)-r(o),Zt.g.f);return{type:e===1?"rms":"dc",x:e===1?Math.sqrt(Math.max(0,s.sq-s.mean*s.mean)):s.mean,u:"V"}}return{err:"Thang n\xE0y n\u1EB1m ngo\xE0i b\xE0i \u0111ang t\u1EADp."}}function mM(n){if(n.err||n.ol)return["OL",xe===4&&ti!==2?"\u03A9":xe===5?"\xB5F":Gi()?"A":"V",""];let{x:t,u:e}=n;e==="\u03A9"&&Math.abs(t)>=1e3&&(t/=1e3,e="k\u03A9"),e==="\xB5F"&&Math.abs(t)<1&&(t*=1e3,e="nF"),e==="mA"&&xe===8&&(t*=1e3,e="\xB5A"),e==="mA"&&xe===6&&(!Le||Math.abs(t)>=1e3)&&(t/=1e3,e="A"),e==="V"&&xe===3&&(t*=1e3,e="mV");let i=t<0?4:5,r=ar(i-Math.max(1,Math.floor(Math.log10(Math.abs(t)))+1),0,e==="A"?4:3),s=t.toFixed(r);return Number(s)===0&&(s=0 .toFixed(r)),s.replace(".","").length>5&&(s=t.toFixed(Math.max(0,r-1))),[s,e,xe===1?"AC":[2,3,6,7,8].includes(xe)?"DC":""]}function sp(){return mM(xu())}function _u(n){if([9,10].includes(n))return ft("Thang n\xE0y kh\xF4ng d\xF9ng trong c\xE1c b\xE0i \u0111o tr\xEAn KIT.");if(cr()&&(se||we())&&(Gi()||[4,5,6,7,8,11].includes(n)))return ft("Ng\u1EAFt Output v\xE0 ngu\u1ED3n tr\u01B0\u1EDBc khi chuy\u1EC3n sang thang n\xE0y.");xe=n,ti=n===11?2:0,Ye=null,jd=!1,n||(oa=!1),Ft()}function jh(n){if(!xe)return ft("VOM \u0111ang t\u1EAFt. Ch\u1ECDn thang \u0111o tr\u01B0\u1EDBc.");n===4?xe===4?(ti=(ti+1)%3,Ye=null,Ft()):ft("Ch\u1ECDn \u03A9 tr\u01B0\u1EDBc khi \u0111\u1ED5i sang \u0111o th\xF4ng m\u1EA1ch ho\u1EB7c diode."):n===5?(Ye=Ye?null:sp(),Ft()):n===6?(oa=!oa,Ft()):ft("D\xF9ng n\xFAm xoay \u0111\u1EC3 \u0111\u1ED5i thang. HOLD gi\u1EEF s\u1ED1 \u0111ang \u0111\u1ECDc.")}function yu(n){if(cr()&&(se||we()))return ft("Nh\u1EA5c que \u0111o \u0111i\u1EC7n \xE1p ho\u1EB7c ng\u1EAFt \u0111i\u1EC7n tr\u01B0\u1EDBc khi \u0111\u1ED5i c\u1ED5ng.");n===2?Rn[1]=!Rn[1]:(Rn[0]=In===n?!Rn[0]:!0,In=n),Ye=null,Ft()}function gM(n){if((cr()||mu())&&(se||we())&&(n!==2||Gi()))return ft("T\u1EAFt Output v\xE0 ngu\u1ED3n tr\u01B0\u1EDBc khi \u0111\u1ED5i thang ho\u1EB7c c\u1ED5ng.");Le&&n===7&&(n=6),xe=n===11&&!Le?4:n,ti=n===11?2:0,In=ma(),Rn=[!0,!0],Ye=null,Ft()}function cg(n){return n<2?" \xB7 CH"+(n+1)+(n===je?" \u0111ang c\u1EAFm":""):n<4?" \xB7 "+(di[n-2]?"th\xE1o":"g\u1EAFn")+" \u0111\u1EA7u d\xF2":" \xB7 ngo\xE0i b\xE0i t\u1EADp"}function $h(n){if(n<=1){if(we()||tn[n].on)return ft("T\u1EAFt Output tr\u01B0\u1EDBc khi \u0111\u1ED5i c\u1ED5ng BNC.");je=je===n?-1:n,je>=0&&(De=n),le="",be="param",Or=-1,cn=ae().w==="DC"?2:0,Hi=0}else if(n<=3)di[n-2]=!di[n-2];else return ft("B\xE0i t\u1EADp d\xF9ng CH1 v\xE0 CH2 c\u1EE7a hi\u1EC7n s\xF3ng.");Ft()}function Qh(n=je<0?0:je){if(Be)return ft("B\u1EADt m\xE1y ph\xE1t tr\u01B0\u1EDBc.");if(!tn[n].on){let t=rM(tn[n]);if(t)return ft(t);if(n!==je)return ft("D\xE2y BNC ch\u01B0a g\u1EAFn v\xE0o k\xEAnh n\xE0y.");let e=Ol(se,!0);if(e)return ft(e)}tn[n].on=!tn[n].on,Ft()}function hg(n){if(!D.ps)return ft("B\xE0i n\xE0y d\xF9ng "+(D.lab===1?"linh ki\u1EC7n r\u1EDDi. Gi\u1EEF ngu\u1ED3n t\u1EAFt.":"t\xEDn hi\u1EC7u t\u1EEB m\xE1y ph\xE1t, kh\xF4ng c\u1EA5p DC cho KIT."));if(se&&we())return ft("T\u1EAFt Output tr\u01B0\u1EDBc khi t\u1EAFt ngu\u1ED3n KIT.");let t=D.j5?_n:D.ps;if(n!==void 0&&n!==(t===5?1:0))return ft("M\u1EE9c "+t+" V d\xF9ng "+(t===5?"SW2 (5 V)":"SW3 (V_IN)")+".");if(!se&&(!Se||Se!==ta(D.j5?_n:D.ps)))return ft("N\u1ED1i J"+ta(D.j5?_n:D.ps)+" \u0111\xFAng v\u1EDBi m\u1EE9c ngu\u1ED3n \u0111\xE3 ch\u1ECDn.");if(!se){let e=Ol(!0,!1);if(e)return ft(e)}se=!se,Ft()}function ea(n=ta(D.j5?_n:D.ps)){if(!D.ps)return ft("M\u1EA1ch n\xE0y kh\xF4ng c\u1EA7n gi\u1EAFc ngu\u1ED3n.");if(se||we())return ft("T\u1EAFt Output v\xE0 ngu\u1ED3n tr\u01B0\u1EDBc khi \u0111\u1ED5i gi\u1EAFc.");if(n!==D.j&&n!==D.j5)return ft("Gi\u1EAFc n\xE0y thu\u1ED9c m\u1EA1ch kh\xE1c. Ch\u1ECDn \u0111\xFAng m\u1EA1ch tr\xEAn thanh c\xF4ng c\u1EE5.");Se=Se===n?0:n,Ft()}function ug(n){if(!D.hd.includes(n))return ft("Jumper n\xE0y thu\u1ED9c m\u1EA1ch kh\xE1c.");if(se||we())return ft("Ng\u1EAFt \u0111i\u1EC7n tr\u01B0\u1EDBc khi \u0111\u1ED5i jumper.");un.has(n)?un.delete(n):un.add(n),Ft()}function Md(){if(se||we())return ft("Ng\u1EAFt \u0111i\u1EC7n tr\u01B0\u1EDBc khi chuy\u1EC3n H"+D.vH+".");_n=_n===12?5:12,Se=0,Ft()}function Pl(n){!D.pot||!Number.isFinite(n)||(zn=ar(Math.round(n),0,D.limit),Ft())}function bd(n,t,e=!1){if(n==="pot")return Pl(zn+t*(e?1:D.limit===1e6?1e3:50));if(n==="vom")return Sp(t);Pd[n]&&(Pd[n].rotation.z-=t*.18),Hh(n,t)}function na(n,t=!1){if(n<6&&!D.circuit)return ft("Ch\u1ECDn que VOM \u0111\u1ECF ho\u1EB7c \u0111en cho m\u1EA1ch n\xE0y.");if(n<6&&D.dcGen&&n>1)return ft("M\u1EA1ch Q2 d\xF9ng t\xEDn hi\u1EC7u DC v\xE0 VOM.");if(n<2&&we())return ft("T\u1EAFt Output tr\u01B0\u1EDBc khi chuy\u1EC3n k\u1EB9p m\xE1y ph\xE1t.");if(n>5&&Gi()&&(se||we()))return ft("Ng\u1EAFt \u0111i\u1EC7n tr\u01B0\u1EDBc khi chuy\u1EC3n ampe k\u1EBF.");if(n>5&&tp()&&(se||we()))return ft("Ng\u1EAFt \u0111i\u1EC7n tr\u01B0\u1EDBc khi \u0111o \u03A9, t\u1EE5 ho\u1EB7c diode.");ue=ue===n?-1:n,ue>=0&&!["kit","amp"].includes(zt)&&!(t&&zt==="all")&&mn("amp"),Vi(),Tl()}var vM=na;function fg(){hi.push(Lt.slice()),hi.length>35&&hi.shift()}function op(n,t){if(!ir(n,8))return!1;if(n<6&&(!D.circuit||D.dcGen&&n>1))return ft("\u0110\u1EA7u d\xE2y n\xE0y kh\xF4ng d\xF9ng trong m\u1EA1ch \u0111ang ch\u1ECDn.");if(t&&!D.nt.includes(t))return ft("\u0110\xE2y l\xE0 ch\xE2n c\u1EE7a b\xE0i kh\xE1c. Ch\u1ECDn \u0111\xFAng m\u1EA1ch tr\u01B0\u1EDBc.");if(n<2&&we()||n>5&&Gi()&&(se||we()))return ft("Ng\u1EAFt t\xEDn hi\u1EC7u v\xE0 ngu\u1ED3n tr\u01B0\u1EDBc khi chuy\u1EC3n d\xE2y n\xE0y.");if(t&&[1,3,5].includes(n)&&!(n===5&&pi)&&!D.ground.includes(t))return ft("K\u1EB9p mass v\u1EC1 "+D.ground.map(Bi).join(" / ")+". Mass c\u1EE7a m\xE1y ph\xE1t v\xE0 hi\u1EC7n s\xF3ng c\xF3 th\u1EC3 n\u1ED1i chung.");if(t&&n>5&&Gi()&&!xM(t))return ft("C\u1ED5ng d\xF2ng ch\u1EC9 d\xF9ng tr\xEAn c\u1EB7p \u0111o n\u1ED1i ti\u1EBFp \u1EDF jumper \u0111\xE3 th\xE1o.");let e=Lt.slice();if(Lt[n]=t?Bi(t):null,se||we()){let r=Ol(se,we());if(r)return Lt=e,ft(r)}return hi.push(e),hi.length>35&&hi.shift(),ue=Tt===1&&Vt().type==="dio"&&n>=6&&t&&Lt[13-n]===Lt[n]?13-n:t&&n%2===0&&!Lt[n+1]?n+1:-1,Ye=null,Ur="",Ft(),!0}function xM(n){return(D.links||[]).some(([t,e,i])=>un.has(t)&&[e,i].includes(n))}function V0(n=0,t=8){if(we()&&n<2)return ft("T\u1EAFt Output tr\u01B0\u1EDBc khi th\xE1o k\u1EB9p m\xE1y ph\xE1t.");if(n+t>6&&cr()&&Gi()&&(we()||se))return ft("T\u1EAFt Output v\xE0 ngu\u1ED3n KIT tr\u01B0\u1EDBc khi th\xE1o d\xE2y \u0111o d\xF2ng.");fg(),Lt.fill(null,n,n+t),ue=-1,Ye=null,Ft()}function _M(){if(hi.length){if(se||we())return ft("Ng\u1EAFt t\xEDn hi\u1EC7u v\xE0 ngu\u1ED3n tr\u01B0\u1EDBc khi ho\xE0n t\xE1c d\xE2y.");Lt=hi.pop(),ue=-1,Ye=null,Ft()}}var hn=(n,t=4)=>Number.isFinite(n)?String(+n.toFixed(t)):"\u2014",rd=(n,t=5)=>Number.isFinite(n)?+n.toFixed(t):n,Sd=n=>n>=1e6?hn(n/1e6,6)+" M\u03A9":n>=1e3?hn(n/1e3,3)+" k\u03A9":n+" \u03A9",ls=(n,t="V")=>Math.abs(n)<1&&n?hn(n*1e3,3)+" m"+t:hn(n,4)+" "+t,wn=n=>String(n??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),ap=n=>uu(n),zs=(n,t,e=.008,i=1e-5)=>Number.isFinite(n)&&Math.abs(t-n)<=Math.max(i,Math.abs(t)*e);function lp(){return{amp:Vt().u==="\xB5A"?8:7,dc:2,dio:11,cap:5,ohm:4}[Vt().type]}function Mu(n){return{0:"OFF",1:"V AC",2:"V DC",3:"mV DC",4:"\u03A9",5:"\u0110i\u1EC7n dung",6:"A",7:"mA",8:"\xB5A",11:"Diode"}[n]||"Kh\xE1c"}var tu=()=>ti===2?11:ti===1?"beep":xe;function Td(){return tu()==="beep"?"Th\xF4ng m\u1EA1ch":Mu(tu())}function dg(){let n=Vt();if(n.pot==null)return!0;if(n.point){let t=j0(D,12,zn,1e4).row[n.axis+" (V)"];return Math.abs(t-n.target)<(D.id==="jfet"?.014:.003)}return Math.abs(zn-n.pot)<=Math.max(1,n.pot*.001)}function eu(){let n=Vt(),t=[];return js()&&(Ve()||!n.name.endsWith(" \xB7 "+er()+" V"))&&t.push(er()+" V"),rn().ticket&&t.push("H\xECnh "+rn().ticket.figure+" \xB7 Th\u0103m "+rn().ticket.code),n.gate!=null&&t.push("VGS "+n.gate+" V"),n.point?t.push(n.axis+" \u2248 "+hn(n.target,3)+" V"):n.pot!=null&&t.push("POT"+D.pot+" = "+Sd(n.pot)),Ve()?t.push("Sin "+ls(n.pp,"Vpp")+" \xB7 "+hs(n.f)+" \xB7 0 V"):t.push((n.gate!=null&&n.name===n.gate+" V"?"VDS":n.name)+" \xB7 "+Mu(lp())),t.join("  /  ")}function yM(){let n=Vt(),t=pu(),e=[];return Be&&e.push("b\u1EADt m\xE1y ph\xE1t"),je<0&&e.push("g\u1EAFn BNC"),le&&De===je&&e.push("b\u1EA5m \u0111\u01A1n v\u1ECB \u0111\u1EC3 x\xE1c nh\u1EADn s\u1ED1"),t.hi||e.push("\u0111\u1ED5i Load sang HiZ"),D.dcGen?(t.w==="DC"||t.w==="Square"&&zs(t.duty,99.09,0,.01)&&zs(t.f,1)&&!t.o||e.push("d\xF9ng DC ho\u1EB7c Square 1 Hz, 99,09%"),zs(t.w==="DC"?t.o:t.v/2,n.gate,0,.005)||e.push("\u0111\u1EB7t m\u1EE9c "+n.gate+" V")):(t.w!=="Sine"&&e.push("ch\u1ECDn Sine"),zs(t.f,n.f,.001)||e.push("Frequency "+hs(n.f)),zs(t.v,n.pp,.001)||e.push("Amplitude "+ls(n.pp,"Vpp")),Math.abs(t.o)>1e-5&&e.push("Offset 0 V")),e}function MM(){let n=[];Ce&&n.push("b\u1EADt hi\u1EC7n s\xF3ng"),it.run||n.push("nh\u1EA5n Run"),!Ce&&it.run&&!rp()&&n.push("Trigger Normal ch\u01B0a b\u1EAFt s\xF3ng, nh\u1EA5n Auto Set ho\u1EB7c ch\u1EC9nh Level");for(let t of[0,1]){let e="CH"+(t+1);(!di[t]||!it.on[t])&&n.push("k\xEDch ho\u1EA1t "+e),it.probe[t]!==nn[t]&&n.push(e+" tr\xEAn m\xE1y \xD7"+it.probe[t]+", \u0111\u1EA7u d\xF2 \xD7"+nn[t]),it.inv[t]&&n.push("t\u1EAFt Invert "+e),(it.coupling[t]==="GND"||Vt().rect&&it.coupling[t]!=="DC")&&n.push(e+" v\u1EC1 DC"),it.m.some(i=>i[0]===t&&i[1]===4)||n.push("Measure "+e+" Pk-Pk")}return Vt().math&&(!it.math||it.op!==0)&&n.push("Math CH1 \u2212 CH2"),Vn&&!n.length&&[0,1].some(t=>li(t,4)==="?")&&n.push("ch\u1EC9nh Scale ho\u1EB7c Auto Set \u0111\u1EC3 th\u1EA5y \u0111\u1EE7 m\u1ED9t chu k\u1EF3"),n}function cp(){let n=Vt(),t=gu(),e=[];function i(r,s,o,a){e.push({text:r,ok:!!s,act:o,detail:a})}if(js()?i("Ngu\u1ED3n "+er()+" V \xB7 J"+Zo()+(D.vH?" / H"+D.vH:""),Se===Zo()&&(!D.vH||_n===er()),"supplyMenu","Ch\u1ECDn "+er()+" V r\u1ED3i n\u1ED1i J"+Zo()+". Ch\u01B0a b\u1EADt ngu\u1ED3n khi \u0111ang \u0111\u1ED5i jumper."):D.ps&&i("C\xE1ch ly ngu\u1ED3n KIT",!Se&&!se&&!we(),"supplyMenu","Ng\u1EAFt \u0111i\u1EC7n v\xE0 r\xFAt gi\u1EAFc tr\u01B0\u1EDBc khi \u0111o \u0111i\u1EC7n tr\u1EDF."),D.hd.length){let r=D.hd.filter(s=>un.has(s)!==(n.open===s));i(n.open?"Ch\u1EC9 th\xE1o HD"+n.open:"\u0110\xF3ng \u0111\u1EE7 "+D.hd.length+" jumper",!r.length,"jumpers",r.length?"Ng\u1EAFt \u0111i\u1EC7n r\u1ED3i "+r.map(s=>(un.has(s)?"\u0111\xF3ng HD":"th\xE1o HD")+s).join(", ")+".":"")}if(!Ve()){let r=lp(),s=tu()===r||r===7&&Le&&xe===6||r===2&&xe===3,o=n.type==="amp"?Le?n.u==="\xB5A"?"V\u03A9\xB5A":"A":"mA/\xB5A":"V\u03A9",a=r===7&&Le?"A (\u0111\u1ECDc mA)":Mu(r);i("VOM \xB7 "+a+" \xB7 "+o,s&&Rn.every(Boolean)&&ma()===In&&!Ye,"meterMenu",Ye?"T\u1EAFt HOLD \u0111\u1EC3 \u0111\u1ED3ng h\u1ED3 \u0111\u1ECDc l\u1EA1i.":"\u0110en v\xE0o COM, \u0111\u1ECF v\xE0o "+o+". Ch\u1ECDn "+a+"."+(n.type==="dio"&&!Le?" Tr\xEAn ZOYI, ch\u1ECDn \u03A9 r\u1ED3i b\u1EA5m SELECT hai l\u1EA7n.":""))}if(Il()){let r=yM();i(D.dcGen?"M\xE1y ph\xE1t \xB7 DC "+n.gate+" V":"Sine \xB7 "+hs(n.f)+" \xB7 "+ls(n.pp,"Vpp"),!r.length,"genMenu",r.join(", ")+"."),D.full&&i(n.diff?"CH2 \xB7 vi sai \u1EA3o":"Hai mass chung v\xE0 Math",pi===!!n.diff,"diffMenu",n.diff?"Ch\u1ECDn CH2 vi sai \u1EA3o \u0111\u1EC3 \u0111o gi\u1EEFa DC+ v\xE0 DC\u2212.":"Ch\u1ECDn hai \u0111\u1EA7u d\xF2 th\u01B0\u1EDDng, c\xF9ng n\u1ED1i mass T16.")}for(let r of[0,2,4,6])if(t[r]){let s=r===0?"M\xE1y ph\xE1t":r===6?"VOM":"CH"+r/2,o=Bi(t[r])+" \u2192 "+Bi(t[r+1]);i(s+" \xB7 "+o,sr(r)&&sr(r+1),"pair"+r,Fr(r)+" v\xE0o "+Bi(t[r])+", "+Fr(r+1)+" v\xE0o "+Bi(t[r+1])+"."+(r===6&&n.ol?" \u0110\xFAng c\u1EB7p ch\xE2n m\u1EDBi ch\u1EA5p nh\u1EADn OL.":"")+(Tt===1&&n.type==="dio"&&pn(6)===t[7]&&pn(7)===t[6]?" B\u1EA5m \u0110\u1EA3o que \u0111\u1EC3 \u0111\u1ED5i chi\u1EC1u.":"")+(Tt===1&&D.id==="cap"&&n.a===19?" C2 c\xF3 c\u1EF1c d\u01B0\u01A1ng \u1EDF T19.":""))}if(n.pot!=null&&i("POT"+D.pot+" \xB7 "+(n.point?n.axis+" \u2248 "+hn(n.target,3)+" V":Sd(n.pot)),dg(),"potFocus",n.point?"Ch\u1EC9nh n\xFAm, theo d\xF5i "+n.axis+" khi ph\xE2n c\u1EF1c. G\u1EE3i \xFD kho\u1EA3ng "+Sd(n.pot)+".":"L\u0103n n\xFAm, ho\u1EB7c nh\u1EADp "+n.pot+" \u03A9 \u1EDF thanh POT."),js()&&i("B\u1EADt ngu\u1ED3n KIT",Zt.powered&&Zt.v===er(),"power","Ki\u1EC3m tra gi\u1EAFc v\xE0 jumper r\u1ED3i b\u1EADt ngu\u1ED3n KIT ("+(er()===5?"SW2 \xB7 5 V":"SW3 \xB7 V_IN")+")."),Il()?i("B\u1EADt Output m\xE1y ph\xE1t",Zt.drv,"output","B\u1EADt Output \u1EDF k\xEAnh \u0111ang c\u1EAFm BNC."):we()&&i("T\u1EAFt Output \u0111\u1EC3 \u0111o DC",!1,"output","T\u1EAFt ng\xF5 ra tr\u01B0\u1EDBc khi \u0111o \u0111i\u1EC3m t\u0129nh."),Ve()){let r=MM();i("\u0110\u1ECDc Pk-Pk hai k\xEAnh",!r.length,"scopeMenu",r.join(", ")+"."),cr()&&i("Nh\u1EA5c que VOM",!1,"lift","Nh\u1EA5c hai que sau khi \u0111o ph\xE2n c\u1EF1c.")}else{let r=xu();i(n.ol?n.isolated?D.id==="bjt"?"Ki\u1EC3m tra C\u2013E":"Ki\u1EC3m tra c\xE1ch \u0111i\u1EC7n G":"Ki\u1EC3m tra chi\u1EC1u ng\u01B0\u1EE3c":"\u0110\u1ECDc "+n.name,(Tt!==1||sr(6)&&sr(7))&&(n.ol?r.ol&&r.type===n.type:!r.err&&!r.ol&&r.type===n.type),"meterMenu",r.err||(r.ol?"VOM b\xE1o OL. Ki\u1EC3m tra thang v\xE0 c\u1EF1c t\xEDnh.":"Ki\u1EC3m tra l\u1EA1i v\u1ECB tr\xED que \u0111o v\xE0 thang \u0111o."))}return e}function hp(){let n=Vt(),t=xu();if(Ve()){let i=Zt.channels[0].pp,r=Zt.channels[1].pp;if(n.math)return[["V t\u1EA3i Pk-Pk","V",Ks(a=>Zt.channels[0].fn(a)-Zt.channels[1].fn(a),Zt.g.f).pp],["f t\u1EA3i","Hz",Zt.spec.outF]];if(n.rect)return[["Vin","Vpp",i],["V t\u1EA3i","Vpp",r],["f t\u1EA3i","Hz",Zt.spec.outF]];let s=Zt.b.av<0?-1:1,o=i>1e-9?r/i:0;return[["Vin","Vpp",i],["Vout","Vpp",r],[Zt.spec.clip?"|Av| \u0111o":"Av c\xF3 d\u1EA5u","",Zt.spec.clip?o:o*s]]}if(n.ol)return[["Hi\u1EC3n th\u1ECB","","OL"]];let e=t.x??0;return n.type==="amp"&&n.u==="\xB5A"&&(e*=1e3),[[n.gate!=null&&n.name===n.gate+" V"?"VDS":n.curve?"VD":n.point?n.axis:n.name,n.u,e]]}function bM(n,t,e){if(typeof n=="string")return t.trim().toUpperCase()===n;let i=ap(t);return!Number.isFinite(i)||Math.abs(n)>1e-8&&i!==0&&Math.sign(i)!==Math.sign(n)||e==="Vpp"&&i<0?!1:zs(i,n,.015,e==="\u03A9"?.02:e==="\xB5A"?.08:e==="Hz"?.1:e===""?5e-4:e==="mA"?.003:e==="Vpp"?5e-6:55e-5)}function SM(){let n=Vt(),t=hp(),e={Lab:Tt,M\u1EA1ch:D.name,"B\xE0i \u0111o":rn().name,B\u01B0\u1EDBc:n.name};js()&&(e["Ngu\u1ED3n (V)"]=Zt.v),D.pot&&(e["POT (\u03A9)"]=zn),Il()&&(e["M\xE1y ph\xE1t"]=Zt.g.w,Zt.g.w!=="DC"&&(e["f (Hz)"]=Zt.g.f)),D.dcGen&&(e["M\u1EE9c DC (V)"]=Zt.gate),Ve()?e["D\xE2y ph\xE1t \xB7 CH1 \xB7 CH2"]=Lt.slice(0,6).join(" / "):(e["Que \u0111\u1ECF / \u0111en"]=Lt.slice(6).join(" / "),D.dcGen&&(e["D\xE2y m\xE1y ph\xE1t"]=Lt.slice(0,2).join(" / "))),e["B\u1EA1n nh\u1EADp"]=t.map(([i,r],s)=>i+" = "+(J("n"+s)?.value.trim()||"\u2014")+(r?" "+r:"")).join(" \xB7 "),Ve()?t.forEach(([i,r,s])=>e[i+(r?" ("+r+")":"")]=rd(s,6)):(e["\u0110\u1EA1i l\u01B0\u1EE3ng"]=n.gate!=null&&n.name===n.gate+" V"?"VDS":n.curve?"VD":n.point?n.axis:n.name.split(" \xB7 ")[0],e["S\u1ED1 \u0111o m\xF4 ph\u1ECFng"]=rd(t[0][2],6),e["\u0110\u01A1n v\u1ECB"]=t[0][1]),n.ref!=null&&(e["Danh \u0111\u1ECBnh"]=n.ref,e["Sai l\u1EC7ch (%)"]=100*Math.abs(t[0][2]-n.ref)/n.ref),(D.lab===2&&n.type==="dc"&&n.a===D.nt[1]||n.curve||n.gate!=null||n.point||Ve()&&Tt>=3)&&Object.assign(e,Zt.b.row),Ve()&&(n.rect&&(e["Ki\u1EC3u \u0111o"]=n.math?"Math CH1 \u2212 CH2":n.diff?"Vi sai \u1EA3o":"Hai k\xEAnh"),!n.math&&!n.rect&&(e["Pha d\u1EF1 ki\u1EBFn"]=Zt.b.av<0?"\u0110\u1EA3o":"C\xF9ng",e["Gi\u1EDBi h\u1EA1n"]=Zt.spec.clip?"C\xF3":"Kh\xF4ng"),e["Nh\u1EADn x\xE9t m\xF4 h\xECnh"]=Zt.spec.notes);for(let i in e)typeof e[i]=="number"&&(e[i]=rd(e[i],6));return e}function Dl(){return rn().steps.map((n,t)=>Kn[Rl()+"-"+t]).filter(Boolean)}var hr=()=>qe==="demo";function TM(){if(qe==="exam"&&Su()===0)return Fl(!1);if(J("dialog").open)return;let n=cp().find(i=>!i.ok);if(n){Ur=wr()?n.detail:"Ch\u01B0a \u0111\xFAng thi\u1EBFt l\u1EADp. Xem c\xE1c m\u1EE5c c\xF2n tr\u1ED1ng.",Vi();return}let t=hp(),e=[];for(let[i,[r,s,o]]of t.entries()){let a=J("n"+i);!a||!bM(o,a.value,s)?(e.push(r),a?.setAttribute("aria-invalid","true")):a.removeAttribute("aria-invalid")}if(e.length){Ur="Ki\u1EC3m tra "+e.join(", ")+". "+(Ve()?Vt().rect?"T\u1EA7n s\u1ED1 c\u1EE7a s\xF3ng tr\xEAn t\u1EA3i c\xF3 th\u1EC3 kh\xE1c t\u1EA7n s\u1ED1 v\xE0o.":"\u0110\u1ED5i mV sang V tr\u01B0\u1EDBc khi chia. "+(Zt.spec.clip?"V\u1EDBi d\u1EA1ng s\xF3ng gi\u1EDBi h\u1EA1n, h\xE3y ghi \u0111\u1ED9 l\u1EDBn.":"Ng\u01B0\u1EE3c pha th\xEC Av \xE2m."):Vt().ol?"G\xF5 OL khi \u0111\u1ED3ng h\u1ED3 b\xE1o h\u1EDF.":n1()),Vi();return}if(hr())return Ed();if(Kn[Wh()]=SM(),Ur="",qe==="exam")return LM();Ai(),Vi(),Dl().length===rn().steps.length?ua(!0):(ft("\u0110\xE3 ghi "+Vt().name+". Chuy\u1EC3n sang ph\xE9p \u0111o ti\u1EBFp theo."),Ed())}function Ed(){let n=Ze+1;if(hr())return nu(n%rn().steps.length);if((n===rn().steps.length||Kn[Rl()+"-"+n])&&(n=rn().steps.findIndex((t,e)=>!Kn[Rl()+"-"+e])),n<0)return ua(!0);nu(n)}function Ad(){tn.forEach(n=>n.on=!1),se=!1,Ye=null}function qs(){Br=!1,ue=-1,je=0,De=0,Be=!1,Ce=!1,di=[!0,!0],Rn=[!0,!0],In=3,xe=0,ti=0,jd=!1,Ye=null,$d=[!1,!1,!1,!1],Se=0,se=!1,_n=12,un=new Set,pi=!1,zn=D.id==="ce2"?0:D.id==="jfet"?15e3:D.id==="mos"?322314:D.limit?D.limit/2:0,Lt=Array(8).fill(null),hi=[],tn=[_d(),_d()],cn=0,le="",Hi=0,be="param",Or=-1,nn=[10,10,1,1],eg(),lr=null,Ur="",Qd=0}function ia(){Gh="",J("guide").scrollTop=0,Ur="",ue=-1,Qd=0,Ye=null,hi=[]}function nu(n,t=!1){if(qe==="exam"&&!t||!rn().steps[n])return;let e=Vt();if(Ze=n,ia(),hr())return bu();if(e!==Vt()){e.open||Vt().open||e.ps!==Vt().ps||!js()&&!Ve()||!Ve()&&e.type!==Vt().type?Ad():(Vt().point||D.dcGen&&e.gate!==Vt().gate)&&tn.forEach(r=>r.on=!1),e.ps!==Vt().ps&&D.j5&&(Se=0);let i=Tt===1&&e.type==="dio"&&Vt().type==="dio"&&e.a===Vt().b&&e.b===Vt().a&&Qi(e.a,e.b,pn(6),pn(7));!Ve()&&!i&&(e.a===Vt().a&&e.b===Vt().b&&e.type===Vt().type&&e.open===Vt().open&&e.ps===Vt().ps&&sr(6)&&sr(7)||Lt.fill(null,6)),e.open&&!rn().ticket&&un.delete(e.open),Ve()&&e.type!=="ac"&&(Ad(),Lt.fill(null,6))}Ft(),Ve()?zt==="scope"&&!we()&&mn("amp"):mn("amp")}function iu(n,t=0,e=0,i=!1){if(qe==="exam")return;let r=$o(n);!r||r.lab!==Tt||(D=r,kn=r.units[t]?t:0,Ze=rn().steps[e]?e:0,ia(),qs(),i&&dp(),hr()?bu():(Ft(),mn("amp",!0)))}function bu(){qs();let n=Vt();if(js()&&(_n=er(),Se=Zo(),se=!0),n.open&&un.add(n.open),n.pot!=null&&(zn=n.pot),!Ve()){let t=lp();Le&&t===7&&(t=6),xe=t===11&&!Le?4:t,ti=t===11?2:0,In=ma()}Ve()&&Object.assign(ae(),{f:n.f,v:n.pp,on:!0}),D.dcGen&&Object.assign(ae(),{w:"DC",o:n.gate,f:1,on:!0}),pi=!!n.diff,Lt=gu().map(t=>t?Bi(t):null),Zt=ip(),Ve()&&(it.m[0]=[0,4],it.m[1]=[1,4],it.m[2]=[1,1],Ul(),it.math=!!n.math,We=n.math?"math":"measure",n.math&&(it.pos[0]=-1,it.pos[1]=1,it.v[0]=it.v[1]=.2)),ia(),Ft(),mn("amp",!0)}var up=()=>"ce124.studio.v1.lab"+Tt;function fp(n,t){try{return localStorage.setItem(n,JSON.stringify(t)),!0}catch{return!1}}function pg(n){try{return JSON.parse(localStorage.getItem(n)||"null")}catch{return null}}var wd=!1,EM=/^[a-z0-9]+-\d+-\d+$/;function AM(n){return!n||typeof n!="object"||Array.isArray(n)?{}:Object.fromEntries(Object.entries(n).filter(([t,e])=>{if(!EM.test(t)||!e||e.Lab!==Tt||typeof e.B\u01B0\u1EDBc!="string")return!1;let[i,r,s]=t.split("-"),o=$o(i);return o?.lab===Tt&&!!o.units[r]?.steps[s]&&Object.values(e).every(a=>typeof a=="string"||Number.isFinite(a))}))}function mg(){return JSON.parse(JSON.stringify({circ:D.id,unitIndex:kn,lineIndex:Ze,vmIndex:Le,vmState:xe,vmPorts:Rn,redJack:In,vmTone:ti,opened:[...un],plugged:Se,selectPort:_n,ends:Lt,pot:zn,scope:it,probeReal:nn,gens:tn,gi:De,genPort:je,portOn:di,powerOn:se,differential:pi,scopeOff:Ce,genOff:Be,hideLeads:Br,showNames:Nr,hold:Ye,draft:wM(),panel:zt,trace:it.run?void 0:sM(lr)}))}function wM(){return J("formRead")?Array.from(J("formRead").querySelectorAll("input"),n=>n.value.slice(0,60)):[]}function CM(n){if(Array.isArray(n))for(let[t,e]of n.entries())J("n"+t)&&typeof e=="string"&&(J("n"+t).value=e.slice(0,60))}function Ai(){qe!=="free"||!window.ready3||!fp(up(),{record:Kn,s:mg(),notes:Xs})&&!wd&&(wd=!0,ft("Tr\xECnh duy\u1EC7t ch\u01B0a l\u01B0u \u0111\u01B0\u1EE3c ti\u1EBFn \u0111\u1ED9. Xu\u1EA5t CSV tr\u01B0\u1EDBc khi r\u1EDDi b\xE0n."))}function RM(n){return n&&n.circ===D.id&&n.unitIndex===kn&&n.lineIndex===Ze&&oi(n.ends,8,t=>t===null||typeof t=="string"&&/^T\d+$/.test(t)&&D.nt.includes($s(t)))&&Array.isArray(n.opened)&&n.opened.every(t=>D.hd.includes(t))&&ir(n.vmIndex,2)&&[0,1,2,3,4,5,6,7,8,11].includes(n.vmState)&&ir(n.vmTone,3)&&[0,1,3].includes(n.redJack)&&Zh(n.portOn,2)&&Zh(n.vmPorts,2)&&[5,12].includes(n.selectPort)&&Number.isFinite(n.pot)&&n.pot>=0&&n.pot<=(D.limit||0)&&[0,D.j,D.j5].includes(n.plugged)&&[n.powerOn,n.genOff,n.scopeOff,n.differential].every(Al)&&(!n.differential||D.full)&&ir(n.gi,2)&&[-1,0,1].includes(n.genPort)&&$0(n.probeReal)&&oi(n.gens,2,t=>fu(t,!0))&&tM(n.scope)}function dp(n=pg(up())?.s){if(!RM(n))return!1;let{opened:t,vmIndex:e}=n;return e!==Le&&Tp(e,!0),{vmState:xe,vmPorts:Rn,redJack:In,vmTone:ti,plugged:Se,selectPort:_n,ends:Lt,pot:zn,scope:it,probeReal:nn,gens:tn,gi:De,genPort:je,portOn:di,powerOn:se,differential:pi,scopeOff:Ce,genOff:Be}=n,un=new Set(t),n.showNames!=null&&(Nr=n.showNames!==!1),Br=n.hideLeads===!0,Ye=oi(n.hold,3,i=>typeof i=="string"&&/^[\d. +\-VΩkAnFµmDCOLe]*$/.test(i))?n.hold:null,(se&&!Jh()||Be&&tn.some(i=>i.on)||Ol(se,we()))&&Ad(),it.run||(lr=oM(n.trace)||IM()),!0}function IM(){let n=ip();return{a:n.channels,f:n.g.f,probes:nn.slice()}}function gg(n){let t=n?.panel;t&&J("views").querySelector('[data-act="view-'+(Object.hasOwn(ru,t)?t:"amp")+'"]')&&Object.hasOwn(ru,t)&&mn(t,!0),CM(n?.draft)}function pp(n,t=null){if(n!==qe){if(qe==="free"&&(Ai(),gl={s:mg(),record:JSON.parse(JSON.stringify(Kn)),notes:Xs,showNames:Nr,undo:hi.slice(),frozenScope:it.run?null:lr}),n==="free"){clearInterval(id),id=null,Qo=null,ln=null,qe="free",Js=!0;let e=gl;if(gl){let i=gl;gl=null,D=$o(i.s.circ),kn=i.s.unitIndex,Ze=i.s.lineIndex,Kn=i.record,Xs=i.notes,Nr=i.showNames,ia(),qs(),dp(i.s),hi=i.undo,i.frozenScope&&(lr=i.frozenScope)}else qs();Ft(),mn("amp",!0),gg(e?.s),Ai();return}if(qe=n,Kn={},Xs="",ia(),n==="demo")return bu();ln=t||{minutes:5,id:D.id,unit:kn,index:Ze},D=$o(ln.id),kn=ln.unit,Ze=ln.index,Js=!1,Nr=!0,qs(),ln.stop=Date.now()+ln.minutes*6e4,Qo=ln.minutes*60,id=setInterval(()=>{qe==="exam"&&Su()===0&&Fl(!1)},450),Ft(),mn("amp",!0)}}var ln=null,PM=()=>qe==="exam"&&ln?.ticket?"TH\u0102M "+ln.ticket.code+" \xB7 "+(Ze+1)+"/3":"THI TH\u1EEC",vg=n=>"Th\u0103m "+n.code+" \xB7 H\xECnh "+n.figure+" \xB7 "+n.ps+" V \xB7 "+(n.pot?"POT1 = 5 k\u03A9 \xB7 ":"")+"Sin 0,01 V \u0111\u1EC9nh \xB7 10 kHz";function DM(){let n=Tt===3?'<section class="callout"><h3>Th\u0103m CE1 ho\u1EB7c CE2 \xB7 2025\u20132026</h3><p>\u0110o IC, VBE r\u1ED3i x\xE1c \u0111\u1ECBnh Av tr\xEAn c\xF9ng m\u1ED9t b\xE0n. \u0110\u1ED3ng h\u1ED3 ch\u1EA1y li\xEAn t\u1EE5c qua c\u1EA3 ba l\u01B0\u1EE3t. Hai m\u1ED1c th\u1EDDi gian b\xE1m theo \u0111\u1EC1 c\u1EE7a hai h\u1ECDc k\u1EF3.</p><div class="row">'+Y("draw-5","B\u1ED1c th\u0103m HKI \xB7 5 ph\xFAt","primary")+Y("draw-7","B\u1ED1c th\u0103m HKII \xB7 7 ph\xFAt","primary")+'</div><details style="margin-top:12px"><summary>Ch\u1ECDn m\u1ED9t m\u1EABu \u0111\u1EC3 luy\u1EC7n</summary>'+bl.map(e=>'<p style="margin:9px 0">'+Y("ticket-"+e.code,"Th\u0103m "+e.code,"")+" &nbsp; "+vg(e).split(" \xB7 ").slice(1).join(" \xB7 ")+"</p>").join("")+'<p class="muted small">Ch\u1ECDn th\u0103m \u0111\u1EC3 luy\u1EC7n \u0111\u1EE7 3 l\u01B0\u1EE3t trong 5 ph\xFAt. Ph\u1EA7n n\xE0y m\xF4 ph\u1ECFng thao t\xE1c tr\xEAn KIT. L\u01B0\u1EE3t ch\u1EA1y LTspice tr\xEAn m\xE1y t\xEDnh \u0111\u01B0\u1EE3c th\u1EF1c hi\u1EC7n ri\xEAng.</p></details></section>':"",t="<h3>"+(n?"Luy\u1EC7n ri\xEAng ph\xE9p \u0111o hi\u1EC7n t\u1EA1i":"Luy\u1EC7n m\u1ED9t ph\xE9p \u0111o trong 5 ph\xFAt")+"</h3><p><b>"+D.name+" \xB7 "+Vt().name+"</b><br>"+eu()+'</p><div class="row">'+Y("startExam","B\u1EAFt \u0111\u1EA7u \xB7 5 ph\xFAt",n?"":"primary")+"</div>";gn("Thi th\u1EED \xB7 Lab 0"+Tt,n+t+'<p class="muted small">B\u1EAFt \u0111\u1EA7u t\u1EEB b\xE0n tr\u1ED1ng. C\xF3 th\u1EC3 m\u1EDF g\u1EE3i \xFD trong l\xFAc thi. Khi k\u1EBFt th\xFAc, thi\u1EBFt b\u1ECB v\xE0 phi\u1EBFu t\u1EF1 luy\u1EC7n c\u1EE7a b\u1EA1n \u0111\u01B0\u1EE3c kh\xF4i ph\u1EE5c. \u0110\xE2y l\xE0 b\xE0i luy\u1EC7n t\u1ED1c \u0111\u1ED9 tr\xEAn m\xF4 h\xECnh.</p>')}function sd(n,t=null){let e={minutes:n,ticket:t,id:t?.id??D.id,unit:t?.unit??kn,index:t?0:Ze};ha(),pp("exam",e)}function LM(){if(ln.ticket&&Ze+1<rn().steps.length){let n=Ze===0?"\u0110\xE3 ghi IC. M\xF4 ph\u1ECFng \u0111\xE3 ng\u1EAFt ngu\u1ED3n v\xE0 nh\u1EA5c que. \u0110\xF3ng l\u1EA1i jumper r\u1ED3i \u0111o VBE.":"\u0110\xE3 ghi VBE. Chuy\u1EC3n sang \u0111o AC v\xE0 t\xEDnh Av.";nu(Ze+1,!0),ft(n);return}Fl(!0)}function Su(){return ln?(Qo=Math.max(0,Math.min(ln.minutes*60,Math.ceil((ln.stop-Date.now())/1e3))),Zg(),Qo):0}function Fl(n){if(qe!=="exam"||!ln)return;let t=Su()===0;t&&(n=!1),J("dialog").open&&ha();let e=cp().filter(u=>!u.ok).map(u=>u.text),i=ln.minutes*60-Qo,r=Js,s=ln,o=Dl(),a=s.ticket?3:1,l=o.map(u=>({"Ph\xE9p \u0111o":u.B\u01B0\u1EDBc,"K\u1EBFt qu\u1EA3 nh\u1EADp":u["B\u1EA1n nh\u1EADp"],"Tr\u1EA1ng th\xE1i":u["Gi\u1EDBi h\u1EA1n"]==="C\xF3"?"C\xF3 x\xE9n / ng\u1EAFt":"\u0110\xE3 ki\u1EC3m tra"})),c=s.ticket?vg(s.ticket):D.name+" \xB7 "+Vt().name,h=s.ticket?Y("ticket-"+s.ticket.code+"-"+s.minutes,"L\xE0m l\u1EA1i th\u0103m n\xE0y","primary"):"";pp("free"),gn(n?"\u0110\xE3 ho\xE0n th\xE0nh l\u01B0\u1EE3t thi":t?"H\u1EBFt gi\u1EDD thi th\u1EED":"K\u1EBFt th\xFAc l\u01B0\u1EE3t thi","<p>"+wn(c)+'</p><div class="examResult">'+(n?"\u2713 \u0110\xE3 ghi \u0111\xFAng":"\u0110\xE3 ghi")+" "+o.length+"/"+a+" \xB7 "+Math.floor(i/60)+" ph\xFAt "+i%60+" gi\xE2y</div>"+(r?"<p>\u0110\xE3 m\u1EDF g\u1EE3i \xFD trong l\u01B0\u1EE3t n\xE0y.</p>":"")+(o.length?El(l):"")+(n?"":"<p>"+wn(e.length?"C\xF2n thi\u1EBFu "+e.join(", ")+".":"C\u1EA7n nh\u1EADp \u0111\xFAng gi\xE1 tr\u1ECB \u0111\u1ECDc tr\xEAn m\xE1y.")+"</p>")+'<p>B\xE0n t\u1EF1 luy\u1EC7n \u0111\xE3 \u0111\u01B0\u1EE3c kh\xF4i ph\u1EE5c. K\u1EBFt qu\u1EA3 tr\xEAn l\xE0 s\u1ED1 m\xF4 ph\u1ECFng.</p><div class="row">'+h+Y("exam",s.ticket?"\u0110\u1ED5i l\u01B0\u1EE3t thi":"Thi l\u1EA1i",s.ticket?"":"primary")+Y("close","V\u1EC1 t\u1EF1 luy\u1EC7n")+"</div>")}var NM=180,Fi=940,nr=NM/Fi;function vl([n,t]){return[n*nr,t*nr]}function UM(){return D.panel.map(n=>n*nr)}function xg(n){if(D.dcGen&&n.on){let t=(n.w==="DC"?n.o:n.v/2)*(n.hi?1:2);if(!(n.w==="DC"||n.w==="Square"&&n.f===1&&Math.abs(n.duty-99.09)<.01&&n.o===0)||t<0||t>7)return ft("T\u1EAFt Output tr\u01B0\u1EDBc khi ch\u1EC9nh d\u1EA1ng ph\xE1t. Q2 d\xF9ng m\u1EE9c DC t\u1EEB 0 \u0111\u1EBFn 7 V."),!1}return!0}var _g={},yg={},OM={},Mg={},Yo={},Cd=null,Br=!1;function FM(){return Br&&(zt==="amp"||zt==="kit")&&Lt.some(Boolean)}var ru={all:"To\xE0n b\xE0n",gen:"M\xE1y ph\xE1t",scope:"Hi\u1EC7n s\xF3ng",vom:"VOM",supply:"Ngu\u1ED3n",kit:"KIT 19",amp:"C\u1EAFm d\xE2y"};function bg(){let n=D.nt.map(t=>"T"+t);return D.pot&&n.push("POT"+D.pot),D.vH&&n.push("H"+D.vH),D.j&&n.push("J"+D.j),D.j5&&n.push("J"+D.j5),D.hd.length&&n.push(...D.hd.map(t=>"HD"+t)),n}function Ko(n){if(n[0]==="T"){let t=$s(n);if(!D.nt.includes(t)){let e=da(Tt).find(i=>i.nt.includes(t));return e?ft(qe==="exam"?"Ch\xE2n n\xE0y n\u1EB1m ngo\xE0i nh\xF3m \u0111ang thi.":n+" thu\u1ED9c "+e.name+". \u0110\u1ED5i nh\xF3m \u1EDF menu tr\xEAn \u0111\u1EC3 \u0111o ch\xE2n n\xE0y."):void 0}return ue>=0?op(ue,t):Lt.includes(n)?na(Lt.indexOf(n)):(Qd=t,ft(n+" \xB7 "+pa(D,t)+". Ch\u1ECDn d\xE2y \u1EDF thanh d\u01B0\u1EDBi r\u1ED3i ch\u1EA1m v\xE0o ch\xE2n n\xE0y."))}if(n.startsWith("HD"))return ug(+n.slice(2));if(n[0]==="H")return Md();if(n[0]==="J")return ea(+n.slice(1));if(n.startsWith("POT"))return Jg()}function kh(n){if(!wr())return!1;let t=Vt();return n[0]==="T"?ue>=0&&Xh(ue)===$s(n):ue>=0?!1:n[0]==="J"?js()&&Se!==Zo()&&n==="J"+Zo():n.startsWith("HD")?t.open===+n.slice(2)!==un.has(+n.slice(2)):n[0]==="H"?_n!==er():n.startsWith("POT")&&t.pot!=null&&!dg()}function BM(n,t){let e=J("marks"),i=e.clientWidth,r=e.clientHeight;if(!["amp","kit"].includes(zt)||i<10||r<10){e.replaceChildren();return}let o=bg().filter(h=>Nr||kh(h)||ue>=0&&h.startsWith("T")||h.startsWith("POT")||Lt.includes(h)).map(h=>({k:h,pt:n(h)})).filter(h=>h.pt&&h.pt[0]>0&&h.pt[0]<i&&h.pt[1]>0&&h.pt[1]<r),a=[],l="",c="";o.sort((h,u)=>Number(kh(u.k))-Number(kh(h.k))||h.pt[1]-u.pt[1]);for(let{k:h,pt:[u,f]}of o){let p=h.startsWith("HD")&&un.has(Number(h.slice(2))),g=p?h+" h\u1EDF":h,v=g.length*7+13,m=22,d=kh(h),T=Lt.indexOf(h),x,_,E=!1,w=[[0,-23],[0,23],[26,0],[-26,0],[29,-20],[-29,20],[-29,-20],[29,20],[0,43],[0,-43],[-50,0],[50,0]],A=t?.(h);A&&Math.hypot(A[0]-u,A[1]-f)<110&&w.unshift([A[0]-u,A[1]-f]);for(let[S,y]of w)if(x=ar(u+S,v/2+2,i-v/2-2),_=ar(f+y,m/2+2,r-m/2-2),!a.some(([P,H,z])=>Math.abs(x-P)<(v+z)/2+4&&Math.abs(_-H)<m+3)&&!o.some(({pt:[P,H]})=>Math.abs(x-P)<v/2+4&&Math.abs(_-H)<m/2+4)){E=!0;break}if(!E&&!d)continue;a.push([x,_,v]);let I=d?"#44fac3":p?"#ffcb74":T>=0?ag[T]:"#e9eff7";l+='<line x1="'+u+'" y1="'+f+'" x2="'+x+'" y2="'+_+'" stroke="'+I+'" stroke-width="1.2"/><circle cx="'+u+'" cy="'+f+'" r="'+(d?6:2.7)+'" fill="'+I+'" stroke="#123336" stroke-width="1"/>',c+='<button class="tag '+(d?"target":T>=0||p?"used":"")+'" data-pin="'+h+'" style="left:'+x+"px;top:"+_+"px;width:"+v+"px;--tag:"+I+'" title="'+h+(h[0]==="T"?" \xB7 "+pa(D,$s(h)):"")+'">'+g+"</button>"}e.innerHTML='<svg width="'+i+'" height="'+r+'">'+l+"</svg>"+c}var Rd={};function VM(n,t=!1){let e=K0(n),i=document.createElement("canvas"),r=i.getContext("2d"),s=[];i.width=i.height=t?2048:3072,r.scale(i.width/Fi,i.height/Fi);let o="#fbf9ed",a="#f9edc7",l="#252b31",c="#d4dadd",h=r.createLinearGradient(28,20,910,940);h.addColorStop(0,"#2c343b"),h.addColorStop(.62,l),h.addColorStop(1,"#20262b"),r.fillStyle=h,r.fillRect(0,0,940,940),r.lineJoin="round",r.lineCap="round";function u(O,L,k,U,K,ot=0,ht=0,Dt=o){r.beginPath(),r.roundRect(O,L,k,U,ot),K&&(r.fillStyle=K,r.fill()),ht&&(r.lineWidth=ht,r.strokeStyle=Dt,r.stroke())}function f(O,L=4.2,k=o){r.beginPath(),r.strokeStyle=k,r.lineWidth=L,r.moveTo(O[0],O[1]);for(let U=2;U<O.length;U+=2)r.lineTo(O[U],O[U+1]);r.stroke()}let p=(...O)=>f(O);function g(O,L,k=4.1,U=o,K=0,ot=o){r.beginPath(),r.arc(O,L,k,0,2*Math.PI),U&&(r.fillStyle=U,r.fill()),K&&(r.lineWidth=K,r.strokeStyle=ot,r.stroke())}function v(O,L,k,U=15,K=0,ot=o,ht=600,Dt=!1){r.save(),r.translate(L,k),r.rotate(K*Math.PI/180),r.font=ht+" "+U+'px "Segoe UI", Arial, sans-serif',r.textBaseline="middle",r.textAlign="center",r.fillStyle=ot,Dt&&(r.strokeStyle=l,r.lineWidth=5,r.strokeText(O,0,0)),r.fillText(O,0,0),r.restore()}function m(O,L,k,U,K="",ot=19,ht="top"){if(u(O,L,k,U,null,17,4),K){r.save(),r.font="700 "+ot+'px "Segoe UI", Arial, sans-serif';let Dt=r.measureText(K).width+20;r.restore();let ie=O+k/2,j=ht==="top"?L:L+U;u(ie-Dt/2,j-ot*.54,Dt,ot*1.08,l,2),v(K,ie,j-1,ot,0,o,700)}}function d(O,L,k,U,K=12,ot=!0){let ht=Math.atan2(U-L,k-O),Dt=Math.cos(ht),ie=Math.sin(ht),j=[k-K*Dt+K*ie*.57,U-K*ie-K*Dt*.57,k,U,k-K*Dt-K*ie*.57,U-K*ie+K*Dt*.57];ot?(r.beginPath(),r.fillStyle=o,r.moveTo(...j.slice(0,2)),r.lineTo(...j.slice(2,4)),r.lineTo(...j.slice(4)),r.fill()):f(j,3.5),p(O,L,k-Dt*2,U-ie*2)}function T(O,L,k=1){f([O-16*k,L,O+16*k,L],5*k),f([O-10*k,L+8*k,O+10*k,L+8*k],4*k),f([O-4*k,L+16*k,O+4*k,L+16*k],4*k)}function x(O,L,k="+12 V",U=0){f([O-24,L,O+24,L],5.5),v(k,O+U,L-18,16)}function _(O,L,k=65,U=0){r.save(),r.translate(O,L),r.rotate(U*Math.PI/180),f([-k/2-13,0,k/2+13,0],3),u(-k/2,-10,k,20,l,1,3),d(0,43,0,15,11,!1),r.restore()}function E(O,L,k=!0,U=!1){r.save(),r.translate(O,L),r.scale(k?1:-1,1),r.beginPath(),r.moveTo(-16,0),r.lineTo(16,19),r.lineTo(16,-19),r.fillStyle=o,r.fill(),U?f([-25,-14,-16,-21,-16,21,-7,14],3.5):f([-16,-21,-16,21],4),r.restore()}function w(O,L,k=!1,U=1,K=0){r.save(),r.translate(O,L),r.rotate(K*Math.PI/180),r.scale(U,U),f([0,-25,0,25],8),p(-45,0,0,0),p(0,-10,32,-36,32,-51),p(0,10,32,36,32,51),k?d(28,33,5,14,14):d(5,14,31,35,14),r.restore()}function A(O,L,k="n",U=1,K=0){if(r.save(),r.translate(O,L),r.rotate(K*Math.PI/180),r.scale(U,U),p(38,-57,38,-30,0,-30),p(0,30,38,30,38,57),k==="j")f([0,-34,0,34],7),d(-42,0,-3,0,14);else{f([-11,-31,-11,31],4),p(-43,0,-11,0);for(let ot of[-30,0,30])f([0,ot-9,0,ot+9],6);p(38,30,38,0),k==="p"?d(2,0,35,0,13):d(38,0,3,0,13)}r.restore()}function I(O,L,k,U=15,K){typeof O=="number"&&(O="T"+O);let ot=O[0]==="T"?e.T[+O.slice(1)-1]:O.startsWith("POT")?e.P[+O.slice(3)-1]:O.startsWith("HD")?e.H[O.slice(2)]:O[0]==="H"?e.vol[O.slice(1)]:e.J[O.slice(1)];if(!ot)throw Error("Missing pad "+O);let ht=ot[0]+L,Dt=ot[1]+k;Rd[O]=[ht,Dt],v(K||O,ht,Dt,U,0,O[0]==="T"?a:o,700,!0)}function S(O,L,k,U=0,K=0,ot="",ht={}){s.push({kind:O,x:L,y:k,len:U,angle:K,code:ot,...ht})}let y=(O,L,k="",U=90)=>S(k?"smd":"mlcc",O,L,27,U,k),P=(O,L,k,U,K,ot="",ht={})=>S(O,(L+U)/2,(k+K)/2,Math.hypot(U-L,K-k),Math.atan2(K-k,U-L)*180/Math.PI,ot,ht),H=(O,L)=>v("+",O,L,21);function z(O,L,k=0,U=1){r.save(),r.translate(O,L),r.rotate(k*Math.PI/180),r.scale(U,U);for(let K=0;K<3;K++)f([-12+K*6,-9+K*3,-12+K*6,12-K*6,11-K*3,12-K*6],3.8);r.restore()}u(2,2,936,936,null,18,2,"#596269");let W={c:r,n,board:e,word:v,line:p,trace:f,ink:u,dot2:g,tag:I,frame:m,arrow:d,ground:T,rail:x,potMark:_,diodeMark:E,transistor:w,mosSign:A,part:S,sm:y,axis:P,plus:H,seal:z,white:o,accent:a,mask:l,muted:c};[null,kM,zM,HM,GM][n](W);for(let[O,[L,k]]of e.T.entries()){let U=[...e.red,...e.white,...e.black].includes(O+1);U?(g(L,k,20.5,l,2),g(L,k,14.8,"#ad8c42")):(u(L-14.5,k-14.5,29,29,"#191e22",3,1.5,"#444d4c"),u(L-12.5,k-12.5,25,25,"#d7b675",1.8)),Rd["T"+(O+1)]||I(O+1,0,U?-34:-26)}return t&&flatParts(W,s),{canvas:i,parts:s}}function kM({board:n,word:t,line:e,trace:i,ink:r,dot2:s,tag:o,frame:a,arrow:l,diodeMark:c,transistor:h,mosSign:u,part:f,sm:p,axis:g,plus:v,seal:m,accent:d,muted:T}){t("LAB1",465,25,33,0,void 0,700),t("KIT_0019",474,920,16),m(67,92,-45,1.2),t("COMPUTER ENGINEERING",60,222,17,-90,T),a(135,53,449,288,"RESISTOR",21,"bottom");for(let x=0;x<6;x++){let _=n.T[x*2][0];e(_,107,_,277),o(2*x+1,0,-29,16),o(2*x+2,0,30,16),x===0?g("power",_,156,_,239,"1R2"):x===1?g("axial",_,136,_,251,"220"):f("smd",_,193,[0,0,40,33,28,24][x],90,["","","1001","1001","R20","103"][x]),t("R"+(x+1),_-(x<2?33:26),193,16)}a(23,361,302,257,"TRIMMERS",19,"bottom"),a(340,361,244,257,"CAPACITORS",18,"bottom"),r(64,420,134,124,null,4,2),o("POT1",-2,-86,16,"POT"),e(284,386,232,386,232,428),r(222,428,20,107,null,1,3),e(232,535,232,577,284,577),l(284,482,248,482,12,!1),o(13,0,27),o(14,0,-28),o(15,0,-28);for(let x=0;x<3;x++){let _=382+75*x;e(_,401,_,578),o(16+2*x,0,-25),o(17+2*x,0,24),t("C"+(x+1),_-20,446,16)}p(382,490),s(457,490,32,null,2),f("electro",457,490,55,90,"10\xB5 100V",{plus:1}),v(482,528),r(515,463,34,53,null,1,2),f("disc",532,489,42,90,"203");for(let x=0;x<2;x++){let _=26+x*3,E=x?397:112,w=x?570:276,A=x?430:148,I=(E+w)/2;a(602,x?361:53,313,x?257:288,"MOSFET "+(x?"P":"N")+"-CHANNEL",18,"bottom"),o(_,-1,-26),o(_+1,0,-25),o(_+2,0,26),e(711,A,711,I,728,I),u(771,I,x?"p":"n"),e(809,I-57,809,E,830,E),e(809,I+57,809,w,830,w),t("GATE",717,I+20,13),t("DRAIN",874,E,13),t("SOURCE",876,w,13),r(623,I-48,46,96,null,3,2),f("to220",645,I,0,-90,x?"IRF9540N":"IRF540N"),t("Q"+(x+1),645,I-67,16),t(x?"IRF9540N":"IRF540N",685,I+77,17)}a(23,645,309,253,"DIODE",19);for(let x=0;x<2;x++){let _=x?858:751,E=x?24:22;o(E,0,-26),o(E+1,0,-26),e(76,_,287,_),c(181,_,!0,!!x),g(x?"glass":"diode",130,_-48,232,_-48,x?"1N4728":"1N4001"),t("D"+(x+1),181,_-73,16),t("K",113,_+20,13,0,d),t("A",248,_+20,13,0,d)}for(let x=0;x<2;x++){let _=x?703:414,E=_+116,w=x?35:32;a(x?637:346,645,x?278:277,253,(x?"PNP":"NPN")+" TRANSISTOR",18),o(w,0,-26),o(w+1,0,-26),o(w+2,0,24),e(_,737,_,780,_+25,780),h(_+70,780,!!x),e(_+102,729,E,729,E,701),e(_+102,831,E,831,E,859),t("BASE",_-28,761,13),t("COLLECTOR",E+45,718,12),t("EMITTER",E+39,845,12),f("to92",_,839,0,0,x?"A1015":"C1815"),t(x?"Q3":"Q4",_,806,15),t(x?"A1015":"C1815",_,880,16)}}function zM({word:n,line:t,trace:e,ink:i,dot2:r,tag:s,frame:o,arrow:a,ground:l,rail:c,potMark:h,part:u,sm:f,axis:p,plus:g,seal:v,accent:m,muted:d,mask:T}){o(72,28,806,582,"DIODE SURVEY",20),n("LAB2",905,475,30,-90),n("KIT_0019",907,123,16,90),v(34,124,-45,1.2),n("UNIVERSITY OF INFORMATION TECHNOLOGY  |  COMPUTER ENGINEERING",34,507,16,-90,d);for(let E=0;E<3;E++){let w=E*268,A=183+w,I=1+E*3,S=[3,7,1][E];i(A-88,40,118,104,null,3,2),s("POT"+(E+1),-47,67,14),s("J"+S,46,0,15),c(A+78,140,E?"+5 V":"+12 V"),t(A+78,140,A+78,169),h(A,169,68),t(A+48,169,310+w,169),s(I,0,-28,16),t(A,212,A,374,284+w,374),t(A,260,284+w,260),r(A,260),t(A,374,A,397),l(A,397),s(I+1,0,-29,16),s(I+2,0,-29,16),f(A,233,"101"),n("R"+(E+1),A+25,232,15),i(A-13,284,26,61,null,1,2),p(E===2?"diode":"glass",A,E===2?356:274,A,E===2?274:356,["1N4733","1N4728","1N5819"][E]),n("D"+(E+1),A+34,298,16),n(["ZENER 5V1","ZENER 3V3","SCHOTTKY"][E],A+66,320,14)}s("J2",48,-11),s("POT4",32,-69,15),i(91,497,127,105,null,3,2),c(258,447,"+5 V"),t(258,447,258,490,358,490),r(258,490),t(258,490,258,504),h(258,548,65,-90),t(301,548,540,548,765,548),t(516,490,516,548),t(765,490,765,548),r(516,548),s(10,0,-28),s(11,0,-28),s(12,0,-28),p("axial",344,548,463,548,"220"),n("R4",404,515,15),n("D4  LED",604,494,16),r(604,548,32,T,2),g(557,572),n("\u2212",651,572,21),x();function x(){t(765,548,797,548),e([797,520,797,576],6),e([809,528,809,568],6),e([821,538,821,558],6)}o(72,627,319,282,"HALF WAVE",18,"bottom"),o(408,627,470,282,"FULL WAVE",18,"bottom");for(let E of[191,518])t(E,672,E,867),r(E,770,36,T,4),n("AC",E,770,23);t(115,672,351,672,351,867,115,867),t(453,672,708,672),t(453,867,708,867);for(let E of[13,15,19,21,22])s(E,0,-30,15);for(let E of[14,16,20,23])s(E,0,-39,15);s(24,-42,-18,15),p("diode",318,672,224,672,"1N4001"),n("D9",270,703,16),p("axial",351,715,351,824,"100"),n("R6",311,771,15),n("AC IN",121,715,14),n("AC IN",455,716,14);let _=[[708,672,597,770],[819,770,708,672],[819,770,708,867],[708,867,597,770]];for(let[E,[w,A,I,S]]of _.entries()){t(w,A,I,S);let y=(I-w)*.2,P=(S-A)*.2;p("diode",w+y,A+P,I-y,S-P,"1N4001");let H=E===0||E===3?-1:1,z=E<2?-1:1;n("D"+(E+5),(w+I)/2+H*19,(A+S)/2+z*19,15,42*H*-z)}t(597,770,819,770),p("axial",648,770,768,770,"100"),n("R5",708,739,15),s(17,-16,-34,15),s(18,17,-34,15),n("DC\u2212",573,808,15,0,m),n("DC+",847,808,15,0,m)}function HM({word:n,line:t,trace:e,ink:i,dot2:r,tag:s,frame:o,ground:a,transistor:l,part:c,sm:h,axis:u,seal:f,plus:p,accent:g,muted:v}){n("LAB3",462,22,31,0,void 0,700),o(17,48,447,511,"CE AMPLIFIER",19),o(482,48,441,781,"CE AMPLIFIER",19),o(17,580,447,313,"CC AMPLIFIER",19),n("UNIVERSITY OF INFORMATION TECHNOLOGY   |   COMPUTER ENGINEERING",461,915,17,0,v),f(865,915,-45,.85),n("KIT_0019",689,863,17);let m=(d,T,x,_,E,w=0,A=90)=>{h(T,x,_,A),n(d,T+E,x+w,14)};for(let d=0;d<2;d++){let T=d?657:211,x=d?3:1;n("SELECT VOL",T-78,83,13),s("H"+(d+1),47,0,15),s("J"+x,0,36,14,"J"+x+"  +12V"),s("J"+(x+1),0,36,14,"J"+(x+1)+"  +5V"),t(T-19,107,T+19,107),t(T,107,T,135)}t(52,135,52,316,181,316),t(215,316,274,316),t(96,316,96,404),t(131,514,131,135,306,135,306,213),r(131,316),r(96,316),t(244,203,276,203,288,215,306,215),t(244,263,274,263,288,249,306,249,306,265,428,265,428,193),t(306,249,306,280),r(306,265),t(168,403,168,368,189,349,189,316),t(227,403,227,368,207,349,207,316),l(274,316),t(306,352,306,401,373,401,393,389),t(306,434,373,434,393,447),t(306,434,306,514),t(306,459,361,459,361,514),r(306,459),t(428,265,428,514,56,514),t(251,514,251,524),a(251,524,.85),s("HD1",47,0,14),s("HD2",0,-27,14),s("HD3",-42,0,14),s(1,0,-32),s(2,-1,-34),s(3,0,-34),s(4,0,28),s(5,0,28),s(7,-32,0),s(6,-32,0),s(8,30,-9),s(9,30,10),s(19,0,-34),s(20,-30,25),s(24,0,-34),n("AC IN",99,126,13),n("AC OUT",366,192,14),m("C1",52,227,"",24),m("R1",131,185,"473",25),m("R2",131,416,"123",-26,30),m("R3",306,174,"332",-25),m("R4",306,486,"102",-24),m("C3",361,486,"",24),m("C2",362,265,"",0,-18,0),m("R5",428,314,"103",-24),c("to92",365,324,0,90,"C1815"),n("Q1",322,317,14),n("C",321,287,13),n("E",322,345,13),n("B",256,300,13),t(525,135,525,422,642,422),t(673,422,724,422),t(551,422,551,497),t(578,770,578,135,756,135,756,303),r(578,422),r(551,422),r(657,135),t(756,170,789,170,789,211,756,211),i(611,148,121,105,null,4,2),s("POT1",-45,67,15),t(677,299,710,299,732,310,756,310),t(677,359,710,359,732,347,756,347),t(756,347,756,386),t(756,363,880,363,880,222),r(756,363),t(628,508,628,466,649,441,649,422),t(688,508,688,466,667,441,667,422),l(724,422),t(756,458,756,533,815,533,843,520),t(756,567,815,567,843,580),t(756,567,756,770),t(756,654,824,654,824,770),r(756,654),t(880,363,880,770),t(525,770,887,770),t(756,770,756,783),a(756,783),s("HD4",0,-29,14),s("HD5",44,0,14),s("HD6",-46,0,14),s(10,0,-32),s(11,0,34),s(12,0,-34),s(13,0,-28),s(14,0,-28),s(15,-33,0),s(16,-33,0),s(17,-12,-28),s(18,-12,28),s(21,0,-34),s(22,0,-34),s(23,-33,25),n("AC IN",523,68,13),n("AC OUT",825,222,14),m("R6",525,215,"561",-22),m("R7",578,215,"473",22),m("C4",525,332,"",-22),m("R8",578,610,"103",25),m("R9",756,262,"472",24),m("R10",756,612,"471",-28),m("R11",756,706,"471",-28),m("R12",880,422,"472",-25,35),m("C5",817,363,"",0,-20,0),c("electro",824,710,56,90,"100\xB5 16V",{plus:-1}),p(805,673),n("C6",852,675,15),c("to92",824,424,0,90,"C1815"),n("Q2",783,423,15),n("C",772,394,13),n("E",772,457,13),n("B",708,401,13),s("J6",1,-46,13,"J6 \xB7 12V"),s("J5",0,-45,13,"J5 \xB7 5V"),s("H3",0,-42,14),n("VCC",125,792,13,0,g),t(97,821,97,712,154,712),t(125,661,125,684,143,695,143,712),t(185,661,185,684,168,695,168,712),t(155,712,193,712,193,683),l(245,715,!1,1,-90),t(296,683,296,712,431,712),t(343,661,343,684,362,698,362,712),t(403,661,403,683,385,697,385,712),t(245,760,245,821,275,821,311,857,431,857),t(245,821,97,821),t(245,763,287,763,299,751,322,751),t(245,794,287,794,299,805,322,805),t(117,857,276,857,276,821),t(431,612,431,857),t(152,612,431,612),t(296,612,296,712),r(296,712),r(245,821),s("HD7",0,44,13),s("HD8",-40,0,13),s("HD9",0,27,13),s(25,-43,0),s(26,-38,0),s(27,37,0),s(28,-34,0),s(29,-36,0),s(30,-37,0),s(31,0,-24,13),s(32,0,-24,13),s(33,30,0,13),s(34,30,0,13),s(35,0,-24,13),s(36,0,-24,13),m("C7",182,857,"",0,19,0),m("R13",182,821,"183",0,-18,0),m("R14",344,857,"513",0,19,0),c("smd",410,712,22,0,"471"),n("R15",411,736,12),m("R16",351,612,"471",0,-19,0),m("C8",296,658,"",-25),c("to92",243,649,0,0,"C1815"),n("Q3",244,612,14,0,g,600,!0)}function GM({word:n,line:t,trace:e,ink:i,dot2:r,tag:s,frame:o,ground:a,rail:l,potMark:c,part:h,sm:u,axis:f,mosSign:p,seal:g,accent:v,muted:m}){n("LAB4",466,23,32,0,void 0,700),o(18,48,434,682,"JFET AMPLIFIER",19),o(470,48,451,612,"E-MOSFET AMPLIFIER",19),e([99,754,448,754,470,732,470,680,600,680]),e([824,680,906,680,921,695,921,860,905,876,99,876,83,860,83,770,99,754]),n("E-MOSFET SURVEY",712,679,18),n("KIT_0019",51,815,16,90),g(836,910,-45,.86),n("UNIVERSITY OF INFORMATION TECHNOLOGY   |   COMPUTER ENGINEERING",433,911,17,0,m);let d=(T,x,_,E,w,A=0,I=90)=>{u(x,_,E,I),n(T,x+w,_+A,14)};l(229,85),t(229,85,229,109),t(170,380,170,109,287,109,287,329,413,329),r(287,329),t(219,150,287,150),t(287,182,365,186),t(287,283,320,283,338,264,369,264),t(57,120,57,432),t(57,380,207,380),t(110,307,110,380),r(57,380),r(170,380),r(110,380),t(198,380,198,452,222,452,222,484),t(118,452,148,452,165,461,198,461),r(198,380),c(222,531,70,-90),t(265,531,265,587,216,587,216,684),t(265,587,294,620),r(265,587),p(249,380,"j"),t(287,437,287,470,337,519,379,519),t(337,519,337,684),t(337,565,377,565,377,684),r(337,519),r(337,565),t(413,333,413,684,216,684),t(273,684,273,693),a(273,693,.89),s("J2",-68,-13,14,"J2  +12V"),s("HD2",29,-31,13),s("HD6",-42,0,13),s("HD7",-42,0,13),s("HD10",-37,-32,14),s("HD14",36,-17,13),s("POT2",8,-120,15),s(2,0,29),s(7,0,-28),s(9,0,-34),s(10,-2,36),s(12,0,-35),s(14,0,-27),s(17,0,-30),s(20,0,-28),s(25,1,25),s(28,0,31),s(29,0,31),s(30,0,31),s(31,0,30),d("R3",170,162,"105",-25),d("R4",287,218,"103",-24),d("R7",337,603,"471",-24),d("C4",57,245,"",24),d("C2",356,329,"",0,-20,0),d("C5",377,603,"",19),n("GATE",218,362,14),n("DRAIN",257,304,13),n("SOURCE",250,423,13),n("AC IN",110,122,14),n("AC OUT",358,355,13),n("Q1",343,385,15),h("to92",343,419,0,90,"2N5457"),i(32,510,153,91,null,3,2),l(683,80),t(683,80,683,104),t(613,333,613,104,750,104,750,287,794,287,810,333,885,333),t(680,124,750,124),t(750,155,821,155),t(750,252,821,259),r(750,287),t(517,153,517,333,668,333),t(664,260,664,355,685,377,685,437),t(592,395,624,420,685,420),r(664,333),r(613,333),r(685,420),p(712,333,"n"),t(750,276,750,287),t(750,390,750,401,844,401),t(750,401,810,461,810,623),r(750,401),t(885,333,885,623,689,623),t(748,623,748,635),a(748,635,.8),c(685,481,66,-90),t(728,481,728,523,685,523,685,623),t(685,536,759,536),r(685,536),s("J1",-75,-13,14,"J1  +12V"),s("HD1",42,-28,13),s("HD4",-41,0,13),s("HD5",37,-14,13),s("HD9",-45,-13,13),s("HD11",-49,-21,13),s("HD13",-43,3,13),s("POT1",-28,-132,15),s(1,0,26),s(5,0,-28),s(6,0,-34),s(11,0,-27),s(13,0,-34),s(15,0,-28),s(16,-2,33),s(19,0,-26),s(23,0,26),s(24,0,-34),s(26,0,-34),s(27,0,-34),s(32,0,28),d("R1",613,149,"105",-24),d("R2",750,189,"102",-26),d("R6",885,480,"103",-25),d("C3",517,249,"",24),d("C1",844,333,"",0,-23,0),n("GATE",638,309,13),n("DRAIN",718,279,12),n("SOURCE",750,431,12),n("AC IN",565,135,14),n("AC OUT",784,356,12,0,v,600,!0),n("Q3",879,151,15),h("to220",863,214,0,90,"IRF540N"),i(490,444,142,83,null,3,2),s("J3",-44,-2,14),n("+12V",222,802,15,-90),t(235,779,235,827),t(235,803,447,803,541,709,650,709,650,715),t(288,842,288,803),t(391,842,391,803),r(288,803),r(391,803),t(592,765,592,709),d("R5",436,803,"102",0,-19,0),s("HD3",0,-33,14),s("HD8",-54,29,13),s("HD12",33,37,13),p(696,745,"n",.8,-90),t(742,715,742,709,885,709,885,841,845,841),t(809,765,809,709),t(696,779,696,841,725,841),s(3,-32,0),s(4,32,0),s(8,0,27),s(21,0,27),s(18,0,-31),s(22,0,-31),n("Q2",524,819,14),h("to220",572,833,0,0,"IRF540N"),n("DRAIN",635,742,12),n("SOURCE",767,742,12),n("GATE",656,788,13),n("0\u20137 V",786,840,18,0,v),n("DC+",760,789,12),n("DC\u2212",862,789,12)}var te=Math.PI,os=2*te,ci=n=>n*te/180,Ae=(...n)=>new N(...n),od=Ae(0,0,1),k0=Ae(0,1,0),an=J("canvas"),wi=new Uh({canvas:an,antialias:!0,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0}),Je=new Ss,or=new bn(33,1,1,4800),Id=new rl;Je.background=new re(12963282);wi.shadowMap.enabled=!0;wi.shadowMap.type=Hc;wi.shadowMap.autoUpdate=!1;wi.shadowMap.needsUpdate=!0;var Sg=new Ho(wi),Tg=new Bh;Je.environment=Sg.fromScene(Tg,.025).texture;Tg.dispose();Sg.dispose();Je.environmentIntensity=.46;var Vr=new Oo(16774366,1.15);Vr.position.set(-310,720,295);Vr.target.position.set(0,15,45);Vr.castShadow=!0;Object.assign(Vr.shadow.camera,{left:-474,right:474,top:438,bottom:-438,near:100,far:1600});Vr.shadow.mapSize.set(2048,2048);Vr.shadow.normalBias=.45;Vr.shadow.bias=-23e-5;Je.add(Vr,Vr.target);var Eg=new Oo(14937855,.68);Eg.position.set(450,320,-345);Je.add(Eg,new el(15398399,16771798,.49));var ad=new Map,ld=new Map,Sl=[],Pd={};var WM={};var En=new qi;Je.add(En);function jt(n,t=.54,e=0){if(n?.isMaterial)return n;let i=n+" "+t+" "+e;return ad.has(i)||ad.set(i,new Mi({color:n,roughness:t,metalness:e})),ad.get(i)}var as=jt(15000022),Yn=jt(16184297,.46),ye=jt(1710880),ui=jt(2500912,.72),nE=jt(11186355),ge=jt(14476002,.28,.9),Cn=jt(15842402,.28,.76),$n=jt(7370105,.38,.8),mp=jt(13904163,.36),iE=jt(6528721,.4);function Xt(n=Je,t=0,e=0,i=0){let r=new qi;return r.position.set(t,e,i),n.add(r),r}function cs(n,t){return ld.has(n)||ld.set(n,t()),ld.get(n)}function zi(n,t,e,i,r,s,o=!0){let a=new Oe(t,jt(e));return a.position.set(i,r,s),a.castShadow=o,a.receiveShadow=!0,n.add(a),a}function et(n,t,e,i,r,s,o,a,l=0,c=!0){let h=[r,s,o,l].join("/");return zi(n,cs(h,()=>l?new Fh(r,s,o,1,l):new yi(r,s,o)),a,t,e,i,c)}function tt(n,t,e,i,r,s,o,a=32,l=r){let c=cs(["C",r,s,a,l].join("/"),()=>new No(l,r,s,a).rotateX(te/2));return zi(n,c,o,t,e,i)}function ze(n,t,e,i,r,s,o,a=32){return zi(n,cs(["o",r,s,a].join("/"),()=>new $a(r,s,8,a)),o,t,e,i)}function Tu(n,t,e,i,r,s){return zi(n,cs("sphere"+r,()=>new ja(r,16,10)),s,t,e,i)}function Eu(n,t,e,i){return n.localToWorld(Ae(t,e,i))}function Cr(n,t,e,i,r=50){let s=new Lo(t.map(l=>l.isVector3?l:Ae(...l))),o=new Qa(s,r,e,e<1?7:10,!1),a=zi(n,o,i,0,0,0);return a.userData.tube=!0,a}function ra(n,t,e,i,r,s,o){let a=zi(n,cs("P",()=>new Cs),o,t,e,i,!1);return a.scale.set(r,s,1),a}function Ag(n,t,e){let i=new Es,r=-n/2,s=-t/2;return i.moveTo(r+e,s),i.lineTo(r+n-e,s),i.quadraticCurveTo(r+n,s,r+n,s+e),i.lineTo(r+n,s+t-e),i.quadraticCurveTo(r+n,s+t,r+n-e,s+t),i.lineTo(r+e,s+t),i.quadraticCurveTo(r,s+t,r,s+t-e),i.lineTo(r,s+e),i.quadraticCurveTo(r,s,r+e,s),i}function qn(n,t,e,i,r,s,o,a,l=2,c=.5){let h=cs("sl"+[r,s,o,l,c],()=>new ws(Ag(r-2*c,s-2*c,l-c),{depth:o-2*c,bevelThickness:c,bevelSize:c,bevelSegments:3,curveSegments:6}).translate(0,0,-o/2+c));return zi(n,h,a,t,e,i)}function Zn(n){n.updateWorldMatrix(!0,!0);let t=n.matrixWorld.clone().invert(),e=new Map;function i(r){if(!r.userData.skip)if(r.isMesh&&r.material.isMeshStandardMaterial&&!r.material.map&&!r.material.transparent){let s=e.get(r.material)||[];s.push(r),e.set(r.material,s)}else for(let s of r.children)i(s)}for(let r of n.children)i(r);for(let[r,s]of e)if(s.length>=3){let o=s.map(l=>{let c=l.geometry.index?l.geometry.toNonIndexed():l.geometry.clone();return c.applyMatrix4(new Ue().multiplyMatrices(t,l.matrixWorld)),l.removeFromParent(),c}),a=U0(o);a&&zi(n,a,r,0,0,0),o.forEach(l=>l.dispose())}}function Ci(n){return n.userData.skip=!0,n}var XM=new Ki({visible:!1,side:Si});function _e(n,t,e,i,r,s,o,a,l,c={}){let h=Ci(et(n,t,e,i,r,s,o,XM,0,!1));return h.visible=!1,h.userData={skip:!0,title:a,click:l,...c},Sl.push(h),h}function yn(n,t,e=2){let i=document.createElement("canvas");i.width=Math.ceil(n*e),i.height=Math.ceil(t*e);let r=i.getContext("2d",{willReadFrequently:!0});return r.scale(e,e),r.textBaseline="middle",r.lineJoin="round",r.lineCap="round",r}function sa(n,t=!1){let e=new Po(n.canvas);return e.colorSpace=Nn,e.anisotropy=Math.min(8,wi.capabilities.getMaxAnisotropy()),t?new Ki({map:e}):new Mi({map:e,roughness:.58})}function Bt(n,t,e,i,r,s="#232a2d",o="bold",a="center",l="Arial",c=9e3){n.textAlign=a,n.fillStyle=s,n.font=o+" "+r+"px "+l,n.textBaseline="middle",String(t).split(`
`).forEach((h,u,f)=>n.fillText(h,e,i+(u-(f.length-1)*.5)*r*1.02,c))}function he(n,t,e,i,r,s,o,a=0){n.beginPath(),n.roundRect(t,e,i,r,s),a?(n.lineWidth=a,n.strokeStyle=o,n.stroke()):(n.fillStyle=o,n.fill())}function is(n,t,e,i=1){n.beginPath(),n.moveTo(t[0],t[1]);for(let r=2;r<t.length;r+=2)n.lineTo(t[r],t[r+1]);n.strokeStyle=e,n.lineWidth=i,n.stroke()}function Qn(n,t,e,i,r,s=0){n.beginPath(),n.arc(t,e,i,0,os),s?(n.lineWidth=s,n.strokeStyle=r,n.stroke()):(n.fillStyle=r,n.fill())}function ga(n,t,e,i,r,s=4,o=6,a=.32){n.save(),n.shadowColor="rgba(10,12,20,"+a+")",n.shadowBlur=o*n.getTransform().a,n.shadowOffsetY=o*.36*n.getTransform().a,he(n,t-i/2,e-r/2,i,r,s,"#595951"),n.restore()}function Qs(n,t=7){let e=n.getImageData(0,0,n.canvas.width,n.canvas.height),i=e.data;for(let r=0;r<i.length;r+=4){let s=(Math.random()-.5)*t;for(let o=0;o<3;o++)i[r+o]+=s}n.putImageData(e,0,0)}function fi(n,t,e,i,r,s,o,a=!1){return ra(n,t,-e,i,r,s,sa(o,a))}function Rr(n,t,e,i,r,s=.28,o=0,a=.28){let l=yn(256,256,1);l.fillStyle="#15202c",l.filter="blur(21px)",l.fillRect(40,40,176,176);let c=sa(l,!0);c.transparent=!0,c.depthWrite=!1,c.opacity=s;let h=ra(n,t,a,e,i*1.42,r*1.42,c);return h.rotation.order="YXZ",h.rotation.x=-te/2,h.rotation.y=o,h}function wg(n,t,e,i,r){tt(n,t,e,i,r,r*.33,ge),ze(n,t,e,i+r*.18,r*.81,.12*r,$n);for(let s=0;s<2;s++)et(n,t,e,i+r*.2,r*1.25,.21*r,.15*r,ye).rotation.z=s*te/2+.4}function qM(){let n=yn(1024,1024,1);he(n,0,0,1024,1024,0,"#dddcd6"),Qs(n,10);let t=sa(n);t.roughness=.59,t.map.wrapS=t.map.wrapT=So,t.map.repeat.set(4,2),et(En,0,-23,-48,1880,45,900,11778232,7);let e=ra(En,0,0,-48,1876,898,t);e.rotation.x=-te/2,e.receiveShadow=!0;for(let c of[-357,400])et(En,c,.08,-48,1,.1,896,9803670,0,!1);et(En,0,-708,0,4e3,12,3500,6450035),et(En,0,570,-665,3620,2580,50,12504018);for(let c of[-451,-443])et(En,0,12,c,1600,18,8,9870241,1);let i=Xt(En,40,0,-312);et(i,0,8,0,247,15,154,3685698,5),et(i,0,146,-40,75,283,37,4343373,6),et(i,0,340,-32,618,351,40,2106408,8),et(i,0,345,-10,602,315,4,1645602,2);let r=yn(120,24);he(r,0,0,120,24,0,"#25282a"),Bt(r,"DELL",60,13,19,"#afb6bf"),fi(i,0,-178,-10,40,8,r);let s=Xt(En,109,5,-197);s.rotation.y=-.035,et(s,0,2,0,381,12,119,2369322,3);for(let c=0;c<6;c++)for(let h=0;h<21;h++)c==5&&h>=4&&h<=9||et(s,(h-10)*17.6+(c==5&&h==3?52:0),11,c*17.7-43,c==5&&h==3?121:16,8,16,3488060,1.6);for(let c of[-525,565]){let h=Xt(En,c,0,-170);et(h,0,19,0,70,36,229,13159624,6);for(let u=0;u<5;u++){let f=-85+u*40;et(h,0,37,f,43,2,33,11975353,1);for(let p of[-1,1])et(h,p*10,38,f,5,2,9,ye)}}let o=Xt(En,-525,39,-135);et(o,0,26,0,51,54,74,2303533,5),et(o,0,28,0,51.7,1.3,74.5,1053206,1),et(o,0,53.1,0,38,.4,56,1579807,1);let a=yn(40,56,6);he(a,0,0,40,56,2,"#20242a"),Bt(a,"AC ADAPTER",20,8,4.3,"#bab8b4"),Bt(a,`INPUT   100\u2013240V ~
50/60Hz   0.6A
OUTPUT   12 V DC

\u25C9    \u2212 \u2299 +

 CE     \u25A3`,20,32,3.7,"#b9b7b2","normal");let l=ra(o,0,53.7,0,39,56,sa(a));l.rotation.x=-te/2;for(let c=0;c<6;c++)tt(o,25+c*2.1,27,0,5-c*.35,1.95,ui).rotation.y=te/2;for(let c of[-525,565]){let h=Xt(En,c,39,-215);et(h,0,13,0,34,27,32,2632498,5);for(let u=0;u<6;u++)tt(h,0,25+u*2.25,0,7-.35*u,2,ye).rotation.x=te/2}Cr(En,[[-525,73,-215],[-520,94,-216],[-470,85,-239],[-345,4,-308],[-22,3,-424],[102,3,-323],[61,15,-177]],2,ye),Cr(En,[[330,70,-176],[361,5,-249],[394,3,-310],[500,16,-242],[548,92,-224],[565,92,-215],[565,73,-215]],3,ui),Cr(En,[[264,7,-200],[372,4,-112],[506,7,-73],[512,4,34],[472,4,15],[540,3,-99],[881,4,-34]],2.2,ye),Rr(En,0,-51,900,440,.075),Zn(En)}var to=Xt(Je,-171,100,-67),eo=Xt(Je,150,91,-65);to.rotation.order=eo.rotation.order="YXZ";to.rotation.y=.103;to.rotation.x=-.154;eo.rotation.y=-.095;eo.rotation.x=-.083;var Cg=(n,t,e)=>{let i=Xt(n,-t/2,e/2,0);return i.scale.setScalar(t/1e3),i},Dd=Cg(to,260,104),Rg=Cg(eo,331,149),YM=yn(1e3,400,2.4),KM=yn(1e3,450,2.4),gp=yn(480,272,2),Au=yn(384,290,2),su=[];var Ld=[],vp=[],xp;function ZM(){let n=to;et(n,0,0,-139,262,105,273,15000283,6),et(n,0,0,-274,264,105,14,11383732,3),et(n,0,0,-8,263,106,15,13947854,4);for(let e of[-1,1]){for(let a of[0,1]){let l=e*122,c=(a?1:-1)*47;et(n,l,c,-14,33,13,38,9673375,3),et(n,e*129,c*.76,-14,13,29,39,9739173,3),et(n,l,c,-262,32,14,34,9607842,3),wg(n,l,c,5,2.6),et(n,l,c,5.1,16,1.55,.7,7173241,.27).position.y+=a?4:-4}let i=e*136,r=tt(n,i,0,-19,14,10,7831435);r.rotation.y=te/2;let s=et(n,i,-46,8,7,116,19,9673380,2.5);s.rotation.x=-.54;let o=et(n,i,-94,38,9,14,27,9410465,2.3);et(n,i*.83,-66,-223,12,38,47,6317676,3);for(let a=0;a<17;a++)et(n,e*131.15,6,-87-a*7,.6,45,2.7,6449003,.3,!1)}et(n,0,-94,38,277,14,26,10002346,2.3);for(let e=-6;e<=6;e++)et(n,e*13,-93.8,38,10,15,27,10462895,1.6,!1);Rr(Je,-180,-132,269,266,.29,.11),Rr(Je,-168,-15,292,33,.45,.1),n=eo,et(n,0,0,-69,332,151,111,9349305,7),et(n,0,0,-15,333,151,28,15131608,6),et(n,0,0,-119,328,150,25,8230825,6);for(let e=-21;e<=21;e++){if(Math.abs(e)<2||e<-18)continue;let i=et(n,e*7,75.1,-56,3.6,1,47,4544870,.43,!1);i.rotation.y=-.07}et(n,-141,75,-52,12,1,18,5795452,1);let t=Ci(et(n,-141,77,-52,10,4,10,Yn,1));_e(n,-141,79,-52,17,8,20,"Tektronix \xB7 B\u1EADt / t\u1EAFt",()=>{Ce=!Ce,t.position.z=Ce?-56:-50,Ft()});for(let e of[-1,1]){et(n,e*122,-80,-49,34,17,103,8558501,3),et(n,e*122,-86,-38,36,10,89,4014920,3);for(let i=0;i<15;i++)et(n,e*166,55-i*8,-65,.7,3,80,5400951,.3,!1);et(n,e*152,0,-124,18,150,11,8033702,3)}Rr(Je,154,-107,336,166,.36,-.095),Rr(Je,149,-73,309,37,.21,-.09);for(let[e,i,r]of[[Dd,1e3,400],[Rg,1e3,450]]){let s=e==Dd?"gen":"scope";_e(e,i/2,-r/2,-6,i,r,8,"Xem g\u1EA7n "+(s=="gen"?"SIGLENT":"Tektronix"),()=>mn(s),{back:!0})}}function An(n,t,e,i,r,s,o,a,l,c,h=Yn,u="#151c21",f=12,p=null,g={}){ga(t,i,r,s+3,o+2,6,6,.49);let v=Ci(Xt(n,i,-r,1)),m=jt(h),d=qn(v,0,0,4,s,o,11,m,Math.min(s*.27,o*.35),2.5),T;if(p&&(T=m.clone(),T.color.set(g.glow||11263047),T.emissive.set(g.glow||10089514),T.emissiveIntensity=.52,vp.push(()=>d.material=p()?T:m)),a){let _=yn(s,o,4);Bt(_,a,s/2,o*.52,f,u,"bold","center","Arial",s-5);let E=fi(v,0,0,9.65,s,o,_);E.material.transparent=!0,E.material.depthWrite=!1,E.material.alphaTest=.18}let x=_e(n,i,-r,6,s+4,o+5,14,c,l,{key:e,...g});return WM[e]={obj:v,cap:d,hit:x},v}function Vs(n,t,e,i,r,s,o,a=Yn,l=17){ga(t,i,r,s*2+5,s*2+5,s+2,10,.47),tt(n,i,-r,2,s+1.2,4,10066064,48);let c=Ci(Xt(n,i,-r,3));tt(c,0,0,s*.51,s*.965,s*1.06,a,48,s*.94);for(let h=0;h<l;h++){let u=et(c,Math.sin(os*h/l)*s*.943,Math.cos(os*h/l)*s*.943,s*.55,s*2.92/l,s*.135,s*.93,a,.75);u.rotation.z=-os*h/l}tt(c,0,0,s*1.07,s*.94,s*.12,a,48,s*.84),ze(c,0,0,s*1.12,s*.83,s*.022,a),et(c,0,s*.68,s*1.135,s*.052,s*.29,.52,10066578,.25,!1),Zn(c),Pd[e]=c,_e(n,i,-r,s*.55+3,2*s+3,2*s+3,s*1.15+3,o,()=>bd(e,1),{dial:e})}function Nd(n,t,e,i,r,s,o){Qn(t,e,i,37,o||"#555",3.6),ga(t,e,i,62,62,31,4),tt(n,e,-i,6,29,12,$n,6),tt(n,e,-i,13,24,9,ge,36),tt(n,e,-i,26,19,26,ge),ze(n,e,-i,40,18,1.8,ge),tt(n,e,-i,39,16.8,2,3224370),tt(n,e,-i,40,13.1,2,Yn),tt(n,e,-i,41,5,2,Cn),tt(n,e,-i,42,3.4,1,ye);for(let l of[-1,1])tt(n,e+l*20,-i,27,4,7,ge).rotation.y=te/2;let a=Xt(n,e,-i,32);Ld[r]=a,_e(n,e,-i,26,64,64,52,()=>s+cg(r),()=>$h(r),{port:r})}function Ig(n,t,e,i,r,s,o){ga(t,e,i,r+17,s+17,8,6,.25),he(t,e-r/2-12,i-s/2-12,r+24,s+24,9,"#bdbeb8",3),qn(n,e,-i,2,r+12,s+13,6,4606025,5,1);let a=fi(n,e,i,5.2,r,s,o,!0);return su.push(a.material.map),a}function JM(){let n=YM,t=Dd;he(n,0,0,1e3,400,0,"#e3e1d8"),Bt(n,"SIGLENT",181,32,24,"#244a78","900 italic"),Bt(n,"SDG6022X",316,32,20,"#202226","900"),Bt(n,`Pulse/Arbitrary Waveform Generator
200 MHz        2.4 GSa/s`,462,31,11,"#252529","bold","center","Arial",160),he(n,549,56,196,165,10,"#bbbdbb",2),he(n,549,231,196,125,8,"#bbbdbb",2);let e=75,i=453,r=256,s=59;et(t,29,-158,2,33,86,12,3355958,3),et(t,29,-158,9,25,66,3,ge,1),et(t,29,-158,11,20,61,2,ye),et(t,25,-158,12,5,52,2,12369601),Bt(n,"USB",29,221,11),An(t,n,"pwr",30,303,23,54,"",()=>{Be=!Be,tn.forEach(a=>a.on=!1),Ft()},"B\u1EADt / t\u1EAFt m\xE1y ph\xE1t",as),Bt(n,"\u23FB",29,344,16,"#30302b","normal","center","Segoe UI Symbol"),Ig(t,n,e+i/2,s+r/2,i,r,gp);let o=(a,l,c,h,u,f)=>_e(t,e+(a+c/2)*i/480,-s-(l+h/2)*r/272,7,c*i/480,h*r/272,2,u,f,{gen:!0});for(let a=0;a<2;a++)o(a*240,0,240,25,"Ch\u1ECDn CH"+(a+1),()=>{De=a,md(0)});for(let a=0;a<4;a++)o(196,29+29*a,280,29,ng[a],()=>{Or=-1,md(a)});o(0,31,191,174,"Waveforms",()=>F0(6)),o(196,164,280,28,"Load \xB7 HiZ / 50 \u03A9",()=>{le="",be="load",Ft()}),o(196,192,280,27,"Output",()=>Qh(De));for(let a=0;a<6;a++){let l=()=>Pg()[a]?.replaceAll("<br>"," / ")||"\u2014";o(a*80,226,80,46,l,()=>B0(a)),An(t,n,"f"+a,e+i*(a+.5)/6,353,46,26,"",()=>B0(a),l,7633018)}"789456123.0\xB1".split("").forEach((a,l)=>An(t,n,"num"+l,584+l%3*64,78+Math.floor(l/3)*41,40,22,a=="\xB1"?"+/\u2212":a,()=>gd(a),"Ph\xEDm "+a,Yn,"#11181c",15));for(let a=0;a<23;a++)Qn(n,857+Math.sin((a-11)*.24)*75,117-Math.cos((a-11)*.24)*71,4.7,"#989a9a");Vs(t,n,"dial",857,113,55,"N\xFAm ch\u1EC9nh gi\xE1 tr\u1ECB \xB7 k\xE9o l\xEAn / xu\u1ED1ng",Yn,16),Bt(n,"Backspace",822,186,10);for(let a=0;a<2;a++)An(t,n,"arr"+a,824+64*a,207,44,23,a?"\u25B6":"\u25C0",()=>rg(a?1:-1),a?"D\u1ECBch ph\u1EA3i":"X\xF3a / d\u1ECBch tr\xE1i",5526872,"#15171a",12);["Mod","Sweep","Burst",`Para-
meter`,"Utility",`Store /
Recall`,"Waveforms","CH1/CH2"].forEach((a,l)=>An(t,n,"fun"+l,l<6?584+l%3*63:599+(l-6)*96,253+Math.floor(l/3)*41,l<6?52:82,27,a,()=>F0(l),a.replace(`-
`,""),l==7?9548220:12239302,"#152135",l==7?11.8:11,()=>l=={param:3,wave:6,store:5,load:4,utility:4}[be]&&!Be));for(let a=0;a<2;a++){let l=803+a*108;An(t,n,"out"+a,l,252,60,30,"Output",()=>Qh(a),"Output "+(a+1)+" \xB7 gi\u1EEF 2 s \u0111\u1ED5i t\u1EA3i",14868440,"#1a2528",11.5,()=>tn[a].on&&!Be,{long:()=>{Zd(a),ft("CH"+(a+1)+" \xB7 "+(tn[a].hi?"HiZ":"50 \u03A9"))}}),Bt(n,String(a+1),l+(a?41:-41),274,20),Nd(t,n,l,318,a,"M\xE1y ph\xE1t CH"+(a+1),a?"#ebcb32":"#62a4df")}Bt(n,"I/Q",857,285,18),Dg(n,400),Qs(n,10),fi(t,500,200,.1,1e3,400,n)}function jM(){let n=Rg,t=KM;he(t,0,0,1e3,450,0,"#edeadb"),he(t,25,18,415,37,4,"#f1f0e9"),Bt(t,"Tektronix",105,39,27,"#2a2f51","bold italic"),Bt(t,"TDS 2014C",227,39,19),Bt(t,`FOUR CHANNEL
DIGITAL STORAGE OSCILLOSCOPE`,340,38,7,"#333642","bold","center","Arial",114),he(t,392,18,51,37,3,"#57337b"),Bt(t,`100 MHz
2 GS/s`,417,37,10,"#fff"),he(t,22,63,425,311,10,"#aaa99d"),he(t,27,66,415,306,9,"#cac9bc"),Ig(n,t,235,219,375,283,Au);for(let i=0;i<5;i++)An(n,t,"side"+i,468,117+i*49,31,26,"",()=>dM(i),()=>xp?.[i]?.replace(/<[^>]*>/g," ").trim()||"Menu "+(i+1),as);tt(n,468,-362,5,13,9,as),Bt(t,`PROBE
COMP`,466,394,8),he(t,33,387,411,41,4,"#d3d2c9"),et(n,393,-407,2,59,23,5,8355970,1),et(n,393,-407,5,54,18,2,ye,1),et(n,393,-410,6,47,6,2,13881799),Bt(t,`USB
Flash Drive`,329,407,10),he(t,503,16,480,415,9,"#f6f4ee");let e=["AutoRange","Save/Recall","Measure","Acquire","Help","Ref","Utility","Cursor","Display","Default Setup"];Vs(n,t,"multi",546,66,24,"N\xFAm \u0111a n\u0103ng \xB7 \u0111\u1ED5i Type \u1EDF menu Measure");for(let i=0;i<10;i++){let r=609+i%5*50,s=51+Math.floor(i/5)*42;Bt(t,e[i],r,s-19,9.2,"#111619","bold","center","Arial",46),An(n,t,"tek"+i,r,s,31,21,"",()=>fM(i),e[i])}Qn(t,511,34,4.5,"#183527"),Qn(t,573,34,4.5,"#183527"),An(n,t,"auto",876,53,36,28,`Auto
Set`,Ul,"AutoSet \xB7 t\u1EF1 c\u0103n s\xF3ng",3421760,"#fff",11.5),An(n,t,"single",876,93,36,21,"Single",cM,"Single",as,"#161923",10),An(n,t,"run",933,73,37,29,`Run
Stop`,sg,"Run / Stop",15831688,"#181d23",11,()=>it.run&&!Ce),An(n,t,"save",547,147,35,22,"Save",_p,"L\u01B0u \u1EA3nh m\xE0n h\xECnh"),Qn(t,519,124,4,"#162e22"),Bt(t,"Save",545,125,10);for(let[i,r,s,o,a]of[[584,117,310,59,"Trigger"],[514,182,380,240,"Vertical"],[901,117,71,305,"Horizontal"]])he(t,i,r,s,o,5,"#d3d3ce"),he(t,i,r,s,14,2,"#989998"),Bt(t,a,i+s/2,r+7,10,"white");for(let[i,r,s]of[[0,`Trig
View`,hM],[1,`Force
Trig`,uM],[2,`Set To
50%`,Jd],[3,`Trig
Menu`,()=>Lr("trigger")]])An(n,t,"tr"+i,[613,664,716,866][i],152,37,26,r,s,r.replace(`
`," "),Yn,"#151a1a",10);Vs(n,t,"level",769,152,16,"Trigger Level"),Bt(t,"Level",814,151,11);for(let i=0;i<4;i++){let r=554+i*99;Vs(n,t,"pos"+i,r,222,16,"CH"+(i+1)+" \xB7 Position"),Vs(n,t,"v"+i,r,329,24,"CH"+(i+1)+" \xB7 V/div"),An(n,t,"ch"+i,r,272,34,22,String(i+1),()=>lM(i),"CH"+(i+1)+" \xB7 Menu / b\u1EADt t\u1EAFt",[16047240,7851491,15115966,11132334][i],"#182225",15),Bt(t,""+(i+1),r-29,372,12),Nd(n,t,r,393,i+2,"Tektronix CH"+(i+1),"#8d8e8b")}Bt(t,"Position",704,222,11),Bt(t,"Scale",704,329,11),An(n,t,"math",603,272,33,22,"Math",()=>{it.math=!it.math,Lr("math")},"Math",15904132,"#242524",10),Bt(t,"Menu",704,272,11),Bt(t,"\u26A0  300 V    CAT II",704,366,10),Bt(t,"Position",936,194,10),Bt(t,"Scale",936,294,11),An(n,t,"zero",936,154,34,26,`Set To
Zero`,()=>{it.x=0,Ft()},"Set to Zero",Yn,"#222",10),An(n,t,"horiz",936,272,35,23,"Horiz",()=>Lr("horiz"),"Horizontal",Yn,"#222",10),Vs(n,t,"x",936,222,16,"Horizontal Position"),Vs(n,t,"time",936,329,24,"Th\u1EDDi gian \xB7 s/div"),Bt(t,"Ext Trig",936,363,10),Nd(n,t,936,393,6,"Ext Trig","#989893"),Dg(t,450),Qs(t,10),fi(n,500,225,.1,1e3,450,t)}function Pg(){let n=le?[...ig[cn]]:be=="wave"?["Sine","Square","Ramp","Pulse","DC","Back"]:be=="utility"?["Output<br>Setup","Default","","","","Back"]:be=="load"?["HiZ","50 \u03A9","","","","Back"]:be=="store"?["Store","Recall","","","","Back"]:["Frequency<br>Period","Amplitude<br>HighLevel","Offset<br>LowLevel","Phase<br>Delay","Harmonic<br>"+(ae().w=="Harmonic"?"On":"Off"),""];return le&&(n[5]="Cancel"),n}function $M(){let n=gp,t=ae(),e=De?"#ffda49":"#95ed50";if(he(n,0,0,480,272,0,"#0a1119"),Be){su[0].needsUpdate=!0;return}for(let o=0;o<2;o++){let a=tn[o];he(n,o*240,0,239,24,0,o?"#ffd83a":"#9be866"),Bt(n,(o==De?"\u25B8":"")+"CH"+(o+1)+":"+a.w+"."+(a.on?"ON":"OFF"),6+o*240,13,17,"#0b1d24","bold","left"),Bt(n,"BSWV",202+o*240,13,16,"#182422")}he(n,9,45,175,139,0,"#7d8da1",1.5),n.setLineDash([3,3]),is(n,[10,114,184,114],"#c0cdd3"),n.setLineDash([]);let i=[];for(let o=0;o<=175;o++)i.push(9+o,114-53*vd(t.w,o/175+t.p/360,t.duty));is(n,i,e,2.1);let r=Yd();for(let o=0;o<4;o++){let a=cn==o+4?cn:o,l=r[a],c=45+29*o,h=a==0?hs(l):a==3?rr(l)+" \xB0":a==4||a==7?ss(l):wl(l,a==1?"Vpp":"Vdc");if(Bt(n,ng[a],198,c,17,"#f7fafc","bold","left"),a==cn){he(n,316,c-11,157,23,4,"#00b9f4"),h=le?le+"\u258F":l.toFixed(a==0&&l>9999?3:6)+" "+["Hz","Vpp","Vdc","\xB0","s","V","V","s"][a];let u=h.indexOf(".")-Hi-(Hi>=0?1:0);!le&&u>=0&&h[u]!="-"&&(n.font="bold 17px Arial",he(n,320+n.measureText(h.slice(0,u)).width,c-10,10,21,1,"#e6f7ff"))}Bt(n,h,321,c,17,a==cn?"#04335b":"white","bold","left","Arial",151)}Bt(n,"Load",198,175,17,"white","bold","left"),Bt(n,t.hi?"HiZ":"50 \u03A9",320,175,17,"white","bold","left"),Bt(n,"Output",198,203,17,"white","bold","left"),Bt(n,"CH"+(De+1)+" \xB7 "+(t.on?"ON":"OFF"),320,203,16,"white","bold","left"),Bt(n,"\u25C8   \u25C9",443,203,16,"#65cfff");let s=Pg();for(let o=0;o<6;o++)he(n,o*80,227,79,45,1,be=="param"&&!le&&cn%4==o?"#97defb":"#ebe9d9"),Bt(n,(s[o]||"").replace("<br>",`
`),o*80+40,249,14,"#18232d","bold","center","Arial",76);su[0].needsUpdate=!0}function QM(n){xp=n}function tb(){pM();let n=Au;if(he(n,0,0,384,290,0,Ce?"#202427":"#142343"),!Ce){n.drawImage(J("trace"),0,0,292,290),Bt(n,We=="edit"?"MEASURE "+(Zs+1):We=="ch"?"CH"+(si+1):We.toUpperCase(),338,11,13,"white");for(let t=0;t<5;t++){let e=xp[t].replace(/<br>/g,`
`).replace(/<[^>]*>/g,"").trim();is(n,[292,20+t*50,384,20+t*50],"#abbae3",1),Bt(n,e,338,45+t*50,13.4,We=="measure"?ks[it.m[t][0]]:"#f2f7ff","bold","center","Arial",88)}}su[1].needsUpdate=!0}function _p(){if(Ce)return ft("B\u1EADt hi\u1EC7n s\xF3ng tr\u01B0\u1EDBc khi l\u01B0u m\xE0n h\xECnh.");let n=document.createElement("a");n.href=Au.canvas.toDataURL(),n.download="CE124-TDS2014C.png",n.click()}function Dg(n,t){let e=n.createLinearGradient(0,0,1e3,t);e.addColorStop(0,"rgba(175,195,210,.066)"),e.addColorStop(.54,"rgba(255,230,190,.02)"),e.addColorStop(1,"rgba(7,20,40,.09)"),n.fillStyle=e,n.fillRect(0,0,1e3,t),n.strokeStyle="#94918d",n.lineWidth=1.8,n.strokeRect(.9,.9,998,t-2)}var yp=Xt(Je,-7,13,116),Bl=Xt(Je,-152,13,88),va=Xt(Je,-262,44,120);yp.rotation.x=-te/2;Bl.rotation.order="YXZ";Bl.rotation.y=.064;Bl.rotation.x=-te/2;va.rotation.order="YXZ";va.rotation.y=.115;va.rotation.x=-1.46;var wu=Xt(yp,-90,90,0),eb=Xt(Bl,-35,68,0),Lg=Xt(va,-47.5,93,0),Ng=Xt(va,-47.5,93,0);wu.scale.setScalar(1);var Ys="#f3f1e5",Jo={},Ug=[],Og=[],Fg=[];var ou=["OFF","V AC","V DC","mV DC","\u03A9","C","A","mA","\u03BCA","\xB0C","VZ LOW","Diode"],Mp=yn(360,157,2),Bg=[-91,-70,-49,-28,-8,12,32,52,72,92],Vg=[-3,16,35,null,54,92,111,null,130,null,-22,73],xa=[],Le=0,Ud=[],bp=Bg,ti=0,oa=!1,nb=()=>Le?[10,0,1,2,4,11,5,6,8]:[0,1,2,3,4,5,6,7,8,9];function Sp(n,t=!1){let e=nb(),i=e.indexOf(xe)+n;_u(e[t?(e.length+i)%e.length:Ws(i,0,e.length-1)])}function z0(n,t,e){let i=Sl.length;t(),Ud.push({p:e,dialV:xn,sockets:xa,vmMap:Vl,keys:Sl.slice(i)});for(let r of Sl.slice(i))r.userData.model=n}function Tp(n,t=!1){if(!t&&Le===n)return;if(!t&&Lt.slice(6).some(Boolean))return ft("Nh\u1EA5c hai que kh\u1ECFi KIT tr\u01B0\u1EDBc khi \u0111\u1ED5i VOM.");Le=n;for(let[i,r]of Ud.entries())r.p.visible=i===n;let e=Ud[n];xa=e.sockets,xn=e.dialV,Vl=e.vmMap,bp=n?Vg:Bg,t||(Rn=[!1,!1],ue=-1,Od="",oa=!1,In=3,_u(0),ft("\u0110\xE3 \u0111\u1ED5i VOM. B\u1EA5m COM v\xE0 V\u03A9 \u0111\u1EC3 c\u1EAFm l\u1EA1i hai que, r\u1ED3i ch\u1ECDn thang \u0111o."))}var xn,Vl,kg,zg,cd;function qh(n,t,e,i=2,r=1,s=!1){let o=Xt(n,t,-e,0),a=i*2.54+3.4;o.scale.setScalar(r),s&&(o.rotation.z=te/2),et(o,0,0,1.2,a,6.3,2.4,Yn,.25);for(let l of[-1,1])et(o,(a/2-.44)*l,0,4,.9,6.3,7,Yn,.17);et(o,0,2.72,4,a,.9,7.6,as,.18),et(o,0,-2.8,3.1,a,.7,4,Yn,.12),et(o,0,3.05,6,3.8,1.1,1.2,Yn,.22);for(let l=0;l<i;l++)et(o,(l-(i-1)/2)*2.54,0,4.7,.65,.65,4.9,ge,.1);return o}function ib(n,t,e,i=1){let r=Xt(n,t,-e,0);r.scale.setScalar(i),tt(r,0,0,-6,4,12,Cn,6),tt(r,0,0,4,4.25,8,Cn,6),tt(r,0,0,8.08,2,.21,$n),ze(r,0,0,8.2,2.56,.42,Cn)}function rb(){let n=eb,t=yn(70,136,12);he(t,0,0,70,136,2,"#272932"),qn(n,35,-68,-1.08,71,137,2,1712422,2,.34);let e=(s,o,a,l=2.3)=>Bt(t,a,s,o,l,Ys,"500");e(35,5,"POWER SUPPLY",4),e(12,9,"DC1"),e(47,9,"V_IN"),e(62,10,"T5"),e(62,24,"T6");for(let s of[4,66])for(let o of[4,132])tt(n,s,-o,-6,3.4,12,12565169,6),tt(n,s,-o,1.6,3,3.2,13421759,6),tt(n,s,-o,3,1.5,1.4,Cn);et(n,10,-16,5,18,11,10,ye,1);let i=Xt(n,0,-16,6);i.rotation.y=-te/2;for(let[s,o,a,l]of[[1,4.8,2,ye],[3,2.8,4,ge],[16,5.5,24,ui],[32,3.8,12,ye]])tt(i,0,0,s,o,a,l);for(let s=0;s<7;s++)ze(i,0,0,12+s*1.55,5.37,.44,ui);for(let s of[19,51]){et(n,s,-43,6,9,31,11,3421756,.5);for(let o=0;o<6;o++)et(n,s,-29-o*5,.9,11,1,1,ge)}for(let[s,o]of[[36,24],[8,48],[60,53]])tt(n,s,-o,3.2,2.85,6,3487553),tt(n,s,-o,6.42,2.39,.5,ge),et(n,s,-o,6.74,4,.25,.12,$n);for(let[s,[o,a,l]]of[[30,15,"SW3"],[7,37,"SW2"],[61,39,"SW1"],[35,72,"SW4"]].entries()){e(o,a-6,l),et(n,o,-a,2,9,9,4,3421499,.42),et(n,o,-a,4.5,7.6,7.6,1.3,ge,.4);let c=Ci(et(n,o,-a,6.4,5.3,5.3,3,13748940,.67));Fg.push(c),_e(n,o,-a,7,9,9,9,"C\xF4ng t\u1EAFc "+["V_IN","5 V","3,3 V","\xB112 V"][s]+" \xB7 m\xF4 ph\u1ECFng",()=>hg(s))}for(let[s,o]of[[29,25],[29,33],[38,33],[38,42]]){tt(n,s,-o,1,2.8,2,5318185);let a=new Mi({color:9378319,roughness:.33});Ci(Tu(n,s,-o,2.75,2.4,a));let l=yn(64,64,1),c=l.createRadialGradient(32,32,1,32,32,31);c.addColorStop(0,"rgba(255,130,30,.98)"),c.addColorStop(.31,"rgba(255,35,12,.56)"),c.addColorStop(1,"rgba(240,0,0,0)"),l.fillStyle=c,l.fillRect(0,0,64,64);let h=new Ro({map:sa(l,!0).map,transparent:!0,depthWrite:!1,blending:sl}),u=new za(h);u.position.set(s,-o,5.2),u.scale.setScalar(19),n.add(u),Og.push([a,u])}for(let[s,o,a]of[[28,43,"V_IN"],[28,53,"5V"],[38,53,"3.3V"],[38,63,"\xB112V"]])he(t,s-5,o-5,10,10,0,Ys,.2),e(s,o,a);for(let[s,o]of[[60,15],[60,26],[7,65],[18,65],[53,65],[64,65]])et(n,s,-o,.32,5,5,.65,Cn),tt(n,s,-o,.63,.87,.6,ye);e(9,61,"T3"),e(20,61,"T4"),e(51,61,"T1"),e(64,61,"T2");for(let[s,o]of[[12,"CE122"],[58,"CE124"]]){he(t,s-9,75,18,41,1,Ys,.34),e(s,79,o,3.4);for(let a=0;a<2;a++){e(s,84+16*a,(a?"5V":"3.3V")+"\u2013"+o,1.96);let l=qh(n,s,91+16*a,2,1.16,!0);s===58&&a===1&&(zg=l,_e(n,s,-107,8,12,12,12,"Gi\u1EAFc CE124 \xB7 5 V",()=>ea(),{jack:!0}))}tt(n,s,-58,2,1.6,9,6457275).rotation.y=te/2;for(let a=0;a<4;a++)tt(n,s+a*1.5-2,-58,2,1.64,.53,a?7549724:Cn).rotation.y=te/2}et(n,35,-101,2.1,17,49,1.9,3627604,.46);for(let s=0;s<6;s++)for(let o of[29,41])et(n,o,-84-s*7,3.6,3.7,2,1.6,ge,.36);et(n,35,-102,6,11,13,6,2632239,1.5),et(n,31,-90,4,5,6,3,ye,.4);for(let s of[0,1,2])et(n,35,-113-3*s,4,8,2,2,9863781,.45);e(22,123,"\u221212V"),e(46,123,"+12V"),t.save(),t.translate(23,98),t.rotate(-te/2),e(0,0,"+5V TO \xB112V",2.6),t.restore(),qh(n,35,131,3,1.25),kg=qh(n,43,16,2,1.22,!0),_e(n,43,-16,9,10,12,12,"V_IN \xB7 d\xE2y hai l\xF5i sang KIT",()=>ea(),{jack:!0}),e(16,130,"\u25C9    8835A",2.4),e(54,128,"\u25C8",6),Qs(t,9),fi(n,35,68,0,70,136,t),_e(n,35,-68,-1,68,135,2,"Xem bo ngu\u1ED3n",()=>mn("supply"),{back:!0}),Rr(Je,-152,88,72,140,.58,.064),Zn(Bl);let r=Eu(i,0,0,37);Cr(Je,[r,[-247,11,5],[-309,3,-12],[-362,3,-59],[-394,3,-163],[-456,8,-141],[-478,58,-135],[-498,66,-135]],2.5,ui)}function sb(){let n=Lg,t=yn(95,186,11),e=(o,a,l,c=2.9,h=Ys)=>Bt(t,l,o,a,c,h,"bold");qn(n,47.5,-93,-20,101,192,42,7454680,13,4),qn(n,47.5,-93,-5,94,184,12,5592668,11,2.5),he(t,0,0,95,186,10,"#53555d"),he(t,3,3,89,70,8,"#282b2d"),he(t,6,14,83,42,3,"#191d1d"),e(23,9,"ZOYI\xAE",6),e(69,9,"VC17B+ TRMS",4.2),Vl=fi(n,47.5,34.6,1.45,78,36,Mp,!0).material.map;for(let[o,a]of["RANGE","REL \u25B3","MAX/MIN","Hz %"].entries()){let l=16+o*20.7;ga(t,l,64,16,9,2,2),qn(n,l,-64,2.4,16,8.9,4.1,o==3?8625596:4278349,1.4,.6);let c=yn(16,9,13);ob(c,a);let h=fi(n,l,64,4.51,16,9,c);h.material.transparent=!0,_e(n,l,-64,3,18,10,6,a,()=>jh(o))}for(let[o,a,l]of[[12,"SELECT",15781725],[83,"HOLD / \u2600",5265762]])e(o,76,a),tt(n,o,-84,2,5.8,4,ye),tt(n,o,-84,4,5.3,4,l),_e(n,o,-84,4,13,13,8,a,()=>jh(o==12?4:5));e(10,141,"CE",6),e(17,149,"6000 COUNTS",2.8);let i=47.5,r=116;Qn(t,i,r,35,"#43464c"),Qn(t,i,r,32,"#262b30");for(let[o,a]of bp.entries()){let l=i+39*Math.sin(ci(a)),c=r-39*Math.cos(ci(a));e(l,c,["OFF","V~","V\u2393","mV","\u03A9","\u2524\u251C","A","mA","\u03BCA","\xB0C"][o],3.8),Qn(t,i+34*Math.sin(ci(a)),r-34*Math.cos(ci(a)),.66,"#d6d2c8"),_e(n,l,-c,1.6,11,12,4,"VOM \xB7 "+ou[o],()=>_u(o),{vmPos:o})}e(47,73.5,"\u25B7\u2502    )))",2.45,"#f0d066"),xn=Ci(Xt(n,i,-r,1.2)),tt(xn,0,0,3,31,6,5396577,64,30),tt(xn,0,0,6.9,28,3.8,7830401,64,25),qn(xn,0,0,11,17,54,11,5856872,7,2.3),qn(xn,0,0,16.4,9,54,3,6909556,3,1),et(xn,0,22,18.1,1.6,8,.5,15920602,.22),Zn(xn),_e(n,i,-r,10,52,52,18,()=>"VOM \xB7 "+ou[xe]+" \xB7 l\u0103n chu\u1ED9t \u0111\u1ED5i thang",()=>Sp(1,!0),{dial:"vom"});for(let o=0;o<4;o++){let a=14+o*22.5;e(a,156,["20A","mA \u03BCA","COM","V \u03A9 Hz"][o],3.4),Qn(t,a,168,8,"#33363c"),tt(n,a,-168,2.3,7,4.9,o==2?ye:mp),tt(n,a,-168,4.96,5.8,1,ye),tt(n,a,-168,5.5,3.4,.5,Cn),tt(n,a,-168,5.77,2.7,.3,ye),xa[o]=Xt(n,a,-168,5),_e(n,a,-168,9,16,16,13,"VOM \xB7 "+["20 A","mA \u03BCA","COM","V \u03A9 Hz"][o],()=>yu(o),{vmJack:o})}e(28,180,"FUSED      CAT III 600V",2.6),Qs(t,8);let s=fi(n,47.5,93,1.18,95,186,t);s.material.alphaTest=.7,_e(n,47.5,-93,0,94,182,2,"Xem g\u1EA7n \u0111\u1ED3ng h\u1ED3 VOM",()=>mn("vom"),{back:!0}),Rr(Je,-262,120,102,201,.6,.115),Zn(n)}function ob(n,t){Bt(n,t,8,4.5,2.9,Ys,"bold","center","Arial",14.4)}function ab(n,t,e,i,r,s){let o={0:"abcdef",1:"bc",2:"abged",3:"abgcd",4:"fgbc",5:"afgcd",6:"afgcde",7:"abc",8:"abcdefg",9:"abcdfg","-":"g",O:"abcdef",L:"fed"," ":"",r:"eg",E:"agdef"},a=[[6,1,41,1],[46,6,46,42],[46,51,46,85],[6,90,41,90],[1,51,1,85],[1,6,1,42],[6,46,41,46]];n.save(),n.translate(t,e),n.transform(1,0,-.045,1,3,0),n.lineCap="butt";for(let[l,c]of a.entries())is(n,c,(o[i]||"").includes("abcdefg"[l])?r:s,7);n.restore()}function lb(){let n=Mp,t=sp();Ye&&(t=Ye);let[e,i,r]=t,s=Le?oa?"#ff9b3a":"#c97a36":oa?"#c3e8f5":"#afb7aa";if(he(n,0,0,360,157,0,s),xe){let o=e.replace(".","").padStart(5," "),a=e.indexOf(".");for(let l=0;l<5;l++)ab(n,10+61*l,31,o[l],Le?"#351f15":"#242c2b",s);if(a>=0&&Qn(n,7+61*(5-e.length+1+a),121,5,"#1b2627"),Bt(n,r,330,60,18,"#303c35"),Bt(n,i,328,95,23,"#2e3937"),Bt(n,Ye?"HOLD":"AUTO",147,142,15,"#35423b"),Bt(n,jd?Le?"NULL":"REL \u25B3":"",57,14,15,"#26372b"),ti&&Bt(n,ti===1?" )))":"\u25B7\u2502",310,20,16,"#343b3b"),Le&&e!="OL"){let l=Math.abs(parseFloat(e));if(l>0){for(;l>=6;)l/=10;for(let c=0;c<Math.round(l*9);c++)he(n,6+c*2.1,140,1.5,7,0,"#532f1e")}}}Vl.needsUpdate=!0,xn.rotation.z=-ci(bp[xe]??0);for(let[o,a]of Og.entries()){let l=$d[o];a[0].emissive.set(l?16726277:2097152),a[0].emissiveIntensity=l?2.4:.24,a[1].visible=l,Fg[o].position.z=l?5.82:7.3}}function cb(){Sb(),rb(),z0(0,sb,Lg),xa=[],z0(1,hb,Ng),Tp(0,!0)}function hb(){let n=Ng,t=yn(95,186,11),e=(h,u,f,p=3,g=Ys,v=80)=>Bt(t,f,h,u,p,g,"bold","center","Arial",v),i=16026409,r=2172461,s="#ffaf4d";qn(n,47.5,-93,-21,99,190,41,i,12,5),qn(n,47.5,-93,-4.8,90,179,10,r,9,2.6),he(t,3,3,89,180,9,"#23272c"),he(t,4,6,87,46,6,"#101719"),he(t,9,15,77,35,2,"#100e0c"),e(47.5,5,"Vsense",2.75),e(29,11,"\u223F  KEYSIGHT",4.25),e(58,11,"U1233A",3.85),e(76,11,"True RMS",2.5),Vl=fi(n,47.5,32.4,1.5,75.6,31.8,Mp,!0).material.map;let o=[[`\u0394 Null
Recall`,`Max
Min`,`Range
Auto`],[`HOLD
Log`,"\u2600","Esc  Shift"]];for(let h=0;h<2;h++)for(let u=0;u<3;u++){let f=[[1,2,0],[5,6,4]][h][u],p=20+u*27.5,g=59+13.3*h,v=u==1?5.3:2.6,m=u==1?11:21,d=o[h][u],T=yn(m,11,14);Bt(T,d,m/2,5.5,f==6?5:3.4,"#fff","bold","center","Arial",m-1),ga(t,p,g,m,10,v,1),qn(n,p,-g,2.7,m,10.8,5.3,h&&u!=1?u==0?3639991:i:4475212,v,.8);let x=fi(n,p,g,5.47,m,11,T);x.material.transparent=!0,_e(n,p,-g,4,m,12,7,d.replace(`
`," "),()=>jh(f),{vmKey:f})}e(75,81,"Vsense",3.1,s),e(28,145,"10 A MAX",3.35),e(28,149,"FUSED",2.85),e(69,145,"CAT III 600 V",3.3);let a=31.7,l=113.6;Qn(t,a,l,29.8,"#0b0f11"),Qn(t,a,l,28.7,"#55504c");for(let h of[10,0,1,2,4,11,5,6,8]){let u=ci(Vg[h]),f=a+33.4*Math.sin(u),p=l-33.4*Math.cos(u);e(f,p,{10:"V\u1DBBLow",0:"OFF",1:"~V",2:"\u2393V",4:"\u03A9",11:"\u25B7\u2502",5:"\u2524\u251C",6:"\u2393A",8:"\u2393\u03BCA"}[h],h==10?3.1:3.85,Ys,10.3),[1,4,5,6,8].includes(h)&&e(f+7.7,p,h==4?")))":h==5?"\xB0C":"Hz",2.7,s),Qn(t,a+29.3*Math.sin(u),l-29.3*Math.cos(u),.49,"#eee0be"),_e(n,f,-p,1.7,10,10,4,"VOM \xB7 "+ou[h],()=>_u(h),{vmPos:h})}xn=Ci(Xt(n,a,-l,1.4)),tt(xn,0,0,3.7,27.6,7,12408849,64,27),tt(xn,0,0,8,26.7,5.3,i,64,25.3);for(let h=0;h<36;h++){let u=h*os/36;tt(xn,26.7*Math.cos(u),26.7*Math.sin(u),6,.95,7.5,15170329,8)}qn(xn,0,0,13,20,50,10,i,6,2.6),qn(xn,0,0,17.3,12,49.3,3.8,16094251,4,1.5),tt(xn,0,19,19.5,1.82,.72,16774877),Zn(xn),_e(n,a,-l,10,46,46,18,()=>"VOM \xB7 "+ou[xe]+" \xB7 l\u0103n chu\u1ED9t \u0111\u1ED5i thang",()=>Sp(1,!0),{dial:"vom"});for(let[h,u,f]of[[0,22,"A"],[2,47.5,"COM"],[3,73,"V \u03A9 \u03BCA"]])e(u,155,f,4),Qn(t,u,167,8.6,"#484d54"),tt(n,u,-167,2.4,7.5,4.8,ye),tt(n,u,-167,4.9,5.6,.6,h==2?7107187:mp),tt(n,u,-167,5.35,4.7,.52,ye),tt(n,u,-167,5.67,3.4,.5,Cn),tt(n,u,-167,6,2.8,.4,ye),xa[h]=Xt(n,u,-167,5.6),_e(n,u,-167,9,16,16,13,"VOM \xB7 "+f,()=>yu(h),{vmJack:h});e(34,170,"\u26A0",5),e(60,170,"\u26A0",5),Qs(t,7);let c=fi(n,47.5,93,1.18,95,186,t);c.material.alphaTest=.7,_e(n,47.5,-93,0,90,179,2,"Xem g\u1EA7n \u0111\u1ED3ng h\u1ED3 VOM",()=>mn("vom"),{back:!0}),Zn(n)}var Ar=[],Ml=Xt(),Od="",Hg=[],Gg=!1,Xn=null,Yh=[],Wg=[],Ir=jt(2105894,.52),Cu=jt(13377819,.48),H0=jt(11734538,.4),Xg=[15021605,3553596,16761142,16761142,2469625,2469625,15414314,2698545],ub=[[12,6,226],[12,6,257],[102,6,103],[110,4,151],[99,6,185],[124,4,212],[-129,6,168],[-153,6,166]],fb=[[-.85,.62,-.44],[-.85,.57,.24],[.94,.29,-.39],[.4,.74,.63],[.94,.3,.15],[.83,.71,.55],[.42,.84,.63],[-.58,.85,.61]],db=[[-1,0,.08],[-1,0,.08],[1,0,-.14],[1,0,.02],[1,0,-.19],[1,0,-.02],[-.38,0,.96],[-.38,0,.96]];function pb(n){let t=Xt(),e=n?ye:Cu;tt(t,0,0,7,5.5,16,e),tt(t,0,0,16,5.55,2,e),tt(t,0,0,-2,3.3,11,ge);let i=Xt(t,0,-12,12);i.rotation.x=te/2,tt(i,0,0,0,4,22,e,24,3);for(let r=0;r<6;r++)ze(i,0,0,r*1.8,3.3-r*.11,.22,e);return _e(t,0,0,10,14,14,19,n?"VOM \xB7 que \u0111en, COM":"VOM \xB7 d\xE2y \u0111\u1ECF",()=>yu(n?2:In),{vmPlug:n}),Zn(t),t}function mb(n){let t=Xt(),e=[6909556,16567875,4561629][n];tt(t,0,0,3,6.6,14,ge),tt(t,0,0,12,7,7,$n);for(let i=0;i<25;i++){let r=os*i/25;et(t,6.99*Math.cos(r),6.99*Math.sin(r),12,.84,.84,6.85,ge,.2).rotation.z=r}tt(t,0,0,18,6,6,ui),tt(t,0,0,23,5.6,6,ui,32,4.1),tt(t,0,0,18,6.18,2,e),tt(t,0,0,32,4.2,14,Ir,24,2.7);for(let i=0;i<5;i++)ze(t,0,0,25+i*2.45,4.12-i*.29,.29,Ir);return tt(t,0,0,-4,5.25,2,ye),tt(t,0,0,-5,3.85,1.7,as),tt(t,0,0,-6,.58,5,Cn),_e(t,0,0,18,16,16,42,()=>cg(n?n+1:Math.max(je,0)),()=>$h(n?n+1:Math.max(0,je)),{plug:n}),Zn(t),t}function gb(n){let t=Xt(),e=n==0?Cu:Ir;for(let i of[-1,1]){let r=et(t,i*1.65,0,6.2,1.2,4.4,13,ge,.3);r.rotation.y=i*.18;for(let o=0;o<6;o++)et(t,i*(.56+.25*o),0,1.28*o,.96,4.4,.58,ge,.1).rotation.y=i*te*.22;et(t,0,i*2.1,14,6,1,9,ge,1);let s=tt(t,0,i*3,14,1.46,2.2,$n);s.rotation.x=te/2}tt(t,0,0,21,5.6,12,e,20,4.8),tt(t,0,0,29,4.85,6,e,20,3.1),tt(t,0,0,33,3.26,4,e);for(let i=0;i<4;i++)ze(t,0,0,20+i*1.7,5.4-.1*i,.22,e);return(n==3||n==5)&&(tt(t,0,0,30,4.6,2,Xg[n]),t.scale.setScalar(.86)),t}function vb(n){let t=Xt(),e=Xg[n];tt(t,0,0,2,.45,6,ge),ze(t,0,0,0,1.02,.38,ge).rotation.x=te/2,tt(t,0,0,9,1.6,14,Ir,24,2.7),tt(t,0,0,16,3.25,4,$n),tt(t,0,0,25,3.34,15,ui,30,4.2),tt(t,0,0,35,4.3,5,e),tt(t,0,0,38,7.8,2,Ir),ze(t,0,0,38,7.5,.78,ye),tt(t,0,0,56,5,34,Ir,32,5.1),et(t,0,4.58,56,4,1.55,18,ye,.62);let i=(n-2)/2,r=Ci(et(t,0,5.75,51,4,1.2,6,9737622,.5));vp.push(()=>r.position.z=nn[i]===10?51:61),_e(t,0,5.8,56,9,5,20,()=>"\u0110\u1EA7u d\xF2 CH"+(i+1)+" \xB7 \xD7"+nn[i]+" \xB7 b\u1EA5m \u0111\u1EC3 g\u1EA1t",()=>og(i),{probeSwitch:i}),tt(t,0,0,75,5.3,4,e),tt(t,0,0,79,4.9,5,ye),tt(t,0,0,89,4.7,17,ui,24,2.5);for(let s=0;s<6;s++)ze(t,0,0,82+s*2.5,4.5-.303*s,.38,Ir);return t}function xb(n){let t=Xt(),e=n==6?Cu:ye;tt(t,0,0,2,.15,4,ge,18,.91),tt(t,0,0,10,.92,12,ge),tt(t,0,0,22,2.22,12,e,25,3.4),tt(t,0,0,35,3.45,14,e,24,5.5),tt(t,0,0,44,8.8,3,e),ze(t,0,0,44,8.4,.72,e),tt(t,0,0,73,5.1,57,e,24,5.86);for(let i=0;i<7;i++)ze(t,0,0,52+i*2.43,5.04+.025*i,.36,e);return tt(t,0,0,108,5.83,14,e,24,3.55),tt(t,0,0,119,3.6,9,e,24,2.25),t}function _b(){for(let n=0;n<8;n++){let t=n>5,e=n==2||n==4,i=t?xb(n):e?vb(n):gb(n),r=t?122:e?96:34;_e(i,0,0,r/2,n<2?19:13,n<2?18:13,r+4,()=>Fr(n)+" \xB7 b\u1EA5m \u0111\u1EC3 chuy\u1EC3n, k\xE9o th\u1EA3 v\xE0o ch\xE2n",()=>vM(n),{lead:n}),Zn(i),Ar.push(i)}for(let n=0;n<3;n++)Hg.push(mb(n));for(let n=0;n<2;n++){let t=Xt();et(t,0,0,0,8.8,6,9,as,.5),et(t,0,2.9,.7,3.9,1.3,6,Yn,.27);for(let e of[-1,1])tt(t,e*1.58,0,4.3,1.42,.77,ui);_e(t,0,0,1,11,10,12,"D\xE2y ngu\u1ED3n \xB7 V_IN sang KIT",()=>ea(),{jack:!0}),Yh.push(t),Wg.push(pb(n))}yb(),Gg=!0}var en=(n,t=0,e=0,i=0)=>Eu(n,e,i,t);function qg(){if(!Gg)return;let n=JSON.stringify([Lt,je,di,Rn,In,Le,Se,qo,!!Xn]);if(n==Od&&!Xn)return;Od=n;for(let l of Ml.children)l.userData.tube&&l.geometry.dispose();Ml.clear();let t=(l,c=1.9,h=Ir)=>Cr(Ml,l,c,h,Xn?24:70),e=[],i=[],r=Ae(-108,6,151),s=new Wn().setFromUnitVectors(od,Ae(-.27,0,-1).normalize());for(let[l,c]of Hg.entries()){let h=l?l+1:je,u=l?di[l-1]:je>=0,f=u?en(Ld[h]):Ae([-95,117,195][l],7.5,2+l*6),p=u?Ld[h].getWorldQuaternion(new Wn):new Wn().setFromUnitVectors(od,Ae(.88,0,.35).normalize());c.position.copy(f),c.quaternion.copy(p),i.push(en(c,38))}for(let[l,c]of Ar.entries()){let h=qo&&l<4,u=Xn&&Xn.i==l,f=Lt[l],p=u?Xn.at:h?Ae(l%2?-14:-58,25,10+l%2*18):f?f.startsWith("Ngu\u1ED3n")?Ae(f=="Ngu\u1ED3n+"?-1.55:1.55,0,-4.6).applyQuaternion(s).add(r):en(Jo[f].spot):Ae(...ub[l]),g=Ae(...f||u||h?fb[l]:db[l]);if(l>=6&&f?.startsWith("Ngu\u1ED3n")&&g.set(f=="Ngu\u1ED3n+"?.55:-.58,.91,.72),h&&(g=Ae(l<2?-.95:.95,.16,l<2?.08:.15)),l>=6&&f?.startsWith("P")){let v=Lt[13-l];if(!Xn&&v?.startsWith(f.slice(0,2))){let m=p.z-en(Jo[v].spot).z;g.set(.76,1,.66*(Math.sign(m)||(l===6?-1:1)))}else g.set(.43,.94,.54)}if(l>=6&&f&&f.startsWith("R")&&g.set(.76,.91,-.37),f&&l<6&&Number(f.slice(1))>=7&&(l==2&&(g.z=-.14),l==4&&(g.z=.21),l==5&&(g.z=.54)),f&&l>=6){let v=Lt[13-l],m=v&&en(Jo[v].spot);if(m&&m.distanceTo(p)<50){let d=Math.abs(p.z-m.z)>2?Math.sign(p.z-m.z):l===6?-1:1;g.set(l===6?.59:-.59,1,d*.58)}else g.set(l===6?.7:-.7,.96,.53)}g.normalize(),c.position.copy(p),c.quaternion.setFromUnitVectors(od,g),e.push(en(c,l>5?122:l==2||l==4?96:34))}let o=i[0],a=Ae(-165,49,4);t([o,o.clone().add(Ae(-2,0,13)),[-107,66,32],[-136,62,29],a],2.28),Tu(Ml,...a.toArray(),3.1,ui);for(let l=0;l<2;l++){let c=e[l],h=Ar[l],u=Lt[l]||qo||Xn?.i==l?l?[[-182,44,24],[-182,36,69],[-149,38,104]]:[[-178,48,13],[-155,37,26]]:[[-190+l*10,16,7],[-203+l*11,3,51],[-197+l*10,3,169],[-164-l*12,3,232+l*15],[-110,3,266+l*24],[-60,3,239+l*26]];t([a,...u,en(h,45),c],1.27,l?Ir:H0)}for(let l=0;l<2;l++){let c=l?4:2,h=Lt[c]||Xn?.i==c||!l&&qo,u=e[c],f=i[l+1],p=l*21,g=l?[[287,13,6],[341,4,51],[345,2.2,114],[304,2.3,154],[248,2.45,167]]:[[229,13,2],[291,5,23],[316,2.3,74],[300,2.2,113],[256,2.2,122]];if(h){let x=Number(Lt[c]?.slice(1))>=7;g.push(...l?x?[[205,4,159],[160,23,143],[131,45,133]]:[[188,4,151],[159,11,108],[136,33,78]]:x?[[213,4,125],[148,11,98],[99,28,52],[63,50,59]]:[[209,3,123],[142,6,97],[111,20,37],[75,37,3]])}t([f,f.clone().add(Ae(3,-1,11)),...g,en(Ar[c],115),u],1.88);let v=Ar[c+1],m=e[c+1],d=en(Ar[c],17),T=d.clone().lerp(m,.5);if(Lt[c]||Lt[c+1]||Xn?.i==c||Xn?.i==c+1||!l&&qo){T.add(Ae(l?39:34,12,l?16:4));let x=en(v,47);t([d,d.clone().add(Ae(13,8,4)),T,x.clone().add(Ae(16,6,1)),x,m],1.09)}else T.add(Ae(53,-1,7)),t([d,T,en(v,58),m],1.09)}for(let l=0;l<2;l++){let c=Wg[l];c.position.copy(Rn[l]?en(xa[l?2:In]):Ae(-203+l*23,9,256)),c.quaternion.copy(va.quaternion);let h=en(c,12,0,-22),u=e[l+6],f=Lt[l+6]||Xn?.i==l+6,p=l?[[-248,7,267],[-220,2.3,302]]:[[-204,8,265],[-185,2.6,291]];zt==="supply"?p.push(l?[-132,14,316]:[-64,4,302],l?[-186,56,256]:[-39,68,243]):f?p.push(l?[-17,4,323]:[12,3,264],l?[-100,58,209]:[22,50,171]):p.push([-118-l*7,2.5,309+l*22],[-134-l*6,3,362+l*18],[-188-l*20,3,345+l*23]),t([h,h.clone().add(Ae(2,-2,13)),...p,en(Ar[l+6],135),u],1.67,l?ye:Cu).userData.vmwire=!0}for(let l of Yh)l.visible=!!D.ps;if(D.ps){let l=Se===D.j5||D.ps===5?zg:kg;cd=_g[Se||D.j];let c=Yh[0],h=Yh[1];c.position.copy(en(l,9)),c.quaternion.copy(l.getWorldQuaternion(new Wn)),h.position.copy(Se?en(cd,9):r),h.quaternion.copy(Se?cd.getWorldQuaternion(new Wn):s);for(let u of[-1,1]){let f=en(c,4,1.55*u),p=en(h,4,1.55*u),g=Se?[[-118,61,34+u*1.4],[-71,67,43+u*1.4],[-47+u*1.5,50,63]]:[[-115+u*1.4,31,53],[-106+u*1.4,4,102],[-112+1.5*u,4,127]];t([f,f.clone().add(Ae(4,9,0)),...g,p.clone().add(Se?Ae(0,9,-3):Ae(-2,0,-9)),p],1.19,u<0?H0:ye).userData.supplyWire=!0}}wi.shadowMap.needsUpdate=!0}function yb(){let n=Xt(Je,226,1.45,219);n.rotation.order="YXZ",n.rotation.y=-.16,n.rotation.x=-te/2;let t=yn(152,106,9);he(t,0,0,152,106,0,"#fbf9ee");for(let r=0;r<21;r++)is(t,[1,5*r+2,151,5*r+2],"#c9d4e0",.115);for(let r=0;r<30;r++)is(t,[5*r+2,1,5*r+2,105],"#c9d4e0",.115);for(let r=0;r<3;r++)qn(n,r*.7,0,-.95+r*.3,152,106,.3,16184299,.48,.05).rotation.z=r*.011;let e=(r,s,o,a=4.1)=>Bt(t,r,s,o,a,"#182f52","600","left","Segoe UI");e("CE124     /     LAB 0"+Tt,12,12,5),e("KIT  0019",116,12,3.7),is(t,[12,18,141,18],"#132d4a",.35),e(Wd[Tt].name.toUpperCase(),12,27);for(let r of[0,1]){let s=13+r*73;for(let o=0;o<2;o++){let a=[];for(let l=0;l<230;l++)a.push(s+l*.225,46+Math.sin(l*.051)*(r||!o?1:-1)*(o?11:5));is(t,a,o?"#4678ab":"#bb4a24",.4)}e(r?"C\xF9ng pha":"Ng\u01B0\u1EE3c pha",s,65,3.4)}e("Vin   __________  Vpp          Vout   __________  Vpp",12,78,4),e("Ghi th\xF4ng s\u1ED1, d\u1EA1ng s\xF3ng v\xE0 nh\u1EADn x\xE9t.",12,90,3.9),Qs(t,6),fi(n,0,0,0,152,106,t),_e(n,0,0,1,148,104,3,"M\u1EDF phi\u1EBFu \u0111o",()=>ua(),{back:!0});let i=Xt(n,70,3,4.6);i.rotation.x=te/2,i.rotation.y=.19,tt(i,0,0,0,4,113,1916261,24),tt(i,0,0,59,3.9,6,ge),tt(i,0,0,70,3.75,16,2042685,24,.5),tt(i,0,0,78,.47,2,ge),tt(i,0,0,-46,4.1,32,ye),et(i,0,5.1,-44,3,1.4,35,ge,.6),Rr(Je,226,219,152,105,.17,-.16),Zn(n)}var hd=new Map;function es(n,t,e,i,r,s,o,a=0,l=0,c="#f9f7ed"){let h=[o,c].join("/");if(!hd.has(h)){let f=yn(192,64,1);Bt(f,o,96,32,46,c,"600","center","Arial",178);let p=sa(f,!0);p.transparent=!0,p.depthWrite=!1,hd.set(h,p)}let u=ra(n,t,e,i,r,s,hd.get(h));return u.rotation.order="XYZ",u.rotation.x=l,u.rotation.z=a,u}function Mb(n,t){let e=jt(15196878,.38,.83),i=jt(15985891,.32,.66),r=jt(1645600,.5),s=jt(3176366,.37),o=jt(11831889,.49),a=jt(12204824,.21,.13),l=jt(14120484,.42),c=jt(1057328,.42),h=jt(13093061,.34,.67),u=jt(2171943,.43),f=(x,_,E,w=.95)=>{tt(x,_,E,.07,w*1.35,.14,Cn,20),tt(x,_,E,.34,w,.6,i,20,w*.84),ze(x,_,E,.53,w*.76,.2,i,16)},p=(x,_,E,w,A,I,S=w)=>{let y=tt(x,_,0,E,w,A,I,24,S);return y.rotation.y=te/2,y};function g(x,_,E,w){let A=E==="axial"||E==="power",I=E==="glass",S=E==="power",y=S?3.5:A?2.8:I?1.52:1.97,P=y+1.35,H=Math.min(_*.76,S?15:A?13:I?7.4:10.3),z=H/2;for(let L of[-1,1])f(x,L*_/2,0,1.07);let W=x,O=P;if(S){let L=-_/2,k=1.75,U=k+H;W=Xt(x,L,0,k+z),W.rotation.y=te/2,O=0,tt(x,L,0,k/2,.41,k+.35,i,12),Cr(x,[[L,0,U-.21],[L,0,U+.9],[L+.51,0,U+1.48],[L+1.8,0,U+1.65],[L+4.3,0,U+.91],[-L-1.16,0,3.47],[-L,0,1.61],[-L,0,.4]],.4,i,26)}else for(let L of[-1,1]){let k=L*_/2;Cr(x,[[k,0,.38],[k,0,P*.58],[k-L*.32,0,P-.32],[k-L*1.35,0,P],[L*(z-.2),0,P]],A?.36:.31,i,11)}if(A){let L=S?jt(2188717,.38):s;p(W,0,O,y*.89,H*.8,L);for(let ht of[-1,1])p(W,ht*z*.73,O,y,H*.19,L),p(W,ht*z*.89,O,ht===1?y:y*.67,H*.135,L,ht===1?y*.67:y),p(W,ht*z*.97,O,y*.63,H*.05,L);let k=12593189,U=6892825,K=jt(14857552,.38,.52),ot=S?[U,k,K,U]:w==="100"?[U,1644827,U,K]:[k,k,U,K];for(let[ht,Dt]of[-.72,-.34,.08,.71].entries())p(W,Dt*z,O,y*(Math.abs(Dt)>.6?1.012:.907),H*.061,ot[ht])}else{let L=I?a:jt(2302759,.47);p(x,0,P,y,H*.96,L),p(x,-z*.6,P,y*1.018,H*.154,I?ye:jt(14080463,.4,.2));for(let k of[-1,1])p(x,k*z*.97,P,y*.91,.39,I?jt(11422511,.29):u),p(x,k*z,P,y*.61,.38,e);I?p(x,.26*z,P,y*1.012,.48,jt(14512453,.27)):es(x,H*.1,0,P+y+.015,H*.57,y*.87,w)}}function v(x,_,E){let w=E?_*.498:_*.56,A=E?1.04:1.53;for(let I of[-1,1])et(x,I*.4*_,0,.15,_*.38,w+.73,.3,e,.12),et(x,I*.411*_,0,.24+A*.5,_*.2,w+.07,A+.1,i,.1);et(x,0,0,.23+A*.5,_*.68,w,A,E?jt(2763049,.45):o,.1),E&&es(x,0,0,A+.26,_*.6,w*.77,E)}function m(x,_,E,w,A){if(_==="disc"){for(let H of[-1,1])f(x,H*2.39,0),Cr(x,[[H*2.39,0,.43],[H*2.39,0,2.5],[H*1.79,0,5.6]],.32,i,8);Tu(x,0,0,6.8,4.5,l).scale.set(1,.44,1),es(x,0,-1.99,6.8,4.2,1.8,w,0,te/2,"#351c0b");return}let I=E/2,S=13;for(let P of[-1,1])f(x,P*2.6,0);tt(x,0,0,S/2+.65,I,S,c),ze(x,0,0,1.73,I,.21,u),ze(x,0,0,S+.5,I-.22,.26,c);let y=new No(I+.04,I+.04,S-.34,12,1,!0,A===1?-te/2-.3:te/2-.3,.6).rotateX(te/2);zi(x,y,jt(12832461),0,0,S/2+.76),tt(x,0,0,S+.7,I-.46,.24,h,40),ze(x,0,0,S+.84,I-.76,.09,$n);for(let P of[0,te/2])et(x,0,0,S+.87,I*1.49,.1,.09,$n,.02).rotation.z=P+.45;es(x,0,-I-.05,S*.59,I*1.27,2.32,w,0,te/2),et(x,-A*I*.81,0,S+.92,1.87,.5,.12,as,.025)}function d(x,_){for(let A of[-1,0,1])f(x,A*2.54,0,.89),Cr(x,[[A*2.54,0,.32],[A*2.54,0,1.2],[A*1.46,-.22,3.24],[A*1.27,0,4.12]],.28,i,9);let E=Xt(x,0,0,3.95);E.rotation.x=-.23;let w=cs("to92-slab",()=>{let A=new Es;return A.moveTo(-2.8,-1.22),A.lineTo(2.8,-1.22),A.lineTo(2.8,-.35),A.absarc(0,-.35,2.8,0,Math.PI,!1),A.lineTo(-2.8,-1.22),new ws(A,{depth:5.75,bevelThickness:.09,bevelSize:.11,bevelSegments:2,curveSegments:16})});zi(E,w,r,0,0,0),es(E,0,-1.35,3.4,4.85,1.74,_,0,te/2),es(E,0,.27,5.86,4.4,1.37,_)}function T(x,_){for(let A of[-1,0,1])f(x,A*2.54,0,1.06),et(x,A*2.54,0,2.1,.66,.45,4.03,i,.065),et(x,A*2.54,0,4.72,1.09,.52,2.28,e,.05);let E=Xt(x,0,0,5.4);E.rotation.x=-.22,et(E,0,0,4.58,10.26,4.22,9.2,r,.34);let w=cs("to220-tab",()=>{let A=Ag(10.2,14.97,.44),I=new Ts;return I.absarc(0,4.19,1.78,0,Math.PI*2,!0),A.holes.push(I),new ws(A,{depth:1.03,bevelSize:.088,bevelThickness:.082,bevelSegments:1,curveSegments:12})});zi(E,w,h,0,2.48,7.68).rotation.x=te/2,es(E,0,-2.129,5.86,8.9,2.2,_,0,te/2),es(E,0,-2.129,2.29,6.2,1.45,"G   D   S",0,te/2);for(let A of[-1,1]){let I=tt(E,3.98*A,-2.13,7.94,.56,.07,u,18);I.rotation.x=te/2}}for(let{kind:x,x:_,y:E,len:w,angle:A,code:I,plus:S}of t){let y=Xt(n,_*nr,-E*nr,.08);y.rotation.z=-A*te/180,["power","axial","diode","glass"].includes(x)&&g(y,w*nr,x,I),(x==="smd"||x==="mlcc")&&v(y,w*nr,I),(x==="electro"||x==="disc")&&m(y,x,w*nr,I,S),x==="to92"&&d(y,I),x==="to220"&&T(y,I)}}function bb(n,t){if(t){let o=jt(10853769,.5,.65),a=jt(12040628,.44,.72),l=jt(8930868,.61);tt(n,0,0,4.28,13.54,8.48,o,48),ze(n,0,0,.83,13.41,.32,a),tt(n,0,0,8.48,12.96,.88,a,52),ze(n,0,0,9.07,12.36,.55,o);for(let c=0;c<8;c++){let h=Xt(n);h.rotation.z=c*te/4,et(h,0,-13,7.99,2.75,1.78,2.4,$n,.28),et(h,0,-11.6,9.01,2.75,2.55,.88,o,.17)}et(n,0,13,9.12,25.4,8.6,1.82,l,.7);for(let c of[-1,0,1]){let h=8.52*c;et(n,h,16.9,8.4,3.5,5.47,.91,a,.21),et(n,h,19.03,4.44,3.5,1,8.67,a,.13),tt(n,h,19,.32,2.1,.64,ge),tt(n,h,12.7,10.14,2.31,.39,o,28),ze(n,h,12.7,10.38,1.82,.37,Cn),tt(n,h,12.7,10.39,1.14,.22,ui,22)}tt(n,0,0,9.48,8.7,1.12,a,52),tt(n,0,0,11.1,7.86,2.7,o,6),tt(n,0,0,13.36,5.8,4.4,$n);for(let c=0;c<6;c++)ze(n,0,0,12.61+c*.56,5.7,.25,a,40)}else{et(n,0,0,2.1,20.1,19.3,4.2,ye,.8),et(n,0,0,4.1,19.95,19.1,1.36,jt(12434608,.44,.58),.88);for(let o of[-1,1])for(let a of[-1,1])wg(n,o*8.2,a*7.6,4.96,.77);for(let o of[-1,0,1])et(n,11.2,o*5,2.21,3.7,.91,.7,ge,.16),et(n,12.8,o*5,1.2,.82,.91,2.11,ge,.12),tt(n,12.8,o*5,.28,1.27,.54,ge,16,.78);tt(n,0,0,5.4,6.97,1.9,$n,6),ze(n,0,0,6.28,6.2,.5,ge)}let e=Ci(Xt(n,0,0,t?15.5:6.65)),i=t?5.2:5.34,r=t?12.4:11.8,s=t?jt(10198936,.47,.52):jt(2632237,.5);tt(e,0,0,r/2,i,r,s,40,i-.48);for(let o=0;o<21;o++)tt(e,(i-.25)*Math.cos(o*os/21),(i-.25)*Math.sin(o*os/21),r/2,t?.45:.59,r-.3,s,9,t?.34:.4);return tt(e,0,0,r,i-.34,.61,s,44),t&&et(e,0,0,r+.34,1.37,9.2,.23,$n,.08),et(e,0,2.28,r+.52,t?1.02:.88,4.31,.23,jt(16767875,.4),.09),Zn(e),e}function Sb(){let n=K0(Tt),t=wu;qn(t,90,-90,-1.28,180,180,2.4,1712168,4,.28);let e=VM(Tt),i=new Po(e.canvas);i.colorSpace=Nn,i.anisotropy=Math.min(8,wi.capabilities.getMaxAnisotropy());let r=ra(t,90,-90,0,180,180,new Mi({map:i,roughness:.78,metalness:.03}));r.receiveShadow=!0,Mb(t,e.parts);for(let s of[4.2,175.8])for(let o of[4.2,175.8])ib(t,s,o,.91);for(let[s,o]of n.T.entries()){let a="T"+(s+1),[l,c]=vl(o),h=n.red.includes(s+1)?mp:n.black.includes(s+1)?ui:n.white.includes(s+1)?Yn:null;h?(tt(t,l,-c,1.1,4.3,2.2,ge),ze(t,l,-c,1.8,4.25,.38,ge),tt(t,l,-c,3.55,3.45,4.5,h),tt(t,l,-c,6.9,1.65,3.25,Cn),ze(t,l,-c,9.8,2.2,.45,Cn).rotation.x=te/2):(et(t,l,-c,.16,4.8,4.8,.32,jt(14727276,.41,.57),.13),tt(t,l,-c,.36,.88,.12,jt(3156253,.74),20),ze(t,l,-c,.41,.86,.11,Cn,16));let u=h?8:.6,f=Xt(t,l,-c,u),p=_e(t,l,-c,u,6.6,6.6,h?11:4,()=>a+" \xB7 "+pa(D,s+1),()=>Ko(a),{pad:a});Yo[a]=f,Jo[a]={spot:f,pad:p}}for(let[s,o]of Object.entries(n.J)){let[a,l]=vl(o),c="J"+s,h=qh(t,a,l,2,1.28,!!o[2]);_g[s]=h,Yo[c]=Xt(t,a,-l,7),_e(t,a,-l,5,13,11,12,c+" \xB7 gi\u1EAFc ngu\u1ED3n",()=>Ko(c),{jack:!0,pcbk:c})}for(let[s,o]of[[!1,n.H],[!0,n.vol||{}]])for(let[a,l]of Object.entries(o)){let[c,h]=vl(l),u=(s?"H":"HD")+a,f=Xt(t,c,-h,.28);l[2]&&(f.rotation.z=te/2),et(f,0,0,1,s?11:8.7,4.4,2,ye,.33);for(let g of s?[-3,0,3]:[-1.7,1.7])et(f,g,0,3,.72,.72,6.2,Cn,.1);let p=Ci(Xt(f,0,0,3.9));et(p,0,0,0,6.8,4.55,6.1,jt(2238258,.63),.41);for(let g of[-1.6,1.6])et(p,g,0,3.05,1.36,1.17,.19,$n),et(p,g,0,3.19,.74,.73,.21,Cn);et(p,0,1.8,3.14,5.6,.49,.21,jt(5033391,.6)),s?yg[a]=p:Mg[a]=p,Yo[u]=Xt(t,c,-h,6),_e(t,c,-h,5,10,9,10,u+" \xB7 "+(s?"Ch\u1ECDn 5 V ho\u1EB7c 12 V":"G\u1EAFn ho\u1EB7c th\xE1o jumper"),()=>Ko(u),{pcbk:u})}for(let[s,o]of n.P.entries()){let[a,l]=vl(o),c="POT"+(s+1),h=Tt===4,u=Xt(t,a,-l,0),f=bb(u,h);Ug.push(f),Yo[c]=OM[s+1]=Xt(u,0,0,h?22:14),_e(u,0,0,h?15:10,h?25:19,h?25:19,h?30:22,()=>c+" \xB7 l\u0103n chu\u1ED9t ho\u1EB7c k\xE9o \u0111\u1EC3 ch\u1EC9nh",()=>Ko(c),{dial:"pot",pcbk:c})}if(n.led){let[s,o]=vl(n.led),a=new Mi({color:9649720,emissive:16659237,roughness:.27});Cd=Ci(Tu(t,s,-o,3.65,4.7,a)),ze(t,s,-o,2,5,.6,ge)}_e(t,90,-90,-.8,180,180,1,"Ph\xF3ng to KIT",()=>mn("kit"),{back:!0}),Rr(Je,-7,116,181,182,.52),Zn(yp)}function Tb(){for(let[n,t]of Object.entries(Mg))t.visible=!un.has(+n);for(let[n,t]of Object.entries(yg))t.position.x=+n===D.vH&&_n===5?1.55:-1.55;for(let[n,t]of Ug.entries())t.rotation.z=ci(145-290*(n+1===D.pot?zn/D.limit:.45));Cd&&(Cd.material.emissiveIntensity=D.id==="d4"?Math.min(4,Zt.b.id/2):0),$M(),tb(),lb(),vp.forEach(n=>n()),qg(),window.ready3&&ca()}var aa=0,rs=0,la=875,Ll=Ae(),zt="",au=0;var Eb={all:[[0,51,35],0,33,488,868],gen:[[-171,101,-67],5.9,10,158,333],scope:[[150,91,-65],-5.4,5.6,190,407],kit:[[-7,16,116],0,82,224,225],vom:[[-265,42,120],7,79,222,148],supply:[[-150,28,99],4,79,193,136]};function Ab(n){let[t,e,i,r]=UM(),s=Eu(wu,t,-e,2),[o,a,l,c,h]=n==="amp"?[s.toArray(),0,86,r*1.11+12,i*1.13+14]:Eb[n],u=Math.max(c,h/or.aspect)/2/Math.tan(ci(or.fov/2));return[Ae(...o),ci(a),ci(l),u]}function ca(){let n=(zt==="scope"||zt==="gen")&&rs<ci(22),t=FM()&&!Xn;for(let[e,i]of Ar.entries()){let r=!t&&!(e>=6&&n);i.visible!==r&&(wi.shadowMap.needsUpdate=!0),i.visible=r}for(let e of Ml.children)e.visible=e.userData.supplyWire||!t&&!(e.userData.vmwire&&n);or.position.copy(Ll).add(Ae(Math.sin(aa)*Math.cos(rs),Math.sin(rs),Math.cos(aa)*Math.cos(rs)).multiplyScalar(la)),or.lookAt(Ll),or.updateMatrixWorld(),wi.render(Je,or),window.ready3&&Tl()}function mn(n,t=!1){if(!ru[n])return;zt=n,J("tip").hidden=!0,window.ready3&&Vi();let[e,i,r,s]=Ab(n),o=Ll.clone(),a=aa,l=rs,c=la,h=performance.now(),u=++au;function f(p){if(u!==au)return;let g=t||Ib()?1:ar((p-h)/340,0,1),v=g*g*(3-2*g);Ll.lerpVectors(o,e,v),aa=a+(i-a)*v,rs=l+(r-l)*v,la=c+(s-c)*v,ca(),g<1&&requestAnimationFrame(f)}f(h)}function Yg(){let n=Math.max(1,an.clientWidth),t=Math.max(1,an.clientHeight);wi.setPixelRatio(Math.min(1.65,window.devicePixelRatio||1)),wi.setSize(n,t,!1),or.aspect=n/t,or.updateProjectionMatrix(),mn(zt||"amp",!0)}function Fd(n){let t=n.clone().project(or);return[(t.x*.5+.5)*an.clientWidth,(-t.y*.5+.5)*an.clientHeight]}function Tl(){BM(n=>Yo[n]?Fd(en(Yo[n])):null,n=>{let t=Rd[n];return t?Fd(Eu(wu,t[0]*nr,-t[1]*nr,.3)):null})}function xl(n,t=!1){let e=an.getBoundingClientRect(),i=n.clientX-e.left,r=n.clientY-e.top;Id.setFromCamera(new dt(i/e.width*2-1,1-r/e.height*2),or);let s=Id.intersectObjects(Sl,!1).filter(a=>{let l=a.object.userData;if(l.model!=null&&l.model!==Le||l.lead!=null&&!Ar[l.lead].visible||l.pcbk&&!bg().includes(l.pcbk)||l.pad&&!D.nt.includes($s(l.pad))&&(Tt!==1||t))return!1;if(zt==="gen"||zt==="scope"){let c=a.object.parent;for(;c&&c!==(zt==="gen"?to:eo);)c=c.parent;if(!c&&l.plug==null)return!1}return!0}),o=a=>s.find(l=>a(l.object.userData))?.object;if(ue>=0||t){let a=null,l=16;for(let c of D.nt){let h=Jo[Bi(c)],[u,f]=Fd(en(h.spot)),p=Math.hypot(i-u,r-f);p<l&&(l=p,a=h.pad)}if(a||t)return a||o(c=>c.pad);if(o(c=>c.pad))return o(c=>c.pad)}return["kit","amp"].includes(zt)?o(a=>a.pcbk||a.pad)||o(a=>a.lead!=null||a.probeSwitch!=null)||s[0]?.object:o(a=>a.key||a.dial||a.gen||a.vmPos!=null||a.plug!=null||a.port!=null||a.vmPlug!=null)||s[0]?.object}function Bd(n){au++,la=ar(la*n,66,2800),ca()}var Fe=null;function wb(n){if(n){if(Be&&(n.gen||n.dial==="dial"||n.key&&/^(f\d|out|arr|fun|num)/.test(n.key)))return ft("M\xE1y ph\xE1t \u0111ang t\u1EAFt.");if(n.pad)return Ko(n.pad);n.click?.()}}function Cb(){an.addEventListener("contextmenu",t=>t.preventDefault()),an.addEventListener("pointerdown",t=>{if(Fe)return;an.setPointerCapture(t.pointerId);let e=xl(t)?.userData;Fe={q:e,x:t.clientX,y:t.clientY,last:t.clientY,start:t.clientX,pan:t.button===2||t.shiftKey,dist:0,id:t.pointerId},e?.long&&(Fe.timer=setTimeout(()=>{Fe&&Fe.dist<5&&(Fe.long=!0,e.long())},1950)),J("tip").hidden=!0}),an.addEventListener("pointermove",t=>{if(!Fe){let s=xl(t)?.userData,o=J("tip"),a=typeof s?.title=="function"?s.title():s?.title;if(o.hidden=!a,an.style.cursor=s?.dial?"ns-resize":s?"pointer":"grab",a){o.textContent=a;let l=an.getBoundingClientRect();o.style.left=ar(t.clientX-l.left+15,4,Math.max(6,l.width-o.offsetWidth-4))+"px",o.style.top=ar(t.clientY-l.top+15,0,l.height-44)+"px"}return}if(t.pointerId!==Fe.id)return;let{q:e}=Fe,i=t.clientX-Fe.x,r=t.clientY-Fe.y;if(Fe.dist=Math.max(Fe.dist,Math.hypot(t.clientX-Fe.start,t.clientY-Fe.last)),!(Fe.dist<5))if(e?.dial){let s=Math.trunc((Fe.y-t.clientY)/7);s&&(Fe.y-=7*s,bd(e.dial,s,t.shiftKey))}else if(e?.lead!=null){if(Fe.drag==null&&(ue!==e.lead&&na(e.lead,!0),Fe.drag=ue===e.lead),Fe.drag){let s=xl(t,!0),o=new xi(k0,-26),a=Id.ray.intersectPlane(o,Ae());a&&(Xn={i:e.lead,at:s?en(Jo[s.userData.pad].spot):a},qg(),ca())}}else au++,Fe.pan?Ll.add(Ae(-i,0,-r).multiplyScalar(la/an.clientHeight*.59).applyAxisAngle(k0,aa)):(aa-=i*.007,rs=ar(rs+r*.005,ci(1.5),ci(89.75))),Fe.x=t.clientX,Fe.y=t.clientY,ca()});let n=(t,e=!1)=>{if(!Fe||t.pointerId!==Fe.id)return;let i=Fe;if(Fe=null,clearTimeout(i.timer),Xn=null,!e&&i.dist<5&&!i.long&&t.button===0)wb(i.q);else if(i.drag){let r=!e&&xl(t,!0);r?op(i.q.lead,$s(r.userData.pad)):Ft()}};an.addEventListener("pointerup",t=>n(t)),an.addEventListener("pointercancel",t=>n(t,!0)),an.addEventListener("pointerleave",()=>J("tip").hidden=!0),an.addEventListener("wheel",t=>{t.preventDefault();let e=xl(t)?.userData;e?.dial&&!t.ctrlKey?bd(e.dial,t.deltaY>0?-1:1,t.shiftKey):Bd(t.deltaY>0?1.09:.917)},{passive:!1})}function Rb(){qM(),ZM(),JM(),jM(),Zn(to),Zn(eo),cb(),_b(),Cb(),zt="amp",an.addEventListener("webglcontextlost",n=>{n.preventDefault(),location.replace("ban.html?lab="+Tt+"&flat=1")})}var Ib=()=>matchMedia("(prefers-reduced-motion: reduce)").matches||new URLSearchParams(location.search).has("still"),Y=(n,t,e="",i="")=>'<button data-act="'+n+'" class="'+e+'" '+i+">"+t+"</button>",jo=(n,t,e=!1)=>'<option value="'+n+'"'+(e?" selected":"")+">"+wn(t)+"</option>",tr=(n,t)=>{let e=J(n);e._prev!==t&&(e.innerHTML=t,e._prev=t)},Kg=n=>String(Math.floor(n/60)).padStart(2,"0")+":"+String(n%60).padStart(2,"0");function gn(n,t,e=!1){let i=J("dialog"),r=i.open&&J("modalTitle").textContent===n?i.scrollTop:0,s=i.open&&document.activeElement?.dataset?.act;J("modalTitle").textContent!==n&&J("alertText")&&(J("alertText").hidden=!0),J("modalTitle").textContent=n,J("modalBody").innerHTML=t,i.classList.toggle("wide",e),i.open||i.showModal(),i.scrollTop=r,s&&i.querySelector('[data-act="'+s+'"]')?.focus({preventScroll:!0})}function ha(){J("alertText")&&(J("alertText").hidden=!0);let n=J("film");n&&n.pause(),J("dialog").close(),J("modalBody").replaceChildren()}function Zg(){J("exam").textContent=qe==="exam"?"D\u1EEBng \xB7 "+Kg(Qo):"Thi th\u1EED"}function Ft(){$d=[se&&Jh()===12,se&&Jh()===5,!1,!1],Zt=ip(),window.ready3&&(Tb(),Vi(),Ai())}function Pb(){let n=["all","kit","amp","vom"];D.ps&&n.push("supply"),D.circuit&&n.push("gen"),D.circuit&&!D.dcGen&&n.push("scope");let t=n.filter(e=>!flatMode||e!=="all").map(e=>Y("view-"+e,ru[e],zt===e?"chosen":"")).join("");tr("views",t)}function Vi(){if(Lt.some(Boolean)||(Br=!1),!window.ready3)return;let n=Vt(),t=qe==="exam",e=hr();Pb(),Zg();let i=da(Tt);J("labname").textContent="LAB 0"+Tt,tr("circuit",i.map(v=>jo(v.id,v.name+(Tt===1?" \xB7 T"+v.nt[0]+"\u2013T"+v.nt.at(-1):""),v===D)).join("")),tr("unit",D.units.map((v,m)=>jo(m,v.name,m===kn)).join("")),tr("step",rn().steps.map((v,m)=>jo(m,(Kn[Rl()+"-"+m]?"\u2713 ":"")+(m+1)+". "+v.name,m===Ze)).join(""));for(let v of["circuit","unit","step"])J(v).disabled=t;J("circuit").value=D.id,J("unit").value=kn,J("step").value=Ze,J("demobtn").textContent=e?"V\u1EC1 t\u1EF1 luy\u1EC7n":t?Js?"\u0110\xE3 g\u1EE3i \xFD":"G\u1EE3i \xFD":"Xem m\u1EABu",J("demobtn").classList.toggle("on",e||t&&Js),J("labelbtn").classList.toggle("on",Nr),J("sidebtn").classList.toggle("on",!J("workspace").classList.contains("hideGuide")),J("sidebtn").textContent=J("workspace").classList.contains("hideGuide")?"H\u01B0\u1EDBng d\u1EABn":"\u1EA8n h\u01B0\u1EDBng d\u1EABn",J("refbtn").textContent=[3,4].includes(Tt)&&window.withVideos?"\u1EA2nh v\xE0 video":"T\u01B0 li\u1EC7u",J("resetbtn").textContent=e?"D\u1EF1ng l\u1EA1i":"L\xE0m l\u1EA1i",J("unarm").hidden=ue<0,J("undobtn").disabled=!hi.length,J("liftbtn").hidden=!cr(),J("mode").textContent=(e?"XEM M\u1EAAU":t?ln?.ticket?"THI TH\u1EEC \xB7 TH\u0102M "+ln.ticket.code:"THI TH\u1EEC":"T\u1EF0 LUY\u1EC6N")+"   /   "+(Ze+1)+" tr\xEAn "+rn().steps.length+(flatMode?"   \xB7   2D":""),J("curName").textContent=n.name,J("progress").style.width=100*(e?Ze+1:Dl().length)/rn().steps.length+"%",J("objective").textContent=eu();let r=cp(),s=r.find(v=>!v.ok),o=!s,a=hp(),l=v=>v.act.startsWith("pair")?v.text.split(" \xB7 ")[0]+" \xB7 c\u1EAFm d\xE2y":v.act==="supplyMenu"?"Ch\u1ECDn ngu\u1ED3n":v.act==="jumpers"?"Ki\u1EC3m tra jumper":v.act==="meterMenu"?"Thi\u1EBFt l\u1EADp VOM":v.text;tr("check",r.map((v,m)=>'<button data-act="'+v.act+'" class="tick '+(v.ok?"good":v===s?"todo":"")+'"><b>'+(v.ok?"\u2713":m+1)+"</b><span>"+wn(wr()?v.text:l(v))+"</span><small>\u203A</small></button>").join(""));let c=[Wh(),o,qe,!!Kn[Wh()],a.map(v=>v[0]).join("-")].join("/");o?((c!==Gh||e)&&(J("answer").innerHTML=e?'<div class="call">'+a.map(([v,m,d])=>wn(v)+' <b class="mint">'+(Number.isFinite(d)?hn(d,5):d)+" "+m+"</b>").join("<br>")+'</div><div class="row" style="margin-top:9px">'+Y("nextLine","M\u1EABu ti\u1EBFp \u2192","primary")+Y("demo","T\u1EF1 luy\u1EC7n")+"</div>":'<form id="formRead"><div class="inlineForm">'+a.map(([v,m,d],T)=>"<label>"+wn(v)+(m?" \xB7 "+m:"")+'<input id="n'+T+'" inputmode="'+(n.ol?"text":"decimal")+'" autocomplete="off" placeholder="'+(n.ol?"OL":"\u2026")+'"></label>').join("")+'</div><div class="row"><button type="submit" class="primary">'+(t?ln?.ticket&&Ze<2?"Ghi v\xE0 ti\u1EBFp t\u1EE5c":"N\u1ED9p b\xE0i":Kn[Wh()]?"Ghi l\u1EA1i":"Ki\u1EC3m tra v\xE0 ghi")+"</button>"+(t?"":Y("read","\u0110\u1ECDc m\xE1y","",'type="button"'))+'</div><div id="feedback" class="warn" role="status"></div></form>'),J("feedback")&&(J("feedback").textContent=Ur)):J("answer").innerHTML='<div class="call">'+wn(wr()?s.detail:"Ho\xE0n th\xE0nh c\xE1c m\u1EE5c c\xF2n tr\u1ED1ng. N\xFAt G\u1EE3i \xFD s\u1EBD hi\u1EC7n chi ti\u1EBFt t\u1EEBng b\u01B0\u1EDBc.")+"</div>",J("writeNow").hidden=!o||e;let h=!J("workspace").classList.contains("hideGuide");o&&h&&c!==Gh&&requestAnimationFrame(()=>$g(!1)),Gh=c;let u=Ve()&&Zt.drv&&Zt.spec.notes?"<p>"+wn(Zt.spec.notes)+"</p>":"",f=wr()?'<details id="brief"><summary>V\xEC sao l\xE0m nh\u01B0 v\u1EADy?</summary><p>'+wn(rn().note)+"</p>"+u+"</details>":"",p=J("brief")?.open;tr("footGuide",f+'<div class="row">'+Y("learn","\xD4n nhanh")+(t?"":Y("prep","T\u1EF1 ki\u1EC3m tra"))+Y("compareKit","\u0110\u1ED1i chi\u1EBFu KIT")+(t?"":Y("sheet","B\u1EA3ng \u0111o \xB7 "+Dl().length))+"</div>"),p&&J("brief")&&(J("brief").open=!0);let g=ue>=0?Fr(ue)+" \u2192 "+(wr()&&Xh(ue)?Bi(Xh(ue))+" \xB7 "+pa(D,Xh(ue)):"ch\u1ECDn m\u1ED9t ch\xE2n tr\xEAn KIT")+".":e&&o?(Ve()?"B\u1EA5m Hi\u1EC7n s\xF3ng \u0111\u1EC3 \u0111\u1ECDc Pk-Pk.":"B\u1EA5m VOM \u0111\u1EC3 xem s\u1ED1 \u0111o.")+" M\u1EABu gi\u1EEF nguy\xEAn phi\u1EBFu t\u1EF1 luy\u1EC7n.":o?"\u0110\xE3 s\u1EB5n s\xE0ng. Nh\u1EADp s\u1ED1 theo \u0111\u01A1n v\u1ECB tr\xEAn phi\u1EBFu \u0111o.":wr()?s.detail:eu()+" \xB7 B\u1EA5m G\u1EE3i \xFD n\u1EBFu c\u1EA7n.";ue<0&&zt==="gen"&&le&&!Be&&(g="\u0110ang nh\u1EADp "+le+". Ch\u1ECDn ph\xEDm \u0111\u01A1n v\u1ECB tr\xEAn m\xE1y ph\xE1t \u0111\u1EC3 x\xE1c nh\u1EADn."),tr("next","<b>"+(ue>=0?"\u0110ANG C\u1EAEM":e?"M\u1EAAU":t?PM():o?"\u0110\u1EE6 B\u01AF\u1EDAC":"B\u01AF\u1EDAC "+(r.indexOf(s)+1))+"</b>"+wn(g)),Db(),Lb(),Nb()}function Db(){let n="";for(let i of[...D.circuit?D.dcGen?[0]:[0,2,4]:[],6]){let r=i===6?"VOM \xB7 "+Nl():i===0?"M\xE1y ph\xE1t \xB7 "+(we()?"ON":"OFF"):"CH"+i/2+" \xB7 "+(Ce||!it.on[i/2-1]?"OFF":Zt.drv?li(i/2-1,4):"Hi\u1EC7n s\xF3ng"),s=i===6?"meterMenu":i===0?"genMenu":"scopeMenu",o=[i,i+1].map(a=>Y("lead"+a,Fr(a).split(" \xB7 ")[1]+" "+(Lt[a]||"\u2013"),ue===a?"held":Lt[a]?"wired":"",'aria-label="'+Fr(a)+" "+(Lt[a]||"ch\u01B0a n\u1ED1i")+'"')).join("");n+='<div class="cluster" style="--tone:'+ag[i]+'">'+Y(s,"<span>"+r+"</span>"+(i===2||i===4?"<i>\xD7"+nn[i/2-1]+"</i>":"<small>Ch\u1EC9nh \u203A</small>"),"dtitle")+o+"</div>"}let t=D.ps?'<div class="cluster tools">'+Y("plug",Se?"J"+Se+" \u0111\xE3 n\u1ED1i":wr()?"N\u1ED1i J"+ta(D.j5?_n:D.ps):"Gi\u1EAFc",Se?"power":"")+Y("power",se?"\u25CF "+Zt.v+" V":"\u25CB Ngu\u1ED3n",se?"power":"")+(D.hd.length?Y("jumpers","Jumper"+(un.size?" \xB7 "+un.size:"")):Y("supplyMenu","Ngu\u1ED3n"))+(D.vH?Y("voltage","H"+D.vH+" \xB7 "+_n+" V"):Y("view-supply","Bo ngu\u1ED3n"))+"</div>":"",e=Y("pins","Ch\u1ECDn ch\xE2n")+(D.circuit?Y("output","Output "+(we()?"ON":"OFF"),we()?"power":""):Y("meterMenu","\u0110\u1ED5i thang"));tr("dock",n+t+'<div class="cluster tools sm">'+e+"</div>")}function Nl(){let[n,t]=Ye||sp();return xe?n+" "+t:"OFF"}function Lb(){let n="";zt==="gen"?(n=Y("genMenu","C\xE0i m\xE1y ph\xE1t")+Y("signalScreen","\u0110\u1ECDc m\xE0n h\xECnh")+Y("output",we()?"T\u1EAFt Output":"B\u1EADt Output",we()?"on":"")+Y("load",ae().hi?"HiZ":"50 \u03A9")+Y("sine","Sine"),D.dcGen&&(n+=Y("square","Square 99,09%"))):zt==="scope"?n=Y("scopeMenu","C\xE0i CH1 / CH2")+Y("auto","Auto Set")+Y("measure","Measure")+Y("signalScreen","\u0110\u1ECDc m\xE0n h\xECnh")+Y("save","L\u01B0u s\xF3ng")+Y("math","Math \u2212",it.math?"on":""):zt==="vom"?n=Y("meterMenu","D\xE2y v\xE0 thang")+Y("meter0","ZOYI",Le?"":"on",'id="blueV"')+Y("meter1","Keysight",Le?"on":"",'id="orangeV"')+Y("lift","Nh\u1EA5c que")+Y("view-amp","V\u1EC1 KIT"):zt==="supply"?n=Y("supplyMenu","Ch\u1ECDn ngu\u1ED3n")+Y("plug",Se?"R\xFAt J"+Se:"N\u1ED1i gi\u1EAFc")+Y("power",se?"T\u1EAFt ngu\u1ED3n":"B\u1EADt ngu\u1ED3n")+Y("view-amp","V\u1EC1 KIT"):(D.pot&&(n='<div class="potAdjust"><label for="potRange">POT'+D.pot+"</label>"+Y("potMinus","\u2212")+'<input type="range" min="0" max="'+D.limit+'" step="1" id="potRange">'+Y("potPlus","+")+'<input aria-label="\u0110i\u1EC7n tr\u1EDF POT, \u0111\u01A1n v\u1ECB ohm" inputmode="decimal" id="potNumber"><span>\u03A9</span>'+Y("potApply","\u0110\u1EB7t")+"</div>"),Tt===1&&Vt().type==="dio"&&!hr()&&(n+=Y("reverse","\u0110\u1EA3o que","",Lt[6]&&Lt[7]&&Lt[6]!==Lt[7]?"":"disabled")),D.full&&(n+=Y("diffMenu",pi?"CH2 vi sai \u1EA3o":"\u0110\u1EA7u d\xF2 th\u01B0\u1EDDng",pi?"on":"")),D.circuit&&!D.dcGen&&(n+=Y("scopeMenu","Hi\u1EC7n s\xF3ng")+Y("auto","Auto Set")),(!D.circuit||!Ve())&&(n+=Y("meterMenu","Thang VOM")),n+=Y("pins","S\u01A1 \u0111\u1ED3 ch\xE2n")+Y("compareKit","\u1EA2nh th\u1EADt","",'title="\u0110\u1EB7t \u1EA3nh KIT th\u1EADt c\u1EA1nh m\xF4 ph\u1ECFng c\u1EE7a v\xF9ng \u0111ang luy\u1EC7n"'),(zt==="amp"||zt==="kit")&&Lt.some(Boolean)&&(n+=Y("wireView",Br?"Hi\u1EC7n d\xE2y \u0111o":"\u1EA8n d\xE2y \u0111o",Br?"on":"",'title="Ch\u1EC9 thay \u0111\u1ED5i h\xECnh \u1EA3nh. Gi\u1EEF nguy\xEAn c\xE1c \u0111i\u1EC3m n\u1ED1i v\xE0 s\u1ED1 \u0111o."'))),tr("controls",n),J("potRange")&&(J("potRange").value=zn,document.activeElement!==J("potNumber")&&(J("potNumber").value=zn))}function Nb(){let n="";if(zt==="vom"||zt==="supply"||zt==="scope"||zt==="gen"){let t=zt==="vom"?"VOM \xB7 "+Td():zt==="supply"?"Ngu\u1ED3n KIT":zt==="scope"?"TDS 2014C":"SDG6022X \xB7 CH"+(De+1),e=zt==="vom"?Nl():zt==="supply"?se?Zt.v+" V":"OFF":zt==="scope"?"CH1 "+li(0,4):ae().w==="DC"?ae().o+" Vdc":hs(ae().f),i=zt==="vom"?Ye?"HOLD":Rn.every(Boolean)?In!==ma()?"Ki\u1EC3m tra c\u1ED5ng \u0111\u1ECF":Le?"Keysight U1233A":"ZOYI VC17B+":"Thi\u1EBFu ph\xEDch":zt==="supply"?Se?"J"+Se+" \u0111\xE3 n\u1ED1i":"Ch\u01B0a n\u1ED1i gi\u1EAFc":zt==="scope"?"CH2 "+li(1,4)+" \xB7 Pk-Pk":ae().w+" \xB7 "+ls(ae().v,"Vpp");n='<span class="mint">'+t+'</span><span class="value">'+e+"</span>"+i,zt==="scope"&&Vt().math&&it.math&&it.op===0&&!Ce&&(n+='<p class="gold">Math '+t1()+"</p>"),zt==="gen"&&(n+="<div>Offset "+ls(ae().o)+"</div>"),(zt==="gen"&&Be||zt==="scope"&&Ce)&&(n='<span class="mint">'+t+'</span><span class="value">OFF</span>'),zt==="vom"&&(n+='<div class="row">'+Y("meterMenu","Ch\u1ECDn thang")+Y("lift","Nh\u1EA5c que")+"</div>")}else!Ve()||cr()?n='<span class="mint">VOM \xB7 '+Td()+'</span><span class="value">'+Nl()+"</span>"+(cr()?"<div>"+Lt.slice(6).map(t=>t||"\u2013").join(" / ")+"</div>":"")+'<div class="row">'+Y("meterMenu","C\xE0i VOM")+"</div>":n='<span class="mint">'+(Vt().math?"\u0110i\u1EC7n \xE1p so v\u1EDBi T16":"CH1 \u2192 CH2")+'</span><div style="color:var(--gold)">'+(Vt().math?"T18 ":"Vin ")+li(0,4)+'</div><div style="color:var(--sky)">'+(Vt().math?"T17 ":"Vout ")+li(1,4)+'</div><div class="row">'+Y("view-scope","Xem s\xF3ng")+"</div>";Vt().point&&Zt.powered&&wr()&&(n+="<div>"+Vt().axis+" "+hn(Zt.b.row[Vt().axis+" (V)"],3)+" V</div>"),tr("instrument",n),J("instrument").classList.toggle("hide",flatMode&&["scope","gen","vom","supply"].includes(zt)||an.clientWidth<820&&["scope","gen","vom","supply"].includes(zt)||an.clientWidth<510&&["kit","amp"].includes(zt))}function Jg(){["amp","kit"].includes(zt)||mn("amp"),J("potNumber")&&(J("potNumber").focus(),J("potNumber").select())}function jg(){let n=ap(J("potNumber").value);if(!Number.isFinite(n)||n<0||n>D.limit)return ft("Nh\u1EADp t\u1EEB 0 \u0111\u1EBFn "+D.limit+" \u03A9.");J("potNumber").blur(),Pl(n)}function Ub(n){let t=sr(n)&&!sr(n+1)?n+1:n;ue===t&&(ue=-1),na(t)}function $g(n=!0){n&&J("workspace").classList.contains("hideGuide")&&lu(!1);let t=J("answer"),e=J("guide"),i=t.getBoundingClientRect(),r=e.getBoundingClientRect();i.bottom>r.bottom-10&&(e.scrollTop+=i.bottom-r.bottom+18),i.top<r.top&&(e.scrollTop+=i.top-r.top-18),n&&J("n0")?.focus({preventScroll:!0})}function lu(n){J("workspace").classList.toggle("hideGuide",n??!J("workspace").classList.contains("hideGuide")),Vi()}function Ep(){return matchMedia("(max-width:850px)").matches}var Qg={1:[["\u0110i\u1EC7n tr\u1EDF","Theo b\u1ED9 m\xE0u n\xE2u, \u0111en, v\xE0ng tr\xEAn \u1EA3nh, \u0111i\u1EC7n tr\u1EDF danh \u0111\u1ECBnh b\u1EB1ng bao nhi\xEAu k\u03A9?",100,"k\u03A9","N\xE2u 1, \u0111en 0, v\xE0ng nh\xE2n 10\u2074. R = 10 \xD7 10\u2074 \u03A9 = 100 k\u03A9. V\xF2ng cu\u1ED1i ch\u1EC9 dung sai.","l1-r.png"],["\u0110\u1ECDc t\u1EE5 h\xF3a","Tr\xEAn t\u1EE5 ngo\xE0i c\xF9ng b\xEAn ph\u1EA3i c\xF3 ghi 4700 \xB5F v\xE0 63 V. \u0110i\u1EC7n dung b\u1EB1ng bao nhi\xEAu mF?",4.7,"mF","1 mF = 1000 \xB5F. Con s\u1ED1 63 V l\xE0 \u0111i\u1EC7n \xE1p \u0111\u1ECBnh m\u1EE9c.","l1-c.jpg"],["Ba ch\xE2n POT","T13\u2013T15 \u0111o \u0111\u01B0\u1EE3c 10 k\u03A9. T13\u2013T14 l\xE0 3,2 k\u03A9. T14\u2013T15 ph\u1EA3i b\u1EB1ng bao nhi\xEAu k\u03A9?",6.8,"k\u03A9","T14 l\xE0 con ch\u1EA1y. Hai ph\u1EA7n c\u1ED9ng l\u1EA1i b\u1EB1ng t\u1ED5ng tr\u1EDF gi\u1EEFa hai \u0111\u1EA7u ngo\xE0i, n\xEAn ph\u1EA7n c\xF2n l\u1EA1i l\xE0 10 \u2212 3,2."],["Hai ti\u1EBFp gi\xE1p BJT","Mu\u1ED1n th\u1EED c\u1EA3 hai ti\u1EBFp gi\xE1p thu\u1EADn c\u1EE7a NPN b\u1EB1ng VOM s\u1ED1, gi\u1EEF que n\xE0o t\u1EA1i B?",0,["\u0110\u1ECF \u1EDF B","\u0110en \u1EDF B","Kh\xF4ng d\xF9ng B"],"NPN t\u01B0\u01A1ng \u0111\u01B0\u01A1ng hai ti\u1EBFp gi\xE1p c\xF3 anode chung t\u1EA1i B trong ph\xE9p th\u1EED diode. V\u1EDBi PNP, \u0111\u1ED5i chi\u1EC1u hai que.","l1-bjt.png"],["Sai s\u1ED1","M\u1ED9t \u0111i\u1EC7n tr\u1EDF c\xF3 gi\xE1 tr\u1ECB danh \u0111\u1ECBnh 220 \u03A9, s\u1ED1 \u0111o \u1EA3o l\xE0 219,4 \u03A9. Sai s\u1ED1 t\u01B0\u01A1ng \u0111\u1ED1i tuy\u1EC7t \u0111\u1ED1i b\u1EB1ng bao nhi\xEAu ph\u1EA7n tr\u0103m?",.272727,"%","L\u1EA5y |219,4 \u2212 220| / 220 \xD7 100 \u2248 0,273%. So s\xE1nh v\u1EDBi dung sai r\u1ED3i m\u1EDBi k\u1EBFt lu\u1EADn."],["\u0110\u1ECDc \u0111i\u1EC7n \xE1p AC","VOM \u1EA3o ch\u1EC9 12 V AC tr\xEAn m\u1ED9t ngu\u1ED3n sin c\xE1ch ly kh\xF4ng c\xF3 th\xE0nh ph\u1EA7n DC. \u0110i\u1EC7n \xE1p \u0111\u1EC9nh\u2013\u0111\u1EC9nh x\u1EA5p x\u1EC9 bao nhi\xEAu?",33.9411,"Vpp","V\u1EDBi s\xF3ng sin, Vpp = 2\u221A2 \xD7 Vrms. \u0110\xE2y l\xE0 b\xE0i \u0111\u1ECDc s\u1ED1 tr\xEAn ngu\u1ED3n \u1EA3o. Kh\xF4ng thao t\xE1c v\u1EDBi \u1ED5 \u0111i\u1EC7n l\u01B0\u1EDBi."]],2:[["Zener \xB7 D1","Ngu\u1ED3n 12 V, VD = 5,1 V, R t\u1ED5ng = 2,1 k\u03A9. T\xEDnh d\xF2ng qua diode.",3.2857,"mA","ID = (12 \u2212 5,1) / 2,1 \u2248 3,286 mA. Chia V cho k\u03A9 s\u1EBD ra mA."],["C\xE0i m\xE1y ph\xE1t","\u0110\u1EC1 ghi s\xF3ng sin 6 V \u0111\u1EC9nh, offset 0. C\xE0i bao nhi\xEAu Vpp?",12,"Vpp","\u0110\u1EC9nh d\u01B0\u01A1ng 6 V, \u0111\xE1y \u22126 V. Bi\xEAn \u0111\u1ED9 \u0111\u1EC9nh\u2013\u0111\u1EC9nh b\u1EB1ng 12 V."],["B\xE1n k\u1EF3","V\u1EDBi \u0111i\u1EC7n \xE1p v\xE0o 6 V \u0111\u1EC9nh v\xE0 s\u1EE5t \xE1p diode 0,7 V, \u0111\u1EC9nh \u0111i\u1EC7n \xE1p tr\xEAn t\u1EA3i l\xE0 bao nhi\xEAu?",5.3,"V","N\u1EEDa chu k\u1EF3 d\u01B0\u01A1ng \u0111i qua m\u1ED9t diode. V\u0111\u1EC9nh ra \u2248 6 \u2212 0,7. M\xF4 h\xECnh tr\xEAn b\xE0n cho ph\xE9p s\u1EE5t \xE1p thay \u0111\u1ED5i theo d\xF2ng."],["C\u1EA7u to\xE0n k\u1EF3","V\u1EDBi \u0111i\u1EC7n \xE1p v\xE0o 6 V \u0111\u1EC9nh v\xE0 s\u1EE5t \xE1p m\u1ED7i diode 0,7 V, \u0111\u1EC9nh \u0111i\u1EC7n \xE1p tr\xEAn t\u1EA3i l\xE0 bao nhi\xEAu?",4.6,"V","M\u1ED7i n\u1EEDa chu k\u1EF3 c\xF3 hai diode d\u1EABn. V\u0111\u1EC9nh ra \u2248 6 \u2212 2 \xD7 0,7."],["\u0110\u1EBFm chu k\u1EF3","C\u1EA7u ch\u1EC9nh l\u01B0u to\xE0n k\u1EF3 nh\u1EADn sin 50 Hz, offset 0. T\u1EA7n s\u1ED1 tr\xEAn t\u1EA3i l\xE0 bao nhi\xEAu?",100,"Hz","Hai n\u1EEDa chu k\u1EF3 \u0111\u1EC1u t\u1EA1o xung c\xF9ng chi\u1EC1u n\xEAn t\u1EA7n s\u1ED1 ra b\u1EB1ng 2f."],["\u0110\u1EA7u ra n\u1ED5i","Trong b\xE0i Math, hai k\u1EB9p mass th\u01B0\u1EDDng n\u1ED1i c\xF9ng T16. CH1 \u0111o T18 v\xE0 CH2 \u0111o T17. Ch\u1ECDn ph\xE9p to\xE1n cho \u0111i\u1EC7n \xE1p t\u1EA3i theo chi\u1EC1u DC+ t\u1EDBi DC\u2212.",1,["CH1 + CH2","CH1 \u2212 CH2","CH2 \u2212 CH1"],"Hai k\xEAnh c\xF9ng m\u1ED1c T16. L\u1EA5y hi\u1EC7u \u0111\u1EC3 \u0111\u01B0\u1EE3c V(T18) \u2212 V(T17)."]],3:[["\u0110\u1ECDc th\u0103m","T\xEDn hi\u1EC7u sin 0,01 V \u0111\u1EC9nh c\xF3 bi\xEAn \u0111\u1ED9 \u0111\u1EC9nh\u2013\u0111\u1EC9nh bao nhi\xEAu mVpp?",20,"mVpp","0,01 V \u0111\u1EC9nh l\xE0 10 mV \u0111\u1EC9nh, t\u01B0\u01A1ng \u1EE9ng 20 mVpp."],["C\u1EF1c B v\xE0 E","\u0110o \u0111\u01B0\u1EE3c VB = 2,33 V v\xE0 VE = 1,65 V so v\u1EDBi mass. T\xEDnh VBE.",.68,"V","VBE = VB \u2212 VE. \u0110o tr\u1EF1c ti\u1EBFp b\u1EB1ng VOM DC, \u0111\u1ECF \u1EDF B v\xE0 \u0111en \u1EDF E."],["D\xF2ng ph\xE2n c\u1EF1c","IB = 10 \xB5A, IC = 1,5 mA. T\xEDnh IE theo mA.",1.51,"mA","IB = 0,010 mA. IE = IB + IC = 1,510 mA."],["L\u1EAFp ampe k\u1EBF","\u0110\xE3 ng\u1EAFt ngu\u1ED3n v\xE0 Output. \u0110\u1EC3 \u0111o IC qua Q2 c\u1EE7a CE2, c\u1EA7n th\xE1o jumper n\xE0o?",1,["HD4","HD5","HD6"],"M\u1EA1ch CE2 c\xF3 HD4 \u1EDF B, HD5 \u1EDF C v\xE0 HD6 \u1EDF E. \u0110o IC qua T15 v\xE0 T16 khi HD5 \u0111\u01B0\u1EE3c th\xE1o."],["D\u1EA5u c\u1EE7a Av","CH1 \u0111o 20 mVpp. CH2 \u0111o 0,6 Vpp v\xE0 hai s\xF3ng ng\u01B0\u1EE3c pha. T\xEDnh Av c\xF3 d\u1EA5u.",-30,"V/V","C\xF9ng \u0111\u01A1n v\u1ECB Vpp, |Av| = 0,6 / 0,02 = 30. CE \u0111\u1EA3o pha n\xEAn Av = \u221230."],["M\u1EA1ch CC","Khi t\u1EA7ng c\u1EF1c C chung l\xE0m vi\u1EC7c tuy\u1EBFn t\xEDnh, t\xEDn hi\u1EC7u ra tr\xEAn E c\xF3 \u0111\u1EB7c \u0111i\u1EC3m n\xE0o?",2,["\u0110\u1EA3o pha, l\u1EDBn h\u01A1n Vin","\u0110\u1EA3o pha, nh\u1ECF h\u01A1n Vin","C\xF9ng pha, \u0111\u1ED9 l\u1EE3i g\u1EA7n 1"],"T\u1EA7ng CC l\xE0 m\u1EA1ch theo \u0111i\u1EC7n \xE1p. Bi\xEAn \u0111\u1ED9 ra th\u01B0\u1EDDng nh\u1ECF h\u01A1n bi\xEAn \u0111\u1ED9 v\xE0o m\u1ED9t ch\xFAt."]],4:[["\u0110i\u1EC7n \xE1p D\u2013S","VD = 6,1 V v\xE0 VS = 0,4 V. T\xEDnh VDS.",5.7,"V","VDS = VD \u2212 VS. M\u1ED1c S c\xF3 th\u1EC3 kh\xE1c mass, \u0111\u1EB7c bi\u1EC7t \u1EDF JFET."],["D\xF2ng qua RD","JFET c\xF3 RD = 10 k\u03A9 v\xE0 VRD = 8,6 V. T\xEDnh ID.",.86,"mA","ID = VRD/RD = 8,6 / 10 = 0,86 mA."],["Ch\u1ECDn \u0111i\u1EC3m C","Theo c\xF4ng th\u1EE9c trong phi\u1EBFu JFET, VDSmax = 7,7 V v\xE0 VDSmin = 0,03 V. T\xEDnh VDS t\u1EA1i C.",3.835,"V","C = (VDSmax \u2212 VDSmin)/2 = 3,835 V theo quy \u01B0\u1EDBc c\u1EE7a phi\u1EBFu."],["Kh\u1EA3o s\xE1t Q2","M\u1EA1ch c\xF3 VDD = 12 V, RD = 1 k\u03A9 v\xE0 S n\u1ED1i mass. \u0110o \u0111\u01B0\u1EE3c VDS = 8,2 V. T\xEDnh ID.",3.8,"mA","VRD = 12 \u2212 8,2 = 3,8 V. ID = VRD / 1 k\u03A9."],["\u0110i\u1EC3m t\u0129nh Q3","VGS \u1EDF ng\u01B0\u1EE1ng l\xE0 2,75 V, b\xECnh nguy\xEAn b\u1EAFt \u0111\u1EA7u \u1EDF 3,10 V. M\u1ED1c C n\u1EB1m gi\u1EEFa hai gi\xE1 tr\u1ECB n\xE0y. T\xEDnh VGS t\u1EA1i C.",2.925,"V","L\u1EA5y trung b\xECnh hai \u0111i\u1EC7n \xE1p. C\xE1c gi\xE1 tr\u1ECB tr\xEAn thu\u1ED9c m\xF4 h\xECnh t\u1EADp, KIT th\u1EADt c\xF3 th\u1EC3 kh\xE1c."],["Kh\u1EA3o s\xE1t d\u1EA1ng s\xF3ng","\u0110\xE3 th\u1EA5y \u0111\u1EE7 khung s\xF3ng nh\u01B0ng \u0111\u1EC9nh t\xEDn hi\u1EC7u ra b\u1ECB b\u1EB9t. Thao t\xE1c n\xE0o l\xE0m thay \u0111\u1ED5i \u0111i\u1EC3m t\u0129nh c\u1EE7a m\u1EA1ch?",2,["Xoay Position","\u0110\u1ED5i V/div","Ch\u1EC9nh bi\u1EBFn tr\u1EDF ph\xE2n c\u1EF1c"],"Position v\xE0 V/div ch\u1EC9 \u0111\u1ED5i c\xE1ch hi\u1EC3n th\u1ECB. Tr\xEAn b\xE0n t\u1EADp, t\u1EAFt Output v\xE0 d\xF9ng VOM ki\u1EC3m tra \u0111i\u1EC3m t\u0129nh khi ch\u1EC9nh POT."]]},Ap=0,Vd=!1,kd=0,zd=!1;function G0(n=0){Ap=n,Vd=!1,zd=!1,n===0&&(kd=0);let t=Qg[Tt];if(n===t.length){gn("\u0110\xE3 \xF4n xong \xB7 Lab 0"+Tt,'<h2 class="mint">\u0110\xFAng ngay l\u1EA7n \u0111\u1EA7u '+kd+"/"+t.length+'</h2><p>Quay l\u1EA1i b\xE0n \u0111o \u0111\u1EC3 th\u1EED c\xE1c thao t\xE1c v\u1EEBa \xF4n. C\xE1c c\xE2u h\u1ECFi do b\u1EA3n t\u1EADp bi\xEAn so\u1EA1n.</p><div class="row">'+Y("prep","\xD4n l\u1EA1i")+Y("close","V\u1EC1 b\xE0n \u0111o","primary")+"</div>");return}let[e,i,r,s,o,a]=t[n],l=Array.isArray(s)?'<div class="answers">'+s.map((h,u)=>Y("pick-"+u,h)).join("")+"</div>":'<form id="prepForm" class="row"><input required type="text" inputmode="decimal" id="trialValue" placeholder="Nh\u1EADp k\u1EBFt qu\u1EA3" aria-label="K\u1EBFt qu\u1EA3"><b>'+s+"</b>"+Y("verifyPrep","Ki\u1EC3m tra","primary",'type="submit"')+"</form>",c=a?'<img class="sample" src="assets/'+a+'" alt="\u1EA2nh b\xE0i t\u1EADp nh\u1EADn bi\u1EBFt linh ki\u1EC7n">':"";gn("T\u1EF1 ki\u1EC3m tra \xB7 Lab 0"+Tt,'<div class="row"><b class="eyebrow">C\xE2u '+(n+1)+" / "+t.length+"</b><strong>"+e+"</strong></div>"+c+'<p class="exercise">'+i+"</p>"+l+'<section id="reason" aria-live="polite"></section><div class="row">'+Y("revealPrep","Xem l\u1EDDi gi\u1EA3i")+'<span class="grow"></span>'+Y("advancePrep",n===t.length-1?"Xem k\u1EBFt qu\u1EA3":"C\xE2u ti\u1EBFp \u2192","primary",'disabled id="morePrep"')+"</div>"),J("trialValue")&&!Ep()&&J("trialValue").focus()}function Kh(n,t=!1){if(Vd)return;let[,,e,i,r]=Qg[Tt][Ap],s=Array.isArray(i),o=!t&&(s?e===n:zs(ap(J("trialValue").value),e,.004,.003));if(!o&&!t){zd=!0,J("reason").innerHTML='<span class="warn">Ch\u01B0a \u0111\xFAng. Ki\u1EC3m tra l\u1EA1i d\u1EA5u v\xE0 \u0111\u01A1n v\u1ECB ho\u1EB7c xem l\u1EDDi gi\u1EA3i.</span>';return}o&&!zd&&kd++,J("reason").innerHTML='<div class="callout"><b class="mint">'+(o?"\u0110\xFAng \xB7 ":"L\u1EDDi gi\u1EA3i \xB7 ")+(s?i[e]:hn(e,4)+" "+i)+"</b><p>"+r+"</p></div>",Vd=!0;for(let a of document.querySelectorAll('.answers button,#prepForm button,#trialValue,[data-act="revealPrep"]'))a.disabled=!0;J("morePrep").disabled=!1,J("morePrep").focus()}var Ob={3:[["lab3-1",0,"B\u1ED1 tr\xED b\xE0n \u0111o","Nh\u1EADn di\u1EC7n KIT, ngu\u1ED3n v\xE0 \u0111\u1ED3ng h\u1ED3 tr\xEAn b\xE0n."],["lab3-1",64,"Ph\xE2n c\u1EF1c 12 V","Quan s\xE1t ch\u1ED7 n\u1ED1i ngu\u1ED3n, v\u1ECB tr\xED \u0111\u1EB7t que v\xE0 c\xE1c l\u1ED7 c\u1EAFm tr\xEAn VOM."],["lab3-1",112,"Chuy\u1EC3n thang \u0111o d\xF2ng","\u0110\u1ED1i chi\u1EBFu c\u1ED5ng \u0111o d\xF2ng v\u1EDBi thang tr\xEAn \u0111\u1ED3ng h\u1ED3 \u0111ang s\u1EED d\u1EE5ng."],["lab3-1",184,"\u0110o t\u1EEBng nh\xE1nh","Quan s\xE1t c\u1EB7p pad v\xE0 c\xE1ch \u0111\u1ED5i v\u1ECB tr\xED \u0111o qua c\xE1c nh\xE1nh."],["lab3-1",310,"\u0110\u1EA7u d\xF2 hi\u1EC7n s\xF3ng","Xem thao t\xE1c \u1EDF c\xE1c \u0111\u1EA7u BNC v\xE0 m\xE0n h\xECnh hi\u1EC7n s\xF3ng."],["lab3-1",386,"C\xE0i t\xEDn hi\u1EC7u nh\u1ECF","Ph\xE2n bi\u1EC7t bi\xEAn \u0111\u1ED9 \u0111\u1EC9nh v\u1EDBi Vpp khi \u0111\u1EB7t 10 kHz."],["lab3-2",0,"\u0110\u1ECDc d\u1EA1ng s\xF3ng","Quan s\xE1t s\u1ED1 \xF4 d\u1ECDc v\xE0 thang V/div khi thay \u0111\u1ED5i c\xE1ch hi\u1EC3n th\u1ECB."],["lab3-2",135,"Ki\u1EC3m tra l\u1EA1i m\u1EA1ch","\u0110\u1ED1i chi\u1EBFu thao t\xE1c gi\u1EEFa b\xE0n KIT, d\xE2y \u0111o v\xE0 m\xE0n h\xECnh."],["lab3-2",253,"\u0110\u1ED9 l\u1EE3i v\xE0 d\u1EA1ng s\xF3ng","Theo d\xF5i \u0111\u1EC9nh v\xE0 \u0111\xE1y khi d\u1EA1ng s\xF3ng ra thay \u0111\u1ED5i."],["lab3-2",382,"Ch\u1EC9nh tr\xEAn KIT","Xem v\u1ECB tr\xED \u0111i\u1EC1u ch\u1EC9nh v\xE0 k\u1EBFt qu\u1EA3 tr\xEAn hi\u1EC7n s\xF3ng."]],4:[["lab4-1",0,"B\u1ED1 tr\xED KIT Lab 4","X\xE1c \u0111\u1ECBnh ba khu v\u1EF1c tr\xEAn board v\xE0 v\u1ECB tr\xED gi\u1EAFc ngu\u1ED3n."],["lab4-1",73,"Q2 \xB7 \u0110o VDS","Xem c\xE1ch \u0111\u1EB7t que t\u1EA1i m\u1EA1ch kh\u1EA3o s\xE1t MOSFET."],["lab4-1",164,"\u0110\u1ED3ng h\u1ED3 v\xE0 m\u1EE9c DC","\u0110\u1ED1i chi\u1EBFu v\u1ECB tr\xED c\u1ED5ng \u0111o v\xE0 gi\xE1 tr\u1ECB hi\u1EC3n th\u1ECB tr\xEAn VOM."],["lab4-1",221,"Thay \u0111\u1ED5i VGS","Ch\xFA \xFD v\xF9ng VDS thay \u0111\u1ED5i nhanh khi qu\xE9t \u0111i\u1EC7n \xE1p c\u1ED5ng."],["lab4-1",296,"\u0110\u1ED1i chi\u1EBFu s\u01A1 \u0111\u1ED3 v\xE0 KIT","Theo d\xF5i v\u1ECB tr\xED ngu\u1ED3n v\xE0 bi\u1EBFn tr\u1EDF tr\xEAn m\u1EA1ch khu\u1EBFch \u0111\u1EA1i."],["lab4-1",371,"Quan s\xE1t s\xF3ng","Theo d\xF5i c\xE1c n\xFAm tr\xEAn hi\u1EC7n s\xF3ng v\xE0 d\u1EA1ng t\xEDn hi\u1EC7u thu \u0111\u01B0\u1EE3c."],["lab4-1",434,"D\u1ECBch \u0111i\u1EC3m l\xE0m vi\u1EC7c","So s\xE1nh bi\u1EBFn \u0111\u1ED5i c\u1EE7a d\u1EA1ng s\xF3ng v\xE0 bi\xEAn \u0111\u1ED9 khi \u0111i\u1EC1u ch\u1EC9nh."],["lab4-1",533,"\u0110o l\u1EA1i \u0111i\u1EC3m t\u0129nh","Quan s\xE1t VOM v\xE0 d\u1EA1ng s\xF3ng trong c\xF9ng b\u1ED1 tr\xED th\xED nghi\u1EC7m."]]};function Fb(){let n=[["kit"+Tt+".jpg","\u1EA2nh KIT 0019","\u1EA2nh KIT \u0111\xE3 c\u0103n ph\u1ED1i c\u1EA3nh. D\xF9ng ch\u1EEF in tr\xEAn board \u0111\u1EC3 nh\u1EADn bi\u1EBFt pad T, jumper HD v\xE0 gi\u1EAFc J."],["schema"+Tt+".png","S\u01A1 \u0111\u1ED3 nguy\xEAn l\xFD","Schematic CE124 Rev 1.1 \xB7 UIT. B\u1EA5m v\xE0o \u1EA3nh \u0111\u1EC3 ph\xF3ng to."+(Tt===2?" Ri\xEAng c\u1EA7u ch\u1EC9nh l\u01B0u, s\u1ED1 T trong s\u01A1 \u0111\u1ED3 kh\xE1c \u1EA3nh KIT. B\xE0n n\xE0y d\xF9ng T18 l\xE0 DC+ v\xE0 T17 l\xE0 DC\u2212 theo \u1EA3nh.":"")]];if(Tt===1&&n.push(["l1-r.png","M\xE3 m\xE0u \u0111i\u1EC7n tr\u1EDF","V\xED d\u1EE5 b\u1ED1n v\xF2ng m\xE0u trong ph\u1EA7n chu\u1EA9n b\u1ECB Lab 1. Th\u1EED \u0111\u1ECDc c\xE1c ch\u1EEF s\u1ED1 v\xE0 h\u1EC7 s\u1ED1 nh\xE2n tr\u01B0\u1EDBc khi l\xE0m c\xE2u t\u1EF1 ki\u1EC3m tra."],["l1-c.jpg","\u0110i\u1EC7n dung v\xE0 \u0111i\u1EC7n \xE1p","\u0110i\u1EC7n dung ghi b\u1EB1ng \xB5F. Con s\u1ED1 \u0111i k\xE8m V l\xE0 \u0111i\u1EC7n \xE1p \u0111\u1ECBnh m\u1EE9c c\u1EE7a t\u1EE5 h\xF3a."],["l1-bjt.png","Ti\u1EBFp gi\xE1p BJT","\u0110\u1ED1i chi\u1EBFu NPN v\xE0 PNP trong h\u01B0\u1EDBng d\u1EABn Lab 1. S\u01A1 \u0111\u1ED3 hai diode d\xF9ng cho ph\xE9p th\u1EED ti\u1EBFp gi\xE1p."]),Tt>=3&&n.push(["gen"+Tt+".jpg","M\xE1y ph\xE1t trong bu\u1ED5i lab","\u1EA2nh m\xE1y ph\xE1t t\u1EEB t\xE0i li\u1EC7u th\u1EF1c h\xE0nh. M\u1EB7t m\xE1y v\xE0 \u0111\u01A1n v\u1ECB hi\u1EC3n th\u1ECB c\xF3 th\u1EC3 kh\xE1c b\u1EA3n 3D."]),Tt===2)for(let t of[16,17,18,19,21,23,31,33,35,37])n.push(["s2-"+t+".jpg",t%2===0?"C\xE0i m\xE1y ph\xE1t \xB7 "+(t/2-7):(t<30?"B\xE1n k\u1EF3 \xB7 \u1EA3nh ":"To\xE0n k\u1EF3 \xB7 \u1EA3nh ")+(t<30?(t-15)/2:(t-29)/2),"\u1EA2nh minh h\u1ECDa t\u1EEB b\xE1o c\xE1o m\u1EABu Lab 2. Bi\xEAn \u0111\u1ED9 v\xE0 c\xE0i \u0111\u1EB7t trong \u1EA3nh c\xF3 th\u1EC3 kh\xE1c \u0111\u1EC1 \u0111ang t\u1EADp."]);if(Tt===3)for(let t of[10,11,12,42,43,45,46,47,48,49,50,51,52,57,58]){let e={10:"Gi\u1EAFc 12 V v\xE0 5 V",11:"Ch\u1ECDn ngu\u1ED3n H2",12:"HD4 \xB7 T14 v\xE0 T13",42:"CE2 \xB7 t\xEDn hi\u1EC7u v\xE0o",43:"CE2 \xB7 t\xEDn hi\u1EC7u ra",57:"CC \xB7 t\xEDn hi\u1EC7u v\xE0o",58:"CC \xB7 t\xEDn hi\u1EC7u ra"}[t]||"CE2 \xB7 kh\u1EA3o s\xE1t "+(t-44);n.push(["r3-"+t+".jpg",e,t<=12?"Chi ti\u1EBFt ph\u1EA7n c\u1EE9ng trong h\u01B0\u1EDBng d\u1EABn Lab 3.":"\u1EA2nh hi\u1EC7n s\xF3ng trong b\xE1o c\xE1o Lab 3. So s\xE1nh d\u1EA1ng s\xF3ng v\xE0 thang \u0111o, d\xF9ng k\u1EBFt qu\u1EA3 c\u1EE7a ch\xEDnh l\u01B0\u1EE3t luy\u1EC7n \u0111\u1EC3 ghi phi\u1EBFu."])}if(Tt===4)for(let t of[20,22,24,26,28,33,35,37,39,41])n.push(["r5-"+t+".jpg",(t<30?"JFET \xB7 ":"MOSFET \xB7 ")+"\u1EA3nh "+(1+(t<30?t-20:t-33)/2),"\u1EA2nh hi\u1EC7n s\xF3ng trong b\xE1o c\xE1o Lab 4. M\u1ED9t s\u1ED1 l\u1EA7n \u0111o d\xF9ng xung vu\xF4ng. B\xE0i t\u1EADp s\xF3ng sin tr\xEAn b\xE0n d\xF9ng t\xEDn hi\u1EC7u 50 mV \u0111\u1EC9nh, 10 kHz."]);return n}function ud(n=!1,t=0){let e=window.withVideos&&Ob[Tt];e||(n=!1);let i=n?e:Fb(),r=i[t]||i[0],s="T\u01B0 li\u1EC7u \xB7 Lab 0"+Tt,o='<div class="row">'+Y("resources","\u1EA2nh v\xE0 s\u01A1 \u0111\u1ED3",n?"":"on")+(e?Y("video","Video l\u1EDBp",n?"on":""):"")+Y("compareKit","\u0110\u1ED1i chi\u1EBFu KIT")+'<span class="grow"></span>'+Y("learn","\xD4n nhanh")+"</div>",a=i.map((f,p)=>Y((n?"video-":"image-")+p,(n?'<span class="mint">'+(Tt===3?f[0].slice(-1)+" \xB7 ":"")+Kg(f[1])+"</span>  ":"")+f[n?2:1],t===p?"on":"")).join(""),l=n?'<video id="film" controls playsinline preload="metadata" controlsList="nodownload" src="Video/'+r[0]+'.mp4"></video>':'<div id="photoWrap"><img id="refImage" src="assets/'+r[0]+'" alt="'+wn(r[1])+'"></div>',c=n?"C\xE1c m\u1ED1c l\xE0 ch\u1EC9 d\u1EABn xem g\u1EA7n \u0111\xFAng. Hai s\u1ED1 \u0111\u1EA7u th\u1EC3 hi\u1EC7n ph\xFAt v\xE0 gi\xE2y trong t\u1EEBng clip. Video l\u1EDBp d\xF9ng \u0111\u1EC3 \xF4n c\xE1 nh\xE2n.":Tt<=2?"Ph\u1EA7n n\xE0y c\xF3 \u1EA3nh v\xE0 s\u01A1 \u0111\u1ED3. Ch\u01B0a c\xF3 video \u0111\u01B0\u1EE3c x\xE1c nh\u1EADn ri\xEAng cho Lab "+Tt+".":"\u1EA2nh \u0111\u01B0\u1EE3c t\xE1ch t\u1EEB t\xE0i li\u1EC7u ho\u1EB7c b\xE1o c\xE1o. Nh\u1EA5n \u1EA3nh \u0111\u1EC3 ph\xF3ng to r\u1ED3i k\xE9o thanh cu\u1ED9n \u0111\u1EC3 xem.";if(gn(s,o+'<div class="mediaArea"><div class="mediaList">'+a+"</div><figure>"+l+"<figcaption>"+wn(r[n?3:2])+'</figcaption></figure></div><p class="muted small" style="margin-top:13px">'+c+"</p>",!0),n){let f=J("film");f.addEventListener("loadedmetadata",()=>{f.currentTime=r[1],t&&f.play().catch(()=>{})},{once:!0}),f.addEventListener("error",()=>{f.outerHTML='<p class="warn">Thi\u1EBFu t\u1EC7p video. Gi\u1EA3i n\xE9n c\u1EA3 th\u01B0 m\u1EE5c Video c\u1EA1nh trang ch\xEDnh ho\u1EB7c m\u1EDF b\u1EA3n \u0111\u1EA7y \u0111\u1EE7.</p>'},{once:!0})}else J("refImage").onclick=()=>J("photoWrap").classList.toggle("zoomed");let h=document.querySelector(".mediaList"),u=h.querySelector(".on");u&&(h.scrollTop=u.offsetTop-h.offsetTop-h.clientHeight*.4)}function Bb(){let n=D.nt.map(i=>({Ch\u00E2n:"T"+i,"Ch\u1EE9c n\u0103ng":pa(D,i)})),t=["","<h3>Th\u1EED linh ki\u1EC7n r\u1EDDi</h3><p>\u0110i\u1EC7n tr\u1EDF v\xE0 POT \u0111o \u1EDF thang \u03A9. Hai que \u0111\u1ED5i chi\u1EC1u v\u1EABn \u0111\u1ECDc \u0111\u01B0\u1EE3c c\xF9ng gi\xE1 tr\u1ECB. V\u1EDBi T14 l\xE0 con ch\u1EA1y, R13\u201314 + R14\u201315 \u2248 R13\u201315. T\u1EE5 C2 c\xF3 c\u1EF1c d\u01B0\u01A1ng t\u1EA1i T19 theo s\u01A1 \u0111\u1ED3.</p><p>\u1EDE ch\u1EBF \u0111\u1ED9 diode, s\u1ED1 hi\u1EC7n l\xE0 s\u1EE5t \xE1p thu\u1EADn t\xEDnh b\u1EB1ng V. Th\u1EED \u0111\u1EE7 hai chi\u1EC1u. NPN c\xF3 hai ti\u1EBFp gi\xE1p thu\u1EADn khi \u0111\u1EC3 \u0111\u1ECF \u1EDF B, PNP c\xF3 hai ti\u1EBFp gi\xE1p thu\u1EADn khi \u0111\u1EC3 \u0111en \u1EDF B. V\u1EDBi MOSFET, b\xE0i t\u1EADp n\xE0y ki\u1EC3m tra diode th\xE2n \u1EDF VGS = 0.</p><p>Gi\xE1 tr\u1ECB m\u1EABu trong b\xE0n l\xE0 R1\u2013R6 l\u1EA7n l\u01B0\u1EE3t 1,2 \u03A9, 220 \u03A9, 1 k\u03A9, 1 k\u03A9, 0,2 \u03A9 v\xE0 10 k\u03A9. C1\u2013C3 l\u1EA7n l\u01B0\u1EE3t 1 \xB5F, 10 \xB5F v\xE0 20 nF. \u0110\xE2y l\xE0 b\u1ED9 m\u1EABu d\xE0nh cho luy\u1EC7n thao t\xE1c, t\u1EEBng KIT th\u1EADt c\xF3 th\u1EC3 kh\xE1c.</p>","<h3>D\xF2ng qua diode</h3><p>\u0110\u1EB7t R = RPOT + R c\u1ED1 \u0111\u1ECBnh. T\xEDnh ID (mA) = 1000 \xD7 (V \u2212 VD) / R khi R t\xEDnh b\u1EB1ng \u03A9. Zener \u0111\u01B0\u1EE3c m\u1EAFc ng\u01B0\u1EE3c, hai diode Schottky v\xE0 LED m\u1EAFc thu\u1EADn. \u0110\u1EB7c tuy\u1EBFn x\u1EA5p x\u1EC9 d\xF9ng \u0111i\u1EC7n \xE1p thay \u0111\u1ED5i theo d\xF2ng.</p><h3>Ch\u1EC9nh l\u01B0u</h3><p>B\xE1n k\u1EF3 ch\u1EC9 gi\u1EEF n\u1EEDa chu k\u1EF3 d\u01B0\u01A1ng. C\u1EA7u to\xE0n k\u1EF3 c\xF3 hai diode d\u1EABn m\u1ED7i n\u1EEDa chu k\u1EF3. V\u1EDBi sin kh\xF4ng offset, t\u1EA7n s\u1ED1 g\u1EE3n l\u1EA7n l\u01B0\u1EE3t l\xE0 f v\xE0 2f. Vin = 6 V \u0111\u1EC9nh t\u01B0\u01A1ng \u1EE9ng 12 Vpp. V t\u1EA3i \u0111\u01B0\u1EE3c l\u1EA5y gi\u1EEFa hai \u0111\u1EA7u \u0111i\u1EC7n tr\u1EDF 100 \u03A9.</p><p>\u0110\u1ED1i v\u1EDBi l\xFD thuy\u1EBFt 12, 9, 6 v\xE0 3 V \u0111\u1EC9nh, \u01B0\u1EDBc t\xEDnh \u0111\u1EC9nh ra b\u1EB1ng \u0111\u1EC9nh v\xE0o tr\u1EEB 0,7 V \u1EDF b\xE1n k\u1EF3 ho\u1EB7c 1,4 V \u1EDF c\u1EA7u. B\u1EA3n t\u1EADp d\xF9ng s\u1EE5t \xE1p ph\u1EE5 thu\u1ED9c d\xF2ng v\xE0 gi\u1EA3 s\u1EED m\xE1y ph\xE1t duy tr\xEC \u0111\xFAng \xE1p t\u1EA1i t\u1EA3i.</p>","<h3>Ph\xE2n c\u1EF1c 2SC1815</h3><p>\u0110i\u1EC7n \xE1p \u0111o song song, l\u1EA5y mass c\u1EE7a \u0111\xFAng m\u1EA1ch l\xE0m m\u1ED1c. VCE = VC \u2212 VE. D\xF2ng \u0111o n\u1ED1i ti\u1EBFp qua c\u1EB7p pad khi \u0111\xE3 ng\u1EAFt \u0111i\u1EC7n \u0111\u1EC3 th\xE1o jumper. \u0110\xF3ng l\u1EA1i jumper sau khi \u0111o. Ki\u1EC3m tra IE \u2248 IC + IB, \u03B2 = IC/IB sau khi quy v\u1EC1 c\xF9ng \u0111\u01A1n v\u1ECB.</p><p>\u0110i\u1EC7n tr\u1EDF nh\u1ECF c\u1EE7a ti\u1EBFp gi\xE1p r\u2032e \u2248 25,85 mV / IE. B\xE0n t\xEDnh theo m\u1EA1ch t\u01B0\u01A1ng \u0111\u01B0\u01A1ng t\xEDn hi\u1EC7u nh\u1ECF, c\xF3 t\u1EE5 gh\xE9p v\xE0 bypass. \u03B2 m\u1EABu l\xE0 150 cho CE, 200 cho CC. CE \u0111\u1EA3o pha, CC c\xF9ng pha v\xE0 c\xF3 Av g\u1EA7n 1. \u0110\u1ED9 l\u1EE3i d\xF2ng c\xF3 th\u1EC3 \u01B0\u1EDBc t\xEDnh t\u1EEB Av \xD7 Zin / RL.</p><p>Gi\xE1 tr\u1ECB 0,01 V, 0,1 V v\xE0 0,5 V \u0111\u1EC9nh t\u01B0\u01A1ng \u1EE9ng 20 mVpp, 200 mVpp v\xE0 1 Vpp. V\u1EDBi CH1 sau t\u1EE5 gh\xE9p, \u0111o bi\xEAn \u0111\u1ED9 \u0111\u1EC9nh\u2013\u0111\u1EC9nh v\xE0 d\xF9ng AC coupling \u0111\u1EC3 b\u1ECF l\u1EC7ch DC khi c\u1EA7n.</p>","<h3>\u0110i\u1EC3m l\xE0m vi\u1EC7c Q</h3><p>VDS = VD \u2212 VS, VGS = VG \u2212 VS v\xE0 ID = VRD/RD. V\u1EDBi JFET, VDS \u2248 VDD \u2212 ID(RD + RS), RD = 10 k\u03A9 v\xE0 RS = 470 \u03A9. V\u1EDBi MOSFET, RD = 1 k\u03A9, S n\u1ED1i mass. Tr\u1EE5c ngang c\u1EE7a \u0111\u01B0\u1EDDng t\u1EA3i l\xE0 VDS, tr\u1EE5c ngang c\u1EE7a \u0111\u1EB7c tuy\u1EBFn truy\u1EC1n l\xE0 VGS.</p><p>Ch\u1EC9nh POT khi ch\u01B0a \u0111\u01B0a AC v\xE0o. So s\xE1nh n\u0103m \u0111i\u1EC3m theo \u0111\xFAng c\xF4ng th\u1EE9c c\u1EE7a b\xE0i. V\xF9ng b\xE3o h\xF2a c\u1EE7a FET th\u01B0\u1EDDng d\xF9ng \u0111\u1EC3 khu\u1EBFch \u0111\u1EA1i. G\u1EA7n ng\u1EAFt ho\u1EB7c khi VDS qu\xE1 nh\u1ECF, m\u1ED9t ph\u1EA7n t\xEDn hi\u1EC7u c\xF3 th\u1EC3 b\u1ECB gi\u1EDBi h\u1EA1n.</p><p>M\xF4 h\xECnh x\u1EA5p x\u1EC9 d\xF9ng Vth = 2,75 V v\xE0 K = 185 mA/V\xB2 cho MOSFET, m\u1ED1c g\u1EA7n b\xECnh nguy\xEAn l\xE0 3,10 V. Khi th\u1EF1c h\xE0nh, x\xE1c \u0111\u1ECBnh ng\u01B0\u1EE1ng theo \u0111\u1EB7c tuy\u1EBFn c\u1EE7a linh ki\u1EC7n \u0111ang d\xF9ng. V\u1EDBi JFET, m\xF4 h\xECnh d\xF9ng ng\u01B0\u1EE1ng \u22121,5 V v\xE0 gi\u1EDBi h\u1EA1n \u0111i\u1EC7n \xE1p c\u1ED5ng thu\u1EADn.</p>"],e=D.q?"<h3>C\xE1c \u0111i\u1EC3m c\u1EE7a b\u1ED9 m\u1EABu</h3>"+El(D.q.map(({value:i,pot:r},s)=>({\u0110i\u1EC3m:"ABCDE"[s],[D.id==="mos"?"VGS (V)":"VDS (V)"]:hn(i,4),"POT (\u03A9)":r}))):"";gn("\xD4n nhanh \xB7 "+D.name,'<div class="row">'+Y("prep","T\u1EF1 ki\u1EC3m tra \xB7 6 c\xE2u","outlineMint")+"</div>"+t[Tt]+e+(D.links?"<h3>V\u1ECB tr\xED \u0111o d\xF2ng</h3>"+El(D.links.map(([i,r,s],o)=>({Nh\u00E1nh:Tt===3?["IB","IC","IE"][o]:"ID",Th\u00E1o:"HD"+i,\u0110\u1ECF:"T"+r,\u0110en:"T"+s}))):"")+"<details><summary>Ch\u1EE9c n\u0103ng c\xE1c ch\xE2n trong m\u1EA1ch</summary>"+El(n)+'</details><p class="muted small">Ngu\u1ED3n \u0111\u1ED1i chi\u1EBFu g\u1ED3m h\u01B0\u1EDBng d\u1EABn th\u1EF1c h\xE0nh CE124 c\u1EE7a khoa, schematic Rev 1.1 v\xE0 \u1EA3nh KIT_0019. C\xE1c s\u1ED1 tr\xEAn b\xE0n l\xE0 k\u1EBFt qu\u1EA3 c\u1EE7a m\xF4 h\xECnh r\xFAt g\u1ECDn. Khi l\xE0m b\xE1o c\xE1o, ghi ri\xEAng l\xFD thuy\u1EBFt, LTspice v\xE0 ph\xE9p \u0111o tr\xEAn thi\u1EBFt b\u1ECB.</p><div class="row">'+Y("prep","T\u1EF1 ki\u1EC3m tra \xB7 6 c\xE2u")+Y("resources","Xem \u1EA3nh v\xE0 s\u01A1 \u0111\u1ED3")+Y("close","Quay l\u1EA1i b\xE0n","primary")+"</div>")}var Vb={r:[116,40,594,355],pot:[7,349,333,631],cap:[330,349,593,631],diode:[5,631,340,913],bjt:[337,631,930,910],fet:[592,38,933,631],d1:[64,8,338,428],d2:[338,8,609,428],d3:[609,8,887,428],d4:[60,421,890,619],half:[61,618,399,927],bridge:[399,618,890,927],ce1:[5,33,474,569],ce2:[470,33,936,844],cc:[4,567,474,903],jfet:[4,33,461,741],mos:[461,33,935,670],survey:[68,667,935,889]};function W0(n=!1){let[t,e,i,r]=D.panel,[s,o,a,l]=Vb[D.id]||[Math.max(0,t-i/2-17),Math.max(0,e-r/2-17),Math.min(Fi,t+i/2+17),Math.min(Fi,e+r/2+17)],c=a-s,h=l-o,u=n?1:c/h,f="left:"+s*100/Fi+"%;top:"+o*100/Fi+"%;width:"+c*100/Fi+"%;height:"+h*100/Fi+"%",p="width:"+Fi*100/c+"%;height:"+Fi*100/h+"%;left:"+-s*100/c+"%;top:"+-o*100/h+"%",g=wn(D.name)+(Tt===1?" \xB7 T"+D.nt[0]+"\u2013T"+D.nt.at(-1):"");function v(x,_){let E='<img src="assets/'+x+Tt+'.jpg" alt="'+_+'" draggable="false" style="'+(n?"":p)+'">',w=n?'<span aria-hidden="true" style="'+f+'"></span>':"",A=(n?"Ph\xF3ng to v\xF9ng "+g:"Xem to\xE0n KIT")+" \xB7 "+_;return"<figure><figcaption>"+_+"</figcaption>"+Y(n?"compareKit":"wholeKit",E+w,"compareFrame"+(n?" overview":""),'aria-label="'+A+'" title="'+A+'"')+"</figure>"}let m='<div class="row compareBar">'+Y("compareKit",g,n?"":"on",'aria-pressed="'+!n+'"')+Y("wholeKit","To\xE0n KIT",n?"on":"",'aria-pressed="'+n+'"')+'<span class="grow"></span>'+Y("resources","\u1EA2nh v\xE0 s\u01A1 \u0111\u1ED3")+"</div>",d='<div class="kitCompare'+(u>3?" strip":"")+'" style="--frame-ratio:'+u+";--compare-max:"+u*110+"vh;--strip-max:"+u*24+'vh">'+v("kit","\u1EA2nh KIT th\u1EADt")+v("plate","M\xF4 ph\u1ECFng 3D")+"</div>",T=(n?"Khung xanh \u0111\xE1nh d\u1EA5u v\xF9ng \u0111ang luy\u1EC7n. B\u1EA5m v\xE0o \u1EA3nh \u0111\u1EC3 ph\xF3ng to.":"B\u1EA5m v\xE0o \u1EA3nh \u0111\u1EC3 xem v\u1ECB tr\xED tr\xEAn to\xE0n KIT.")+(Tt===2&&D.id==="bridge"?" Tr\xEAn KIT n\xE0y, T17 l\xE0 DC\u2212 v\xE0 T18 l\xE0 DC+.":"");gn("\u0110\u1ED1i chi\u1EBFu KIT \xB7 Lab 0"+Tt,m+d+'<p class="compareNote">'+T+"</p>",!0)}var wp=n=>[...new Set(n.flatMap(t=>Object.keys(t)))];function El(n){if(!n.length)return'<p class="muted">Ch\u01B0a c\xF3 k\u1EBFt qu\u1EA3. \u0110o v\xE0 ghi m\u1ED9t h\xE0ng tr\xEAn b\u1EA3ng h\u01B0\u1EDBng d\u1EABn \u0111\u1EC3 xem t\u1EA1i \u0111\xE2y.</p>';let t=wp(n);return'<div class="wraptable"><table><thead><tr>'+t.map(e=>"<th>"+wn(e)+"</th>").join("")+"</tr></thead><tbody>"+n.map(e=>"<tr>"+t.map(i=>"<td>"+wn(e[i]??"")+"</td>").join("")+"</tr>").join("")+"</tbody></table></div>"}function kb(n){if(!n.length)return ft("Ch\u01B0a ghi ph\xE9p \u0111o n\xE0o.");let t=wp(n),e=s=>{let o=String(s??"");return typeof s=="string"&&/^[\s]*[=+@-]/.test(o)&&(o="'"+o),'"'+o.replaceAll('"','""')+'"'},i=[t,...n.map(s=>t.map(o=>s[o]))].map(s=>s.map(e).join(",")).join(`\r
`),r=document.createElement("a");r.href=URL.createObjectURL(new Blob(["\uFEFF"+i],{type:"text/csv;charset=utf-8"})),r.download="CE124-Lab0"+Tt+"-mo-phong.csv",r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),2500)}function zh(n,t,e,i,r=!1){let s=n.filter(d=>Number.isFinite(d[t])&&Number.isFinite(d[e])&&(!r||d[t]>0)).sort((d,T)=>d[t]-T[t]);if(!s.length)return"";let o=d=>r?Math.log10(d):d,a=s.map(d=>o(d[t])),l=s.map(d=>d[e]),c=Math.min(...a),h=Math.max(...a),u=Math.min(...l,0),f=Math.max(...l,0);O0(c,h)&&(c-=.5,h+=.5),O0(u,f)&&(f+=1);let p=d=>80+590*(d-c)/(h-c),g=d=>236-182*(d-u)/(f-u),v=s.map((d,T)=>p(a[T])+","+g(l[T])).join(" "),m='<svg class="chart" viewBox="0 0 720 293" role="img" aria-label="'+wn(i)+'"><text fill="#f2f8fc" x="24" y="29" font-size="17" font-weight="bold">'+i+'</text><text x="669" y="29" fill="#accbd9" font-size="13" text-anchor="end">'+e+"</text>";for(let d=0;d<=5;d++){let T=c+(h-c)*d/5,x=u+(f-u)*d/5;m+='<path d="M'+p(T)+" 54 V236 M80 "+g(x)+' H670" stroke="#304756" fill="none"/>',m+='<g fill="#bdd2df" font-size="12.5"><text text-anchor="middle" x="'+p(T)+'" y="257">'+hn(r?Math.pow(10,T):T,3)+'</text><text text-anchor="end" x="69" y="'+(g(x)+4)+'">'+hn(x,3)+"</text></g>"}m+='<polyline points="'+v+'" stroke="#73e8c3" fill="none" stroke-width="2.4"/>';for(let d=0;d<s.length;d++)m+='<circle cx="'+p(a[d])+'" cy="'+g(l[d])+'" r="4.7" fill="#ffcf81"><title>'+s[d][t]+" / "+s[d][e]+"</title></circle>";return m+'<text x="380" y="281" text-anchor="middle" fill="#bdd2df" font-size="14">'+t+(r?" \xB7 log":"")+"</text></svg>"}function zb(){let n=vu(),t=["#ffd277","#64d7ff"],e=n.f,i=2.5,r=[0,1].map(f=>n.a[f]);Vt().math&&r.push(Ks(f=>r[0].fn(f)-r[1].fn(f),Zt.spec.outF));let s=Math.min(...r.map(f=>f.mn),0),o=Math.max(...r.map(f=>f.mx),0),a=Math.max(o-s,1e-4)*.08,l=o+a,c=s-a,h=f=>46+200*(l-f)/(l-c),u='<svg role="img" class="chart" viewBox="0 0 760 292" aria-label="D\u1EA1ng s\xF3ng theo th\u1EDDi gian"><text x="30" y="27" font-size="14" fill="#c1d6e0">U (V)</text>';for(let f=0;f<=8;f++){let p=l-(l-c)*f/8;u+='<path stroke="#2f4757" d="M78 '+h(p)+' H727"/><text fill="#bed5de" text-anchor="end" x="70" y="'+(h(p)+4)+'" font-size="12">'+hn(p,4)+"</text>"}for(let f=0;f<=10;f++){let p=78+f*64.9;u+='<path d="M'+p+' 46 V246" stroke="#2f4757"/><text fill="#bed5de" x="'+p+'" y="266" font-size="11" text-anchor="middle">'+hn(i*f*100/e,5)+"</text>"}u+='<path stroke="#7999a6" d="M78 '+h(0)+' H727"/><text x="400" y="284" font-size="12" text-anchor="middle" fill="#bed5de">t (ms)</text>';for(let[f,p]of r.entries()){let g=Array.from({length:801},(m,d)=>hn(78+649*d/800,2)+","+hn(h(p.fn(i*d/800)),2)),v=t[f]||"#ec92fa";u+='<polyline fill="none" stroke="'+v+'" stroke-width="2.2" points="'+g.join(" ")+'"/><text x="'+(115+205*f)+'" y="27" font-size="14" fill="'+v+'">'+["CH1","CH2","Math"][f]+" \xB7 "+ls(p.pp,"Vpp")+"</text>"}return u+"</svg>"}function Hb(n){let t="";return D.index!=null&&(t+=zh(n,"VD (V)","ID (mA)","\u0110\u1EB7c tuy\u1EBFn diode \xB7 c\xE1c \u0111i\u1EC3m \u0111\xE3 ghi")),Tt===3&&kn===3&&D.id==="ce1"&&(t+=zh(n,"f (Hz)","Av c\xF3 d\u1EA5u","\u0110\u1ED9 l\u1EE3i theo t\u1EA7n s\u1ED1",!0)),Tt===4&&(t+=zh(n,"VGS (V)","ID (mA)","\u0110\u1EB7c tuy\u1EBFn truy\u1EC1n"),t+=zh(n,"VDS (V)","ID (mA)","\u0110\u01B0\u1EDDng t\u1EA3i DC")),t}function ua(n=!1,t=!1){if(qe==="exam")return ft("Ho\xE0n th\xE0nh b\xE0i thi tr\u01B0\u1EDBc khi m\u1EDF phi\u1EBFu t\u1EF1 luy\u1EC7n.");let e=t?Object.values(Kn):Dl(),i=wp(e).filter(a=>!["Lab","M\u1EA1ch","B\xE0i \u0111o","Nh\u1EADn x\xE9t m\xF4 h\xECnh"].includes(a)||t),r=e.map(a=>Object.fromEntries(i.filter(l=>a[l]!=null).map(l=>[l,a[l]]))),s=n?"Ho\xE0n th\xE0nh \xB7 "+rn().name:"Phi\u1EBFu \u0111o \xB7 Lab 0"+Tt,o='<div class="row">'+Y("sheet","B\xE0i hi\u1EC7n t\u1EA1i",t?"":"on")+Y("allRows","C\u1EA3 lab",t?"on":"")+'<span class="grow"></span>'+Y("csv","Xu\u1EA5t CSV c\u1EA3 lab","",Object.keys(Kn).length?"":"disabled")+"</div>";hr()?o+='<p class="gold">\u0110ang xem m\u1EABu. Tr\u1EDF v\u1EC1 t\u1EF1 luy\u1EC7n \u0111\u1EC3 xem c\xE1c k\u1EBFt qu\u1EA3 b\u1EA1n \u0111\xE3 ghi.</p>':o+='<p><b class="mint">'+(t?Wd[Tt].name:D.name+" \xB7 "+rn().name)+"</b> &nbsp; "+e.length+" l\u01B0\u1EE3t \u0111\xE3 ghi. D\u1EEF li\u1EC7u m\xF4 ph\u1ECFng d\xF9ng \u0111\u1EC3 luy\u1EC7n t\u1EADp.</p>",o+=El(r),!t&&Ve()&&Zt.drv&&!Ce&&it.run&&(o+="<h3>S\xF3ng hi\u1EC7n t\u1EA1i \xB7 c\xF9ng m\u1ED1c 0 V</h3>"+zb()+'<p class="small muted">\u0110\u01B0\u1EDDng v\u1EBD d\xF9ng \u0111i\u1EC7n \xE1p t\u1EA1i \u0111i\u1EC3m \u0111o, c\xF9ng tr\u1EE5c th\u1EDDi gian, tr\u01B0\u1EDBc khi d\u1ECBch v\u1ECB tr\xED v\xE0 ch\u1EC9nh thang c\u1EE7a hi\u1EC7n s\xF3ng.</p>'),t||(o+=Hb(e)),hr()||(o+='<h3>Nh\u1EADn x\xE9t c\xE1 nh\xE2n</h3><textarea id="userNote" rows="3" placeholder="Ghi \u0111i\u1EC1u \u0111\xE3 quan s\xE1t, gi\xE1 tr\u1ECB so s\xE1nh v\xE0 nguy\xEAn nh\xE2n ch\xEAnh l\u1EC7ch\u2026">'+wn(Xs)+'</textarea><p class="small muted">'+(wd?"Tr\xECnh duy\u1EC7t ch\u01B0a l\u01B0u \u0111\u01B0\u1EE3c ghi ch\xFA.":"Ghi ch\xFA d\xF9ng chung cho lab n\xE0y v\xE0 l\u01B0u trong tr\xECnh duy\u1EC7t.")+" T\u1EC7p CSV ch\u1EC9 ch\u1EE9a b\u1EA3ng s\u1ED1 li\u1EC7u m\xF4 ph\u1ECFng.</p>"),o+='<div class="row">'+Y("close","Quay l\u1EA1i b\xE0n")+(n?Y("nextUnit",D===da(Tt).at(-1)&&kn===D.units.length-1?"Xem phi\u1EBFu c\u1EA3 lab":"Sang b\xE0i ti\u1EBFp \u2192","primary"):"")+(Ve()&&!Ce?Y("save","L\u01B0u m\xE0n h\xECnh hi\u1EC7n s\xF3ng"):"")+"</div>",gn(s,o,!0)}function Gb(){let n=da(Tt),t=n.indexOf(D);if(kn+1<D.units.length)return iu(D.id,kn+1);if(t+1<n.length)return iu(n[t+1].id);ua(!1,!0)}function Xo(){let t=(Le?[0,1,2,4,11,5,6,8]:[0,1,2,3,4,11,5,6,7,8]).map(r=>Y("scale-"+r,Mu(r),tu()===r?"on":"")).join(""),e=(Le?[[0,"A"],[2,"COM"],[3,"V \u03A9 \xB5A"]]:[[0,"20 A"],[1,"mA \xB5A"],[2,"COM"],[3,"V \u03A9"]]).map(([r,s])=>Y("jack-"+r,s,(r===2?Rn[1]:Rn[0]&&In===r)?"on":"")).join(""),i=xu();gn("\u0110\u1ED3ng h\u1ED3 v\u1EA1n n\u0103ng",'<div class="row">'+Y("meter0","ZOYI VC17B+",Le?"":"on")+Y("meter1","Keysight U1233A",Le?"on":"")+'<span class="grow"></span>'+Y("view-vom","\u0110\u1EBFn VOM")+'</div><section class="callout"><div class="row"><strong class="mint grow" style="font-size:24px">'+Nl()+"</strong><b>"+Td()+(Ye?" \xB7 HOLD":"")+"</b></div><p>"+(xe&&i.err?i.err:i.ol?"OL \xB7 Kh\xF4ng c\xF3 \u0111\u01B0\u1EDDng d\u1EABn \u1EDF thang n\xE0y.":"Ch\u1ECDn thang ho\u1EB7c \u0111\u1ED5i c\u1ED5ng \u1EDF b\xEAn d\u01B0\u1EDBi.")+'</p></section><h3>Ch\u1ECDn nhanh thang v\xE0 ph\xEDch</h3><div class="row">'+t+'</div><p class="small muted">Ch\u1ECDn nhanh s\u1EBD g\u1EAFn c\u1EA3 hai ph\xEDch. Tr\xEAn \u0111\u1ED3ng h\u1ED3 3D, b\u1EA5m t\u1EEBng c\u1ED5ng v\xE0 xoay n\xFAm \u0111\u1EC3 t\u1EF1 thao t\xE1c.'+(Le?" Tr\xEAn U1233A, d\xE2y \u0111\u1ECF \u1EDF V\u03A9\xB5A khi \u0111o \xB5A v\xE0 c\u1ED5ng A khi \u0111o d\xF2ng l\u1EDBn h\u01A1n.":" Tr\xEAn ZOYI, \u0111\u1EB7t \u03A9 r\u1ED3i b\u1EA5m SELECT hai l\u1EA7n \u0111\u1EC3 \u0111o diode.")+'</p><h3>C\u1ED5ng \u0111ang c\u1EAFm</h3><div class="row">'+e+'</div><div class="row">'+Y("hold","HOLD",Ye?"on":"")+Y("lift","Nh\u1EA5c hai que")+Y("view-amp","V\u1EC1 m\u1EA1ch","primary")+"</div>")}function _l(){if(!D.ps)return gn("Ngu\u1ED3n KIT","<p>M\u1EA1ch \u0111ang ch\u1ECDn kh\xF4ng c\u1EA7n ngu\u1ED3n DC t\u1EEB bo c\u1EA5p ngu\u1ED3n.</p>");let n=D.j5?"<p>Ch\u1ECDn m\u1EE9c \u1EDF H"+D.vH+' v\xE0 n\u1ED1i \u0111\xFAng gi\u1EAFc. Chuy\u1EC3n H s\u1EBD r\xFAt d\xE2y ngu\u1ED3n trong m\xF4 ph\u1ECFng.</p><div class="row">'+[12,5].map(t=>Y("switch-"+t,"H"+D.vH+" \xB7 "+t+" V",_n===t?"on":"")).join("")+"</div>":"";n+='<h3>C\u1EAFm ngu\u1ED3n</h3><div class="row">'+[D.j,D.j5].filter(Boolean).map(t=>Y("sjack-"+t,"J"+t+" \xB7 "+(t===D.j?D.ps:5)+" V"+(t===Se?" \u2713":""),t===Se?"on":"")).join("")+Y("power",se?"T\u1EAFt ngu\u1ED3n":"B\u1EADt ngu\u1ED3n",se?"on":"")+"</div><p>Bo CE124 c\u1EA5p 5 V qua gi\u1EAFc 5V v\xE0 12 V qua V_IN trong m\xF4 ph\u1ECFng. T\u1EAFt ngu\u1ED3n tr\u01B0\u1EDBc khi \u0111\u1ED5i gi\u1EAFc ho\u1EB7c th\xE1o jumper.</p>",D.hd.length&&(n+=Wb()),n+='<div class="row">'+Y("view-supply","Xem bo ngu\u1ED3n")+Y("view-amp","V\u1EC1 m\u1EA1ch","primary")+"</div>",gn("Ngu\u1ED3n \xB7 "+D.name,n)}function Wb(){return'<h3>C\u1EA7u n\u1ED1i jumper</h3><p class="small muted">N\xFAt xanh l\xE0 jumper \u0111ang \u0111\xF3ng. B\u1EA5m \u0111\u1EC3 g\u1EE1 ho\u1EB7c g\u1EAFn l\u1EA1i.</p><div class="row">'+D.hd.map(n=>Y("hd-"+n,"HD"+n+" \xB7 "+(un.has(n)?"h\u1EDF":"\u0111\xF3ng"),un.has(n)?"":"on")).join("")+"</div>"}function yl(){let n=ae();gn("C\xE0i m\xE1y ph\xE1t \xB7 CH"+(De+1),'<div class="row">'+Y("gselect0","CH1",De===0?"on":"")+Y("gselect1","CH2",De===1?"on":"")+Y("gbnc",je===De?"BNC \u0111\xE3 n\u1ED1i":"N\u1ED1i BNC",je===De?"on":"")+Y("genPower",Be?"M\u1EDF m\xE1y":"M\xE1y \u0111ang b\u1EADt",Be?"":"on")+Y("view-gen","\u0110\u1EBFn m\xE1y ph\xE1t")+'</div><div class="gridform"><label>D\u1EA1ng s\xF3ng<select id="formWave">'+["Sine","Square","Ramp","Pulse","Harmonic","DC"].map(t=>jo(t,t,n.w===t)).join("")+'</select></label><label>Load<select id="formLoad">'+jo(1,"HiZ",n.hi)+jo(0,"50 \u03A9",!n.hi)+'</select></label><label>Frequency \xB7 Hz<input id="formHz" inputmode="decimal" value="'+hn(n.f,8)+'"></label><label>Amplitude \xB7 Vpp<input id="formAmp" inputmode="decimal" value="'+hn(n.v,7)+'"></label><label id="offsetLabel"><span>Offset / DC \xB7 V</span><input id="formOffset" inputmode="decimal" value="'+hn(n.o,7)+'"></label><label>Phase \xB7 \xB0<input id="formPhase" value="'+hn(n.p)+'"></label><label>Duty Square \xB7 %<input id="formDuty" inputmode="decimal" value="'+n.duty+'"></label></div><p class="small muted">1 V \u0111\u1EC9nh t\u01B0\u01A1ng \u1EE9ng 2 Vpp cho s\xF3ng sin. Khi ch\u1ECDn DC, ch\u1EC9 \u0111i\u1EC7n \xE1p \u1EDF \xF4 Offset / DC quy\u1EBFt \u0111\u1ECBnh t\xEDn hi\u1EC7u.'+(D.dcGen?" C\xF3 th\u1EC3 ch\u1ECDn Square 1 Hz, duty 99,09% v\xE0 Vpp = 2 l\u1EA7n m\u1EE9c cao. B\u1EA3n t\u1EADp d\xF9ng m\u1EE9c cao \u0111\u1EC3 x\u1EA5p x\u1EC9 DC.":"")+'</p><div class="row">'+(D.dcGen?Y("setdc","DC")+Y("setsquare","Square 99,09%"):"")+Y("applyGen","\xC1p d\u1EE5ng","primary")+Y("applyOutput",n.on?"T\u1EAFt Output":"\xC1p d\u1EE5ng v\xE0 b\u1EADt Output")+'</div><p id="genError" class="warn" role="alert"></p>'),cu()}function cu(){let n=J("formWave").value;for(let t of["formHz","formAmp","formPhase"])J(t).disabled=n==="DC";J("formDuty").disabled=n!=="Square"}function Hd(n=!1){let t=ae(),e=J("formWave").value,i={...t,w:e,hi:J("formLoad").value==="1",o:ml("formOffset")};e!=="DC"&&Object.assign(i,{f:ml("formHz"),v:ml("formAmp"),p:ml("formPhase")}),e==="Square"&&(i.duty=ml("formDuty"));let r=s=>{J("genError").textContent=s};if(![i.o,i.v,i.f,i.p,i.duty].every(Number.isFinite))return r("\u0110i\u1EC1n \u0111\u1EE7 s\u1ED1, d\xF9ng d\u1EA5u ph\u1EA9y ho\u1EB7c d\u1EA5u ch\u1EA5m th\u1EADp ph\xE2n.");if(i.p%=360,!Be&&(!fu(i,!0)||!xg(i)))return r("Ki\u1EC3m tra t\u1EA7n s\u1ED1, m\u1EE9c \u0111\u1EC9nh, duty v\xE0 t\u1EA3i. N\u1EBFu \u0111ang ph\xE1t DC h\xE3y t\u1EAFt Output tr\u01B0\u1EDBc khi \u0111\u1ED5i ch\u1EBF \u0111\u1ED9.");if(Be)return r("B\u1EADt m\xE1y ph\xE1t tr\u01B0\u1EDBc.");if(D.dcGen&&t.on&&e!==t.w)return r("T\u1EAFt Output tr\u01B0\u1EDBc khi \u0111\u1ED5i ch\u1EBF \u0111\u1ED9.");if(n&&!t.on&&je!==De)return r("N\u1ED1i BNC v\xE0o CH"+(De+1)+" tr\u01B0\u1EDBc.");if(Object.assign(t,i),le="",be="param",cn=e==="DC"?2:0,Hi=0,Or=-1,n&&!t.on){let s=Ol(se,!0);if(s)return Ft(),r(s);t.on=!0}ha(),Ft()}function Bs(){let n=[0,1].map(t=>'<div><h3 style="color:'+ks[t]+'">CH'+(t+1)+'</h3><div class="row" style="margin:9px 0">'+Y("trace-"+t,it.on[t]?"B\u1EADt":"T\u1EAFt",it.on[t]?"on":"")+Y("bnc-"+t,di[t]?"BNC \u2713":"C\u1EAFm BNC",di[t]?"on":"")+Y("couple-"+t,it.coupling[t])+Y("inv-"+t,"Invert",it.inv[t]?"on":"")+'</div><div class="row">'+Y("phys-"+t,"D\xE2y \xD7"+nn[t])+Y("factor-"+t,"M\xE1y \xD7"+it.probe[t],nn[t]===it.probe[t]?"on":"")+'</div><div class="row" style="margin-top:8px">'+Y("less-"+t,"\u2212")+'<span class="small">'+ls(ai(t).v)+"/\xF4</span>"+Y("more-"+t,"+")+'</div><div class="row" style="margin-top:8px">'+Y("up-"+t,"\u2191")+'<span class="small">V\u1ECB tr\xED</span>'+Y("down-"+t,"\u2193")+"</div></div>").join("");gn("Hi\u1EC7n s\xF3ng \xB7 TDS 2014C",'<div class="row scopeCommands">'+Y("scopePower",Ce?"M\u1EDF m\xE1y":"T\u1EAFt m\xE1y")+Y("auto","Auto Set")+Y("measure","Measure \xB7 Pk-Pk")+Y("math","Math CH1 \u2212 CH2",it.math&&it.op===0?"on":"")+Y("run",it.run?"Run":"Stop",it.run?"on":"")+'</div><div class="vgrid">'+n+'</div><div class="row">'+Y("time-less","\u2212")+ss(it.time)+"/\xF4"+Y("time-more","+")+'<span class="grow"></span>'+Y("signalScreen","Ph\xF3ng m\xE0n h\xECnh")+Y("view-scope","\u0110\u1EBFn hi\u1EC7n s\xF3ng","primary")+'</div><p class="small muted">Kh\u1EDBp h\u1EC7 s\u1ED1 c\u1EE7a t\u1EEBng d\xE2y v\u1EDBi k\xEAnh t\u01B0\u01A1ng \u1EE9ng. Hai thang V/div \u0111\u01B0\u1EE3c ch\u1EC9nh ri\xEAng. Auto Set c\u0103n l\u1EA1i c\xE1ch hi\u1EC3n th\u1ECB. D\xF9ng Measure \u0111\u1EC3 l\u1EA5y Pk-Pk. Tr\xEAn m\xE1y 3D, b\u1EA5m Measure \u2192 \xF4 \u0111o \u2192 Source \u2192 Type \u2192 Back.</p>')}function Xb(){if(Ce)return ft("B\u1EADt hi\u1EC7n s\xF3ng tr\u01B0\u1EDBc khi \u0111o.");it.m[0]=[0,4],it.m[1]=[1,4],it.m[2]=[0,1],it.m[3]=[1,1],it.m[4]=[1,7],We="measure",Ft()}function qb(){gn("\u0110o \u0111i\u1EC7n \xE1p tr\xEAn c\u1EA7u ch\u1EC9nh l\u01B0u",'<p>Tr\xEAn \u1EA3nh KIT_0019, T18 ghi DC+ v\xE0 T17 ghi DC\u2212. T\xE0i li\u1EC7u s\u01A1 \u0111\u1ED3 Rev 1.1 \u0111\xE1nh s\u1ED1 kh\xE1c. B\xE0n n\xE0y b\xE1m theo nh\xE3n tr\xEAn \u1EA3nh KIT.</p><p class="callout">V\u1EDBi hai \u0111\u1EA7u d\xF2 th\u01B0\u1EDDng, k\u1EB9p c\u1EA3 hai mass \u1EDF T16. Probe CH1 v\xE0o T18, Probe CH2 v\xE0o T17. Ch\u1ECDn Math CH1 \u2212 CH2. Kh\xF4ng k\u1EB9p mass th\u01B0\u1EDDng v\xE0o \u0111\u1EA7u t\u1EA3i n\u1ED5i.</p><p>Trong b\xE0i so s\xE1nh v\xE0o v\xE0 ra, CH2 vi sai \u1EA3o \u0111o gi\u1EEFa T18 v\xE0 T17. Ch\u1EBF \u0111\u1ED9 n\xE0y gi\u1EA3 \u0111\u1ECBnh c\xF3 \u0111\u1EA7u d\xF2 vi sai c\xE1ch ly. Tr\xEAn b\xE0n th\u1EADt c\u1EA7n thi\u1EBFt b\u1ECB ph\xF9 h\u1EE3p.</p><div class="row">'+Y("diff0","Hai \u0111\u1EA7u d\xF2 th\u01B0\u1EDDng",pi?"":"on")+Y("diff1","CH2 vi sai \u1EA3o",pi?"on":"")+'</div><a href="https://download.tek.com/document/3AW_19134_2_MR_Letter.pdf#page=2" target="_blank" rel="noopener">Tektronix \xB7 \u0110o vi sai v\xE0 \u0111i\u1EC7n \xE1p n\u1ED5i</a>')}function t1(){if(!it.math||Ce||!rp()||!it.on[0]||!it.on[1]||[0,1].some(e=>li(e,4)==="?"))return"?";let n=Ks(Q0(ai(0),ai(1),it.op),Vn.f),t=Vt().math&&it.op===0&&it.run&&sr(2)&&sr(4)&&!it.inv[0]&&!it.inv[1]&&it.coupling[0]==="DC"&&it.coupling[1]==="DC"&&n.pp>1e-9?" \xB7 "+hs(Zt.spec.outF):"";return ls(n.pp,it.op===2?"V\xB2 p-p":"Vpp")+t}function Gd(n=zt!=="gen"){gn(n?"M\xE0n h\xECnh hi\u1EC7n s\xF3ng":"M\xE0n h\xECnh m\xE1y ph\xE1t",'<img alt="\u1EA2nh \u0111\u1ECDc t\u1EEB m\xE0n h\xECnh m\xE1y \u1EA3o" class="scopeBig" src="'+(n?Au:gp).canvas.toDataURL()+'">'+(n?'<p class="row" style="margin-top:12px"><b class="gold">CH1 '+li(0,4)+'</b><b style="color:var(--sky)">CH2 '+li(1,4)+"</b><span>"+ss(it.time)+"/\xF4</span>"+(it.math&&!Ce?"Math CH1 "+["\u2212","+","\xD7"][it.op]+" CH2 \xB7 "+t1():"")+"</p>"+Y("save","L\u01B0u s\xF3ng"):"<p>"+eu()+"</p>"))}function fd(){let n=ue>=0?ue:Il()?0:6,t=Array.from({length:8},(e,i)=>i).filter(e=>e>=6||D.circuit&&(!D.dcGen||e<2));gn("Ch\u1ECDn d\xE2y v\xE0 ch\xE2n tr\xEAn KIT",'<div class="row">'+t.map(e=>Y("chooseLead-"+e,Fr(e)+" "+(Lt[e]||""),e===n?"on":"")).join("")+'</div><p>\u0110ang ch\u1ECDn <strong class="mint">'+Fr(n)+'</strong>. B\u1EA5m m\u1ED9t ch\xE2n \u0111\u1EC3 c\u1EAFm. B\u1EA5m t\xEAn d\xE2y \u0111\u1EC3 \u0111\u1ED5i \u0111\u1EA7u \u0111ang ch\u1ECDn.</p><div class="pinGrid">'+D.nt.map(e=>Y("pin-"+n+"-"+e,Bi(e)+"<small>"+pa(D,e)+"</small>",pn(n)===e?"on":"")).join("")+'</div><div class="row" style="margin-top:13px">'+Y("pin-"+n+"-0","Th\xE1o \u0111\u1EA7u n\xE0y")+Y("close","Tr\u1EDF v\u1EC1 b\xE0n","primary")+"</div>")}function e1(){gn("C\xE1ch d\xF9ng b\xE0n th\u1EF1c h\xE0nh","<p>Ch\u1ECDn <b>m\u1EA1ch \u2192 b\xE0i \u0111o \u2192 ph\xE9p \u0111o</b> \u1EDF h\xE0ng tr\xEAn. M\u1ED7i m\u1EE5c trong h\u01B0\u1EDBng d\u1EABn \u0111\u1EC1u b\u1EA5m \u0111\u01B0\u1EE3c. L\xE0m \u0111\xFAng m\u1EE5c n\xE0o th\xEC m\u1EE5c \u0111\xF3 chuy\u1EC3n xanh.</p>"+(Tt===1?"<p><b>Lab 1 c\xF3 6 nh\xF3m.</b> Ch\u1ECDn t\xEAn nh\xF3m \u1EDF \u0111\u1EA7u h\xE0ng th\u1EE9 hai \u0111\u1EC3 chuy\u1EC3n t\u1EEB \u0111i\u1EC7n tr\u1EDF sang bi\u1EBFn tr\u1EDF, t\u1EE5, diode, BJT ho\u1EB7c MOSFET. Ch\u1EC9 c\xE1c ch\xE2n trong nh\xF3m \u0111ang ch\u1ECDn nh\u1EADn que. \u0110o b\xE1n d\u1EABn b\u1EB1ng thang Diode. B\u1EA5m <b>\u0110\u1EA3o que</b> \u0111\u1EC3 ki\u1EC3m tra chi\u1EC1u c\xF2n l\u1EA1i c\u1EE7a c\xF9ng c\u1EB7p.</p>":"")+'<h3>\u0110o ngay m\u1ED9t l\u1EA7n</h3><p>Ch\u1ECDn d\xE2y \u1EDF thanh d\u01B0\u1EDBi r\u1ED3i b\u1EA5m v\xE0o ch\xE2n ho\u1EB7c nh\xE3n tr\xEAn KIT. C\xF3 th\u1EC3 d\xF9ng n\xFAt <b>Ch\u1ECDn ch\xE2n</b> \u0111\u1EC3 ch\u1ECDn b\u1EB1ng danh s\xE1ch. \u0110\u1EA7u \u0111ang c\u1EA7m c\xF3 m\xE0u s\xE1ng. D\xF9ng H\u1EE7y ch\u1ECDn ho\u1EB7c Esc \u0111\u1EC3 th\u1EA3. B\u1EA5m <b>\u1EA2nh th\u1EADt</b> \u0111\u1EC3 xem c\xF9ng v\xF9ng \u0111o tr\xEAn \u1EA3nh KIT v\xE0 m\xF4 ph\u1ECFng. N\u1EBFu th\xE2n que che linh ki\u1EC7n, b\u1EA5m <b>\u1EA8n d\xE2y \u0111o</b>. C\xE1c ch\xE2n \u0111ang n\u1ED1i v\u1EABn c\xF3 nh\xE3n m\xE0u v\xE0 m\xE1y ti\u1EBFp t\u1EE5c \u0111o.</p><p>Trong g\xF3c 3D, k\xE9o n\u1EC1n \u0111\u1EC3 xoay, k\xE9o chu\u1ED9t ph\u1EA3i \u0111\u1EC3 di chuy\u1EC3n, l\u0103n \u0111\u1EC3 ph\xF3ng to. L\u0103n tr\xEAn n\xFAm \u0111\u1EC3 ch\u1EC9nh, gi\u1EEF Shift \u0111\u1EC3 ch\u1EC9nh POT t\u1EEBng \u03A9. N\xFAt \u2302 c\u0103n l\u1EA1i g\xF3c nh\xECn. B\u1EA5m t\xEAn m\xE1y \u1EDF h\xE0ng d\u01B0\u1EDBi \u0111\u1EC3 c\xE0i nhanh.</p><p><b>Xem m\u1EABu</b> d\u1EF1ng s\u1EB5n ph\xE9p \u0111o hi\u1EC7n t\u1EA1i. Tr\u1EDF v\u1EC1 t\u1EF1 luy\u1EC7n \u0111\u1EC3 kh\xF4i ph\u1EE5c b\xE0n c\u1EE7a b\u1EA1n. Thi th\u1EED gi\u1EDBi h\u1EA1n 5 ph\xFAt cho m\u1ED9t ph\xE9p \u0111o t\u1EF1 ch\u1ECDn. Phi\u1EBFu l\u01B0u c\u1EE5c b\u1ED9 tr\xEAn tr\xECnh duy\u1EC7t, c\xF3 th\u1EC3 xu\u1EA5t CSV.</p><p class="callout">Trong m\xF4 ph\u1ECFng, t\u1EAFt ngu\u1ED3n v\xE0 Output khi \u0111\u1ED5i jumper ho\u1EB7c \u0111o \u0111i\u1EC7n tr\u1EDF. Khi \u0111o d\xF2ng, ng\u1EAFt \u0111i\u1EC7n tr\u01B0\u1EDBc khi m\u1EDF nh\xE1nh v\xE0 m\u1EAFc VOM n\u1ED1i ti\u1EBFp. Tr\u1EA3 d\xE2y \u0111\u1ECF v\u1EC1 V\u03A9 khi \u0111o \xE1p.</p><div class="row"><a href="https://assets.fluke.com/manuals/87vex___umeng0000.pdf#page=34" target="_blank" rel="noopener">Fluke \xB7 \u0110o d\xF2ng</a><span class="grow"></span>'+Y("flat",flatMode?"Th\u1EED l\u1EA1i 3D":"D\xF9ng b\xE0n 2D")+Y("close","\u0110\xE3 hi\u1EC3u","primary")+"</div>")}function X0(n){let[t,e,i]=n.split("-"),r=J("dialog").open,s=c=>{r&&c()},o=()=>{r&&ha()},a=()=>{Ep()&&lu(!0)},l=Number(e);if(t==="pick")return Kh(l);if(t==="draw")return sd(l,bl[Math.floor(Math.random()*bl.length)]);if(t==="ticket")return sd(Number(i)||5,bl[l-1]);if(t==="view"){o(),a(),mn(e);return}if(t==="scale"){gM(l),Xo();return}if(t==="chooseLead"){ue=-1,na(l),ue===l&&fd();return}if(t==="pin"){op(l,+i)&&(ue!==-1&&+i?fd():o());return}if(t==="hd"){ug(l),_l();return}if(t==="sjack"){ea(l),_l();return}if(t==="switch"){_n!==l&&Md(),_l();return}if(t==="jack"){yu(l),Xo();return}if(t==="image")return ud(!1,l);if(t==="video")return ud(!0,l||0);if(t==="lead0"||/^lead[1-7]$/.test(t))return a(),na(+t.slice(4));if(/^pair[0246]$/.test(t))return a(),Ub(+t.slice(4));if(["trace","bnc","couple","inv","phys","factor","less","more","up","down","time"].includes(t)){t==="trace"&&(it.on[l]=!it.on[l]),t==="bnc"&&$h(l+2),t==="couple"&&(it.coupling[l]=xd(["DC","AC","GND"],it.coupling[l],1)),t==="inv"&&(it.inv[l]=!it.inv[l]),t==="phys"&&og(l),t==="factor"&&(it.probe[l]=it.probe[l]===1?10:1),(t==="less"||t==="more")&&Hh("v"+l,t==="more"?-1:1),(t==="up"||t==="down")&&Hh("pos"+l,t==="up"?5:-5),t==="time"&&Hh("time",e==="more"?-1:1),Ft(),Bs();return}switch(n){case"close":return o();case"help":return e1();case"learn":return Bb();case"prep":return G0();case"verifyPrep":return Kh();case"revealPrep":return Kh(null,!0);case"advancePrep":return G0(Ap+1);case"sheet":return ua();case"allRows":return ua(!1,!0);case"csv":return kb(Object.values(Kn));case"nextUnit":return o(),Gb();case"nextLine":return Ed();case"resources":return ud();case"compareKit":return W0();case"wholeKit":return W0(!0);case"labels":return Nr=!Nr,Ai(),Vi(),Tl();case"side":return lu();case"writeNow":return $g();case"exam":return qe==="exam"?Fl(!1):DM();case"startExam":return sd(5);case"demo":return qe==="exam"?(Js=!0,Vi(),Tl()):pp(qe==="free"?"demo":"free");case"reset":return hr()?bu():gn("L\xE0m l\u1EA1i ph\xE9p \u0111o",'<p>\u0110\u01B0a thi\u1EBFt b\u1ECB v\xE0 d\xE2y v\u1EC1 tr\u1EA1ng th\xE1i ban \u0111\u1EA7u. Gi\u1EEF l\u1EA1i c\xE1c h\xE0ng \u0111\xE3 ghi trong phi\u1EBFu.</p><div class="row">'+Y("resetNow","\u0110\u1EB7t l\u1EA1i b\xE0n","primary")+Y("close","H\u1EE7y")+"</div>");case"resetNow":return o(),ia(),qs(),Ft(),mn("amp",!0);case"flat":if(qe==="exam")return ft("K\u1EBFt th\xFAc l\u01B0\u1EE3t thi tr\u01B0\u1EDBc khi chuy\u1EC3n b\xE0n.");fp("ce124.studio.v1.lite",flatMode?0:1),Ai(),location.href="ban.html?lab="+Tt+(flatMode?"":"&flat=1");return;case"zin":return Bd(.84);case"zout":return Bd(1.19);case"homeview":return mn(zt);case"full":document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>ft("Tr\xECnh duy\u1EC7t ch\u01B0a cho d\xF9ng to\xE0n m\xE0n h\xECnh."));return;case"scopePower":return Ce=!Ce,Ft(),Bs();case"genPower":return Be=!Be,tn.forEach(c=>c.on=!1),Ft(),yl();case"read":return Ve()?(zt!=="scope"&&mn("scope",!0),Gd()):gn("\u0110\u1ECDc VOM",'<h2 class="mint">'+Nl()+"</h2><p>"+n1()+"</p>"+Y("close","Nh\u1EADp k\u1EBFt qu\u1EA3","primary"));case"pins":return fd();case"wireView":return Br=!Br,ca(),Ai(),Vi();case"reverse":return Tt!==1||!Lt[6]||!Lt[7]||Lt[6]===Lt[7]||hr()?void 0:(fg(),[Lt[6],Lt[7]]=[Lt[7],Lt[6]],ue=-1,Ye=null,Ur="",Ft());case"undo":return _M();case"clear":return V0();case"lift":return V0(6,2),s(Xo);case"cancel":return ue=-1,Vi(),Tl();case"power":return hg(),s(_l);case"voltage":return Md();case"plug":return ea();case"jumpers":case"supplyMenu":return _l();case"meterMenu":return Xo();case"meter0":case"meter1":return Tp(+n.slice(-1)),s(Xo);case"hold":return jh(5),s(Xo);case"potFocus":return a(),Jg();case"potPlus":return Pl(zn+1);case"potMinus":return Pl(zn-1);case"potApply":return jg();case"diffMenu":return qb();case"diff1":case"diff0":return we()?(o(),ft("T\u1EAFt Output tr\u01B0\u1EDBc khi \u0111\u1ED5i \u0111\u1EA7u d\xF2.")):(pi=n==="diff1",Lt[4]=Lt[5]=null,o(),Ft());case"scopeMenu":return Bs();case"genMenu":return yl();case"gselect0":case"gselect1":return De=+n.slice(-1),le="",cn=0,Ft(),yl();case"gbnc":return $h(De),yl();case"setdc":J("formWave").value="DC",cu(),J("formOffset").focus();return;case"setsquare":J("formWave").value="Square",J("formHz").value=1,J("formDuty").value=99.09,J("formOffset").value=0,cu();return;case"applyGen":return Hd();case"applyOutput":return ae().on?(Qh(De),yl()):Hd(!0);case"signalScreen":return Gd(r||zt!=="gen");case"load":return Zd(De);case"sine":case"square":return Be?ft("B\u1EADt m\xE1y ph\xE1t tr\u01B0\u1EDBc."):n==="sine"&&Math.abs(ae().o)+ae().v/2>(ae().hi?10:5)+1e-8?ft("Gi\u1EA3m Offset ho\u1EB7c bi\xEAn \u0111\u1ED9 tr\u01B0\u1EDBc khi \u0111\u1ED5i d\u1EA1ng s\xF3ng."):ae().on&&D.dcGen?ft("T\u1EAFt Output tr\u01B0\u1EDBc khi \u0111\u1ED5i ch\u1EBF \u0111\u1ED9 ph\xE1t."):(n==="sine"?ae().w="Sine":Object.assign(ae(),{w:"Square",duty:99.09,f:1,o:0}),Ft());case"output":return Qh();case"auto":return Ul(),s(Bs);case"measure":return Xb(),s(Bs);case"run":return sg(),s(Bs);case"math":return Ce?ft("B\u1EADt hi\u1EC7n s\xF3ng tr\u01B0\u1EDBc."):(it.math=!it.math||it.op!==0,it.op=0,Lr("math"),s(Bs));case"save":return _p()}}function n1(){if(Vt().ol)return"Nh\u1EADp OL \u0111\u1EC3 ghi tr\u1EA1ng th\xE1i h\u1EDF.";let n=Vt().u;return(n==="\xB5F"?"1000 nF = 1 \xB5F. ":n==="\u03A9"?"1 k\u03A9 = 1000 \u03A9. ":n==="mA"?"1 A = 1000 mA. ":n==="\xB5A"?"1 mA = 1000 \xB5A. ":"1000 mV = 1 V. ")+"Nh\u1EADp theo \u0111\u01A1n v\u1ECB ghi tr\xEAn phi\u1EBFu."}function Yb(){J("circuit").onchange=t=>iu(t.target.value),J("unit").onchange=t=>iu(D.id,+t.target.value),J("step").onchange=t=>nu(+t.target.value),J("dialog").addEventListener("cancel",t=>{t.preventDefault(),ha()}),J("dialog").addEventListener("click",t=>{if(t.target===J("dialog")){let e=t.target.getBoundingClientRect();(t.clientX<e.left||t.clientX>e.right||t.clientY<e.top||t.clientY>e.bottom)&&ha()}}),document.addEventListener("click",t=>{let e=t.target.closest("[data-act],[data-pin]");!e||e.disabled||(e.dataset.act?(t.preventDefault(),X0(e.dataset.act)):Ko(e.dataset.pin))}),document.addEventListener("submit",t=>{t.target.id==="prepForm"&&(t.preventDefault(),Kh()),t.target.id==="formRead"&&(t.preventDefault(),TM())}),document.addEventListener("input",t=>{t.target.closest("#formRead")&&(t.target.removeAttribute("aria-invalid"),Ur="",J("feedback")&&(J("feedback").textContent=""),Ai()),t.target.id==="potRange"&&Pl(+t.target.value),t.target.id==="formWave"&&cu(),t.target.id==="userNote"&&(Xs=t.target.value,Ai())}),document.addEventListener("keydown",t=>{if(J("dialog").open){t.key==="Enter"&&J("formWave")&&t.target.tagName==="INPUT"&&Hd();return}if(t.target.id==="potNumber"&&t.key==="Enter")return jg();if(!(/INPUT|TEXTAREA|SELECT|BUTTON/.test(t.target.tagName)||t.ctrlKey||t.metaKey||t.altKey)){if(t.key==="Escape")return X0("cancel");if(t.key.toLowerCase()==="m"&&["gen","scope"].includes(zt))return Gd();zt==="gen"&&!Be&&(/^[0-9.,]$/.test(t.key)&&gd(t.key.replace(",",".")),t.key==="-"&&gd("\xB1"),t.key==="Backspace"&&rg(-1),t.key==="Enter"&&le&&Kd(uu(le)))}}),new ResizeObserver(()=>{window.ready3&&Yg()}).observe(J("viewport"));let n=!1;matchMedia("(max-width:850px)").addEventListener("change",t=>{t.matches&&(n=J("workspace").classList.contains("hideGuide")),lu(t.matches||n)}),window.addEventListener("pagehide",Ai),document.addEventListener("visibilitychange",()=>{document.hidden?Ai():qe==="exam"&&Su()===0&&Fl(!1)})}function Kb(){Tt=numLab;let n=pg(up()),t=n?.s;D=$o(t?.circ),(!D||D.lab!==Tt)&&(D=da(Tt)[0]),kn=ir(t?.unitIndex,D.units.length)?t.unitIndex:0,Ze=ir(t?.lineIndex,rn().steps.length)?t.lineIndex:0,Kn=AM(n?.record),Xs=typeof n?.notes=="string"?n.notes:"",document.title="CE124 \xB7 Lab 0"+Tt+" \xB7 "+Wd[Tt].name,Ep()&&J("workspace").classList.add("hideGuide"),qs(),Rb();let e=t&&dp(t);Yb(),fp("ce124.studio.v1.last",Tt),window.ready3=!0,Ft(),Yg(),e?(gg(t),Ai()):t&&ft("\u0110\xE3 \u0111\u1EB7t l\u1EA1i thi\u1EBFt b\u1ECB do d\u1EEF li\u1EC7u c\u0169 kh\xF4ng \u0111\u1EE7. Gi\u1EEF c\xE1c k\u1EBFt qu\u1EA3 \u0111\u1ECDc \u0111\u01B0\u1EE3c."),J("loading").hidden=!0}try{Kb()}catch(n){console.error(n),J("loading").hidden=!1,J("loading").querySelector("strong").textContent="Ch\u01B0a t\u1EA3i \u0111\u01B0\u1EE3c b\xE0n \u0111o. H\xE3y th\u1EED b\u1EA3n 2D ho\u1EB7c m\u1EDF l\u1EA1i trang."}})();
