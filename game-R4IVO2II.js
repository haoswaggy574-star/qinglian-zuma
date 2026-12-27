(()=>{function fh(r){let e=innerWidth,t=innerHeight,i=Math.min(devicePixelRatio,2);r.width=e*i,r.height=t*i;let n=r.getContext("2d");n.scale(i,i);let s=873,a=()=>(s=s*16807%2147483647)/2147483647,o=e/t<1.17,l=o?t*.425:t*.73,c=o?e*.68:e*.755,h=Math.min(e/(o?610:1090),t/(o?990:560));function d(y,x){n.fillStyle=x,n.fill(new Path2D(y))}function u(y,x,E,b,R){n.fillStyle=R,n.beginPath(),n.ellipse(y,x,E,b,0,0,Math.PI*2),n.fill()}function p(y,x,E,b){let R=n.createLinearGradient(0,y,0,x);return R.addColorStop(0,E),R.addColorStop(1,b),R}n.fillStyle=p(0,l,"#e1ddc9","#faf4e1"),n.fillRect(0,0,e,t),u(c-116*h,l-245*h,53*h,53*h,"#b65539");for(let y=0;y<4;y++){let x=["#6f877b70","#53726999","#30544eb3","#153e39dd"][y];n.beginPath(),n.moveTo(0,l);let E=0;for(let b=0;b<e+2;b++){let R=(b-c)/h;E=E*.89+a()*3-1.42;let U=(125+55*Math.sin(.012*R+y*2)+28*Math.sin(.04*R+y)+9*Math.sin(.104*R)+4*Math.cos(.31*R))*(1-y*.18)+Math.max(0,R)*.42+72-36*y+E;n.lineTo(b,l-U*h)}n.lineTo(e,l),n.fillStyle=p(l-(260-y*48)*h,l,x,"#b5c5b800"),n.fill()}n.fillStyle=p(l,t,"#c7d2c3","#75998e"),n.fillRect(0,l,e,t-l);for(let y=0;y<650;y++)n.fillStyle=y%3?"#fff9de44":"#234f4422",n.fillRect(e*a(),l+a()*(t-l),h*(3+55*a()),a()*1.3);n.save(),n.translate(c,l),n.scale(h,h);let m="#153934";function v(y,x,E){n.save(),n.translate(y,x),n.scale(E,E),d("M-7 0Q15 -51 -2 -92L-13 -145Q-7 -95 1 -82Q-3 -38 -19 0Z",m);for(let b=0;b<10;b++){let R=(b%2?1:-1)*(65-b*5),I=-62-b*10;d("M0 "+(I+29)+" Q"+R+" "+(I+16)+" "+R+" "+I+" Q"+R+" "+(I+11)+" 0 "+(I+22),m);for(let U=0;U<150;U++){let P=(a()-.5)*(75-b*3);u(R+P,I+P*P*.009-16*a(),a()*6+1,a()*3+1,U%3?"#153934bf":"#2c5146a1")}}n.restore()}function f(){d("M-83 -92Q-48 -77 -4 -122L0 -143L4 -122Q50 -76 83 -92L66 -76Q0 -64 -66 -76Z",m),n.fillStyle=m;for(let y of[-52,-34,29,47])n.fillRect(y,-78,5,64);for(let y of[-71,-68,-35,-22,-19])n.fillRect(-60,y,120,2);for(let y=-54;y<55;y+=8)n.fillRect(y,-35,1.5,15);for(let y of[-63,63])u(y,-64,4,7,"#ad462b");d("M-70 -20H70L83 -7H-83Z",m)}function g(){for(let y=0;y<250;y++){let x=a()*390-105;u(x,-a()*(x>70?36:14),a()*27,a()*8,m)}v(130,-12,1.38),v(-88,-5,.5),f(),d("M-89 -10 Q-163 -80 -252 -2 L-233 -1 Q-163 -64 -108 -4Z",m);for(let y=0;y<=16;y++){let x=y/16;n.fillStyle=m,n.fillRect(-250+x*160,-13-140*x*(1-x),2.2,12)}}n.save(),n.scale(1,-.66),n.globalAlpha=.16,g(),n.restore(),g();for(let y=0;y<160;y++)n.fillStyle="#ced8c8a8",n.fillRect(-250+a()*490,3+a()*96,4+a()*60,1.3);for(let y=0;y<6;y++)n.save(),n.translate(-270+y*23,-225+Math.sin(y)*18-y*5),n.scale(.65+a(),.8),d("M-10 -4Q-4 -5 0 0Q4 -7 12 -7Q4 -5 0 3Z",m),n.restore();n.restore();let _=n.createLinearGradient(0,0,o?0:e,o?t:0);_.addColorStop(0,o?"#f4efdc00":"#f6f0dc"),_.addColorStop(o?.43:.32,o?"#f4efdc00":"#f6f0dcf5"),_.addColorStop(o?.61:.625,o?"#f4efdc":"#f6f0dc00"),n.fillStyle=_,n.fillRect(0,0,e,t);for(let y=0;y<e*t*.08;y++)n.fillStyle=a()>.5?"#46290813":"#ffffff29",n.fillRect(a()*e,a()*t,1,1)}function mh({title:r="\u7B2C 1 \u5173 \xB7 \u9752\u83B2\u521D\u6C60",subtitle:e="\u6C5F\u5357\u5EAD\u9662 \xB7 \u56DB\u65F6\u96C5\u96C6",score:t=0,stars:i=3,maxCombo:n=1,bestScore:s=0,difficultyLabel:a="\u7ECF\u5178",dailyStreak:o=0,isDaily:l=!1}){let d=document.createElement("canvas");d.width=1080,d.height=1620;let u=d.getContext("2d"),p=419,m=()=>(p=p*16807%2147483647)/2147483647,v=u.createLinearGradient(0,0,0,1620);v.addColorStop(0,"#E8E3CF"),v.addColorStop(.45,"#F8F3E1"),v.addColorStop(1,"#EFE8D2"),u.fillStyle=v,u.fillRect(0,0,1080,1620);for(let I=0;I<18e3;I++)u.fillStyle=m()>.5?"rgba(92, 68, 36, 0.045)":"rgba(255, 255, 255, 0.16)",u.fillRect(m()*1080,m()*1620,2,2);let f=640;u.fillStyle="#B85136",u.beginPath(),u.arc(690,315,92,0,Math.PI*2),u.fill();let g=["#7D938866","#58766C88","#335850A8","#19413BD0"];for(let I=0;I<g.length;I++){u.beginPath(),u.moveTo(0,f);let U=0;for(let F=0;F<=1080;F+=4){U=U*.88+(m()-.5)*4;let B=145+62*Math.sin(F*.009+I*2.1)+34*Math.sin(F*.025+I)+12*Math.cos(F*.06),W=f-(B*(1-I*.17)+95-I*46+U);u.lineTo(F,W)}u.lineTo(1080,f);let P=u.createLinearGradient(0,f-340,0,f);P.addColorStop(0,g[I]),P.addColorStop(1,"rgba(181, 197, 184, 0)"),u.fillStyle=P,u.fill()}let _=u.createLinearGradient(0,f,0,f+230);_.addColorStop(0,"#C5D1C2"),_.addColorStop(.55,"#D8DEC9"),_.addColorStop(1,"rgba(248, 243, 225, 0)"),u.fillStyle=_,u.fillRect(0,f,1080,230);for(let I=0;I<240;I++)u.fillStyle=I%2?"rgba(255,250,230,0.45)":"rgba(26,64,56,0.12)",u.fillRect(m()*1080,f+m()*170,24+m()*90,2);u.save(),u.translate(770,f);let y=()=>{let I="#153A34";u.fillStyle=I,u.beginPath(),u.ellipse(0,0,175,16,0,Math.PI,0),u.fill(),u.fill(new Path2D("M-112 -118 Q-65 -98 -6 -160 L0 -188 L6 -160 Q65 -98 112 -118 L88 -96 Q0 -80 -88 -96 Z"));for(let U of[-68,-42,36,62])u.fillRect(U,-98,7,82);u.fillRect(-78,-42,156,4),u.fillRect(-78,-22,156,4),u.fillStyle="#B8492E";for(let U of[-84,84])u.beginPath(),u.ellipse(U,-80,6,10,0,0,Math.PI*2),u.fill();u.fillStyle=I,u.fill(new Path2D("M-118 -12 Q-215 -108 -332 -4 L-308 -2 Q-215 -86 -144 -6 Z"))};u.save(),u.scale(1,-.58),u.globalAlpha=.16,y(),u.restore(),y(),u.restore(),u.strokeStyle="rgba(155, 128, 78, 0.55)",u.lineWidth=3,u.strokeRect(46,46,988,1528),u.strokeStyle="rgba(155, 128, 78, 0.28)",u.lineWidth=1.5,u.strokeRect(58,58,964,1504),u.textAlign="center",u.fillStyle="#7C6746",u.font='500 32px "Songti SC", "STSong", serif',u.fillText(e,1080/2,150),u.fillStyle="#153B32",u.font='600 112px "STKaiti", "Kaiti SC", "Songti SC", serif',u.fillText("\u9752\u83B2\u7389\u73E0",1080/2-22,275),u.fillStyle="#A6442E",u.fillRect(1080/2+230,185,48,84),u.strokeStyle="#F7EBD8",u.lineWidth=2,u.strokeRect(1080/2+235,190,38,74),u.fillStyle="#FFF4DB",u.font='600 28px "Songti SC", serif',u.fillText("\u6E05",1080/2+254,222),u.fillText("\u8D4F",1080/2+254,254);let x=760;u.fillStyle="rgba(252, 249, 238, 0.88)",u.strokeStyle="rgba(170, 146, 98, 0.6)",u.lineWidth=2.5,u.beginPath(),u.roundRect(110,x,860,620,22),u.fill(),u.stroke();let E=l?`\u6BCF\u65E5\u4E00\u5C40 \xB7 ${a}`:`\u5EAD\u9662\u95EF\u5173 \xB7 ${a}`;u.fillStyle="#183F37",u.beginPath(),u.roundRect(1080/2-170,x+46,340,56,28),u.fill(),u.fillStyle="#FFF4DC",u.font='500 28px "Songti SC", sans-serif',u.fillText(E,1080/2,x+84),u.fillStyle="#1C3F37",u.font='600 50px "Songti SC", serif',u.fillText(r,1080/2,x+178);let b=[0,1,2].map(I=>I<i?"\u2605":"\u2606").join("   ");u.fillStyle="#C98A2E",u.font="600 66px Georgia, serif",u.fillText(b,1080/2,x+272),u.fillStyle="#153B32",u.font="600 132px Georgia, serif",u.fillText(String(t),1080/2,x+412),u.strokeStyle="rgba(155, 128, 78, 0.35)",u.lineWidth=2,u.beginPath(),u.moveTo(200,x+468),u.lineTo(880,x+468),u.stroke();let R=l&&o>0?`\u6700\u9AD8\u8FDE\u6D88 \xD7${Math.max(1,n)}\u3000\uFF5C\u3000\u5DF2\u8FDE\u7EED\u6E38\u56ED ${o} \u5929`:`\u6700\u9AD8\u8FDE\u6D88 \xD7${Math.max(1,n)}\u3000\uFF5C\u3000\u5386\u53F2\u6700\u4F73 ${s}`;return u.fillStyle="#6D5C43",u.font='500 32px "Songti SC", sans-serif',u.fillText(R,1080/2,x+540),u.fillStyle="#384B44",u.font='500 30px "Songti SC", "STSong", serif',u.fillText("\u521B\u4F5C\u8005 \xB7 \u90DD\u715C\u4F3D",1080/2-22,1490),u.fillStyle="#A6442E",u.fillRect(1080/2+116,1464,32,32),u.fillStyle="#FFF4DB",u.font='600 18px "Songti SC", serif',u.fillText("\u5370",1080/2+132,1487),u.fillStyle="#85765E",u.font='400 24px "Songti SC", serif',u.fillText("\u9752\u83B2\u7389\u73E0\u3000\uFF0F\u3000\u6C5F\u5357\u6C34\u4E61\u5EAD\u9662",1080/2,1536),d.toDataURL("image/png")}var ku=2;var nc=0,sc=1,un=2;var Hu=2;var Qi=100,Cd=101,Id=102;var Pd=200,Ld=201,Dd=202,Ud=203,Do=204,Uo=205,Nd=206,Fd=207,Od=208,Bd=209,zd=210,kd=211,Hd=212,Gd=213,Vd=214,Wd=0,jd=1,Xd=2,qd=3,Yd=4,Zd=5,Kd=6,Jd=7;var Gu=4;var gh="attached",$d="detached",Vu=300,zn=301,kn=302,No=303,Fo=304,wa=306,It=1e3,ri=1001,Ls=1002,Ct=1003,rc=1004;var Un=1005;var Tt=1006,As=1007;var mi=1008;var Ni=1009,Wu=1010,ju=1011,Ds=1012,ac=1013,en=1014,$t=1015,$s=1016,oc=1017,lc=1018,Hn=1020,Xu=35902,qu=1021,Yu=1022,Qt=1023,Zu=1024,Ku=1025,Us=1026,Gn=1027,cc=1028,hc=1029,Ju=1030,uc=1031;var dc=1033,Vr=33776,Wr=33777,jr=33778,Xr=33779,Oo=35840,Bo=35841,zo=35842,ko=35843,Ho=36196,Go=37492,Vo=37496,Wo=37808,jo=37809,Xo=37810,qo=37811,Yo=37812,Zo=37813,Ko=37814,Jo=37815,$o=37816,Qo=37817,el=37818,tl=37819,il=37820,nl=37821,qr=36492,sl=36494,rl=36495,$u=36283,al=36284,ol=36285,ll=36286;var Vn=2300,Wn=2301,Ya=2302,vh=2400,_h=2401,yh=2402;var Qu=0,Ea=1,Qs=2;var Dn="",Je="srgb",wt="srgb-linear",Aa="linear",We="srgb";var mn=7680;var Qd=512,ep=513,tp=514,ip=515,np=516,sp=517,rp=518,ap=519,cl=35044;var xh="300 es",jn=2e3,Yr=2001,Fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let n=i.indexOf(t);n!==-1&&i.splice(n,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let n=0,s=i.length;n<s;n++)i[n].call(this,e);e.target=null}}},bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mh=1234567,Fn=Math.PI/180,Xn=180/Math.PI;function kt(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(bt[255&r]+bt[r>>8&255]+bt[r>>16&255]+bt[r>>24&255]+"-"+bt[255&e]+bt[e>>8&255]+"-"+bt[e>>16&15|64]+bt[e>>24&255]+"-"+bt[63&t|128]+bt[t>>8&255]+"-"+bt[t>>16&255]+bt[t>>24&255]+bt[255&i]+bt[i>>8&255]+bt[i>>16&255]+bt[i>>24&255]).toLowerCase()}function ct(r,e,t){return Math.max(e,Math.min(t,r))}function hl(r,e){return(r%e+e)%e}function Rs(r,e,t){return(1-t)*r+t*e}function Jt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ve(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var er={DEG2RAD:Fn,RAD2DEG:Xn,generateUUID:kt,clamp:ct,euclideanModulo:hl,mapLinear:function(r,e,t,i,n){return i+(r-e)*(n-i)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:Rs,damp:function(r,e,t,i){return Rs(r,e,1-Math.exp(-t*i))},pingpong:function(r,e=1){return e-Math.abs(hl(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(Mh=r);let e=Mh+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*Fn},radToDeg:function(r){return r*Xn},isPowerOfTwo:function(r){return!(r&r-1)&&r!==0},ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:function(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))},setQuaternionFromProperEuler:function(r,e,t,i,n){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),h=a((e+i)/2),d=s((e-i)/2),u=a((e-i)/2),p=s((i-e)/2),m=a((i-e)/2);switch(n){case"XYX":r.set(o*h,l*d,l*u,o*c);break;case"YZY":r.set(l*u,o*h,l*d,o*c);break;case"ZXZ":r.set(l*d,l*u,o*h,o*c);break;case"XZX":r.set(o*h,l*m,l*p,o*c);break;case"YXY":r.set(l*p,o*h,l*m,o*c);break;case"ZYZ":r.set(l*m,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}},normalize:Ve,denormalize:Jt},ne=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*n+e.x,this.y=s*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Re=class r{constructor(e,t,i,n,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c)}set(e,t,i,n,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],p=i[5],m=i[8],v=n[0],f=n[3],g=n[6],_=n[1],y=n[4],x=n[7],E=n[2],b=n[5],R=n[8];return s[0]=a*v+o*_+l*E,s[3]=a*f+o*y+l*b,s[6]=a*g+o*x+l*R,s[1]=c*v+h*_+d*E,s[4]=c*f+h*y+d*b,s[7]=c*g+h*x+d*R,s[2]=u*v+p*_+m*E,s[5]=u*f+p*y+m*b,s[8]=u*g+p*x+m*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+n*s*c-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*s,p=c*s-a*l,m=t*d+i*u+n*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=d*v,e[1]=(n*c-h*i)*v,e[2]=(o*i-n*a)*v,e[3]=u*v,e[4]=(h*t-n*l)*v,e[5]=(n*s-o*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Za.makeScale(e,t)),this}rotate(e){return this.premultiply(Za.makeRotation(-e)),this}translate(e,t){return this.premultiply(Za.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Za=new Re;function ed(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Ns(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function op(){let r=Ns("canvas");return r.style.display="block",r}var bh={};function Es(r){r in bh||(bh[r]=!0,console.warn(r))}var Oe={enabled:!0,workingColorSpace:wt,spaces:{},convert:function(r,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===We&&(r.r=gi(r.r),r.g=gi(r.g),r.b=gi(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===We&&(r.r=On(r.r),r.g=On(r.g),r.b=On(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Dn?Aa:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function gi(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function On(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var Sh=[.64,.33,.3,.6,.15,.06],Th=[.2126,.7152,.0722],wh=[.3127,.329],Eh=new Re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ah=new Re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),gn;Oe.define({[wt]:{primaries:Sh,whitePoint:wh,transfer:Aa,toXYZ:Eh,fromXYZ:Ah,luminanceCoefficients:Th,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:Sh,whitePoint:wh,transfer:We,toXYZ:Eh,fromXYZ:Ah,luminanceCoefficients:Th,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}});var ul=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{gn===void 0&&(gn=Ns("canvas")),gn.width=e.width,gn.height=e.height;let i=gn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=gn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Ns("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=255*gi(s[a]/255);return i.putImageData(n,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*gi(t[i]/255)):t[i]=gi(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},lp=0,Zr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=kt(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(Ka(n[a].image)):s.push(Ka(n[a]))}else s=Ka(n);i.url=s}return t||(e.images[this.uuid]=i),i}};function Ka(r){return typeof HTMLImageElement!="undefined"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&r instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&r instanceof ImageBitmap?ul.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var cp=0,gt=class r extends Fi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=1001,n=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=kt(),this.name="",this.source=new Zr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case It:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case Ls:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case It:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case Ls:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gt.DEFAULT_IMAGE=null,gt.DEFAULT_MAPPING=Vu,gt.DEFAULT_ANISOTROPY=1;var He=class r{constructor(e=0,t=0,i=0,n=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],m=l[9],v=l[2],f=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(m+f)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,x=(p+1)/2,E=(g+1)/2,b=(h+u)/4,R=(d+v)/4,I=(m+f)/4;return y>x&&y>E?y<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(y),n=b/i,s=R/i):x>E?x<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(x),i=b/n,s=I/n):E<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(E),i=R/s,n=I/s),this.set(i,n,s,t),this}let _=Math.sqrt((f-m)*(f-m)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(f-m)/_,this.y=(d-v)/_,this.z=(u-h)/_,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dl=class extends Fi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new He(0,0,e,t),this.scissorTest=!1,this.viewport=new He(0,0,e,t);let n={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new gt(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,n=e.textures.length;i<n;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Zr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends dl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Kr=class extends gt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var pl=class extends gt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Ct,this.minFilter=Ct,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ot=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],u=s[a+0],p=s[a+1],m=s[a+2],v=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=d);if(o===1)return e[t+0]=u,e[t+1]=p,e[t+2]=m,void(e[t+3]=v);if(d!==v||l!==u||c!==p||h!==m){let f=1-o,g=l*u+c*p+h*m+d*v,_=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){let E=Math.sqrt(y),b=Math.atan2(E,g*_);f=Math.sin(f*b)/E,o=Math.sin(o*b)/E}let x=o*_;if(l=l*f+u*x,c=c*f+p*x,h=h*f+m*x,d=d*f+v*x,f===1-o){let E=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=E,c*=E,h*=E,d*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,n,s,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=s[a],u=s[a+1],p=s[a+2],m=s[a+3];return e[t]=o*m+h*d+l*p-c*u,e[t+1]=l*m+h*u+c*d-o*p,e[t+2]=c*m+h*p+o*u-l*d,e[t+3]=h*m-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),d=o(s/2),u=l(i/2),p=l(n/2),m=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*p*m,this._y=c*p*d-u*h*m,this._z=c*h*m+u*p*d,this._w=c*h*d-u*p*m;break;case"YXZ":this._x=u*h*d+c*p*m,this._y=c*p*d-u*h*m,this._z=c*h*m-u*p*d,this._w=c*h*d+u*p*m;break;case"ZXY":this._x=u*h*d-c*p*m,this._y=c*p*d+u*h*m,this._z=c*h*m+u*p*d,this._w=c*h*d-u*p*m;break;case"ZYX":this._x=u*h*d-c*p*m,this._y=c*p*d+u*h*m,this._z=c*h*m-u*p*d,this._w=c*h*d+u*p*m;break;case"YZX":this._x=u*h*d+c*p*m,this._y=c*p*d+u*h*m,this._z=c*h*m-u*p*d,this._w=c*h*d-u*p*m;break;case"XZY":this._x=u*h*d-c*p*m,this._y=c*p*d-u*h*m,this._z=c*h*m+u*p*d,this._w=c*h*d+u*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-n)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(s+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(s-c)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-n)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+n*c-s*l,this._y=n*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+n*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*n+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=n*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},S=class r{constructor(e=0,t=0,i=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),h=2*(o*t-s*n),d=2*(s*i-a*t);return this.x=t+l*c+a*d-o*h,this.y=i+l*h+o*c-s*d,this.z=n+l*d+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ja.copy(this).projectOnVector(e),this.sub(Ja)}reflect(e){return this.sub(Ja.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ja=new S,Rh=new Ot,Pt=class{constructor(e=new S(1/0,1/0,1/0),t=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Yt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Yt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Yt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Yt):Yt.fromBufferAttribute(s,a),Yt.applyMatrix4(e.matrixWorld),this.expandByPoint(Yt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),or.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),or.copy(i.boundingBox)),or.applyMatrix4(e.matrixWorld),this.union(or)}let n=e.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yt),Yt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ps),lr.subVectors(this.max,ps),vn.subVectors(e.a,ps),_n.subVectors(e.b,ps),yn.subVectors(e.c,ps),wi.subVectors(_n,vn),Ei.subVectors(yn,_n),Xi.subVectors(vn,yn);let t=[0,-wi.z,wi.y,0,-Ei.z,Ei.y,0,-Xi.z,Xi.y,wi.z,0,-wi.x,Ei.z,0,-Ei.x,Xi.z,0,-Xi.x,-wi.y,wi.x,0,-Ei.y,Ei.x,0,-Xi.y,Xi.x,0];return!!$a(t,vn,_n,yn,lr)&&(t=[1,0,0,0,1,0,0,0,1],!!$a(t,vn,_n,yn,lr)&&(cr.crossVectors(wi,Ei),t=[cr.x,cr.y,cr.z],$a(t,vn,_n,yn,lr)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Yt).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},li=[new S,new S,new S,new S,new S,new S,new S,new S],Yt=new S,or=new Pt,vn=new S,_n=new S,yn=new S,wi=new S,Ei=new S,Xi=new S,ps=new S,lr=new S,cr=new S,qi=new S;function $a(r,e,t,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){qi.fromArray(r,s);let o=n.x*Math.abs(qi.x)+n.y*Math.abs(qi.y)+n.z*Math.abs(qi.z),l=e.dot(qi),c=t.dot(qi),h=i.dot(qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var hp=new Pt,fs=new S,Qa=new S,Lt=class{constructor(e=new S,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):hp.setFromPoints(e).getCenter(i);let n=0;for(let s=0,a=e.length;s<a;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fs.subVectors(e,this.center);let t=fs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=.5*(i-this.radius);this.center.addScaledVector(fs,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fs.copy(e.center).add(Qa)),this.expandByPoint(fs.copy(e.center).sub(Qa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ci=new S,eo=new S,hr=new S,Ai=new S,to=new S,ur=new S,io=new S,tn=class{constructor(e=new S,t=new S(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){eo.copy(e).add(t).multiplyScalar(.5),hr.copy(t).sub(e).normalize(),Ai.copy(this.origin).sub(eo);let s=.5*e.distanceTo(t),a=-this.direction.dot(hr),o=Ai.dot(this.direction),l=-Ai.dot(hr),c=Ai.lengthSq(),h=Math.abs(1-a*a),d,u,p,m;if(h>0)if(d=a*l-o,u=a*o-l,m=s*h,d>=0)if(u>=-m)if(u<=m){let v=1/h;d*=v,u*=v,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(eo).addScaledVector(hr,u),p}intersectSphere(e,t){ci.subVectors(e.center,this.origin);let i=ci.dot(this.direction),n=ci.dot(ci)-i*i,s=e.radius*e.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,n=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,n=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||s>n?null:((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>n?null:((o>i||i!=i)&&(i=o),(l<n||n!=n)&&(n=l),n<0?null:this.at(i>=0?i:n,t)))}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,i,n,s){to.subVectors(t,e),ur.subVectors(i,e),io.crossVectors(to,ur);let a,o=this.direction.dot(io);if(o>0){if(n)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Ai.subVectors(this.origin,e);let l=a*this.direction.dot(ur.crossVectors(Ai,ur));if(l<0)return null;let c=a*this.direction.dot(to.cross(Ai));if(c<0||l+c>o)return null;let h=-a*Ai.dot(io);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Me=class r{constructor(e,t,i,n,s,a,o,l,c,h,d,u,p,m,v,f){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c,h,d,u,p,m,v,f)}set(e,t,i,n,s,a,o,l,c,h,d,u,p,m,v,f){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=n,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=p,g[7]=m,g[11]=v,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/xn.setFromMatrixColumn(e,0).length(),s=1/xn.setFromMatrixColumn(e,1).length(),a=1/xn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=a*h,p=a*d,m=o*h,v=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+m*c,t[5]=u-v*c,t[9]=-o*l,t[2]=v-u*c,t[6]=m+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,m=c*h,v=c*d;t[0]=u+v*o,t[4]=m*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-m,t[6]=v+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,m=c*h,v=c*d;t[0]=u-v*o,t[4]=-a*d,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*h,t[9]=v-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,p=a*d,m=o*h,v=o*d;t[0]=l*h,t[4]=m*c-p,t[8]=u*c+v,t[1]=l*d,t[5]=v*c+u,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,m=o*l,v=o*c;t[0]=l*h,t[4]=v-u*d,t[8]=m*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+m,t[10]=u-v*d}else if(e.order==="XZY"){let u=a*l,p=a*c,m=o*l,v=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+v,t[5]=a*h,t[9]=p*d-m,t[2]=m*d-p,t[6]=o*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(up,e,dp)}lookAt(e,t,i){let n=this.elements;return Ut.subVectors(e,t),Ut.lengthSq()===0&&(Ut.z=1),Ut.normalize(),Ri.crossVectors(i,Ut),Ri.lengthSq()===0&&(Math.abs(i.z)===1?Ut.x+=1e-4:Ut.z+=1e-4,Ut.normalize(),Ri.crossVectors(i,Ut)),Ri.normalize(),dr.crossVectors(Ut,Ri),n[0]=Ri.x,n[4]=dr.x,n[8]=Ut.x,n[1]=Ri.y,n[5]=dr.y,n[9]=Ut.y,n[2]=Ri.z,n[6]=dr.z,n[10]=Ut.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],p=i[13],m=i[2],v=i[6],f=i[10],g=i[14],_=i[3],y=i[7],x=i[11],E=i[15],b=n[0],R=n[4],I=n[8],U=n[12],P=n[1],F=n[5],B=n[9],W=n[13],H=n[2],q=n[6],Y=n[10],ie=n[14],ee=n[3],le=n[7],he=n[11],J=n[15];return s[0]=a*b+o*P+l*H+c*ee,s[4]=a*R+o*F+l*q+c*le,s[8]=a*I+o*B+l*Y+c*he,s[12]=a*U+o*W+l*ie+c*J,s[1]=h*b+d*P+u*H+p*ee,s[5]=h*R+d*F+u*q+p*le,s[9]=h*I+d*B+u*Y+p*he,s[13]=h*U+d*W+u*ie+p*J,s[2]=m*b+v*P+f*H+g*ee,s[6]=m*R+v*F+f*q+g*le,s[10]=m*I+v*B+f*Y+g*he,s[14]=m*U+v*W+f*ie+g*J,s[3]=_*b+y*P+x*H+E*ee,s[7]=_*R+y*F+x*q+E*le,s[11]=_*I+y*B+x*Y+E*he,s[15]=_*U+y*W+x*ie+E*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14];return e[3]*(+s*l*d-n*c*d-s*o*u+i*c*u+n*o*p-i*l*p)+e[7]*(+t*l*p-t*c*u+s*a*u-n*a*p+n*c*h-s*l*h)+e[11]*(+t*c*d-t*o*p-s*a*d+i*a*p+s*o*h-i*c*h)+e[15]*(-n*o*h-t*l*d+t*o*u+n*a*d-i*a*u+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],m=e[12],v=e[13],f=e[14],g=e[15],_=d*f*c-v*u*c+v*l*p-o*f*p-d*l*g+o*u*g,y=m*u*c-h*f*c-m*l*p+a*f*p+h*l*g-a*u*g,x=h*v*c-m*d*c+m*o*p-a*v*p-h*o*g+a*d*g,E=m*d*l-h*v*l-m*o*u+a*v*u+h*o*f-a*d*f,b=t*_+i*y+n*x+s*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/b;return e[0]=_*R,e[1]=(v*u*s-d*f*s-v*n*p+i*f*p+d*n*g-i*u*g)*R,e[2]=(o*f*s-v*l*s+v*n*c-i*f*c-o*n*g+i*l*g)*R,e[3]=(d*l*s-o*u*s-d*n*c+i*u*c+o*n*p-i*l*p)*R,e[4]=y*R,e[5]=(h*f*s-m*u*s+m*n*p-t*f*p-h*n*g+t*u*g)*R,e[6]=(m*l*s-a*f*s-m*n*c+t*f*c+a*n*g-t*l*g)*R,e[7]=(a*u*s-h*l*s+h*n*c-t*u*c-a*n*p+t*l*p)*R,e[8]=x*R,e[9]=(m*d*s-h*v*s-m*i*p+t*v*p+h*i*g-t*d*g)*R,e[10]=(a*v*s-m*o*s+m*i*c-t*v*c-a*i*g+t*o*g)*R,e[11]=(h*o*s-a*d*s-h*i*c+t*d*c+a*i*p-t*o*p)*R,e[12]=E*R,e[13]=(h*v*n-m*d*n+m*i*u-t*v*u-h*i*f+t*d*f)*R,e[14]=(m*o*n-a*v*n-m*i*l+t*v*l+a*i*f-t*o*f)*R,e[15]=(a*d*n-h*o*n+h*i*l-t*d*l-a*i*u+t*o*u)*R,this}scale(e){let t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,a){return this.set(1,i,s,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,d=o+o,u=s*c,p=s*h,m=s*d,v=a*h,f=a*d,g=o*d,_=l*c,y=l*h,x=l*d,E=i.x,b=i.y,R=i.z;return n[0]=(1-(v+g))*E,n[1]=(p+x)*E,n[2]=(m-y)*E,n[3]=0,n[4]=(p-x)*b,n[5]=(1-(u+g))*b,n[6]=(f+_)*b,n[7]=0,n[8]=(m+y)*R,n[9]=(f-_)*R,n[10]=(1-(u+v))*R,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,s=xn.set(n[0],n[1],n[2]).length(),a=xn.set(n[4],n[5],n[6]).length(),o=xn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),e.x=n[12],e.y=n[13],e.z=n[14],Zt.copy(this);let l=1/s,c=1/a,h=1/o;return Zt.elements[0]*=l,Zt.elements[1]*=l,Zt.elements[2]*=l,Zt.elements[4]*=c,Zt.elements[5]*=c,Zt.elements[6]*=c,Zt.elements[8]*=h,Zt.elements[9]*=h,Zt.elements[10]*=h,t.setFromRotationMatrix(Zt),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,n,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(i-n),d=(t+e)/(t-e),u=(i+n)/(i-n),p,m;if(o===jn)p=-(a+s)/(a-s),m=-2*a*s/(a-s);else{if(o!==Yr)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),m=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-n),d=1/(a-s),u=(t+e)*c,p=(i+n)*h,m,v;if(o===jn)m=(a+s)*d,v=-2*d;else{if(o!==Yr)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=s*d,v=-1*d}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},xn=new S,Zt=new Me,up=new S(0,0,0),dp=new S(1,1,1),Ri=new S,dr=new S,Ut=new S,Ch=new Me,Ih=new Ot,ai=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ch.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ch,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ih.setFromEuler(this),this.setFromQuaternion(Ih,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var Fs=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},pp=0,Ph=new S,Mn=new Ot,hi=new Me,pr=new S,ms=new S,fp=new S,mp=new Ot,Lh=new S(1,0,0),Dh=new S(0,1,0),Uh=new S(0,0,1),Nh={type:"added"},gp={type:"removed"},bn={type:"childadded",child:null},no={type:"childremoved",child:null},Ze=class r extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=kt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new S,t=new ai,i=new Ot,n=new S(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Me},normalMatrix:{value:new Re}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mn.setFromAxisAngle(e,t),this.quaternion.multiply(Mn),this}rotateOnWorldAxis(e,t){return Mn.setFromAxisAngle(e,t),this.quaternion.premultiply(Mn),this}rotateX(e){return this.rotateOnAxis(Lh,e)}rotateY(e){return this.rotateOnAxis(Dh,e)}rotateZ(e){return this.rotateOnAxis(Uh,e)}translateOnAxis(e,t){return Ph.copy(e).applyQuaternion(this.quaternion),this.position.add(Ph.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lh,e)}translateY(e){return this.translateOnAxis(Dh,e)}translateZ(e){return this.translateOnAxis(Uh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?pr.copy(e):pr.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(ms,pr,this.up):hi.lookAt(pr,ms,this.up),this.quaternion.setFromRotationMatrix(hi),n&&(hi.extractRotation(n.matrixWorld),Mn.setFromRotationMatrix(hi),this.quaternion.premultiply(Mn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nh),bn.child=e,this.dispatchEvent(bn),bn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gp),no.child=e,this.dispatchEvent(no),no.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nh),bn.child=e,this.dispatchEvent(bn),bn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,e,fp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,mp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};Ze.DEFAULT_UP=new S(0,1,0),Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kt=new S,ui=new S,so=new S,di=new S,Sn=new S,Tn=new S,Fh=new S,ro=new S,ao=new S,oo=new S,lo=new He,co=new He,ho=new He,fi=class r{constructor(e=new S,t=new S,i=new S){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Kt.subVectors(e,t),n.cross(Kt);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){Kt.subVectors(n,t),ui.subVectors(i,t),so.subVectors(e,t);let a=Kt.dot(Kt),o=Kt.dot(ui),l=Kt.dot(so),c=ui.dot(ui),h=ui.dot(so),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,m=(a*h-o*l)*u;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,di)!==null&&di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(e,t,i,n,s,a,o,l){return this.getBarycoord(e,t,i,n,di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,di.x),l.addScaledVector(a,di.y),l.addScaledVector(o,di.z),l)}static getInterpolatedAttribute(e,t,i,n,s,a){return lo.setScalar(0),co.setScalar(0),ho.setScalar(0),lo.fromBufferAttribute(e,t),co.fromBufferAttribute(e,i),ho.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(lo,s.x),a.addScaledVector(co,s.y),a.addScaledVector(ho,s.z),a}static isFrontFacing(e,t,i,n){return Kt.subVectors(i,t),ui.subVectors(e,t),Kt.cross(ui).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kt.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),.5*Kt.cross(ui).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,s=this.c,a,o;Sn.subVectors(n,i),Tn.subVectors(s,i),ro.subVectors(e,i);let l=Sn.dot(ro),c=Tn.dot(ro);if(l<=0&&c<=0)return t.copy(i);ao.subVectors(e,n);let h=Sn.dot(ao),d=Tn.dot(ao);if(h>=0&&d<=h)return t.copy(n);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Sn,a);oo.subVectors(e,s);let p=Sn.dot(oo),m=Tn.dot(oo);if(m>=0&&p<=m)return t.copy(s);let v=p*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Tn,o);let f=h*m-p*d;if(f<=0&&d-h>=0&&p-m>=0)return Fh.subVectors(s,n),o=(d-h)/(d-h+(p-m)),t.copy(n).addScaledVector(Fh,o);let g=1/(f+v+u);return a=v*g,o=u*g,t.copy(i).addScaledVector(Sn,a).addScaledVector(Tn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},fr={h:0,s:0,l:0};function uo(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var ve=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Je){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Oe.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=Oe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Oe.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=Oe.workingColorSpace){if(e=hl(e,1),t=ct(t,0,1),i=ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=uo(a,s,e+1/3),this.g=uo(a,s,e),this.b=uo(a,s,e-1/3)}return Oe.toWorkingColorSpace(this,n),this}setStyle(e,t=Je){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Je){let i=td[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=On(e.r),this.g=On(e.g),this.b=On(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Je){return Oe.fromWorkingColorSpace(St.copy(this),e),65536*Math.round(ct(255*St.r,0,255))+256*Math.round(ct(255*St.g,0,255))+Math.round(ct(255*St.b,0,255))}getHexString(e=Je){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Oe.workingColorSpace){Oe.fromWorkingColorSpace(St.copy(this),t);let i=St.r,n=St.g,s=St.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-s)/d+(n<s?6:0);break;case n:l=(s-i)/d+2;break;case s:l=(i-n)/d+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Oe.workingColorSpace){return Oe.fromWorkingColorSpace(St.copy(this),t),e.r=St.r,e.g=St.g,e.b=St.b,e}getStyle(e=Je){Oe.fromWorkingColorSpace(St.copy(this),e);let t=St.r,i=St.g,n=St.b;return e!==Je?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(e,t,i){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(fr);let i=Rs(Ci.h,fr.h,t),n=Rs(Ci.s,fr.s,t),s=Rs(Ci.l,fr.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},St=new ve;ve.NAMES=td;var vp=0,Dt=class extends Fi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=kt(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Do,this.blendDst=Uo,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mn,this.stencilZFail=mn,this.stencilZPass=mn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Do&&(i.blendSrc=this.blendSrc),this.blendDst!==Uo&&(i.blendDst=this.blendDst),this.blendEquation!==Qi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==mn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==mn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let s=n(e.textures),a=n(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},at=class extends Dt{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Vm=_p();function _p(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,n[l]=24,n[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,n[l]=-c-1,n[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,n[l]=13,n[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,n[l]=24,n[256|l]=24):(i[l]=31744,i[256|l]=64512,n[l]=13,n[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:a,offsetTable:o}}var rt=new S,mr=new ne,it=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=cl,this.updateRanges=[],this.gpuType=$t,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)mr.fromBufferAttribute(this,t),mr.applyMatrix3(e),this.setXY(t,mr.x,mr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)rt.fromBufferAttribute(this,t),rt.applyMatrix3(e),this.setXYZ(t,rt.x,rt.y,rt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)rt.fromBufferAttribute(this,t),rt.applyMatrix4(e),this.setXYZ(t,rt.x,rt.y,rt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)rt.fromBufferAttribute(this,t),rt.applyNormalMatrix(e),this.setXYZ(t,rt.x,rt.y,rt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)rt.fromBufferAttribute(this,t),rt.transformDirection(e),this.setXYZ(t,rt.x,rt.y,rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Jt(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ve(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Jt(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ve(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Jt(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ve(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Jt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ve(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Jt(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ve(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ve(t,this.array),i=Ve(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=Ve(t,this.array),i=Ve(i,this.array),n=Ve(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=Ve(t,this.array),i=Ve(i,this.array),n=Ve(n,this.array),s=Ve(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==cl&&(e.usage=this.usage),e}};var Jr=class extends it{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var $r=class extends it{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Se=class extends it{constructor(e,t,i){super(new Float32Array(e),t,i)}},yp=0,zt=new Me,po=new Ze,wn=new S,Nt=new Pt,gs=new Pt,ft=new S,Ge=class r extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=kt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ed(e)?$r:Jr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Re().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zt.makeRotationFromQuaternion(e),this.applyMatrix4(zt),this}rotateX(e){return zt.makeRotationX(e),this.applyMatrix4(zt),this}rotateY(e){return zt.makeRotationY(e),this.applyMatrix4(zt),this}rotateZ(e){return zt.makeRotationZ(e),this.applyMatrix4(zt),this}translate(e,t,i){return zt.makeTranslation(e,t,i),this.applyMatrix4(zt),this}scale(e,t,i){return zt.makeScale(e,t,i),this.applyMatrix4(zt),this}lookAt(e){return po.lookAt(e),po.updateMatrix(),this.applyMatrix4(po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wn).negate(),this.translate(wn.x,wn.y,wn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,s=e.length;n<s;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Se(i,3))}else{for(let i=0,n=t.count;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let s=t[i];Nt.setFromBufferAttribute(s),this.morphTargetsRelative?(ft.addVectors(this.boundingBox.min,Nt.min),this.boundingBox.expandByPoint(ft),ft.addVectors(this.boundingBox.max,Nt.max),this.boundingBox.expandByPoint(ft)):(this.boundingBox.expandByPoint(Nt.min),this.boundingBox.expandByPoint(Nt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Lt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new S,1/0);if(e){let i=this.boundingSphere.center;if(Nt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];gs.setFromBufferAttribute(o),this.morphTargetsRelative?(ft.addVectors(Nt.min,gs.min),Nt.expandByPoint(ft),ft.addVectors(Nt.max,gs.max),Nt.expandByPoint(ft)):(Nt.expandByPoint(gs.min),Nt.expandByPoint(gs.max))}Nt.getCenter(i);let n=0;for(let s=0,a=e.count;s<a;s++)ft.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(ft));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ft.fromBufferAttribute(o,c),l&&(wn.fromBufferAttribute(e,c),ft.add(wn)),n=Math.max(n,i.distanceToSquared(ft))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,n=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new it(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<i.count;I++)o[I]=new S,l[I]=new S;let c=new S,h=new S,d=new S,u=new ne,p=new ne,m=new ne,v=new S,f=new S;function g(I,U,P){c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,U),d.fromBufferAttribute(i,P),u.fromBufferAttribute(s,I),p.fromBufferAttribute(s,U),m.fromBufferAttribute(s,P),h.sub(c),d.sub(c),p.sub(u),m.sub(u);let F=1/(p.x*m.y-m.x*p.y);isFinite(F)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(F),f.copy(d).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(F),o[I].add(v),o[U].add(v),o[P].add(v),l[I].add(f),l[U].add(f),l[P].add(f))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let I=0,U=_.length;I<U;++I){let P=_[I],F=P.start;for(let B=F,W=F+P.count;B<W;B+=3)g(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let y=new S,x=new S,E=new S,b=new S;function R(I){E.fromBufferAttribute(n,I),b.copy(E);let U=o[I];y.copy(U),y.sub(E.multiplyScalar(E.dot(U))).normalize(),x.crossVectors(b,U);let P=x.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,P)}for(let I=0,U=_.length;I<U;++I){let P=_[I],F=P.start;for(let B=F,W=F+P.count;B<W;B+=3)R(e.getX(B+0)),R(e.getX(B+1)),R(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new it(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let n=new S,s=new S,a=new S,o=new S,l=new S,c=new S,h=new S,d=new S;if(e)for(let u=0,p=e.count;u<p;u+=3){let m=e.getX(u+0),v=e.getX(u+1),f=e.getX(u+2);n.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,f),h.subVectors(a,s),d.subVectors(n,s),h.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)n.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),d.subVectors(n,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ft.fromBufferAttribute(e,t),ft.normalize(),e.setXYZ(t,ft.x,ft.y,ft.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,m=0;for(let v=0,f=l.length;v<f;v++){p=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*h;for(let g=0;g<h;g++)u[m++]=c[p++]}return new it(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=e(n[o],i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let u=e(c[h],i);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(n[l]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oh=new Me,Yi=new tn,gr=new Lt,Bh=new S,vr=new S,_r=new S,yr=new S,fo=new S,xr=new S,zh=new S,Mr=new S,xe=class extends Ze{constructor(e=new Ge,t=new at){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(s&&o){xr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],d=s[l];h!==0&&(fo.fromBufferAttribute(d,e),a?xr.addScaledVector(fo,h):xr.addScaledVector(fo.sub(t),h))}t.add(xr)}return t}raycast(e,t){let i=this.geometry,n=this.material,s=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),gr.copy(i.boundingSphere),gr.applyMatrix4(s),Yi.copy(e.ray).recast(e.near),gr.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(gr,Bh)===null||Yi.origin.distanceToSquared(Bh)>(e.far-e.near)**2))return;Oh.copy(s).invert(),Yi.copy(e.ray).applyMatrix4(Oh),i.boundingBox!==null&&Yi.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Yi)}}_computeIntersections(e,t,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let f=u[m],g=a[f.materialIndex];for(let _=Math.max(f.start,p.start),y=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));_<y;_+=3)n=br(this,g,e,i,c,h,d,o.getX(_),o.getX(_+1),o.getX(_+2)),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=f.materialIndex,t.push(n))}else for(let m=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);m<v;m+=3)n=br(this,a,e,i,c,h,d,o.getX(m),o.getX(m+1),o.getX(m+2)),n&&(n.faceIndex=Math.floor(m/3),t.push(n));else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let f=u[m],g=a[f.materialIndex];for(let _=Math.max(f.start,p.start),y=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));_<y;_+=3)n=br(this,g,e,i,c,h,d,_,_+1,_+2),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=f.materialIndex,t.push(n))}else for(let m=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);m<v;m+=3)n=br(this,a,e,i,c,h,d,m,m+1,m+2),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}};function br(r,e,t,i,n,s,a,o,l,c){r.getVertexPosition(o,vr),r.getVertexPosition(l,_r),r.getVertexPosition(c,yr);let h=(function(d,u,p,m,v,f,g,_){let y;if(y=u.side===1?m.intersectTriangle(g,f,v,!0,_):m.intersectTriangle(v,f,g,u.side===0,_),y===null)return null;Mr.copy(_),Mr.applyMatrix4(d.matrixWorld);let x=p.ray.origin.distanceTo(Mr);return x<p.near||x>p.far?null:{distance:x,point:Mr.clone(),object:d}})(r,e,t,i,vr,_r,yr,zh);if(h){let d=new S;fi.getBarycoord(zh,vr,_r,yr,d),n&&(h.uv=fi.getInterpolatedAttribute(n,o,l,c,d,new ne)),s&&(h.uv1=fi.getInterpolatedAttribute(s,o,l,c,d,new ne)),a&&(h.normal=fi.getInterpolatedAttribute(a,o,l,c,d,new S),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new S,materialIndex:0};fi.getNormal(vr,_r,yr,u.normal),h.face=u,h.barycoord=d}return h}var ti=class r extends Ge{constructor(e=1,t=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;function m(v,f,g,_,y,x,E,b,R,I,U){let P=x/R,F=E/I,B=x/2,W=E/2,H=b/2,q=R+1,Y=I+1,ie=0,ee=0,le=new S;for(let he=0;he<Y;he++){let J=he*F-W;for(let se=0;se<q;se++){let ue=se*P-B;le[v]=ue*_,le[f]=J*y,le[g]=H,c.push(le.x,le.y,le.z),le[v]=0,le[f]=0,le[g]=b>0?1:-1,h.push(le.x,le.y,le.z),d.push(se/R),d.push(1-he/I),ie+=1}}for(let he=0;he<I;he++)for(let J=0;J<R;J++){let se=u+J+q*he,ue=u+J+q*(he+1),de=u+(J+1)+q*(he+1),ae=u+(J+1)+q*he;l.push(se,ue,ae),l.push(ue,de,ae),ee+=6}o.addGroup(p,ee,U),p+=ee,u+=ie}m("z","y","x",-1,-1,i,t,e,a,s,0),m("z","y","x",1,-1,i,t,-e,a,s,1),m("x","z","y",1,1,e,i,t,n,a,2),m("x","z","y",1,-1,e,i,-t,n,a,3),m("x","y","z",1,-1,e,t,i,n,s,4),m("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(h,3)),this.setAttribute("uv",new Se(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function qn(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function Rt(r){let e={};for(let t=0;t<r.length;t++){let i=qn(r[t]);for(let n in i)e[n]=i[n]}return e}function id(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Oe.workingColorSpace}var xp={clone:qn,merge:Rt},oi=class extends Dt{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qn(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let n=0;n<t.length;n++)i.push(t[n].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let s=this.uniforms[n].value;s&&s.isTexture?t.uniforms[n]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[n]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[n]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[n]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[n]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[n]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[n]={type:"m4",value:s.toArray()}:t.uniforms[n]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Os=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=jn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ii=new S,kh=new ne,Hh=new ne,st=class extends Os{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Xn*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Fn*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Xn*Math.atan(Math.tan(.5*Fn*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z)}getViewSize(e,t){return this.getViewBounds(e,kh,Hh),t.subVectors(Hh,kh)}setViewOffset(e,t,i,n,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Fn*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},En=-90,fl=class extends Ze{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new st(En,1,e,t);n.layers=this.layers,this.add(n);let s=new st(En,1,e,t);s.layers=this.layers,this.add(s);let a=new st(En,1,e,t);a.layers=this.layers,this.add(a);let o=new st(En,1,e,t);o.layers=this.layers,this.add(o);let l=new st(En,1,e,t);l.layers=this.layers,this.add(l);let c=new st(En,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===jn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Yr)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,s),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Qr=class extends gt{constructor(e,t,i,n,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:zn,i,n,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ml=class extends ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Qr(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Tt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ti(5,5,5),s=new oi({name:"CubemapFromEquirect",uniforms:qn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new xe(n,s),o=t.minFilter;return t.minFilter===mi&&(t.minFilter=Tt),new fl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,n){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(s)}},mo=new S,Mp=new S,bp=new Re,Ft=class{constructor(e=new S(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=mo.subVectors(i,t).cross(Mp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(mo),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||bp.getNormalMatrix(e),n=this.coplanarPoint(mo).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zi=new Lt,Sr=new S,Yn=class{constructor(e=new Ft,t=new Ft,i=new Ft,n=new Ft,s=new Ft,a=new Ft){this.planes=[e,t,i,n,s,a]}set(e,t,i,n,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,n=e.elements,s=n[0],a=n[1],o=n[2],l=n[3],c=n[4],h=n[5],d=n[6],u=n[7],p=n[8],m=n[9],v=n[10],f=n[11],g=n[12],_=n[13],y=n[14],x=n[15];if(i[0].setComponents(l-s,u-c,f-p,x-g).normalize(),i[1].setComponents(l+s,u+c,f+p,x+g).normalize(),i[2].setComponents(l+a,u+h,f+m,x+_).normalize(),i[3].setComponents(l-a,u-h,f-m,x-_).normalize(),i[4].setComponents(l-o,u-d,f-v,x-y).normalize(),t===jn)i[5].setComponents(l+o,u+d,f+v,x+y).normalize();else{if(t!==Yr)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,d,v,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(e){return Zi.center.set(0,0,0),Zi.radius=.7071067811865476,Zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Sr.x=n.normal.x>0?e.max.x:e.min.x,Sr.y=n.normal.y>0?e.max.y:e.min.y,Sr.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Sr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function nd(){let r=null,e=!1,t=null,i=null;function n(s,a){t(s,a),i=r.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Sp(r){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(r.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let n=e.get(t);if(n===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=r.createBuffer(),d;if(r.bindBuffer(a,h),r.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)d=r.FLOAT;else if(o instanceof Uint16Array)d=s.isFloat16BufferAttribute?r.HALF_FLOAT:r.UNSIGNED_SHORT;else if(o instanceof Int16Array)d=r.SHORT;else if(o instanceof Uint32Array)d=r.UNSIGNED_INT;else if(o instanceof Int32Array)d=r.INT;else if(o instanceof Int8Array)d=r.BYTE;else if(o instanceof Uint8Array)d=r.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);d=r.UNSIGNED_BYTE}return{buffer:h,type:d,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,i));else if(n.version<t.version){if(n.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(r.bindBuffer(o,s),c.length===0)r.bufferSubData(o,0,l);else{c.sort(((d,u)=>d.start-u.start));let h=0;for(let d=1;d<c.length;d++){let u=c[h],p=c[d];p.start<=u.start+u.count+1?u.count=Math.max(u.count,p.start+p.count-u.start):(++h,c[h]=p)}c.length=h+1;for(let d=0,u=c.length;d<u;d++){let p=c[d];r.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(n.buffer,t,i),n.version=t.version}}}}var Oi=class r extends Ge{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=e/o,u=t/l,p=[],m=[],v=[],f=[];for(let g=0;g<h;g++){let _=g*u-a;for(let y=0;y<c;y++){let x=y*d-s;m.push(x,-_,0),v.push(0,0,1),f.push(y/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let y=_+c*g,x=_+c*(g+1),E=_+1+c*(g+1),b=_+1+c*g;p.push(y,x,b),p.push(x,E,b)}this.setIndex(p),this.setAttribute("position",new Se(m,3)),this.setAttribute("normal",new Se(v,3)),this.setAttribute("uv",new Se(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Ie={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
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
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
		return vec3( texture2D( gradientMap, coord ).r );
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
#endif`,lights_toon_fragment:`ToonMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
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
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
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
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`},oe={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Re},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Re}},envmap:{envMap:{value:null},envMapRotation:{value:new Re},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Re},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0},uvTransform:{value:new Re}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Re},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0}}},si={basic:{uniforms:Rt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:Rt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new ve(0)}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:Rt([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:Rt([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:Rt([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new ve(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:Rt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:Rt([oe.points,oe.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:Rt([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:Rt([oe.common,oe.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:Rt([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:Rt([oe.sprite,oe.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Re}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distanceRGBA:{uniforms:Rt([oe.common,oe.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distanceRGBA_vert,fragmentShader:Ie.distanceRGBA_frag},shadow:{uniforms:Rt([oe.lights,oe.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};si.physical={uniforms:Rt([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Re},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Re},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Re},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Re},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Re},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Re},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Re}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};var Tr={r:0,b:0,g:0},Ki=new ai,Tp=new Me;function wp(r,e,t,i,n,s,a){let o=new ve(0),l,c,h=s===!0?0:1,d=null,u=0,p=null;function m(f){let g=f.isScene===!0?f.background:null;return g&&g.isTexture&&(g=(f.backgroundBlurriness>0?t:e).get(g)),g}function v(f,g){f.getRGB(Tr,id(r)),i.buffers.color.setClear(Tr.r,Tr.g,Tr.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(f,g=1){o.set(f),h=g,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,v(o,h)},render:function(f){let g=!1,_=m(f);_===null?v(o,h):_&&_.isColor&&(v(_,1),g=!0);let y=r.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(r.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))},addToRenderList:function(f,g){let _=m(g);_&&(_.isCubeTexture||_.mapping===wa)?(c===void 0&&(c=new xe(new ti(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:qn(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,x,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),Ki.copy(g.backgroundRotation),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Tp.makeRotationFromEuler(Ki)),c.material.toneMapped=Oe.getTransfer(_.colorSpace)!==We,d===_&&u===_.version&&p===r.toneMapping||(c.material.needsUpdate=!0,d=_,u=_.version,p=r.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new xe(new Oi(2,2),new oi({name:"BackgroundMaterial",uniforms:qn(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=Oe.getTransfer(_.colorSpace)!==We,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),d===_&&u===_.version&&p===r.toneMapping||(l.material.needsUpdate=!0,d=_,u=_.version,p=r.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null))}}}function Ep(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=c(null),s=n,a=!1;function o(g){return r.bindVertexArray(g)}function l(g){return r.deleteVertexArray(g)}function c(g){let _=[],y=[],x=[];for(let E=0;E<t;E++)_[E]=0,y[E]=0,x[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:y,attributeDivisors:x,object:g,attributes:{},index:null}}function h(){let g=s.newAttributes;for(let _=0,y=g.length;_<y;_++)g[_]=0}function d(g){u(g,0)}function u(g,_){let y=s.newAttributes,x=s.enabledAttributes,E=s.attributeDivisors;y[g]=1,x[g]===0&&(r.enableVertexAttribArray(g),x[g]=1),E[g]!==_&&(r.vertexAttribDivisor(g,_),E[g]=_)}function p(){let g=s.newAttributes,_=s.enabledAttributes;for(let y=0,x=_.length;y<x;y++)_[y]!==g[y]&&(r.disableVertexAttribArray(y),_[y]=0)}function m(g,_,y,x,E,b,R){R===!0?r.vertexAttribIPointer(g,_,y,E,b):r.vertexAttribPointer(g,_,y,x,E,b)}function v(){f(),a=!0,s!==n&&(s=n,o(s.object))}function f(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:function(g,_,y,x,E){let b=!1,R=(function(I,U,P){let F=P.wireframe===!0,B=i[I.id];B===void 0&&(B={},i[I.id]=B);let W=B[U.id];W===void 0&&(W={},B[U.id]=W);let H=W[F];return H===void 0&&(H=c(r.createVertexArray()),W[F]=H),H})(x,y,_);s!==R&&(s=R,o(s.object)),b=(function(I,U,P,F){let B=s.attributes,W=U.attributes,H=0,q=P.getAttributes();for(let Y in q)if(q[Y].location>=0){let ie=B[Y],ee=W[Y];if(ee===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(ee=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(ee=I.instanceColor)),ie===void 0||ie.attribute!==ee||ee&&ie.data!==ee.data)return!0;H++}return s.attributesNum!==H||s.index!==F})(g,x,y,E),b&&(function(I,U,P,F){let B={},W=U.attributes,H=0,q=P.getAttributes();for(let Y in q)if(q[Y].location>=0){let ie=W[Y];ie===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(ie=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(ie=I.instanceColor));let ee={};ee.attribute=ie,ie&&ie.data&&(ee.data=ie.data),B[Y]=ee,H++}s.attributes=B,s.attributesNum=H,s.index=F})(g,x,y,E),E!==null&&e.update(E,r.ELEMENT_ARRAY_BUFFER),(b||a)&&(a=!1,(function(I,U,P,F){h();let B=F.attributes,W=P.getAttributes(),H=U.defaultAttributeValues;for(let q in W){let Y=W[q];if(Y.location>=0){let ie=B[q];if(ie===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(ie=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(ie=I.instanceColor)),ie!==void 0){let ee=ie.normalized,le=ie.itemSize,he=e.get(ie);if(he===void 0)continue;let J=he.buffer,se=he.type,ue=he.bytesPerElement,de=se===r.INT||se===r.UNSIGNED_INT||ie.gpuType===ac;if(ie.isInterleavedBufferAttribute){let ae=ie.data,A=ae.stride,w=ie.offset;if(ae.isInstancedInterleavedBuffer){for(let O=0;O<Y.locationSize;O++)u(Y.location+O,ae.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let O=0;O<Y.locationSize;O++)d(Y.location+O);r.bindBuffer(r.ARRAY_BUFFER,J);for(let O=0;O<Y.locationSize;O++)m(Y.location+O,le/Y.locationSize,se,ee,A*ue,(w+le/Y.locationSize*O)*ue,de)}else{if(ie.isInstancedBufferAttribute){for(let ae=0;ae<Y.locationSize;ae++)u(Y.location+ae,ie.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ae=0;ae<Y.locationSize;ae++)d(Y.location+ae);r.bindBuffer(r.ARRAY_BUFFER,J);for(let ae=0;ae<Y.locationSize;ae++)m(Y.location+ae,le/Y.locationSize,se,ee,le*ue,le/Y.locationSize*ae*ue,de)}}else if(H!==void 0){let ee=H[q];if(ee!==void 0)switch(ee.length){case 2:r.vertexAttrib2fv(Y.location,ee);break;case 3:r.vertexAttrib3fv(Y.location,ee);break;case 4:r.vertexAttrib4fv(Y.location,ee);break;default:r.vertexAttrib1fv(Y.location,ee)}}}}p()})(g,_,y,x),E!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(E).buffer))},reset:v,resetDefaultState:f,dispose:function(){v();for(let g in i){let _=i[g];for(let y in _){let x=_[y];for(let E in x)l(x[E].object),delete x[E];delete _[y]}delete i[g]}},releaseStatesOfGeometry:function(g){if(i[g.id]===void 0)return;let _=i[g.id];for(let y in _){let x=_[y];for(let E in x)l(x[E].object),delete x[E];delete _[y]}delete i[g.id]},releaseStatesOfProgram:function(g){for(let _ in i){let y=i[_];if(y[g.id]===void 0)continue;let x=y[g.id];for(let E in x)l(x[E].object),delete x[E];delete y[g.id]}},initAttributes:h,enableAttribute:d,disableUnusedAttributes:p}}function Ap(r,e,t){let i;function n(s,a,o){o!==0&&(r.drawArraysInstanced(i,s,a,o),t.update(a,i,o))}this.setMode=function(s){i=s},this.render=function(s,a){r.drawArrays(i,s,a),t.update(a,i,1)},this.renderInstances=n,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)n(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,s,0,a,0,l,0,o);let h=0;for(let d=0;d<o;d++)h+=a[d]*l[d];t.update(h,i,1)}}}function Rp(r,e,t,i){let n;function s(u){if(u==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:s,textureFormatReadable:function(u){return u===Qt||i.convert(u)===r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let p=u===$s&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==Ni&&i.convert(u)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&u!==$t&&!p)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:d,maxTextureSize:r.getParameter(r.MAX_TEXTURE_SIZE),maxCubemapSize:r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:r.getParameter(r.MAX_VERTEX_ATTRIBS),maxVertexUniforms:r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:r.getParameter(r.MAX_VARYING_VECTORS),maxFragmentUniforms:r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:d>0,maxSamples:r.getParameter(r.MAX_SAMPLES)}}function Cp(r){let e=this,t=null,i=0,n=!1,s=!1,a=new Ft,o=new Re,l={value:null,needsUpdate:!1};function c(h,d,u,p){let m=h!==null?h.length:0,v=null;if(m!==0){if(v=l.value,p!==!0||v===null){let f=u+4*m,g=d.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<f)&&(v=new Float32Array(f));for(let _=0,y=u;_!==m;++_,y+=4)a.copy(h[_]).applyMatrix4(g,o),a.normal.toArray(v,y),v[y+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||i!==0||n;return n=d,i=h.length,u},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,u){let p=h.clippingPlanes,m=h.clipIntersection,v=h.clipShadows,f=r.get(h);if(!n||p===null||p.length===0||s&&!v)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let g=s?0:i,_=4*g,y=f.clippingState||null;l.value=y,y=c(p,d,_,u);for(let x=0;x!==_;++x)y[x]=t[x];f.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=g}}}function Ip(r){let e=new WeakMap;function t(n,s){return s===No?n.mapping=zn:s===Fo&&(n.mapping=kn),n}function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping;if(s===No||s===Fo){if(e.has(n))return t(e.get(n).texture,n.mapping);{let a=n.image;if(a&&a.height>0){let o=new ml(a.height);return o.fromEquirectangularTexture(r,n),e.set(n,o),n.addEventListener("dispose",i),t(o.texture,n.mapping)}return null}}}return n},dispose:function(){e=new WeakMap}}}var Zn=class extends Os{constructor(e=-1,t=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gh=[.125,.215,.35,.446,.526,.582],vs=20,go=new Zn,Vh=new ve,vo=null,_o=0,yo=0,xo=!1,$i=(1+Math.sqrt(5))/2,An=1/$i,Wh=[new S(-$i,An,0),new S($i,An,0),new S(-An,0,$i),new S(An,0,$i),new S(0,$i,-An),new S(0,$i,An),new S(-1,1,-1),new S(1,1,-1),new S(-1,1,1),new S(1,1,1)],Kn=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){vo=this._renderer.getRenderTarget(),_o=this._renderer.getActiveCubeFace(),yo=this._renderer.getActiveMipmapLevel(),xo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,n,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vo,_o,yo),this._renderer.xr.enabled=xo,e.scissorTest=!1,wr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===zn||e.mapping===kn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vo=this._renderer.getRenderTarget(),_o=this._renderer.getActiveCubeFace(),yo=this._renderer.getActiveMipmapLevel(),xo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Tt,minFilter:Tt,generateMipmaps:!1,type:$s,format:Qt,colorSpace:wt,depthBuffer:!1},n=jh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jh(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,d=a-4+1+Gh.length;for(let u=0;u<d;u++){let p=Math.pow(2,h);l.push(p);let m=1/p;u>a-4?m=Gh[u-a+4-1]:u===0&&(m=0),c.push(m);let v=1/(p-2),f=-v,g=1+v,_=[f,f,g,f,g,g,f,f,g,g,f,g],y=6,x=6,E=3,b=2,R=1,I=new Float32Array(E*x*y),U=new Float32Array(b*x*y),P=new Float32Array(R*x*y);for(let B=0;B<y;B++){let W=B%3*2/3-1,H=B>2?0:-1,q=[W,H,0,W+2/3,H,0,W+2/3,H+1,0,W,H,0,W+2/3,H+1,0,W,H+1,0];I.set(q,E*x*B),U.set(_,b*x*B);let Y=[B,B,B,B,B,B];P.set(Y,R*x*B)}let F=new Ge;F.setAttribute("position",new it(I,E)),F.setAttribute("uv",new it(U,b)),F.setAttribute("faceIndex",new it(P,R)),o.push(F),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(vs),h=new S(0,1,0);return new oi({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:pc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return n}_compileMaterial(e){let t=new xe(this._lodPlanes[0],e);this._renderer.compile(t,go)}_sceneToCubeUV(e,t,i,n){let s=new st(90,1,t,i),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Vh),l.toneMapping=0,l.autoClear=!1;let d=new at({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),u=new xe(new ti,d),p=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,p=!0):(d.color.copy(Vh),p=!0);for(let v=0;v<6;v++){let f=v%3;f===0?(s.up.set(0,a[v],0),s.lookAt(o[v],0,0)):f===1?(s.up.set(0,0,a[v]),s.lookAt(0,o[v],0)):(s.up.set(0,a[v],0),s.lookAt(0,0,o[v]));let g=this._cubeSize;wr(n,f*g,v>2?g:0,g,g),l.setRenderTarget(n),p&&l.render(u,s),l.render(e,s)}u.geometry.dispose(),u.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===zn||e.mapping===kn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=qh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xh());let s=n?this._cubemapMaterial:this._equirectMaterial,a=new xe(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;wr(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,go)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let n=this._lodPlanes.length;for(let s=1;s<n;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Wh[(n-s-1)%Wh.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,n,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",s),this._halfBlur(a,e,i,i,n,"longitudinal",s)}_halfBlur(e,t,i,n,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new xe(this._lodPlanes[n],c),d=c.uniforms,u=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*u):2*Math.PI/39,m=s/p,v=isFinite(s)?1+Math.floor(3*m):vs;v>vs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let f=[],g=0;for(let x=0;x<vs;++x){let E=x/m,b=Math.exp(-E*E/2);f.push(b),x===0?g+=b:x<v&&(g+=2*b)}for(let x=0;x<f.length;x++)f[x]=f[x]/g;d.envMap.value=e.texture,d.samples.value=v,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=p,d.mipInt.value=_-i;let y=this._sizeLods[n];wr(t,3*y*(n>_-4?n-_+4:0),4*(this._cubeSize-y),3*y,2*y),l.setRenderTarget(t),l.render(h,go)}};function jh(r,e,t){let i=new ei(r,e,t);return i.texture.mapping=wa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wr(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function Xh(){return new oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function qh(){return new oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function pc(){return`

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
	`}function Pp(r){let e=new WeakMap,t=null;function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping,a=s===No||s===Fo,o=s===zn||s===kn;if(a||o){let l=e.get(n),c=l!==void 0?l.texture.pmremVersion:0;if(n.isRenderTargetTexture&&n.pmremVersion!==c)return t===null&&(t=new Kn(r)),l=a?t.fromEquirectangular(n,l):t.fromCubemap(n,l),l.texture.pmremVersion=n.pmremVersion,e.set(n,l),l.texture;if(l!==void 0)return l.texture;{let h=n.image;return a&&h&&h.height>0||o&&h&&(function(d){let u=0,p=6;for(let m=0;m<p;m++)d[m]!==void 0&&u++;return u===p})(h)?(t===null&&(t=new Kn(r)),l=a?t.fromEquirectangular(n):t.fromCubemap(n),l.texture.pmremVersion=n.pmremVersion,e.set(n,l),n.addEventListener("dispose",i),l.texture):null}}}return n},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function Lp(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&Es("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Dp(r,e,t,i){let n={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let d in c.attributes)e.remove(c.attributes[d]);for(let d in c.morphAttributes){let u=c.morphAttributes[d];for(let p=0,m=u.length;p<m;p++)e.remove(u[p])}c.removeEventListener("dispose",a),delete n[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,d=l.attributes.position,u=0;if(h!==null){let v=h.array;u=h.version;for(let f=0,g=v.length;f<g;f+=3){let _=v[f+0],y=v[f+1],x=v[f+2];c.push(_,y,y,x,x,_)}}else{if(d===void 0)return;{let v=d.array;u=d.version;for(let f=0,g=v.length/3-1;f<g;f+=3){let _=f+0,y=f+1,x=f+2;c.push(_,y,y,x,x,_)}}}let p=new(ed(c)?$r:Jr)(c,1);p.version=u;let m=s.get(l);m&&e.remove(m),s.set(l,p)}return{get:function(l,c){return n[c.id]===!0||(c.addEventListener("dispose",a),n[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let d in c)e.update(c[d],r.ARRAY_BUFFER);let h=l.morphAttributes;for(let d in h){let u=h[d];for(let p=0,m=u.length;p<m;p++)e.update(u[p],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function Up(r,e,t){let i,n,s;function a(o,l,c){c!==0&&(r.drawElementsInstanced(i,l,n,o*s,c),t.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){n=o.type,s=o.bytesPerElement},this.render=function(o,l){r.drawElements(i,l,n,o*s),t.update(l,i,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,n,o,0,c);let h=0;for(let d=0;d<c;d++)h+=l[d];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<o.length;u++)a(o[u]/s,l[u],h[u]);else{d.multiDrawElementsInstancedWEBGL(i,l,0,n,o,0,h,0,c);let u=0;for(let p=0;p<c;p++)u+=l[p]*h[p];t.update(u,i,1)}}}function Np(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,n){switch(e.calls++,i){case r.TRIANGLES:e.triangles+=n*(t/3);break;case r.LINES:e.lines+=n*(t/2);break;case r.LINE_STRIP:e.lines+=n*(t-1);break;case r.LINE_LOOP:e.lines+=n*t;break;case r.POINTS:e.points+=n*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function Fp(r,e,t){let i=new WeakMap,n=new He;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,d=i.get(a);if(d===void 0||d.count!==h){let I=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],_=0;u===!0&&(_=1),p===!0&&(_=2),m===!0&&(_=3);let y=a.attributes.position.count*_,x=1;y>e.maxTextureSize&&(x=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*x*4*h),b=new Kr(E,y,x,h);b.type=$t,b.needsUpdate=!0;let R=4*_;for(let U=0;U<h;U++){let P=v[U],F=f[U],B=g[U],W=y*x*4*U;for(let H=0;H<P.count;H++){let q=H*R;u===!0&&(n.fromBufferAttribute(P,H),E[W+q+0]=n.x,E[W+q+1]=n.y,E[W+q+2]=n.z,E[W+q+3]=0),p===!0&&(n.fromBufferAttribute(F,H),E[W+q+4]=n.x,E[W+q+5]=n.y,E[W+q+6]=n.z,E[W+q+7]=0),m===!0&&(n.fromBufferAttribute(B,H),E[W+q+8]=n.x,E[W+q+9]=n.y,E[W+q+10]=n.z,E[W+q+11]=B.itemSize===4?n.w:1)}}d={count:h,texture:b,size:new ne(y,x)},i.set(a,d),a.addEventListener("dispose",I)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let u=0;for(let m=0;m<l.length;m++)u+=l[m];let p=a.morphTargetsRelative?1:1-u;o.getUniforms().setValue(r,"morphTargetBaseInfluence",p),o.getUniforms().setValue(r,"morphTargetInfluences",l)}o.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}}}function Op(r,e,t,i){let n=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,c=e.get(a,l);if(n.get(c)!==o&&(e.update(c),n.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),n.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),n.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;n.get(h)!==o&&(h.update(),n.set(h,o))}return c},dispose:function(){n=new WeakMap}}}var ea=class extends gt{constructor(e,t,i,n,s,a,o,l,c,h=1026){if(h!==Us&&h!==Gn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Us&&(i=en),i===void 0&&h===Gn&&(i=Hn),super(null,n,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Ct,this.minFilter=l!==void 0?l:Ct,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},sd=new gt,Yh=new ea(1,1),rd=new Kr,ad=new pl,od=new Qr,Zh=[],Kh=[],Jh=new Float32Array(16),$h=new Float32Array(9),Qh=new Float32Array(4);function rs(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,s=Zh[n];if(s===void 0&&(s=new Float32Array(n),Zh[n]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function ht(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function ut(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function Ra(r,e){let t=Kh[e];t===void 0&&(t=new Int32Array(e),Kh[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function Bp(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function zp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ht(t,e))return;r.uniform2fv(this.addr,e),ut(t,e)}}function kp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ht(t,e))return;r.uniform3fv(this.addr,e),ut(t,e)}}function Hp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ht(t,e))return;r.uniform4fv(this.addr,e),ut(t,e)}}function Gp(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(ht(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),ut(t,e)}else{if(ht(t,i))return;Qh.set(i),r.uniformMatrix2fv(this.addr,!1,Qh),ut(t,i)}}function Vp(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(ht(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),ut(t,e)}else{if(ht(t,i))return;$h.set(i),r.uniformMatrix3fv(this.addr,!1,$h),ut(t,i)}}function Wp(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(ht(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),ut(t,e)}else{if(ht(t,i))return;Jh.set(i),r.uniformMatrix4fv(this.addr,!1,Jh),ut(t,i)}}function jp(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Xp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ht(t,e))return;r.uniform2iv(this.addr,e),ut(t,e)}}function qp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ht(t,e))return;r.uniform3iv(this.addr,e),ut(t,e)}}function Yp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ht(t,e))return;r.uniform4iv(this.addr,e),ut(t,e)}}function Zp(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Kp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ht(t,e))return;r.uniform2uiv(this.addr,e),ut(t,e)}}function Jp(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ht(t,e))return;r.uniform3uiv(this.addr,e),ut(t,e)}}function $p(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ht(t,e))return;r.uniform4uiv(this.addr,e),ut(t,e)}}function Qp(r,e,t){let i=this.cache,n=t.allocateTextureUnit(),s;i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),this.type===r.SAMPLER_2D_SHADOW?(Yh.compareFunction=515,s=Yh):s=sd,t.setTexture2D(e||s,n)}function ef(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||ad,n)}function tf(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||od,n)}function nf(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||rd,n)}function sf(r,e){r.uniform1fv(this.addr,e)}function rf(r,e){let t=rs(e,this.size,2);r.uniform2fv(this.addr,t)}function af(r,e){let t=rs(e,this.size,3);r.uniform3fv(this.addr,t)}function of(r,e){let t=rs(e,this.size,4);r.uniform4fv(this.addr,t)}function lf(r,e){let t=rs(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function cf(r,e){let t=rs(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function hf(r,e){let t=rs(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function uf(r,e){r.uniform1iv(this.addr,e)}function df(r,e){r.uniform2iv(this.addr,e)}function pf(r,e){r.uniform3iv(this.addr,e)}function ff(r,e){r.uniform4iv(this.addr,e)}function mf(r,e){r.uniform1uiv(this.addr,e)}function gf(r,e){r.uniform2uiv(this.addr,e)}function vf(r,e){r.uniform3uiv(this.addr,e)}function _f(r,e){r.uniform4uiv(this.addr,e)}function yf(r,e,t){let i=this.cache,n=e.length,s=Ra(t,n);ht(i,s)||(r.uniform1iv(this.addr,s),ut(i,s));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||sd,s[a])}function xf(r,e,t){let i=this.cache,n=e.length,s=Ra(t,n);ht(i,s)||(r.uniform1iv(this.addr,s),ut(i,s));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||ad,s[a])}function Mf(r,e,t){let i=this.cache,n=e.length,s=Ra(t,n);ht(i,s)||(r.uniform1iv(this.addr,s),ut(i,s));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||od,s[a])}function bf(r,e,t){let i=this.cache,n=e.length,s=Ra(t,n);ht(i,s)||(r.uniform1iv(this.addr,s),ut(i,s));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||rd,s[a])}var gl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(n){switch(n){case 5126:return Bp;case 35664:return zp;case 35665:return kp;case 35666:return Hp;case 35674:return Gp;case 35675:return Vp;case 35676:return Wp;case 5124:case 35670:return jp;case 35667:case 35671:return Xp;case 35668:case 35672:return qp;case 35669:case 35673:return Yp;case 5125:return Zp;case 36294:return Kp;case 36295:return Jp;case 36296:return $p;case 35678:case 36198:case 36298:case 36306:case 35682:return Qp;case 35679:case 36299:case 36307:return ef;case 35680:case 36300:case 36308:case 36293:return tf;case 36289:case 36303:case 36311:case 36292:return nf}})(t.type)}},vl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(n){switch(n){case 5126:return sf;case 35664:return rf;case 35665:return af;case 35666:return of;case 35674:return lf;case 35675:return cf;case 35676:return hf;case 5124:case 35670:return uf;case 35667:case 35671:return df;case 35668:case 35672:return pf;case 35669:case 35673:return ff;case 5125:return mf;case 36294:return gf;case 36295:return vf;case 36296:return _f;case 35678:case 36198:case 36298:case 36306:case 35682:return yf;case 35679:case 36299:case 36307:return xf;case 35680:case 36300:case 36308:case 36293:return Mf;case 36289:case 36303:case 36311:case 36292:return bf}})(t.type)}},_l=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(e,t[o.id],i)}}},Mo=/(\w+)(\])?(\[|\.)?/g;function eu(r,e){r.seq.push(e),r.map[e.id]=e}function Sf(r,e,t){let i=r.name,n=i.length;for(Mo.lastIndex=0;;){let s=Mo.exec(i),a=Mo.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===n){eu(t,c===void 0?new gl(o,r,e):new vl(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new _l(o),eu(t,h)),t=h}}}var Bn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n);Sf(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,i,n){let s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,s=e.length;n!==s;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function tu(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var Tf=0,iu=new Re;function nu(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),n=r.getShaderInfoLog(e).trim();if(i&&n==="")return"";let s=/ERROR: 0:(\d+)/.exec(n);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+n+`

`+(function(o,l){let c=o.split(`
`),h=[],d=Math.max(l-6,0),u=Math.min(l+6,c.length);for(let p=d;p<u;p++){let m=p+1;h.push(`${m===l?">":" "} ${m}: ${c[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return n}function wf(r,e){let t=(function(i){Oe._getMatrix(iu,Oe.workingColorSpace,i);let n=`mat3( ${iu.elements.map((s=>s.toFixed(4)))} )`;switch(Oe.getTransfer(i)){case Aa:return[n,"LinearTransferOETF"];case We:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[n,"LinearTransferOETF"]}})(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ef(r,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Er=new S;function Af(){return Oe.getLuminanceCoefficients(Er),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Er.x.toFixed(4)}, ${Er.y.toFixed(4)}, ${Er.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _s(r){return r!==""}function su(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ru(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Rf=/^[ \t]*#include +<([\w\d./]+)>/gm;function yl(r){return r.replace(Rf,If)}var Cf=new Map;function If(r,e){let t=Ie[e];if(t===void 0){let i=Cf.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=Ie[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return yl(t)}var Pf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function au(r){return r.replace(Pf,Lf)}function Lf(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function ou(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function Df(r,e,t,i){let n=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(F){let B="SHADOWMAP_TYPE_BASIC";return F.shadowMapType===1?B="SHADOWMAP_TYPE_PCF":F.shadowMapType===2?B="SHADOWMAP_TYPE_PCF_SOFT":F.shadowMapType===3&&(B="SHADOWMAP_TYPE_VSM"),B})(t),c=(function(F){let B="ENVMAP_TYPE_CUBE";if(F.envMap)switch(F.envMapMode){case zn:case kn:B="ENVMAP_TYPE_CUBE";break;case wa:B="ENVMAP_TYPE_CUBE_UV"}return B})(t),h=(function(F){let B="ENVMAP_MODE_REFLECTION";return F.envMap&&F.envMapMode===kn&&(B="ENVMAP_MODE_REFRACTION"),B})(t),d=(function(F){let B="ENVMAP_BLENDING_NONE";if(F.envMap)switch(F.combine){case 0:B="ENVMAP_BLENDING_MULTIPLY";break;case 1:B="ENVMAP_BLENDING_MIX";break;case 2:B="ENVMAP_BLENDING_ADD"}return B})(t),u=(function(F){let B=F.envMapCubeUVHeight;if(B===null)return null;let W=Math.log2(B)-2,H=1/B;return{texelWidth:1/(3*Math.max(Math.pow(2,W),112)),texelHeight:H,maxMip:W}})(t),p=(function(F){return[F.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",F.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_s).join(`
`)})(t),m=(function(F){let B=[];for(let W in F){let H=F[W];H!==!1&&B.push("#define "+W+" "+H)}return B.join(`
`)})(s),v=n.createProgram(),f,g,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(_s).join(`
`),f.length>0&&(f+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(_s).join(`
`),g.length>0&&(g+=`
`)):(f=[ou(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_s).join(`
`),g=[ou(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?Ie.tonemapping_pars_fragment:"",t.toneMapping!==0?Ef("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,wf("linearToOutputTexel",t.outputColorSpace),Af(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_s).join(`
`)),a=yl(a),a=su(a,t),a=ru(a,t),o=yl(o),o=su(o,t),o=ru(o,t),a=au(a),o=au(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,g=["#define varying in",t.glslVersion===xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=_+f+a,x=_+g+o,E=tu(n,n.VERTEX_SHADER,y),b=tu(n,n.FRAGMENT_SHADER,x);function R(F){if(r.debug.checkShaderErrors){let B=n.getProgramInfoLog(v).trim(),W=n.getShaderInfoLog(E).trim(),H=n.getShaderInfoLog(b).trim(),q=!0,Y=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(q=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,v,E,b);else{let ie=nu(n,E,"vertex"),ee=nu(n,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+B+`
`+ie+`
`+ee)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):W!==""&&H!==""||(Y=!1);Y&&(F.diagnostics={runnable:q,programLog:B,vertexShader:{log:W,prefix:f},fragmentShader:{log:H,prefix:g}})}n.deleteShader(E),n.deleteShader(b),I=new Bn(n,v),U=(function(B,W){let H={},q=B.getProgramParameter(W,B.ACTIVE_ATTRIBUTES);for(let Y=0;Y<q;Y++){let ie=B.getActiveAttrib(W,Y),ee=ie.name,le=1;ie.type===B.FLOAT_MAT2&&(le=2),ie.type===B.FLOAT_MAT3&&(le=3),ie.type===B.FLOAT_MAT4&&(le=4),H[ee]={type:ie.type,location:B.getAttribLocation(W,ee),locationSize:le}}return H})(n,v)}let I,U;n.attachShader(v,E),n.attachShader(v,b),t.index0AttributeName!==void 0?n.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v),this.getUniforms=function(){return I===void 0&&R(this),I},this.getAttributes=function(){return U===void 0&&R(this),U};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=n.getProgramParameter(v,37297)),P},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tf++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=b,this}var Uf=0,xl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ml(e),t.set(e,i)),i}},Ml=class{constructor(e){this.id=Uf++,this.code=e,this.usedTimes=0}};function Nf(r,e,t,i,n,s,a){let o=new Fs,l=new xl,c=new Set,h=[],d=n.logarithmicDepthBuffer,u=n.vertexTextures,p=n.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(f){return c.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,g,_,y,x){let E=y.fog,b=x.geometry,R=f.isMeshStandardMaterial?y.environment:null,I=(f.isMeshStandardMaterial?t:e).get(f.envMap||R),U=I&&I.mapping===wa?I.image.height:null,P=m[f.type];f.precision!==null&&(p=n.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let F=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,B=F!==void 0?F.length:0,W,H,q,Y,ie=0;if(b.morphAttributes.position!==void 0&&(ie=1),b.morphAttributes.normal!==void 0&&(ie=2),b.morphAttributes.color!==void 0&&(ie=3),P){let hs=si[P];W=hs.vertexShader,H=hs.fragmentShader}else W=f.vertexShader,H=f.fragmentShader,l.update(f),q=l.getVertexShaderID(f),Y=l.getFragmentShaderID(f);let ee=r.getRenderTarget(),le=r.state.buffers.depth.getReversed(),he=x.isInstancedMesh===!0,J=x.isBatchedMesh===!0,se=!!f.map,ue=!!f.matcap,de=!!I,ae=!!f.aoMap,A=!!f.lightMap,w=!!f.bumpMap,O=!!f.normalMap,N=!!f.displacementMap,C=!!f.emissiveMap,D=!!f.metalnessMap,M=!!f.roughnessMap,L=f.anisotropy>0,k=f.clearcoat>0,Q=f.dispersion>0,z=f.iridescence>0,K=f.sheen>0,Z=f.transmission>0,te=L&&!!f.anisotropyMap,pe=k&&!!f.clearcoatMap,ce=k&&!!f.clearcoatNormalMap,_e=k&&!!f.clearcoatRoughnessMap,we=z&&!!f.iridescenceMap,ze=z&&!!f.iridescenceThicknessMap,Le=K&&!!f.sheenColorMap,ye=K&&!!f.sheenRoughnessMap,ke=!!f.specularMap,Xe=!!f.specularColorMap,Qe=!!f.specularIntensityMap,me=Z&&!!f.transmissionMap,Ne=Z&&!!f.thicknessMap,je=!!f.gradientMap,pn=!!f.alphaMap,sr=f.alphaTest>0,Wt=!!f.alphaHash,ii=!!f.extensions,Gi=0;f.toneMapped&&(ee!==null&&ee.isXRRenderTarget!==!0||(Gi=r.toneMapping));let G={shaderID:P,shaderType:f.type,shaderName:f.name,vertexShader:W,fragmentShader:H,defines:f.defines,customVertexShaderID:q,customFragmentShaderID:Y,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:J,batchingColor:J&&x._colorsTexture!==null,instancing:he,instancingColor:he&&x.instanceColor!==null,instancingMorph:he&&x.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ee===null?r.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:wt,alphaToCoverage:!!f.alphaToCoverage,map:se,matcap:ue,envMap:de,envMapMode:de&&I.mapping,envMapCubeUVHeight:U,aoMap:ae,lightMap:A,bumpMap:w,normalMap:O,displacementMap:u&&N,emissiveMap:C,normalMapObjectSpace:O&&f.normalMapType===1,normalMapTangentSpace:O&&f.normalMapType===0,metalnessMap:D,roughnessMap:M,anisotropy:L,anisotropyMap:te,clearcoat:k,clearcoatMap:pe,clearcoatNormalMap:ce,clearcoatRoughnessMap:_e,dispersion:Q,iridescence:z,iridescenceMap:we,iridescenceThicknessMap:ze,sheen:K,sheenColorMap:Le,sheenRoughnessMap:ye,specularMap:ke,specularColorMap:Xe,specularIntensityMap:Qe,transmission:Z,transmissionMap:me,thicknessMap:Ne,gradientMap:je,opaque:f.transparent===!1&&f.blending===1&&f.alphaToCoverage===!1,alphaMap:pn,alphaTest:sr,alphaHash:Wt,combine:f.combine,mapUv:se&&v(f.map.channel),aoMapUv:ae&&v(f.aoMap.channel),lightMapUv:A&&v(f.lightMap.channel),bumpMapUv:w&&v(f.bumpMap.channel),normalMapUv:O&&v(f.normalMap.channel),displacementMapUv:N&&v(f.displacementMap.channel),emissiveMapUv:C&&v(f.emissiveMap.channel),metalnessMapUv:D&&v(f.metalnessMap.channel),roughnessMapUv:M&&v(f.roughnessMap.channel),anisotropyMapUv:te&&v(f.anisotropyMap.channel),clearcoatMapUv:pe&&v(f.clearcoatMap.channel),clearcoatNormalMapUv:ce&&v(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&v(f.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&v(f.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&v(f.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&v(f.sheenColorMap.channel),sheenRoughnessMapUv:ye&&v(f.sheenRoughnessMap.channel),specularMapUv:ke&&v(f.specularMap.channel),specularColorMapUv:Xe&&v(f.specularColorMap.channel),specularIntensityMapUv:Qe&&v(f.specularIntensityMap.channel),transmissionMapUv:me&&v(f.transmissionMap.channel),thicknessMapUv:Ne&&v(f.thicknessMap.channel),alphaMapUv:pn&&v(f.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(O||L),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:x.isPoints===!0&&!!b.attributes.uv&&(se||pn),fog:!!E,useFog:f.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:f.flatShading===!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:le,skinning:x.isSkinnedMesh===!0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:ie,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:r.shadowMap.enabled&&_.length>0,shadowMapType:r.shadowMap.type,toneMapping:Gi,decodeVideoTexture:se&&f.map.isVideoTexture===!0&&Oe.getTransfer(f.map.colorSpace)===We,decodeVideoTextureEmissive:C&&f.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(f.emissiveMap.colorSpace)===We,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===2,flipSided:f.side===1,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:ii&&f.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ii&&f.extensions.multiDraw===!0||J)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return G.vertexUv1s=c.has(1),G.vertexUv2s=c.has(2),G.vertexUv3s=c.has(3),c.clear(),G},getProgramCacheKey:function(f){let g=[];if(f.shaderID?g.push(f.shaderID):(g.push(f.customVertexShaderID),g.push(f.customFragmentShaderID)),f.defines!==void 0)for(let _ in f.defines)g.push(_),g.push(f.defines[_]);return f.isRawShaderMaterial===!1&&((function(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)})(g,f),(function(_,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),_.push(o.mask)})(g,f),g.push(r.outputColorSpace)),g.push(f.customProgramCacheKey),g.join()},getUniforms:function(f){let g=m[f.type],_;if(g){let y=si[g];_=xp.clone(y.uniforms)}else _=f.uniforms;return _},acquireProgram:function(f,g){let _;for(let y=0,x=h.length;y<x;y++){let E=h[y];if(E.cacheKey===g){_=E,++_.usedTimes;break}}return _===void 0&&(_=new Df(r,g,f,s),h.push(_)),_},releaseProgram:function(f){if(--f.usedTimes==0){let g=h.indexOf(f);h[g]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){l.remove(f)},programs:h,dispose:function(){l.dispose()}}}function Ff(){let r=new WeakMap;return{has:function(e){return r.has(e)},get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,i){r.get(e)[t]=i},dispose:function(){r=new WeakMap}}}function Of(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function lu(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function cu(){let r=[],e=0,t=[],i=[],n=[];function s(a,o,l,c,h,d){let u=r[e];return u===void 0?(u={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:d},r[e]=u):(u.id=a.id,u.object=a,u.geometry=o,u.material=l,u.groupOrder=c,u.renderOrder=a.renderOrder,u.z=h,u.group=d),e++,u}return{opaque:t,transmissive:i,transparent:n,init:function(){e=0,t.length=0,i.length=0,n.length=0},push:function(a,o,l,c,h,d){let u=s(a,o,l,c,h,d);l.transmission>0?i.push(u):l.transparent===!0?n.push(u):t.push(u)},unshift:function(a,o,l,c,h,d){let u=s(a,o,l,c,h,d);l.transmission>0?i.unshift(u):l.transparent===!0?n.unshift(u):t.unshift(u)},finish:function(){for(let a=e,o=r.length;a<o;a++){let l=r[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Of),i.length>1&&i.sort(o||lu),n.length>1&&n.sort(o||lu)}}}function Bf(){let r=new WeakMap;return{get:function(e,t){let i=r.get(e),n;return i===void 0?(n=new cu,r.set(e,[n])):t>=i.length?(n=new cu,i.push(n)):n=i[t],n},dispose:function(){r=new WeakMap}}}function zf(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new S,color:new ve};break;case"SpotLight":t={position:new S,direction:new S,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new S,color:new ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new S,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":t={color:new ve,position:new S,halfWidth:new S,halfHeight:new S}}return r[e.id]=t,t}}}var kf=0;function Hf(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Gf(r){let e=new zf,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new S);let n=new S,s=new Me,a=new Me;return{setup:function(o){let l=0,c=0,h=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let d=0,u=0,p=0,m=0,v=0,f=0,g=0,_=0,y=0,x=0,E=0;o.sort(Hf);for(let R=0,I=o.length;R<I;R++){let U=o[R],P=U.color,F=U.intensity,B=U.distance,W=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)l+=P.r*F,c+=P.g*F,h+=P.b*F;else if(U.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(U.sh.coefficients[H],F);E++}else if(U.isDirectionalLight){let H=e.get(U);if(H.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let q=U.shadow,Y=t.get(U);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize=q.mapSize,i.directionalShadow[d]=Y,i.directionalShadowMap[d]=W,i.directionalShadowMatrix[d]=U.shadow.matrix,f++}i.directional[d]=H,d++}else if(U.isSpotLight){let H=e.get(U);H.position.setFromMatrixPosition(U.matrixWorld),H.color.copy(P).multiplyScalar(F),H.distance=B,H.coneCos=Math.cos(U.angle),H.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),H.decay=U.decay,i.spot[p]=H;let q=U.shadow;if(U.map&&(i.spotLightMap[y]=U.map,y++,q.updateMatrices(U),U.castShadow&&x++),i.spotLightMatrix[p]=q.matrix,U.castShadow){let Y=t.get(U);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize=q.mapSize,i.spotShadow[p]=Y,i.spotShadowMap[p]=W,_++}p++}else if(U.isRectAreaLight){let H=e.get(U);H.color.copy(P).multiplyScalar(F),H.halfWidth.set(.5*U.width,0,0),H.halfHeight.set(0,.5*U.height,0),i.rectArea[m]=H,m++}else if(U.isPointLight){let H=e.get(U);if(H.color.copy(U.color).multiplyScalar(U.intensity),H.distance=U.distance,H.decay=U.decay,U.castShadow){let q=U.shadow,Y=t.get(U);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize=q.mapSize,Y.shadowCameraNear=q.camera.near,Y.shadowCameraFar=q.camera.far,i.pointShadow[u]=Y,i.pointShadowMap[u]=W,i.pointShadowMatrix[u]=U.shadow.matrix,g++}i.point[u]=H,u++}else if(U.isHemisphereLight){let H=e.get(U);H.skyColor.copy(U.color).multiplyScalar(F),H.groundColor.copy(U.groundColor).multiplyScalar(F),i.hemi[v]=H,v++}}m>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=oe.LTC_FLOAT_1,i.rectAreaLTC2=oe.LTC_FLOAT_2):(i.rectAreaLTC1=oe.LTC_HALF_1,i.rectAreaLTC2=oe.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let b=i.hash;b.directionalLength===d&&b.pointLength===u&&b.spotLength===p&&b.rectAreaLength===m&&b.hemiLength===v&&b.numDirectionalShadows===f&&b.numPointShadows===g&&b.numSpotShadows===_&&b.numSpotMaps===y&&b.numLightProbes===E||(i.directional.length=d,i.spot.length=p,i.rectArea.length=m,i.point.length=u,i.hemi.length=v,i.directionalShadow.length=f,i.directionalShadowMap.length=f,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=f,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=_+y-x,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=x,i.numLightProbes=E,b.directionalLength=d,b.pointLength=u,b.spotLength=p,b.rectAreaLength=m,b.hemiLength=v,b.numDirectionalShadows=f,b.numPointShadows=g,b.numSpotShadows=_,b.numSpotMaps=y,b.numLightProbes=E,i.version=kf++)},setupView:function(o,l){let c=0,h=0,d=0,u=0,p=0,m=l.matrixWorldInverse;for(let v=0,f=o.length;v<f;v++){let g=o[v];if(g.isDirectionalLight){let _=i.directional[c];_.direction.setFromMatrixPosition(g.matrixWorld),n.setFromMatrixPosition(g.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),c++}else if(g.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(g.matrixWorld),n.setFromMatrixPosition(g.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),d++}else if(g.isRectAreaLight){let _=i.rectArea[u];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(m),a.identity(),s.copy(g.matrixWorld),s.premultiply(m),a.extractRotation(s),_.halfWidth.set(.5*g.width,0,0),_.halfHeight.set(0,.5*g.height,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),u++}else if(g.isPointLight){let _=i.point[h];_.position.setFromMatrixPosition(g.matrixWorld),_.position.applyMatrix4(m),h++}else if(g.isHemisphereLight){let _=i.hemi[p];_.direction.setFromMatrixPosition(g.matrixWorld),_.direction.transformDirection(m),p++}}},state:i}}function hu(r){let e=new Gf(r),t=[],i=[],n={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){n.camera=s,t.length=0,i.length=0},state:n,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){i.push(s)}}}function Vf(r){let e=new WeakMap;return{get:function(t,i=0){let n=e.get(t),s;return n===void 0?(s=new hu(r),e.set(t,[s])):i>=n.length?(s=new hu(r),n.push(s)):s=n[i],s},dispose:function(){e=new WeakMap}}}var bl=class extends Dt{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sl=class extends Dt{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wf(r,e,t){let i=new Yn,n=new ne,s=new ne,a=new He,o=new bl({depthPacking:3201}),l=new Sl,c={},h=t.maxTextureSize,d={[nc]:1,[sc]:0,[un]:2},u=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ge;m.setAttribute("position",new it(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new xe(m,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let g=this.type;function _(b,R){let I=e.update(v);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new ei(n.x,n.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(R,null,I,u,v,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(R,null,I,p,v,null)}function y(b,R,I,U){let P=null,F=I.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(F!==void 0)P=F;else if(P=I.isPointLight===!0?l:o,r.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let B=P.uuid,W=R.uuid,H=c[B];H===void 0&&(H={},c[B]=H);let q=H[W];q===void 0&&(q=P.clone(),H[W]=q,R.addEventListener("dispose",E)),P=q}return P.visible=R.visible,P.wireframe=R.wireframe,P.side=U===3?R.shadowSide!==null?R.shadowSide:R.side:R.shadowSide!==null?R.shadowSide:d[R.side],P.alphaMap=R.alphaMap,P.alphaTest=R.alphaTest,P.map=R.map,P.clipShadows=R.clipShadows,P.clippingPlanes=R.clippingPlanes,P.clipIntersection=R.clipIntersection,P.displacementMap=R.displacementMap,P.displacementScale=R.displacementScale,P.displacementBias=R.displacementBias,P.wireframeLinewidth=R.wireframeLinewidth,P.linewidth=R.linewidth,I.isPointLight===!0&&P.isMeshDistanceMaterial===!0&&(r.properties.get(P).light=I),P}function x(b,R,I,U,P){if(b.visible===!1)return;if(b.layers.test(R.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&P===3)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,b.matrixWorld);let B=e.update(b),W=b.material;if(Array.isArray(W)){let H=B.groups;for(let q=0,Y=H.length;q<Y;q++){let ie=H[q],ee=W[ie.materialIndex];if(ee&&ee.visible){let le=y(b,ee,U,P);b.onBeforeShadow(r,b,R,I,B,le,ie),r.renderBufferDirect(I,null,B,le,b,ie),b.onAfterShadow(r,b,R,I,B,le,ie)}}}else if(W.visible){let H=y(b,W,U,P);b.onBeforeShadow(r,b,R,I,B,H,null),r.renderBufferDirect(I,null,B,H,b,null),b.onAfterShadow(r,b,R,I,B,H,null)}}let F=b.children;for(let B=0,W=F.length;B<W;B++)x(F[B],R,I,U,P)}function E(b){b.target.removeEventListener("dispose",E);for(let R in c){let I=c[R],U=b.target.uuid;U in I&&(I[U].dispose(),delete I[U])}}this.render=function(b,R,I){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||b.length===0)return;let U=r.getRenderTarget(),P=r.getActiveCubeFace(),F=r.getActiveMipmapLevel(),B=r.state;B.setBlending(0),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let W=g!==3&&this.type===3,H=g===3&&this.type!==3;for(let q=0,Y=b.length;q<Y;q++){let ie=b[q],ee=ie.shadow;if(ee===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(ee.autoUpdate===!1&&ee.needsUpdate===!1)continue;n.copy(ee.mapSize);let le=ee.getFrameExtents();if(n.multiply(le),s.copy(ee.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/le.x),n.x=s.x*le.x,ee.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/le.y),n.y=s.y*le.y,ee.mapSize.y=s.y)),ee.map===null||W===!0||H===!0){let J=this.type!==3?{minFilter:Ct,magFilter:Ct}:{};ee.map!==null&&ee.map.dispose(),ee.map=new ei(n.x,n.y,J),ee.map.texture.name=ie.name+".shadowMap",ee.camera.updateProjectionMatrix()}r.setRenderTarget(ee.map),r.clear();let he=ee.getViewportCount();for(let J=0;J<he;J++){let se=ee.getViewport(J);a.set(s.x*se.x,s.y*se.y,s.x*se.z,s.y*se.w),B.viewport(a),ee.updateMatrices(ie,J),i=ee.getFrustum(),x(R,I,ee.camera,ie,this.type)}ee.isPointLightShadow!==!0&&this.type===3&&_(ee,I),ee.needsUpdate=!1}g=this.type,f.needsUpdate=!1,r.setRenderTarget(U,P,F)}}var jf={[Wd]:1,[Xd]:6,[Yd]:7,[qd]:5,[jd]:0,[Kd]:2,[Jd]:4,[Zd]:3};function Xf(r,e){let t=new function(){let M=!1,L=new He,k=null,Q=new He(0,0,0,0);return{setMask:function(z){k===z||M||(r.colorMask(z,z,z,z),k=z)},setLocked:function(z){M=z},setClear:function(z,K,Z,te,pe){pe===!0&&(z*=te,K*=te,Z*=te),L.set(z,K,Z,te),Q.equals(L)===!1&&(r.clearColor(z,K,Z,te),Q.copy(L))},reset:function(){M=!1,k=null,Q.set(-1,0,0,0)}}},i=new function(){let M=!1,L=!1,k=null,Q=null,z=null;return{setReversed:function(K){if(L!==K){let Z=e.get("EXT_clip_control");L?Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.ZERO_TO_ONE_EXT):Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.NEGATIVE_ONE_TO_ONE_EXT);let te=z;z=null,this.setClear(te)}L=K},getReversed:function(){return L},setTest:function(K){K?de(r.DEPTH_TEST):ae(r.DEPTH_TEST)},setMask:function(K){k===K||M||(r.depthMask(K),k=K)},setFunc:function(K){if(L&&(K=jf[K]),Q!==K){switch(K){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}Q=K}},setLocked:function(K){M=K},setClear:function(K){z!==K&&(L&&(K=1-K),r.clearDepth(K),z=K)},reset:function(){M=!1,k=null,Q=null,z=null,L=!1}}},n=new function(){let M=!1,L=null,k=null,Q=null,z=null,K=null,Z=null,te=null,pe=null;return{setTest:function(ce){M||(ce?de(r.STENCIL_TEST):ae(r.STENCIL_TEST))},setMask:function(ce){L===ce||M||(r.stencilMask(ce),L=ce)},setFunc:function(ce,_e,we){k===ce&&Q===_e&&z===we||(r.stencilFunc(ce,_e,we),k=ce,Q=_e,z=we)},setOp:function(ce,_e,we){K===ce&&Z===_e&&te===we||(r.stencilOp(ce,_e,we),K=ce,Z=_e,te=we)},setLocked:function(ce){M=ce},setClear:function(ce){pe!==ce&&(r.clearStencil(ce),pe=ce)},reset:function(){M=!1,L=null,k=null,Q=null,z=null,K=null,Z=null,te=null,pe=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],d=null,u=!1,p=null,m=null,v=null,f=null,g=null,_=null,y=null,x=new ve(0,0,0),E=0,b=!1,R=null,I=null,U=null,P=null,F=null,B=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,H=0,q=r.getParameter(r.VERSION);q.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(q)[1]),W=H>=1):q.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),W=H>=2);let Y=null,ie={},ee=r.getParameter(r.SCISSOR_BOX),le=r.getParameter(r.VIEWPORT),he=new He().fromArray(ee),J=new He().fromArray(le);function se(M,L,k,Q){let z=new Uint8Array(4),K=r.createTexture();r.bindTexture(M,K),r.texParameteri(M,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(M,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Z=0;Z<k;Z++)M===r.TEXTURE_3D||M===r.TEXTURE_2D_ARRAY?r.texImage3D(L,0,r.RGBA,1,1,Q,0,r.RGBA,r.UNSIGNED_BYTE,z):r.texImage2D(L+Z,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,z);return K}let ue={};function de(M){o[M]!==!0&&(r.enable(M),o[M]=!0)}function ae(M){o[M]!==!1&&(r.disable(M),o[M]=!1)}ue[r.TEXTURE_2D]=se(r.TEXTURE_2D,r.TEXTURE_2D,1),ue[r.TEXTURE_CUBE_MAP]=se(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[r.TEXTURE_2D_ARRAY]=se(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),ue[r.TEXTURE_3D]=se(r.TEXTURE_3D,r.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),n.setClear(0),de(r.DEPTH_TEST),i.setFunc(3),N(!1),C(1),de(r.CULL_FACE),O(0);let A={[Qi]:r.FUNC_ADD,[Cd]:r.FUNC_SUBTRACT,[Id]:r.FUNC_REVERSE_SUBTRACT};A[103]=r.MIN,A[104]=r.MAX;let w={[Pd]:r.ZERO,[Ld]:r.ONE,[Dd]:r.SRC_COLOR,[Do]:r.SRC_ALPHA,[zd]:r.SRC_ALPHA_SATURATE,[Od]:r.DST_COLOR,[Nd]:r.DST_ALPHA,[Ud]:r.ONE_MINUS_SRC_COLOR,[Uo]:r.ONE_MINUS_SRC_ALPHA,[Bd]:r.ONE_MINUS_DST_COLOR,[Fd]:r.ONE_MINUS_DST_ALPHA,[kd]:r.CONSTANT_COLOR,[Hd]:r.ONE_MINUS_CONSTANT_COLOR,[Gd]:r.CONSTANT_ALPHA,[Vd]:r.ONE_MINUS_CONSTANT_ALPHA};function O(M,L,k,Q,z,K,Z,te,pe,ce){if(M!==0){if(u===!1&&(de(r.BLEND),u=!0),M===5)z=z||L,K=K||k,Z=Z||Q,L===m&&z===g||(r.blendEquationSeparate(A[L],A[z]),m=L,g=z),k===v&&Q===f&&K===_&&Z===y||(r.blendFuncSeparate(w[k],w[Q],w[K],w[Z]),v=k,f=Q,_=K,y=Z),te.equals(x)!==!1&&pe===E||(r.blendColor(te.r,te.g,te.b,pe),x.copy(te),E=pe),p=M,b=!1;else if(M!==p||ce!==b){if(m===Qi&&g===Qi||(r.blendEquation(r.FUNC_ADD),m=Qi,g=Qi),ce)switch(M){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}else switch(M){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}v=null,f=null,_=null,y=null,x.set(0,0,0),E=0,p=M,b=ce}}else u===!0&&(ae(r.BLEND),u=!1)}function N(M){R!==M&&(M?r.frontFace(r.CW):r.frontFace(r.CCW),R=M)}function C(M){M!==0?(de(r.CULL_FACE),M!==I&&(M===1?r.cullFace(r.BACK):M===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ae(r.CULL_FACE),I=M}function D(M,L,k){M?(de(r.POLYGON_OFFSET_FILL),P===L&&F===k||(r.polygonOffset(L,k),P=L,F=k)):ae(r.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:n},enable:de,disable:ae,bindFramebuffer:function(M,L){return l[M]!==L&&(r.bindFramebuffer(M,L),l[M]=L,M===r.DRAW_FRAMEBUFFER&&(l[r.FRAMEBUFFER]=L),M===r.FRAMEBUFFER&&(l[r.DRAW_FRAMEBUFFER]=L),!0)},drawBuffers:function(M,L){let k=h,Q=!1;if(M){k=c.get(L),k===void 0&&(k=[],c.set(L,k));let z=M.textures;if(k.length!==z.length||k[0]!==r.COLOR_ATTACHMENT0){for(let K=0,Z=z.length;K<Z;K++)k[K]=r.COLOR_ATTACHMENT0+K;k.length=z.length,Q=!0}}else k[0]!==r.BACK&&(k[0]=r.BACK,Q=!0);Q&&r.drawBuffers(k)},useProgram:function(M){return d!==M&&(r.useProgram(M),d=M,!0)},setBlending:O,setMaterial:function(M,L){M.side===2?ae(r.CULL_FACE):de(r.CULL_FACE);let k=M.side===1;L&&(k=!k),N(k),M.blending===1&&M.transparent===!1?O(0):O(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),i.setFunc(M.depthFunc),i.setTest(M.depthTest),i.setMask(M.depthWrite),t.setMask(M.colorWrite);let Q=M.stencilWrite;n.setTest(Q),Q&&(n.setMask(M.stencilWriteMask),n.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),n.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),D(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?de(r.SAMPLE_ALPHA_TO_COVERAGE):ae(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:N,setCullFace:C,setLineWidth:function(M){M!==U&&(W&&r.lineWidth(M),U=M)},setPolygonOffset:D,setScissorTest:function(M){M?de(r.SCISSOR_TEST):ae(r.SCISSOR_TEST)},activeTexture:function(M){M===void 0&&(M=r.TEXTURE0+B-1),Y!==M&&(r.activeTexture(M),Y=M)},bindTexture:function(M,L,k){k===void 0&&(k=Y===null?r.TEXTURE0+B-1:Y);let Q=ie[k];Q===void 0&&(Q={type:void 0,texture:void 0},ie[k]=Q),Q.type===M&&Q.texture===L||(Y!==k&&(r.activeTexture(k),Y=k),r.bindTexture(M,L||ue[M]),Q.type=M,Q.texture=L)},unbindTexture:function(){let M=ie[Y];M!==void 0&&M.type!==void 0&&(r.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},updateUBOMapping:function(M,L){let k=a.get(L);k===void 0&&(k=new WeakMap,a.set(L,k));let Q=k.get(M);Q===void 0&&(Q=r.getUniformBlockIndex(L,M.name),k.set(M,Q))},uniformBlockBinding:function(M,L){let k=a.get(L).get(M);s.get(L)!==k&&(r.uniformBlockBinding(L,k,M.__bindingPointIndex),s.set(L,k))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(M){console.error("THREE.WebGLState:",M)}},scissor:function(M){he.equals(M)===!1&&(r.scissor(M.x,M.y,M.z,M.w),he.copy(M))},viewport:function(M){J.equals(M)===!1&&(r.viewport(M.x,M.y,M.z,M.w),J.copy(M))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),i.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),o={},Y=null,ie={},l={},c=new WeakMap,h=[],d=null,u=!1,p=null,m=null,v=null,f=null,g=null,_=null,y=null,x=new ve(0,0,0),E=0,b=!1,R=null,I=null,U=null,P=null,F=null,he.set(0,0,r.canvas.width,r.canvas.height),J.set(0,0,r.canvas.width,r.canvas.height),t.reset(),i.reset(),n.reset()}}}function uu(r,e,t,i){let n=(function(s){switch(s){case Ni:case Wu:return{byteLength:1,components:1};case Ds:case ju:case $s:return{byteLength:2,components:1};case oc:case lc:return{byteLength:2,components:4};case en:case ac:case $t:return{byteLength:4,components:1};case Xu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(i);switch(t){case qu:case Zu:return r*e;case Ku:return r*e*2;case cc:case hc:return r*e/n.components*n.byteLength;case Ju:case uc:return r*e*2/n.components*n.byteLength;case Yu:return r*e*3/n.components*n.byteLength;case Qt:case dc:return r*e*4/n.components*n.byteLength;case Vr:case Wr:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case jr:case Xr:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Bo:case ko:return Math.max(r,16)*Math.max(e,8)/4;case Oo:case zo:return Math.max(r,8)*Math.max(e,8)/2;case Ho:case Go:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Vo:case Wo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case jo:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Xo:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case qo:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Zo:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Jo:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case $o:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case el:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case tl:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case il:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case nl:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case qr:case sl:case rl:return Math.ceil(r/4)*Math.ceil(e/4)*16;case $u:case al:return Math.ceil(r/4)*Math.ceil(e/4)*8;case ol:case ll:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qf(r,e,t,i,n,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator!="undefined"&&/OculusBrowser/g.test(navigator.userAgent),c=new ne,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,w){return p?new OffscreenCanvas(A,w):Ns("canvas")}function v(A,w,O){let N=1,C=ae(A);if((C.width>O||C.height>O)&&(N=O/Math.max(C.width,C.height)),N<1){if(typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&A instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&A instanceof ImageBitmap||typeof VideoFrame!="undefined"&&A instanceof VideoFrame){let D=Math.floor(N*C.width),M=Math.floor(N*C.height);d===void 0&&(d=m(D,M));let L=w?m(D,M):d;return L.width=D,L.height=M,L.getContext("2d").drawImage(A,0,0,D,M),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+D+"x"+M+")."),L}return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),A}return A}function f(A){return A.generateMipmaps}function g(A){r.generateMipmap(A)}function _(A){return A.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?r.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(A,w,O,N,C=!1){if(A!==null){if(r[A]!==void 0)return r[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let D=w;if(w===r.RED&&(O===r.FLOAT&&(D=r.R32F),O===r.HALF_FLOAT&&(D=r.R16F),O===r.UNSIGNED_BYTE&&(D=r.R8)),w===r.RED_INTEGER&&(O===r.UNSIGNED_BYTE&&(D=r.R8UI),O===r.UNSIGNED_SHORT&&(D=r.R16UI),O===r.UNSIGNED_INT&&(D=r.R32UI),O===r.BYTE&&(D=r.R8I),O===r.SHORT&&(D=r.R16I),O===r.INT&&(D=r.R32I)),w===r.RG&&(O===r.FLOAT&&(D=r.RG32F),O===r.HALF_FLOAT&&(D=r.RG16F),O===r.UNSIGNED_BYTE&&(D=r.RG8)),w===r.RG_INTEGER&&(O===r.UNSIGNED_BYTE&&(D=r.RG8UI),O===r.UNSIGNED_SHORT&&(D=r.RG16UI),O===r.UNSIGNED_INT&&(D=r.RG32UI),O===r.BYTE&&(D=r.RG8I),O===r.SHORT&&(D=r.RG16I),O===r.INT&&(D=r.RG32I)),w===r.RGB_INTEGER&&(O===r.UNSIGNED_BYTE&&(D=r.RGB8UI),O===r.UNSIGNED_SHORT&&(D=r.RGB16UI),O===r.UNSIGNED_INT&&(D=r.RGB32UI),O===r.BYTE&&(D=r.RGB8I),O===r.SHORT&&(D=r.RGB16I),O===r.INT&&(D=r.RGB32I)),w===r.RGBA_INTEGER&&(O===r.UNSIGNED_BYTE&&(D=r.RGBA8UI),O===r.UNSIGNED_SHORT&&(D=r.RGBA16UI),O===r.UNSIGNED_INT&&(D=r.RGBA32UI),O===r.BYTE&&(D=r.RGBA8I),O===r.SHORT&&(D=r.RGBA16I),O===r.INT&&(D=r.RGBA32I)),w===r.RGB&&O===r.UNSIGNED_INT_5_9_9_9_REV&&(D=r.RGB9_E5),w===r.RGBA){let M=C?Aa:Oe.getTransfer(N);O===r.FLOAT&&(D=r.RGBA32F),O===r.HALF_FLOAT&&(D=r.RGBA16F),O===r.UNSIGNED_BYTE&&(D=M===We?r.SRGB8_ALPHA8:r.RGBA8),O===r.UNSIGNED_SHORT_4_4_4_4&&(D=r.RGBA4),O===r.UNSIGNED_SHORT_5_5_5_1&&(D=r.RGB5_A1)}return D!==r.R16F&&D!==r.R32F&&D!==r.RG16F&&D!==r.RG32F&&D!==r.RGBA16F&&D!==r.RGBA32F||e.get("EXT_color_buffer_float"),D}function x(A,w){let O;return A?w===null||w===en||w===Hn?O=r.DEPTH24_STENCIL8:w===$t?O=r.DEPTH32F_STENCIL8:w===Ds&&(O=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===en||w===Hn?O=r.DEPTH_COMPONENT24:w===$t?O=r.DEPTH_COMPONENT32F:w===Ds&&(O=r.DEPTH_COMPONENT16),O}function E(A,w){return f(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ct&&A.minFilter!==Tt?Math.log2(Math.max(w.width,w.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?w.mipmaps.length:1}function b(A){let w=A.target;w.removeEventListener("dispose",b),(function(O){let N=i.get(O);if(N.__webglInit===void 0)return;let C=O.source,D=u.get(C);if(D){let M=D[N.__cacheKey];M.usedTimes--,M.usedTimes===0&&I(O),Object.keys(D).length===0&&u.delete(C)}i.remove(O)})(w),w.isVideoTexture&&h.delete(w)}function R(A){let w=A.target;w.removeEventListener("dispose",R),(function(O){let N=i.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),i.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let D=0;D<6;D++){if(Array.isArray(N.__webglFramebuffer[D]))for(let M=0;M<N.__webglFramebuffer[D].length;M++)r.deleteFramebuffer(N.__webglFramebuffer[D][M]);else r.deleteFramebuffer(N.__webglFramebuffer[D]);N.__webglDepthbuffer&&r.deleteRenderbuffer(N.__webglDepthbuffer[D])}else{if(Array.isArray(N.__webglFramebuffer))for(let D=0;D<N.__webglFramebuffer.length;D++)r.deleteFramebuffer(N.__webglFramebuffer[D]);else r.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&r.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&r.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let D=0;D<N.__webglColorRenderbuffer.length;D++)N.__webglColorRenderbuffer[D]&&r.deleteRenderbuffer(N.__webglColorRenderbuffer[D]);N.__webglDepthRenderbuffer&&r.deleteRenderbuffer(N.__webglDepthRenderbuffer)}let C=O.textures;for(let D=0,M=C.length;D<M;D++){let L=i.get(C[D]);L.__webglTexture&&(r.deleteTexture(L.__webglTexture),a.memory.textures--),i.remove(C[D])}i.remove(O)})(w)}function I(A){let w=i.get(A);r.deleteTexture(w.__webglTexture);let O=A.source;delete u.get(O)[w.__cacheKey],a.memory.textures--}let U=0;function P(A,w){let O=i.get(A);if(A.isVideoTexture&&(function(N){let C=a.render.frame;h.get(N)!==C&&(h.set(N,C),N.update())})(A),A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){let N=A.image;if(N===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(N.complete!==!1)return void Y(O,A,w);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,O.__webglTexture,r.TEXTURE0+w)}let F={[It]:r.REPEAT,[ri]:r.CLAMP_TO_EDGE,[Ls]:r.MIRRORED_REPEAT},B={[Ct]:r.NEAREST,[rc]:r.NEAREST_MIPMAP_NEAREST,[Un]:r.NEAREST_MIPMAP_LINEAR,[Tt]:r.LINEAR,[As]:r.LINEAR_MIPMAP_NEAREST,[mi]:r.LINEAR_MIPMAP_LINEAR},W={[Qd]:r.NEVER,[ap]:r.ALWAYS,[ep]:r.LESS,[ip]:r.LEQUAL,[tp]:r.EQUAL,[rp]:r.GEQUAL,[np]:r.GREATER,[sp]:r.NOTEQUAL};function H(A,w){if(w.type!==$t||e.has("OES_texture_float_linear")!==!1||w.magFilter!==Tt&&w.magFilter!==As&&w.magFilter!==Un&&w.magFilter!==mi&&w.minFilter!==Tt&&w.minFilter!==As&&w.minFilter!==Un&&w.minFilter!==mi||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(A,r.TEXTURE_WRAP_S,F[w.wrapS]),r.texParameteri(A,r.TEXTURE_WRAP_T,F[w.wrapT]),A!==r.TEXTURE_3D&&A!==r.TEXTURE_2D_ARRAY||r.texParameteri(A,r.TEXTURE_WRAP_R,F[w.wrapR]),r.texParameteri(A,r.TEXTURE_MAG_FILTER,B[w.magFilter]),r.texParameteri(A,r.TEXTURE_MIN_FILTER,B[w.minFilter]),w.compareFunction&&(r.texParameteri(A,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(A,r.TEXTURE_COMPARE_FUNC,W[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ct||w.minFilter!==Un&&w.minFilter!==mi||w.type===$t&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");r.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function q(A,w){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,w.addEventListener("dispose",b));let N=w.source,C=u.get(N);C===void 0&&(C={},u.set(N,C));let D=(function(M){let L=[];return L.push(M.wrapS),L.push(M.wrapT),L.push(M.wrapR||0),L.push(M.magFilter),L.push(M.minFilter),L.push(M.anisotropy),L.push(M.internalFormat),L.push(M.format),L.push(M.type),L.push(M.generateMipmaps),L.push(M.premultiplyAlpha),L.push(M.flipY),L.push(M.unpackAlignment),L.push(M.colorSpace),L.join()})(w);if(D!==A.__cacheKey){C[D]===void 0&&(C[D]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,O=!0),C[D].usedTimes++;let M=C[A.__cacheKey];M!==void 0&&(C[A.__cacheKey].usedTimes--,M.usedTimes===0&&I(w)),A.__cacheKey=D,A.__webglTexture=C[D].texture}return O}function Y(A,w,O){let N=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(N=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(N=r.TEXTURE_3D);let C=q(A,w),D=w.source;t.bindTexture(N,A.__webglTexture,r.TEXTURE0+O);let M=i.get(D);if(D.version!==M.__version||C===!0){t.activeTexture(r.TEXTURE0+O);let L=Oe.getPrimaries(Oe.workingColorSpace),k=w.colorSpace===Dn?null:Oe.getPrimaries(w.colorSpace),Q=w.colorSpace===Dn||L===k?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let z=v(w.image,!1,n.maxTextureSize);z=de(w,z);let K=s.convert(w.format,w.colorSpace),Z=s.convert(w.type),te,pe=y(w.internalFormat,K,Z,w.colorSpace,w.isVideoTexture);H(N,w);let ce=w.mipmaps,_e=w.isVideoTexture!==!0,we=M.__version===void 0||C===!0,ze=D.dataReady,Le=E(w,z);if(w.isDepthTexture)pe=x(w.format===Gn,w.type),we&&(_e?t.texStorage2D(r.TEXTURE_2D,1,pe,z.width,z.height):t.texImage2D(r.TEXTURE_2D,0,pe,z.width,z.height,0,K,Z,null));else if(w.isDataTexture)if(ce.length>0){_e&&we&&t.texStorage2D(r.TEXTURE_2D,Le,pe,ce[0].width,ce[0].height);for(let ye=0,ke=ce.length;ye<ke;ye++)te=ce[ye],_e?ze&&t.texSubImage2D(r.TEXTURE_2D,ye,0,0,te.width,te.height,K,Z,te.data):t.texImage2D(r.TEXTURE_2D,ye,pe,te.width,te.height,0,K,Z,te.data);w.generateMipmaps=!1}else _e?(we&&t.texStorage2D(r.TEXTURE_2D,Le,pe,z.width,z.height),ze&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,z.width,z.height,K,Z,z.data)):t.texImage2D(r.TEXTURE_2D,0,pe,z.width,z.height,0,K,Z,z.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){_e&&we&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Le,pe,ce[0].width,ce[0].height,z.depth);for(let ye=0,ke=ce.length;ye<ke;ye++)if(te=ce[ye],w.format!==Qt)if(K!==null)if(_e){if(ze)if(w.layerUpdates.size>0){let Xe=uu(te.width,te.height,w.format,w.type);for(let Qe of w.layerUpdates){let me=te.data.subarray(Qe*Xe/te.data.BYTES_PER_ELEMENT,(Qe+1)*Xe/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,Qe,te.width,te.height,1,K,me)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,0,te.width,te.height,z.depth,K,te.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ye,pe,te.width,te.height,z.depth,0,te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?ze&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,0,te.width,te.height,z.depth,K,Z,te.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ye,pe,te.width,te.height,z.depth,0,K,Z,te.data)}else{_e&&we&&t.texStorage2D(r.TEXTURE_2D,Le,pe,ce[0].width,ce[0].height);for(let ye=0,ke=ce.length;ye<ke;ye++)te=ce[ye],w.format!==Qt?K!==null?_e?ze&&t.compressedTexSubImage2D(r.TEXTURE_2D,ye,0,0,te.width,te.height,K,te.data):t.compressedTexImage2D(r.TEXTURE_2D,ye,pe,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?ze&&t.texSubImage2D(r.TEXTURE_2D,ye,0,0,te.width,te.height,K,Z,te.data):t.texImage2D(r.TEXTURE_2D,ye,pe,te.width,te.height,0,K,Z,te.data)}else if(w.isDataArrayTexture)if(_e){if(we&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Le,pe,z.width,z.height,z.depth),ze)if(w.layerUpdates.size>0){let ye=uu(z.width,z.height,w.format,w.type);for(let ke of w.layerUpdates){let Xe=z.data.subarray(ke*ye/z.data.BYTES_PER_ELEMENT,(ke+1)*ye/z.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ke,z.width,z.height,1,K,Z,Xe)}w.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,K,Z,z.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,pe,z.width,z.height,z.depth,0,K,Z,z.data);else if(w.isData3DTexture)_e?(we&&t.texStorage3D(r.TEXTURE_3D,Le,pe,z.width,z.height,z.depth),ze&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,K,Z,z.data)):t.texImage3D(r.TEXTURE_3D,0,pe,z.width,z.height,z.depth,0,K,Z,z.data);else if(w.isFramebufferTexture){if(we)if(_e)t.texStorage2D(r.TEXTURE_2D,Le,pe,z.width,z.height);else{let ye=z.width,ke=z.height;for(let Xe=0;Xe<Le;Xe++)t.texImage2D(r.TEXTURE_2D,Xe,pe,ye,ke,0,K,Z,null),ye>>=1,ke>>=1}}else if(ce.length>0){if(_e&&we){let ye=ae(ce[0]);t.texStorage2D(r.TEXTURE_2D,Le,pe,ye.width,ye.height)}for(let ye=0,ke=ce.length;ye<ke;ye++)te=ce[ye],_e?ze&&t.texSubImage2D(r.TEXTURE_2D,ye,0,0,K,Z,te):t.texImage2D(r.TEXTURE_2D,ye,pe,K,Z,te);w.generateMipmaps=!1}else if(_e){if(we){let ye=ae(z);t.texStorage2D(r.TEXTURE_2D,Le,pe,ye.width,ye.height)}ze&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,K,Z,z)}else t.texImage2D(r.TEXTURE_2D,0,pe,K,Z,z);f(w)&&g(N),M.__version=D.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function ie(A,w,O,N,C,D){let M=s.convert(O.format,O.colorSpace),L=s.convert(O.type),k=y(O.internalFormat,M,L,O.colorSpace),Q=i.get(w),z=i.get(O);if(z.__renderTarget=w,!Q.__hasExternalTextures){let K=Math.max(1,w.width>>D),Z=Math.max(1,w.height>>D);C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY?t.texImage3D(C,D,k,K,Z,w.depth,0,M,L,null):t.texImage2D(C,D,k,K,Z,0,M,L,null)}t.bindFramebuffer(r.FRAMEBUFFER,A),ue(w)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,N,C,z.__webglTexture,0,se(w)):(C===r.TEXTURE_2D||C>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&C<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,N,C,z.__webglTexture,D),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ee(A,w,O){if(r.bindRenderbuffer(r.RENDERBUFFER,A),w.depthBuffer){let N=w.depthTexture,C=N&&N.isDepthTexture?N.type:null,D=x(w.stencilBuffer,C),M=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,L=se(w);ue(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,L,D,w.width,w.height):O?r.renderbufferStorageMultisample(r.RENDERBUFFER,L,D,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,D,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,M,r.RENDERBUFFER,A)}else{let N=w.textures;for(let C=0;C<N.length;C++){let D=N[C],M=s.convert(D.format,D.colorSpace),L=s.convert(D.type),k=y(D.internalFormat,M,L,D.colorSpace),Q=se(w);O&&ue(w)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Q,k,w.width,w.height):ue(w)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Q,k,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,k,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function le(A){let w=i.get(A),O=A.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==A.depthTexture){let N=A.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),N){let C=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,N.removeEventListener("dispose",C)};N.addEventListener("dispose",C),w.__depthDisposeCallback=C}w.__boundDepthTexture=N}if(A.depthTexture&&!w.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");(function(N,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,N),!C.depthTexture||!C.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let D=i.get(C.depthTexture);D.__renderTarget=C,D.__webglTexture&&C.depthTexture.image.width===C.width&&C.depthTexture.image.height===C.height||(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),P(C.depthTexture,0);let M=D.__webglTexture,L=se(C);if(C.depthTexture.format===Us)ue(C)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,M,0,L):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,M,0);else{if(C.depthTexture.format!==Gn)throw new Error("Unknown depthTexture format");ue(C)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,M,0,L):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,M,0)}})(w.__webglFramebuffer,A)}else if(O){w.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[N]),w.__webglDepthbuffer[N]===void 0)w.__webglDepthbuffer[N]=r.createRenderbuffer(),ee(w.__webglDepthbuffer[N],A,!1);else{let C=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,D=w.__webglDepthbuffer[N];r.bindRenderbuffer(r.RENDERBUFFER,D),r.framebufferRenderbuffer(r.FRAMEBUFFER,C,r.RENDERBUFFER,D)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),ee(w.__webglDepthbuffer,A,!1);else{let N=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,C=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,C),r.framebufferRenderbuffer(r.FRAMEBUFFER,N,r.RENDERBUFFER,C)}t.bindFramebuffer(r.FRAMEBUFFER,null)}let he=[],J=[];function se(A){return Math.min(n.maxSamples,A.samples)}function ue(A){let w=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function de(A,w){let O=A.colorSpace,N=A.format,C=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==wt&&O!==Dn&&(Oe.getTransfer(O)===We?N===Qt&&C===Ni||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),w}function ae(A){return typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame!="undefined"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=function(){let A=U;return A>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+n.maxTextures),U+=1,A},this.resetTextureUnits=function(){U=0},this.setTexture2D=P,this.setTexture2DArray=function(A,w){let O=i.get(A);A.version>0&&O.__version!==A.version?Y(O,A,w):t.bindTexture(r.TEXTURE_2D_ARRAY,O.__webglTexture,r.TEXTURE0+w)},this.setTexture3D=function(A,w){let O=i.get(A);A.version>0&&O.__version!==A.version?Y(O,A,w):t.bindTexture(r.TEXTURE_3D,O.__webglTexture,r.TEXTURE0+w)},this.setTextureCube=function(A,w){let O=i.get(A);A.version>0&&O.__version!==A.version?(function(N,C,D){if(C.image.length!==6)return;let M=q(N,C),L=C.source;t.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture,r.TEXTURE0+D);let k=i.get(L);if(L.version!==k.__version||M===!0){t.activeTexture(r.TEXTURE0+D);let Q=Oe.getPrimaries(Oe.workingColorSpace),z=C.colorSpace===Dn?null:Oe.getPrimaries(C.colorSpace),K=C.colorSpace===Dn||Q===z?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let Z=C.isCompressedTexture||C.image[0].isCompressedTexture,te=C.image[0]&&C.image[0].isDataTexture,pe=[];for(let me=0;me<6;me++)pe[me]=Z||te?te?C.image[me].image:C.image[me]:v(C.image[me],!0,n.maxCubemapSize),pe[me]=de(C,pe[me]);let ce=pe[0],_e=s.convert(C.format,C.colorSpace),we=s.convert(C.type),ze=y(C.internalFormat,_e,we,C.colorSpace),Le=C.isVideoTexture!==!0,ye=k.__version===void 0||M===!0,ke=L.dataReady,Xe,Qe=E(C,ce);if(H(r.TEXTURE_CUBE_MAP,C),Z){Le&&ye&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Qe,ze,ce.width,ce.height);for(let me=0;me<6;me++){Xe=pe[me].mipmaps;for(let Ne=0;Ne<Xe.length;Ne++){let je=Xe[Ne];C.format!==Qt?_e!==null?Le?ke&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne,0,0,je.width,je.height,_e,je.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne,ze,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?ke&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne,0,0,je.width,je.height,_e,we,je.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne,ze,je.width,je.height,0,_e,we,je.data)}}}else{if(Xe=C.mipmaps,Le&&ye){Xe.length>0&&Qe++;let me=ae(pe[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Qe,ze,me.width,me.height)}for(let me=0;me<6;me++)if(te){Le?ke&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,pe[me].width,pe[me].height,_e,we,pe[me].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ze,pe[me].width,pe[me].height,0,_e,we,pe[me].data);for(let Ne=0;Ne<Xe.length;Ne++){let je=Xe[Ne].image[me].image;Le?ke&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne+1,0,0,je.width,je.height,_e,we,je.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne+1,ze,je.width,je.height,0,_e,we,je.data)}}else{Le?ke&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,_e,we,pe[me]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ze,_e,we,pe[me]);for(let Ne=0;Ne<Xe.length;Ne++){let je=Xe[Ne];Le?ke&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne+1,0,0,_e,we,je.image[me]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne+1,ze,_e,we,je.image[me])}}}f(C)&&g(r.TEXTURE_CUBE_MAP),k.__version=L.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version})(O,A,w):t.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+w)},this.rebindTextures=function(A,w,O){let N=i.get(A);w!==void 0&&ie(N.__webglFramebuffer,A,A.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),O!==void 0&&le(A)},this.setupRenderTarget=function(A){let w=A.texture,O=i.get(A),N=i.get(w);A.addEventListener("dispose",R);let C=A.textures,D=A.isWebGLCubeRenderTarget===!0,M=C.length>1;if(M||(N.__webglTexture===void 0&&(N.__webglTexture=r.createTexture()),N.__version=w.version,a.memory.textures++),D){O.__webglFramebuffer=[];for(let L=0;L<6;L++)if(w.mipmaps&&w.mipmaps.length>0){O.__webglFramebuffer[L]=[];for(let k=0;k<w.mipmaps.length;k++)O.__webglFramebuffer[L][k]=r.createFramebuffer()}else O.__webglFramebuffer[L]=r.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){O.__webglFramebuffer=[];for(let L=0;L<w.mipmaps.length;L++)O.__webglFramebuffer[L]=r.createFramebuffer()}else O.__webglFramebuffer=r.createFramebuffer();if(M)for(let L=0,k=C.length;L<k;L++){let Q=i.get(C[L]);Q.__webglTexture===void 0&&(Q.__webglTexture=r.createTexture(),a.memory.textures++)}if(A.samples>0&&ue(A)===!1){O.__webglMultisampledFramebuffer=r.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let L=0;L<C.length;L++){let k=C[L];O.__webglColorRenderbuffer[L]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,O.__webglColorRenderbuffer[L]);let Q=s.convert(k.format,k.colorSpace),z=s.convert(k.type),K=y(k.internalFormat,Q,z,k.colorSpace,A.isXRRenderTarget===!0),Z=se(A);r.renderbufferStorageMultisample(r.RENDERBUFFER,Z,K,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+L,r.RENDERBUFFER,O.__webglColorRenderbuffer[L])}r.bindRenderbuffer(r.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=r.createRenderbuffer(),ee(O.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(D){t.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture),H(r.TEXTURE_CUBE_MAP,w);for(let L=0;L<6;L++)if(w.mipmaps&&w.mipmaps.length>0)for(let k=0;k<w.mipmaps.length;k++)ie(O.__webglFramebuffer[L][k],A,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+L,k);else ie(O.__webglFramebuffer[L],A,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+L,0);f(w)&&g(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(M){for(let L=0,k=C.length;L<k;L++){let Q=C[L],z=i.get(Q);t.bindTexture(r.TEXTURE_2D,z.__webglTexture),H(r.TEXTURE_2D,Q),ie(O.__webglFramebuffer,A,Q,r.COLOR_ATTACHMENT0+L,r.TEXTURE_2D,0),f(Q)&&g(r.TEXTURE_2D)}t.unbindTexture()}else{let L=r.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(L=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(L,N.__webglTexture),H(L,w),w.mipmaps&&w.mipmaps.length>0)for(let k=0;k<w.mipmaps.length;k++)ie(O.__webglFramebuffer[k],A,w,r.COLOR_ATTACHMENT0,L,k);else ie(O.__webglFramebuffer,A,w,r.COLOR_ATTACHMENT0,L,0);f(w)&&g(L),t.unbindTexture()}A.depthBuffer&&le(A)},this.updateRenderTargetMipmap=function(A){let w=A.textures;for(let O=0,N=w.length;O<N;O++){let C=w[O];if(f(C)){let D=_(A),M=i.get(C).__webglTexture;t.bindTexture(D,M),g(D),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(A){if(A.samples>0){if(ue(A)===!1){let w=A.textures,O=A.width,N=A.height,C=r.COLOR_BUFFER_BIT,D=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,M=i.get(A),L=w.length>1;if(L)for(let k=0;k<w.length;k++)t.bindFramebuffer(r.FRAMEBUFFER,M.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,M.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,M.__webglFramebuffer);for(let k=0;k<w.length;k++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(C|=r.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(C|=r.STENCIL_BUFFER_BIT)),L){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,M.__webglColorRenderbuffer[k]);let Q=i.get(w[k]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Q,0)}r.blitFramebuffer(0,0,O,N,0,0,O,N,C,r.NEAREST),l===!0&&(he.length=0,J.length=0,he.push(r.COLOR_ATTACHMENT0+k),A.depthBuffer&&A.resolveDepthBuffer===!1&&(he.push(D),J.push(D),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,J)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),L)for(let k=0;k<w.length;k++){t.bindFramebuffer(r.FRAMEBUFFER,M.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.RENDERBUFFER,M.__webglColorRenderbuffer[k]);let Q=i.get(w[k]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+k,r.TEXTURE_2D,Q,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,M.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let w=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}},this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=ue}function Yf(r,e){return{convert:function(t,i=""){let n,s=Oe.getTransfer(i);if(t===Ni)return r.UNSIGNED_BYTE;if(t===oc)return r.UNSIGNED_SHORT_4_4_4_4;if(t===lc)return r.UNSIGNED_SHORT_5_5_5_1;if(t===Xu)return r.UNSIGNED_INT_5_9_9_9_REV;if(t===Wu)return r.BYTE;if(t===ju)return r.SHORT;if(t===Ds)return r.UNSIGNED_SHORT;if(t===ac)return r.INT;if(t===en)return r.UNSIGNED_INT;if(t===$t)return r.FLOAT;if(t===$s)return r.HALF_FLOAT;if(t===qu)return r.ALPHA;if(t===Yu)return r.RGB;if(t===Qt)return r.RGBA;if(t===Zu)return r.LUMINANCE;if(t===Ku)return r.LUMINANCE_ALPHA;if(t===Us)return r.DEPTH_COMPONENT;if(t===Gn)return r.DEPTH_STENCIL;if(t===cc)return r.RED;if(t===hc)return r.RED_INTEGER;if(t===Ju)return r.RG;if(t===uc)return r.RG_INTEGER;if(t===dc)return r.RGBA_INTEGER;if(t===Vr||t===Wr||t===jr||t===Xr)if(s===We){if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n===null)return null;if(t===Vr)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Wr)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===jr)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Xr)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(n=e.get("WEBGL_compressed_texture_s3tc"),n===null)return null;if(t===Vr)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Wr)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===jr)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Xr)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Oo||t===Bo||t===zo||t===ko){if(n=e.get("WEBGL_compressed_texture_pvrtc"),n===null)return null;if(t===Oo)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Bo)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===zo)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===ko)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Ho||t===Go||t===Vo){if(n=e.get("WEBGL_compressed_texture_etc"),n===null)return null;if(t===Ho||t===Go)return s===We?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(t===Vo)return s===We?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}if(t===Wo||t===jo||t===Xo||t===qo||t===Yo||t===Zo||t===Ko||t===Jo||t===$o||t===Qo||t===el||t===tl||t===il||t===nl){if(n=e.get("WEBGL_compressed_texture_astc"),n===null)return null;if(t===Wo)return s===We?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===jo)return s===We?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Xo)return s===We?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===qo)return s===We?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Yo)return s===We?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Zo)return s===We?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Ko)return s===We?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Jo)return s===We?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===$o)return s===We?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Qo)return s===We?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===el)return s===We?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===tl)return s===We?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===il)return s===We?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===nl)return s===We?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===qr||t===sl||t===rl){if(n=e.get("EXT_texture_compression_bptc"),n===null)return null;if(t===qr)return s===We?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===sl)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===rl)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===$u||t===al||t===ol||t===ll){if(n=e.get("EXT_texture_compression_rgtc"),n===null)return null;if(t===qr)return n.COMPRESSED_RED_RGTC1_EXT;if(t===al)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===ol)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===ll)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Hn?r.UNSIGNED_INT_24_8:r[t]!==void 0?r[t]:null}}}var Tl=class extends st{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},mt=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zf={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new S,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new S),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new S,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new S),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let f=t.getJointPose(v,i),g=this._getHandJoint(c,v);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zf)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new mt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},wl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let n=new gt;e.properties.get(n).__webglTexture=t.texture,t.depthNear==i.depthNear&&t.depthFar==i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new oi({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xe(new Oi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},El=class extends Fi{constructor(e,t){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,m=null,v=new wl,f=t.getContextAttributes(),g=null,_=null,y=[],x=[],E=new ne,b=null,R=new st;R.viewport=new He;let I=new st;I.viewport=new He;let U=[R,I],P=new Tl,F=null,B=null;function W(J){let se=x.indexOf(J.inputSource);if(se===-1)return;let ue=y[se];ue!==void 0&&(ue.update(J.inputSource,J.frame,c||a),ue.dispatchEvent({type:J.type,data:J.inputSource}))}function H(){n.removeEventListener("select",W),n.removeEventListener("selectstart",W),n.removeEventListener("selectend",W),n.removeEventListener("squeeze",W),n.removeEventListener("squeezestart",W),n.removeEventListener("squeezeend",W),n.removeEventListener("end",H),n.removeEventListener("inputsourceschange",q);for(let J=0;J<y.length;J++){let se=x[J];se!==null&&(x[J]=null,y[J].disconnect(se))}F=null,B=null,v.reset(),e.setRenderTarget(g),p=null,u=null,d=null,n=null,_=null,he.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}function q(J){for(let se=0;se<J.removed.length;se++){let ue=J.removed[se],de=x.indexOf(ue);de>=0&&(x[de]=null,y[de].disconnect(ue))}for(let se=0;se<J.added.length;se++){let ue=J.added[se],de=x.indexOf(ue);if(de===-1){for(let A=0;A<y.length;A++){if(A>=x.length){x.push(ue),de=A;break}if(x[A]===null){x[A]=ue,de=A;break}}if(de===-1)break}let ae=y[de];ae&&ae.connect(ue)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let se=y[J];return se===void 0&&(se=new Cs,y[J]=se),se.getTargetRaySpace()},this.getControllerGrip=function(J){let se=y[J];return se===void 0&&(se=new Cs,y[J]=se),se.getGripSpace()},this.getHand=function(J){let se=y[J];return se===void 0&&(se=new Cs,y[J]=se),se.getHandSpace()},this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(J){if(n=J,n!==null){if(g=e.getRenderTarget(),n.addEventListener("select",W),n.addEventListener("selectstart",W),n.addEventListener("selectend",W),n.addEventListener("squeeze",W),n.addEventListener("squeezestart",W),n.addEventListener("squeezeend",W),n.addEventListener("end",H),n.addEventListener("inputsourceschange",q),f.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(E),n.renderState.layers===void 0){let se={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,t,se),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new ei(p.framebufferWidth,p.framebufferHeight,{format:Qt,type:Ni,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}else{let se=null,ue=null,de=null;f.depth&&(de=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=f.stencil?Gn:Us,ue=f.stencil?Hn:en);let ae={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:s};d=new XRWebGLBinding(n,t),u=d.createProjectionLayer(ae),n.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new ei(u.textureWidth,u.textureHeight,{format:Qt,type:Ni,depthTexture:new ea(u.textureWidth,u.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),he.setContext(n),he.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let Y=new S,ie=new S;function ee(J,se){se===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(se.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(n===null)return;let se=J.near,ue=J.far;v.texture!==null&&(v.depthNear>0&&(se=v.depthNear),v.depthFar>0&&(ue=v.depthFar)),P.near=I.near=R.near=se,P.far=I.far=R.far=ue,F===P.near&&B===P.far||(n.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,B=P.far),R.layers.mask=2|J.layers.mask,I.layers.mask=4|J.layers.mask,P.layers.mask=R.layers.mask|I.layers.mask;let de=J.parent,ae=P.cameras;ee(P,de);for(let A=0;A<ae.length;A++)ee(ae[A],de);ae.length===2?(function(A,w,O){Y.setFromMatrixPosition(w.matrixWorld),ie.setFromMatrixPosition(O.matrixWorld);let N=Y.distanceTo(ie),C=w.projectionMatrix.elements,D=O.projectionMatrix.elements,M=C[14]/(C[10]-1),L=C[14]/(C[10]+1),k=(C[9]+1)/C[5],Q=(C[9]-1)/C[5],z=(C[8]-1)/C[0],K=(D[8]+1)/D[0],Z=M*z,te=M*K,pe=N/(-z+K),ce=pe*-z;if(w.matrixWorld.decompose(A.position,A.quaternion,A.scale),A.translateX(ce),A.translateZ(pe),A.matrixWorld.compose(A.position,A.quaternion,A.scale),A.matrixWorldInverse.copy(A.matrixWorld).invert(),C[10]===-1)A.projectionMatrix.copy(w.projectionMatrix),A.projectionMatrixInverse.copy(w.projectionMatrixInverse);else{let _e=M+pe,we=L+pe,ze=Z-ce,Le=te+(N-ce),ye=k*L/we*_e,ke=Q*L/we*_e;A.projectionMatrix.makePerspective(ze,Le,ye,ke,_e,we),A.projectionMatrixInverse.copy(A.projectionMatrix).invert()}})(P,R,I):P.projectionMatrix.copy(R.projectionMatrix),(function(A,w,O){O===null?A.matrix.copy(w.matrixWorld):(A.matrix.copy(O.matrixWorld),A.matrix.invert(),A.matrix.multiply(w.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(w.projectionMatrix),A.projectionMatrixInverse.copy(w.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=2*Xn*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)})(J,P,de)},this.getCamera=function(){return P},this.getFoveation=function(){if(u!==null||p!==null)return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(P)};let le=null,he=new nd;he.setAnimationLoop((function(J,se){if(h=se.getViewerPose(c||a),m=se,h!==null){let ue=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let de=!1;ue.length!==P.cameras.length&&(P.cameras.length=0,de=!0);for(let A=0;A<ue.length;A++){let w=ue[A],O=null;if(p!==null)O=p.getViewport(w);else{let C=d.getViewSubImage(u,w);O=C.viewport,A===0&&(e.setRenderTargetTextures(_,C.colorTexture,u.ignoreDepthValues?void 0:C.depthStencilTexture),e.setRenderTarget(_))}let N=U[A];N===void 0&&(N=new st,N.layers.enable(A),N.viewport=new He,U[A]=N),N.matrix.fromArray(w.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(w.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(O.x,O.y,O.width,O.height),A===0&&(P.matrix.copy(N.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),de===!0&&P.cameras.push(N)}let ae=n.enabledFeatures;if(ae&&ae.includes("depth-sensing")){let A=d.getDepthInformation(ue[0]);A&&A.isValid&&A.texture&&v.init(e,A,n.renderState)}}for(let ue=0;ue<y.length;ue++){let de=x[ue],ae=y[ue];de!==null&&ae!==void 0&&ae.update(de,se,c||a)}le&&le(J,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),m=null})),this.setAnimationLoop=function(J){le=J},this.dispose=function(){}}},Ji=new ai,Kf=new Me;function Jf(r,e){function t(n,s){n.matrixAutoUpdate===!0&&n.updateMatrix(),s.value.copy(n.matrix)}function i(n,s){n.opacity.value=s.opacity,s.color&&n.diffuse.value.copy(s.color),s.emissive&&n.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(n.map.value=s.map,t(s.map,n.mapTransform)),s.alphaMap&&(n.alphaMap.value=s.alphaMap,t(s.alphaMap,n.alphaMapTransform)),s.bumpMap&&(n.bumpMap.value=s.bumpMap,t(s.bumpMap,n.bumpMapTransform),n.bumpScale.value=s.bumpScale,s.side===1&&(n.bumpScale.value*=-1)),s.normalMap&&(n.normalMap.value=s.normalMap,t(s.normalMap,n.normalMapTransform),n.normalScale.value.copy(s.normalScale),s.side===1&&n.normalScale.value.negate()),s.displacementMap&&(n.displacementMap.value=s.displacementMap,t(s.displacementMap,n.displacementMapTransform),n.displacementScale.value=s.displacementScale,n.displacementBias.value=s.displacementBias),s.emissiveMap&&(n.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,n.emissiveMapTransform)),s.specularMap&&(n.specularMap.value=s.specularMap,t(s.specularMap,n.specularMapTransform)),s.alphaTest>0&&(n.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(n.envMap.value=o,Ji.copy(l),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),n.envMapRotation.value.setFromMatrix4(Kf.makeRotationFromEuler(Ji)),n.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,n.reflectivity.value=s.reflectivity,n.ior.value=s.ior,n.refractionRatio.value=s.refractionRatio),s.lightMap&&(n.lightMap.value=s.lightMap,n.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,n.lightMapTransform)),s.aoMap&&(n.aoMap.value=s.aoMap,n.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,s){s.color.getRGB(n.fogColor.value,id(r)),s.isFog?(n.fogNear.value=s.near,n.fogFar.value=s.far):s.isFogExp2&&(n.fogDensity.value=s.density)},refreshMaterialUniforms:function(n,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(n,s):s.isMeshToonMaterial?(i(n,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(n,s)):s.isMeshPhongMaterial?(i(n,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(n,s)):s.isMeshStandardMaterial?(i(n,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(n,s),s.isMeshPhysicalMaterial&&(function(c,h,d){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(n,s,l)):s.isMeshMatcapMaterial?(i(n,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(n,s)):s.isMeshDepthMaterial?i(n,s):s.isMeshDistanceMaterial?(i(n,s),(function(c,h){let d=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far})(n,s)):s.isMeshNormalMaterial?i(n,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(n,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(n,s)):s.isPointsMaterial?(function(c,h,d,u){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*d,c.scale.value=.5*u,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(n,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(n,s):s.isShadowMaterial?(n.color.value.copy(s.color),n.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function $f(r,e,t,i){let n={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(d,u,p,m){let v=d.value,f=u+"_"+p;if(m[f]===void 0)return m[f]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let g=m[f];if(typeof v=="number"||typeof v=="boolean"){if(g!==v)return m[f]=v,!0}else if(g.equals(v)===!1)return g.copy(v),!0}return!1}function c(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=a.indexOf(u.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(n[u.id]),delete n[u.id],delete s[u.id]}return{bind:function(d,u){let p=u.program;i.uniformBlockBinding(d,p)},update:function(d,u){let p=n[d.id];p===void 0&&((function(f){let g=f.uniforms,_=0,y=16;for(let E=0,b=g.length;E<b;E++){let R=Array.isArray(g[E])?g[E]:[g[E]];for(let I=0,U=R.length;I<U;I++){let P=R[I],F=Array.isArray(P.value)?P.value:[P.value];for(let B=0,W=F.length;B<W;B++){let H=c(F[B]),q=_%y,Y=q%H.boundary,ie=q+Y;_+=Y,ie!==0&&y-ie<H.storage&&(_+=y-ie),P.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=_,_+=H.storage}}}let x=_%y;x>0&&(_+=y-x),f.__size=_,f.__cache={}})(d),p=(function(f){let g=(function(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=g;let _=r.createBuffer(),y=f.__size,x=f.usage;return r.bindBuffer(r.UNIFORM_BUFFER,_),r.bufferData(r.UNIFORM_BUFFER,y,x),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,g,_),_})(d),n[d.id]=p,d.addEventListener("dispose",h));let m=u.program;i.updateUBOMapping(d,m);let v=e.render.frame;s[d.id]!==v&&((function(f){let g=n[f.id],_=f.uniforms,y=f.__cache;r.bindBuffer(r.UNIFORM_BUFFER,g);for(let x=0,E=_.length;x<E;x++){let b=Array.isArray(_[x])?_[x]:[_[x]];for(let R=0,I=b.length;R<I;R++){let U=b[R];if(l(U,x,R,y)===!0){let P=U.__offset,F=Array.isArray(U.value)?U.value:[U.value],B=0;for(let W=0;W<F.length;W++){let H=F[W],q=c(H);typeof H=="number"||typeof H=="boolean"?(U.__data[0]=H,r.bufferSubData(r.UNIFORM_BUFFER,P+B,U.__data)):H.isMatrix3?(U.__data[0]=H.elements[0],U.__data[1]=H.elements[1],U.__data[2]=H.elements[2],U.__data[3]=0,U.__data[4]=H.elements[3],U.__data[5]=H.elements[4],U.__data[6]=H.elements[5],U.__data[7]=0,U.__data[8]=H.elements[6],U.__data[9]=H.elements[7],U.__data[10]=H.elements[8],U.__data[11]=0):(H.toArray(U.__data,B),B+=q.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,P,U.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(d),s[d.id]=v)},dispose:function(){for(let d in n)r.deleteBuffer(n[d]);a=[],n={},s={}}}}var Bs=class{constructor(e={}){let{canvas:t=op(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let m=new Uint32Array(4),v=new Int32Array(4),f=null,g=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Je,this.toneMapping=0,this.toneMappingExposure=1;let x=this,E=!1,b=0,R=0,I=null,U=-1,P=null,F=new He,B=new He,W=null,H=new ve(0),q=0,Y=t.width,ie=t.height,ee=1,le=null,he=null,J=new He(0,0,Y,ie),se=new He(0,0,Y,ie),ue=!1,de=new Yn,ae=!1,A=!1,w=new Me,O=new Me,N=new S,C=new He,D={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},M=!1;function L(){return I===null?ee:1}let k,Q,z,K,Z,te,pe,ce,_e,we,ze,Le,ye,ke,Xe,Qe,me,Ne,je,pn,sr,Wt,ii,Gi,G=i;function hs(T,V){return t.getContext(T,V)}try{let T={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",$c,!1),t.addEventListener("webglcontextrestored",Qc,!1),t.addEventListener("webglcontextcreationerror",eh,!1),G===null){let V="webgl2";if(G=hs(V,T),G===null)throw hs(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}function Jc(){k=new Lp(G),k.init(),Wt=new Yf(G,k),Q=new Rp(G,k,e,Wt),z=new Xf(G,k),Q.reverseDepthBuffer&&u&&z.buffers.depth.setReversed(!0),K=new Np(G),Z=new Ff,te=new qf(G,k,z,Z,Q,Wt,K),pe=new Ip(x),ce=new Pp(x),_e=new Sp(G),ii=new Ep(G,_e),we=new Dp(G,_e,K,ii),ze=new Op(G,we,_e,K),je=new Fp(G,Q,te),Qe=new Cp(Z),Le=new Nf(x,pe,ce,k,Q,ii,Qe),ye=new Jf(x,Z),ke=new Bf,Xe=new Vf(k),Ne=new wp(x,pe,ce,z,ze,p,l),me=new Wf(x,ze,Q),Gi=new $f(G,K,Q,z),pn=new Ap(G,k,K),sr=new Up(G,k,K),K.programs=Le.programs,x.capabilities=Q,x.extensions=k,x.properties=Z,x.renderLists=ke,x.shadowMap=me,x.state=z,x.info=K}Jc();let pt=new El(x,G);function $c(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Qc(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let T=K.autoReset,V=me.enabled,X=me.autoUpdate,$=me.needsUpdate,j=me.type;Jc(),K.autoReset=T,me.enabled=V,me.autoUpdate=X,me.needsUpdate=$,me.type=j}function eh(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function th(T){let V=T.target;V.removeEventListener("dispose",th),(function(X){(function($){let j=Z.get($).programs;j!==void 0&&(j.forEach((function(re){Le.releaseProgram(re)})),$.isShaderMaterial&&Le.releaseShaderCache($))})(X),Z.remove(X)})(V)}function ih(T,V,X){T.transparent===!0&&T.side===2&&T.forceSinglePass===!1?(T.side=1,T.needsUpdate=!0,ar(T,V,X),T.side=0,T.needsUpdate=!0,ar(T,V,X),T.side=2):ar(T,V,X)}this.xr=pt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let T=k.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=k.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(T){T!==void 0&&(ee=T,this.setSize(Y,ie,!1))},this.getSize=function(T){return T.set(Y,ie)},this.setSize=function(T,V,X=!0){pt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(Y=T,ie=V,t.width=Math.floor(T*ee),t.height=Math.floor(V*ee),X===!0&&(t.style.width=T+"px",t.style.height=V+"px"),this.setViewport(0,0,T,V))},this.getDrawingBufferSize=function(T){return T.set(Y*ee,ie*ee).floor()},this.setDrawingBufferSize=function(T,V,X){Y=T,ie=V,ee=X,t.width=Math.floor(T*X),t.height=Math.floor(V*X),this.setViewport(0,0,T,V)},this.getCurrentViewport=function(T){return T.copy(F)},this.getViewport=function(T){return T.copy(J)},this.setViewport=function(T,V,X,$){T.isVector4?J.set(T.x,T.y,T.z,T.w):J.set(T,V,X,$),z.viewport(F.copy(J).multiplyScalar(ee).round())},this.getScissor=function(T){return T.copy(se)},this.setScissor=function(T,V,X,$){T.isVector4?se.set(T.x,T.y,T.z,T.w):se.set(T,V,X,$),z.scissor(B.copy(se).multiplyScalar(ee).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(T){z.setScissorTest(ue=T)},this.setOpaqueSort=function(T){le=T},this.setTransparentSort=function(T){he=T},this.getClearColor=function(T){return T.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(T=!0,V=!0,X=!0){let $=0;if(T){let j=!1;if(I!==null){let re=I.texture.format;j=re===dc||re===uc||re===hc}if(j){let re=I.texture.type,fe=re===Ni||re===en||re===Ds||re===Hn||re===oc||re===lc,ge=Ne.getClearColor(),be=Ne.getClearAlpha(),Ae=ge.r,Ce=ge.g,Te=ge.b;fe?(m[0]=Ae,m[1]=Ce,m[2]=Te,m[3]=be,G.clearBufferuiv(G.COLOR,0,m)):(v[0]=Ae,v[1]=Ce,v[2]=Te,v[3]=be,G.clearBufferiv(G.COLOR,0,v))}else $|=G.COLOR_BUFFER_BIT}V&&($|=G.DEPTH_BUFFER_BIT),X&&($|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",$c,!1),t.removeEventListener("webglcontextrestored",Qc,!1),t.removeEventListener("webglcontextcreationerror",eh,!1),ke.dispose(),Xe.dispose(),Z.dispose(),pe.dispose(),ce.dispose(),ze.dispose(),ii.dispose(),Gi.dispose(),Le.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",nh),pt.removeEventListener("sessionend",sh),Vi.stop()},this.renderBufferDirect=function(T,V,X,$,j,re){V===null&&(V=D);let fe=j.isMesh&&j.matrixWorld.determinant()<0,ge=(function(Be,Et,_t,Pe,Ee){Et.isScene!==!0&&(Et=D),te.resetTextureUnits();let jt=Et.fog,Ga=Pe.isMeshStandardMaterial?Et.environment:null,us=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:wt,fn=(Pe.isMeshStandardMaterial?ce:pe).get(Pe.envMap||Ga),Va=Pe.vertexColors===!0&&!!_t.attributes.color&&_t.attributes.color.itemSize===4,Wa=!!_t.attributes.tangent&&(!!Pe.normalMap||Pe.anisotropy>0),ja=!!_t.morphAttributes.position,Si=!!_t.morphAttributes.normal,Ed=!!_t.morphAttributes.color,hh=0;Pe.toneMapped&&(I!==null&&I.isXRRenderTarget!==!0||(hh=x.toneMapping));let uh=_t.morphAttributes.position||_t.morphAttributes.normal||_t.morphAttributes.color,Ad=uh!==void 0?uh.length:0,Fe=Z.get(Pe),Rd=g.state.lights;if(ae===!0&&(A===!0||Be!==P)){let Bt=Be===P&&Pe.id===U;Qe.setState(Pe,Be,Bt)}let Xt=!1;Pe.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==Rd.state.version||Fe.outputColorSpace!==us||Ee.isBatchedMesh&&Fe.batching===!1?Xt=!0:Ee.isBatchedMesh||Fe.batching!==!0?Ee.isBatchedMesh&&Fe.batchingColor===!0&&Ee.colorTexture===null||Ee.isBatchedMesh&&Fe.batchingColor===!1&&Ee.colorTexture!==null||Ee.isInstancedMesh&&Fe.instancing===!1?Xt=!0:Ee.isInstancedMesh||Fe.instancing!==!0?Ee.isSkinnedMesh&&Fe.skinning===!1?Xt=!0:Ee.isSkinnedMesh||Fe.skinning!==!0?Ee.isInstancedMesh&&Fe.instancingColor===!0&&Ee.instanceColor===null||Ee.isInstancedMesh&&Fe.instancingColor===!1&&Ee.instanceColor!==null||Ee.isInstancedMesh&&Fe.instancingMorph===!0&&Ee.morphTexture===null||Ee.isInstancedMesh&&Fe.instancingMorph===!1&&Ee.morphTexture!==null||Fe.envMap!==fn||Pe.fog===!0&&Fe.fog!==jt?Xt=!0:Fe.numClippingPlanes===void 0||Fe.numClippingPlanes===Qe.numPlanes&&Fe.numIntersection===Qe.numIntersection?(Fe.vertexAlphas!==Va||Fe.vertexTangents!==Wa||Fe.morphTargets!==ja||Fe.morphNormals!==Si||Fe.morphColors!==Ed||Fe.toneMapping!==hh||Fe.morphTargetsCount!==Ad)&&(Xt=!0):Xt=!0:Xt=!0:Xt=!0:Xt=!0:(Xt=!0,Fe.__version=Pe.version);let Wi=Fe.currentProgram;Xt===!0&&(Wi=ar(Pe,Et,Ee));let dh=!1,ds=!1,Xa=!1,nt=Wi.getUniforms(),Ti=Fe.uniforms;if(z.useProgram(Wi.program)&&(dh=!0,ds=!0,Xa=!0),Pe.id!==U&&(U=Pe.id,ds=!0),dh||P!==Be){z.buffers.depth.getReversed()?(w.copy(Be.projectionMatrix),(function(ji){let $e=ji.elements;$e[2]=.5*$e[2]+.5*$e[3],$e[6]=.5*$e[6]+.5*$e[7],$e[10]=.5*$e[10]+.5*$e[11],$e[14]=.5*$e[14]+.5*$e[15]})(w),(function(ji){let $e=ji.elements;$e[11]===-1?($e[10]=-$e[10]-1,$e[14]=-$e[14]):($e[10]=-$e[10],$e[14]=1-$e[14])})(w),nt.setValue(G,"projectionMatrix",w)):nt.setValue(G,"projectionMatrix",Be.projectionMatrix),nt.setValue(G,"viewMatrix",Be.matrixWorldInverse);let Bt=nt.map.cameraPosition;Bt!==void 0&&Bt.setValue(G,N.setFromMatrixPosition(Be.matrixWorld)),Q.logarithmicDepthBuffer&&nt.setValue(G,"logDepthBufFC",2/(Math.log(Be.far+1)/Math.LN2)),(Pe.isMeshPhongMaterial||Pe.isMeshToonMaterial||Pe.isMeshLambertMaterial||Pe.isMeshBasicMaterial||Pe.isMeshStandardMaterial||Pe.isShaderMaterial)&&nt.setValue(G,"isOrthographic",Be.isOrthographicCamera===!0),P!==Be&&(P=Be,ds=!0,Xa=!0)}if(Ee.isSkinnedMesh){nt.setOptional(G,Ee,"bindMatrix"),nt.setOptional(G,Ee,"bindMatrixInverse");let Bt=Ee.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),nt.setValue(G,"boneTexture",Bt.boneTexture,te))}Ee.isBatchedMesh&&(nt.setOptional(G,Ee,"batchingTexture"),nt.setValue(G,"batchingTexture",Ee._matricesTexture,te),nt.setOptional(G,Ee,"batchingIdTexture"),nt.setValue(G,"batchingIdTexture",Ee._indirectTexture,te),nt.setOptional(G,Ee,"batchingColorTexture"),Ee._colorsTexture!==null&&nt.setValue(G,"batchingColorTexture",Ee._colorsTexture,te));let qa=_t.morphAttributes;qa.position===void 0&&qa.normal===void 0&&qa.color===void 0||je.update(Ee,_t,Wi),(ds||Fe.receiveShadow!==Ee.receiveShadow)&&(Fe.receiveShadow=Ee.receiveShadow,nt.setValue(G,"receiveShadow",Ee.receiveShadow)),Pe.isMeshGouraudMaterial&&Pe.envMap!==null&&(Ti.envMap.value=fn,Ti.flipEnvMap.value=fn.isCubeTexture&&fn.isRenderTargetTexture===!1?-1:1),Pe.isMeshStandardMaterial&&Pe.envMap===null&&Et.environment!==null&&(Ti.envMapIntensity.value=Et.environmentIntensity),ds&&(nt.setValue(G,"toneMappingExposure",x.toneMappingExposure),Fe.needsLights&&(qt=Xa,(ni=Ti).ambientLightColor.needsUpdate=qt,ni.lightProbe.needsUpdate=qt,ni.directionalLights.needsUpdate=qt,ni.directionalLightShadows.needsUpdate=qt,ni.pointLights.needsUpdate=qt,ni.pointLightShadows.needsUpdate=qt,ni.spotLights.needsUpdate=qt,ni.spotLightShadows.needsUpdate=qt,ni.rectAreaLights.needsUpdate=qt,ni.hemisphereLights.needsUpdate=qt),jt&&Pe.fog===!0&&ye.refreshFogUniforms(Ti,jt),ye.refreshMaterialUniforms(Ti,Pe,ee,ie,g.state.transmissionRenderTarget[Be.id]),Bn.upload(G,lh(Fe),Ti,te));var ni,qt;if(Pe.isShaderMaterial&&Pe.uniformsNeedUpdate===!0&&(Bn.upload(G,lh(Fe),Ti,te),Pe.uniformsNeedUpdate=!1),Pe.isSpriteMaterial&&nt.setValue(G,"center",Ee.center),nt.setValue(G,"modelViewMatrix",Ee.modelViewMatrix),nt.setValue(G,"normalMatrix",Ee.normalMatrix),nt.setValue(G,"modelMatrix",Ee.matrixWorld),Pe.isShaderMaterial||Pe.isRawShaderMaterial){let Bt=Pe.uniformsGroups;for(let ji=0,$e=Bt.length;ji<$e;ji++){let ph=Bt[ji];Gi.update(ph,Wi),Gi.bind(ph,Wi)}}return Wi})(T,V,X,$,j);z.setMaterial($,fe);let be=X.index,Ae=1;if($.wireframe===!0){if(be=we.getWireframeAttribute(X),be===void 0)return;Ae=2}let Ce=X.drawRange,Te=X.attributes.position,De=Ce.start*Ae,tt=(Ce.start+Ce.count)*Ae;re!==null&&(De=Math.max(De,re.start*Ae),tt=Math.min(tt,(re.start+re.count)*Ae)),be!==null?(De=Math.max(De,0),tt=Math.min(tt,be.count)):Te!=null&&(De=Math.max(De,0),tt=Math.min(tt,Te.count));let qe=tt-De;if(qe<0||qe===1/0)return;let lt;ii.setup(j,$,ge,X,be);let Ke=pn;if(be!==null&&(lt=_e.get(be),Ke=sr,Ke.setIndex(lt)),j.isMesh)$.wireframe===!0?(z.setLineWidth($.wireframeLinewidth*L()),Ke.setMode(G.LINES)):Ke.setMode(G.TRIANGLES);else if(j.isLine){let Be=$.linewidth;Be===void 0&&(Be=1),z.setLineWidth(Be*L()),j.isLineSegments?Ke.setMode(G.LINES):j.isLineLoop?Ke.setMode(G.LINE_LOOP):Ke.setMode(G.LINE_STRIP)}else j.isPoints?Ke.setMode(G.POINTS):j.isSprite&&Ke.setMode(G.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Ke.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(k.get("WEBGL_multi_draw"))Ke.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Be=j._multiDrawStarts,Et=j._multiDrawCounts,_t=j._multiDrawCount,Pe=be?_e.get(be).bytesPerElement:1,Ee=Z.get($).currentProgram.getUniforms();for(let jt=0;jt<_t;jt++)Ee.setValue(G,"_gl_DrawID",jt),Ke.render(Be[jt]/Pe,Et[jt])}else if(j.isInstancedMesh)Ke.renderInstances(De,qe,j.count);else if(X.isInstancedBufferGeometry){let Be=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Et=Math.min(X.instanceCount,Be);Ke.renderInstances(De,qe,Et)}else Ke.render(De,qe)},this.compile=function(T,V,X=null){X===null&&(X=T),g=Xe.get(X),g.init(V),y.push(g),X.traverseVisible((function(j){j.isLight&&j.layers.test(V.layers)&&(g.pushLight(j),j.castShadow&&g.pushShadow(j))})),T!==X&&T.traverseVisible((function(j){j.isLight&&j.layers.test(V.layers)&&(g.pushLight(j),j.castShadow&&g.pushShadow(j))})),g.setupLights();let $=new Set;return T.traverse((function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let re=j.material;if(re)if(Array.isArray(re))for(let fe=0;fe<re.length;fe++){let ge=re[fe];ih(ge,X,j),$.add(ge)}else ih(re,X,j),$.add(re)})),y.pop(),g=null,$},this.compileAsync=function(T,V,X=null){let $=this.compile(T,V,X);return new Promise((j=>{function re(){$.forEach((function(fe){Z.get(fe).currentProgram.isReady()&&$.delete(fe)})),$.size!==0?setTimeout(re,10):j(T)}k.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)}))};let ka=null;function nh(){Vi.stop()}function sh(){Vi.start()}let Vi=new nd;function Ha(T,V,X,$){if(T.visible===!1)return;if(T.layers.test(V.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(V);else if(T.isLight)g.pushLight(T),T.castShadow&&g.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||de.intersectsSprite(T)){$&&C.setFromMatrixPosition(T.matrixWorld).applyMatrix4(O);let re=ze.update(T),fe=T.material;fe.visible&&f.push(T,re,fe,X,C.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||de.intersectsObject(T))){let re=ze.update(T),fe=T.material;if($&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),C.copy(T.boundingSphere.center)):(re.boundingSphere===null&&re.computeBoundingSphere(),C.copy(re.boundingSphere.center)),C.applyMatrix4(T.matrixWorld).applyMatrix4(O)),Array.isArray(fe)){let ge=re.groups;for(let be=0,Ae=ge.length;be<Ae;be++){let Ce=ge[be],Te=fe[Ce.materialIndex];Te&&Te.visible&&f.push(T,re,Te,X,C.z,Ce)}}else fe.visible&&f.push(T,re,fe,X,C.z,null)}}let j=T.children;for(let re=0,fe=j.length;re<fe;re++)Ha(j[re],V,X,$)}function rh(T,V,X,$){let j=T.opaque,re=T.transmissive,fe=T.transparent;g.setupLightsView(X),ae===!0&&Qe.setGlobalState(x.clippingPlanes,X),$&&z.viewport(F.copy($)),j.length>0&&rr(j,V,X),re.length>0&&rr(re,V,X),fe.length>0&&rr(fe,V,X),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function ah(T,V,X,$){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[$.id]===void 0&&(g.state.transmissionRenderTarget[$.id]=new ei(1,1,{generateMipmaps:!0,type:k.has("EXT_color_buffer_half_float")||k.has("EXT_color_buffer_float")?$s:Ni,minFilter:mi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Oe.workingColorSpace}));let j=g.state.transmissionRenderTarget[$.id],re=$.viewport||F;j.setSize(re.z,re.w);let fe=x.getRenderTarget();x.setRenderTarget(j),x.getClearColor(H),q=x.getClearAlpha(),q<1&&x.setClearColor(16777215,.5),x.clear(),M&&Ne.render(X);let ge=x.toneMapping;x.toneMapping=0;let be=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),g.setupLightsView($),ae===!0&&Qe.setGlobalState(x.clippingPlanes,$),rr(T,X,$),te.updateMultisampleRenderTarget(j),te.updateRenderTargetMipmap(j),k.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let Ce=0,Te=V.length;Ce<Te;Ce++){let De=V[Ce],tt=De.object,qe=De.geometry,lt=De.material,Ke=De.group;if(lt.side===2&&tt.layers.test($.layers)){let Be=lt.side;lt.side=1,lt.needsUpdate=!0,oh(tt,X,$,qe,lt,Ke),lt.side=Be,lt.needsUpdate=!0,Ae=!0}}Ae===!0&&(te.updateMultisampleRenderTarget(j),te.updateRenderTargetMipmap(j))}x.setRenderTarget(fe),x.setClearColor(H,q),be!==void 0&&($.viewport=be),x.toneMapping=ge}function rr(T,V,X){let $=V.isScene===!0?V.overrideMaterial:null;for(let j=0,re=T.length;j<re;j++){let fe=T[j],ge=fe.object,be=fe.geometry,Ae=$===null?fe.material:$,Ce=fe.group;ge.layers.test(X.layers)&&oh(ge,V,X,be,Ae,Ce)}}function oh(T,V,X,$,j,re){T.onBeforeRender(x,V,X,$,j,re),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),j.onBeforeRender(x,V,X,$,T,re),j.transparent===!0&&j.side===2&&j.forceSinglePass===!1?(j.side=1,j.needsUpdate=!0,x.renderBufferDirect(X,V,$,j,T,re),j.side=0,j.needsUpdate=!0,x.renderBufferDirect(X,V,$,j,T,re),j.side=2):x.renderBufferDirect(X,V,$,j,T,re),T.onAfterRender(x,V,X,$,j,re)}function ar(T,V,X){V.isScene!==!0&&(V=D);let $=Z.get(T),j=g.state.lights,re=g.state.shadowsArray,fe=j.state.version,ge=Le.getParameters(T,j.state,re,V,X),be=Le.getProgramCacheKey(ge),Ae=$.programs;$.environment=T.isMeshStandardMaterial?V.environment:null,$.fog=V.fog,$.envMap=(T.isMeshStandardMaterial?ce:pe).get(T.envMap||$.environment),$.envMapRotation=$.environment!==null&&T.envMap===null?V.environmentRotation:T.envMapRotation,Ae===void 0&&(T.addEventListener("dispose",th),Ae=new Map,$.programs=Ae);let Ce=Ae.get(be);if(Ce!==void 0){if($.currentProgram===Ce&&$.lightsStateVersion===fe)return ch(T,ge),Ce}else ge.uniforms=Le.getUniforms(T),T.onBeforeCompile(ge,x),Ce=Le.acquireProgram(ge,be),Ae.set(be,Ce),$.uniforms=ge.uniforms;let Te=$.uniforms;return(T.isShaderMaterial||T.isRawShaderMaterial)&&T.clipping!==!0||(Te.clippingPlanes=Qe.uniform),ch(T,ge),$.needsLights=(function(De){return De.isMeshLambertMaterial||De.isMeshToonMaterial||De.isMeshPhongMaterial||De.isMeshStandardMaterial||De.isShadowMaterial||De.isShaderMaterial&&De.lights===!0})(T),$.lightsStateVersion=fe,$.needsLights&&(Te.ambientLightColor.value=j.state.ambient,Te.lightProbe.value=j.state.probe,Te.directionalLights.value=j.state.directional,Te.directionalLightShadows.value=j.state.directionalShadow,Te.spotLights.value=j.state.spot,Te.spotLightShadows.value=j.state.spotShadow,Te.rectAreaLights.value=j.state.rectArea,Te.ltc_1.value=j.state.rectAreaLTC1,Te.ltc_2.value=j.state.rectAreaLTC2,Te.pointLights.value=j.state.point,Te.pointLightShadows.value=j.state.pointShadow,Te.hemisphereLights.value=j.state.hemi,Te.directionalShadowMap.value=j.state.directionalShadowMap,Te.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Te.spotShadowMap.value=j.state.spotShadowMap,Te.spotLightMatrix.value=j.state.spotLightMatrix,Te.spotLightMap.value=j.state.spotLightMap,Te.pointShadowMap.value=j.state.pointShadowMap,Te.pointShadowMatrix.value=j.state.pointShadowMatrix),$.currentProgram=Ce,$.uniformsList=null,Ce}function lh(T){if(T.uniformsList===null){let V=T.currentProgram.getUniforms();T.uniformsList=Bn.seqWithValue(V.seq,T.uniforms)}return T.uniformsList}function ch(T,V){let X=Z.get(T);X.outputColorSpace=V.outputColorSpace,X.batching=V.batching,X.batchingColor=V.batchingColor,X.instancing=V.instancing,X.instancingColor=V.instancingColor,X.instancingMorph=V.instancingMorph,X.skinning=V.skinning,X.morphTargets=V.morphTargets,X.morphNormals=V.morphNormals,X.morphColors=V.morphColors,X.morphTargetsCount=V.morphTargetsCount,X.numClippingPlanes=V.numClippingPlanes,X.numIntersection=V.numClipIntersection,X.vertexAlphas=V.vertexAlphas,X.vertexTangents=V.vertexTangents,X.toneMapping=V.toneMapping}Vi.setAnimationLoop((function(T){ka&&ka(T)})),typeof self!="undefined"&&Vi.setContext(self),this.setAnimationLoop=function(T){ka=T,pt.setAnimationLoop(T),T===null?Vi.stop():Vi.start()},pt.addEventListener("sessionstart",nh),pt.addEventListener("sessionend",sh),this.render=function(T,V){if(V!==void 0&&V.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(V),V=pt.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,V,I),g=Xe.get(T,y.length),g.init(V),y.push(g),O.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),de.setFromProjectionMatrix(O),A=this.localClippingEnabled,ae=Qe.init(this.clippingPlanes,A),f=ke.get(T,_.length),f.init(),_.push(f),pt.enabled===!0&&pt.isPresenting===!0){let re=x.xr.getDepthSensingMesh();re!==null&&Ha(re,V,-1/0,x.sortObjects)}Ha(T,V,0,x.sortObjects),f.finish(),x.sortObjects===!0&&f.sort(le,he),M=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,M&&Ne.addToRenderList(f,T),this.info.render.frame++,ae===!0&&Qe.beginShadows();let X=g.state.shadowsArray;me.render(X,T,V),ae===!0&&Qe.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=f.opaque,j=f.transmissive;if(g.setupLights(),V.isArrayCamera){let re=V.cameras;if(j.length>0)for(let fe=0,ge=re.length;fe<ge;fe++)ah($,j,T,re[fe]);M&&Ne.render(T);for(let fe=0,ge=re.length;fe<ge;fe++){let be=re[fe];rh(f,T,be,be.viewport)}}else j.length>0&&ah($,j,T,V),M&&Ne.render(T),rh(f,T,V);I!==null&&(te.updateMultisampleRenderTarget(I),te.updateRenderTargetMipmap(I)),T.isScene===!0&&T.onAfterRender(x,T,V),ii.resetDefaultState(),U=-1,P=null,y.pop(),y.length>0?(g=y[y.length-1],ae===!0&&Qe.setGlobalState(x.clippingPlanes,g.state.camera)):g=null,_.pop(),f=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,V,X){Z.get(T.texture).__webglTexture=V,Z.get(T.depthTexture).__webglTexture=X;let $=Z.get(T);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=X===void 0,$.__autoAllocateDepthBuffer||k.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,V){let X=Z.get(T);X.__webglFramebuffer=V,X.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(T,V=0,X=0){I=T,b=V,R=X;let $=!0,j=null,re=!1,fe=!1;if(T){let ge=Z.get(T);if(ge.__useDefaultFramebuffer!==void 0)z.bindFramebuffer(G.FRAMEBUFFER,null),$=!1;else if(ge.__webglFramebuffer===void 0)te.setupRenderTarget(T);else if(ge.__hasExternalTextures)te.rebindTextures(T,Z.get(T.texture).__webglTexture,Z.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ce=T.depthTexture;if(ge.__boundDepthTexture!==Ce){if(Ce!==null&&Z.has(Ce)&&(T.width!==Ce.image.width||T.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(T)}}let be=T.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(fe=!0);let Ae=Z.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(j=Array.isArray(Ae[V])?Ae[V][X]:Ae[V],re=!0):j=T.samples>0&&te.useMultisampledRTT(T)===!1?Z.get(T).__webglMultisampledFramebuffer:Array.isArray(Ae)?Ae[X]:Ae,F.copy(T.viewport),B.copy(T.scissor),W=T.scissorTest}else F.copy(J).multiplyScalar(ee).floor(),B.copy(se).multiplyScalar(ee).floor(),W=ue;if(z.bindFramebuffer(G.FRAMEBUFFER,j)&&$&&z.drawBuffers(T,j),z.viewport(F),z.scissor(B),z.setScissorTest(W),re){let ge=Z.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+V,ge.__webglTexture,X)}else if(fe){let ge=Z.get(T.texture),be=V||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,ge.__webglTexture,X||0,be)}U=-1},this.readRenderTargetPixels=function(T,V,X,$,j,re,fe){if(!T||!T.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Z.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&fe!==void 0&&(ge=ge[fe]),ge){z.bindFramebuffer(G.FRAMEBUFFER,ge);try{let be=T.texture,Ae=be.format,Ce=be.type;if(!Q.textureFormatReadable(Ae))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Ce))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");V>=0&&V<=T.width-$&&X>=0&&X<=T.height-j&&G.readPixels(V,X,$,j,Wt.convert(Ae),Wt.convert(Ce),re)}finally{let be=I!==null?Z.get(I).__webglFramebuffer:null;z.bindFramebuffer(G.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(T,V,X,$,j,re,fe){if(!T||!T.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Z.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&fe!==void 0&&(ge=ge[fe]),ge){let be=T.texture,Ae=be.format,Ce=be.type;if(!Q.textureFormatReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=T.width-$&&X>=0&&X<=T.height-j){z.bindFramebuffer(G.FRAMEBUFFER,ge);let Te=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Te),G.bufferData(G.PIXEL_PACK_BUFFER,re.byteLength,G.STREAM_READ),G.readPixels(V,X,$,j,Wt.convert(Ae),Wt.convert(Ce),0);let De=I!==null?Z.get(I).__webglFramebuffer:null;z.bindFramebuffer(G.FRAMEBUFFER,De);let tt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await(function(qe,lt,Ke){return new Promise((function(Be,Et){setTimeout((function _t(){switch(qe.clientWaitSync(lt,qe.SYNC_FLUSH_COMMANDS_BIT,0)){case qe.WAIT_FAILED:Et();break;case qe.TIMEOUT_EXPIRED:setTimeout(_t,Ke);break;default:Be()}}),Ke)}))})(G,tt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Te),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,re),G.deleteBuffer(Te),G.deleteSync(tt),re}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,V=null,X=0){T.isTexture!==!0&&(Es("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,T=arguments[1]);let $=Math.pow(2,-X),j=Math.floor(T.image.width*$),re=Math.floor(T.image.height*$),fe=V!==null?V.x:0,ge=V!==null?V.y:0;te.setTexture2D(T,0),G.copyTexSubImage2D(G.TEXTURE_2D,X,0,0,fe,ge,j,re),z.unbindTexture()},this.copyTextureToTexture=function(T,V,X=null,$=null,j=0){let re,fe,ge,be,Ae,Ce,Te,De,tt;T.isTexture!==!0&&(Es("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,T=arguments[1],V=arguments[2],j=arguments[3]||0,X=null);let qe=T.isCompressedTexture?T.mipmaps[j]:T.image;X!==null?(re=X.max.x-X.min.x,fe=X.max.y-X.min.y,ge=X.isBox3?X.max.z-X.min.z:1,be=X.min.x,Ae=X.min.y,Ce=X.isBox3?X.min.z:0):(re=qe.width,fe=qe.height,ge=qe.depth||1,be=0,Ae=0,Ce=0),$!==null?(Te=$.x,De=$.y,tt=$.z):(Te=0,De=0,tt=0);let lt=Wt.convert(V.format),Ke=Wt.convert(V.type),Be;V.isData3DTexture?(te.setTexture3D(V,0),Be=G.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(te.setTexture2DArray(V,0),Be=G.TEXTURE_2D_ARRAY):(te.setTexture2D(V,0),Be=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,V.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,V.unpackAlignment);let Et=G.getParameter(G.UNPACK_ROW_LENGTH),_t=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Pe=G.getParameter(G.UNPACK_SKIP_PIXELS),Ee=G.getParameter(G.UNPACK_SKIP_ROWS),jt=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,qe.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,qe.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,be),G.pixelStorei(G.UNPACK_SKIP_ROWS,Ae),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Ce);let Ga=T.isDataArrayTexture||T.isData3DTexture,us=V.isDataArrayTexture||V.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let fn=Z.get(T),Va=Z.get(V),Wa=Z.get(fn.__renderTarget),ja=Z.get(Va.__renderTarget);z.bindFramebuffer(G.READ_FRAMEBUFFER,Wa.__webglFramebuffer),z.bindFramebuffer(G.DRAW_FRAMEBUFFER,ja.__webglFramebuffer);for(let Si=0;Si<ge;Si++)Ga&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Z.get(T).__webglTexture,j,Ce+Si),T.isDepthTexture?(us&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Z.get(V).__webglTexture,j,tt+Si),G.blitFramebuffer(be,Ae,re,fe,Te,De,re,fe,G.DEPTH_BUFFER_BIT,G.NEAREST)):us?G.copyTexSubImage3D(Be,j,Te,De,tt+Si,be,Ae,re,fe):G.copyTexSubImage2D(Be,j,Te,De,tt+Si,be,Ae,re,fe);z.bindFramebuffer(G.READ_FRAMEBUFFER,null),z.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else us?T.isDataTexture||T.isData3DTexture?G.texSubImage3D(Be,j,Te,De,tt,re,fe,ge,lt,Ke,qe.data):V.isCompressedArrayTexture?G.compressedTexSubImage3D(Be,j,Te,De,tt,re,fe,ge,lt,qe.data):G.texSubImage3D(Be,j,Te,De,tt,re,fe,ge,lt,Ke,qe):T.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,j,Te,De,re,fe,lt,Ke,qe.data):T.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,j,Te,De,qe.width,qe.height,lt,qe.data):G.texSubImage2D(G.TEXTURE_2D,j,Te,De,re,fe,lt,Ke,qe);G.pixelStorei(G.UNPACK_ROW_LENGTH,Et),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,_t),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Pe),G.pixelStorei(G.UNPACK_SKIP_ROWS,Ee),G.pixelStorei(G.UNPACK_SKIP_IMAGES,jt),j===0&&V.generateMipmaps&&G.generateMipmap(Be),z.unbindTexture()},this.copyTextureToTexture3D=function(T,V,X=null,$=null,j=0){return T.isTexture!==!0&&(Es("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,$=arguments[1]||null,T=arguments[2],V=arguments[3],j=arguments[4]||0),Es('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,V,X,$,j)},this.initRenderTarget=function(T){Z.get(T).__webglFramebuffer===void 0&&te.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?te.setTextureCube(T,0):T.isData3DTexture?te.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?te.setTexture2DArray(T,0):te.setTexture2D(T,0),z.unbindTexture()},this.resetState=function(){b=0,R=0,I=null,z.reset(),ii.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Oe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Oe._getUnpackColorSpace()}},ta=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ve(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Jn=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},$n=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=cl,this.updateRanges=[],this.version=0,this.uuid=kt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,s=this.stride;n<s;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},At=new S,nn=class r{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Jt(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ve(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Ve(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ve(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ve(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ve(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Jt(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Jt(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Jt(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Jt(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ve(t,this.array),i=Ve(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ve(t,this.array),i=Ve(i,this.array),n=Ve(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ve(t,this.array),i=Ve(i,this.array),n=Ve(n,this.array),s=Ve(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return new it(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},zs=class extends Dt{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Rn,ys=new S,Cn=new S,In=new S,Pn=new ne,xs=new ne,ld=new Me,Ar=new S,Ms=new S,Rr=new S,du=new ne,bo=new ne,pu=new ne,ia=class extends Ze{constructor(e=new zs){if(super(),this.isSprite=!0,this.type="Sprite",Rn===void 0){Rn=new Ge;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new $n(t,5);Rn.setIndex([0,1,2,0,2,3]),Rn.setAttribute("position",new nn(i,3,0,!1)),Rn.setAttribute("uv",new nn(i,2,3,!1))}this.geometry=Rn,this.material=e,this.center=new ne(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Cn.setFromMatrixScale(this.matrixWorld),ld.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),In.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cn.multiplyScalar(-In.z);let i=this.material.rotation,n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));let a=this.center;Cr(Ar.set(-.5,-.5,0),In,a,Cn,n,s),Cr(Ms.set(.5,-.5,0),In,a,Cn,n,s),Cr(Rr.set(.5,.5,0),In,a,Cn,n,s),du.set(0,0),bo.set(1,0),pu.set(1,1);let o=e.ray.intersectTriangle(Ar,Ms,Rr,!1,ys);if(o===null&&(Cr(Ms.set(-.5,.5,0),In,a,Cn,n,s),bo.set(0,1),o=e.ray.intersectTriangle(Ar,Rr,Ms,!1,ys),o===null))return;let l=e.ray.origin.distanceTo(ys);l<e.near||l>e.far||t.push({distance:l,point:ys.clone(),uv:fi.getInterpolation(ys,Ar,Ms,Rr,du,bo,pu,new ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Cr(r,e,t,i,n,s){Pn.subVectors(r,t).addScalar(.5).multiply(i),n!==void 0?(xs.x=s*Pn.x-n*Pn.y,xs.y=n*Pn.x+s*Pn.y):xs.copy(Pn),r.copy(e),r.x+=xs.x,r.y+=xs.y,r.applyMatrix4(ld)}var Wm=new S,jm=new S;var fu=new S,mu=new He,gu=new He,Qf=new S,vu=new Me,Ir=new S,So=new Lt,_u=new Me,To=new tn,na=class extends xe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=gh,this.bindMatrix=new Me,this.bindMatrixInverse=new Me,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ir),this.boundingBox.expandByPoint(Ir)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Lt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ir),this.boundingSphere.expandByPoint(Ir)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),So.copy(this.boundingSphere),So.applyMatrix4(n),e.ray.intersectsSphere(So)!==!1&&(_u.copy(n).invert(),To.copy(e.ray).applyMatrix4(_u),this.boundingBox!==null&&To.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,To)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new He,t=this.geometry.attributes.skinWeight;for(let i=0,n=t.count;i<n;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===gh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===$d?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,n=this.geometry;mu.fromBufferAttribute(n.attributes.skinIndex,e),gu.fromBufferAttribute(n.attributes.skinWeight,e),fu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=gu.getComponent(s);if(a!==0){let o=mu.getComponent(s);vu.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(Qf.copy(fu).applyMatrix4(vu),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},ks=class extends Ze{constructor(){super(),this.isBone=!0,this.type="Bone"}},sa=class extends gt{constructor(e=null,t=1,i=1,n,s,a,o,l,c=1003,h=1003,d,u){super(null,a,o,l,c,h,n,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yu=new Me,em=new Me,ra=class r{constructor(e=[],t=[]){this.uuid=kt(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Me)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Me;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:em;yu.multiplyMatrices(o,t[s]),yu.toArray(i,16*s)}n!==null&&(n.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new sa(t,e,e,Qt,$t);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,n=e.bones.length;i<n;i++){let s=e.bones[i],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new ks),this.bones.push(a),this.boneInverses.push(new Me().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let n=0,s=t.length;n<s;n++){let a=t[n];e.bones.push(a.uuid);let o=i[n];e.boneInverses.push(o.toArray())}return e}},sn=class extends it{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ln=new Me,xu=new Me,Pr=[],Mu=new Pt,tm=new Me,bs=new xe,Ss=new Lt,Qn=class extends xe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new sn(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,tm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ln),Mu.copy(e.boundingBox).applyMatrix4(Ln),this.boundingBox.union(Mu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Lt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ln),Ss.copy(e.boundingSphere).applyMatrix4(Ln),this.boundingSphere.union(Ss)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,s=e*(i.length+1)+1;for(let a=0;a<i.length;a++)i[a]=n[s+a]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(bs.geometry=this.geometry,bs.material=this.material,bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ss.copy(this.boundingSphere),Ss.applyMatrix4(i),e.ray.intersectsSphere(Ss)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Ln),xu.multiplyMatrices(i,Ln),bs.matrixWorld=xu,bs.raycast(e,Pr);for(let a=0,o=Pr.length;a<o;a++){let l=Pr[a];l.instanceId=s,l.object=this,t.push(l)}Pr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new sn(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new sa(new Float32Array(n*this.count),n,this.count,cc,$t));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Al=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,n){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=n}reset(){this.list.length=0,this.index=0}},Xm=new Me,qm=new ve(1,1,1),Ym=new Yn,Zm=new Pt,Km=new Lt,Jm=new S,$m=new S,Qm=new S,eg=new Al,tg=new xe;var Hs=class extends Dt{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},aa=new S,oa=new S,bu=new Me,Ts=new tn,Lr=new Lt,wo=new S,Su=new S,es=class extends Ze{constructor(e=new Ge,t=new Hs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,s=t.count;n<s;n++)aa.fromBufferAttribute(t,n-1),oa.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=aa.distanceTo(oa);e.setAttribute("lineDistance",new Se(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Lr.copy(i.boundingSphere),Lr.applyMatrix4(n),Lr.radius+=s,e.ray.intersectsSphere(Lr)===!1)return;bu.copy(n).invert(),Ts.copy(e.ray).applyMatrix4(bu);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let u=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let m=u,v=p-1;m<v;m+=c){let f=h.getX(m),g=h.getX(m+1),_=Dr(this,e,Ts,l,f,g);_&&t.push(_)}if(this.isLineLoop){let m=h.getX(p-1),v=h.getX(u),f=Dr(this,e,Ts,l,m,v);f&&t.push(f)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let m=u,v=p-1;m<v;m+=c){let f=Dr(this,e,Ts,l,m,m+1);f&&t.push(f)}if(this.isLineLoop){let m=Dr(this,e,Ts,l,p-1,u);m&&t.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}};function Dr(r,e,t,i,n,s){let a=r.geometry.attributes.position;if(aa.fromBufferAttribute(a,n),oa.fromBufferAttribute(a,s),t.distanceSqToSegment(aa,oa,wo,Su)>i)return;wo.applyMatrix4(r.matrixWorld);let o=e.ray.origin.distanceTo(wo);return o<e.near||o>e.far?void 0:{distance:o,point:Su.clone().applyMatrix4(r.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:r}}var Tu=new S,wu=new S,la=class extends es{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let n=0,s=t.count;n<s;n+=2)Tu.fromBufferAttribute(t,n),wu.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Tu.distanceTo(wu);e.setAttribute("lineDistance",new Se(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ca=class extends es{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},rn=class extends Dt{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Eu=new Me,Rl=new tn,Ur=new Lt,Nr=new S,ts=class extends Ze{constructor(e=new Ge,t=new rn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ur.copy(i.boundingSphere),Ur.applyMatrix4(n),Ur.radius+=s,e.ray.intersectsSphere(Ur)===!1)return;Eu.copy(n).invert(),Rl.copy(e.ray).applyMatrix4(Eu);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null)for(let d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);d<u;d++){let p=c.getX(d);Nr.fromBufferAttribute(h,p),Au(Nr,p,l,n,e,t,this)}else for(let d=Math.max(0,a.start),u=Math.min(h.count,a.start+a.count);d<u;d++)Nr.fromBufferAttribute(h,d),Au(Nr,d,l,n,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}};function Au(r,e,t,i,n,s,a){let o=Rl.distanceSqToPoint(r);if(o<t){let l=new S;Rl.closestPointToPoint(r,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var vi=class extends gt{constructor(e,t,i,n,s,a,o,l,c){super(e,t,i,n,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(n),t.push(s),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),n=0,s=i.length,a;a=t||e*i[s-1];let o,l=0,c=s-1;for(;l<=c;)if(n=Math.floor(l+(c-l)/2),o=i[n]-a,o<0)l=n+1;else{if(!(o>0)){c=n;break}c=n-1}if(n=c,i[n]===a)return n/(s-1);let h=i[n];return(n+(a-h)/(i[n+1]-h))/(s-1)}getTangent(e,t){let n=e-1e-4,s=e+1e-4;n<0&&(n=0),s>1&&(s=1);let a=this.getPoint(n),o=this.getPoint(s),l=t||(a.isVector2?new ne:new S);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new S,n=[],s=[],a=[],o=new S,l=new Me;for(let p=0;p<=e;p++){let m=p/e;n[p]=this.getTangentAt(m,new S)}s[0]=new S,a[0]=new S;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),d=Math.abs(n[0].y),u=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ct(n[p-1].dot(n[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(n[p],s[p])}if(t===!0){let p=Math.acos(ct(s[0].dot(s[e]),-1,1));p/=e,n[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(n[m],p*m)),a[m].crossVectors(n[m],s[m])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Gs=class extends Gt{constructor(e=0,t=0,i=1,n=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ne){let i=t,n=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(s=a?0:n),this.aClockwise!==!0||a||(s===n?s=-n:s-=n);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Cl=class extends Gs{constructor(e,t,i,n,s,a){super(e,t,i,i,n,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function fc(){let r=0,e=0,t=0,i=0;function n(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){n(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let u=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,n(a,o,u,p)},calc:function(s){let a=s*s;return r+e*s+t*a+i*(a*s)}}}var Fr=new S,Eo=new fc,Ao=new fc,Ro=new fc,Il=class extends Gt{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new S){let i=t,n=this.points,s=n.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=n[(c-1)%s]:(Fr.subVectors(n[0],n[1]).add(n[0]),o=Fr);let d=n[c%s],u=n[(c+1)%s];if(this.closed||c+2<s?l=n[(c+2)%s]:(Fr.subVectors(n[s-1],n[s-2]).add(n[s-1]),l=Fr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(u),p),f=Math.pow(u.distanceToSquared(l),p);v<1e-4&&(v=1),m<1e-4&&(m=v),f<1e-4&&(f=v),Eo.initNonuniformCatmullRom(o.x,d.x,u.x,l.x,m,v,f),Ao.initNonuniformCatmullRom(o.y,d.y,u.y,l.y,m,v,f),Ro.initNonuniformCatmullRom(o.z,d.z,u.z,l.z,m,v,f)}else this.curveType==="catmullrom"&&(Eo.initCatmullRom(o.x,d.x,u.x,l.x,this.tension),Ao.initCatmullRom(o.y,d.y,u.y,l.y,this.tension),Ro.initCatmullRom(o.z,d.z,u.z,l.z,this.tension));return i.set(Eo.calc(h),Ao.calc(h),Ro.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new S().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ru(r,e,t,i,n){let s=.5*(i-e),a=.5*(n-t),o=r*r;return(2*t-2*i+s+a)*(r*o)+(-3*t+3*i-2*s-a)*o+s*r+t}function Is(r,e,t,i){return(function(n,s){let a=1-n;return a*a*s})(r,e)+(function(n,s){return 2*(1-n)*n*s})(r,t)+(function(n,s){return n*n*s})(r,i)}function Ps(r,e,t,i,n){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,i)+(function(s,a){return s*s*s*a})(r,n)}var ha=class extends Gt{constructor(e=new ne,t=new ne,i=new ne,n=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new ne){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ps(e,n.x,s.x,a.x,o.x),Ps(e,n.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pl=class extends Gt{constructor(e=new S,t=new S,i=new S,n=new S){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new S){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ps(e,n.x,s.x,a.x,o.x),Ps(e,n.y,s.y,a.y,o.y),Ps(e,n.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ua=class extends Gt{constructor(e=new ne,t=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ne){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ll=class extends Gt{constructor(e=new S,t=new S){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new S){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new S){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},da=class extends Gt{constructor(e=new ne,t=new ne,i=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ne){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(Is(e,n.x,s.x,a.x),Is(e,n.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pa=class extends Gt{constructor(e=new S,t=new S,i=new S){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new S){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(Is(e,n.x,s.x,a.x),Is(e,n.y,s.y,a.y),Is(e,n.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fa=class extends Gt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ne){let i=t,n=this.points,s=(n.length-1)*e,a=Math.floor(s),o=s-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],d=n[a>n.length-3?n.length-1:a+2];return i.set(Ru(o,l.x,c.x,h.x,d.x),Ru(o,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new ne().fromArray(n))}return this}},ma=Object.freeze({__proto__:null,ArcCurve:Cl,CatmullRomCurve3:Il,CubicBezierCurve:ha,CubicBezierCurve3:Pl,EllipseCurve:Gs,LineCurve:ua,LineCurve3:Ll,QuadraticBezierCurve:da,QuadraticBezierCurve3:pa,SplineCurve:fa}),Dl=class extends Gt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ma[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let a=n[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,s=this.curves;n<s.length;n++){let a=s[n],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new ma[n.type]().fromJSON(n))}return this}},Vs=class extends Dl{constructor(e){super(),this.type="Path",this.currentPoint=new ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ua(this.currentPoint.clone(),new ne(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let s=new da(this.currentPoint.clone(),new ne(e,t),new ne(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,s,a){let o=new ha(this.currentPoint.clone(),new ne(e,t),new ne(i,n),new ne(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new fa(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,n,s,a),this}absarc(e,t,i,n,s,a){return this.absellipse(e,t,i,i,n,s,a),this}ellipse(e,t,i,n,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,n,s,a,o,l),this}absellipse(e,t,i,n,s,a,o,l){let c=new Gs(e,t,i,n,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ga=class r extends Ge{constructor(e=[new ne(0,-.5),new ne(.5,0),new ne(0,.5)],t=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=ct(n,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,d=new S,u=new ne,p=new S,m=new S,v=new S,f=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:f=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,p.x=1*g,p.y=-f,p.z=0*g,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:f=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,p.x=1*g,p.y=-f,p.z=0*g,m.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(m)}for(let _=0;_<=t;_++){let y=i+_*h*n,x=Math.sin(y),E=Math.cos(y);for(let b=0;b<=e.length-1;b++){d.x=e[b].x*x,d.y=e[b].y,d.z=e[b].x*E,a.push(d.x,d.y,d.z),u.x=_/t,u.y=b/(e.length-1),o.push(u.x,u.y);let R=l[3*b+0]*x,I=l[3*b+1],U=l[3*b+0]*E;c.push(R,I,U)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let x=y+_*e.length,E=x,b=x+e.length,R=x+e.length+1,I=x+1;s.push(E,b,I),s.push(R,I,b)}this.setIndex(s),this.setAttribute("position",new Se(a,3)),this.setAttribute("uv",new Se(o,2)),this.setAttribute("normal",new Se(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},Ul=class r extends ga{constructor(e=1,t=1,i=4,n=8){let s=new Vs;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:n}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},Ws=class r extends Ge{constructor(e=1,t=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new S,h=new ne;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=i+d/t*n;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Se(a,3)),this.setAttribute("normal",new Se(o,3)),this.setAttribute("uv",new Se(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},is=class r extends Ge{constructor(e=1,t=1,i=1,n=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let h=[],d=[],u=[],p=[],m=0,v=[],f=i/2,g=0;function _(y){let x=m,E=new ne,b=new S,R=0,I=y===!0?e:t,U=y===!0?1:-1;for(let F=1;F<=n;F++)d.push(0,f*U,0),u.push(0,U,0),p.push(.5,.5),m++;let P=m;for(let F=0;F<=n;F++){let B=F/n*l+o,W=Math.cos(B),H=Math.sin(B);b.x=I*H,b.y=f*U,b.z=I*W,d.push(b.x,b.y,b.z),u.push(0,U,0),E.x=.5*W+.5,E.y=.5*H*U+.5,p.push(E.x,E.y),m++}for(let F=0;F<n;F++){let B=x+F,W=P+F;y===!0?h.push(W,W+1,B):h.push(W+1,W,B),R+=3}c.addGroup(g,R,y===!0?1:2),g+=R}(function(){let y=new S,x=new S,E=0,b=(t-e)/i;for(let R=0;R<=s;R++){let I=[],U=R/s,P=U*(t-e)+e;for(let F=0;F<=n;F++){let B=F/n,W=B*l+o,H=Math.sin(W),q=Math.cos(W);x.x=P*H,x.y=-U*i+f,x.z=P*q,d.push(x.x,x.y,x.z),y.set(H,b,q).normalize(),u.push(y.x,y.y,y.z),p.push(B,1-U),I.push(m++)}v.push(I)}for(let R=0;R<n;R++)for(let I=0;I<s;I++){let U=v[I][R],P=v[I+1][R],F=v[I+1][R+1],B=v[I][R+1];(e>0||I!==0)&&(h.push(U,P,B),E+=3),(t>0||I!==s-1)&&(h.push(P,F,B),E+=3)}c.addGroup(g,E,0),g+=E})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Se(d,3)),this.setAttribute("normal",new Se(u,3)),this.setAttribute("uv",new Se(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Nl=class r extends is{constructor(e=1,t=1,i=32,n=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},an=class r extends Ge{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let s=[],a=[];function o(u,p,m,v){let f=v+1,g=[];for(let _=0;_<=f;_++){g[_]=[];let y=u.clone().lerp(m,_/f),x=p.clone().lerp(m,_/f),E=f-_;for(let b=0;b<=E;b++)g[_][b]=b===0&&_===f?y:y.clone().lerp(x,b/E)}for(let _=0;_<f;_++)for(let y=0;y<2*(f-_)-1;y++){let x=Math.floor(y/2);y%2==0?(l(g[_][x+1]),l(g[_+1][x]),l(g[_][x])):(l(g[_][x+1]),l(g[_+1][x+1]),l(g[_+1][x]))}}function l(u){s.push(u.x,u.y,u.z)}function c(u,p){let m=3*u;p.x=e[m+0],p.y=e[m+1],p.z=e[m+2]}function h(u,p,m,v){v<0&&u.x===1&&(a[p]=u.x-1),m.x===0&&m.z===0&&(a[p]=v/2/Math.PI+.5)}function d(u){return Math.atan2(u.z,-u.x)}(function(u){let p=new S,m=new S,v=new S;for(let f=0;f<t.length;f+=3)c(t[f+0],p),c(t[f+1],m),c(t[f+2],v),o(p,m,v,u)})(n),(function(u){let p=new S;for(let m=0;m<s.length;m+=3)p.x=s[m+0],p.y=s[m+1],p.z=s[m+2],p.normalize().multiplyScalar(u),s[m+0]=p.x,s[m+1]=p.y,s[m+2]=p.z})(i),(function(){let u=new S;for(let m=0;m<s.length;m+=3){u.x=s[m+0],u.y=s[m+1],u.z=s[m+2];let v=d(u)/2/Math.PI+.5,f=(p=u,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(v,1-f)}var p;(function(){let m=new S,v=new S,f=new S,g=new S,_=new ne,y=new ne,x=new ne;for(let E=0,b=0;E<s.length;E+=9,b+=6){m.set(s[E+0],s[E+1],s[E+2]),v.set(s[E+3],s[E+4],s[E+5]),f.set(s[E+6],s[E+7],s[E+8]),_.set(a[b+0],a[b+1]),y.set(a[b+2],a[b+3]),x.set(a[b+4],a[b+5]),g.copy(m).add(v).add(f).divideScalar(3);let R=d(g);h(_,b+0,m,R),h(y,b+2,v,R),h(x,b+4,f,R)}})(),(function(){for(let m=0;m<a.length;m+=6){let v=a[m+0],f=a[m+2],g=a[m+4],_=Math.max(v,f,g),y=Math.min(v,f,g);_>.9&&y<.1&&(v<.2&&(a[m+0]+=1),f<.2&&(a[m+2]+=1),g<.2&&(a[m+4]+=1))}})()})(),this.setAttribute("position",new Se(s,3)),this.setAttribute("normal",new Se(s.slice(),3)),this.setAttribute("uv",new Se(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},js=class r extends an{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Or=new S,Br=new S,Co=new S,zr=new fi,Fl=class extends Ge{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),s=Math.cos(Fn*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},p=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:v,b:f,c:g}=zr;if(v.fromBufferAttribute(o,c[0]),f.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),zr.getNormal(Co),d[0]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,d[1]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,d[2]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let _=0;_<3;_++){let y=(_+1)%3,x=d[_],E=d[y],b=zr[h[_]],R=zr[h[y]],I=`${x}_${E}`,U=`${E}_${x}`;U in u&&u[U]?(Co.dot(u[U].normal)<=s&&(p.push(b.x,b.y,b.z),p.push(R.x,R.y,R.z)),u[U]=null):I in u||(u[I]={index0:c[_],index1:c[y],normal:Co.clone()})}}for(let m in u)if(u[m]){let{index0:v,index1:f}=u[m];Or.fromBufferAttribute(o,v),Br.fromBufferAttribute(o,f),p.push(Or.x,Or.y,Or.z),p.push(Br.x,Br.y,Br.z)}this.setAttribute("position",new Se(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},va=class extends Vs{constructor(e){super(e),this.uuid=kt(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new Vs().fromJSON(n))}return this}},im=function(r,e,t=2){let i=e&&e.length,n=i?e[0]*t:r.length,s=Cu(r,0,n,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,d,u,p;if(i&&(s=(function(m,v,f,g){let _=[],y,x,E,b,R;for(y=0,x=v.length;y<x;y++)E=v[y]*g,b=y<x-1?v[y+1]*g:m.length,R=Cu(m,E,b,g,!1),R===R.next&&(R.steiner=!0),_.push(hm(R));for(_.sort(om),y=0;y<_.length;y++)f=lm(_[y],f);return f})(r,e,s,t)),r.length>80*t){o=c=r[0],l=h=r[1];for(let m=t;m<n;m+=t)d=r[m],u=r[m+1],d<o&&(o=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Xs(s,a,t,o,l,p,0),a};function Cu(r,e,t,i,n){let s,a;if(n===(function(o,l,c,h){let d=0;for(let u=l,p=c-h;u<c;u+=h)d+=(o[p]-o[u])*(o[u+1]+o[p+1]),p=u;return d})(r,e,t,i)>0)for(s=e;s<t;s+=i)a=Iu(s,r[s],r[s+1],a);else for(s=t-i;s>=e;s-=i)a=Iu(s,r[s],r[s+1],a);return a&&Ca(a,a.next)&&(Ys(a),a=a.next),a}function on(r,e){if(!r)return r;e||(e=r);let t,i=r;do if(t=!1,i.steiner||!Ca(i,i.next)&&et(i.prev,i,i.next)!==0)i=i.next;else{if(Ys(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function Xs(r,e,t,i,n,s,a){if(!r)return;!a&&s&&(function(h,d,u,p){let m=h;do m.z===0&&(m.z=Ol(m.x,m.y,d,u,p)),m.prevZ=m.prev,m.nextZ=m.next,m=m.next;while(m!==h);m.prevZ.nextZ=null,m.prevZ=null,(function(v){let f,g,_,y,x,E,b,R,I=1;do{for(g=v,v=null,x=null,E=0;g;){for(E++,_=g,b=0,f=0;f<I&&(b++,_=_.nextZ,_);f++);for(R=I;b>0||R>0&&_;)b!==0&&(R===0||!_||g.z<=_.z)?(y=g,g=g.nextZ,b--):(y=_,_=_.nextZ,R--),x?x.nextZ=y:v=y,y.prevZ=x,x=y;g=_}x.nextZ=null,I*=2}while(E>1)})(m)})(r,i,n,s);let o,l,c=r;for(;r.prev!==r.next;)if(o=r.prev,l=r.next,s?sm(r,i,n,s):nm(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),Ys(r),r=l.next,c=l.next;else if((r=l)===c){a?a===1?Xs(r=rm(on(r),e,t),e,t,i,n,s,2):a===2&&am(r,e,t,i,n,s):Xs(on(r),e,t,i,n,s,1);break}}function nm(r){let e=r.prev,t=r,i=r.next;if(et(e,t,i)>=0)return!1;let n=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=n<s?n<a?n:a:s<a?s:a,d=o<l?o<c?o:c:l<c?l:c,u=n>s?n>a?n:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c,m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=p&&Nn(n,o,s,l,a,c,m.x,m.y)&&et(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function sm(r,e,t,i){let n=r.prev,s=r,a=r.next;if(et(n,s,a)>=0)return!1;let o=n.x,l=s.x,c=a.x,h=n.y,d=s.y,u=a.y,p=o<l?o<c?o:c:l<c?l:c,m=h<d?h<u?h:u:d<u?d:u,v=o>l?o>c?o:c:l>c?l:c,f=h>d?h>u?h:u:d>u?d:u,g=Ol(p,m,e,t,i),_=Ol(v,f,e,t,i),y=r.prevZ,x=r.nextZ;for(;y&&y.z>=g&&x&&x.z<=_;){if(y.x>=p&&y.x<=v&&y.y>=m&&y.y<=f&&y!==n&&y!==a&&Nn(o,h,l,d,c,u,y.x,y.y)&&et(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=p&&x.x<=v&&x.y>=m&&x.y<=f&&x!==n&&x!==a&&Nn(o,h,l,d,c,u,x.x,x.y)&&et(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=g;){if(y.x>=p&&y.x<=v&&y.y>=m&&y.y<=f&&y!==n&&y!==a&&Nn(o,h,l,d,c,u,y.x,y.y)&&et(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=_;){if(x.x>=p&&x.x<=v&&x.y>=m&&x.y<=f&&x!==n&&x!==a&&Nn(o,h,l,d,c,u,x.x,x.y)&&et(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function rm(r,e,t){let i=r;do{let n=i.prev,s=i.next.next;!Ca(n,s)&&cd(n,i,i.next,s)&&qs(n,s)&&qs(s,n)&&(e.push(n.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),Ys(i),Ys(i.next),i=r=s),i=i.next}while(i!==r);return on(i)}function am(r,e,t,i,n,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&um(a,o)){let l=hd(a,o);return a=on(a,a.next),l=on(l,l.next),Xs(a,e,t,i,n,s,0),void Xs(l,e,t,i,n,s,0)}o=o.next}a=a.next}while(a!==r)}function om(r,e){return r.x-e.x}function lm(r,e){let t=(function(n,s){let a,o=s,l=-1/0,c=n.x,h=n.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let f=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(f<=c&&f>l&&(l=f,a=o.x<o.next.x?o:o.next,f===c))return a}o=o.next}while(o!==s);if(!a)return null;let d=a,u=a.x,p=a.y,m,v=1/0;o=a;do c>=o.x&&o.x>=u&&c!==o.x&&Nn(h<p?c:l,h,u,p,h<p?l:c,h,o.x,o.y)&&(m=Math.abs(h-o.y)/(c-o.x),qs(o,n)&&(m<v||m===v&&(o.x>a.x||o.x===a.x&&cm(a,o)))&&(a=o,v=m)),o=o.next;while(o!==d);return a})(r,e);if(!t)return e;let i=hd(t,r);return on(i,i.next),on(t,t.next)}function cm(r,e){return et(r.prev,r,e.prev)<0&&et(e.next,r,r.next)<0}function Ol(r,e,t,i,n){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*n|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*n|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function hm(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Nn(r,e,t,i,n,s,a,o){return(n-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(n-a)*(i-o)}function um(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,i){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==i.i&&n.next.i!==i.i&&cd(n,n.next,t,i))return!0;n=n.next}while(n!==t);return!1})(r,e)&&(qs(r,e)&&qs(e,r)&&(function(t,i){let n=t,s=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&a<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(s=!s),n=n.next;while(n!==t);return s})(r,e)&&(et(r.prev,r,e.prev)||et(r,e.prev,e))||Ca(r,e)&&et(r.prev,r,r.next)>0&&et(e.prev,e,e.next)>0)}function et(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Ca(r,e){return r.x===e.x&&r.y===e.y}function cd(r,e,t,i){let n=Hr(et(r,e,t)),s=Hr(et(r,e,i)),a=Hr(et(t,i,r)),o=Hr(et(t,i,e));return n!==s&&a!==o||!(n!==0||!kr(r,t,e))||!(s!==0||!kr(r,i,e))||!(a!==0||!kr(t,r,i))||!(o!==0||!kr(t,e,i))}function kr(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Hr(r){return r>0?1:r<0?-1:0}function qs(r,e){return et(r.prev,r,r.next)<0?et(r,e,r.next)>=0&&et(r,r.prev,e)>=0:et(r,e,r.prev)<0||et(r,r.next,e)<0}function hd(r,e){let t=new Bl(r.i,r.x,r.y),i=new Bl(e.i,e.x,e.y),n=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=n,n.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Iu(r,e,t,i){let n=new Bl(r,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Ys(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Bl(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Ui=class r{static area(e){let t=e.length,i=0;for(let n=t-1,s=0;s<t;n=s++)i+=e[n].x*e[s].y-e[s].x*e[n].y;return .5*i}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],n=[],s=[];Pu(e),Lu(i,e);let a=e.length;t.forEach(Pu);for(let l=0;l<t.length;l++)n.push(a),a+=t[l].length,Lu(i,t[l]);let o=im(i,n);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Pu(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Lu(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var zl=class r extends Ge{constructor(e=new va([new ne(.5,.5),new ne(-.5,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:dm,y,x,E,b,R,I=!1;g&&(y=g.getSpacedPoints(h),I=!0,u=!1,x=g.computeFrenetFrames(h,!1),E=new S,b=new S,R=new S),u||(f=0,p=0,m=0,v=0);let U=o.extractPoints(c),P=U.shape,F=U.holes;if(!Ui.isClockWise(P)){P=P.reverse();for(let N=0,C=F.length;N<C;N++){let D=F[N];Ui.isClockWise(D)&&(F[N]=D.reverse())}}let B=Ui.triangulateShape(P,F),W=P;for(let N=0,C=F.length;N<C;N++){let D=F[N];P=P.concat(D)}function H(N,C,D){return C||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(C,D)}let q=P.length,Y=B.length;function ie(N,C,D){let M,L,k,Q=N.x-C.x,z=N.y-C.y,K=D.x-N.x,Z=D.y-N.y,te=Q*Q+z*z,pe=Q*Z-z*K;if(Math.abs(pe)>Number.EPSILON){let ce=Math.sqrt(te),_e=Math.sqrt(K*K+Z*Z),we=C.x-z/ce,ze=C.y+Q/ce,Le=((D.x-Z/_e-we)*Z-(D.y+K/_e-ze)*K)/(Q*Z-z*K);M=we+Q*Le-N.x,L=ze+z*Le-N.y;let ye=M*M+L*L;if(ye<=2)return new ne(M,L);k=Math.sqrt(ye/2)}else{let ce=!1;Q>Number.EPSILON?K>Number.EPSILON&&(ce=!0):Q<-Number.EPSILON?K<-Number.EPSILON&&(ce=!0):Math.sign(z)===Math.sign(Z)&&(ce=!0),ce?(M=-z,L=Q,k=Math.sqrt(te)):(M=Q,L=z,k=Math.sqrt(te/2))}return new ne(M/k,L/k)}let ee=[];for(let N=0,C=W.length,D=C-1,M=N+1;N<C;N++,D++,M++)D===C&&(D=0),M===C&&(M=0),ee[N]=ie(W[N],W[D],W[M]);let le=[],he,J=ee.concat();for(let N=0,C=F.length;N<C;N++){let D=F[N];he=[];for(let M=0,L=D.length,k=L-1,Q=M+1;M<L;M++,k++,Q++)k===L&&(k=0),Q===L&&(Q=0),he[M]=ie(D[M],D[k],D[Q]);le.push(he),J=J.concat(he)}for(let N=0;N<f;N++){let C=N/f,D=p*Math.cos(C*Math.PI/2),M=m*Math.sin(C*Math.PI/2)+v;for(let L=0,k=W.length;L<k;L++){let Q=H(W[L],ee[L],M);de(Q.x,Q.y,-D)}for(let L=0,k=F.length;L<k;L++){let Q=F[L];he=le[L];for(let z=0,K=Q.length;z<K;z++){let Z=H(Q[z],he[z],M);de(Z.x,Z.y,-D)}}}let se=m+v;for(let N=0;N<q;N++){let C=u?H(P[N],J[N],se):P[N];I?(b.copy(x.normals[0]).multiplyScalar(C.x),E.copy(x.binormals[0]).multiplyScalar(C.y),R.copy(y[0]).add(b).add(E),de(R.x,R.y,R.z)):de(C.x,C.y,0)}for(let N=1;N<=h;N++)for(let C=0;C<q;C++){let D=u?H(P[C],J[C],se):P[C];I?(b.copy(x.normals[N]).multiplyScalar(D.x),E.copy(x.binormals[N]).multiplyScalar(D.y),R.copy(y[N]).add(b).add(E),de(R.x,R.y,R.z)):de(D.x,D.y,d/h*N)}for(let N=f-1;N>=0;N--){let C=N/f,D=p*Math.cos(C*Math.PI/2),M=m*Math.sin(C*Math.PI/2)+v;for(let L=0,k=W.length;L<k;L++){let Q=H(W[L],ee[L],M);de(Q.x,Q.y,d+D)}for(let L=0,k=F.length;L<k;L++){let Q=F[L];he=le[L];for(let z=0,K=Q.length;z<K;z++){let Z=H(Q[z],he[z],M);I?de(Z.x,Z.y+y[h-1].y,y[h-1].x+D):de(Z.x,Z.y,d+D)}}}function ue(N,C){let D=N.length;for(;--D>=0;){let M=D,L=D-1;L<0&&(L=N.length-1);for(let k=0,Q=h+2*f;k<Q;k++){let z=q*k,K=q*(k+1);A(C+M+z,C+L+z,C+L+K,C+M+K)}}}function de(N,C,D){l.push(N),l.push(C),l.push(D)}function ae(N,C,D){w(N),w(C),w(D);let M=n.length/3,L=_.generateTopUV(i,n,M-3,M-2,M-1);O(L[0]),O(L[1]),O(L[2])}function A(N,C,D,M){w(N),w(C),w(M),w(C),w(D),w(M);let L=n.length/3,k=_.generateSideWallUV(i,n,L-6,L-3,L-2,L-1);O(k[0]),O(k[1]),O(k[3]),O(k[1]),O(k[2]),O(k[3])}function w(N){n.push(l[3*N+0]),n.push(l[3*N+1]),n.push(l[3*N+2])}function O(N){s.push(N.x),s.push(N.y)}(function(){let N=n.length/3;if(u){let C=0,D=q*C;for(let M=0;M<Y;M++){let L=B[M];ae(L[2]+D,L[1]+D,L[0]+D)}C=h+2*f,D=q*C;for(let M=0;M<Y;M++){let L=B[M];ae(L[0]+D,L[1]+D,L[2]+D)}}else{for(let C=0;C<Y;C++){let D=B[C];ae(D[2],D[1],D[0])}for(let C=0;C<Y;C++){let D=B[C];ae(D[0]+q*h,D[1]+q*h,D[2]+q*h)}}i.addGroup(N,n.length/3-N,0)})(),(function(){let N=n.length/3,C=0;ue(W,C),C+=W.length;for(let D=0,M=F.length;D<M;D++){let L=F[D];ue(L,C),C+=L.length}i.addGroup(N,n.length/3-N,1)})()}this.setAttribute("position",new Se(n,3)),this.setAttribute("uv",new Se(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,n){if(n.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},i),i.extrudePath!==void 0&&(n.options.extrudePath=i.extrudePath.toJSON()),n})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new ma[n.type]().fromJSON(n)),new r(i,e.options)}},dm={generateTopUV:function(r,e,t,i,n){let s=e[3*t],a=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*n],h=e[3*n+1];return[new ne(s,a),new ne(o,l),new ne(c,h)]},generateSideWallUV:function(r,e,t,i,n,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],d=e[3*i+2],u=e[3*n],p=e[3*n+1],m=e[3*n+2],v=e[3*s],f=e[3*s+1],g=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new ne(a,1-l),new ne(c,1-d),new ne(u,1-m),new ne(v,1-g)]:[new ne(o,1-l),new ne(h,1-d),new ne(p,1-m),new ne(f,1-g)]}},kl=class r extends an{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Zs=class r extends an{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ns=class r extends Ge{constructor(e=.5,t=1,i=32,n=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/(n=Math.max(1,n)),p=new S,m=new ne;for(let v=0;v<=n;v++){for(let f=0;f<=i;f++){let g=s+f/i*a;p.x=d*Math.cos(g),p.y=d*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}d+=u}for(let v=0;v<n;v++){let f=v*(i+1);for(let g=0;g<i;g++){let _=g+f,y=_,x=_+i+1,E=_+i+2,b=_+1;o.push(y,x,b),o.push(x,E,b)}}this.setIndex(o),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(c,3)),this.setAttribute("uv",new Se(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Hl=class r extends Ge{constructor(e=new va([new ne(0,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let d=n.length/3,u=h.extractPoints(t),p=u.shape,m=u.holes;Ui.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,g=m.length;f<g;f++){let _=m[f];Ui.isClockWise(_)===!0&&(m[f]=_.reverse())}let v=Ui.triangulateShape(p,m);for(let f=0,g=m.length;f<g;f++){let _=m[f];p=p.concat(_)}for(let f=0,g=p.length;f<g;f++){let _=p[f];n.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.y)}for(let f=0,g=v.length;f<g;f++){let _=v[f],y=_[0]+d,x=_[1]+d,E=_[2]+d;i.push(y,x,E),l+=3}}this.setIndex(i),this.setAttribute("position",new Se(n,3)),this.setAttribute("normal",new Se(s,3)),this.setAttribute("uv",new Se(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let n=0,s=t.length;n<s;n++){let a=t[n];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let n=0,s=e.shapes.length;n<s;n++){let a=t[e.shapes[n]];i.push(a)}return new r(i,e.curveSegments)}},ln=class r extends Ge{constructor(e=1,t=32,i=16,n=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new S,u=new S,p=[],m=[],v=[],f=[];for(let g=0;g<=i;g++){let _=[],y=g/i,x=0;g===0&&a===0?x=.5/t:g===i&&l===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){let b=E/t;d.x=-e*Math.cos(n+b*s)*Math.sin(a+y*o),d.y=e*Math.cos(a+y*o),d.z=e*Math.sin(n+b*s)*Math.sin(a+y*o),m.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),f.push(b+x,1-y),_.push(c++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<t;_++){let y=h[g][_+1],x=h[g][_],E=h[g+1][_],b=h[g+1][_+1];(g!==0||a>0)&&p.push(y,x,b),(g!==i-1||l<Math.PI)&&p.push(x,E,b)}this.setIndex(p),this.setAttribute("position",new Se(m,3)),this.setAttribute("normal",new Se(v,3)),this.setAttribute("uv",new Se(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Gl=class r extends an{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},cn=class r extends Ge{constructor(e=1,t=.4,i=12,n=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],l=[],c=[],h=new S,d=new S,u=new S;for(let p=0;p<=i;p++)for(let m=0;m<=n;m++){let v=m/n*s,f=p/i*Math.PI*2;d.x=(e+t*Math.cos(f))*Math.cos(v),d.y=(e+t*Math.cos(f))*Math.sin(v),d.z=t*Math.sin(f),o.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/n),c.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=n;m++){let v=(n+1)*p+m-1,f=(n+1)*(p-1)+m-1,g=(n+1)*(p-1)+m,_=(n+1)*p+m;a.push(v,f,_),a.push(f,g,_)}this.setIndex(a),this.setAttribute("position",new Se(o,3)),this.setAttribute("normal",new Se(l,3)),this.setAttribute("uv",new Se(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Vl=class r extends Ge{constructor(e=1,t=.4,i=64,n=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:n,p:s,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],l=[],c=[],h=[],d=new S,u=new S,p=new S,m=new S,v=new S,f=new S,g=new S;for(let y=0;y<=i;++y){let x=y/i*s*Math.PI*2;_(x,s,a,e,p),_(x+.01,s,a,e,m),f.subVectors(m,p),g.addVectors(m,p),v.crossVectors(f,g),g.crossVectors(v,f),v.normalize(),g.normalize();for(let E=0;E<=n;++E){let b=E/n*Math.PI*2,R=-t*Math.cos(b),I=t*Math.sin(b);d.x=p.x+(R*g.x+I*v.x),d.y=p.y+(R*g.y+I*v.y),d.z=p.z+(R*g.z+I*v.z),l.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),c.push(u.x,u.y,u.z),h.push(y/i),h.push(E/n)}}for(let y=1;y<=i;y++)for(let x=1;x<=n;x++){let E=(n+1)*(y-1)+(x-1),b=(n+1)*y+(x-1),R=(n+1)*y+x,I=(n+1)*(y-1)+x;o.push(E,b,I),o.push(b,R,I)}function _(y,x,E,b,R){let I=Math.cos(y),U=Math.sin(y),P=E/x*y,F=Math.cos(P);R.x=b*(2+F)*.5*I,R.y=b*(2+F)*U*.5,R.z=b*Math.sin(P)*.5}this.setIndex(o),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(c,3)),this.setAttribute("uv",new Se(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Wl=class r extends Ge{constructor(e=new pa(new S(-1,-1,0),new S(-1,1,0),new S(1,1,0)),t=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new S,l=new S,c=new ne,h=new S,d=[],u=[],p=[],m=[];function v(f){h=e.getPointAt(f/t,h);let g=a.normals[f],_=a.binormals[f];for(let y=0;y<=n;y++){let x=y/n*Math.PI*2,E=Math.sin(x),b=-Math.cos(x);l.x=b*g.x+E*_.x,l.y=b*g.y+E*_.y,l.z=b*g.z+E*_.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)v(f);v(s===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let g=0;g<=n;g++)c.x=f/t,c.y=g/n,p.push(c.x,c.y)})(),(function(){for(let f=1;f<=t;f++)for(let g=1;g<=n;g++){let _=(n+1)*(f-1)+(g-1),y=(n+1)*f+(g-1),x=(n+1)*f+g,E=(n+1)*(f-1)+g;m.push(_,y,E),m.push(y,x,E)}})()})(),this.setIndex(m),this.setAttribute("position",new Se(d,3)),this.setAttribute("normal",new Se(u,3)),this.setAttribute("uv",new Se(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new ma[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},jl=class extends Ge{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,n=new S,s=new S;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],u=d.start;for(let p=u,m=u+d.count;p<m;p+=3)for(let v=0;v<3;v++){let f=o.getX(p+v),g=o.getX(p+(v+1)%3);n.fromBufferAttribute(a,f),s.fromBufferAttribute(a,g),Du(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,d=3*o+(c+1)%3;n.fromBufferAttribute(a,h),s.fromBufferAttribute(a,d),Du(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Se(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Du(r,e,t){let i=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(i)!==!0&&t.has(n)!==!0&&(t.add(i),t.add(n),!0)}var ig=Object.freeze({__proto__:null,BoxGeometry:ti,CapsuleGeometry:Ul,CircleGeometry:Ws,ConeGeometry:Nl,CylinderGeometry:is,DodecahedronGeometry:js,EdgesGeometry:Fl,ExtrudeGeometry:zl,IcosahedronGeometry:kl,LatheGeometry:ga,OctahedronGeometry:Zs,PlaneGeometry:Oi,PolyhedronGeometry:an,RingGeometry:ns,ShapeGeometry:Hl,SphereGeometry:ln,TetrahedronGeometry:Gl,TorusGeometry:cn,TorusKnotGeometry:Vl,TubeGeometry:Wl,WireframeGeometry:jl});var vt=class extends Dt{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yt=class extends vt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ne(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Gr(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function pm(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function fm(r){let e=r.length,t=new Array(e);for(let i=0;i!==e;++i)t[i]=i;return t.sort((function(i,n){return r[i]-r[n]})),t}function Uu(r,e,t){let i=r.length,n=new r.constructor(i);for(let s=0,a=0;a!==i;++s){let o=t[s]*e;for(let l=0;l!==e;++l)n[a++]=r[o+l]}return n}function ud(r,e,t,i){let n=1,s=r[0];for(;s!==void 0&&s[i]===void 0;)s=r[n++];if(s===void 0)return;let a=s[i];if(a!==void 0)if(Array.isArray(a))do a=s[i],a!==void 0&&(e.push(s.time),t.push.apply(t,a)),s=r[n++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[i],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[n++];while(s!==void 0);else do a=s[i],a!==void 0&&(e.push(s.time),t.push(a)),s=r[n++];while(s!==void 0)}var Bi=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],s=t[i-1];t:{e:{let a;i:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=t[++i],e<n)break e}a=t.length;break i}if(e>=s)break t;{let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=t[--i-1],e>=s)break e}a=i,i=0}}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let a=0;a!==n;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xl=class extends Bi{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vh,endingEnd:vh}}intervalChanged_(e,t,i){let n=this.parameterPositions,s=e-2,a=e+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case _h:s=e,o=2*t-i;break;case yh:s=n.length-2,o=t+n[s]-n[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case _h:a=e,l=2*i-t;break;case yh:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(i-t)/(n-t),v=m*m,f=v*m,g=-u*f+2*u*v-u*m,_=(1+u)*f+(-1.5-2*u)*v+(-.5+u)*m+1,y=(-1-p)*f+(1.5+p)*v+.5*m,x=p*f-p*v;for(let E=0;E!==o;++E)s[E]=g*a[h+E]+_*a[c+E]+y*a[l+E]+x*a[d+E];return s}},ql=class extends Bi{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(n-t),d=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*d+a[l+u]*h;return s}},Yl=class extends Bi{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},Ht=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gr(t,this.TimeBufferType),this.values=Gr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Gr(e.times,Array),values:Gr(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Vn:t=this.InterpolantFactoryMethodDiscrete;break;case Wn:t=this.InterpolantFactoryMethodLinear;break;case Ya:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vn;case this.InterpolantFactoryMethodLinear:return Wn;case this.InterpolantFactoryMethodSmooth:return Ya}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&pm(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ya,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(n)l=!0;else{let h=o*i,d=h-i,u=h+i;for(let p=0;p!==i;++p){let m=t[h+p];if(m!==t[d+p]||m!==t[u+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let u=0;u!==i;++u)t[d+u]=t[h+u]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Ht.prototype.TimeBufferType=Float32Array,Ht.prototype.ValueBufferType=Float32Array,Ht.prototype.DefaultInterpolation=Wn;var Pi=class extends Ht{constructor(e,t,i){super(e,t,i)}};Pi.prototype.ValueTypeName="bool",Pi.prototype.ValueBufferType=Array,Pi.prototype.DefaultInterpolation=Vn,Pi.prototype.InterpolantFactoryMethodLinear=void 0,Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends Ht{};_a.prototype.ValueTypeName="color";var _i=class extends Ht{};_i.prototype.ValueTypeName="number";var Zl=class extends Bi{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ot.slerpFlat(s,0,a,c-o,a,c,l);return s}},yi=class extends Ht{InterpolantFactoryMethodLinear(e){return new Zl(this.times,this.values,this.getValueSize(),e)}};yi.prototype.ValueTypeName="quaternion",yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends Ht{constructor(e,t,i){super(e,t,i)}};Li.prototype.ValueTypeName="string",Li.prototype.ValueBufferType=Array,Li.prototype.DefaultInterpolation=Vn,Li.prototype.InterpolantFactoryMethodLinear=void 0,Li.prototype.InterpolantFactoryMethodSmooth=void 0;var xi=class extends Ht{};xi.prototype.ValueTypeName="vector";var ya=class{constructor(e="",t=-1,i=[],n=2500){this.name=e,this.tracks=i,this.duration=t,this.blendMode=n,this.uuid=kt(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,n=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(mm(i[a]).scale(n));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],i=e.tracks,n={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=i.length;s!==a;++s)t.push(Ht.toJSON(i[s]));return n}static CreateFromMorphTargetSequence(e,t,i,n){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let h=fm(l);l=Uu(l,1,h),c=Uu(c,1,h),n||l[0]!==0||(l.push(s),c.push(c[0])),a.push(new _i(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let n=e;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===t)return i[n];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let n={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(s);if(h&&h.length>1){let d=h[1],u=n[d];u||(n[d]=u=[]),u.push(c)}}let a=[];for(let o in n)a.push(this.CreateFromMorphTargetSequence(o,n[o],t,i));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(h,d,u,p,m){if(u.length!==0){let v=[],f=[];ud(u,v,f,p),v.length!==0&&m.push(new h(d,v,f))}},n=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let d=c[h].keys;if(d&&d.length!==0)if(d[0].morphTargets){let u={},p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let m=0;m<d[p].morphTargets.length;m++)u[d[p].morphTargets[m]]=-1;for(let m in u){let v=[],f=[];for(let g=0;g!==d[p].morphTargets.length;++g){let _=d[p];v.push(_.time),f.push(_.morphTarget===m?1:0)}n.push(new _i(".morphTargetInfluence["+m+"]",v,f))}l=u.length*a}else{let u=".bones["+t[h].name+"]";i(xi,u+".position",d,"pos",n),i(yi,u+".quaternion",d,"rot",n),i(xi,u+".scale",d,"scl",n)}}return n.length===0?null:new this(s,l,n,o)}resetDuration(){let e=0;for(let t=0,i=this.tracks.length;t!==i;++t){let n=this.tracks[t];e=Math.max(e,n.times[n.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function mm(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=(function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return _i;case"vector":case"vector2":case"vector3":case"vector4":return xi;case"color":return _a;case"quaternion":return yi;case"bool":case"boolean":return Pi;case"string":return Li}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)})(r.type);if(r.times===void 0){let t=[],i=[];ud(r.keys,t,i,"value"),r.times=t,r.values=i}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var Di={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},Kl=class{constructor(e,t,i){let n=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,a===!1&&n.onStart!==void 0&&n.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,l),o===l&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],m=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},gm=new Kl,Mi=class{constructor(e){this.manager=e!==void 0?e:gm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(n,s){i.load(e,n,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var pi={},Jl=class extends Error{constructor(e,t){super(e),this.response=t}},Ks=class extends Mi{constructor(e){super(e)}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Di.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout((()=>{t&&t(s),this.manager.itemEnd(e)}),0),s;if(pi[e]!==void 0)return void pi[e].push({onLoad:t,onProgress:i,onError:n});pi[e]=[],pi[e].push({onLoad:t,onProgress:i,onError:n});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then((c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||c.body===void 0||c.body.getReader===void 0)return c;let h=pi[e],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=u?parseInt(u):0,m=p!==0,v=0,f=new ReadableStream({start(g){(function _(){d.read().then((({done:y,value:x})=>{if(y)g.close();else{v+=x.byteLength;let E=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:p});for(let b=0,R=h.length;b<R;b++){let I=h[b];I.onProgress&&I.onProgress(E)}g.enqueue(x),_()}}),(y=>{g.error(y)}))})()}});return new Response(f)}throw new Jl(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)})).then((c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then((h=>new DOMParser().parseFromString(h,o)));case"json":return c.json();default:if(o===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,u=new TextDecoder(d);return c.arrayBuffer().then((p=>u.decode(p)))}}})).then((c=>{Di.add(e,c);let h=pi[e];delete pi[e];for(let d=0,u=h.length;d<u;d++){let p=h[d];p.onLoad&&p.onLoad(c)}})).catch((c=>{let h=pi[e];if(h===void 0)throw this.manager.itemError(e),c;delete pi[e];for(let d=0,u=h.length;d<u;d++){let p=h[d];p.onError&&p.onError(c)}this.manager.itemError(e)})).finally((()=>{this.manager.itemEnd(e)})),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var $l=class extends Mi{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Di.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout((function(){t&&t(a),s.manager.itemEnd(e)}),0),a;let o=Ns("img");function l(){h(),Di.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(d){h(),n&&n(d),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var xa=class extends Mi{constructor(e){super(e)}load(e,t,i,n){let s=new gt,a=new $l(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,(function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)}),i,n),s}},ss=class extends Ze{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ma=class extends ss{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Io=new Me,Nu=new S,Fu=new S,Js=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yn,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Nu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nu),Fu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fu),t.updateMatrixWorld(),Io.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Io),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Io)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ql=class extends Js{constructor(){super(new st(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=2*Xn*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;i===t.fov&&n===t.aspect&&s===t.far||(t.fov=i,t.aspect=n,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ba=class extends ss{constructor(e,t,i=0,n=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.distance=i,this.angle=n,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Ql}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ou=new Me,ws=new S,Po=new S,ec=class extends Js{constructor(){super(new st(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ne(4,2),this._viewportCount=6,this._viewports=[new He(2,1,1,1),new He(0,1,1,1),new He(3,1,1,1),new He(1,1,1,1),new He(3,0,1,1),new He(1,0,1,1)],this._cubeDirections=[new S(1,0,0),new S(-1,0,0),new S(0,0,1),new S(0,0,-1),new S(0,1,0),new S(0,-1,0)],this._cubeUps=[new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,1,0),new S(0,0,1),new S(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,n=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),ws.setFromMatrixPosition(e.matrixWorld),i.position.copy(ws),Po.copy(i.position),Po.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Po),i.updateMatrixWorld(),n.makeTranslation(-ws.x,-ws.y,-ws.z),Ou.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ou)}},zi=class extends ss{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new ec}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},tc=class extends Js{constructor(){super(new Zn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hn=class extends ss{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new tc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ki=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder!="undefined")return new TextDecoder().decode(e);let t="";for(let i=0,n=e.length;i<n;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Sa=class extends Mi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Di.get(e);if(a!==void 0)return s.manager.itemStart(e),a.then?void a.then((c=>{t&&t(c),s.manager.itemEnd(e)})).catch((c=>{n&&n(c)})):(setTimeout((function(){t&&t(a),s.manager.itemEnd(e)}),0),a);let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then((function(c){return c.blob()})).then((function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))})).then((function(c){return Di.add(e,c),t&&t(c),s.manager.itemEnd(e),c})).catch((function(c){n&&n(c),Di.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)}));Di.add(e,l),s.manager.itemStart(e)}};var ng=new Me,sg=new Me,rg=new Me;var ag=new S,og=new Ot,lg=new S,cg=new S;var hg=new S,ug=new Ot,dg=new S,pg=new S;var mc="\\[\\]\\.:\\/",vm=new RegExp("["+mc+"]","g"),Lo="[^"+mc+"]",_m="[^"+mc.replace("\\.","")+"]",ym=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Lo)+/(WCOD+)?/.source.replace("WCOD",_m)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lo)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lo)+"$"),xm=["material","materials","bones","map"],Ye=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vm,"")}static parseTrackName(e){let t=ym.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);xm.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[n];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ye.Composite=class{constructor(r,e,t){let i=t||Ye.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,i)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=t.length;i!==n;++i)t[i].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},Ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ye.prototype.GetterByBindingType=[Ye.prototype._getValue_direct,Ye.prototype._getValue_array,Ye.prototype._getValue_arrayElement,Ye.prototype._getValue_toArray],Ye.prototype.SetterByBindingTypeAndVersioning=[[Ye.prototype._setValue_direct,Ye.prototype._setValue_direct_setNeedsUpdate,Ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_array,Ye.prototype._setValue_array_setNeedsUpdate,Ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_arrayElement,Ye.prototype._setValue_arrayElement_setNeedsUpdate,Ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_fromArray,Ye.prototype._setValue_fromArray_setNeedsUpdate,Ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fg=new Float32Array(1);var Bu=new Me,Ta=class{constructor(e,t,i=0,n=1/0){this.ray=new tn(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new Fs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Bu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bu),this}intersectObject(e,t=!0,i=[]){return ic(e,this,i,t),i.sort(zu),i}intersectObjects(e,t=!0,i=[]){for(let n=0,s=e.length;n<s;n++)ic(e[n],this,i,t);return i.sort(zu),i}};function zu(r,e){return r.distance-e.distance}function ic(r,e,t,i){let n=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){let s=r.children;for(let a=0,o=s.length;a<o;a++)ic(s[a],e,t,!0)}}var mg=new ne;var gg=new S,vg=new S;var _g=new S;var yg=new S,xg=new Me,Mg=new Me;var bg=new S,Sg=new ve,Tg=new ve;var wg=new S,Eg=new S,Ag=new S;var Rg=new S,Cg=new Os;var Ig=new Pt;var Pg=new S;typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var dd=[{id:1,name:"\u9752\u83B2\u521D\u6C60",subtitle:"\u5DE6\u624B\u6447\u6746\u7CBE\u51C6\u7784\u51C6\uFF0C\u53F3\u624B\u70B9\u51FB\u53D1\u5C04\uFF0C\u4E09\u9897\u540C\u8272\u8FDE\u6D88",mood:"daylight",colorCount:4,totalMarbles:48,baseSpeed:2.25,turretPos:{x:0,z:.5},bridges:[.31],points:[{x:-11.4,z:-5.6},{x:-6.4,z:-6.2},{x:0,z:-6.4},{x:6.4,z:-6},{x:9.8,z:-3.2},{x:10,z:1.4},{x:8,z:5.4},{x:2.4,z:6.4},{x:-4.2,z:6.2},{x:-8.8,z:3.8},{x:-9.4,z:-.4},{x:-6.6,z:-3.4},{x:-1.2,z:-3.8},{x:4.2,z:-3.2},{x:6.8,z:-.2},{x:6,z:3},{x:1.8,z:3.8},{x:-3.2,z:3.2},{x:-4.8,z:.8}],props:[{type:"pavilion",x:-11.4,z:5.2,scale:.96,rotY:.45},{type:"wood_dock",x:10.2,z:5.8,scale:1,rotY:-.6},{type:"pond_boat",x:-7.2,z:1.6,scale:.85,rotY:.7},{type:"maple_tree",x:11.4,z:-5.8,scale:1.08,rotY:.6},{type:"willow_tree",x:-11.6,z:-1.4,scale:1.02,rotY:.9},{type:"pine_tree",x:11.8,z:-.4,scale:.92,rotY:1.4},{type:"scholar_rock",x:11.4,z:3.2,scale:1.12,rotY:.5},{type:"bamboo_cluster",x:-5.8,z:-8.1,scale:1.1,rotY:.3},{type:"bamboo_cluster",x:6.2,z:-8.1,scale:1.05,rotY:1.8},{type:"garden_bush",x:-9.2,z:-7.8,scale:1,rotY:.2},{type:"garden_bush",x:8.8,z:7.8,scale:1,rotY:1.4},{type:"garden_flower",x:-3.2,z:7.9,scale:1.05,rotY:.4},{type:"garden_flower",x:4.5,z:7.9,scale:1,rotY:1.2},{type:"garden_bench",x:.4,z:-8,scale:1,rotY:0},{type:"stone_lantern",x:-2.8,z:-1.2,scale:.95,rotY:.2},{type:"stone_lantern",x:4,z:1.4,scale:.95,rotY:-.4},{type:"lotus_cluster",x:-2.4,z:1.2,scale:.95,rotY:.8},{type:"lotus_cluster",x:3.4,z:-1,scale:.9,rotY:2.1}]},{id:2,name:"\u66F2\u6C34\u6D41\u89DE",subtitle:"\u7ECF\u5178\u53CC\u5F2F\u957F\u6C34\u9053\uFF0C\u4F18\u5148\u6253\u53D1\u5149\u706B\u73E0\u3001\u51B0\u73E0\u4E0E\u5012\u6D41\u73E0",mood:"golden",colorCount:4,totalMarbles:58,baseSpeed:2.42,turretPos:{x:0,z:0},bridges:[.22,.58],points:[{x:-11.4,z:5.8},{x:-8.6,z:6},{x:-8.2,z:2.2},{x:-8.6,z:-2.6},{x:-6.2,z:-6},{x:0,z:-6.2},{x:6.2,z:-6},{x:9.4,z:-3},{x:9.6,z:1.8},{x:7.4,z:5.8},{x:2,z:6.2},{x:-3.6,z:5.8},{x:-5.2,z:2.6},{x:-5.4,z:-1.4},{x:-3.2,z:-3.6},{x:2,z:-3.6},{x:5.6,z:-1.8},{x:5.8,z:1.8},{x:2.8,z:3.6},{x:-1.8,z:3.2}],props:[{type:"pavilion",x:11.4,z:-5.2,scale:.98,rotY:-.6},{type:"wood_dock",x:-10.8,z:-5.2,scale:1,rotY:.8},{type:"pond_boat",x:7.4,z:-.4,scale:.85,rotY:1.5},{type:"maple_tree",x:-11.4,z:-3.8,scale:1.15,rotY:.2},{type:"maple_tree",x:11.4,z:5.2,scale:1,rotY:2.1},{type:"willow_tree",x:-11.4,z:1.8,scale:1.05,rotY:.9},{type:"scholar_rock",x:0,z:-8,scale:1.2,rotY:.4},{type:"bamboo_cluster",x:-5.2,z:-8,scale:1.05,rotY:1.2},{type:"garden_bush",x:5.6,z:-8,scale:1,rotY:.6},{type:"garden_flower",x:-6.4,z:7.9,scale:1,rotY:.3},{type:"garden_bench",x:2.8,z:8,scale:1,rotY:3.14},{type:"stone_lantern",x:-3.2,z:.4,scale:.95,rotY:0},{type:"stone_lantern",x:3.2,z:-.4,scale:.95,rotY:.5},{type:"lotus_cluster",x:-2.2,z:-1.4,scale:.9,rotY:1.4},{type:"lotus_cluster",x:2.8,z:1.4,scale:.9,rotY:.3}]},{id:3,name:"\u53CC\u6865\u6620\u6708",subtitle:"\u4E94\u8272\u7389\u73E0\u767B\u573A\uFF0C\u5584\u7528\u53CC\u6865\u95F4\u9699\u4E0E\u540C\u8272\u78C1\u5438\u56DE\u626F",mood:"mist",colorCount:5,totalMarbles:68,baseSpeed:2.55,turretPos:{x:0,z:.2},bridges:[.19,.49],points:[{x:-11.4,z:-5.2},{x:-6.8,z:-6.2},{x:0,z:-6.4},{x:6.8,z:-6},{x:10,z:-2.8},{x:10,z:2.2},{x:7.2,z:5.8},{x:1.2,z:6.4},{x:-5.2,z:6},{x:-9.4,z:3.2},{x:-9.4,z:-1.2},{x:-6.2,z:-3.6},{x:-.4,z:-3.8},{x:5.4,z:-3.2},{x:7,z:.2},{x:5.2,z:3.4},{x:0,z:3.8},{x:-5.2,z:2.8},{x:-5.4,z:-.4}],props:[{type:"pavilion",x:-11.4,z:5.4,scale:.96,rotY:.5},{type:"pine_tree",x:11.6,z:-5.4,scale:1.1,rotY:.4},{type:"maple_tree",x:11.6,z:4.8,scale:1.05,rotY:1.7},{type:"willow_tree",x:-11.4,z:-1.8,scale:1,rotY:.8},{type:"pond_boat",x:8.2,z:-4.2,scale:.82,rotY:-.4},{type:"scholar_rock",x:-11.2,z:1.4,scale:1.1,rotY:.8},{type:"bamboo_cluster",x:0,z:-8.2,scale:1.1,rotY:.1},{type:"garden_bush",x:-5.8,z:-8,scale:1,rotY:.4},{type:"garden_flower",x:5.2,z:8,scale:1.05,rotY:.8},{type:"garden_bench",x:-2.4,z:8,scale:1,rotY:3.14},{type:"stone_lantern",x:-3,z:-1,scale:.92,rotY:.2},{type:"stone_lantern",x:3.4,z:.6,scale:.92,rotY:.9},{type:"lotus_cluster",x:3,z:-1.4,scale:.92,rotY:2.4},{type:"lotus_cluster",x:-2.6,z:1.6,scale:.88,rotY:.6}]},{id:4,name:"\u67AB\u6797\u56DE\u5ECA",subtitle:"\u7EA2\u67AB\u5EAD\u9662\u9006\u5411\u957F\u5ECA\uFF0C\u5C04\u4E2D\u60AC\u8D4F\u53E4\u94DC\u94B1\u7ACB\u5F97\u9AD8\u5206",mood:"autumn",colorCount:5,totalMarbles:76,baseSpeed:2.7,turretPos:{x:-.4,z:.2},bridges:[.36],points:[{x:11.4,z:-5.6},{x:6.4,z:-6.2},{x:0,z:-6.4},{x:-6.6,z:-6},{x:-10,z:-2.6},{x:-9.8,z:2.4},{x:-6.6,z:6},{x:.4,z:6.4},{x:6.8,z:5.8},{x:9.8,z:2.2},{x:9.2,z:-2.2},{x:5.2,z:-3.8},{x:-1,z:-3.8},{x:-6,z:-2.4},{x:-6.2,z:1.6},{x:-2.8,z:3.8},{x:3,z:3.6},{x:5.8,z:1.2},{x:4.6,z:-1.4}],props:[{type:"pavilion",x:11.4,z:5.2,scale:.98,rotY:-.5},{type:"maple_tree",x:-11.6,z:-5.4,scale:1.2,rotY:.3},{type:"maple_tree",x:-11.4,z:5.2,scale:1.08,rotY:1.4},{type:"maple_tree",x:11.4,z:-1.6,scale:.96,rotY:2.2},{type:"wood_dock",x:-11.4,z:.2,scale:1,rotY:1.57},{type:"scholar_rock",x:4,z:-8,scale:1.15,rotY:.5},{type:"garden_bush",x:-4.2,z:-8,scale:1.05,rotY:1.1},{type:"garden_flower",x:0,z:8,scale:1.05,rotY:.2},{type:"stone_lantern",x:-3.4,z:.6,scale:.92,rotY:.3},{type:"stone_lantern",x:2.4,z:-.8,scale:.92,rotY:1.1},{type:"lotus_cluster",x:2.2,z:1.2,scale:.9,rotY:.4},{type:"lotus_cluster",x:-3,z:-1.4,scale:.95,rotY:1.9}]},{id:5,name:"\u7389\u9F99\u76D8\u6E0A",subtitle:"\u7ECF\u5178\u9AD8\u80FD\u53CC\u5708\u76D8\u9F99\u9053\uFF0C\u8282\u594F\u7D27\u51D1\u3001\u8FDE\u6D88\u723D\u5FEB\uFF01",mood:"golden",colorCount:5,totalMarbles:86,baseSpeed:2.85,turretPos:{x:0,z:0},bridges:[.16,.52],points:[{x:-11.4,z:0},{x:-10.2,z:-4.6},{x:-5.4,z:-6.4},{x:.6,z:-6.4},{x:6.6,z:-5.8},{x:10.2,z:-2.4},{x:10.2,z:2.4},{x:6.6,z:6},{x:0,z:6.4},{x:-6.4,z:5.8},{x:-8.8,z:2.2},{x:-7.4,z:-2.4},{x:-3,z:-3.8},{x:3,z:-3.8},{x:6.8,z:-1.4},{x:6.8,z:1.8},{x:3.2,z:3.8},{x:-2.6,z:3.6},{x:-4.8,z:1.2},{x:-4.2,z:-1.2}],props:[{type:"pavilion",x:-11.4,z:5.4,scale:.96,rotY:.5},{type:"pine_tree",x:11.6,z:-5.4,scale:1.15,rotY:.6},{type:"maple_tree",x:-11.2,z:-5.6,scale:1.08,rotY:1.2},{type:"willow_tree",x:11.8,z:4.8,scale:1.05,rotY:2},{type:"pond_boat",x:-8.8,z:-3.2,scale:.8,rotY:.5},{type:"bamboo_cluster",x:4.2,z:-8.2,scale:1.08,rotY:.7},{type:"garden_bush",x:-3.8,z:-8.2,scale:1,rotY:.3},{type:"garden_bench",x:3.6,z:8.1,scale:1,rotY:3.14},{type:"stone_lantern",x:-2.2,z:-1.2,scale:.9,rotY:.1},{type:"stone_lantern",x:3.4,z:.8,scale:.9,rotY:.8},{type:"lotus_cluster",x:3.2,z:-1.2,scale:.88,rotY:1.3},{type:"lotus_cluster",x:-2.4,z:1.6,scale:.9,rotY:2.5}]},{id:6,name:"\u6C5F\u5357\u591C\u5BB4",subtitle:"\u6708\u8272\u6696\u706F\u591C\u5EAD\u9662\uFF0C\u516D\u8272\u7EC8\u6781\u5927\u5E08\u957F\u8F68\uFF01",mood:"night",colorCount:6,totalMarbles:96,baseSpeed:3,turretPos:{x:0,z:0},bridges:[.27,.59],points:[{x:-11.4,z:-5.6},{x:-6.2,z:-6.2},{x:0,z:-6.4},{x:6.4,z:-6},{x:10.2,z:-2.6},{x:10,z:2.6},{x:6.4,z:6},{x:0,z:6.4},{x:-6.4,z:6},{x:-9.8,z:2.6},{x:-9.4,z:-2},{x:-5.4,z:-3.8},{x:.8,z:-3.8},{x:6,z:-2.6},{x:7,z:1},{x:4.2,z:3.6},{x:-1.8,z:3.8},{x:-5.6,z:1.8},{x:-4.8,z:-1}],props:[{type:"pavilion",x:11.4,z:-5.2,scale:1,rotY:-.6},{type:"pavilion",x:-11.4,z:5.4,scale:.92,rotY:.5},{type:"maple_tree",x:-11.6,z:-1.2,scale:1.08,rotY:.8},{type:"willow_tree",x:11.8,z:4.4,scale:1.05,rotY:1.5},{type:"pond_boat",x:8,z:4.4,scale:.85,rotY:-.8},{type:"bamboo_cluster",x:-6.2,z:-8.2,scale:1.08,rotY:.4},{type:"garden_bush",x:5.2,z:-8.2,scale:1,rotY:.9},{type:"stone_lantern",x:-6.8,z:-.2,scale:1.02,rotY:.2},{type:"stone_lantern",x:6.8,z:-.6,scale:1.02,rotY:.8},{type:"stone_lantern",x:0,z:-7.8,scale:1.05,rotY:.4},{type:"stone_lantern",x:0,z:7.8,scale:1,rotY:.1},{type:"lotus_cluster",x:-2.4,z:-1.4,scale:.9,rotY:.5},{type:"lotus_cluster",x:3,z:1.4,scale:.9,rotY:2.2}]}],pd=["\u521D\u5165\u6C5F\u5357","\u7AF9\u5F71\u542C\u98CE","\u66F2\u6C34\u6D41\u89DE","\u67AB\u6797\u665A\u7167","\u96EA\u843D\u5BD2\u5EAD","\u6708\u4E0B\u6C5F\u5357"],Mm=[dd.map(r=>r.name),["\u5BFB\u7AF9","\u77F3\u4E0A\u6E05\u6CC9","\u96E8\u6253\u82AD\u8549","\u9E6D\u8FC7\u6C40\u6D32","\u8FDC\u5CAB","\u6625\u5C71\u5165\u753B"],["\u83B2\u53F6\u7530\u7530","\u8377\u98CE","\u542C\u96E8\u5ECA","\u6D6E\u9999","\u78A7\u6CE2\u6E21","\u4E00\u6C60\u6E05\u590F"],["\u6842\u5F71","\u665A\u67AB","\u843D\u971E\u6E21","\u91D1\u98CE","\u971C\u6797\u6DF1\u5904","\u96C1\u5F52\u5357\u6D66"],["\u521D\u96EA","\u6697\u9999","\u5BD2\u6C5F\u72EC\u9493","\u8E0F\u96EA","\u677E\u4E0B\u95EE\u6885","\u5C0F\u5EAD\u98DE\u767D"],["\u6708\u51FA\u4E1C\u5C71","\u661F\u6CB3","\u706F\u5F71","\u591C\u6CCA","\u7409\u7483\u6708","\u4EBA\u95F4\u56DB\u65F6"]],bm=[[[-11,-6],[-4,-6],[5,-6],[10,-5],[10,1],[9,5],[2,6],[-7,6],[-10,4],[-10,-1],[-7,-3],[0,-3],[6,-3],[7,1],[5,3],[0,3],[-5,2],[-6,0]],[[11,6],[9,2],[10,-4],[7,-6],[1,-6],[-5,-6],[-10,-5],[-10,1],[-9,5],[-3,6],[3,6],[6,4],[6,-1],[4,-3],[-2,-3],[-6,-2],[-6,2],[-3,3]],[[-11,6],[-10,2],[-10,-4],[-7,-6],[-2,-5],[4,-6],[9,-5],[10,0],[10,5],[6,6],[0,6],[-5,5],[-7,1],[-5,-2],[0,-2.5],[5,-2],[7,1],[4,3]],[[-11,-5],[-8,-2],[-10,2],[-8,6],[-1,6],[5,6],[10,4],[9,-1],[10,-5],[5,-6],[-1,-6],[-5,-5],[-5,0],[-4,3],[1,3],[5,2],[6,-2],[3,-3]],[[0,-7],[-4,-6],[-9,-5],[-10,0],[-9,5],[-4,6],[2,6],[9,5],[10,0],[9,-5],[5,-6],[3,-4],[6,-1],[5,2],[0,3],[-5,2],[-6,-2],[-3,-3]],[[11,-5],[5,-6],[-1,-6],[-8,-6],[-10,-2],[-10,4],[-6,6],[1,6],[8,6],[10,3],[9,-1],[6,-3],[1,-3],[-5,-3],[-7,0],[-5,3],[1,3],[5,2]]];function tr(r){let e=Number.isSafeInteger(r)&&r>0?r:1,t=(e-1)%6,i=Math.floor((e-1)/6)%6,n=Math.floor((e-1)/36),s=dd[t];if(!i)return{...s,id:e,season:"\u5EAD\u9662",baseSpeed:Math.min(3.85,s.baseSpeed+n*.25)};let a=[1,1,-1,1,-1,1][i],o=[1,1,1,-1,-1,1][i],l=bm[t].map(([h,d],u)=>({x:a*h+.31*Math.sin(u*.94+i)*Math.sin(u*.27),z:o*d+.22*Math.sin(u*.73+i)})),c=s.props.filter(h=>Math.abs(h.x)>10.4||Math.abs(h.z)>7.3).map(h=>({...h,x:a*h.x,z:o*h.z}));for(let h of[-1,1])c.push({type:"lotus_cluster",x:h*2.35,z:h*.8,scale:.65},{type:"stone_lantern",x:h*3.6,z:0,scale:.7});return{...s,id:e,points:l,props:c,season:["","\u6625","\u590F","\u79CB","\u51AC","\u591C"][i],name:Mm[i][t],mood:["","mist","daylight","autumn","mist","night"][i],turretPos:{x:0,z:0},bridges:[.14+.025*t,...i>=2?[.48+.012*t]:[]],totalMarbles:58+i*5+t*4,colorCount:Math.min(6,4+Math.floor((i+t)/4)),baseSpeed:Math.min(3.85,2.38+i*.13+t*.085+n*.22)}}var gc={daylight:{sky:"#CBE0E6",fog:"#D6E6E8",waterDeep:"#1A525A",waterShallow:"#317F80",sunColor:"#FFF5E1",sunIntensity:2.05,hemiSky:"#F0F9FF",hemiGround:"#789870",hemiIntensity:.95,lanternIntensity:1.3},golden:{sky:"#EBD7BE",fog:"#EFE0CA",waterDeep:"#205159",waterShallow:"#42837D",sunColor:"#FFDFAD",sunIntensity:2.25,hemiSky:"#FFF4E0",hemiGround:"#998262",hemiIntensity:.88,lanternIntensity:1.9},mist:{sky:"#D4E4E2",fog:"#DCE9E6",waterDeep:"#1C4E56",waterShallow:"#3B8082",sunColor:"#F7FAFF",sunIntensity:1.85,hemiSky:"#EEF8FA",hemiGround:"#7B9483",hemiIntensity:1.02,lanternIntensity:1.4},autumn:{sky:"#ECD5C5",fog:"#EFE0D3",waterDeep:"#254852",waterShallow:"#457479",sunColor:"#FFD6A5",sunIntensity:2.15,hemiSky:"#FFF0E0",hemiGround:"#9B7558",hemiIntensity:.9,lanternIntensity:2.1},night:{sky:"#142032",fog:"#1A2B40",waterDeep:"#0B1D2E",waterShallow:"#163D54",sunColor:"#A0C8F5",sunIntensity:1.18,hemiSky:"#5878A8",hemiGround:"#243548",hemiIntensity:.68,lanternIntensity:6}};var Pa=class{constructor(e,t=[]){this.controlPoints=e,this.samples=[],this.totalLength=0,this.bridgeZones=[],this._build(e,t)}_catmull(e,t,i,n,s){let a=s*s,o=a*s,l=.5*(2*t.x+(-e.x+i.x)*s+(2*e.x-5*t.x+4*i.x-n.x)*a+(-e.x+3*t.x-3*i.x+n.x)*o),c=.5*(2*t.z+(-e.z+i.z)*s+(2*e.z-5*t.z+4*i.z-n.z)*a+(-e.z+3*t.z-3*i.z+n.z)*o);return{x:l,z:c}}_build(e,t){let i=[],n=e.length,s=32;for(let h=0;h<n-1;h++){let d=e[Math.max(0,h-1)],u=e[h],p=e[h+1],m=e[Math.min(n-1,h+2)];for(let v=0;v<s;v++)i.push(this._catmull(d,u,p,m,v/s))}i.push({...e[n-1]});let a=[0];for(let h=1;h<i.length;h++){let d=Math.hypot(i[h].x-i[h-1].x,i[h].z-i[h-1].z);a.push(a[h-1]+d)}this.totalLength=a[a.length-1];let l=Math.max(20,Math.ceil(this.totalLength/.1)),c=0;for(let h=0;h<=l;h++){let d=h/l*this.totalLength;for(;c<a.length-2&&a[c+1]<d;)c++;let u=Math.max(1e-6,a[c+1]-a[c]),p=Math.min(1,Math.max(0,(d-a[c])/u)),m=i[c].x+(i[c+1].x-i[c].x)*p,v=i[c].z+(i[c+1].z-i[c].z)*p;this.samples.push({s:d,x:m,z:v,tx:1,tz:0})}for(let h=0;h<this.samples.length;h++){let d=this.samples[Math.max(0,h-1)],u=this.samples[Math.min(this.samples.length-1,h+1)],p=u.x-d.x,m=u.z-d.z,v=Math.hypot(p,m)||1;this.samples[h].tx=p/v,this.samples[h].tz=m/v}this.bridgeZones=t.map(h=>{let d=h*this.totalLength,u=this.sampleAt(d),p=Math.atan2(-u.tz,u.tx)+Math.PI/2;return{sStart:d-.85,sEnd:d+.85,sMid:d,x:u.x,z:u.z,angle:p}})}sampleAt(e){if(e<=0)return{...this.samples[0]};if(e>=this.totalLength)return{...this.samples[this.samples.length-1]};let t=e/this.totalLength*(this.samples.length-1),i=Math.floor(t),n=Math.min(this.samples.length-1,i+1),s=t-i,a=this.samples[i],o=this.samples[n],l=a.tx+(o.tx-a.tx)*s,c=a.tz+(o.tz-a.tz)*s,h=Math.hypot(l,c)||1;return{s:e,x:a.x+(o.x-a.x)*s,z:a.z+(o.z-a.z)*s,tx:l/h,tz:c/h}}isUnderBridge(e){for(let t of this.bridgeZones)if(e>=t.sStart&&e<=t.sEnd)return!0;return!1}};var dt=.54,ot=dt*2,ir=42,fd=["bomb","slow","reverse","laser"],as=[["wild","\u7409\u7483",3,"\u53D1\u5C04\u540E\u968F\u547D\u4E2D\u7684\u73E0\u5B50\u53D8\u8272"],["thunder","\u96F7\u7EB9",7,"\u6D88\u53BB\u9644\u8FD1\u540C\u8272\u73E0"],["lotus","\u91D1\u83B2",13,"\u6E05\u7A7A\u4E00\u5708\u7389\u73E0"],["pierce","\u7A7F\u4E91",19,"\u7A7F\u8FC7\u7B2C\u4E00\u6392\uFF0C\u51FB\u4E2D\u540E\u6392"],["twin","\u9634\u9633",25,"\u6362\u7403\u53EF\u5207\u6362\u4E24\u8272\uFF0C\u4FDD\u7559\u4E0B\u9897\u73E0"]],xt={zen:{label:"\u7985\u610F",speedMul:.82,scoreMul:1,desc:"\u73E0\u901F\u8212\u7F13\uFF0C\u60A0\u95F2\u89E3\u538B"},classic:{label:"\u7ECF\u5178",speedMul:1,scoreMul:1,desc:"\u539F\u5473\u7956\u739B\u8282\u594F"},master:{label:"\u5B97\u5E08",speedMul:1.22,scoreMul:1.5,desc:"\u73E0\u901F\u52A0\u5FEB \xB7 \u5206\u6570 1.5 \u500D"}};function vc(r){let e=2166136261;for(let i=0;i<r.length;i++)e^=r.charCodeAt(i),e=Math.imul(e,16777619);let t=e>>>0;return()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}var os=class{constructor(e,t=Math.random,i={}){this.cfg=e,this.rng=t,this.difficulty=xt[i.difficulty]?i.difficulty:"classic",this.dailyDate=i.dailyDate||null,this.track=new Pa(e.points,e.bridges||[]),this.turretPos={...e.turretPos},this.nextId=1,this.marbles=[],this.shots=[],this.events=[],this.spawnQueue=this._buildSpawnQueue(e.totalMarbles,e.colorCount),this.totalToSpawn=this.spawnQueue.length,this.clearedCount=0,this.score=0,this.maxCombo=0,this.technique=null,this.twinColor=null,this.streak=0,this.record={precision:0,gaps:0,saves:0,coins:0},this.activeCombo=0,this.elapsedPlay=0,this.introBoostTimer=1.95,this.slowTimer=0,this.reverseTimer=0,this.laserTimer=0,this.hitStopTimer=0,this.knockbackTimer=0,this.coin=null,this.coinCooldown=7.5,this.currentColor=this._pickTurretColor(),this.nextColor=this._pickTurretColor(),this.status="playing",this.dangerRatio=0}snapshot(){let{cfg:e,track:t,rng:i,events:n,...s}=this;return{version:1,level:e.id,state:JSON.parse(JSON.stringify(s))}}restore(e){let t=e==null?void 0:e.state;if((e==null?void 0:e.version)!==1||e.level!==this.cfg.id||(t==null?void 0:t.status)!=="playing"||!Array.isArray(t.marbles)||!Array.isArray(t.shots)||!Array.isArray(t.spawnQueue))return!1;for(let i of Object.keys(this))!["cfg","track","rng","events"].includes(i)&&Object.hasOwnProperty.call(t,i)&&(this[i]=t[i]);return!0}_buildSpawnQueue(e,t){let i=[],n=Math.floor(this.rng()*t),s=0;for(let a=0;a<e;a++){if(s===0||s<2&&this.rng()<.52||s===2&&this.rng()<.16)s++;else{let o,l=0;do o=Math.floor(this.rng()*t),l++;while(o===n&&t>1&&l<12);o===n&&t>1&&(o=(n+1)%t),n=o,s=1}i.push(n)}return i}_pickTurretColor(){if(this.marbles.length>0&&this.spawnQueue.length===0){let e=[...new Set(this.marbles.map(t=>t.color))];return e[Math.floor(this.rng()*e.length)]}if(this.marbles.length>=4&&this.rng()<.8){let e=[...new Set(this.marbles.map(t=>t.color))];return e[Math.floor(this.rng()*e.length)]}return Math.floor(this.rng()*this.cfg.colorCount)}_ensureValidTurretColors(){if(this.marbles.length===0||this.spawnQueue.length>0)return;let e=new Set(this.marbles.map(t=>t.color));e.has(this.currentColor)||(this.currentColor=this._pickTurretColor()),e.has(this.nextColor)||(this.nextColor=this._pickTurretColor())}swapColors(){if(this.status!=="playing")return!1;if(this.technique==="twin"&&this.twinColor!=null)return[this.currentColor,this.twinColor]=[this.twinColor,this.currentColor],this.events.push({type:"SWAP"}),!0;let e=this.currentColor;return this.currentColor=this.nextColor,this.nextColor=e,this.events.push({type:"SWAP",currentColor:this.currentColor,nextColor:this.nextColor}),!0}fire(e,t){if(this.status!=="playing"||this.shots.length>=2)return!1;let i=Math.hypot(e,t);if(i<1e-4)return!1;let n=e/i,s=t/i,a=.96,o=this.turretPos.x+n*a,l=this.turretPos.z+s*a,c=this.currentColor;return this.shots.push({id:this.nextId++,color:c,x:o,z:l,technique:this.technique,passId:this.technique==="pierce"?this.frontId(n,s):null,origin:{x:o,z:l},gap:!1,vx:n*ir,vz:s*ir}),this.technique=null,this.twinColor=null,this.currentColor=this.nextColor,this.nextColor=this._pickTurretColor(),this.activeCombo=0,this.events.push({type:"FIRE",color:c,x:o,z:l,dirX:n,dirZ:s}),!0}frontId(e,t){let i=this.turretPos.x+e*.96,n=this.turretPos.z+t*.96,s=this.firstContact(i,n,e,t,26,!0);if(s.hitIdx<0)return null;let a=this.marbles[s.hitIdx].id;return this.firstContact(i,n,e,t,26,!0,a).hitIdx>=0?a:null}crossesGap(e,t){if(!e.origin||e.passId!=null)return!1;let i=e.vx/ir,n=e.vz/ir;for(let s=1;s<this.marbles.length;s++){let a=this.marbles[s-1].s,o=this.marbles[s].s;if(o-a<2*ot||o-a>7*ot||this.track.isUnderBridge((a+o)/2))continue;let l=this.track.sampleAt(a),c=this.track.sampleAt(o),h=c.x-l.x,d=c.z-l.z,u=i*d-n*h;if(Math.abs(u)<.001)continue;let p=l.x-e.origin.x,m=l.z-e.origin.z,v=(p*d-m*h)/u,f=(p*n-m*i)/u;if(v>0&&v<t&&f>0&&f<1&&Math.min(f,1-f)*Math.hypot(h,d)>dt*1.88)return!0}return!1}firstContact(e,t,i,n,s,a=!1,o=null){let l=s,c=-1,h=dt*1.88,d=h*h;for(let u=0;u<this.marbles.length;u++){let p=this.marbles[u];if(o!=null&&p.id===o)continue;let m=a?this.predictedS(p):p.s;if(this.track.isUnderBridge(m))continue;let v=this.track.sampleAt(m),f=v.x-e,g=v.z-t,_=f*i+g*n;if(_<0||_>l+h)continue;let y=f*f+g*g-_*_;if(y<=d){let x=Math.max(0,_-Math.sqrt(d-y));(x<l||c<0&&x===l)&&(l=x,c=u)}}return{hitIdx:c,bestT:l}}predictedS(e){let t=this.track.sampleAt(e.s),i=Math.max(0,Math.hypot(t.x-this.turretPos.x,t.z-this.turretPos.z)-.96-dt*1.88)/ir;return Math.max(.05,Math.min(this.track.totalLength,e.s+(e.velocity||0)*i))}computeAimPreview(e,t){let i=Math.hypot(e,t);if(i<1e-4)return null;let n=e/i,s=t/i,a=this.turretPos.x+n*.96,o=this.turretPos.z+s*.96,l=this.laserTimer>0?26:15.5,{hitIdx:c,bestT:h}=this.firstContact(a,o,n,s,l,!0,this.technique==="pierce"?this.frontId(n,s):null),d=a+n*h,u=o+s*h,p=null;if(c>=0){let m=this.marbles[c],v=this.track.sampleAt(this.predictedS(m)),f=(d-v.x)*v.tx+(u-v.z)*v.tz,g=Math.max(.25,Math.min(this.track.totalLength-.5,this.predictedS(m)+(f>=0?dt:-dt)));p=this.track.sampleAt(g)}return{origin:{x:a,z:o},end:{x:d,z:u},hitIdx:c,insertPos:p,color:this.currentColor}}_spawnNextMarble(){if(this.spawnQueue.length===0||this.marbles.length>0&&this.marbles[0].s<ot*.98)return;let e=this.spawnQueue.shift(),t=null,i=this.totalToSpawn-this.spawnQueue.length;i>=7&&this.rng()<.105&&(t=fd[Math.floor(this.rng()*fd.length)]);let n=as.filter(s=>this.cfg.id>=s[2]);n.length&&i%17===9&&(t=n[(n.length-1+Math.floor(i/17))%n.length][0]),this.marbles.unshift({id:this.nextId++,color:e,s:0,powerUp:t,pulling:!1,roll:0,popScale:1})}_spawnBonusCoin(){for(let e=0;e<14;e++){let t=this.rng()*Math.PI*2,i=3.5+this.rng()*4.2,n=this.turretPos.x+Math.cos(t)*i,s=this.turretPos.z+Math.sin(t)*i*.7;if(Math.abs(n)<8.4&&Math.abs(s)<4.8){this.coin={x:n,z:s,life:0,maxLife:9.5},this.events.push({type:"COIN_SPAWN",x:n,z:s});return}}}step(e){if(this.status!=="playing")return;if(this.elapsedPlay+=e,this.hitStopTimer>0){this.hitStopTimer=Math.max(0,this.hitStopTimer-e);return}this.introBoostTimer>0&&(this.introBoostTimer=Math.max(0,this.introBoostTimer-e)),this.slowTimer>0&&(this.slowTimer=Math.max(0,this.slowTimer-e)),this.reverseTimer>0&&(this.reverseTimer=Math.max(0,this.reverseTimer-e)),this.laserTimer>0&&(this.laserTimer=Math.max(0,this.laserTimer-e)),this.knockbackTimer>0&&(this.knockbackTimer=Math.max(0,this.knockbackTimer-e)),this._spawnNextMarble();for(let s of this.marbles)s.beforeMove=s.s;let t=0;this.marbles.length>0&&(t=this.marbles[this.marbles.length-1].s/Math.max(1,this.track.totalLength));let i=xt[this.difficulty]||xt.classic,n=this.cfg.baseSpeed*i.speedMul;if(this.introBoostTimer>0?n*=3.8:this.reverseTimer>0?n=-7.2:this.knockbackTimer>0?n=-3.4:this.slowTimer>0?n*=.28:t<.42?n*=1.24:t>.78&&(n*=.84),this.marbles.length>0){if(this.reverseTimer>0||this.knockbackTimer>0){for(let s=0;s<this.marbles.length;s++){let a=this.marbles[s].s;this.marbles[s].s=Math.max(.05+s*.001,a+n*e),this.marbles[s].roll+=(this.marbles[s].s-a)/dt}for(let s=1;s<this.marbles.length;s++)this.marbles[s].s-this.marbles[s-1].s<ot&&(this.marbles[s].s=this.marbles[s-1].s+ot)}else{if(this.spawnQueue.length>0||!this.marbles.some(a=>a.pulling)){let a=this.marbles[0].s,o=this.spawnQueue.length>0?1:.78;this.marbles[0].s+=n*o*e,this.marbles[0].roll+=(this.marbles[0].s-a)/dt}for(let a=1;a<this.marbles.length;a++){let o=this.marbles[a-1],l=this.marbles[a],c=o.s+ot;if(l.s<c){let h=c-l.s;l.s=c,l.roll+=h/dt}}}this._updateMagneticPullBack(e);for(let s of this.marbles)s.velocity=Math.max(-10,Math.min(10,(s.s-s.beforeMove)/e))||0}if(this.coin?(this.coin.life+=e,this.coin.life>=this.coin.maxLife&&(this.coin=null,this.events.push({type:"COIN_EXPIRE"}))):this.introBoostTimer<=0&&(this.coinCooldown-=e,this.coinCooldown<=0&&(this.coinCooldown=13+this.rng()*7,this._spawnBonusCoin())),this._updateShots(e),this.marbles.length===0&&this.spawnQueue.length===0){this.status="won";let s=this.score>=this.totalToSpawn*55||this.maxCombo>=3?3:this.maxCombo>=2?2:1;this.events.push({type:"WIN",score:this.score,maxCombo:this.maxCombo,stars:s});return}if(this.marbles.length>0){let s=this.marbles[this.marbles.length-1].s,a=s/Math.max(1,this.track.totalLength);this.dangerRatio=Math.max(0,Math.min(1,(a-.68)/.32)),s>=this.track.totalLength-.4&&(this.status="lost",this.events.push({type:"LOSE"}))}else this.dangerRatio=0}_updateMagneticPullBack(e){for(let t=0;t<this.marbles.length-1;t++){let i=this.marbles[t],n=this.marbles[t+1],s=n.s-i.s;if(s>ot+.03)if(n.pulling&&i.color===n.color){let a=Math.min(s-ot,16.5*e),o=t+1;for(;o<this.marbles.length-1&&this.marbles[o+1].s-this.marbles[o].s<=ot+.04;)o++;for(let l=t+1;l<=o;l++)this.marbles[l].s-=a,this.marbles[l].roll-=a/dt;if(this.marbles[t+1].s-i.s<=ot+.015){this.marbles[t+1].s=i.s+ot,n.pulling=!1;let l=this.track.sampleAt((i.s+n.s)*.5);this.events.push({type:"PULL_SLAM",x:l.x,z:l.z,color:i.color}),this._checkMatchAt(t,!0,n.pullCombo);break}}else i.color!==n.color&&(n.pulling=!1);else n.pulling&&(n.pulling=!1)}}_updateShots(e){for(let t=this.shots.length-1;t>=0;t--){let i=this.shots[t],n=i.x,s=i.z;if(i.x+=i.vx*e,i.z+=i.vz*e,Math.abs(i.x)>13.4||Math.abs(i.z)>8.6){this.events.push({type:"SPLASH",x:Math.max(-11.8,Math.min(11.8,i.x)),z:Math.max(-7.1,Math.min(7.1,i.z))}),this.shots.splice(t,1),this.streak=0;continue}let a=Math.hypot(i.vx,i.vz),o=i.vx/a,l=i.vz/a,{hitIdx:c,bestT:h}=this.firstContact(n,s,o,l,a*e,!1,i.passId);if(this.coin){let{x:d,z:u}=this.coin,p=Math.max(0,Math.min(h,(d-n)*o+(u-s)*l));Math.hypot(n+p*o-d,s+p*l-u)<dt+.68&&(this.coin=null,this.record.coins++,this.score+=350,this.events.push({type:"COIN_HIT",x:d,z:u,points:350}))}i.origin&&!i.gap&&(i.gap=this.crossesGap(i,Math.hypot(n-i.origin.x,s-i.origin.z)+h)),c>=0&&(i.x=n+h*o,i.z=s+h*l,this.shots.splice(t,1),this._insertShotIntoChain(i,c))}}_insertShotIntoChain(e,t){let i=this.marbles[t],n=this.track.sampleAt(i.s),s=(e.x-n.x)*n.tx+(e.z-n.z)*n.tz,a=s>=0?t+1:t,o=s>=0?i.s+ot*.5:Math.max(.05,i.s-ot*.5),l={id:e.id,color:e.technique==="wild"?i.color:e.color,s:o,powerUp:null,pulling:!1,roll:0,popScale:1.26};this.marbles.splice(a,0,l);for(let v=a+1;v<this.marbles.length;v++){let f=this.marbles[v-1].s+ot;if(this.marbles[v].s<f)this.marbles[v].s=f;else break}for(let v=a-1;v>=0;v--){let f=this.marbles[v+1].s-ot;if(this.marbles[v].s>f)this.marbles[v].s=Math.max(.05,f);else break}for(let v=1;v<this.marbles.length;v++)this.marbles[v].s<this.marbles[v-1].s+ot&&(this.marbles[v].s=this.marbles[v-1].s+ot);let c=this.track.sampleAt(l.s);this.events.push({type:"INSERT",id:l.id,x:c.x,z:c.z,color:l.color});let h=this._checkMatchAt(a,!1);this.streak=h?this.streak+1:0,this.record.precision=Math.max(this.record.precision,this.streak),e.gap&&this.record.gaps++;let d=h&&this.dangerRatio>.7;d&&this.record.saves++;let u=xt[this.difficulty]||xt.classic,p=Math.round(((e.gap?200:0)+Math.min(5,Math.max(0,this.streak-1))*50)*u.scoreMul);this.score+=p;let m=[e.gap?"\u7A7F\u9699":"",d?"\u9669\u4E2D\u89E3\u56F4":"",this.streak>=2?"\u8FDE\u4E2D "+this.streak:""].filter(Boolean).join(" \xB7 ");m&&this.events.push({type:"PRECISION",label:m,points:p,x:c.x,z:c.z})}_checkMatchAt(e,t,i=this.activeCombo){if(e<0||e>=this.marbles.length)return;let n=this.marbles[e].color,s=e;for(;s>0&&this.marbles[s-1].color===n&&this.marbles[s].s-this.marbles[s-1].s<=ot+.16;)s--;let a=e;for(;a<this.marbles.length-1&&this.marbles[a+1].color===n&&this.marbles[a+1].s-this.marbles[a].s<=ot+.16;)a++;let o=a-s+1;if(o<3)return;this.activeCombo=t?i+1:1,this.maxCombo=Math.max(this.maxCombo,this.activeCombo);let c=this.marbles.splice(s,o).map(p=>({id:p.id,color:p.color,powerUp:p.powerUp,...this.track.sampleAt(p.s)})),h=xt[this.difficulty]||xt.classic;this.clearedCount+=o;let d=Math.round(o*50*this.activeCombo*h.scoreMul);this.score+=d,(o>=4||this.activeCombo>=2)&&(this.hitStopTimer=.036,this.knockbackTimer=Math.max(this.knockbackTimer,.18));let u=c[Math.floor(c.length/2)];this.events.push({type:"CLEAR",marbles:c,x:u.x,z:u.z,color:n,count:o,combo:this.activeCombo,points:d});for(let p of c)p.powerUp&&this._triggerPowerUp(p.powerUp,p.x,p.z,n);if(s>0&&s<this.marbles.length){let p=this.marbles[s-1],m=this.marbles[s];p.color===m.color&&(m.pulling=!0,m.pullCombo=this.activeCombo,this.events.push({type:"PULL_START",color:p.color}))}return this._ensureValidTurretColors(),!0}_triggerGapPulls(){for(let e=0;e<this.marbles.length-1;e++){let t=this.marbles[e],i=this.marbles[e+1];i.s-t.s>ot+.04&&t.color===i.color&&!i.pulling&&(i.pulling=!0,i.pullCombo=Math.max(1,this.activeCombo),this.events.push({type:"PULL_START",color:t.color}))}}_triggerPowerUp(e,t,i,n){var a,o;let s=as.find(l=>l[0]===e);if(s){if(e==="thunder"||e==="lotus"){let l=[];this.marbles=this.marbles.filter(h=>{let d=this.track.sampleAt(h.s);return e==="thunder"&&h.color!==n||Math.hypot(d.x-t,d.z-i)>(e==="lotus"?4:7)?!0:(l.push({...d,color:h.color}),!1)}),this.clearedCount+=l.length;let c=xt[this.difficulty]||xt.classic;this.score+=Math.round(l.length*60*c.scoreMul),l.length>0&&(this.hitStopTimer=.045,this.knockbackTimer=Math.max(this.knockbackTimer,.22)),this.events.push({type:"WAVE",kind:e,removed:l,x:t,z:i}),this._triggerGapPulls(),this._ensureValidTurretColors()}else if(this.technique=e,e==="twin"){let l=this.marbles.map(c=>c.color).filter(c=>c!==this.currentColor);this.twinColor=(o=(a=l.find(c=>c!==this.nextColor))!=null?a:l[0])!=null?o:this.nextColor}this.events.push({type:"POWERUP",kind:e,x:t,z:i,label:s[1]});return}if(e==="slow")this.slowTimer=6.5,this.events.push({type:"POWERUP",kind:"slow",x:t,z:i,label:"\u5BD2\u51B0\u7F13\u901F"});else if(e==="reverse")this.reverseTimer=2.8,this.events.push({type:"POWERUP",kind:"reverse",x:t,z:i,label:"\u65F6\u5149\u5012\u6D41"});else if(e==="laser")this.laserTimer=11,this.events.push({type:"POWERUP",kind:"laser",x:t,z:i,label:"\u7CBE\u51C6\u957F\u8DDD\u6FC0\u5149"});else if(e==="bomb"){let c=[];for(let u=this.marbles.length-1;u>=0;u--){let p=this.track.sampleAt(this.marbles[u].s);if(Math.hypot(p.x-t,p.z-i)<=3.2){let m=this.marbles.splice(u,1)[0];c.push({id:m.id,color:m.color,...p})}}this.clearedCount+=c.length;let h=xt[this.difficulty]||xt.classic,d=Math.round((c.length*80+250)*h.scoreMul);this.score+=d,this.hitStopTimer=.055,this.knockbackTimer=Math.max(this.knockbackTimer,.22),this.events.push({type:"BOMB_BLAST",x:t,z:i,marbles:c,points:d,label:"\u7206\u88C2\u706B\u73E0"}),this._triggerGapPulls(),this._ensureValidTurretColors()}}drainEvents(){if(this.events.length===0)return[];let e=this.events;return this.events=[],e}getProgressRatio(){let e=this.spawnQueue.length+this.marbles.length;return Math.max(0,Math.min(1,1-e/Math.max(1,this.totalToSpawn)))}getLiveStars(){let e=this.totalToSpawn*55,t=this.totalToSpawn*32,i=this.totalToSpawn*14;return this.score>=e||this.maxCombo>=3?3:this.score>=t||this.maxCombo>=2?2:this.score>=i||this.clearedCount>=6?1:0}};var _c=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51,1567.98],La=class{constructor(){this.ctx=null,this.enabled=!0,this.noiseBuf=null,this.ambient=null,this.ambientChimeTimer=null}unlock(){if(this.enabled){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this._buildNoiseBuffer()}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}}_buildNoiseBuffer(){if(!this.ctx)return;let e=Math.floor(this.ctx.sampleRate*.45),t=this.ctx.createBuffer(1,e,this.ctx.sampleRate),i=t.getChannelData(0);for(let n=0;n<e;n++)i[n]=Math.random()*2-1;this.noiseBuf=t}vibrate(e){if(this.enabled)try{navigator&&typeof navigator.vibrate=="function"&&navigator.vibrate(e)}catch{}}_osc({freq:e,endFreq:t=null,type:i="sine",gain:n=.16,attack:s=.003,decay:a=.14,delay:o=0}){if(!this.enabled||(this.unlock(),!this.ctx))return;let l=this.ctx.currentTime+o,c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type=i,c.frequency.setValueAtTime(e,l),t!==null&&c.frequency.exponentialRampToValueAtTime(Math.max(25,t),l+a),h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(n,l+s),h.gain.exponentialRampToValueAtTime(1e-4,l+s+a),c.connect(h),h.connect(this.ctx.destination),c.start(l),c.stop(l+s+a+.02)}_noiseBurst({filterFreq:e=1800,q:t=3,gain:i=.18,decay:n=.06,delay:s=0,filterType:a="bandpass"}){if(!this.enabled||!this.ctx||!this.noiseBuf)return;let o=this.ctx.currentTime+s,l=this.ctx.createBufferSource();l.buffer=this.noiseBuf;let c=this.ctx.createBiquadFilter();c.type=a,c.frequency.setValueAtTime(e,o),c.Q.setValueAtTime(t,o);let h=this.ctx.createGain();h.gain.setValueAtTime(i,o),h.gain.exponentialRampToValueAtTime(1e-4,o+n),l.connect(c),c.connect(h),h.connect(this.ctx.destination),l.start(o),l.stop(o+n+.02)}playButtonClick(){this.unlock(),this._osc({freq:740,endFreq:980,type:"sine",gain:.1,decay:.05}),this._osc({freq:1480,type:"triangle",gain:.04,decay:.035}),this.vibrate(6)}playTransition(){this.unlock(),[523.25,659.25,783.99,1046.5].forEach((e,t)=>{this._osc({freq:e,type:"sine",gain:.09,decay:.24,delay:t*.045})}),this._noiseBurst({filterFreq:2200,q:1.2,gain:.06,decay:.16})}playShoot(){this.unlock(),this._osc({freq:560,endFreq:180,type:"triangle",gain:.2,decay:.075}),this._osc({freq:1040,endFreq:420,type:"sine",gain:.09,decay:.045}),this._noiseBurst({filterFreq:2500,q:2.2,gain:.13,decay:.042}),this.vibrate(10)}playSwap(){this.unlock(),this._osc({freq:640,endFreq:880,type:"sine",gain:.11,decay:.055}),this._osc({freq:960,endFreq:1220,type:"triangle",gain:.07,decay:.045,delay:.028}),this.vibrate(7)}playInsertClack(){this.unlock(),this._noiseBurst({filterFreq:3600,q:6.5,gain:.26,decay:.035}),this._osc({freq:1520,endFreq:940,type:"sine",gain:.12,decay:.032}),this._osc({freq:245,endFreq:110,type:"triangle",gain:.15,decay:.055}),this.vibrate(12)}playClear(e=1,t=3){this.unlock();let i=Math.min(_c.length-4,Math.max(0,e-1));this._osc({freq:165+e*16,endFreq:52,type:"sine",gain:.28,decay:.17}),(t>=4?[0,1,2,4]:[0,2,3]).forEach((s,a)=>{let o=_c[(i+s)%_c.length];this._osc({freq:o,type:"sine",gain:.17,decay:.25,delay:a*.042}),this._osc({freq:o*2,type:"triangle",gain:.06,decay:.12,delay:a*.042})}),this._noiseBurst({filterFreq:4200,q:3,gain:.15,decay:.07}),this.vibrate(e>=2?[16,22,24]:16)}playPullStart(){this.unlock(),this._osc({freq:280,endFreq:720,type:"sine",gain:.11,decay:.22})}playPullSlam(){this.unlock(),this._osc({freq:215,endFreq:65,type:"triangle",gain:.3,decay:.14}),this._noiseBurst({filterFreq:2800,q:5,gain:.3,decay:.055}),this.vibrate(24)}playBomb(){this.unlock(),this._osc({freq:145,endFreq:30,type:"sawtooth",gain:.3,decay:.38}),this._osc({freq:95,endFreq:26,type:"sine",gain:.36,decay:.44}),this._noiseBurst({filterFreq:520,q:.9,gain:.36,decay:.34,filterType:"lowpass"}),this.vibrate([30,35,42])}playPowerUp(e){if(this.unlock(),e==="bomb")return this.playBomb();if(e==="thunder"){this._osc({freq:220,endFreq:54,type:"sawtooth",gain:.22,decay:.28}),this._noiseBurst({filterFreq:2600,q:1.8,gain:.26,decay:.14}),[1174.66,1567.98,2093].forEach((t,i)=>{this._osc({freq:t,type:"triangle",gain:.13,decay:.2,delay:.02+i*.035})}),this.vibrate([22,24,30]);return}if(e==="lotus"){this._osc({freq:146.83,endFreq:138,type:"sine",gain:.24,decay:.55}),[523.25,659.25,783.99,1046.5,1318.51].forEach((t,i)=>{this._osc({freq:t,type:"sine",gain:.15,decay:.38,delay:i*.04})}),this.vibrate([18,28,22]);return}e==="slow"?[1318.5,1568,1760,2093].forEach((t,i)=>{this._osc({freq:t,type:"sine",gain:.13,decay:.35,delay:i*.05})}):e==="reverse"?[1046.5,880,783.99,659.25,1046.5].forEach((t,i)=>{this._osc({freq:t,type:"triangle",gain:.14,decay:.24,delay:i*.055})}):[659.25,987.77,1318.51].forEach((t,i)=>{this._osc({freq:t,type:"sine",gain:.14,decay:.22,delay:i*.045})}),this.vibrate([14,24,18])}playCoin(){this.unlock(),this._osc({freq:1174.66,type:"sine",gain:.17,decay:.16}),this._osc({freq:1760,type:"sine",gain:.19,decay:.34,delay:.065}),this.vibrate([12,20,16])}playFireworkPop(e=0){this.unlock(),this._osc({freq:190,endFreq:48,type:"sine",gain:.18,decay:.18,delay:e}),this._noiseBurst({filterFreq:3200,q:1.5,gain:.14,decay:.14,delay:e+.02})}playStarPop(e=0){this.unlock();let t=[783.99,1046.5,1318.51],i=t[e%t.length];this._osc({freq:i,type:"sine",gain:.19,decay:.38}),this._osc({freq:i*2,type:"triangle",gain:.08,decay:.18}),this.vibrate(14)}playWin(){this.unlock(),this._osc({freq:130.81,endFreq:128,type:"triangle",gain:.22,decay:.85});let e=[523.25,659.25,783.99,1046.5,987.77,1046.5,1318.51,1567.98],t=[0,.08,.16,.25,.36,.44,.56,.68];e.forEach((i,n)=>{this._osc({freq:i,type:"sine",gain:.17,decay:.48,delay:t[n]}),this._osc({freq:i*2,type:"triangle",gain:.055,decay:.22,delay:t[n]})}),this.playFireworkPop(.28),this.playFireworkPop(.62),this.vibrate([20,35,20,35,45])}playDangerPulse(){this.enabled&&(this.unlock(),this._osc({freq:118,endFreq:68,type:"sine",gain:.14,decay:.14}),this._osc({freq:236,endFreq:140,type:"triangle",gain:.05,decay:.09,delay:.08}))}playSplash(){this.enabled&&(this.unlock(),this._noiseBurst({filterFreq:1100,q:1.6,gain:.12,decay:.11}),this._osc({freq:340,endFreq:170,type:"sine",gain:.08,decay:.09}))}startAmbient(){if(this.enabled&&(this.unlock(),!(!this.ctx||!this.noiseBuf||this.ambient)))try{let e=this.ctx.createBufferSource();e.buffer=this.noiseBuf,e.loop=!0;let t=this.ctx.createBiquadFilter();t.type="bandpass",t.frequency.value=540,t.Q.value=.9;let i=this.ctx.createGain();i.gain.setValueAtTime(1e-4,this.ctx.currentTime),i.gain.exponentialRampToValueAtTime(.014,this.ctx.currentTime+1.4),e.connect(t),t.connect(i),i.connect(this.ctx.destination),e.start(),this.ambient={src:e,gain:i};let n=[261.63,293.66,329.63,392,440,523.25,587.33],s=()=>{if(!this.ambient||!this.enabled)return;let a=n[Math.floor(Math.random()*n.length)];this._osc({freq:a,type:"sine",gain:.026,attack:.04,decay:2.2}),this._osc({freq:a*2,type:"sine",gain:.009,attack:.05,decay:1.4}),this.ambientChimeTimer=setTimeout(s,5200+Math.random()*4800)};this.ambientChimeTimer=setTimeout(s,2600)}catch{}}stopAmbient(){if(this.ambientChimeTimer&&(clearTimeout(this.ambientChimeTimer),this.ambientChimeTimer=null),this.ambient){try{this.ambient.src.stop(),this.ambient.src.disconnect()}catch{}this.ambient=null}}playLose(){this.unlock(),[392,349.23,293.66,220].forEach((e,t)=>{this._osc({freq:e,type:"triangle",gain:.17,decay:.3,delay:t*.12})}),this.vibrate([40,40,60])}};var Sm={stone:`
    float vein=sin(q.y*32.+sin(q.x*4.+q.z*3.)*2.+n*1.6);
    diffuseColor.rgb*=.79+.26*n+.075*vein;
    float moss=(1.-smoothstep(.04,.44,q.y+.12*n))*.52;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.064,.102,.049),moss);
  `,tile:`
    float fired=sin(q.y*55.+.28*n);
    diffuseColor.rgb*=.78+.28*n+.18*fired;
  `,wood:`
    float line=sin(85.*(q.x+q.z)+5.*n);
    diffuseColor.rgb*=.78+.16*n+.12*line;
  `,jade:`
    float vein=sin(q.x*10.+q.z*5.+sin(q.y*8.)+1.6*n);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.28,.55,.39),.28*smoothstep(.72,1.,vein)+.11*n);
    diffuseColor.rgb*=.68+.37*smoothstep(.25,1.1,q.y);
  `,leaves:`
    diffuseColor.rgb*=.54+.35*n+.36*smoothstep(1.,3.2,q.y);
    diffuseColor.rgb+=vec3(.026,.017,.002)*smoothstep(2.,3.,q.y);
  `};function md(r,e,t={value:0}){let i=r.name,n=/Celadon|JadeDark/.test(i)?"jade":/Granite|BlueStone|Taihu/.test(i)?"stone":/Roof/.test(i)?"tile":/Rosewood|Lacquer|Bark/.test(i)?"wood":/Pine|BambooLeaf|Maple/.test(i)?"leaves":null;!n||r.userData.finished||(r.userData.finished=!0,n==="jade"&&(r.roughness=.26,r.clearcoat=.58),n==="leaves"&&(r.side=2),r.customProgramCacheKey=()=>n+"_s2",r.onBeforeCompile=s=>{s.uniforms.windTime=e,s.uniforms.seasonId=t,s.vertexShader=`varying vec3 craftPoint; uniform float windTime;
`+s.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      craftPoint=position;
      ${n==="leaves"?`
        float phase=windTime*1.2+modelMatrix[3].x*.7+modelMatrix[3].z*.28;
        transformed.x+=.048*sin(phase+position.y*.7)*smoothstep(.25,2.7,position.y);
        transformed.y+=.014*sin(phase*2.+position.x*5.);
      `:""}
    `),s.fragmentShader=`varying vec3 craftPoint; uniform float seasonId;
`+s.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      {
        vec3 q=craftPoint;
        float n=.5+.25*sin(14.*q.x+6.*q.z+3.*sin(4.*q.y))+.25*cos(q.y*26.+q.z*17.+sin(q.x*24.));
        ${Sm[n]}
        ${n==="leaves"?`
          float springK=smoothstep(.5,1.,seasonId)*(1.-smoothstep(1.,1.5,seasonId));
          float autumnK=smoothstep(1.5,2.,seasonId)*(1.-smoothstep(2.,2.5,seasonId));
          float winterK=smoothstep(2.5,3.,seasonId);
          float topMask=smoothstep(1.1,2.9,q.y+.35*n);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.56,.60),springK*topMask*.34);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.72,.38,.18),autumnK*topMask*.28);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.91,.94),winterK*smoothstep(.85,2.45,q.y+.4*n)*.64);
        `:n==="tile"?`
          float winterK=smoothstep(2.5,3.,seasonId);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.89,.93),winterK*smoothstep(1.6,3.2,q.y+.3*n)*.55);
        `:n==="stone"?`
          float winterK=smoothstep(2.5,3.,seasonId);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.82,.87,.91),winterK*smoothstep(.5,1.4,q.y+.25*n)*.32);
        `:""}
      }
    `)})}var Da=class{constructor(){this.eye=new st,this.target=new ei(1024,640),this.target.texture.minFilter=Tt,this.target.texture.magFilter=Tt,this.uniforms={pondImage:{value:this.target.texture},pondProjection:{value:new Me},pondTime:{value:0},pondStrength:{value:0}},this.dirty=!0,this.lastAspect=0}invalidate(){this.dirty=!0}bind(e){this.dirty=!0,this.uniforms.pondStrength.value=0,e.onBeforeCompile=t=>{Object.assign(t.uniforms,this.uniforms),t.vertexShader=`uniform mat4 pondProjection; varying vec4 pondCoord;
`+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
pondCoord=pondProjection*modelMatrix*vec4(transformed,1.);`),t.fragmentShader=`
        varying vec4 pondCoord;
        uniform sampler2D pondImage;
        uniform float pondTime,pondStrength;
      `+t.fragmentShader.replace("#include <opaque_fragment>",`
        vec2 st = pondCoord.xy / pondCoord.w * .5 + .5;
        vec2 p = vMapUv * vec2(26.,18.);
        float t=pondTime;
        float rip=sin(p.y*18.+sin(3.*p.x+t)+t*1.6)+.45*sin(32.*p.y+4.*p.x-t);
        float drift=sin(9.*p.x+4.*p.y+t)+.5*sin(6.*p.y-t);
        vec2 bend=vec2(drift,rip)*vec2(.0015,.0028);
        vec3 image=texture2D(pondImage,st+bend).rgb;
        float grazing=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
        float fresnel=pow(grazing,1.35);
        outgoingLight=mix(outgoingLight,image*vec3(.26,.49,.44),pondStrength*(.32+.48*fresnel));
        float caustic=smoothstep(.62,.98,sin(p.x*3.4+t*.7)*sin(p.y*3.1-t*.55)+.5*sin((p.x+p.y)*2.6+t*.9));
        outgoingLight+=vec3(.045,.085,.072)*caustic;
        outgoingLight+=vec3(.16,.18,.13)*smoothstep(1.26,1.44,rip)*smoothstep(.65,1.38,drift);
        #include <opaque_fragment>
      `)}}update(e){let{camera:t,scene:i,renderer:n,waterMesh:s,elapsed:a}=e;if(this.uniforms.pondTime.value=a,e.camTransition<.96||!this.dirty&&Math.abs(t.aspect-this.lastAspect)<.005)return;this.dirty=!1,this.lastAspect=t.aspect;let o=this.eye,l=s.position.y,c=1024;this.target.setSize(c,Math.min(1024,Math.round(c/t.aspect))),o.copy(t),o.position.y=2*l-t.position.y;let h=t.getWorldDirection(new S);h.y*=-1,o.up.set(0,-1,0),o.lookAt(h.add(o.position)),o.updateMatrixWorld(),this.uniforms.pondProjection.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse);let d=[s,e.aimGroup,e.fxGroup,e.marbleGroup,e.atmoPoints,...e.fishSwimmers.map(g=>g.mesh)].filter(g=>g.visible),u=n.getRenderTarget(),p=n.clippingPlanes,m=n.shadowMap,v=m.autoUpdate,f=m.needsUpdate;try{d.forEach(g=>g.visible=!1),m.autoUpdate=m.needsUpdate=!1,n.clippingPlanes=[new Ft(new S(0,1,0),-l)],n.setRenderTarget(this.target),n.render(i,o),this.uniforms.pondStrength.value=1}finally{n.setRenderTarget(u),n.clippingPlanes=p,m.autoUpdate=v,m.needsUpdate=f,d.forEach(g=>g.visible=!0)}}};function vd(r,e=!1){let t=r[0].index!==null,i=new Set(Object.keys(r[0].attributes)),n=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,l=new Ge,c=0;for(let h=0;h<r.length;++h){let d=r[h],u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p])}if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,d=[];for(let u=0;u<r.length;++u){let p=r[u].index;for(let m=0;m<p.count;++m)d.push(p.getX(m)+h);h+=r[u].attributes.position.count}l.setIndex(d)}for(let h in s){let d=gd(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let p=[];for(let v=0;v<a[h].length;++v)p.push(a[h][v][u]);let m=gd(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function gd(r){let e,t,i,n=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let a=new e(s),o=new it(a,t,i),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,p=h.count;u<p;u++)for(let m=0;m<t;m++){let v=h.getComponent(u,m);o.setComponent(u+d,m,v)}}else a.set(h.array,l);l+=h.count*t}return n!==void 0&&(o.gpuType=n),o}function yc(r,e){if(e===Qu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Qs||e===Ea){let t=r.getIndex();if(t===null){let a=[],o=r.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let i=t.count-2,n=[];if(e===Qs)for(let a=1;a<=i;a++)n.push(t.getX(0)),n.push(t.getX(a)),n.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(n.push(t.getX(a)),n.push(t.getX(a+1)),n.push(t.getX(a+2))):(n.push(t.getX(a+2)),n.push(t.getX(a+1)),n.push(t.getX(a)));n.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(n),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var Ua=class extends Mi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ec(t)}),this.register(function(t){return new Ac(t)}),this.register(function(t){return new Fc(t)}),this.register(function(t){return new Oc(t)}),this.register(function(t){return new Bc(t)}),this.register(function(t){return new Cc(t)}),this.register(function(t){return new Ic(t)}),this.register(function(t){return new Pc(t)}),this.register(function(t){return new Lc(t)}),this.register(function(t){return new wc(t)}),this.register(function(t){return new Dc(t)}),this.register(function(t){return new Rc(t)}),this.register(function(t){return new Nc(t)}),this.register(function(t){return new Uc(t)}),this.register(function(t){return new Sc(t)}),this.register(function(t){return new zc(t)}),this.register(function(t){return new kc(t)})}load(e,t,i,n){let s=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=ki.extractUrlBase(e);a=ki.resolveURL(c,this.path)}else a=ki.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){n?n(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Ks(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(h){t(h),s.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,n){let s,a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===bd){try{a[Ue.KHR_BINARY_GLTF]=new Hc(e)}catch(d){n&&n(d);return}s=JSON.parse(a[Ue.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){n&&n(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Yc(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let d=s.extensionsUsed[h],u=s.extensionsRequired||[];switch(d){case Ue.KHR_MATERIALS_UNLIT:a[d]=new Tc;break;case Ue.KHR_DRACO_MESH_COMPRESSION:a[d]=new Gc(s,this.dracoLoader);break;case Ue.KHR_TEXTURE_TRANSFORM:a[d]=new Vc;break;case Ue.KHR_MESH_QUANTIZATION:a[d]=new Wc;break;default:u.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,n)}parseAsync(e,t){let i=this;return new Promise(function(n,s){i.parse(e,t,n,s)})}};function Tm(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var Ue={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Sc=class{constructor(e){this.parser=e,this.name=Ue.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,n=t.length;i<n;i++){let s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,n=t.cache.get(i);if(n)return n;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new ve(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],wt);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new hn(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new zi(h),c.distance=d;break;case"spot":c=new ba(h),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,bi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),n=Promise.resolve(c),t.cache.add(i,n),n}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,s=i.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}},Tc=class{constructor(){this.name=Ue.KHR_MATERIALS_UNLIT}getMaterialType(){return at}extendParams(e,t,i){let n=[];e.color=new ve(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],wt),e.opacity=a[3]}s.baseColorTexture!==void 0&&n.push(i.assignTexture(e,"map",s.baseColorTexture,Je))}return Promise.all(n)}},wc=class{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=n.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Ec=class{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yt}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=[],a=n.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(i.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ne(o,o)}return Promise.all(s)}},Ac=class{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yt}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=n.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Rc=class{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yt}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=[],a=n.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}},Cc=class{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yt}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new ve(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=n.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],wt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(i.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Je)),a.sheenRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}},Ic=class{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yt}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=[],a=n.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(i.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}},Pc=class{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yt}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=[],a=n.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(i.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new ve().setRGB(o[0],o[1],o[2],wt),Promise.all(s)}},Lc=class{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yt}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=n.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Dc=class{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yt}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=[],a=n.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(i.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new ve().setRGB(o[0],o[1],o[2],wt),a.specularColorTexture!==void 0&&s.push(i.assignTexture(t,"specularColorMap",a.specularColorTexture,Je)),Promise.all(s)}},Uc=class{constructor(e){this.parser=e,this.name=Ue.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yt}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=[],a=n.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(i.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}},Nc=class{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:yt}extendMaterialParams(e,t){let i=this.parser,n=i.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let s=[],a=n.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(i.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}},Fc=class{constructor(e){this.parser=e,this.name=Ue.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,n=i.textures[e];if(!n.extensions||!n.extensions[this.name])return null;let s=n.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}},Oc=class{constructor(e){this.parser=e,this.name=Ue.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,n=i.json,s=n.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=n.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,a.source,l);if(n.extensionsRequired&&n.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Bc=class{constructor(e){this.parser=e,this.name=Ue.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,n=i.json,s=n.textures[e];if(!s.extensions||!s.extensions[t])return null;let a=s.extensions[t],o=n.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(e,a.source,l);if(n.extensionsRequired&&n.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},zc=class{constructor(e){this.name=Ue.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let n=i.extensions[this.name],s=this.parser.getDependency("buffer",n.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){let l=n.byteOffset||0,c=n.byteLength||0,h=n.count,d=n.byteStride,u=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,u,n.mode,n.filter).then(function(p){return p.buffer}):a.ready.then(function(){let p=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(p),h,d,u,n.mode,n.filter),p})})}else return null}},kc=class{constructor(e){this.name=Ue.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let n=t.meshes[i.mesh];for(let c of n.primitives)if(c.mode!==Vt.TRIANGLES&&c.mode!==Vt.TRIANGLE_STRIP&&c.mode!==Vt.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),d=h.isGroup?h.children:[h],u=c[0].count,p=[];for(let m of d){let v=new Me,f=new S,g=new Ot,_=new S(1,1,1),y=new Qn(m.geometry,m.material,u);for(let x=0;x<u;x++)l.TRANSLATION&&f.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,x),l.SCALE&&_.fromBufferAttribute(l.SCALE,x),y.setMatrixAt(x,v.compose(f,g,_));for(let x in l)if(x==="_COLOR_0"){let E=l[x];y.instanceColor=new sn(E.array,E.itemSize,E.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&m.geometry.setAttribute(x,l[x]);Ze.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),p.push(y)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},bd="glTF",nr=12,_d={JSON:1313821514,BIN:5130562},Hc=class{constructor(e){this.name=Ue.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,nr),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==bd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let n=this.header.length-nr,s=new DataView(e,nr),a=0;for(;a<n;){let o=s.getUint32(a,!0);a+=4;let l=s.getUint32(a,!0);if(a+=4,l===_d.JSON){let c=new Uint8Array(e,nr+a,o);this.content=i.decode(c)}else if(l===_d.BIN){let c=nr+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Gc=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ue.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,n=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let d=Xc[h]||h.toLowerCase();o[d]=a[h]}for(let h in e.attributes){let d=Xc[h]||h.toLowerCase();if(a[h]!==void 0){let u=i.accessors[e.attributes[h]],p=ls[u.componentType];c[d]=p.name,l[d]=u.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(d,u){n.decodeDracoFile(h,function(p){for(let m in p.attributes){let v=p.attributes[m],f=l[m];f!==void 0&&(v.normalized=f)}d(p)},o,c,wt,u)})})}},Vc=class{constructor(){this.name=Ue.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Wc=class{constructor(){this.name=Ue.KHR_MESH_QUANTIZATION}},Na=class extends Bi{constructor(e,t,i,n){super(e,t,i,n)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n*3+n;for(let a=0;a!==n;a++)t[a]=i[s+a];return t}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=n-t,d=(i-t)/h,u=d*d,p=u*d,m=e*c,v=m-c,f=-2*p+3*u,g=p-u,_=1-f,y=g-u+d;for(let x=0;x!==o;x++){let E=a[v+x+o],b=a[v+x+l]*h,R=a[m+x+o],I=a[m+x]*h;s[x]=_*E+y*b+f*R+g*I}return s}},wm=new Ot,jc=class extends Na{interpolate_(e,t,i,n){let s=super.interpolate_(e,t,i,n);return wm.fromArray(s).normalize().toArray(s),s}},Vt={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ls={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},yd={9728:Ct,9729:Tt,9984:rc,9985:As,9986:Un,9987:mi},xd={33071:ri,33648:Ls,10497:It},xc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Xc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Hi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Em={CUBICSPLINE:void 0,LINEAR:Wn,STEP:Vn},Mc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Am(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new vt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:nc})),r.DefaultMaterial}function dn(r,e,t){for(let i in t.extensions)r[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function bi(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Rm(r,e,t){let i=!1,n=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let d=e[c];if(d.POSITION!==void 0&&(i=!0),d.NORMAL!==void 0&&(n=!0),d.COLOR_0!==void 0&&(s=!0),i&&n&&s)break}if(!i&&!n&&!s)return Promise.resolve(r);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let d=e[c];if(i){let u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):r.attributes.position;a.push(u)}if(n){let u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):r.attributes.normal;o.push(u)}if(s){let u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):r.attributes.color;l.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],d=c[1],u=c[2];return i&&(r.morphAttributes.position=h),n&&(r.morphAttributes.normal=d),s&&(r.morphAttributes.color=u),r.morphTargetsRelative=!0,r})}function Cm(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let i=0,n=t.length;i<n;i++)r.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Im(r){let e,t=r.extensions&&r.extensions[Ue.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+bc(t.attributes):e=r.indices+":"+bc(r.attributes)+":"+r.mode,r.targets!==void 0)for(let i=0,n=r.targets.length;i<n;i++)e+=":"+bc(r.targets[i]);return e}function bc(r){let e="",t=Object.keys(r).sort();for(let i=0,n=t.length;i<n;i++)e+=t[i]+":"+r[t[i]]+";";return e}function qc(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Pm(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Lm=new Me,Yc=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Tm,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,n=-1,s=!1,a=-1;if(typeof navigator!="undefined"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);n=i&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap=="undefined"||i&&n<17||s&&a<98?this.textureLoader=new xa(this.options.manager):this.textureLoader=new Sa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ks(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,n=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][n.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:n.asset,parser:i,userData:{}};return dn(s,o,n),bi(o,n),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let n=0,s=t.length;n<s;n++){let a=t[n].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let n=0,s=e.length;n<s;n++){let a=e[n];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let n=i.clone(),s=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())s(h,o.children[c])};return s(i,n),n.name+="_instance_"+e.uses[t]++,n}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let n=e(t[i]);if(n)return n}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let n=0;n<t.length;n++){let s=e(t[n]);s&&i.push(s)}return i}getDependency(e,t){let i=e+":"+t,n=this.cache.get(i);if(!n){switch(e){case"scene":n=this.loadScene(t);break;case"node":n=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":n=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":n=this.loadAccessor(t);break;case"bufferView":n=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":n=this.loadBuffer(t);break;case"material":n=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":n=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":n=this.loadSkin(t);break;case"animation":n=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":n=this.loadCamera(t);break;default:if(n=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!n)throw new Error("Unknown type: "+e);break}this.cache.add(i,n)}return n}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,n=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(n.map(function(s,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ue.KHR_BINARY_GLTF].body);let n=this.options;return new Promise(function(s,a){i.load(ki.resolveURL(t.uri,n.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let n=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+n)})}loadAccessor(e){let t=this,i=this.json,n=this.json.accessors[e];if(n.bufferView===void 0&&n.sparse===void 0){let a=xc[n.type],o=ls[n.componentType],l=n.normalized===!0,c=new o(n.count*a);return Promise.resolve(new it(c,a,l))}let s=[];return n.bufferView!==void 0?s.push(this.getDependency("bufferView",n.bufferView)):s.push(null),n.sparse!==void 0&&(s.push(this.getDependency("bufferView",n.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",n.sparse.values.bufferView))),Promise.all(s).then(function(a){let o=a[0],l=xc[n.type],c=ls[n.componentType],h=c.BYTES_PER_ELEMENT,d=h*l,u=n.byteOffset||0,p=n.bufferView!==void 0?i.bufferViews[n.bufferView].byteStride:void 0,m=n.normalized===!0,v,f;if(p&&p!==d){let g=Math.floor(u/p),_="InterleavedBuffer:"+n.bufferView+":"+n.componentType+":"+g+":"+n.count,y=t.cache.get(_);y||(v=new c(o,g*p,n.count*p/h),y=new $n(v,p/h),t.cache.add(_,y)),f=new nn(y,l,u%p/h,m)}else o===null?v=new c(n.count*l):v=new c(o,u,n.count*l),f=new it(v,l,m);if(n.sparse!==void 0){let g=xc.SCALAR,_=ls[n.sparse.indices.componentType],y=n.sparse.indices.byteOffset||0,x=n.sparse.values.byteOffset||0,E=new _(a[1],y,n.sparse.count*g),b=new c(a[2],x,n.sparse.count*l);o!==null&&(f=new it(f.array.slice(),f.itemSize,f.normalized)),f.normalized=!1;for(let R=0,I=E.length;R<I;R++){let U=E[R];if(f.setX(U,b[R*l]),l>=2&&f.setY(U,b[R*l+1]),l>=3&&f.setZ(U,b[R*l+2]),l>=4&&f.setW(U,b[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}f.normalized=m}return f})}loadTexture(e){let t=this.json,i=this.options,s=t.textures[e].source,a=t.images[s],o=this.textureLoader;if(a.uri){let l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,i){let n=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let u=(s.samplers||{})[a.sampler]||{};return h.magFilter=yd[u.magFilter]||Tt,h.minFilter=yd[u.minFilter]||mi,h.wrapS=xd[u.wrapS]||It,h.wrapT=xd[u.wrapT]||It,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ct&&h.minFilter!==Tt,n.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,n=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=n.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let u=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(u),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(d){return new Promise(function(u,p){let m=u;t.isImageBitmapLoader===!0&&(m=function(v){let f=new gt(v);f.needsUpdate=!0,u(f)}),t.load(ki.resolveURL(d,s.path),m,void 0,p)})}).then(function(d){return c===!0&&o.revokeObjectURL(l),bi(d,a),d.userData.mimeType=a.mimeType||Pm(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,i,n){let s=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),s.extensions[Ue.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[Ue.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=s.associations.get(a);a=s.extensions[Ue.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return n!==void 0&&(a.colorSpace=n),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,n=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new rn,Dt.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new Hs,Dt.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(n||s||a){let o="ClonedMaterial:"+i.uuid+":";n&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),n&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return vt}loadMaterial(e){let t=this,i=this.json,n=this.extensions,s=i.materials[e],a,o={},l=s.extensions||{},c=[];if(l[Ue.KHR_MATERIALS_UNLIT]){let d=n[Ue.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),c.push(d.extendParams(o,s,t))}else{let d=s.pbrMetallicRoughness||{};if(o.color=new ve(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let u=d.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],wt),o.opacity=u[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",d.baseColorTexture,Je)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=un);let h=s.alphaMode||Mc.OPAQUE;if(h===Mc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Mc.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==at&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new ne(1,1),s.normalTexture.scale!==void 0)){let d=s.normalTexture.scale;o.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&a!==at&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==at){let d=s.emissiveFactor;o.emissive=new ve().setRGB(d[0],d[1],d[2],wt)}return s.emissiveTexture!==void 0&&a!==at&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Je)),Promise.all(c).then(function(){let d=new a(o);return s.name&&(d.name=s.name),bi(d,s),t.associations.set(d,{materials:e}),s.extensions&&dn(n,d,s),d})}createUniqueName(e){let t=Ye.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,n=this.primitiveCache;function s(o){return i[Ue.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Md(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=Im(c),d=n[h];if(d)a.push(d.promise);else{let u;c.extensions&&c.extensions[Ue.KHR_DRACO_MESH_COMPRESSION]?u=s(c):u=Md(new Ge,c,t),n[h]={primitive:c,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,n=this.extensions,s=i.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?Am(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],d=[];for(let p=0,m=h.length;p<m;p++){let v=h[p],f=a[p],g,_=c[p];if(f.mode===Vt.TRIANGLES||f.mode===Vt.TRIANGLE_STRIP||f.mode===Vt.TRIANGLE_FAN||f.mode===void 0)g=s.isSkinnedMesh===!0?new na(v,_):new xe(v,_),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),f.mode===Vt.TRIANGLE_STRIP?g.geometry=yc(g.geometry,Ea):f.mode===Vt.TRIANGLE_FAN&&(g.geometry=yc(g.geometry,Qs));else if(f.mode===Vt.LINES)g=new la(v,_);else if(f.mode===Vt.LINE_STRIP)g=new es(v,_);else if(f.mode===Vt.LINE_LOOP)g=new ca(v,_);else if(f.mode===Vt.POINTS)g=new ts(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+f.mode);Object.keys(g.geometry.morphAttributes).length>0&&Cm(g,s),g.name=t.createUniqueName(s.name||"mesh_"+e),bi(g,s),f.extensions&&dn(n,g,f),t.assignFinalMaterial(g),d.push(g)}for(let p=0,m=d.length;p<m;p++)t.associations.set(d[p],{meshes:e,primitives:p});if(d.length===1)return s.extensions&&dn(n,d[0],s),d[0];let u=new mt;s.extensions&&dn(n,u,s),t.associations.set(u,{meshes:e});for(let p=0,m=d.length;p<m;p++)u.add(d[p]);return u})}loadCamera(e){let t,i=this.json.cameras[e],n=i[i.type];if(!n){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new st(er.radToDeg(n.yfov),n.aspectRatio||1,n.znear||1,n.zfar||2e6):i.type==="orthographic"&&(t=new Zn(-n.xmag,n.xmag,n.ymag,-n.ymag,n.znear,n.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),bi(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let n=0,s=t.joints.length;n<s;n++)i.push(this._loadNodeShallow(t.joints[n]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(n){let s=n.pop(),a=n,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let d=a[c];if(d){o.push(d);let u=new Me;s!==null&&u.fromArray(s.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ra(o,l)})}loadAnimation(e){let t=this.json,i=this,n=t.animations[e],s=n.name?n.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let d=0,u=n.channels.length;d<u;d++){let p=n.channels[d],m=n.samplers[p.sampler],v=p.target,f=v.node,g=n.parameters!==void 0?n.parameters[m.input]:m.input,_=n.parameters!==void 0?n.parameters[m.output]:m.output;v.node!==void 0&&(a.push(this.getDependency("node",f)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",_)),c.push(m),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(d){let u=d[0],p=d[1],m=d[2],v=d[3],f=d[4],g=[];for(let _=0,y=u.length;_<y;_++){let x=u[_],E=p[_],b=m[_],R=v[_],I=f[_];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let U=i._createAnimationTracks(x,E,b,R,I);if(U)for(let P=0;P<U.length;P++)g.push(U[P])}return new ya(s,void 0,g)})}createNodeMesh(e){let t=this.json,i=this,n=t.nodes[e];return n.mesh===void 0?null:i.getDependency("mesh",n.mesh).then(function(s){let a=i._getNodeRef(i.meshCache,n.mesh,s);return n.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=n.weights.length;l<c;l++)o.morphTargetInfluences[l]=n.weights[l]}),a})}loadNode(e){let t=this.json,i=this,n=t.nodes[e],s=i._loadNodeShallow(e),a=[],o=n.children||[];for(let c=0,h=o.length;c<h;c++)a.push(i.getDependency("node",o[c]));let l=n.skin===void 0?Promise.resolve(null):i.getDependency("skin",n.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){let h=c[0],d=c[1],u=c[2];u!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(u,Lm)});for(let p=0,m=d.length;p<m;p++)h.add(d[p]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,n=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],a=s.name?n.createUniqueName(s.name):"",o=[],l=n._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(n.getDependency("camera",s.camera).then(function(c){return n._getNodeRef(n.cameraCache,s.camera,c)})),n._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(s.isBone===!0?h=new ks:c.length>1?h=new mt:c.length===1?h=c[0]:h=new Ze,h!==c[0])for(let d=0,u=c.length;d<u;d++)h.add(c[d]);if(s.name&&(h.userData.name=s.name,h.name=a),bi(h,s),s.extensions&&dn(i,h,s),s.matrix!==void 0){let d=new Me;d.fromArray(s.matrix),h.applyMatrix4(d)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return n.associations.has(h)||n.associations.set(h,{}),n.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],n=this,s=new mt;i.name&&(s.name=n.createUniqueName(i.name)),bi(s,i),i.extensions&&dn(t,s,i);let a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(n.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,d=l.length;h<d;h++)s.add(l[h]);let c=h=>{let d=new Map;for(let[u,p]of n.associations)(u instanceof Dt||u instanceof gt)&&d.set(u,p);return h.traverse(u=>{let p=n.associations.get(u);p!=null&&d.set(u,p)}),d};return n.associations=c(s),s})}_createAnimationTracks(e,t,i,n,s){let a=[],o=e.name?e.name:e.uuid,l=[];Hi[s.path]===Hi.weights?e.traverse(function(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}):l.push(o);let c;switch(Hi[s.path]){case Hi.weights:c=_i;break;case Hi.rotation:c=yi;break;case Hi.position:case Hi.scale:c=xi;break;default:i.itemSize===1?c=_i:c=xi;break}let h=n.interpolation!==void 0?Em[n.interpolation]:Wn,d=this._getArrayFromAccessor(i);for(let u=0,p=l.length;u<p;u++){let m=new c(l[u]+"."+Hi[s.path],t.array,d,h);n.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=qc(t.constructor),n=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)n[s]=t[s]*i;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let n=this instanceof yi?jc:Na;return new n(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Dm(r,e,t){let i=e.attributes,n=new Pt;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(n.set(new S(l[0],l[1],l[2]),new S(c[0],c[1],c[2])),o.normalized){let h=qc(ls[o.componentType]);n.min.multiplyScalar(h),n.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new S,l=new S;for(let c=0,h=s.length;c<h;c++){let d=s[c];if(d.POSITION!==void 0){let u=t.json.accessors[d.POSITION],p=u.min,m=u.max;if(p!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(m[2]))),u.normalized){let v=qc(ls[u.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}n.expandByVector(o)}r.boundingBox=n;let a=new Lt;n.getCenter(a.center),a.radius=n.min.distanceTo(n.max)/2,r.boundingSphere=a}function Md(r,e,t){let i=e.attributes,n=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(let a in i){let o=Xc[a]||a.toLowerCase();o in r.attributes||n.push(s(i[a],o))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});n.push(a)}return Oe.workingColorSpace!==wt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Oe.workingColorSpace}" not supported.`),bi(r,e),Dm(r,e,t),Promise.all(n).then(function(){return e.targets!==void 0?Rm(r,e.targets,t):r})}var Fa=class extends Jn{constructor(){super();let e=new ti;e.deleteAttribute("uv");let t=new vt({side:sc}),i=new vt,n=new zi(16777215,900,28,2);n.position.set(.418,16.199,.3),this.add(n);let s=new xe(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new xe(e,i);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new xe(e,i);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new xe(e,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new xe(e,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new xe(e,i);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let d=new xe(e,i);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let u=new xe(e,cs(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let p=new xe(e,cs(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let m=new xe(e,cs(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let v=new xe(e,cs(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let f=new xe(e,cs(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let g=new xe(e,cs(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function cs(r){let e=new at;return e.color.setScalar(r),e}var Mt=[{name:"\u6731\u7802\u7EA2",hex:"#E62722",swirl:"#FF9E8A",accent:"#850C0A",glow:"#FF5E52",symbol:"ring"},{name:"\u7FE1\u7FE0\u7EFF",hex:"#12A653",swirl:"#8CF5B4",accent:"#065728",glow:"#3DF28B",symbol:"diamond"},{name:"\u5B9D\u77F3\u84DD",hex:"#1968EC",swirl:"#8CCBFF",accent:"#092F7D",glow:"#54AEFF",symbol:"star"},{name:"\u660E\u7687\u9EC4",hex:"#F7B500",swirl:"#FFF5B0",accent:"#8F5600",glow:"#FFD942",symbol:"stripe"},{name:"\u7D2B\u6676\u5170",hex:"#942AE0",swirl:"#E4B8FF",accent:"#480D78",glow:"#C778FF",symbol:"dot"},{name:"\u9752\u82B1\u767D",hex:"#F4F1E8",swirl:"#2E5CA8",accent:"#1D3E78",glow:"#D6E6FF",symbol:"porcelain"}],Oa={wild:{color:"#477f76",icon:"\u5F69",ring:"#c7fff2"},thunder:{color:"#425578",icon:"\u96F7",ring:"#c5d6ff"},lotus:{color:"#87662f",icon:"\u83B2",ring:"#f8d987"},pierce:{color:"#315260",icon:"\u7A7F",ring:"#beeaff"},twin:{color:"#283c32",icon:"\u53CC",ring:"#fff5da"},bomb:{color:"#FF4500",icon:"\u7206",ring:"#FFA726"},slow:{color:"#00B8F4",icon:"\u51B0",ring:"#B3F0FF"},reverse:{color:"#F5B800",icon:"\u56DE",ring:"#FFF2A6"},laser:{color:"#24E078",icon:"\u7784",ring:"#B8FFD6"}};function Um(r,e,t=8){let s=document.createElement("canvas");s.width=512,s.height=256;let a=s.getContext("2d"),o=a.createLinearGradient(0,0,0,256);o.addColorStop(0,r.accent),o.addColorStop(.28,r.hex),o.addColorStop(.5,r.hex),o.addColorStop(.72,r.hex),o.addColorStop(1,r.accent),a.fillStyle=o,a.fillRect(0,0,512,256);let l=31+e*97,c=()=>(l=l*16807%2147483647)/2147483647;a.globalAlpha=.14;for(let f=0;f<18;f++){a.strokeStyle=f%2?r.swirl:r.accent,a.lineWidth=2+c()*5,a.beginPath();let g=c()*256;a.moveTo(0,g),a.bezierCurveTo(512*.33,g+(c()-.5)*44,512*.66,g+(c()-.5)*44,512,g),a.stroke()}a.strokeStyle=r.symbol==="stripe"?"#6E3B00":r.swirl,a.lineWidth=r.symbol==="porcelain"?28:22,a.globalAlpha=.52,a.beginPath();for(let f=0;f<=512;f+=6){let g=f/512*Math.PI*2,_=256*.5+Math.sin(g*2+e)*40;f===0?a.moveTo(f,_):a.lineTo(f,_)}a.stroke();let h=document.createElement("canvas");h.width=512,h.height=256;let d=h.getContext("2d");d.fillStyle="#808080",d.fillRect(0,0,512,256),d.strokeStyle="#9C9C9C",d.lineWidth=20,d.beginPath();for(let f=0;f<=512;f+=6){let g=f/512*Math.PI*2,_=256*.5+Math.sin(g*2+e)*40;f===0?d.moveTo(f,_):d.lineTo(f,_)}d.stroke(),a.globalAlpha=.86;let u=r.symbol==="porcelain"?"#1B468F":r.symbol==="stripe"?"#5E3200":"#FFFFFF";a.fillStyle=u,a.strokeStyle=u,a.lineWidth=7,d.fillStyle="#D8D8D8",d.strokeStyle="#D8D8D8",d.lineWidth=7;let p=(f,g,_,y)=>{if(r.symbol==="ring")f.beginPath(),f.arc(g,_,22,0,Math.PI*2),f.stroke(),f.beginPath(),f.arc(g,_,8,0,Math.PI*2),f.fill();else if(r.symbol==="diamond")f.beginPath(),f.moveTo(g,_-24),f.lineTo(g+20,_),f.lineTo(g,_+24),f.lineTo(g-20,_),f.closePath(),f.fill();else if(r.symbol==="star"){f.beginPath();for(let x=0;x<8;x++){let E=x*Math.PI/4,b=x%2===0?24:10,R=g+Math.cos(E)*b,I=_+Math.sin(E)*b;x===0?f.moveTo(R,I):f.lineTo(R,I)}f.closePath(),f.fill()}else r.symbol==="stripe"?f.fillRect(g-22,_-10,44,20):r.symbol==="dot"?(f.beginPath(),f.arc(g,_,20,0,Math.PI*2),f.fill()):(f.beginPath(),f.arc(g,_,22,0,Math.PI*2),f.fill(),f.fillStyle=y?"#808080":"#F4F1E8",f.beginPath(),f.arc(g,_,10,0,Math.PI*2),f.fill(),f.fillStyle=y?"#D8D8D8":u)};for(let f=0;f<4;f++){let g=(f+.5)*128,_=256*.5;p(a,g,_,!1),p(d,g,_,!0)}let m=new vi(s);m.colorSpace=Je,m.wrapS=It,m.wrapT=ri,m.anisotropy=t;let v=new vi(h);return v.wrapS=It,v.wrapT=ri,v.anisotropy=t,{map:m,bumpMap:v}}function Sd(r=8){return Mt.map((e,t)=>{let{map:i,bumpMap:n}=Um(e,t,r);return new yt({map:i,bumpMap:n,bumpScale:.018,emissive:new ve(e.hex),emissiveIntensity:t===5?.04:.12,roughness:.13,metalness:.05,clearcoat:.85,clearcoatRoughness:.06,reflectivity:.72})})}function Td(r){let e=Oa[r],t=document.createElement("canvas");t.width=128,t.height=128;let i=t.getContext("2d"),n=i.createRadialGradient(64,64,18,64,64,62);n.addColorStop(0,e.color),n.addColorStop(.68,e.ring),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,128,128),i.beginPath(),i.arc(64,64,32,0,Math.PI*2),i.fillStyle="rgba(22, 18, 14, 0.88)",i.fill(),i.lineWidth=5,i.strokeStyle=e.ring,i.stroke(),i.fillStyle="#FFFFFF",i.font='700 36px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText(e.icon,64,66);let s=new vi(t);s.colorSpace=Je;let a=new zs({map:s,transparent:!0,opacity:.92,depthTest:!1}),o=new ia(a);return o.scale.set(.84,.84,1),o.position.y=.78,o.renderOrder=20,o}var Nm=["frog_turret","goal_mouth","pavilion","stone_bridge","scholar_rock","maple_tree","pine_tree","bamboo_cluster","lotus_cluster","stone_lantern","gold_coin","koi_fish","goldfish","wood_dock","garden_bench","pond_boat","willow_tree"];function Zc(r,e){let t=document.createElement("canvas");t.width=t.height=r;let i=127;e(t.getContext("2d"),()=>(i=i*16807%2147483647)/2147483647);let n=new vi(t);return n.colorSpace=Je,n.wrapS=n.wrapT=It,n}function Fm(r,e){return Zc(1024,(t,i)=>{t.translate(512,512),t.scale(1024/26,1024/18);let n=t.createRadialGradient(-4,-2,0,0,0,14);n.addColorStop(0,e?"#204956":"#659286"),n.addColorStop(.64,e?"#132932":"#23564f"),n.addColorStop(1,"#0a2426"),t.fillStyle=n,t.fillRect(-13,-9,26,18);for(let s=0;s<6800;s++){let a=i()*26-13,o=i()*18-9;t.fillStyle=s%4?"#b8e4bf16":"#06242217",t.fillRect(a,o,i()*.37,.009+i()*.022)}t.lineJoin="round",t.beginPath();for(let s of r.samples)t.lineTo(s.x+.12,s.z+.12);for(let s=0;s<12;s++)t.strokeStyle="#04191b13",t.lineWidth=1.77+s*.083,t.stroke();for(let[s,a]of[[0,0],[4.5,1.3],[-3.4,-1.7],[-8,2]])for(let o=0;o<4;o++)t.beginPath(),t.ellipse(s,a,1.3+o*.16,1.1+o*.16,0,o*1.6,o*1.6+3),t.strokeStyle="#e3f3d54a",t.lineWidth=.024,t.stroke()})}function Om(r,e=8){let t=Zc(1024,(i,n)=>{i.fillStyle="#132a26",i.fillRect(0,0,1024,1024);for(let s=0;s<16;s++)for(let a=-1;a<8;a++){let o=a*128+64*(s%2),l=s*64;i.fillStyle=r?["#1a302f","#182d2d","#1d3331"][Math.floor(n()*3)]:["#2d443d","#314841","#2b3f3b","#364b43","#2f463f"][Math.floor(n()*5)],i.fillRect(o+1,l+1,125,61),i.fillStyle="#b8c9aa24",i.fillRect(o+1,l+1,125,2),i.fillStyle="#0c1a1844",i.fillRect(o+1,l+60,125,2),n()<.35&&(i.fillStyle="#2449312e",i.fillRect(o+n()*90,l+52,18+n()*26,10))}for(let s=0;s<55e3;s++)i.fillStyle=s%2?"#c2c2a418":"#0c181a24",i.fillRect(n()*1024,n()*1024,1+n()*4,1.2)});return t.anisotropy=e,t}function Bm(r=8){let e=document.createElement("canvas");e.width=512,e.height=512;let t=e.getContext("2d");t.fillStyle="#635e4c",t.fillRect(0,0,512,512);let i=73,n=()=>(i=i*16807%2147483647)/2147483647;for(let o=0;o<4200;o++)t.fillStyle=o%2?"rgba(255,248,228,0.06)":"rgba(18,22,20,0.09)",t.fillRect(n()*512,n()*512,2+n()*6,2);t.fillStyle="#132828",t.fillRect(76,0,360,512);let s=t.createLinearGradient(76,0,436,0);s.addColorStop(0,"rgba(4,12,12,0.55)"),s.addColorStop(.14,"rgba(20,42,42,0)"),s.addColorStop(.86,"rgba(20,42,42,0)"),s.addColorStop(1,"rgba(4,12,12,0.55)"),t.fillStyle=s,t.fillRect(76,0,360,512),t.fillStyle="#b49760",t.fillRect(74,0,9,512),t.fillRect(429,0,9,512),t.fillStyle="#e5cb8b",t.fillRect(77,0,3,512),t.fillRect(432,0,3,512),t.fillStyle="#D9B462",t.fillRect(252,0,8,512),t.fillStyle="#FFF0BC",t.fillRect(255,0,2,512),t.strokeStyle="rgba(14, 18, 22, 0.36)",t.lineWidth=3;for(let o=0;o<512;o+=128)t.beginPath(),t.moveTo(0,o),t.lineTo(512,o),t.stroke(),t.strokeStyle="rgba(255, 246, 220, 0.12)",t.beginPath(),t.moveTo(0,o+3),t.lineTo(512,o+3),t.stroke(),t.strokeStyle="rgba(14, 18, 22, 0.36)";let a=new vi(e);return a.colorSpace=Je,a.wrapS=It,a.wrapT=It,a.anisotropy=r,a}var Ba=class{constructor(e){this.canvas=e;try{this.renderer=new Bs({canvas:e,antialias:!0,powerPreference:"high-performance"})}catch{this.renderer=new Bs({canvas:e,antialias:!1})}this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ku,this.renderer.toneMapping=Gu,this.renderer.toneMappingExposure=.91,this.renderer.outputColorSpace=Je,this.scene=new Jn;let t=new Kn(this.renderer);this.envRT=t.fromScene(new Fa,.04),this.scene.environment=this.envRT.texture,this.scene.environmentIntensity=.36,t.dispose(),this.camera=new st(36,window.innerWidth/window.innerHeight,.1,160),this.baseCamPos=new S(0,22,13),this.baseCamLook=new S(0,0,.1),this.maxAniso=Math.min(8,this.renderer.capabilities.getMaxAnisotropy?this.renderer.capabilities.getMaxAnisotropy():4),this.wind={value:0},this.seasonVal={value:0},this.pond=new Da,this.loader=new Ua,this.prototypes=new Map,this.marbleGeo=new ln(dt,36,26),this.marbleGeo.userData.shared=!0,this._sharedRingGeo=new ns(.22,.38,28),this._sharedRingGeo.userData.shared=!0,this._sharedSparkGeo=new Zs(.14,0),this._sharedSparkGeo.userData.shared=!0,this._tmpAxis=new S,this._tmpTitlePos=new S,this._tmpTitleLook=new S,this._tmpCamPos=new S,this._tmpCamLook=new S,this.marbleMats=Sd(this.maxAniso),this.trackTex=Bm(this.maxAniso),this._setupLights(),this._setupGroups(),this.marbleMeshes=new Map,this.shotMeshes=new Map,this.particles=[],this.rings=[],this.lanternLights=[],this.floaters=[],this.fishSwimmers=[],this.titleCameraMode=!0,this.camTransition=0,this.victoryDanceTimer=0,this.victoryTrail=null,this.elapsed=0,this.frogGroup=null,this.frogRecoil=0,this.frogAngle=0,this.frogSwapSpin=0,this.activeMouthMarble=null,this.mouthTechniqueHalo=null,this.nextBackMarble=null,this.goalGroup=null,this.goalJaw=null,this.coinMesh=null,this._setupAimVisuals(),this.shakeMag=0,this.onResize=this.fitCamera.bind(this),window.addEventListener("resize",this.onResize)}_setupLights(){this.hemi=new Ma("#F0F9FF","#789870",.95),this.scene.add(this.hemi),this.sun=new hn("#FFF5E1",2.05),this.sun.position.set(-16,15,-8),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.camera.near=2,this.sun.shadow.camera.far=58;let e=15.8;this.sun.shadow.camera.left=-e,this.sun.shadow.camera.right=e,this.sun.shadow.camera.top=e,this.sun.shadow.camera.bottom=-e,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.02,this.scene.add(this.sun),this.rim=new hn("#AED8FF",.54),this.rim.position.set(-14,10,-12),this.scene.add(this.rim)}_setupGroups(){this.worldGroup=new mt,this.trackGroup=new mt,this.marbleGroup=new mt,this.fxGroup=new mt,this.scene.add(this.worldGroup,this.trackGroup,this.marbleGroup,this.fxGroup);let e=56,t=new Float32Array(e*3);for(let n=0;n<e;n++)t[n*3]=(Math.random()-.5)*28,t[n*3+1]=.8+Math.random()*5,t[n*3+2]=(Math.random()-.5)*18;let i=new Ge;i.setAttribute("position",new it(t,3)),this.atmoMat=new rn({color:"#FFF2DC",size:.16,transparent:!0,opacity:.65,depthWrite:!1}),this.atmoPoints=new ts(i,this.atmoMat),this.scene.add(this.atmoPoints)}_setupAimVisuals(){this.aimGroup=new mt,this.aimGroup.visible=!1,this.scene.add(this.aimGroup),this.aimDots=[];let e=new ln(.145,10,8);this.aimDotMat=new at({color:"#FFFFFF",transparent:!0,opacity:.94});for(let i=0;i<24;i++){let n=new xe(e,this.aimDotMat);this.aimGroup.add(n),this.aimDots.push(n)}this.aimGhostMat=new at({color:"#FFFFFF",transparent:!0,opacity:.48}),this.aimGhostSphere=new xe(new ln(dt*.98,18,14),this.aimGhostMat),this.aimGroup.add(this.aimGhostSphere);let t=new ns(.56,.74,26);this.aimRingMat=new at({color:"#FFFFFF",transparent:!0,opacity:.96,side:un}),this.aimTargetRing=new xe(t,this.aimRingMat),this.aimTargetRing.rotation.x=-Math.PI/2,this.aimGroup.add(this.aimTargetRing)}async preloadAssets(){let e=["frog_turret","goal_mouth","gold_coin","stone_bridge"],t=0;stage("\u6B63\u5728\u51C6\u5907\u5EAD\u9662 0 / 4");let i=async a=>{let o=new AbortController,l=setTimeout(()=>o.abort(),9800);try{let c=await fetch("./models/courtyard/"+a+".glb",{signal:o.signal});if(!c.ok)throw Error(a);let{scene:h}=await this.loader.parseAsync(await c.arrayBuffer(),"");if(["willow_tree","pond_boat","frog_turret","pavilion","pine_tree","maple_tree","stone_bridge","bamboo_cluster"].includes(a)){h.updateMatrixWorld(!0);let d=new Map;h.traverse(u=>{if(!u.isMesh)return;d.has(u.material)||d.set(u.material,[]);let p=u.geometry.clone().applyMatrix4(u.matrixWorld);for(let m of Object.keys(p.attributes))["position","normal"].includes(m)||p.deleteAttribute(m);d.get(u.material).push(p.index?p.toNonIndexed():p)}),h.clear();for(let[u,p]of d)h.add(new xe(vd(p),u))}return h.traverse(d=>{d.isMesh&&(d.castShadow=d.receiveShadow=!0,md(d.material,this.wind,this.seasonVal),d.geometry.userData.shared=!0)}),this.prototypes.set(a,h),h}finally{clearTimeout(l)}};await Promise.all(e.map(async a=>{await i(a),stage("\u6B63\u5728\u51C6\u5907\u5EAD\u9662 "+ ++t+" / 4")}));let n=Nm.filter(a=>!e.includes(a));for(let a of n){let o=new mt;o.userData.waiting=a,this.prototypes.set(a,o)}let s=async()=>{for(;n.length;){let a=n.shift();try{let o=await i(a).catch(async()=>(await new Promise(l=>setTimeout(l,300)),i(a)));for(let l of this.worldGroup.children)l.userData.waiting===a&&l.add(o.clone(!0));this.pond.invalidate(),await new Promise(l=>requestAnimationFrame(l))}catch{console.warn("\u88C5\u9970\u6682\u4E0D\u53EF\u7528",a)}}};this.decorationsReady=s()}_clearGroup(e){let t=new Set;for(e.traverse(i=>{var n;if(!(!i.geometry||i.geometry===this.marbleGeo||i.geometry.userData.shared)){if(i.isInstancedMesh&&i.dispose(),i.isSprite){i.material.map.dispose(),i.material.dispose();return}(n=i.material)!=null&&n.map&&i.material.map!==this.trackTex&&i.material.map.dispose();for(let s of[i.geometry,i.material].flat())s&&!t.has(s)&&(s.dispose(),t.add(s))}});e.children.length>0;)e.remove(e.children[0])}buildLevelScene(e){this.renderer.shadowMap.autoUpdate=!0,this._clearGroup(this.worldGroup),this._clearGroup(this.trackGroup),this._clearGroup(this.marbleGroup),this._clearGroup(this.fxGroup),this.marbleMeshes.clear(),this.shotMeshes.clear(),this.particles=[],this.rings=[],this.lanternLights=[],this.floaters=[],this.fishSwimmers=[],this.coinMesh=null,this.victoryDanceTimer=0,this.victoryTrail=null;let t=e.cfg;this.season=t.season,this.seasonVal.value=t.season==="\u6625"?1:t.season==="\u79CB"?2:t.season==="\u51AC"?3:0;let i=t.season==="\u51AC";this.atmoMat.size=i?.12:.09,this.atmoMat.opacity=i?.86:.5;let n=gc[t.mood]||gc.daylight;this.scene.background=new ve(n.sky),this.scene.fog=new ta(n.fog,t.mood==="night"?.012:.0085),this.sun.color.set(n.sunColor),this.sun.intensity=n.sunIntensity,this.hemi.color.set(n.hemiSky),this.hemi.groundColor.set(n.hemiGround),this.hemi.intensity=n.hemiIntensity*.78,this.atmoMat.color.set(t.season==="\u6625"?"#ffced2":t.mood==="night"?"#FFE28A":t.mood==="autumn"?"#FFB59E":"#FFF7E8"),this.waterTex=Fm(e.track,t.mood==="night"),this.waterTex.anisotropy=this.maxAniso;let s=new yt({map:this.waterTex,roughness:.12,metalness:.14,clearcoat:.94,clearcoatRoughness:.08});this.pond.bind(s),this.waterMesh=new xe(new Oi(26,18),s),this.waterMesh.rotation.x=-Math.PI/2,this.waterMesh.position.y=-.05,this.waterMesh.receiveShadow=!0,this.worldGroup.add(this.waterMesh);let a=Om(t.mood==="night",this.maxAniso),o=new vt({map:a,roughness:.88});i&&(o.map=null,a.dispose(),o.color.set("#abbcbc")),t.season==="\u79CB"&&o.color.set("#e5b582"),t.season==="\u6625"&&this.hemi.color.set("#fff0ec");let l=new vt({color:t.mood==="night"?"#6D7884":"#766f5f",roughness:.72}),c=[{pos:[0,-.1,-15.6],size:[92,.72,16]},{pos:[0,-.1,15.6],size:[92,.72,16]},{pos:[-23.4,-.1,0],size:[22,.72,16]},{pos:[23.4,-.1,0],size:[22,.72,16]}];for(let P of c){let F=new xe(new ti(...P.size),o),B=F.geometry.attributes.uv;for(let W=0;W<B.count;W++)B.setXY(W,B.getX(W)*P.size[0]/10,B.getY(W)*P.size[2]/10);F.position.set(...P.pos),F.receiveShadow=!0,this.worldGroup.add(F)}let h=[{pos:[0,.25,-7.6],size:[25.2,.3,.52]},{pos:[0,.25,7.6],size:[25.2,.3,.52]},{pos:[-12.4,.25,0],size:[.52,.3,15.7]},{pos:[12.4,.25,0],size:[.52,.3,15.7]}];for(let P of h){let F=new xe(new ti(...P.size),l);F.position.set(...P.pos),F.castShadow=!0,F.receiveShadow=!0,this.worldGroup.add(F)}this._buildCarvedStoneTrack(e.track,t.mood==="night");for(let P of e.track.bridgeZones){let F=this.prototypes.get("stone_bridge").clone(!0);F.position.set(P.x,-.02,P.z),F.rotation.y=P.angle,F.scale.setScalar(1),this.worldGroup.add(F)}let d=e.track.sampleAt(e.track.totalLength),u=this.prototypes.get("goal_mouth").clone(!0);u.position.set(d.x,0,d.z),u.rotation.y=Math.atan2(-d.tx,-d.tz),u.scale.setScalar(1.12),this.worldGroup.add(u),this.goalGroup=u,this.goalJaw=null,u.traverse(P=>{P.name&&P.name.startsWith("GoalJaw")&&(this.goalJaw=P)});let p=e.track.sampleAt(0),m=new xe(new cn(.84,.18,10,20,Math.PI),new vt({color:"#7D817D",roughness:.78}));m.position.set(p.x,.22,p.z),m.rotation.y=Math.atan2(p.tx,p.tz),this.worldGroup.add(m);let v=t.mood==="night",f=Zc(128,P=>{let F=P.createRadialGradient(64,64,0,64,64,64);F.addColorStop(0,"#fff3b7"),F.addColorStop(.15,"#ffb34e9a"),F.addColorStop(.45,"#f0892938"),F.addColorStop(1,"#d7681d00"),P.fillStyle=F,P.fillRect(0,0,128,128)}),g=new at({map:f,transparent:!0,opacity:v?.84:.19,depthWrite:!1,blending:Hu,toneMapped:!1}),_=new Oi(1,1),y=[];for(let P of[-1,1])["pine_tree","scholar_rock","bamboo_cluster","pine_tree","stone_lantern","maple_tree"].forEach((F,B)=>{y.push({type:F,x:P*(14.2+B%2*1.6),z:B*3.1-7.9,scale:B===3?1.6:1.04,rotY:B*.8})});let x=(P,F)=>{let B=999;for(let W=0;W<e.track.samples.length;W+=3){let H=e.track.samples[W],q=Math.hypot(H.x-P,H.z-F);q<B&&(B=q)}return B},E=(P,F)=>{let B=999;for(let W of e.track.bridgeZones){let H=Math.hypot(W.x-P,W.z-F);H<B&&(B=H)}return B},b=(P,F)=>{if(x(P,F)>=2.35&&E(P,F)>=3.6)return{x:P,z:F};let B=P>=0?1:-1,W=F>=0?1:-1,H=[{x:B*13,z:W*6.5},{x:B*13.4,z:W*7.2},{x:B*12.2,z:W*7.8},{x:-B*13,z:W*6.5},{x:B*13,z:-W*6.5}],q=H[0],Y=-1;for(let ie of H){let ee=Math.min(x(ie.x,ie.z),E(ie.x,ie.z)*.72);ee>Y&&(Y=ee,q=ie)}return q};for(let P of[...t.props||[],...y]){let F={garden_bush:"bamboo_cluster",garden_flower:"stone_lantern"},B=P.type==="maple_tree"&&["\u590F","\u51AC"].includes(t.season)?"pine_tree":P.type==="pine_tree"&&t.season==="\u79CB"?"maple_tree":P.type,W=this.prototypes.get(F[B]||B);if(!W)continue;let H=P.x,q=P.z;if(P.type==="pavilion"){let ee=b(H,q);H=ee.x,q=ee.z}let Y=W.clone(!0),ie=P.type==="lotus_cluster"?-.01:P.type==="pond_boat"?.025:P.type==="wood_dock"?.28:P.type==="pavilion"&&(Math.abs(H)>12.3||Math.abs(q)>7.4)?.26:0;if(Y.position.set(H,ie,q),Y.rotation.y=P.rotY||0,Y.scale.setScalar((P.scale||1)*(P.type==="garden_bush"?.58:P.type==="garden_flower"?.66:1)),this.worldGroup.add(Y),/_tree$|bamboo_cluster/.test(P.type)){let ee=Math.abs(H)>12.35||Math.abs(q)>7.55,le=(P.type==="bamboo_cluster"?.69:.85)*Y.scale.x,he=new xe(new is(le,le*1.07,.42,12),new vt({color:"#54534a",roughness:.89}));he.position.set(H,ee?.15:-.12,q),Y.position.y=he.position.y+.18;let J=new xe(new Ws(le*.84,12),new vt({color:"#233a2b"}));J.rotation.x=-Math.PI/2,J.position.y=.216,he.add(J),he.receiveShadow=J.receiveShadow=!0,this.worldGroup.add(he);let se=new vt({color:"#465543",roughness:1}),ue=new Qn(new js(1,0),se,8),de=new Ze;for(let ae=0;ae<8;ae++){let A=H+ae*2.39,w=le*(.54+.22*Math.sin(ae*3.1));de.position.set(Math.sin(A)*w,.21,Math.cos(A)*w),de.scale.set(.12+.09*Math.sin(ae),.08+.07*Math.cos(ae),.17),de.rotation.set(.1,A,.15),de.updateMatrix(),ue.setMatrixAt(ae,de.matrix)}he.add(ue)}if((P.type==="lotus_cluster"||P.type==="pond_boat")&&this.floaters.push({obj:Y,baseY:ie,phase:Math.random()*Math.PI*2,isBoat:P.type==="pond_boat"}),Math.abs(H)<14&&(P.type==="stone_lantern"||P.type==="pavilion")){let ee=v?3:2;if(this.lanternLights.length<ee){let J=new zi("#FFB75E",n.lanternIntensity,P.type==="pavilion"?11.5:7.5,1.5);J.position.set(H,P.type==="pavilion"?2.4:1.4,q),this.worldGroup.add(J),this.lanternLights.push({light:J,base:n.lanternIntensity,phase:Math.random()*6})}let le=new xe(_,g);le.rotation.x=-Math.PI/2,le.position.set(H,Math.abs(q)>7.5?.43:.018,q),le.scale.setScalar(P.type==="pavilion"?8:4.7),this.worldGroup.add(le);let he=new xe(_,g);he.position.set(H,(P.type==="pavilion"?2.4:1.4)+.26,q),he.rotation.x=-Math.PI/3,he.scale.setScalar(P.type==="pavilion"?3.5:2.2),this.worldGroup.add(he)}}let R=this.prototypes.get("koi_fish"),I=this.prototypes.get("goldfish"),U=[{proto:R,cx:-3.2,cz:1.8,rx:2.5,rz:1.4,speed:.4,phase:0,scale:1},{proto:I,cx:3.8,cz:-1.4,rx:2.2,rz:1.2,speed:-.45,phase:1.7,scale:.92},{proto:R,cx:.4,cz:4.6,rx:3.4,rz:.9,speed:.33,phase:3.8,scale:.85},{proto:I,cx:-6,cz:-4.2,rx:1.6,rz:1,speed:.48,phase:5.1,scale:.85}];for(let P of U){if(!P.proto)continue;let F=P.proto.clone(!0);F.scale.setScalar(P.scale),this.worldGroup.add(F),this.fishSwimmers.push({mesh:F,...P})}this.frogGroup=this.prototypes.get("frog_turret").clone(!0),this.frogGroup.position.set(e.turretPos.x,0,e.turretPos.z),this.frogGroup.scale.setScalar(1.22),this.worldGroup.add(this.frogGroup),this.activeMouthMarble=new xe(this.marbleGeo,this.marbleMats[e.currentColor]),this.activeMouthMarble.position.set(0,.56,.8),this.activeMouthMarble.scale.setScalar(.84),this.activeMouthMarble.castShadow=!0,this.frogGroup.add(this.activeMouthMarble),this.mouthTechniqueHalo=new xe(new cn(dt*1.06,.065,10,28),new at({color:"#c7fff2",transparent:!0,opacity:.92})),this.mouthTechniqueHalo.position.set(0,.56,.8),this.mouthTechniqueHalo.rotation.x=Math.PI/2,this.mouthTechniqueHalo.visible=!1,this.frogGroup.add(this.mouthTechniqueHalo),this.nextBackMarble=new xe(this.marbleGeo,this.marbleMats[e.nextColor]),this.nextBackMarble.position.set(0,1.02,-.18),this.nextBackMarble.scale.setScalar(.54),this.nextBackMarble.castShadow=!0,this.frogGroup.add(this.nextBackMarble),this.fitCamera()}_buildCarvedStoneTrack(e,t){let i=e.samples,n=i.length,s=.8,a=.2,o=[],l=[],c=[],h=[{off:-(s+a),y:-.06,u:0},{off:-s,y:.3,u:.14},{off:-s+.16,y:.12,u:.22},{off:s-.16,y:.12,u:.78},{off:s,y:.3,u:.86},{off:s+a,y:-.06,u:1}],d=h.length;for(let v=0;v<n;v++){let f=i[v],g=-f.tz,_=f.tx,y=f.s*.42;for(let x=0;x<d;x++){let E=h[x];o.push(f.x+g*E.off,E.y,f.z+_*E.off),l.push(E.u,y)}if(v<n-1)for(let x=0;x<d-1;x++){let E=v*d+x,b=E+1,R=(v+1)*d+x,I=R+1;c.push(E,b,R,b,I,R)}}let u=new Ge;u.setAttribute("position",new Se(o,3)),u.setAttribute("uv",new Se(l,2)),u.setIndex(c),u.computeVertexNormals();let p=new vt({map:this.trackTex,color:t?"#B8C8DB":"#FAF6EE",roughness:.62,metalness:.08,side:un}),m=new xe(u,p);m.receiveShadow=!0,m.castShadow=!0,this.trackGroup.add(m)}fitCamera(){let e=window.innerWidth,t=Math.max(1,window.innerHeight),i=e/t;this.camera.aspect=i,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(e,t,!1),this.pond.invalidate();let n=er.degToRad(this.camera.fov),s=Math.tan(n/2),a=s*i,o=i>=.85&&i<=1.38,l=24,c=15.2,h=l*(o?.505:.52)/a,d=c*(o?.6:.64)/s,u=Math.max(h,d,18),p=er.degToRad(o?62:57),m=o?.35:.15;this.baseCamLook.set(0,0,m),this.baseCamPos.set(0,u*Math.sin(p),m+u*Math.cos(p)),this.titleCameraMode||(this.camera.position.copy(this.baseCamPos),this.camera.lookAt(this.baseCamLook))}setTitleCameraMode(e){this.titleCameraMode=!!e}setFrogAim(e){this.frogAngle=e}updateAimPreview(e){if(!e){this.aimGroup.visible=!1;return}this.aimGroup.visible=!0;let t=Mt[e.color%Mt.length].glow;this.aimDotMat.color.set(t),this.aimGhostMat.color.set(Mt[e.color%Mt.length].hex),this.aimRingMat.color.set(t);let i=e.origin.x,n=e.origin.z,s=e.end.x,a=e.end.z,o=Math.hypot(s-i,a-n),l=.62,c=this.elapsed*4.2%1,h=this.aimDots.length;for(let d=0;d<h;d++){let u=(d+c)/h,p=u*o,m=this.aimDots[d];p<.3||p>o-.15?m.visible=!1:(m.visible=!0,m.position.set(i+(s-i)*u,l,n+(a-n)*u),m.scale.setScalar(1.05-u*.32))}if(e.insertPos){this.aimGhostSphere.visible=!0,this.aimGhostSphere.position.set(e.insertPos.x,dt+.12,e.insertPos.z),this.aimTargetRing.visible=!0,this.aimTargetRing.position.set(e.insertPos.x,.18,e.insertPos.z);let d=1+Math.sin(this.elapsed*12)*.1;this.aimTargetRing.scale.set(d,d,1)}else this.aimGhostSphere.visible=!1,this.aimTargetRing.visible=!0,this.aimTargetRing.position.set(s,.18,a),this.aimTargetRing.scale.set(.85,.85,1)}_getOrCreateMarbleMesh(e){let t=this.marbleMeshes.get(e.id);if(t)return t;t=new mt;let i=new xe(this.marbleGeo,this.marbleMats[e.color%this.marbleMats.length]);if(i.castShadow=!0,i.receiveShadow=!0,t.add(i),t.userData.sphere=i,e.powerUp){let n=Oa[e.powerUp],s=new xe(new cn(dt*1.14,.065,8,24),new at({color:n.ring}));s.rotation.x=Math.PI/2,t.add(s),t.userData.halo=s,t.add(Td(e.powerUp))}return this.marbleGroup.add(t),this.marbleMeshes.set(e.id,t),t}spawnExplosion(e,t,i,n=12,s=1.7,a=.62){let o=new at({color:i,transparent:!0,opacity:.92,side:un}),l=new xe(this._sharedRingGeo,o);l.rotation.x=-Math.PI/2,l.position.set(e,a,t),this.fxGroup.add(l),this.rings.push({mesh:l,life:0,maxLife:.36,maxScale:s*2.2});let c=new vt({color:i,emissive:i,emissiveIntensity:.55,roughness:.14});c.userData.live=n;for(let h=0;h<n;h++){let d=new xe(this._sharedSparkGeo,c);d.scale.set(.5,1.35,.72),d.position.set(e,a,t);let u=Math.random()*Math.PI*2,p=2.8+Math.random()*4.8,m=new S(Math.cos(u)*p,3.2+Math.random()*4.2,Math.sin(u)*p);this.fxGroup.add(d),this.particles.push({mesh:d,vel:m,life:0,maxLife:.48+Math.random()*.28})}}triggerVictoryCelebration(e=null){this.victoryDanceTimer=3,this.spawnExplosion(0,0,"#ffe7a7",16,3.2,1),e&&e.track&&(this.victoryTrail={track:e.track,s:0,stepAcc:0})}triggerRecoil(){this.frogRecoil=1}triggerSwapSpin(){this.frogSwapSpin=1}triggerShake(e=.22){this.shakeMag=Math.max(this.shakeMag,e)}projectToScreen(e,t,i){let n=new S(e,t,i).project(this.camera);return{x:(n.x*.5+.5)*window.innerWidth,y:(-n.y*.5+.5)*window.innerHeight}}syncAndRender(e,t){this.elapsed+=t,this.wind.value=this.elapsed,this.waterTex&&(this.waterTex.offset.x=Math.sin(this.elapsed*.9)*.0015,this.waterTex.offset.y=Math.cos(this.elapsed*.7)*.001);for(let c of this.floaters)c.obj.position.y=c.baseY+Math.sin(this.elapsed*1.4+c.phase)*(c.isBoat?.05:.03),c.obj.rotation.z=Math.sin(this.elapsed*.9+c.phase)*(c.isBoat?.045:.03);for(let c of this.fishSwimmers){let h=this.elapsed*c.speed+c.phase,d=c.cx+Math.cos(h)*c.rx,u=c.cz+Math.sin(h)*c.rz,p=-Math.sin(h)*c.rx*c.speed,m=Math.cos(h)*c.rz*c.speed;c.mesh.position.set(d,-.04+Math.sin(this.elapsed*2.2+c.phase)*.02,u),c.mesh.rotation.y=Math.atan2(p,m)+Math.sin(this.elapsed*8+c.phase)*.14}for(let c of this.lanternLights)c.light.intensity=c.base*(.92+Math.sin(this.elapsed*3.6+c.phase)*.1);if(this.atmoPoints){if(["\u51AC","\u79CB","\u6625"].includes(this.season)){let c=this.atmoPoints.geometry.attributes.position;for(let h=0;h<c.count;h++){let d=c.getY(h)-t*(.52+h%7*.06);c.setY(h,d<.16?5.8:d)}c.needsUpdate=!0}this.atmoPoints.rotation.y+=t*.025,this.atmoPoints.position.y=Math.sin(this.elapsed*.8)*.18}if(this.frogGroup){this.frogRecoil>0&&(this.frogRecoil=Math.max(0,this.frogRecoil-t*7.8)),this.frogSwapSpin>0&&(this.frogSwapSpin=Math.max(0,this.frogSwapSpin-t*5.6)),this.victoryDanceTimer>0&&(this.victoryDanceTimer=Math.max(0,this.victoryDanceTimer-t));let c=Math.sin(this.frogRecoil*Math.PI)*.3,h=this.victoryDanceTimer>0?Math.abs(Math.sin(this.elapsed*9))*.55:0,d=this.victoryDanceTimer>0?this.elapsed*5:0;this.frogGroup.rotation.y=this.frogAngle+this.frogSwapSpin*Math.PI*2+d,this.frogGroup.position.set(e.turretPos.x-Math.sin(this.frogAngle)*c,h,e.turretPos.z-Math.cos(this.frogAngle)*c);let u=1-Math.sin(this.frogRecoil*Math.PI)*.09;if(this.frogGroup.scale.set(1.22/u,1.22*u,1.22),this.activeMouthMarble&&(this.activeMouthMarble.material=this.marbleMats[e.currentColor%this.marbleMats.length],this.activeMouthMarble.visible=e.status==="playing"),this.mouthTechniqueHalo){let p=e.technique;if(this.mouthTechniqueHalo.visible=e.status==="playing"&&!!p,p){if(p==="wild")this.mouthTechniqueHalo.material.color.setHSL(this.elapsed*.65%1,.82,.72);else{let v=Oa[p];this.mouthTechniqueHalo.material.color.set(v?v.ring:"#fff5da")}this.mouthTechniqueHalo.rotation.z=this.elapsed*4.5;let m=1+Math.sin(this.elapsed*9)*.14;this.mouthTechniqueHalo.scale.set(m,m,1)}}if(this.nextBackMarble){let p=e.technique==="twin"&&e.twinColor!=null?e.twinColor:e.nextColor;this.nextBackMarble.material=this.marbleMats[p%this.marbleMats.length],this.nextBackMarble.visible=e.status==="playing"}}if(this.victoryTrail){let c=this.victoryTrail,h=Math.max(26,c.track.totalLength*.95);if(c.s+=h*t,c.stepAcc+=h*t,c.stepAcc>=3&&c.s<=c.track.totalLength){c.stepAcc=0;let d=c.track.sampleAt(c.s);this.spawnExplosion(d.x,d.z,"#FFE48C",6,1.35,.75)}if(c.s>=c.track.totalLength){let d=c.track.sampleAt(c.track.totalLength);this.spawnExplosion(d.x,d.z,"#FFF0B2",22,3.4,.95),this.victoryTrail=null}}if(this.goalJaw){let c=e.dangerRatio*.28+(e.dangerRatio>.2?Math.sin(this.elapsed*14)*.045*e.dangerRatio:0);this.goalJaw.position.y=.22-c}let i=new Set;for(let c of e.marbles){i.add(c.id);let h=this._getOrCreateMarbleMesh(c),d=e.track.sampleAt(c.s);if(h.position.set(d.x,dt+.12,d.z),c.popScale>1&&(c.popScale=Math.max(1,c.popScale-t*2.8)),h.scale.setScalar(c.popScale),this._tmpAxis.set(d.tz,0,-d.tx).normalize(),h.userData.sphere.setRotationFromAxisAngle(this._tmpAxis,c.roll),h.userData.halo){h.userData.halo.rotation.z=this.elapsed*3.8;let u=1+Math.sin(this.elapsed*7.5)*.1;h.userData.halo.scale.set(u,u,1)}}for(let[c,h]of this.marbleMeshes.entries())i.has(c)||(h.traverse(d=>{d.isSprite?(d.material.map.dispose(),d.material.dispose()):d.isMesh&&d.geometry!==this.marbleGeo&&(d.geometry.dispose(),d.material.dispose())}),this.marbleGroup.remove(h),this.marbleMeshes.delete(c));let n=new Set;for(let c of e.shots){n.add(c.id);let h=this.shotMeshes.get(c.id);h||(h=new xe(this.marbleGeo,this.marbleMats[c.color%this.marbleMats.length]),h.castShadow=!0,this.marbleGroup.add(h),this.shotMeshes.set(c.id,h)),h.position.set(c.x,dt+.16,c.z),h.rotation.x+=t*18,h.rotation.z+=t*11}for(let[c,h]of this.shotMeshes.entries())n.has(c)||(this.marbleGroup.remove(h),this.shotMeshes.delete(c));e.coin?(this.coinMesh||(this.coinMesh=this.prototypes.get("gold_coin").clone(!0),this.coinMesh.scale.setScalar(1.22),this.fxGroup.add(this.coinMesh)),this.coinMesh.visible=!0,this.coinMesh.position.set(e.coin.x,.65+Math.sin(this.elapsed*4.5)*.15,e.coin.z),this.coinMesh.rotation.y+=t*3.8):this.coinMesh&&(this.coinMesh.visible=!1);for(let c=this.particles.length-1;c>=0;c--){let h=this.particles[c];h.life+=t,h.vel.y-=13.5*t,h.mesh.position.addScaledVector(h.vel,t),h.mesh.rotation.x+=t*9,h.mesh.rotation.y+=t*7;let d=Math.max(.001,1-h.life/h.maxLife);h.mesh.scale.set(d*.55,d*1.35,d*.72),h.life>=h.maxLife&&(this.fxGroup.remove(h.mesh),--h.mesh.material.userData.live===0&&h.mesh.material.dispose(),this.particles.splice(c,1))}for(let c=this.rings.length-1;c>=0;c--){let h=this.rings[c];h.life+=t;let d=Math.min(1,h.life/h.maxLife),u=.4+(1-Math.pow(1-d,3))*h.maxScale;h.mesh.scale.set(u,u,1),h.mesh.material.opacity=(1-d)*.88,h.life>=h.maxLife&&(this.fxGroup.remove(h.mesh),h.mesh.material.dispose(),this.rings.splice(c,1))}let s=this.titleCameraMode?0:1;this.camTransition+=(s-this.camTransition)*Math.min(1,t*4.6);let a=this.elapsed*.16;this._tmpTitlePos.set(Math.sin(a)*16.5,12.2,Math.cos(a)*14.2+2),this._tmpTitleLook.set(0,.4,.2);let o=this._tmpCamPos.copy(this._tmpTitlePos).lerp(this.baseCamPos,this.camTransition),l=this._tmpCamLook.copy(this._tmpTitleLook).lerp(this.baseCamLook,this.camTransition);this.shakeMag>.002?(this.shakeMag*=Math.pow(.015,t),this.camera.position.set(o.x+(Math.random()-.5)*this.shakeMag,o.y+(Math.random()-.5)*this.shakeMag*.6,o.z+(Math.random()-.5)*this.shakeMag)):(this.shakeMag=0,this.camera.position.copy(o)),this.camera.lookAt(l),!this.renderer.shadowMap.autoUpdate&&this.renderer.info.render.frame%4===0&&(this.renderer.shadowMap.needsUpdate=!0),this.pond.update(this),this.renderer.render(this.scene,this.camera)}};var wd="zuma_courtyard_3d_v3";function za(r=0){let e=new Date(Date.now()+r*864e5),t=e.getFullYear(),i=String(e.getMonth()+1).padStart(2,"0"),n=String(e.getDate()).padStart(2,"0");return`${t}-${i}-${n}`}function zm(r){let e=vc(`daily-lv-${r}`);return 1+Math.floor(e()*36)}function km(r,e){let t=(e-r+Math.PI)%(Math.PI*2)-Math.PI;return t<-Math.PI&&(t+=Math.PI*2),t}var Kc=class{constructor(){this.save=this._loadSave(),this.audio=new La,this.audio.enabled=this.save.sound,this.canvas=document.getElementById("game-canvas"),this.scene3d=new Ba(this.canvas),this.engine=null,this.inHome=!0,this.transitioning=!1,this.raycaster=new Ta,this.ndc=new ne,this.aimPlane=new Ft(new S(0,1,0),-.55),this.planeHit=new S,this.currentAimAngle=0,this.targetAimAngle=0,this.aimDir={x:0,z:1},this.showLaserAlways=!0,this.joy={active:!1,pointerId:null,centerX:0,centerY:0,maxR:44,dx:0,dy:0},this.canvasAim={active:!1,pointerId:null,cancelZone:!1,downOnTurret:!1,downTime:0,downX:0,downY:0},this.hintTimer=null,this.comboTimer=null,this.confettiRAF=null,this.lastDangerPulse=0,this.liveStarsLit=0,this.lastTime=performance.now(),this._cacheDOM(),this.modeButton=document.querySelector("#mode"),this.labels={tap:"\u8F7B\u677E",drag:"\u5355\u6307",stick:"\u6447\u6746"},this.tips={tap:"\u70B9\u73E0\u53D1\u5C04 \xB7 \u70B9\u7A7A\u5730\u53EF\u5FEB\u901F\u6362\u73E0 \xB7 \u70B9\u7389\u86D9\u6362\u7403",drag:"\u62D6\u52A8\u7784\u51C6\uFF0C\u677E\u624B\u53D1\u5C04 \xB7 \u6ED1\u56DE\u7389\u86D9\u53D6\u6D88",stick:"\u5DE6\u624B\u7784\u51C6 \xB7 \u53F3\u624B\u53D1\u5C04"},this.resetInput=()=>{var i;Object.assign(this.joy,{active:!1,pointerId:null,power:0}),Object.assign(this.canvasAim,{active:!1,pointerId:null,cancelZone:!1}),this.targetAimAngle=this.currentAimAngle,document.querySelector("#joystick-knob").style.transform="",document.querySelector("#joystick-base").classList.remove("active"),document.body.dataset.mode=this.save.mode;let t=this.save.difficulty&&this.save.difficulty!=="classic"?`\xB7${((i=xt[this.save.difficulty])==null?void 0:i.label)||""}`:"";this.modeButton.textContent=this.labels[this.save.mode]+t+" \u25BE"},this.resetInput(),window.addEventListener("resize",this.resetInput),document.addEventListener("visibilitychange",()=>{this.resetInput(),this.lastTime=performance.now(),document.hidden?this.audio.stopAmbient():!this.inHome&&this.save.sound&&this.audio.startAmbient()}),this.modeButton.onclick=()=>{let t={zen:"\u8212\u7F13\u60A0\u95F2",classic:"\u6807\u51C6\u8282\u594F",master:"\u75BE\u901F \xB7 1.5\u500D\u5206"},i=`<div class="diff-section-title">\u6E38\u56ED\u96BE\u5EA6</div><div class="diff-row">${Object.entries(xt).map(([a,o])=>`<button data-diff="${a}" class="${this.save.difficulty===a?"active":""}">${o.label}<small>${t[a]}</small></button>`).join("")}</div>`;this.openModal("\u64CD\u4F5C\u4E0E\u96BE\u5EA6",i+'<div class="diff-section-title">\u64CD\u4F5C\u65B9\u5F0F</div>'+Object.entries(this.labels).map(([a,o])=>`<button class="choice ${this.save.mode===a?"active":""}" data-key="${a}">${this.save.mode===a?"\u2713 ":""}${o}\u3000${this.tips[a]}</button>`).join("")+`<div class="diff-section-title">\u6447\u6746\u7075\u654F\u5EA6\u3000<output>${Math.round(this.save.sensitivity*100)}%</output></div><input type="range" min="15" max="160" value="${this.save.sensitivity*100}"><div class="presets"><button>\u8212\u7F13</button><button>\u6807\u51C6</button><button>\u7075\u654F</button></div>`);let n=this.el.modalBody,s=n.querySelector("input");s.oninput=()=>{this.save.sensitivity=s.value/100,n.querySelector("output").value=s.value+"%",this._persist()},n.querySelectorAll(".presets button").forEach((a,o)=>a.onclick=()=>{s.value=[35,65,115][o],s.oninput()}),n.querySelectorAll("[data-diff]").forEach(a=>a.onclick=()=>{this.audio.playButtonClick(),this.save.difficulty=a.dataset.diff,this.engine&&(this.engine.difficulty=this.save.difficulty),this._persist(),this.resetInput(),n.querySelectorAll("[data-diff]").forEach(o=>o.classList.toggle("active",o===a)),this.showHint(`${xt[this.save.difficulty].label}\u6A21\u5F0F\uFF1A${xt[this.save.difficulty].desc}`,2e3)}),n.querySelectorAll(".choice").forEach(a=>a.onclick=()=>{this.save.mode=a.dataset.key,this._persist(),this.resetInput(),this.closeModal(),this.showHint(this.tips[this.save.mode],1800)})};let e=()=>fh(document.getElementById("scroll"));e(),window.addEventListener("resize",()=>{this.inHome&&e()}),this.paint=e,this._bindUI(),this._bindJoystick(),this._bindCanvasControls()}_loadSave(){let e={book:{wins:0,combo:0,gaps:0,coins:0,precision:0,saves:0,cleared:0},daily:{streak:0,lastDate:"",bestByDate:{},totalDays:0},difficulty:"classic",mode:"tap",sensitivity:.65,maxUnlocked:1,currentLevel:1,bestScore:0,stars:{},sound:!0};try{let t=localStorage.getItem(wd);if(!t)return e;let i=JSON.parse(t);return{...e,...i,book:{...e.book,...i.book||{}},daily:{...e.daily,...i.daily||{}}}}catch{return e}}_persist(){try{localStorage.setItem(wd,JSON.stringify(this.save))}catch{}}_cacheDOM(){this.el={loader:document.getElementById("loading-screen"),transitionVeil:document.getElementById("scene-transition"),confettiCanvas:document.getElementById("confetti-canvas"),homeScreen:document.getElementById("home-screen"),hudPlay:document.getElementById("hud-play"),homePlayBtn:document.getElementById("btn-home-play"),homePlayLabel:document.getElementById("home-play-label"),homeDailyBtn:document.getElementById("btn-home-daily"),homeLevelsBtn:document.getElementById("btn-home-levels"),homeGuideBtn:document.getElementById("btn-home-guide"),homeBestScore:document.getElementById("home-best-score"),btnHomeBack:document.getElementById("btn-home-back"),levelBtn:document.getElementById("btn-levels"),progressFill:document.getElementById("progress-fill"),hudStars:Array.from(document.querySelectorAll("#hud-stars .hud-star")),scoreText:document.getElementById("score-text"),comboBadge:document.getElementById("combo-badge"),buffRow:document.getElementById("buff-row"),btnSound:document.getElementById("btn-sound"),btnRestart:document.getElementById("btn-restart"),btnFire:document.getElementById("btn-fire"),fireOrb:document.getElementById("fire-orb"),btnSwap:document.getElementById("btn-swap"),orbPair:document.querySelector("#btn-swap .orb-pair"),orbCur:document.getElementById("orb-cur"),orbNext:document.getElementById("orb-next"),joyZone:document.getElementById("joystick-zone"),joyBase:document.getElementById("joystick-base"),joyKnob:document.getElementById("joystick-knob"),joyArrow:document.getElementById("joystick-arrow"),hintPill:document.getElementById("hint-pill"),dangerVignette:document.getElementById("danger-vignette"),floatingLayer:document.getElementById("floating-layer"),modalBackdrop:document.getElementById("modal-backdrop"),modalTitle:document.getElementById("modal-title"),modalBody:document.getElementById("modal-body"),modalClose:document.getElementById("modal-close")}}_runTransition(e){this.transitioning||(this.transitioning=!0,this.audio.playTransition(),this.el.transitionVeil.classList.add("active"),setTimeout(()=>{e(),setTimeout(()=>{this.el.transitionVeil.classList.remove("active"),this.transitioning=!1},110)},220))}_bindUI(){document.querySelector("#journal").onclick=()=>{let e=this.save.book,t=this.save.daily,i=za(),n=t.bestByDate[i]||0,s=[["\u901A\u5173",e.wins+" \u5C40"],["\u6D88\u9664",e.cleared+" \u9897"],["\u6700\u9AD8\u8FDE\u6D88",e.combo],["\u8FDE\u7EED\u547D\u4E2D\u5E76\u6D88\u9664",e.precision],["\u7A7F\u9699\u547D\u4E2D",e.gaps],["\u9669\u4E2D\u89E3\u56F4",e.saves],["\u6536\u96C6\u94DC\u94B1",e.coins],["\u8FDE\u7EED\u6E38\u56ED",`${t.streak||0} \u5929\uFF08\u4ECA\u65E5 ${n} \u5206\uFF09`]],o=[["\u521D\u6E38",e.wins>=1,"\u901A\u5173\u4E00\u6B21"],["\u8FDE\u74A7",e.combo>=3,"\u4E09\u8FDE\u6D88"],["\u7A7F\u9699",e.gaps>0,"\u7A7F\u9699\u547D\u4E2D"],["\u5999\u624B",e.precision>=5,"\u8FDE\u7EED\u4E94\u53D1\u6D88\u9664"],["\u6EE1\u56ED",Array.from({length:36},(l,c)=>this.save.stars[c+1]).every(Boolean),"\u5168\u5173\u901A\u5173"]].map(([l,c,h])=>`<span><b class="${c?"inked":""}">${l}</b>${h}</span>`).join("");this.openModal("\u6E38\u56ED\u5F55",`<div class="seals">${o}</div><div class="ledger">`+s.map(([l,c])=>`<div><span>${l}</span><b>${c}</b></div>`).join("")+"</div>")},window.addEventListener("pagehide",()=>this.checkpoint()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.checkpoint()}),this.el.homePlayBtn.addEventListener("click",()=>{this.audio.unlock(),this.audio.playButtonClick(),this._runTransition(()=>this.enterGame(this.save.currentLevel,!0))}),this.el.homeDailyBtn&&this.el.homeDailyBtn.addEventListener("click",()=>{this.audio.unlock(),this.audio.playButtonClick(),this._runTransition(()=>this.enterDailyGame())}),this.el.homeLevelsBtn.addEventListener("click",()=>{this.audio.playButtonClick(),this.openLevelModal()}),this.el.homeGuideBtn.addEventListener("click",()=>{this.audio.playButtonClick(),this.openGuideModal()}),this.el.btnHomeBack.addEventListener("click",()=>{this.audio.playButtonClick(),this._runTransition(()=>this.enterHome())}),this.el.btnSound.addEventListener("click",()=>{this.save.sound=!this.save.sound,this.audio.enabled=this.save.sound,this._persist(),this._updateSoundIcon(),this.save.sound?(this.audio.playButtonClick(),this.inHome||this.audio.startAmbient()):this.audio.stopAmbient()}),this.el.btnRestart.addEventListener("click",()=>{this.engine&&(this.audio.playButtonClick(),this.engine.dailyDate?this._runTransition(()=>this.startDailyChallenge()):this._runTransition(()=>this.startLevel(this.engine.cfg.id)))}),this.el.levelBtn.addEventListener("click",()=>{this.audio.playButtonClick(),this.openLevelModal()}),this.el.btnFire.addEventListener("pointerdown",e=>{e.stopPropagation(),e.preventDefault(),this.audio.unlock(),this.el.btnFire.classList.add("pressed"),setTimeout(()=>this.el.btnFire.classList.remove("pressed"),130),this.doFire()}),this.el.btnSwap.addEventListener("pointerdown",e=>{e.stopPropagation(),e.preventDefault(),this.audio.unlock(),this.doSwap()}),this.el.modalClose.addEventListener("click",()=>{this.audio.playButtonClick(),this.closeModal()}),this.el.modalBackdrop.addEventListener("click",e=>{e.target===this.el.modalBackdrop&&this.closeModal()}),window.addEventListener("keydown",e=>{this.inHome||(e.code==="Space"&&(e.preventDefault(),this.doSwap()),e.code==="Enter"&&(e.preventDefault(),this.doFire()))})}_bindJoystick(){let e=this.el.joyZone,t=this.el.joyBase,i=this.el.joyKnob,n=this.el.joyArrow,s=(o,l)=>{let c=o-this.joy.centerX,h=l-this.joy.centerY,d=Math.hypot(c,h),u=this.joy.maxR,p=Math.min(d,u),m=Math.atan2(h,c),v=Math.cos(m)*p,f=Math.sin(m)*p;if(i.style.transform=`translate(${v}px, ${f}px)`,this.joy.power=Math.max(0,(p-10)/Math.max(1,u-10)),d>10){let g=Math.atan2(c,h);this.targetAimAngle=g,n.style.opacity="1",n.style.transform=`rotate(${m*180/Math.PI+90}deg)`}};e.addEventListener("pointerdown",o=>{if(this.inHome||!this.engine||this.engine.status!=="playing")return;o.stopPropagation(),o.preventDefault(),this.audio.unlock();let l=t.getBoundingClientRect();this.joy.active=!0,this.joy.pointerId=o.pointerId,this.joy.centerX=l.left+l.width*.5,this.joy.centerY=l.top+l.height*.5,this.joy.maxR=l.width*.38,t.classList.add("active");try{e.setPointerCapture(o.pointerId)}catch{}s(o.clientX,o.clientY)}),e.addEventListener("pointermove",o=>{!this.joy.active||o.pointerId!==this.joy.pointerId||(o.stopPropagation(),s(o.clientX,o.clientY))});let a=o=>{if(!(!this.joy.active||o.pointerId!==this.joy.pointerId)){this.targetAimAngle=this.currentAimAngle,this.joy.power=0,this.joy.active=!1,this.joy.pointerId=null,t.classList.remove("active"),i.style.transform="translate(0px, 0px)",n.style.opacity="0.35";try{e.releasePointerCapture(o.pointerId)}catch{}}};e.addEventListener("pointerup",a),e.addEventListener("pointercancel",a)}_projectPointerToXZ(e,t){let i=this.canvas.getBoundingClientRect();return this.ndc.x=(e-i.left)/i.width*2-1,this.ndc.y=-((t-i.top)/i.height)*2+1,this.raycaster.setFromCamera(this.ndc,this.scene3d.camera),this.raycaster.ray.intersectPlane(this.aimPlane,this.planeHit)}_aimFromCanvasClient(e,t){if(!this.engine||!this._projectPointerToXZ(e,t))return;let i=this.planeHit.x-this.engine.turretPos.x,n=this.planeHit.z-this.engine.turretPos.z,s=Math.hypot(i,n);if(this.canvasAim.cancelZone=s<1.15,s>.25){let a=Math.atan2(i,n);this.targetAimAngle=a,this.currentAimAngle=a,this.aimDir.x=Math.sin(a),this.aimDir.z=Math.cos(a),this.scene3d.setFrogAim(a)}}_bindCanvasControls(){this.canvas.addEventListener("contextmenu",t=>{t.preventDefault(),this.inHome||this.doSwap()}),this.canvas.addEventListener("pointerdown",t=>{if(!(this.inHome||!this.engine||this.engine.status!=="playing")&&!(this.save.mode==="stick"||this.canvasAim.active)&&!(t.button===2||t.pointerId===this.joy.pointerId)){this.audio.unlock(),this.canvasAim.active=!0,this.canvasAim.pointerId=t.pointerId,this.canvasAim.downTime=performance.now(),this.canvasAim.downX=t.clientX,this.canvasAim.downY=t.clientY,this._aimFromCanvasClient(t.clientX,t.clientY),this.canvasAim.downOnTurret=this.canvasAim.cancelZone;try{this.canvas.setPointerCapture(t.pointerId)}catch{}}}),this.canvas.addEventListener("pointermove",t=>{if(!(this.inHome||!this.engine||this.engine.status!=="playing")&&this.save.mode!=="stick"){if(t.pointerType==="mouse"&&!this.canvasAim.active&&!this.joy.active){this._aimFromCanvasClient(t.clientX,t.clientY);return}this.canvasAim.active&&t.pointerId===this.canvasAim.pointerId&&this._aimFromCanvasClient(t.clientX,t.clientY)}});let e=t=>{var s,a;if(!this.canvasAim.active||t.pointerId!==this.canvasAim.pointerId)return;this.canvasAim.active=!1,this.canvasAim.pointerId=null;try{this.canvas.releasePointerCapture(t.pointerId)}catch{}if(this.inHome||!this.engine||this.engine.status!=="playing")return;this._aimFromCanvasClient(t.clientX,t.clientY);let i=Math.hypot(t.clientX-this.canvasAim.downX,t.clientY-this.canvasAim.downY),n=performance.now()-this.canvasAim.downTime;if(this.canvasAim.downOnTurret&&i<24&&n<360){this.doSwap();return}if(this.canvasAim.cancelZone){this.showHint("\u5DF2\u53D6\u6D88\u53D1\u5C04",900);return}if(this.save.mode==="tap"){let o=this.engine,l=36,c=-1;if(o.marbles.forEach((f,g)=>{if(o.track.isUnderBridge(f.s))return;let _=o.track.sampleAt(f.s),y=this.scene3d.projectToScreen(_.x,.55,_.z),x=Math.hypot(y.x-t.clientX,y.y-t.clientY);x<l&&(l=x,c=g)}),o.coin){let f=this.scene3d.projectToScreen(o.coin.x,.65,o.coin.z);if(Math.hypot(f.x-t.clientX,f.y-t.clientY)<Math.min(24,l)){let g=o.coin.x-o.turretPos.x,_=o.coin.z-o.turretPos.z,y=o.computeAimPreview(g,_);return Math.hypot(y.end.x-o.turretPos.x,y.end.z-o.turretPos.z)+1.2<Math.hypot(g,_)?this.showHint("\u94DC\u94B1\u88AB\u6321\u4F4F\u4E86",900):(this.targetAimAngle=this.currentAimAngle=Math.atan2(g,_),this.aimDir={x:Math.sin(this.currentAimAngle),z:Math.cos(this.currentAimAngle)},this.doFire())}}if(c<0)return this.doFire();let h=o.track.sampleAt(o.predictedS(o.marbles[c])),d=h.x-o.turretPos.x,u=h.z-o.turretPos.z,p=Math.atan2(d,u),m=Math.atan2(.95,Math.hypot(d,u)),v=null;for(let f=0;f<=24;f++){let g=p+m*Math.ceil(f/2)*(f%2?-1:1)/12;if(((s=o.computeAimPreview(Math.sin(g),Math.cos(g)))==null?void 0:s.hitIdx)===c){v=g;break}}if(v===null){let f=(a=o.computeAimPreview(d,u))==null?void 0:a.hitIdx;return f>=0&&(o.marbles[f].popScale=1.35),this.showHint("\u524D\u65B9\u6709\u73E0\u5B50\u6321\u4F4F\u4E86\uFF0C\u8BF7\u6362\u4E00\u4E2A\u76EE\u6807",1200)}this.targetAimAngle=this.currentAimAngle=v,this.aimDir={x:Math.sin(v),z:Math.cos(v)}}this.doFire()};window.addEventListener("pointerup",e),window.addEventListener("pointercancel",()=>{this.canvasAim.active=!1,this.canvasAim.pointerId=null})}doFire(){if(!(this.inHome||!this.engine||this.engine.status!=="playing")){if(this.engine.shots.length>=2)return this.showHint("\u8BF7\u7A0D\u7B49\uFF0C\u7389\u73E0\u8FD8\u5728\u98DE\u884C",800);this.engine.fire(this.aimDir.x,this.aimDir.z)&&(this.scene3d.triggerRecoil(),this._updateOrbIndicators())}}doSwap(){this.inHome||!this.engine||this.engine.status!=="playing"||this.engine.swapColors()&&(this.scene3d.triggerSwapSpin(),this.el.orbPair&&(this.el.orbPair.classList.remove("swap-flip"),this.el.orbPair.offsetWidth,this.el.orbPair.classList.add("swap-flip"),clearTimeout(this._swapFlipTimer),this._swapFlipTimer=setTimeout(()=>this.el.orbPair.classList.remove("swap-flip"),280)),this._updateOrbIndicators())}async init(){try{await this.scene3d.preloadAssets();let e=new URLSearchParams(location.search),t=Number(e.get("level")),i=e.get("play")==="1"||t>0;this.engine=new os(tr(t>0?t:this.save.currentLevel)),this.scene3d.buildLevelScene(this.engine),this._updateSoundIcon(),this._refreshHomeStats(),i?this.enterGame(t>0?t:this.save.currentLevel):this.enterHome(),clearTimeout(timer),this.el.loader.classList.add("fade-out"),setTimeout(()=>this.el.loader.remove(),350),this.lastTime=performance.now(),this._loop()}catch(e){console.error(e),fail("\u5EAD\u9662\u52A0\u8F7D\u5931\u8D25 "+e.message)}}_refreshHomeStats(){var a,o,l;let e=this.save.currentLevel||1;this.el.homePlayLabel.textContent=this.save.resume?`\u7EE7\u7EED\u7B2C ${e} \u5173`:e>1?`\u7B2C ${e} \u5173`:"\u5165\u56ED";let t=za(),i=((o=(a=this.save.daily)==null?void 0:a.bestByDate)==null?void 0:o[t])||0,n=((l=this.save.daily)==null?void 0:l.streak)||0,s=[];this.save.bestScore&&s.push(`\u6700\u9AD8\u5206 ${this.save.bestScore}`),n>0&&s.push(`\u5DF2\u8FDE\u7EED\u6E38\u56ED ${n} \u5929`),i>0&&s.push(`\u4ECA\u65E5 ${i}`),this.el.homeBestScore.hidden=s.length===0,this.el.homeBestScore.textContent=s.join(" \xB7 ")}checkpoint(){var e;!this.inHome&&((e=this.engine)==null?void 0:e.status)==="playing"&&!this.engine.dailyDate&&(this.save.resume=this.engine.snapshot(),this._persist())}finishRound(e){let t=this.engine,i=this.save.book;t.dailyDate||delete this.save.resume,i.wins+=Number(e),i.cleared+=t.clearedCount,i.combo=Math.max(i.combo,t.maxCombo),i.precision=Math.max(i.precision,t.record.precision);for(let n of["gaps","saves","coins"])i[n]+=t.record[n];if(this.save.bestScore=Math.max(this.save.bestScore,t.score),t.dailyDate){let n=this.save.daily,s=t.dailyDate;if(n.bestByDate[s]=Math.max(n.bestByDate[s]||0,t.score),n.lastDate!==s){let a=za(-1);n.streak=n.lastDate===a?(n.streak||0)+1:1,n.lastDate=s,n.totalDays=(n.totalDays||0)+1}}this._persist()}enterHome(){this.checkpoint(),this.audio.stopAmbient(),this.paint(),this.inHome=!0,clearTimeout(this.resultTimer),this._stopConfetti(),this.closeModal(),this.inHome=!0,this.scene3d.setTitleCameraMode(!0),this.scene3d.updateAimPreview(null),this.el.homeScreen.classList.remove("hidden"),this.el.hudPlay.classList.add("hidden"),this.el.dangerVignette.style.opacity="0",this._refreshHomeStats()}enterGame(e,t=!1){clearTimeout(this.resultTimer),this._stopConfetti(),this.closeModal(),this.inHome=!1,this.el.homeScreen.classList.add("hidden"),this.el.hudPlay.classList.remove("hidden"),this.scene3d.setTitleCameraMode(!1),this.startLevel(e,t),this.save.sound&&this.audio.startAmbient()}enterDailyGame(){clearTimeout(this.resultTimer),this._stopConfetti(),this.closeModal(),this.inHome=!1,this.el.homeScreen.classList.add("hidden"),this.el.hudPlay.classList.remove("hidden"),this.scene3d.setTitleCameraMode(!1),this.startDailyChallenge(),this.save.sound&&this.audio.startAmbient()}startDailyChallenge(){var s,a;this.el.modalBody.replaceChildren(),clearTimeout(this.resultTimer),this._stopConfetti(),this.closeModal();let e=za(),t=zm(e),i=tr(t);this.engine=new os(i,vc(`qinglian-daily-${e}`),{difficulty:this.save.difficulty,dailyDate:e}),this.liveStarsLit=0,this.savedAt=performance.now(),this.scene3d.buildLevelScene(this.engine),this.currentAimAngle=Math.PI,this.targetAimAngle=Math.PI,this.aimDir={x:Math.sin(this.currentAimAngle),z:Math.cos(this.currentAimAngle)},this.scene3d.setFrogAim(this.currentAimAngle),this.el.levelBtn.textContent=`\u6BCF\u65E5\u96C5\u96C6 \xB7 ${i.name}`,this._updateOrbIndicators(),this._updateHUD(),this.resetInput();let n=((a=(s=this.save.daily)==null?void 0:s.bestByDate)==null?void 0:a[e])||0;this.showHint(`\u6BCF\u65E5\u4E00\u5C40 ${e.slice(5)} \xB7 \u4ECA\u65E5\u6700\u4F73 ${n} \xB7 \u5168\u5458\u540C\u56FE\u540C\u73E0`,3e3)}startLevel(e,t=!1){this.el.modalBody.replaceChildren(),clearTimeout(this.resultTimer),this._stopConfetti(),this.closeModal();let i=tr(e);t||delete this.save.resume,this.save.currentLevel=i.id,this._persist(),this.engine=new os(i,Math.random,{difficulty:this.save.difficulty});let n=t&&this.engine.restore(this.save.resume);this.liveStarsLit=this.engine.getLiveStars(),this.savedAt=performance.now(),this.scene3d.buildLevelScene(this.engine),this.currentAimAngle=Math.PI,this.targetAimAngle=Math.PI,this.aimDir={x:Math.sin(this.currentAimAngle),z:Math.cos(this.currentAimAngle)},this.scene3d.setFrogAim(this.currentAimAngle),this.el.levelBtn.textContent=`\u7B2C ${i.id} \u5173 \xB7 ${i.name}`,this._updateOrbIndicators(),this._updateHUD(),this.resetInput();let s=as.find(a=>a[2]===i.id);n||s||!this.save.hasPlayed?this.showHint(n?"\u63A5\u7740\u4E0A\u5C40\u73A9":s?s[1]+"\u73E0 \xB7 "+s[3]:this.tips[this.save.mode],2600):this.el.hintPill.classList.remove("visible"),this.save.hasPlayed=!0}_loop(){requestAnimationFrame(()=>this._loop());let e=performance.now(),t=Math.min(.05,(e-this.lastTime)/1e3);if(this.lastTime=e,this.engine){if(!this.inHome&&!document.hidden&&this.el.modalBackdrop.classList.contains("hidden")&&!this.transitioning){this.el.btnFire.disabled=this.engine.shots.length>=2;let i=km(this.currentAimAngle,this.targetAimAngle);this.currentAimAngle+=Math.sign(i)*Math.min(Math.abs(i),t*this.save.sensitivity*(this.joy.power||0)**1.6*12),this.aimDir.x=Math.sin(this.currentAimAngle),this.aimDir.z=Math.cos(this.currentAimAngle),this.scene3d.setFrogAim(this.currentAimAngle),this.engine.step(t),this.engine.dangerRatio>.45&&e-this.lastDangerPulse>900&&(this.lastDangerPulse=e,this.audio.playDangerPulse()),e-this.savedAt>3e3&&(this.checkpoint(),this.savedAt=e),this._processEvents(this.engine.drainEvents()),(this.save.mode!=="tap"||this.canvasAim.active)&&this.engine.status==="playing"&&!this.canvasAim.cancelZone?this.scene3d.updateAimPreview(this.engine.computeAimPreview(this.aimDir.x,this.aimDir.z)):this.scene3d.updateAimPreview(null),this._updateHUD()}this.inHome||this.scene3d.syncAndRender(this.engine,t)}}_flashCombo(e){e<2||(this.el.comboBadge.textContent=`\u8FDE\u6D88 \xD7${e}`,this.el.comboBadge.classList.remove("hidden","pop"),this.el.comboBadge.offsetWidth,this.el.comboBadge.classList.add("pop"),clearTimeout(this.comboTimer),this.comboTimer=setTimeout(()=>this.el.comboBadge.classList.add("hidden"),1600))}_processEvents(e){for(let t of e)if(t.type==="FIRE")this.audio.playShoot();else if(t.type==="SWAP")this.audio.playSwap(),this._updateOrbIndicators();else if(t.type==="INSERT"){this.audio.playInsertClack();let i=Mt[t.color%Mt.length].glow;this.scene3d.spawnExplosion(t.x,t.z,i,6,.85)}else if(t.type==="CLEAR"){this.audio.playClear(t.combo,t.count);let i=Mt[t.color%Mt.length].glow;for(let s of t.marbles)this.scene3d.spawnExplosion(s.x,s.z,i,8,1.55);this.scene3d.triggerShake(t.combo>=2?.36:t.count>=4?.25:.15),this._flashCombo(t.combo),t.combo>=2&&this.scene3d.spawnExplosion(t.x,t.z,"#fff0c1",Math.min(18,t.combo*4),Math.min(4,t.combo));let n=t.combo>1?`\u8FDE\u6D88 \xD7${t.combo}  +${t.points}`:`+${t.points}`;this.spawnFloat(t.x,1.15,t.z,n,i,t.combo>1),this._updateOrbIndicators()}else if(t.type==="PULL_START")this.audio.playPullStart();else if(t.type==="PULL_SLAM"){this.audio.playPullSlam(),this.scene3d.triggerShake(.28);let i=Mt[t.color%Mt.length].glow;this.scene3d.spawnExplosion(t.x,t.z,i,10,1.3)}else if(t.type==="PRECISION")this.spawnFloat(t.x,2.1,t.z,t.label+(t.points?"  +"+t.points:""),"#fff1c8",!0);else if(t.type==="WAVE"){let i=t.kind==="thunder"?"#92C7FF":"#F6DB8B";this.scene3d.triggerShake(t.kind==="lotus"?.44:.36),this.scene3d.spawnExplosion(t.x,t.z,i,18,t.kind==="lotus"?4.4:3.6);for(let n of t.removed)this.scene3d.spawnExplosion(n.x,n.z,i,5,1.1);this._updateOrbIndicators()}else if(t.type==="POWERUP")this._updateOrbIndicators(),this.audio.playPowerUp(t.kind),this.spawnFloat(t.x,1.3,t.z,t.label,"#FFF0A6",!0);else if(t.type==="BOMB_BLAST"){this.audio.playBomb(),this.scene3d.triggerShake(.6),this.scene3d.spawnExplosion(t.x,t.z,"#FF7A2F",28,3.4);for(let i of t.marbles)this.scene3d.spawnExplosion(i.x,i.z,"#FFAE42",7,1.4);this.spawnFloat(t.x,1.4,t.z,`\u7206\u88C2\u706B\u73E0  +${t.points}`,"#FFB347",!0),this._updateOrbIndicators()}else if(t.type==="COIN_HIT")this.audio.playCoin(),this.scene3d.spawnExplosion(t.x,t.z,"#FFE066",18,2),this.spawnFloat(t.x,1.3,t.z,`\u60AC\u8D4F\u94DC\u94B1 +${t.points}`,"#FFE066",!0);else if(t.type==="SPLASH")this.audio.playSplash(),this.scene3d.spawnExplosion(t.x,t.z,"#D7F5EE",6,1.25,.08);else if(t.type==="WIN"){this.finishRound(!0),this.audio.playWin(),this.scene3d.triggerVictoryCelebration(this.engine),this.resetInput();let i=t.stars||3;this.save.stars[this.engine.cfg.id]=Math.max(this.save.stars[this.engine.cfg.id]||0,i),this.save.maxUnlocked=Math.max(this.save.maxUnlocked,this.engine.cfg.id+1),this.save.bestScore=Math.max(this.save.bestScore,t.score),this._persist(),this.resultTimer=setTimeout(()=>this.openResultModal(!0,i),780)}else t.type==="LOSE"&&(this.finishRound(!1),this.audio.playLose(),this.scene3d.triggerShake(.5),this.resultTimer=setTimeout(()=>this.openResultModal(!1,0),480))}_updateOrbIndicators(){if(!this.engine)return;let e=Mt[this.engine.currentColor%Mt.length],t=Mt[(this.engine.technique==="twin"?this.engine.twinColor:this.engine.nextColor)%Mt.length],i=`radial-gradient(circle at 32% 30%, ${e.swirl}, ${e.hex} 58%, ${e.accent})`,n=`radial-gradient(circle at 32% 30%, ${t.swirl}, ${t.hex} 58%, ${t.accent})`;this.el.orbCur.style.background=i,this.el.orbNext.style.background=n,this.el.fireOrb.style.background=i}_updateHUD(){if(!this.engine)return;let e=Math.round(this.engine.getProgressRatio()*100);this.el.progressFill.style.width=`${e}%`,this.el.scoreText.textContent=String(this.engine.score);let t=this.engine.getLiveStars();t>this.liveStarsLit&&this.engine.status==="playing"&&(this.audio.playStarPop(t-1),this.liveStarsLit=t),this.el.hudStars&&this.el.hudStars.forEach((a,o)=>a.classList.toggle("lit",o<t)),this.el.dangerVignette.style.opacity=this.engine.dangerRatio>.15?String(Math.min(.85,this.engine.dangerRatio*.85)):"0";let i=[],n=as.find(a=>a[0]===this.engine.technique);n&&i.push(n[1]+"\u73E0"),this.engine.slowTimer>0&&i.push(`\u51B0\u7F13 ${Math.ceil(this.engine.slowTimer)}s`),this.engine.reverseTimer>0&&i.push(`\u5012\u6D41 ${Math.ceil(this.engine.reverseTimer)}s`),this.engine.laserTimer>0&&i.push(`\u6FC0\u5149 ${Math.ceil(this.engine.laserTimer)}s`);let s=i.map(a=>`<span class="buff-chip">${a}</span>`).join("");this.el.buffRow.innerHTML!==s&&(this.el.buffRow.innerHTML=s)}_updateSoundIcon(){this.el.btnSound.innerHTML=this.save.sound?'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>'}showHint(e,t=2600){this.el.hintPill.textContent=e,this.el.hintPill.classList.add("visible"),clearTimeout(this.hintTimer),t>0&&(this.hintTimer=setTimeout(()=>this.el.hintPill.classList.remove("visible"),t))}spawnFloat(e,t,i,n,s,a=!1){let o=this.scene3d.projectToScreen(e,t,i),l=document.createElement("div");l.className=`float-pop ${a?"big":""}`,l.textContent=n,l.style.left=`${o.x}px`,l.style.top=`${o.y}px`,l.style.color=s||"#FFF",this.el.floatingLayer.appendChild(l),setTimeout(()=>l.remove(),950)}_startConfetti(){clearTimeout(this.resultTimer),this._stopConfetti();let e=this.el.confettiCanvas;e.width=window.innerWidth,e.height=window.innerHeight,e.classList.remove("hidden");let t=e.getContext("2d"),i=["#F4D27A","#FF5E52","#3DF28B","#54AEFF","#FFB8D2","#FFF8E0"],n=Array.from({length:85},()=>({x:Math.random()*e.width,y:-20-Math.random()*e.height*.4,vx:(Math.random()-.5)*3.5,vy:2.2+Math.random()*4.2,w:6+Math.random()*7,h:4+Math.random()*5,rot:Math.random()*Math.PI*2,vr:(Math.random()-.5)*.22,col:i[Math.floor(Math.random()*i.length)]})),s=()=>{t.clearRect(0,0,e.width,e.height);let a=!1;for(let o of n)o.x+=o.vx,o.y+=o.vy,o.rot+=o.vr,o.y<e.height+24&&(a=!0),t.save(),t.translate(o.x,o.y),t.rotate(o.rot),t.fillStyle=o.col,t.fillRect(-o.w/2,-o.h/2,o.w,o.h),t.restore();a?this.confettiRAF=requestAnimationFrame(s):this._stopConfetti()};this.confettiRAF=requestAnimationFrame(s)}_stopConfetti(){this.confettiRAF&&(cancelAnimationFrame(this.confettiRAF),this.confettiRAF=null),this.el.confettiCanvas.classList.add("hidden")}openModal(e,t){this.resetInput(),this.el.modalBody.parentElement.scrollTop=0,this.el.modalTitle.textContent=e,this.el.modalBody.innerHTML=t,this.el.modalBackdrop.classList.remove("hidden")}closeModal(){if(this.lastTime=performance.now(),!this.inHome&&this.engine&&this.engine.status!=="playing"&&this.el.modalBody.querySelector("#res-next,#res-retry")){this.inHome=!0,this.enterHome();return}this.el.modalBackdrop.classList.add("hidden")}openLevelModal(e=Math.floor((this.save.currentLevel-1)/6)%6){let t=0,i=0,n=Array.from({length:6},(s,a)=>{let o=tr(e*6+a+1),l=this.save.stars[o.id]||0;return l>0&&(t++,i+=l),`<button data-lv="${o.id}"><span>${String(o.id).padStart(2,"0")}</span>${o.name}<small>${l?"\u2605".repeat(l):o.id===this.save.currentLevel?"\u5728\u6E38":""}</small></button>`}).join("");this.openModal("\u5EAD\u9662\u9009\u5173",`<div class="chapter"><button aria-label="\u4E0A\u4E00\u7AE0">\u2039</button><div class="chapter-center"><span>${pd[e]}</span><small class="chapter-meta">${t}/6 \u5173 \xB7 ${i}/18\u2605</small></div><button aria-label="\u4E0B\u4E00\u7AE0">\u203A</button></div><div class="ledger">${n}</div>`),this.el.modalBody.querySelectorAll(".chapter button").forEach((s,a)=>s.onclick=()=>this.openLevelModal((e+(a?1:5))%6)),this.el.modalBody.querySelectorAll("[data-lv]").forEach(s=>s.onclick=()=>{var o;this.audio.playButtonClick();let a=Number(s.dataset.lv);if(a===this.save.currentLevel&&((o=this.engine)==null?void 0:o.status)==="playing"){if(!this.inHome){this.closeModal();return}this._runTransition(()=>this.enterGame(a,!0));return}this._runTransition(()=>this.enterGame(a))})}openGuideModal(){let e=[["\u7206","\u7206\u88C2","\u70B8\u5F00\u5468\u56F4\u7684\u73E0\u5B50"],["\u51B0","\u5BD2\u51B0","\u73E0\u94FE\u6682\u65F6\u51CF\u901F"],["\u56DE","\u56DE\u6D41","\u73E0\u94FE\u5411\u540E\u9000"],["\u7784","\u957F\u7EBF","\u5EF6\u957F\u7784\u51C6\u7EBF"],...as.map(([t,i,n,s])=>[{wild:"\u5F69",lotus:"\u83B2",thunder:"\u96F7",pierce:"\u7A7F",twin:"\u53CC"}[t],i,s+"\uFF08\u7B2C "+n+" \u5173\u8D77\uFF09"])];this.openModal("\u73A9\u6CD5",`<p class="rules">\u4E09\u9897\u540C\u8272\u76F8\u8FDE\u5373\u53EF\u6D88\u9664\u3002\u70B9\u7389\u86D9\u6362\u7403\uFF0C\u70B9\u6A21\u5F0F\u540D\u53EF\u5207\u6362\u64CD\u4F5C\u3002\u7A7F\u8FC7\u73E0\u94FE\u7F3A\u53E3\u547D\u4E2D\u540E\u6392\u5F97 200 \u5206\u3002\u8FDE\u7EED\u51FA\u624B\u6D88\u9664\uFF0C\u6BCF\u6B21\u591A\u5F97 50 \u5206\uFF0C\u6700\u591A\u52A0 250 \u5206\u3002</p>
    <p class="rules">\u6D88\u6389\u5E26\u5B57\u7684\u73E0\u5B50\u5C31\u80FD\u4F7F\u7528\u5B83\u7684\u80FD\u529B\u3002</p>
    <dl class="guide">${e.map(([t,i,n])=>`<dt>${t}\u3000${i}</dt><dd>${n}</dd>`).join("")}</dl>`)}openPosterModal(e){var a,o;let t=this.engine.cfg,i=!!this.engine.dailyDate,n=((a=xt[this.engine.difficulty])==null?void 0:a.label)||"\u7ECF\u5178",s=mh({title:i?`${this.engine.dailyDate.replace(/-/g,".")} \xB7 ${t.name}`:`\u7B2C ${t.id} \u5173 \xB7 ${t.name}`,subtitle:i?"\u6BCF\u65E5\u4E00\u5C40 \xB7 \u8282\u6C14\u96C5\u96C6":"\u6C5F\u5357\u5EAD\u9662 \xB7 \u56DB\u65F6\u96C5\u96C6",score:this.engine.score,stars:e,maxCombo:Math.max(1,this.engine.maxCombo),bestScore:this.save.bestScore,difficultyLabel:n,dailyStreak:((o=this.save.daily)==null?void 0:o.streak)||0,isDaily:i});this.openModal("\u96C5\u96C6\u6C34\u58A8\u6218\u62A5",`
      <div class="poster-wrap">
        <img class="poster-preview" src="${s}" alt="\u9752\u83B2\u7389\u73E0\u6218\u62A5\u56FE" />
        <p class="poster-tip">\u624B\u673A\u7AEF\u957F\u6309\u4E0A\u65B9\u56FE\u7247\u5373\u53EF\u4FDD\u5B58\u6216\u8F6C\u53D1\u7ED9\u5BB6\u4EBA\u670B\u53CB</p>
        <div class="modal-actions">
          <button class="btn-secondary" id="poster-back">\u8FD4\u56DE\u7ED3\u7B97</button>
          <button class="btn-primary" id="poster-save">\u4FDD\u5B58\u6218\u62A5\u56FE</button>
        </div>
      </div>
    `),this.el.modalBody.querySelector("#poster-back").onclick=()=>{this.audio.playButtonClick(),this.openResultModal(this.engine.status==="won",e)},this.el.modalBody.querySelector("#poster-save").onclick=()=>{this.audio.playButtonClick();let l=document.createElement("a");l.href=s,l.download=`qinglian-zuma-${i?this.engine.dailyDate:"lv"+t.id}.png`,l.click()}}openResultModal(e,t=3){var o,l,c;let i=this.engine.cfg,n=!!this.engine.dailyDate,s=n?((l=(o=this.save.daily)==null?void 0:o.bestByDate)==null?void 0:l[this.engine.dailyDate])||this.engine.score:0,a=((c=this.save.daily)==null?void 0:c.streak)||0;if(e){let h=this.engine.score;this.openModal(n?"\u4ECA\u65E5\u96C5\u96C6 \xB7 \u901A\u5173":"\u83B2\u5F00\u6EE1\u5EAD \xB7 \u901A\u5173",`
        <div class="res-box">
          <div class="lotus"><i style="--a:-78deg"></i><i style="--a:-52deg"></i><i style="--a:-26deg"></i><i style="--a:0deg"></i><i style="--a:26deg"></i><i style="--a:52deg"></i><i style="--a:78deg"></i></div><div class="res-stars-row">
            <span class="vic-star" data-idx="0">\u2605</span>
            <span class="vic-star" data-idx="1">\u2605</span>
            <span class="vic-star" data-idx="2">\u2605</span>
          </div>
          <div class="res-title">${n?`\u6BCF\u65E5\u4E00\u5C40 ${this.engine.dailyDate.slice(5)} \xB7 ${i.name}`:`\u7B2C ${i.id} \u5173 \xB7 ${i.name}`}</div>
          <div class="res-score-big" id="vic-score-roll">0</div>
          <div class="res-stats">
            <span>\u6700\u9AD8\u8FDE\u6D88 \xD7${Math.max(1,this.engine.maxCombo)}</span>
            <span>${n?`\u4ECA\u65E5\u6700\u4F73 ${s} \xB7 \u8FDE\u7EED ${a} \u5929`:`\u5386\u53F2\u6700\u4F73 ${this.save.bestScore}`}</span>
          </div>
          <div class="modal-actions">
            <button class="btn-secondary" id="res-levels">${n?"\u518D\u6765\u4ECA\u65E5\u5C40":"\u5207\u6362\u5EAD\u9662"}</button>
            <button class="btn-primary" id="res-next">${n?"\u8FD4\u56DE\u9996\u9875":`\u8FDB\u5165\u7B2C ${i.id+1} \u5173`}</button>
          </div>
          <div class="res-poster-row">
            <button class="btn-poster" id="res-poster">\u6C34\u58A8\u6218\u62A5</button>
          </div>
        </div>
      `),this.el.modalBody.querySelectorAll(".vic-star").forEach((v,f)=>{f<t&&setTimeout(()=>{v.classList.add("lit"),this.audio.playStarPop(f)},220+f*240)});let u=this.el.modalBody.querySelector("#vic-score-roll"),p=performance.now(),m=v=>{let f=Math.min(1,(v-p)/760),g=1-Math.pow(1-f,3);u.textContent=String(Math.round(h*g)),f<1&&requestAnimationFrame(m)};requestAnimationFrame(m),this.el.modalBody.querySelector("#res-next").addEventListener("click",()=>{this.audio.playButtonClick(),n?this._runTransition(()=>this.enterHome()):this._runTransition(()=>this.startLevel(i.id+1))}),this.el.modalBody.querySelector("#res-levels").addEventListener("click",()=>{this.audio.playButtonClick(),n?this._runTransition(()=>this.startDailyChallenge()):this.openLevelModal()}),this.el.modalBody.querySelector("#res-poster").addEventListener("click",()=>{this.audio.playButtonClick(),this.openPosterModal(t)})}else{this.openModal(n?"\u4ECA\u65E5\u96C5\u96C6\u5C0F\u8BB0":"\u672C\u5C40\u5C0F\u8BB0",`
        <div class="res-box">
          <div class="res-title">\u672C\u5C40\u5F97\u5206\u3000${this.engine.score}</div>
          <p class="res-note">${n?`\u4ECA\u65E5\u6700\u4F73 ${s} \xB7 \u5DF2\u8FDE\u7EED\u6E38\u56ED ${a} \u5929`:this.tips[this.save.mode]}</p>
          <div class="modal-actions">
            <button class="btn-secondary" id="res-home">\u8FD4\u56DE\u9996\u9875</button>
            <button class="btn-primary" id="res-retry">\u518D\u6765\u4E00\u5C40</button>
          </div>
          ${this.engine.score>0?'<div class="res-poster-row"><button class="btn-poster" id="res-poster">\u6C34\u58A8\u6218\u62A5</button></div>':""}
        </div>
      `),this.el.modalBody.querySelector("#res-retry").addEventListener("click",()=>{this.audio.playButtonClick(),n?this._runTransition(()=>this.startDailyChallenge()):this._runTransition(()=>this.startLevel(i.id))}),this.el.modalBody.querySelector("#res-home").addEventListener("click",()=>{this.audio.playButtonClick(),this._runTransition(()=>this.enterHome())});let h=this.el.modalBody.querySelector("#res-poster");h&&h.addEventListener("click",()=>{this.audio.playButtonClick(),this.openPosterModal(this.engine.getLiveStars())})}}};"serviceWorker"in navigator&&location.protocol.startsWith("http")&&navigator.serviceWorker.register("./sw.js").catch(()=>{});try{stage("\u6B63\u5728\u521D\u59CB\u5316\u56FE\u5F62");let r=new Kc;window.__ZUMA_3D__=r,r.init()}catch(r){console.error(r),fail("\u56FE\u5F62\u521D\u59CB\u5316\u5931\u8D25")}})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
