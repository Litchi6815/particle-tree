var sx=Object.defineProperty;var rx=(i,e)=>{for(var t in e)sx(i,t,{get:e[t],enumerable:!0})};var dn=[{id:"porch",name:"挂满灯的门廊",ink:"#3a1c10",pic:"glow"},{id:"redball",name:"红色彩球",ink:"#5e1019",pic:"glow"},{id:"lantern",name:"系红结的路灯",ink:"#16234f",pic:"blueball"},{id:"present",name:"红色礼物盒",ink:"#6a1420",pic:"glow"},{id:"street",name:"下雪的街",ink:"#3b4a5c",pic:"forest"},{id:"blueball",name:"白色彩球",ink:"#12323c",pic:"twigs"},{id:"glow",name:"一树灯火",ink:"#4a1a12",pic:"redball"},{id:"hut",name:"雪原小屋",ink:"#1f3d6b",pic:"crystal"},{id:"sparkler",name:"仙女棒",ink:"#1c2436",pic:"glow"},{id:"sock",name:"圣诞袜",ink:"#5a141b",pic:"glow"},{id:"whitetree",name:"窗边的圣诞树",ink:"#4a2a26",pic:"redball"},{id:"crystal",name:"一片雪花",ink:"#2c3f5e",pic:"frost"},{id:"wrapped",name:"包好的礼物",ink:"#33241a",pic:"goldbow"},{id:"berry",name:"冬青红果",ink:"#173a29",pic:"sock"},{id:"hearth",name:"炉边的金球",ink:"#43220f",pic:"redball"},{id:"aurora",name:"极光",ink:"#1b2a38",pic:"twigs"},{id:"candy",name:"拐杖糖",ink:"#6a1f22",pic:"cookie"},{id:"forest",name:"雪中的树林",ink:"#2b3640",pic:"crystal"},{id:"arcade",name:"圣诞街角",ink:"#54301f",pic:"porch"},{id:"cookie",name:"圣诞点心",ink:"#5c1a1e",pic:"candy"},{id:"twigs",name:"枝头的小灯",ink:"#10302e",pic:"glow"},{id:"goldbow",name:"金色蝴蝶结",ink:"#2a2521",pic:"hearth"},{id:"frost",name:"松枝与初雪",ink:"#2c3b34",pic:"berry"},{id:"deer",name:"月亮下的鹿",ink:"#1c2c5c",pic:"hearth"},{id:"wreath",name:"冬青花环",ink:"#173f33",pic:"berry"},{id:"stars",name:"星星拼的树",ink:"#141d45",pic:"glow"},{id:"village",name:"亮着窗的小镇",ink:"#552546",pic:"glow"},{id:"bouquet",name:"冬天的一束",ink:"#5c1a24",pic:"frost"},{id:"flake",name:"剪纸雪花",ink:"#35437c",pic:"frost"},{id:"train",name:"雪夜列车",ink:"#202c62",pic:"glow"},{id:"baubles",name:"金线彩球",ink:"#5e121a",pic:"redball"}],Tu=[{id:"tree",name:"雪坡上的树",ink:"#17403a",pic:"berry"},{id:"cabin",name:"亮灯的木屋",ink:"#5e1a24",pic:"hearth"},{id:"snowman",name:"门前的雪人",ink:"#24386a",pic:"sock"},{id:"lamp",name:"桥边的路灯",ink:"#3f2a60",pic:"hearth"},{id:"gifts",name:"树下的礼物",ink:"#681e20",pic:"candy"},{id:"star",name:"树顶的星星",ink:"#1a3c50",pic:"glow"}],$i=i=>{let e=i.cover==="photo"?{id:"photo",name:"自己的照片",ink:"#3b2018",pic:"glow"}:[...dn,...Tu].find(t=>t.id===i.cover)||dn[0];return{...e,big:e.id==="photo"?i.photo:`img/cover-${e.id}.webp`,small:e.id==="photo"?i.photo:`img/cover-${e.id}-s.webp`,back:`img/cover-${e.pic}.webp`}},Au=[["porch",`圣诞快乐！
谢谢你来看这张卡片。这一年辛苦了，祝你节日过得轻松愉快，新的一年身体健康，工作和生活都顺利。`],["deer",`祝你圣诞快乐，新年快乐。
希望新的一年里，你想做的事都能顺利完成，家人朋友都平安健康。`],["glow",`圣诞节快乐！
祝你今天有好心情，也祝你接下来的每一天都顺顺利利。新的一年，万事如意。`],["train",`圣诞快乐！
年底大家都忙，记得注意休息。祝你出行平安，早点忙完手头的事，和家人朋友好好过个节。`],["bouquet",`送上一份圣诞祝福。
祝你和家人身体健康，生活幸福。感谢这一年的努力，新的一年继续加油。`],["hut",`圣诞快乐！
天气冷了，请注意保暖。祝你这个冬天健健康康，节日过得开心，新年有新的收获。`],["crystal",`祝你圣诞快乐！
希望这个冬天带给你好的回忆，也希望新的一年，你的努力都有回报。`],["lantern",`圣诞快乐，晚上好。
忙了一天，祝你今晚好好休息，睡个好觉。新的一年平安、健康、顺心。`],["village",`祝你和家人圣诞快乐！
愿大家平平安安，和和美美。也提前祝你元旦快乐，新年好运。`],["blueball",`圣诞快乐！
很高兴你来到圣诞邮局。祝你节日愉快，身体健康，新的一年一切都好。`],["present",`圣诞快乐！
希望你今天能收到喜欢的礼物，也能和喜欢的人一起过节。祝你新的一年开心的事越来越多。`],["redball",`祝你圣诞快乐！
感谢你这一年的付出和坚持。新的一年，祝你工作顺利，学业进步，生活愉快。`],["whitetree",`圣诞快乐！
祝你心里的愿望早日实现。新的一年，祝你目标明确，步步顺利，身边一直有支持你的人。`],["twigs",`圣诞快乐！
一年快要结束了，感谢你这一年的努力。祝你年底一切顺利，轻松迎接新的一年。`],["hearth",`祝你度过一个温暖的圣诞节。
希望你能和家人朋友聚一聚，吃顿好吃的，聊聊近况。祝大家身体健康，平安快乐。`],["aurora",`圣诞快乐！
祝你平安喜乐，诸事顺利。希望新的一年，你能遇到更多好的人和好的机会。`],["stars",`祝你圣诞快乐，心想事成。
新的一年，祝你学习和工作都有进步，生活里也有时间做自己喜欢的事。`],["arcade",`圣诞快乐！
祝你新的一年有机会去想去的地方，看想看的风景。旅途平安，心情愉快。`],["berry",`圣诞节快乐！
祝你身体健康，精神饱满，家人平安。新的一年，生活越来越好。`],["sock",`圣诞快乐！
祝你今天过得开心，收到好消息。也祝你新的一年少一些烦恼，多一些快乐。`],["frost",`祝你圣诞快乐！
冬天出门请注意安全，照顾好自己。祝你平安度过这个冬天，顺利开始新的一年。`],["sparkler",`圣诞快乐！
谢谢你花时间打开这封信。祝你和你关心的人都平安健康，新的一年顺心如意。`],["cookie",`圣诞快乐！
祝你今天吃得开心，玩得开心。新的一年，祝你胃口好，睡眠好，心情好。`],["wrapped",`送上圣诞和新年的祝福。
祝你家庭和睦，朋友常在，工作顺利，身体健康。节日快乐！`]],Vp=[["stars","圣诞快乐！祝你今天过得开心，新的一年平安顺利。"],["street","天气冷，请注意保暖。祝你圣诞快乐，身体健康。"],["arcade","祝你出行平安，早点到家。圣诞快乐！"],["village","祝你和家人圣诞快乐，新的一年平安健康。"],["wreath","谢谢你摘下这张卡片。祝你节日快乐，一切顺利。"],["bouquet","圣诞快乐！这一年辛苦了，祝你好好休息，好好过节。"],["flake","祝你圣诞快乐，新的一年心想事成。"],["deer","虽然我们不认识，也祝你圣诞快乐，新年好运。"]].map(([i,e],t)=>({id:"house"+t,cover:i,text:e,from:"圣诞邮局"})),zl=["圣诞快乐！祝你节日过得开心。","虽然我们不认识，也祝你圣诞快乐。","祝你新的一年身体健康，一切顺利。","这一年辛苦了，好好休息。","天气冷，请注意保暖。","祝你和家人平安快乐。","希望你今天有好心情。","祝你的愿望早日实现。","提前祝你新年快乐！"],ln={name:20,text:300,from:20,code:20,hint:48,lines:14},Qi=i=>String(i??"").normalize("NFKC").toLowerCase().replace(/\s+/g,""),vi=(i,e,t=1)=>(i=String(i??"").normalize("NFC").replace(/\r\n?/g,`
`).replace(/[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u00ad\u061c\u200b\u200e\u200f\u2028-\u202e\u2060-\u206f\ufeff\ufff9-\uffff]/g,"").replace(/(\p{M}{2})\p{M}+/gu,"$1"),i=t>1?i.replace(/[ \t]+\n/g,`
`).replace(/\n{2,}/g,`
`).split(`
`).slice(0,t).join(`
`):i.replace(/\s+/g," "),[...i.trim()].slice(0,e).join("").trim());var Gl=class{constructor(e,t){this.box=e,this.src=null,this.x=this.y=.5;let n=null;e.addEventListener("pointerdown",r=>{!this.on||!this.loose||(n=r,e.setPointerCapture(r.pointerId),e.classList.add("held"))}),e.addEventListener("pointermove",r=>{if(!n)return;let a=e.getBoundingClientRect(),o=Math.max(a.width/this.src.width,a.height/this.src.height),l=[this.src.width*o-a.width,this.src.height*o-a.height],c=(h,u,f)=>f>1?Math.min(1,Math.max(0,h-u/f)):.5;this.x=c(this.x,r.clientX-n.clientX,l[0]),this.y=c(this.y,r.clientY-n.clientY,l[1]),n=r,this.place()});let s=()=>{n&&t(),n=null,e.classList.remove("held")};e.addEventListener("pointerup",s),e.addEventListener("pointercancel",s)}get loose(){return!!this.src&&Math.abs(this.src.width/this.src.height-1e3/840)>.02}async open(e){let t=URL.createObjectURL(e);try{let n=new Image;n.src=t,await n.decode();let s=Math.min(1,1800/Math.max(n.naturalWidth,n.naturalHeight)),r=document.createElement("canvas");r.width=Math.max(1,Math.round(n.naturalWidth*s)),r.height=Math.max(1,Math.round(n.naturalHeight*s));let a=r.getContext("2d");a.fillStyle="#f9f5ec",a.fillRect(0,0,r.width,r.height),a.drawImage(n,0,0,r.width,r.height),this.src=r,this.x=.5,this.y=.4;let o=await new Promise(l=>r.toBlob(l,"image/jpeg",.85));if(!o)throw new Error("blob");this.url&&URL.revokeObjectURL(this.url),this.url=URL.createObjectURL(o)}finally{URL.revokeObjectURL(t)}}place(){this.box.style.backgroundPosition=`${this.x*100}% ${this.y*100}%`}show(){this.on=!0,this.box.style.backgroundImage=`url("${this.url}")`,this.box.classList.toggle("loose",this.loose),this.place()}hide(){this.on=!1,this.box.classList.remove("loose"),this.box.style.backgroundPosition=""}clear(){this.hide(),this.url&&URL.revokeObjectURL(this.url),this.url=this.src=null}async jpeg(){let e=document.createElement("canvas"),t=this.src,n=Math.max(1e3/t.width,840/t.height),s=1e3/n,r=840/n;e.width=1e3,e.height=840,e.getContext("2d").drawImage(t,(t.width-s)*this.x,(t.height-r)*this.y,s,r,0,0,1e3,840);for(let a of[.84,.72,.58,.42]){let o=e.toDataURL("image/jpeg",a).split(",")[1];if(o.length<56e4)return o}throw new Error("这张照片太大了，换一张试试")}};var H0=0,yf=1,z0=2;var Mr=1,G0=2,wa=3,ai=0,gn=1,Dt=2,xs=0,Ta=1,Fn=2,_f=3,Mf=4,V0=5;var Sr=100,W0=101,q0=102,X0=103,j0=104,K0=200,Y0=201,J0=202,Z0=203,Sf=204,Ef=205,$0=206,Q0=207,em=208,tm=209,nm=210,im=211,sm=212,rm=213,am=214,_c=0,Mc=1,Sc=2,ia=3,Ec=4,wc=5,Tc=6,Ac=7,wf=0,om=1,lm=2,oi=0,Xo=1,jo=2,Ko=3,Yo=4,Jo=5,Zo=6,$o=7,nf="attached",cm="detached",Tf=300,Er=301,Aa=302,qc=303,Xc=304,pn=1e3,ii=1001,sa=1002,Kt=1003,jc=1004;var wr=1005;var zt=1006,Ra=1007;var bn=1008;var Vn=1009,Af=1010,Rf=1011,Ca=1012,Kc=1013,wi=1014,$n=1015,xn=1016,Yc=1017,Jc=1018,Tr=1020,Cf=35902,Pf=35899,Df=1021,If=1022,li=1023,ls=1026,vs=1027,Zc=1028,$c=1029,Gs=1030,Qc=1031;var eh=1033,Qo=33776,el=33777,tl=33778,nl=33779,th=35840,nh=35841,ih=35842,sh=35843,rh=36196,ah=37492,oh=37496,lh=37488,ch=37489,il=37490,hh=37491,uh=37808,fh=37809,dh=37810,ph=37811,mh=37812,gh=37813,bh=37814,xh=37815,vh=37816,yh=37817,_h=37818,Mh=37819,Sh=37820,Eh=37821,wh=36492,Th=36494,Ah=36495,Rh=36283,Ch=36284,sl=36285,Ph=36286;var hr=2300,ur=2301,vc=2302,sf=2303,rf=2400,af=2401,of=2402,hm=2500;var Lf=0,rl=1,Pa=2,um=3200;var Dh=0,fm=1,ys="",vt="srgb",Dn="srgb-linear",xo="linear",yt="srgb";var yc=7680;var dm=519,pm=512,mm=513,gm=514,Ff=515,bm=516,xm=517,Nf=518,Uf=519,Of=35044;var kf="300 es",si=2e3,ra=2001;function ax(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ox(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function aa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vm(){let i=aa("canvas");return i.style.display="block",i}var Wp={},oa=null;function vo(...i){let e="THREE."+i.shift();oa?oa("log",e,...i):console.log(e,...i)}function ym(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ze(...i){i=ym(i);let e="THREE."+i.shift();if(oa)oa("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function je(...i){i=ym(i);let e="THREE."+i.shift();if(oa)oa("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function cr(...i){let e=i.join(" ");e in Wp||(Wp[e]=!0,ze(...i))}function _m(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Mm={[_c]:_c,[Sc]:Tc,[Ec]:Ec,[ia]:wc,[Mc]:Mc,[Tc]:Sc,[Ac]:Ac,[wc]:ia},Ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qp=1234567,po=Math.PI/180,fr=180/Math.PI;function Ti(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function Bf(i,e){return(i%e+e)%e}function lx(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function cx(i,e,t){return i!==e?(t-i)/(e-i):0}function mo(i,e,t){return(1-t)*i+t*e}function hx(i,e,t,n){return mo(i,e,1-Math.exp(-t*n))}function ux(i,e=1){return e-Math.abs(Bf(i,e*2)-e)}function fx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function dx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function px(i,e){return i+Math.floor(Math.random()*(e-i+1))}function mx(i,e){return i+Math.random()*(e-i)}function gx(i){return i*(.5-Math.random())}function bx(i){i!==void 0&&(qp=i);let e=qp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function xx(i){return i*po}function vx(i){return i*fr}function yx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function _x(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Hf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Mx(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*h,o*c);break;default:ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ih(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zf(i,e){if(e.constructor===Float32Array)return i;let t=Ih(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Gf(i,e){if(e.constructor===Float32Array)return i;let t=Ih(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Da={DEG2RAD:po,RAD2DEG:fr,generateUUID:Ti,clamp:lt,euclideanModulo:Bf,mapLinear:lx,inverseLerp:cx,lerp:mo,damp:hx,pingpong:ux,smoothstep:fx,smootherstep:dx,randInt:px,randFloat:mx,randFloatSpread:gx,seededRandom:bx,degToRad:xx,radToDeg:vx,isPowerOfTwo:yx,ceilPowerOfTwo:_x,floorPowerOfTwo:Hf,setQuaternionFromProperEuler:Mx,normalize:Gf,denormalize:zf},le=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ft=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],b=r[a+3];if(u!==b||l!==f||c!==d||h!==p){let g=l*f+c*d+h*p+u*b;g<0&&(f=-f,d=-d,p=-p,b=-b,g=-g);let m=1-o;if(g<.9995){let y=Math.acos(g),_=Math.sin(y);m=Math.sin(m*y)/_,o=Math.sin(o*y)/_,l=l*m+f*o,c=c*m+d*o,h=h*m+p*o,u=u*m+b*o}else{l=l*m+f*o,c=c*m+d*o,h=h*m+p*o,u=u*m+b*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-o*d,e[t+2]=c*p+h*d+o*f-l*u,e[t+3]=h*p-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ru.copy(this).projectOnVector(e),this.sub(Ru)}reflect(e){return this.sub(Ru.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ru=new F,Xp=new Ft,Ke=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],b=s[0],g=s[3],m=s[6],y=s[1],_=s[4],v=s[7],S=s[2],w=s[5],x=s[8];return r[0]=a*b+o*y+l*S,r[3]=a*g+o*_+l*w,r[6]=a*m+o*v+l*x,r[1]=c*b+h*y+u*S,r[4]=c*g+h*_+u*w,r[7]=c*m+h*v+u*x,r[2]=f*b+d*y+p*S,r[5]=f*g+d*_+p*w,r[8]=f*m+d*v+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=t*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return e[0]=u*b,e[1]=(s*c-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=f*b,e[4]=(h*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=d*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return cr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cu.makeScale(e,t)),this}rotate(e){return cr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cu.makeRotation(-e)),this}translate(e,t){return cr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Cu=new Ke,jp=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kp=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sx(){let i={enabled:!0,workingColorSpace:Dn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===yt&&(s.r=os(s.r),s.g=os(s.g),s.b=os(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===yt&&(s.r=na(s.r),s.g=na(s.g),s.b=na(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ys?xo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Dn]:{primaries:e,whitePoint:n,transfer:xo,toXYZ:jp,fromXYZ:Kp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:e,whitePoint:n,transfer:yt,toXYZ:jp,fromXYZ:Kp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}}),i}var it=Sx();function os(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function na(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var kr,Rc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{kr===void 0&&(kr=aa("canvas")),kr.width=e.width,kr.height=e.height;let s=kr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=kr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=aa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=os(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(os(t[n]/255)*255):t[n]=os(t[n]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ex=0,la=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ex++}),this.uuid=Ti(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Pu(s[a].image)):r.push(Pu(s[a]))}else r=Pu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Pu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Rc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var wx=0,Du=new F,Gt=class i extends Ni{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ii,s=ii,r=zt,a=bn,o=li,l=Vn,c=i.DEFAULT_ANISOTROPY,h=ys){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wx++}),this.uuid=Ti(),this.name="",this.source=new la(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Du).x}get height(){return this.source.getSize(Du).y}get depth(){return this.source.getSize(Du).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pn:e.x=e.x-Math.floor(e.x);break;case ii:e.x=e.x<0?0:1;break;case sa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pn:e.y=e.y-Math.floor(e.y);break;case ii:e.y=e.y<0?0:1;break;case sa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=Tf;Gt.DEFAULT_ANISOTROPY=1;var _t=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],b=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-b)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+b)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,v=(d+1)/2,S=(m+1)/2,w=(h+f)/4,x=(u+b)/4,M=(p+g)/4;return _>v&&_>S?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=x/n):v>S?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=M/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=x/r,s=M/r),this.set(n,s,r,t),this}let y=Math.sqrt((g-p)*(g-p)+(u-b)*(u-b)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-b)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cc=class extends Ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Gt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new la(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends Cc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},yo=class extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pc=class extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Oe=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,u,f,d,p,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,d,p,b,g)}set(e,t,n,s,r,a,o,l,c,h,u,f,d,p,b,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=b,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Br.setFromMatrixColumn(e,0).length(),r=1/Br.setFromMatrixColumn(e,1).length(),a=1/Br.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,p=o*h,b=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-b*c,t[9]=-o*l,t[2]=b-f*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,b=c*u;t[0]=f+b*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=b+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,b=c*u;t[0]=f-b*o,t[4]=-a*u,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=b-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,p=o*h,b=o*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+b,t[1]=l*u,t[5]=b*c+f,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,p=o*l,b=o*c;t[0]=l*h,t[4]=b-f*u,t[8]=p*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-b*u}else if(e.order==="XZY"){let f=a*l,d=a*c,p=o*l,b=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+b,t[5]=a*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=o*h,t[10]=b*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tx,e,Ax)}lookAt(e,t,n){let s=this.elements;return jn.subVectors(e,t),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),Ds.crossVectors(n,jn),Ds.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),Ds.crossVectors(n,jn)),Ds.normalize(),Vl.crossVectors(jn,Ds),s[0]=Ds.x,s[4]=Vl.x,s[8]=jn.x,s[1]=Ds.y,s[5]=Vl.y,s[9]=jn.y,s[2]=Ds.z,s[6]=Vl.z,s[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],b=n[6],g=n[10],m=n[14],y=n[3],_=n[7],v=n[11],S=n[15],w=s[0],x=s[4],M=s[8],C=s[12],A=s[1],L=s[5],U=s[9],B=s[13],R=s[2],I=s[6],z=s[10],G=s[14],Q=s[3],W=s[7],Z=s[11],ee=s[15];return r[0]=a*w+o*A+l*R+c*Q,r[4]=a*x+o*L+l*I+c*W,r[8]=a*M+o*U+l*z+c*Z,r[12]=a*C+o*B+l*G+c*ee,r[1]=h*w+u*A+f*R+d*Q,r[5]=h*x+u*L+f*I+d*W,r[9]=h*M+u*U+f*z+d*Z,r[13]=h*C+u*B+f*G+d*ee,r[2]=p*w+b*A+g*R+m*Q,r[6]=p*x+b*L+g*I+m*W,r[10]=p*M+b*U+g*z+m*Z,r[14]=p*C+b*B+g*G+m*ee,r[3]=y*w+_*A+v*R+S*Q,r[7]=y*x+_*L+v*I+S*W,r[11]=y*M+_*U+v*z+S*Z,r[15]=y*C+_*B+v*G+S*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],b=e[7],g=e[11],m=e[15],y=l*d-c*f,_=o*d-c*u,v=o*f-l*u,S=a*d-c*h,w=a*f-l*h,x=a*u-o*h;return t*(b*y-g*_+m*v)-n*(p*y-g*S+m*w)+s*(p*_-b*S+m*x)-r*(p*v-b*w+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],b=e[13],g=e[14],m=e[15],y=t*o-n*a,_=t*l-s*a,v=t*c-r*a,S=n*l-s*o,w=n*c-r*o,x=s*c-r*l,M=h*b-u*p,C=h*g-f*p,A=h*m-d*p,L=u*g-f*b,U=u*m-d*b,B=f*m-d*g,R=y*B-_*U+v*L+S*A-w*C+x*M;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/R;return e[0]=(o*B-l*U+c*L)*I,e[1]=(s*U-n*B-r*L)*I,e[2]=(b*x-g*w+m*S)*I,e[3]=(f*w-u*x-d*S)*I,e[4]=(l*A-a*B-c*C)*I,e[5]=(t*B-s*A+r*C)*I,e[6]=(g*v-p*x-m*_)*I,e[7]=(h*x-f*v+d*_)*I,e[8]=(a*U-o*A+c*M)*I,e[9]=(n*A-t*U-r*M)*I,e[10]=(p*w-b*v+m*y)*I,e[11]=(u*v-h*w-d*y)*I,e[12]=(o*C-a*L-l*M)*I,e[13]=(t*L-n*C+s*M)*I,e[14]=(b*_-p*S-g*y)*I,e[15]=(h*S-u*_+f*y)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,b=a*h,g=a*u,m=o*u,y=l*c,_=l*h,v=l*u,S=n.x,w=n.y,x=n.z;return s[0]=(1-(b+m))*S,s[1]=(d+v)*S,s[2]=(p-_)*S,s[3]=0,s[4]=(d-v)*w,s[5]=(1-(f+m))*w,s[6]=(g+y)*w,s[7]=0,s[8]=(p+_)*x,s[9]=(g-y)*x,s[10]=(1-(f+b))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Br.set(s[0],s[1],s[2]).length(),o=Br.set(s[4],s[5],s[6]).length(),l=Br.set(s[8],s[9],s[10]).length();r<0&&(a=-a),yi.copy(this);let c=1/a,h=1/o,u=1/l;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=h,yi.elements[5]*=h,yi.elements[6]*=h,yi.elements[8]*=u,yi.elements[9]*=u,yi.elements[10]*=u,t.setFromRotationMatrix(yi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=si,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,b;if(l)p=r/(a-r),b=a*r/(a-r);else if(o===si)p=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===ra)p=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=si,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,b;if(l)p=1/(a-r),b=a/(a-r);else if(o===si)p=-2/(a-r),b=-(a+r)/(a-r);else if(o===ra)p=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Br=new F,yi=new Oe,Tx=new F(0,0,0),Ax=new F(1,1,1),Ds=new F,Vl=new F,jn=new F,Yp=new Oe,Jp=new Ft,Bn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jp.setFromEuler(this),this.setFromQuaternion(Jp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var ca=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rx=0,Zp=new F,Hr=new Ft,es=new Oe,Wl=new F,eo=new F,Cx=new F,Px=new Ft,$p=new F(1,0,0),Qp=new F(0,1,0),e0=new F(0,0,1),t0={type:"added"},Dx={type:"removed"},zr={type:"childadded",child:null},Iu={type:"childremoved",child:null},Ot=class i extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=Ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Bn,n=new Ft,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Oe},normalMatrix:{value:new Ke}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.multiply(Hr),this}rotateOnWorldAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.premultiply(Hr),this}rotateX(e){return this.rotateOnAxis($p,e)}rotateY(e){return this.rotateOnAxis(Qp,e)}rotateZ(e){return this.rotateOnAxis(e0,e)}translateOnAxis(e,t){return Zp.copy(e).applyQuaternion(this.quaternion),this.position.add(Zp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($p,e)}translateY(e){return this.translateOnAxis(Qp,e)}translateZ(e){return this.translateOnAxis(e0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wl.copy(e):Wl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?es.lookAt(eo,Wl,this.up):es.lookAt(Wl,eo,this.up),this.quaternion.setFromRotationMatrix(es),s&&(es.extractRotation(s.matrixWorld),Hr.setFromRotationMatrix(es),this.quaternion.premultiply(Hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(t0),zr.child=e,this.dispatchEvent(zr),zr.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dx),Iu.child=e,this.dispatchEvent(Iu),Iu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),es.multiply(e.parent.matrixWorld)),e.applyMatrix4(es),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(t0),zr.child=e,this.dispatchEvent(zr),zr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,e,Cx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,Px,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ot.DEFAULT_UP=new F(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $e=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ix={type:"move"},ha=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),m=this._getHandJoint(c,b);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ix)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Sm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Is={h:0,s:0,l:0},ql={h:0,s:0,l:0};function Lu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=Bf(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Lu(a,r,e+1/3),this.g=Lu(a,r,e),this.b=Lu(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=vt){function n(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let n=Sm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=os(e.r),this.g=os(e.g),this.b=os(e.b),this}copyLinearToSRGB(e){return this.r=na(e.r),this.g=na(e.g),this.b=na(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return it.workingToColorSpace(Sn.copy(this),e),Math.round(lt(Sn.r*255,0,255))*65536+Math.round(lt(Sn.g*255,0,255))*256+Math.round(lt(Sn.b*255,0,255))}getHexString(e=vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Sn.copy(this),t);let n=Sn.r,s=Sn.g,r=Sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=vt){it.workingToColorSpace(Sn.copy(this),e);let t=Sn.r,n=Sn.g,s=Sn.b;return e!==vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Is),this.setHSL(Is.h+e,Is.s+t,Is.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Is),e.getHSL(ql);let n=mo(Is.h,ql.h,t),s=mo(Is.s,ql.s,t),r=mo(Is.l,ql.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new Ce;Ce.NAMES=Sm;var _o=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ce(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Mo=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_i=new F,ts=new F,Fu=new F,ns=new F,Gr=new F,Vr=new F,n0=new F,Nu=new F,Uu=new F,Ou=new F,ku=new _t,Bu=new _t,Hu=new _t,as=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),_i.subVectors(e,t),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){_i.subVectors(s,t),ts.subVectors(n,t),Fu.subVectors(e,t);let a=_i.dot(_i),o=_i.dot(ts),l=_i.dot(Fu),c=ts.dot(ts),h=ts.dot(Fu),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ns)===null?!1:ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ns)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ns.x),l.addScaledVector(a,ns.y),l.addScaledVector(o,ns.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ku.setScalar(0),Bu.setScalar(0),Hu.setScalar(0),ku.fromBufferAttribute(e,t),Bu.fromBufferAttribute(e,n),Hu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ku,r.x),a.addScaledVector(Bu,r.y),a.addScaledVector(Hu,r.z),a}static isFrontFacing(e,t,n,s){return _i.subVectors(n,t),ts.subVectors(e,t),_i.cross(ts).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),_i.cross(ts).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Gr.subVectors(s,n),Vr.subVectors(r,n),Nu.subVectors(e,n);let l=Gr.dot(Nu),c=Vr.dot(Nu);if(l<=0&&c<=0)return t.copy(n);Uu.subVectors(e,s);let h=Gr.dot(Uu),u=Vr.dot(Uu);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Gr,a);Ou.subVectors(e,r);let d=Gr.dot(Ou),p=Vr.dot(Ou);if(p>=0&&d<=p)return t.copy(r);let b=d*c-l*p;if(b<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Vr,o);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return n0.subVectors(r,s),o=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(n0,o);let m=1/(g+b+f);return a=b*m,o=f*m,t.copy(n).addScaledVector(Gr,a).addScaledVector(Vr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},En=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Mi):Mi.fromBufferAttribute(r,a),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xl.copy(n.boundingBox)),Xl.applyMatrix4(e.matrixWorld),this.union(Xl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(to),jl.subVectors(this.max,to),Wr.subVectors(e.a,to),qr.subVectors(e.b,to),Xr.subVectors(e.c,to),Ls.subVectors(qr,Wr),Fs.subVectors(Xr,qr),sr.subVectors(Wr,Xr);let t=[0,-Ls.z,Ls.y,0,-Fs.z,Fs.y,0,-sr.z,sr.y,Ls.z,0,-Ls.x,Fs.z,0,-Fs.x,sr.z,0,-sr.x,-Ls.y,Ls.x,0,-Fs.y,Fs.x,0,-sr.y,sr.x,0];return!zu(t,Wr,qr,Xr,jl)||(t=[1,0,0,0,1,0,0,0,1],!zu(t,Wr,qr,Xr,jl))?!1:(Kl.crossVectors(Ls,Fs),t=[Kl.x,Kl.y,Kl.z],zu(t,Wr,qr,Xr,jl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(is),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},is=[new F,new F,new F,new F,new F,new F,new F,new F],Mi=new F,Xl=new En,Wr=new F,qr=new F,Xr=new F,Ls=new F,Fs=new F,sr=new F,to=new F,jl=new F,Kl=new F,rr=new F;function zu(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){rr.fromArray(i,r);let o=s.x*Math.abs(rr.x)+s.y*Math.abs(rr.y)+s.z*Math.abs(rr.z),l=e.dot(rr),c=t.dot(rr),h=n.dot(rr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Zt=new F,Yl=new le,Lx=0,ct=class extends Ni{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Of,this.updateRanges=[],this.gpuType=$n,this.version=0,this._normalizationScale=e!==void 0?Ih(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yl.fromBufferAttribute(this,t),Yl.applyMatrix3(e),this.setXY(t,Yl.x,Yl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gf(e,this.array)}};var So=class extends ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Eo=class extends ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var He=class extends ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},Fx=new En,no=new F,Gu=new F,Hn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Fx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;no.subVectors(e,this.center);let t=no.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(no,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(no.copy(e.center).add(Gu)),this.expandByPoint(no.copy(e.center).sub(Gu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Nx=0,ni=new Oe,Vu=new Ot,jr=new F,Kn=new En,io=new En,cn=new F,tt=class i extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=Ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ax(e)?Eo:So)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,n){return ni.makeTranslation(e,t,n),this.applyMatrix4(ni),this}scale(e,t,n){return ni.makeScale(e,t,n),this.applyMatrix4(ni),this}lookAt(e){return Vu.lookAt(e),Vu.updateMatrix(),this.applyMatrix4(Vu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new He(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];io.setFromBufferAttribute(o),this.morphTargetsRelative?(cn.addVectors(Kn.min,io.min),Kn.expandByPoint(cn),cn.addVectors(Kn.max,io.max),Kn.expandByPoint(cn)):(Kn.expandByPoint(io.min),Kn.expandByPoint(io.max))}Kn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)cn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(cn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)cn.fromBufferAttribute(o,c),l&&(jr.fromBufferAttribute(e,c),cn.add(jr)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ct(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new F,l[C]=new F;let h=new F,u=new F,f=new F,d=new le,p=new le,b=new le,g=new F,m=new F;function y(C,A,L){c[C]=c[A]=c[L]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,L),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),b.fromBufferAttribute(r,L),u.sub(h),f.sub(h),p.sub(d),b.sub(d);let U=1/(p.x*b.y-b.x*p.y);isFinite(U)&&(g.copy(u).multiplyScalar(b.y).addScaledVector(f,-p.y).multiplyScalar(U),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-b.x).multiplyScalar(U),o[C].add(g),o[A].add(g),o[L].add(g),l[C].add(m),l[A].add(m),l[L].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,A=_.length;C<A;++C){let L=_[C],U=L.start,B=L.count;for(let R=U,I=U+B;R<I;R+=3)y(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let v=new F,S=new F,w=new F,x=new F;function M(C){w.fromBufferAttribute(s,C),x.copy(w);let A=o[C];v.copy(A),v.sub(w.multiplyScalar(w.dot(A))).normalize(),S.crossVectors(x,A);let U=S.dot(l[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,U)}for(let C=0,A=n.count;C<A;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),b=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let b=0,g=l.length;b<g;b++){o.isInterleavedBufferAttribute?d=l[b]*o.data.stride+o.offset:d=l[b]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new ct(f,h,u)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},dr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Of,this.updateRanges=[],this.version=0,this.uuid=Ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=i0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=i0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function i0(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ti()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Pn=new F,Os=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Ih(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix4(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.applyNormalMatrix(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pn.fromBufferAttribute(this,t),Pn.transformDirection(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){vo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){vo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gf(e,this.data.array)}},Wu=new F,Ux=new F,Ox=new Ke,Si=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Wu.subVectors(n,t).cross(Ux.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Wu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ox.getNormalMatrix(e),s=this.coplanarPoint(Wu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},kx=0,In=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kx++}),this.uuid=Ti(),this.name="",this.type="Material",this.blending=Ta,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sf,this.blendDst=Ef,this.blendEquation=Sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=ia,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yc,this.stencilZFail=yc,this.stencilZPass=yc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Si().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},pr=class extends In{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Kr,so=new F,Yr=new F,Jr=new F,Zr=new le,ro=new le,Em=new Oe,Jl=new F,ao=new F,Zl=new F,s0=new le,qu=new le,r0=new le,ua=class extends Ot{constructor(e=new pr){if(super(),this.isSprite=!0,this.type="Sprite",Kr===void 0){Kr=new tt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new dr(t,5);Kr.setIndex([0,1,2,0,2,3]),Kr.setAttribute("position",new Os(n,3,0,!1)),Kr.setAttribute("uv",new Os(n,2,3,!1))}this.geometry=Kr,this.material=e,this.center=new le(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yr.setFromMatrixScale(this.matrixWorld),Em.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Jr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yr.multiplyScalar(-Jr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;$l(Jl.set(-.5,-.5,0),Jr,a,Yr,s,r),$l(ao.set(.5,-.5,0),Jr,a,Yr,s,r),$l(Zl.set(.5,.5,0),Jr,a,Yr,s,r),s0.set(0,0),qu.set(1,0),r0.set(1,1);let o=e.ray.intersectTriangle(Jl,ao,Zl,!1,so);if(o===null&&($l(ao.set(-.5,.5,0),Jr,a,Yr,s,r),qu.set(0,1),o=e.ray.intersectTriangle(Jl,Zl,ao,!1,so),o===null))return;let l=e.ray.origin.distanceTo(so);l<e.near||l>e.far||t.push({distance:l,point:so.clone(),uv:as.getInterpolation(so,Jl,ao,Zl,s0,qu,r0,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function $l(i,e,t,n,s,r){Zr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ro.x=r*Zr.x-s*Zr.y,ro.y=s*Zr.x+r*Zr.y):ro.copy(Zr),i.copy(e),i.x+=ro.x,i.y+=ro.y,i.applyMatrix4(Em)}var ss=new F,Xu=new F,Ql=new F,ec=new F,ks=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ss)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ss.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ss.copy(this.origin).addScaledVector(this.direction,t),ss.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Xu.copy(e).add(t).multiplyScalar(.5),Ql.copy(t).sub(e).normalize(),ec.copy(this.origin).sub(Xu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ql),o=ec.dot(this.direction),l=-ec.dot(Ql),c=ec.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let b=1/h;u*=b,f*=b,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xu).addScaledVector(Ql,f),d}intersectSphere(e,t){if(e.radius<0)return null;ss.subVectors(e.center,this.origin);let n=ss.dot(this.direction),s=ss.dot(ss)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ss)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,p=t.x-a.x,b=t.y-a.y,g=t.z-a.z,m=n.x-a.x,y=n.y-a.y,_=n.z-a.z,v=Math.abs(l),S=Math.abs(c),w=Math.abs(h),x,M,C,A,L,U,B,R,I,z,G,Q;if(v>=S&&v>=w?(C=l,U=u,I=p,Q=m,l>=0?(x=c,M=h,A=f,L=d,B=b,R=g,z=y,G=_):(x=h,M=c,A=d,L=f,B=g,R=b,z=_,G=y)):S>=w?(C=c,U=f,I=b,Q=y,c>=0?(x=h,M=l,A=d,L=u,B=g,R=p,z=_,G=m):(x=l,M=h,A=u,L=d,B=p,R=g,z=m,G=_)):(C=h,U=d,I=g,Q=_,h>=0?(x=l,M=c,A=u,L=f,B=p,R=b,z=m,G=y):(x=c,M=l,A=f,L=u,B=b,R=p,z=y,G=m)),C===0)return null;let W=x/C,Z=M/C,ee=1/C,Te=A-W*U,Le=L-Z*U,P=B-W*I,N=R-Z*I,V=z-W*Q,K=G-Z*Q,X=V*N-K*P,ne=Te*K-Le*V,ue=P*Le-N*Te;if(s){if(X<0||ne<0||ue<0)return null}else if((X<0||ne<0||ue<0)&&(X>0||ne>0||ue>0))return null;let ce=X+ne+ue;if(ce===0)return null;let fe=ee*(X*U+ne*I+ue*Q);return(ce>0?fe<0:fe>0)?null:this.at(fe/ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nt=class extends In{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=wf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},a0=new Oe,ar=new ks,tc=new Hn,o0=new F,nc=new F,ic=new F,sc=new F,ju=new F,rc=new F,l0=new F,ac=new F,Xe=class extends Ot{constructor(e=new tt,t=new Nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){rc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(ju.fromBufferAttribute(u,e),a?rc.addScaledVector(ju,h):rc.addScaledVector(ju.sub(t),h))}t.add(rc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tc.copy(n.boundingSphere),tc.applyMatrix4(r),ar.copy(e.ray).recast(e.near),!(tc.containsPoint(ar.origin)===!1&&(ar.intersectSphere(tc,o0)===null||ar.origin.distanceToSquared(o0)>(e.far-e.near)**2))&&(a0.copy(r).invert(),ar.copy(e.ray).applyMatrix4(a0),!(n.boundingBox!==null&&ar.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ar)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,b=f.length;p<b;p++){let g=f[p],m=a[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,S=_;v<S;v+=3){let w=o.getX(v),x=o.getX(v+1),M=o.getX(v+2);s=oc(this,m,e,n,c,h,u,w,x,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let g=p,m=b;g<m;g+=3){let y=o.getX(g),_=o.getX(g+1),v=o.getX(g+2);s=oc(this,a,e,n,c,h,u,y,_,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,b=f.length;p<b;p++){let g=f[p],m=a[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,S=_;v<S;v+=3){let w=v,x=v+1,M=v+2;s=oc(this,m,e,n,c,h,u,w,x,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),b=Math.min(l.count,d.start+d.count);for(let g=p,m=b;g<m;g+=3){let y=g,_=g+1,v=g+2;s=oc(this,a,e,n,c,h,u,y,_,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Bx(i,e,t,n,s,r,a,o){let l;if(e.side===gn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ai,o),l===null)return null;ac.copy(o),ac.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ac);return c<t.near||c>t.far?null:{distance:c,point:ac.clone(),object:i}}function oc(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,nc),i.getVertexPosition(l,ic),i.getVertexPosition(c,sc);let h=Bx(i,e,t,n,nc,ic,sc,l0);if(h){let u=new F;as.getBarycoord(l0,nc,ic,sc,u),s&&(h.uv=as.getInterpolatedAttribute(s,o,l,c,u,new le)),r&&(h.uv1=as.getInterpolatedAttribute(r,o,l,c,u,new le)),a&&(h.normal=as.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new F,materialIndex:0};as.getNormal(nc,ic,sc,f.normal),h.face=f,h.barycoord=u}return h}var oo=new _t,c0=new _t,h0=new _t,Hx=new _t,u0=new Oe,lc=new F,Ku=new Hn,f0=new Oe,Yu=new ks,wo=class extends Xe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nf,this.bindMatrix=new Oe,this.bindMatrixInverse=new Oe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new En),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,lc),this.boundingBox.expandByPoint(lc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Hn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,lc),this.boundingSphere.expandByPoint(lc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ku.copy(this.boundingSphere),Ku.applyMatrix4(s),e.ray.intersectsSphere(Ku)!==!1&&(f0.copy(s).invert(),Yu.copy(e.ray).applyMatrix4(f0),!(this.boundingBox!==null&&Yu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Yu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new _t,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===nf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cm?this.bindMatrixInverse.copy(this.bindMatrix).invert():ze("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;c0.fromBufferAttribute(s.attributes.skinIndex,e),h0.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(oo.copy(t),t.set(0,0,0,0)):(oo.set(t.x,t.y,t.z,1),t.set(0,0,0)),oo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=h0.getComponent(r);if(a!==0){let o=c0.getComponent(r);u0.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Hx.copy(oo).applyMatrix4(u0),a)}}return t.isVector4&&(t.w=oo.w),t.applyMatrix4(this.bindMatrixInverse)}},fa=class extends Ot{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ui=class extends Gt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Kt,h=Kt,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},d0=new Oe,zx=new Oe,To=class i{constructor(e=[],t=[]){this.uuid=Ti(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ze("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Oe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Oe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:zx;d0.multiplyMatrices(o,t[r]),d0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ui(t,e,e,li,$n);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(ze("Skeleton: No bone found with UUID:",r),a=new fa),this.bones.push(a),this.boneInverses.push(new Oe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Oi=class extends ct{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},$r=new Oe,p0=new Oe,cc=[],m0=new En,Gx=new Oe,lo=new Xe,co=new Hn,mn=class extends Xe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Oi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Gx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new En),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$r),m0.copy(e.boundingBox).applyMatrix4($r),this.boundingBox.union(m0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$r),co.copy(e.boundingSphere).applyMatrix4($r),this.boundingSphere.union(co)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(lo.geometry=this.geometry,lo.material=this.material,lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),co.copy(this.boundingSphere),co.applyMatrix4(n),e.ray.intersectsSphere(co)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$r),p0.multiplyMatrices(n,$r),lo.matrixWorld=p0,lo.raycast(e,cc);for(let a=0,o=cc.length;a<o;a++){let l=cc[a];l.instanceId=r,l.object=this,t.push(l)}cc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Oi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ui(new Float32Array(s*this.count),s,this.count,Zc,$n));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},or=new Hn,Vx=new le(.5,.5),hc=new F,Bs=class{constructor(e=new Si,t=new Si,n=new Si,s=new Si,r=new Si,a=new Si){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=si,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],b=r[9],g=r[10],m=r[11],y=r[12],_=r[13],v=r[14],S=r[15];if(s[0].setComponents(c-a,d-h,m-p,S-y).normalize(),s[1].setComponents(c+a,d+h,m+p,S+y).normalize(),s[2].setComponents(c+o,d+u,m+b,S+_).normalize(),s[3].setComponents(c-o,d-u,m-b,S-_).normalize(),n)s[4].setComponents(l,f,g,v).normalize(),s[5].setComponents(c-l,d-f,m-g,S-v).normalize();else if(s[4].setComponents(c-l,d-f,m-g,S-v).normalize(),t===si)s[5].setComponents(c+l,d+f,m+g,S+v).normalize();else if(t===ra)s[5].setComponents(l,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),or.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(e){or.center.set(0,0,0);let t=Vx.distanceTo(e.center);return or.radius=.7071067811865476+t,or.applyMatrix4(e.matrixWorld),this.intersectsSphere(or)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(hc.x=s.normal.x>0?e.max.x:e.min.x,hc.y=s.normal.y>0?e.max.y:e.min.y,hc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(hc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},g0=new Oe,Dc=class i{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];g0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Bs),n[s].setFromProjectionMatrix(g0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Bs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var da=class extends In{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ic=new F,Lc=new F,b0=new Oe,ho=new ks,uc=new Hn,Ju=new F,x0=new F,mr=class extends Ot{constructor(e=new tt,t=new da){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ic.fromBufferAttribute(t,s-1),Lc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ic.distanceTo(Lc);e.setAttribute("lineDistance",new He(n,1))}else ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uc.copy(n.boundingSphere),uc.applyMatrix4(s),uc.radius+=r,e.ray.intersectsSphere(uc)===!1)return;b0.copy(s).invert(),ho.copy(e.ray).applyMatrix4(b0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let b=d,g=p-1;b<g;b+=c){let m=h.getX(b),y=h.getX(b+1),_=fc(this,e,ho,l,m,y,b);_&&t.push(_)}if(this.isLineLoop){let b=h.getX(p-1),g=h.getX(d),m=fc(this,e,ho,l,b,g,p-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let b=d,g=p-1;b<g;b+=c){let m=fc(this,e,ho,l,b,b+1,b);m&&t.push(m)}if(this.isLineLoop){let b=fc(this,e,ho,l,p-1,d,p-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function fc(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Ic.fromBufferAttribute(o,s),Lc.fromBufferAttribute(o,r),t.distanceSqToSegment(Ic,Lc,Ju,x0)>n)return;Ju.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ju);if(!(c<e.near||c>e.far))return{distance:c,point:x0.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var v0=new F,y0=new F,pa=class extends mr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)v0.fromBufferAttribute(t,s),y0.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+v0.distanceTo(y0);e.setAttribute("lineDistance",new He(n,1))}else ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ao=class extends mr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ma=class extends In{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_0=new Oe,lf=new ks,dc=new Hn,pc=new F,zn=class extends Ot{constructor(e=new tt,t=new ma){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dc.copy(n.boundingSphere),dc.applyMatrix4(s),dc.radius+=r,e.ray.intersectsSphere(dc)===!1)return;_0.copy(s).invert(),lf.copy(e.ray).applyMatrix4(_0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,b=d;p<b;p++){let g=c.getX(p);pc.fromBufferAttribute(u,g),M0(pc,g,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,b=d;p<b;p++)pc.fromBufferAttribute(u,p),M0(pc,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function M0(i,e,t,n,s,r,a){let o=lf.distanceSqToPoint(i);if(o<t){let l=new F;lf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ro=class extends Gt{constructor(e=[],t=Er,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yn=class extends Gt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var cs=class extends Gt{constructor(e,t,n=wi,s,r,a,o=Kt,l=Kt,c,h=ls,u=1){if(h!==ls&&h!==vs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new la(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Co=class extends cs{constructor(e,t=wi,n=Er,s,r,a=Kt,o=Kt,l,c=ls){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Po=class extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ei=class i extends tt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(u,2));function p(b,g,m,y,_,v,S,w,x,M,C){let A=v/x,L=S/M,U=v/2,B=S/2,R=w/2,I=x+1,z=M+1,G=0,Q=0,W=new F;for(let Z=0;Z<z;Z++){let ee=Z*L-B;for(let Te=0;Te<I;Te++){let Le=Te*A-U;W[b]=Le*y,W[g]=ee*_,W[m]=R,c.push(W.x,W.y,W.z),W[b]=0,W[g]=0,W[m]=w>0?1:-1,h.push(W.x,W.y,W.z),u.push(Te/x),u.push(1-Z/M),G+=1}}for(let Z=0;Z<M;Z++)for(let ee=0;ee<x;ee++){let Te=f+ee+I*Z,Le=f+ee+I*(Z+1),P=f+(ee+1)+I*(Z+1),N=f+(ee+1)+I*Z;l.push(Te,Le,N),l.push(Le,P,N),Q+=6}o.addGroup(d,Q,C),d+=Q,f+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Yt=class i extends tt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,b=[],g=n/2,m=0;y(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new He(u,3)),this.setAttribute("normal",new He(f,3)),this.setAttribute("uv",new He(d,2));function y(){let v=new F,S=new F,w=0,x=(t-e)/n;for(let M=0;M<=r;M++){let C=[],A=M/r,L=A*(t-e)+e;for(let U=0;U<=s;U++){let B=U/s,R=B*l+o,I=Math.sin(R),z=Math.cos(R);S.x=L*I,S.y=-A*n+g,S.z=L*z,u.push(S.x,S.y,S.z),v.set(I,x,z).normalize(),f.push(v.x,v.y,v.z),d.push(B,1-A),C.push(p++)}b.push(C)}for(let M=0;M<s;M++)for(let C=0;C<r;C++){let A=b[C][M],L=b[C+1][M],U=b[C+1][M+1],B=b[C][M+1];(e>0||C!==0)&&(h.push(A,L,B),w+=3),(t>0||C!==r-1)&&(h.push(L,U,B),w+=3)}c.addGroup(m,w,0),m+=w}function _(v){let S=p,w=new le,x=new F,M=0,C=v===!0?e:t,A=v===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,g*A,0),f.push(0,A,0),d.push(.5,.5),p++;let L=p;for(let U=0;U<=s;U++){let R=U/s*l+o,I=Math.cos(R),z=Math.sin(R);x.x=C*z,x.y=g*A,x.z=C*I,u.push(x.x,x.y,x.z),f.push(0,A,0),w.x=I*.5+.5,w.y=z*.5*A+.5,d.push(w.x,w.y),p++}for(let U=0;U<s;U++){let B=S+U,R=L+U;v===!0?h.push(R,R+1,B):h.push(R+1,R,B),M+=3}c.addGroup(m,M,v===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ga=class i extends Yt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new le:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new Oe;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(lt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(lt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ba=class extends Jn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new le){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Fc=class extends ba{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Vf(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var S0=new F,E0=new F,Zu=new Vf,$u=new Vf,Qu=new Vf,ki=class extends Jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(E0.subVectors(s[0],s[1]).add(s[0]),c=E0);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(S0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=S0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),b=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);b<1e-4&&(b=1),p<1e-4&&(p=b),g<1e-4&&(g=b),Zu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,b,g),$u.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,b,g),Qu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,b,g)}else this.curveType==="catmullrom"&&(Zu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),$u.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Qu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Zu.calc(l),$u.calc(l),Qu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function w0(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Wx(i,e){let t=1-i;return t*t*e}function qx(i,e){return 2*(1-i)*i*e}function Xx(i,e){return i*i*e}function go(i,e,t,n){return Wx(i,e)+qx(i,t)+Xx(i,n)}function jx(i,e){let t=1-i;return t*t*t*e}function Kx(i,e){let t=1-i;return 3*t*t*i*e}function Yx(i,e){return 3*(1-i)*i*i*e}function Jx(i,e){return i*i*i*e}function bo(i,e,t,n,s){return jx(i,e)+Kx(i,t)+Yx(i,n)+Jx(i,s)}var Do=class extends Jn{constructor(e=new le,t=new le,n=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(bo(e,s.x,r.x,a.x,o.x),bo(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Io=class extends Jn{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(bo(e,s.x,r.x,a.x,o.x),bo(e,s.y,r.y,a.y,o.y),bo(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lo=class extends Jn{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fo=class extends Jn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},No=class extends Jn{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(go(e,s.x,r.x,a.x),go(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nc=class extends Jn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(go(e,s.x,r.x,a.x),go(e,s.y,r.y,a.y),go(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uo=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(w0(o,l.x,c.x,h.x,u.x),w0(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new le().fromArray(s))}return this}},cf=Object.freeze({__proto__:null,ArcCurve:Fc,CatmullRomCurve3:ki,CubicBezierCurve:Do,CubicBezierCurve3:Io,EllipseCurve:ba,LineCurve:Lo,LineCurve3:Fo,QuadraticBezierCurve:No,QuadraticBezierCurve3:Nc,SplineCurve:Uo}),Oo=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new cf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},xa=class extends Oo{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Lo(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new No(this.currentPoint.clone(),new le(e,t),new le(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Do(this.currentPoint.clone(),new le(e,t),new le(n,s),new le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Uo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new ba(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},hs=class extends xa{constructor(e){super(e),this.uuid=Ti(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new xa().fromJSON(s))}return this}};function Zx(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=wm(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=nv(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ko(r,a,t,o,l,c,0),a}function wm(i,e,t,n,s){let r;if(s===dv(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=T0(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=T0(a/n|0,i[a],i[a+1],r);return r&&va(r,r.next)&&(Ho(r),r=r.next),r}function gr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(va(t,t.next)||Ht(t.prev,t,t.next)===0)){if(Ho(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ko(i,e,t,n,s,r,a){if(!i)return;!a&&r&&ov(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Qx(i,n,s,r):$x(i)){e.push(l.i,i.i,c.i),Ho(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=ev(gr(i),e),ko(i,e,t,n,s,r,2)):a===2&&tv(i,e,t,n,s,r):ko(gr(i),e,t,n,s,r,1);break}}}function $x(i){let e=i.prev,t=i,n=i.next;if(Ht(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&uo(s,o,r,l,a,c,p.x,p.y)&&Ht(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Qx(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Ht(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),b=Math.max(o,l,c),g=Math.max(h,u,f),m=hf(d,p,e,t,n),y=hf(b,g,e,t,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=m&&v&&v.z<=y;){if(_.x>=d&&_.x<=b&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&uo(o,h,l,u,c,f,_.x,_.y)&&Ht(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=b&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&uo(o,h,l,u,c,f,v.x,v.y)&&Ht(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=b&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&uo(o,h,l,u,c,f,_.x,_.y)&&Ht(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=b&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&uo(o,h,l,u,c,f,v.x,v.y)&&Ht(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function ev(i,e){let t=i;do{let n=t.prev,s=t.next.next;!va(n,s)&&Am(n,t,t.next,s)&&Bo(n,s)&&Bo(s,n)&&(e.push(n.i,t.i,s.i),Ho(t),Ho(t.next),t=i=s),t=t.next}while(t!==i);return gr(t)}function tv(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&hv(a,o)){let l=Rm(a,o);a=gr(a,a.next),l=gr(l,l.next),ko(a,e,t,n,s,r,0),ko(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function nv(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=wm(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(cv(c))}s.sort(iv);for(let r=0;r<s.length;r++)t=sv(s[r],t);return t}function iv(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function sv(i,e){let t=rv(i,e);if(!t)return e;let n=Rm(t,i);return gr(n,n.next),gr(t,t.next)}function rv(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(va(i,t))return t;do{if(va(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Tm(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Bo(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&av(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function av(i,e){return Ht(i.prev,i,e.prev)<0&&Ht(e.next,i,i.next)<0}function ov(i,e,t,n){let s=i;do s.z===0&&(s.z=hf(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,lv(s)}function lv(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function hf(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function cv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Tm(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function uo(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Tm(i,e,t,n,s,r,a,o)}function hv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!uv(i,e)&&(Bo(i,e)&&Bo(e,i)&&fv(i,e)&&(Ht(i.prev,i,e.prev)||Ht(i,e.prev,e))||va(i,e)&&Ht(i.prev,i,i.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function va(i,e){return i.x===e.x&&i.y===e.y}function Am(i,e,t,n){let s=gc(Ht(i,e,t)),r=gc(Ht(i,e,n)),a=gc(Ht(t,n,i)),o=gc(Ht(t,n,e));return!!(s!==r&&a!==o||s===0&&mc(i,t,e)||r===0&&mc(i,n,e)||a===0&&mc(t,i,n)||o===0&&mc(t,e,n))}function mc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function gc(i){return i>0?1:i<0?-1:0}function uv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Am(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Bo(i,e){return Ht(i.prev,i,i.next)<0?Ht(i,e,i.next)>=0&&Ht(i,i.prev,e)>=0:Ht(i,e,i.prev)<0||Ht(i,i.next,e)<0}function fv(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Rm(i,e){let t=uf(i.i,i.x,i.y),n=uf(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function T0(i,e,t,n){let s=uf(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ho(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function uf(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function dv(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ff=class{static triangulate(e,t,n=2){return Zx(e,t,n)}},lr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];A0(e),R0(n,e);let a=e.length;t.forEach(A0);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,R0(n,t[l]);let o=ff.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function A0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function R0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Hs=class i extends tt{constructor(e=new hs([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new He(s,3)),this.setAttribute("uv",new He(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:pv,_,v=!1,S,w,x,M;if(m){_=m.getSpacedPoints(h),v=!0,f=!1;let J=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(h,J),w=new F,x=new F,M=new F}f||(g=0,d=0,p=0,b=0);let C=o.extractPoints(c),A=C.shape,L=C.holes;if(!lr.isClockWise(A)){A=A.reverse();for(let J=0,he=L.length;J<he;J++){let oe=L[J];lr.isClockWise(oe)&&(L[J]=oe.reverse())}}function B(J){let oe=10000000000000001e-36,ge=J[0];for(let pe=1;pe<=J.length;pe++){let Ze=pe%J.length,ke=J[Ze],st=ke.x-ge.x,ot=ke.y-ge.y,pt=st*st+ot*ot,H=Math.max(Math.abs(ke.x),Math.abs(ke.y),Math.abs(ge.x),Math.abs(ge.y)),It=oe*H*H;if(pt<=It){J.splice(Ze,1),pe--;continue}ge=ke}}B(A),L.forEach(B);let R=L.length,I=A;for(let J=0;J<R;J++){let he=L[J];A=A.concat(he)}function z(J,he,oe){return he||je("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(he,oe)}let G=A.length;function Q(J,he,oe){let ge,pe,Ze,ke=J.x-he.x,st=J.y-he.y,ot=oe.x-J.x,pt=oe.y-J.y,H=ke*ke+st*st,It=ke*pt-st*ot;if(Math.abs(It)>Number.EPSILON){let Qe=Math.sqrt(H),Et=Math.sqrt(ot*ot+pt*pt),_e=he.x-st/Qe,Xt=he.y+ke/Qe,qe=oe.x-pt/Et,Ye=oe.y+ot/Et,D=((qe-_e)*pt-(Ye-Xt)*ot)/(ke*pt-st*ot);ge=_e+ke*D-J.x,pe=Xt+st*D-J.y;let E=ge*ge+pe*pe;if(E<=2)return new le(ge,pe);Ze=Math.sqrt(E/2)}else{let Qe=!1;ke>Number.EPSILON?ot>Number.EPSILON&&(Qe=!0):ke<-Number.EPSILON?ot<-Number.EPSILON&&(Qe=!0):Math.sign(st)===Math.sign(pt)&&(Qe=!0),Qe?(ge=-st,pe=ke,Ze=Math.sqrt(H)):(ge=ke,pe=st,Ze=Math.sqrt(H/2))}return new le(ge/Ze,pe/Ze)}let W=[];for(let J=0,he=I.length,oe=he-1,ge=J+1;J<he;J++,oe++,ge++)oe===he&&(oe=0),ge===he&&(ge=0),W[J]=Q(I[J],I[oe],I[ge]);let Z=[],ee,Te=W.concat();for(let J=0,he=R;J<he;J++){let oe=L[J];ee=[];for(let ge=0,pe=oe.length,Ze=pe-1,ke=ge+1;ge<pe;ge++,Ze++,ke++)Ze===pe&&(Ze=0),ke===pe&&(ke=0),ee[ge]=Q(oe[ge],oe[Ze],oe[ke]);Z.push(ee),Te=Te.concat(ee)}let Le;if(g===0)Le=lr.triangulateShape(I,L);else{let J=[],he=[];for(let oe=0;oe<g;oe++){let ge=oe/g,pe=d*Math.cos(ge*Math.PI/2),Ze=p*Math.sin(ge*Math.PI/2)+b;for(let ke=0,st=I.length;ke<st;ke++){let ot=z(I[ke],W[ke],Ze);ne(ot.x,ot.y,-pe),ge===0&&J.push(ot)}for(let ke=0,st=R;ke<st;ke++){let ot=L[ke];ee=Z[ke];let pt=[];for(let H=0,It=ot.length;H<It;H++){let Qe=z(ot[H],ee[H],Ze);ne(Qe.x,Qe.y,-pe),ge===0&&pt.push(Qe)}ge===0&&he.push(pt)}}Le=lr.triangulateShape(J,he)}let P=Le.length,N=p+b;for(let J=0;J<G;J++){let he=f?z(A[J],Te[J],N):A[J];v?(x.copy(S.normals[0]).multiplyScalar(he.x),w.copy(S.binormals[0]).multiplyScalar(he.y),M.copy(_[0]).add(x).add(w),ne(M.x,M.y,M.z)):ne(he.x,he.y,0)}for(let J=1;J<=h;J++)for(let he=0;he<G;he++){let oe=f?z(A[he],Te[he],N):A[he];v?(x.copy(S.normals[J]).multiplyScalar(oe.x),w.copy(S.binormals[J]).multiplyScalar(oe.y),M.copy(_[J]).add(x).add(w),ne(M.x,M.y,M.z)):ne(oe.x,oe.y,u/h*J)}for(let J=g-1;J>=0;J--){let he=J/g,oe=d*Math.cos(he*Math.PI/2),ge=p*Math.sin(he*Math.PI/2)+b;for(let pe=0,Ze=I.length;pe<Ze;pe++){let ke=z(I[pe],W[pe],ge);ne(ke.x,ke.y,u+oe)}for(let pe=0,Ze=L.length;pe<Ze;pe++){let ke=L[pe];ee=Z[pe];for(let st=0,ot=ke.length;st<ot;st++){let pt=z(ke[st],ee[st],ge);v?ne(pt.x,pt.y+_[h-1].y,_[h-1].x+oe):ne(pt.x,pt.y,u+oe)}}}V(),K();function V(){let J=s.length/3;if(f){let he=0,oe=G*he;for(let ge=0;ge<P;ge++){let pe=Le[ge];ue(pe[2]+oe,pe[1]+oe,pe[0]+oe)}he=h+g*2,oe=G*he;for(let ge=0;ge<P;ge++){let pe=Le[ge];ue(pe[0]+oe,pe[1]+oe,pe[2]+oe)}}else{for(let he=0;he<P;he++){let oe=Le[he];ue(oe[2],oe[1],oe[0])}for(let he=0;he<P;he++){let oe=Le[he];ue(oe[0]+G*h,oe[1]+G*h,oe[2]+G*h)}}n.addGroup(J,s.length/3-J,0)}function K(){let J=s.length/3,he=0;X(I,he),he+=I.length;for(let oe=0,ge=L.length;oe<ge;oe++){let pe=L[oe];X(pe,he),he+=pe.length}n.addGroup(J,s.length/3-J,1)}function X(J,he){let oe=J.length;for(;--oe>=0;){let ge=oe,pe=oe-1;pe<0&&(pe=J.length-1);for(let Ze=0,ke=h+g*2;Ze<ke;Ze++){let st=G*Ze,ot=G*(Ze+1),pt=he+ge+st,H=he+pe+st,It=he+pe+ot,Qe=he+ge+ot;ce(pt,H,It,Qe)}}}function ne(J,he,oe){l.push(J),l.push(he),l.push(oe)}function ue(J,he,oe){fe(J),fe(he),fe(oe);let ge=s.length/3,pe=y.generateTopUV(n,s,ge-3,ge-2,ge-1);ye(pe[0]),ye(pe[1]),ye(pe[2])}function ce(J,he,oe,ge){fe(J),fe(he),fe(ge),fe(he),fe(oe),fe(ge);let pe=s.length/3,Ze=y.generateSideWallUV(n,s,pe-6,pe-3,pe-2,pe-1);ye(Ze[0]),ye(Ze[1]),ye(Ze[3]),ye(Ze[1]),ye(Ze[2]),ye(Ze[3])}function fe(J){s.push(l[J*3+0]),s.push(l[J*3+1]),s.push(l[J*3+2])}function ye(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return mv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new cf[s.type]().fromJSON(s)),new i(n,e.options)}},pv={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new le(r,a),new le(o,l),new le(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],b=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new le(a,1-l),new le(c,1-u),new le(f,1-p),new le(b,1-m)]:[new le(o,1-l),new le(h,1-u),new le(d,1-p),new le(g,1-m)]}};function mv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var kt=class i extends tt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],p=[],b=[],g=[];for(let m=0;m<h;m++){let y=m*f-a;for(let _=0;_<c;_++){let v=_*u-r;p.push(v,-y,0),b.push(0,0,1),g.push(_/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let _=y+c*m,v=y+c*(m+1),S=y+1+c*(m+1),w=y+1+c*m;d.push(_,v,w),d.push(v,S,w)}this.setIndex(d),this.setAttribute("position",new He(p,3)),this.setAttribute("normal",new He(b,3)),this.setAttribute("uv",new He(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Zn=class i extends tt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,f=new F,d=[],p=[],b=[],g=[];for(let m=0;m<=n;m++){let y=[],_=m/n,v=a+_*o,S=e*Math.cos(v),w=Math.sqrt(e*e-S*S),x=0;m===0&&a===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let C=M/t,A=s+C*r;u.x=-w*Math.cos(A),u.y=S,u.z=w*Math.sin(A),p.push(u.x,u.y,u.z),f.copy(u).normalize(),b.push(f.x,f.y,f.z),g.push(C+x,1-_),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let _=h[m][y+1],v=h[m][y],S=h[m+1][y],w=h[m+1][y+1];(m!==0||a>0)&&d.push(_,v,w),(m!==n-1||l<Math.PI)&&d.push(v,S,w)}this.setIndex(d),this.setAttribute("position",new He(p,3)),this.setAttribute("normal",new He(b,3)),this.setAttribute("uv",new He(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ri=class i extends tt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new F,d=new F,p=new F;for(let b=0;b<=n;b++){let g=a+b/n*o;for(let m=0;m<=s;m++){let y=m/s*r;d.x=(e+t*Math.cos(g))*Math.cos(y),d.y=(e+t*Math.cos(g))*Math.sin(y),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(b/n)}}for(let b=1;b<=n;b++)for(let g=1;g<=s;g++){let m=(s+1)*b+g-1,y=(s+1)*(b-1)+g-1,_=(s+1)*(b-1)+g,v=(s+1)*b+g;l.push(m,y,v),l.push(y,_,v)}this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ar(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(C0(s))s.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(C0(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function wn(i){let e={};for(let t=0;t<i.length;t++){let n=Ar(i[t]);for(let s in n)e[s]=n[s]}return e}function C0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function gv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Wf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var Ai={clone:Ar,merge:wn},bv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,At=class extends In{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bv,this.fragmentShader=xv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ar(e.uniforms),this.uniformsGroups=gv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ce().setHex(s.value);break;case"v2":this.uniforms[n].value=new le().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new _t().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ya=class extends At{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},St=class extends In{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dh,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ln=class extends St{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return cr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){cr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Uc=class extends In{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=um,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Oc=class extends In{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Us(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function fo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function vv(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function P0(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function yv(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Bi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},kc=class extends Bi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rf,endingEnd:rf}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case af:r=e,o=2*t-n;break;case of:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case af:a=e,l=2*n-t;break;case of:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),b=p*p,g=b*p,m=-f*g+2*f*b-f*p,y=(1+f)*g+(-1.5-2*f)*b+(-.5+f)*p+1,_=(-1-d)*g+(1.5+d)*b+.5*p,v=d*g-d*b;for(let S=0;S!==o;++S)r[S]=m*a[h+S]+y*a[c+S]+_*a[l+S]+v*a[u+S];return r}},Bc=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Hc=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},zc=class extends Bi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),b=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*b+a[l+g]*p;return r}let f=o*2,d=e-1;for(let p=0;p!==o;++p){let b=a[c+p],g=a[l+p],m=d*f+p*2,y=u[m],_=u[m+1],v=e*f+p*2,S=h[v],w=h[v+1],x=Mv(n,t,y,S,s);r[p]=Cm(x,b,_,w,g)}return r}};function Cm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function _v(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Mv(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Cm(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=_v(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Gn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Us(t,this.TimeBufferType),this.values=Us(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Us(e.times,Array),values:Us(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),fo(e.settings)&&(n.settings={inTangents:Us(e.settings.inTangents,Array),outTangents:Us(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new zc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case hr:t=this.InterpolantFactoryMethodDiscrete;break;case ur:t=this.InterpolantFactoryMethodLinear;break;case vc:t=this.InterpolantFactoryMethodSmooth;break;case sf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hr;case this.InterpolantFactoryMethodLinear:return ur;case this.InterpolantFactoryMethodSmooth:return vc;case this.InterpolantFactoryMethodBezier:return sf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;fo(this.settings)&&(D0(this.settings.inTangents,e),D0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;fo(this.settings)&&(I0(this.settings.inTangents,e),I0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){je("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&ox(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let b=t[u+p];if(b!==t[f+p]||b!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,fo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function D0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function I0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=ur;var us=class extends Gn{constructor(e,t,n){super(e,t,n)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=hr;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var zo=class extends Gn{constructor(e,t,n,s){super(e,t,n,s)}};zo.prototype.ValueTypeName="color";var fs=class extends Gn{constructor(e,t,n,s){super(e,t,n,s)}};fs.prototype.ValueTypeName="number";var Gc=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ft.slerpFlat(r,0,a,c-o,a,c,l);return r}},Hi=class extends Gn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Gc(this.times,this.values,this.getValueSize(),e)}};Hi.prototype.ValueTypeName="quaternion";Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Gn{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=hr;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Gn{constructor(e,t,n,s){super(e,t,n,s)}};ps.prototype.ValueTypeName="vector";var _a=class{constructor(e="",t=-1,n=[],s=hm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ti(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Ev(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Gn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=vv(l);l=P0(l,1,h),c=P0(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new fs(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Sv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return fs;case"vector":case"vector2":case"vector3":case"vector4":return ps;case"color":return zo;case"quaternion":return Hi;case"bool":case"boolean":return us;case"string":return ds}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Ev(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Sv(i.type);if(i.times===void 0){let n=[],s=[];yv(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),fo(i.settings)&&(t.settings={inTangents:Us(i.settings.inTangents,Float32Array),outTangents:Us(i.settings.outTangents,Float32Array)}),t}var Fi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(L0(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!L0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function L0(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Vc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lh=new Vc,zi=class{constructor(e){this.manager=e!==void 0?e:Lh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};zi.DEFAULT_MATERIAL_NAME="__DEFAULT";var rs={},df=class extends Error{constructor(e,t){super(e),this.response=t}},Ma=class extends zi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Fi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(rs[e]!==void 0){rs[e].push({onLoad:t,onProgress:n,onError:s});return}rs[e]=[],rs[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ze("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=rs[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,b=0,g=new ReadableStream({start(m){y();function y(){u.read().then(({done:_,value:v})=>{if(_)m.close();else{b+=v.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:b,total:d});for(let w=0,x=h.length;w<x;w++){let M=h[w];M.onProgress&&M.onProgress(S)}m.enqueue(v),y()}},_=>{m.error(_)})}}});return new Response(g)}else throw new df(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Fi.add(`file:${e}`,c);let h=rs[e];delete rs[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=rs[e];if(h===void 0)throw this.manager.itemError(e),c;delete rs[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Qr=new WeakMap,ms=class extends zi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Fi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Qr.get(a);u===void 0&&(u=[],Qr.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=aa("img");function l(){h(),t&&t(this);let u=Qr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Qr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Fi.remove(`image:${e}`);let f=Qr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}Qr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Fi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var br=class extends zi{constructor(e){super(e)}load(e,t,n,s){let r=new Gt,a=new ms(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},xr=class extends Ot{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},vr=class extends xr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ef=new Oe,F0=new F,N0=new F,Sa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bs,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;F0.setFromMatrixPosition(e.matrixWorld),t.position.copy(F0),N0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(N0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ef.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ef,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ra||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ef)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bc=new F,xc=new Ft,Li=new F,Go=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bc,xc,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bc,xc,Li.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(bc,xc,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bc,xc,Li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ns=new F,U0=new le,O0=new le,en=class extends Go{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(po*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z),Ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ns.x,Ns.y).multiplyScalar(-e/Ns.z)}getViewSize(e,t){return this.getViewBounds(e,U0,O0),t.subVectors(O0,U0)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(po*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},pf=class extends Sa{constructor(){super(new en(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=fr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Vo=class extends xr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new pf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},mf=class extends Sa{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0}},zs=class extends xr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new mf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},gs=class extends Go{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gf=class extends Sa{constructor(){super(new gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yr=class extends xr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new gf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var bs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var tf=new WeakMap,Wo=class extends zi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ze("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ze("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Fi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{tf.has(a)===!0?(s&&s(tf.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Fi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),tf.set(l,c),Fi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Fi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ea=-90,ta=1,Ea=class extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(ea,ta,e,t);s.layers=this.layers,this.add(s);let r=new en(ea,ta,e,t);r.layers=this.layers,this.add(r);let a=new en(ea,ta,e,t);a.layers=this.layers,this.add(a);let o=new en(ea,ta,e,t);o.layers=this.layers,this.add(o);let l=new en(ea,ta,e,t);l.layers=this.layers,this.add(l);let c=new en(ea,ta,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===si)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ra)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Wc=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},_r=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=wv.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function wv(){this._document.hidden===!1&&this.reset()}var qf="\\[\\]\\.:\\/",Tv=new RegExp("["+qf+"]","g"),Xf="[^"+qf+"]",Av="[^"+qf.replace("\\.","")+"]",Rv=/((?:WC+[\/:])*)/.source.replace("WC",Xf),Cv=/(WCOD+)?/.source.replace("WCOD",Av),Pv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xf),Dv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xf),Iv=new RegExp("^"+Rv+Cv+Pv+Dv+"$"),Lv=["material","materials","bones","map"],bf=class{constructor(e,t,n){let s=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Tv,"")}static parseTrackName(e){let t=Iv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Lv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=bf;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uw=new Float32Array(1);var k0=new Oe,qo=class{constructor(e,t,n=0,s=1/0){this.ray=new ks(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ca,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return k0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(k0),this}intersectObject(e,t=!0,n=[]){return xf(e,this,n,t),n.sort(B0),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)xf(e[s],this,n,t);return n.sort(B0),n}};function B0(i,e){return i.distance-e.distance}function xf(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)xf(r[a],e,t,!0)}}var vf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function jf(i,e,t,n){let s=Fv(n);switch(t){case Df:return i*e;case Zc:return i*e/s.components*s.byteLength;case $c:return i*e/s.components*s.byteLength;case Gs:return i*e*2/s.components*s.byteLength;case Qc:return i*e*2/s.components*s.byteLength;case If:return i*e*3/s.components*s.byteLength;case li:return i*e*4/s.components*s.byteLength;case eh:return i*e*4/s.components*s.byteLength;case Qo:case el:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case tl:case nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nh:case sh:return Math.max(i,16)*Math.max(e,8)/4;case th:case ih:return Math.max(i,8)*Math.max(e,8)/2;case rh:case ah:case lh:case ch:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case oh:case il:case hh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case dh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ph:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case mh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case gh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case bh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case vh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case yh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case _h:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Mh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Sh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Eh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wh:case Th:case Ah:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Rh:case Ch:return Math.ceil(i/4)*Math.ceil(e/4)*8;case sl:case Ph:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Fv(i){switch(i){case Vn:case Af:return{byteLength:1,components:1};case Ca:case Rf:case xn:return{byteLength:2,components:1};case Yc:case Jc:return{byteLength:2,components:4};case wi:case Kc:case $n:return{byteLength:4,components:1};case Cf:case Pf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Qm(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Wv(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],b=u[d];b.start<=p.start+p.count+1?p.count=Math.max(p.count,b.start+b.count-p.start):(++f,u[f]=b)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let b=u[d];i.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var qv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xv=`#ifdef USE_ALPHAHASH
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
#endif`,jv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zv=`#ifdef USE_AOMAP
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
#endif`,$v=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qv=`#ifdef USE_BATCHING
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
#endif`,ey=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ty=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ny=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,iy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sy=`#ifdef USE_IRIDESCENCE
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
#endif`,ry=`#ifdef USE_BUMPMAP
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
#endif`,ay=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,oy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ly=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,uy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,py=`#define PI 3.141592653589793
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
} // validated`,my=`vec3 transformedNormal = objectNormal;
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
#endif`,gy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,by=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yy="gl_FragColor = linearToOutputTexel( gl_FragColor );",_y=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,My=`#ifdef USE_ENVMAP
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
#endif`,Sy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ey=`#ifdef USE_ENVMAP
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
#endif`,wy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ty=`#ifdef USE_ENVMAP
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
#endif`,Ay=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ry=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Py=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dy=`#ifdef USE_GRADIENTMAP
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
}`,Iy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ly=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ny=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,Uy=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Oy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ky=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,By=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zy=`PhysicalMaterial material;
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
#endif`,Gy=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Vy=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Wy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,qy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xy=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,jy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ky=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$y=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,e_=`#if defined( USE_POINTS_UV )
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
#endif`,t_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,n_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,s_=`#if defined( USE_MORPHCOLORS )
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
#endif`,r_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a_=`#ifdef USE_MORPHTARGETS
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
#endif`,o_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,c_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,h_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,d_=`#ifdef USE_NORMALMAP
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
#endif`,p_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,y_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,__=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,E_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,w_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,T_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,A_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,C_=`float getShadowMask() {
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
}`,P_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D_=`#ifdef USE_SKINNING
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
#endif`,I_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L_=`#ifdef USE_SKINNING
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
#endif`,F_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,U_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,O_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,k_=`#ifdef USE_TRANSMISSION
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
#endif`,B_=`#ifdef USE_TRANSMISSION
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
#endif`,H_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,W_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q_=`uniform sampler2D t2D;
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
}`,X_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J_=`#include <common>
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
}`,Z_=`#if DEPTH_PACKING == 3200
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
}`,$_=`#define DISTANCE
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
}`,Q_=`#define DISTANCE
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
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,t1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`uniform float scale;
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
}`,i1=`uniform vec3 diffuse;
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
}`,s1=`#include <common>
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
}`,r1=`uniform vec3 diffuse;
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
}`,a1=`#define LAMBERT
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
}`,o1=`#define LAMBERT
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
}`,l1=`#define MATCAP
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
}`,c1=`#define MATCAP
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
}`,h1=`#define NORMAL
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
}`,u1=`#define NORMAL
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
}`,f1=`#define PHONG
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
}`,d1=`#define PHONG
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
}`,p1=`#define STANDARD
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
}`,m1=`#define STANDARD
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
}`,g1=`#define TOON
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
}`,b1=`#define TOON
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
}`,x1=`uniform float size;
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
}`,v1=`uniform vec3 diffuse;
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
}`,y1=`#include <common>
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
}`,_1=`uniform vec3 color;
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
}`,M1=`uniform float rotation;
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
}`,S1=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:qv,alphahash_pars_fragment:Xv,alphamap_fragment:jv,alphamap_pars_fragment:Kv,alphatest_fragment:Yv,alphatest_pars_fragment:Jv,aomap_fragment:Zv,aomap_pars_fragment:$v,batching_pars_vertex:Qv,batching_vertex:ey,begin_vertex:ty,beginnormal_vertex:ny,bsdfs:iy,iridescence_fragment:sy,bumpmap_pars_fragment:ry,clipping_planes_fragment:ay,clipping_planes_pars_fragment:oy,clipping_planes_pars_vertex:ly,clipping_planes_vertex:cy,color_fragment:hy,color_pars_fragment:uy,color_pars_vertex:fy,color_vertex:dy,common:py,defaultnormal_vertex:my,displacementmap_pars_vertex:gy,displacementmap_vertex:by,emissivemap_fragment:xy,emissivemap_pars_fragment:vy,colorspace_fragment:yy,colorspace_pars_fragment:_y,envmap_fragment:My,envmap_common_pars_fragment:Sy,envmap_pars_fragment:Ey,envmap_pars_vertex:wy,envmap_physical_pars_fragment:Uy,envmap_vertex:Ty,fog_vertex:Ay,fog_pars_vertex:Ry,fog_fragment:Cy,fog_pars_fragment:Py,gradientmap_pars_fragment:Dy,lightmap_pars_fragment:Iy,lights_lambert_fragment:Ly,lights_lambert_pars_fragment:Fy,lights_pars_begin:Ny,lights_toon_fragment:Oy,lights_toon_pars_fragment:ky,lights_phong_fragment:By,lights_phong_pars_fragment:Hy,lights_physical_fragment:zy,lights_physical_pars_fragment:Gy,lights_fragment_begin:Vy,lights_fragment_maps:Wy,lights_fragment_end:qy,lightprobes_pars_fragment:Xy,logdepthbuf_fragment:jy,logdepthbuf_pars_fragment:Ky,logdepthbuf_pars_vertex:Yy,logdepthbuf_vertex:Jy,map_fragment:Zy,map_pars_fragment:$y,map_particle_fragment:Qy,map_particle_pars_fragment:e_,metalnessmap_fragment:t_,metalnessmap_pars_fragment:n_,morphinstance_vertex:i_,morphcolor_vertex:s_,morphnormal_vertex:r_,morphtarget_pars_vertex:a_,morphtarget_vertex:o_,normal_fragment_begin:l_,normal_fragment_maps:c_,normal_pars_fragment:h_,normal_pars_vertex:u_,normal_vertex:f_,normalmap_pars_fragment:d_,clearcoat_normal_fragment_begin:p_,clearcoat_normal_fragment_maps:m_,clearcoat_pars_fragment:g_,iridescence_pars_fragment:b_,opaque_fragment:x_,packing:v_,premultiplied_alpha_fragment:y_,project_vertex:__,dithering_fragment:M_,dithering_pars_fragment:S_,roughnessmap_fragment:E_,roughnessmap_pars_fragment:w_,shadowmap_pars_fragment:T_,shadowmap_pars_vertex:A_,shadowmap_vertex:R_,shadowmask_pars_fragment:C_,skinbase_vertex:P_,skinning_pars_vertex:D_,skinning_vertex:I_,skinnormal_vertex:L_,specularmap_fragment:F_,specularmap_pars_fragment:N_,tonemapping_fragment:U_,tonemapping_pars_fragment:O_,transmission_fragment:k_,transmission_pars_fragment:B_,uv_pars_fragment:H_,uv_pars_vertex:z_,uv_vertex:G_,worldpos_vertex:V_,background_vert:W_,background_frag:q_,backgroundCube_vert:X_,backgroundCube_frag:j_,cube_vert:K_,cube_frag:Y_,depth_vert:J_,depth_frag:Z_,distance_vert:$_,distance_frag:Q_,equirect_vert:e1,equirect_frag:t1,linedashed_vert:n1,linedashed_frag:i1,meshbasic_vert:s1,meshbasic_frag:r1,meshlambert_vert:a1,meshlambert_frag:o1,meshmatcap_vert:l1,meshmatcap_frag:c1,meshnormal_vert:h1,meshnormal_frag:u1,meshphong_vert:f1,meshphong_frag:d1,meshphysical_vert:p1,meshphysical_frag:m1,meshtoon_vert:g1,meshtoon_frag:b1,points_vert:x1,points_frag:v1,shadow_vert:y1,shadow_frag:_1,sprite_vert:M1,sprite_frag:S1},Pe={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Qn={basic:{uniforms:wn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:wn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:wn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:wn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:wn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:wn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:wn([Pe.points,Pe.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:wn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:wn([Pe.common,Pe.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:wn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:wn([Pe.sprite,Pe.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:wn([Pe.common,Pe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:wn([Pe.lights,Pe.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Qn.physical={uniforms:wn([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Fh={r:0,b:0,g:0},E1=new Oe,eg=new Ke;eg.set(-1,0,0,0,1,0,0,0,1);function w1(i,e,t,n,s,r){let a=new Ce(0),o=s===!0?0:1,l,c,h=null,u=0,f=null;function d(y){let _=y.isScene===!0?y.background:null;if(_&&_.isTexture){let v=y.backgroundBlurriness>0;_=e.get(_,v)}return _}function p(y){let _=!1,v=d(y);v===null?g(a,o):v&&v.isColor&&(g(v,1),_=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(y,_){let v=d(_);v&&v.isCubeTexture?(c===void 0&&(c=new Xe(new Ei(1,1,1),new At({name:"BackgroundCubeMaterial",uniforms:Ar(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(E1.makeRotationFromEuler(_.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(eg),c.material.toneMapped=it.getTransfer(v.colorSpace)!==yt,(h!==v||u!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Xe(new kt(2,2),new At({name:"BackgroundMaterial",uniforms:Ar(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=it.getTransfer(v.colorSpace)!==yt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,_){y.getRGB(Fh,Wf(i)),t.buffers.color.setClear(Fh.r,Fh.g,Fh.b,_,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),o=_,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,g(a,o)},render:p,addToRenderList:b,dispose:m}}function T1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(L,U,B,R,I){let z=!1,G=u(L,R,B,U);r!==G&&(r=G,c(r.object)),z=d(L,R,B,I),z&&p(L,R,B,I),I!==null&&e.update(I,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,v(L,U,B,R),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,U,B,R){let I=R.wireframe===!0,z=n[U.id];z===void 0&&(z={},n[U.id]=z);let G=L.isInstancedMesh===!0?L.id:0,Q=z[G];Q===void 0&&(Q={},z[G]=Q);let W=Q[B.id];W===void 0&&(W={},Q[B.id]=W);let Z=W[I];return Z===void 0&&(Z=f(l()),W[I]=Z),Z}function f(L){let U=[],B=[],R=[];for(let I=0;I<t;I++)U[I]=0,B[I]=0,R[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:B,attributeDivisors:R,object:L,attributes:{},index:null}}function d(L,U,B,R){let I=r.attributes,z=U.attributes,G=0,Q=B.getAttributes();for(let W in Q)if(Q[W].location>=0){let ee=I[W],Te=z[W];if(Te===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(Te=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(Te=L.instanceColor)),ee===void 0||ee.attribute!==Te||Te&&ee.data!==Te.data)return!0;G++}return r.attributesNum!==G||r.index!==R}function p(L,U,B,R){let I={},z=U.attributes,G=0,Q=B.getAttributes();for(let W in Q)if(Q[W].location>=0){let ee=z[W];ee===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(ee=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(ee=L.instanceColor));let Te={};Te.attribute=ee,ee&&ee.data&&(Te.data=ee.data),I[W]=Te,G++}r.attributes=I,r.attributesNum=G,r.index=R}function b(){let L=r.newAttributes;for(let U=0,B=L.length;U<B;U++)L[U]=0}function g(L){m(L,0)}function m(L,U){let B=r.newAttributes,R=r.enabledAttributes,I=r.attributeDivisors;B[L]=1,R[L]===0&&(i.enableVertexAttribArray(L),R[L]=1),I[L]!==U&&(i.vertexAttribDivisor(L,U),I[L]=U)}function y(){let L=r.newAttributes,U=r.enabledAttributes;for(let B=0,R=U.length;B<R;B++)U[B]!==L[B]&&(i.disableVertexAttribArray(B),U[B]=0)}function _(L,U,B,R,I,z,G){G===!0?i.vertexAttribIPointer(L,U,B,I,z):i.vertexAttribPointer(L,U,B,R,I,z)}function v(L,U,B,R){b();let I=R.attributes,z=B.getAttributes(),G=U.defaultAttributeValues;for(let Q in z){let W=z[Q];if(W.location>=0){let Z=I[Q];if(Z===void 0&&(Q==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),Q==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor)),Z!==void 0){let ee=Z.normalized,Te=Z.itemSize,Le=e.get(Z);if(Le===void 0)continue;let P=Le.buffer,N=Le.type,V=Le.bytesPerElement,K=N===i.INT||N===i.UNSIGNED_INT||Z.gpuType===Kc;if(Z.isInterleavedBufferAttribute){let X=Z.data,ne=X.isInterleavedBuffer===!0?X.stride:X.itemSize,ue=Z.offset;if(X.isInstancedInterleavedBuffer||X.isInstancedBufferAttribute){for(let ce=0;ce<W.locationSize;ce++)m(W.location+ce,X.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ce=0;ce<W.locationSize;ce++)g(W.location+ce);i.bindBuffer(i.ARRAY_BUFFER,P);for(let ce=0;ce<W.locationSize;ce++)_(W.location+ce,Te/W.locationSize,N,ee,ne*V,(ue+Te/W.locationSize*ce)*V,K)}else{if(Z.isInstancedBufferAttribute){for(let X=0;X<W.locationSize;X++)m(W.location+X,Z.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let X=0;X<W.locationSize;X++)g(W.location+X);i.bindBuffer(i.ARRAY_BUFFER,P);for(let X=0;X<W.locationSize;X++)_(W.location+X,Te/W.locationSize,N,ee,Te*V,Te/W.locationSize*X*V,K)}}else if(G!==void 0){let ee=G[Q];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(W.location,ee);break;case 3:i.vertexAttrib3fv(W.location,ee);break;case 4:i.vertexAttrib4fv(W.location,ee);break;default:i.vertexAttrib1fv(W.location,ee)}}}}y()}function S(){C();for(let L in n){let U=n[L];for(let B in U){let R=U[B];for(let I in R){let z=R[I];for(let G in z)h(z[G].object),delete z[G];delete R[I]}}delete n[L]}}function w(L){if(n[L.id]===void 0)return;let U=n[L.id];for(let B in U){let R=U[B];for(let I in R){let z=R[I];for(let G in z)h(z[G].object),delete z[G];delete R[I]}}delete n[L.id]}function x(L){for(let U in n){let B=n[U];for(let R in B){let I=B[R];if(I[L.id]===void 0)continue;let z=I[L.id];for(let G in z)h(z[G].object),delete z[G];delete I[L.id]}}}function M(L){for(let U in n){let B=n[U],R=L.isInstancedMesh===!0?L.id:0,I=B[R];if(I!==void 0){for(let z in I){let G=I[z];for(let Q in G)h(G[Q].object),delete G[Q];delete I[z]}delete B[R],Object.keys(B).length===0&&delete n[U]}}}function C(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:b,enableAttribute:g,disableUnusedAttributes:y}}function A1(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function R1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==li&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===xn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Vn&&x!==$n&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,maxSamples:S,samples:w}}function C1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Si,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,b=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,_=y*4,v=m.clippingState||null;l.value=v,v=h(p,f,_,d);for(let S=0;S!==_;++S)v[S]=t[S];m.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){let b=u!==null?u.length:0,g=null;if(b!==0){if(g=l.value,p!==!0||g===null){let m=d+b*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,v=d;_!==b;++_,v+=4)a.copy(u[_]).applyMatrix4(y,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}var ll=class extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ro(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ei(5,5,5),r=new At({name:"CubemapFromEquirect",uniforms:Ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:xs});r.uniforms.tEquirect.value=t;let a=new Xe(s,r),o=t.minFilter;return t.minFilter===bn&&(t.minFilter=zt),new Ea(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Pm=256,P1=3,D1=20,tg=256,ng=16,I1=3,L1=new F,F1=new Ce,Uh=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ea(1,10,null),this._boxMesh=new Xe(new Ei(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=L1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(F1));let g=new Ea(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Im(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Pm,Hf(e))}_fromTexture(e,t){e.mapping===Er||e.mapping===Aa?this._setSize(e.image.length===0?Pm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Dm(e,!1,!1),n=Math.log2(e)-P1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Dm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Er||e.mapping===Aa?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Im()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=N1(),this._integrationMaterial=U1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ng);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-I1)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(tg*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=O1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Dm(i,e,t){return new ll(i,{minFilter:bn,generateMipmaps:e,type:xn,colorSpace:Dn,depthBuffer:t})}function cl(i,e,t){return new At({name:i,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:gn,blending:xs,depthTest:!1,depthWrite:!1})}function N1(){return cl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tg}u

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
	`)}function U1(){return cl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ng}},`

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
	`)}function O1(){return cl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${D1}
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
	`)}function Im(){return cl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Lm(){return cl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function k1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===qc||d===Xc)if(e.has(f)){let p=e.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let b=new ll(p.height);return b.fromEquirectangularTexture(i,f),e.set(f,b),f.addEventListener("dispose",c),o(b.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===qc||d===Xc,b=d===Er||d===Aa;if(p||b){let g=t.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Uh(i)),g=p?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let y=f.image;return p&&y&&y.height>0||b&&y&&l(y)?(n===null&&(n=new Uh(i)),g=p?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,d){return d===qc?f.mapping=Er:d===Xc&&(f.mapping=Aa),f}function l(f){let d=0,p=6;for(let b=0;b<p;b++)f[b]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function B1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&cr("WebGLRenderer: "+n+" extension not supported."),s}}}function H1(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let b=r.get(p);b&&(e.remove(b),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(p){let b=p.attributes;for(let g in b)e.update(b[g],i.ARRAY_BUFFER)}function u(p){let b=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let y=b!==null?b.array.length:g.array.length/3-1,_=g.count>=65535?Eo:So,v=new _(Math.ceil(y/3)*6,1),S=v.array;if(b!==null){let x=b.array;m=b.version;for(let M=0,C=0;M<y;M+=3){let A=x[M+0],L=x[M+1],U=x[M+2];S[C++]=A,S[C++]=L,S[C++]=L,S[C++]=U,S[C++]=U,S[C++]=A}}else{m=g.version;for(let x=0,M=0;x<y;x+=3){let C=x+0,A=x+1,L=x+2;S[M++]=C,S[M++]=A,S[M++]=A,S[M++]=L,S[M++]=L,S[M++]=C}}v.version=m;let w=r.get(p);w&&e.remove(w),r.set(p,v)}function f(p){let b=r.get(p);if(b){let g=p.index;g!==null&&b.version<g.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let b=s[p].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function z1(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let b=0;for(let g=0;g<d;g++)b+=f[g];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function G1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function V1(i,e,t){let n=new WeakMap,s=new _t;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let C=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),b===!0&&(_=3);let v=o.attributes.position.count*_,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*S*4*u),x=new yo(w,v,S,u);x.type=$n,x.needsUpdate=!0;let M=_*4;for(let A=0;A<u;A++){let L=g[A],U=m[A],B=y[A],R=v*S*4*A;for(let I=0;I<L.count;I++){let z=I*M;d===!0&&(s.fromBufferAttribute(L,I),w[R+z+0]=s.x,w[R+z+1]=s.y,w[R+z+2]=s.z,w[R+z+3]=0),p===!0&&(s.fromBufferAttribute(U,I),w[R+z+4]=s.x,w[R+z+5]=s.y,w[R+z+6]=s.z,w[R+z+7]=0),b===!0&&(s.fromBufferAttribute(B,I),w[R+z+8]=s.x,w[R+z+9]=s.y,w[R+z+10]=s.z,w[R+z+11]=B.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new le(v,S)},n.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let b=0;b<c.length;b++)d+=c[b];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function W1(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var q1={[Xo]:"LINEAR_TONE_MAPPING",[jo]:"REINHARD_TONE_MAPPING",[Ko]:"CINEON_TONE_MAPPING",[Yo]:"ACES_FILMIC_TONE_MAPPING",[Zo]:"AGX_TONE_MAPPING",[$o]:"NEUTRAL_TONE_MAPPING",[Jo]:"CUSTOM_TONE_MAPPING"};function X1(i,e,t,n,s,r){let a=new tn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new tt;h.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new He([0,2,0,0,2,0],2));let u=new ya({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Xe(h,u),d=new gs(-1,1,1,-1,0,1),p=null,b=null,g=!1,m,y=null,_=[],v=!1;this.setSize=function(S,w){a.setSize(S,w),o!==null&&o.setSize(S,w),l!==null&&l.setSize(S,w);for(let x=0;x<_.length;x++){let M=_[x];M.setSize&&M.setSize(S,w)}},this.setEffects=function(S){_=S,v=_.length>0&&_[0].isRenderPass===!0;let w=a.width,x=a.height;_.length>0&&o===null&&(o=new tn(w,x,{type:xn,depthBuffer:!1,stencilBuffer:!1}),l=new tn(w,x,{type:xn,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&_.some(C=>C.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new cs(w,x),r===!0&&(c.format=vs,c.type=Tr)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let C=0;C<_.length;C++){let A=_[C];A.setSize&&A.setSize(w,x),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(S,w){if(g||S.toneMapping===oi&&_.length===0)return!1;if(y=w,w!==null){let x=w.width,M=w.height;(a.width!==x||a.height!==M)&&this.setSize(x,M)}return v===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=oi,!0},this.hasRenderPass=function(){return v},this.end=function(S,w){S.toneMapping=m,g=!0;let x=a,M=o;for(let C=0;C<_.length;C++){let A=_[C];A.enabled!==!1&&(A.render(S,M,x,w),A.needsSwap!==!1&&(x=M,M=M===o?l:o))}if(p!==S.outputColorSpace||b!==S.toneMapping){p=S.outputColorSpace,b=S.toneMapping,u.defines={},it.getTransfer(p)===yt&&(u.defines.SRGB_TRANSFER="");let C=q1[b];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,S.setRenderTarget(y),S.render(f,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var ig=new Gt,sg=new cs(1,1),rg=new Co(1),ag=new yo,og=new Pc,lg=new Ro,Fm=[],Nm=[],Um=new Float32Array(16),Om=new Float32Array(9),km=new Float32Array(4);function La(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Fm[s];if(r===void 0&&(r=new Float32Array(s),Fm[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function kh(i,e){let t=Nm[e];t===void 0&&(t=new Int32Array(e),Nm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function j1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function K1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2fv(this.addr,e),sn(t,e)}}function Y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;i.uniform3fv(this.addr,e),sn(t,e)}}function J1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4fv(this.addr,e),sn(t,e)}}function Z1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;km.set(n),i.uniformMatrix2fv(this.addr,!1,km),sn(t,n)}}function $1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Om.set(n),i.uniformMatrix3fv(this.addr,!1,Om),sn(t,n)}}function Q1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Um.set(n),i.uniformMatrix4fv(this.addr,!1,Um),sn(t,n)}}function eM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function tM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2iv(this.addr,e),sn(t,e)}}function nM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3iv(this.addr,e),sn(t,e)}}function iM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4iv(this.addr,e),sn(t,e)}}function sM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function rM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2uiv(this.addr,e),sn(t,e)}}function aM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3uiv(this.addr,e),sn(t,e)}}function oM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4uiv(this.addr,e),sn(t,e)}}function Bh(i){return i.version===0&&(i.compareFunction=Uf,i.needsUpdate=!0),i}function lM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Bh(sg):r=ig,t.setTexture2D(e||r,s)}function cM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||og,s)}function hM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Bh(rg):r=lg,t.setTextureCube(e||r,s)}function uM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ag,s)}function fM(i){switch(i){case 5126:return j1;case 35664:return K1;case 35665:return Y1;case 35666:return J1;case 35674:return Z1;case 35675:return $1;case 35676:return Q1;case 5124:case 35670:return eM;case 35667:case 35671:return tM;case 35668:case 35672:return nM;case 35669:case 35673:return iM;case 5125:return sM;case 36294:return rM;case 36295:return aM;case 36296:return oM;case 35678:case 36198:case 36298:case 36306:case 35682:return lM;case 35679:case 36299:case 36307:return cM;case 35680:case 36300:case 36308:case 36293:return hM;case 36289:case 36303:case 36311:case 36292:return uM}}function dM(i,e){i.uniform1fv(this.addr,e)}function pM(i,e){let t=La(e,this.size,2);i.uniform2fv(this.addr,t)}function mM(i,e){let t=La(e,this.size,3);i.uniform3fv(this.addr,t)}function gM(i,e){let t=La(e,this.size,4);i.uniform4fv(this.addr,t)}function bM(i,e){let t=La(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function xM(i,e){let t=La(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function vM(i,e){let t=La(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function yM(i,e){i.uniform1iv(this.addr,e)}function _M(i,e){i.uniform2iv(this.addr,e)}function MM(i,e){i.uniform3iv(this.addr,e)}function SM(i,e){i.uniform4iv(this.addr,e)}function EM(i,e){i.uniform1uiv(this.addr,e)}function wM(i,e){i.uniform2uiv(this.addr,e)}function TM(i,e){i.uniform3uiv(this.addr,e)}function AM(i,e){i.uniform4uiv(this.addr,e)}function RM(i,e,t){let n=this.cache,s=e.length,r=kh(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Bh(sg):a=ig;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function CM(i,e,t){let n=this.cache,s=e.length,r=kh(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||og,r[a])}function PM(i,e,t){let n=this.cache,s=e.length,r=kh(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Bh(rg):a=lg;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function DM(i,e,t){let n=this.cache,s=e.length,r=kh(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ag,r[a])}function IM(i){switch(i){case 5126:return dM;case 35664:return pM;case 35665:return mM;case 35666:return gM;case 35674:return bM;case 35675:return xM;case 35676:return vM;case 5124:case 35670:return yM;case 35667:case 35671:return _M;case 35668:case 35672:return MM;case 35669:case 35673:return SM;case 5125:return EM;case 36294:return wM;case 36295:return TM;case 36296:return AM;case 35678:case 36198:case 36298:case 36306:case 35682:return RM;case 35679:case 36299:case 36307:return CM;case 35680:case 36300:case 36308:case 36293:return PM;case 36289:case 36303:case 36311:case 36292:return DM}}var Jf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=fM(t.type)}},Zf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=IM(t.type)}},$f=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Kf=/(\w+)(\])?(\[|\.)?/g;function Bm(i,e){i.seq.push(e),i.map[e.id]=e}function LM(i,e,t){let n=i.name,s=n.length;for(Kf.lastIndex=0;;){let r=Kf.exec(n),a=Kf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Bm(t,c===void 0?new Jf(o,i,e):new Zf(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new $f(o),Bm(t,u)),t=u}}}var Ia=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);LM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Hm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var FM=37297,NM=0;function UM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var zm=new Ke;function OM(i){it._getMatrix(zm,it.workingColorSpace,i);let e=`mat3( ${zm.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case xo:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Gm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+UM(i.getShaderSource(e),o)}else return r}function kM(i,e){let t=OM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var BM={[Xo]:"Linear",[jo]:"Reinhard",[Ko]:"Cineon",[Yo]:"ACESFilmic",[Zo]:"AgX",[$o]:"Neutral",[Jo]:"Custom"};function HM(i,e){let t=BM[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nh=new F;function zM(){it.getLuminanceCoefficients(Nh);let i=Nh.x.toFixed(4),e=Nh.y.toFixed(4),t=Nh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function GM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ol).join(`
`)}function VM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function WM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ol(i){return i!==""}function Vm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var qM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qf(i){return i.replace(qM,XM)}function XM(i,e){let t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qf(t)}var jM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qm(i){return i.replace(jM,KM)}function KM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var YM={[Mr]:"SHADOWMAP_TYPE_PCF",[wa]:"SHADOWMAP_TYPE_VSM"};function JM(i){return YM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ZM={[Aa]:"ENVMAP_MODE_REFRACTION"};function $M(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ZM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var QM={[wf]:"ENVMAP_BLENDING_MULTIPLY",[om]:"ENVMAP_BLENDING_MIX",[lm]:"ENVMAP_BLENDING_ADD"};function eS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":QM[i.combine]||"ENVMAP_BLENDING_NONE"}function tS(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=JM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=$M(t),u=eS(t),f=GM(t),d=VM(r),p=s.createProgram(),b,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ol).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ol).join(`
`),g.length>0&&(g+=`
`)):(b=[Xm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ol).join(`
`),g=[Xm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?Je.tonemapping_pars_fragment:"",t.toneMapping!==oi?HM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,kM("linearToOutputTexel",t.outputColorSpace),zM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ol).join(`
`)),a=Qf(a),a=Vm(a,t),a=Wm(a,t),o=Qf(o),o=Vm(o,t),o=Wm(o,t),a=qm(a),o=qm(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",t.glslVersion===kf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+b+a,_=m+g+o,v=Hm(s,s.VERTEX_SHADER,y),S=Hm(s,s.FRAGMENT_SHADER,_);s.attachShader(p,v),s.attachShader(p,S),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(v)||"",B=s.getShaderInfoLog(S)||"",R=L.trim(),I=U.trim(),z=B.trim(),G=!0,Q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,S);else{let W=Gm(s,v,"vertex"),Z=Gm(s,S,"fragment");je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+R+`
`+W+`
`+Z)}else R!==""?ze("WebGLProgram: Program Info Log:",R):(I===""||z==="")&&(Q=!1);Q&&(A.diagnostics={runnable:G,programLog:R,vertexShader:{log:I,prefix:b},fragmentShader:{log:z,prefix:g}})}s.deleteShader(v),s.deleteShader(S),x=new Ia(s,p),M=WM(s,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,FM)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=NM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=S,this}var nS=0,ed=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new td(e),t.set(e,n)),n}},td=class{constructor(e){this.id=nS++,this.code=e,this.usedTimes=0}};function iS(i){return i===Gs||i===il||i===sl}function sS(i,e,t,n,s,r){let a=new ca,o=new ed,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,M,C,A,L,U){let B=A.fog,R=L.geometry,I=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=e.get(x.envMap||I,z),Q=f[x.type],W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&ze("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let Z=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,ee=Z!==void 0?Z.length:0,Te=0;R.morphAttributes.position!==void 0&&(Te=1),R.morphAttributes.normal!==void 0&&(Te=2),R.morphAttributes.color!==void 0&&(Te=3);let Le,P,N,V;if(Q){let De=Qn[Q];Le=De.vertexShader,P=De.fragmentShader}else{Le=x.vertexShader,P=x.fragmentShader;let De=o.getVertexShaderStage(x),Tt=o.getFragmentShaderStage(x);o.update(x,De,Tt),N=De.id,V=Tt.id}let K=i.getRenderTarget(),X=i.state.buffers.depth.getReversed(),ne=L.isInstancedMesh===!0,ue=L.isBatchedMesh===!0,ce=!!x.map,fe=!!x.matcap,ye=!!G,J=ye&&G.isPMREMTexture===!0,he=!!x.aoMap,oe=!!x.lightMap,ge=!!x.bumpMap&&x.wireframe===!1,pe=!!x.normalMap,Ze=!!x.displacementMap,ke=!!x.emissiveMap,st=!!x.metalnessMap,ot=!!x.roughnessMap,pt=x.anisotropy>0,H=x.clearcoat>0,It=x.diffuseRoughness>0,Qe=x.dispersion>0,Et=x.retroreflectivity>0,_e=x.iridescence>0,Xt=x.sheen>0,qe=x.transmission>0,Ye=pt&&!!x.anisotropyMap,D=H&&!!x.clearcoatMap,E=H&&!!x.clearcoatNormalMap,j=H&&!!x.clearcoatRoughnessMap,de=It&&!!x.diffuseRoughnessMap,ae=_e&&!!x.iridescenceMap,xe=_e&&!!x.iridescenceThicknessMap,Ae=Xt&&!!x.sheenColorMap,ie=Xt&&!!x.sheenRoughnessMap,se=!!x.specularMap,Me=!!x.specularColorMap,O=!!x.specularIntensityMap,re=qe&&!!x.transmissionMap,te=qe&&!!x.thicknessMap,Se=!!x.gradientMap,be=!!x.alphaMap,ve=x.alphaTest>0,Ve=!!x.alphaHash,rt=!!x.extensions,me=oi;x.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(me=i.toneMapping);let We=J?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,nt={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:Le,fragmentShader:P,defines:x.defines,customVertexShaderID:N,customFragmentShaderID:V,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:ue,batchingColor:ue&&L._colorsTexture!==null,instancing:ne,instancingColor:ne&&L.instanceColor!==null,instancingMorph:ne&&L.morphTexture!==null,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ce,matcap:fe,envMap:ye,envMapMode:ye&&G.mapping,envMapPMREM:J,envMapMaxLod:J?We.length-1:null,envMapSize:J?We[0].width:null,aoMap:he,lightMap:oe,bumpMap:ge,normalMap:pe,displacementMap:Ze,emissiveMap:ke,normalMapObjectSpace:pe&&x.normalMapType===fm,normalMapTangentSpace:pe&&x.normalMapType===Dh,packedNormalMap:pe&&x.normalMapType===Dh&&iS(x.normalMap.format),metalnessMap:st,roughnessMap:ot,anisotropy:pt,anisotropyMap:Ye,clearcoat:H,clearcoatMap:D,clearcoatNormalMap:E,clearcoatRoughnessMap:j,diffuseRoughness:It,diffuseRoughnessMap:de,dispersion:Qe,retroreflection:Et,iridescence:_e,iridescenceMap:ae,iridescenceThicknessMap:xe,sheen:Xt,sheenColorMap:Ae,sheenRoughnessMap:ie,specularMap:se,specularColorMap:Me,specularIntensityMap:O,transmission:qe,transmissionMap:re,thicknessMap:te,gradientMap:Se,opaque:x.transparent===!1&&x.blending===Ta&&x.alphaToCoverage===!1,alphaMap:be,alphaTest:ve,alphaHash:Ve,combine:x.combine,mapUv:ce&&d(x.map.channel),aoMapUv:he&&d(x.aoMap.channel),lightMapUv:oe&&d(x.lightMap.channel),bumpMapUv:ge&&d(x.bumpMap.channel),normalMapUv:pe&&d(x.normalMap.channel),displacementMapUv:Ze&&d(x.displacementMap.channel),emissiveMapUv:ke&&d(x.emissiveMap.channel),metalnessMapUv:st&&d(x.metalnessMap.channel),roughnessMapUv:ot&&d(x.roughnessMap.channel),anisotropyMapUv:Ye&&d(x.anisotropyMap.channel),clearcoatMapUv:D&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:ie&&d(x.sheenRoughnessMap.channel),specularMapUv:se&&d(x.specularMap.channel),specularColorMapUv:Me&&d(x.specularColorMap.channel),specularIntensityMapUv:O&&d(x.specularIntensityMap.channel),transmissionMapUv:re&&d(x.transmissionMap.channel),thicknessMapUv:te&&d(x.thicknessMap.channel),alphaMapUv:be&&d(x.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(pe||pt),vertexNormals:!!R.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!R.attributes.uv&&(ce||be),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||R.attributes.normal===void 0&&pe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:X,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:Te,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:U.filter(De=>De.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,decodeVideoTexture:ce&&x.map.isVideoTexture===!0&&it.getTransfer(x.map.colorSpace)===yt,decodeVideoTextureEmissive:ke&&x.emissiveMap.isVideoTexture===!0&&it.getTransfer(x.emissiveMap.colorSpace)===yt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Dt,flipSided:x.side===gn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:rt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&x.extensions.multiDraw===!0||ue)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return nt.vertexUv1s=l.has(1),nt.vertexUv2s=l.has(2),nt.vertexUv3s=l.has(3),l.clear(),nt}function b(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)M.push(C),M.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(g(M,x),m(M,x),M.push(i.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function g(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function m(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let M=f[x.type],C;if(M){let A=Qn[M];C=Ai.clone(A.uniforms)}else C=x.uniforms;return C}function _(x,M){let C=h.get(M);return C!==void 0?++C.usedTimes:(C=new tS(i,M,x,s),c.push(C),h.set(M,C)),C}function v(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){o.remove(x)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:y,acquireProgram:_,releaseProgram:v,releaseShaderCache:S,programs:c,dispose:w}}function rS(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function aS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function jm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Km(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,b,g,m){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:b,renderOrder:f.renderOrder,z:g,group:m},i[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=a(f),y.groupOrder=b,y.renderOrder=f.renderOrder,y.z=g,y.group=m),e++,y}function l(f,d,p,b,g,m,y){y.reversedDepth===!0&&(g=-g);let _=o(f,d,p,b,g,m);p.transmission>0?n.push(_):p.transparent===!0?s.push(_):t.push(_)}function c(f,d,p,b,g,m){let y=o(f,d,p,b,g,m);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function h(f,d){t.length>1&&t.sort(f||aS),n.length>1&&n.sort(d||jm),s.length>1&&s.sort(d||jm)}function u(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function oS(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Km,i.set(n,[a])):s>=r.length?(a=new Km,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function lS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Ce};break;case"SpotLight":t={position:new F,direction:new F,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function cS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var hS=0;function uS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function fS(i){let e=new lS,t=cS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new Oe,a=new Oe;function o(c){let h=0,u=0,f=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let d=0,p=0,b=0,g=0,m=0,y=0,_=0,v=0,S=0,w=0,x=0,M=0,C=0,A=0;c.sort(uS);for(let U=0,B=c.length;U<B;U++){let R=c[U],I=R.color,z=R.intensity,G=R.distance,Q=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Gs?Q=R.shadow.map.texture:Q=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=I.r*z,u+=I.g*z,f+=I.b*z;else if(R.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(R.sh.coefficients[W],z);A++}else if(R.isSunLight){let W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Z=R.shadow,ee=t.get(R);ee.shadowIntensity=Z.intensity,ee.shadowBias=Z.bias,ee.shadowNormalBias=Z.normalBias,ee.shadowRadius=Z.radius,ee.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[p]=ee,n.sunShadowMap[p]=Q;let Te=Z.getViewportCount();for(let Le=0;Le<Te;Le++)n.sunShadowMatrix[b+Le]=Z.getMatrix(Le),n.sunShadowCascade[b+Le]=Z._cascadeData[Le];b+=Te,p++}n.sun[d]=W,d++}else if(R.isDirectionalLight){let W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Z=R.shadow,ee=t.get(R);ee.shadowIntensity=Z.intensity,ee.shadowBias=Z.bias,ee.shadowNormalBias=Z.normalBias,ee.shadowRadius=Z.radius,ee.shadowMapSize=Z.mapSize,n.directionalShadow[g]=ee,n.directionalShadowMap[g]=Q,n.directionalShadowMatrix[g]=R.shadow.matrix,S++}n.directional[g]=W,g++}else if(R.isSpotLight){let W=e.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(I).multiplyScalar(z),W.distance=G,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,n.spot[y]=W;let Z=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,Z.updateMatrices(R),R.castShadow&&C++),n.spotLightMatrix[y]=Z.matrix,R.castShadow){let ee=t.get(R);ee.shadowIntensity=Z.intensity,ee.shadowBias=Z.bias,ee.shadowNormalBias=Z.normalBias,ee.shadowRadius=Z.radius,ee.shadowMapSize=Z.mapSize,n.spotShadow[y]=ee,n.spotShadowMap[y]=Q,x++}y++}else if(R.isRectAreaLight){let W=e.get(R);W.color.copy(I).multiplyScalar(z),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),n.rectArea[_]=W,_++}else if(R.isPointLight){let W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){let Z=R.shadow,ee=t.get(R);ee.shadowIntensity=Z.intensity,ee.shadowBias=Z.bias,ee.shadowNormalBias=Z.normalBias,ee.shadowRadius=Z.radius,ee.shadowMapSize=Z.mapSize,ee.shadowCameraNear=Z.camera.near,ee.shadowCameraFar=Z.camera.far,n.pointShadow[m]=ee,n.pointShadowMap[m]=Q,n.pointShadowMatrix[m]=R.shadow.matrix,w++}n.point[m]=W,m++}else if(R.isHemisphereLight){let W=e.get(R);W.skyColor.copy(R.color).multiplyScalar(z),W.groundColor.copy(R.groundColor).multiplyScalar(z),n.hemi[v]=W,v++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let L=n.hash;(L.sunLength!==d||L.directionalLength!==g||L.pointLength!==m||L.spotLength!==y||L.rectAreaLength!==_||L.hemiLength!==v||L.numSunShadows!==p||L.numDirectionalShadows!==S||L.numPointShadows!==w||L.numSpotShadows!==x||L.numSpotMaps!==M||L.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=g,n.spot.length=y,n.rectArea.length=_,n.point.length=m,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-C,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,L.sunLength=d,L.directionalLength=g,L.pointLength=m,L.spotLength=y,L.rectAreaLength=_,L.hemiLength=v,L.numSunShadows=p,L.numDirectionalShadows=S,L.numPointShadows=w,L.numSpotShadows=x,L.numSpotMaps=M,L.numLightProbes=A,n.version=hS++)}function l(c,h){let u=0,f=0,d=0,p=0,b=0,g=0,m=h.matrixWorldInverse;for(let y=0,_=c.length;y<_;y++){let v=c[y];if(v.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),u++}else if(v.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(v.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let S=n.rectArea[b];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),b++}else if(v.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let S=n.hemi[g];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Ym(i){let e=new fS(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function dS(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Ym(i),e.set(s,[o])):r>=a.length?(o=new Ym(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var pS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mS=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,gS=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],bS=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Jm=new Oe,al=new F,Yf=new F;function xS(i,e,t){let n=new Bs,s=new le,r=new le,a=new _t,o=new Uc,l=new Oc,c={},h=t.maxTextureSize,u={[ai]:gn,[gn]:ai,[Dt]:Dt},f=new At({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:pS,fragmentShader:mS}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new tt;p.setAttribute("position",new ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Xe(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mr;let m=this.type;this.render=function(w,x,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===G0&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mr);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),U=i.state;U.setBlending(xs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let B=m!==this.type;B&&x.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(I=>I.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,I=w.length;R<I;R++){let z=w[R],G=z.shadow;if(G===void 0){ze("WebGLShadowMap:",z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let Q=G.getFrameExtents();s.multiply(Q),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,G.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=W,G.map===null||B===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===wa){if(z.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new tn(s.x,s.y,{format:Gs,type:xn,minFilter:zt,magFilter:zt,generateMipmaps:!1}),G.map.texture.name=z.name+".shadowMap",G.map.depthTexture=new cs(s.x,s.y,$n),G.map.depthTexture.name=z.name+".shadowMapDepth",G.map.depthTexture.format=ls,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Kt,G.map.depthTexture.magFilter=Kt}else z.isPointLight?(G.map=new ll(s.x),G.map.depthTexture=new Co(s.x,wi)):(G.map=new tn(s.x,s.y),G.map.depthTexture=new cs(s.x,s.y,wi)),G.map.depthTexture.name=z.name+".shadowMap",G.map.depthTexture.format=ls,this.type===Mr?(G.map.depthTexture.compareFunction=W?Nf:Ff,G.map.depthTexture.minFilter=zt,G.map.depthTexture.magFilter=zt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Kt,G.map.depthTexture.magFilter=Kt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let Z=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();z.isPointLight!==!0&&G.updateMatrices(z,M);let ee=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:M.layers;for(let Te=0;Te<Z;Te++){let Le=G.getCamera(Te);if(z.isPointLight){let P=G.camera,N=G.matrix,V=z.distance||P.far;V!==P.far&&(P.far=V,P.updateProjectionMatrix()),al.setFromMatrixPosition(z.matrixWorld),P.position.copy(al),Yf.copy(P.position),Yf.add(gS[Te]),P.up.copy(bS[Te]),P.lookAt(Yf),P.updateMatrixWorld(),N.makeTranslation(-al.x,-al.y,-al.z),Jm.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Jm,P.coordinateSystem,P.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,Te),i.clear();else{Te===0&&(i.setRenderTarget(G.map),i.clear());let P=G.getViewport(Te);a.set(r.x*P.x,r.y*P.y,r.x*P.z,r.y*P.w),U.viewport(a)}n=G.getFrustum(Te),v(x,M,Le,z,ee,this.type)}G.isPointLightShadow!==!0&&this.type===wa&&y(G,M),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(C,A,L)};function y(w,x){let M=e.update(b);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new tn(s.x,s.y,{format:Gs,type:xn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,M,f,b,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,M,d,b,null)}function _(w,x,M,C){let A=null,L=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)A=L;else if(A=M.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=A.uuid,B=x.uuid,R=c[U];R===void 0&&(R={},c[U]=R);let I=R[B];I===void 0&&(I=A.clone(),R[B]=I,x.addEventListener("dispose",S)),A=I}if(A.visible=x.visible,A.wireframe=x.wireframe,C===wa?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=i.properties.get(A);U.light=M}return A}function v(w,x,M,C,A,L){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===wa)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let R=e.update(w),I=w.material;if(Array.isArray(I)){let z=R.groups;for(let G=0,Q=z.length;G<Q;G++){let W=z[G],Z=I[W.materialIndex];if(Z&&Z.visible){let ee=_(w,Z,C,L);w.onBeforeShadow(i,w,x,M,R,ee,W),i.renderBufferDirect(M,null,R,ee,w,W),w.onAfterShadow(i,w,x,M,R,ee,W)}}}else if(I.visible){let z=_(w,I,C,L);w.onBeforeShadow(i,w,x,M,R,z,null),i.renderBufferDirect(M,null,R,z,w,null),w.onAfterShadow(i,w,x,M,R,z,null)}}let B=w.children;for(let R=0,I=B.length;R<I;R++)v(B[R],x,M,C,A,L)}function S(w){w.target.removeEventListener("dispose",S);for(let M in c){let C=c[M],A=w.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function vS(i,e){function t(){let O=!1,re=new _t,te=null,Se=new _t(0,0,0,0);return{setMask:function(be){te!==be&&!O&&(i.colorMask(be,be,be,be),te=be)},setLocked:function(be){O=be},setClear:function(be,ve,Ve,rt,me){me===!0&&(be*=rt,ve*=rt,Ve*=rt),re.set(be,ve,Ve,rt),Se.equals(re)===!1&&(i.clearColor(be,ve,Ve,rt),Se.copy(re))},reset:function(){O=!1,te=null,Se.set(-1,0,0,0)}}}function n(){let O=!1,re=!1,te=null,Se=null,be=null;return{setReversed:function(ve){if(re!==ve){let Ve=e.get("EXT_clip_control");ve?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),re=ve;let rt=be;be=null,this.setClear(rt)}},getReversed:function(){return re},setTest:function(ve){ve?X(i.DEPTH_TEST):ne(i.DEPTH_TEST)},setMask:function(ve){te!==ve&&!O&&(i.depthMask(ve),te=ve)},setFunc:function(ve){if(re&&(ve=Mm[ve]),Se!==ve){switch(ve){case _c:i.depthFunc(i.NEVER);break;case Mc:i.depthFunc(i.ALWAYS);break;case Sc:i.depthFunc(i.LESS);break;case ia:i.depthFunc(i.LEQUAL);break;case Ec:i.depthFunc(i.EQUAL);break;case wc:i.depthFunc(i.GEQUAL);break;case Tc:i.depthFunc(i.GREATER);break;case Ac:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=ve}},setLocked:function(ve){O=ve},setClear:function(ve){be!==ve&&(be=ve,re&&(ve=1-ve),i.clearDepth(ve))},reset:function(){O=!1,te=null,Se=null,be=null,re=!1}}}function s(){let O=!1,re=null,te=null,Se=null,be=null,ve=null,Ve=null,rt=null,me=null;return{setTest:function(We){O||(We?X(i.STENCIL_TEST):ne(i.STENCIL_TEST))},setMask:function(We){re!==We&&!O&&(i.stencilMask(We),re=We)},setFunc:function(We,nt,De){(te!==We||Se!==nt||be!==De)&&(i.stencilFunc(We,nt,De),te=We,Se=nt,be=De)},setOp:function(We,nt,De){(ve!==We||Ve!==nt||rt!==De)&&(i.stencilOp(We,nt,De),ve=We,Ve=nt,rt=De)},setLocked:function(We){O=We},setClear:function(We){me!==We&&(i.clearStencil(We),me=We)},reset:function(){O=!1,re=null,te=null,Se=null,be=null,ve=null,Ve=null,rt=null,me=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],b=null,g=!1,m=null,y=null,_=null,v=null,S=null,w=null,x=null,M=new Ce(0,0,0),C=0,A=!1,L=null,U=null,B=null,R=null,I=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Q=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=Q>=2);let Z=null,ee={},Te=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),P=new _t().fromArray(Te),N=new _t().fromArray(Le);function V(O,re,te,Se){let be=new Uint8Array(4),ve=i.createTexture();i.bindTexture(O,ve),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<te;Ve++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(re+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return ve}let K={};K[i.TEXTURE_2D]=V(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=V(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=V(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=V(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),X(i.DEPTH_TEST),a.setFunc(ia),ge(!1),pe(yf),X(i.CULL_FACE),he(xs);function X(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function ne(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function ue(O,re){return f[O]!==re?(i.bindFramebuffer(O,re),f[O]=re,O===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=re),O===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=re),!0):!1}function ce(O,re){let te=p,Se=!1;if(O){te=d.get(re),te===void 0&&(te=[],d.set(re,te));let be=O.textures;if(te.length!==be.length||te[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,Ve=be.length;ve<Ve;ve++)te[ve]=i.COLOR_ATTACHMENT0+ve;te.length=be.length,Se=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,Se=!0);Se&&i.drawBuffers(te)}function fe(O){return b!==O?(i.useProgram(O),b=O,!0):!1}let ye={[Sr]:i.FUNC_ADD,[W0]:i.FUNC_SUBTRACT,[q0]:i.FUNC_REVERSE_SUBTRACT};ye[X0]=i.MIN,ye[j0]=i.MAX;let J={[K0]:i.ZERO,[Y0]:i.ONE,[J0]:i.SRC_COLOR,[Sf]:i.SRC_ALPHA,[nm]:i.SRC_ALPHA_SATURATE,[em]:i.DST_COLOR,[$0]:i.DST_ALPHA,[Z0]:i.ONE_MINUS_SRC_COLOR,[Ef]:i.ONE_MINUS_SRC_ALPHA,[tm]:i.ONE_MINUS_DST_COLOR,[Q0]:i.ONE_MINUS_DST_ALPHA,[im]:i.CONSTANT_COLOR,[sm]:i.ONE_MINUS_CONSTANT_COLOR,[rm]:i.CONSTANT_ALPHA,[am]:i.ONE_MINUS_CONSTANT_ALPHA};function he(O,re,te,Se,be,ve,Ve,rt,me,We){if(O===xs){g===!0&&(ne(i.BLEND),g=!1);return}if(g===!1&&(X(i.BLEND),g=!0),O!==V0){if(O!==m||We!==A){if((y!==Sr||S!==Sr)&&(i.blendEquation(i.FUNC_ADD),y=Sr,S=Sr),We)switch(O){case Ta:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fn:i.blendFunc(i.ONE,i.ONE);break;case _f:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:je("WebGLState: Invalid blending: ",O);break}else switch(O){case Ta:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _f:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mf:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",O);break}_=null,v=null,w=null,x=null,M.set(0,0,0),C=0,m=O,A=We}return}be=be||re,ve=ve||te,Ve=Ve||Se,(re!==y||be!==S)&&(i.blendEquationSeparate(ye[re],ye[be]),y=re,S=be),(te!==_||Se!==v||ve!==w||Ve!==x)&&(i.blendFuncSeparate(J[te],J[Se],J[ve],J[Ve]),_=te,v=Se,w=ve,x=Ve),(rt.equals(M)===!1||me!==C)&&(i.blendColor(rt.r,rt.g,rt.b,me),M.copy(rt),C=me),m=O,A=!1}function oe(O,re){O.side===Dt?ne(i.CULL_FACE):X(i.CULL_FACE);let te=O.side===gn;re&&(te=!te),ge(te),O.blending===Ta&&O.transparent===!1?he(xs):he(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let Se=O.stencilWrite;o.setTest(Se),Se&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ke(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?X(i.SAMPLE_ALPHA_TO_COVERAGE):ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function ge(O){L!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),L=O)}function pe(O){O!==H0?(X(i.CULL_FACE),O!==U&&(O===yf?i.cullFace(i.BACK):O===z0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ne(i.CULL_FACE),U=O}function Ze(O){O!==B&&(G&&i.lineWidth(O),B=O)}function ke(O,re,te){O?(X(i.POLYGON_OFFSET_FILL),(R!==re||I!==te)&&(R=re,I=te,a.getReversed()&&(re=-re,te=-te),i.polygonOffset(re,te))):ne(i.POLYGON_OFFSET_FILL)}function st(O){O?X(i.SCISSOR_TEST):ne(i.SCISSOR_TEST)}function ot(O){O===void 0&&(O=i.TEXTURE0+z-1),Z!==O&&(i.activeTexture(O),Z=O)}function pt(O,re,te){te===void 0&&(Z===null?te=i.TEXTURE0+z-1:te=Z);let Se=ee[te];Se===void 0&&(Se={type:void 0,texture:void 0},ee[te]=Se),(Se.type!==O||Se.texture!==re)&&(Z!==te&&(i.activeTexture(te),Z=te),i.bindTexture(O,re||K[O]),Se.type=O,Se.texture=re)}function H(){let O=ee[Z];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function It(){try{i.compressedTexImage2D(...arguments)}catch(O){je("WebGLState:",O)}}function Qe(){try{i.compressedTexImage3D(...arguments)}catch(O){je("WebGLState:",O)}}function Et(){try{i.texSubImage2D(...arguments)}catch(O){je("WebGLState:",O)}}function _e(){try{i.texSubImage3D(...arguments)}catch(O){je("WebGLState:",O)}}function Xt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){je("WebGLState:",O)}}function qe(){try{i.compressedTexSubImage3D(...arguments)}catch(O){je("WebGLState:",O)}}function Ye(){try{i.texStorage2D(...arguments)}catch(O){je("WebGLState:",O)}}function D(){try{i.texStorage3D(...arguments)}catch(O){je("WebGLState:",O)}}function E(){try{i.texImage2D(...arguments)}catch(O){je("WebGLState:",O)}}function j(){try{i.texImage3D(...arguments)}catch(O){je("WebGLState:",O)}}function de(O){return u[O]!==void 0?u[O]:i.getParameter(O)}function ae(O,re){u[O]!==re&&(i.pixelStorei(O,re),u[O]=re)}function xe(O){P.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),P.copy(O))}function Ae(O){N.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),N.copy(O))}function ie(O,re){let te=c.get(re);te===void 0&&(te=new WeakMap,c.set(re,te));let Se=te.get(O);Se===void 0&&(Se=i.getUniformBlockIndex(re,O.name),i.uniformBlockBinding(re,Se,Se),te.set(O,Se))}function se(O,re,te){let be=c.get(re).get(O);l[be]!==te&&(i.bindBufferBase(i.UNIFORM_BUFFER,be,te),l[be]=te)}function Me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Z=null,ee={},f={},l={},d=new WeakMap,p=[],b=null,g=!1,m=null,y=null,_=null,v=null,S=null,w=null,x=null,M=new Ce(0,0,0),C=0,A=!1,L=null,U=null,B=null,R=null,I=null,P.set(0,0,i.canvas.width,i.canvas.height),N.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:X,disable:ne,bindFramebuffer:ue,drawBuffers:ce,useProgram:fe,setBlending:he,setMaterial:oe,setFlipSided:ge,setCullFace:pe,setLineWidth:Ze,setPolygonOffset:ke,setScissorTest:st,activeTexture:ot,bindTexture:pt,unbindTexture:H,compressedTexImage2D:It,compressedTexImage3D:Qe,texImage2D:E,texImage3D:j,pixelStorei:ae,getParameter:de,updateUBOMapping:ie,uniformBlockBinding:se,texStorage2D:Ye,texStorage3D:D,texSubImage2D:Et,texSubImage3D:_e,compressedTexSubImage2D:Xt,compressedTexSubImage3D:qe,scissor:xe,viewport:Ae,reset:Me}}function yS(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,b=new FinalizationRegistry(D=>p.delete(D)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,E){return g?new OffscreenCanvas(D,E):aa("canvas")}function y(D,E,j){let de=1,ae=Ye(D);if((ae.width>j||ae.height>j)&&(de=j/Math.max(ae.width,ae.height)),de<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let xe=Math.floor(de*ae.width),Ae=Math.floor(de*ae.height);f===void 0&&(f=m(xe,Ae));let ie=E?m(xe,Ae):f;return ie.width=xe,ie.height=Ae,ie.getContext("2d").drawImage(D,0,0,xe,Ae),ze("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+xe+"x"+Ae+")."),ie}else return"data"in D&&ze("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),D;return D}function _(D){return D.generateMipmaps}function v(D){i.generateMipmap(D)}function S(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(D,E,j,de,ae,xe=!1){if(D!==null){if(i[D]!==void 0)return i[D];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Ae;de&&(Ae=e.get("EXT_texture_norm16"),Ae||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=E;if(E===i.RED&&(j===i.FLOAT&&(ie=i.R32F),j===i.HALF_FLOAT&&(ie=i.R16F),j===i.UNSIGNED_BYTE&&(ie=i.R8),j===i.UNSIGNED_SHORT&&Ae&&(ie=Ae.R16_EXT),j===i.SHORT&&Ae&&(ie=Ae.R16_SNORM_EXT)),E===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(ie=i.R8UI),j===i.UNSIGNED_SHORT&&(ie=i.R16UI),j===i.UNSIGNED_INT&&(ie=i.R32UI),j===i.BYTE&&(ie=i.R8I),j===i.SHORT&&(ie=i.R16I),j===i.INT&&(ie=i.R32I)),E===i.RG&&(j===i.FLOAT&&(ie=i.RG32F),j===i.HALF_FLOAT&&(ie=i.RG16F),j===i.UNSIGNED_BYTE&&(ie=i.RG8),j===i.UNSIGNED_SHORT&&Ae&&(ie=Ae.RG16_EXT),j===i.SHORT&&Ae&&(ie=Ae.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(ie=i.RG8UI),j===i.UNSIGNED_SHORT&&(ie=i.RG16UI),j===i.UNSIGNED_INT&&(ie=i.RG32UI),j===i.BYTE&&(ie=i.RG8I),j===i.SHORT&&(ie=i.RG16I),j===i.INT&&(ie=i.RG32I)),E===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),j===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),j===i.UNSIGNED_INT&&(ie=i.RGB32UI),j===i.BYTE&&(ie=i.RGB8I),j===i.SHORT&&(ie=i.RGB16I),j===i.INT&&(ie=i.RGB32I)),E===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),j===i.UNSIGNED_INT&&(ie=i.RGBA32UI),j===i.BYTE&&(ie=i.RGBA8I),j===i.SHORT&&(ie=i.RGBA16I),j===i.INT&&(ie=i.RGBA32I)),E===i.RGB&&(j===i.UNSIGNED_SHORT&&Ae&&(ie=Ae.RGB16_EXT),j===i.SHORT&&Ae&&(ie=Ae.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),E===i.RGBA){let se=xe?xo:it.getTransfer(ae);j===i.FLOAT&&(ie=i.RGBA32F),j===i.HALF_FLOAT&&(ie=i.RGBA16F),j===i.UNSIGNED_BYTE&&(ie=se===yt?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&Ae&&(ie=Ae.RGBA16_EXT),j===i.SHORT&&Ae&&(ie=Ae.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function x(D,E){let j;return D?E===null||E===wi||E===Tr?j=i.DEPTH24_STENCIL8:E===$n?j=i.DEPTH32F_STENCIL8:E===Ca&&(j=i.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===wi||E===Tr?j=i.DEPTH_COMPONENT24:E===$n?j=i.DEPTH_COMPONENT32F:E===Ca&&(j=i.DEPTH_COMPONENT16),j}function M(D,E){return _(D)===!0||D.isFramebufferTexture&&D.minFilter!==Kt&&D.minFilter!==zt?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function C(D){let E=new WeakRef(D);n.get(D).__ref=E,p.add(E),b.register(D,E,E)}function A(D){let E=n.get(D).__ref;E!==void 0&&(p.delete(E),b.unregister(E))}function L(D){B(D.target)}function U(D){R(D.target)}function B(D){D.removeEventListener("dispose",L),A(D),z(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function R(D){D.removeEventListener("dispose",U),A(D),Q(D)}function I(){for(let D of p){let E=D.deref();E!==void 0&&(E.isRenderTarget===!0?R(E):B(E))}p.clear(),u.clear()}function z(D){let E=n.get(D);if(E.__webglInit===void 0)return;let j=D.source,de=d.get(j);if(de){let ae=de[E.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&G(D),Object.keys(de).length===0&&d.delete(j)}n.remove(D)}function G(D){let E=n.get(D);i.deleteTexture(E.__webglTexture);let j=D.source,de=d.get(j);delete de[E.__cacheKey],a.memory.textures--}function Q(D){let E=n.get(D);E.__depthDisposeCallback&&E.__depthDisposeCallback();let j=D.depthTexture;if(j&&j.renderTarget===D&&B(j),D.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(E.__webglFramebuffer[ae]))for(let xe=0;xe<E.__webglFramebuffer[ae].length;xe++)i.deleteFramebuffer(E.__webglFramebuffer[ae][xe]);else i.deleteFramebuffer(E.__webglFramebuffer[ae]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ae])}else{if(Array.isArray(E.__webglFramebuffer))for(let ae=0;ae<E.__webglFramebuffer.length;ae++)i.deleteFramebuffer(E.__webglFramebuffer[ae]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ae=0;ae<E.__webglColorRenderbuffer.length;ae++)E.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ae]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let de=D.textures;for(let ae=0,xe=de.length;ae<xe;ae++){let Ae=n.get(de[ae]);Ae.__webglTexture&&(i.deleteTexture(Ae.__webglTexture),a.memory.textures--),n.remove(de[ae])}n.remove(D)}let W=0;function Z(){W=0}function ee(){return W}function Te(D){W=D}function Le(){let D=W;return D>=s.maxTextures&&ze("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,D}function P(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.mipmapsAutoUpdate),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function N(D,E){let j=n.get(D);if(D.isVideoTexture&&Xt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&j.__version!==D.version){let de=D.image;if(de===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(j,D,E);return}}else D.isExternalTexture&&(j.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+E)}function V(D,E){let j=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&j.__version!==D.version){oe(j,D,E);return}else D.isExternalTexture&&(j.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+E)}function K(D,E){let j=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&j.__version!==D.version){oe(j,D,E);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+E)}function X(D,E){let j=n.get(D);if(D.version>0&&j.__version!==D.version){ge(j,D,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+E)}let ne={[pn]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[sa]:i.MIRRORED_REPEAT},ue={[Kt]:i.NEAREST,[jc]:i.NEAREST_MIPMAP_NEAREST,[wr]:i.NEAREST_MIPMAP_LINEAR,[zt]:i.LINEAR,[Ra]:i.LINEAR_MIPMAP_NEAREST,[bn]:i.LINEAR_MIPMAP_LINEAR},ce={[pm]:i.NEVER,[Uf]:i.ALWAYS,[mm]:i.LESS,[Ff]:i.LEQUAL,[gm]:i.EQUAL,[Nf]:i.GEQUAL,[bm]:i.GREATER,[xm]:i.NOTEQUAL};function fe(D,E){if(E.type===$n&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===zt||E.magFilter===Ra||E.magFilter===wr||E.magFilter===bn||E.minFilter===zt||E.minFilter===Ra||E.minFilter===wr||E.minFilter===bn)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,ne[E.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,ne[E.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,ne[E.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,ue[E.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,ue[E.minFilter]),E.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,ce[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Kt||E.minFilter!==wr&&E.minFilter!==bn||E.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ye(D,E){let j=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",L),C(E));let de=E.source,ae=d.get(de);ae===void 0&&(ae={},d.set(de,ae));let xe=P(E);if(xe!==D.__cacheKey){ae[xe]===void 0&&(ae[xe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),ae[xe].usedTimes++;let Ae=ae[D.__cacheKey];Ae!==void 0&&(ae[D.__cacheKey].usedTimes--,Ae.usedTimes===0&&G(E)),D.__cacheKey=xe,D.__webglTexture=ae[xe].texture}return j}function J(D,E,j){return Math.floor(Math.floor(D/j)/E)}function he(D,E,j,de){let xe=D.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,j,de,E.data);else{xe.sort((O,re)=>O.start-re.start);let Ae=0;for(let O=1;O<xe.length;O++){let re=xe[Ae],te=xe[O],Se=re.start+re.count,be=J(te.start,E.width,4),ve=J(re.start,E.width,4);te.start<=Se+1&&be===ve&&J(te.start+te.count-1,E.width,4)===be?re.count=Math.max(re.count,te.start+te.count-re.start):(++Ae,xe[Ae]=te)}xe.length=Ae+1;let ie=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),Me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let O=0,re=xe.length;O<re;O++){let te=xe[O],Se=Math.floor(te.start/4),be=Math.ceil(te.count/4),ve=Se%E.width,Ve=Math.floor(Se/E.width),rt=be,me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ve),t.texSubImage2D(i.TEXTURE_2D,0,ve,Ve,rt,me,j,de,E.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me)}}function oe(D,E,j){let de=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(de=i.TEXTURE_3D);let ae=ye(D,E),xe=E.source;t.bindTexture(de,D.__webglTexture,i.TEXTURE0+j);let Ae=n.get(xe);if(xe.version!==Ae.__version||ae===!0){if(t.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let me=it.getPrimaries(it.workingColorSpace),We=E.colorSpace===ys?null:it.getPrimaries(E.colorSpace),nt=E.colorSpace===ys||me===We?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let se=y(E.image,!1,s.maxTextureSize);se=qe(E,se);let Me=r.convert(E.format,E.colorSpace),O=r.convert(E.type),re=w(E.internalFormat,Me,O,E.normalized,E.colorSpace,E.isVideoTexture);fe(de,E);let te,Se=E.mipmaps,be=E.isVideoTexture!==!0,ve=Ae.__version===void 0||ae===!0,Ve=xe.dataReady,rt=M(E,se);if(E.isDepthTexture)re=x(E.format===vs,E.type),ve&&(be?t.texStorage2D(i.TEXTURE_2D,1,re,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,re,se.width,se.height,0,Me,O,null));else if(E.isDataTexture)if(Se.length>0){be&&ve&&t.texStorage2D(i.TEXTURE_2D,rt,re,Se[0].width,Se[0].height);for(let me=0,We=Se.length;me<We;me++)te=Se[me],be?Ve&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,te.width,te.height,Me,O,te.data):t.texImage2D(i.TEXTURE_2D,me,re,te.width,te.height,0,Me,O,te.data);E.generateMipmaps=!1}else be?(ve&&t.texStorage2D(i.TEXTURE_2D,rt,re,se.width,se.height),Ve&&he(E,se,Me,O)):t.texImage2D(i.TEXTURE_2D,0,re,se.width,se.height,0,Me,O,se.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){be&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,re,Se[0].width,Se[0].height,se.depth);for(let me=0,We=Se.length;me<We;me++)if(te=Se[me],E.format!==li)if(Me!==null)if(be){if(Ve)if(E.layerUpdates.size>0){let nt=jf(te.width,te.height,E.format,E.type);for(let De of E.layerUpdates){let Tt=te.data.subarray(De*nt/te.data.BYTES_PER_ELEMENT,(De+1)*nt/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,De,te.width,te.height,1,Me,Tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,te.width,te.height,se.depth,Me,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,re,te.width,te.height,se.depth,0,te.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?Ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,te.width,te.height,se.depth,Me,O,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,re,te.width,te.height,se.depth,0,Me,O,te.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{be&&ve&&t.texStorage2D(i.TEXTURE_2D,rt,re,Se[0].width,Se[0].height);for(let me=0,We=Se.length;me<We;me++)te=Se[me],E.format!==li?Me!==null?be?Ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,te.width,te.height,Me,te.data):t.compressedTexImage2D(i.TEXTURE_2D,me,re,te.width,te.height,0,te.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?Ve&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,te.width,te.height,Me,O,te.data):t.texImage2D(i.TEXTURE_2D,me,re,te.width,te.height,0,Me,O,te.data)}else if(E.isDataArrayTexture)if(be){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,re,se.width,se.height,se.depth),Ve)if(E.layerUpdates.size>0){let me=jf(se.width,se.height,E.format,E.type);for(let We of E.layerUpdates){let nt=se.data.subarray(We*me/se.data.BYTES_PER_ELEMENT,(We+1)*me/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,We,se.width,se.height,1,Me,O,nt)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Me,O,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,re,se.width,se.height,se.depth,0,Me,O,se.data);else if(E.isData3DTexture)be?(ve&&t.texStorage3D(i.TEXTURE_3D,rt,re,se.width,se.height,se.depth),Ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Me,O,se.data)):t.texImage3D(i.TEXTURE_3D,0,re,se.width,se.height,se.depth,0,Me,O,se.data);else if(E.isFramebufferTexture){if(ve)if(be)t.texStorage2D(i.TEXTURE_2D,rt,re,se.width,se.height);else{let me=se.width,We=se.height;for(let nt=0;nt<rt;nt++)t.texImage2D(i.TEXTURE_2D,nt,re,me,We,0,Me,O,null),me>>=1,We>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let me=i.canvas;if(me.hasAttribute("layoutsubtree")||me.setAttribute("layoutsubtree","true"),se.parentNode!==me){me.appendChild(se),u.add(E),me.onpaint=We=>{let nt=We.changedElements;for(let De of u)nt.includes(De.image)&&(De.needsUpdate=!0)},me.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,se);else{let nt=i.RGBA,De=i.RGBA,Tt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,nt,De,Tt,se)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(be&&ve){let me=Ye(Se[0]);t.texStorage2D(i.TEXTURE_2D,rt,re,me.width,me.height)}for(let me=0,We=Se.length;me<We;me++)te=Se[me],be?Ve&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Me,O,te):t.texImage2D(i.TEXTURE_2D,me,re,Me,O,te);E.generateMipmaps=!1}else if(be){if(ve){let me=Ye(se);t.texStorage2D(i.TEXTURE_2D,rt,re,me.width,me.height)}Ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,O,se)}else t.texImage2D(i.TEXTURE_2D,0,re,Me,O,se);_(E)&&E.mipmapsAutoUpdate===!0&&v(de),Ae.__version=xe.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function ge(D,E,j){if(E.image.length!==6)return;let de=ye(D,E),ae=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+j);let xe=n.get(ae);if(ae.version!==xe.__version||de===!0){t.activeTexture(i.TEXTURE0+j);let Ae=it.getPrimaries(it.workingColorSpace),ie=E.colorSpace===ys?null:it.getPrimaries(E.colorSpace),se=E.colorSpace===ys||Ae===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let Me=E.isCompressedTexture||E.image[0].isCompressedTexture,O=E.image[0]&&E.image[0].isDataTexture,re=[];for(let De=0;De<6;De++)!Me&&!O?re[De]=y(E.image[De],!0,s.maxCubemapSize):re[De]=O?E.image[De].image:E.image[De],re[De]=qe(E,re[De]);let te=re[0],Se=r.convert(E.format,E.colorSpace),be=r.convert(E.type),ve=w(E.internalFormat,Se,be,E.normalized,E.colorSpace),Ve=E.isVideoTexture!==!0,rt=xe.__version===void 0||de===!0,me=ae.dataReady,We=M(E,te);fe(i.TEXTURE_CUBE_MAP,E);let nt;if(E.isDepthTexture){if(ve=x(E.format===vs,E.type),rt)if(Ve)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ve,te.width,te.height);else for(let De=0;De<6;De++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,ve,te.width,te.height,0,Se,be,null)}else if(Me){Ve&&rt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,We,ve,te.width,te.height);for(let De=0;De<6;De++){nt=re[De].mipmaps;for(let Tt=0;Tt<nt.length;Tt++){let an=nt[Tt];E.format!==li?Se!==null?Ve?me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,Tt,0,0,an.width,an.height,Se,an.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,Tt,ve,an.width,an.height,0,an.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,Tt,0,0,an.width,an.height,Se,be,an.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,Tt,ve,an.width,an.height,0,Se,be,an.data)}}}else{if(nt=E.mipmaps,Ve&&rt){nt.length>0&&We++;let De=Ye(re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,We,ve,De.width,De.height)}for(let De=0;De<6;De++)if(O){Ve?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,re[De].width,re[De].height,Se,be,re[De].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,ve,re[De].width,re[De].height,0,Se,be,re[De].data);for(let Tt=0;Tt<nt.length;Tt++){let Cs=nt[Tt].image[De].image;Ve?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,Tt+1,0,0,Cs.width,Cs.height,Se,be,Cs.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,Tt+1,ve,Cs.width,Cs.height,0,Se,be,Cs.data)}}else{Ve?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,Se,be,re[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,ve,Se,be,re[De]);for(let Tt=0;Tt<nt.length;Tt++){let an=nt[Tt];Ve?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,Tt+1,0,0,Se,be,an.image[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,Tt+1,ve,Se,be,an.image[De])}}}_(E)&&E.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),xe.__version=ae.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function pe(D,E,j,de,ae,xe){let Ae=r.convert(j.format,j.colorSpace),ie=r.convert(j.type),se=w(j.internalFormat,Ae,ie,j.normalized,j.colorSpace),Me=n.get(E),O=n.get(j);if(O.__renderTarget=E,!Me.__hasExternalTextures){let re=Math.max(1,E.width>>xe),te=Math.max(1,E.height>>xe);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,xe,se,re,te,E.depth,0,Ae,ie,null):t.texImage2D(ae,xe,se,re,te,0,Ae,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),_e(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,ae,O.__webglTexture,0,Et(E)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,ae,O.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(D,E,j){if(i.bindRenderbuffer(i.RENDERBUFFER,D),E.depthBuffer){let de=E.depthTexture,ae=de&&de.isDepthTexture?de.type:null,xe=x(E.stencilBuffer,ae),Ae=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et(E),xe,E.width,E.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et(E),xe,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,xe,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,D)}else{let de=E.textures;for(let ae=0;ae<de.length;ae++){let xe=de[ae],Ae=r.convert(xe.format,xe.colorSpace),ie=r.convert(xe.type),se=w(xe.internalFormat,Ae,ie,xe.normalized,xe.colorSpace);_e(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et(E),se,E.width,E.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et(E),se,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,se,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ke(D,E,j){let de=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=n.get(E.depthTexture);ae.__renderTarget=E;let xe=de?E.depthTexture.image[0]:E.depthTexture.image;(!ae.__webglTexture||xe.width!==E.width||xe.height!==E.height)&&(xe.width=E.width,xe.height=E.height,E.depthTexture.needsUpdate=!0),de?X(E.depthTexture,0):N(E.depthTexture,0);let Ae=ae.__webglTexture,ie=Et(E),se=de?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,Me=E.depthTexture.format===vs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===ls)_e(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,se,Ae,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Me,se,Ae,0);else if(E.depthTexture.format===vs)_e(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,se,Ae,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Me,se,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(D){let E=n.get(D),j=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let de=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),de){let ae=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,de.removeEventListener("dispose",ae)};de.addEventListener("dispose",ae),E.__depthDisposeCallback=ae}E.__boundDepthTexture=de}if(D.depthTexture&&!E.__autoAllocateDepthBuffer)if(j)for(let de=0;de<6;de++)ke(E.__webglFramebuffer[de],D,de);else D.texture.mipmaps.length>0?ke(E.__webglFramebuffer[0],D,0):ke(E.__webglFramebuffer,D,0);else if(j){E.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[de]),E.__webglDepthbuffer[de]===void 0)E.__webglDepthbuffer[de]=i.createRenderbuffer(),Ze(E.__webglDepthbuffer[de],D,!1);else{let ae=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=E.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,xe)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Ze(E.__webglDepthbuffer,D,!1);else{let ae=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(D,E,j){let de=n.get(D);E!==void 0&&pe(de.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&st(D)}function pt(D){let E=D.texture,j=n.get(D),de=n.get(E);D.addEventListener("dispose",U),C(D);let ae=D.textures,xe=D.isWebGLCubeRenderTarget===!0,Ae=ae.length>1;if(Ae||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=E.version,a.memory.textures++),xe){j.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(E.mipmaps.length>0){j.__webglFramebuffer[ie]=[];for(let se=0;se<E.mipmaps.length;se++)j.__webglFramebuffer[ie][se]=i.createFramebuffer()}else j.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(E.mipmaps.length>0){j.__webglFramebuffer=[];for(let ie=0;ie<E.mipmaps.length;ie++)j.__webglFramebuffer[ie]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let ie=0,se=ae.length;ie<se;ie++){let Me=n.get(ae[ie]);Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&_e(D)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let ie=0;ie<ae.length;ie++){let se=ae[ie];j.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[ie]);let Me=r.convert(se.format,se.colorSpace),O=r.convert(se.type),re=w(se.internalFormat,Me,O,se.normalized,se.colorSpace,D.isXRRenderTarget===!0),te=Et(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,re,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,j.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),Ze(j.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),fe(i.TEXTURE_CUBE_MAP,E);for(let ie=0;ie<6;ie++)if(E.mipmaps.length>0)for(let se=0;se<E.mipmaps.length;se++)pe(j.__webglFramebuffer[ie][se],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,se);else pe(j.__webglFramebuffer[ie],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);_(E)?v(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Ae){for(let ie=0,se=ae.length;ie<se;ie++){let Me=ae[ie],O=n.get(Me),re=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(re=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,O.__webglTexture),fe(re,Me),pe(j.__webglFramebuffer,D,Me,i.COLOR_ATTACHMENT0+ie,re,0),_(Me)&&v(re)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ie=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,de.__webglTexture),fe(ie,E),E.mipmaps.length>0)for(let se=0;se<E.mipmaps.length;se++)pe(j.__webglFramebuffer[se],D,E,i.COLOR_ATTACHMENT0,ie,se);else pe(j.__webglFramebuffer,D,E,i.COLOR_ATTACHMENT0,ie,0);_(E)?v(ie):E.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&st(D)}function H(D){let E=D.textures;for(let j=0,de=E.length;j<de;j++){let ae=E[j];if(_(ae)&&ae.mipmapsAutoUpdate===!0){let xe=S(D),Ae=n.get(ae).__webglTexture;t.bindTexture(xe,Ae),v(xe),t.unbindTexture()}}}let It=[];function Qe(D){if(D.samples>0){if(_e(D)===!1){let E=D.textures,j=D.width,de=D.height,ae=i.COLOR_BUFFER_BIT,xe=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(D),ie=E.length>1;if(ie)for(let Me=0;Me<E.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Me=0;Me<E.length;Me++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Me]);let O=n.get(E[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,j,de,0,0,j,de,ae,i.NEAREST),l===!0&&(It.length=0,It.push(i.COLOR_ATTACHMENT0+Me),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&It.push(xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,It))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let Me=0;Me<E.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Me]);let O=n.get(E[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,O,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let E=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Et(D){return Math.min(s.maxSamples,D.samples)}function _e(D){let E=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Xt(D){let E=a.render.frame;h.get(D)!==E&&(h.set(D,E),D.update())}function qe(D,E){let j=D.colorSpace,de=D.format,ae=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||j!==Dn&&j!==ys&&(it.getTransfer(j)===yt?(de!==li||ae!==Vn)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",j)),E}function Ye(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Le,this.resetTextureUnits=Z,this.getTextureUnits=ee,this.setTextureUnits=Te,this.setTexture2D=N,this.setTexture2DArray=V,this.setTexture3D=K,this.setTextureCube=X,this.rebindTextures=ot,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=_e,this.dispose=I}function _S(i,e){function t(n,s=ys){let r,a=it.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===Yc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Af)return i.BYTE;if(n===Rf)return i.SHORT;if(n===Ca)return i.UNSIGNED_SHORT;if(n===Kc)return i.INT;if(n===wi)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===xn)return i.HALF_FLOAT;if(n===Df)return i.ALPHA;if(n===If)return i.RGB;if(n===li)return i.RGBA;if(n===ls)return i.DEPTH_COMPONENT;if(n===vs)return i.DEPTH_STENCIL;if(n===Zc)return i.RED;if(n===$c)return i.RED_INTEGER;if(n===Gs)return i.RG;if(n===Qc)return i.RG_INTEGER;if(n===eh)return i.RGBA_INTEGER;if(n===Qo||n===el||n===tl||n===nl)if(a===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===el)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===nl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===el)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===tl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===nl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===th||n===nh||n===ih||n===sh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===th)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ih)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rh||n===ah||n===oh||n===lh||n===ch||n===il||n===hh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rh||n===ah)return a===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===lh)return r.COMPRESSED_R11_EAC;if(n===ch)return r.COMPRESSED_SIGNED_R11_EAC;if(n===il)return r.COMPRESSED_RG11_EAC;if(n===hh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===uh||n===fh||n===dh||n===ph||n===mh||n===gh||n===bh||n===xh||n===vh||n===yh||n===_h||n===Mh||n===Sh||n===Eh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===uh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ph)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_h)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Eh)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wh||n===Th||n===Ah)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===wh)return a===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Th)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ah)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rh||n===Ch||n===sl||n===Ph)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ch)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ph)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var MS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,SS=`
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

}`,nd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Po(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new At({vertexShader:MS,fragmentShader:SS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new kt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},id=class extends Ni{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,b=typeof XRWebGLBinding<"u",g=new nd,m={},y=t.getContextAttributes(),_=null,v=null,S=[],w=[],x=new le,M=null,C=null,A=new en;A.viewport=new _t;let L=new en;L.viewport=new _t;let U=[A,L],B=new Wc,R=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(P){let N=S[P];return N===void 0&&(N=new ha,S[P]=N),N.getTargetRaySpace()},this.getControllerGrip=function(P){let N=S[P];return N===void 0&&(N=new ha,S[P]=N),N.getGripSpace()},this.getHand=function(P){let N=S[P];return N===void 0&&(N=new ha,S[P]=N),N.getHandSpace()};function z(P){let N=w.indexOf(P.inputSource);if(N===-1)return;let V=S[N];V!==void 0&&(V.update(P.inputSource,P.frame,c||a),V.dispatchEvent({type:P.type,data:P.inputSource}))}function G(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Q);for(let P=0;P<S.length;P++){let N=w[P];N!==null&&(w[P]=null,S[P].disconnect(N))}R=null,I=null,g.reset();for(let P in m)delete m[P];if(e.setRenderTarget(_),d=null,f=null,u=null,s=null,v=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),C!==null){let P=C.camera;P.fov=C.fov,P.zoom=C.zoom,P.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(P){r=P,n.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(P){o=P,n.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(P){c=P},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(P){if(s=P,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let V=null,K=null,X=null;y.depth&&(X=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,V=y.stencil?vs:ls,K=y.stencil?Tr:wi);let ne={colorFormat:t.RGBA8,depthFormat:X,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ne),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new tn(f.textureWidth,f.textureHeight,{format:li,type:Vn,depthTexture:new cs(f.textureWidth,f.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let V={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,V),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new tn(d.framebufferWidth,d.framebufferHeight,{format:li,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Le.setContext(s),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(P){for(let N=0;N<P.removed.length;N++){let V=P.removed[N],K=w.indexOf(V);K>=0&&(w[K]=null,S[K].disconnect(V))}for(let N=0;N<P.added.length;N++){let V=P.added[N],K=w.indexOf(V);if(K===-1){for(let ne=0;ne<S.length;ne++)if(ne>=w.length){w.push(V),K=ne;break}else if(w[ne]===null){w[ne]=V,K=ne;break}if(K===-1)break}let X=S[K];X&&X.connect(V)}}function W(P,N){N===null?P.matrixWorld.copy(P.matrix):P.matrixWorld.multiplyMatrices(N.matrixWorld,P.matrix),P.matrixWorldInverse.copy(P.matrixWorld).invert()}this.updateCamera=function(P){if(s===null)return;let N=P.near,V=P.far;g.texture!==null&&(g.depthNear>0&&(N=g.depthNear),g.depthFar>0&&(V=g.depthFar)),B.near=L.near=A.near=N,B.far=L.far=A.far=V,(R!==B.near||I!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),R=B.near,I=B.far),B.layers.mask=P.layers.mask|6,A.layers.mask=B.layers.mask&-5,L.layers.mask=B.layers.mask&-3;let K=P.parent,X=B.cameras;W(B,K);for(let ne=0;ne<X.length;ne++)W(X[ne],K);B.projectionMatrix.copy(A.projectionMatrix),B.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&P.isPerspectiveCamera&&(C={camera:P,fov:P.fov,zoom:P.zoom}),Z(P,B,K)};function Z(P,N,V){V===null?P.matrix.copy(N.matrixWorld):(P.matrix.copy(V.matrixWorld),P.matrix.invert(),P.matrix.multiply(N.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(N.projectionMatrix),P.projectionMatrixInverse.copy(N.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=fr*2*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(P){l=P,f!==null&&(f.fixedFoveation=P),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=P)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(P){return m[P]};let ee=null;function Te(P,N){if(h=N.getViewerPose(c||a),p=N,h!==null){let V=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let K=!1;V.length!==B.cameras.length&&(B.cameras.length=0,K=!0);for(let ce=0;ce<V.length;ce++){let fe=V[ce],ye=null;if(d!==null)ye=d.getViewport(fe);else{let he=u.getViewSubImage(f,fe);ye=he.viewport,ce===0&&(e.setRenderTargetTextures(v,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(v))}let J=U[ce];J===void 0&&(J=new en,J.layers.enable(ce),J.viewport=new _t,U[ce]=J),J.matrix.fromArray(fe.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(fe.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(ye.x,ye.y,ye.width,ye.height),ce===0&&(B.matrix.copy(J.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),K===!0&&B.cameras.push(J)}let X=s.enabledFeatures;if(X&&X.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){u=n.getBinding();let ce=u.getDepthInformation(V[0]);ce&&ce.isValid&&ce.texture&&g.init(ce,s.renderState)}if(X&&X.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let ce=0;ce<V.length;ce++){let fe=V[ce].camera;if(fe){let ye=m[fe];ye||(ye=new Po,m[fe]=ye);let J=u.getCameraImage(fe);ye.sourceTexture=J}}}}for(let V=0;V<S.length;V++){let K=w[V],X=S[V];K!==null&&X!==void 0&&X.update(K,N,c||a)}ee&&ee(P,N),N.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:N}),p=null}let Le=new Qm;Le.setAnimationLoop(Te),this.setAnimationLoop=function(P){ee=P},this.dispose=function(){}}},ES=new Oe,cg=new Ke;cg.set(-1,0,0,0,1,0,0,0,1);function wS(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Wf(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,_,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),b(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,y,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===gn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===gn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=e.get(m),_=y.envMap,v=y.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(ES.makeRotationFromEuler(v)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(cg),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=_*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===gn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function b(g,m){let y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function TS(i,e,t,n){let s={},r={};function a(y,_){let v=_.program;n.uniformBlockBinding(y,v,s[y.id])}function o(y,_){let v=s[y.id];v===void 0&&(p(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",g));let S=_.program;n.updateUBOMapping(y,S);let w=e.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let _=i.createBuffer(),v=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,v,S),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(y){let _=s[y.id],v=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,x=v.length;w<x;w++){let M=v[w];if(Array.isArray(M))for(let C=0,A=M.length;C<A;C++)h(M[C],w,C,S);else h(M,w,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,_,v,S){if(f(y,_,v,S)===!0){let w=y.__offset,x=y.value;if(Array.isArray(x)){let M=0;for(let C=0;C<x.length;C++){let A=x[C],L=b(A,!0);u(A,y.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function u(y,_,v){typeof y=="number"||typeof y=="boolean"?_[v]=y:y.isMatrix3?(_[v]=y.elements[0],_[v+1]=y.elements[1],_[v+2]=y.elements[2],_[v+3]=0,_[v+4]=y.elements[3],_[v+5]=y.elements[4],_[v+6]=y.elements[5],_[v+7]=0,_[v+8]=y.elements[6],_[v+9]=y.elements[7],_[v+10]=y.elements[8],_[v+11]=0):ArrayBuffer.isView(y)?_.set(y.subarray(0,_.length-v),v):y.toArray(_,v)}function f(y,_,v,S){let w=y.value,x=_+"_"+v;if(Array.isArray(w)){S[x]===void 0&&(S[x]=[]);let M=S[x],C=!1;for(let A=0;A<w.length;A++)d(w[A],M,A)===!0&&(C=!0);return C}return d(w,S,x)}function d(y,_,v){if(_[v]===void 0)return typeof y=="number"||typeof y=="boolean"?_[v]=y:ArrayBuffer.isView(y)?_[v]=y.slice():_[v]=y.clone(),!0;{let S=_[v];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return _[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function p(y){let _=y.uniforms,v=0,S=16;for(let x=0,M=_.length;x<M;x++){let C=Array.isArray(_[x])?_[x]:[_[x]];for(let A=0,L=C.length;A<L;A++){let U=C[A],B=Array.isArray(U.value)?U.value:[U.value],R=Array.isArray(_[x])||Array.isArray(U.value),I=v;for(let G=0,Q=B.length;G<Q;G++){let W=B[G],Z=b(W,R),ee=v%S,Te=ee%Z.boundary,Le=ee+Te;v+=Te,Le!==0&&S-Le<Z.storage&&(v+=S-Le),G===0&&(I=v),v+=Z.storage}let z=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new z((v-I)/Float32Array.BYTES_PER_ELEMENT),U.__offset=I}}let w=v%S;return w>0&&(v+=S-w),y.__size=v,y.__cache={},this}function b(y,_){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",y),_===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(y){let _=y.target;_.removeEventListener("dispose",g),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var AS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function RS(){return Gi===null&&(Gi=new Ui(AS,16,16,Gs,xn),Gi.name="DFG_LUT",Gi.minFilter=zt,Gi.magFilter=zt,Gi.wrapS=ii,Gi.wrapT=ii,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var Oh=class{constructor(e={}){let{canvas:t=vm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Vn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let b=d,g=new Set([eh,Qc,$c]),m=new Set([Vn,wi,Ca,Tr,Yc,Jc]),y=new Uint32Array(4),_=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},S=null,w=null,x=[],M=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,U=null,B=null,R=null,I=null;this._outputColorSpace=vt;let z=0,G=0,Q=null,W=-1,Z=null,ee=new _t,Te=new _t,Le=null,P=new Ce(0),N=0,V=t.width,K=t.height,X=1,ne=null,ue=null,ce=new _t(0,0,V,K),fe=new _t(0,0,V,K),ye=!1,J=new Bs,he=new Dc,oe=!1,ge=!1,pe=new Oe,Ze=new F,ke=new _t,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function pt(){return Q===null?X:1}let H=n;function It(T,k){return t.getContext(T,k)}let Qe,Et,_e,Xt,qe,Ye,D,E,j,de,ae,xe,Ae,ie,se,Me,O,re,te,Se,be,ve,Ve;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",We,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",De,!1),H===null){let k="webgl2";if(H=It(k,T),H===null)throw It(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}rt()}catch(T){throw t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",De,!1),je("WebGLRenderer: "+T.message),T}function rt(){Qe=new B1(H),Qe.init(),be=new _S(H,Qe),Et=new R1(H,Qe,e,be),_e=new vS(H,Qe),Et.reversedDepthBuffer&&f&&_e.buffers.depth.setReversed(!0),B=H.createFramebuffer(),R=H.createFramebuffer(),I=H.createFramebuffer(),Xt=new G1(H),qe=new rS,Ye=new yS(H,Qe,_e,qe,Et,be,Xt),D=new k1(A),E=new Wv(H),ve=new T1(H,E),j=new H1(H,E,Xt,ve),de=new W1(H,j,E,ve,Xt),re=new V1(H,Et,Ye),se=new C1(qe),ae=new sS(A,D,Qe,Et,ve,se),xe=new wS(A,qe),Ae=new oS,ie=new dS(Qe),O=new w1(A,D,_e,de,p,l),Me=new xS(A,de,Et),Ve=new TS(H,Xt,Et,_e),te=new A1(H,Qe,Xt),Se=new z1(H,Qe,Xt),Xt.programs=ae.programs,A.capabilities=Et,A.extensions=Qe,A.properties=qe,A.renderLists=Ae,A.shadowMap=Me,A.state=_e,A.info=Xt}b!==Vn&&(C=new X1(b,t.width,t.height,o,s,r));let me=new id(A,H);this.xr=me,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let T=Qe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Qe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(T){T!==void 0&&(X=T,this.setSize(V,K,!1))},this.getSize=function(T){return T.set(V,K)},this.setSize=function(T,k,$=!0){if(me.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}V=T,K=k,t.width=Math.floor(T*X),t.height=Math.floor(k*X),$===!0&&(t.style.width=T+"px",t.style.height=k+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(V*X,K*X).floor()},this.setDrawingBufferSize=function(T,k,$){V=T,K=k,X=$,t.width=Math.floor(T*$),t.height=Math.floor(k*$),this.setViewport(0,0,T,k)},this.setEffects=function(T){if(b===Vn){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let k=0;k<T.length;k++)if(T[k].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ee)},this.getViewport=function(T){return T.copy(ce)},this.setViewport=function(T,k,$,q){T.isVector4?ce.set(T.x,T.y,T.z,T.w):ce.set(T,k,$,q),_e.viewport(ee.copy(ce).multiplyScalar(pt()).round())},this.getScissor=function(T){return T.copy(fe)},this.setScissor=function(T,k,$,q){T.isVector4?fe.set(T.x,T.y,T.z,T.w):fe.set(T,k,$,q),_e.scissor(Te.copy(fe).multiplyScalar(pt()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(T){_e.setScissorTest(ye=T)},this.setOpaqueSort=function(T){ne=T},this.setTransparentSort=function(T){ue=T},this.getClearColor=function(T){return T.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,$=!0){let q=0;if(T){let Y=!1;if(Q!==null){let Re=Q.texture.format;Y=g.has(Re)}if(Y){let Re=Q.texture.type,Fe=m.has(Re),Ee=O.getClearColor(),Ie=O.getClearAlpha(),Be=Ee.r,et=Ee.g,ft=Ee.b;Fe?(y[0]=Be,y[1]=et,y[2]=ft,y[3]=Ie,H.clearBufferuiv(H.COLOR,0,y)):(_[0]=Be,_[1]=et,_[2]=ft,_[3]=Ie,H.clearBufferiv(H.COLOR,0,_))}else q|=H.COLOR_BUFFER_BIT}k&&(q|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(q|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&H.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),U=T},this.dispose=function(){t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",De,!1),O.dispose(),Ae.dispose(),ie.dispose(),Ye.dispose(),qe.dispose(),D.dispose(),de.dispose(),j.dispose(),ve.dispose(),Ve.dispose(),ae.dispose(),me.dispose(),me.removeEventListener("sessionstart",Lp),me.removeEventListener("sessionend",Fp),tr.stop()};function We(T){T.preventDefault(),vo("WebGLRenderer: Context Lost."),L=!0}function nt(){vo("WebGLRenderer: Context Restored."),L=!1;let T=Xt.autoReset,k=Me.enabled,$=Me.autoUpdate,q=Me.needsUpdate,Y=Me.type;rt(),Xt.autoReset=T,Me.enabled=k,Me.autoUpdate=$,Me.needsUpdate=q,Me.type=Y}function De(T){je("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Tt(T){let k=T.target;k.removeEventListener("dispose",Tt),an(k)}function an(T){Cs(T),qe.remove(T)}function Cs(T){let k=qe.get(T).programs;k!==void 0&&(k.forEach(function($){ae.releaseProgram($)}),T.isShaderMaterial&&ae.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,$,q,Y,Re){k===null&&(k=st);let Fe=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Ee=tx(T,k,$,q,Y);_e.setMaterial(q,Fe);let Ie=$.index,Be=1;if(q.wireframe===!0){if(Ie=j.getWireframeAttribute($),Ie===void 0)return;Be=2}let et=$.drawRange,ft=$.attributes.position,Ne=et.start*Be,dt=(et.start+et.count)*Be;Re!==null&&(Ne=Math.max(Ne,Re.start*Be),dt=Math.min(dt,(Re.start+Re.count)*Be)),Ie!==null?(Ne=Math.max(Ne,0),dt=Math.min(dt,Ie.count)):ft!=null&&(Ne=Math.max(Ne,0),dt=Math.min(dt,ft.count));let Jt=dt-Ne;if(Jt<0||Jt===1/0)return;ve.setup(Y,q,Ee,$,Ie);let Lt,Ct=te;if(Ie!==null&&(Lt=E.get(Ie),Ct=Se,Ct.setIndex(Lt)),Y.isMesh)q.wireframe===!0?(_e.setLineWidth(q.wireframeLinewidth*pt()),Ct.setMode(H.LINES)):Ct.setMode(H.TRIANGLES);else if(Y.isLine){let yn=q.linewidth;yn===void 0&&(yn=1),_e.setLineWidth(yn*pt()),Y.isLineSegments?Ct.setMode(H.LINES):Y.isLineLoop?Ct.setMode(H.LINE_LOOP):Ct.setMode(H.LINE_STRIP)}else Y.isPoints?Ct.setMode(H.POINTS):Y.isSprite&&Ct.setMode(H.TRIANGLES);if(Y.isBatchedMesh)if(Qe.get("WEBGL_multi_draw"))Ct.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let yn=Y._multiDrawStarts,Ue=Y._multiDrawCounts,Cn=Y._multiDrawCount,Mt=Ie?E.get(Ie).bytesPerElement:1,nr=qe.get(q).currentProgram.getUniforms();for(let _n=0;_n<Cn;_n++)nr.setValue(H,"_gl_DrawID",_n),Ct.render(yn[_n]/Mt,Ue[_n])}else if(Y.isInstancedMesh)Ct.renderInstances(Ne,Jt,Y.count);else if($.isInstancedBufferGeometry){let yn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ue=Math.min($.instanceCount,yn);Ct.renderInstances(Ne,Jt,Ue)}else Ct.render(Ne,Jt)};function Ip(T,k,$,q){U!==null&&T.isNodeMaterial&&U.setObject(q,T),oe===!0&&se.setState(T,$,!1),T.transparent===!0&&T.side===Dt&&T.forceSinglePass===!1?(T.side=gn,T.needsUpdate=!0,Qa(T,k,q),T.side=ai,T.needsUpdate=!0,Qa(T,k,q),T.side=Dt):Qa(T,k,q)}this.compile=function(T,k,$=null){$===null&&($=T),U!==null&&U.renderStart(T,k,$),w=ie.get($),w.init(k),M.push(w),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),T!==$&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),ge=this.localClippingEnabled,oe=se.init(this.clippingPlanes,ge),oe===!0&&se.setGlobalState(this.clippingPlanes,k),U!==null&&Me.render(w.state.shadowsArray,$,k);let q=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Re=Y.material;if(Re)if(Array.isArray(Re))for(let Fe=0;Fe<Re.length;Fe++){let Ee=Re[Fe];Ip(Ee,$,k,Y),q.add(Ee)}else Ip(Re,$,k,Y),q.add(Re)}),w=M.pop(),U!==null&&U.renderEnd(),q},this.compileAsync=function(T,k,$=null){let q=this.compile(T,k,$);return new Promise(Y=>{function Re(){if(q.forEach(function(Fe){let Ie=qe.get(Fe).currentProgram;(Ie===void 0||Ie.isReady())&&q.delete(Fe)}),q.size===0){Y(T);return}setTimeout(Re,10)}Qe.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let Eu=null;function Qb(T){Eu&&Eu(T)}function Lp(){tr.stop()}function Fp(){tr.start()}let tr=new Qm;tr.setAnimationLoop(Qb),typeof self<"u"&&tr.setContext(self),this.setAnimationLoop=function(T){Eu=T,me.setAnimationLoop(T),T===null?tr.stop():tr.start()},me.addEventListener("sessionstart",Lp),me.addEventListener("sessionend",Fp),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(T,k);let $=me.enabled===!0&&me.isPresenting===!0,q=C!==null&&(Q===null||$)&&C.begin(A,Q);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(k),k=me.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,k,Q),w=ie.get(T,M.length),w.init(k),w.state.textureUnits=Ye.getTextureUnits(),M.push(w),pe.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?he.setFromArrayCamera(k):J.setFromProjectionMatrix(pe,si,k.reversedDepth),ge=this.localClippingEnabled,oe=se.init(this.clippingPlanes,ge),S=Ae.get(T,x.length),S.init(),x.push(S),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let Fe=A.xr.getDepthSensingMesh();Fe!==null&&wu(Fe,k,-1/0,A.sortObjects)}wu(T,k,0,A.sortObjects),S.finish(),U!==null&&U.updateLights(w.state.lightsArray),A.sortObjects===!0&&S.sort(ne,ue),ot=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,ot&&O.addToRenderList(S,T),this.info.autoReset===!0&&this.info.reset(),oe===!0&&se.beginShadows();let Y=w.state.shadowsArray;if(Me.render(Y,T,k),oe===!0&&se.endShadows(),(q&&C.hasRenderPass())===!1){let Fe=S.opaque,Ee=S.transmissive;if(w.setupLights(),k.isArrayCamera){let Ie=k.cameras;if(Ee.length>0)for(let Be=0,et=Ie.length;Be<et;Be++){let ft=Ie[Be];Up(Fe,Ee,T,ft)}ot&&O.render(T);for(let Be=0,et=Ie.length;Be<et;Be++){let ft=Ie[Be];Np(S,T,ft,ft.viewport)}}else Ee.length>0&&Up(Fe,Ee,T,k),ot&&O.render(T),Np(S,T,k)}Q!==null&&G===0&&(Ye.updateMultisampleRenderTarget(Q),Ye.updateRenderTargetMipmap(Q)),q&&C.end(A),T.isScene===!0&&T.onAfterRender(A,T,k),ve.resetDefaultState(),W=-1,Z=null,M.pop(),M.length>0?(w=M[M.length-1],Ye.setTextureUnits(w.state.textureUnits),oe===!0&&se.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,U!==null&&U.renderEnd()};function wu(T,k,$,q){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Fe=k.isArrayCamera?he:J;if(!T.frustumCulled||T.intersectsFrustum(Fe)){q&&ke.setFromMatrixPosition(T.matrixWorld).applyMatrix4(pe);let Ee=de.update(T),Ie=T.material;Ie.visible&&S.push(T,Ee,Ie,$,ke.z,null,k)}}else if(T.isMesh||T.isLine||T.isPoints){let Fe=k.isArrayCamera?he:J;if(!T.frustumCulled||T.intersectsFrustum(Fe)){let Ee=de.update(T),Ie=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ke.copy(T.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),ke.copy(Ee.boundingSphere.center)),ke.applyMatrix4(T.matrixWorld).applyMatrix4(pe)),Array.isArray(Ie)){let Be=Ee.groups;for(let et=0,ft=Be.length;et<ft;et++){let Ne=Be[et],dt=Ie[Ne.materialIndex];dt&&dt.visible&&S.push(T,Ee,dt,$,ke.z,Ne,k)}}else Ie.visible&&S.push(T,Ee,Ie,$,ke.z,null,k)}}}let Re=T.children;for(let Fe=0,Ee=Re.length;Fe<Ee;Fe++)wu(Re[Fe],k,$,q)}function Np(T,k,$,q){let{opaque:Y,transmissive:Re,transparent:Fe}=T;w.setupLightsView($),oe===!0&&se.setGlobalState(A.clippingPlanes,$),q&&_e.viewport(ee.copy(q)),Y.length>0&&Bl(Y,k,$),Re.length>0&&Bl(Re,k,$),Fe.length>0&&Bl(Fe,k,$),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Up(T,k,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[q.id]===void 0){let Ne=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[q.id]=new tn(1,1,{generateMipmaps:!0,type:Ne?xn:Vn,minFilter:bn,samples:Math.max(4,Et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let Re=w.state.transmissionRenderTarget[q.id],Fe=q.viewport||ee;Re.setSize(Fe.z*A.transmissionResolutionScale,Fe.w*A.transmissionResolutionScale);let Ee=A.getRenderTarget(),Ie=A.getActiveCubeFace(),Be=A.getActiveMipmapLevel();A.setRenderTarget(Re),A.getClearColor(P),N=A.getClearAlpha(),N<1&&A.setClearColor(16777215,.5),A.clear(),ot&&O.render($);let et=A.toneMapping;A.toneMapping=oi;let ft=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),w.setupLightsView(q),oe===!0&&se.setGlobalState(A.clippingPlanes,q),Bl(T,$,q),Ye.updateMultisampleRenderTarget(Re),Ye.updateRenderTargetMipmap(Re),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let dt=0,Jt=k.length;dt<Jt;dt++){let Lt=k[dt],{object:Ct,geometry:yn,material:Ue,group:Cn}=Lt;if(Ue.side===Dt&&Ct.layers.test(q.layers)){let Mt=Ue.side;Ue.side=gn,Ue.needsUpdate=!0,Op(Ct,$,q,yn,Ue,Cn),Ue.side=Mt,Ue.needsUpdate=!0,Ne=!0}}Ne===!0&&(Ye.updateMultisampleRenderTarget(Re),Ye.updateRenderTargetMipmap(Re))}A.setRenderTarget(Ee,Ie,Be),A.setClearColor(P,N),ft!==void 0&&(q.viewport=ft),A.toneMapping=et}function Bl(T,k,$){let q=k.isScene===!0?k.overrideMaterial:null;for(let Y=0,Re=T.length;Y<Re;Y++){let Fe=T[Y],{object:Ee,geometry:Ie,group:Be}=Fe,et=Fe.material;et.allowOverride===!0&&q!==null&&(et=q),Ee.layers.test($.layers)&&Op(Ee,k,$,Ie,et,Be)}}function Op(T,k,$,q,Y,Re){U!==null&&Y.isNodeMaterial&&U.setObject(T,Y),T.onBeforeRender(A,k,$,q,Y,Re),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(A,k,$,q,T,Re),Y.transparent===!0&&Y.side===Dt&&Y.forceSinglePass===!1?(Y.side=gn,Y.needsUpdate=!0,A.renderBufferDirect($,k,q,Y,T,Re),Y.side=ai,Y.needsUpdate=!0,A.renderBufferDirect($,k,q,Y,T,Re),Y.side=Dt):A.renderBufferDirect($,k,q,Y,T,Re),T.onAfterRender(A,k,$,q,Y,Re)}function kp(T){let k=0;for(let $ of T)$.texture!==null&&k++;return k}function Qa(T,k,$){k.isScene!==!0&&(k=st);let q=qe.get(T),Y=w.state.lights,Re=w.state.shadowsArray,Fe=Y.state.version,Ee=ae.getParameters(T,Y.state,Re,k,$,w.state.lightProbeGridArray),Ie=ae.getProgramCacheKey(Ee),Be=q.programs;q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?k.environment:null,q.fog=k.fog;let et=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;q.envMap=D.get(T.envMap||q.environment,et),q.envMapRotation=q.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Be===void 0&&(T.addEventListener("dispose",Tt),Be=new Map,q.programs=Be,q.programVariants=new Map);let ft=Be.get(Ie);if(ft!==void 0){if(q.currentProgram===ft&&q.lightsStateVersion===Fe)return Hp(T,Ee),ft}else Ee.uniforms=ae.getUniforms(T),U!==null&&T.isNodeMaterial&&U.build(T,$,Ee),T.onBeforeCompile(Ee,A),ft=ae.acquireProgram(Ee,Ie),Be.set(Ie,ft),q.uniforms=Ee.uniforms;let Ne=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ne.clippingPlanes=se.uniform),Hp(T,Ee),q.needsLights=ix(T),q.lightsStateVersion=Fe,q.needsLights&&(Ne.ambientLightColor.value=Y.state.ambient,Ne.lightProbe.value=Y.state.probe,Ne.sunLights.value=Y.state.sun,Ne.sunLightShadows.value=Y.state.sunShadow,Ne.directionalLights.value=Y.state.directional,Ne.directionalLightShadows.value=Y.state.directionalShadow,Ne.spotLights.value=Y.state.spot,Ne.spotLightShadows.value=Y.state.spotShadow,Ne.rectAreaLights.value=Y.state.rectArea,Ne.ltc_1.value=Y.state.rectAreaLTC1,Ne.ltc_2.value=Y.state.rectAreaLTC2,Ne.pointLights.value=Y.state.point,Ne.pointLightShadows.value=Y.state.pointShadow,Ne.hemisphereLights.value=Y.state.hemi,Ne.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ne.sunShadowCascade.value=Y.state.sunShadowCascade,Ne.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ne.spotLightMatrix.value=Y.state.spotLightMatrix,Ne.spotLightMap.value=Y.state.spotLightMap,Ne.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=kp(w.state.lightProbeGridArray),q.currentProgram=ft,q.uniformsList=null,ft}function ex(T,k,$,q,Y){let Re=qe.get(T),Fe=Re.currentProgram.id+","+q+","+Y,Ee=Re.programVariants.get(Fe);return Ee===void 0?(Ee=Qa(T,k,$),Re.programVariants.set(Fe,Ee)):(Re.currentProgram=Ee,Re.uniformsList=null,Re.outputColorSpace=q,Re.toneMapping=Y),Ee}function Bp(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=Ia.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function Hp(T,k){let $=qe.get(T);$.outputColorSpace=k.outputColorSpace,$.batching=k.batching,$.batchingColor=k.batchingColor,$.instancing=k.instancing,$.instancingColor=k.instancingColor,$.instancingMorph=k.instancingMorph,$.skinning=k.skinning,$.morphTargets=k.morphTargets,$.morphNormals=k.morphNormals,$.morphColors=k.morphColors,$.morphTargetsCount=k.morphTargetsCount,$.numClippingPlanes=k.numClippingPlanes,$.numIntersection=k.numClipIntersection,$.vertexAlphas=k.vertexAlphas,$.vertexTangents=k.vertexTangents,$.toneMapping=k.toneMapping}function tx(T,k,$,q,Y){k.isScene!==!0&&(k=st),Ye.resetTextureUnits();let Re=k.fog,Fe=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?k.environment:null,Ee=Q===null?A.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:it.workingColorSpace,Ie=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Be=D.get(q.envMap||Fe,Ie),et=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ft=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ne=!!$.morphAttributes.position,dt=!!$.morphAttributes.normal,Jt=!!$.morphAttributes.color,Lt=oi;q.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Lt=A.toneMapping);let Ct=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,yn=Ct!==void 0?Ct.length:0,Ue=qe.get(q),Cn=w.state.lights;if(oe===!0&&(ge===!0||T!==Z)){let Bt=T===Z&&q.id===W;se.setState(q,T,Bt)}let Mt=!1,nr=!1;q.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==Cn.state.version||Y.isBatchedMesh&&Ue.batching===!1||!Y.isBatchedMesh&&Ue.batching===!0||Y.isBatchedMesh&&Ue.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ue.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ue.instancing===!1||!Y.isInstancedMesh&&Ue.instancing===!0||Y.isSkinnedMesh&&Ue.skinning===!1||!Y.isSkinnedMesh&&Ue.skinning===!0||Y.isInstancedMesh&&Ue.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ue.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ue.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ue.instancingMorph===!1&&Y.morphTexture!==null||Ue.envMap!==Be||q.fog===!0&&Ue.fog!==Re||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==se.numPlanes||Ue.numIntersection!==se.numIntersection)||Ue.vertexAlphas!==et||Ue.vertexTangents!==ft||Ue.morphTargets!==Ne||Ue.morphNormals!==dt||Ue.morphColors!==Jt||Ue.morphTargetsCount!==yn||Ue.numLightProbeGrids!==kp(w.state.lightProbeGridArray)?Mt=!0:(Ue.outputColorSpace!==Ee||Ue.toneMapping!==Lt)&&(nr=!0):(Mt=!0,Ue.__version=q.version);let _n=Ue.currentProgram;(Mt===!0||nr===!0)&&(_n=nr===!0?ex(q,k,Y,Ee,Lt):Qa(q,k,Y),U&&q.isNodeMaterial&&U.onUpdateProgram(q,_n,Ue));let Hl=!1,Ps=!1,ir=!1,mt=_n.getUniforms(),fn=Ue.uniforms;if(_e.useProgram(_n.program)&&(Hl=!0,Ps=!0,ir=!0),q.id!==W&&(W=q.id,Ps=!0),Hl||Z!==T){_e.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),mt.setValue(H,"projectionMatrix",T.projectionMatrix),mt.setValue(H,"viewMatrix",T.matrixWorldInverse);let on=mt.map.cameraPosition;on!==void 0&&on.setValue(H,Ze.setFromMatrixPosition(T.matrixWorld)),Et.logarithmicDepthBuffer&&mt.setValue(H,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&mt.setValue(H,"isOrthographic",T.isOrthographicCamera===!0),Z!==T&&(Z=T,Ps=!0,ir=!0)}if(Ue.needsLights&&(Cn.state.sunShadowMap.length>0&&mt.setValue(H,"sunShadowMap",Cn.state.sunShadowMap,Ye),Cn.state.directionalShadowMap.length>0&&mt.setValue(H,"directionalShadowMap",Cn.state.directionalShadowMap,Ye),Cn.state.spotShadowMap.length>0&&mt.setValue(H,"spotShadowMap",Cn.state.spotShadowMap,Ye),Cn.state.pointShadowMap.length>0&&mt.setValue(H,"pointShadowMap",Cn.state.pointShadowMap,Ye)),Y.isSkinnedMesh){mt.setOptional(H,Y,"bindMatrix"),mt.setOptional(H,Y,"bindMatrixInverse");let Bt=Y.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),mt.setValue(H,"boneTexture",Bt.boneTexture,Ye))}Y.isBatchedMesh&&(mt.setOptional(H,Y,"batchingTexture"),mt.setValue(H,"batchingTexture",Y._matricesTexture,Ye),mt.setOptional(H,Y,"batchingIdTexture"),mt.setValue(H,"batchingIdTexture",Y._indirectTexture,Ye),mt.setOptional(H,Y,"batchingColorTexture"),Y._colorsTexture!==null&&mt.setValue(H,"batchingColorTexture",Y._colorsTexture,Ye));let xi=$.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&re.update(Y,$,_n),(Ps||Ue.receiveShadow!==Y.receiveShadow)&&(Ue.receiveShadow=Y.receiveShadow,mt.setValue(H,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&k.environment!==null&&(fn.envMapIntensity.value=k.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=RS()),Ps){if(mt.setValue(H,"toneMappingExposure",A.toneMappingExposure),Ue.needsLights&&nx(fn,ir),Re&&q.fog===!0&&xe.refreshFogUniforms(fn,Re),xe.refreshMaterialUniforms(fn,q,X,K,w.state.transmissionRenderTarget[T.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let Bt=v,on=0;for(let Zi of w.state.lightProbeGridArray)Zi.texture!==null&&(Bt.textures[on]=Zi.texture,Bt.min[on]=Zi.boundingBox.min,Bt.max[on]=Zi.boundingBox.max,Bt.resolution[on]=Zi.resolution,on++);for(let Zi in Bt)Bt[Zi].length=on;fn.probesSH.value=Bt.textures,fn.probesMin.value=Bt.min,fn.probesMax.value=Bt.max,fn.probesResolution.value=Bt.resolution}Ia.upload(H,Bp(Ue),fn,Ye)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ia.upload(H,Bp(Ue),fn,Ye),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&mt.setValue(H,"center",Y.center),mt.setValue(H,"modelViewMatrix",Y.modelViewMatrix),mt.setValue(H,"normalMatrix",Y.normalMatrix),mt.setValue(H,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let Bt=q.uniformsGroups;for(let on=0,Zi=Bt.length;on<Zi;on++){let Gp=Bt[on];Ve.update(Gp,_n),Ve.bind(Gp,_n)}}return _n}function nx(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.sunLights.needsUpdate=k,T.sunLightShadows.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function ix(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(T,k,$){let q=qe.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),qe.get(T.texture).__webglTexture=k,qe.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:$,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let $=qe.get(T);$.__webglFramebuffer=k,$.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,$=0){Q=T,z=k,G=$;let q=null,Y=!1,Re=!1;if(T){let Ee=qe.get(T);if(Ee.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(H.FRAMEBUFFER,Ee.__webglFramebuffer),ee.copy(T.viewport),Te.copy(T.scissor),Le=T.scissorTest,_e.viewport(ee),_e.scissor(Te),_e.setScissorTest(Le),W=-1;return}else if(Ee.__webglFramebuffer===void 0)Ye.setupRenderTarget(T);else if(Ee.__hasExternalTextures)Ye.rebindTextures(T,qe.get(T.texture).__webglTexture,qe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let et=T.depthTexture;if(Ee.__boundDepthTexture!==et){if(et!==null&&qe.has(et)&&(T.width!==et.image.width||T.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(T)}}let Ie=T.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Re=!0);let Be=qe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Be[k])?q=Be[k][$]:q=Be[k],Y=!0):T.samples>0&&Ye.useMultisampledRTT(T)===!1?q=qe.get(T).__webglMultisampledFramebuffer:Array.isArray(Be)?q=Be[$]:q=Be,ee.copy(T.viewport),Te.copy(T.scissor),Le=T.scissorTest}else ee.copy(ce).multiplyScalar(X).floor(),Te.copy(fe).multiplyScalar(X).floor(),Le=ye;if($!==0&&(q=B),_e.bindFramebuffer(H.FRAMEBUFFER,q)&&_e.drawBuffers(T,q),_e.viewport(ee),_e.scissor(Te),_e.setScissorTest(Le),Y){let Ee=qe.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ee.__webglTexture,$)}else if(Re){let Ee=k;for(let Ie=0;Ie<T.textures.length;Ie++){let Be=qe.get(T.textures[Ie]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ie,Be.__webglTexture,$,Ee)}}else if(T!==null&&$!==0){let Ee=qe.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ee.__webglTexture,$)}W=-1};function zp(T){let k=qe.get(T);return(k.__readFormat!==T.format||k.__readType!==T.type)&&(k.__readFormat=T.format,k.__readType=T.type,k.__formatReadable=Et.textureFormatReadable(T.format),k.__typeReadable=Et.textureTypeReadable(T.type)),k}this.readRenderTargetPixels=function(T,k,$,q,Y,Re,Fe,Ee=0){if(!(T&&T.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=qe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ie=Ie[Fe],Array.isArray(Ie)&&(Ie=Ie[0])),Ie){_e.bindFramebuffer(H.FRAMEBUFFER,Ie);try{let Be=T.textures[Ee],et=Be.format,ft=Be.type;T.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ee);let Ne=zp(Be);if(Ne.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-q&&$>=0&&$<=T.height-Y&&H.readPixels(k,$,q,Y,be.convert(et),be.convert(ft),Re)}finally{let Be=Q!==null?qe.get(Q).__webglFramebuffer:null;_e.bindFramebuffer(H.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(T,k,$,q,Y,Re,Fe,Ee=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=qe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ie=Ie[Fe],Array.isArray(Ie)&&(Ie=Ie[0])),Ie)if(k>=0&&k<=T.width-q&&$>=0&&$<=T.height-Y){_e.bindFramebuffer(H.FRAMEBUFFER,Ie);let Be=T.textures[Ee],et=Be.format,ft=Be.type;T.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ee);let Ne=zp(Be);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,dt),H.bufferData(H.PIXEL_PACK_BUFFER,Re.byteLength,H.STREAM_READ),H.readPixels(k,$,q,Y,be.convert(et),be.convert(ft),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let Jt=Q!==null?qe.get(Q).__webglFramebuffer:null;_e.bindFramebuffer(H.FRAMEBUFFER,Jt);let Lt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await _m(H,Lt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,dt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Re),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(dt),H.deleteSync(Lt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,$=0){let q=Math.pow(2,-$),Y=Math.floor(T.image.width*q),Re=Math.floor(T.image.height*q),Fe=k!==null?k.x:0,Ee=k!==null?k.y:0;Ye.setTexture2D(T,0),H.copyTexSubImage2D(H.TEXTURE_2D,$,0,0,Fe,Ee,Y,Re),_e.unbindTexture()},this.copyTextureToTexture=function(T,k,$=null,q=null,Y=0,Re=0){let Fe,Ee,Ie,Be,et,ft,Ne,dt,Jt,Lt=T.isCompressedTexture?T.mipmaps[Re]:T.image;if($!==null)Fe=$.max.x-$.min.x,Ee=$.max.y-$.min.y,Ie=$.isBox3?$.max.z-$.min.z:1,Be=$.min.x,et=$.min.y,ft=$.isBox3?$.min.z:0;else{let mt=Math.pow(2,-Y);Fe=Math.floor(Lt.width*mt),Ee=Math.floor(Lt.height*mt),T.isDataArrayTexture?Ie=Lt.depth:T.isData3DTexture?Ie=Math.floor(Lt.depth*mt):Ie=1,Be=0,et=0,ft=0}q!==null?(Ne=q.x,dt=q.y,Jt=q.z):(Ne=0,dt=0,Jt=0);let Ct=be.convert(k.format),yn=be.convert(k.type),Ue;k.isData3DTexture?(Ye.setTexture3D(k,0),Ue=H.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ye.setTexture2DArray(k,0),Ue=H.TEXTURE_2D_ARRAY):(Ye.setTexture2D(k,0),Ue=H.TEXTURE_2D),_e.activeTexture(H.TEXTURE0),_e.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,k.flipY),_e.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),_e.pixelStorei(H.UNPACK_ALIGNMENT,k.unpackAlignment);let Cn=_e.getParameter(H.UNPACK_ROW_LENGTH),Mt=_e.getParameter(H.UNPACK_IMAGE_HEIGHT),nr=_e.getParameter(H.UNPACK_SKIP_PIXELS),_n=_e.getParameter(H.UNPACK_SKIP_ROWS),Hl=_e.getParameter(H.UNPACK_SKIP_IMAGES);_e.pixelStorei(H.UNPACK_ROW_LENGTH,Lt.width),_e.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Lt.height),_e.pixelStorei(H.UNPACK_SKIP_PIXELS,Be),_e.pixelStorei(H.UNPACK_SKIP_ROWS,et),_e.pixelStorei(H.UNPACK_SKIP_IMAGES,ft);let Ps=T.isDataArrayTexture||T.isData3DTexture,ir=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let mt=qe.get(T),fn=qe.get(k),xi=qe.get(mt.__renderTarget),Bt=qe.get(fn.__renderTarget);_e.bindFramebuffer(H.READ_FRAMEBUFFER,xi.__webglFramebuffer),_e.bindFramebuffer(H.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let on=0;on<Ie;on++)Ps&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qe.get(T).__webglTexture,Y,ft+on),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qe.get(k).__webglTexture,Re,Jt+on)),H.blitFramebuffer(Be,et,Be+Fe,et+Ee,Ne,dt,Ne+Fe,dt+Ee,H.DEPTH_BUFFER_BIT,H.NEAREST);_e.bindFramebuffer(H.READ_FRAMEBUFFER,null),_e.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Y!==0||T.isRenderTargetTexture||qe.has(T)){let mt=qe.get(T),fn=qe.get(k);_e.bindFramebuffer(H.READ_FRAMEBUFFER,R),_e.bindFramebuffer(H.DRAW_FRAMEBUFFER,I);for(let xi=0;xi<Ie;xi++)Ps?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,mt.__webglTexture,Y,ft+xi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,mt.__webglTexture,Y),ir?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,fn.__webglTexture,Re,Jt+xi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,fn.__webglTexture,Re),Y!==0?H.blitFramebuffer(Be,et,Be+Fe,et+Ee,Ne,dt,Ne+Fe,dt+Ee,H.COLOR_BUFFER_BIT,H.NEAREST):ir?H.copyTexSubImage3D(Ue,Re,Ne,dt,Jt+xi,Be,et,Fe,Ee):H.copyTexSubImage2D(Ue,Re,Ne,dt,Be,et,Fe,Ee);_e.bindFramebuffer(H.READ_FRAMEBUFFER,null),_e.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else ir?T.isDataTexture||T.isData3DTexture?H.texSubImage3D(Ue,Re,Ne,dt,Jt,Fe,Ee,Ie,Ct,yn,Lt.data):k.isCompressedArrayTexture?H.compressedTexSubImage3D(Ue,Re,Ne,dt,Jt,Fe,Ee,Ie,Ct,Lt.data):H.texSubImage3D(Ue,Re,Ne,dt,Jt,Fe,Ee,Ie,Ct,yn,Lt):T.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Re,Ne,dt,Fe,Ee,Ct,yn,Lt.data):T.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Re,Ne,dt,Lt.width,Lt.height,Ct,Lt.data):H.texSubImage2D(H.TEXTURE_2D,Re,Ne,dt,Fe,Ee,Ct,yn,Lt);_e.pixelStorei(H.UNPACK_ROW_LENGTH,Cn),_e.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Mt),_e.pixelStorei(H.UNPACK_SKIP_PIXELS,nr),_e.pixelStorei(H.UNPACK_SKIP_ROWS,_n),_e.pixelStorei(H.UNPACK_SKIP_IMAGES,Hl),Re===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&H.generateMipmap(Ue),_e.unbindTexture()},this.initRenderTarget=function(T){qe.get(T).__webglFramebuffer===void 0&&Ye.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ye.setTextureCube(T,0):T.isData3DTexture?Ye.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ye.setTexture2DArray(T,0):Ye.setTexture2D(T,0),_e.unbindTexture()},this.resetState=function(){z=0,G=0,Q=null,_e.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var Fa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ei=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},CS=new gs(-1,1,1,-1,0,1),sd=class extends tt{constructor(){super(),this.setAttribute("position",new He([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new He([0,2,0,0,2,0],2))}},PS=new sd,Vs=class{constructor(e){this._mesh=new Xe(PS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,CS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Na=class extends ei{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof At?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ai.clone(e.uniforms),this.material=new At({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Vs(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var hl=class extends ei{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Hh=class extends ei{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var zh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new le);this._width=n.width,this._height=n.height,t=new tn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:xn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Na(Fa),this.copyPass.material.blending=xs,this.timer=new _r}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}hl!==void 0&&(a instanceof hl?n=!0:a instanceof Hh&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Gh=class extends ei{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ce}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var hg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ce(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Ua=class i extends ei{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new le(e.x,e.y):new le(256,256),this.clearColor=new Ce(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new tn(r,a,{type:xn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new tn(r,a,{type:xn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new tn(r,a,{type:xn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=hg;this.highPassUniforms=Ai.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new At({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new le(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ai.clone(Fa.uniforms),this.blendMaterial=new At({uniforms:this.copyUniforms,vertexShader:Fa.vertexShader,fragmentShader:Fa.fragmentShader,premultipliedAlpha:!0,blending:Fn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ce,this._oldClearAlpha=1,this._basic=new Nt,this._fsQuad=new Vs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new le(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new At({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new le(.5,.5)},direction:{value:new le(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new At({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Ua.BlurDirectionX=new le(1,0);Ua.BlurDirectionY=new le(0,1);var ul={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Vh=class extends ei{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ai.clone(ul.uniforms),this.material=new ya({name:ul.name,uniforms:this.uniforms,vertexShader:ul.vertexShader,fragmentShader:ul.fragmentShader}),this._fsQuad=new Vs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},it.getTransfer(this._outputColorSpace)===yt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Xo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===jo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ko?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Yo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Zo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===$o?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Jo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function rd(i,e){if(e===Lf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Pa||e===rl){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Pa)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function ug(i){let e=new Map,t=new Map,n=i.clone();return fg(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function fg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)fg(i.children[n],e.children[n],t)}var Wh=class extends zi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new fd(t)}),this.register(function(t){return new dd(t)}),this.register(function(t){return new pd(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new gd(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new ud(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new qh(t,ht.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new qh(t,ht.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Td(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=bs.extractUrlBase(e);a=bs.resolveURL(c,this.path)}else a=bs.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Ma(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===bg){try{a[ht.KHR_BINARY_GLTF]=new Ad(e)}catch(u){s&&s(u);return}r=JSON.parse(a[ht.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Fd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ht.KHR_MATERIALS_UNLIT:a[u]=new hd;break;case ht.KHR_DRACO_MESH_COMPRESSION:a[u]=new Rd(r,this.dracoLoader);break;case ht.KHR_TEXTURE_TRANSFORM:a[u]=new Cd;break;case ht.KHR_MESH_QUANTIZATION:a[u]=new Pd;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function DS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Vt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ht={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},cd=class{constructor(e){this.parser=e,this.name=ht.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ce(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Dn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new yr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new zs(h),c.distance=u;break;case"spot":c=new Vo(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Vi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},hd=class{constructor(){this.name=ht.KHR_MATERIALS_UNLIT}getMaterialType(){return Nt}extendParams(e,t,n){let s=[];e.color=new Ce(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Dn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,vt))}return Promise.all(s)}},ud=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},fd=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new le(r,r)}return Promise.all(s)}},dd=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},pd=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},md=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},gd=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SHEEN}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ce(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Dn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,vt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},bd=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},xd=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_VOLUME}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ce().setRGB(r[0],r[1],r[2],Dn),Promise.all(s)}},vd=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IOR}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},yd=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ce().setRGB(r[0],r[1],r[2],Dn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,vt)),Promise.all(s)}},_d=class{constructor(e){this.parser=e,this.name=ht.EXT_MATERIALS_BUMP}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Md=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Sd=class{constructor(e){this.parser=e,this.name=ht.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Ed=class{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},wd=class{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},qh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Td=class{constructor(e){this.name=ht.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==ci.TRIANGLES&&c.mode!==ci.TRIANGLE_STRIP&&c.mode!==ci.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let p of u){let b=new Oe,g=new F,m=new Ft,y=new F(1,1,1),_=new mn(p.geometry,p.material,f);for(let S=0;S<f;S++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,S),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,S),l.SCALE&&y.fromBufferAttribute(l.SCALE,S),_.setMatrixAt(S,b.compose(g,m,y));let v=null;for(let S in l)if(S==="_COLOR_0"){let w=l[S];_.instanceColor=new Oi(w.array,w.itemSize,w.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(v===null){let x=_.geometry;v=new tt,v.name=x.name;for(let M in x.attributes)v.setAttribute(M,x.attributes[M]);for(let M in x.morphAttributes)v.morphAttributes[M]=x.morphAttributes[M];x.index!==null&&v.setIndex(x.index),v.morphTargetsRelative=x.morphTargetsRelative;for(let M of x.groups)v.addGroup(M.start,M.count,M.materialIndex);x.boundingBox!==null&&(v.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(v.boundingSphere=x.boundingSphere.clone()),v.drawRange.start=x.drawRange.start,v.drawRange.count=x.drawRange.count,v.userData=Object.assign({},x.userData),_.geometry=v}let w=l[S];v.setAttribute(S,new Oi(w.array,w.itemSize,w.normalized))}Ot.prototype.copy.call(_,p),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},bg="glTF",fl=12,dg={JSON:1313821514,BIN:5130562},Ad=class{constructor(e){this.name=ht.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,fl),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==bg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-fl,r=new DataView(e,fl),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===dg.JSON){let c=new Uint8Array(e,fl+a,o);this.content=n.decode(c)}else if(l===dg.BIN){let c=fl+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Rd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ht.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Id[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Id[h]||h.toLowerCase();if(a[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Oa[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let p in d.attributes){let b=d.attributes[p],g=l[p];g!==void 0&&(b.normalized=g)}u(d)},o,c,Dn,f)})})}},Cd=class{constructor(){this.name=ht.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Pd=class{constructor(){this.name=ht.KHR_MESH_QUANTIZATION}},Xh=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,p=e*c,b=p-c,g=-2*d+3*f,m=d-f,y=1-g,_=m-f+u;for(let v=0;v!==o;v++){let S=a[b+v+o],w=a[b+v+l]*h,x=a[p+v+o],M=a[p+v]*h;r[v]=y*S+_*w+g*x+m*M}return r}},IS=new Ft,Dd=class extends Xh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return IS.fromArray(r).normalize().toArray(r),r}},ci={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Oa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},pg={9728:Kt,9729:zt,9984:jc,9985:Ra,9986:wr,9987:bn},mg={33071:ii,33648:sa,10497:pn},ad={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Id={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ws={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},LS={CUBICSPLINE:void 0,LINEAR:ur,STEP:hr},od={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function FS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new St({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ai})),i.DefaultMaterial}function Rr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Vi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function NS(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function US(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function OS(i){let e,t=i.extensions&&i.extensions[ht.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ld(t.attributes):e=i.indices+":"+ld(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+ld(i.targets[n]);return e}function ld(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ld(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function kS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var BS=new Oe,Fd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new DS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new br(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Wo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ma(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Rr(r,o,s),Vi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ht.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(bs.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=ad[s.type],o=Oa[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new ct(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=ad[s.type],c=Oa[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,b,g;if(d&&d!==u){let m=Math.floor(f/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,_=t.cache.get(y);_||(b=new c(o,m*d,s.count*d/h),_=new dr(b,d/h),t.cache.add(y,_)),g=new Os(_,l,f%d/h,p)}else o===null?b=new c(s.count*l):b=new c(o,f,s.count*l),g=new ct(b,l,p);if(s.sparse!==void 0){let m=ad.SCALAR,y=Oa[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,S=new y(a[1],_,s.sparse.count*m),w=new c(a[2],v,s.sparse.count*l);o!==null&&(g=new ct(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let x=0,M=S.length;x<M;x++){let C=S[x];if(g.setX(C,w[x*l]),l>=2&&g.setY(C,w[x*l+1]),l>=3&&g.setZ(C,w[x*l+2]),l>=4&&g.setW(C,w[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=pg[f.magFilter]||zt,h.minFilter=pg[f.minFilter]||bn,h.wrapS=mg[f.wrapS]||pn,h.wrapT=mg[f.wrapT]||pn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Kt&&h.minFilter!==zt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,p){t.parse(f,d,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(f){return new Promise(function(d,p){let b=d;t.isImageBitmapLoader===!0&&(b=function(g){let m=new Gt(g);m.needsUpdate=!0,d(m)}),t.load(bs.resolveURL(f,r.path),b,void 0,p)})})}let u=h.then(function(f){return c===!0&&o.revokeObjectURL(l),Vi(f,a),f.userData.mimeType=a.mimeType||kS(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ht.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ht.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[ht.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ma,In.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new da,In.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return St}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[ht.KHR_MATERIALS_UNLIT]){let u=s[ht.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ce(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Dn),o.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,vt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Dt);let h=r.alphaMode||od.OPAQUE;if(h===od.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===od.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Nt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new le(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Nt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Nt){let u=r.emissiveFactor;o.emissive=new Ce().setRGB(u[0],u[1],u[2],Dn)}return r.emissiveTexture!==void 0&&a!==Nt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,vt)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Vi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Rr(s,u,r),u})}createUniqueName(e){let t=Pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[ht.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return gg(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=OS(c),u=s[h];if(u)a.push(u.promise);else{let f;c.extensions&&c.extensions[ht.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=gg(new tt,c,t),c.mode===ci.TRIANGLE_STRIP?f=f.then(d=>rd(d,rl)):c.mode===ci.TRIANGLE_FAN&&(f=f.then(d=>rd(d,Pa))),s[h]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?FS(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,p=h.length;d<p;d++){let b=h[d],g=a[d],m,y=c[d];if(g.mode===ci.TRIANGLES||g.mode===ci.TRIANGLE_STRIP||g.mode===ci.TRIANGLE_FAN||g.mode===void 0){let _=r.isSkinnedMesh===!0,v=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");_&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=_&&v?new wo(b,y):new Xe(b,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===ci.LINES)m=new pa(b,y);else if(g.mode===ci.LINE_STRIP)m=new mr(b,y);else if(g.mode===ci.LINE_LOOP)m=new Ao(b,y);else if(g.mode===ci.POINTS)m=new zn(b,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&US(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Vi(m,r),g.extensions&&Rr(s,m,g),t.assignFinalMaterial(m),u.push(m)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Rr(s,u[0],r),u[0];let f=new $e;r.extensions&&Rr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new en(Da.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new gs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Vi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let f=new Oe;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new To(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],p=s.samplers[d.sampler],b=d.target,g=b.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,y=s.parameters!==void 0?s.parameters[p.output]:p.output;b.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",y)),c.push(p),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],p=u[2],b=u[3],g=u[4],m=[];for(let _=0,v=f.length;_<v;_++){let S=f[_],w=d[_],x=p[_],M=b[_],C=g[_];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let A=n._createAnimationTracks(S,w,x,M,C);if(A)for(let L=0;L<A.length;L++)m.push(A[L])}let y=new _a(r,void 0,m);return Vi(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,BS)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,p=u[0];h.pivot=new F().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new fa:c.length>1?h=new $e:c.length===1?h=c[0]:h=new Ot,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Vi(h,r),r.extensions&&Rr(n,h,r),r.matrix!==void 0){let u=new Oe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new $e;n.name&&(r.name=s.createUniqueName(n.name)),Vi(r,n),n.extensions&&Rr(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let f=l[h];f.parent!==null?r.add(ug(f)):r.add(f)}let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof In||f instanceof Gt)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Ws[r.path]===Ws.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Ws[r.path]){case Ws.weights:h=fs;break;case Ws.rotation:h=Hi;break;case Ws.translation:case Ws.scale:h=ps;break;default:n.itemSize===1?h=fs:h=ps;break}let u=s.interpolation!==void 0?LS[s.interpolation]:ur,f=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let b=new h(l[d]+"."+Ws[r.path],t.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ld(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Hi?Dd:Xh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function HS(i,e,t){let n=e.attributes,s=new En;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new F(l[0],l[1],l[2]),new F(c[0],c[1],c[2])),o.normalized){let h=Ld(Oa[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new F,l=new F;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let b=Ld(Oa[f.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Hn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function gg(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Id[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return it.workingColorSpace!==Dn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`),Vi(i,e),HS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?NS(i,e.targets,t):i})}var xg=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var y=new Uint8Array(m.length),_=0;_<m.length;++_){var v=m.charCodeAt(_);y[_]=v>96?v-97:v>64?v-39:v+4}for(var S=0,_=0;_<m.length;++_)y[S++]=y[_]<60?n[y[_]]:(y[_]-60)*64+y[++_];return y.buffer.slice(0,S)}function l(m,y,_,v,S,w,x){var M=m.exports.sbrk,C=v+3&-4,A=M(C*S),L=M(w.length),U=new Uint8Array(m.exports.memory.buffer);U.set(w,L);var B=y(A,v,S,L,w.length);if(B==0&&x&&x(A,C,S),_.set(U.subarray(A,A+v*S)),M(A-M(0)),B!=0)throw new Error("Malformed buffer data: "+B)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],f=0;function d(m){var y={object:new Worker(m),pending:0,requests:{}};return y.object.onmessage=function(_){var v=_.data;y.pending-=v.count,y.requests[v.id][v.action](v.value),delete y.requests[v.id]},y}function p(m){for(var y="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),_=new Blob([y],{type:"text/javascript"}),v=URL.createObjectURL(_),S=u.length;S<m;++S)u[S]=d(v);for(var S=m;S<u.length;++S)u[S].object.postMessage({});u.length=m,URL.revokeObjectURL(v)}function b(m,y,_,v,S){for(var w=u[0],x=1;x<u.length;++x)u[x].pending<w.pending&&(w=u[x]);return new Promise(function(M,C){var A=new Uint8Array(_),L=++f;w.pending+=m,w.requests[L]={resolve:M,reject:C},w.object.postMessage({id:L,count:m,size:y,source:A,mode:v,filter:S},[A.buffer])})}function g(m){var y=m.data;self.ready.then(function(_){if(!y.id)return self.close();try{var v=new Uint8Array(y.count*y.size);l(_,_.exports[y.mode],v,y.count,y.size,y.source,_.exports[y.filter]),self.postMessage({id:y.id,count:y.count,action:"resolve",value:v},[v.buffer])}catch(S){self.postMessage({id:y.id,count:y.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,y,_,v,S){l(r,r.exports.meshopt_decodeVertexBuffer,m,y,_,v,r.exports[c[S]])},decodeIndexBuffer:function(m,y,_,v){l(r,r.exports.meshopt_decodeIndexBuffer,m,y,_,v)},decodeIndexSequence:function(m,y,_,v){l(r,r.exports.meshopt_decodeIndexSequence,m,y,_,v)},decodeGltfBuffer:function(m,y,_,v,S,w){l(r,r.exports[h[S]],m,y,_,v,r.exports[c[w]])},decodeGltfBufferAsync:function(m,y,_,v,S){return u.length>0?b(m,y,_,h[v],c[S]):a.then(function(){var w=new Uint8Array(m*y);return l(r,r.exports[h[v]],w,m,y,_,r.exports[c[S]]),w})}}})();var Ms=7.2,hi=-3.6,zS=3.1,Nd=7,Ge=Math.random,_s=i=>new Ce(i),Od=i=>i[Math.floor(Ge()*i.length)],yg=i=>3.15*Math.max(0,((7.236-7.2*i)/6.936-.045)/.9)+.1;function ka(i){let e=Math.min(Nd-1,Math.floor(i*Nd)),t=1-(i*Nd-e);return zS*(1-i)*(.58+.42*t)+.05}function GS(i,e,t=1.3){let s=document.createElement("canvas");s.width=s.height=128;let r=s.getContext("2d");i(r,128);let a=r.getImageData(0,0,128,128).data,o=[];for(let l=0;l<128;l++)for(let c=0;c<128;c++)a[(l*128+c)*4+3]>128&&o.push([c,l]);return o.length<40?null:Array.from({length:e},()=>{let[l,c]=Od(o);return[((l+Ge())/128-.5)*t,(.5-(c+Ge())/128)*t]})}var vg=(i,e,t)=>GS((n,s)=>{n.fillStyle="#fff",n.textAlign="center",n.textBaseline="middle",n.font=`700 ${i.length>1?s*.42:s*.86}px "Tree Serif","Noto Serif SC","Songti SC","SimSun",serif`,n.fillText(i,s/2,s/2+s*.04,s*.96)},e,t),Ud={star(i){let t=n=>{let s=Math.PI/2+n*Math.PI/5,r=n%2?.55*.42:.55;return[Math.cos(s)*r,Math.sin(s)*r]};return Array.from({length:i},()=>{let n=Math.floor(Ge()*10),[s,r]=t(n),[a,o]=t(n+1),l=Ge(),c=Ge()<.45?Ge():1;return[(s+(a-s)*l)*c,(r+(o-r)*l)*c,c]})},heart(i){return Array.from({length:i},()=>{let e=Ge()*Math.PI*2,t=Ge()<.5?Math.sqrt(Ge()):1,n=16*Math.sin(e)**3,s=13*Math.cos(e)-5*Math.cos(2*e)-2*Math.cos(3*e)-Math.cos(4*e);return[n*.036*t,s*.036*t+.05,t]})},flower(i){return Array.from({length:i},()=>{if(Ge()<.15){let n=Ge()*6.283,s=Ge()*.12;return[Math.cos(n)*s,Math.sin(n)*s,-1]}let e=Ge()*Math.PI*2,t=.6*Math.abs(Math.cos(2.5*e))*(Ge()<.5?Math.sqrt(Ge()):1);return[Math.cos(e)*t,Math.sin(e)*t,t/.6]})},moon(i){return Array.from({length:i},()=>{let e=Ge()*6.283,t=.55*(Ge()<.35?1:Math.sqrt(Ge()));return[Math.cos(e)*t,Math.sin(e)*t,t/.55]})},lantern(i){return Array.from({length:i},()=>{let e=Ge();if(e<.12)return[(Ge()-.5)*.4,Ge()<.5?.38:-.38,-1];if(e<.2)return[(Ge()-.5)*.04,-.42-Ge()*.35,-1];let t=Ge()*6.283,n=Ge()<.4?1:Math.sqrt(Ge());return[Math.cos(t)*.48*n,Math.sin(t)*.36*n,n]})}};function VS(i,e){let t=i.topper||{kind:"star"};if(t.kind==="none")return[];let n=null;return t.kind==="text"?n=vg(t.text,e,1.25):t.kind==="year"?n=vg(String(i.year||new Date().getFullYear()),e,1.9):Ud[t.kind]&&(n=Ud[t.kind](e)),(n||Ud.star(e)).map(([s,r,a=1])=>[s,r,a])}function _g(i,e){let t=new Float32Array(e*3),n=new Float32Array(e*3),s=new Float32Array(e),r=new Float32Array(e),a=new Float32Array(e),o=0,l=new Ce,c=(U,B,R,I,z,G,Q=Ge())=>{o>=e||(t.set([U,B,R],o*3),n.set([I.r,I.g,I.b],o*3),s[o]=z,r[o]=G,a[o]=Q,o++)},[h,u,f]=i.leaf.map(_s),d=(i.accent||[]).map(_s),p=(i.lights||["#ffffff"]).map(_s),b=i.topper?.kind==="none"?0:Math.floor(e*.025),g=hi+Ms+.5,m=_s(i.topper?.color||"#ffd98a"),y=_s("#ffd27a"),_=_s("#fff6dc");for(let[U,B,R]of VS(i,b))R<0?l.copy(y):l.copy(_).lerp(m,.35+.65*Math.min(1,R)),c(U,g+B,(Ge()-.5)*.08,l.clone(),.08+Ge()*.06,.25,.95+Ge()*.05);let v=new Float32Array(e);if(v.fill(1,0,o),i.lantern){let U=_s("#ff2a36");for(let B=0;B<26;B++){let R=.08+B/26*.78,I=B*2.4+Ge()*.4,z=ka(R)*1.03,G=Math.cos(I)*z,Q=Math.sin(I)*z,W=hi+R*Ms-.12;for(let Z=0;Z<34;Z++)if(Ge()<.15)c(G+(Ge()-.5)*.12,W+.14,Q,y,.07,.3);else{let Te=Ge()*6.283,Le=Math.sqrt(Ge());c(G+Math.cos(Te)*.13*Le,W+Math.sin(Te)*.1*Le,Q+(Ge()-.5)*.08,U,.1+Ge()*.05,.5)}}}let S=i.garland||{colors:["#ffffff"],turns:0,rate:0},w=S.colors.map(_s),x=S.turns?Math.floor(e*S.rate):0;for(let U=0;U<x;U++){let B=U/x,R=.03+B*.9,I=B*Math.PI*2*S.turns,z=ka(R)*1.02+.06,G=()=>(Ge()-.5)*.08,Q=S.multi?w[U%w.length]:l.copy(w[0]).lerp(Od(w),Ge()).clone();c(Math.cos(I)*z+G(),hi+R*Ms+G()+(S.multi?U%w.length*.03:0),Math.sin(I)*z+G(),Q,.07+Ge()*.05,.5,R*.5+Ge()*.5)}let M=Math.floor(e*.025);for(let U=0;U<M;U++){let B=Ge()*.92,R=Ge()*Math.PI*2,I=ka(B)*(.92+Ge()*.1);c(Math.cos(R)*I,hi+B*Ms,Math.sin(R)*I,p[U%p.length],.2+Ge()*.14,i.calm?.4:1)}let C=Math.floor(e*.07),A=d[0]||f;for(let U=0;U<C;U++){let B=Ge()*Math.PI*2,R=.4+Math.pow(Ge(),.6)*4.4;l.copy(A).multiplyScalar(.18+.3*(1-R/4.8)),c(Math.cos(B)*R,hi-.05+(Ge()-.5)*.06,Math.sin(B)*R,l.clone(),.04+Ge()*.04,.6)}let L=i.sprout?_s(i.sprout):null;for(;o<e;){let U=Math.pow(Ge(),1.25),B=ka(U),R=B*Math.pow(Ge(),.33),I=Ge()*Math.PI*2,z=R/B;d.length&&Ge()<i.accentRate*z?l.copy(Od(d)):L&&Ge()<i.sproutRate?l.copy(L):l.copy(h).lerp(u,U*.7+Ge()*.3).lerp(f,z>.92?Ge()*.5:0),c(Math.cos(I)*R,hi+U*Ms,Math.sin(I)*R,l.clone(),.06+Ge()*.06,.25,U*.6+Ge()*.4)}return{tree:t,color:n,size:s,twinkle:r,seed:a,face:v}}var Ut=hi-.15,WS=Math.random,ut=i=>new Ce(i),qS=`
  attribute vec3 aColor;
  attribute float aSize, aSeed, aKind;
  uniform float uTime, uScale, uProg, uFade;
  uniform vec4 uSnowBox;            // 窗外的雪：x 最小、x 最大、y 顶、y 高度
  uniform vec3 uFallCol;
  varying vec3 vColor;
  varying float vA, vKind;
  void main(){
    vec3 p = position;
    float a = 1.0, s = aSize, t = uTime;
    vec3 col = aColor;
    if (aKind == 1.0) { float q = 0.5 + 0.5 * sin(t * (0.8 + aSeed * 1.4) + aSeed * 70.0); a = 0.55 + 0.45 * q * q; }
    else if (aKind == 2.0) {
      float life = fract(t * (1.1 + aSeed * 0.9) + aSeed * 13.0);
      p.y += life * (0.35 + aSeed * 0.9);
      p.x += sin(t * 6.0 + aSeed * 40.0) * 0.07 * life - p.x * life * 0.55;   // 越往上越收拢成火舌
      p.z -= (p.z - position.z) * 0.0;
      a = (1.0 - life) * (0.7 + 0.3 * sin(t * 13.0 + aSeed * 9.0));
      col = mix(aColor, vec3(1.0, 0.25, 0.04), life * 0.8);
      s *= 1.0 - life * 0.55;
    } else if (aKind == 9.0) {
      float life = fract(t * (0.25 + aSeed * 0.3) + aSeed * 7.0);
      p.y += life * 3.2;
      p.x += sin(t * 2.0 + aSeed * 30.0) * 0.25 * life;
      a = (1.0 - life) * step(0.5, fract(t * 3.0 + aSeed * 11.0) + 0.3);
    } else if (aKind == 3.0) {
      float life = fract(t * 0.07 + aSeed);
      p.y += life * 3.2;
      p.x += life * life * 1.2 + sin(t * 0.6 + aSeed * 20.0) * 0.15 * life;
      a = sin(3.14159 * life) * 0.5;
      s *= 1.0 + life * 2.5;
    } else if (aKind == 4.0) {
      float h = uSnowBox.w;
      p.y = uSnowBox.z - mod(position.y + t * (0.25 + aSeed * 0.35), h);
      p.x += sin(t * 0.8 + aSeed * 30.0) * 0.12;
      p.x = clamp(p.x, uSnowBox.x, uSnowBox.y);
      a = smoothstep(0.0, 0.3, uSnowBox.z - p.y) * smoothstep(0.0, 0.3, p.y - (uSnowBox.z - h));
      col *= uFallCol;
    } else if (aKind == 0.0) {
      a = 0.8 + 0.2 * sin(t * (0.3 + aSeed) + aSeed * 50.0);
    }
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float px = s * uScale / -mv.z;
    a *= min(1.0, px / 2.5);                 // 太远太小的点变淡而不是变成一像素的硬点，否则会闪
    gl_PointSize = max(px, 2.5);
    vColor = col;
    vKind = aKind;
    vA = a * uFade * (1.0 - uProg * 0.55);
  }
`,XS=`
  varying vec3 vColor;
  varying float vA, vKind;
  void main(){
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float g = vKind == 5.0 ? pow(smoothstep(0.5, 0.0, d), 2.4) : smoothstep(0.5, 0.0, d);
    float core = vKind == 5.0 ? 0.0 : smoothstep(0.16, 0.0, d);
    gl_FragColor = vec4(vColor * (g * 0.6 + core * 0.7) * vA, 1.0);
  }
`,dl=class{constructor(){this.p=[],this.c=[],this.s=[],this.e=[],this.k=[]}add(e,t,n,s,r,a=0){this.p.push(e,t,n),this.c.push(s.r,s.g,s.b),this.s.push(r),this.e.push(WS()),this.k.push(a)}get size(){return this.s.length}build(e){let t=new tt;t.setAttribute("position",new He(this.p,3)),t.setAttribute("aColor",new He(this.c,3)),t.setAttribute("aSize",new He(this.s,1)),t.setAttribute("aSeed",new He(this.e,1)),t.setAttribute("aKind",new He(this.k,1));let n=new zn(t,new At({uniforms:e,vertexShader:qS,fragmentShader:XS,transparent:!0,depthWrite:!1,blending:Fn}));return n.frustumCulled=!1,n.renderOrder=2,n}};function Hd(i,e={}){return Object.assign({uTime:i.uTime,uScale:i.uScale,uProg:i.uProg,uFade:i.uFade,uSnowBox:{value:new _t},uFallCol:i.uFallCol},e)}var kd={};function Ss(i,e,t,{repeat:n=[1,1],srgb:s=!0}={}){if(!kd[i]){let a=document.createElement("canvas");a.width=e[0],a.height=e[1],t(a.getContext("2d"),e[0],e[1]);let o=new Yn(a);s&&(o.colorSpace=vt),o.wrapS=o.wrapT=pn,o.anisotropy=4,kd[i]=o}let r=kd[i].clone();return r.repeat.set(...n),r.needsUpdate=!0,r}var Bd=new Map;function Wi(i,e={}){let n=!Object.values(e).some(r=>r&&typeof r=="object")?i+JSON.stringify(e):null;if(n&&Bd.has(n))return Bd.get(n);let s=new St(Object.assign({color:ut(i),roughness:.8,metalness:0},e));return n&&Bd.set(n,s),s}function zd(i){i.updateMatrixWorld(!0);let e=new Oe().copy(i.matrixWorld).invert(),t=new Map;i.traverse(r=>{if(!r.isMesh||r.isInstancedMesh||Array.isArray(r.material)||r.userData.keep)return;for(let o=r.parent;o&&o!==i;o=o.parent)if(o.userData.keep||o.userData.winterOnly)return;if(r.userData.winterOnly||r.material.transparent)return;let a=t.get(r.material)||[];a.push(r),t.set(r.material,a)});let n=new Oe,s=new Ke;for(let[r,a]of t){if(a.length<2)continue;let o=a.map(b=>{let g=b.geometry.index?b.geometry.toNonIndexed():b.geometry.clone();return n.multiplyMatrices(e,b.matrixWorld),g.applyMatrix4(n),g}),l=0;for(let b of o)l+=b.attributes.position.count;let c=new Float32Array(l*3),h=new Float32Array(l*3),u=new Float32Array(l*2),f=0;for(let b of o){let g=b.attributes.position.count;c.set(b.attributes.position.array,f*3),b.attributes.normal&&h.set(b.attributes.normal.array,f*3),b.attributes.uv&&u.set(b.attributes.uv.array.subarray(0,g*2),f*2),f+=g}let d=new tt;d.setAttribute("position",new ct(c,3)),d.setAttribute("normal",new ct(h,3)),d.setAttribute("uv",new ct(u,2));for(let b of a)b.parent.remove(b);let p=new Xe(d,r);p.frustumCulled=!1,i.add(p)}return i}function qs(i,e,t,n,s){let r=new hs,a=-i/2+n,o=-e/2+n,l=i-2*n,c=e-2*n;r.moveTo(a,o-n),r.lineTo(a+l,o-n),r.quadraticCurveTo(a+l+n,o-n,a+l+n,o),r.lineTo(a+l+n,o+c),r.quadraticCurveTo(a+l+n,o+c+n,a+l,o+c+n),r.lineTo(a,o+c+n),r.quadraticCurveTo(a-n,o+c+n,a-n,o+c),r.lineTo(a-n,o),r.quadraticCurveTo(a-n,o-n,a,o-n);let h=new Hs(r,{depth:Math.max(.01,t-2*n),bevelEnabled:!0,bevelSize:n,bevelThickness:n,bevelSegments:3,curveSegments:4});return h.translate(0,0,-(t-2*n)/2),new Xe(h,s)}function pl(i,e,t,n,s=16){return new Xe(new Yt(i,e,t,s),n)}var Mg=new qo,Sg=new le,jh=[];function An(i,e,t){jh.push({t:0,dur:i,fn:e,done:t})}var On={out:i=>1-Math.pow(1-i,3),inOut:i=>i*i*(3-2*i),hop:i=>Math.sin(Math.PI*i)},Gd=class{constructor(e=600){this.max=e,this.i=0,this.pos=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.col=new Float32Array(e*3);let t=new tt;t.setAttribute("position",new ct(this.pos,3)),t.setAttribute("aLife",new ct(this.life,1)),t.setAttribute("aColor",new ct(this.col,3)),this.points=new zn(t,new At({uniforms:{uScale:{value:400}},vertexShader:`attribute float aLife; attribute vec3 aColor; varying float vL; varying vec3 vC; uniform float uScale;
        void main(){ vL = aLife; vC = aColor; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;
          gl_PointSize = aLife > 0.0 ? (0.05 + 0.1 * aLife) * uScale / -mv.z : 0.0; }`,fragmentShader:`varying float vL; varying vec3 vC; void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5 || vL <= 0.0) discard;
          gl_FragColor = vec4(vC * smoothstep(0.5, 0.0, d) * min(1.0, vL * 2.0), 1.0); }`,transparent:!0,depthWrite:!1,blending:Fn})),this.points.frustumCulled=!1,this.points.renderOrder=6}emit(e,t,n="#ffd27a",s=2.5,r=1.5){let a=new Ce(n);for(let o=0;o<t;o++){let l=this.i=(this.i+1)%this.max,c=Math.random()*6.283,h=Math.random()*2-1,u=s*(.3+Math.random()*.7),f=Math.sqrt(1-h*h);this.pos.set([e.x,e.y,e.z],l*3),this.vel.set([Math.cos(c)*f*u,Math.abs(h)*u+r,Math.sin(c)*f*u],l*3),this.life[l]=.8+Math.random()*.6;let d=Math.random();this.col.set([a.r+(1-a.r)*d*.5,a.g+(1-a.g)*d*.5,a.b+(1-a.b)*d*.5],l*3)}}update(e){let t=!1;for(let n=0;n<this.max;n++)if(!(this.life[n]<=0)){t=!0,this.life[n]-=e,this.vel[n*3+1]-=2.2*e;for(let s=0;s<3;s++)this.vel[n*3+s]*=1-e*1.2,this.pos[n*3+s]+=this.vel[n*3+s]*e}(t||this.dirty)&&(this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.aLife.needsUpdate=!0,this.points.geometry.attributes.aColor.needsUpdate=!0),this.dirty=t}},gt=null,Ha=null,xl=null;function Nn(){if(!gt){let i=window.AudioContext||window.webkitAudioContext;if(!i)return null;jS(new i)}return gt.state==="suspended"&&!(window.OfflineAudioContext&&gt instanceof OfflineAudioContext)&&gt.resume()?.catch?.(()=>{}),gt}function jS(i){gt=i,xl=null,Ha=gt.createGain(),Ha.gain.value=.5;let e=gt.createDynamicsCompressor();e.threshold.value=-18,e.ratio.value=3,e.connect(gt.destination);let t=Math.floor(gt.sampleRate*1.3),n=gt.createBuffer(2,t,gt.sampleRate);for(let a=0;a<2;a++){let o=n.getChannelData(a);for(let l=0;l<t;l++)o[l]=(Math.random()*2-1)*Math.pow(1-l/t,3.2)*(l<gt.sampleRate*.01?l/(gt.sampleRate*.01):1)}let s=gt.createConvolver();s.buffer=n;let r=gt.createGain();return r.gain.value=.22,Ha.connect(e),Ha.connect(s),s.connect(r),r.connect(e),gt}var Vd=1;function Wd(i,e,t,n){let s=gt.createGain();return s.connect(Ha),t*=Vd,s.gain.setValueAtTime(0,i),s.gain.linearRampToValueAtTime(t,i+n),s.gain.exponentialRampToValueAtTime(8e-4,i+Math.max(e,n+.01)),s}function Es(i,e,t,{type:n="sine",vol:s=.2,attack:r=.005,partials:a=null,glide:o=0}={}){let l=Wd(e,t,s,r);for(let[c,h]of a||[[1,1]]){let u=gt.createOscillator(),f=gt.createGain();u.type=n,u.frequency.setValueAtTime(i*c,e),f.gain.value=h,o&&u.frequency.exponentialRampToValueAtTime(i*c*o,e+t),u.connect(f),f.connect(l),u.start(e),u.stop(e+t+.05)}return l}function $t(i,e,{type:t="bandpass",f:n=1e3,f2:s=0,q:r=1,vol:a=.1,attack:o=.01,out:l=null}={}){if(!xl){xl=gt.createBuffer(1,gt.sampleRate*2,gt.sampleRate);let f=xl.getChannelData(0);for(let d=0;d<f.length;d++)f[d]=Math.random()*2-1}let c=gt.createBufferSource(),h=gt.createBiquadFilter(),u=l||Wd(i,e,a,o);return c.buffer=xl,c.loop=!0,h.type=t,h.Q.value=r,h.frequency.setValueAtTime(n,i),s&&h.frequency.exponentialRampToValueAtTime(s,i+e),c.connect(h),h.connect(u),c.start(i,Math.random()*1.5),c.stop(i+e+.05),u}function Eg(i,e,t,n){for(let s=0;s<t;s++){let r=i+Math.pow(Math.random(),.8)*e,a=n*(.35+Math.random()*.65)*(1-(r-i)/e*.6);$t(r,.012+Math.random()*.03,{f:1800+Math.random()*3500,q:1.5+Math.random()*3,vol:a,attack:.0015}),Math.random()<.3&&$t(r,.05,{type:"lowpass",f:500,vol:a*.6,attack:.002})}}function Ba(i,e,t){$t(i,.07,{f:e,q:4,vol:t,attack:.002}),Es(e*.5,i,.16,{vol:t*.35,attack:.002,partials:[[1,1],[2.1,.25]]})}var ml={C4:261.63,D4:293.66,E4:329.63,F4:349.23,G4:392,A4:440,B4:493.88,C5:523.25,D5:587.33,E5:659.25,F5:698.46,G5:783.99,A5:880,C6:1046.5},KS="E5 E5 E5- E5 E5 E5- E5 G5 C5 D5 E5-- F5 F5 F5 F5 F5 E5 E5 E5 E5 D5 D5 E5 D5- G5-",Un=()=>gt.currentTime+.02,YS={musicBox(){if(!Nn())return 0;let i=Un()+.03,e=.24;for(let t of KS.split(" ")){let n=t.replace(/-/g,""),s=1+(t.length-n.length);Es(ml[n]*2,i,1.6,{vol:.1,attack:.004,partials:[[1,1],[2.76,.25],[5.4,.08]]}),i+=e*s}return i-gt.currentTime},whistle(){if(!Nn())return;let i=Un();for(let e of[620,740,930]){let t=gt.createOscillator(),n=gt.createGain();t.type="triangle",t.frequency.setValueAtTime(e*.96,i),t.frequency.linearRampToValueAtTime(e,i+.08),n.gain.setValueAtTime(0,i),n.gain.linearRampToValueAtTime(.035,i+.08),n.gain.setValueAtTime(.035,i+.5),n.gain.linearRampToValueAtTime(0,i+.8),t.connect(n),n.connect(Ha),t.start(i),t.stop(i+.85)}$t(i,.8,{f:2500,q:.8,vol:.02,attack:.08});for(let e=0;e<4;e++)$t(i+.9+e*.16,.1,{type:"lowpass",f:700,vol:.05*(1-e*.2),attack:.03})},piano(){if(!Nn())return 0;let i=Un()+.05,e=.52,t=ml,n=[[1,1],[2,.42],[3,.16],[4.02,.07]],s=[["G4",1.5],["A4",.5],["G4",1],["E4",3],["G4",1.5],["A4",.5],["G4",1],["E4",3],["D5",2],["D5",1],["B4",3],["C5",2],["C5",1],["G4",3]],r=["C4 E4 G4","C4 E4 G4","C4 E4 G4","C4 E4 G4","D4 F4 G4","D4 F4 G4","C4 E4 G4","C4 E4 G4"],a=i;for(let[o,l]of s)Es(t[o],a,.9+l*e,{vol:.12,attack:.006,partials:n}),a+=l*e;return r.forEach((o,l)=>o.split(" ").forEach((c,h)=>Es(t[c]/2,i+(l*3+h)*e,1.5,{vol:.05,attack:.01,partials:n}))),a-gt.currentTime+.6},drum(){if(!Nn())return;let i=Un();[[0,1],[.42,.6],[.6,.75]].forEach(([e,t])=>{Es(74,i+e,.6,{vol:.3*t,attack:.004,partials:[[1,1],[1.6,.4],[2.3,.15]]}),$t(i+e,.09,{type:"lowpass",f:700,vol:.12*t,attack:.002})})},crackers(){if(!Nn())return;let i=Un();for(let e=0;e<26;e++){let t=e*.062+Math.random()*.03;$t(i+t,.05,{type:"lowpass",f:1500+Math.random()*900,vol:.09+Math.random()*.06,attack:.002})}},chime(){if(!Nn())return;let i=Un();[ml.C6,ml.G5*2,ml.E5*2].forEach((e,t)=>Es(e,i+t*.07,1.2,{vol:.07,partials:[[1,1],[2.4,.2]]}))},fireOn(){if(!Nn())return;let i=Un();$t(i,1.5,{type:"lowpass",f:160,f2:700,q:.7,vol:.2,attack:.35}),$t(i+.1,1.8,{f:900,f2:1500,q:.6,vol:.035,attack:.5}),Eg(i+.35,3.2,22,.09)},fireOff(){if(!Nn())return;let i=Un();$t(i,1.1,{f:2600,f2:900,q:.9,vol:.05,attack:.08}),$t(i,.9,{type:"lowpass",f:400,f2:150,vol:.06,attack:.1}),Eg(i+.2,1.6,5,.05)},curtain(){if(!Nn())return;let i=Un();$t(i,.95,{f:1800,f2:3200,q:.7,vol:.07,attack:.3}),$t(i,.8,{type:"lowpass",f:600,vol:.04,attack:.25});for(let e=0;e<6;e++)Es(2600+Math.random()*900,i+.05+e*.11+Math.random()*.04,.09,{vol:.008,attack:.002,partials:[[1,1],[2.7,.4]]})},switch(){if(!Nn())return;let i=Un();$t(i,.018,{f:3200,q:2.5,vol:.14,attack:8e-4}),Es(1500,i,.035,{vol:.012,attack:.001}),$t(i+.075,.014,{f:2400,q:2.5,vol:.08,attack:8e-4})},plush(i=.5){if(!Nn())return;let e=Un();$t(e,.16,{type:"lowpass",f:450,vol:.16,attack:.008}),Es(120,e,.14,{vol:.05,attack:.008}),$t(e+i,.14,{type:"lowpass",f:350,vol:.12,attack:.006})},purr(){if(!Nn())return;let i=Un(),e=1.6,t=Wd(i,e,.18,.25),n=gt.createGain();n.gain.value=.5,n.connect(t);let s=gt.createOscillator(),r=gt.createGain();s.frequency.value=24,r.gain.value=.5,s.connect(r),r.connect(n.gain),s.start(i),s.stop(i+e+.05),$t(i,e,{type:"lowpass",f:220,q:1.2,out:n})},rock(i=2.4,e=6){if(!Nn())return;let t=Un();for(let n=0;n<e;n++){let s=t+(n+.5)/e*i,r=.1*(1-n/e*.8);Ba(s,420+Math.random()*60,r*.7),$t(s-.04,.16,{f:1100+Math.random()*300,q:9,vol:r*.2,attack:.04})}},tap(i=1,e="bounce"){if(!Nn())return;let t=Un(),n=1100/Math.max(.6,Math.min(3,i))*(.9+Math.random()*.2);if(e==="swing"){Ba(t,n*1.3,.05),Ba(t+.25,n*1.3,.025);return}Ba(t,n,e==="shake"?.11:.09),e==="bounce"&&Ba(t+.42,n*1.05,.06)},tick(){if(!Nn())return;let i=Un();$t(i,.02,{f:2200,q:3,vol:.08,attack:.001}),Ba(i+.05,900,.04)}},JS={drum:1.6,crackers:1.8,piano:1.6,fireOn:3,fireOff:3,curtain:2.2,switch:3,plush:3,purr:3.5,rock:2.5,tap:2.5,tick:3},Wt=Object.fromEntries(Object.entries(YS).map(([i,e])=>[i,(...t)=>{Vd=JS[i]||1;try{return e(...t)}finally{Vd=1}}])),Kh=class{constructor(){this.burst=new Gd,this.hovered=null,this.lastHover=0}targets(e){let t=[];if(!e)return t;let n=s=>{if(s.visible){s.userData.tap&&t.push(s);for(let r of s.children)n(r)}};return n(e),t}hit(e,t,n,s){let r=this.targets(e);if(!r.length)return null;Sg.set(t/innerWidth*2-1,-(n/innerHeight)*2+1),Mg.setFromCamera(Sg,s);for(let a of Mg.intersectObjects(r,!0)){let o=a.object,l=!0;for(let c=o;c;c=c.parent)if(!c.visible&&!c.userData.hitBox){l=!1;break}if(!(!l||a.object.isPoints||a.object.isLine)){for(;o&&!o.userData.tap;)o=o.parent;if(o)return{obj:o,point:a.point}}}return null}tap(e,t,n,s,r,a=!1){let o=this.hit(e,t,n,s);if(a&&!o)for(let l=0;l<8&&!o;l++){let c=l*Math.PI/4,h=this.hit(e,t+Math.cos(c)*18,n+Math.sin(c)*18,s);h?.obj.userData.easy&&(o=h)}return o?(o.obj.userData.tap(r,o.point),!0):!1}hover(e,t,n,s,r){let a=performance.now();if(a-this.lastHover<90)return;this.lastHover=a;let o=e?this.hit(e,t,n,s):null,l=o?o.obj:null;l!==this.hovered&&(this.hovered=l,r.style.cursor=l?"pointer":"")}update(e){for(let t=jh.length-1;t>=0;t--){let n=jh[t];n.t=Math.min(1,n.t+e/n.dur),n.fn(n.t),n.t>=1&&(jh.splice(t,1),n.done?.())}this.burst.update(e)}pulse(e,t){let n=this.pulsing??=new Set;this.hovered&&!this.hovered.userData.noPulse&&n.add(this.hovered);for(let s of n){let r=s.userData.baseScale??=s.scale.clone(),a=s===this.hovered?s.userData.hoverK||1.06:1;s.userData.pk=(s.userData.pk??1)+(a-(s.userData.pk??1))*Math.min(1,t*10),s.scale.copy(r).multiplyScalar(s.userData.pk),a===1&&Math.abs(s.userData.pk-1)<.001&&(s.scale.copy(r),s.userData.pk=1,n.delete(s))}}};var gl=new En,wg=new En,bl=new F;function Yh(i,e){if(i.userData.tap||i.userData.noTap||(i.updateMatrixWorld(!0),gl.makeEmpty(),i.traverse(s=>{s.isMesh&&s.visible&&(s.geometry.boundingBox||s.geometry.computeBoundingBox(),wg.copy(s.geometry.boundingBox).applyMatrix4(s.matrixWorld),gl.union(wg))}),gl.isEmpty()))return!1;gl.getSize(bl);let t=Math.max(bl.x,bl.y,bl.z);if(t>12)return!1;let n=gl.min.y>e+1.2&&bl.y<3.5?"swing":t>2.4?"shake":"bounce";return i.userData.keep=!0,i.userData.tap=(s,r)=>{ZS(i,n,t),r&&s.burst.emit(r,16,"#ffe2a0",1.3,.8)},!0}function ZS(i,e,t){if(i.userData.busy)return;i.userData.busy=!0;let n=i.position.clone(),s=i.rotation.clone();if(Wt.tap(t,e),e==="swing")An(1.4,r=>{i.rotation.z=s.z+Math.sin(r*Math.PI*5)*.16*(1-r)},()=>{i.rotation.copy(s),i.userData.busy=!1});else if(e==="shake")An(.7,r=>{i.rotation.y=s.y+Math.sin(r*Math.PI*6)*.035*(1-r),i.position.y=n.y+On.hop(r)*.06},()=>{i.rotation.copy(s),i.position.copy(n),i.userData.busy=!1});else{let r=Math.min(.5,.2+t*.15);An(.6,a=>{i.position.y=n.y+On.hop(a)*r,i.rotation.y=s.y+Math.sin(a*Math.PI*2)*.3},()=>{i.position.copy(n),i.rotation.copy(s),i.userData.busy=!1})}}var $h="./vendor/room/",Cr=location.protocol==="http:"||location.protocol==="https:",$S=new Wh().setMeshoptDecoder(xg),Jh=new Map,qi={want:0,got:0,bad:0,change:()=>{}},nu=i=>(qi.want++,i.then(()=>qi.got++,()=>qi.bad++).then(()=>qi.change()),qi.change(),i),vl=(i,e=4,t=900)=>i().catch(n=>{if(e<=1)throw n;return new Promise(s=>setTimeout(s,t)).then(()=>vl(i,e-1,t*2))}),jd=0,Kd=[],Tg=()=>{jd<6&&Kd.length&&(jd++,Kd.shift()())},iu=i=>new Promise((e,t)=>{Kd.push(()=>i().then(e,t).finally(()=>{jd--,Tg()})),Tg()}),Ag=".glb";function QS(i){let e=Uint8Array.from(atob(i.buffers[0].uri.split(",")[1]),o=>o.charCodeAt(0));delete i.buffers[0].uri;let t=new TextEncoder().encode(JSON.stringify(i)),n=Math.ceil(t.length/4)*4,s=Math.ceil(e.length/4)*4,r=new Uint8Array(28+n+s),a=new DataView(r.buffer);return[1179937895,2,r.length,n,1313821514].forEach((o,l)=>a.setUint32(l*4,o,!0)),r.fill(32,20,20+n),r.set(t,20),a.setUint32(20+n,s,!0),a.setUint32(24+n,5130562,!0),r.set(e,28+n),r.buffer}async function eE(i){let e=await fetch($h+i+Ag,{signal:AbortSignal.timeout?.(3e4)});if(!e.ok)throw new Error(`${i} ${e.status}`);let t=Ag.endsWith(".json")?QS(await e.json()):await e.arrayBuffer();return $S.parseAsync(t,$h)}var Cg=i=>nu(vl(()=>iu(i))),Rg,tE=()=>Rg||=nu(vl(()=>iu(()=>new ms().loadAsync($h+"leaves.webp")))).catch(i=>{throw Rg=null,i});function su(i){return Cr?(Jh.has(i)||Jh.set(i,nu(vl(()=>Promise.all([iu(()=>eE(i)),i.startsWith("flora/")&&tE()]).then(([e])=>(e.scene.updateMatrixWorld(!0),e.scene)))).catch(e=>{throw Jh.delete(i),e})),Jh.get(i)):Promise.reject(new Error("offline"))}var nE=(i,e)=>(i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
  { float rim = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 2.2); reflectedLight.directDiffuse *= 1.0 + ${e.toFixed(2)} * rim; reflectedLight.indirectDiffuse *= 1.0 + ${(e*1.4).toFixed(2)} * rim; }`)},i.customProgramCacheKey=()=>"fuzz"+e,i);function Qh(i,e=.66){let t=e*.6,n=e-t,s=r=>r.toFixed(3);return i.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`{ float v = max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b)); if (v > ${s(t)}) outgoingLight *= (${s(t)} + ${s(n)} * (1.0 - exp((${s(t)} - v) / ${s(n)}))) / v; }
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>"paper"+e,i}function Pg(i){let e=i.geometry,t=e.attributes.position,n=e.attributes.normal,s=new Float32Array(t.count*2),r=new F,a=new F;for(let o=0;o<t.count;o++){r.fromBufferAttribute(t,o).applyMatrix4(i.matrixWorld),a.fromBufferAttribute(n,o);let l=Math.abs(a.x),c=Math.abs(a.y),h=Math.abs(a.z);s.set(h>=l&&h>=c?[r.x,r.y]:l>=c?[r.z,r.y]:[r.x,r.z],o*2)}e.setAttribute("uv",new ct(s,2))}var qd={cloth:[.9,.3],plaid:[.9,.3],fur:[1.4,.22],fur2:[1.2,.2],yarn:[.9,0],trim:[.9,0],scarf:[.9,0],hat:[.9,0],felt:[.8,0]},Yd={value:0};function Dg(i){return i.map=za("leaves.webp"),i.map.flipY=!1,i.side=Dt,i.alphaTest=.38,i.alphaToCoverage=!0,i.transparent=!1,i.roughness=.75,i.onBeforeCompile=e=>{e.uniforms.uWind=Yd,e.vertexShader=`uniform float uWind;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  { float a = uWind + position.x * 0.9 + position.z * 1.3; transformed += vec3(sin(a * 1.1), sin(a * 1.7 + position.y) * 0.4, cos(a * 0.9)) * 0.012 * position.y * step(1.5, position.y); }`),e.fragmentShader=e.fragmentShader.replace("#include <normal_fragment_begin>",Je.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))},i.customProgramCacheKey=()=>"leaf",i}var eu=new WeakMap;var iE=(i,e,t,n,s)=>{s.polygonOffset=!0,s.polygonOffsetFactor=1,s.polygonOffsetUnits=64},sE=(i,e,t,n,s)=>{s.polygonOffset=!1};function Ig(i){return i.isMesh&&(i.onBeforeRender=iE,i.onAfterRender=sE),i}var Lg=i=>{for(let e of eu.get(i)||[])for(let t of i.children){let n=Ig(t.clone());n.castShadow=!1,n.userData.shared=!0,e.add(n)}eu.delete(i)},Fg=i=>{i.transparent=!0,i.opacity=.32,i.depthWrite=!1,i.side=Dt},tu={brickface:["brick.jpg","brick_bump.jpg",.3],stoneface:["stone.jpg",null,.28],citybrick:["brick.jpg","brick_bump.jpg",.36]},Ng=i=>{let[e,t,n]=tu[i.name];i.map=za(e,[n,n]),t&&(i.bumpMap=za(t,[n,n],{srgb:!1}),i.bumpScale=2),i.name==="citybrick"&&(i.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
  diffuseColor.rgb = vColor.rgb * diffuse * (0.42 + 1.1 * dot(texture2D(map, vMapUv).rgb, vec3(0.3, 0.5, 0.2)));`).replace("#include <color_fragment>","")},i.customProgramCacheKey=()=>"citybrick")},rE={cherry:"#c890b4",willow:"#93ad4c",maple:"#a8522c",broad:"#6f8c40"},aE=(i,e)=>{i.onBeforeCompile=t=>{t.uniforms.uTwig={value:new Ce(e)},t.vertexShader=`varying float vWY;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  vWY = (modelMatrix * vec4(position, 1.0)).y;`),t.fragmentShader=`uniform vec3 uTwig;
varying float vWY;
`+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
  diffuseColor.rgb = mix(diffuseColor.rgb, uTwig, smoothstep(-0.8, 1.6, vWY) * 0.85);`)},i.customProgramCacheKey=()=>"twig"},oE=i=>(i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance *= diffuseColor.rgb;`)},i.customProgramCacheKey=()=>"lampvc",i),Ug=(i,e)=>{e==="snow"&&(i.defines={...i.defines,SNOWY:1},i.customProgramCacheKey=()=>"snowy"),e==="paper"&&(i.emissiveIntensity=.62,oE(i)),e==="needles"&&(i.side=Dt)},Xd=new Map,ru=(i,e)=>{let t=[];return i.getObjectByName(e).traverse(n=>{n.isMesh&&t.push(n)}),t};function hn(i,e,{pos:t=[0,0,0],rotY:n=0,scale:s=1,tint:r={},tap:a=!0,shadow:o=!0,onLoad:l}={}){let c=new $e;return c.position.set(...t),c.rotation.y=n,c.scale.setScalar(s),c.name=i+"/"+e,c.userData.keep=!0,eu.set(c,[]),su(i+"/"+e).then(h=>{let u=ru(h,e);for(let d of u){let p=d.material.name,b=r[p],g=i==="flora"&&p==="bark"&&!b&&rE[e],m=i+p+(b||"")+(g||"");if(!Xd.has(m)){let _=d.material.clone();if(_.name=p,_.vertexColors=!0,b&&_.color.set(b),p==="glow"&&(_.emissiveIntensity=.9),g&&aE(_,g),p.startsWith("leaf_")&&Dg(_),p==="glassy"&&Fg(_),i==="xmas"&&Ug(_,p),p==="card"&&Qh(_),e==="snowman"&&p==="snow"&&Qh(_,.8),tu[p]&&Ng(_),qd[p]){let[v,S]=qd[p];S&&(_.normalMap=za("boucle_n.jpg",[1.6,1.6],{srgb:!1}),_.normalScale.set(S,S)),nE(_,v)}Xd.set(m,_)}(qd[p]?.[1]||tu[p])&&!d.geometry.attributes.uv&&Pg(d);let y=new Xe(d.geometry,Xd.get(m));y.userData.shared=!0,d.matrixWorld.decompose(y.position,y.quaternion,y.scale),y.castShadow=o,y.receiveShadow=!0,c.add(y)}let f=!a||c.userData.noTap;for(let d=c;d;d=d.parent)(d.userData.tap||d.userData.noTap)&&(f=!0);f||Yh(c,Ut),Lg(c),l?.(c)}).catch(h=>{Cr&&console.warn("模型没放上：",h)}),c}var Zh=new Map;function za(i,e=[1,1],{srgb:t=!0}={}){if(!Cr)return null;let n=i+e.join("x")+t;if(Zh.has(n))return Zh.get(n);let s=new Gt;return nu(vl(()=>iu(()=>new ms().loadAsync($h+i)))).then(r=>{s.image=r,s.needsUpdate=!0},()=>Zh.delete(n)),s.wrapS=s.wrapT=pn,s.anisotropy=8,s.repeat.set(e[0],e[1]),t&&(s.colorSpace=vt),Zh.set(n,s),s}function ws(i,e,t,n,{tint:s={},shadow:r=!1,mat:a}={}){let o=new $e,l=new Oe,c=new Oe,h=new Ce;return o.name=i+"/"+e,o.userData.keep=!0,o.userData.noTap=!0,eu.set(o,[]),su(i+"/"+e).then(u=>{let f=ru(u,e).map(d=>{let p=d.material.clone();p.vertexColors=!0,s[d.material.name]&&p.color.set(s[d.material.name]),d.material.name.startsWith("leaf_")&&Dg(p),d.material.name==="glassy"&&Fg(p),p.name=d.material.name,tu[p.name]&&Ng(p),/grass|petal|paper$/.test(p.name)&&(p.side=Dt),i==="xmas"&&Ug(p,p.name);let b=a?.(p,d.material.name)==="plain";(p.map||p.emissiveMap)&&!d.geometry.attributes.uv&&Pg(d);let g=new mn(d.geometry,p,t);return g.frustumCulled=!1,g.castShadow=r,g.receiveShadow=!0,g.userData.keep=!0,g.userData.base=d.matrixWorld.clone(),g.userData.plain=b,o.add(g),g});o.userData.each=(d=n,p=!1)=>{for(let b=0;b<t;b++){l.identity(),h.set("#ffffff"),d(b,l,h);for(let g of f)g.setMatrixAt(b,c.multiplyMatrices(l,g.userData.base)),p&&!g.userData.plain&&g.setColorAt(b,h)}for(let b of f)b.instanceMatrix.needsUpdate=!0,b.instanceColor&&(b.instanceColor.needsUpdate=!0)},o.userData.each(n,!0),Lg(o)}).catch(u=>{Cr&&console.warn("模型没放上：",u)}),o}var lE=typeof matchMedia<"u"&&(matchMedia("(pointer: coarse)").matches||Math.min(innerWidth,innerHeight)<600),cE={day:0,dusk:0,off:[6,3],fogK:1,rays:.2,lamp:1,edge:"#ff8f8a",bloom:1.03},yl=Object.fromEntries(Object.entries({shengdan:{ring:!0,at:[-13,1.5],dir:[-.78,.42,-.46],lit:"#fff0e8",up:"#7f8ce8",dn:"#8078c4",hor:"#f2a6b4",mid:"#8d74cc",fog:"#dc9ecb",rays:.3,dusk:1},yuandan:{at:[12,5],off:[4,4],dir:[.32,.5,-.62],lit:"#ffe0b4",up:"#a89cd4",dn:"#a4809c",hor:"#ffd0a0",mid:"#ef92a0",fog:"#ffc8a4",day:.4,dusk:.6,rays:.34,edge:"#ff9a70"},chunjie:{at:[6,-3],off:[4,6],dir:[-.5,.62,.42],lit:"#dfe4ff",up:"#6a7cd8",dn:"#5a4c90",hor:"#6a68a8",mid:"#2b4694",fog:"#4e5ca4",rays:0,edge:"#c890d8"},yuanxiao:{at:[-24,21],off:[0,-10],dir:[-.4,.66,-.2],lit:"#c8e4e4",up:"#4a8494",dn:"#3a5470",hor:"#2f6a78",mid:"#133a56",fog:"#245a70",rays:.05,edge:"#ffb070"},qingming:{at:[16,16],off:[2,6],dir:[.42,.72,.35],lit:"#fffef0",up:"#a8d0c8",dn:"#8cb49c",hor:"#eef6de",mid:"#b0dcd8",fog:"#e2f0dc",day:1,rays:.16,edge:"#e8d870"},duanwu:{at:[-50,45],off:[2,10],dir:[-.5,.7,.45],lit:"#fdfff0",up:"#74c0c8",dn:"#5aa89c",hor:"#d0f6ea",mid:"#4cc0d8",fog:"#bcece4",day:1,rays:0,edge:"#e8e070"},qixi:{at:[-8,-3],off:[2,2],dir:[-.35,.6,-.4],lit:"#d4e4ff",up:"#6a70dc",dn:"#5a4cb0",hor:"#94c8f6",mid:"#4a48c4",fog:"#7c94ea",rays:.06,edge:"#b08cff"},zhongqiu:{at:[-2,14],off:[-2,-2],dir:[-.12,.62,-.62],lit:"#ffedc4",up:"#5a7cb4",dn:"#3a5080",hor:"#6f96b8",mid:"#28507f",fog:"#6c92b4",rays:.16,edge:"#ffd890"},guoqing:{at:[-50,45],off:[6,10],dir:[-.6,.6,.45],lit:"#fff8e0",up:"#a0a8dc",dn:"#b89084",hor:"#fbecd0",mid:"#5cb4ec",fog:"#f0e4d4",day:1,rays:0,edge:"#ffb060"},chongyang:{at:[-17,8],off:[2,0],dir:[-.62,.44,-.35],lit:"#ffeab8",up:"#7fa4a8",dn:"#8c8478",hor:"#ffdca0",mid:"#8cb0ac",fog:"#f4d0a0",day:.6,dusk:.5,rays:.34,edge:"#ff9a50"},dongzhi:{at:[-16,-3],off:[2,4],dir:[.5,.66,.35],lit:"#c0ccf8",up:"#4c68c8",dn:"#40529e",hor:"#8ca4e2",mid:"#4468c4",fog:"#6c88d4",rays:0,edge:"#b0a0f0"},spring:{at:[-50,45],off:[4,8],dir:[.5,.66,.5],lit:"#fffdf4",up:"#c8bcf0",dn:"#b8a8cc",hor:"#fdf0f4",mid:"#84ccf6",fog:"#e4ecfa",day:1,rays:0,edge:"#ffa8c4"},summer:{at:[-50,45],off:[-13,-30],dir:[-.62,.62,.42],lit:"#fffdf0",up:"#7cb4f0",dn:"#6a9cc8",hor:"#c4eefa",mid:"#36aef2",fog:"#b4e6f8",day:1,rays:0,edge:"#ffc870"},autumn:{at:[12,15],off:[2,4],dir:[.42,.66,-.42],lit:"#ffeab0",up:"#b88878",dn:"#a86c5c",hor:"#ffe4a0",mid:"#f8c07c",fog:"#ffcf84",day:.7,dusk:.5,rays:.3,edge:"#ff9040"},winter:{at:[-14,4],off:[2,2],dir:[.35,.72,.3],lit:"#a4e0e4",up:"#3f78b4",dn:"#38609c",hor:"#5cc0c0",mid:"#22708c",fog:"#3f94a4",rays:0,edge:"#90d8ff"}}).map(([i,e])=>[i,{...cE,...e}])),Xi=yl.shengdan,Zd="shengdan",Xs=()=>Xi;function Og(i){Zd=yl[i]?i:"shengdan",Xi=yl[Zd]}var hE=`
  #if NUM_HEMI_LIGHTS > 1
    // 能整圈转的场景：挡在镜头和树之间的东西淡出，不会一头撞进屋里（场景里多放一盏半球光就是打开这个开关）
    #ifndef NOFADE
    { float nz = length(cameraPosition) - 6.6, nd = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))); if (smoothstep(nz - 0.9, nz, vViewPosition.z) < nd * 0.98 + 0.01) discard; }
    #endif
  #endif
  vec3 aAl = pow(max(diffuseColor.rgb, 0.0), vec3(0.4545)), aN = nonPerturbedNormal, aV = normalize(vViewPosition), aSunDir = vec3(0.0, 1.0, 0.0), aLit = vec3(1.0);
  aAl = mix(vec3(dot(aAl, vec3(0.3, 0.59, 0.11))), aAl, 1.12); aAl = max(aAl, 0.0);
  float aL = 0.0, aBr = vnA(vAP * 1.7) - 0.5;
  #if NUM_DIR_LIGHTS > 0
    DirectionalLight dl; float ds;
    #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
    DirectionalLightShadow dls;
    #endif
    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
      dl = directionalLights[ i ]; ds = 1.0;
      #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
      dls = directionalLightShadows[ i ];
      ds = receiveShadow ? getShadow( directionalShadowMap[ i ], dls.shadowMapSize, dls.shadowIntensity, dls.shadowBias, dls.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
      #endif
      aSunDir = dl.direction; aLit = pow(max(dl.color, 0.0), vec3(0.4545)); aL = dot(aN, dl.direction) * ds;
    }
    #pragma unroll_loop_end
  #endif
  vec3 aSh = vec3(0.55); float aUp = 0.0;
  #if NUM_HEMI_LIGHTS > 0
    aUp = dot(aN, hemisphereLights[0].direction);
    aSh = mix(pow(max(hemisphereLights[0].groundColor, 0.0), vec3(0.4545)), pow(max(hemisphereLights[0].skyColor, 0.0), vec3(0.4545)), smoothstep(-0.7, 0.7, aUp)) * (0.92 + 0.12 * smoothstep(-0.3, 0.9, aUp));
  #endif
  float aA = smoothstep(0.10, 0.24, aL + aBr * 0.18), aB = smoothstep(0.55, 0.72, aL + aBr * 0.2);
  vec3 aCol = aAl * mix(aSh, aLit, aA) + aAl * vec3(0.09, 0.08, 0.05) * aB;
  #ifdef SNOWY
    // 雪：受光面从奶白慢慢过渡到粉，再到蓝紫，不是一刀切；迎光的坡更暖更亮
    { float sA = smoothstep(-0.05, 0.62, aL + aBr * 0.10), sS = smoothstep(0.02, 0.30, aL); vec3 sm = mix(aSh, vec3(0.93, 0.70, 0.80), sS), sl = mix(sm, aLit * vec3(1.0, 0.985, 0.965), sA); aCol = aAl * (sl + vec3(0.05, 0.045, 0.02) * smoothstep(0.62, 0.95, aL)); aA = 0.0; }
  #endif
  aCol += AEDGE * aAl * (aA * (1.0 - aA) * 4.0) * 0.28;
  float aFr = (1.0 - max(dot(aN, aV), 0.0)) * (1.0 - 0.6 * smoothstep(24.0, 40.0, vViewPosition.z));   // 远处不勾边光，细边会闪
  aCol += smoothstep(0.55, 0.78, aFr) * smoothstep(0.0, 0.5, dot(aN, aSunDir)) * aLit * (0.10 + 0.34 * aAl);
  float aGloss = 1.0 - smoothstep(0.15, 0.55, roughnessFactor);
  aCol += aLit * smoothstep(0.955, 0.98, dot(aN, normalize(normalize(vec3(-0.5, 0.75, 0.6)) + aV))) * aGloss * 0.75;
  #if NUM_POINT_LIGHTS > 0
    PointLight pl; vec3 pd; float pr, pk, pm;
    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
      pl = pointLights[ i ]; pd = pl.position + vViewPosition; pr = length(pd); pm = max(max(pl.color.r, pl.color.g), max(pl.color.b, 0.0001));
      pk = max(1.0 - pr / max(pl.distance, 0.01), 0.0); pk *= pk; pk *= 0.45 + 0.55 * max(dot(aN, pd / max(pr, 0.01)), 0.0);
      pk = mix(pk, smoothstep(0.05, 0.10, pk) * 0.10 + smoothstep(0.20, 0.27, pk) * 0.16 + smoothstep(0.40, 0.48, pk) * 0.2, 0.55) * min(pm / 14.0, 1.0);
      aCol += aAl * pow(pl.color / pm, vec3(0.4545)) * pk * 1.25 * max(vec3(1.02) - aCol, 0.0);
    }
    #pragma unroll_loop_end
  #endif
  aCol = min(aCol, vec3(1.0));   // 再亮的白也不进辉光，只有真正发光的灯才有光晕
  vec3 aEm = max(totalEmissiveRadiance, 0.0), aEs = pow(min(aEm, 1.0), vec3(0.4545));
  aCol = aCol + aEs * max(vec3(1.06) - aCol, 0.0);
  vec3 outgoingLight = pow(max(aCol, 0.0), vec3(2.2)) + aEm * 0.35;
`;function kg(){let i=Qn.physical,e=Qn.standard,t=i.fragmentShader,n=t.indexOf("#include <lights_physical_fragment>"),s=t.indexOf("#include <opaque_fragment>");if(n<0||s<0)return console.warn("three 的着色器变了，动漫画法没有装上");let r=(`varying vec3 vAP;
float hA(vec3 p){ p = fract(p * 0.3183 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vnA(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(hA(i), hA(i + vec3(1,0,0)), f.x), mix(hA(i + vec3(0,1,0)), hA(i + vec3(1,1,0)), f.x), f.y), mix(mix(hA(i + vec3(0,0,1)), hA(i + vec3(1,0,1)), f.x), mix(hA(i + vec3(0,1,1)), hA(i + vec3(1,1,1)), f.x), f.y), f.z); }
`+t.slice(0,n)+hE+t.slice(s)).replace("#include <normal_fragment_maps>","").replaceAll("AEDGE","vec3(1.0, 0.56, 0.54)"),a=`varying vec3 vAP;
`+i.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
  vAP = transformed;
  #ifdef USE_INSTANCING
    vAP += instanceMatrix[3].xyz;
  #endif`);for(let o of[i,e])o.fragmentShader=r,o.vertexShader=a}var uE=new ms,au=new Map,fE=()=>{let i=document.createElement("canvas");i.width=4,i.height=256;let e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,256);return t.addColorStop(0,Xi.up),t.addColorStop(.45,Xi.mid),t.addColorStop(.88,Xi.hor),t.addColorStop(1,Xi.fog),e.fillStyle=t,e.fillRect(0,0,4,256),i};function Bg(i=e=>e){let e=Zd;if(au.has(e))return au.get(e);let t=new Gt;return t.colorSpace=vt,t.minFilter=bn,t.generateMipmaps=!0,t.anisotropy=4,yl[e].ring&&(t.wrapS=pn),au.set(e,t),Cr?i(()=>uE.loadAsync(`./vendor/sky/${e}${yl[e].ring&&lE?"-s":""}.jpg`)).then(n=>{t.image=n,t.needsUpdate=!0},()=>au.delete(e)):(t.image=fE(),t.needsUpdate=!0),t}var $d=`
  uniform sampler2D uSky; uniform vec3 uMap; uniform vec3 cHor, cMid;
  // uMap = [缩小几倍, 正中对着哪个方位, 1 是画满一整圈的图]。整圈的图正面按倍数缩小，越往背后越慢慢补回来，转一圈正好接上
  vec2 skyUV(vec3 d){ float a = degrees(atan(d.x, -d.z)), e = (degrees(asin(clamp(d.y, -1.0, 1.0))) * uMap.x + 8.0) / 64.0, u;
    if (uMap.z > 0.5) { float b = abs(a), k = 45.0 * uMap.x; b = b < 45.0 ? b * uMap.x : k + (180.0 - k) * (b - 45.0) / 135.0; u = (sign(a) * b + uMap.y) / 360.0 + 0.5; float p = fract(u), q = fract(u + 0.5) - 0.5; return vec2(fwidth(p) <= fwidth(q) + 1e-5 ? p : q, e); }
    u = (a * uMap.x + uMap.y) / 170.0 + 0.5; u = 1.0 - abs(1.0 - mod(u, 2.0));   // 转到图的边缘外面时照镜子接下去，云不会被拉成一条条横线
    return vec2(clamp(u, 0.002, 0.998), e); }
  vec3 skyAt(vec3 d, float bias){ vec2 q = skyUV(d); return texture2D(uSky, vec2(q.x, clamp(q.y, 0.002, 0.998)), bias).rgb; }`,Hg=()=>innerWidth/innerHeight<.8?1.7:1.12,Qd=()=>new F(Hg(),Xi.off[innerWidth/innerHeight<.8?1:0],Xi.ring?1:0);function zg(i){let e=Hg(),t=(Xi.at[0]-Qd().y)/e*Math.PI/180,n=Xi.at[1]/e*Math.PI/180;return i.set(Math.sin(t)*Math.cos(n),Math.sin(n),-Math.cos(t)*Math.cos(n))}function Gg(){return new Na({uniforms:{tDiffuse:{value:null},uS:{value:new le(.3,.5)},uAsp:{value:1},uK:{value:.2}},vertexShader:"varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`varying vec2 v; uniform sampler2D tDiffuse; uniform vec2 uS; uniform float uAsp, uK;
      float ih(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
      vec3 g(vec3 c){ return pow(clamp(c, 0.0, 12.0), vec3(0.4545)); }
      void main(){ vec3 c = g(texture2D(tDiffuse, v).rgb);
        if (uK > 0.01) { vec2 d = (uS - v) / 12.0 * 0.85, p = v + d * ih(gl_FragCoord.xy); vec3 r = vec3(0.0); float w = 1.0;
          for (int i = 0; i < 12; i++) { vec3 s = min(g(texture2D(tDiffuse, clamp(p, 0.002, 0.998)).rgb), vec3(1.2)); r += s * smoothstep(0.72, 1.05, dot(s, vec3(0.45, 0.4, 0.15))) * w; w *= 0.93; p += d; }
          float ds = length((v - uS) * vec2(uAsp, 1.0)); c += r / 12.0 * vec3(1.0, 0.72, 0.55) * uK * exp(-ds * 1.7) + vec3(1.0, 0.66, 0.42) * uK * 0.4 * exp(-ds * 2.6); }
        float l = dot(c, vec3(0.3, 0.59, 0.11)); c = max(mix(vec3(l), c, 1.10) - 0.02, 0.0) * 1.03; vec3 k = min(c, 1.0); c += (k * k * (3.0 - 2.0 * k) - k) * 0.30;
        float mx = max(c.r, max(c.g, c.b)); if (mx > 0.88) c = mix(c * (0.88 + 0.12 * (1.0 - exp((0.88 - mx) / 0.12))) / mx, vec3(1.0, 0.985, 0.96), smoothstep(1.1, 1.8, mx) * 0.4);
        vec2 q = v - 0.5; c *= 1.0 - dot(q, q) * 0.24; gl_FragColor = vec4(pow(max(c, 0.0), vec3(2.2)), 1.0); }`})}var Jd=null;function Vg(){if(Jd)return Jd;let i=256,e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=11,s=()=>(n=n*16807%2147483647)/2147483647,r=(l,c)=>l+(c-l)*s();for(let l=0;l<3;l++)for(let c=0;c<46;c++){let h=r(-1.05,1.05),u=r(.55,.96)*(1-Math.abs(h)*.26),f=[150,205,255][l]-r(0,34)|0,d=i/2+h*34,p=10+Math.abs(h)*16,b=d+Math.sin(h)*u*i*.52,g=p+Math.cos(h*.8)*u*i*.9,m=r(6,11)-l*1.6,y=Math.cos(h)*m,_=-Math.sin(h)*m;t.fillStyle=`rgb(${f},${f},${f})`,t.beginPath(),t.moveTo(d-y,p-_),t.quadraticCurveTo((d+b)/2-y*1.2,(p+g)/2-_,b,Math.min(i-4,g)),t.quadraticCurveTo((d+b)/2+y*1.2,(p+g)/2+_,d+y,p+_),t.fill()}let a=t.getImageData(0,0,i,i);for(let l=0;l<a.data.length;l+=4)a.data[l+3]||(a.data[l]=a.data[l+1]=a.data[l+2]=170);let o=new Ui(a.data,i,i);return o.colorSpace=vt,o.generateMipmaps=!0,o.minFilter=bn,o.magFilter=zt,o.anisotropy=4,o.needsUpdate=!0,Jd=o}var Wg=i=>(i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <normal_fragment_begin>",Je.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))},i.customProgramCacheKey=()=>"needle",i);function qg({top:i,bottom:e,tiers:t,reach:n,k0:s=1,dens:r=7.5,snow:a=.8,seed:o=3}){let l=o,c=()=>(l=l*16807%2147483647)/2147483647,h=(M,C)=>M+(C-M)*c(),u=i-e,f=(M,C,A)=>new F(M,C,A),d=new Ft,p=new Ft,b=f(1,0,0),g=f(0,1,0),m=f(0,0,1),y=()=>({p:[],n:[],u:[],c:[],i:[]}),_=y(),v=y(),S=[],w=(M,C,A,L,U,B,R,I)=>{let z=M.p.length/3;d.setFromAxisAngle(g,A).multiply(p.setFromAxisAngle(b,-L)).multiply(p.setFromAxisAngle(m,h(-.25,.25)));for(let[G,Q]of[[-.5,0],[.5,0],[.5,-1],[-.5,-1]]){let W=f(G*U,Q*B,0).applyQuaternion(d).add(C);M.p.push(W.x,W.y,W.z),M.n.push(R.x,R.y,R.z),M.u.push(G+.5,-Q),M.c.push(I,I,I)}M.i.push(z,z+3,z+2,z,z+2,z+1)};for(let M=0;M<t;M++){let C=e+u*(1-M/t*.97),A=n((M+.75)/t),L=u/t*(1.25+.25*M/t);for(let U=0;U<4;U++){let B=(U+.35)/4,R=A*B,I=C-L*B*.92,z=Math.max(5,Math.round(r*(R+.25*s)*(1.5+B)));for(let G=0;G<z;G++){let Q=(G+h(-.4,.4))/z*Math.PI*2,W=R*h(.88,1.08),Z=f(Math.sin(Q)*W,I+h(-.06,.06)*u*.12+Math.sin(Q*5+M*2)*.05*s,Math.cos(Q)*W),ee=Q+h(-.3,.3),Te=f(Math.sin(ee),.34+h(-.18,.28)-(U===3?.15:0),Math.cos(ee)).normalize(),Le=(.42*s+A*.22)*h(.85,1.2),P=L*h(.5,.7)+.1*s,N=.95-B*.34;w(_,Z,Q,N,Le,P,Te,(U?.72:.42)+B*h(0,.5)),U&&c()<a*(U===2?.75:.42)&&Math.sin(Q*3+M*1.7)+h(-.5,.5)>-.25&&w(v,Z.clone().add(f(Math.sin(Q)*.07*s,.07*s,Math.cos(Q)*.07*s)),Q,N+.3,Le*.95,P*.62,f(Te.x*.55,.85,Te.z*.55).normalize(),1)}}S.push([A*.74,u/t*1.2,C-u/t*.6-.04])}let x=M=>{let C=new tt;for(let[A,L,U]of[["position",M.p,3],["normal",M.n,3],["uv",M.u,2],["color",M.c,3]])C.setAttribute(A,new He(L,U));return C.setIndex(M.i),C};return{leaf:x(_),cap:x(v),cones:S}}var ep={2025:{chuxi:"01-28",chunjie:"01-29",yuanxiao:"02-12",duanwu:"05-31",qixi:"08-29",zhongqiu:"10-06",chongyang:"10-29",lichun:"02-03",lixia:"05-05",liqiu:"08-07",lidong:"11-07",qingming:"04-04",dongzhi:"12-21",zodiac:"蛇",ganzhi:"乙巳"},2026:{chuxi:"02-16",chunjie:"02-17",yuanxiao:"03-03",duanwu:"06-19",qixi:"08-19",zhongqiu:"09-25",chongyang:"10-18",lichun:"02-04",lixia:"05-05",liqiu:"08-07",lidong:"11-07",qingming:"04-05",dongzhi:"12-22",zodiac:"马",ganzhi:"丙午"},2027:{chuxi:"02-05",chunjie:"02-06",yuanxiao:"02-20",duanwu:"06-09",qixi:"08-08",zhongqiu:"09-15",chongyang:"10-08",lichun:"02-04",lixia:"05-06",liqiu:"08-08",lidong:"11-07",qingming:"04-05",dongzhi:"12-22",zodiac:"羊",ganzhi:"丁未"},2028:{chuxi:"01-25",chunjie:"01-26",yuanxiao:"02-09",duanwu:"05-28",qixi:"08-26",zhongqiu:"10-03",chongyang:"10-26",lichun:"02-04",lixia:"05-05",liqiu:"08-07",lidong:"11-07",qingming:"04-04",dongzhi:"12-21",zodiac:"猴",ganzhi:"戊申"},2029:{chuxi:"02-12",chunjie:"02-13",yuanxiao:"02-27",duanwu:"06-16",qixi:"08-16",zhongqiu:"09-22",chongyang:"10-16",lichun:"02-03",lixia:"05-05",liqiu:"08-07",lidong:"11-07",qingming:"04-04",dongzhi:"12-21",zodiac:"鸡",ganzhi:"己酉"},2030:{chuxi:"02-02",chunjie:"02-03",yuanxiao:"02-17",duanwu:"06-05",qixi:"08-05",zhongqiu:"09-12",chongyang:"10-05",lichun:"02-04",lixia:"05-05",liqiu:"08-07",lidong:"11-07",qingming:"04-05",dongzhi:"12-22",zodiac:"狗",ganzhi:"庚戌"},2031:{chuxi:"01-22",chunjie:"01-23",yuanxiao:"02-06",duanwu:"06-24",qixi:"08-24",zhongqiu:"10-01",chongyang:"10-24",lichun:"02-04",lixia:"05-06",liqiu:"08-08",lidong:"11-07",qingming:"04-05",dongzhi:"12-22",zodiac:"猪",ganzhi:"辛亥"},2032:{chuxi:"02-10",chunjie:"02-11",yuanxiao:"02-25",duanwu:"06-12",qixi:"08-12",zhongqiu:"09-19",chongyang:"10-12",lichun:"02-04",lixia:"05-05",liqiu:"08-07",lidong:"11-07",qingming:"04-04",dongzhi:"12-21",zodiac:"鼠",ganzhi:"壬子"},2033:{chuxi:"01-30",chunjie:"01-31",yuanxiao:"02-14",duanwu:"06-01",qixi:"08-01",zhongqiu:"09-08",chongyang:"10-01",lichun:"02-03",lixia:"05-05",liqiu:"08-07",lidong:"11-07",qingming:"04-04",dongzhi:"12-21",zodiac:"牛",ganzhi:"癸丑"},2034:{chuxi:"02-18",chunjie:"02-19",yuanxiao:"03-05",duanwu:"06-20",qixi:"08-20",zhongqiu:"09-27",chongyang:"10-20",lichun:"02-04",lixia:"05-05",liqiu:"08-07",lidong:"11-07",qingming:"04-05",dongzhi:"12-22",zodiac:"虎",ganzhi:"甲寅"},2035:{chuxi:"02-07",chunjie:"02-08",yuanxiao:"02-22",duanwu:"06-10",qixi:"08-10",zhongqiu:"09-16",chongyang:"10-09",lichun:"02-04",lixia:"05-05",liqiu:"08-07",lidong:"11-07",qingming:"04-05",dongzhi:"12-22",zodiac:"兔",ganzhi:"乙卯"},2036:{chuxi:"01-27",chunjie:"01-28",yuanxiao:"02-11",duanwu:"05-30",qixi:"08-28",zhongqiu:"10-04",chongyang:"10-27",lichun:"02-04",lixia:"05-05",liqiu:"08-07",lidong:"11-07",qingming:"04-04",dongzhi:"12-21",zodiac:"龙",ganzhi:"丙辰"},2037:{chuxi:"02-14",chunjie:"02-15",yuanxiao:"03-01",duanwu:"06-18",qixi:"08-17",zhongqiu:"09-24",chongyang:"10-17",lichun:"02-03",lixia:"05-05",liqiu:"08-07",lidong:"11-07",qingming:"04-04",dongzhi:"12-21",zodiac:"蛇",ganzhi:"丁巳"},2038:{chuxi:"02-03",chunjie:"02-04",yuanxiao:"02-18",duanwu:"06-07",qixi:"08-07",zhongqiu:"09-13",chongyang:"10-07",lichun:"02-04",lixia:"05-05",liqiu:"08-07",lidong:"11-07",qingming:"04-05",dongzhi:"12-22",zodiac:"马",ganzhi:"戊午"},2039:{chuxi:"01-23",chunjie:"01-24",yuanxiao:"02-07",duanwu:"05-27",qixi:"08-26",zhongqiu:"10-02",chongyang:"10-26",lichun:"02-04",lixia:"05-05",liqiu:"08-07",lidong:"11-07",qingming:"04-05",dongzhi:"12-22",zodiac:"羊",ganzhi:"己未"},2040:{chuxi:"02-11",chunjie:"02-12",yuanxiao:"02-26",duanwu:"06-14",qixi:"08-14",zhongqiu:"09-20",chongyang:"10-14",lichun:"02-04",lixia:"05-05",liqiu:"08-07",lidong:"11-07",qingming:"04-04",dongzhi:"12-21",zodiac:"猴",ganzhi:"庚申"}};var Xg={spring:{name:"春",title:"春日",sub:"Spring",bg:"#0b0f24",leaf:["#c95a8a","#f59ac0","#ffe6f0"],sprout:"#8fe39a",sproutRate:.12,accent:["#fff4fa","#ffc2d8"],accentRate:.08,garland:{colors:["#fff6e8","#ffd7e6"],turns:4,rate:.05},lights:["#ffe9f2","#fff2c4","#c7f0ff"],topper:{kind:"flower",color:"#ffd1e2"},fall:{kind:"petal",colors:["#ffc3d6","#fff0f5"],count:900,speed:.35},extras:[]},summer:{name:"夏",title:"盛夏",sub:"Summer",bg:"#04121c",leaf:["#0a6b3a","#3fd17a","#b5ff9e"],accent:["#d8ff7a"],accentRate:.05,garland:{colors:["#e9ffb0","#fff6c2"],turns:3,rate:.04},lights:["#d8ff7a","#fff3a8","#9effe0"],topper:{kind:"star",color:"#fff2b0"},fall:{kind:"firefly",colors:["#d8ff6a","#fff59a"],count:260,speed:.15},extras:[]},autumn:{name:"秋",title:"秋意",sub:"Autumn",bg:"#120a16",leaf:["#9c2a12","#ffb43c","#ffe08a"],accent:["#ffd36b","#ff7a3c"],accentRate:.1,garland:{colors:["#ffe7b0","#ffc46b"],turns:4,rate:.05},lights:["#ffcf6b","#ff8a4c","#fff0c8"],topper:{kind:"star",color:"#ffd27a"},fall:{kind:"leaf",colors:["#ff8a3c","#ffc14a","#d9462a"],count:520,speed:.45},extras:[]},winter:{name:"冬",title:"冬雪",sub:"Winter",bg:"#050a1c",leaf:["#16456e","#7fb8e6","#dff2ff"],accent:["#e8f6ff","#9fd8ff"],accentRate:.12,garland:{colors:["#f4fbff","#c9ecff"],turns:5,rate:.07},lights:["#e8f6ff","#9fd8ff","#fff4d6"],topper:{kind:"star",color:"#eaf7ff"},fall:{kind:"snow",colors:["#e6f3ff"],count:1800,speed:.6},extras:[]}},jg={yuandan:{name:"元旦",title:"新年快乐",sub:"Happy New Year",bg:"#060818",leaf:["#3a3f8f","#c9b8ff","#ffffff"],accent:["#ffd76b","#ffffff"],accentRate:.12,garland:{colors:["#ffe9a8","#ffffff"],turns:5,rate:.07},lights:["#ffd76b","#c9b8ff","#ffffff","#9fd8ff"],topper:{kind:"year",color:"#ffe08a"},fall:{kind:"confetti",colors:["#ffd76b","#ffffff","#c9b8ff"],count:700,speed:.5},extras:["fireworks"]},chunjie:{name:"春节",title:"新春快乐",sub:"{ganzhi}{zodiac}年 · 万事如意",bg:"#14040a",leaf:["#8a0f1a","#ff3b3b","#ffd27a"],accent:["#ffd27a","#fff0b8"],accentRate:.14,garland:{colors:["#ffd27a","#fff3c4"],turns:5,rate:.08},lights:["#ff3040","#ffcf5a"],lantern:!0,topper:{kind:"text",text:"福",color:"#ffd27a"},fall:{kind:"confetti",colors:["#ff3b3b","#ffd27a"],count:650,speed:.45},extras:["fireworks"]},yuanxiao:{name:"元宵",title:"元宵快乐",sub:"花好月圆 · 灯火团圆",bg:"#0d0714",leaf:["#a3121f","#ff8a3c","#ffe3a0"],accent:["#ffe3a0"],accentRate:.1,garland:{colors:["#ffe3a0"],turns:4,rate:.05},lights:["#ff3040","#ff9a3c","#ffd27a"],lantern:!0,topper:{kind:"lantern",color:"#ff3a3a"},fall:{kind:"lantern",colors:["#ff9a3c","#ffcf6b"],count:90,speed:.25},extras:["moon"]},qingming:{name:"清明",title:"清明",sub:"春雨润物 · 慎终追远",bg:"#0a1216",leaf:["#3d6b4a","#b9e0a0","#eaffdc"],accent:["#eaffdc"],accentRate:.05,garland:{colors:["#dff2d0"],turns:0,rate:0},lights:["#e6f5dc","#c9e8ff"],topper:{kind:"none"},fall:{kind:"rain",colors:["#a8c8e0"],count:1300,speed:2.4},extras:[],calm:!0},duanwu:{name:"端午",title:"端午安康",sub:"Dragon Boat Festival",bg:"#04140f",leaf:["#0f5a2a","#5fd36a","#d9ff9e"],accent:["#ffd76b"],accentRate:.06,garland:{colors:["#ff3b3b","#ffd23c","#3cff7a","#3cb4ff","#ffffff"],turns:5,rate:.09,multi:!0},lights:["#ff3b3b","#ffd23c","#3cb4ff"],topper:{kind:"text",text:"粽",color:"#c8f57a"},fall:{kind:"firefly",colors:["#d8ff6a"],count:200,speed:.15},extras:[]},qixi:{name:"七夕",title:"七夕",sub:"金风玉露一相逢",bg:"#07061a",leaf:["#5a2a8a","#ff8ad0","#ffe0f4"],accent:["#ffe0f4","#a8c8ff"],accentRate:.12,garland:{colors:["#ffd0ec","#d8e4ff"],turns:4,rate:.06},lights:["#ff8ad0","#a8c8ff","#ffffff"],topper:{kind:"heart",color:"#ff9ad6"},fall:{kind:"firefly",colors:["#ffd0ec","#d8e4ff"],count:220,speed:.12},extras:["milkyway"]},zhongqiu:{name:"中秋",title:"中秋快乐",sub:"但愿人长久 · 千里共婵娟",bg:"#060a1a",leaf:["#7a5a14","#ffd36b","#fff2c4"],accent:["#fff2c4"],accentRate:.12,garland:{colors:["#fff2c4","#ffe08a"],turns:4,rate:.06},lights:["#ffcf5a","#ff9a3c","#fff4d6"],topper:{kind:"star",color:"#fff1c4"},fall:{kind:"osmanthus",colors:["#ffcf4a","#fff0a0"],count:700,speed:.3},extras:["moon","skylanterns"]},guoqing:{name:"国庆",title:"国庆快乐",sub:"National Day",bg:"#12040a",leaf:["#a3121f","#ff4040","#ffd76b"],accent:["#ffd76b"],accentRate:.14,garland:{colors:["#ffd76b"],turns:5,rate:.08},lights:["#ffd76b","#ff3040"],topper:{kind:"star",color:"#ffd76b"},fall:{kind:"confetti",colors:["#ffd76b","#ff4040"],count:500,speed:.45},extras:["fireworks"]},chongyang:{name:"重阳",title:"重阳安康",sub:"遍插茱萸 · 登高望远",bg:"#0f0a10",leaf:["#8a5a0a","#ffc83c","#fff0a0"],accent:["#ff4a3a"],accentRate:.07,garland:{colors:["#fff0b0"],turns:3,rate:.04},lights:["#ff4a3a","#ffc83c"],topper:{kind:"flower",color:"#ffd23c"},fall:{kind:"petal",colors:["#ffd23c","#fff0a0"],count:500,speed:.35},extras:[]},dongzhi:{name:"冬至",title:"冬至",sub:"冬至大如年 · 人间小团圆",bg:"#070a1a",leaf:["#1b4f7a","#dff2ff","#ffffff"],accent:["#ffcf8a"],accentRate:.1,garland:{colors:["#ffe2b0"],turns:5,rate:.07},lights:["#ffcf8a","#fff4d6"],topper:{kind:"star",color:"#ffe2b0"},fall:{kind:"snow",colors:["#eef7ff"],count:2600,speed:.8},extras:[]},shengdan:{name:"圣诞",title:"圣诞快乐",sub:"Merry Christmas",bg:"#050a1c",leaf:["#0b7a4b","#22c97a","#8af5c6"],accent:["#ffc964","#fff1c9"],accentRate:.06,garland:{colors:["#fff1c9","#ffc964"],turns:5,rate:.07},lights:["#ff4d5e","#ffc964","#9fd8ff","#fff1c9"],topper:{kind:"star",color:"#ffd98a"},fall:{kind:"snow",colors:["#dfeeff"],count:1800,speed:.6},extras:[]}},Kg={};for(let[i,e]of Object.entries({...Xg,...jg}))Kg[i]={id:i,...e};var NA=Object.keys(Xg),UA=Object.keys(jg);var Ts=(i,e,t)=>{let[n,s]=e.split("-").map(Number);return new Date(i,n-1,s+t)};var dE=i=>new Date(i.getFullYear(),i.getMonth(),i.getDate());function pE(i){let e=ep[i];if(!e)return[];let t=(n,s=0,r=0)=>[Ts(i,n,-s),Ts(i,n,r),Ts(i,n,0)];return[["yuandan",...t("01-01",0,0)],["yuandan",Ts(i,"12-31",0),Ts(i,"12-31",0),Ts(i+1,"01-01",0)],["chunjie",Ts(i,e.chuxi,0),Ts(i,e.chunjie,6),Ts(i,e.chunjie,0)],["yuanxiao",...t(e.yuanxiao)],["qingming",...t(e.qingming)],["duanwu",...t(e.duanwu)],["qixi",...t(e.qixi)],["zhongqiu",...t(e.zhongqiu,1,1)],["guoqing",...t("10-01",0,6)],["chongyang",...t(e.chongyang)],["dongzhi",...t(e.dongzhi)],["shengdan",...t("12-25",5,1)]]}function Yg(i,e=new Date){let t=Kg[i];if(!t)return null;let n=dE(e),s=n.getFullYear(),r=pE(s).filter(([a])=>a===i).map(([,,a])=>a);return r.length&&r.every(a=>a<n)&&i!=="yuandan"&&(s+=1),mE(t,s,s===n.getFullYear()?n:new Date(s,0,1))}function mE(i,e,t){let n=e;i.id==="yuandan"&&t.getMonth()===11&&(n=e+1);let s=ep[n]||{},r=a=>a.replace("{ganzhi}",s.ganzhi||"").replace("{zodiac}",s.zodiac||"").replace("{year}",n);return{...i,title:r(i.title),sub:r(i.sub),year:n}}var Ri=(i,e,t)=>new F(i,e,t),Jg=Ri(0,1,0),tp=i=>su("xmas/"+i).then(e=>{let t=ru(e,i)[0],n=t.geometry.clone();for(let s of["position","normal","color"]){let r=n.attributes[s];if(!r)continue;let a=r.count,o=new Float32Array(a*3);for(let l=0;l<a;l++)o[l*3]=r.getX(l),o[l*3+1]=r.getY(l),o[l*3+2]=r.getZ(l);n.setAttribute(s,new ct(o,3))}return n.applyMatrix4(t.matrixWorld)}),Zg={},gE=i=>Zg[i]||=Promise.all((i?i>1?["frondfar","frondfar","pufffar"]:["frondlow","frondlow","pufflow"]:["frondA","frondB","frondC","puffA","puffB","puffC"]).map(tp)).then(e=>i?{f:e.slice(0,2),p:e.slice(2)}:{f:e.slice(0,3),p:e.slice(3)}).catch(e=>{throw delete Zg[i],e});function np({top:i,bottom:e,tiers:t,R:n,taper:s=.92,k:r=1,snow:a=.6,seed:o=3,dense:l=1}){let c=o,h=()=>(c=c*16807%2147483647)/2147483647,u=(S,w)=>S+(w-S)*h(),f=i-e,d=[],p=[],b=[],g=()=>new Oe,m=new Ft,y=new Ft,_=Ri(1,0,0),v=Ri(0,0,1);for(let S=0;S<t;S++){let w=(S+.55)/t,x=i-f*(.045+.9*Math.pow(w,.93)),M=n*Math.pow(w,s)+.1*r;for(let[C,A,L,U]of[[1,0,-.22,0],[.84,.09,-.1,1],[.6,.18,.06,2]]){let B=(.34*r+M*.5)*(.8+.2*C),R=M*C,I=Math.max(0,R-B*.86),z=Math.max(4,Math.round(l*6.2832*(R*.8+.05*r)/(B*.5))),G=h()*6;for(let Q=0;Q<z;Q++){let W=G+(Q+u(-.22,.22))/z*6.2832,Z=B*u(.88,1.12),ee=L+u(-.1,.1)+(1-w)*.1;m.setFromAxisAngle(Jg,-W).multiply(y.setFromAxisAngle(v,ee)).multiply(y.setFromAxisAngle(_,u(-.22,.22)));let Te=Ri(Math.cos(W)*I,x+f/t*A*2.2+u(-.02,.02)*r,Math.sin(W)*I),Le=g().compose(Te,m,Ri(Z,Z,Z*u(.92,1.1)));if(d.push([Le,W,.7+.16*C+u(-.06,.1),S]),U<2&&b.push([Ri(.9,-.115,0).applyMatrix4(Le),W,S,U]),h()<a*(U===2?.35:1)*(.55+.75*Math.max(0,Math.sin(W*2+S*2.3)))){let P=Z*u(.62,.98),N=I+Z*(U?.14:.24);p.push([g().compose(Ri(Math.cos(W)*N,Te.y+Z*(.055-.1*(U?.1:.22)),Math.sin(W)*N),m,Ri(P,P*u(1,1.35),P*u(.95,1.25))),W])}}}}for(let S=0;S<7;S++){let w=S*.9,x=.42*r;m.setFromAxisAngle(Jg,-w).multiply(y.setFromAxisAngle(v,S<5?.62:1.2)),d.push([g().compose(Ri(0,i-.3*r,0),m,Ri(x,x,x*.8)),w,1,0])}return{fr:d,pf:p,tips:b}}function $g(i,e,t,n){let s=0,r=0;i.forEach((g,m)=>{let y=e[m%e.length];s+=y.attributes.position.count,r+=y.index.count});let a=new Float32Array(s*3),o=new Float32Array(s*3),l=new Float32Array(s*3),c=new Uint32Array(r),h=new F,u=new F,f=new Ke,d=0,p=0;i.forEach(([g,m,y=1],_)=>{let v=e[_%e.length],S=v.attributes.position,w=v.attributes.normal,x=v.attributes.color;f.getNormalMatrix(g);let M=Math.cos(m),C=Math.sin(m);for(let A=0;A<S.count;A++){h.fromBufferAttribute(S,A).applyMatrix4(g).toArray(a,(d+A)*3),u.fromBufferAttribute(w,A).applyMatrix3(f).normalize(),u.y<0&&t>.5&&u.multiplyScalar(-1),u.multiplyScalar(1-t),u.x+=M*.86*t,u.y+=.5*t,u.z+=C*.86*t,u.normalize().toArray(o,(d+A)*3);for(let L=0;L<3;L++)l[(d+A)*3+L]=n?x.getX(A)*y:x.array[A*3+L]}for(let A=0;A<v.index.count;A++)c[p+A]=v.index.getX(A)+d;d+=S.count,p+=v.index.count});let b=new tt;return b.setAttribute("position",new ct(a,3)),b.setAttribute("normal",new ct(o,3)),b.setAttribute("color",new ct(l,3)),b.setIndex(new ct(c,1)),b}var ip=(i,e)=>gE(+e).then(({f:t,p:n})=>({leaf:$g(i.fr,t,.62,!0),cap:$g(i.pf,n,.18,!1)}));function sp(i){return i.map=null,i.alphaTest=0,i.alphaToCoverage=!1,i.side=Dt,i.vertexColors=!0,i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <normal_fragment_begin>",Je.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0")).replace("#include <color_fragment>","{ float k = vColor.r; diffuseColor.rgb *= mix(vec3(0.10, 0.17, 0.30), vec3(1.30, 1.22, 0.86), smoothstep(0.05, 1.0, k)); }")},i.customProgramCacheKey=()=>"needles3d",i.needsUpdate=!0,i}var _l=(i=new St)=>(i.map=null,i.alphaTest=0,i.alphaToCoverage=!1,i.side=ai,i.vertexColors=!0,i.roughness=.9,i.color.set("#ffffff"),i.defines={...i.defines,SNOWY:1},i.onBeforeCompile=()=>{},i.customProgramCacheKey=()=>"snowy",i.needsUpdate=!0,i);function bE(i=6,e=11){let t=[],n=[];for(let r=0;r<i;r++){let a=.14+r/i*.72,o=.172*Math.pow(1-r/i,.95)+.014,l=.24-r*.012,c=t.length/3;t.push(0,a+l,0);for(let h=0;h<e*2;h++){let u=(h/(e*2)+r*.13)*6.2832,f=o*(h%2?.66:.92+.1*Math.sin(h*5.1+r*2));t.push(Math.cos(u)*f,a+(h%2?.035:-.012),Math.sin(u)*f)}for(let h=0;h<e*2;h++)n.push(c,c+1+(h+1)%(e*2),c+1+h)}let s=new tt;return s.setAttribute("position",new He(t,3)),s.setIndex(n),s.computeVertexNormals(),s}var xE={};function Ml(i,{low:e=!1,cull:t=!1,col:n="#2f8a80",dense:s=1}={}){let r=new $e,a=new Oe,o=new Ce;r.userData.keep=r.userData.noTap=!0;let l=e?2:3,c=e>1,h=sp(new St({color:n,roughness:1})),u=_l(),f=new St({color:"#6a4038",roughness:.9}),d=new St({color:c?"#2b7a74":"#1f625f",roughness:1});for(let p=0;p<l;p++){let b=i.filter((y,_)=>_%l===p);if(!b.length)continue;let g=[p,e,s].join();(xE[g]||=ip(np({top:1,bottom:.1,tiers:c||e?6:8+p%2,R:.3-.025*p,k:c?.14:.12,snow:c?.9:e?.5:.62,seed:5+p*7,dense:c?.6:e?.84:s*.95}),c?2:!0)).then(({leaf:y,cap:_})=>{let v=bE(),S=new Yt(.022,.036,.3,8).translate(0,.06,0);for(let[w,x]of[[y,h],[_,u],[v,d],[S,f]]){let M=new mn(w,x,b.length);b.forEach(([C,A,L,U,B=1],R)=>{M.setMatrixAt(R,a.makeRotationY(R*2.1+p).scale(Ri(U*B,U,U*B)).setPosition(C,A,L)),x===h&&M.setColorAt(R,o.setScalar(.86+R*.618%1*.28))}),M.castShadow=!e,M.receiveShadow=!0,M.frustumCulled=t,M.userData.keep=!0,M.userData.shared=w===y||w===_,M.userData.noShadow=e,r.add(M)}}).catch(()=>{})}return r}function qn(i){let e=i>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296}var vE=(()=>{let i=qn(77),e=new Float32Array(4096);for(let t=0;t<4096;t++)e[t]=i();return e})(),ou=(i,e)=>vE[(Math.imul(i,73)^Math.imul(e,1709))&4095];function ui(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n;return s=s*s*(3-2*s),r=r*r*(3-2*r),(ou(t,n)*(1-s)+ou(t+1,n)*s)*(1-r)+(ou(t,n+1)*(1-s)+ou(t+1,n+1)*s)*r}function js(i,e,t=5){let n=0,s=.5,r=0;for(let a=0;a<t;a++)n+=s*ui(i,e),r+=s,s*=.5,i=i*2.03+17,e=e*2.03+9;return n/r}function Sl(i,e,t=5){let n=0,s=.5,r=0;for(let a=0;a<t;a++){let o=1-Math.abs(ui(i,e)*2-1);n+=s*o*o,r+=s,s*=.5,i=i*2.1+31,e=e*2.1+5}return n/r}var Wn=(i,e,t)=>i+(e-i)*t,wt=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},eb=(i,e,t=0)=>new F(Math.sin(i)*e,t,-Math.cos(i)*e),ji=null;function yE(){if(ji)return ji;let i=128,e=new Uint8Array(i*i*4),t=qn(5),n={},s=a=>n[a]||=Float32Array.from({length:a*a},t),r=(a,o,l)=>{let c=s(a),h=Math.floor(o)%a,u=Math.floor(l)%a,f=o%1,d=l%1;f=f*f*(3-2*f),d=d*d*(3-2*d);let p=(b,g)=>c[g%a*a+b%a];return(p(h,u)*(1-f)+p(h+1,u)*f)*(1-d)+(p(h,u+1)*(1-f)+p(h+1,u+1)*f)*d};for(let a=0;a<i;a++)for(let o=0;o<i;o++){let l=0;for(let[h,u]of[[8,.5],[16,.3],[32,.2]])l+=u*r(h,o/i*h,a/i*h);let c=(a*i+o)*4;e[c]=l*255,e[c+1]=r(4,o/i*4,a/i*4)*255,e[c+2]=r(32,o/i*32,a/i*32)*255,e[c+3]=255}return ji=new Ui(e,i,i),ji.wrapS=ji.wrapT=pn,ji.minFilter=bn,ji.magFilter=zt,ji.generateMipmaps=!0,ji.needsUpdate=!0,ji}function rp(i,e,t={},{fog:n=.008,shadow:s=0,small:r=!1}={}){let a=Xs(),o=new F(...a.dir).normalize(),l={hor:ut(a.hor),mid:ut(a.mid),glow:ut(a.lit),top:ut(a.up),sun:ut(a.lit),hemi:ut(a.up),gnd:ut(a.dn)},c={...tb(),uTime:e.uTime,uProg:e.uProg,uFade:e.uFade,uMeteor:{value:a.day>.3?0:1}},h=new Xe(new Zn(170,48,32),new At({side:gn,depthWrite:!1,fog:!1,uniforms:c,vertexShader:"varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`${$d} uniform float uProg, uFade, uTime, uMeteor; varying vec3 vD;
      void main(){ vec3 d = normalize(vD); vec2 q = skyUV(d); vec3 c = texture2D(uSky, vec2(q.x, clamp(q.y, 0.002, 0.998))).rgb; if (uMap.z > 0.5) c = mix(c, vec3(0.006, 0.013, 0.105), smoothstep(0.80, 0.985, q.y));
        float t = fract(uTime / 11.0) * 11.0; vec2 a = vec2(-6.0 + t * 26.0, 46.0 - t * 13.0) - vec2((q.x - 0.5) * (uMap.z > 0.5 ? 360.0 : 170.0), q.y * 64.0 - 8.0), dir = normalize(vec2(26.0, -13.0));   // 流星：头亮尾淡
        float s = dot(a, dir), w = abs(a.x * dir.y - a.y * dir.x); c += vec3(0.9, 0.93, 1.0) * smoothstep(-0.05, 0.0, s) * exp(-max(s, 0.0) / 3.6) * exp(-w * w / 0.012) * smoothstep(0.0, 0.15, t) * (1.0 - smoothstep(0.75, 1.1, t)) * uMeteor;
        gl_FragColor = vec4(c * uFade * (1.0 - uProg * 0.6), 1.0); }`}));h.renderOrder=-20,h.userData.keep=!0,i.add(h);let u=new yr(ut(a.lit),1),f=new vr(ut(a.up),ut(a.dn),1);if(u.position.copy(o).multiplyScalar(42),s){u.castShadow=!0;let g=r?1536:3072;u.shadow.mapSize.set(g,g),u.shadow.bias=-.0012,u.shadow.normalBias=.05,u.shadow.radius=2.5,Object.assign(u.shadow.camera,{left:-s,right:s,top:s,bottom:-s,near:1,far:90})}i.add(u,u.target,f);let d=ut(a.fog),p=[],b=(g,m,y)=>{u.intensity=f.intensity=y,d.set(a.fog).multiplyScalar(y);let _=(1-.6*g-.12*m)*a.lamp;for(let[v,S]of p)v.emissiveIntensity=S*_*(1-e.uProg.value*.5);return _};return b(e.uDay.value,e.uDusk.value,1),{update:b,fog:[d,n*a.fogK],sun:u,hemi:f,dome:h,lamp:(g,m=g.emissiveIntensity)=>(p.push([g,m]),g),cur:l}}var tb=()=>{let i=Xs();return{uSky:{value:Bg(Cg)},uMap:{value:Qd()},cHor:{value:ut(i.hor)},cMid:{value:ut(i.mid)}}},lu=null;function nb(){if(lu)return lu;let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);for(let[n,s]of[[0,1],[.12,.62],[.3,.26],[.55,.08],[1,0]])t.addColorStop(n,`rgba(255,255,255,${s})`);return e.fillStyle=t,e.fillRect(0,0,128,128),lu=new Yn(i),lu}function Ga(i,e,{sway:t=0,k:n=1,day:s=.25}={}){let r=new tt,a=[],o=[],l=[];e.forEach(([h,u,f,d,p],b)=>{a.push(h,u,f);let g=ut(d);o.push(g.r*n,g.g*n,g.b*n),l.push(p,b*.618%1)}),r.setAttribute("position",new He(a,3)),r.setAttribute("aC",new He(o,3)),r.setAttribute("aS",new He(l,2));let c=new zn(r,new At({uniforms:{map:{value:nb()},uTime:i.uTime,uScale:i.uScale,uProg:i.uProg,uFade:i.uFade,uDay:i.uDay,uSway:{value:t},uDayK:{value:s}},transparent:!0,depthWrite:!1,blending:Fn,vertexShader:"attribute vec3 aC; attribute vec2 aS; uniform float uTime, uScale, uSway; varying vec3 vC; void main(){ vec3 p = position; p.x += sin(uTime * 0.7 + aS.y * 40.0) * uSway; p.y += sin(uTime * 0.5 + aS.y * 70.0) * uSway * 0.4; vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; float s = aS.x * uScale / -mv.z; vC = aC * (0.88 + 0.12 * sin(uTime * (0.6 + aS.y) + aS.y * 50.0)) * min(1.0, s / 3.0); gl_PointSize = max(s, 3.0); }",fragmentShader:"uniform sampler2D map; uniform float uProg, uFade, uDay, uDayK; varying vec3 vC; void main(){ gl_FragColor = vec4(vC * texture2D(map, gl_PointCoord).a * uFade * (1.0 - uProg * 0.6) * mix(1.0, uDayK, uDay), 1.0); }"}));return c.frustumCulled=!1,c.renderOrder=3,c.userData.keep=!0,c}function ap(i,e,{center:t=[0,4,0],box:n=[40,20,40],cols:s=["#ffffff"],size:r=[.06,.12],fall:a=.6,wind:o=.3,petal:l=0,k:c=.8,hole:h=0,day:u=1}={}){let f=[],d=[],p=[],b=qn(e+3);for(let y=0;y<e;y++){let _,v;do _=(b()-.5)*n[0],v=(b()-.5)*n[2];while(h&&Math.hypot(_+t[0],v+t[2])<h);f.push(_,b()*n[1],v);let S=ut(s[y%s.length]);d.push(S.r*c,S.g*c,S.b*c),p.push(Wn(r[0],r[1],b()),b())}let g=new tt;g.setAttribute("position",new He(f,3)),g.setAttribute("aC",new He(d,3)),g.setAttribute("aS",new He(p,2));let m=new zn(g,new At({uniforms:{uTime:i.uTime,uScale:i.uScale,uProg:i.uProg,uFade:i.uFade,uDay:i.uDay,uH:{value:n[1]},uF:{value:a},uW:{value:o},uPetal:{value:l},uDayK:{value:u}},transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 aC; attribute vec2 aS; uniform float uTime, uScale, uH, uF, uW; varying vec3 vC; varying float vA, vR;
      void main(){ vec3 p = position; float t = uTime * uF * (0.7 + aS.y * 0.6); p.y = mod(position.y - t, uH) - uH * 0.5;
        p.x += sin(uTime * 0.5 + aS.y * 40.0) * uW + sin(uTime * 0.23 + aS.y * 90.0) * uW; p.z += cos(uTime * 0.41 + aS.y * 60.0) * uW;
        vA = smoothstep(0.0, 0.12, p.y / uH + 0.5) * smoothstep(1.0, 0.88, p.y / uH + 0.5); vR = uTime * (0.6 + aS.y * 1.6) + aS.y * 30.0; vC = aC;
        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; float s = aS.x * uScale / -mv.z; vA *= min(1.0, s / 2.5) * smoothstep(1.5, 5.0, -mv.z); gl_PointSize = max(s, 2.5); }`,fragmentShader:`uniform float uProg, uFade, uPetal, uDay, uDayK; varying vec3 vC; varying float vA, vR;
      void main(){ vec2 q = gl_PointCoord - 0.5; float a;
        if (uPetal > 0.5) { float c = cos(vR), s = sin(vR); q = mat2(c, -s, s, c) * q; q.y *= 1.5 + 0.9 * sin(vR * 1.7); q.x += q.y * q.y * 0.8; a = smoothstep(0.44, 0.34, length(q)); }
        else a = smoothstep(0.5, 0.08, length(q));
        gl_FragColor = vec4(vC * mix(1.0, uDayK, uDay), a * vA * uFade * (1.0 - uProg * 0.6)); }`}));return m.position.set(...t),m.frustumCulled=!1,m.renderOrder=4,m.userData.keep=!0,m}var Pr=null;function Qg(){if(Pr)return Pr;let i=256,e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=t.createImageData(i,i),s=(r,a,o,l)=>{let c=r/i,h=a/i,u=(f,d)=>ui(f*o+l,d*o+l);return Wn(Wn(u(c,h),u(c-1,h),c),Wn(u(c,h-1),u(c-1,h-1),c),h)};for(let r=0;r<i;r++)for(let a=0;a<i;a++){let o=s(a,r,7,20)*.4+s(a,r,19,50)*.35+s(a,r,53,90)*.4,l=Math.max(0,Math.min(255,255*(.62+(o-.57)*1.5+.2))),c=(r*i+a)*4;n.data[c]=n.data[c+1]=n.data[c+2]=l,n.data[c+3]=255}return t.putImageData(n,0,0),Pr=new Yn(e),Pr.wrapS=Pr.wrapT=pn,Pr.anisotropy=4,Pr}function El({r0:i=20,r1:e=120,a0:t=-1.9,a1:n=1.9,na:s=170,nr:r=46,pow:a=1.4,h:o,col:l,mat:c}){let h=[],u=[];for(let v=0;v<=r;v++){let S=i+(e-i)*Math.pow(v/r,a);for(let w=0;w<=s;w++){let x=t+(n-t)*w/s,M=Math.sin(x)*S,C=-Math.cos(x)*S;h.push(M,o(x,S,M,C),C)}}let f=s+1;for(let v=0;v<r;v++)for(let S=0;S<s;S++){let w=v*f+S;u.push(w,w+1,w+f,w+1,w+f+1,w+f)}let d=new tt;d.setAttribute("position",new He(h,3)),d.setIndex(u),d.computeVertexNormals();let p=d.attributes.normal,b=new Float32Array(h.length),g=new Ce;for(let v=0;v<p.count;v++){let S=h[v*3],w=h[v*3+1],x=h[v*3+2];g.set(l(w,1-Math.abs(p.getY(v)),Math.atan2(S,-x),Math.hypot(S,x),js(S*.35+90,x*.35,3))),g.toArray(b,v*3)}if(d.setAttribute("color",new ct(b,3)),!c){let v=new Float32Array(p.count*2);for(let S=0;S<p.count;S++)v[S*2]=h[S*3]*.07,v[S*2+1]=(h[S*3+2]+h[S*3+1]*.8)*.07;d.setAttribute("uv",new ct(v,2))}let m=new Xe(d,c||new St({vertexColors:!0,roughness:1,map:Qg(),bumpMap:Qg(),bumpScale:5}));m.userData.keep=m.userData.ground=!0,m.frustumCulled=!1;let y=Array.from({length:r+1},(v,S)=>i+(e-i)*Math.pow(S/r,a)),_=(v,S)=>h[(v*f+S)*3+1];return m.userData.y=(v,S)=>{let w=Math.hypot(v,S),x=(Math.atan2(v,-S)-t)/(n-t)*s;if(w<i||w>e||x<0||x>s)return null;let M=Math.min(r-1,Math.floor(Math.pow((w-i)/(e-i),1/a)*r)),C=Math.min(s-1,Math.floor(x)),A=Math.min(1,Math.max(0,(w-y[M])/(y[M+1]-y[M]))),L=x-C;return L+A<=1?_(M,C)+L*(_(M,C+1)-_(M,C))+A*(_(M+1,C)-_(M,C)):_(M+1,C+1)+(1-L)*(_(M+1,C)-_(M+1,C+1))+(1-A)*(_(M,C+1)-_(M+1,C+1))},m}var op=(i,e)=>{let t=e.map(([n,s,r])=>[n,s,r,i(n,s)]);return(n,s)=>{let r=i(n,s);for(let[a,o,l,c]of t){let h=wt(l*1.8,l,Math.hypot(n-a,s-o));h>0&&(r=Wn(r,c,h))}return r}},Dr=(i,e,t)=>ut(i).lerp(ut(e),Math.min(1,Math.max(0,t)));function cu(i){let e=[],t=[],n=[],s=new Ce;for(let[a,o,l]of i){let c=a.index?a.toNonIndexed():a.clone();l&&c.applyMatrix4(l);let h=c.attributes.position,u=c.attributes.normal;for(let f=0;f<h.count;f++)e.push(h.getX(f),h.getY(f),h.getZ(f)),t.push(u.getX(f),u.getY(f),u.getZ(f)),s.set(typeof o=="function"?o(h.getX(f),h.getY(f),h.getZ(f),u.getY(f)):o),n.push(s.r,s.g,s.b)}let r=new tt;return r.setAttribute("position",new He(e,3)),r.setAttribute("normal",new He(t,3)),r.setAttribute("color",new He(n,3)),r}function ib(i,e,t,n,s,r){let a=[],o=[],l=[],c=[],h=e.length,u=5,f=0;for(let b=0;b<h;b++){b&&(f+=e[b].distanceTo(e[b-1]));let g=n(b)+.15;for(let m=0;m<u;m++){let y=(m/(u-1)-.5)*2*g;a.push(e[b].x-t[b].z*y,s(b),e[b].z+t[b].x*y),o.push(f,y),l.push(g)}}for(let b=0;b<h-1;b++)for(let g=0;g<u-1;g++){let m=b*u+g;c.push(m,m+1,m+u,m+1,m+u+1,m+u)}let d=new tt;d.setAttribute("position",new He(a,3)),d.setAttribute("uv",new He(o,2)),d.setAttribute("aW",new He(l,1)),d.setIndex(c);let p=new Xe(d,new At({side:Dt,fog:!0,uniforms:{...tb(),...Ai.clone(Pe.fog),map:{value:yE()},uTime:i.uTime,uProg:i.uProg,uFade:i.uFade},vertexShader:`attribute float aW; varying vec3 vW; varying vec2 vS; varying float vH;
      #include <fog_pars_vertex>
      void main(){ vS = uv; vH = aW; vec4 w = modelMatrix * vec4(position, 1.0); vW = transpose(mat3(modelMatrix)) * (w.xyz - cameraPosition); vec4 mvPosition = viewMatrix * w; gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
      }`,fragmentShader:`${$d} uniform sampler2D map; uniform float uTime, uProg, uFade; varying vec3 vW; varying vec2 vS; varying float vH;
      #include <fog_pars_fragment>
      vec3 lin(vec3 c){ return pow(c, vec3(2.2)); }
      float n(vec2 p){ return texture2D(map, p).r; }
      void main(){ float dist = length(vW), e = vH - abs(vS.y), sd = sign(vS.y), calm = exp(-dist * 0.028);
        // 冰沿：宽窄不一，像从岸上慢慢长出来的；几处连成一片冰桥
        float shelf = 0.12 + 1.10 * n(vec2(vS.x * 0.021 + sd * 0.31, sd * 0.2 + 0.4)) * n(vec2(vS.x * 0.083, sd * 0.37)) * 2.0 + 0.30 * (n(vec2(vS.x, vS.y) * 0.19) - 0.5); shelf = min(shelf, vH * 0.80);
        float d = e - shelf, aa = max(fwidth(d), 0.02), ice = 1.0 - smoothstep(-aa, aa, d);
        // 活水：波纹顺着水流拉长，迎光映着天，低头看是深青蓝
        float t = uTime; vec2 q = vec2(vS.x * 0.055 - t * 0.030, vS.y * 0.26); float a = n(q), b = n(q * vec2(2.7, 2.1) + vec2(-t * 0.043, 0.3)), w = a + b - 1.0;
        vec3 r = normalize(vec3(vW.x + (a - 0.5) * 0.30 * dist * (0.35 + calm), abs(vW.y) + (b - 0.35) * 0.20 * dist * calm + 0.03 * dist, vW.z + (b - 0.5) * 0.18 * dist * calm));
        float f = pow(1.0 - clamp(-vW.y / dist, 0.0, 1.0), 1.6); vec3 deep = mix(lin(vec3(0.10, 0.27, 0.47)), lin(vec3(0.20, 0.46, 0.62)), smoothstep(0.9, 0.1, d));
        vec3 c = mix(deep, skyAt(r, 2.0), 0.26 + 0.58 * f); c *= 1.0 - 0.24 * smoothstep(0.55, 0.0, d);                                     // 冰沿投在水上的暗边
        c += lin(vec3(1.0, 0.90, 0.92)) * smoothstep(0.10, 0.20, w) * 0.40 * calm; c = mix(c, deep, smoothstep(-0.06, -0.20, w) * 0.35 * calm);
        // 冰：靠水的薄，发青；往岸边越来越白，里面有几缕白絮，浅浅映着天
        float th = smoothstep(0.0, 0.75, -d), v = n(vec2(vS.x, vS.y) * 0.11 + 0.2), hair = 1.0 - smoothstep(0.0, 0.035 + fwidth(v) * 1.5, abs(v - 0.52)); vec3 ic = mix(lin(vec3(0.60, 0.80, 0.94)), lin(vec3(0.93, 0.95, 1.0)), th * 0.8 + (v - 0.5) * 0.7);
        ic = mix(ic, skyAt(normalize(vec3(vW.x, abs(vW.y) + 0.05 * dist, vW.z)), 3.0), 0.18 + 0.24 * f); ic += hair * 0.16 * calm * (1.0 - th * 0.6);
        ic += lin(vec3(1.0, 0.98, 0.98)) * smoothstep(0.075 + aa, 0.0, -d) * 0.55;                                                       // 冰沿的亮边
        gl_FragColor = vec4(min(mix(c, ic, ice), vec3(1.0)) * uFade * (1.0 - uProg * 0.6), 1.0);
        #include <fog_fragment>
      }`}));return p.renderOrder=-3,p.userData.keep=p.userData.noTap=!0,p.frustumCulled=!1,p}function lp(i,{a:e=-.4,r:t=150,y:n=62,size:s=9,halo:r=4.2,col:a="#fff4d8",k:o=1.15}={}){let l=new $e,c=document.createElement("canvas");c.width=c.height=512;let h=c.getContext("2d"),u=qn(3);h.fillStyle="#fff",h.beginPath(),h.arc(256,256,250,0,7),h.fill(),h.globalCompositeOperation="source-atop";for(let[g,m,y,_]of[[190,170,80,.2],[270,150,60,.16],[330,210,66,.2],[170,270,70,.17],[240,330,40,.1],[360,300,44,.12]]){let v=h.createRadialGradient(g,m,0,g,m,y*1.3);v.addColorStop(0,`rgba(150,130,170,${_*1.25})`),v.addColorStop(.6,`rgba(150,130,170,${_*.9})`),v.addColorStop(1,"rgba(150,130,170,0)"),h.fillStyle=v,h.fillRect(0,0,512,512)}for(let g=0;g<26;g++)h.fillStyle=`rgba(255,255,255,${.1+u()*.15})`,h.beginPath(),h.arc(u()*512,u()*512,3+u()*9,0,7),h.fill();let f=new Yn(c);f.colorSpace=vt,f.anisotropy=4;let d=eb(e,t,n),p=new ua(new pr({map:f,color:ut(a).multiplyScalar(Math.min(1,o*1.02)),transparent:!0,depthWrite:!1,fog:!1}));p.position.copy(d),p.scale.setScalar(s*2);let b=new ua(new pr({map:nb(),color:ut(a).multiplyScalar(.2*o),transparent:!0,depthWrite:!1,fog:!1,blending:Fn}));return b.position.copy(d),b.scale.setScalar(s*2*r),p.renderOrder=-16,b.renderOrder=-17,l.add(b,p),l.userData={keep:!0,set:g=>{p.material.opacity=g,b.material.opacity=g}},l}var _E=typeof matchMedia<"u"&&(matchMedia("(pointer: coarse)").matches||Math.min(innerWidth,innerHeight)<600);function sb(i,e,t){let n=qg({top:t+e*1,bottom:t+.35,tiers:9,reach:m=>3.1*Math.pow(m,.95)*.98,snow:.85}),s=np({top:t+e*1.005,bottom:t+.3,tiers:9,R:3.15,snow:_E?.42:.52,seed:11}),r=[[new ga(1.62,e*.78,28).translate(0,t+e*.46,0),"#ffffff"],[new Yt(.035,.42,e*.62,12).translate(0,t+e*.67,0),"#ffffff"],[new Yt(.22,.34,1.6,12).translate(0,t+.45,0),"#ffffff"]],a=new Xe(cu(r),new St({color:"#10281a",roughness:1,transparent:!0}));a.castShadow=!0,a.renderOrder=-1.5;let o=()=>Wg(new St({map:Vg(),vertexColors:!0,roughness:1,side:Dt,alphaTest:.42,alphaToCoverage:!0,transparent:!0})),l=new Xe(n.leaf,o()),c=new Xe(n.cap,o());c.material.color.set("#f8f6ff"),l.receiveShadow=c.receiveShadow=!0,l.renderOrder=-1.4,c.renderOrder=-1.3,ip(s,0).then(m=>{l.geometry.dispose(),c.geometry.dispose(),l.geometry=m.leaf,c.geometry=m.cap,sp(l.material),_l(c.material)}).catch(()=>{});let h=96,u=new mn(new Zn(1,24,16),new St({roughness:.12,transparent:!0}),h),f=cu([[new Yt(.26,.3,.26,12).translate(0,1.06,0),"#ffffff"],[new ri(.15,.045,6,14).translate(0,1.32,0),"#ffffff"]]),d=new mn(f,new St({color:"#f2bc50",roughness:.2,transparent:!0}),h),p=new Oe,b=s.tips.filter(m=>m[2]>0),g=[];for(let m=0;m<h;m++){let y=null,_=-1;for(let w=0;w<26;w++){let x=b[(m*131+w*977+7)%b.length],M=Math.min(9,...g.map(C=>C.distanceTo(x[0])))/(.5+x[2]*.09);M>_&&(_=M,y=x)}g.push(y[0]);let v=(.135+.07*(m*.618%1))*(.72+y[2]*.045),S=y[0].clone();S.x+=Math.cos(y[1])*v*.9,S.z+=Math.sin(y[1])*v*.9,p.makeScale(v,v,v).setPosition(S.x,S.y-v*1.1,S.z),u.setMatrixAt(m,p),d.setMatrixAt(m,p),u.setColorAt(m,new Ce("#ffffff"))}return u.frustumCulled=d.frustumCulled=!1,u.renderOrder=d.renderOrder=-1.2,a.add(l,c,u,d),a}var rb=(i,e)=>{let t=new hs;for(let n=0;n<i;n++){let[s,r]=e(n/i);n?t.lineTo(s,r):t.moveTo(s,r)}return t.closePath(),t},ME=(i,e)=>{let t=i*Math.PI*2;return[16*Math.sin(t)**3*e,(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*e+.05]},SE=(i,e)=>{let t=i*Math.PI*2,n=e*(.62+.38*Math.cos(5*t));return[Math.sin(t)*n,Math.cos(t)*n]},ab=(i,e=.1,t=.07)=>{let n=new Hs(i,{depth:e,bevelEnabled:!0,bevelThickness:t,bevelSize:t*.8,bevelSegments:4,curveSegments:24});return n.translate(0,0,-e/2),n},Ci=(i,e=.12)=>new St({color:i,emissive:i,emissiveIntensity:e,roughness:.3,transparent:!0});function EE(i=.62,e=.2){let t=[],n=[],s=a=>{let o=Math.PI/2+a*Math.PI/5,l=a%2?i*.45:i;return[Math.cos(o)*l,Math.sin(o)*l,0]};for(let a=0;a<10;a++){t.push(0,0,e,...s(a),...s(a+1)),t.push(0,0,-e,...s(a+1),...s(a));for(let o of[a%2,1-a%2])for(let l=0;l<3;l++)n.push(...o?[1,.72,.42]:[1,1,1])}let r=new tt;return r.setAttribute("position",new He(t,3)),r.setAttribute("color",new He(n,3)),r.computeVertexNormals(),r}function ob(i,e){let t=e?640:256,n=256,s=document.createElement("canvas");s.width=t,s.height=n;let r=s.getContext("2d");r.textAlign="center",r.textBaseline="middle",r.lineJoin="round",r.font=`700 ${e?218:176}px "Tree Serif","Noto Serif SC","Songti SC","SimSun",serif`,e&&(r.strokeStyle="#b8443a",r.lineWidth=34,r.strokeText(i,t/2,n/2+8,t-60)),r.fillStyle=e?"#ffe08a":"#ffdf8c",r.fillText(i,t/2,n/2+8,t-60);let a=new Yn(s);return a.colorSpace=vt,a.anisotropy=4,new Xe(new kt(e?2.1:.94,e?.84:.94),new Nt({map:a,transparent:!0,side:Dt}))}var Xn=(i,e,t,n=0,s=0,r=0)=>{let a=new Xe(e,t);return a.position.set(n,s,r),i.add(a),a};function lb(i){let e=new $e,t=i.topper||{kind:"star"},n="#ffce54";if(t.kind==="none")return e;if(t.kind==="heart")Xn(e,ab(rb(64,s=>ME(s,.034))),Ci("#ff6fae"));else if(t.kind==="flower"){let s=i.id==="spring"?"#ff9cc4":"#ffb82e";Xn(e,ab(rb(80,r=>SE(r,.62)),.06),Ci(s)),Xn(e,new Zn(.17,20,14).scale(1,1,.8),Ci(i.id==="spring"?"#ffe27a":"#e8702c"),0,0,.09)}else if(t.kind==="moon"){Xn(e,new Zn(.5,32,22).scale(1,1,.5),Ci("#ffe19a",.2));for(let[s,r,a]of[[-.16,.14,.12],[.14,-.02,.09],[-.06,-.2,.1]])Xn(e,new Zn(a,16,10).scale(1,1,.2),Ci("#f0c878",.1),s,r,.225)}else if(t.kind==="lantern"){let s=Ci(n,.2);Xn(e,new Zn(.5,32,22).scale(1,.78,1),Ci("#f2402e",.2));for(let r of[1,-1])Xn(e,new Yt(.22,.22,.1,20),s,0,r*.39);Xn(e,new ri(.5,.018,6,36).scale(1,.78,1),s),Xn(e,new ri(.5,.018,6,36).scale(1,.78,1).rotateY(1.05),s),Xn(e,new ri(.5,.018,6,36).scale(1,.78,1).rotateY(-1.05),s)}else if(t.kind==="year")Xn(e,new Yt(.03,.03,.4,8),Ci(n,.1),0,-.5),e.add(ob(String(i.year||new Date().getFullYear()),!0));else if(t.kind==="text"){let s=t.text==="粽"?"#3f9a54":"#dc2f2c";Xn(e,new Yt(.6,.6,.1,40).rotateX(Math.PI/2),Ci(s,.25)),Xn(e,new ri(.6,.06,10,48),Ci(n,.25));let r=ob(t.text);r.position.z=.07,e.add(r);let a=r.clone();a.position.z=-.07,a.rotation.y=Math.PI,e.add(a),e.position.y=.16}else{let s=Ci(i.id==="winter"?"#cfe8ff":n,.04);s.vertexColors=!0,Xn(e,EE(),s)}return e}function hu(i,e,{col:t="#e02a1c",k:n=.95}={}){let s=e.filter(a=>a[2]>-9),r=e.filter(a=>a[2]<=-9);if(s.length&&r.length){let a=new $e;return a.userData.keep=!0,a.add(hu(i,s,{col:t,k:n}),hu(i,r,{col:t,k:n})),a}return ws("cn",r.length?"lanternlow":"lantern",e.length,(a,o,l)=>{let[c,h,u,f,d]=e[a];o.makeScale(f,f,f).setPosition(c,h,u),l.set(d||t)},{mat:(a,o)=>o!=="silk"?"plain":(a.emissive=ut("#ffffff"),a.emissiveIntensity=n,i.lamp(a),a.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance *= diffuseColor.rgb * (0.55 + 0.75 * pow(saturate(dot(normalize(vNormal), normalize(vViewPosition))), 1.5));`)},null)})}var cb=(i,e="#ff5a28",t=6.5)=>i.map(([n,s,r,a,o])=>[n,s,r,o||e,a*t]);var hb=null;function hp(i,e,t=.55){hb||=TE(!0);let n=new Xe(new kt(i,e),new Nt({map:hb,transparent:!0,opacity:t,depthWrite:!1,color:0}));return n.rotation.x=-Math.PI/2,n.renderOrder=1,n.userData.keep=!0,n}function TE(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=i?t.createRadialGradient(64,64,0,64,64,64):t.createLinearGradient(0,128,0,0);return n.addColorStop(0,"rgba(0,0,0,1)"),n.addColorStop(i?.5:.25,"rgba(0,0,0,0.45)"),n.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=n,t.fillRect(0,0,128,128),new Yn(e)}var dp={};rx(dp,{album:()=>LE,bicycle:()=>GE,bigCam:()=>PE,hang:()=>NE,heartSign:()=>OE,kumquat:()=>FE,mailbox:()=>zE,moonSeat:()=>kE,postcards:()=>DE,sachets:()=>UE,signBoard:()=>BE,snap:()=>fi,suitcase:()=>HE,thing:()=>fp,wallFrame:()=>db});var uu=Math.PI,Qt=(i,e=0,t=0,n=0,s=0,r=1,a=0)=>{let o=new $e;return o.rotation.order="YXZ",o.position.set(e,t,n),o.rotation.set(a,s,0),o.scale.setScalar(r),o.userData.keep=o.userData.noTap=!0,i.add(o),o},ti=(i,e,t,n)=>{let s=hn("snap",e,{tap:!1,tint:t,onLoad:n});return i.add(s),s},Tl="M128 204C66 158 40 122 50 86c10-34 58-40 78 4 20-44 68-38 78-4 10 36-16 72-78 118Z",Va="M0-40 11-13 40-11 17 7 25 36 0 19-25 36-17 7-40-11-11-13Z",up=[["#fbe2df",i=>{i.fill(Tl,"#e2596c"),i.line("M80 88c-10 12-8 28 2 40","#fff4f0",10)}],["#d9ebf6",i=>{i.fill("M150 60a46 46 0 1 0 .1 0Z","#f6c544");for(let e=0;e<10;e++){let t=e/10*2*uu;i.line(`M${150+Math.cos(t)*60} ${106+Math.sin(t)*60}L${150+Math.cos(t)*80} ${106+Math.sin(t)*80}`,"#f0ab36",8)}i.line("M134 100v6M166 100v6M136 120q14 14 28 0","#9a5a24",6),i.fill("M50 196a30 30 0 0 1 6-59 42 42 0 0 1 80-4 32 32 0 0 1 16 63Z","#ffffff")}],["#fdf0d6",i=>{i.fill("M60 74 78 112Q60 140 70 170 90 208 128 208t58-38q10-30-8-58l18-38-42 18q-26-8-52 0Z","#ee9a4e"),i.line("M106 142v10M150 142v10","#5a3420",9),i.line("M128 164v8q-10 12-20 4M128 172q10 12 20 4M84 160l-34-6M84 172l-32 8M172 160l34-6M172 172l32 8M116 100v16M128 96v18M140 100v16","#8a4a24",5),i.fill("M120 158h16l-8 9Z","#e2596c")}],["#e0f0df",i=>{i.line("M128 128v86M128 200q-40-4-44-40M128 188q36-6 42-36","#5a9a5c",9),i.fill("M88 62q14 6 20 20 4-22 20-34 16 12 20 34 6-14 20-20 10 76-40 76T88 62Z","#ee7f96"),i.line("M112 96q2 18 10 26M146 96q-2 18-10 26","#c8506c",5)}],["#3d4a80",i=>{i.fill("M150 50a80 80 0 1 0 50 118A70 70 0 0 1 150 50Z","#f8dc86"),i.line("M96 132q8 8 16 0M112 164q8 6 16 0","#a8783a",6);for(let[e,t,n]of[[196,78,.5],[52,62,.34],[214,134,.3]])i.fill(Va,"#fff0b8",e,t,n)}],["#fde4cf",i=>{i.fill("M66 122h124v90H66Z","#fbf6ea"),i.fill("M46 128 128 60l82 68Z","#d8604c"),i.fill("M112 160h34v52h-34Z","#7aa8b8"),i.fill("M76 140h26v24H76ZM156 140h26v24h-26Z","#f6c95a"),i.fill(Tl,"#e2596c",150,18,.18),i.line("M168 88V62h16v40","#a8553a",8)}],["#eef0fa",i=>{[["#e2596c",88],["#f0963e",74],["#f4c844",60],["#6ab07a",46],["#5a94cc",32]].forEach(([e,t])=>i.line(`M${128-t} 168a${t} ${t} 0 0 1 ${2*t} 0`,e,13));for(let e of[30,176])i.fill(`M${e} 196a18 18 0 0 1 6-34 24 24 0 0 1 42 0 18 18 0 0 1 4 34Z`,"#ffffff")}],["#fff3d8",i=>{i.fill("M114 190h28v28h-28Z","#9a6238");for(let[e,t]of[[104,40],[146,56],[194,70]])i.fill(`M128 ${e-60}L${128+t} ${e}H${128-t}Z`,"#4f9a62");i.fill(Va,"#f6c544",128,44,.55);for(let[e,t,n]of[[116,92,"#e2596c"],[142,130,"#f6c544"],[104,138,"#5a94cc"],[128,172,"#e2596c"],[160,180,"#ee9a4e"],[92,184,"#f6c544"]])i.fill(`M${e} ${t-7}a7 7 0 1 0 .1 0Z`,n)}]],AE=i=>Ss("doodle"+i%up.length,[256,256],(e,t)=>{let n=qn(31+i),[s,r]=up[i%up.length],a=l=>(n()-.5)*l;e.fillStyle=s,e.fillRect(0,0,t,t),e.lineCap=e.lineJoin="round";let o=(l,c,h,u,f)=>{e.save(),e.translate(c+a(f),h+a(f)),e.scale(u,u),l(),e.restore()};r({fill:(l,c,h=0,u=0,f=1)=>{let d=new Path2D(l);o(()=>{e.fillStyle=c,e.fill(d)},h,u,f,0);for(let p=0;p<3;p++)o(()=>{e.globalAlpha=.5,e.strokeStyle=c,e.lineWidth=5,e.stroke(d)},h,u,f,5)},line:(l,c,h)=>{let u=new Path2D(l);for(let f=0;f<3;f++)o(()=>{e.globalAlpha=.62,e.strokeStyle=c,e.lineWidth=h*(.75+n()*.3),e.stroke(u)},0,0,1,2.4)}}),e.fillStyle=s;for(let l=0;l<2600;l++)e.globalAlpha=n()*.4,e.fillRect(n()*t,n()*t,1+n()*2.5,1+n()*2.5)});function fb(i,e,t){let n=AE(i.length),s=new Xe(t,Qh(new St({map:n,emissiveMap:n,emissive:ut("#ffffff"),emissiveIntensity:.16,roughness:.6})));return s.userData.noShadow=!0,e.add(s),e.userData.keep=!0,i.push({o:e,pic:s,spare:n}),s}var RE=i=>.045*((.6-i)/1.2)**2,wl,CE=()=>{if(!wl){wl=new kt(.86,.86,1,8).translate(0,.08,0);let i=wl.attributes.position;for(let e=0;e<i.count;e++)i.setZ(e,RE(i.getY(e))+.0145);wl.computeVertexNormals()}return wl};function fi(i,e,[t,n,s=0,r=.5,a=0,o=0,l=0,c=0]){let h=new $e;return h.rotation.order="YXZ",h.position.set(t,n,s),h.rotation.set(c,l,a),h.scale.setScalar(r),h.add(hn("snap","snap"+o,{tap:!1,shadow:!1})),fb(i,h,CE()),e.add(h),h}var Ks=(i,e,t)=>t.map(n=>fi(i,e,n));function db(i,e,t,n,s,r=1,a="#7a4a2c",o=0){let l=new $e;return l.position.set(t,n,s),l.rotation.y=o,l.scale.setScalar(r),l.add(hn("memo","frame",{tap:!1,shadow:!1,tint:{frame:a}})),fb(i,l,new kt(.985,.985)).position.z=.052,e.add(l),l}function PE(i,e,t,n,s,{ry:r=0,s:a=1,tint:o,around:l=[]}={}){let c=Qt(e,t,n,s,r,a);ti(c,"bigcam",o);let h=fi(i,c,[0,1.86,-.02,1,0,0,0,-.03]);return Ks(i,c,l),c.userData.tap=u=>{c.userData.busy||(c.userData.busy=!0,Wt.tick(),u.burst.emit(c.localToWorld(new F(.66,1.17,.5)),26,"#ffffff",1.6,.7),An(1.9,f=>{h.position.y=1.86-.92*(f<.12?On.inOut(f/.12):1-On.inOut((f-.12)/.88))},()=>{h.position.y=1.86,c.userData.busy=!1,Wt.chime?.()}))},c}function DE(i,e,t,n,s,{ry:r=0,s:a=1,tint:o="#c8402f",turn:l=-.42}={}){let c=Qt(e,t,n,s,r,a),h=new $e;h.rotation.y=l,c.add(h),ti(c,"spinfoot"),ti(h,"spinrack",{rackpaint:o});for(let[u,f,d]of[[1,0,.03],[2,0,-.04],[1,1,-.03],[0,0,.05],[2,1,.04],[0,1,-.05]]){let p=f*uu/2;fi(i,Qt(h,Math.sin(p)*.5,[1,1.86,2.72][u],Math.cos(p)*.5,p,1,-.12),[0,0,-.016,.62,d])}return c.userData.tap=()=>{c.userData.busy||(c.userData.busy=!0,Wt.tick(),An(2.4,u=>{h.rotation.y=l-On.out(u)*2*uu},()=>{h.rotation.y=l,c.userData.busy=!1}))},c}var IE=i=>Ss("page"+i,[512,608],(e,t,n)=>{let s=(r,a,o,l,c,h)=>{e.save(),e.translate(o,l),e.scale(c,c);let u=new Path2D(r);h?(e.strokeStyle=a,e.lineWidth=h,e.lineCap="round",e.stroke(u)):(e.fillStyle=a,e.fill(u)),e.restore()};i?(s(Tl,"#f2e8d8",40,440,.42),s(Tl,"#e2596c",122,398,.26),s("M0 0q30-26 60 0t60 0 60 0","#f2e8d8",300,96,.9,9),s("M0 0q30-26 60 0t60 0","#f2e8d8",318,134,.9,9),s(Va,"#f6c544",442,196,.8)):(s(Va,"#f6c544",384,90,1.1),s(Va,"#f2e8d8",446,160,.6),s("M0 0q30-26 60 0t60 0 60 0","#f2e8d8",50,470,.9,9),s("M0 0q30-26 60 0t60 0","#f2e8d8",62,508,.9,9),s(Tl,"#e2596c",60,376,.26))});function LE(i,e,t,n,s,{ry:r=0,rx:a=0,s:o=1,tint:l}={}){let c=Qt(e,t,n,s,r,o,a);ti(c,"album",l);let h=[-1,1].map(u=>{let f=Qt(c,0,0,0,-u*.2),d=new Xe(new kt(.96,1.14),new St({map:IE(u>0?1:0),transparent:!0,depthWrite:!1,roughness:.9}));return d.position.set(u*.505,0,.036),f.add(d),f});return fi(i,h[0],[-.68,.24,.042,.5,.07,1]),fi(i,h[1],[.66,-.2,.042,.52,-.06,3]),fi(i,h[1],[.27,.27,.048,.44,.08,2]),fi(i,h[0],[-.3,-.27,.048,.46,-.09,2]),c}function FE(i,e,t,n,s,{ry:r=0,s:a=1,tint:o}={}){let l=Qt(e,t,n,s,r,a);ti(l,"kumquat",o);for(let[c,h,u]of[[-.42,.24,.07],[.5,.06,-.08],[-.08,-.34,.03],[1.25,.42,.06],[-1.2,-.2,-.06]]){let f=Math.sqrt(Math.max(.2,1-h*h))*.95;fi(i,l,[Math.sin(c)*f,1.9+h,Math.cos(c)*f,.42,u,5,c*.75,-.05])}return l}function NE(i,e,t,n,s,{ry:r=0,s:a=1,list:o,face:l=0}={}){let c=Qt(e,t,n,s,r,a);for(let[h,u,f,d,p]of o)fi(i,c,[h,u-.95*d,f+.02,d,p,5,l]);return c}function UE(i,e,t,n,s,{ry:r=0,s:a=1}={}){let o=Qt(e,t,n,s,r,a);return ti(o,"sachetrack"),Ks(i,Qt(o,0,0,0,0,1,-.13),[[.02,1.96,.06,.6,-.05,1],[-.31,1.33,.066,.48,.07,3],[.35,1.36,.06,.48,-.08,2]]),o}function OE(i,e,t,n,s,{ry:r=0,s:a=1,tint:o,onLoad:l}={}){let c=Qt(e,t,n,s,r,a);return ti(c,"heartsign",o,l),Ks(i,c,[[0,1.8,.118,.5,-.03,2],[-.54,2.2,.1,.47,.09,1],[.54,2.2,.1,.47,-.08,3],[-.6,1.71,.12,.45,-.07,3],[.6,1.71,.12,.45,.08,1],[-.24,1.29,.14,.43,.06,1],[.27,1.3,.146,.43,-.07,2]]),c}function kE(i,e,t,n,s,{ry:r=0,s:a=1}={}){let o=Qt(e,t,n,s,r,a);return ti(o,"moonseat"),ti(Qt(o,.42,.62,.06,-.1,1.15),"bunny"),Ks(i,o,[[.38,.98,.46,.46,-.1,0,-.1,-.12],[.3,2.62,.04,.5,.05,5],[-.62,2.72,.25,.46,-.16,1],[-.62,1,.31,.46,.14,2]]),o}function BE(i,e,t,n,s,{ry:r=0,s:a=1,tint:o,title:l=""}={}){let c=Qt(e,t,n,s,r,a);ti(c,"aboard",o);let h=Qt(c,0,0,.36,0,1,-.17);if(l){let u=new Xe(new kt(1.28,.32),new St({map:Ss("sign"+l,[768,192],(f,d,p)=>{f.fillStyle="#ffe2a0",f.textAlign="center",f.textBaseline="middle";let b=l.length,g=128;f.font=`700 ${g}px "Tree Serif","Noto Serif SC","Songti SC","SimSun",serif`,[...l].forEach((m,y)=>f.fillText(m,d/2+(y-(b-1)/2)*g*1.16,p/2+4));for(let m of[-1,1])f.save(),f.translate(d/2+m*(b/2*g*1.16+28),p/2),f.scale(.5,.5),f.fill(new Path2D(Va)),f.restore()}),transparent:!0,depthWrite:!1,roughness:.6}));u.position.set(0,1.955,.03),h.add(u)}return Ks(i,h,[[-.33,1.44,.03,.55,.05,1],[.33,1.46,.03,.55,-.04,3],[.32,.83,.036,.55,.05,2],[-.33,.8,.036,.55,-.06,4]]),c}function HE(i,e,t,n,s,{ry:r=0,s:a=1,tint:o}={}){let l=Qt(e,t,n,s,r,a);return ti(l,"suitcase",o),Ks(i,Qt(l,0,.46,-.57,0,1,-.3),[[-.02,.8,-.1,.48,.04,4],[-.56,.76,-.112,.46,.09,1],[.55,.78,-.112,.46,-.07,2],[-.3,.4,-.085,.44,-.08,3],[.3,.4,-.085,.44,.1,1]]),l}function zE(i,e,t,n,s,{ry:r=0,s:a=1}={}){let o=Qt(e,t,n,s,r,a);return ti(o,"mailbox"),Ks(i,o,[[0,1.98,.76,.56,.02,0,0,-.3],[-.31,1.9,.71,.5,.36,0,0,-.3],[.32,1.9,.7,.5,-.38,0,0,-.3]]),o}function GE(i,e,t,n,s,{ry:r=0,s:a=1,face:o=-r,tint:l}={}){let c=Qt(e,t,n,s,r,a);return ti(c,"bicycle",l),Ks(i,Qt(c,.86,1.49,0,o),[[.02,.44,-.06,.54,.02],[-.3,.36,-.11,.48,.3],[.34,.37,-.1,.48,-.3]]),c.userData.tap=()=>{c.userData.busy||(c.userData.busy=!0,Wt.chime(),An(.9,h=>{c.rotation.z=Math.sin(h*uu*5)*.03*(1-h)},()=>{c.rotation.z=0,c.userData.busy=!1}))},c}var fp=(i,e,t,n,s,{ry:r=0,s:a=1,rx:o=0,tint:l}={})=>{let c=Qt(i,t,n,s,r,a,o);return c.userData.noTap=!1,c.add(hn("snap",e,{tint:l})),c};var pp=Math.random;var mp=Math.PI;function qE(i,e,t,n,s,r,a,o,l){tp(["flake","dot","starlet","pinelet"][o]).then(c=>{let h=[.62,.3,.42,.62][o],u=[],f=new Oe,d=new Ft,p=new Bn,b=(m,y,_,v,S)=>{let x=Math.max(2,Math.round(m/.27)),M=Math.max(1,Math.round(y/.27));for(let C=0;C<M;C++)for(let A=0;A<x;A++){let L=((A+.5+(C%2?.25:-.25)*(x>2))/x-.5)*m,U=.27*h*((A+C)%2?1:.72);Math.abs(L)<a/2+U*.52||Math.abs(L)>m/2-U*.5||u.push([Math.cos(_)*L+Math.sin(_)*v,S+(C+.5)/M*y,-Math.sin(_)*L+Math.cos(_)*v,_,U])}};b(t,n*.8,0,s/2,.02),b(t,n*.8,mp,s/2,.02),b(s,n*.8,mp/2,t/2,.02),b(s,n*.8,-mp/2,t/2,.02);let g=new mn(c,Wi(l,{roughness:.4}),u.length);u.forEach(([m,y,_,v,S],w)=>g.setMatrixAt(w,f.compose(new F(m,y,_),d.setFromEuler(p.set(0,v,o===0?w:0)),new F(S,S,S)))),g.receiveShadow=!0,g.frustumCulled=!1,i.add(g)}).catch(()=>{})}function gp(i,e,t,n,s,r=0,a=!0){let o=C=>{let A=ut(C);return A.getHSL({}).l>.6?"#"+A.multiplyScalar(.74).getHexString():C};n=o(n),s=o(s);let l=ut(n).getHSL({}).l,c=l>.45?"rgba(160,40,44,.75)":"rgba(255,240,214,.62)",h=l>.45?"rgba(44,92,70,.75)":"rgba(232,196,110,.75)",u=Ss("paper"+n+r,[256,256],(C,A)=>{C.fillStyle=n,C.fillRect(0,0,A,A),C.lineCap="round";let L=(R,I,z)=>{C.strokeStyle=c,C.lineWidth=2.4;for(let G=0;G<6;G++){let Q=G*Math.PI/3,W=(Z,ee)=>[R+Math.cos(Q)*z*Z+Math.cos(Q+ee)*z*.26*Math.abs(Math.sign(ee)),I+Math.sin(Q)*z*Z+Math.sin(Q+ee)*z*.26*Math.abs(Math.sign(ee))];C.beginPath(),C.moveTo(R,I),C.lineTo(...W(1,0));for(let Z of[-.9,.9])C.moveTo(...W(.55,0)),C.lineTo(...W(.55,Z));C.stroke()}},U=(R,I,z)=>{for(let G of[-1,1])C.save(),C.translate(R,I),C.rotate(G*.7+z),C.scale(G,1),C.fillStyle=h,C.beginPath(),C.moveTo(3,0),C.quadraticCurveTo(12,-13,32,-2),C.quadraticCurveTo(14,11,3,0),C.fill(),C.restore();C.fillStyle=c;for(let[G,Q]of[[-4,1],[4,1],[0,7]])C.beginPath(),C.arc(R+G,I+Q,4.2,0,7),C.fill()},B=(R,I)=>{for(let z=0;z*I<A;z++)for(let G=0;G*I<A;G++)R(G*I+(z%2?I/2:0)+I/4,z*I+I/2,G+z)};if(r===0&&B((R,I,z)=>U(R,I,z*.8),64),r===1&&B((R,I,z)=>{C.fillStyle=z%2?h:c,C.beginPath(),C.arc(R,I,6,0,7),C.fill()},42.67),r===2)for(let R=-A;R<A*2;R+=32)for(let[I,z,G]of[[0,11,c],[16,3,h]])C.strokeStyle=G,C.lineWidth=z,C.lineCap="butt",C.beginPath(),C.moveTo(R+I,-4),C.lineTo(R+I+A+8,A+4),C.stroke();r===3&&B((R,I,z)=>{L(R,I,z%2?22:15),C.fillStyle=h,C.beginPath(),C.arc(R+32,I,2.6,0,7),C.fill()},64);for(let R=0;R<1400;R++)C.fillStyle=R%2?"rgba(255,255,255,.035)":"rgba(0,0,0,.035)",C.fillRect(pp()*A,pp()*A,1+pp()*5,1)},{repeat:[.8,.8]}),f=new $e,d=r>=10,p=Wi(s,{roughness:.32,metalness:.12}),b=d?Wi(n,{roughness:.42}):Wi("#ffffff",{map:u,roughness:.42}),g=Math.min(.17,i*.17),m=e*.84,y=e*.2,_=qs(i,m,t,.03,b);_.position.y=m/2,f.add(_),f.add(qs(i+.02,m,g,.008,p).translateY(m/2)),f.add(qs(g,m,t+.02,.008,p).translateY(m/2));let v=new $e;v.position.set(0,e-y,-t/2-.03);let S=qs(i+.06,y,t+.06,.03,b);S.position.set(0,y/2,t/2+.03),v.add(S);for(let[C,A]of[[i+.08,g],[g,t+.08]]){let L=qs(C,y+.016,A,.008,p);L.position.set(0,y/2,t/2+.03),v.add(L)}d&&qE(f,v,i,m,t,y,g,r-10,s);let w=i>.72,x=w?Math.min(1,i*.78):Math.min(.8,i*.95),M=hn("chalet",w?"bowB":"bowA",{pos:[0,y-.01,t/2+.03],scale:x,rotY:i*7%.8-.2,tint:{ribbon:s},tap:!1});return a&&v.add(M),f.add(v),f.userData.easy=!0,f.userData.tap=C=>{if(f.userData.busy)return;f.userData.busy=!0,Wt.chime();let A=f.scale.clone(),L=new F(0,e,0),U=()=>An(.6,R=>{v.rotation.x=-1.95*(1-On.inOut(R))},()=>{v.rotation.x=0,v.position.y=e-y,f.userData.busy=!1}),B=new Xe(new kt(i*.86,t*.86).rotateX(-Math.PI/2),new Nt({color:ut("#ffdf9c")}));B.position.y=m+.012,B.visible=!1,f.add(B),An(.28,R=>{let I=Math.sin(R*Math.PI*3)*(1-R);f.scale.set(A.x*(1+I*.05),A.y*(1-I*.09),A.z*(1+I*.05))},()=>{f.scale.copy(A),B.visible=!0,C.burst.emit(f.localToWorld(L.clone()),130,"#ffd27a",2.6,2.4),An(.5,P=>{v.rotation.x=-1.95*On.out(P),v.position.y=e-y+On.hop(P)*.3});let R=C.pickPhoto?.();if(!R){setTimeout(()=>{B.visible=!1,U()},3500);return}let I=new $e,z=new Nt({color:"#c4c4c4",map:R.map,depthTest:!1,transparent:!0,fog:!1,toneMapped:!1}),G=new Ft,Q=new F,W=new F,Z=C.scenes.group,ee=new Xe(new kt(1.14,1.34),new Nt({color:"#b4ada1",depthTest:!1,transparent:!0,fog:!1,toneMapped:!1})),Te=new Xe(new kt(1,1),z);ee.position.y=-.1,ee.renderOrder=60,Te.renderOrder=61,I.add(ee,Te),I.userData.noTap=!0,I.visible=!1,Z.add(I);let Le=C.camera;An(1,P=>{I.visible=!0;let N=On.inOut(P);f.localToWorld(Q.set(0,e*.8,0)),Z.worldToLocal(Q),Le.updateMatrixWorld(),W.set(0,-.1,-7.5).applyMatrix4(Le.matrixWorld),Z.worldToLocal(W),I.position.lerpVectors(Q,W,N),I.position.y+=Math.sin(Math.PI*N)*.7,Z.getWorldQuaternion(G).invert(),I.quaternion.copy(G).multiply(Le.quaternion),I.rotateY((1-N)*5),I.scale.setScalar(Wn(Math.min(i,t)*.6,innerWidth<innerHeight?1.7:2.6,N))},()=>setTimeout(()=>{R.open(),setTimeout(()=>{Z.remove(I),I.traverse(P=>{P.geometry?.dispose(),P.material&&(P.material.map=null,P.material.dispose())})},420),setTimeout(()=>{B.visible=!1,f.remove(B),U()},1400)},420))})},f}function pb(i,...e){i.updateMatrixWorld(!0);let t=n=>{for(let s of[...n.children])if(!(!s.isGroup||s.userData.tap)){if(s.userData.noTap){s.userData.keep||t(s);continue}!s.userData.keep&&Yh(s,Ut)&&zd(s)}};t(i),zd(i),i.traverse(n=>{if(n.isMesh&&!n.material.transparent&&!n.material.isShaderMaterial&&!n.material.isMeshBasicMaterial&&!n.userData.noShadow){if(n.userData.far)return;n.castShadow=!0,n.receiveShadow=!0}});for(let n of e)n.traverse(s=>{s.castShadow=!1})}var jE=Math.PI,fu=class{constructor(e,t,n){Object.assign(this,{u:e,small:t,portrait:n,g:new $e,out:new $e,pb:new dl,slots:[],ticks:[],lights:{},lan:[],lands:[],wait:[]}),this.out.userData.keep=!0,this.out.userData.noTap=!0,this.g.add(this.out)}p(e,t){return this.portrait?e:t}add(...e){return this.g.add(...e),e[0]}far(...e){return this.out.add(...e),e[0]}tree(e,t,n,s,r=0,a=7,o=null){return this.at(hn("flora",e,{tint:o?{["leaf_"+e]:o}:{},onLoad:o==="none"?l=>l.children.forEach(c=>{c.material.name.startsWith("leaf_")&&(c.visible=!1)}):void 0}),t,n,s,r,a/7,!0)}at(e,t,n,s,r=0,a=1,o=Math.abs(n)<=.1){return e.position.set(t,Ut+n,s),e.rotation.y=r,a!==1&&e.scale.setScalar(a),this.g.add(e),o&&(this.laid?e.position.y+=this.up(t,s):this.wait.push([e,t,s])),e}ground(e,t){let n=null;for(let s of this.lands){let r=s(e,t);r!==null&&(n===null||r>n)&&(n=r)}return n}up(e,t){let n=this.laid?this.ground(e,t):null;return n===null?0:n-Ut}sky(e,t){return this.atm=rp(this.out,this.u,e,{shadow:18,small:this.small,stars:this.small?420:800,...t}),this.atm}moon(e){let t=this.far(lp(this.u,e));return this.dayFade=[...this.dayFade||[],t],t}light(e,t,n,s,r,a,o,l=1.5){let c=new zs(ut(t),n,s,l);return c.position.set(r,Ut+a,o),this.g.add(c),this.lights[e]=[c,n],c}red(e,t={}){this.add(hu(this.atm,e,t)),this.lan.push(...cb(e,t.glow||"#ff5a28",t.gk||5.5))}tick(e){this.ticks.push(e)}show(e,t,n,{y:s=0,shade:r=2,...a}={}){return r&&this.shade(t,n,r*(a.s||1),.42),dp[e](this.slots,this.g,t,Ut+s,n,{onLoad:o=>o.children.forEach(l=>{l.material.name==="glow"&&this.atm.lamp(l.material)}),...a})}snaps([e,t,n=0,s=1],r,a=0){let o=new $e;o.position.set(e,Ut+a,t),o.rotation.y=n,o.scale.setScalar(s),o.userData.keep=o.userData.noTap=!0,this.g.add(o);for(let l of r)fi(this.slots,o,l);return o}podium(e,t,n,s,[r,a],o="#e0b85a"){let l=Wi(o,{metalness:.6,roughness:.35}),c=new $e;return[[1.25,1.3,.42,.21,r],[1.27,1.27,.05,.42],[1.05,1.08,.36,.6,a],[1.07,1.07,.05,.78]].forEach(([h,u,f,d,p])=>{let b=pl(h,u,f,p?Wi(p,{roughness:.6}):l,48);b.position.y=d,c.add(b)}),c.userData.noTap=!0,this.shade(e,t,3.6*s,.42),this.at(c,e,0,t,n,s)}thing(e,t,n,s,r={}){return r.shade&&this.shade(t,s,r.shade,.42),fp(this.g,e,t,Ut+n,s,r)}seats(e,t,n,{d:s=1.5,s:r=1,wood:a="#6b4630",cushion:o="#a8323a"}={}){for(let l of n){let c=e.x+Math.sin(l)*s,h=e.z+Math.cos(l)*s;this.at(hn("memo",t,{tint:{wood:a,cushion:o}}),c,0,h,l+jE,r),this.shade(c,h,1.7*r,.4)}}gifts(e){for(let[t,n,s,r,a,o,l,c]of e)this.at(gp(s,r,s*.9,a,o,l),t,.02,n,c)}table(e,t,n=1.1,s=.95,r="#6b4630"){let a=hn("treats","table",{tint:{wood:r}});return this.at(a,e,0,t),a.scale.set(n,s,n),this.shade(e,t,n*2.8),new F(e,Ut+s,t)}on(e,t,n,s,r,a=0,o=1){return e.position.set(t.x+n,t.y+s,t.z+r),e.rotation.y=a,o!==1&&e.scale.setScalar(o),this.g.add(e),e}shade(e,t,n,s=.5){let r=hp(n,n,s);r.position.set(e,Ut+.03+this.up(e,t),t),this.g.add(r)}end(e={}){let{g:t,u:n,atm:s}=this;if(this.shade(0,0,7.6,.55),this.lights.tree||this.light("tree","#ffd09a",e.treeI??15,20,0,3.4,2.6,1.55),this.lan.length&&t.add(Ga(n,this.lan,{k:.24,day:.15})),e.free){let a=new vr(0,0,0);this.out.add(a)}pb(t),this.pb.size&&t.add(this.pb.build(Hd(n)));let r=Object.fromEntries(Object.entries(this.lights).map(([a,o])=>[a,o[1]]));return t.userData={portraitZoom:.25,portraitLift:.5,maxZoom:1.15,tiltMin:-.04,viewLimit:.8,reflect:0,bloom:.72,bright:!0,fire:0,body:[[.16,.3,.2],1],party:[16,4,14,-22,-34],...e,slots:this.slots,lights:this.lights,fog:s.fog,daylight:(a,o,l)=>{let c=s.update(a,o,l);for(let h of this.dayFade||[])h.userData.set(Math.max(0,1-a*1.5-o*.5));for(let h in this.lights)this.lights[h][0].intensity*=h==="tree"?1-.55*a:c},tick:(a,o)=>{Yd.value=o;for(let l of this.ticks)l(a,o)}},t}};var KE=/^(paper|lampglass|glowskin|petal)$/,bp=(i,e,t,n={})=>hn(e,t,{...n,onLoad:s=>{s.children.forEach(r=>{KE.test(r.material.name)&&i.atm.lamp(r.material)}),n.onLoad?.(s)}});var Pi=Math.PI,Ys=(i,e,t)=>new F(i,e,t);function mb(i,e,t){let n=new fu(i,e,t);n.sky({},{fog:.0052});let s=n.p([5.4,-9,-.5,.84],[9.6,-7.2,-.48,.98]),r=n.p([-3.2,-3.4],[-5.5,-1.9]),a=n.p([-3.5,-1.3,.55],[-7.3,-.4,.5]),o=n.p([-6.6,-7.6,.3],[-10.6,-6.4,.34]),l=qn(21),c=new ki([[-74,96],[-52,76],[-55,56],[-38,42],[-35,27],[-23,16.5],[-17.5,7],[o[0]-1.2,o[1]+7],[o[0],o[1]],[o[0]+1,o[1]-7],[-8.5,-24],[-13,-36],[-12,-49],[-9,-63],[-17,-80],[-23,-102],[-22,-134]].map(([P,N])=>Ys(P,0,N))),h=420,u=c.getSpacedPoints(h),f=u.map((P,N)=>u[Math.min(h,N+1)].clone().sub(u[Math.max(0,N-1)]).normalize()),d=u.reduce((P,N,V)=>Math.hypot(N.x-o[0],N.z-o[1])<Math.hypot(u[P].x-o[0],u[P].z-o[1])?V:P,0),p={x:NaN,z:NaN,c:0,s:0},b=(P,N)=>{if(p.x===P&&p.z===N)return p;let V=1e9,K=0;for(let X=0;X<h;X++){let ne=u[X],ue=P-ne.x,ce=N-ne.z;if(ue*ue+ce*ce>4&&X%4)continue;let fe=u[X+1],ye=fe.x-ne.x,J=fe.z-ne.z,he=Math.min(1,Math.max(0,(ue*ye+ce*J)/(ye*ye+J*J))),oe=ue-ye*he,ge=ce-J*he,pe=oe*oe+ge*ge;pe<V&&(V=pe,K=X+he)}return p.x=P,p.z=N,p.c=Math.sqrt(V),p.s=K,p},g=(P,N)=>b(P,N).c,m=P=>{let N=P-d;return 1.5+wt(14,40,Math.abs(N))*((ui(P*.11,3)-.45)*.9+(N>0?2.6*wt(50,230,N):-.3))},y=(P,N)=>{let V=Math.hypot(P,N),K=Math.atan2(P,-N),X=wt(1.35,.75,Math.abs(K+.16)),ne=wt(4,13,V),ue=7.5*wt(13,52,V)+5*wt(45,95,V),ce=wt(2,26,g(P,N)),fe=-7.4*wt(11.5,40,V)+(5.2*wt(46,84,V)-2.5*wt(88,118,V))*ce-1.6*wt(50,120,V)*(1-ce),ye=(Math.sin(P*.23+1.3)*Math.cos(N*.19)*.45+Math.sin(P*.5+N*.37)*.14)*ne+(js(P*.07+9,N*.07,3)-.5)*3.2*wt(16,40,V);return Wn(ue,fe,X)+ye},_=s[0]-Math.sin(s[2])*2.4*s[3],v=s[1]-Math.cos(s[2])*2.4*s[3],S=op(y,[[_,v,5.6*s[3]],[r[0],r[1],1.2],[a[0],a[1],1.8],[o[0],o[1],3.4]]),w=u.map(P=>S(P.x,P.z)-.55);for(let P=d-1;P>=0;P--)w[P]=Math.max(w[P],w[P+1]);for(let P=d+1;P<=h;P++)w[P]=Math.min(w[P],w[P-1]);for(let P=0;P<3;P++)for(let N=1;N<h;N++)Math.abs(N-d)>8&&(w[N]=(w[N-1]+w[N]*2+w[N+1])/4);let x=P=>{let N=Math.min(h-1,Math.floor(P));return Wn(w[N],w[N+1],P-N)},M=(P,N)=>1+wt(24,90,Math.hypot(P,N))*1.8,C=(P,N)=>{let{c:V,s:K}=b(P,N),X=m(K),ne=x(K),ue=M(P,N),ce=S(P,N),fe=V-X,ye=.1*ui(P*.8,N*.8)*wt(1.6,.4,Math.abs(fe-.5));return Wn(ne-.22,ce,Math.pow(wt(-.22,1.5*ue,fe),.72))+ye*wt(-.1,.3,fe)},L=(P,N)=>{let{c:V,s:K}=b(P,N),X=m(K),ne=M(P,N);return Math.min(S(P,N),Wn(S(P,N),Math.min(x(K),S(P,N))-.9,wt(X+1.7*ne,X+.5*ne,V)))},U=n.p([[-8.6,-13.5,5],[1.6,-14.4,3.4],[11.2,-14.6,7.2],[10.8,-4.2,7],[-10.2,-3.4,5.4],[-2.6,-15.2,2.8],[10.2,1.2,6.2],[-10.4,5,5.6],[3.5,14.5,6.8],[-4.5,15.5,7.4]],[[-14.6,-10.6,5.6],[-17.4,-6.4,7.2],[-5.8,-14.2,3.4],[2.8,-13.8,3.2],[4.6,-15.2,4.4],[16.8,-10.6,7.8],[18.8,-5.4,8.8],[14.4,-15.4,6.2],[16.2,1.4,6.6],[13.4,7.6,7.4],[-14.2,5,6.4],[-9.4,11.6,7.2],[6.2,15.4,7.8],[-2.8,17.2,6.4],[20.5,3.6,8.2]]),B=[-28,-60],R=[[B[0],B[1]-4,.1,4,1.15]],I=[];{let P=qn(5);[[12.5,7,.5],[21.5,12,.1],[31,17,.35],[40,20,0]].forEach(([N,V,K],X)=>{for(let ne=0;ne<V;ne++){let ue=(ne+K+(P()-.5)*.3)/V*2*Pi,ce=N+(P()-.5)*3.4,fe=B[0]+Math.sin(ue)*ce,ye=B[1]+Math.cos(ue)*ce*.86,J=Math.hypot(fe,ye),he=Math.atan2(fe,-ye);if(J<42||J>92||Math.abs(he+.16)>.9||g(fe,ye)<m(b(fe,ye).s)+5.2||R.some(ge=>Math.hypot(fe-ge[0],ye-ge[1])<7.2)||R.length>=(e?24:40))continue;let oe=Math.atan2(B[0]-fe,B[1]-ye);R.push([fe,ye,(ye<B[1]?oe:Math.abs(oe)>2.2?oe+Pi:oe)*1+(P()-.5)*.35,(ne*3+X)%4,.92+P()*.26])}});for(let N=0,V=e?5:9;N<V;N++){let K=N/V*2*Pi+.2;I.push([B[0]+Math.sin(K)*7.6,B[1]+3+Math.cos(K)*6.4])}for(let N=0;N<60&&I.length<(e?10:30);N++){let V=P()*2*Pi,K=16+P()*20,X=B[0]+Math.sin(V)*K,ne=B[1]+Math.cos(V)*K*.86;Math.hypot(X,ne)>42&&g(X,ne)>5&&R.every(ue=>Math.hypot(X-ue[0],ne-ue[1])>4.4)&&I.every(ue=>Math.hypot(X-ue[0],ne-ue[1])>6)&&I.push([X,ne])}}let z=[],G=[];{let P=qn(77),N=(V,K,X,ne)=>{let ue=Math.abs(ne+.16)<.95;return ui(V*.12+7,K*.12+3)>(ue?.66:.34)&&g(V,K)>m(b(V,K).s)+2&&R.every(ce=>Math.hypot(V-ce[0],K-ce[1])>(X>40?4.6:0))&&Math.hypot(V-_,K-v)>7.5&&U.every(ce=>Math.hypot(V-ce[0],K-ce[1])>2.2)};for(let V=0;V<4e3&&z.length<(e?64:120);V++){let K=(P()*2-1)*Pi,X=17+Math.pow(P(),1.2)*26,ne=Math.sin(K)*X,ue=-Math.cos(K)*X;N(ne,ue,X,K)&&z.every(ce=>Math.hypot(ne-ce[0],ue-ce[1])>1.9)&&z.push([ne,ue,4.2+P()*4.6])}for(let V=0;V<9e3&&G.length<(e?420:900);V++){let K=(P()*2-1)*Pi,X=43+Math.pow(P(),1.1)*62,ne=Math.sin(K)*X,ue=-Math.cos(K)*X;N(ne,ue,X,K)&&G.push([ne,ue,4.6+P()*4.4])}}let Q=[...U.map(([P,N,V])=>[P,N,V*.3]),...z.map(([P,N,V])=>[P,N,V*.26])],W=El({r0:.01,r1:140,a0:-Pi,a1:Pi,na:e?220:340,nr:e?110:170,pow:1.75,h:(P,N,V,K)=>Ut+L(V,K),mat:(()=>{let P=_l();return P.defines.NOFADE=1,P.customProgramCacheKey=()=>"snowground",P})(),col:(P,N,V,K,X)=>{let ne=Math.sin(V)*K,ue=-Math.cos(V)*K,ce=Dr("#dcdcf8","#ffffff",X*1.1+.15+.35*ui(ne*.35+ue*.12,ue*1.1-ne*.3));if(K<48){let fe=1;for(let[ye,J,he]of Q){let oe=Math.hypot(ne-ye,ue-J);oe<he*1.6&&(fe*=.8+.2*wt(he*.4,he*1.6,oe))}fe<1&&ce.lerp(ut("#a8a8e8"),(1-fe)*2.2)}for(let[fe,ye]of R){let J=Math.hypot(ne-fe,ue-ye);J<7&&ce.lerp(ut("#ffd2a8"),.42*wt(7,2.6,J))}return ce}});W.renderOrder=-4,W.userData.noTap=!0,n.g.add(W),n.lands.push(W.userData.y,(P,N)=>{let{c:V,s:K}=b(P,N);return V<m(K)+1.5*M(P,N)?Ut+C(P,N):null}),n.laid=!0;let Z=(P,N)=>n.up(P,N),ee=(P,N)=>Ut+Z(P,N);{let P=[],N=[],V=[],K=[0,.12,.26,.42,.6,.8,1,1.25],X=new Ce,ne=e?h:h*2;for(let J=0;J<=ne;J++){let he=J/ne*h,oe=Math.min(h-1,Math.floor(he)),ge=u[oe].clone().lerp(u[oe+1],he-oe),pe=f[oe].clone().lerp(f[oe+1],he-oe),Ze=m(he),ke=M(ge.x,ge.z);for(let st of[-1,1])K.forEach((ot,pt)=>{let H=Ze-.24+ot*(1.75*ke+.24),It=ge.x-pe.z*st*H,Qe=ge.z+pe.x*st*H,Et=W.userData.y(It,Qe)??Ut+S(It,Qe),_e=pt===7?Et-.3:Math.max(pt>4?Et+.035:-99,Ut+C(It,Qe));P.push(It,_e,Qe),X.copy(Dr("#a9b6ee","#ffffff",wt(-.05,.42,ot)*(.86+.2*ui(It*.9,Qe*.9)))).toArray(N,N.length)})}let ue=K.length,ce=ue*2;for(let J=0;J<ne;J++)for(let he of[0,ue])for(let oe=0;oe<ue-1;oe++){let ge=J*ce+he+oe,pe=ge+ce;he?V.push(ge,ge+1,pe,ge+1,pe+1,pe):V.push(ge,pe,ge+1,ge+1,pe,pe+1)}let fe=new tt;if(fe.setAttribute("position",new He(P,3)),fe.setAttribute("color",new He(N,3)),fe.setIndex(V),fe.computeVertexNormals(),fe.attributes.normal.getY(ue*2*d+5)<0){for(let J=0;J<V.length;J+=3)[V[J],V[J+1]]=[V[J+1],V[J]];fe.setIndex(V),fe.computeVertexNormals()}let ye=new Xe(fe,W.material);ye.userData.keep=ye.userData.noTap=!0,ye.receiveShadow=!0,ye.frustumCulled=!1,ye.renderOrder=-4,n.g.add(ye)}n.g.add(ib(i,u,f,m,P=>Ut+w[P],n.atm));{let P=(V,K)=>{let X=Math.hypot(V,K),ne=Math.atan2(V,-K),ue=wt(1.25,.55,Math.abs(ne+.16)),ce=V+(js(V*.03+5,K*.03,3)-.5)*26,fe=K+(js(V*.03,K*.03+8,3)-.5)*26,ye=js(ce*.017+3,fe*.017+1,2),J=Sl(ce*.021+11,fe*.021+4,5);return Math.pow(wt(92,164,X),1.15)*(1-.86*ue)*(5+40*Math.pow(ye,1.3)+26*Math.pow(J,1.2)*(.25+ye)+13*(Sl(ce*.062+3,fe*.062+9,3)-.3)*(.3+ye))},N=El({r0:96,r1:176,a0:-Pi,a1:Pi,na:e?620:760,nr:e?68:84,pow:1,h:(V,K,X,ne)=>{let ue=Math.min(1,132/K);return Ut+(K<134?y(X,ne):y(X*ue,ne*ue))-1.2*wt(106,97,K)+P(X,ne)},mat:W.material,col:(V,K,X,ne,ue)=>Dr("#f2efff","#ffffff",ue).lerp(ut("#6f68a4"),wt(.4,.52,K+(ue-.5)*.18)*wt(104,122,ne)*.8)});N.userData.noTap=!0,N.userData.ground=!1,N.renderOrder=-5,N.receiveShadow=!1,n.far(N)}{let[P,N,V,K]=s,X=bp(n,"xmas","lodge",{tap:!1}),ne=ee(P,N),ue=(ye,J,he)=>Ys(ye,J,he).multiplyScalar(K).applyAxisAngle(Ys(0,1,0),V).add(Ys(P,ne,N));X.userData.noTap=!0,X.position.set(P,ne-.04,N),X.rotation.y=V,X.scale.setScalar(K),n.g.add(X);let ce=ue(3.62,7.9,-3.8);for(let ye=0;ye<26;ye++)n.pb.add(ce.x,ce.y,ce.z,ut("#c8b0c8").multiplyScalar(.2),.8,3);n.shade(_,v,12*K,.4);let fe=ue(0,2.2,3.4);n.light("cabin","#ffa850",9,9,fe.x,fe.y-Ut,fe.z),n.lan.push(...[[-.98,2.15,.6,2.4],[.98,2.15,.6,2.4],[-2.05,1.98,.5,3.4],[2.05,1.98,.5,3.4],[0,4.75,.5,2.6]].map(([ye,J,he,oe])=>{let ge=ue(ye,J,he);return[ge.x,ge.y,ge.z,"#ffa040",oe*K]}))}{let[P,N]=r,V=bp(n,"xmas","lamppost",{});n.at(V,P,0,N,.2,.98),n.shade(P,N,1.4,.4),n.lan.push([P,ee(P,N)+3.15,N,"#ffb050",4.6]),n.light("lamp","#ffbe6a",10,7.5,P,Z(P,N)+3,N),n.thing("parkbench",a[0],0,a[1],{ry:a[2],s:n.p(.9,1.1),shade:3})}{let P=hn("xmas","bridge",{tap:!1}),[N,V,K]=o;P.userData.noTap=!0,P.position.set(N,Ut+S(N,V)-.06,V),P.rotation.y=K,n.g.add(P)}{let P=[],N=(V,K,X,ne)=>{for(let ue=0;ue<ne;ue++)P.push([V,K,X]),V+=Math.cos(X)*2.4,K-=Math.sin(X)*2.4,X+=(l()-.5)*.08};N(n.p(-3.6,-7.2),n.p(-9.6,-10.6),-.1,n.p(2,3)),N(n.p(11.4,17),n.p(-1,6.5),1.25,3),N(n.p(-8.8,-13.6),n.p(2.6,9.4),-.62,3),n.add(ws("xmas","rail",P.length,(V,K)=>{let[X,ne,ue]=P[V],ce=Math.cos(ue)*1.2,fe=Math.sin(ue)*1.2,ye=ee(X-ce,ne+fe),J=ee(X+ce,ne-fe);K.makeRotationFromEuler(new Bn(0,ue,Math.atan2(J-ye,2.4),"YXZ")).setPosition(X,(ye+J)/2-.02,ne)},{shadow:!0}))}{let P=n.p([[-5.6,-4.2,.9],[7.4,-3.2,1],[-6.8,2.8,1.1],[2.4,-11.6,.7]],[[-8.7,-3.6,.9],[-12.6,-3.6,1.2],[-12.4,-9.6,.9],[4,-9.4,.8],[14.8,-2.6,1.2],[-11.4,2.6,1],[9.6,9.6,1.3],[-4,-12.2,.6]]);["boulderA","boulderB","boulderC"].forEach((N,V)=>{let K=P.filter((X,ne)=>ne%3===V);K.length&&n.add(ws("xmas",N,K.length,(X,ne)=>{let[ue,ce,fe]=K[X];ne.makeRotationY(X*2.2+V).scale(Ys(fe,fe,fe)).setPosition(ue,ee(ue,ce)-.1*fe,ce)},{shadow:!0}))})}n.add(Ml(U.map(([P,N,V])=>[P,ee(P,N)-.12,N,V])));let Te=P=>{let N=Array.from({length:8},()=>[]);for(let V of P)N[Math.floor((Math.atan2(V[0],-V[1])/Pi/2+.5)*7.999)].push(V);return N.filter(V=>V.length)};for(let P of Te(z))n.far(Ml(P.map(([N,V,K])=>[N,ee(N,V)-.2,V,K]),{low:!0,cull:!0}));for(let P of Te(G))n.far(Ml(P.map(([N,V,K])=>[N,ee(N,V)-.2,V,K,1.12]),{low:2,cull:!0}));let Le=(P,N,V)=>{let K=ee(P,N);for(let X=0;X<8;X++)K=Math.min(K,ee(P+Math.cos(X*.785)*V,N+Math.sin(X*.785)*V));return K};{let P=[];for(let N=0;N<5;N++){let V=R.filter(K=>K[3]===N);V.length&&n.far(ws("xmas",["townA","townB","townC","townD","chapel"][N],V.length,(K,X)=>{let[ne,ue,ce,,fe]=V[K];X.makeRotationY(ce).scale(Ys(fe,fe,fe)).setPosition(ne,Le(ne,ue,3*fe)+.05,ue)},{mat:(K,X)=>{X==="paper"&&(K.emissiveIntensity=.95)}}))}R.forEach(([N,V,K,X,ne],ue)=>{if(P.push([N+Math.sin(K)*3.2*ne,ee(N,V)+1.8,V+Math.cos(K)*3.2*ne,"#ff9c40",5]),X<4&&ue%3===0){let ce=Le(N,V,3)+7.4*ne;for(let fe=0;fe<12;fe++)n.pb.add(N-Math.cos(K)*ne,ce,V+Math.sin(K)*ne,ut("#c8b0c8").multiplyScalar(.16),1.1,3)}}),n.far(ws("xmas","lamppost",I.length,(N,V)=>{let[K,X]=I[N];V.makeRotationY(N).scale(Ys(1.15,1.15,1.15)).setPosition(K,ee(K,X)-.05,X)}));for(let[N,V]of I)P.push([N,ee(N,V)+3.6,V,"#ffc070",3.4]);n.far(Ga(i,P,{k:.34,day:1}))}{let P=[],N=(K,X)=>{let ne=new ki(K.map(([ue,ce])=>Ys(ue,0,ce)));for(let ue=1;ue<X;ue++){let ce=ne.getPointAt(ue/X),fe=ne.getTangentAt(ue/X),ye=ue%2?.17:-.17;P.push([ce.x-fe.z*ye,ce.z+fe.x*ye,Math.atan2(fe.x,fe.z)])}},V=[s[0]+Math.sin(s[2])*3.1,s[1]+Math.cos(s[2])*3.1];N([[n.p(1.2,2),13],[n.p(2.6,3.4),8],[n.p(4.1,5),3.8],[n.p(4.4,6.6),-.8],V],34),N([[n.p(.4,1),12.4],[n.p(-1.8,-2.4),8],[n.p(-4.4,-5.8),4.6],[n.p(-3.4,-6.6),1]],24),t||N([[-7.4,-2],[-8.4,-4.6],[o[0]+2.6,o[1]-.6]],9),n.add(ws("xmas","boot",P.length,(K,X)=>{let[ne,ue,ce]=P[K];X.makeRotationY(ce).setPosition(ne,ee(ne,ue)+.036,ue)},{mat:K=>{K.defines={...K.defines,NOFADE:1},K.customProgramCacheKey=()=>"snowground"}}))}n.add(hn("cozy","snowman",{pos:[n.p(3,6.1),ee(n.p(3,6.1),n.p(2.9,2.6)),n.p(2.9,2.6)],rotY:-.35,scale:n.p(.8,.95)})),n.shade(n.p(3,6.1),n.p(2.9,2.6),2.4,.4),n.at(hn("outdoor","sled"),n.p(-3.5,-4.6),.02,n.p(4.1,3.4),.55,n.p(.72,.9),!0),n.shade(n.p(-3.1,-4.6),n.p(3.6,3.4),2.6,.35),n.gifts([[-1.85,2.9,.95,.74,"#d8394c","#ffe3a0",10,.3],[-.7,3.5,.66,.52,"#f4ecdf","#d8394c",13,-.35],[.7,3.3,.86,.86,"#2f6fae","#fff0cc",10,.2],[1.95,2.8,.74,.5,"#2f8a6c","#ffd27a",12,-.4],[2.9,1.7,.6,.6,"#f0a03c","#fff4dc",11,.7],[-2.9,1.5,.62,.46,"#7a5ac0","#ffe3a0",12,-.8],[-1.2,-3.2,.8,.6,"#d8394c","#fff0cc",13,.5],[1.4,-3.1,.66,.72,"#2f8a6c","#ffe3a0",11,-.3]]),n.show("mailbox",n.p(3.3,4.2),n.p(-2.2,-.9),{ry:n.p(-.4,-.2),s:n.p(1.15,1.15)}),n.add(Ml(n.p([[-3.9,-5.6,1.3],[4.9,.6,.9],[-5.4,1.4,1.1],[3.2,7.4,1.4]],[[-6.9,-5.6,1.4],[-8.7,1.9,1.7],[-9.3,2.7,1.1],[3.8,-7.6,1.2],[9.4,3.8,1.5],[10.3,4.5,1],[-3.4,9.8,1.6],[4.4,10.8,1.2]]).map(([P,N,V])=>[P,ee(P,N)-.05,N,V,1.25]),{low:!0})),n.far(ap(i,e?420:900,{center:[0,5,0],box:[46,24,46],size:[.07,.17],fall:.45,k:.95,cols:["#ffffff","#ffe4ea","#e4e8ff"],hole:4}));{let P=[],N=qn(8);for(let V=0;V<60;V++){let K=N()*6.28,X=2.2+N()*2.4;P.push([Math.cos(K)*X,Ut+N()*8.5,Math.sin(K)*X,["#ffb347","#ffd98a"][V%2],.22+N()*.16])}n.far(Ga(i,P,{sway:.5,k:.8,day:1}))}return n.end({free:!0,viewLimit:0,tiltMin:-.12,tilt0:.02,maxZoom:1.55,floor:(P,N)=>n.ground(P,N)})}var Ki=F,Wa=Da.clamp,Js=matchMedia("(pointer: coarse)").matches||Math.min(innerWidth,innerHeight)<600,gb=matchMedia("(prefers-reduced-motion: reduce)").matches,Al=new URLSearchParams(location.search).has("debug"),YE=Js?12:18,du=class{constructor(e,t){kg(),Og("shengdan"),this.hold=!0,this.want=this.got=0;{let s=Lh,r=s.itemStart,a=s.itemEnd;s.itemStart=o=>{this.want++,r(o)},s.itemEnd=o=>{this.got++,a(o)}}this.on=t,this.view="intro",this.paused=!1,this.cards=[],this.ready=!1;let n=this.renderer=new Oh({antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:Al});n.setPixelRatio(Math.min(devicePixelRatio,Js?1.75:2)),n.setSize(innerWidth,innerHeight),n.shadowMap.enabled=!0,n.shadowMap.type=Mr,n.toneMapping=oi,e.append(n.domElement),this.scene=new Mo,this.camera=new en(45,innerWidth/innerHeight,.3,200),this.u={uTime:{value:0},uProg:{value:0},uScale:{value:1},uFocal:{value:1},uFade:{value:1},uFireFade:{value:1},uFallCol:{value:new Ce("#eaf4ff")},uDay:{value:Xs().day},uDusk:{value:Xs().dusk}},this.root=new $e,this.scene.add(this.root),this.scene.fog=new _o(725540,0),this.tap=new Kh,this.scene.add(this.tap.burst.points),this.s={rot:0,rotT:0,tilt:.42,tiltT:.42,dist:0,distT:0,pan:new Ki,panT:new Ki,spin:0,last:0},this.portrait=innerWidth/innerHeight<.8,this.buildTree(),this.buildPlace(),this.post(),this.size(),this.go("intro",!0),this.input(),this.timer=new _r,this.slow={t:0,n:0,at:0,q:0},this.frame=this.frame.bind(this),Al?window.__w=this:requestAnimationFrame(this.frame)}async load(e){let t=performance.now(),n=a=>new Promise(o=>setTimeout(o,a)),s=()=>performance.now()-t>25e3,r=0;for(;!s();){let a=qi.got+qi.bad,o=Math.min(a/Math.max(1,qi.want),this.got/Math.max(1,this.want));if(e(o*.86),r=performance.now()-t>500&&a>=qi.want&&this.got>=this.want?r+1:0,r>4)break;await n(70)}await Promise.race([this.renderer.compileAsync(this.scene,this.camera).catch(()=>{}),n(9e3)]),e(.93),this.hold=!1;for(let a=0;a<6;a++)Al&&this.frame(),await new Promise(o=>requestAnimationFrame(o)),e(.94+a*.01);await n(60),this.ready=!0}buildTree(){let e=Yg("shengdan"),t=this.tree=new $e,n=Js?11e3:22e3,s=_g(e,n),r=new tt;for(let[f,d,p]of[["position",s.tree,3],["aColor",s.color,3],["aSize",s.size,1],["aSeed",s.seed,1],["aTwinkle",s.twinkle,1],["aFace",s.face,1]])r.setAttribute(f,new ct(d,p));let a=new zn(r,new At({uniforms:this.u,transparent:!0,depthWrite:!1,blending:Fn,vertexShader:`attribute vec3 aColor; attribute float aSize, aSeed, aTwinkle, aFace; uniform float uTime, uScale; varying vec3 vC;
        void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; float b = 0.5 + 0.5 * sin(uTime * (1.5 + aSeed * 3.0) + aSeed * 80.0);
          gl_PointSize = aFace > 0.5 ? 0.0 : aSize * uScale / -mv.z; vC = aFace > 0.5 ? vec3(0.0) : aColor * mix(1.0, 0.3 + 0.9 * b, aTwinkle); }`,fragmentShader:"varying vec3 vC; void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard; float g = smoothstep(0.5, 0.0, d); gl_FragColor = vec4(vC * (g * 0.55 + smoothstep(0.18, 0.0, d) * 0.9), g); }"}));a.frustumCulled=!1;let o=sb(ka,Ms,hi),[l,,c]=o.children;l.material.color.set("#3f9a86"),o.material.color.copy(l.material.color).multiplyScalar(.16);let h=["#e8364a","#f4b63c","#4f7df0","#f6e6d2","#e8364a","#f08a5a"].map(f=>new Ce(f));for(let f=0;f<c.count;f++)c.setColorAt(f,h[f%h.length]);c.instanceColor.needsUpdate=!0;for(let f of[o,...o.children])f.material.opacity=1,f.castShadow=!0;this.topper=new $e,this.topper.position.y=hi+Ms+.5,this.topper.add(lb(e)),t.add(o,this.topper,a),this.scene.add(t),this.hang=new $e,t.add(this.hang),this.paper=new Nt({color:"#efe6d6"}),this.cord=new Nt({color:"#b8323a"}),this.boxG=new Ei(.94,.8,.02),this.picG=new kt(.86,.72),this.cordG=new Yt(.008,.008,.34,5);let u=new br;this.tex={},this.pics={},this.map=(f,d=`./img/cover-${f}-s.webp`)=>{if(!this.tex[f]){let p=this.tex[f]=u.load(d);p.colorSpace=vt,p.anisotropy=4}return this.tex[f]}}setCards(e){for(let n of this.cards)this.hang.remove(n.g);this.cards=[];let t=e.slice(0,YE);t.forEach((n,s)=>this.cards.push(this.makeCard(n,s,t.length)))}texOf(e){return e.cover==="photo"?this.map(e.id,e.photo):this.map([...dn,...Tu].some(t=>t.id===e.cover)?e.cover:"redball")}picOf(e){let t=this.texOf(e);return this.pics[t.uuid]||=new Nt({map:t})}makeCard(e,t,n){let s=new $e,r=new $e,a=new Xe(this.boxG,this.paper),o=Js?.86:.78;a.position.y=-.42;for(let d of[1,-1]){let p=new Xe(this.picG,this.picOf(e));p.position.set(0,-.42,d*.012),d<0&&(p.rotation.y=Math.PI),r.add(p)}let l=new Xe(this.cordG,this.cord);l.position.set(0,.14,-.03),l.rotation.x=-.15,r.add(a,l),r.rotation.x=.1,r.scale.setScalar(o),s.add(r);let c=.13+.56*(t+.5)/n,h=t*2.39996+.9,u=yg(c)+.4;s.position.set(Math.cos(h)*u,hi+c*Ms+.25,Math.sin(h)*u),s.rotation.y=Math.PI/2-h;let f={data:e,g:s,c:r,k:o,ph:t*1.7,hid:!1};return s.userData.tap=()=>this.on.card(e),s.userData.easy=!0,s.userData.noPulse=!0,this.hang.add(s),f}find(e){return this.cards.find(t=>t.data.id===e)}hide(e,t=!0){let n=this.find(e);n&&(n.hid=t,n.g.visible=!t,t||(n.g.visible=!0,An(.5,s=>n.c.scale.setScalar(n.k*(.4+.6*On.out(s))))))}nearest(e){let t=new Ki,n=null,s=1e9;for(let r of this.cards){if(r.hid||!e(r.data))continue;let a=r.g.getWorldPosition(t).distanceTo(this.camera.position);a<s&&(s=a,n=r)}return n}spot(e){let t=this.find(e),n=innerWidth,s=innerHeight;if(!t)return{x:n/2,y:s*.45,w:40};let r=t.c.localToWorld(new Ki(0,-.42,0)),a=r.distanceTo(this.camera.position);return r.project(this.camera),{x:Wa((r.x+1)/2*n,0,n),y:Wa((1-r.y)/2*s,0,s),w:.94*t.k*s/2/Math.tan(Math.PI/8)/a}}buildPlace(){this.place&&(this.root.remove(this.place),this.place.traverse(n=>{n.userData.shared||(n.isInstancedMesh&&n.dispose(),n.isLight&&n.shadow?.map?.dispose(),n.geometry&&!n.userData.sculpt&&n.geometry.dispose())}));let e=this.place=mb(this.u,Js,this.portrait);this.root.add(e);let t=e.userData.slots;t.forEach(({o:n,pic:s},r)=>{let a=["street","porch","redball"][r%3];s.material.map=s.material.emissiveMap=this.map(a),s.material.needsUpdate=!0,n.userData.noTap=!0}),this.box=t[0]?.o.parent,this.box&&(this.box.userData.tap=()=>this.on.mailbox(),this.box.userData.noPulse=!0),this.lit=[],e.traverse(n=>{n.isLight&&n.castShadow&&(n.shadow.autoUpdate=!1,this.lit.push(n))}),this.shadowN=0}mailPoint(){let e=new Ki(0,1.72,.55);return this.box&&(this.box.updateWorldMatrix(!0,!1),this.box.localToWorld(e)),e}mailSpot(){let e=this.mailPoint(),t=e.clone().project(this.camera),n=e.distanceTo(this.camera.position);return{x:(t.x+1)/2*innerWidth,y:(1-t.y)/2*innerHeight,w:.55*innerHeight/2/Math.tan(Math.PI/8)/n}}mailHop(){let e=this.box;if(!e)return;let t=e.position.y;this.tap.burst.emit(this.mailPoint(),90,"#ffd27a",2,1.8),An(.6,n=>{e.position.y=t+On.hop(n)*.16,e.rotation.z=Math.sin(n*Math.PI*4)*.06*(1-n)},()=>{e.position.y=t,e.rotation.z=0})}sparkle(e){let t=this.find(e);t&&this.tap.burst.emit(t.g.getWorldPosition(new Ki),60,"#ffd98a",1.8,1.2)}fit(){let e=innerWidth/innerHeight;return e<.8?15/Math.max(e,.42)*.78*.75:15.9}go(e,t){this.view=e;let n=this.s,s=this.portrait,r=a=>{n.rotT=a+Math.round((n.rot-a)/(2*Math.PI))*2*Math.PI};if(e==="intro"&&(n.distT=this.fit()*1.32,n.tiltT=.3,r(-.5),n.panT.set(0,.5,0)),e==="home"&&(n.distT=this.fit(),n.tiltT=.03,r(0),n.panT.set(0,s?.5:.22,0)),e==="tree"&&(n.distT=s?11.5:10.5,n.tiltT=.1,n.panT.set(0,s?0:-.3,0)),e==="mailbox"){let o=this.box?this.box.position:new Ki(4,0,0);n.distT=s?7.6:7,n.tiltT=.12,r(-.5),n.panT.set(o.x*Math.cos(-.5)+o.z*Math.sin(-.5),-1.75,0)}n.last=performance.now(),t&&(n.dist=n.distT,n.tilt=n.tiltT,n.rot=n.rotT,n.pan.copy(n.panT))}input(){let e=this.renderer.domElement,t=new Map,n=this.s,s=null,r=0,a=0,o=()=>{let[h,u]=[...t.values()];return Math.max(1,Math.hypot(h.x-u.x,h.y-u.y))},l=h=>{this.view==="home"&&(n.distT=Wa(n.distT*h,5.4,this.fit()*1.5))};e.addEventListener("pointerdown",h=>{e.setPointerCapture(h.pointerId),t.set(h.pointerId,{x:h.clientX,y:h.clientY}),t.size===1?s={x:h.clientX,y:h.clientY,drag:!1}:(s=null,r=o())}),e.addEventListener("pointermove",h=>{let u=t.get(h.pointerId);if(!u){if(h.pointerType==="mouse"){let p=this.tap.hit(this.tree,h.clientX,h.clientY,this.camera)||this.tap.hit(this.root,h.clientX,h.clientY,this.camera);e.style.cursor=p?"pointer":""}return}let f=h.clientX-u.x,d=h.clientY-u.y;if(u.x=h.clientX,u.y=h.clientY,t.size===2){let p=o();l(r/p),r=p}else if(s){if(!s.drag){if(Math.hypot(h.clientX-s.x,h.clientY-s.y)<(h.pointerType==="mouse"?6:12))return;s.drag=!0}let p=f*3.4/Math.max(420,e.clientWidth*.75);a=a*.6+p*.4,n.rotT+=p,n.spin+=p,n.tiltT=Wa(n.tiltT+d*.004,-.12,.86)}n.last=performance.now()});let c=h=>{if(t.delete(h.pointerId),s?.drag&&performance.now()-n.last<60&&!gb){let u=Wa(a*7,-.9,.9);n.rotT+=u,n.spin+=u}if(a=0,s&&!s.drag&&!t.size&&h.type==="pointerup"){let u={burst:this.tap.burst,camera:this.camera,scenes:{group:this.root},pickPhoto:()=>{let d=this.on.gift();return d&&{map:this.texOf(d),open:()=>this.on.card(d)}}},f=h.pointerType!=="mouse";this.tap.tap(this.tree,h.clientX,h.clientY,this.camera,u,f)||this.tap.tap(this.root,h.clientX,h.clientY,this.camera,u,f)}t.size||(s=null)};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c),e.addEventListener("contextmenu",h=>h.preventDefault()),e.addEventListener("wheel",h=>{h.preventDefault(),l(Math.exp(Wa(h.deltaMode===1?h.deltaY*30:h.deltaY,-200,200)*.0018))},{passive:!1}),addEventListener("resize",()=>{let h=innerWidth/innerHeight<.8;if(Js&&Math.abs(innerWidth-this.w0)<2)return this.size();h!==this.portrait&&(this.portrait=h,this.buildPlace()),this.size(),this.go(this.view)})}post(){let e=this.comp=new zh(this.renderer);e.renderTarget1.samples=e.renderTarget2.samples=4,e.addPass(new Gh(this.scene,this.camera));let t=this.bloom=new Ua(new le(innerWidth,innerHeight),.22,.4,Xs().bloom),n=t.materialHighPassFilter,s="float v = luminance( texel.xyz );";n.fragmentShader.includes(s)&&(n.fragmentShader=n.fragmentShader.replace(s,`if (any(isnan(texel)) || any(isinf(texel))) texel = vec4(0.0); texel = clamp(texel, 0.0, 12.0); ${s}`)),e.addPass(t),this.grade=Gg(),e.addPass(this.grade),e.addPass(new Vh)}size(){let e=innerWidth,t=this.h0&&Js&&Math.abs(e-this.w0)<2?Math.max(innerHeight,this.h0):innerHeight;this.w0=e,this.h0=t,this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.comp.setPixelRatio(this.renderer.getPixelRatio()),this.comp.setSize(e,t),Js&&this.bloom.resolution.set(e/2,t/2),this.u.uScale.value=this.tap.burst.points.material.uniforms.uScale.value=this.renderer.getPixelRatio()*t*.5,this.u.uFocal.value=this.u.uScale.value/Math.tan(Math.PI/8)}watch(e){let t=this.slow,n=e-t.at;if(t.at=e,t.q>2||n>400||!this.ready||(t.t+=n,++t.n<90))return;let s=t.t/t.n;t.t=t.n=0,!(s<27)&&(t.q++,this.renderer.setPixelRatio(Math.max(1,this.renderer.getPixelRatio()*.8)),this.size())}frame(){if(Al||requestAnimationFrame(this.frame),this.hold)return;let e=performance.now();if(this.odd=!this.odd,this.paused&&this.odd)return;this.timer.update(),this.paused?this.slow.at=e:this.watch(e);let t=Math.min(this.timer.getDelta(),.05),n=this.s,s=this.u,r=this.camera,a=this.place;s.uTime.value+=t;let o=s.uTime.value;this.tap.update(t),e-n.last>2500&&this.view!=="mailbox"&&(n.spin+=(gb?0:this.view==="tree"?.05:.1)*t);let l=this.view==="home"&&e-n.last<3500&&e-n.last>100||this.view!=="home"?2.6:6,c=Math.min(1,t*l);n.rot+=(n.rotT-n.rot)*c,n.tilt+=(n.tiltT-n.tilt)*c,n.dist+=(n.distT-n.dist)*c,n.pan.lerp(n.panT,c),this.spinV=(this.spinV??0)+(n.spin-(this.spinV??0))*c,this.tree.rotation.y=this.spinV,this.topper.rotation.y=-this.spinV;for(let x of this.cards)x.c.rotation.z=Math.sin(o*1.1+x.ph)*.05;let h=Math.asin(.4/n.dist)+n.tilt,u=.2+n.pan.y,f=Math.cos(n.rot),d=Math.sin(n.rot),p=u+Math.sin(h)*n.dist,b=Math.cos(h)*n.dist,g=a.userData.floor?.(n.pan.x*f-b*d,n.pan.x*d+b*f)??-9;r.position.set(n.pan.x,Math.max(p,g+.75),b),r.lookAt(n.pan.x,u,0),Al&&this.eye&&(r.position.set(...this.eye[0]),r.lookAt(new Ki(...this.eye[1])),r.fov=this.eye[2],r.updateProjectionMatrix());let m=Math.abs(a.rotation.y-n.rot)>1e-4;a.rotation.y=n.rot;let{fog:y,lights:_}=a.userData;this.scene.fog.density=y[1],this.scene.fog.color.copy(y[0]);for(let x in _)_[x][0].intensity=_[x][1];a.userData.daylight(s.uDay.value,s.uDusk.value,1),a.userData.tick(t,o);let v=m||this.shadowN++%5===0;for(let x of this.lit)x.shadow.needsUpdate=v;r.updateMatrixWorld();let S=zg(new Ki).multiplyScalar(150).applyAxisAngle(new Ki(0,1,0),n.rot).add(r.position).project(r),w=this.grade.uniforms;w.uS.value.set(S.x*.5+.5,S.y*.5+.5),w.uAsp.value=r.aspect,w.uK.value=S.z<1?Xs().rays:0,this.comp.render()}};var qa=Math.round(816.48),Zs='"Card Latin","Card Punct","Card Hand","Hand Full","Hand Rare","Kaiti SC","KaiTi",cursive',bb='"Card Brush","Kaiti SC","KaiTi",cursive',JE=i=>new Promise((e,t)=>{let n=new Image;n.onload=()=>e(n),n.onerror=t,n.src=i}),ZE=/[，。！？、；：”’）》…,.!?;:)]/;function $E(i,e,t){let n=[];for(let s of e.split(`
`)){let r="";for(let a of s.match(/[\x21-\x7e]+|[\s\S]/gu)||[])for(let o of i.measureText(a).width>t?[...a]:[a])r&&i.measureText(r+o).width>t&&!ZE.test(o)?(n.push(r),r=o.trim()?o:""):r+=o;n.push(r)}return n}async function xb({src:i,pic:e,ink:t,to:n,hello:s,text:r,from:a,day:o}){let l=s+r+a+(n||"")+o+"圣诞邮局";await Promise.race([Promise.all([document.fonts.load(`40px ${Zs}`,l),document.fonts.load(`40px ${bb}`,"圣诞快乐"),document.fonts.load('40px "Card Script"',"Merry")]).catch(()=>{}),new Promise(I=>setTimeout(I,6e3))]);let[c,h,u,f,d]=await Promise.all([i,e,"img/paper.webp","img/foil-corner.webp","img/emboss-flake.webp"].map(JE)),p=document.createElement("canvas"),b=p.getContext("2d"),g=[...r].length,m=g>200?44:g>90?48:54,y=m*1.62,_=796;b.font=`${m}px ${Zs}`;let v=$E(b,r,_),S=300,w=Math.max(v.length*y,260),x=Math.round(w+380),M=S+qa;p.width=1080,p.height=M+x+54;let C=(I,z,G,Q,W)=>{let Z=Math.max(Q/I.width,W/I.height);b.drawImage(I,(I.width-Q/Z)/2,(I.height-W/Z)/2,Q/Z,W/Z,z,G,Q,W)};b.fillStyle=t,b.fillRect(0,0,1080,p.height),b.save(),b.globalAlpha=.5,C(h,0,0,1080,S+120),b.restore();let A=b.createLinearGradient(0,0,0,S+120);A.addColorStop(0,t+"66"),A.addColorStop(1,t),b.fillStyle=A,b.fillRect(0,0,1080,S+122);let L=(I,z)=>{let G=b.createLinearGradient(216,I,864,I+z);return[["#d9ab5c",0],["#fff0c4",.25],["#d8a957",.5],["#fff4d2",.72],["#d2a251",1]].forEach(([Q,W])=>G.addColorStop(W,Q)),G};if(b.textAlign="center",b.textBaseline="middle",b.shadowColor="rgba(0,0,0,.5)",b.shadowBlur=10,b.shadowOffsetY=3,b.fillStyle=L(40,200),n){let I=62;do b.font=`${I}px ${Zs}`,I-=3;while(b.measureText(n).width>972&&I>26);b.fillText(n,1080/2,62)}b.font=`118px ${bb}`,b.fillText("圣诞快乐",1080/2,n?150:118),b.font='64px "Card Script"',b.fillText("Merry Christmas",1080/2,n?240:218),b.save(),b.shadowColor="rgba(10,2,20,.5)",b.shadowBlur=44,b.shadowOffsetY=18,b.fillStyle="#f9f5ec",b.fillRect(54,S,972,qa+x),b.restore(),b.shadowColor="transparent",b.save(),b.beginPath(),b.rect(54,S,972,qa+x),b.clip();for(let I=S;I<S+qa+x;I+=720)for(let z=54;z<1080;z+=720)b.drawImage(u,z,I);b.restore();let U=30;C(c,54+U,S+U,972-U*2,qa-U*2),b.strokeStyle="#c99f58",b.lineWidth=3,b.strokeRect(54+U,S+U,972-U*2,qa-U*2),A=b.createLinearGradient(0,M-12,0,M+40),A.addColorStop(0,"rgba(90,50,20,0)"),A.addColorStop(.24,"rgba(90,50,20,.22)"),A.addColorStop(1,"rgba(90,50,20,0)"),b.fillStyle=A,b.fillRect(54,M-12,972,52),b.drawImage(d,1080/2-230,M+x/2-230,460,460),b.save(),b.translate(1010,M+18),b.rotate(Math.PI/2),b.drawImage(f,0,0,270,270),b.restore(),b.save(),b.translate(70,M+x-16),b.rotate(-Math.PI/2),b.drawImage(f,0,0,300,300),b.restore();let B=142;b.fillStyle="#33241f",b.textAlign="left",b.font=`60px ${Zs}`,b.fillText(s,B,M+96,_-130),b.font=`${m}px ${Zs}`,v.forEach((I,z)=>b.fillText(I,B,M+160+(w-v.length*y)/2+y*(z+.5))),b.textAlign="right",b.font=`54px ${Zs}`;let R=Math.min(b.measureText(a).width,_-330);return b.fillText(a,938,M+x-112,_-330),b.translate(938-R-90,M+x-112),b.rotate(-.24),b.strokeStyle=b.fillStyle="rgba(163,31,34,.62)",b.lineWidth=4,b.beginPath(),b.arc(0,0,62,0,7),b.stroke(),b.lineWidth=2,b.beginPath(),b.arc(0,0,53,0,7),b.stroke(),b.textAlign="center",b.font=`36px ${Zs}`,b.fillText(o,0,-12),b.font=`23px ${Zs}`,b.fillText("圣诞邮局",0,20),new Promise((I,z)=>p.toBlob(G=>G?I(G):z(new Error("blob")),"image/jpeg",.92))}var xp={},vb=i=>i.photo?{photo:"data:image/jpeg;base64,"+i.photo}:{},qt={get(i,e){try{let t=localStorage.getItem("xmas-post-"+i);return t===null?xp[i]??e:JSON.parse(t)}catch{return xp[i]??e}},set(i,e){xp[i]=e;try{localStorage.setItem("xmas-post-"+i,JSON.stringify(e))}catch{}}},pu={has:i=>qt.get("seen",[]).includes(i),add(i){let e=qt.get("seen",[]);e.includes(i)||qt.set("seen",[...e,i].slice(-400))}},ja={list:()=>qt.get("sent",[]),has:i=>qt.get("sent",[]).some(e=>e.id===i),add:i=>qt.set("sent",[...qt.get("sent",[]),i].slice(-60))},di=null;async function Yi(i,e={}){let t=new AbortController,n=setTimeout(()=>t.abort(),e.photo?7e4:2e4);try{let s=await fetch("./api/"+i,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e),signal:t.signal}),r=(s.headers.get("content-type")||"").includes("json")?await s.json():null;if(!s.ok)throw Object.assign(new Error(r?.error||"邮局暂时没人应门，等一下再试"),{told:!!r?.error});if(!r)throw new Error("no server");return di=!0,r}finally{clearTimeout(n)}}var yb=()=>di;async function _b(){try{return(await Yi("tree",{seen:qt.get("seen",[]),mine:ja.list().map(i=>i.id)})).cards}catch{return di===null&&(di=!!window.__CARD_SERVER__),Vp.map(e=>({...e,seen:pu.has(e.id)||void 0})).sort((e,t)=>(e.seen?1:0)-(t.seen?1:0))}}async function Mb(i){if(di===!1)return{id:"me"+Date.now(),cover:i.cover,...vb(i),text:vi(i.text,ln.text,ln.lines),from:vi(i.from,ln.from),at:Date.now()};try{return(await Yi("write",i)).card}catch(e){throw e.told?e:new Error("没寄出去，看看网络再试一次")}}var mu=i=>i.catch(()=>null),Sb=i=>di&&!i.startsWith("house")?mu(Yi("open",{id:i})):null,Eb=i=>di?mu(Yi("report",{id:i})):null,vp=(i,e)=>Yi("remove",{id:i,code:e}),wb=()=>{let i=ja.list().map(e=>e.id);return di&&i.length?mu(Yi("mine",{ids:i})):Promise.resolve(null)},Rl={list:()=>qt.get("sealed",[]),add:i=>qt.set("sealed",[...Rl.list(),i].slice(-40))},Xa={list:()=>qt.get("letters",[]),put:i=>qt.set("letters",i)},Tb=i=>({id:i.id,to:i.to,hint:i.hint,at:i.at,opened:!!i.n}),yp=i=>{throw i.told?i:new Error("没连上邮局，看看网络再试一次")};async function Ab(i){if(di!==!1)return(await Yi("seal",i).catch(yp)).letter;let e={id:"my"+Date.now(),to:vi(i.to,ln.name),hint:vi(i.hint,ln.hint),code:Qi(i.code),at:Date.now(),card:{cover:i.cover,...vb(i),text:vi(i.text,ln.text,ln.lines),from:vi(i.from,ln.from)}};return Xa.put([...Xa.list(),e]),Tb(e)}async function _p(i){return di!==!1?(await Yi("knock",i).catch(yp)).letters:Xa.list().filter(e=>i.id?e.id===i.id:Qi(e.to)===Qi(i.name)).reverse().map(Tb)}async function Rb(i,e){if(di!==!1)return(await Yi("unseal",{id:i,code:e}).catch(yp)).card;let t=Xa.list(),n=t.find(s=>s.id===i);if(!n||n.code!==Qi(e))throw new Error("暗号不对，请再试一次");return n.n=1,Xa.put(t),{id:i,to:n.to,at:n.at,...n.card}}async function Cb(){let i=Rl.list().map(e=>e.id);return i.length?di===!1?Xa.list().filter(e=>e.n).map(e=>e.id):(await mu(Yi("mine",{ids:i})))?.opened||[]:[]}var we=i=>document.querySelector(i),jt=i=>new Promise(e=>setTimeout(e,Ii?Math.min(i,60):i)),Ii=matchMedia("(prefers-reduced-motion: reduce)").matches,Rn=document.body.classList,Rt=we("#env"),at=we("#card"),Ka=we("#shade"),Ya=we("#acts"),Mp=we("#tip"),pi=we("#ask"),gi=we("#bar"),rn=we("#write"),gu=we("#mail"),Ji=we("#lock"),bu=we("#sent"),Fl=we("#guide"),Dl=/^#guan=(\w+)$/.exec(location.hash)?.[1],Pb=/^#xin=([\w-]{4,40})$/.exec(location.hash)?.[1],vu=[],xt=!1,un="",Il=null,er=[],Qs=null,Db;function kn(i,e=3200){let t=we("#toast");t.hidden=!0,t.offsetWidth,t.textContent=i,t.hidden=!1,clearTimeout(Db),Db=setTimeout(()=>{t.hidden=!0},e)}var bi=(i,e)=>{let t=i.querySelector(".err");t.textContent=e||"",t.hidden=!e},Nr=(i,e,t,n,s="cubic-bezier(.35,.05,.2,1)")=>i.animate([e,t].map(r=>typeof r=="string"?{transform:r}:r),{duration:Ii?1:n,easing:s,fill:"both"}),Ur=(i,e,t=0)=>{let n=i.offsetWidth,s={x:i.offsetLeft+n/2,y:i.offsetTop+i.offsetHeight/2};return`translate(${(e.x-s.x).toFixed(1)}px,${(e.y-s.y).toFixed(1)}px) scale(${Math.max(.02,e.w/n).toFixed(4)}) rotate(${t}deg)`},mi=i=>{for(let e of i.getAnimations())e.cancel()};function Rs(i){i?(Ka.classList.remove("off"),Ka.hidden=!1):(Ka.classList.add("off"),setTimeout(()=>{Ka.classList.contains("off")&&(Ka.hidden=!0)},500)),bt.paused=i}function wp(i,e=[]){Ya.replaceChildren();let t=([n,s,r])=>{let a=document.createElement("button");return a.type="button",a.textContent=n,a.className=r?"wax":"btn",a.onclick=s,a};if(Ya.append(...i.map(t)),e.length){let n=document.createElement("div");n.className="quiet",n.append(...e.map(([s,r])=>{let a=t([s,r]);return a.className="",a})),Ya.append(n)}Ya.hidden=!1}var Tp=i=>{let e=new Date(i||Date.now());return`${e.getMonth()+1}.${e.getDate()}`};function Ap(i){Qs=i;let e=$i(i),t=s=>at.querySelector(s);Nb(),t(".front").style.backgroundImage=`url("${e.big}")`,t(".inner").style.setProperty("--inkc",e.ink),t(".inner").style.setProperty("--pic",`url("${e.back}")`),Ir(e.back),t(".who").textContent=i.to||"",t(".who").hidden=!i.to,t("h2").textContent=i.hello,t(".text").textContent=i.text,t(".text").classList.remove("ink"),t(".sign").textContent=i.from,t(".mark b").textContent=Tp(i.at);let n=[...i.text].length+(i.text.match(/\n/g)||[]).length*8;t(".page").style.setProperty("--k",n>80?.05:n>40?.056:.064)}function Fb(){let i=at.querySelector(".page"),e=at.querySelector(".text"),t=at.offsetWidth,n=getComputedStyle(i),s=parseFloat(getComputedStyle(at).getPropertyValue("--iw"))*t,r=parseFloat(getComputedStyle(at).getPropertyValue("--room"))||192,a=e.scrollHeight+i.querySelector("h2").offsetHeight+i.querySelector("footer").offsetHeight+parseFloat(n.paddingTop)+parseFloat(n.paddingBottom)+t*.09,o=Math.round(Math.max(t*.74,a)),l=s+o,c=l>innerHeight-r,h=16,u=at.offsetTop+at.offsetHeight/2-l/2,f=c?Math.max(0,h-u):0;at.style.setProperty("--ph",o+"px"),at.style.setProperty("--lift",f+"px"),Rn.toggle("tall",c),we("#tail").style.height=c?u+f+l+r-40+"px":0}addEventListener("resize",()=>{at.classList.contains("open")&&Fb()});function Nb(){at.classList.remove("open"),we("#read").scrollTo({top:0,behavior:Ii?"auto":"smooth"}),at.style.setProperty("--lift","0px"),Rn.remove("tall")}function Rp(){let i=at.querySelector(".text"),e=i.textContent;if(we("#read").scrollTop=0,Fb(),at.classList.add("open"),Ii)return;let t=[...e],n=Math.min(26,2600/t.length);i.replaceChildren(...t.map((s,r)=>{let a=document.createElement("span");return a.textContent=s,a.style.animationDelay=700+r*n+"ms",a})),i.classList.add("ink"),setTimeout(()=>{i.classList.contains("ink")&&Qs?.text===e&&(i.classList.remove("ink"),i.textContent=e)},1700+t.length*n)}!Ii&&matchMedia("(hover: hover)").matches&&addEventListener("pointermove",i=>{if(at.hidden)return;let e=i.clientX/innerWidth-.5,t=i.clientY/innerHeight-.5;at.style.setProperty("--ry",(e*9).toFixed(2)+"deg"),at.style.setProperty("--rx",(-t*7).toFixed(2)+"deg"),at.style.setProperty("--gx",((e+.5)*100).toFixed(1)+"%")},{passive:!0});var Ir=i=>{let e=new Image;return e.src=i,Promise.race([e.decode().catch(()=>{}),jt(4e3)])},ew=i=>({...i,hello:"你好，陌生人：",from:i.from||"一位没有署名的陌生人"});function Ub(i){let e=7;for(let s of i.toLowerCase())e=e*31+s.codePointAt(0)>>>0;e^=e>>>13;let[t,n]=Au[(e>>>0)%Au.length];return{cover:t,text:n,to:i,hello:`给${i}：`,from:"圣诞邮局",at:Date.now(),wish:!0}}async function tw(){xt||(Il=Ub(un),await Ob(Il,un+" 收"),kb(),xt=!1)}async function Ob(i,e){xt=!0,Rn.add("flying"),bt.go("mailbox");let t=Ir($i(i).big);await jt(1350),bt.mailHop(),Wt.chime(),await jt(260),Rt.classList.remove("open","idle"),Rt.querySelector(".to").textContent=e,Rt.querySelector(".note").style.backgroundImage=`url("${$i(i).small}")`,Rt.hidden=!1,mi(Rt),Rs(!0),Rn.add("reading"),await Nr(Rt,Ur(Rt,bt.mailSpot(),-14),"none",1150).finished,mi(Rt),Rt.classList.add("idle"),Mp.textContent="点一下，拆开它",Mp.hidden=!1,Rt.focus({preventScroll:!0}),await t,await new Promise(r=>{Rt.onclick=r}),Rt.onclick=null,Mp.hidden=!0,Rt.classList.remove("idle"),Rt.classList.add("open"),Wt.musicBox(),await jt(1150),Ap(i),at.hidden=!1,mi(at);let n=Rt.getBoundingClientRect(),s=Nr(at,Ur(at,{x:n.left+n.width/2,y:n.top+n.height*.12,w:n.width*.9}),"none",800);Rt.animate([{opacity:1,transform:"none"},{opacity:0,transform:"translateY(40vh)"}],{duration:Ii?1:700,easing:"ease-in",fill:"both"}).finished.then(()=>{Rt.hidden=!0,mi(Rt),Rt.classList.remove("open")}),await s.finished,mi(at),await jt(350),Rp(),await jt(1200),bt.go("home",!0)}function kb(){wp([["存成图片",Dp],["看看别的信",Di,!0]],[["写一封给别人",()=>Di(!0).then(()=>_u())],["换个名字",()=>Di(!0).then(yu)]])}async function nw(){if($a(!1),xt)return;if(!un)return yu();xt=!0,Il||=Ub(un),Ap(Il),await Ir($i(Il).big),at.hidden=!1,mi(at),Rn.add("reading"),Rs(!0),Wt.chime();let i=we("#bMine").getBoundingClientRect();await Nr(at,Ur(at,{x:i.left+i.width/2,y:i.top+30,w:50}),"none",700).finished,mi(at),Rp(),await jt(1e3),kb(),xt=!1}async function Di(i){if(xt||at.hidden)return;xt=!0,Ya.hidden=!0,Nb(),await jt(850),Rs(!1);let e=Qs,t=e.id&&bt.find(e.id),n=t?Ur(at,bt.spot(e.id)):(e.wish||e.priv)&&!gi.hidden?Ur(at,{x:innerWidth*.3,y:innerHeight-60,w:40}):"translateY(60vh) scale(.5)";await Nr(at,{transform:"none",opacity:1},{transform:n,opacity:t?1:0},700,"cubic-bezier(.5,0,.6,1)").finished,at.hidden=!0,mi(at),t&&(bt.hide(e.id,!1),bt.sparkle(e.id)),Rn.remove("reading","flying"),gi.hidden=!1,bt.go("home"),xt=!1,we("#bHelp").hidden=!1,i!==!0&&(e.wish||e.priv)&&Mu()}function yu(){vu=[],we("#dot").hidden=!0,gi.hidden=!0,pi.hidden=!1,pi.classList.remove("away"),we("#name").value="",we("#name").focus()}pi.addEventListener("submit",async i=>{if(i.preventDefault(),xt||!pi.checkValidity())return;let e=vi(we("#name").value,ln.name);if(!e)return bi(pi,"请先写下名字"),we("#name").focus();bi(pi),un=e,qt.set("name",e),we("#name").blur(),Wt.tap(1),pi.classList.add("away"),await jt(450),pi.hidden=!0,tw()});var Ib=null,Bb=()=>Ib||=_b().then(i=>{er=[...ja.list().slice(-3).map(t=>({...t,own:!0})),...i.filter(t=>!ja.has(t.id))],bt.setCards(Hb(er))}).finally(()=>{Ib=null}),Hb=i=>{let e=i.filter(s=>s.own),t=i.filter(s=>!s.own),n=t.slice();return e.forEach((s,r)=>n.splice(Math.min(n.length,3+r*4),0,s)),n},Ep=i=>!i.own&&!i.seen&&!pu.has(i.id);async function zb(){if(xt)return;let i=bt.nearest(Ep);if(!i&&(xt=!0,await Bb(),xt=!1,i=bt.nearest(Ep),!i)){kn(er.some(t=>!t.own)?"树上的卡你都看过了，这张再读一遍吧":"树上还没有别人的卡，写一张挂上去吧");let e=bt.cards.filter(t=>!t.data.own);if(i=e[Math.floor(Math.random()*e.length)],!i)return}xt=!0,Rn.add("flying"),bt.go("tree"),Wt.chime(),await jt(1e3),xt=!1,Gb(i.data)}async function Gb(i){if(xt)return;xt=!0,Rn.add("reading"),Ap(i.own?{...i,hello:"你好，陌生人：",from:i.from||"没有署名的你"}:ew(i)),await Ir($i(i).big);let e=bt.spot(i.id);bt.sparkle(i.id),bt.find(i.id)&&bt.hide(i.id),at.hidden=!1,mi(at),Rs(!0),Wt.tap(.8,"swing"),await Nr(at,Ur(at,e,-8),"none",950).finished,mi(at),await jt(500),Rp(),Wt.chime(),await jt(1150),i.own||(pu.add(i.id),Sb(i.id));let t=[["存成图片",Dp]];!i.own&&!i.id.startsWith("house")&&t.push(["举报这张",()=>{Eb(i.id),Lb(i.id),kn("收到，不会再给你看这张了")}]),Dl&&!i.id.startsWith("house")&&t.push(["拿掉这张",async()=>{try{await vp(i.id,Dl),Lb(i.id),kn("已经拿掉，谁都看不到了")}catch(n){kn(n.message)}}]),wp(i.own?[["挂回树上",Di,!0]]:[["挂回树上",Di],["再摘一张",()=>Di(!0).then(zb),!0]],t),xt=!1}async function Lb(i){let e=bt.find(i);await Di(),e&&(bt.hide(i),bt.cards=bt.cards.filter(t=>t!==e))}var As=dn[0].id,Ja=new Gl(we("#look"),()=>bi(rn)),$s=dn.map(i=>{let e=document.createElement("button");return e.type="button",e.setAttribute("role","radio"),e.setAttribute("aria-label",i.name),e.title=i.name,e.style.backgroundImage=`url(img/cover-${i.id}-s.webp)`,e.onclick=()=>{Or(i.id),Wt.tap(.7,"swing")},e});we("#covers").append(...$s);we("#many").textContent=`共 ${dn.length} 款，左右滑动`;we("#covers").addEventListener("keydown",i=>{let e={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[i.key];if(!e)return;i.preventDefault();let t=(dn.findIndex(n=>n.id===As)+e+dn.length)%dn.length;Or(dn[t].id),$s[t].focus()});function Or(i){As=i;let e=i==="photo";dn.forEach((t,n)=>{if($s[n].setAttribute("aria-checked",t.id===i),$s[n].tabIndex=t.id===i||e&&!n?0:-1,t.id===i&&$s[n].parentNode.clientWidth){let s=$s[n].parentNode;s.scrollTo({left:$s[n].offsetLeft-s.offsetLeft-(s.clientWidth-$s[n].offsetWidth)/2,behavior:Ii?"auto":"smooth"})}}),e?Ja.show():(Ja.hide(),we("#look").style.backgroundImage=`url(img/cover-${i}.webp)`),we("#lookName").textContent=e?"自己的照片":dn.find(t=>t.id===i).name,we("#mineT").textContent=e?"换一张照片":"用自己的照片",we("#lookTip").textContent=e?(Ja.loose?"拖动照片，可以调整露出的部分。":"")+(Za==="one"?"只有收信人能看到。":"挂到树上后，谁都能看到这张照片。"):"也可以从相册里挑一张做封面。",Ul()}we("#mine").onclick=()=>we("#file").click();we("#file").onchange=async i=>{let e=i.target.files[0];if(i.target.value="",!!e){we("#mineT").textContent="正在放照片";try{await Ja.open(e),Or("photo"),Wt.tap(.7,"swing")}catch{Or(As),kn("这张照片打不开，换一张试试")}}};var vn=we("#text"),Nl=we("#from"),Lr=we("#to"),Ll=we("#code"),Fr=we("#hint"),Vb=i=>[...i.trim()].length,Za="all",Ul=()=>qt.set("draft",{t:vn.value,f:Nl.value,c:As,w:Za,o:Lr.value}),Wb=()=>{let i=we("#roll").scrollTop;vn.style.height="auto",vn.style.height=vn.scrollHeight+"px",we("#roll").scrollTop=i};function Cp(){Wb();let i=Vb(vn.value),e=we("#count");e.textContent=`${i}/${ln.text}`,e.classList.toggle("over",i>ln.text)}vn.addEventListener("input",()=>{Cp(),Ul(),bi(rn)});for(let i of[Nl,Lr,Ll,Fr])i.addEventListener("input",()=>{Ul(),bi(rn),qb(),Pp()});var Pp=()=>{Fr.style.height="auto",Fr.style.height=Fr.scrollHeight+"px"};Fr.addEventListener("keydown",i=>{i.key==="Enter"&&i.preventDefault()});var qb=()=>{we("#hello").textContent=Za==="one"?`${vi(Lr.value,ln.name)||"ta 的名字"}：`:"你好，陌生人："};function Xb(i){Za=i,rn.querySelector(".tabs").dataset.on=i,rn.querySelectorAll(".tabs button").forEach(e=>e.setAttribute("aria-checked",e.dataset.to===i)),rn.querySelector(".only").hidden=i!=="one",Pp(),rn.querySelector(".rule").textContent=i==="one"?"不会挂到树上。ta来邮局写下这个名字，对上暗号才拆得开。":"会挂到树上，来这里的人都有机会摘下来看。",rn.querySelector("[type=submit]").textContent=i==="one"?"封好，交给邮局":"挂到树上",qb(),bi(rn),As==="photo"&&Or("photo")}rn.querySelectorAll(".tabs button").forEach(i=>{i.onclick=()=>{Xb(i.dataset.to),Ul(),Wt.tap(.9)}});var iw=Math.floor(Math.random()*zl.length),Pl="";we("#lend").onclick=()=>{let i=zl[iw++%zl.length];vn.value=Pl&&vn.value.endsWith(Pl)?vn.value.slice(0,-Pl.length)+i:vn.value+i,Pl=i,Cp(),Ul(),vn.focus()};async function _u(i){if(xt||!rn.hidden)return;let e=qt.get("draft",null);vn.value=e?.t||"",Nl.value=e?.f??un,Lr.value=e?.o||"",Ll.value=Fr.value="",Ja.clear(),Or(e?.c&&dn.some(n=>n.id===e.c)?e.c:dn[Math.floor(Math.random()*dn.length)].id),Cp(),Xb(i||e?.w||"all"),kl(rn,we("#bWrite")),Or(As),Pp(),matchMedia("(pointer: fine)").matches&&vn.focus({preventScroll:!0});let t=await wb();t?.got&&!rn.hidden&&kn(`你挂在树上的信，已经有 ${t.got} 个人看过了`)}rn.addEventListener("submit",async i=>{if(i.preventDefault(),xt)return;let e=Vb(vn.value),t=rn.querySelector("[type=submit]"),n=Za==="one",s=(l,c)=>{bi(rn,c),l.focus()};if(n&&!Qi(Lr.value))return s(Lr,"写下收信人的名字");if(n&&Qi(Ll.value).length<2)return s(Ll,"定一个暗号，至少两个字");if(e<2)return s(vn,"信里还没有内容，写几句再寄");if(e>ln.text)return s(vn,`写长了，要留在 ${ln.text} 个字以内`);xt=!0,t.disabled=!0;let r=t.textContent;t.textContent="正在封信";let a,o={cover:As,text:vn.value,from:Nl.value};try{As==="photo"&&(o.photo=await Ja.jpeg()),a=n?await Ab({...o,to:Lr.value,code:Ll.value,hint:Fr.value}):await Mb(o)}catch(l){bi(rn,l.message),xt=!1;return}finally{t.disabled=!1,t.textContent=r}n?Rl.add({id:a.id,to:a.to,at:a.at}):ja.add(a),qt.set("draft",{t:"",f:Nl.value,c:As,w:Za}),Pl="",document.activeElement?.blur(),rn.hidden=!0,Rn.remove("writing"),Rn.add("flying"),bt.go("mailbox"),Rt.className="",Rt.querySelector(".to").textContent=n?`${a.to} 亲启`:"给一位陌生人",Rt.hidden=!1,mi(Rt),Rs(!1),await Nr(Rt,"translateY(18vh) scale(.6) rotate(6deg)","none",600,"cubic-bezier(.3,1.3,.4,1)").finished,await jt(900),await Nr(Rt,"none",Ur(Rt,bt.mailSpot(),12),750,"cubic-bezier(.5,0,.7,1)").finished,Rt.hidden=!0,mi(Rt),Wt.tap(1.6),bt.mailHop(),await jt(300),Wt.chime(),await jt(900),n||(er=[...er,{...a,own:!0}],bt.setCards(Hb(er))),bt.go("home"),await jt(1200),n||bt.sparkle(a.id),Rn.remove("flying"),gi.hidden=!1,xt=!1,n?ow(a):kn(yb()?"寄出去了，挂在树上等人来摘":"挂到树上了")});var Ol=[rn,gu,Ji,bu,Fl];function kl(i,e){for(let a of Ol)a!==i&&(a.hidden=!0);if(we("#toast").hidden=!0,Rn.add("writing"),Rs(!0),i.hidden=!1,we("#roll").scrollTop=0,Wb(),Ii)return;let t=e?.getBoundingClientRect(),n=i.getBoundingClientRect(),s=t?.width?t.left+t.width/2-n.left-n.width/2:0,r=t?.width?t.top+t.height/2-n.top-n.height/2:60;i.animate([{opacity:0,transform:`translate(${s*.6}px,${r*.6}px) scale(.35)`},{opacity:1,offset:.45},{opacity:1,transform:"none"}],{duration:520,easing:"cubic-bezier(.2,1.15,.35,1)"})}function $a(i=!0){for(let e of Ol)e.hidden=!0;Rn.remove("writing"),i&&(Rs(!1),setTimeout(Su,600)),i&&gi.hidden&&pi.hidden&&(un?(gi.hidden=!1,Mu()):pi.hidden=!1)}for(let i of Ol){let e=i.querySelector(".x");e&&(e.onclick=()=>$a())}function jb(){xt||(kl(Fl,we("#bHelp")),Fl.querySelector(".big").focus({preventScroll:!0}))}function Kb(){qt.set("guide",2),$a(),Su()}Fl.querySelector(".big").onclick=Kb;function Mu(){we("#bHelp").hidden=!1,qt.get("guide",0)<2?jb():Su()}async function Su(){if(!un)return;try{vu=await _p({name:un})}catch{return}let i=vu.filter(e=>!e.opened).length;we("#dot").hidden=!i,we("#dot").textContent=i||"",i&&xu()&&kn(`有 ${i} 封写给你的专属信，点“我的信”去拆`,4600)}function Sp(i,e,t,n,s){let r=document.createElement("div"),a=document.createElement("img"),o=document.createElement("div"),l=document.createElement("h3"),c=document.createElement("p"),h=document.createElement("button");return r.className="row",a.src=i,a.alt="",l.textContent=e,c.textContent=t,o.append(l,c),h.type="button",h.className="btn",h.textContent=n,h.onclick=s,r.append(a,o,h),r}async function sw(){if(xt)return;if(!un)return yu();let i=gu.querySelector(".rows");we("#mailH").textContent=`${un}的信`;let e=(n=[])=>{let s=[Sp("img/letter.webp","圣诞邮局写给你的","一封圣诞祝福，随时能再看","打开",nw),...vu.map(o=>Sp("img/waxseal.webp","写给你的专属信",(o.opened?"拆过了。":"")+(o.hint?`提示：${o.hint}`:"要对暗号才能拆"),"拆开",()=>Jb(o)))],r=Rl.list().slice().reverse();if(r.length){let o=document.createElement("h4");o.textContent="我寄出的专属信",s.push(o,...r.map(l=>Sp("img/quill.webp",`写给${l.to}`,n.includes(l.id)?"ta已经拆开看了":`${Tp(l.at)} 寄出，还没拆`,"复制链接",()=>Zb(l))))}let a=document.createElement("button");a.type="button",a.className="swap",a.textContent="不是我，换个名字",a.onclick=()=>{$a(!1),Rs(!1),yu()},i.replaceChildren(...s,a)};e(),kl(gu,we("#bMine")),await Su();let t=await Cb();gu.hidden||e(t)}var Yb=null;function Jb(i){Yb=i,we("#lockH").textContent=`给${i.to}的专属信`,Ji.querySelector(".hint").textContent=i.hint?`提示：${i.hint}`:"请输入写信人和你约定的暗号",we("#key").value="",bi(Ji),kl(Ji,we("#bMine")),we("#key").focus({preventScroll:!0})}we("#key").addEventListener("input",()=>bi(Ji));Ji.addEventListener("submit",async i=>{if(i.preventDefault(),xt)return;let e=we("#key").value,t=Ji.querySelector("[type=submit]");if(Qi(e).length<2)return bi(Ji,"先写下暗号"),we("#key").focus();xt=!0,t.disabled=!0;let n;try{n=await Rb(Yb.id,e)}catch(r){bi(Ji,r.message),Ii||Ji.animate([0,-9,8,-6,4,0].map(a=>({transform:`translateX(${a}px)`})),{duration:380}),xt=!1,we("#key").select();return}finally{t.disabled=!1}we("#key").blur(),un||(un=vi(n.to,ln.name),qt.set("name",un)),history.replaceState(null,"",location.pathname+location.search+(Dl?location.hash:"")),$a(!1),Rs(!1),n={...n,priv:!0,hello:`${n.to}：`,from:n.from||"没有署名"},await Ob(n,`${n.to} 亲启`);let s=[["给ta回一封",()=>Di(!0).then(()=>{qt.set("draft",{...qt.get("draft",{}),w:"one",o:n.from.length<=ln.from?n.from:""}),_u("one")})]];Dl&&s.push(["拿掉这封",async()=>{try{await vp(n.id,Dl),kn("已经拿掉，谁都拆不开了"),Di()}catch(r){kn(r.message)}}]),wp([["存成图片",Dp],["收好这封信",Di,!0]],s),xt=!1});async function rw(i){let e=[];try{e=await _p({id:i})}catch(t){kn(t.message)}if(e[0])return Jb(e[0]);kn("这封信不在邮局了",4200),un?(gi.hidden=!1,Mu()):pi.hidden=!1}var aw=i=>location.href.split("#")[0].replace(/\?debug$/,"")+"#xin="+i.id;async function Zb(i){let e=`我在圣诞邮局给 ${i.to} 留了一封信，对上暗号才能拆：${aw(i)}`,t=!1;try{await navigator.clipboard.writeText(e),t=!0}catch{}if(!t){let n=document.createElement("textarea");n.value=e,n.style.cssText="position:fixed;top:0;opacity:0",n.readOnly=!0,(Ol.find(s=>!s.hidden)||document.body).append(n),n.select(),n.setSelectionRange(0,e.length);try{t=document.execCommand("copy")}catch{t=!1}n.remove()}kn(t?"复制好了，可以发给ta了":"没复制成，让ta来邮局写下名字也能收到",3600)}function ow(i){we("#sentH").textContent=`给${i.to}的信封好了`,bu.querySelector(".how").textContent=`把链接发给ta，或者让ta来邮局写下“${i.to}”，都能收到。请另外把暗号告诉ta。暗号忘了就打不开了，请记好。`;let e=bu.querySelector(".big");e.onclick=()=>Zb(i),kl(bu,we("#bWrite")),e.focus({preventScroll:!0})}if(!Ii&&matchMedia("(hover: hover)").matches){let i=[...gi.querySelectorAll("button")];gi.addEventListener("pointermove",e=>{for(let t of i){let n=t.getBoundingClientRect(),s=Math.abs(e.clientX-n.left-n.width/2);t.style.setProperty("--up",Math.max(0,1-s/150).toFixed(3))}}),gi.addEventListener("pointerleave",()=>i.forEach(e=>e.style.setProperty("--up",0)))}var Cl=null;async function Dp(){if(xt)return;xt=!0;let i=we("#photo");try{let e=await xb({...Qs,ink:$i(Qs).ink,src:$i(Qs).big,pic:$i(Qs).back,day:Tp(Qs.at)});Cl&&URL.revokeObjectURL(Cl),Cl=URL.createObjectURL(e),i.querySelector("img").src=Cl;let t=matchMedia("(pointer: coarse)").matches;i.querySelector("p").textContent=t?"长按图片，保存或发给朋友":"";let n=i.querySelector("a");n.href=Cl,n.hidden=t,i.hidden=!1,i.querySelector("button").focus()}catch(e){console.error(e),kn("图片没做出来，再试一次")}xt=!1}we("#photo button").onclick=()=>{we("#photo").hidden=!0};we("#bMine").onclick=sw;we("#bPick").onclick=zb;we("#bWrite").onclick=()=>_u();we("#bHelp").onclick=jb;var xu=()=>!xt&&!gi.hidden&&!Rn.contains("reading")&&!Rn.contains("writing");addEventListener("hashchange",()=>{/^#(xin|guan)=/.test(location.hash)&&location.reload()});var $b=()=>{Ol.some(i=>!i.hidden)?Fl.hidden?$a():Kb():Ya.hidden||Di()};Ka.onclick=$b;addEventListener("keydown",i=>{i.key==="Escape"&&(we("#photo").hidden?$b():we("#photo").hidden=!0)});var bt;try{bt=new du(we("#stage"),{card:d=>xu()&&Gb(er.find(p=>p.id===d.id)||d),mailbox:()=>xu()&&_u(),gift:()=>{if(!xu())return null;let d=er.filter(p=>!p.own);return d.find(Ep)||d[Math.floor(Math.random()*d.length)]||null}});let i=we("#load"),e=we("#loadLine"),t=we("#spark"),n=e.getTotalLength(),s=[...i.querySelectorAll("[data-at]")],r=performance.now(),a=(d,p)=>document.fonts.load(d,p).catch(()=>{}),o=0,l=0,c=Promise.all([a('60px "Card Brush"',"圣诞邮局"),a('40px "Card Script"',"Merry Christmas"),a('20px "Card Hand"',"正在加载请稍等写下名字收一封圣诞贺卡")]);c.then(()=>i.classList.add("fonts")),Promise.all([Ir("img/light-window.webp"),Ir("img/light-branch.webp")]).then(()=>i.classList.add("lit"));let h=()=>{o+=Math.min(.022,Math.max(0,(l-o)*.14)),l===1&&o>.985&&(o=1),e.style.strokeDashoffset=1-o;{let d=e.getPointAtLength(n*o);t.setAttribute("transform",`translate(${d.x.toFixed(1)} ${d.y.toFixed(1)})`),i.style.setProperty("--p",o.toFixed(3))}for(let d of s)d.classList.toggle("on",o>=+d.dataset.at);o<1&&requestAnimationFrame(h)};h();let u=setTimeout(()=>{we("#loadText").textContent="网络有点慢，还在加载"},13e3),f=(d,p)=>Promise.race([d,new Promise(b=>setTimeout(b,p))]);for(await f(Bb(),5e3),await Promise.all([bt.load(d=>{l=Math.max(l,d*.98)}),f(c,9e3),...["paper","letter","quill","bauble","shelf","waxseal","foil-corner","emboss-flake"].map(d=>Ir(`img/${d}.webp`)),jt(2600-(performance.now()-r))]),l=1,clearTimeout(u);o<1;)await new Promise(d=>setTimeout(d,40));if(Ii)i.classList.add("look");else{i.classList.add("done","glow"),await jt(620),i.classList.add("post"),await jt(1050),i.classList.add("look"),await jt(850);let d=i.querySelector(".stamp");i.style.setProperty("--zoom",(Math.max(innerWidth/d.offsetWidth,innerHeight*1.08/d.offsetHeight)*1.12).toFixed(2)),i.classList.add("zoom"),bt.go("home"),await jt(1500)}Rn.remove("loading"),bt.go("home"),await jt(700),un=qt.get("name",""),Pb?await rw(Pb):un?(gi.hidden=!1,kn(`${un}，欢迎回来`),Mu()):pi.hidden=!1}catch(i){console.error(i),we("#load").classList.add("fonts"),we("#loadText").textContent="这个浏览器打不开，换一个试试"}
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
